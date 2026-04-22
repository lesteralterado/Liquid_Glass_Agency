import { motion } from 'framer-motion';
import BlurText from './BlurText';

const testimonials = [
  {
    quote: "A complete rebuild in five days. The result outperformed everything we'd spent months building before.",
    name: "Sarah Chen",
    role: "CEO, Luminary"
  },
  {
    quote: "Conversions up 4x. That's not a typo. The design just works differently when it's built on real data.",
    name: "Marcus Webb",
    role: "Head of Growth, Arcline"
  },
  {
    quote: "They didn't just design our site. They defined our brand. World-class doesn't begin to cover it.",
    name: "Elena Voss",
    role: "Brand Director, Helix"
  }
];

const Testimonials = () => {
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
          <span className="text-xs font-medium text-white font-body">What They Say</span>
        </motion.div>

        <BlurText
          text="Don't take our word for it."
          className="text-4xl md:text-5xl lg:text-6xl font-heading italic tracking-tight leading-[0.9]"
          delay={150}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {testimonials.map((testimonial, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            className="liquid-glass rounded-2xl p-8"
          >
            <p className="text-white/80 font-body font-light text-sm italic mb-6 leading-relaxed">
              "{testimonial.quote}"
            </p>
            <div className="text-white font-body font-medium text-sm">{testimonial.name}</div>
            <div className="text-white/50 font-body font-light text-xs">{testimonial.role}</div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Testimonials;
