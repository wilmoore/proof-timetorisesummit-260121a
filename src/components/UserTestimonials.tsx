const testimonials = [
  {
    name: 'Jeffrey M.',
    highlight: "We're on target to hit our goal this year.",
    quote: "If you're looking for a breakthrough... to get over fears... to break limited beliefs, Tony's gonna give you the knowledge, but you gotta do something with it.",
  },
  {
    name: 'Christina S.',
    highlight: 'I transformed my worst day into my best day.',
    quote: 'I signed up because I was desperately seeking a path from the sadness. Now, I value my family and raising my daughters more than I value a life of pain.',
  },
  {
    name: 'Matt E.',
    highlight: "It's electrical!",
    quote: "At a Tony Robbins event, everybody is on a mission to change, transform. My life's changed forever because of his commitment to helping the world and helping people like myself.",
  },
];

export function UserTestimonials() {
  return (
    <section className="bg-gray-50 py-16 px-4">
      <div className="container mx-auto">
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <div key={testimonial.name} className="bg-white p-6 rounded-lg shadow-sm">
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="w-4 h-4 text-[#231f20]" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>

              {/* Quote */}
              <p className="text-gray-700 mb-4">
                <strong className="text-[#231f20]">"{testimonial.highlight}"</strong>{' '}
                {testimonial.quote}
              </p>

              {/* Name */}
              <p className="text-sm font-semibold text-[#231f20]">{testimonial.name}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
