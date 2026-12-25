import { lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { LangProvider } from "./context/LangContext";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";
import WorkersStickyButton from "./components/WorkersStickyButton";
import Home from "./pages/Home";

const SocialWorkPage = lazy(() => import("./pages/SocialWorkPage"));
const VideosPage = lazy(() => import("./pages/VideosPage"));
const PressPage = lazy(() => import("./pages/PressPage"));
const CampaignsPage = lazy(() => import("./pages/CampaignsPage"));
const LeadershipPage = lazy(() => import("./pages/LeadershipPage"));
// const GalleryPage = lazy(() => import("./pages/GalleryPage"));
const ContactPage = lazy(() => import("./pages/ContactPage"));
const WorkersPage = lazy(() => import("./pages/WorkersPage"));
const NotFound = lazy(() => import("./pages/NotFound"));

function PageLoader() {
  return (
    <div
      role="status"
      aria-label="Loading page"
      className="min-h-[60vh] flex items-center justify-center pattern-bg"
    >
      <div className="w-10 h-10 rounded-full border-4 border-orange-500/25 border-t-orange-600 animate-spin" />
    </div>
  );
}

export default function App() {
  return (
    <LangProvider>
      <BrowserRouter>
        <ScrollToTop />
        <Navbar />
        <main className="flex-grow">
          <Suspense fallback={<PageLoader />}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/social-work" element={<SocialWorkPage />} />
              <Route path="/videos" element={<VideosPage />} />
              <Route path="/press" element={<PressPage />} />
              <Route path="/campaigns" element={<CampaignsPage />} />
              <Route path="/workers" element={<WorkersPage view="schemes" />} />
              <Route path="/workers/schemes" element={<WorkersPage view="schemes" />} />
              <Route path="/workers/rights" element={<WorkersPage view="rights" />} />
              <Route path="/leadership" element={<LeadershipPage />} />
              {/* <Route path="/gallery" element={<GalleryPage />} /> */}
              <Route path="/contact" element={<ContactPage />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </main>

        <Footer />
        <WorkersStickyButton />
      </BrowserRouter>
    </LangProvider>
  );
}
