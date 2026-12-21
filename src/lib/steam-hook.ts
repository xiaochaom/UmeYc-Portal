import { findModuleExport } from '@decky/ui';

type ScopeResolver = {
  findScopeDetailsByVar?: (matches: (value: unknown) => boolean) => readonly unknown[];
};

export const findSteamHook = <Hook>(
  matchesSource: (source: string) => boolean,
): Hook | undefined => {
  const matches = (value: unknown) =>
    typeof value === 'function' && matchesSource(value.toString());
  const decky = (window as typeof window & { DFL?: ScopeResolver }).DFL;
  const hook = findModuleExport(matches) ?? decky?.findScopeDetailsByVar?.(matches)?.[1];
  return typeof hook === 'function' ? (hook as Hook) : undefined;
};
