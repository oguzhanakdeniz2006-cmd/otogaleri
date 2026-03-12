'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { Vehicle } from '@/lib/types';
import { formatPrice, formatMileage } from '@/lib/data';

interface CarCardProps {
  vehicle: Vehicle;
  index?: number;
}

export default function CarCard({ vehicle, index = 0 }: CarCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      className="group"
    >
      <Link href={`/vehicle/${vehicle.id}`}>
        <div className="relative bg-[#141414] overflow-hidden border border-white/5 hover:border-[#c4a052]/30 transition-all duration-500">
          {/* Image Container */}
          <div className="relative aspect-[4/3] overflow-hidden">
            <Image
              src={vehicle.images[0]}
              alt={`${vehicle.brand} ${vehicle.model}`}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
            />
            {/* Overlay on hover */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

            {/* Featured Badge */}
            {vehicle.featured && (
              <div className="absolute top-4 left-4 px-3 py-1 bg-[#c4a052] text-black text-xs tracking-[0.15em] font-medium">
                FEATURED
              </div>
            )}

            {/* Status Badge */}
            <div className="absolute top-4 right-4 px-3 py-1 bg-black/60 backdrop-blur-sm text-white text-xs tracking-[0.15em]">
              {vehicle.status.toUpperCase()}
            </div>

            {/* View Details - appears on hover */}
            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
              <span className="px-6 py-3 border border-white text-white text-sm tracking-[0.15em]">
                VIEW DETAILS
              </span>
            </div>
          </div>

          {/* Content */}
          <div className="p-6">
            {/* Brand */}
            <span className="text-[#c4a052] text-xs tracking-[0.2em] uppercase">
              {vehicle.brand}
            </span>

            {/* Model */}
            <h3 className="text-white text-xl font-light mt-2 mb-4 tracking-wide group-hover:text-[#c4a052] transition-colors duration-300">
              {vehicle.model}
            </h3>

            {/* Specs */}
            <div className="flex items-center gap-6 text-white/50 text-sm">
              <span className="flex items-center gap-2">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                {vehicle.year}
              </span>
              <span className="flex items-center gap-2">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
                {formatMileage(vehicle.mileage)} km
              </span>
              <span className="flex items-center gap-2">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                </svg>
                {vehicle.fuelType}
              </span>
            </div>

            {/* Divider */}
            <div className="h-px bg-white/10 my-5" />

            {/* Price */}
            <div className="flex items-center justify-between">
              <span className="text-white/40 text-sm">Price</span>
              <span className="text-white text-xl font-light tracking-wide">
                {formatPrice(vehicle.price, vehicle.currency)}
              </span>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
