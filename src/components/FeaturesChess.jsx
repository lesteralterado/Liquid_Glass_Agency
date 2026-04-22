import { ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';
import BlurText from './BlurText';
import feature1 from '../assets/feature-1.gif';
import feature2 from '../assets/feature-2.gif';

const FeaturesChess = () => {
  return (
    <section className="bg-black py-24 px-8 lg:px-16 max-w-7xl mx-auto">
      <div className="text-center mb-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="liquid-glass rounded-full px-3.5 py-1 inline-block mb-6"
        >
          <span className="text-xs font-medium text-white font-body">Capabilities</span>
        </motion.div>

        <BlurText
          text="Pro features. Zero complexity."
          className="text-4xl md:text-5xl lg:text-6xl font-heading italic tracking-tight leading-[0.9]"
          delay={150}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h3 className="text-3xl md:text-4xl font-heading italic text-white leading-[0.9] mb-4">Designed to convert. Built to perform.</h3>
          <p className="text-white/60 font-body font-light text-sm md:text-base mb-8 max-w-md">
            Every pixel is intentional. Our AI studies what works across thousands of top sites--then builds yours to outperform them all.
          </p>
          <button className="liquid-glass-strong rounded-full px-5 py-2.5 text-sm font-medium flex items-center gap-2">
            Learn more <ArrowUpRight size={16} />
          </button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="liquid-glass rounded-2xl overflow-hidden"
        >
          <img src={feature1} alt="Feature preview" className="w-full h-auto object-cover" />
        </motion.div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="order-2 lg:order-1 liquid-glass rounded-2xl overflow-hidden"
        >
          <img src={feature2} alt="Feature preview" className="w-full h-auto object-cover" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="order-1 lg:order-2 lg:pl-8"
        >
          <h3 className="text-3xl md:text-4xl font-heading italic text-white leading-[0.9] mb-4">It gets smarter. Automatically.</h3>
          <p className="text-white/60 font-body font-light text-sm md:text-base mb-8 max-w-md">
            Your site evolves on its own. AI monitors every click, scroll, and conversion--then optimizes in real time. No manual updates. Ever.
          </p>
          <button className="liquid-glass-strong rounded-full px-5 py-2.5 text-sm font-medium flex items-center gap-2">
            See how it works <ArrowUpRight size={16} />
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default FeaturesChess;
