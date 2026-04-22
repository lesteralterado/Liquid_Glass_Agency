import { ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';

const Navbar = () => {
  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.21, 0.47, 0.32, 0.98] }}
      className="fixed top-4 left-0 right-0 z-50 px-8 lg:px-16 py-3"
    >
      <div className="flex items-center justify-between max-w-7xl mx-auto">
        <div className="flex items-center">
          <div className="h-12 w-12 flex items-center justify-center">
            <img src="/images/logo-icon.png" alt="Logo" className="h-10 w-10 object-contain" />
          </div>
        </div>

        <div className="hidden md:flex items-center gap-1 liquid-glass rounded-full px-1.5 py-1">
          <a href="#" className="px-3 py-2 text-sm font-medium text-white/90 font-body hover:text-white transition-colors">Home</a>
          <a href="#" className="px-3 py-2 text-sm font-medium text-white/90 font-body hover:text-white transition-colors">Services</a>
          <a href="#" className="px-3 py-2 text-sm font-medium text-white/90 font-body hover:text-white transition-colors">Work</a>
          <a href="#" className="px-3 py-2 text-sm font-medium text-white/90 font-body hover:text-white transition-colors">Process</a>
          <a href="#" className="px-3 py-2 text-sm font-medium text-white/90 font-body hover:text-white transition-colors">Pricing</a>
          <button className="bg-white text-black rounded-full px-3.5 py-1.5 text-sm font-medium flex items-center gap-1.5 ml-2 hover:bg-white/90 transition-colors">
            Get Started <ArrowUpRight size={14} />
          </button>
        </div>
      </div>
    </motion.nav>
  );
};

export default Navbar;
