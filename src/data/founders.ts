/** Single source of truth for the founding team.
 *  Used by the About Us page (headshots) and the Trust & Recognition page
 *  (portraits + quotes) so names, photos and profile links never drift apart. */
export interface Founder {
  /** First name, as used in the founder quotes on Trust & Recognition */
  firstName: string;
  /** Full name, used for headings, alt text and accessible labels */
  name: string;
  /** Square headshot (About Us) */
  headshot: string;
  /** Full-body portrait (Trust & Recognition) */
  portrait: string;
  /** Public LinkedIn profile */
  linkedin: string;
  /** Background tint class for the quote block on Trust & Recognition */
  quoteBgClass: string;
  /** Staggers the image/text order on Trust & Recognition */
  reversed: boolean;
  /** Optional subtle color correction filter for photo harmony */
  photoFilter?: string;
}

export const founders: Founder[] = [
  {
    firstName: 'Anushka',
    name: 'Anushka Singh',
    headshot: '/images/founders/anushka-singh.png',
    portrait: '/images/founders/anushka-full.png',
    linkedin: 'https://www.linkedin.com/in/anushkasingh1325',
    quoteBgClass: 'bg-surface-container',
    reversed: false,
    photoFilter: 'contrast(1.06) saturate(1.12) brightness(1.03)',
  },
  {
    firstName: 'Durgesh',
    name: 'Durgesh Sharma',
    headshot: '/images/founders/durgesh-sharma.png',
    portrait: '/images/founders/durgesh-full.png',
    linkedin: 'https://www.linkedin.com/in/durgesh-sharma-422716204',
    quoteBgClass: 'bg-surface-container-low',
    reversed: true,
  },
  {
    firstName: 'Kaustav',
    name: 'Kaustav Halder',
    headshot: '/images/founders/kaustav-halder.png',
    portrait: '/images/founders/kaustav-full.png',
    linkedin: 'https://www.linkedin.com/in/kaustav-halder-836904374',
    quoteBgClass: 'bg-surface-container',
    reversed: false,
    photoFilter: 'contrast(1.06) saturate(1.12) brightness(1.03)',
  },
  {
    firstName: 'Khushi',
    name: 'Khushi Rathore',
    headshot: '/images/founders/khushi-rathore.png',
    portrait: '/images/founders/khushi-full.png',
    linkedin: 'https://www.linkedin.com/in/khushi-rathore-b46583377',
    quoteBgClass: 'bg-surface-container-low',
    reversed: true,
  },
];

/** Look up a founder by the first name used in the quotes. */
export const founderByFirstName = (firstName: string): Founder | undefined =>
  founders.find((founder) => founder.firstName === firstName);
