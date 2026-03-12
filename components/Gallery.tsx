'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { useLanguage } from '@/lib/language';

const galleryImages = [
  {
    src: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=800&q=80',
    alt: 'Luxury Showroom',
    className: 'md:col-span-2 md:row-span-2'
  },
  {
    src: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800&q=80',
    alt: 'Porsche 911',
    className: ''
  },
  {
    src: 'https://images.unsplash.com/photo-1563720223185-11003d516935?w=800&q=80',
    alt: 'Mercedes Interior',
    className: ''
  },
  {
    src: 'https://images.unsplash.com/photo-1617531653332-bd46c24f2068?w=800&q=80',
    alt: 'BMW Showcase',
    className: 'md:col-span-2'
  },
  {
    src: 'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=800&q=80',
    alt: 'Porsche Detail',
    className: ''
  },
  {
    src: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=800&q=80',
    alt: 'Range Rover',
    className: 'md:row-span-2'
  }
];

export default function Gallery() {
  const { t, language } = useLanguage();

  return (
    <section id="gallery" className="py-24 lg:py-32 bg-black">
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
              {t('gallery.showroom')}
            </span>
          </div>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
            <h2 className="text-4xl lg:text-5xl font-light text-white tracking-tight max-w-xl">
              {language === 'en' ? (
                <>A Glimpse Into <span className="text-gradient font-normal">Excellence</span></>
              ) : (
                <><span className="text-gradient font-normal">Mükemmelliğe</span> Bir Bakış</>
              )}
            </h2>
            <p className="text-white/50 max-w-lg leading-relaxed">
              {t('gallery.subtitle')}
            </p>
          </div>
        </motion.div>

        {/* Gallery Grid */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-4 grid-rows-3 gap-4 lg:gap-6"
        >
          {galleryImages.map((image, index) => (
            <motion.div
              key={image.alt}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className={`relative overflow-hidden group ${image.className}`}
            >
              <div className="relative aspect-[4/3] md:aspect-auto">
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors duration-500" />

                {/* Hover overlay */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <span className="px-4 py-2 border border-white text-white text-xs tracking-[0.15em]">
                    VIEW
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16 text-center"
        >
          <a
            href={`/${language}#contact`}
            className="inline-flex items-center gap-3 text-white/70 hover:text-[#c4a052] transition-colors duration-300 group"
          >
            <span className="text-sm tracking-[0.15em] uppercase">{t('gallery.cta')}</span>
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
