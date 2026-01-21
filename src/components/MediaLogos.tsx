export function MediaLogos() {
  const logos = [
    { name: 'Forbes', text: 'Forbes' },
    { name: 'CNN', text: 'CNN' },
    { name: 'Wall Street Journal', text: 'THE WALL STREET JOURNAL.' },
    { name: 'Inc', text: 'Inc.' },
    { name: 'Bloomberg', text: 'Bloomberg Businessweek' },
    { name: 'Fortune', text: 'FORTUNE' },
    { name: 'Time', text: 'TIME' },
    { name: 'Huffington Post', text: 'THE HUFFINGTON POST' },
  ];

  return (
    <section className="bg-black py-6 px-4">
      <div className="container mx-auto flex flex-wrap items-center justify-center gap-8 md:gap-12">
        {logos.map((logo) => (
          <span
            key={logo.name}
            className="text-white/60 text-sm md:text-base font-medium tracking-wide"
          >
            {logo.text}
          </span>
        ))}
      </div>
    </section>
  );
}
