import { useLang } from "../context/LangContext";
import SectionHeader from "../components/SectionHeader";
import { useReveal } from "../components/useReveal";
import ShimmerImage from "../components/ShimmerImage";
import { idols } from "../data/idols";
import { useState } from "react";

function IdolCard({ img, name, info, quote, delay, lang }) {
  const ref = useReveal();
const [expanded, setExpanded] = useState(false);
  return (
    <div
      ref={ref}
      className="reveal group relative isolate rounded-3xl overflow-hidden bg-[#fdf8f3] dark:bg-[#140600] border border-orange-500/20 dark:border-orange-500/10 hover:border-orange-500/40 shadow-lg shadow-orange-950/10 dark:shadow-none transition-all duration-500 hover:-translate-y-2"
      style={{ transitionDelay: `${delay}ms` }}
    >
      {/* Image Wrapper */}
      <div className="relative w-full overflow-hidden rounded-3xl">
        <ShimmerImage
          src={img}
          alt={`${name.en} - ${quote.en}`}
          title={name.en}
          loading="lazy"
          decoding="async"
          wrapperClassName="w-full rounded-3xl"
          skeletonClassName="rounded-3xl"
          loadingMinHeightClass="min-h-[380px] sm:min-h-[420px]"
          className="w-full h-auto object-cover group-hover:scale-105"
        />

        {/* Gradient Overlay */}
        <div className="absolute inset-0 rounded-3xl bg-gradient-to-t from-[#fdf8f3]/45 via-transparent dark:from-[#140600]/60 dark:via-[#140600]/20 to-transparent pointer-events-none"></div>
      </div>

      {/* Content */}
      <div className="absolute bottom-0 left-0 w-full p-5">
        <div className="bg-[#fdf8f3]/95 dark:bg-[#1a0700]/90 border border-orange-500/25 dark:border-orange-500/20 rounded-2xl p-5 shadow-xl">
          {/* Name */}
          <h3 className="text-[#1c0f07] dark:text-white text-xl font-semibold mb-1 tracking-wide">
            {name[lang]}
          </h3>

          <div className="w-10 h-[2px] bg-orange-500 mb-3"></div>

          {/* Desktop */}
          <div className="hidden md:block">
            <p className="text-[#4a3528] dark:text-white/70 text-sm leading-relaxed mb-3">
              {info[lang]}
            </p>

            <p className="text-orange-600 dark:text-orange-400 text-sm italic leading-relaxed">
              “{quote[lang]}”
            </p>
          </div>

          {/* Mobile */}
          <div className="md:hidden">
            {!expanded ? (
              <button
                onClick={() => setExpanded(true)}
                className="text-orange-600 dark:text-orange-400 text-sm font-medium hover:text-orange-500 dark:hover:text-orange-300 transition-colors"
              >
                {lang === "mr" ? "पुढे वाचा" : "Read More"}
              </button>
            ) : (
              <>
                <p className="text-[#4a3528] dark:text-white/70 text-sm leading-relaxed mb-3">
                  {info[lang]}
                </p>

                <p className="text-orange-600 dark:text-orange-400 text-sm italic leading-relaxed">
                  “{quote[lang]}”
                </p>
                <button
                  onClick={() => setExpanded(false)}
                  className="mt-3 text-orange-600 dark:text-orange-400 text-sm font-medium hover:text-orange-500 dark:hover:text-orange-300 transition-colors"
                >
                  {lang === "mr" ? "कमी वाचा" : "Read Less"}
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Idols() {
  const { t, lang } = useLang(); 
 
  return (
    <section id="idols" className="py-20 md:py-24 pattern-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader heading={t.idol.heading} sub={t.idol.sub} />

        <div className="grid sm:grid-cols-3 gap-6 mt-10">
          {idols.map((i, index) => (
            <IdolCard key={i.id} {...i} lang={lang} delay={index * 100} />
          ))}
        </div>
      </div>
    </section>
  );
}