import React, { useMemo, useState } from 'react';
import { ImageLightbox } from './ImageLightbox';
import { achievements } from '../data/achievements';

/** Clean, verifiable Achievements grid. Every proof image lives directly inside
 *  the achievement it supports—no detached counter-scrolling belts or clipped clones. */
export const AchievementsSection: React.FC = () => {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const lightboxImages = useMemo(() => {
    const list: { src: string; alt: string; achievementId: string }[] = [];
    for (const item of achievements) {
      if (item.proofImage && item.proofAlt) {
        list.push({ src: item.proofImage, alt: item.proofAlt, achievementId: item.id });
      }
      if (item.extraProofImages) {
        for (const extra of item.extraProofImages) {
          list.push({
            src: extra.src,
            alt: extra.alt ?? item.proofAlt ?? item.title,
            achievementId: item.id,
          });
        }
      }
    }
    return list;
  }, []);

  const firstProofIndexById = useMemo(() => {
    const map = new Map<string, number>();
    lightboxImages.forEach((img, idx) => {
      if (!map.has(img.achievementId)) map.set(img.achievementId, idx);
    });
    return map;
  }, [lightboxImages]);

  return (
    <section
      className="py-14 lg:py-20 px-5 sm:px-6 lg:px-10 bg-[#151314]"
      aria-labelledby="achievements-heading"
    >
      <div className="mx-auto max-w-[1200px]">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 border-b border-[#3A2A2D]">
          <div>
            <h2
              id="achievements-heading"
              className="font-heading font-bold tracking-[-0.02em] text-[clamp(1.75rem,3vw,2.35rem)] text-[#F2EDE9]"
            >
              Achievements
            </h2>
            <p className="font-body text-[15.5px] text-[#D8D3D0] mt-2 max-w-[60ch]">
              Select any proof button to inspect the certificate or team photo alongside the milestone.
            </p>
          </div>
          <span className="font-heading text-[13px] font-medium text-[#B8B0AD] tabular-nums">
            {achievements.length} milestones
          </span>
        </div>

        <ul className="divide-y divide-[#3A2A2D] list-none m-0 p-0">
          {achievements.map((achievement) => {
            const proofIdx = firstProofIndexById.get(achievement.id);
            const hasMultiple =
              (achievement.extraProofImages?.length ?? 0) > 0 && achievement.proofImage;

            return (
              <li
                key={achievement.id}
                className="py-8 grid grid-cols-1 md:grid-cols-[168px_1fr_auto] gap-5 md:gap-8 items-start md:items-center"
              >
                {/* Logo tile */}
                <div className="w-[152px] h-[72px] rounded-lg bg-[#0C0A0B] border border-[#3A2A2D] flex items-center justify-center px-3.5 py-2 shrink-0">
                  <img
                    src={achievement.logo}
                    alt={`${achievement.caption} logo`}
                    width={128}
                    height={52}
                    decoding="async"
                    className="h-auto max-h-12 w-auto max-w-full object-contain"
                  />
                </div>

                {/* Copy */}
                <div className="min-w-0">
                  <p className="font-heading text-[12px] font-semibold uppercase tracking-[0.1em] text-[#C8934F] mb-1.5">
                    {achievement.caption}
                  </p>
                  <h3 className="font-heading font-semibold text-[19px] md:text-[21px] text-[#F2EDE9] leading-snug mb-2">
                    {achievement.title}
                  </h3>
                  <p className="font-body text-[15px] text-[#D8D3D0] leading-[1.6] max-w-[66ch]">
                    {achievement.description}
                  </p>
                </div>

                {/* Direct proof trigger */}
                <div className="shrink-0 md:justify-self-end">
                  {proofIdx !== undefined ? (
                    <button
                      type="button"
                      onClick={() => setLightboxIndex(proofIdx)}
                      className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#3A2A2D] bg-[#0C0A0B] text-[13.5px] font-heading font-semibold text-[#F2EDE9] hover:border-[#FFB2B8] hover:text-[#FFB2B8] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFB2B8]"
                    >
                      <span className="material-symbols-outlined !text-[18px] leading-none" aria-hidden="true">
                        {achievement.proofKind === 'team' ? 'photo_camera' : 'workspace_premium'}
                      </span>
                      <span>
                        {achievement.proofKind === 'team'
                          ? hasMultiple
                            ? 'View photos'
                            : 'View photo'
                          : 'View proof'}
                      </span>
                    </button>
                  ) : (
                    <span className="inline-flex items-center min-h-[44px] px-4 py-2 rounded-full border border-[#3A2A2D]/60 text-[13px] font-heading font-medium text-[#B8B0AD]">
                      Photo coming soon
                    </span>
                  )}
                </div>
              </li>
            );
          })}
        </ul>
      </div>

      <ImageLightbox
        images={lightboxImages.map(({ src, alt }) => ({ src, alt }))}
        index={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={setLightboxIndex}
      />
    </section>
  );
};
