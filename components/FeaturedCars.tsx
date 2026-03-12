'use client';

import { motion } from 'framer-motion';
import { vehicles } from '@/lib/data';
import CarCard from './CarCard';
import { useLanguage } from '@/lib/language';

export default function FeaturedCars() {
  const { t, language } = useLanguage();
  const featuredVehicles = vehicles.filter((v) => v.featured);

  return (
    <section id="featured" className="py-24 lg:py-32 bg-black">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-16 lg:mb-20"
        >
          <div className="flex items-center gap-4 mb-6">
            <span className="h-px w-12 bg-[#c4a052]" />
            <span className="text-[#c4a052] text-sm tracking-[0.3em] uppercase">
              {t('featured.curated')}
            </span>
          </div>
          <h2 className="text-4xl lg:text-5xl font-light text-white tracking-tight max-w-xl">
            {language === 'en' ? (
              <>
                Featured <span className="text-gradient font-normal">Vehicles</span>
              </>
            ) : (
              <>
                <span className="text-gradient font-normal">Öne Çıkan</span> Araçlar
              </>
            )}
          </h2>
          <p className="text-white/50 mt-6 max-w-lg leading-relaxed">
            {t('featured.subtitle')}
          </p>
        </motion.div>

        {/* Featured Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {featuredVehicles.slice(0, 6).map((vehicle, index) => (
            <CarCard key={vehicle.id} vehicle={vehicle} index={index} />
          ))}
        </div>

        {/* View All CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16 text-center"
        >
          <a
            href={`/${language}#inventory`}
            className="inline-flex items-center gap-3 text-white/70 hover:text-[#c4a052] transition-colors duration-300 group"
          >
            <span className="text-sm tracking-[0.15em] uppercase">{t('featured.link')}</span>
            <svg
              className="w-5 h-5 transform group-hover:translate-x-1 transition-transform duration-300"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
