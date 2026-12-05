// The Ollasync for Windows files the /download page offers. Only the current files are kept here: the site never shows
// version numbers, release dates or release notes (owner, 3 December 2026); those belong in the app's dashboard.
// The files are served at /desktop/<file> from the release bucket (public/_worker.js), which only answers for
// names of this shape. Upload a release first, then replace both entries here.
export type DesktopFile = { file: string; bytes: number; sha256: string };

/** The name Windows shows as the publisher of the signed installer. */
export const DESKTOP_PUBLISHER = 'VICTOR CHASEX PRIVATE LIMITED';
/** The name the app carries in the Start menu and in Windows' list of installed apps. */
export const DESKTOP_APP_NAME = 'Ollasync Studio';

export const DESKTOP_DOWNLOAD: { installer: DesktopFile; portable: DesktopFile } = {
  installer: {
    file: 'OllasyncStudio-Setup-0.9.19.exe',
    bytes: 121769168,
    sha256: 'c9cf1656913e431ee6033a9df23e9ea8f77990935e05466a54338c9c7fbf7d7b',
  },
  portable: {
    file: 'OllasyncStudio-0.9.19-portable.exe',
    bytes: 110809672,
    sha256: '01c02b3908f049e45b05e492fa2ebebc49007a030acc1e109660a896c47c0a89',
  },
};
