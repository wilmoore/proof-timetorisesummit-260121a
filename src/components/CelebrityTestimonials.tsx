const testimonials = [
  {
    name: 'Serena Williams',
    title: '23-time Grand Slam Champion',
    quote: 'Tony Robbins helped me discover what I am really made of. With Tony\'s help, I\'ve set new standards for myself, and I\'ve taken my tennis game—and my life—to a whole new level!',
    image: 'https://timetorisesummit.com/hs-fs/hubfs/serena-williams.jpg'
  },
  {
    name: 'Marc Benioff',
    title: 'Founder & CEO of Salesforce',
    quote: 'Tony Robbins has been one of the critical keys to Salesforce.com\'s leadership in cloud computing and its growth into an over $37 billion dollar company.',
    image: 'https://timetorisesummit.com/hs-fs/hubfs/marc-benioff.jpg'
  },
  {
    name: 'Maria Menounos',
    title: 'Emmy-winning Journalist & Actress',
    quote: 'I\'ve always been driven. Now I feel like a 20-foot giant who has awoken, ready to tear through anything in my way.',
    image: 'https://timetorisesummit.com/hs-fs/hubfs/maria-menounos.jpg'
  },
];

export function CelebrityTestimonials() {
  return (
    <section className="bg-white py-16 px-4">
      <div className="container mx-auto">
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <div key={testimonial.name} className="text-center p-6">
              <div className="mb-4">
                <p className="font-bold text-lg text-[#231f20]">{testimonial.name}</p>
                <p className="text-sm text-gray-600">{testimonial.title}</p>
              </div>
              <blockquote className="text-gray-700 italic">
                <span className="text-4xl text-[#066381] leading-none">"</span>
                <p className="inline">{testimonial.quote}</p>
              </blockquote>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
