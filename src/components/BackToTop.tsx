import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

const BackToTop = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 600);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      aria-label="Voltar ao início"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className="fixed bottom-6 right-6 z-[60] h-12 w-12 rounded-full bg-gold text-gold-foreground shadow-gold-glow hover:scale-105 transition-transform focus:outline-none focus:ring-2 focus:ring-gold"
    >
      <ArrowUp className="mx-auto h-5 w-5" />
    </button>
  );
};

export default BackToTop;


