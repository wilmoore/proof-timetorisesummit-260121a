export function RiseUpSection() {
  return (
    <section className="bg-white py-16 px-4">
      <div className="container mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-[#231f20] mb-6">
              It's Time to Rise Up and Take Control of Your Future!
            </h2>

            <div className="space-y-4 text-gray-700">
              <p>You're doing everything right... so why does it feel like something's missing? Right now, the world is divided into two groups:</p>
              <p className="font-semibold">Those who manage their lives... and those who create them.</p>
              <p>The managers? They're juggling calendars, commitments, responsibilities, and just keeping everything moving. From the outside, it looks good. But inside, there's a gap between the life they're maintaining... and the life they know they're capable of creating.</p>
              <p className="font-semibold">So which one are you?</p>
              <p>It's time to shift from managing to creating. You don't need fixing; you need the right guidance to take that first powerful step.</p>
              <p>From January 29-31, Tony Robbins will guide over a million people to take that most important first step.</p>
              <p className="text-xl font-bold text-[#066381]">This is your moment to RISE UP!</p>
              <p>Step fully into your potential...</p>
              <p>Create life on your terms, nothing less...</p>
              <p>And thrive in every area, not just survive.</p>
              <p className="font-semibold">Everything you need is already within you.</p>
              <p className="text-lg font-bold">Now is your time to rise!</p>
            </div>

            <button className="mt-8 bg-[#E9F733] text-black font-bold text-sm px-8 py-4 rounded-full hover:bg-[#d4e22e] transition-colors flex items-center gap-2">
              SAVE MY FREE SEAT BEFORE THEY ARE GONE
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </button>
          </div>

          {/* Right Image */}
          <div>
            <img
              src="https://timetorisesummit.com/hubfs/Frame%201171275131%20(1).png"
              alt="Rise Up"
              className="w-full h-auto"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
