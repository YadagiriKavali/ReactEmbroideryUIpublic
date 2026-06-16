import React, { useState } from "react";
import TopBar from "./TopBar";
import Navbar from "./Navbar";
import Footer from "./Footer";
import CartDrawer from "./CartDrawer";

const PageLayout = ({ children, onCartClick }) => (
  <>
    <TopBar />
    <Navbar onCartClick={onCartClick} />
    {children}
    <Footer />
  </>
);
export default PageLayout;
