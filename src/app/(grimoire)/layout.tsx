import React from 'react';
import GrimoireLayout from '@/components/GrimoireLayout';

export default function NestedGrimoireLayout({ children }: { children: React.ReactNode }) {
  return <GrimoireLayout>{children}</GrimoireLayout>;
}

