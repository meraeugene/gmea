import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { BrowserRouter, Navigate, Route, Routes, useLocation } from "react-router-dom";
import { ServicesPage } from "./pages/ServicesPage.jsx";
import { CompanyPage } from "./pages/CompanyPage.jsx";
import { Seo } from "./components/Seo.jsx";

function Pages() {
  const location = useLocation();

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, left: 0, behavior: reducedMotion ? "auto" : "smooth" });
  }, [location.pathname]);

  return (
    <>
      <Seo pathname={location.pathname} />
      <AnimatePresence mode="wait">
        <motion.div
          key={location.pathname}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.28, ease: "easeInOut" }}
        >
          <Routes location={location}>
          <Route path="/" element={<ServicesPage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/electronics" element={<CompanyPage type="electronics" />} />
          <Route path="/solar" element={<CompanyPage type="solar" />} />
          <Route path="/rental" element={<CompanyPage type="rental" />} />
          <Route path="/cctv" element={<Navigate to="/electronics" replace />} />
          <Route path="*" element={<Navigate to="/services" replace />} />
          </Routes>
        </motion.div>
      </AnimatePresence>
    </>
  );
}

export function App() {
  return <BrowserRouter><Pages /></BrowserRouter>;
}
