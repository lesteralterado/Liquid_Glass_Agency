import { useEffect, useRef } from 'react';
import Hls from 'hls.js';
import { motion } from 'framer-motion';
import BlurText from './BlurText';

const CtaFooter = () => {
  const videoRef = useRef(null);

  useEffect(() => {
    const video = videoRef.current;
    const videoSrc = 'https://stream.mux.com/8wrHPCX2dC3msyYU9ObwqNdm00u3ViXvOSHUMRYSEe5Q.m3u8';

    if (Hls.isSupported()) {
      const hls = new Hls();
      hls.loadSource(videoSrc);
      hls.attachMedia(video);
      hls.on(Hls.Events.MANIFEST_PARSED, () => {
        video.play();
      });
      return () => hls.destroy();
    } else if (video.canPlayType('application/vnd.apple.mpegurl')) {
      video.src = videoSrc;
      video.play();
    }
  }, []);

  return (
    <section className="relative overflow-hidden">
      <video
        ref={videoRef}
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover z-0"
      />

      <div
        className="absolute top-0 left-0 right-0 h-[200px] pointer-events-none z-10"
        style={{ background: 'linear-gradient(to bottom, black, transparent)' }}
      />
      <div
        className="absolute bottom-0 left-0 right-0 h-[200px] pointer-events-none z-10"
        style={{ background: 'linear-gradient(to top, black, transparent)' }}
      />

      <div className="relative z-10 min-h-[700px] flex flex-col items-center justify-center px-8 py-24 text-center">
        <BlurText
          text="Your next website starts here."
          className="text-5xl md:text-6xl lg:text-7xl font-heading italic leading-[0.85] max-w-4xl mb-6"
          delay={150}
        />

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="text-white/60 font-body font-light text-sm md:text-base max-w-xl mb-10"
        >
          Book a free strategy call. See what AI-powered design can do. No commitment, no pressure. Just possibilities.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="flex items-center gap-4 flex-wrap justify-center"
        >
          <button className="liquid-glass-strong rounded-full px-6 py-3 text-sm font-medium">
            Book a Call
          </button>
          <button className="bg-white text-black rounded-full px-6 py-3 text-sm font-medium hover:bg-white/90 transition-colors">
            View Pricing
          </button>
        </motion.div>

        <div className="mt-32 pt-8 border-t border-white/10 w-full max-w-5xl">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <span className="text-white/40 text-xs font-body">(c) 2026 Studio. All rights reserved.</span>
            <div className="flex items-center gap-6">
              <a href="#" className="text-white/40 text-xs font-body hover:text-white/70 transition-colors">Privacy</a>
              <a href="#" className="text-white/40 text-xs font-body hover:text-white/70 transition-colors">Terms</a>
              <a href="#" className="text-white/40 text-xs font-body hover:text-white/70 transition-colors">Contact</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CtaFooter;
