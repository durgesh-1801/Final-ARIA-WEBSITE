/** Single source of truth for the Achievements section on Trust & Recognition.
 *
 *  Adding an achievement means adding one object here and dropping the images
 *  into /public/images/recognition (logo) and /public/images/gallery (proof).
 *  The section renders entirely from this array — no layout changes needed. */

/** How a proof image must be framed.
 *  - `certificate`: never cropped (object-fit: contain on a dark backdrop)
 *  - `team`: cropped to fill the frame, keeping faces in view (object-fit: cover) */
export type ProofKind = 'certificate' | 'team';

export interface ExtraProofImage {
  src: string;
  alt?: string;
  kind?: ProofKind;
}

export interface Achievement {
  id: string;
  /** Logo image path, shown inside a fixed-height frame with object-fit: contain */
  logo: string;
  title: string;
  description: string;
  /** Pinned to the bottom of the card, on a shared baseline */
  caption: string;
  /** Optional certificate scan or team photo shown in the proof row */
  proofImage?: string;
  /** Meaningful alt text — required whenever proofImage is set */
  proofAlt?: string;
  /** Framing for the proof image. Defaults to `certificate`. */
  proofKind?: ProofKind;
  /** Override object-fit for a specific item without altering card size */
  proofFit?: 'cover' | 'contain';
  /** Custom backdrop color behind an `object-contain` photo frame */
  proofBg?: string;
  /** Optional object-position for portrait team crops (defaults to 'center 30%') */
  proofPosition?: string;
  /** Optional additional proof photos for the gallery belt & lightbox */
  extraProofImages?: ExtraProofImage[];
}

export const achievements: Achievement[] = [
  {
    id: 'hackhazards-26',
    logo: '/images/recognition/hackhazards-logo.png',
    title: 'Global Rank 6–25 — HACKHAZARDS ‘26',
    description:
      'ARIA, entered under our student hackathon team Kasukabe Defence Group, placed among the top 25 teams — the top 1% of builders — at HACKHAZARDS ‘26, an international hackathon hosted by the NAMESPACE community with 51+ countries, 31,000+ builders, and 2,600+ projects competing.',
    caption: 'Organized by NAMESPACE',
    proofImage: '/images/gallery/event-1.png',
    proofAlt:
      'HACKHAZARDS ‘26 Certificate of Achievement awarded to Durgesh Sharma of team Kasukabe Defence Group for a Global Rank of 6–25, shown beside the NAMESPACE announcement post',
    proofKind: 'certificate',
  },
  {
    id: 'code-capital-coffee',
    logo: '/images/recognition/code-capital-logo.png',
    title: 'Top 100 Nationally — Code Capital and Coffee Buildathon',
    description:
      'ARIA ranked in the top 100 out of 3,000+ participants in a national buildathon hosted by Code Capital and Coffee.',
    caption: 'Hosted by Code Capital and Coffee',
    proofImage: '/images/gallery/event-2.png',
    proofAlt:
      'Think for Bharat 1.0 Certificate of Achievement from Code Capital and Coffee, presented to Durgesh Sharma for a place in the Top 100',
    proofKind: 'certificate',
  },
  {
    id: 'aic-muj-pre-incubation',
    logo: '/images/recognition/aic-muj-logo.png',
    title: 'Selected for Pre-Incubation — AIC-MUJ',
    description:
      'ARIA was selected for the Pre-Incubation Program at AIC-MUJ (Atal Incubation Centre, Manipal University Jaipur). Originally developed as a hackathon project, the team is now working with AIC-MUJ to test, refine, and scale the idea into a viable, real-world solution.',
    caption: 'Atal Incubation Centre, Manipal University Jaipur',
    proofImage: '/images/gallery/event-3.png',
    proofAlt: 'ARIA team members holding the AIC-MUJ pre-incubation selection certificate',
    proofKind: 'team',
  },
  {
    id: 'tea-with-president-v12',
    logo: '/images/recognition/manipal-university-jaipur-logo.png',
    title: 'Felicitated at Tea with President – Version 12',
    description:
      "Our student team (Kasukabe Defence Group) was felicitated by the leadership of Manipal University Jaipur at Tea with President – Version 12, recognising wins at HackHazards '26 and 1st position at the Vibe Coding National Hackathon.",
    caption: 'Manipal University Jaipur',
    proofImage: '/images/gallery/tea-with-president-1.jpg',
    proofAlt: 'Kasukabe Defence Group with Manipal University Jaipur leadership at Tea with President – Version 12',
    proofKind: 'team',
    extraProofImages: [
      {
        src: '/images/gallery/tea-with-president-2.jpg',
        alt: 'Kasukabe Defence Group with Manipal University Jaipur leadership at Tea with President – Version 12',
        kind: 'team',
      },
    ],
  },
  {
    id: 'seva-first-2026',
    logo: '/images/recognition/seva-first-innovation-challenge-logo-dark.png',
    title: 'First Place at Seva First Innovation Challenge 2026',
    description:
      'ARIA AI secured first place at the District Level in the Seva First Innovation Challenge 2026 (Jaipur, Rajasthan), organised by DoIT&C, Government of Rajasthan, under the iStart Rajasthan initiative.',
    caption: 'Seva First Innovation Challenge 2026 · 09 Dec 2026',
    proofImage: '/images/gallery/seva-first-district-2026.jpg',
    proofAlt:
      'Certificate of Achievement awarded to ARIA AI (Durgesh Sharma) for First Prize at the District Level in the Seva First Innovation Challenge 2026, organised by DoIT&C, Government of Rajasthan, under iStart Rajasthan (09-12-2026)',
    proofKind: 'certificate',
  },
  {
    id: 'lifesci-launchpad-2026',
    logo: '/images/recognition/lifesci-launchpad-logo-dark.png',
    title: '4th Prize at LifeSci Launchpad 2026',
    description:
      'ARIA secured 4th Prize and a memento of appreciation at LifeSci Launchpad 2026, organised by AIC-MUJ and Biotechnology and Chemical Engineering, MUJ.',
    caption: 'LifeSci Launchpad 2026',
    proofImage: '/images/gallery/lifesci-launchpad-2026.jpg',
    proofAlt: 'ARIA founder holding the LifeSci Launchpad 2026 prize plaque',
    proofKind: 'team',
    proofFit: 'contain',
    proofBg: '#F3D37E',
  },
  {
    id: 'ecell-muj-pre-incubation',
    logo: '/images/recognition/e-cell-muj-logo-dark.png',
    title: 'Officially Pre-Incubated by E-Cell MUJ',
    description:
      'ARIA has been officially pre-incubated under E-Cell, Manipal University Jaipur, adding a second incubation ecosystem alongside AIC-MUJ.',
    caption: 'E-Cell, Manipal University Jaipur',
    proofImage: '/images/gallery/e-cell-pre-incubation.jpg',
    proofAlt:
      'ARIA team holding their E-Cell MUJ pre-incubation certificates in front of the Manipal University Jaipur building',
    proofKind: 'team',
    proofPosition: 'center 65%',
  },
];

/** Proof images flattened out of the achievements, ready for the proof belt. */
export interface ProofImage {
  id: string;
  src: string;
  alt: string;
  kind: ProofKind;
  fit?: 'cover' | 'contain';
  bgColor?: string;
  objectPosition?: string;
}

export const proofImages: ProofImage[] = achievements.flatMap((achievement) => {
  const primary =
    achievement.proofImage && achievement.proofAlt
      ? [
          {
            id: `${achievement.id}-proof`,
            src: achievement.proofImage,
            alt: achievement.proofAlt,
            kind: achievement.proofKind ?? 'certificate',
            fit: achievement.proofFit,
            bgColor: achievement.proofBg,
            objectPosition: achievement.proofPosition,
          },
        ]
      : [];

  const extras = (achievement.extraProofImages ?? []).map((item, idx) => ({
    id: `${achievement.id}-proof-${idx + 2}`,
    src: item.src,
    alt: item.alt ?? achievement.proofAlt ?? achievement.title,
    kind: item.kind ?? achievement.proofKind ?? 'certificate',
  }));

  return [...primary, ...extras];
});
