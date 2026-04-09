import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { Home as HomeIcon, ListChecks, LayoutDashboard } from 'lucide-react';
import Home from './pages/Home';
import BusinessList from './pages/BusinessList';
import Leads from './pages/Leads';
import Dashboard from './pages/Dashboard';
import { cn } from './lib/utils';

function BottomNav() {
  const location = useLocation();
  
  const navItems = [
    { path: '/', icon: HomeIcon, label: 'Home' },
    { path: '/leads', icon: ListChecks, label: 'Leads' },
    { path: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white/80 backdrop-blur-lg border-t border-gray-100 px-6 py-3 flex justify-between items-center z-50">
      {navItems.map((item) => {
        const isActive = location.pathname === item.path;
        const Icon = item.icon;
        
        return (
          <Link
            key={item.path}
            to={item.path}
            className={cn(
              "flex flex-col items-center gap-1 transition-all duration-300",
              isActive ? "text-blue-600 scale-110" : "text-gray-400 hover:text-gray-600"
            )}
          >
            <Icon className={cn("w-6 h-6", isActive && "fill-blue-600/10")} />
            <span className="text-[10px] font-bold uppercase tracking-wider">{item.label}</span>
            {isActive && (
              <div className="w-1 h-1 bg-blue-600 rounded-full absolute -bottom-1" />
            )}
          </Link>
        );
      })}
    </nav>
  );
}

export default function App() {
  return (
    <Router>
      <div className="max-w-md mx-auto bg-white min-h-screen relative shadow-2xl shadow-gray-200">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/category/:categoryId" element={<BusinessList />} />
          <Route path="/leads" element={<Leads />} />
          <Route path="/dashboard" element={<Dashboard />} />
        </Routes>
        <BottomNav />
      </div>
    </Router>
  );
}
