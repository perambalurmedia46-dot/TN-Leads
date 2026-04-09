import React, { useEffect, useState } from 'react';
import { Wallet, TrendingUp, Users, Calendar, ArrowUpRight, ShieldCheck, QrCode, Copy, Check, Phone, Globe, Mail, UserCheck } from 'lucide-react';
import { motion } from 'motion/react';

export default function Dashboard() {
  const [stats, setStats] = useState({
    totalLeads: 0,
    todayLeads: 0,
    walletBalance: 500,
  });
  const [copied, setCopied] = useState(false);

  const upiId = "9384429870@okbizaxis";

  useEffect(() => {
    const leads = JSON.parse(localStorage.getItem('tn_leads') || '[]');
    const wallet = parseFloat(localStorage.getItem('tn_wallet') || '500');
    
    const today = new Date().setHours(0, 0, 0, 0);
    const todayLeadsCount = leads.filter((l: any) => l.timestamp >= today).length;

    setStats({
      totalLeads: leads.length,
      todayLeads: todayLeadsCount,
      walletBalance: wallet,
    });
  }, []);

  const copyToClipboard = () => {
    navigator.clipboard.writeText(upiId);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="pb-20 min-h-screen bg-gray-50">
      <header className="bg-white px-4 pt-8 pb-6 border-b border-gray-100 flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-xs text-gray-500 font-medium mt-1">Perambalur Media • +91 93844 29870</p>
          <p className="text-[10px] text-gray-400 font-medium">perambalurmedia46@gmail.com</p>
        </div>
        <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold">
          PM
        </div>
      </header>

      <main className="px-4 mt-6 space-y-6">
        {/* Wallet Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-gradient-to-br from-indigo-600 to-blue-700 rounded-[2rem] p-6 text-white shadow-xl shadow-blue-200"
        >
          <div className="flex justify-between items-start mb-8">
            <div>
              <p className="text-blue-100 text-sm font-medium mb-1">Total Balance</p>
              <h2 className="text-4xl font-bold">₹{stats.walletBalance.toLocaleString()}</h2>
            </div>
            <div className="bg-white/20 p-3 rounded-2xl backdrop-blur-md">
              <Wallet className="w-6 h-6" />
            </div>
          </div>
          <div className="flex gap-4">
            <button className="flex-1 bg-white text-blue-600 py-3 rounded-2xl font-bold text-sm flex items-center justify-center gap-2">
              Withdraw
            </button>
            <button className="flex-1 bg-blue-500/30 text-white py-3 rounded-2xl font-bold text-sm border border-white/20 backdrop-blur-sm">
              History
            </button>
          </div>
        </motion.div>

        {/* UPI Payment Info */}
        <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center">
              <QrCode className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-gray-900">UPI Business ID</h3>
          </div>
          
          <div className="bg-gray-50 p-4 rounded-2xl flex items-center justify-between border border-gray-100">
            <code className="text-sm font-mono text-gray-700">{upiId}</code>
            <button 
              onClick={copyToClipboard}
              className="p-2 hover:bg-gray-200 rounded-xl transition-colors text-blue-600"
            >
              {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
            </button>
          </div>
          
          <div className="mt-4 flex items-center gap-2 text-[10px] text-gray-400 font-medium uppercase tracking-wider">
            <ShieldCheck className="w-3 h-3 text-green-500" />
            Verified Google Business Payment
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-white p-5 rounded-3xl border border-gray-100 shadow-sm">
            <div className="w-10 h-10 bg-green-50 text-green-600 rounded-xl flex items-center justify-center mb-3">
              <TrendingUp className="w-5 h-5" />
            </div>
            <p className="text-gray-500 text-xs font-medium">Total Leads</p>
            <h3 className="text-xl font-bold text-gray-900 mt-1">{stats.totalLeads}</h3>
            <div className="flex items-center text-green-500 text-[10px] font-bold mt-2">
              <ArrowUpRight className="w-3 h-3 mr-1" />
              +12% this week
            </div>
          </div>
          <div className="bg-white p-5 rounded-3xl border border-gray-100 shadow-sm">
            <div className="w-10 h-10 bg-orange-50 text-orange-600 rounded-xl flex items-center justify-center mb-3">
              <Calendar className="w-5 h-5" />
            </div>
            <p className="text-gray-500 text-xs font-medium">Today's Leads</p>
            <h3 className="text-xl font-bold text-gray-900 mt-1">{stats.todayLeads}</h3>
            <div className="flex items-center text-orange-500 text-[10px] font-bold mt-2">
              <Calendar className="w-3 h-3 mr-1" />
              Real-time
            </div>
          </div>
        </div>

        {/* Business Profile Status */}
        <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-bold text-gray-900">Verified Partner</h3>
              <p className="text-xs text-gray-500">Your profile is 85% complete</p>
            </div>
          </div>
          <div className="w-full bg-gray-100 h-2 rounded-full overflow-hidden">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: '85%' }}
              transition={{ duration: 1, ease: 'easeOut' }}
              className="bg-blue-600 h-full" 
            />
          </div>
          <div className="grid grid-cols-2 gap-3 mt-6">
            <a 
              href="https://perambalur-media.grexa.site/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 text-sm font-bold py-2 border border-blue-100 rounded-xl hover:bg-blue-50 transition-colors flex items-center justify-center gap-2"
            >
              <Globe className="w-4 h-4" />
              Website
            </a>
            <a 
              href="tel:+919384429870"
              className="bg-blue-600 text-white text-sm font-bold py-2 rounded-xl flex items-center justify-center gap-2 active:scale-95 transition-transform"
            >
              <Phone className="w-4 h-4" />
              Call Us
            </a>
            <a 
              href="https://agent.jotform.com/019cd3484d9e741ca5c757985546a55dcdd4"
              target="_blank"
              rel="noopener noreferrer"
              className="col-span-2 bg-indigo-50 text-indigo-700 text-sm font-bold py-3 rounded-xl flex items-center justify-center gap-2 hover:bg-indigo-100 transition-colors"
            >
              <UserCheck className="w-5 h-5" />
              Business Executive
            </a>
          </div>
        </div>
      </main>
    </div>
  );
}
