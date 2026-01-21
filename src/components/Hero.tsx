import { motion } from 'framer-motion';

export function Hero() {
  return (
    <section className="relative bg-black text-white min-h-[600px] flex items-center overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-60"
        style={{
          backgroundImage: `url('https://timetorisesummit.com/hs-fs/hubfs/Group%201171275857%20(2)%20copy%20(1).jpg?width=1440&height=768&name=Group%201171275857%20(2)%20copy%20(1).jpg')`
        }}
      />

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 py-16 flex flex-col lg:flex-row items-center justify-between">
        {/* Left Content */}
        <motion.div
          className="max-w-xl"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center gap-2 mb-4">
            <span className="w-2 h-2 bg-[#E9F733] rounded-full animate-pulse" />
            <span className="text-xs tracking-[0.2em] uppercase text-white/80">7th Annual Summit</span>
          </div>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
            Join Tony Robbins Live for a Free Virtual Event
          </h1>

          <div className="mb-8">
            <p className="text-xl md:text-2xl font-medium">January 29-31, 2026</p>
            <p className="text-lg text-white/80">2pm-5pm ET DAILY</p>
          </div>

          <motion.button
            className="bg-[#E9F733] text-black font-bold text-sm md:text-base px-8 py-4 rounded-full hover:bg-[#d4e22e] transition-all hover:scale-105 flex items-center gap-2 shadow-lg hover:shadow-xl"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            SAVE MY FREE SEAT BEFORE THEY ARE GONE
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </motion.button>
        </motion.div>

        {/* Right Side - Time to Rise Text Lockup */}
        <motion.div
          className="hidden lg:block text-right"
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <p className="text-lg font-light tracking-wider">TIME TO</p>
          <h2 className="text-7xl xl:text-8xl font-black leading-none">
            <span className="text-[#E9F733]">R</span>
            <span className="text-[#56b3d1]">I</span>
            <span className="text-[#E9F733]">S</span>
            <span className="text-[#56b3d1]">E</span>
          </h2>
          <p className="text-2xl font-bold tracking-[0.3em] mt-2">SUMMIT</p>
        </motion.div>
      </div>
    </section>
  );
}
