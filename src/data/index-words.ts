// The four words on the index. Each row opens onto its photos (picked and cropped by Belal on 23 Nov,
// files in public/photos/index: -d is the 3:1 desktop crop, -p the 4:3 phone crop) and
// links to the page that word is about (Health and Lifestyle open their letters, his pick 24 Nov). Photos here are never reused on /about; /camera-roll shows them full frame.

export interface Word {
  w: string;
  sub: string;
  href: string;
  go: string;
  photos: string[];
  meta: [string, string, string?][];
}

const LOOK: [string, string, string?] = ['looking for', 'Applying for a 2027/28 placement', '/cv'];

export const words: Word[] = [
  { w: 'Health', sub: 'Lifting, pharmacology', href: '/letters#lifting', go: 'Letters', photos: ['health-1', 'health-2', 'health-3', 'health-4'],
    meta: [['degree', 'MSci Pharmacology, King’s'], ['training', 'Lifting, most evenings'], ['working', 'King’s Sport, Subject Ambassador'], LOOK] },
  { w: 'Tech', sub: 'Drug evidence, as data', href: '/projects', go: 'Work', photos: ['tech-1', 'tech-2', 'tech-3'],
    meta: [['degree', 'MSci Pharmacology, King’s'], ['now', 'Turning NICE appraisals into data'], ['code', 'Code on GitHub', 'https://github.com/belalzaky'], LOOK] },
  { w: 'Build', sub: 'Mission Control, Notch', href: '/builds', go: 'Builds', photos: ['build-1', 'build-2', 'build-3'],
    meta: [['degree', 'MSci Pharmacology, King’s'], ['built in', 'Built in Electron and Swift'], ['runs on', 'Both run on my Mac'], LOOK] },
  { w: 'Lifestyle', sub: 'London | Dubai', href: '/letters#hiking', go: 'Letters', photos: ['lifestyle-1', 'lifestyle-2', 'lifestyle-3', 'lifestyle-4'],
    meta: [['degree', 'MSci Pharmacology, King’s'], ['society', 'kcldxbsoc, in planning'], ['instagram', '@belalzakyuk', 'https://instagram.com/belalzakyuk'], LOOK] },
];
