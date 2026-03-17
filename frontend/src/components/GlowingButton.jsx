import { motion } from 'framer-motion';

const GlowingButton = ({ children, onClick, className = '', variant = 'primary', ...props }) => {
  const baseStyle = 'relative px-6 py-3 rounded-xl font-semibold text-white transition-all duration-300 transform';
  
  const variants = {
    primary: 'bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 shadow-[0_0_15px_rgba(79,70,229,0.5)] hover:shadow-[0_0_25px_rgba(79,70,229,0.8)] border border-indigo-400/30',
    secondary: 'bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 hover:border-white/40 shadow-lg',
    neon: 'bg-transparent border-2 border-[var(--color-neon-cyan)] text-[var(--color-neon-cyan)] hover:bg-[var(--color-neon-cyan)] hover:text-gray-900 shadow-[0_0_10px_var(--color-neon-cyan)] hover:shadow-[0_0_20px_var(--color-neon-cyan)]'
  };

  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
      className={`${baseStyle} ${variants[variant]} ${className}`}
      {...props}
    >
      <span className="relative z-10">{children}</span>
    </motion.button>
  );
};

export default GlowingButton;
