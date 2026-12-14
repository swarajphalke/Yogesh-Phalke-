import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ReelCard, ReelsModal } from "./Videos";
import { PressCard, PressModal } from "./Press";
import { useLang } from "../context/LangContext";
import SectionHeader from "../components/SectionHeader";

import { videos } from "../data/videos";
import { pressNotes } from "../data/press";

export default function MediaPreview() {
  const { t, lang } = useLang();
  const [activePressIdx, setActivePressIdx] = useState(null);
  const [activeReelIdx, setActiveReelIdx] = useState(null);

  const previewPress = useMemo(() => pressNotes.slice(0, 4), []);
  const previewVideos = useMemo(
    () => videos.slice().reverse().slice(0, 4),
    [],
  );

  return (
    <section className="py-20 md:py-28 pattern-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader heading={t.nav.media} sub={t.mediaPreview.sub} />

        {/* =========================
            PRESS
        ========================= */}
        <div className="mb-20">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-display font-bold text-[#1c0f07] dark:text-white relative inline-block">
              {t.press.heading}
              <span className="absolute -bottom-2 left-0 w-14 h-[3px] bg-orange-500 rounded-full" />
            </h2>
            <Link
              to="/press"
              className="px-3 py-1.5 rounded-full border border-orange-500/40 text-orange-700 dark:text-orange-300 text-sm font-semibold hover:bg-orange-500/10 transition-colors"
            >
              {t.btn.seeMore}
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 items-start lg:items-stretch gap-6">
            {previewPress.map((note, idx) => (
              <PressCard
                key={note.id}
                note={note}
                lang={lang}
                eagerImage
                onOpen={() => setActivePressIdx(idx)}
              />
            ))}
          </div>
        </div>

        {/* =========================
            VIDEOS
        ========================= */}
        <div>
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-display font-bold text-[#1c0f07] dark:text-white relative inline-block">
              {t.nav.videos}
              <span className="absolute -bottom-2 left-0 w-14 h-[3px] bg-orange-500 rounded-full" />
            </h2>

            <Link
              to="/videos"
              className="px-3 py-1.5 rounded-full border border-orange-500/40 text-orange-700 dark:text-orange-300 text-sm font-semibold hover:bg-orange-500/10 transition-colors"
            >
              {t.btn.seeMore}
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {previewVideos.map((video, idx) => (
              <ReelCard
                key={video.id}
                video={video}
                lang={lang}
                onOpen={() => setActiveReelIdx(idx)}
              />
            ))}
          </div>
        </div>
      </div>

      <PressModal
        notes={previewPress}
        activeIndex={activePressIdx}
        lang={lang}
        onClose={() => setActivePressIdx(null)}
        onChangeIndex={setActivePressIdx}
      />

      <ReelsModal
        videos={previewVideos}
        activeIndex={activeReelIdx}
        lang={lang}
        onClose={() => setActiveReelIdx(null)}
        onChangeIndex={setActiveReelIdx}
      />
    </section>
  );
}
