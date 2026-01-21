export function WhyFree() {
  return (
    <section className="bg-[#066381] py-16 px-4">
      <div className="container mx-auto max-w-3xl text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
          Why the Summit is 100% Free
        </h2>

        <p className="text-white/90 text-lg mb-8">
          The world is changing, but together we can rise up. That's why Tony is generously sharing his proven tools and strategies. His only request is that you bring all of yourself to the Time to Rise Summit and pass the wisdom onto others.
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
