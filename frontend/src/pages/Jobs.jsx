import { useState, useEffect } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';
import GlassCard from '../components/GlassCard';
import GlowingButton from '../components/GlowingButton';
import { MapPin, Search, Filter, IndianRupee, Clock } from 'lucide-react';

const Jobs = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const { data } = await axios.get('http://localhost:5000/api/jobs');
        setJobs(data);
      } catch (error) {
        console.error('Error fetching jobs', error);
      } finally {
        setLoading(false);
      }
    };
    fetchJobs();
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-white mb-4">Available Jobs</h1>
        <p className="text-lg text-gray-400">Find people who need your skills today.</p>
      </div>

      {/* Search and Filter */}
      <GlassCard className="mb-8 p-4">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-grow flex items-center bg-black/30 border border-white/10 rounded-xl px-4 py-2">
            <Search className="text-gray-400 mr-3" size={20} />
            <input 
              type="text" 
              placeholder="Search by keyword, category..."
              className="bg-transparent text-white w-full focus:outline-none placeholder-gray-500"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="flex gap-4">
            <button className="flex items-center gap-2 bg-white/5 border border-white/10 text-white px-4 py-2 rounded-xl hover:bg-white/10 transition-colors">
              <Filter size={18} /> Filters
            </button>
            <GlowingButton variant="primary">
              Search
            </GlowingButton>
          </div>
        </div>
      </GlassCard>

      {/* Job Listings */}
      {loading ? (
        <div className="flex justify-center py-20 text-white">Loading jobs...</div>
      ) : (
        <div className="grid grid-cols-1 gap-6">
          {jobs.filter(j => j.title.toLowerCase().includes(searchTerm.toLowerCase()) || j.category.toLowerCase().includes(searchTerm.toLowerCase())).map((job, index) => (
            <motion.div
              key={job._id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
            >
              <GlassCard className="hover:border-indigo-500/50 transition-colors cursor-pointer group">
                <div className="flex flex-col md:flex-row justify-between gap-6">
                  <div className="flex-grow">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="text-xs font-semibold px-2 py-1 bg-indigo-500/20 text-indigo-300 rounded-md">
                        {job.category}
                      </span>
                      <span className={`text-xs font-semibold px-2 py-1 rounded-md ${
                        job.budget > 1000 ? 'bg-red-500/20 text-red-300' : 'bg-[#00FFCC]/20 text-[#00FFCC]'
                      }`}>
                        Urgent
                      </span>
                    </div>
                    <h2 className="text-2xl font-bold text-white mb-2 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-[#00FFCC] group-hover:to-[#FF00FF] transition-all">
                      {job.title}
                    </h2>
                    <div className="flex items-center gap-4 text-gray-400 text-sm">
                      <span className="flex items-center gap-1"><MapPin size={16} /> {job.location}</span>
                      <span className="flex items-center gap-1"><Clock size={16} /> {new Date(job.createdAt).toLocaleDateString()}</span>
                    </div>
                  </div>
                  
                  <div className="flex flex-col items-end justify-between min-w-[120px]">
                    <div className="text-right">
                      <p className="text-gray-400 text-sm mb-1">Budget</p>
                      <p className="flex items-center text-2xl font-bold text-white">
                        <IndianRupee size={20} className="text-[#00FFCC] mr-1" />
                        {job.budget}
                      </p>
                    </div>
                    <GlowingButton variant="secondary" className="w-full mt-4 md:mt-0 text-sm py-2">
                      View Details
                    </GlowingButton>
                  </div>
                </div>
              </GlassCard>
            </motion.div>
          ))}
          {jobs.length === 0 && <div className="text-center text-gray-400 py-10">No jobs found.</div>}
        </div>
      )}
    </div>
  );
};

export default Jobs;
