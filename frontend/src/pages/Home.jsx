import { motion } from 'framer-motion';
import { Briefcase, MapPin, Zap, Shield, Star, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import GlassCard from '../components/GlassCard';
import GlowingButton from '../components/GlowingButton';

const Home = () => {
  return (
    <div className="relative isolate px-6 pt-14 lg:px-8">
      {/* Background ambient glow shapes */}
      <div className="absolute inset-x-0 -top-40 -z-10 transform-gpu overflow-hidden blur-3xl sm:-top-80" aria-hidden="true">
        <div className="relative left-[calc(50%-11rem)] aspect-[1155/678] w-[36.125rem] -translate-x-1/2 rotate-[30deg] bg-gradient-to-tr from-[#FF00FF] to-[#00FFCC] opacity-20 sm:left-[calc(50%-30rem)] sm:w-[72.1875rem]"></div>
      </div>

      <div className="mx-auto max-w-2xl py-32 sm:py-48 lg:py-40">
        <div className="text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl font-bold tracking-tight text-white sm:text-7xl mb-8"
          >
            Find Local Experts <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00FFCC] to-[#FF00FF]">
              Instantly.
            </span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mt-6 text-lg leading-8 text-gray-300"
          >
            Connect with skilled professionals in your area for any task. Reliable, fast, and secure. Empowering your community one job at a time.
          </motion.p>
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="mt-10 flex items-center justify-center gap-x-6"
          >
            <Link to="/jobs">
              <GlowingButton variant="primary" className="flex items-center gap-2">
                Explore Jobs <ChevronRight size={18} />
              </GlowingButton>
            </Link>
            <Link to="/register">
              <GlowingButton variant="neon">
                Become a Worker
              </GlowingButton>
            </Link>
          </motion.div>
        </div>
      </div>

      {/* Features Section */}
      <div className="pb-24 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <GlassCard className="text-center group hover:border-[#00FFCC]/50 transition-colors duration-300">
            <div className="mx-auto w-16 h-16 rounded-full bg-[#00FFCC]/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <Zap className="text-[#00FFCC]" size={32} />
            </div>
            <h3 className="text-xl font-semibold text-white mb-3">Lightning Fast</h3>
            <p className="text-gray-400">Post a job and get responses from nearby available professionals within minutes, not days.</p>
          </GlassCard>

          <GlassCard className="text-center group hover:border-[#FF00FF]/50 transition-colors duration-300">
            <div className="mx-auto w-16 h-16 rounded-full bg-[#FF00FF]/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <Shield className="text-[#FF00FF]" size={32} />
            </div>
            <h3 className="text-xl font-semibold text-white mb-3">Secure & Verified</h3>
            <p className="text-gray-400">All our workers go through profile verifications and community rating checks for your peace of mind.</p>
          </GlassCard>

          <GlassCard className="text-center group hover:border-indigo-500/50 transition-colors duration-300">
            <div className="mx-auto w-16 h-16 rounded-full bg-indigo-500/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <MapPin className="text-indigo-400" size={32} />
            </div>
            <h3 className="text-xl font-semibold text-white mb-3">Hyper-Local</h3>
            <p className="text-gray-400">Find people who are literally in your neighborhood ready to help with your to-do list right away.</p>
          </GlassCard>
        </div>
      </div>

      <div className="absolute inset-x-0 top-[calc(100%-13rem)] -z-10 transform-gpu overflow-hidden blur-3xl sm:top-[calc(100%-30rem)]" aria-hidden="true">
        <div className="relative left-[calc(50%+3rem)] aspect-[1155/678] w-[36.125rem] -translate-x-1/2 bg-gradient-to-tr from-[#9333ea] to-[#4f46e5] opacity-20 sm:left-[calc(50%+36rem)] sm:w-[72.1875rem]"></div>
      </div>
    </div>
  );
};

export default Home;
