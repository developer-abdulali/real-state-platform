"use client";
import Banner from "@/components/Banner";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import GoToTop from "@/components/GoToTop";

export default function PublicLayout({ children }) {
  return (
    <>
      <Banner />
      <Navbar />
      {children}
      <Footer />
      <GoToTop />
    </>
  );
}
