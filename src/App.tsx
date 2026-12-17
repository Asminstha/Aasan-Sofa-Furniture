import { useEffect, useState } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import { HelmetProvider } from "react-helmet-async";

import { useApplyIndustryTheme } from "./config/applyTheme";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Preloader from "./components/Preloader";
import WhatsAppButton from "./components/WhatsAppButton";
import ScrollProgress from "./components/ScrollProgress";
import BackToTop from "./components/BackToTop";
import CustomCursor from "./components/CustomCursor";
import { ToastProvider } from "./components/Toast";

import Home from "./pages/Home";
import Collection from "./pages/Collection";
import ProductDetail from "./pages/ProductDetail";
import Configurator from "./pages/Configurator";
import CustomFurniture from "./pages/CustomFurniture";
import Gallery from "./pages/Gallery";
import About from "./pages/About";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";
import Privacy from "./pages/Privacy";
import Terms from "./pages/Terms";

const PRELOADER_KEY = "aasan_preloader_shown_v1";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior });
  }, [pathname]);
  return null;
}

export default function App() {
  const location = useLocation();
  useApplyIndustryTheme();
  const [showPreloader, setShowPreloader] = useState(
    () => !sessionStorage.getItem(PRELOADER_KEY)
  );

  useEffect(() => {
    if (!showPreloader) return;
    const timer = setTimeout(() => {
      setShowPreloader(false);
      sessionStorage.setItem(PRELOADER_KEY, "1");
    }, 1000);
    return () => clearTimeout(timer);
  }, [showPreloader]);

  return (
    <HelmetProvider>
      <ToastProvider>
        <Preloader visible={showPreloader} />
        <ScrollProgress />
        <CustomCursor />
        <ScrollToTop />
        <Navbar />
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<Home />} />
            <Route path="/collection" element={<Collection />} />
            <Route path="/collection/:slug" element={<ProductDetail />} />
            <Route path="/configurator" element={<Configurator />} />
            <Route path="/custom-furniture" element={<CustomFurniture />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/privacy-policy" element={<Privacy />} />
            <Route path="/terms" element={<Terms />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </AnimatePresence>
        <Footer />
        <WhatsAppButton />
        <BackToTop />
      </ToastProvider>
    </HelmetProvider>
  );
}
