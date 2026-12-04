import { t, setLocale, useLocale } from '@/i18n';
import { SettingRow } from '../setting-row';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

export function LanguageSetting() {
  const locale = useLocale();
  const label = t('settings.language');
  const description = t(
    'settings.interface_language_changes_apply_immediately',
  );
  return (
    <SettingRow label={label} description={description}>
      <Select
        value={locale}
        onValueChange={value => {
          if (value === 'en' || value === 'pt-BR') setLocale(value);
        }}
      >
        <SelectTrigger aria-label={label} className="w-44">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="en" lang="en">
            English
          </SelectItem>
          <SelectItem value="pt-BR" lang="pt-BR">
            Português (Brasil)
          </SelectItem>
        </SelectContent>
      </Select>
    </SettingRow>
  );
}
