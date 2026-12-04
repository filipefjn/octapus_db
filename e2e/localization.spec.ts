import { expect, grid, openApp, readEditor, test } from './fixtures';

test('language switches immediately, persists, and preserves query text', async ({
  page,
}) => {
  const query = "-- consulta do usuário\nSELECT 'ação' AS nome;";
  await openApp(page, {
    tabs: [
      {
        kind: 'query',
        id: 'localized-query',
        title: 'Minha consulta',
        content: query,
      },
    ],
  });
  await expect(page.locator('html')).toHaveAttribute('lang', 'pt-BR');
  await page.getByRole('button', { name: 'Abrir as configurações' }).click();
  await page.getByRole('combobox', { name: 'Idioma', exact: true }).click();
  await page.getByRole('option', { name: 'English', exact: true }).click();
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await expect(
    page.getByRole('heading', { name: 'Settings', exact: true }),
  ).toBeVisible();
  await expect(
    page.getByRole('combobox', { name: 'Language', exact: true }),
  ).toBeVisible();
  await page.screenshot({ path: 'temp/settings-en.png' });
  await page
    .getByRole('button', { name: 'Keyboard shortcuts', exact: true })
    .click();
  await expect(
    page.getByText('Open command palette', { exact: true }),
  ).toBeVisible();
  await page.getByRole('button', { name: 'Appearance', exact: true }).click();
  await page.keyboard.press('Escape');
  await expect.poll(async () => (await readEditor(page))?.doc).toBe(query);
  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await expect.poll(async () => (await readEditor(page))?.doc).toBe(query);
  await page.getByRole('button', { name: 'Open settings' }).click();
  await page.getByRole('combobox', { name: 'Language', exact: true }).click();
  await page
    .getByRole('option', { name: 'Português (Brasil)', exact: true })
    .click();
  await expect(
    page.getByRole('heading', { name: 'Configurações', exact: true }),
  ).toBeVisible();
  await expect(page.locator('html')).toHaveAttribute('lang', 'pt-BR');
  await page.screenshot({ path: 'temp/settings-pt-BR.png' });
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= window.innerWidth,
    ),
  ).toBe(true);
});

test('English browser language initializes the UI without changing saved names', async ({
  page,
}) => {
  await page.addInitScript(() =>
    Object.defineProperty(navigator, 'languages', { value: ['en-US'] }),
  );
  await openApp(page);
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await expect(
    page.getByText('Nothing here yet', { exact: true }),
  ).toBeVisible();
  await expect(
    page.getByRole('button', { name: 'Open settings' }),
  ).toBeVisible();
  await expect(
    page.getByText('Loja (local)', { exact: true }).first(),
  ).toBeVisible();
});

test('English grid editing preserves data and translates pending actions', async ({
  page,
}) => {
  await page.addInitScript(() =>
    Object.defineProperty(navigator, 'languages', { value: ['en-US'] }),
  );
  await openApp(page, {
    tabs: [
      {
        kind: 'browse',
        id: 'english-grid',
        title: 'enderecos',
        table: 'enderecos',
        whereExpr: 'id <= 3',
      },
    ],
  });
  const table = grid(page);
  await table.edit(0, 'logradouro', 'Rua da tradução, 12');
  const pending = page.getByRole('status').filter({ hasText: '1 change' });
  await expect(pending).toContainText('1 edited');
  await pending.getByRole('button', { name: /Save/ }).click();
  await expect(pending).toBeHidden();
  await expect(table.value(0, 'logradouro')).toHaveText('Rua da tradução, 12');
  await page.screenshot({ path: 'temp/grid-en.png' });
  await page.getByRole('button', { name: 'Reload', exact: true }).click();
  await expect(table.value(0, 'logradouro')).toHaveText('Rua da tradução, 12');
});
