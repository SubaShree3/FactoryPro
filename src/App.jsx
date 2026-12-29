import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  useLocation,
} from "react-router-dom";

import { useEffect } from "react";

// Homepage components
import Home from "./components/Home.jsx";
import HomeAbout from "./components/About.jsx";
import Service from "./components/Service.jsx";
import ServiceCard from "./components/ServiceCard.jsx";
import Story from "./components/Story.jsx";
import Industry from "./components/Industry.jsx";
import OurWork from "./components/OurWork.jsx";
import Process from "./components/Process.jsx";
import Pricing from "./components/Pricing.jsx";
import Testimonal from "./components/Testimonal.jsx";
import HomeBlog from "./components/Blog.jsx";
import Footer from "./components/Footer.jsx";

// Individual pages
import AboutPage from "./pages/About/AboutPage.jsx";
import Custom from "./pages/Custom/Custom.jsx";
import Blog from "./pages/Blog/Blog.jsx";
import ProjectPage from "./pages/Project/Project.jsx";
import PricingPage from "./pages/Pricing/Pricing.jsx";
import Contact from "./pages/Contact/Contact.jsx";
import NotFound from "./pages/NotFound.jsx";

function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const timer = setTimeout(() => {
        const element = document.getElementById(
          decodeURIComponent(hash.substring(1))
        );

        element?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }, 100);

      return () => clearTimeout(timer);
    }

    window.scrollTo(0, 0);
  }, [pathname, hash]);

  return null;
}

// Complete homepage
function HomePage() {
  return (
    <>
      <Home />
      <HomeAbout />
      <Service />
      <ServiceCard />
      <Story />
      <Industry />
      <OurWork />
      <Process />
      <Pricing />
      <Testimonal />
      <HomeBlog />
    </>
  );
}

// Application
function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/custom" element={<Custom />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/project" element={<ProjectPage />} />
        <Route path="/pricing" element={<PricingPage />} />
        <Route path="/contact" element={<Contact />} />

        <Route
          path="/pages"
          element={<Navigate to="/pricing" replace />}
        />

        <Route path="*" element={<NotFound />} />
      </Routes>

      <Footer />
    </BrowserRouter>
  );
}

export default App;