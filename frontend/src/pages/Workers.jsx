import { useState, useEffect } from 'react';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';
import GlassCard from '../components/GlassCard';
import GlowingButton from '../components/GlowingButton';
import { MapPin, Search, Star, Award, ShieldCheck, X, Calendar, Edit3 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const Workers = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [workers, setWorkers] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Booking Modal State
  const [selectedWorker, setSelectedWorker] = useState(null);
  const [bookingDate, setBookingDate] = useState('');
  const [bookingNotes, setBookingNotes] = useState('');
  const [bookingStatus, setBookingStatus] = useState({ loading: false, success: false, error: '' });
  
  const { user } = useAuth();
  const navigate = useNavigate();


  useEffect(() => {
    const fetchWorkers = async () => {
      try {
        const { data } = await axios.get('http://localhost:5000/api/users');
        setWorkers(data);
      } catch (error) {
        console.error('Error fetching workers', error);
      } finally {
        setLoading(false);
      }
    };
    fetchWorkers();
  }, []);

  const handleBookWorker = async (e) => {
    e.preventDefault();
    if (!user) {
      navigate('/login');
      return;
    }
    
    setBookingStatus({ loading: true, success: false, error: '' });
    
    try {
      await axios.post('http://localhost:5000/api/bookings', {
        workerId: selectedWorker._id,
        clientId: user._id, // Now using the real logged in user ID
        date: bookingDate,
        notes: bookingNotes
      });
      
      setBookingStatus({ loading: false, success: true, error: '' });
      setTimeout(() => {
        setSelectedWorker(null);
        setBookingStatus({ loading: false, success: false, error: '' });
        setBookingDate('');
        setBookingNotes('');
      }, 2000);
    } catch (err) {
      setBookingStatus({ loading: false, success: false, error: err.response?.data?.message || 'Booking failed' });
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-[#FF00FF] mb-4">
          Local Professionals
        </h1>
        <p className="text-lg text-gray-400">Hire trusted, verified experts near you.</p>
      </div>

      <GlassCard className="mb-10 p-2">
        <div className="flex bg-black/40 rounded-xl overflow-hidden">
          <div className="p-4 flex items-center justify-center">
            <Search className="text-gray-400" />
          </div>
          <input 
            type="text" 
            placeholder="What service do you need?"
            className="w-full bg-transparent text-white focus:outline-none placeholder-gray-500"
          />
          <button className="bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white px-8 font-medium transition-colors">
            Find
          </button>
        </div>
      </GlassCard>

      {loading ? (
        <div className="flex justify-center py-20 text-white">Loading professionals...</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {workers.filter(w => w.name.toLowerCase().includes(searchTerm.toLowerCase()) || (w.skills && w.skills.join(' ').toLowerCase().includes(searchTerm.toLowerCase()))).map((worker, index) => (
            <motion.div
              key={worker._id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
            >
              <GlassCard className="h-full flex flex-col group hover:border-[#FF00FF]/40 transition-colors">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-full bg-gradient-to-br from-indigo-400 to-purple-600 p-[2px]">
                      <div className="w-full h-full rounded-full bg-black/50 backdrop-blur-sm flex items-center justify-center border border-white/10">
                        <span className="text-xl font-bold text-white">{worker.name.charAt(0)}</span>
                      </div>
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-white flex items-center gap-2">
                        {worker.name} <ShieldCheck size={16} className="text-[#00FFCC]" />
                      </h3>
                      <p className="text-sm text-indigo-300 capitalize text-ellipsis overflow-hidden line-clamp-1">{worker.skills && worker.skills[0] ? worker.skills[0] : 'Worker'}</p>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-1 mb-4 text-[#FF00FF]">
                  <Star size={16} fill="currentColor" />
                  <span className="text-white font-medium">{worker.rating || 'New'}</span>
                  <span className="text-gray-500 text-sm">({Math.floor(Math.random() * 50) + 1} reviews)</span>
                </div>

                <div className="flex flex-wrap gap-2 mb-6">
                  {worker.skills && worker.skills.map((skill, i) => (
                    <span key={i} className="text-xs px-2 py-1 rounded-md bg-white/5 border border-white/10 text-gray-300 line-clamp-1">
                      {skill}
                    </span>
                  ))}
                </div>

                <div className="mt-auto pt-4 border-t border-white/10 flex items-center justify-between">
                  <div>
                    <p className="text-xs text-gray-400">Daily/Hourly Rate</p>
                    <p className="text-xl font-bold text-white">₹{worker.hourlyRate || 500}</p>
                  </div>
                  <GlowingButton 
                    variant="neon" 
                    className="py-2 px-4 text-sm"
                    onClick={() => setSelectedWorker(worker)}
                  >
                    Book Now
                  </GlowingButton>
                </div>
              </GlassCard>
            </motion.div>
          ))}
          {workers.length === 0 && <div className="text-center text-gray-400 py-10 w-full col-span-3">No professional workers found.</div>}
        </div>
      )}

      {/* Booking Modal */}
      <AnimatePresence>
        {selectedWorker && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="w-full max-w-md"
            >
              <GlassCard className="relative p-6 border-indigo-500/50 shadow-2xl">
                <button 
                  onClick={() => setSelectedWorker(null)}
                  className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors"
                >
                  <X size={24} />
                </button>
                
                <h2 className="text-2xl font-bold text-white mb-2">Book {selectedWorker.name}</h2>
                <p className="text-indigo-300 text-sm mb-6">Rate: ₹{selectedWorker.hourlyRate || 500} / hr</p>

                {bookingStatus.success ? (
                  <div className="bg-emerald-500/20 border border-emerald-500 text-emerald-300 p-4 rounded-xl text-center">
                    <p className="font-bold text-lg mb-1">Booking Confirmed!</p>
                    <p className="text-sm">The worker has been notified.</p>
                  </div>
                ) : (
                  <form onSubmit={handleBookWorker} className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-1">Select Date</label>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                          <Calendar size={18} className="text-gray-500" />
                        </div>
                        <input
                          type="date"
                          required
                          value={bookingDate}
                          onChange={(e) => setBookingDate(e.target.value)}
                          className="block w-full pl-10 pr-3 py-3 border border-white/20 rounded-xl bg-black/30 text-white focus:outline-none focus:ring-2 focus:ring-[#00FFCC]"
                        />
                      </div>
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-1">Job Details & Notes</label>
                      <div className="relative">
                        <div className="absolute top-3 left-3 pointer-events-none">
                          <Edit3 size={18} className="text-gray-500" />
                        </div>
                        <textarea
                          rows="3"
                          required
                          value={bookingNotes}
                          onChange={(e) => setBookingNotes(e.target.value)}
                          placeholder="Describe the work required..."
                          className="block w-full pl-10 pr-3 py-3 border border-white/20 rounded-xl bg-black/30 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#00FFCC] resize-none"
                        ></textarea>
                      </div>
                    </div>

                    {bookingStatus.error && (
                      <div className="text-red-400 text-sm mt-2">{bookingStatus.error}</div>
                    )}

                    <GlowingButton 
                      type="submit" 
                      variant="primary" 
                      className="w-full mt-4"
                      disabled={bookingStatus.loading}
                    >
                      {bookingStatus.loading ? 'Processing...' : 'Confirm Booking'}
                    </GlowingButton>
                  </form>
                )}
              </GlassCard>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Workers;
