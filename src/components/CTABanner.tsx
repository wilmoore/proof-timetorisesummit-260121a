interface CTABannerProps {
  bgColor?: string;
  text?: string;
  showDate?: boolean;
}

export function CTABanner({ bgColor = 'bg-[#066381]', text, showDate = true }: CTABannerProps) {
  return (
    <section className={`${bgColor} py-12 px-4`}>
      <div className="container mx-auto max-w-3xl text-center">
        {text && (
          <p className="text-white text-lg mb-8">{text}</p>
        )}
        <button className="bg-[#E9F733] text-black font-bold text-sm md:text-base px-8 py-4 rounded-full hover:bg-[#d4e22e] transition-colors inline-flex flex-col items-center gap-1">
          <span className="flex items-center gap-2">
            SAVE MY FREE SEAT BEFORE THEY ARE GONE
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </span>
          {showDate && (
            <span className="text-xs font-normal">January 29–31, 2026</span>
          )}
        </button>
      </div>
    </section>
  );
}
