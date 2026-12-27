import { IS_INDIA, REGIONS } from '../region';
// OllaPen, the free screen drawing tool (owner, 27 December 2026). The files sit in public/ollapen/downloads exactly as
// supplied: never rename or repack them, the installers are signed. To replace one, add the new file and update its
// entry here; scripts/check-seo.mjs compares every file with its checksum. File names carry a version, page text never does.
// Chrome installs from the Chrome Web Store; the ZIP is never offered on this site.
export type OllaPenFile = { button: string; file: string; bytes: number; sha256: string; needs: string };

export const OLLAPEN: Record<'windows' | 'mac' | 'safari', OllaPenFile> = {
  windows: {
    button: 'Download for Windows',
    file: 'OllaPen-Windows-0.1.4.exe',
    bytes: 2325656,
    sha256: '0b8028c76967724e23eee3991857de8afdf67ff672c648768cf714d65776b5ea',
    needs: 'Windows 11, 64-bit',
  },
  mac: {
    button: 'Download for Mac',
    file: 'OllaPen-Mac-0.1.4.dmg',
    bytes: 5974482,
    sha256: 'b7dd3b8b32bd27c5a619d626f9b44eb91342dd1f90bcabb858cbc78ba7660dde',
    needs: 'macOS 14 or newer',
  },
  safari: {
    button: 'Download for Safari',
    file: 'OllaPen-for-Safari-0.7.1.dmg',
    bytes: 3283028,
    sha256: 'ddbd15521cef88fe633a3c716bf62aff571d13e9d151cb9019deebe4e2476c9e',
    needs: 'Mac with macOS 14 and Safari 26, or newer',
  },
};

/** Linked by ID only, so the link survives a new version or a new name in the store. */
export const OLLAPEN_CHROME_URL = 'https://chromewebstore.google.com/detail/gahnhnebjclkiomghmijffddacjjnolk';

/** The global site holds the only copy; the India page links to it. */
export const ollaPenUrl = (f: OllaPenFile) => `${IS_INDIA ? REGIONS.global.url : ''}/ollapen/downloads/${f.file}`;
