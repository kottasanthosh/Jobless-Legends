import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import GlassCard from '../components/GlassCard';
import { Send, User, MoreVertical } from 'lucide-react';
// import { io } from 'socket.io-client';

const Chat = () => {
  const [messages, setMessages] = useState([
    { id: 1, text: "Hi, I'm interested in the plumbing job.", sender: 'worker', time: '10:00 AM' },
    { id: 2, text: "Great! Can you come over this afternoon?", sender: 'client', time: '10:05 AM' },
    { id: 3, text: "Yes, around 2 PM works for me.", sender: 'worker', time: '10:07 AM' }
  ]);
  const [newMessage, setNewMessage] = useState('');
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = (e) => {
    e.preventDefault();
    if (!newMessage.trim()) return;
    
    setMessages([...messages, {
      id: Date.now(),
      text: newMessage,
      sender: 'client', // assuming current user is client
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }]);
    setNewMessage('');
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 h-[calc(100vh-80px)] text-sm md:text-base">
      <GlassCard className="h-full flex flex-col p-0 overflow-hidden">
        {/* Chat Header */}
        <div className="p-4 border-b border-white/10 flex items-center justify-between bg-black/20">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-indigo-500/20 flex items-center justify-center">
              <User size={20} className="text-indigo-400" />
            </div>
            <div>
              <h2 className="text-white font-semibold">Alex Johnson (Worker)</h2>
              <p className="text-xs text-[#00FFCC]">Online</p>
            </div>
          </div>
          <button className="text-gray-400 hover:text-white transition-colors">
            <MoreVertical size={20} />
          </button>
        </div>

        {/* Messages Layout */}
        <div className="flex-grow overflow-y-auto p-4 space-y-4 scrollbar-thin scrollbar-thumb-white/10 scrollbar-track-transparent">
          {messages.map((msg) => (
            <motion.div
              key={msg.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={`flex flex-col ${msg.sender === 'client' ? 'items-end' : 'items-start'}`}
            >
              <div 
                className={`max-w-[70%] px-4 py-3 rounded-2xl ${
                  msg.sender === 'client' 
                    ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-tr-none' 
                    : 'bg-white/10 text-gray-200 border border-white/5 rounded-tl-none'
                }`}
              >
                {msg.text}
              </div>
              <span className="text-xs text-gray-500 mt-1 px-1">{msg.time}</span>
            </motion.div>
          ))}
          <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        <div className="p-4 border-t border-white/10 bg-black/20">
          <form onSubmit={handleSend} className="flex gap-2">
            <input
              type="text"
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              placeholder="Type your message..."
              className="flex-grow bg-black/30 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-indigo-500 transition-colors"
            />
            <button
              type="submit"
              className="bg-gradient-to-r from-[#00FFCC] to-emerald-400 text-black px-4 lg:px-6 py-3 rounded-xl hover:from-[#00FFCC]/90 hover:to-emerald-400/90 transition-colors flex items-center justify-center shadow-[0_0_15px_rgba(0,255,204,0.3)] hover:shadow-[0_0_20px_rgba(0,255,204,0.5)]"
            >
              <Send size={20} />
            </button>
          </form>
        </div>
      </GlassCard>
    </div>
  );
};

export default Chat;
