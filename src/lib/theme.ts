export type Theme = "light" | "dark";

export const defaultTheme: Theme = "light";
export const themeCookieName = "theme";
export const themeStorageKey = "theme";

export function isTheme(value: unknown): value is Theme {
  return value === "light" || value === "dark";
}
