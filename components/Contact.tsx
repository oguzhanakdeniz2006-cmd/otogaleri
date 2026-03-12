'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import { useLanguage } from '@/lib/language';

export default function Contact() {
  const { t, language } = useLanguage();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
  };

  return (
    <section id="contact" className="py-24 lg:py-32 bg-[#0f0f0f]">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center gap-4 mb-6">
            <span className="h-px w-12 bg-[#c4a052]" />
            <span className="text-[#c4a052] text-sm tracking-[0.3em] uppercase">
              {t('contact.getInTouch')}
            </span>
            <span className="h-px w-12 bg-[#c4a052]" />
          </div>
          <h2 className="text-4xl lg:text-5xl font-light text-white tracking-tight">
            {language === 'en' ? (
              <>Start Your <span className="text-gradient font-normal">Journey</span></>
            ) : (
              <><span className="text-gradient font-normal">Yolculuğunuzu</span> Başlatın</>
            )}
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-white/40 text-xs tracking-[0.15em] uppercase mb-3">
                    {t('contact.name')}
                  </label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full bg-[#141414] border border-white/10 text-white px-6 py-4 focus:border-[#c4a052] focus:outline-none transition-colors"
                    required
                  />
                </div>
                <div>
                  <label className="block text-white/40 text-xs tracking-[0.15em] uppercase mb-3">
                    {t('contact.email')}
                  </label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full bg-[#141414] border border-white/10 text-white px-6 py-4 focus:border-[#c4a052] focus:outline-none transition-colors"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-white/40 text-xs tracking-[0.15em] uppercase mb-3">
                  {t('contact.phone')}
                </label>
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full bg-[#141414] border border-white/10 text-white px-6 py-4 focus:border-[#c4a052] focus:outline-none transition-colors"
                />
              </div>

              <div>
                <label className="block text-white/40 text-xs tracking-[0.15em] uppercase mb-3">
                  {t('contact.message')}
                </label>
                <textarea
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  rows={5}
                  className="w-full bg-[#141414] border border-white/10 text-white px-6 py-4 focus:border-[#c4a052] focus:outline-none transition-colors resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-[#c4a052] text-black py-4 text-sm tracking-[0.15em] font-medium hover:bg-white transition-colors duration-300"
              >
                {t('contact.send')}
              </button>
            </form>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="space-y-12"
          >
            {/* Quick Contact */}
            <div className="space-y-8">
              <div>
                <span className="text-white/40 text-xs tracking-[0.15em] uppercase">
                  {t('contact.phoneLabel')}
                </span>
                <a
                  href="tel:+1234567890"
                  className="block text-white text-xl lg:text-2xl font-light mt-2 hover:text-[#c4a052] transition-colors duration-300"
                >
                  +1 (234) 567-890
                </a>
              </div>

              <div>
                <span className="text-white/40 text-xs tracking-[0.15em] uppercase">
                  {t('contact.emailLabel')}
                </span>
                <a
                  href="mailto:info@otogaleri.com"
                  className="block text-white text-xl lg:text-2xl font-light mt-2 hover:text-[#c4a052] transition-colors duration-300"
                >
                  info@otogaleri.com
                </a>
              </div>

              <div>
                <span className="text-white/40 text-xs tracking-[0.15em] uppercase">
                  {t('contact.addressLabel')}
                </span>
                <p className="text-white text-xl lg:text-2xl font-light mt-2">
                  123 Luxury Avenue<br />
                  Beverly Hills, CA 90210
                </p>
              </div>
            </div>

            {/* WhatsApp CTA */}
            <div className="pt-8 border-t border-white/10">
              <h3 className="text-white text-lg font-light mb-4">
                {t('contact.whatsapp')}
              </h3>
              <a
                href="https://wa.me/1234567890"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 px-8 py-4 bg-[#25D366] text-white text-sm tracking-[0.15em] hover:bg-[#20BD5A] transition-colors duration-300"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                {t('contact.whatsappCta')}
              </a>
            </div>

            {/* Map Placeholder */}
            <div className="aspect-video bg-[#141414] border border-white/5 flex items-center justify-center">
              <span className="text-white/30 text-sm tracking-[0.15em] uppercase">
                {t('contact.mapPlaceholder')}
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
