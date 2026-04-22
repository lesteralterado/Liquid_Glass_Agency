import { Zap, Palette, BarChart3, Shield } from 'lucide-react';
import { motion } from 'framer-motion';
import BlurText from './BlurText';

const features = [
  {
    icon: Zap,
    title: "Days, Not Months",
    description: "Concept to launch at a pace that redefines fast. Because waiting isn't a strategy."
  },
  {
    icon: Palette,
    title: "Obsessively Crafted",
    description: "Every detail considered. Every element refined. Design so precise, it feels inevitable."
  },
  {
    icon: BarChart3,
    title: "Built to Convert",
    description: "Layouts informed by data. Decisions backed by performance. Results you can measure."
  },
  {
    icon: Shield,
    title: "Secure by Default",
    description: "Enterprise-grade protection comes standard. SSL, DDoS mitigation, compliance. All included."
  }
];

const FeaturesGrid = () => {
  return (
    <section className="bg-black py-24 px-8 lg:px-16 max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="liquid-glass rounded-full px-3.5 py-1 inline-block mb-6"
        >
          <span className="text-xs font-medium text-white font-body">Why Us</span>
        </motion.div>

        <BlurText
          text="The difference is everything."
          className="text-4xl md:text-5xl lg:text-6xl font-heading italic tracking-tight leading-[0.9]"
          delay={150}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {features.map((feature, index) => {
          const Icon = feature.icon;
          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="liquid-glass rounded-2xl p-6"
            >
              <div className="liquid-glass-strong rounded-full w-10 h-10 flex items-center justify-center mb-5">
                <Icon size={20} className="text-white" />
              </div>
              <h3 className="text-lg font-medium text-white font-body mb-3">{feature.title}</h3>
              <p className="text-white/60 font-body font-light text-sm">{feature.description}</p>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
};

export default FeaturesGrid;
