import React, { useEffect, useState } from 'react';
import { Phone, MessageCircle, Clock, Trash2 } from 'lucide-react';
import { Lead } from '../types';
import { motion, AnimatePresence } from 'motion/react';

export default function Leads() {
  const [leads, setLeads] = useState<Lead[]>([]);

  useEffect(() => {
    const storedLeads = JSON.parse(localStorage.getItem('tn_leads') || '[]');
    setLeads(storedLeads);
  }, []);

  const clearLeads = () => {
    localStorage.setItem('tn_leads', '[]');
    setLeads([]);
  };

  const formatDate = (timestamp: number) => {
    return new Date(timestamp).toLocaleString('en-IN', {
      day: 'numeric',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div className="pb-20 min-h-screen bg-gray-50">
      <header className="bg-white px-4 pt-8 pb-4 sticky top-0 z-10 border-b border-gray-100 flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-900">Your Leads</h1>
        {leads.length > 0 && (
          <button onClick={clearLeads} className="text-red-500 p-2 hover:bg-red-50 rounded-full transition-colors">
            <Trash2 className="w-5 h-5" />
          </button>
        )}
      </header>

      <main className="px-4 mt-6">
        {leads.length > 0 ? (
          <div className="space-y-4">
            <AnimatePresence>
              {leads.map((lead, index) => (
                <motion.div
                  key={lead.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ delay: index * 0.05 }}
                  className="bg-white p-4 rounded-3xl shadow-sm border border-gray-100 flex items-center gap-4"
                >
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${
                    lead.type === 'call' ? 'bg-blue-50 text-blue-600' : 'bg-green-50 text-green-600'
                  }`}>
                    {lead.type === 'call' ? <Phone className="w-6 h-6" /> : <MessageCircle className="w-6 h-6" />}
                  </div>
                  <div className="flex-1">
                    <h3 className="font-bold text-gray-900">{lead.businessName}</h3>
                    <p className="text-xs text-gray-500 capitalize">{lead.category.replace('-', ' ')}</p>
                    <div className="flex items-center text-[10px] text-gray-400 mt-1">
                      <Clock className="w-3 h-3 mr-1" />
                      {formatDate(lead.timestamp)}
                    </div>
                  </div>
                  <div className="text-xs font-bold text-blue-600 bg-blue-50 px-2 py-1 rounded-lg">
                    +₹10
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mb-4">
              <Clock className="w-10 h-10 text-gray-300" />
            </div>
            <h3 className="text-lg font-bold text-gray-800">No leads yet</h3>
            <p className="text-gray-500 text-sm max-w-[200px] mt-2">
              Start contacting businesses to see your lead history here.
            </p>
          </div>
        )}
      </main>
    </div>
  );
}
