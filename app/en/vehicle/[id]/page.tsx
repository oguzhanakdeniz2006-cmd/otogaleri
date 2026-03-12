'use client';

import { useState, use } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { vehicles, formatPrice, formatMileage } from '@/lib/data';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { useLanguage } from '@/lib/language';

export default function VehicleDetail({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params);
  const vehicle = vehicles.find((v) => v.id === resolvedParams.id);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const { t, language } = useLanguage();

  if (!vehicle) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl text-white mb-4">Vehicle not found</h1>
          <Link href={`/${language}`} className="text-[#c4a052] hover:text-white transition-colors">
            Return to Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black">
      <Navbar />

      {/* Hero Image */}
      <section className="relative pt-24">
        <div className="relative h-[60vh] lg:h-[70vh]">
          <Image
            src={vehicle.images[selectedImageIndex]}
            alt={`${vehicle.brand} ${vehicle.model}`}
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />
        </div>
      </section>

      {/* Content */}
      <section className="relative -mt-32 pb-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-12">
              {/* Header */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                <span className="text-[#c4a052] text-sm tracking-[0.2em] uppercase">
                  {vehicle.brand}
                </span>
                <h1 className="text-4xl lg:text-5xl font-light text-white mt-2 mb-4">
                  {vehicle.model}
                </h1>
                <div className="flex flex-wrap gap-4">
                  <span className="px-4 py-2 bg-white/10 text-white/70 text-sm">
                    {vehicle.year}
                  </span>
                  <span className="px-4 py-2 bg-white/10 text-white/70 text-sm">
                    {formatMileage(vehicle.mileage)} km
                  </span>
                  <span className="px-4 py-2 bg-white/10 text-white/70 text-sm">
                    {vehicle.fuelType}
                  </span>
                  <span className="px-4 py-2 bg-white/10 text-white/70 text-sm">
                    {vehicle.transmission}
                  </span>
                </div>
              </motion.div>

              {/* Image Gallery Thumbnails */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
              >
                <div className="grid grid-cols-3 gap-4">
                  {vehicle.images.map((image, index) => (
                    <button
                      key={index}
                      onClick={() => setSelectedImageIndex(index)}
                      className={`relative aspect-video overflow-hidden border-2 transition-all duration-300 ${
                        selectedImageIndex === index
                          ? 'border-[#c4a052]'
                          : 'border-transparent hover:border-white/30'
                      }`}
                    >
                      <Image
                        src={image}
                        alt={`${vehicle.brand} ${vehicle.model} - Image ${index + 1}`}
                        fill
                        className="object-cover"
                      />
                    </button>
                  ))}
                </div>
              </motion.div>

              {/* Specifications */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="bg-[#141414] border border-white/5 p-8"
              >
                <h2 className="text-white text-xl font-light mb-6">{t('vehicle.specs')}</h2>
                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <span className="text-white/40 text-xs tracking-[0.15em] uppercase">
                      Engine
                    </span>
                    <p className="text-white mt-1">{vehicle.engine}</p>
                  </div>
                  <div>
                    <span className="text-white/40 text-xs tracking-[0.15em] uppercase">
                      Power
                    </span>
                    <p className="text-white mt-1">{vehicle.horsepower} HP</p>
                  </div>
                  <div>
                    <span className="text-white/40 text-xs tracking-[0.15em] uppercase">
                      Color
                    </span>
                    <p className="text-white mt-1">{vehicle.color}</p>
                  </div>
                  <div>
                    <span className="text-white/40 text-xs tracking-[0.15em] uppercase">
                      Transmission
                    </span>
                    <p className="text-white mt-1">{vehicle.transmission}</p>
                  </div>
                </div>

                {/* Performance Stats */}
                <div className="mt-8 pt-8 border-t border-white/10">
                  <div className="grid grid-cols-4 gap-4">
                    {vehicle.specs.map((spec, index) => (
                      <div key={index} className="text-center">
                        <p className="text-[#c4a052] text-sm">{spec}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>

              {/* Description */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
              >
                <h2 className="text-white text-xl font-light mb-6">{t('vehicle.about')}</h2>
                <p className="text-white/60 leading-relaxed">
                  {vehicle.description}
                </p>
              </motion.div>

              {/* Features */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
              >
                <h2 className="text-white text-xl font-light mb-6">{t('vehicle.features')}</h2>
                <div className="grid grid-cols-2 gap-3">
                  {vehicle.features.map((feature, index) => (
                    <div
                      key={index}
                      className="flex items-center gap-3 text-white/60"
                    >
                      <span className="w-1.5 h-1.5 bg-[#c4a052]" />
                      {feature}
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>

            {/* Sidebar - Price & Contact */}
            <div className="lg:col-span-1">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="sticky top-32"
              >
                {/* Price Card */}
                <div className="bg-[#141414] border border-white/5 p-8 mb-6">
                  <span className="text-white/40 text-xs tracking-[0.15em] uppercase">
                    {t('vehicle.price')}
                  </span>
                  <p className="text-4xl lg:text-5xl text-white font-light mt-2">
                    {formatPrice(vehicle.price, vehicle.currency)}
                  </p>
                  <div className="mt-4 pt-4 border-t border-white/10 flex items-center justify-between">
                    <span className="text-white/40 text-sm">{t('vehicle.status')}</span>
                    <span className="text-[#c4a052] text-sm tracking-[0.1em] uppercase">
                      {vehicle.status}
                    </span>
                  </div>
                </div>

                {/* CTA Buttons */}
                <div className="space-y-4">
                  <a
                    href={`https://wa.me/1234567890?text=I'm interested in ${vehicle.brand} ${vehicle.model} ${vehicle.year}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-3 w-full py-4 bg-[#25D366] text-white text-sm tracking-[0.15em] hover:bg-[#20BD5A] transition-colors duration-300"
                  >
                    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                    </svg>
                    {t('vehicle.cta1')}
                  </a>

                  <a
                    href={`/${language}#contact`}
                    className="flex items-center justify-center w-full py-4 border border-white/20 text-white text-sm tracking-[0.15em] hover:border-[#c4a052] hover:text-[#c4a052] transition-colors duration-300"
                  >
                    {t('vehicle.cta2')}
                  </a>

                  <a
                    href={`/${language}#contact`}
                    className="flex items-center justify-center w-full py-4 bg-[#c4a052] text-black text-sm tracking-[0.15em] font-medium hover:bg-white transition-colors duration-300"
                  >
                    {t('vehicle.cta3')}
                  </a>
                </div>

                {/* Contact Info */}
                <div className="mt-8 pt-8 border-t border-white/10 text-center">
                  <p className="text-white/40 text-sm mb-2">{t('vehicle.preferCall')}</p>
                  <a
                    href="tel:+1234567890"
                    className="text-white text-lg hover:text-[#c4a052] transition-colors"
                  >
                    +1 (234) 567-890
                  </a>
                </div>
              </motion.div>
            </div>
          </div>

          {/* Back Button */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="mt-16"
          >
            <Link
              href={`/${language}#inventory`}
              className="inline-flex items-center gap-3 text-white/50 hover:text-[#c4a052] transition-colors duration-300"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 16l-4-4m0 0l4-4m-4 4h18" />
              </svg>
              <span className="text-sm tracking-[0.15em] uppercase">
                {t('vehicle.back')}
              </span>
            </Link>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
