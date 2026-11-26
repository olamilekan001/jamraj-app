import React from "react";
import { useState, useEffect } from "react";
import Banner from "../components/Banner";
import PreloaderPage from "../components/PreloaderPage";
import AboutceoSection from "../components/AboutceoSection";

const AboutCEO = () => {
  const [loading, setloading] = useState(true);
  useEffect(() => {
    const timer = setTimeout(() => {
      setloading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);
  return (
    <>
      {loading ? (
        <PreloaderPage />
      ) : (
        <>
          <Banner />
          <AboutceoSection />
        </>
      )}
    </>
  );
};

export default AboutCEO;
