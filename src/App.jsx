import { useEffect, useState } from "react";
import Header from "./sections/Header.jsx";
import Hero from "./sections/Hero.jsx";
import Features from "./sections/Features.jsx";
import Solutions from "./sections/Solutions.jsx";
import Pricing from "./sections/Pricing.jsx";
import Faq from "./sections/Faq.jsx";
import Testimonials from "./sections/Testimonials.jsx";
import Integrations from "./sections/Integrations.jsx";
import Blog from "./sections/Blog.jsx";
import Contact from "./sections/Contact.jsx";
import Download from "./sections/Download.jsx";
import Footer from "./sections/Footer.jsx";

const App = () => {
  const [themeMode, setThemeMode] = useState("light");

  useEffect(() => {
    const isDark = themeMode === "dark" || themeMode === "night";
    document.documentElement.dataset.theme = themeMode;
    document.documentElement.classList.toggle("dark", isDark);
    document.documentElement.classList.toggle("night", themeMode === "night");
  }, [themeMode]);

  return (
    <main className="overflow-hidden bg-background text-text transition-colors duration-300 dark:bg-darkbg dark:text-slate-100">
      <Header themeMode={themeMode} setThemeMode={setThemeMode} />
      <Hero />
      <Features />
      <Solutions />
      <Pricing />
      <Faq />
      <Testimonials />
      <Integrations />
      <Blog />
      <Contact />
      <Download />
      <Footer />
    </main>
  );
};

export default App;