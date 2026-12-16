import React from 'react';
import Navbar from './Navbar';
import { useLocation } from 'react-router-dom';
import Footer from './Footer';

const MainLayout = ({ children }) => {
  const location = useLocation();
  return (
    <>
      <Navbar key={location.pathname} />
      <main>
        {children}
      </main>
      <Footer />
    </>
  );
};

export default MainLayout;
