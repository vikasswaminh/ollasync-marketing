// Releases of OllaSync for Windows, newest first: the /download page is built from this list.
// The files are served at /desktop/<file> from the release bucket (public/_worker.js), which only answers for
// names of this shape. Upload a release first, then add its entry here: the first entry is the one the page offers.
export type DesktopFile = { file: string; bytes: number; sha256: string };
export type DesktopRelease = {
  version: string;
  /** ISO date of the release */
  date: string;
  installer: DesktopFile;
  portable: DesktopFile;
  changes: string[];
};

/** The name Windows shows as the publisher of the signed installer. */
export const DESKTOP_PUBLISHER = 'VICTOR CHASEX PRIVATE LIMITED';
/** The name the app carries in the Start menu and in Windows' list of installed apps. */
export const DESKTOP_APP_NAME = 'Ollasync Studio';

export const DESKTOP_RELEASES: DesktopRelease[] = [
  {
    version: '0.9.17',
    date: '2026-12-03',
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
    changes: [
      'Security: the app refuses to start with debugging or proxy switches on its command line.',
      'A local recording whose final save failed is written to disk again when you press Try again.',
    ],
  },
  {
    version: '0.9.16',
    date: '2026-12-02',
    installer: {
      file: 'OllasyncStudio-Setup-0.9.16.exe',
      bytes: 121360104,
      sha256: 'c48a13c5d6cebad83ca4d0b12685bc1a7f3f58ab26ef50a1454ff7cbd8f84940',
    },
    portable: {
      file: 'OllasyncStudio-0.9.16-portable.exe',
      bytes: 110481088,
      sha256: 'e5e8da2ecfce4c05be6ca819710ca8f280543b9a81e87d014da4bc9e233d31a8',
    },
    changes: [
      'The app opens with a white window, matching the sign-in page and the workspace.',
      'When a local recording ends, the app’s log notes why it ended.',
    ],
  },
  {
    version: '0.9.15',
    date: '2026-12-01',
    installer: {
      file: 'OllasyncStudio-Setup-0.9.15.exe',
      bytes: 121359776,
      sha256: 'a47f8c25643a73ebe06e692fe2e8c35b6f11e0724dcd7e58dde5c9398fc16713',
    },
    portable: {
      file: 'OllasyncStudio-0.9.15-portable.exe',
      bytes: 110445808,
      sha256: 'bb3bba5f386ff0eaadffe1b2c66d7a4f51c499a8ec721600cc92a8e8cc97b75f',
    },
    changes: [
      'Local recordings are written to a file while they are made (in Videos\\Ollasync). A crash or a closed window keeps what was recorded.',
      'Remote control of a shared screen, with the app’s own consent dialog.',
      'The floating meeting window: "Return to meeting" brings the meeting window back.',
      'One workspace window, brought forward when opened again; it never ends a running meeting.',
      '"Go to that meeting" brings that meeting’s window to the front; the taskbar button flashes when the app is not in front.',
      'On-screen drawing chooses the method that suits the PC’s graphics hardware, Windows 10 included.',
      'Safer sign-in and recovery; the updater removes old installers.',
    ],
  },
  {
    version: '0.9.3',
    date: '2026-11-25',
    installer: {
      file: 'OllasyncStudio-Setup-0.9.3.exe',
      bytes: 121217112,
      sha256: '7b61b57c2d7938ec0f931dd3b95a826c0daf6e8d3f9a23dcb0f8ca927628360c',
    },
    portable: {
      file: 'OllasyncStudio-0.9.3-portable.exe',
      bytes: 110334792,
      sha256: 'd29bcb272b5ea0378716cb178174c98e446cb78aef3b8f37385777312f297b5a',
    },
    changes: [
      'Screen sharing with annotation: draw on your shared screen while your toolbar and the floating meeting window stay out of the picture.',
      'The installed app now updates itself: it downloads a new version in the background and installs it when you close the app.',
      'Fixed: a recording could stop while the app window was covered by another window.',
      'Fixed: the window grew by a few pixels on every restart at 125% display scaling.',
      'Fixed: closing the app right after signing in could lose the sign-in.',
      'Save dialogs are named clearly, and a cancelled save leaves no temporary file behind.',
      'After a crash, the recovery page says what happened instead of blaming the network.',
      'Uninstalling removes the app’s local data as well.',
      'The portable version keeps its data in a folder next to the file.',
      'The installer and Windows’ list of installed apps show the publisher.',
    ],
  },
];
