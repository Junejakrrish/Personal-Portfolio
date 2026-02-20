"use client";

import { useState } from "react";
import SplashScreen from "@/components/SplashScreens";
import MainPage from "@/components/MainPage";

export default function Home() {
  const [showSplash, setShowSplash] = useState(true);

  return (
    <>
      {showSplash && <SplashScreen onFinish={() => setShowSplash(false)} />}
      {!showSplash && <MainPage />}
    </>
  );
}
