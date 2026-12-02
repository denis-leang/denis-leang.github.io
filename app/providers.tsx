"use client";

import * as React from "react";
import { HeroUIProvider } from "@heroui/system";
import { useRouter } from "next/navigation";
import { ThemeProvider as NextThemesProvider, useTheme } from "next-themes";
import { ThemeProviderProps } from "next-themes/dist/types";

export interface ProvidersProps {
  children: React.ReactNode;
  themeProps?: ThemeProviderProps;
}

const themeColors: Record<string, string> = {
  light: "#FFF1E6",
  dark: "#000F30",
};

const ThemeColorMeta = () => {
  const { resolvedTheme } = useTheme();

  React.useEffect(() => {
    if (!resolvedTheme) return;
    let meta = document.querySelector<HTMLMetaElement>(
      'meta[name="theme-color"]',
    );

    if (!meta) {
      meta = document.createElement("meta");
      meta.name = "theme-color";
      document.head.appendChild(meta);
    }
    meta.content = themeColors[resolvedTheme] ?? themeColors.dark;
  }, [resolvedTheme]);

  return null;
};

export function Providers({ children, themeProps }: ProvidersProps) {
  const router = useRouter();

  return (
    <>
      <HeroUIProvider navigate={router.push}>
        <NextThemesProvider {...themeProps}>
          <ThemeColorMeta />
          {children}
        </NextThemesProvider>
      </HeroUIProvider>
    </>
  );
}
