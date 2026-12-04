import { LanguageSetting } from './language-setting';
import { t, useLocale } from '@/i18n';
import { Button } from '@/components/ui/button';
import { Add01Icon, MinusSignIcon } from '@hugeicons/core-free-icons';
import { HugeiconsIcon } from '@hugeicons/react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { SegmentedControl } from '@/components/ui/segmented-control/segmented-control';
import { Switch } from '@/components/ui/switch';
import { cn } from '@/lib/utils';
import type {
  Accent,
  Density,
  MascotMode,
  MonoFont,
  Theme,
  UiFont,
} from '@/stores/ui-store';
import { SettingRow } from '../setting-row';
import { useAppearanceSection } from './use-appearance-section';

/**
 * Amostras de tema e acento: cada uma pinta com os tokens do próprio tema
 * (`data-theme`/`data-accent` num wrapper), então nada de cor crua aqui.
 */
const THEMES: { value: Theme; label: string; scope: string; dark: boolean }[] =
  [
    {
      value: 'abissal',
      get label() {
        return t('settings.abyssal');
      },
      scope: '',
      dark: true,
    },
    {
      value: 'nacar',
      get label() {
        return t('settings.pearl');
      },
      scope: '',
      dark: false,
    },
    {
      value: 'fossa',
      get label() {
        return t('settings.trench');
      },
      scope: 'fossa',
      dark: true,
    },
    {
      value: 'recife',
      get label() {
        return t('settings.reef');
      },
      scope: 'recife',
      dark: true,
    },
  ];

const ACCENTS: { value: Accent; label: string }[] = [
  {
    value: 'tinta',
    get label() {
      return t('settings.ink');
    },
  },
  { value: 'coral', label: 'Coral' },
  { value: 'biolume', label: 'Biolume' },
  {
    value: 'alga',
    get label() {
      return t('settings.algae');
    },
  },
  {
    value: 'ambar',
    get label() {
      return t('settings.amber');
    },
  },
  {
    value: 'azul',
    get label() {
      return t('settings.blue');
    },
  },
];

const DENSITY_OPTIONS: { value: Density; label: string }[] = [
  {
    value: 'compact',
    get label() {
      return t('settings.compact');
    },
  },
  { value: 'normal', label: 'Normal' },
  {
    value: 'comfy',
    get label() {
      return t('settings.comfortable');
    },
  },
];

const MASCOT_OPTIONS: { value: MascotMode; label: string }[] = [
  {
    value: 'always',
    get label() {
      return t('settings.always');
    },
  },
  {
    value: 'busy',
    get label() {
      return t('settings.when_busy');
    },
  },
  {
    value: 'never',
    get label() {
      return t('settings.never');
    },
  },
];

const UI_FONTS: { value: UiFont; label: string }[] = [
  { value: 'geist', label: 'Geist' },
  { value: 'inter', label: 'Inter' },
  {
    value: 'system',
    get label() {
      return t('settings.system');
    },
  },
];

const MONO_FONTS: { value: MonoFont; label: string }[] = [
  { value: 'geist', label: 'Geist Mono' },
  { value: 'jetbrains', label: 'JetBrains Mono' },
  {
    value: 'system',
    get label() {
      return t('settings.system');
    },
  },
];

function ThemeSwatch({
  option,
  selected,
  onSelect,
}: {
  option: (typeof THEMES)[number];
  selected: boolean;
  onSelect: () => void;
}) {
  useLocale();
  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={onSelect}
      className={cn(
        'flex w-18 cursor-pointer flex-col gap-1 rounded-md p-1 text-small text-fg-muted ring-1 ring-line transition-colors hover:bg-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring',
        selected && 'text-fg ring-2 ring-tinta-text',
      )}
    >
      {/* O wrapper aplica o tema da amostra só a ela */}
      <span
        className={cn(option.dark ? 'dark' : 'light')}
        data-theme={option.scope || undefined}
      >
        <span className="flex h-9 overflow-hidden rounded-sm">
          <span className="flex-1 bg-bg" />
          <span className="flex-1 bg-surface-1" />
          <span className="flex-1 bg-tinta" />
        </span>
      </span>
      {option.label}
    </button>
  );
}

export function AppearanceSection() {
  useLocale();
  const appearance = useAppearanceSection();

  return (
    <div>
      <LanguageSetting />
      <SettingRow
        label={t('settings.theme')}
        description={t('settings.or_follow_the_system_light_dark_setting')}
      >
        <div className="flex flex-col items-end gap-2">
          <div
            className="flex gap-2"
            role="group"
            aria-label={t('settings.theme')}
          >
            {THEMES.map(option => (
              <ThemeSwatch
                key={option.value}
                option={option}
                selected={appearance.theme === option.value}
                onSelect={() => appearance.setTheme(option.value)}
              />
            ))}
          </div>
          <button
            type="button"
            aria-pressed={appearance.theme === 'system'}
            onClick={() => appearance.setTheme('system')}
            className={cn(
              'cursor-pointer rounded-sm px-2 py-0.5 text-small text-fg-muted transition-colors hover:bg-hover hover:text-fg',
              appearance.theme === 'system' && 'bg-active text-fg',
            )}
          >
            {t('settings.follow_system')}
          </button>
        </div>
      </SettingRow>

      <SettingRow
        label={t('settings.accent')}
        description={t(
          'settings.color_for_primary_actions_selection_and_focus',
        )}
      >
        <div
          className="flex gap-2"
          role="radiogroup"
          aria-label={t('settings.accent')}
        >
          {ACCENTS.map(option => {
            const selected = appearance.accent === option.value;
            return (
              <button
                key={option.value}
                type="button"
                role="radio"
                aria-checked={selected}
                aria-label={option.label}
                title={option.label}
                onClick={() => appearance.setAccent(option.value)}
                data-accent={option.value}
                className={cn(
                  'size-5 cursor-pointer rounded-full bg-tinta transition-transform hover:scale-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring',
                  selected &&
                    'ring-2 ring-fg ring-offset-2 ring-offset-surface-1',
                )}
              />
            );
          })}
        </div>
      </SettingRow>

      <SettingRow
        label={t('settings.density')}
        description={t('settings.row_height_in_the_grid_tree_and_menus')}
      >
        <SegmentedControl<Density>
          size="sm"
          aria-label={t('settings.density')}
          value={appearance.density}
          onValueChange={appearance.setDensity}
          options={DENSITY_OPTIONS}
        />
      </SettingRow>

      <SettingRow label={t('settings.interface_font')}>
        <Select
          value={appearance.uiFont}
          onValueChange={value => appearance.setUiFont(value as UiFont)}
        >
          <SelectTrigger
            size="sm"
            aria-label={t('settings.interface_font')}
            className="w-40"
          >
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {UI_FONTS.map(font => (
              <SelectItem key={font.value} value={font.value}>
                {font.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </SettingRow>

      <SettingRow
        label={t('settings.data_font')}
        description={t('settings.grid_sql_editor_and_keyboard_shortcuts')}
      >
        <Select
          value={appearance.monoFont}
          onValueChange={value => appearance.setMonoFont(value as MonoFont)}
        >
          <SelectTrigger
            size="sm"
            aria-label={t('settings.data_font')}
            className="w-40 font-mono"
          >
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {MONO_FONTS.map(font => (
              <SelectItem key={font.value} value={font.value}>
                {font.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </SettingRow>

      <SettingRow
        label="Zoom"
        description={t(
          'settings.scale_the_entire_window_you_can_also_use_zoom',
        )}
      >
        <div className="flex items-center gap-1">
          <Button
            variant="ghost"
            size="icon-xs"
            aria-label={t('settings.zoom_out')}
            disabled={!appearance.canZoomOut}
            onClick={appearance.zoomOut}
          >
            <HugeiconsIcon icon={MinusSignIcon} />
          </Button>
          <Button
            variant="ghost"
            size="xs"
            className="w-12 tabular-nums"
            aria-label={t('settings.reset_zoom_to_100')}
            onClick={appearance.resetZoom}
          >
            {Math.round(appearance.zoom * 100)}%
          </Button>
          <Button
            variant="ghost"
            size="icon-xs"
            aria-label={t('settings.zoom_in')}
            disabled={!appearance.canZoomIn}
            onClick={appearance.zoomIn}
          >
            <HugeiconsIcon icon={Add01Icon} />
          </Button>
        </div>
      </SettingRow>

      <SettingRow
        htmlFor="appearance-zebra"
        label={t('settings.striped_grid_rows')}
        description={t(
          'settings.use_a_slightly_different_background_for_alternating_rows',
        )}
      >
        <Switch
          id="appearance-zebra"
          checked={appearance.zebra}
          onCheckedChange={appearance.setZebra}
        />
      </SettingRow>

      <SettingRow
        label={t('settings.octopus')}
        description={t(
          'settings.shown_in_the_status_bar_and_empty_screens_when',
        )}
      >
        <SegmentedControl<MascotMode>
          size="sm"
          aria-label={t('settings.octopus')}
          value={appearance.mascot}
          onValueChange={appearance.setMascot}
          options={MASCOT_OPTIONS}
        />
      </SettingRow>
    </div>
  );
}
