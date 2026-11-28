import React from "react";
import LoadingScreen from "./components/LoadingScreen";
import ScrollProgress from "./components/ScrollProgress";
import TopBar from "./components/TopBar";
import Header from "./components/Header";
import Footer from "./components/Footer";
import CertificateModal from "./components/CertificateModal";
import BackToTop from "./components/BackToTop";
import PhoneButton from "./components/PhoneButton";
import WhatsAppButton from "./components/WhatsAppButton";
import HomePage from "./pages/HomePage";
import ServicesPage from "./pages/ServicesPage";

export default function App({ isServices }) {
  return (
    <>
      <LoadingScreen />
      <ScrollProgress />
      <TopBar />
      <Header isServices={isServices} />
      {isServices ? <ServicesPage /> : <HomePage />}
      <Footer isServices={isServices} />
      <CertificateModal />
      <BackToTop />
      <PhoneButton />
      <WhatsAppButton />
    </>
  );
}
