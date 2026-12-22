import { Link, useLocation } from "react-router-dom";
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
        className="kamgar-sticky-btn relative inline-flex items-center gap-2.5 px-4 py-2.5 md:px-5 md:py-3 rounded-full bg-gradient-to-r from-orange-600 via-amber-500 to-orange-600 bg-[length:200%_100%] text-white border border-amber-200/50 shadow-[0_10px_30px_rgba(234,88,12,0.48)] hover:shadow-[0_14px_38px_rgba(234,88,12,0.65)] transition-all duration-300 hover:-translate-y-1 hover:scale-[1.03] active:scale-95 focus:outline-none focus:ring-2 focus:ring-amber-300 focus:ring-offset-2 focus:ring-offset-transparent overflow-hidden"
      >
        {/* Shimmer sweep */}
        <span
          aria-hidden="true"
          className="kamgar-shine pointer-events-none absolute inset-0"
        />

        {/* Live status dot */}
        <span className="relative flex items-center justify-center h-2.5 w-2.5 shrink-0">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-300 opacity-85" />
          <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-400 ring-2 ring-white/80" />
        </span>

        {/* Short label */}
        <span
          className={`relative z-10 whitespace-nowrap tracking-wide font-bold leading-none ${
            isMr
              ? "font-deva text-sm md:text-[15px] translate-y-[2px]"
              : "text-xs md:text-sm uppercase"
          }`}
        >
          {label}
        </span>
      </Link>

      <style>{`
        .kamgar-sticky-btn {
          animation: kamgarGradient 4s ease-in-out infinite, kamgarHalo 2.6s ease-in-out infinite;
        }

        .kamgar-shine {
          background: linear-gradient(
            115deg,
            transparent 20%,
            rgba(255, 255, 255, 0.38) 50%,
            transparent 80%
          );
          transform: translateX(-120%);
          animation: kamgarSweep 3.4s ease-in-out infinite;
        }

        @keyframes kamgarGradient {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }

        @keyframes kamgarHalo {
          0%, 100% {
            box-shadow: 0 10px 28px rgba(234, 88, 12, 0.45), 0 0 0 0 rgba(249, 115, 22, 0.45);
          }
          50% {
            box-shadow: 0 14px 36px rgba(234, 88, 12, 0.6), 0 0 0 10px rgba(249, 115, 22, 0);
          }
        }

        @keyframes kamgarSweep {
          0%, 60% { transform: translateX(-120%); }
          100% { transform: translateX(120%); }
        }

        @media (prefers-reduced-motion: reduce) {
          .kamgar-sticky-btn,
          .kamgar-shine {
            animation: none;
          }
        }
      `}</style>
    </div>
  );
}
