import Loading from "@/components/Loading";
import "@/styles/globals.css";
import { HeroUIProvider, ToastProvider } from "@heroui/react";
import type { AppProps } from "next/app";
import React from "react";
import { ThemeSwitcher } from "./../components/ThemeSwitcher";
import Head from "next/head";

function AppContent({
  Component,
  pageProps,
  darkMode,
  incrementLoading,
  decrementLoading,
  saveDarkMode,
  loading,
}: any) {
  return (
    <main
      className={`text-foreground bg-background h-full w-full relative flex flex-col`}
    >
      <Head>
        <title>Practical Interview</title>
      </Head>
      <ThemeSwitcher saveDarkMode={saveDarkMode} darkMode={darkMode} />
      <Loading isOpen={loading} />
      <Component
        {...pageProps}
        incrementLoading={incrementLoading}
        decrementLoading={decrementLoading}
      />
    </main>
  );
}

export default function App({ Component, pageProps }: AppProps) {
  const [darkMode, setDarkMode] = React.useState(false);
  const [loading, setLoading] = React.useState(0);

  const incrementLoading = () => {
    setLoading((prev) => prev + 1);
  };

  const decrementLoading = () => {
    setLoading((prev) => prev - 1);
  };

  const saveDarkMode = (darkMode: boolean) => {
    setDarkMode(darkMode);
    window.localStorage.setItem("darkMode", darkMode.toString());
  };

  React.useEffect(() => {
    const darkMode = window.localStorage.getItem("darkMode");
    if (darkMode) {
      setDarkMode(darkMode === "true");
    } else {
      saveDarkMode(false);
    }
  }, []);

  React.useEffect(() => {
    if (darkMode) {
      document.body.classList.add("dark");
    } else {
      document.body.classList.remove("dark");
    }
  }, [darkMode]);

  return (
    <HeroUIProvider className={`h-dvh w-dvw overflow-hidden `}>
      <ToastProvider />
      <AppContent
        Component={Component}
        pageProps={pageProps}
        darkMode={darkMode}
        incrementLoading={incrementLoading}
        decrementLoading={decrementLoading}
        saveDarkMode={saveDarkMode}
        loading={loading !== 0}
      />
    </HeroUIProvider>
  );
}
