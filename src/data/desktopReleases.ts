// The OllaSync for Windows files the /download page offers. Only the current files are kept here: the site never shows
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
    file: 'OllasyncStudio-Setup-0.9.17.exe',
    bytes: 121360960,
    sha256: '38c90d8a01382b4c35efe8db1c9f71d5b3a48953b14755871988b36f8547b92b',
  },
  portable: {
    file: 'OllasyncStudio-0.9.17-portable.exe',
    bytes: 110441728,
    sha256: '5396a276815cd920c70d5d71498a2d2234e8e8a99b2adb3b40d9af81df4fb7e5',
  },
};
