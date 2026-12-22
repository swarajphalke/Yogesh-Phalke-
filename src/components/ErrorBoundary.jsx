import { Component } from "react";

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, info) {
    console.error("Uncaught application error:", error, info);
  }

  handleReload = () => {
    window.location.reload();
  };

  render() {
    if (!this.state.hasError) {
      return this.props.children;
    }

    const isMr =
      typeof document !== "undefined" &&
      document.documentElement.lang === "mr";

    return (
      <div className="min-h-screen flex items-center justify-center p-6 bg-[#fdf8f3] dark:bg-[#0f0500] text-[#1c0f07] dark:text-white">
        <div className="max-w-md w-full rounded-3xl p-8 text-center bg-white/90 dark:bg-[#1a0a02] border border-orange-500/25 shadow-xl">
          <div className="w-14 h-14 mx-auto mb-4 rounded-2xl bg-orange-500/15 border border-orange-500/30 flex items-center justify-center text-orange-600 dark:text-orange-400 text-2xl font-bold">
            !
          </div>
          <h1
            className={`text-xl font-bold mb-2 ${
              isMr ? "font-deva" : "font-display"
            }`}
          >
            {isMr ? "काहीतरी तांत्रिक अडचण आली आहे" : "Something went wrong"}
          </h1>
          <p
            className={`text-sm text-[#5c4536] dark:text-white/65 mb-6 leading-relaxed ${
              isMr ? "font-deva" : ""
            }`}
          >
            {isMr
              ? "कृपया पेज पुन्हा लोड करून प्रयत्न करा."
              : "Please reload the page to try again."}
          </p>
          <button
            type="button"
            onClick={this.handleReload}
            className={`px-6 py-2.5 rounded-full bg-gradient-to-r from-orange-600 to-orange-500 hover:from-orange-500 hover:to-orange-400 text-white text-sm font-semibold shadow-lg transition-all duration-200 ${
              isMr ? "font-deva" : ""
            }`}
          >
            {isMr ? "पेज पुन्हा लोड करा" : "Reload Page"}
          </button>
        </div>
      </div>
    );
  }
}
