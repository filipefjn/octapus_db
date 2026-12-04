import { t, useLocale } from '@/i18n';
import React from 'react';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';

interface SimpleAlertDialogProps {
  Trigger?: React.ElementType;
  title: React.ReactNode;
  description?: React.ReactNode;
  children?: React.ReactNode;
  acceptLabel?: string;
  cancelLabel?: string;
  onAccept?: () => void;
  onCancel?: () => void;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}

export function SimpleAlertDialog({
  Trigger,
  title,
  description,
  acceptLabel = t('ui.yes'),
  cancelLabel = t('ui.no'),
  onAccept,
  open,
  onOpenChange,
}: SimpleAlertDialogProps) {
  useLocale();
  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      {Trigger && (
        <AlertDialogTrigger asChild>{<Trigger />}</AlertDialogTrigger>
      )}
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>{title}</AlertDialogTitle>
          <AlertDialogDescription>{description}</AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>{cancelLabel}</AlertDialogCancel>
          <AlertDialogAction onClick={onAccept}>
            {acceptLabel}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
SimpleAlertDialog.displayName = 'AlertDialogDemo';
