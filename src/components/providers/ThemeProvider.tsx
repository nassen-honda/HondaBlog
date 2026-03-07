"use client";

import { ThemeProvider as NextThemesProvider } from "next-themes";
import { GlobalLoadingProvider } from "./GlobalLoadingProvider";
import { MessageBoxProvider } from "@/components/ui/MessageBox";

export function ThemeProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <NextThemesProvider
      attribute="class"
      defaultTheme="dark"
      enableSystem
      disableTransitionOnChange={false}
    >
      <GlobalLoadingProvider>
        <MessageBoxProvider>{children}</MessageBoxProvider>
      </GlobalLoadingProvider>
    </NextThemesProvider>
  );
}
