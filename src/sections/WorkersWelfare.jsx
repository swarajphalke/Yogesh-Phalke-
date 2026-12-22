import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { useLang } from "../context/LangContext";
import SectionHeader from "../components/SectionHeader";
import { useReveal } from "../components/useReveal";
import { WhatsappIcon } from "../components/SocialIcons";
import { workerSchemes, workerRights } from "../data/workers";
import {
  ExternalLink,
  FileText,
  CheckCircle2,
  UserCheck,
  Wallet,
  Clock,
  CalendarDays,
  ShieldCheck,
  Gift,
  Award,
  HardHat,
  Scale,
  AlertTriangle,
  Phone,
  LifeBuoy,
  Info,
  Landmark,
} from "lucide-react";

const RIGHT_ICONS = {
  wallet: Wallet,
  clock: Clock,
  calendar: CalendarDays,
  shield: ShieldCheck,
  gift: Gift,
  award: Award,
  hardHat: HardHat,
  scale: Scale,
  alertTriangle: AlertTriangle,
};

function SchemeCard({ scheme, lang, labels }) {
  const ref = useReveal();
  const isMr = lang === "mr";

  return (
    <article
      ref={ref}
      className="reveal glass rounded-2xl p-6 flex flex-col h-full border-t-2 border-orange-500/80 hover-lift"
    >
      {/* Badge & Title */}
      <div className="flex items-start justify-between gap-3 mb-3">
        <span className="tag shrink-0">
          {scheme.badge[lang] || scheme.badge.en}
        </span>
        <div className="w-9 h-9 rounded-xl bg-orange-500/10 border border-orange-500/20 flex items-center justify-center shrink-0">
          <Landmark size={17} className="text-orange-600 dark:text-orange-400" />
        </div>
      </div>

      <h3
        className={`font-display text-lg font-bold text-[#1c0f07] dark:text-white mb-2 leading-snug ${
          isMr ? "font-deva leading-[1.6]" : ""
        }`}
      >
        {scheme.title[lang] || scheme.title.en}
      </h3>

      <p
        className={`text-sm text-[#5c4536] dark:text-white/65 leading-relaxed mb-4 ${
          isMr ? "font-deva" : ""
        }`}
      >
        {scheme.summary[lang] || scheme.summary.en}
      </p>

      {/* Details */}
      <div className="space-y-3 text-xs sm:text-sm flex-1">
        <div className="bg-orange-500/5 dark:bg-white/[0.03] rounded-xl p-3 border border-orange-500/15">
          <div className="flex items-center gap-1.5 text-orange-700 dark:text-orange-400 font-semibold mb-1 text-xs uppercase tracking-wide">
            <UserCheck size={14} className="shrink-0" />
            <span className={isMr ? "font-deva normal-case tracking-normal text-xs" : ""}>
              {labels.eligibility}
            </span>
          </div>
          <p className={`text-[#4a3528] dark:text-white/75 leading-relaxed ${isMr ? "font-deva" : ""}`}>
            {scheme.eligibility[lang] || scheme.eligibility.en}
          </p>
        </div>

        <div>
          <div className="flex items-center gap-1.5 text-orange-700 dark:text-orange-400 font-semibold mb-1 text-xs uppercase tracking-wide">
            <CheckCircle2 size={14} className="shrink-0" />
            <span className={isMr ? "font-deva normal-case tracking-normal text-xs" : ""}>
              {labels.benefits}
            </span>
          </div>
          <p className={`text-[#5c4536] dark:text-white/65 leading-relaxed ${isMr ? "font-deva" : ""}`}>
            {scheme.benefits[lang] || scheme.benefits.en}
          </p>
        </div>

        <div>
          <div className="flex items-center gap-1.5 text-[#7c6557] dark:text-white/50 font-semibold mb-2 text-xs uppercase tracking-wide">
            <FileText size={14} className="shrink-0" />
            <span className={isMr ? "font-deva normal-case tracking-normal text-xs" : ""}>
              {labels.documents}
            </span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {(scheme.documents[lang] || scheme.documents.en).map((doc) => (
              <span
                key={doc}
                className={`px-2.5 py-1 rounded-full text-[11px] bg-white/80 dark:bg-white/5 border border-orange-500/20 text-[#5c4536] dark:text-white/70 ${
                  isMr ? "font-deva" : ""
                }`}
              >
                {doc}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Action Link */}
      <a
        href={scheme.url}
        target="_blank"
        rel="noopener noreferrer"
        className={`mt-5 inline-flex items-center justify-center gap-2 w-full px-4 py-2.5 rounded-xl bg-orange-600/10 hover:bg-orange-600 border border-orange-500/35 hover:border-orange-600 text-orange-700 dark:text-orange-300 hover:text-white dark:hover:text-white text-sm font-semibold transition-all duration-200 ${
          isMr ? "font-deva" : ""
        }`}
      >
        <span>{scheme.portalLabel[lang] || scheme.portalLabel.en}</span>
        <ExternalLink size={14} />
      </a>
    </article>
  );
}

function RightCard({ right, lang }) {
  const ref = useReveal();
  const isMr = lang === "mr";
  const Icon = RIGHT_ICONS[right.icon] || ShieldCheck;

  return (
    <article
      ref={ref}
      className="reveal glass rounded-2xl p-6 flex flex-col h-full border-l-2 border-orange-600 hover-lift"
    >
      <div className="flex items-center gap-3 mb-3">
        <div className="w-10 h-10 rounded-xl bg-orange-500/15 border border-orange-500/25 flex items-center justify-center shrink-0">
          <Icon size={18} className="text-orange-600 dark:text-orange-400" />
        </div>
        <h3
          className={`font-display text-base sm:text-lg font-bold text-[#1c0f07] dark:text-white leading-snug ${
            isMr ? "font-deva leading-[1.6]" : ""
          }`}
        >
          {right.title[lang] || right.title.en}
        </h3>
      </div>

      <p
        className={`text-sm text-[#5c4536] dark:text-white/65 leading-relaxed mb-3 ${
          isMr ? "font-deva" : ""
        }`}
      >
        {right.summary[lang] || right.summary.en}
      </p>

      <ul className="space-y-2 mb-4 flex-1">
        {(right.points[lang] || right.points.en).map((pt) => (
          <li
            key={pt}
            className={`flex items-start gap-2 text-xs sm:text-sm text-[#4a3528] dark:text-white/75 leading-relaxed ${
              isMr ? "font-deva" : ""
            }`}
          >
            <CheckCircle2
              size={14}
              className="text-orange-600 dark:text-orange-400 shrink-0 mt-1"
            />
            <span>{pt}</span>
          </li>
        ))}
      </ul>

      <div
        className={`pt-3 border-t border-orange-500/15 text-xs text-orange-800 dark:text-orange-300/90 leading-relaxed flex items-start gap-2 ${
          isMr ? "font-deva" : ""
        }`}
      >
        <Info size={14} className="shrink-0 mt-0.5 text-orange-600 dark:text-orange-400" />
        <span>{right.action[lang] || right.action.en}</span>
      </div>
    </article>
  );
}

export default function WorkersWelfare({ view = "schemes" }) {
  const { t, lang } = useLang();
  const w = t.workers;
  const isMr = lang === "mr";

  const [schemeFilter, setSchemeFilter] = useState("all");
  const [rightFilter, setRightFilter] = useState("all");

  const filteredSchemes = useMemo(() => {
    if (schemeFilter === "all") return workerSchemes;
    return workerSchemes.filter((s) => s.category === schemeFilter);
  }, [schemeFilter]);

  const filteredRights = useMemo(() => {
    if (rightFilter === "all") return workerRights;
    return workerRights.filter((r) => r.category === rightFilter);
  }, [rightFilter]);

  const schemeFilters = [
    { key: "all", label: w.filterAll, count: workerSchemes.length },
    {
      key: "central",
      label: w.filterCentral,
      count: workerSchemes.filter((s) => s.category === "central").length,
    },
    {
      key: "state",
      label: w.filterState,
      count: workerSchemes.filter((s) => s.category === "state").length,
    },
  ];

  const rightFilters = [
    { key: "all", label: w.filterAll },
    { key: "salary", label: w.rightSalary },
    { key: "socialSecurity", label: w.rightSocial },
    { key: "safety", label: w.rightSafety },
    { key: "protection", label: w.rightProtection },
  ];

  const pillClass = (active) =>
    `px-4 py-1.5 rounded-full text-sm font-medium border transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-orange-500 flex items-center gap-1.5 ${
      isMr ? "font-deva" : ""
    } ${
      active
        ? "bg-orange-600 border-orange-600 text-white shadow-md shadow-orange-600/25"
        : "bg-white/80 dark:bg-white/5 border-orange-500/25 dark:border-orange-500/20 text-[#5c4536] dark:text-white/70 hover:border-orange-500/60 hover:text-orange-600 dark:hover:text-orange-400 hover:bg-orange-500/10"
    }`;

  const navPillClass = (active) =>
    `px-4 py-2 rounded-full text-sm font-semibold border transition-all duration-200 inline-flex items-center justify-center gap-2 leading-none ${
      isMr ? "font-deva" : ""
    } ${
      active
        ? "bg-orange-600 text-white border-orange-600 shadow-md shadow-orange-600/25"
        : "bg-white/85 dark:bg-white/5 border-orange-500/30 text-[#4a3528] dark:text-orange-200 hover:bg-orange-600 hover:text-white hover:border-orange-600"
    }`;

  const devaTextClass = isMr ? "leading-none translate-y-[2px]" : "leading-none";

  return (
    <div className="pattern-bg">
      {/* ===== PAGE INTRO + ROUTE PILLS ===== */}
      <section className="pt-24 md:pt-28 pb-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader heading={w.heading} sub={w.sub} />

          <nav
            aria-label="Workers' welfare pages"
            className="flex flex-wrap items-center justify-center gap-3 -mt-4"
          >
            <Link
              to="/workers/schemes"
              aria-current={view === "schemes" ? "page" : undefined}
              className={navPillClass(view === "schemes")}
            >
              <Landmark size={15} className="shrink-0" />
              <span className={devaTextClass}>{w.jumpSchemes}</span>
            </Link>
            <Link
              to="/workers/rights"
              aria-current={view === "rights" ? "page" : undefined}
              className={navPillClass(view === "rights")}
            >
              <Scale size={15} className="shrink-0" />
              <span className={devaTextClass}>{w.jumpRights}</span>
            </Link>
          </nav>
        </div>
      </section>

      {/* ===== 1. GOVERNMENT SCHEMES PAGE CONTENT ===== */}
      {view === "schemes" && (
        <section id="schemes" className="py-10 md:py-14 pb-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-8">
              <h2
                className={`font-display text-2xl md:text-3xl font-bold text-[#1c0f07] dark:text-white mb-2 ${
                  isMr ? "font-deva" : ""
                }`}
              >
                {w.schemesHeading}
              </h2>
              <p
                className={`text-[#6b5344] dark:text-orange-200/60 text-sm md:text-base max-w-2xl mx-auto ${
                  isMr ? "font-deva" : ""
                }`}
              >
                {w.schemesSub}
              </p>
            </div>

            <div
              role="group"
              aria-label="Filter government schemes"
              className="flex flex-wrap items-center justify-center gap-2.5 mb-10"
            >
              {schemeFilters.map((f) => {
                const active = schemeFilter === f.key;
                return (
                  <button
                    key={f.key}
                    type="button"
                    onClick={() => setSchemeFilter(f.key)}
                    aria-pressed={active}
                    className={pillClass(active)}
                  >
                    <span>{f.label}</span>
                    <span
                      className={`text-xs tabular-nums ${
                        active
                          ? "text-white/85"
                          : "text-[#7c6557] dark:text-white/45"
                      }`}
                    >
                      ({f.count})
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredSchemes.map((scheme) => (
                <SchemeCard
                  key={scheme.id}
                  scheme={scheme}
                  lang={lang}
                  labels={w}
                />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ===== 2. WORKER RIGHTS & LABOUR LAWS PAGE CONTENT ===== */}
      {view === "rights" && (
        <section id="rights" className="py-10 md:py-14 pb-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-8">
              <h2
                className={`font-display text-2xl md:text-3xl font-bold text-[#1c0f07] dark:text-white mb-2 ${
                  isMr ? "font-deva" : ""
                }`}
              >
                {w.rightsHeading}
              </h2>
              <p
                className={`text-[#6b5344] dark:text-orange-200/60 text-sm md:text-base max-w-2xl mx-auto ${
                  isMr ? "font-deva" : ""
                }`}
              >
                {w.rightsSub}
              </p>
            </div>

            <div
              role="group"
              aria-label="Filter worker rights"
              className="flex flex-wrap items-center justify-center gap-2.5 mb-10"
            >
              {rightFilters.map((f) => (
                <button
                  key={f.key}
                  type="button"
                  onClick={() => setRightFilter(f.key)}
                  aria-pressed={rightFilter === f.key}
                  className={pillClass(rightFilter === f.key)}
                >
                  {f.label}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredRights.map((right) => (
                <RightCard key={right.id} right={right} lang={lang} />
              ))}
            </div>

            <p
              className={`mt-8 max-w-4xl mx-auto text-center text-xs text-[#7c6557] dark:text-white/45 bg-orange-500/5 border border-orange-500/15 rounded-xl px-4 py-3 leading-relaxed ${
                isMr ? "font-deva" : ""
              }`}
            >
              {w.disclaimer}
            </p>
          </div>
        </section>
      )}

      {/* ===== HELP DESK CTA ===== */}
      <section className="pb-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="glass rounded-3xl p-8 md:p-10 text-center border border-orange-500/25">
            <div className="w-12 h-12 rounded-2xl bg-orange-500/15 border border-orange-500/25 flex items-center justify-center mx-auto mb-4">
              <LifeBuoy size={24} className="text-orange-600 dark:text-orange-400" />
            </div>
            <h2
              className={`font-display text-2xl md:text-3xl font-bold text-[#1c0f07] dark:text-white mb-2 ${
                isMr ? "font-deva" : ""
              }`}
            >
              {w.helpHeading}
            </h2>
            <p
              className={`text-[#6b5344] dark:text-orange-200/65 text-sm md:text-base max-w-xl mx-auto mb-7 ${
                isMr ? "font-deva" : ""
              }`}
            >
              {w.helpSub}
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <Link
                to="/contact"
                className={`inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-orange-600 to-orange-500 hover:from-orange-500 hover:to-orange-400 text-white text-sm font-semibold shadow-lg shadow-orange-900/20 transition-all duration-200 hover:scale-[1.02] ${
                  isMr ? "font-deva" : ""
                }`}
              >
                <LifeBuoy size={17} className="shrink-0" />
                <span className={devaTextClass}>{w.formTitle}</span>
              </Link>
              <a
                href="tel:+919172539959"
                className={`inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-white/80 dark:bg-white/5 border border-orange-500/30 text-[#4a3528] dark:text-orange-200 hover:bg-orange-500/10 text-sm font-semibold transition-colors ${
                  isMr ? "font-deva" : ""
                }`}
              >
                <Phone size={16} className="shrink-0" />
                <span className={devaTextClass}>{w.callNow}</span>
              </a>
              <a
                href="https://wa.me/919172539959"
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-semibold transition-colors ${
                  isMr ? "font-deva" : ""
                }`}
              >
                <WhatsappIcon size={16} />
                <span className={devaTextClass}>{w.whatsappNow}</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
