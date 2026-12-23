"use client";

import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import { ScrollTrigger, registerGsapPlugins } from "@/lib/motion";
import { useOverlay } from "@/context/OverlayContext";

const LenisContext = createContext<{ getLenis: () => Lenis | null }>({
  getLenis: () => null,
});

export function useLenisInstance() {
  return useContext(LenisContext);
}

export interface SmoothScrollProviderProps {
  children: ReactNode;
}

export function SmoothScrollProvider({ children }: SmoothScrollProviderProps) {
  const pathname = usePathname();
  const { hasActiveOverlay } = useOverlay();
  const lenisRef = useRef<Lenis | null>(null);
  const overlayRef = useRef(hasActiveOverlay);
  const prevPathnameRef = useRef(pathname);
  const [contextValue] = useState(() => ({
    getLenis: () => lenisRef.current,
  }));

  useEffect(() => {
    overlayRef.current = hasActiveOverlay;
  }, [hasActiveOverlay]);

  useEffect(() => {
    registerGsapPlugins();
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    const teardown = () => {
      if (lenisRef.current) {
        const instance = lenisRef.current;
        lenisRef.current = null;
        instance.destroy();
      }
    };

    const setup = () => {
      if (mediaQuery.matches) {
        teardown();
        return;
      }

      const lenis = new Lenis({
        autoRaf: true,
        lerp: 0.085,
        smoothWheel: true,
        syncTouch: false,
      });

      lenisRef.current = lenis;
      lenis.on("scroll", ScrollTrigger.update);

      if (overlayRef.current) {
        lenis.stop();
      }
    };

    setup();

    const handlePreferenceChange = () => {
      teardown();
      setup();
    };

    mediaQuery.addEventListener("change", handlePreferenceChange);

    return () => {
      mediaQuery.removeEventListener("change", handlePreferenceChange);
      teardown();
    };
  }, []);

  useEffect(() => {
    const lenis = lenisRef.current;
    if (!lenis) return;
    if (hasActiveOverlay) {
      lenis.stop();
    } else {
      lenis.start();
    }
  }, [hasActiveOverlay]);

  useEffect(() => {
    if (prevPathnameRef.current === pathname) return;
    prevPathnameRef.current = pathname;

    if (window.location.hash) {
      const target = document.getElementById(window.location.hash.slice(1));
      if (target) {
        if (lenisRef.current) {
          lenisRef.current.scrollTo(target, { offset: -72, immediate: false });
        } else {
          target.scrollIntoView({ behavior: "auto" });
        }
        return;
      }
    }

    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo({ top: 0, behavior: "auto" });
    }

    requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });
  }, [pathname]);

  return (
    <LenisContext.Provider value={contextValue}>
      {children}
    </LenisContext.Provider>
  );
}
