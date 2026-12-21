"use client";
import { createContext, useContext, useEffect, useState, ReactNode } from "react";

type Theme = "light" | "dark";

interface ThemeContextType {
  theme: Theme;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

function getSystemTheme(): Theme {
  if (typeof window === "undefined") return "light";
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

function getStoredTheme(): Theme | null {
  try {
    const value = window.localStorage.getItem("theme");
    return value === "light" || value === "dark" ? value : null;
  } catch {
    return null;
  }
}

function applyTheme(resolved: Theme, stored: Theme | null) {
  const root = document.documentElement;
  root.classList.toggle("dark", resolved === "dark");

  const meta = document.querySelector('meta[name="color-scheme"]');
  if (meta) {
    meta.setAttribute("content", stored ?? "light dark");
  }

  const themeColor = document.querySelector('meta[name="theme-color"]');
  if (themeColor) {
    themeColor.setAttribute("content", resolved === "dark" ? "#141715" : "#F7F5F0");
  }
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>("light");
  const [storedOverride, setStoredOverride] = useState<Theme | null>(null);
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      const stored = getStoredTheme();
      const resolved = stored ?? getSystemTheme();

      setStoredOverride(stored);
      setTheme(resolved);
      applyTheme(resolved, stored);
      setIsHydrated(true);
    });

    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const handleSystemChange = (event: MediaQueryListEvent) => {
      if (getStoredTheme() === null) {
        const next: Theme = event.matches ? "dark" : "light";
        setTheme(next);
        applyTheme(next, null);
      }
    };

    const handleStorage = (event: StorageEvent) => {
      if (event.key !== "theme") return;
      const nextStored =
        event.newValue === "light" || event.newValue === "dark" ? event.newValue : null;
      const nextResolved = nextStored ?? getSystemTheme();
      setStoredOverride(nextStored);
      setTheme(nextResolved);
      applyTheme(nextResolved, nextStored);
    };

    media.addEventListener("change", handleSystemChange);
    window.addEventListener("storage", handleStorage);

    return () => {
      window.cancelAnimationFrame(frame);
      media.removeEventListener("change", handleSystemChange);
      window.removeEventListener("storage", handleStorage);
    };
  }, []);

  useEffect(() => {
    if (!isHydrated) return;
    applyTheme(theme, storedOverride);
  }, [isHydrated, storedOverride, theme]);

  const toggleTheme = () => {
    const target: Theme = theme === "dark" ? "light" : "dark";
    const system = getSystemTheme();

    // Two-state override following system preference: remove stored override when returning to OS preference
    if (target === system) {
      try {
        window.localStorage.removeItem("theme");
      } catch {
        // Ignore storage errors (private mode / blocked storage)
      }
      setStoredOverride(null);
      setTheme(target);
      applyTheme(target, null);
      return;
    }

    try {
      window.localStorage.setItem("theme", target);
    } catch {
      // Ignore storage errors (private mode / blocked storage)
    }
    setStoredOverride(target);
    setTheme(target);
    applyTheme(target, target);
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) throw new Error("useTheme must be used within ThemeProvider");
  return context;
}
