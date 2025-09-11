// components/layout/Header.tsx
import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { IoIosSearch } from "react-icons/io";

const Header: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('All');

  const categories = [
    { name: 'Rooms', icon: '/icon/living-room 1.png' },
    { name: 'Mansion', icon: '/icon/mansion 1.png' },
    { name: 'Countryside', icon: '/icon/mountain 1.png' },
    { name: 'Villa', icon: '/icon/villa 1.png' },
    { name: 'Tropical', icon: '/icon/palm-tree 1.png' },
    { name: 'New', icon: '/icon/Star 2.png' },
    { name: 'Amazing pool', icon: '/icon/swimming-pool 1.png' },
    { name: 'Beach house', icon: '/icon/cottage 1.png' },
    { name: 'Island', icon: '/icon/island (1) 1.png' },
    { name: 'Camping', icon: '/icon/tent 1.png' },
    { name: 'Apartment', icon: '/icon/apartment 1.png' },
    { name: 'House', icon: '/icon/home 1.png' },
    { name: 'Lakefront', icon: '/icon/farm 1 (1).png' },
    { name: 'Farm house', icon: '/icon/barn 1.png' },
    { name: 'Treehouse', icon: '/icon/treehouse (1) 1.png' },
    { name: 'Cabins', icon: '/icon/cabin 1.png' },
    { name: 'Castles', icon: '/icon/castle-tower 1.png' },
    { name: 'Lakeside', icon: '/icon/lake.png' },
  ];

  return (
    <header className="bg-white sticky top-0 z-50 shadow-md">
      {/* Top Banner */}
      <div className="bg-[#487669] text-white text-sm text-center py-2 flex items-center justify-center">
        <span className="mr-2">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 inline-block" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </span>
        Overseas trip? Get the latest information on travel guides
        <a href="#" className="ml-2 underline font-semibold">
          More Info
        </a>
      </div>

      {/* Main Navigation and Search Bar */}
      <nav className="container mx-auto px-4 py-4 md:flex md:items-center md:justify-between">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Link href="/" className="text-2xl font-bold text-gray-800 flex items-center">
              <span className="text-[#487669]">alx</span>
            </Link>
          </div>
        </div>

        {/* Search Bar */}
        <div className="flex-1 max-w-2xl mx-auto mt-4 md:mt-0 px-4 py-2 border rounded-full shadow-sm flex items-center justify-between space-x-4">
          <div className="flex-1 flex items-center justify-between">
            <div className="flex flex-col flex-1 px-2 border-r">
              <span className="text-xs font-semibold">Location</span>
              <input
                type="text"
                placeholder="Search for destination"
                className="text-sm border-none focus:outline-none placeholder-gray-400"
              />
            </div>
            <div className="flex flex-col flex-1 px-2 border-r">
              <span className="text-xs font-semibold">Check in</span>
              <input
                type="text"
                placeholder="Add date"
                className="text-sm border-none focus:outline-none placeholder-gray-400"
              />
            </div>
            <div className="flex flex-col flex-1 px-2 border-r">
              <span className="text-xs font-semibold">Check out</span>
              <input
                type="text"
                placeholder="Add date"
                className="text-sm border-none focus:outline-none placeholder-gray-400"
              />
            </div>
            <div className="flex flex-col flex-1 px-2">
              <span className="text-xs font-semibold">People</span>
              <input
                type="text"
                placeholder="Add guest"
                className="text-sm border-none focus:outline-none placeholder-gray-400"
              />
            </div>
          </div>
          <button className="p-2 bg-[#487669] text-white rounded-full">
            <IoIosSearch className="w-4 h-4" />
          </button>
        </div>

        {/* Auth Buttons */}
        <div className="hidden md:flex items-center space-x-4">
          <Link href="/login">
            <button className="px-4 py-2 text-gray-800 rounded-full">Sign in</button>
          </Link>
          <Link href="/signup">
            <button className="px-4 py-2 bg-gray-200 text-gray-800 rounded-full">Sign up</button>
          </Link>
        </div>
      </nav>

      {/* Categories and Filters */}
      <div className="container mx-auto px-4 py-4 border-t border-gray-200">
        <div className="flex items-center justify-between overflow-x-auto whitespace-nowrap scrollbar-hide">
          <div className="flex space-x-6 mr-8">
            {categories.map((cat) => (
              <div
                key={cat.name}
                className={`flex flex-col items-center justify-center p-2 cursor-pointer transition-colors duration-200 border-b-2 ${
                  activeCategory === cat.name ? 'border-[#487669] text-[#487669]' : 'border-transparent text-gray-600 hover:text-gray-900'
                }`}
                onClick={() => setActiveCategory(cat.name)}
              >
                <Image src={cat.icon} alt={cat.name} width={24} height={24} />
                <span className="mt-1 text-xs">{cat.name}</span>
              </div>
            ))}
          </div>
          <div className="flex items-center space-x-4">
            <button className="flex items-center px-4 py-2 border rounded-full shadow-sm text-gray-700">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zM4 14a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1v-2zM4 21a1 1 0 011-1h10a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1v-2z" />
              </svg>
              Filter
            </button>
            <div className="relative">
              <button className="flex items-center px-4 py-2 border rounded-full shadow-sm text-gray-700">
                Sort by: Highest Price
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;