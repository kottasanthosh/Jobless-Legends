import { useState } from 'react';
import { motion } from 'framer-motion';
import GlassCard from '../components/GlassCard';
import GlowingButton from '../components/GlowingButton';
import { User, Settings, Briefcase, MessageSquare, Star, Clock } from 'lucide-react';

import { useAuth } from '../context/AuthContext';
import { Navigate } from 'react-router-dom';

const Dashboard = () => {
  const { user } = useAuth();

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="flex flex-col md:flex-row gap-8">
        
        {/* Sidebar */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="w-full md:w-1/4"
        >
          <GlassCard className="sticky top-24">
            <div className="flex flex-col items-center">
              <div className="w-24 h-24 rounded-full bg-gradient-to-r from-[#00FFCC] to-indigo-500 p-1 mb-4">
                <div className="w-full h-full bg-black rounded-full flex items-center justify-center">
                  <User size={40} className="text-[#00FFCC]" />
                </div>
              </div>
              <h2 className="text-xl font-bold text-white">{user.name}</h2>
              <p className="text-gray-400 capitalize mb-2">{user.role}</p>
              
              <div className="flex items-center gap-1 text-[#FF00FF] mb-6">
                <Star size={16} fill="currentColor" />
                <span className="text-white font-medium">{user.rating || 'New'}</span>
                <span className="text-gray-500 text-sm">(0 reviews)</span>
              </div>
            </div>

            <nav className="space-y-2 mt-4 border-t border-white/10 pt-4">
              <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl bg-white/5 text-white transition-colors">
                <Briefcase size={18} className="text-indigo-400" />
                <span>My Projects</span>
              </button>
              <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-gray-400 hover:bg-white/5 hover:text-white transition-colors">
                <MessageSquare size={18} className="text-[#00FFCC]" />
                <span>Messages</span>
              </button>
              <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-gray-400 hover:bg-white/5 hover:text-white transition-colors">
                <Settings size={18} className="text-[#FF00FF]" />
                <span>Settings</span>
              </button>
            </nav>
          </GlassCard>
        </motion.div>

        {/* Main Content */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="w-full md:w-3/4 space-y-6"
        >
          <h1 className="text-3xl font-bold text-white mb-6">Overview</h1>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <GlassCard className="p-5">
              <h3 className="text-gray-400 text-sm font-medium mb-1">Active Jobs</h3>
              <p className="text-3xl font-bold text-white">2</p>
            </GlassCard>
            <GlassCard className="p-5">
              <h3 className="text-gray-400 text-sm font-medium mb-1">Completed Jobs</h3>
              <p className="text-3xl font-bold text-[#00FFCC]">14</p>
            </GlassCard>
            <GlassCard className="p-5">
              <h3 className="text-gray-400 text-sm font-medium mb-1">Total Spent</h3>
              <p className="text-3xl font-bold text-[#FF00FF]">₹4500</p>
            </GlassCard>
          </div>

          <GlassCard>
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-semibold text-white">Recent Activity</h2>
              <GlowingButton variant="secondary" className="px-4 py-2 text-sm">
                View All
              </GlowingButton>
            </div>
            
            <div className="space-y-4">
              {[1, 2, 3].map((_, i) => (
                <div key={i} className="flex items-start gap-4 p-4 rounded-xl bg-white/5 border border-white/5 hover:border-white/10 transition-colors">
                  <div className="p-3 rounded-lg bg-indigo-500/20 text-indigo-400">
                    <Clock size={20} />
                  </div>
                  <div>
                    <h4 className="text-white font-medium">Plumbing Fix Request</h4>
                    <p className="text-sm text-gray-400 mt-1">Worker John D. accepted your request.</p>
                    <p className="text-xs text-gray-500 mt-2">2 hours ago</p>
                  </div>
                </div>
              ))}
            </div>
          </GlassCard>

        </motion.div>
      </div>
    </div>
  );
};

export default Dashboard;
