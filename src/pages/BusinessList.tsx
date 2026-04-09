import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Phone, MessageCircle, Star, MapPin, ChevronLeft } from 'lucide-react';
import { businesses, categories } from '../data/mockData';
import { motion } from 'motion/react';
import { Lead } from '../types';

export default function BusinessList() {
  const { categoryId } = useParams();
  const navigate = useNavigate();
  
  const category = categories.find(c => c.id === categoryId);
  const filteredBusinesses = businesses.filter(b => b.category === categoryId);

  const handleLead = (businessId: string, businessName: string, type: 'call' | 'whatsapp') => {
    const newLead: Lead = {
      id: Math.random().toString(36).substr(2, 9),
      businessId,
      businessName,
      category: categoryId || 'unknown',
      timestamp: Date.now(),
      type,
    };

    // Store lead in localStorage
    const existingLeads = JSON.parse(localStorage.getItem('tn_leads') || '[]');
    localStorage.setItem('tn_leads', JSON.stringify([newLead, ...existingLeads]));

    // Update wallet balance (mock)
    const currentBalance = parseFloat(localStorage.getItem('tn_wallet') || '500');
    localStorage.setItem('tn_wallet', (currentBalance + 10).toString());

    if (type === 'whatsapp') {
      const business = businesses.find(b => b.id === businessId);
      if (business) {
        window.open(`https://wa.me/${business.phone}?text=Hi, I found your business on TN Leads and I am interested in your services.`, '_blank');
      }
    } else {
      // In a real mobile app, this would trigger a call
      alert(`Calling ${businessName}... (Lead generated)`);
    }
  };

  return (
    <div className="pb-20 min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white px-4 pt-8 pb-4 sticky top-0 z-10 border-b border-gray-100 flex items-center">
        <button onClick={() => navigate(-1)} className="p-2 -ml-2 hover:bg-gray-100 rounded-full transition-colors">
          <ChevronLeft className="w-6 h-6 text-gray-700" />
        </button>
        <h1 className="text-xl font-bold text-gray-900 ml-2">{category?.name || 'Businesses'}</h1>
      </header>

      <main className="px-4 mt-4 space-y-4">
        {filteredBusinesses.length > 0 ? (
          filteredBusinesses.map((business, index) => (
            <motion.div
              key={business.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-3xl overflow-hidden shadow-sm border border-gray-100"
            >
              <img 
                src={business.image} 
                alt={business.name} 
                className="w-full h-40 object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="p-4">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h3 className="text-lg font-bold text-gray-900">{business.name}</h3>
                    <div className="flex items-center text-gray-500 text-sm mt-1">
                      <MapPin className="w-4 h-4 mr-1" />
                      {business.city}
                    </div>
                  </div>
                  <div className="flex items-center bg-yellow-50 px-2 py-1 rounded-lg">
                    <Star className="w-4 h-4 text-yellow-500 fill-yellow-500 mr-1" />
                    <span className="text-sm font-bold text-yellow-700">{business.rating}</span>
                  </div>
                </div>

                <div className="flex gap-3 mt-4">
                  <button
                    onClick={() => handleLead(business.id, business.name, 'call')}
                    className="flex-1 bg-blue-600 text-white py-3 rounded-2xl font-bold flex items-center justify-center gap-2 active:scale-95 transition-transform"
                  >
                    <Phone className="w-5 h-5" />
                    Call
                  </button>
                  <button
                    onClick={() => handleLead(business.id, business.name, 'whatsapp')}
                    className="flex-1 bg-green-500 text-white py-3 rounded-2xl font-bold flex items-center justify-center gap-2 active:scale-95 transition-transform"
                  >
                    <MessageCircle className="w-5 h-5" />
                    WhatsApp
                  </button>
                </div>
              </div>
            </motion.div>
          ))
        ) : (
          <div className="text-center py-20">
            <p className="text-gray-500">No businesses found in this category.</p>
          </div>
        )}
      </main>
    </div>
  );
}
