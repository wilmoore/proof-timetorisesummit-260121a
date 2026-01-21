export function FinalCTA() {
  return (
    <section className="relative bg-black text-white py-20 px-4 overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-40"
        style={{
          backgroundImage: `url('https://timetorisesummit.com/hs-fs/hubfs/Group%201171275857%20(2)%20copy%20(1).jpg?width=1440&height=768&name=Group%201171275857%20(2)%20copy%20(1).jpg')`
        }}
      />

      <div className="relative z-10 container mx-auto max-w-3xl text-center">
        <h2 className="text-4xl md:text-5xl font-black mb-6">
          <span className="text-[#E9F733]">Rise Up</span> NOW!
        </h2>

        <p className="text-lg text-white/90 mb-4">
          Join Tony Robbins live at the Time to Rise Summit, January 29-31, 2026, and unleash unstoppable momentum that lasts all year.
        </p>

        <p className="text-white/80 mb-8">
          Over 1 million people joined the summit last year—this year, it's your turn.
        </p>

        <button className="bg-[#E9F733] text-black font-bold text-sm px-8 py-4 rounded-full hover:bg-[#d4e22e] transition-colors inline-flex flex-col items-center gap-1">
          <span className="flex items-center gap-2">
            SAVE MY FREE SEAT BEFORE THEY ARE GONE
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </span>
          <span className="text-xs font-normal">January 29–31, 2026</span>
        </button>
      </div>
    </section>
  );
}
