import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white text-center p-4">
      <div className="container mx-auto">
        <p>&copy; {new Date().getFullYear()} Wirun Wetsiri. All Rights Reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
