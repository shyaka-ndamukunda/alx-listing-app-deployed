// components/layout/Footer.tsx
import React from 'react';
import Link from 'next/link';

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#181a18] text-gray-300 py-12">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* About Section */}
        <div className="space-y-4">
          <Link href="/" className="text-2xl font-bold text-white">alx</Link>
          <p className="text-sm">
            ALX is a platform where travelers can discover and book unique, comfortable, and affordable lodging options worldwide. From cozy city apartments and tranquil countryside retreats to exotic beachside villas, ALX connects you with the perfect place to stay for any trip.
          </p>
        </div>

        {/* Explore Section */}
        <div>
          <h4 className="text-white font-semibold mb-4">Explore</h4>
          <ul className="space-y-2 text-sm">
            <li><Link href="#" className="hover:text-white transition-colors duration-200">Apartments in Dubai</Link></li>
            <li><Link href="#" className="hover:text-white transition-colors duration-200">Hotels in New York</Link></li>
            <li><Link href="#" className="hover:text-white transition-colors duration-200">Villa in Spain</Link></li>
            <li><Link href="#" className="hover:text-white transition-colors duration-200">Mansion in Indonesia</Link></li>
          </ul>
        </div>

        {/* Company Section */}
        <div>
          <h4 className="text-white font-semibold mb-4">Company</h4>
          <ul className="space-y-2 text-sm">
            <li><Link href="#" className="hover:text-white transition-colors duration-200">About us</Link></li>
            <li><Link href="#" className="hover:text-white transition-colors duration-200">Blog</Link></li>
            <li><Link href="#" className="hover:text-white transition-colors duration-200">Career</Link></li>
            <li><Link href="#" className="hover:text-white transition-colors duration-200">Customers</Link></li>
            <li><Link href="#" className="hover:text-white transition-colors duration-200">Brand</Link></li>
          </ul>
        </div>

        {/* Help Section */}
        <div>
          <h4 className="text-white font-semibold mb-4">Help</h4>
          <ul className="space-y-2 text-sm">
            <li><Link href="#" className="hover:text-white transition-colors duration-200">Support</Link></li>
            <li><Link href="#" className="hover:text-white transition-colors duration-200">Cancel booking</Link></li>
            <li><Link href="#" className="hover:text-white transition-colors duration-200">Refunds Process</Link></li>
          </ul>
        </div>
      </div>
      
      {/* Footer Bottom */}
      <div className="container mx-auto px-4 mt-8 pt-4 border-t border-gray-700 text-sm flex flex-col md:flex-row justify-between items-center text-center md:text-left">
        <p className="mb-2 md:mb-0">Some hotel requires you to cancel more than 24 hours before check-in. Details <a href="#" className="underline">here</a></p>
        <div className="flex flex-wrap justify-center md:justify-end space-x-4">
          <Link href="#" className="hover:text-white transition-colors duration-200">Terms of Service</Link>
          <Link href="#" className="hover:text-white transition-colors duration-200">Policy service</Link>
          <Link href="#" className="hover:text-white transition-colors duration-200">Cookies Policy</Link>
          <Link href="#" className="hover:text-white transition-colors duration-200">Partners</Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;