import { findSteamHook } from '../lib/steam-hook';

export enum UIComposition {
  Hidden = 0,
  Notification = 1,
  Overlay = 2,
  Opaque = 3,
  OverlayKeyboard = 4,
}

export const useUIComposition =
  findSteamHook<(composition: UIComposition) => void>(
    (source) =>
      source.includes('AddMinimumCompositionStateRequest') &&
      source.includes('ChangeMinimumCompositionStateRequest') &&
      source.includes('RemoveMinimumCompositionStateRequest') &&
      !source.includes('m_mapCompositionStateRequests'),
  ) ?? (() => undefined);

export const UICompositionProxy = () => {
  useUIComposition(UIComposition.Notification);
  return null;
};
