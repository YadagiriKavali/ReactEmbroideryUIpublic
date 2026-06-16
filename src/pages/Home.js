import React from "react";
import TopBar from "../components/TopBar";
import Navbar from "../components/Navbar";
import HeroBanner from "../components/HeroBanner";
import CategorySection from "../components/CategorySection";
import FeaturedProducts from "../components/FeaturedProducts";
import SpecialOffers from "../components/SpecialOffers";
import HowItWorks from "../components/HowItWorks";
import Testimonials from "../components/Testimonials";
import WhatsAppBanner from "../components/WhatsAppBanner";
import Footer from "../components/Footer";

const Home = ({ onCartClick }) => (
  <>
    <TopBar />
    <Navbar onCartClick={onCartClick} />
    <HeroBanner />
    <CategorySection />
    <FeaturedProducts />
    <SpecialOffers />
    <HowItWorks />
    <Testimonials />
    <WhatsAppBanner />
    <Footer />
  </>
);
export default Home;
