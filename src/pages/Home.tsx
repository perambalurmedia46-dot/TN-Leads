import React, { useState } from 'react';
import { Search, Zap, Droplets, Scissors, Home as HomeIcon, Wind, Sparkles, ChevronRight } from 'lucide-react';
import { categories } from '../data/mockData';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';

const iconMap: Record<string, any> = {
  Zap,
  Droplets,
  Scissors,
  Home: HomeIcon,
  Wind,
  Sparkles,
};

export default function Home() {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredCategories = categories.filter(cat => 
    cat.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="pb-20">
      {/* Header */}
      <header className="bg-white px-4 pt-8 pb-6 sticky top-0 z-10 border-b border-gray-100">
        <div className="flex justify-between items-start mb-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">TN Leads</h1>
            <p className="text-[10px] text-blue-600 font-bold uppercase tracking-widest">by Perambalur Media</p>
            <p className="text-[10px] text-gray-400 font-medium mt-0.5">+91 93844 29870</p>
            <a 
              href="https://perambalur-media.grexa.site/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-[10px] text-blue-500 hover:underline mt-0.5 block"
            >
              perambalur-media.grexa.site
            </a>
            <p className="text-[10px] text-gray-400 font-medium mt-0.5">perambalurmedia46@gmail.com</p>
          </div>
          <div className="w-10 h-10 bg-gray-100 rounded-2xl flex items-center justify-center">
            <Zap className="w-5 h-5 text-blue-600" />
          </div>
        </div>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="text"
            placeholder="Search services..."
            className="w-full bg-gray-100 border-none rounded-2xl py-3 pl-10 pr-4 focus:ring-2 focus:ring-blue-500 transition-all"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </header>

      {/* Categories Grid */}
      <main className="px-4 mt-6">
        <h2 className="text-lg font-semibold text-gray-800 mb-4">Categories</h2>
        <div className="grid grid-cols-2 gap-4">
          {filteredCategories.map((category, index) => {
            const Icon = iconMap[category.icon];
            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
              >
                <Link
                  to={`/category/${category.id}`}
                  className="flex flex-col items-center justify-center bg-white p-6 rounded-3xl shadow-sm border border-gray-50 hover:border-blue-200 hover:shadow-md transition-all group"
                >
                  <div className="w-12 h-12 bg-blue-50 rounded-2xl flex items-center justify-center mb-3 group-hover:bg-blue-100 transition-colors">
                    <Icon className="w-6 h-6 text-blue-600" />
                  </div>
                  <span className="text-sm font-medium text-gray-700">{category.name}</span>
                </Link>
              </motion.div>
            );
          })}
        </div>

        {/* Featured Section */}
        <div className="mt-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-800">Popular in Chennai</h2>
            <button className="text-blue-600 text-sm font-medium">See all</button>
          </div>
          <div className="bg-gradient-to-br from-blue-600 to-indigo-700 rounded-3xl p-6 text-white relative overflow-hidden">
            <div className="relative z-10">
              <h3 className="text-xl font-bold mb-2">Get 20% Off</h3>
              <p className="text-blue-100 text-sm mb-4">On your first AC service booking this summer.</p>
              <button className="bg-white text-blue-600 px-4 py-2 rounded-xl text-sm font-bold">Book Now</button>
            </div>
            <Wind className="absolute -right-4 -bottom-4 w-32 h-32 text-white/10 rotate-12" />
          </div>
        </div>
      </main>
    </div>
  );
}
