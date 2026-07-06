import { useEffect, useState } from "react";
import { ArrowUp, MessageCircle, Phone } from "lucide-react";
import company from "@/data/companyData.json";

export function ScrollProgress() {
  const [pct, setPct] = useState(0);
  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement;
      const total = h.scrollHeight - h.clientHeight;
      setPct(total > 0 ? (h.scrollTop / total) * 100 : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <div className="fixed top-0 inset-x-0 z-[60] h-0.5 bg-transparent pointer-events-none">
      <div className="h-full gradient-hero transition-[width] duration-150" style={{ width: `${pct}%` }} />
    </div>
  );
}

export function StickyButtons() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 400);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  const wa = `https://wa.me/${company.phone.replace(/\D/g, "")}`;
  return (
    <div className="fixed right-4 bottom-4 z-40 flex flex-col gap-3">
      <a
        href={wa}
        target="_blank"
        rel="noreferrer"
        aria-label="WhatsApp"
        className="size-12 grid place-items-center rounded-full bg-[#25D366] text-white shadow-elegant hover:scale-110 transition"
      >
        <MessageCircle className="size-5" />
      </a>
      <a
        href={`tel:${company.phone}`}
        aria-label="Call"
        className="size-12 grid place-items-center rounded-full gradient-hero text-primary-foreground shadow-elegant hover:scale-110 transition"
      >
        <Phone className="size-5" />
      </a>
      {show && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Back to top"
          className="size-12 grid place-items-center rounded-full glass-strong text-foreground shadow-card hover:scale-110 transition animate-fade-in"
        >
          <ArrowUp className="size-5" />
        </button>
      )}
    </div>
  );
}

export function CookieBanner() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    if (!localStorage.getItem("cookie-ok")) setShow(true);
  }, []);
  if (!show) return null;
  return (
    <div className="fixed bottom-4 left-4 right-20 sm:right-auto sm:max-w-md z-40 glass-strong rounded-2xl p-4 shadow-elegant animate-fade-in">
      <p className="text-sm text-muted-foreground">
        We use cookies to enhance your experience. By continuing you agree to our{" "}
        <a href="/privacy" className="text-primary underline">Privacy Policy</a>.
      </p>
      <div className="mt-3 flex justify-end gap-2">
        <button
          onClick={() => setShow(false)}
          className="px-3 py-1.5 text-xs rounded-lg hover:bg-secondary"
        >Decline</button>
        <button
          onClick={() => {
            localStorage.setItem("cookie-ok", "1");
            setShow(false);
          }}
          className="px-3 py-1.5 text-xs rounded-lg gradient-hero text-primary-foreground"
        >Accept</button>
      </div>
    </div>
  );
}
