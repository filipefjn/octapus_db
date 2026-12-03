/** macOS usa ⌘ nos atalhos; os demais sistemas, Ctrl. */
export const isMac =
  typeof navigator !== 'undefined' &&
  /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent);

export const isLinux =
  !isMac &&
  typeof navigator !== 'undefined' &&
  /Linux/.test(navigator.platform || navigator.userAgent) &&
  !/Android/.test(navigator.userAgent);

/** Linux and Windows use native decorations; macOS keeps its overlay controls. */
export const customTitlebar = isMac ? 'mac' : null;

/** Omit drag attributes on Linux, where the native titlebar handles moving. */
export const contentDragRegion = isLinux ? undefined : '';
export const deepContentDragRegion = isLinux ? undefined : 'deep';
