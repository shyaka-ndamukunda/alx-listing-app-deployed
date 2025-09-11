// pages/index.tsx
import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Card } from '@/components/common/Card';
import { Button } from '@/components/common/Button';
import Pill from '@/components/common/Pill'; // Corrected import
import { HERO_BG_IMAGE, PROPERTIES } from '@/constants';
import { Property } from '@/interfaces';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';

const Home: React.FC = () => {
  const [properties, setProperties] = useState<Property[]>(PROPERTIES);
  const [selectedCategory, setSelectedCategory] = useState('All');

  const handleCategoryClick = (category: string) => {
    setSelectedCategory(category);
    if (category === 'All') {
      setProperties(PROPERTIES);
    } else {
      const filtered = PROPERTIES.filter((property) =>
        property.category.includes(category)
      );
      setProperties(filtered);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <main>
        {/* Hero Section */}
        <section className="relative h-96 lg:h-[600px]">
          <Image
            src={HERO_BG_IMAGE}
            alt="Hero background"
            layout="fill"
            objectFit="cover"
            priority
          />
          <div className="absolute inset-0 bg-black opacity-50"></div>
          <div className="relative z-10 flex flex-col items-center justify-center h-full text-center text-white p-4">
            <h1 className="text-4xl md:text-6xl font-extrabold leading-tight tracking-tight mb-4">
              Find your favorite place here!
            </h1>
            <p className="text-lg md:text-xl max-w-2xl mb-8 font-light">
              The best prices for over 2 million properties worldwide
            </p>
          </div>
        </section>

        {/* Property Listings Section */}
        <section className="container mx-auto py-12 px-4">
          <h2 className="text-3xl font-bold text-center mb-4">Featured Listings</h2>
          <p className="text-lg text-center text-gray-600 mb-8">
            Handpicked selection of the best properties.
          </p>

          {/* Categories Filter */}
          <div className="flex flex-wrap justify-center gap-2 mb-8">
            <Pill label="All" isActive={selectedCategory === 'All'} onClick={() => handleCategoryClick('All')} />
            <Pill label="Apartment" isActive={selectedCategory === 'Apartment'} onClick={() => handleCategoryClick('Apartment')} />
            <Pill label="House" isActive={selectedCategory === 'House'} onClick={() => handleCategoryClick('House')} />
            <Pill label="Condo" isActive={selectedCategory === 'Condo'} onClick={() => handleCategoryClick('Condo')} />
            <Pill label="Villa" isActive={selectedCategory === 'Villa'} onClick={() => handleCategoryClick('Villa')} />
            <Pill label="Townhouse" isActive={selectedCategory === 'Townhouse'} onClick={() => handleCategoryClick('Townhouse')} />
          </div>

          {/* Property Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {properties.map((property) => (
              <Card key={property.id} className="flex flex-col h-full overflow-hidden">
                <div className="relative w-full h-48 sm:h-56 md:h-64 lg:h-72 mb-4">
                  <Image
                    src={property.image_url}
                    alt={property.name}
                    layout="fill"
                    objectFit="cover"
                    className="rounded-t-lg"
                  />
                </div>
                <div className="flex flex-col flex-grow p-4">
                  <h3 className="text-xl font-semibold text-gray-900 truncate mb-1">{property.name}</h3>
                  <p className="text-sm text-gray-500 truncate mb-2">{property.location}</p>
                  <p className="text-gray-700 text-sm flex-grow mb-4">{property.description}</p>
                  <div className="mt-auto">
                    <p className="text-lg font-bold text-blue-600 mb-2">${property.price.toLocaleString()}</p>
                    <Button
                      label="Book Now"
                      className="w-full"
                    />
                  </div>
                </div>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button
              label="Show more"
              className="bg-gray-800 text-white hover:bg-gray-700 transition-colors duration-200 px-6 py-3"
            />
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Home;