import { useState, useEffect } from "react";
import { X } from "lucide-react";
import { useLang } from "../context/LangContext";
import SectionHeader from "../components/SectionHeader";
import { useReveal } from "../components/useReveal";
import ShimmerImage from "../components/ShimmerImage";
import { banners } from "../data/banners";

/* =========================
   Banner Card Component
========================= */
function BannerCard({ item, lang, onClick }) {
  const ref = useReveal();

  return (
    <div
      ref={ref}
      onClick={() => onClick(item)}
      className="reveal group relative rounded-2xl overflow-hidden aspect-video hover-lift cursor-pointer bg-orange-950/10 dark:bg-[#1a0a00]"
    >
      {/* Image */}
      <ShimmerImage
        bare
        src={item.image}
        alt={`Yogesh Phalke - ${item.title[lang] || item.title.en}`}
        title={item.title[lang] || item.title.en}
        loading="lazy"
        decoding="async"
        className="w-full h-full object-cover group-hover:scale-105"
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

      {/* Text */}
      <div className="absolute inset-x-0 bottom-0 p-4">
        <div className="flex items-center gap-2 mb-1">
          <div className="h-0.5 w-6 bg-orange-500" />
          <span
            className={`text-orange-400 font-medium ${
              lang === "mr" ? "font-deva text-sm" : "text-xs uppercase tracking-wider"
            }`}
          >
            {lang === "mr" ? "शिव कामगार सेना" : "Shiv Kamgar Sena"}
          </span>
        </div>

        <h3
          className={`text-white font-semibold text-sm md:text-base ${
            lang === "mr" ? "font-deva" : ""
          }`}
        >
          {item.title[lang] || item.title.en}
        </h3>
      </div>
    </div>
  );
}

/* =========================
   Image Modal Component
========================= */
function ImageModal({ selected, lang, onClose }) {
  useEffect(() => {
    if (!selected) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selected, onClose]);

  if (!selected) return null;

  return (
    <div
      className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <button
        aria-label="Close image"
        onClick={onClose}
        className="absolute top-4 right-4 text-white bg-white/10 hover:bg-white/20 p-2 rounded-full transition-colors"
      >
        <X size={20} />
      </button>
      <div onClick={(e) => e.stopPropagation()}>
        <ShimmerImage
          src={selected.image}
          alt={`Yogesh Phalke - ${selected.title[lang] || selected.title.en}`}
          title={selected.title[lang] || selected.title.en}
          loading="eager"
          decoding="async"
          wrapperClassName="inline-flex items-center justify-center max-w-full rounded-lg overflow-hidden"
          skeletonClassName="rounded-lg"
          loadingMinHeightClass="min-w-[260px] min-h-[180px] sm:min-w-[440px] sm:min-h-[260px]"
          className="max-w-full max-h-[85vh] rounded-lg shadow-lg object-contain"
        />
      </div>
    </div>
  );
}

/* =========================
   Main Component
========================= */
export default function Banners() {
  const { t, lang } = useLang();
  const [selected, setSelected] = useState(null);

  return (
    <section id="banners" className="py-20 md:py-28 pattern-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader heading={t.banners.heading} sub={t.banners.sub} />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {banners.map((b) => (
            <BannerCard key={b.id} item={b} lang={lang} onClick={setSelected} />
          ))}
        </div>
      </div>

      {/* Modal */}
      <ImageModal selected={selected} lang={lang} onClose={() => setSelected(null)} />
    </section>
  );
}
