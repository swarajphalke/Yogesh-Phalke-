import { Link, useLocation } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { useLang } from "../context/LangContext";

export default function WorkersStickyButton() {
  const { lang } = useLang();
  const { pathname } = useLocation();
  const isMr = lang === "mr";

  if (pathname.startsWith("/workers")) return null;

  const label = isMr ? "कामगार कक्ष" : "Worker Desk";

  return (
    <div className="fixed bottom-24 right-4 md:bottom-6 md:right-6 z-40">
      <Link
        to="/workers"
        aria-label={isMr ? "कामगार कल्याण कक्ष उघडा" : "Open Worker Welfare Desk"}
        title={isMr ? "कामगार कल्याण कक्ष" : "Worker Welfare Desk"}
        className="kamgar-pill group relative inline-flex items-center gap-2.5 pl-3.5 pr-3 py-2.5 md:pl-4 md:pr-3.5 md:py-2.5 rounded-full backdrop-blur-xl border overflow-hidden transition-all duration-300 hover:-translate-y-0.5 active:scale-95 focus:outline-none focus:ring-2 focus:ring-orange-500/60"
      >
        {/* Subtle shimmer sweep */}
        <span
          aria-hidden="true"
          className="kamgar-sheen pointer-events-none absolute inset-0"
        />

        {/* Live emerald radar dot */}
        <span className="relative flex items-center justify-center h-2.5 w-2.5 shrink-0">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-500/75 dark:bg-emerald-400/75" />
          <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500 dark:bg-emerald-400 shadow-[0_0_8px_rgba(16,185,129,0.7)]" />
        </span>

        {/* Label */}
        <span
          className={`relative z-10 whitespace-nowrap font-semibold leading-none text-[#1c0f07] dark:text-white ${
            isMr
              ? "font-deva text-sm md:text-[15px] translate-y-[2px]"
              : "text-xs md:text-[13px] tracking-wide uppercase"
          }`}
        >
          {label}
        </span>

        {/* Modern action arrow badge */}
        <span className="relative z-10 flex items-center justify-center w-6 h-6 rounded-full bg-gradient-to-br from-orange-500 to-orange-600 text-white shadow-sm shadow-orange-600/30 transition-transform duration-300 group-hover:rotate-12 shrink-0">
          <ArrowUpRight
            size={14}
            strokeWidth={2.5}
            className="transition-transform duration-300 group-hover:translate-x-[1px] group-hover:-translate-y-[1px]"
          />
        </span>
      </Link>

      <style>{`
        .kamgar-pill {
          background: rgba(255, 255, 255, 0.88);
          border-color: rgba(234, 88, 12, 0.28);
          box-shadow:
            0 10px 28px rgba(124, 45, 18, 0.14),
            0 2px 6px rgba(28, 15, 7, 0.06),
            inset 0 1px 0 rgba(255, 255, 255, 0.9);
          animation: kamgarPulseLight 3.2s ease-in-out infinite;
        }

        .kamgar-pill:hover {
          background: rgba(255, 255, 255, 0.96);
          border-color: rgba(234, 88, 12, 0.55);
          box-shadow:
            0 14px 34px rgba(234, 88, 12, 0.22),
            0 4px 10px rgba(28, 15, 7, 0.08),
            inset 0 1px 0 rgba(255, 255, 255, 1);
        }

        html.dark .kamgar-pill {
          background: rgba(22, 9, 3, 0.82);
          border-color: rgba(249, 115, 22, 0.34);
          box-shadow:
            0 12px 32px rgba(0, 0, 0, 0.65),
            0 0 0 1px rgba(249, 115, 22, 0.08),
            inset 0 1px 0 rgba(255, 255, 255, 0.08);
          animation: kamgarPulseDark 3.2s ease-in-out infinite;
        }

        html.dark .kamgar-pill:hover {
          background: rgba(34, 14, 5, 0.92);
          border-color: rgba(251, 146, 60, 0.6);
          box-shadow:
            0 16px 38px rgba(0, 0, 0, 0.75),
            0 0 24px rgba(249, 115, 22, 0.25),
            inset 0 1px 0 rgba(255, 255, 255, 0.14);
        }

        .kamgar-sheen {
          background: linear-gradient(
            115deg,
            transparent 25%,
            rgba(249, 115, 22, 0.14) 50%,
            transparent 75%
          );
          transform: translateX(-120%);
          animation: kamgarSweep 4.2s ease-in-out infinite;
        }

        html.dark .kamgar-sheen {
          background: linear-gradient(
            115deg,
            transparent 25%,
            rgba(255, 255, 255, 0.12) 50%,
            transparent 75%
          );
        }

        @keyframes kamgarPulseLight {
          0%, 100% {
            box-shadow:
              0 10px 28px rgba(124, 45, 18, 0.14),
              0 0 0 0 rgba(234, 88, 12, 0.2),
              inset 0 1px 0 rgba(255, 255, 255, 0.9);
          }
          50% {
            box-shadow:
              0 12px 32px rgba(234, 88, 12, 0.2),
              0 0 0 6px rgba(234, 88, 12, 0),
              inset 0 1px 0 rgba(255, 255, 255, 0.9);
          }
        }

        @keyframes kamgarPulseDark {
          0%, 100% {
            box-shadow:
              0 12px 32px rgba(0, 0, 0, 0.65),
              0 0 0 0 rgba(249, 115, 22, 0.28),
              inset 0 1px 0 rgba(255, 255, 255, 0.08);
          }
          50% {
            box-shadow:
              0 14px 36px rgba(0, 0, 0, 0.72),
              0 0 0 7px rgba(249, 115, 22, 0),
              inset 0 1px 0 rgba(255, 255, 255, 0.08);
          }
        }

        @keyframes kamgarSweep {
          0%, 62% { transform: translateX(-120%); }
          100% { transform: translateX(120%); }
        }

        @media (prefers-reduced-motion: reduce) {
          .kamgar-pill,
          .kamgar-sheen {
            animation: none;
          }
        }
      `}</style>
    </div>
  );
}
