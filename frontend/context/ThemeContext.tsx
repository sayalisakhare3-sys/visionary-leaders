"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

type ThemeType =
  | "light"
  | "dark"
  | "corporate";

interface ThemeContextType {
  theme: ThemeType;
  setTheme: (theme: ThemeType) => void;
  toggleTheme: () => void;
}

const THEMES: ThemeType[] = [
  "light",
  "dark",
  "corporate",
];

const ThemeContext =
  createContext<ThemeContextType>({
    theme: "light",
    setTheme: () => {},
    toggleTheme: () => {},
  });

export const ThemeProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [theme, setThemeState] =
    useState<ThemeType>("light");

  const [mounted, setMounted] =
    useState(false);

  /* LOAD SAVED THEME */
  useEffect(() => {
    const savedTheme =
      localStorage.getItem(
        "theme"
      ) as ThemeType | null;

    if (
      savedTheme &&
      THEMES.includes(savedTheme)
    ) {
      setThemeState(savedTheme);
    } else {
      const prefersDark =
        window.matchMedia(
          "(prefers-color-scheme: dark)"
        ).matches;

      setThemeState(
        prefersDark
          ? "dark"
          : "light"
      );
    }

    setMounted(true);
  }, []);

  /* APPLY THEME CLASS */
  useEffect(() => {
    if (!mounted) return;

    const body = document.body;

    // Remove old themes
    body.classList.remove(
      "light",
      "dark",
      "corporate"
    );

    // Add current theme
    body.classList.add(theme);

    // Save theme
    localStorage.setItem(
      "theme",
      theme
    );
  }, [theme, mounted]);

  /* SET THEME */
  const setTheme = (
    newTheme: ThemeType
  ) => {
    if (
      THEMES.includes(newTheme)
    ) {
      setThemeState(newTheme);
    }
  };

  /* TOGGLE LIGHT/DARK */
  const toggleTheme = () => {
    setThemeState((prev) =>
      prev === "light"
        ? "dark"
        : "light"
    );
  };

  // Prevent hydration issues
  if (!mounted) {
    return null;
  }

  return (
    <ThemeContext.Provider
      value={{
        theme,
        setTheme,
        toggleTheme,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
};

/* CUSTOM HOOK */
export const useTheme = () =>
  useContext(ThemeContext);