"use client";

import { ThemeProvider as NextThemesProvider } from "next-themes";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { formDevtoolsPlugin } from "@tanstack/react-form-devtools";
import { TanStackDevtools } from "@tanstack/react-devtools";
import { ComponentProps, ReactNode } from "react";
import { toast, Toaster } from "sonner";
import { AlertDialogProvider } from "@/providers/alert-dialog-provider";

const queryClient = new QueryClient({
  defaultOptions: {
    mutations: {
      onError: (e) => {
        if (e.message === "NEXT_REDIRECT") return;
        toast.error(e.message);
      },
    },
  },
});

type ProvidersProps = {
  children: ReactNode;
} & ComponentProps<typeof NextThemesProvider>;

export function Providers({ children }: ProvidersProps) {
  return (
    <QueryClientProvider client={queryClient}>
      <NextThemesProvider
        attribute={"class"}
        defaultTheme="system"
        enableSystem
        disableTransitionOnChange
      >
        {children}
        <AlertDialogProvider />
        <Toaster />
      </NextThemesProvider>
      <ReactQueryDevtools initialIsOpen={false} position="bottom" />
      <TanStackDevtools
        plugins={[formDevtoolsPlugin()]}
        eventBusConfig={{ debug: false, connectToServerBus: false }}
      />
    </QueryClientProvider>
  );
}
