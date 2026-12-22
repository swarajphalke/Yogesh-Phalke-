import { useState, useEffect, useRef } from "react";
import { Home, Briefcase, PlayCircle, User, Sun, Moon, Globe } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { useLang } from "../context/LangContext";

export default function Navbar() {
  const { lang, toggle, t, theme, toggleTheme } = useLang();
  const { pathname } = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [dropdownState, setDropdownState] = useState(null);
  const topNavRef = useRef(null);
  const bottomNavRef = useRef(null);
  const lastScrollY = useRef(0);

  const dropdown = dropdownState?.path === pathname ? dropdownState.name : null;
  const closeDropdown = () => setDropdownState(null);
  const toggleDropdown = (name) =>
    setDropdownState((prev) =>
      prev?.path === pathname && prev?.name === name
        ? null
        : { name, path: pathname }
    );

  useEffect(() => {
    lastScrollY.current = window.scrollY;
    const onScroll = () => {
      const currentY = Math.max(0, window.scrollY);
      const nextScrolled = currentY > 50;
      setScrolled((prev) => (prev === nextScrolled ? prev : nextScrolled));

      const delta = currentY - lastScrollY.current;
      if (currentY <= 50) {
        setHidden(false);
      } else if (delta > 6 && currentY > 80) {
        setHidden(true);
        setDropdownState(null);
      } else if (delta < -6) {
        setHidden(false);
      }
      lastScrollY.current = currentY;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!dropdown) return;
    const handlePointerDown = (e) => {
      const inTop = topNavRef.current?.contains(e.target);
      const inBottom = bottomNavRef.current?.contains(e.target);
      if (!inTop && !inBottom) setDropdownState(null);
    };
    const handleKeyDown = (e) => {
      if (e.key === "Escape") setDropdownState(null);
    };
    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [dropdown]);

  const activities = [
    // { name: "work", label: t.nav.work, path: "/social-work" },
    { name: "workers", label: t.nav.workers, path: "/workers" },
    { name: "banners", label: t.nav.banners, path: "/campaigns" },
  ];

  const media = [
    { name: "videos", label: t.nav.videos, path: "/videos" },
    { name: "press", label: t.nav.press, path: "/press" },
    { name: "gallery", label: t.nav.gallery, path: "/gallery" },
  ];

  const isMediaActive = media.some((item) => item.path === pathname);
  const isActivitiesActive = activities.some((item) => item.path === pathname);

  return (
    <>
      {/* ================= TOP NAVBAR ================= */}
      <nav
        ref={topNavRef}
        className={`fixed top-0 left-0 right-0 z-50 transition-[transform,background-color] duration-300 ${
          hidden ? "-translate-y-full" : "translate-y-0"
        } ${
          scrolled
            ? "bg-[#fdf8f3]/95 dark:bg-[#0f0500]/95 backdrop-blur-sm shadow-lg shadow-orange-950/10 dark:shadow-black/40"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-3 group">
              <img
                src="/images/icon/logo.png"
                alt="Shisvena Official Logo"
                className="w-12 h-12 object-cover rounded-full shadow-lg"
              />
              <div className="sm:block">
                <div className="text-[#1c0f07] dark:text-white text-sm font-semibold tracking-wide font-display">
                  Yogesh Phalke
                </div>
                <div className="text-orange-600 dark:text-orange-400 text-xs font-deva">
                  जिल्हाध्यक्ष, सातारा
                </div>
              </div>
            </Link>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-6">
              <Link
                to="/"
                className={`nav-link ${pathname === "/" ? "!text-orange-600 dark:!text-orange-400" : "text-[#1c0f07]/80 dark:text-white/80"} hover:text-orange-600 dark:hover:text-orange-400`}
              >
                {t.nav.home}
              </Link>

              {/* Media */}
              <div className="relative">
                <button
                  onClick={() => toggleDropdown("media")}
                  aria-expanded={dropdown === "media"}
                  className={`nav-link ${isMediaActive ? "!text-orange-600 dark:!text-orange-400" : "text-[#1c0f07]/80 dark:text-white/80"} hover:text-orange-600 dark:hover:text-orange-400`}
                >
                  {t.nav.media} ▼
                </button>

                {dropdown === "media" && (
                  <div className="absolute top-10 left-0 w-48 bg-white dark:bg-[#1a0a00] border border-orange-500/25 dark:border-orange-500/20 rounded-lg shadow-lg overflow-hidden">
                    {media.map((item) => (
                      <Link
                        key={item.name}
                        to={item.path}
                        onClick={closeDropdown}
                        className={`block px-4 py-2 hover:text-orange-600 dark:hover:text-orange-400 hover:bg-orange-500/10 ${
                          pathname === item.path ? "text-orange-600 dark:text-orange-400 bg-orange-500/10" : "text-[#1c0f07]/80 dark:text-white/80"
                        }`}
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              {/* Activities */}
              <div className="relative">
                <button
                  onClick={() => toggleDropdown("act")}
                  aria-expanded={dropdown === "act"}
                  className={`nav-link ${isActivitiesActive ? "!text-orange-600 dark:!text-orange-400" : "text-[#1c0f07]/80 dark:text-white/80"} hover:text-orange-600 dark:hover:text-orange-400`}
                >
                  {t.nav.activities} ▼
                </button>

                {dropdown === "act" && (
                  <div className="absolute top-10 left-0 w-48 bg-white dark:bg-[#1a0a00] border border-orange-500/25 dark:border-orange-500/20 rounded-lg shadow-lg overflow-hidden">
                    {activities.map((item) => (
                      <Link
                        key={item.name}
                        to={item.path}
                        onClick={closeDropdown}
                        className={`block px-4 py-2 hover:text-orange-600 dark:hover:text-orange-400 hover:bg-orange-500/10 ${
                          pathname === item.path ? "text-orange-600 dark:text-orange-400 bg-orange-500/10" : "text-[#1c0f07]/80 dark:text-white/80"
                        }`}
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              <Link
                to="/contact"
                className={`nav-link ${pathname === "/contact" ? "!text-orange-600 dark:!text-orange-400" : "text-[#1c0f07]/80 dark:text-white/80"} hover:text-orange-600 dark:hover:text-orange-400`}
              >
                {t.nav.contact}
              </Link>
            </div>

            {/* Right Controls */}
            <div className="flex items-center gap-2 sm:gap-3">
              <button
                onClick={toggleTheme}
                aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
                title={theme === "dark" ? "Light theme" : "Dark theme"}
                className="p-2 rounded-full border border-orange-500/40 text-orange-600 dark:text-orange-300 hover:bg-orange-500/10 transition-colors"
              >
                {theme === "dark" ? <Sun size={15} /> : <Moon size={15} />}
              </button>
              <button
                onClick={toggle}
                aria-label={lang === "en" ? "Switch to Marathi" : "Switch to English"}
                title={lang === "en" ? "मराठीमध्ये पहा" : "Switch to English (EN)"}
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full border border-orange-500/40 text-orange-700 dark:text-orange-300 text-xs font-semibold hover:bg-orange-500/10 transition-colors"
              >
                <Globe size={14} />
                <span>{lang === "en" ? "मराठी" : "EN"}</span>
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* ================= BOTTOM NAV (ONLY MOBILE < md) ================= */}
      <div
        ref={bottomNavRef}
        className="md:hidden fixed bottom-4 left-1/2 -translate-x-1/2 w-[92%] max-w-sm z-50"
      >
        <div
          className="grid grid-cols-4 gap-1 p-1.5
          bg-[#fdf8f3]/90 dark:bg-[#160800]/90 backdrop-blur-md
          border border-orange-500/20 dark:border-orange-500/20
          rounded-full shadow-[0_12px_32px_rgba(124,45,18,0.14)] dark:shadow-[0_12px_32px_rgba(0,0,0,0.65)]"
        >
          <Link
            to="/"
            className={`mobile-tab ${pathname === "/" ? "mobile-tab-active" : ""}`}
          >
            <Home size={18} strokeWidth={pathname === "/" ? 2.4 : 1.9} />
            <span className={`text-[11px] font-medium leading-tight ${lang === "mr" ? "font-deva" : ""}`}>
              {t.nav.home}
            </span>
          </Link>

          {/* Media */}
          <div className="relative">
            <button
              onClick={() => toggleDropdown("media")}
              aria-expanded={dropdown === "media"}
              className={`mobile-tab w-full ${
                isMediaActive || dropdown === "media" ? "mobile-tab-active" : ""
              }`}
            >
              <PlayCircle
                size={18}
                strokeWidth={isMediaActive || dropdown === "media" ? 2.4 : 1.9}
              />
              <span className={`text-[11px] font-medium leading-tight ${lang === "mr" ? "font-deva" : ""}`}>
                {t.nav.media}
              </span>
            </button>

            {dropdown === "media" && (
              <div className="mobile-dropdown">
                {media.map((item) => (
                  <Link
                    key={item.name}
                    to={item.path}
                    onClick={closeDropdown}
                    className={`mobile-dropdown-item ${lang === "mr" ? "font-deva" : ""} ${
                      pathname === item.path
                        ? "!text-orange-600 dark:!text-orange-400 bg-orange-500/15 font-semibold"
                        : ""
                    }`}
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            )}
          </div>

          {/* Activities */}
          <div className="relative">
            <button
              onClick={() => toggleDropdown("act")}
              aria-expanded={dropdown === "act"}
              className={`mobile-tab w-full ${
                isActivitiesActive || dropdown === "act" ? "mobile-tab-active" : ""
              }`}
            >
              <Briefcase
                size={18}
                strokeWidth={isActivitiesActive || dropdown === "act" ? 2.4 : 1.9}
              />
              <span className={`text-[11px] font-medium leading-tight ${lang === "mr" ? "font-deva" : ""}`}>
                {t.nav.activities}
              </span>
            </button>

            {dropdown === "act" && (
              <div className="mobile-dropdown">
                {activities.map((item) => (
                  <Link
                    key={item.name}
                    to={item.path}
                    onClick={closeDropdown}
                    className={`mobile-dropdown-item ${lang === "mr" ? "font-deva" : ""} ${
                      pathname === item.path
                        ? "!text-orange-600 dark:!text-orange-400 bg-orange-500/15 font-semibold"
                        : ""
                    }`}
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <Link
            to="/contact"
            className={`mobile-tab ${pathname === "/contact" ? "mobile-tab-active" : ""}`}
          >
            <User size={18} strokeWidth={pathname === "/contact" ? 2.4 : 1.9} />
            <span className={`text-[11px] font-medium leading-tight ${lang === "mr" ? "font-deva" : ""}`}>
              {t.nav.contact}
            </span>
          </Link>
        </div>
      </div>

      {/* Styles */}
      <style>{`
        .mobile-tab {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 3px;
          padding: 7px 6px;
          border-radius: 9999px;
          color: rgba(74, 53, 40, 0.72);
          transition: transform 0.18s ease, background-color 0.25s ease, color 0.25s ease;
        }

        html.dark .mobile-tab {
          color: rgba(255, 255, 255, 0.62);
        }

        .mobile-tab:hover {
          color: #ea580c;
        }

        html.dark .mobile-tab:hover {
          color: #fb923c;
        }

        .mobile-tab:active {
          transform: scale(0.94);
        }

        .mobile-tab-active {
          background: linear-gradient(135deg, #f97316, #ea580c);
          color: #ffffff !important;
          box-shadow: 0 6px 16px rgba(234, 88, 12, 0.32);
        }

        .mobile-dropdown {
          position: absolute;
          bottom: 68px;
          left: 50%;
          transform: translateX(-50%);
          background: rgba(253, 248, 243, 0.96);
          backdrop-filter: blur(14px);
          border: 1px solid rgba(234, 88, 12, 0.22);
          border-radius: 18px;
          padding: 6px;
          min-width: 156px;
          box-shadow: 0 14px 32px rgba(124, 45, 18, 0.16);
          animation: fadeUp 0.2s ease;
        }

        html.dark .mobile-dropdown {
          background: rgba(22, 8, 0, 0.96);
          border: 1px solid rgba(249, 115, 22, 0.25);
          box-shadow: 0 14px 32px rgba(0, 0, 0, 0.75);
        }

        .mobile-dropdown-item {
          display: block;
          padding: 9px 14px;
          font-size: 13px;
          border-radius: 12px;
          color: rgba(28, 15, 7, 0.85);
          transition: all 0.2s ease;
        }

        html.dark .mobile-dropdown-item {
          color: rgba(255, 255, 255, 0.82);
        }

        /* Desktop hover (only visible on PC) */
        .mobile-dropdown-item:hover {
          background: rgba(249, 115, 22, 0.12);
          color: #ea580c;
        }

        html.dark .mobile-dropdown-item:hover {
          color: #fb923c;
        }

        /* Active tap feedback on mobile */
        .mobile-dropdown-item:active {
          background: rgba(249, 115, 22, 0.25);
          transform: scale(0.96);
          color: #ea580c;
        }

        html.dark .mobile-dropdown-item:active {
          color: #fb923c;
        }

        .mobile-dropdown-item:not(:last-child) {
          margin-bottom: 3px;
        }

        @keyframes fadeUp {
          from {
            opacity: 0;
            transform: translate(-50%, 8px);
          }
          to {
            opacity: 1;
            transform: translate(-50%, 0);
          }
        }
      `}</style>
    </>
  );
}
