import React, { Suspense, useEffect, useLayoutEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Route, Routes, useLocation } from "react-router-dom";
import Nav from "./components/Nav";
import Footer from "./components/Footer";
import ErrorBoundary from "./components/ErrorBoundary";
import HeroBackgroundFallback from "./components/HeroBackgroundFallback";
import useSmoothAnchorScroll from "./hooks/useSmoothAnchorScroll";
import garageBg from "./assets/garage-bg.png";
import Home from "./pages/Home";
import ProcessPage from "./pages/ProcessPage";
import ServicesPage from "./pages/ServicesPage";
import WhyUsPage from "./pages/WhyUsPage";

const FixedBackgroundCar = React.lazy(() => import("./components/FixedBackgroundCar"));

export default function App() {
  useSmoothAnchorScroll({ durationMs: 950 });
  const location = useLocation();

  useLayoutEffect(() => {
    try {
      if ("scrollRestoration" in window.history) {
        window.history.scrollRestoration = "manual";
      }
    } catch {
      // ignore
    }
    if (window.location.hash) {
      try {
        window.history.replaceState(null, "", window.location.pathname + window.location.search);
      } catch {
        // ignore
      }
    }
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    const resetScroll = () => {
      window.scrollTo({ top: 0, left: 0, behavior: "auto" });
      document.documentElement.scrollTop = 0;
      document.body.scrollTop = 0;
    };

    resetScroll();
    requestAnimationFrame(() => resetScroll());
    setTimeout(() => resetScroll(), 50);
    setTimeout(() => resetScroll(), 300);
  }, [location.pathname]);

  return (
    <div className="app-background" style={{ ["--app-bg-url"]: `url(${garageBg})` }}>
      <div className="overlay">
        <div className="relative min-h-screen overflow-x-hidden text-white">
          <header className="relative z-30">
            <Nav />
          </header>

          <AnimatePresence mode="wait">
            <motion.main
              key={location.pathname}
              className="relative z-10"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
            >
              <Routes location={location}>
                <Route path="/" element={<Home />} />
                <Route path="/services" element={<ServicesPage />} />
                <Route path="/why-us" element={<WhyUsPage />} />
                <Route path="/process" element={<ProcessPage />} />
              </Routes>
            </motion.main>
          </AnimatePresence>

          <div className="relative z-10">
            <Footer />
          </div>
        </div>
      </div>
    </div>
  );
}
