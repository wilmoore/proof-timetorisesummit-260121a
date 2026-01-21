export function StepIntoLife() {
  return (
    <section className="bg-[#BCE4E9] py-16 px-4">
      <div className="container mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left Content */}
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-[#231f20] mb-6">
              Step Into the Life<br />You Want in 2026
            </h2>

            <div className="space-y-4 text-gray-700">
              <p>When the world doesn't feel like the one you grew up in...</p>
              <p>And what used to work no longer gets the results you want...</p>
              <p className="font-semibold">You must become a true creator to rise above it all.</p>
              <p>The world is moving faster than ever, and things that once felt certain don't feel that way now.</p>
              <p>Maybe you thought you'd be further ahead than you are. Or maybe you've built success, but you're unfulfilled or unsure of what's next.</p>
              <p>It's time to stop waiting for the world to go back to "normal," or settling for less than you can be. This year, your potential isn't defined by external circumstances because extraordinary results don't depend on any specific condition, time, place, or luck.</p>
              <p>At the Time to Rise Summit, Tony will give you the tools to thrive in 2026—so you can strengthen your finances, deepen your relationships, elevate your energy and health, and create real momentum in every area of life… no matter what the world throws your way.</p>
              <p className="font-semibold">It's time to rise above the noise and step forward. Your moment is NOW.</p>
            </div>

            <button className="mt-8 bg-[#E9F733] text-black font-bold text-sm px-8 py-4 rounded-full hover:bg-[#d4e22e] transition-colors inline-flex flex-col items-center gap-1">
              <span className="flex items-center gap-2">
                SAVE MY FREE SEAT BEFORE THEY ARE GONE
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </span>
              <span className="text-xs font-normal">January 29–31, 2026</span>
            </button>
          </div>

          {/* Right Content - Meet Tony */}
          <div className="bg-[#066381] text-white p-8 rounded-lg">
            <h3 className="text-2xl font-bold mb-4">Meet Tony</h3>
            <div className="mb-6">
              <img
                src="https://timetorisesummit.com/hubfs/40006127/Group%201171275852%20(1).png"
                alt="Tony Robbins"
                className="w-full h-auto rounded-lg"
              />
            </div>
            <h4 className="text-2xl font-bold tracking-wider mb-2">TONY ROBBINS</h4>
            <p className="text-white/80 italic">
              "Entrepreneur, #1 New York Times best-selling author, philanthropist and the nation's #1 life and business strategist."
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
