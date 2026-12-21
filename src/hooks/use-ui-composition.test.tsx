import { afterEach, describe, expect, it, vi } from 'vitest';
import { render } from '@testing-library/react';

const findExport = vi.hoisted(() => vi.fn());
vi.mock('@decky/ui', () => ({ findModuleExport: findExport }));

const composition = () =>
  'AddMinimumCompositionStateRequest ChangeMinimumCompositionStateRequest RemoveMinimumCompositionStateRequest';
const store = () =>
  'm_mapCompositionStateRequests AddMinimumCompositionStateRequest ChangeMinimumCompositionStateRequest RemoveMinimumCompositionStateRequest';

describe('useUIComposition', () => {
  afterEach(() => {
    vi.resetModules();
    vi.unstubAllGlobals();
    findExport.mockReset();
  });

  it('prefers the exported hook and excludes the composition store', async () => {
    const hook = vi.fn();
    const findScopeDetailsByVar = vi.fn();
    vi.stubGlobal('DFL', { findScopeDetailsByVar });
    findExport.mockImplementation((matches) => {
      expect([null, store, composition].find(matches)).toBe(composition);
      return hook;
    });
    const { useUIComposition, UIComposition } = await import('./use-ui-composition');
    useUIComposition(UIComposition.Overlay);
    expect(hook).toHaveBeenCalledWith(UIComposition.Overlay);
    expect(findScopeDetailsByVar).not.toHaveBeenCalled();
  });

  it('requests notification composition from a scope-only Steam hook', async () => {
    const hook = vi.fn();
    vi.stubGlobal('DFL', {
      findScopeDetailsByVar: (matches: (value: unknown) => boolean) =>
        matches(composition) ? [{}, hook, 'name', 'id'] : [],
    });
    const { UICompositionProxy, UIComposition } = await import('./use-ui-composition');
    render(<UICompositionProxy />);
    expect(hook).toHaveBeenCalledWith(UIComposition.Notification);
  });

  it('keeps rendering when neither lookup is available', async () => {
    const { UICompositionProxy } = await import('./use-ui-composition');
    expect(() => render(<UICompositionProxy />)).not.toThrow();
  });
});
