export function YourNextLevel() {
  return (
    <section className="bg-white py-16 px-4">
      <div className="container mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-[#231f20] mb-6">
              Your Next Level Isn't Out There. It's In You!
            </h2>

            <div className="space-y-4 text-gray-700">
              <p>The world won't hand you a breakthrough. It won't pause for your fear or wait for your best timing.</p>
              <p>It will keep spinning with or without your goals and dreams in play.</p>
              <p>But here's what the world can't resist…</p>
              <p className="font-semibold">Someone who chooses to rise anyway.</p>
              <p>Someone who steps forward despite the noise.</p>
              <p>Someone who decides to break the pattern and create something new.</p>
              <p>That someone?</p>
              <p className="font-semibold">That's who you've been all along.</p>
              <p>The summit is a place for you to rise beyond old identities, old stories, and old ceilings.</p>
              <p>It will either be the breaking point… or your breakthrough.</p>
              <p className="font-semibold">And only you can choose.</p>
              <p>It's time... to wake up to who you truly are.</p>
              <p>It's time... to transform dreams into action.</p>
              <p>It's time…to stop settling for your limits and start breaking through them!</p>
              <p className="text-lg font-bold text-[#066381]">Your "when" is NOW.</p>
              <p className="font-bold">Rise up!</p>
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

          {/* Right Image */}
          <div>
            <img
              src="https://timetorisesummit.com/hubfs/Frame%201171275073-Recovered%20(1).png"
              alt="Your Next Level"
              className="w-full h-auto"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
