import { t, useLocale } from '@/i18n';
import { HugeiconsIcon } from '@hugeicons/react';
import { ArrowDown01Icon } from '@hugeicons/core-free-icons';
import { memo } from 'react';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  VALUE_ENCODINGS,
  type ValueEncoding,
  type ValueFormat,
} from '@/lib/value-format';

export const VALUE_FORMAT_LABELS: Record<ValueFormat, string> = {
  get binary() {
    return t('results-table.binary');
  },
  html: 'HTML',
  json: 'JSON',
  get text() {
    return t('results-table.text');
  },
  xml: 'XML',
};

const FORMAT_ORDER: ValueFormat[] = ['binary', 'html', 'json', 'text', 'xml'];

interface ValueFormatMenuProps {
  format: ValueFormat;
  wordWrap: boolean;
  autoFormat: boolean;
  saveCompact: boolean;
  encoding: ValueEncoding;
  onFormatChange: (format: ValueFormat) => void;
  onWordWrapChange: (wordWrap: boolean) => void;
  onAutoFormatChange: (autoFormat: boolean) => void;
  onSaveCompactChange: (saveCompact: boolean) => void;
  onEncodingChange: (encoding: ValueEncoding) => void;
}

/** Visualização (Binário/HTML/JSON/Texto/XML) e as opções de formatação. */
export const ValueFormatMenu = memo(
  ({
    format,
    wordWrap,
    autoFormat,
    saveCompact,
    encoding,
    onFormatChange,
    onWordWrapChange,
    onAutoFormatChange,
    onSaveCompactChange,
    onEncodingChange,
  }: ValueFormatMenuProps) => {
    useLocale();
    return (
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            variant="ghost"
            size="xs"
            title={t('results-table.display_format')}
          >
            {VALUE_FORMAT_LABELS[format]}
            <HugeiconsIcon icon={ArrowDown01Icon} className="size-3" />
          </Button>
        </DropdownMenuTrigger>

        {/* Largura pelo conteúdo: com 13 px, rótulos longos não quebram. */}
        <DropdownMenuContent align="end" className="w-max min-w-60">
          <DropdownMenuRadioGroup
            value={format}
            onValueChange={next => onFormatChange(next as ValueFormat)}
          >
            {FORMAT_ORDER.map(option => (
              <DropdownMenuRadioItem key={option} value={option}>
                {VALUE_FORMAT_LABELS[option]}
              </DropdownMenuRadioItem>
            ))}
          </DropdownMenuRadioGroup>

          <DropdownMenuSeparator />

          <DropdownMenuCheckboxItem
            checked={wordWrap}
            onCheckedChange={checked => onWordWrapChange(checked === true)}
            onSelect={event => event.preventDefault()}
          >
            {t('results-table.wrap_lines')}
          </DropdownMenuCheckboxItem>
          <DropdownMenuCheckboxItem
            checked={autoFormat}
            onCheckedChange={checked => onAutoFormatChange(checked === true)}
            onSelect={event => event.preventDefault()}
          >
            {t('results-table.format_automatically')}
          </DropdownMenuCheckboxItem>
          <DropdownMenuCheckboxItem
            checked={saveCompact}
            onCheckedChange={checked => onSaveCompactChange(checked === true)}
            onSelect={event => event.preventDefault()}
          >
            {t('results-table.save_compact_minified')}
          </DropdownMenuCheckboxItem>

          <DropdownMenuSeparator />

          <DropdownMenuSub>
            <DropdownMenuSubTrigger>
              {t('results-table.encoding')}
              <DropdownMenuShortcut>
                {VALUE_ENCODINGS.find(e => e.value === encoding)?.label}
              </DropdownMenuShortcut>
            </DropdownMenuSubTrigger>
            <DropdownMenuSubContent className="w-52">
              <DropdownMenuRadioGroup
                value={encoding}
                onValueChange={next => onEncodingChange(next as ValueEncoding)}
              >
                {VALUE_ENCODINGS.map(option => (
                  <DropdownMenuRadioItem
                    key={option.value}
                    value={option.value}
                  >
                    {option.label}
                  </DropdownMenuRadioItem>
                ))}
              </DropdownMenuRadioGroup>
            </DropdownMenuSubContent>
          </DropdownMenuSub>
        </DropdownMenuContent>
      </DropdownMenu>
    );
  },
);

ValueFormatMenu.displayName = 'ValueFormatMenu';
