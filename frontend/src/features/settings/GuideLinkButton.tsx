import React from 'react';
import { External } from '@/components/icons';
import { Button } from '@/components/ui/button';

export type ButtonVariant = React.ComponentProps<typeof Button>['variant'];

export interface GuideLinkButtonProps {
  href: string;
  children: React.ReactNode;
  disabled?: boolean;
  variant?: ButtonVariant;
}

export default function GuideLinkButton({ href, children, disabled, variant = 'outline' }: GuideLinkButtonProps) {
  if (disabled) {
    return <Button variant={variant} size="sm" disabled>{children}</Button>;
  }
  return (
    <Button variant={variant} size="sm" render={<a href={href} target="_blank" rel="noopener noreferrer" />}>
      {children}
      <External data-icon="inline-end" />
    </Button>
  );
}
