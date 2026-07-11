import { cookies } from "next/headers";
import { defaultTheme, isTheme, themeCookieName, type Theme } from "@/lib/theme";

export async function getServerTheme() {
  const theme = (await cookies()).get(themeCookieName)?.value;

  return isTheme(theme) ? theme : undefined;
}

export async function getServerThemeOrDefault(): Promise<Theme> {
  return (await getServerTheme()) ?? defaultTheme;
}
