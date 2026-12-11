import { Routes, Route, useLocation } from "react-router-dom";
import { useEffect } from "react";
import Layout from "./components/layout/Layout.jsx";
import Home from "./pages/Home.jsx";
import ComingSoon from "./pages/ComingSoon.jsx";
import AboutUs from "./pages/AboutUs.jsx";
import Faq from "./pages/Faq.jsx";
import Contact from "./pages/Contact.jsx";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          {/* Next steps: replace each ComingSoon with the redesigned page */}
          <Route path="/aboutus" element={<AboutUs />} />
          <Route path="/testimonials" element={<ComingSoon title="Testimonials" />} />
          <Route path="/gallery" element={<ComingSoon title="Gallery" />} />
          <Route path="/faq" element={<Faq />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/privacy-policy" element={<ComingSoon title="Privacy Policy" />} />
          <Route path="/terms" element={<ComingSoon title="Terms & Conditions" />} />
          <Route path="/login" element={<ComingSoon title="Partner Portal" />} />
        </Route>
      </Routes>
    </>
  );
}
