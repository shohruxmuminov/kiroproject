"use client";

import { SessionProvider } from "next-auth/react";
import { ThemeProvider } from "next-themes";
import { Toaster } from "react-hot-toast";

export function Providers({ children }) {
  return (
    <SessionProvider refetchInterval={0} refetchOnWindowFocus={false}>
      <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
        {children}
        <Toaster
          position="top-right"
          toastOptions={{
            className:
              "!bg-white/90 dark:!bg-slate-900/90 !text-slate-900 dark:!text-slate-100 !border !border-slate-200/60 dark:!border-white/10 backdrop-blur-xl",
          }}
        />
      </ThemeProvider>
    </SessionProvider>
  );
}
