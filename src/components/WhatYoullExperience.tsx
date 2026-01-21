const features = [
  "3 action-packed days (just 3 hours a day) of virtual LIVE training with Tony Robbins, the world's #1 life and business strategist",
  'Proven systems to rise up and elevate all areas of your life, modeled on the most successful people in every field',
  'Strategies and tools to create unstoppable momentum in 2026, PLUS a repeatable process you can use every year going forward',
  'Access to a vibrant global community rising together, a one-of-a-kind group that will embrace, support, and move you forward!',
];

export function WhatYoullExperience() {
  return (
    <section className="bg-white py-16 px-4">
      <div className="container mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-[#231f20] mb-6">
              What You'll Experience At The Summit
            </h2>

            <p className="text-gray-700 mb-4">
              Whether you have a great life but want more or you're just tired of the status quo, the Time to Rise Summit is for YOU.
            </p>

            <p className="text-gray-700 mb-8">
              Here's what you'll get January 29-31, 2026 | 2pm-5pm ET daily...
            </p>

            <div className="space-y-4">
              {features.map((feature, index) => (
                <div key={index} className="flex gap-3">
                  <svg className="w-6 h-6 text-[#E9F733] flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <p className="text-gray-700">{feature}</p>
                </div>
              ))}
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
              src="https://timetorisesummit.com/hubfs/Rectangle%20830849.png"
              alt="Summit Experience"
              className="w-full h-auto rounded-lg"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
