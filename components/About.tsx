'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { useLanguage } from '@/lib/language';

export default function About() {
  const { t, language } = useLanguage();

  return (
    <section id="about" className="py-24 lg:py-32 bg-[#0a0a0a]">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Image Side */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative aspect-[4/5] overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=800&q=80"
                alt="Luxury Showroom"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
            </div>

            {/* Decorative element */}
            <div className="absolute -bottom-6 -right-6 lg:-bottom-10 lg:-right-10 w-40 h-40 lg:w-64 lg:h-64 border border-[#c4a052]/30" />
            <div className="absolute -top-6 -left-6 lg:-top-10 lg:-left-10 w-32 h-32 lg:w-48 lg:h-48 bg-[#c4a052]/10" />
          </motion.div>

          {/* Content Side */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="flex items-center gap-4 mb-6">
              <span className="h-px w-12 bg-[#c4a052]" />
              <span className="text-[#c4a052] text-sm tracking-[0.3em] uppercase">
                {t('about.story')}
              </span>
            </div>

            <h2 className="text-4xl lg:text-5xl font-light text-white tracking-tight mb-8">
              {language === 'en' ? (
                <>A Legacy of <span className="text-gradient font-normal">Excellence</span></>
              ) : (
                <><span className="text-gradient font-normal">Mükemmellik</span> Mirası</>
              )}
            </h2>

            <div className="space-y-6 text-white/60 leading-relaxed">
              <p>{t('about.p1')}</p>
              <p>{t('about.p2')}</p>
              <p>{t('about.p3')}</p>
            </div>

            {/* Values */}
            <div className="grid grid-cols-3 gap-8 mt-12 pt-8 border-t border-white/10">
              {[
                { number: '15+', label: t('about.years') },
                { number: '500+', label: t('about.clients') },
                { number: '100%', label: t('about.satisfaction') }
              ].map((item) => (
                <div key={item.label}>
                  <span className="text-2xl lg:text-3xl text-[#c4a052] font-light">
                    {item.number}
                  </span>
                  <p className="text-white/40 text-xs tracking-[0.15em] uppercase mt-1">
                    {item.label}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
