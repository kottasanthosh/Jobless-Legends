import { motion } from 'framer-motion';
import { useParams } from 'react-router-dom';
import GlassCard from '../components/GlassCard';
import GlowingButton from '../components/GlowingButton';
import { MapPin, Clock, IndianRupee, ShieldCheck, User } from 'lucide-react';

const JobDetails = () => {
  const { id } = useParams();

  // Mock Job Data
  const job = {
    title: 'Fix Leaking Pipe under Kitchen Sink',
    description: 'I have a leaking pipe under my kitchen sink that needs immediate attention. Water is dripping steadily and I had to place a bucket. Looking for an experienced plumber to fix it today.',
    category: 'Daily Wage',
    location: 'Mumbai, MH',
    budget: 800,
    urgency: 'High',
    posted: '2 hours ago',
    client: {
      name: 'Emma Watson',
      rating: 4.9,
      reviews: 34
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="flex items-center gap-3 mb-6">
          <span className="text-sm font-semibold px-3 py-1 bg-indigo-500/20 text-indigo-300 rounded-md">
            {job.category}
          </span>
          <span className="text-sm font-semibold px-3 py-1 bg-red-500/20 text-red-300 rounded-md">
            {job.urgency} Urgency
          </span>
        </div>

        <h1 className="text-4xl font-bold text-white mb-6">{job.title}</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            <GlassCard>
              <h2 className="text-xl font-semibold text-white mb-4">Job Description</h2>
              <p className="text-gray-300 leading-relaxed">
                {job.description}
              </p>
            </GlassCard>

            <GlassCard>
              <h2 className="text-xl font-semibold text-white mb-4">Client Detail</h2>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-indigo-500/20 flex items-center justify-center">
                  <User size={24} className="text-indigo-400" />
                </div>
                <div>
                  <p className="text-white font-medium flex items-center gap-2">
                    {job.client.name} <ShieldCheck size={16} className="text-[#00FFCC]" />
                  </p>
                  <p className="text-sm text-gray-400 flex items-center gap-1">
                    ★ {job.client.rating} ({job.client.reviews} reviews)
                  </p>
                </div>
              </div>
            </GlassCard>
          </div>

          <div className="space-y-6">
            <GlassCard className="border-indigo-500/30">
              <div className="text-center mb-6">
                <p className="text-gray-400 mb-1">Estimated Budget</p>
                <p className="text-4xl font-bold text-[#00FFCC] flex items-center justify-center">
                  <IndianRupee size={32} className="mr-1" />
                  {job.budget}
                </p>
              </div>
              
              <div className="space-y-4 mb-6 text-sm text-gray-300">
                <div className="flex items-center gap-3">
                  <MapPin size={18} className="text-indigo-400" />
                  <span>{job.location}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Clock size={18} className="text-indigo-400" />
                  <span>Posted {job.posted}</span>
                </div>
              </div>

              <GlowingButton variant="primary" className="w-full py-4 text-lg">
                Submit Proposal
              </GlowingButton>
            </GlassCard>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default JobDetails;
