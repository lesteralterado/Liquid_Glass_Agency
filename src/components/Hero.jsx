import { motion } from 'framer-motion';
import { ArrowUpRight, Play } from 'lucide-react';
import BlurText from './BlurText';

const Hero = () => {
  return (
    <section className="relative overflow-visible h-[1000px]">
      <video
        autoPlay
        loop
        muted
        playsInline
        poster="/images/hero_bg.jpeg"
        className="absolute left-0 w-full h-auto object-contain z-0"
        style={{ top: '20%' }}
      >
        <source src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260307_083826_e938b29f-a43a-41ec-a153-3d4730578ab8.mp4" type="video/mp4" />
      </video>

      <div className="absolute inset-0 bg-black/5 z-0" />

      <div
        className="absolute bottom-0 left-0 right-0 h-[300px] pointer-events-none z-10"
        style={{
          background: 'linear-gradient(to bottom, transparent, black)'
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-8 lg:px-16 pt-[150px] h-full flex flex-col">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="flex items-center gap-2 mb-6"
        >
          <div className="liquid-glass rounded-full px-1 py-1 flex items-center gap-3">
            <span className="bg-white text-black rounded-full px-3 py-1 text-xs font-semibold">New</span>
            <span className="text-xs font-medium text-white/90 pr-3">Introducing AI-powered web design.</span>
          </div>
        </motion.div>

        <BlurText
          text="The Website Your Brand Deserves"
          className="text-6xl md:text-7xl lg:text-[5.5rem] font-heading italic text-white leading-[0.8] max-w-2xl tracking-[-4px] mb-6"
          delay={100}
        />

        <motion.p
          initial={{ filter: 'blur(10px)', opacity: 0, y: 20 }}
          animate={{ filter: 'blur(0px)', opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="text-sm md:text-base text-white font-body font-light leading-tight max-w-md mb-10"
        >
          Stunning design. Blazing performance. Built by AI, refined by experts. This is web design, wildly reimagined.
        </motion.p>

        <motion.div
          initial={{ filter: 'blur(10px)', opacity: 0, y: 20 }}
          animate={{ filter: 'blur(0px)', opacity: 1, y: 0 }}
          transition={{ delay: 1.1, duration: 0.6 }}
          className="flex items-center gap-4"
        >
          <button className="liquid-glass-strong rounded-full px-5 py-2.5 text-sm font-medium flex items-center gap-2">
            Get Started <ArrowUpRight size={16} />
          </button>
          <button className="text-white/90 text-sm font-medium flex items-center gap-2 hover:text-white transition-colors">
            <Play size={18} fill="white" /> Watch the Film
          </button>
        </motion.div>

        <div className="mt-auto pb-8 pt-16">
          <div className="liquid-glass rounded-full px-3 py-1 inline-block mb-6">
            <span className="text-xs font-medium text-white/80">Trusted by the teams behind</span>
          </div>
          <div className="flex items-center gap-12 md:gap-16 flex-wrap">
            {['Stripe', 'Vercel', 'Linear', 'Notion', 'Figma'].map((partner, index) => (
              <motion.span
                key={partner}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.4 + (index * 0.1), duration: 0.5 }}
                className="text-2xl md:text-3xl font-heading italic text-white"
              >
                {partner}
              </motion.span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
