import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { FaArrowLeft } from "react-icons/fa6";

const FloatingBackButton = ({ top = 100, showAfter = 50 }) => {
  const navigate = useNavigate();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > showAfter);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (!isVisible) return null;

  return (
    <button
      type="button"
      onClick={() => navigate(-1)}
      style={{ top: `${top}px`, left: "16px" }}
      className="fixed z-50 w-12 h-12 rounded-full flex items-center justify-center shadow-lg cursor-pointer transition-transform duration-200 hover:scale-110 active:scale-95 border border-gray-200 bg-white/70"
      aria-label="Go back"
    >
      <FaArrowLeft className="text-2xl text-secondary pointer-events-none" />
    </button>
  );
};

export default FloatingBackButton;
