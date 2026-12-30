import React, { useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { Language, QuizResultRecord, RealmId } from '../types/quiz';
import { REALMS, PORTAL_BG_PATH } from '../data/realms';
import { UI_COPY } from '../data/i18n';
import { HouseCrest } from './HouseCrest';

interface RealmPortalProps {
  lang: Language;
  history: QuizResultRecord[];
  onSelectRealm: (id: RealmId) => void;
  onOpenHistory: () => void;
}

export const RealmPortal: React.FC<RealmPortalProps> = ({
  lang,
  history,
  onSelectRealm,
  onOpenHistory,
}) => {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const ArrowIcon = lang === 'ar' ? ArrowLeft : ArrowRight;

  // Latest saved result per realm for quiet returning-user strip
  const latestByRealm = REALMS.map((realm) => {
    const rec = history.find((h) => h.realmId === realm.id);
    if (!rec) return null;
    const house = realm.houses.find((h) => h.id === rec.houseId);
    if (!house) return null;
    return { realm, house, rec };
  }).filter((item): item is NonNullable<typeof item> => item !== null);

  return (
    <div className="relative flex-1 overflow-x-clip">
      {/* Sanctuary background backdrop */}
      {!failedImages['portal'] && (
        <img
          src={PORTAL_BG_PATH}
          alt=""
          referrerPolicy="no-referrer"
          aria-hidden="true"
          onError={() => setFailedImages((prev) => ({ ...prev, portal: true }))}
          className="pointer-events-none fixed inset-0 h-full w-full object-cover opacity-30"
        />
      )}
      <div
        className="pointer-events-none fixed inset-0 bg-gradient-to-b from-[#07080c]/75 via-[#07080c]/68 to-[#07080c]/96"
        aria-hidden="true"
      />

      <main className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 pt-8 sm:pt-10 pb-14">
        {/* Hero heading block */}
        <section className="mx-auto max-w-2xl text-center animate-fade-up">
          <p className="text-xs sm:text-sm tracking-wide text-[var(--realm-accent)] mb-2.5">
            {UI_COPY.heroKicker[lang]}
          </p>
          <h1
            dir="ltr"
            className="font-display text-[clamp(2.1rem,4.4vw,3.4rem)] font-semibold leading-[1.15] text-[#f7f2e8] text-balance"
          >
            {UI_COPY.brandTitle}
          </h1>
          <p className="mt-3 text-sm sm:text-base leading-relaxed text-[var(--realm-muted)] max-w-xl mx-auto">
            {UI_COPY.heroSubtitle[lang]}
          </p>
        </section>

        {/* Three Realm Gallery Cards with Unobstructed User Posters */}
        <section
          aria-label={lang === 'ar' ? 'اختر عالمك' : 'Choose your realm'}
          className="mx-auto mt-8 sm:mt-9 max-w-[960px] grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-7"
        >
          {REALMS.map((realm, index) => {
            const imgFailed = failedImages[realm.id];
            const savedRecord = history.find((h) => h.realmId === realm.id);
            const savedHouse = savedRecord
              ? realm.houses.find((h) => h.id === savedRecord.houseId)
              : undefined;

            return (
              <button
                key={realm.id}
                type="button"
                onClick={() => onSelectRealm(realm.id)}
                style={{ animationDelay: `${index * 80}ms` }}
                className="group flex w-full flex-col items-stretch overflow-hidden rounded-xl border border-white/12 bg-[#0d1016]/95 text-start cursor-pointer transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-white/25 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--realm-accent)] animate-fade-up"
              >
                {/* Unobstructed artwork frame so crests and titles inside user posters remain fully clear */}
                <div className="relative w-full aspect-[3/4] overflow-hidden bg-[#12141b]">
                  {!imgFailed ? (
                    <img
                      src={realm.imagePath}
                      alt={`${realm.title[lang]} — ${realm.tagline[lang]}`}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [realm.id]: true }))
                      }
                      className={`h-full w-full object-cover ${realm.imagePosition ?? 'object-center'} transition-transform duration-500 ease-out group-hover:scale-[1.03]`}
                    />
                  ) : (
                    <div
                      className="flex h-full w-full items-center justify-center"
                      style={{
                        background: `radial-gradient(circle at 50% 40%, ${realm.glowRgba}, #0a0c12 75%)`,
                      }}
                    >
                      <span className="font-display text-xl text-[#f4efe6]/80">
                        {realm.title[lang]}
                      </span>
                    </div>
                  )}
                  {/* Very subtle edge vignette so poster meets dark frame softly */}
                  <div
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-[#0d1016] to-transparent"
                    aria-hidden="true"
                  />
                </div>

                {/* Clean dark pedestal panel below image */}
                <div className="flex flex-1 w-full flex-col gap-1.5 p-5 sm:p-6 text-start">
                  <p className="w-full text-xs text-[var(--realm-muted)] text-start">
                    {UI_COPY.realmHousesMeta[realm.id][lang]}
                  </p>

                  <h2 className="w-full font-display text-2xl font-semibold leading-tight text-[#f9f5ec] text-start">
                    {realm.title[lang]}
                  </h2>

                  <p className="w-full text-sm leading-relaxed text-[#cfc7b8] text-start">
                    {realm.tagline[lang]}
                  </p>

                  {savedHouse && (
                    <p
                      className="w-full text-xs pt-1 text-start"
                      style={{ color: realm.accentHex }}
                    >
                      {lang === 'ar'
                        ? `نتيجتك السابقة: ${savedHouse.name.ar}`
                        : `Previous result: ${savedHouse.name.en}`}
                    </p>
                  )}

                  <div
                    className="mt-auto pt-4 border-t border-white/12 flex w-full items-center justify-between text-sm font-medium transition-colors"
                    style={{ color: realm.accentHex }}
                  >
                    <span>{UI_COPY.startQuiz[lang]}</span>
                    <ArrowIcon
                      className={`h-4 w-4 transition-transform duration-200 ${
                        lang === 'ar'
                          ? 'group-hover:-translate-x-1'
                          : 'group-hover:translate-x-1'
                      }`}
                      aria-hidden="true"
                    />
                  </div>
                </div>
              </button>
            );
          })}
        </section>

        {/* Quiet discovered houses strip when user has saved results */}
        {latestByRealm.length > 0 && (
          <section className="mt-14 pt-8 border-t border-white/10 animate-fade-up">
            <div className="flex items-center justify-between gap-4 mb-6">
              <h2 className="font-display text-xl font-semibold text-[#f4efe6]">
                {UI_COPY.savedStripTitle[lang]}
              </h2>
              <button
                type="button"
                onClick={onOpenHistory}
                className="text-sm text-[var(--realm-accent)] hover:underline cursor-pointer whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--realm-accent)] rounded"
              >
                {UI_COPY.navHistory[lang]}
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {latestByRealm.map(({ realm, house, rec }) => (
                <button
                  key={realm.id}
                  type="button"
                  onClick={() => onSelectRealm(realm.id)}
                  className="flex items-center gap-4 rounded-lg border border-white/10 bg-[#0e1017]/80 hover:bg-[#161923] p-4 text-start transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--realm-accent)]"
                >
                  <HouseCrest
                    kind={house.crestKind}
                    imageSrc={house.crestImage}
                    alt={house.name[lang]}
                    crestStyle={house.crestStyle}
                    crestScale={house.crestScale}
                    crestInvert={house.crestInvert}
                    accent={house.accentColor}
                    secondary={house.secondaryColor}
                    size={house.crestStyle === 'banner' ? 42 : 52}
                    variant="thumb"
                  />
                  <div className="min-w-0">
                    <p className="text-xs text-[var(--realm-muted)] truncate">
                      {realm.title[lang]} · <span className="tabular-nums">{UI_COPY.matchLabel(rec.percentage, lang)}</span>
                    </p>
                    <p className="font-display text-base font-semibold text-[#f4efe6] truncate mt-0.5">
                      {house.name[lang]}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </section>
        )}
      </main>
    </div>
  );
};
