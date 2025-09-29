import React from 'react';

// We will create these components later
// import Navbar from './Navbar';
// import Footer from './Footer';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <div className="flex flex-col min-h-screen">
      {/* <Navbar /> */}
      <header className="bg-brand-blue text-white p-4 text-center">
        <p>Navbar Placeholder</p>
      </header>
      <main className="flex-grow container mx-auto px-4 py-8">
        {children}
      </main>
      {/* <Footer /> */}
      <footer className="bg-brand-blue text-white p-4 text-center">
        <p>Footer Placeholder</p>
      </footer>
    </div>
  );
};

export default Layout;