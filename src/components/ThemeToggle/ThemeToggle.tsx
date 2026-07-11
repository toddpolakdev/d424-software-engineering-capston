"use client";

import { useEffect, useState } from "react";
import { FiMoon, FiSun } from "react-icons/fi";
import {
  defaultTheme,
  isTheme,
  themeCookieName,
  themeStorageKey,
  type Theme,
} from "@/lib/theme";
import styles from "./ThemeToggle.module.css";

const themeChangeEventName = "capstone-theme-change";

type ThemeToggleProps = {
  initialTheme?: Theme;
};

function getCookieTheme() {
  const themeCookie = document.cookie
    .split("; ")
    .find((item) => item.startsWith(`${themeCookieName}=`));

  return themeCookie ? decodeURIComponent(themeCookie.split("=")[1]) : null;
}

function getPreferredTheme(fallbackTheme: Theme): Theme {
  if (typeof window === "undefined") {
    return fallbackTheme;
  }

  const documentTheme = document.documentElement.dataset.theme;
  const cookieTheme = getCookieTheme();
  const savedTheme = window.localStorage.getItem(themeStorageKey);

  if (isTheme(documentTheme)) {
    return documentTheme;
  }

  if (isTheme(cookieTheme)) {
    return cookieTheme;
  }

  if (isTheme(savedTheme)) {
    return savedTheme;
  }

  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

function saveTheme(theme: Theme, broadcast = true) {
  document.documentElement.dataset.theme = theme;
  window.localStorage.setItem(themeStorageKey, theme);
  document.cookie = `${themeCookieName}=${theme}; Path=/; Max-Age=31536000; SameSite=Lax`;

  if (broadcast) {
    window.dispatchEvent(new Event(themeChangeEventName));
  }
}

export function ThemeToggle({
  initialTheme = defaultTheme,
}: ThemeToggleProps) {
  const [theme, setTheme] = useState<Theme>(initialTheme);

  useEffect(() => {
    const syncTheme = () => {
      const nextTheme = getPreferredTheme(initialTheme);

      saveTheme(nextTheme, false);
      setTheme(nextTheme);
    };

    syncTheme();

    window.addEventListener("storage", syncTheme);
    window.addEventListener(themeChangeEventName, syncTheme);

    return () => {
      window.removeEventListener("storage", syncTheme);
      window.removeEventListener(themeChangeEventName, syncTheme);
    };
  }, [initialTheme]);

  function toggleTheme() {
    const nextTheme = theme === "light" ? "dark" : "light";

    setTheme(nextTheme);
    saveTheme(nextTheme);
  }

  const isDark = theme === "dark";

  return (
    <button
      type="button"
      className={styles.toggle}
      onClick={toggleTheme}
      aria-label={`Switch to ${isDark ? "light" : "dark"} mode`}
    >
      {isDark ? <FiSun aria-hidden="true" /> : <FiMoon aria-hidden="true" />}
      <span>{isDark ? "Light" : "Dark"}</span>
    </button>
  );
}
