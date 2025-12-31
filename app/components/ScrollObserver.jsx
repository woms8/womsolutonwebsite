"use client";

import { useEffect, useState } from "react";

export default function ScrollObserver({ children }) {
  const [scrollDirection, setScrollDirection] = useState("down");
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      setScrollDirection(currentScrollY > lastScrollY ? "down" : "up");
      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [lastScrollY]);

  // Attach scroll direction to body (for CSS animations)
  useEffect(() => {
    if (typeof document === "undefined") return;

    document.body.setAttribute(
      "data-scroll-direction",
      scrollDirection
    );
  }, [scrollDirection]);

  return <>{children}</>;
}
