import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { FaChevronUp } from "react-icons/fa";

const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }, [pathname]);

  return null;
};

const ScrollToTopButton = () => {
  const [visible, setVisible] = useState(false);

  const handleClick = () => window.scrollTo({ top: 0, behavior: "smooth" });

  useEffect(() => {
    const handleScroll = () => setVisible(window.scrollY > 300);
    window.addEventListener("scroll", handleScroll);

    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <button
      onClick={handleClick}
      className={`fixed bottom-6 right-6 z-50 flex w-12 h-12 items-center justify-center rounded-full shadow-lg transition-all duration-300 ${
        visible
          ? "scale-100 opacity-100 bg-emerald-500 text-white hover:bg-green-500"
          : "pointer-events-none scale-0 opacity-0"
      }`}
    >
      <FaChevronUp />
    </button>
  );
};

export { ScrollToTop, ScrollToTopButton };
