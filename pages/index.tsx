import React, { useState } from 'react';
import Head from 'next/head';
import Image from 'next/image';
import { Card } from '@/components/common/Card';
import { Button } from '@/components/common/Button';
import Pill from '@/components/common/Pill';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import { HERO_BG_IMAGE, PROPERTIES } from '@/constants';
import { Property } from '@/interfaces';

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

  const extraPills = ['Top Villa', 'Free Reschedule', 'Book Now, Pay later', 'Self CheckIn', 'Instant Book'];

  return (
    <div className="min-h-screen bg-gray-50">
      <Head>
        <title>ALX - Find your favorite place here!</title>
        <meta name="description" content="Find the perfect place to stay, from cozy cottages to luxury villas." />
        <link rel="icon" href="/favicon.ico" />
      </Head>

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
          <div className="absolute inset-0 bg-black opacity-30"></div>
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
          <div className="flex flex-wrap justify-center gap-2 mb-8">
            <Pill label="All" isActive={selectedCategory === 'All'} onClick={() => handleCategoryClick('All')} />
            {extraPills.map((label) => (
              <Pill key={label} label={label} isActive={selectedCategory === label} onClick={() => handleCategoryClick(label)} />
            ))}
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {properties.map((property) => (
              <Card key={property.id} className="flex flex-col h-full overflow-hidden">
                <div className="relative w-full h-48 sm:h-56 md:h-64 mb-4">
                  <Image
                    src={property.image_url}
                    alt={property.name}
                    layout="fill"
                    objectFit="cover"
                    className="rounded-t-lg"
                  />
                  <div className="absolute top-2 left-2 flex flex-wrap gap-1">
                    {property.tags.map((tag, index) => (
                      <span key={index} className="bg-white text-xs font-semibold px-2 py-1 rounded-full shadow-md">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="flex flex-col flex-grow p-4">
                  <div className="flex items-center justify-between mb-1">
                    <h3 className="text-lg font-semibold text-gray-900 truncate">{property.name}</h3>
                    <div className="flex items-center text-sm text-gray-600 ml-2">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-yellow-400 mr-1" viewBox="0 0 20 20" fill="currentColor">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.381-1.81.588-1.81h3.462a1 1 0 00.95-.69l1.07-3.292z" />
                      </svg>
                      {property.rating}
                    </div>
                  </div>
                  <p className="text-sm text-gray-500 truncate mb-2">{property.location}</p>
                  <p className="text-gray-700 text-sm flex-grow mb-4">{property.description}</p>
                  <div className="mt-auto flex justify-between items-center">
                    <p className="text-lg font-bold text-blue-600">${property.price.toLocaleString()}</p>
                    <Button
                      label="Book Now"
                      className="w-auto px-4 py-2"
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
