'use client';

import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { vehicles, brands, fuelTypes, years } from '@/lib/data';
import CarCard from './CarCard';
import { useLanguage } from '@/lib/language';

export default function Inventory() {
  const { t, language } = useLanguage();
  const [selectedBrand, setSelectedBrand] = useState('All');
  const [selectedFuelType, setSelectedFuelType] = useState('All');
  const [selectedYear, setSelectedYear] = useState('All');
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 300000]);

  const filteredVehicles = useMemo(() => {
    return vehicles.filter((vehicle) => {
      const matchesBrand = selectedBrand === 'All' || vehicle.brand === selectedBrand;
      const matchesFuel = selectedFuelType === 'All' || vehicle.fuelType === selectedFuelType;
      const matchesYear = selectedYear === 'All' || vehicle.year === parseInt(selectedYear);
      const matchesPrice = vehicle.price >= priceRange[0] && vehicle.price <= priceRange[1];

      return matchesBrand && matchesFuel && matchesYear && matchesPrice;
    });
  }, [selectedBrand, selectedFuelType, selectedYear, priceRange]);

  const clearFilters = () => {
    setSelectedBrand('All');
    setSelectedFuelType('All');
    setSelectedYear('All');
    setPriceRange([0, 300000]);
  };

  const hasActiveFilters = selectedBrand !== 'All' || selectedFuelType !== 'All' || selectedYear !== 'All' || priceRange[0] > 0 || priceRange[1] < 300000;

  return (
    <section id="inventory" className="py-24 lg:py-32 bg-[#0a0a0a]">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <div className="flex items-center gap-4 mb-6">
            <span className="h-px w-12 bg-[#c4a052]" />
            <span className="text-[#c4a052] text-sm tracking-[0.3em] uppercase">
              {t('inventory.collection')}
            </span>
          </div>
          <h2 className="text-4xl lg:text-5xl font-light text-white tracking-tight">
            {language === 'en' ? (
              <>Explore Our <span className="text-gradient font-normal">Inventory</span></>
            ) : (
              <>Stoğumuzu <span className="text-gradient font-normal">Keşfedin</span></>
            )}
          </h2>
        </motion.div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-12"
        >
          <div className="bg-[#141414] border border-white/5 p-6 lg:p-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
              {/* Brand Filter */}
              <div>
                <label className="block text-white/40 text-xs tracking-[0.15em] uppercase mb-3">
                  {t('inventory.filter.brand')}
                </label>
                <select
                  value={selectedBrand}
                  onChange={(e) => setSelectedBrand(e.target.value)}
                  className="w-full bg-black/50 border border-white/10 text-white px-4 py-3 text-sm tracking-wide focus:border-[#c4a052] focus:outline-none transition-colors"
                >
                  {brands.map((brand) => (
                    <option key={brand} value={brand} className="bg-black">
                      {brand}
                    </option>
                  ))}
                </select>
              </div>

              {/* Fuel Type Filter */}
              <div>
                <label className="block text-white/40 text-xs tracking-[0.15em] uppercase mb-3">
                  {t('inventory.filter.fuel')}
                </label>
                <select
                  value={selectedFuelType}
                  onChange={(e) => setSelectedFuelType(e.target.value)}
                  className="w-full bg-black/50 border border-white/10 text-white px-4 py-3 text-sm tracking-wide focus:border-[#c4a052] focus:outline-none transition-colors"
                >
                  {fuelTypes.map((fuel) => (
                    <option key={fuel} value={fuel} className="bg-black">
                      {fuel}
                    </option>
                  ))}
                </select>
              </div>

              {/* Year Filter */}
              <div>
                <label className="block text-white/40 text-xs tracking-[0.15em] uppercase mb-3">
                  {t('inventory.filter.year')}
                </label>
                <select
                  value={selectedYear}
                  onChange={(e) => setSelectedYear(e.target.value)}
                  className="w-full bg-black/50 border border-white/10 text-white px-4 py-3 text-sm tracking-wide focus:border-[#c4a052] focus:outline-none transition-colors"
                >
                  {years.map((year) => (
                    <option key={year} value={year} className="bg-black">
                      {year}
                    </option>
                  ))}
                </select>
              </div>

              {/* Price Range */}
              <div className="lg:col-span-2">
                <label className="block text-white/40 text-xs tracking-[0.15em] uppercase mb-3">
                  {t('inventory.filter.price')}
                </label>
                <div className="flex items-center gap-4">
                  <input
                    type="number"
                    value={priceRange[0]}
                    onChange={(e) => setPriceRange([parseInt(e.target.value) || 0, priceRange[1]])}
                    placeholder="Min"
                    className="w-full bg-black/50 border border-white/10 text-white px-4 py-3 text-sm tracking-wide focus:border-[#c4a052] focus:outline-none transition-colors"
                  />
                  <span className="text-white/30">-</span>
                  <input
                    type="number"
                    value={priceRange[1]}
                    onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value) || 300000])}
                    placeholder="Max"
                    className="w-full bg-black/50 border border-white/10 text-white px-4 py-3 text-sm tracking-wide focus:border-[#c4a052] focus:outline-none transition-colors"
                  />
                </div>
              </div>
            </div>

            {/* Filter Actions */}
            {hasActiveFilters && (
              <div className="mt-6 pt-6 border-t border-white/5 flex items-center justify-between">
                <span className="text-white/50 text-sm">
                  {t('inventory.showing')} {filteredVehicles.length} {t('inventory.of')} {vehicles.length}
                </span>
                <button
                  onClick={clearFilters}
                  className="text-[#c4a052] text-sm tracking-[0.1em] hover:text-white transition-colors duration-300"
                >
                  {t('inventory.clear')}
                </button>
              </div>
            )}
          </div>
        </motion.div>

        {/* Results Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={`${selectedBrand}-${selectedFuelType}-${selectedYear}-${priceRange[0]}-${priceRange[1]}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
          >
            {filteredVehicles.length > 0 ? (
              filteredVehicles.map((vehicle, index) => (
                <CarCard key={vehicle.id} vehicle={vehicle} index={index} />
              ))
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="col-span-full py-20 text-center"
              >
                <p className="text-white/40 text-lg">{t('inventory.noResults')}</p>
                <button
                  onClick={clearFilters}
                  className="mt-4 text-[#c4a052] text-sm tracking-[0.1em] hover:text-white transition-colors duration-300"
                >
                  {t('inventory.reset')}
                </button>
              </motion.div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
