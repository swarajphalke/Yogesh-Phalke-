import { useState, useEffect, useMemo } from "react";
import { useLang } from "../context/LangContext";
import SectionHeader from "../components/SectionHeader";
import { useReveal } from "../components/useReveal";
import ShimmerImage from "../components/ShimmerImage";
import { pressNotes } from "../data/press";
import {
  Newspaper,
  Calendar,
  X,
  ChevronLeft,
  ChevronRight,
  ZoomIn,
  Search,
} from "lucide-react";

export function PressCard({ note, lang, onOpen, eagerImage = false }) {
  const ref = useReveal();

  return (
    <div
      ref={ref}
      onClick={onOpen}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onOpen();
        }
      }}
      className="reveal group glass rounded-2xl overflow-hidden hover-lift border-l-2 border-orange-600 cursor-pointer flex flex-col h-full focus:outline-none focus:ring-2 focus:ring-orange-500"
    >
      {/* IMAGE */}
      <div className="relative w-full lg:h-44 overflow-hidden bg-orange-950/10 dark:bg-black/30 shrink-0">
        <ShimmerImage
          src={note.image}
          alt={note.title?.[lang] ?? note.title?.en ?? "Press clipping"}
          title={note.title?.[lang] ?? note.title?.en}
          loading={eagerImage ? "eager" : "lazy"}
          decoding="async"
          wrapperClassName="w-full lg:h-full"
          loadingMinHeightClass="min-h-[180px] lg:min-h-0"
          className="w-full h-auto lg:h-full lg:object-cover block group-hover:scale-[1.03]"
        />
        <div className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/55 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
          <ZoomIn size={15} />
        </div>
      </div>

      {/* CONTENT */}
      <div className="p-4 flex-1 flex flex-col">
        <div className="flex items-center mb-2 gap-2">
          {/* LEFT (Source) */}
          <div className="flex items-center gap-1.5 text-orange-600 dark:text-orange-400 min-w-0 flex-1">
            <Newspaper size={14} className="shrink-0" />
            <span className="text-xs font-semibold truncate">
              {note.source}
            </span>
          </div>

          {/* RIGHT (Date) */}
          <div className="flex items-center gap-1 text-[#7c6557] dark:text-white/45 text-xs whitespace-nowrap">
            <Calendar size={11} />
            <span>{note.date}</span>
          </div>
        </div>

        <h3
          className={`text-[#1c0f07] dark:text-white font-semibold text-sm lg:line-clamp-2 pt-0.5 mb-1 group-hover:text-orange-600 dark:group-hover:text-orange-400 transition-colors ${
            lang === "mr" ? "font-deva leading-[1.7]" : "leading-relaxed"
          }`}
        >
          {note.title[lang] || note.title.en}
        </h3>

        <p
          className={`text-[#5c4536] dark:text-white/55 text-xs lg:line-clamp-3 leading-relaxed ${
            lang === "mr" ? "font-deva" : ""
          }`}
        >
          {note.desc[lang] || note.desc.en}
        </p>
      </div>
    </div>
  );
}

export function PressModal({
  notes,
  activeIndex,
  lang,
  onClose,
  onChangeIndex,
}) {
  const isOpen =
    activeIndex !== null && activeIndex >= 0 && activeIndex < notes.length;

  useEffect(() => {
    if (!isOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowLeft") {
        onChangeIndex((activeIndex - 1 + notes.length) % notes.length);
      } else if (e.key === "ArrowRight") {
        onChangeIndex((activeIndex + 1) % notes.length);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen, activeIndex, notes.length, onClose, onChangeIndex]);

  if (!isOpen) return null;

  const note = notes[activeIndex];
  const prev = () => onChangeIndex((activeIndex - 1 + notes.length) % notes.length);
  const next = () => onChangeIndex((activeIndex + 1) % notes.length);

  return (
    <div
      className="fixed inset-0 bg-black/90 backdrop-blur-sm z-50 flex items-center justify-center p-3 sm:p-6"
      onClick={onClose}
    >
      {/* CLOSE BUTTON */}
      <button
        type="button"
        aria-label="Close image"
        onClick={onClose}
        className="absolute top-4 right-4 z-50 text-white bg-white/10 hover:bg-orange-500/30 border border-white/15 p-2 rounded-full transition-colors"
      >
        <X size={20} />
      </button>

      {/* COUNTER */}
      <div className="absolute top-5 left-1/2 -translate-x-1/2 z-50 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-white/80 text-xs font-medium tabular-nums">
        {activeIndex + 1} / {notes.length}
      </div>

      {/* PREV */}
      {notes.length > 1 && (
        <button
          type="button"
          aria-label="Previous press clipping"
          onClick={(e) => {
            e.stopPropagation();
            prev();
          }}
          className="absolute left-2 sm:left-6 top-1/2 -translate-y-1/2 z-50 w-10 h-10 rounded-full bg-white/15 hover:bg-orange-500 border border-white/20 flex items-center justify-center text-white transition-colors"
        >
          <ChevronLeft size={20} />
        </button>
      )}

      {/* READER CARD */}
      <div
        className="relative max-w-4xl w-full max-h-[88vh] flex flex-col items-center gap-3"
        onClick={(e) => e.stopPropagation()}
      >
        <ShimmerImage
          src={note.image}
          alt={note.title?.[lang] ?? note.title?.en ?? "Press clipping"}
          title={note.title?.[lang] ?? note.title?.en}
          loading="eager"
          decoding="async"
          wrapperClassName="inline-flex items-center justify-center max-w-full rounded-2xl overflow-hidden"
          skeletonClassName="rounded-2xl"
          loadingMinHeightClass="min-w-[260px] min-h-[220px] sm:min-w-[420px] sm:min-h-[300px]"
          className="max-w-full max-h-[66vh] rounded-2xl object-contain shadow-2xl border border-white/10"
        />

        <div className="w-full max-w-2xl bg-[#160800]/90 border border-orange-500/25 rounded-2xl px-4 py-3 text-center">
          <div className="flex items-center justify-center gap-3 text-xs mb-1">
            <span className="text-orange-400 font-semibold">{note.source}</span>
            <span className="text-white/30">•</span>
            <span className="text-white/60">{note.date}</span>
          </div>
          <h3
            className={`text-white font-semibold text-sm sm:text-base mb-1 ${
              lang === "mr" ? "font-deva" : ""
            }`}
          >
            {note.title[lang] || note.title.en}
          </h3>
          <p
            className={`text-white/65 text-xs sm:text-sm ${
              lang === "mr" ? "font-deva" : ""
            }`}
          >
            {note.desc[lang] || note.desc.en}
          </p>
        </div>
      </div>

      {/* NEXT */}
      {notes.length > 1 && (
        <button
          type="button"
          aria-label="Next press clipping"
          onClick={(e) => {
            e.stopPropagation();
            next();
          }}
          className="absolute right-2 sm:right-6 top-1/2 -translate-y-1/2 z-50 w-10 h-10 rounded-full bg-white/15 hover:bg-orange-500 border border-white/20 flex items-center justify-center text-white transition-colors"
        >
          <ChevronRight size={20} />
        </button>
      )}
    </div>
  );
}

function getNoteYear(note) {
  const match = note.date?.match(/\b(\d{4})\b/);
  return match ? match[1] : "";
}

export default function Press() {
  const { t, lang } = useLang();
  const isMr = lang === "mr";
  const [selectedYear, setSelectedYear] = useState("all");
  const [selectedSource, setSelectedSource] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(null);

  const { years, counts, sources } = useMemo(() => {
    const yearCounts = {};
    const sourceSet = new Set();
    for (const note of pressNotes) {
      const year = getNoteYear(note);
      if (year) {
        yearCounts[year] = (yearCounts[year] || 0) + 1;
      }
      if (note.source) sourceSet.add(note.source);
    }
    const sortedYears = Object.keys(yearCounts).sort(
      (a, b) => Number(b) - Number(a),
    );
    const sortedSources = Array.from(sourceSet).sort((a, b) =>
      a.localeCompare(b),
    );
    return { years: sortedYears, counts: yearCounts, sources: sortedSources };
  }, []);

  const filteredNotes = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return pressNotes.filter((note) => {
      if (selectedYear !== "all" && getNoteYear(note) !== selectedYear) {
        return false;
      }
      if (selectedSource !== "all" && note.source !== selectedSource) {
        return false;
      }
      if (!q) return true;
      const haystack = [
        note.title?.en,
        note.title?.mr,
        note.desc?.en,
        note.desc?.mr,
        note.source,
        note.date,
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [selectedYear, selectedSource, searchQuery]);

  const hasActiveFilters =
    selectedYear !== "all" ||
    selectedSource !== "all" ||
    searchQuery.trim() !== "";

  const handleSelectYear = (year) => {
    setSelectedYear(year);
    setActiveIndex(null);
  };

  const handleSelectSource = (e) => {
    setSelectedSource(e.target.value);
    setActiveIndex(null);
  };

  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value);
    setActiveIndex(null);
  };

  const clearAllFilters = () => {
    setSelectedYear("all");
    setSelectedSource("all");
    setSearchQuery("");
    setActiveIndex(null);
  };

  return (
    <section id="press" className="py-20 md:py-28 pattern-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader heading={t.press.heading} sub={t.press.sub} />

        {/* SEARCH & NEWSPAPER SOURCE FILTER */}
        <div className="max-w-3xl mx-auto mb-6 flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search
              size={16}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#7c6557] dark:text-white/40 pointer-events-none"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={handleSearchChange}
              placeholder={t.press.searchPlaceholder}
              aria-label={t.press.searchPlaceholder}
              className={`w-full pl-10 pr-4 py-2.5 rounded-full bg-white/85 dark:bg-white/5 border border-orange-500/25 dark:border-orange-500/20 text-[#1c0f07] dark:text-white text-sm placeholder-[#9c8577] dark:placeholder-white/35 focus:outline-none focus:border-orange-500/60 focus:ring-2 focus:ring-orange-500/20 transition-colors ${
                isMr ? "font-deva" : ""
              }`}
            />
          </div>

          <select
            value={selectedSource}
            onChange={handleSelectSource}
            aria-label={t.press.allSources}
            className={`sm:w-52 px-4 py-2.5 rounded-full bg-white dark:bg-[#1b0b04] border border-orange-500/25 dark:border-orange-500/20 text-[#4a3528] dark:text-white/85 text-sm focus:outline-none focus:border-orange-500/60 focus:ring-2 focus:ring-orange-500/20 transition-colors ${
              isMr ? "font-deva" : ""
            }`}
          >
            <option value="all">{t.press.allSources}</option>
            {sources.map((src) => (
              <option key={src} value={src}>
                {src}
              </option>
            ))}
          </select>
        </div>

        {/* YEAR FILTER BAR */}
        <div
          role="group"
          aria-label="Filter press notes by year"
          className="flex flex-wrap items-center justify-center gap-2.5 mb-10"
        >
          <button
            type="button"
            onClick={() => handleSelectYear("all")}
            aria-pressed={selectedYear === "all"}
            className={`px-4 py-1.5 rounded-full text-sm font-medium border transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-orange-500 flex items-center gap-1.5 ${
              isMr ? "font-deva" : ""
            } ${
              selectedYear === "all"
                ? "bg-orange-600 border-orange-600 text-white shadow-md shadow-orange-600/25"
                : "bg-white/80 dark:bg-white/5 border-orange-500/25 dark:border-orange-500/20 text-[#5c4536] dark:text-white/70 hover:border-orange-500/60 hover:text-orange-600 dark:hover:text-orange-400 hover:bg-orange-500/10"
            }`}
          >
            <span>{t.press.all}</span>
            <span
              className={`text-xs tabular-nums ${
                selectedYear === "all"
                  ? "text-white/85"
                  : "text-[#7c6557] dark:text-white/45"
              }`}
            >
              ({pressNotes.length})
            </span>
          </button>

          {years.map((year) => {
            const isActive = selectedYear === year;
            return (
              <button
                key={year}
                type="button"
                onClick={() => handleSelectYear(year)}
                aria-pressed={isActive}
                className={`px-4 py-1.5 rounded-full text-sm font-medium border transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-orange-500 flex items-center gap-1.5 tabular-nums ${
                  isActive
                    ? "bg-orange-600 border-orange-600 text-white shadow-md shadow-orange-600/25"
                    : "bg-white/80 dark:bg-white/5 border-orange-500/25 dark:border-orange-500/20 text-[#5c4536] dark:text-white/70 hover:border-orange-500/60 hover:text-orange-600 dark:hover:text-orange-400 hover:bg-orange-500/10"
                }`}
              >
                <span>{year}</span>
                <span
                  className={`text-xs tabular-nums ${
                    isActive
                      ? "text-white/85"
                      : "text-[#7c6557] dark:text-white/45"
                  }`}
                >
                  ({counts[year]})
                </span>
              </button>
            );
          })}

          {hasActiveFilters && (
            <button
              type="button"
              onClick={clearAllFilters}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border border-orange-500/35 text-orange-700 dark:text-orange-300 hover:bg-orange-500/10 transition-colors flex items-center gap-1 ${
                isMr ? "font-deva" : ""
              }`}
            >
              <X size={13} />
              <span>{t.press.clearFilters}</span>
            </button>
          )}
        </div>

        {/* CLEAN 4-COLUMN GRID OR EMPTY STATE */}
        {filteredNotes.length === 0 ? (
          <div className="glass rounded-2xl p-10 text-center max-w-md mx-auto">
            <p
              className={`text-[#5c4536] dark:text-white/70 text-sm mb-4 ${
                isMr ? "font-deva" : ""
              }`}
            >
              {t.press.noResults}
            </p>
            <button
              type="button"
              onClick={clearAllFilters}
              className={`px-5 py-2 rounded-full bg-orange-600 hover:bg-orange-500 text-white text-sm font-semibold transition-colors ${
                isMr ? "font-deva" : ""
              }`}
            >
              {t.press.clearFilters}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 items-start lg:items-stretch gap-6">
            {filteredNotes.map((note, idx) => (
              <PressCard
                key={note.id}
                note={note}
                lang={lang}
                onOpen={() => setActiveIndex(idx)}
              />
            ))}
          </div>
        )}
      </div>

      <PressModal
        notes={filteredNotes}
        activeIndex={activeIndex}
        lang={lang}
        onClose={() => setActiveIndex(null)}
        onChangeIndex={setActiveIndex}
      />
    </section>
  );
}
