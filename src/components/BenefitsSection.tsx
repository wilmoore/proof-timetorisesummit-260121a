import { motion } from 'framer-motion';

const benefits = [
  {
    number: '01',
    title: 'Proven 7-Step System',
    description: "Learn Tony's exact blueprint to create absolute clarity and ignite real progress.",
  },
  {
    number: '02',
    title: 'Your 2026 Breakthrough Plan',
    description: 'A powerful, actionable plan to turn your biggest dreams into sustainable, measurable success.',
  },
  {
    number: '03',
    title: 'Strategies to Shatter Limitations',
    description: 'Identify and remove the barriers that are holding you back in any area of your life.',
  },
  {
    number: '04',
    title: 'Unshakeable Confidence',
    description: 'Master your state and build the inner certainty to take decisive action every day.',
  },
  {
    number: '05',
    title: 'Unstoppable Momentum',
    description: 'Completely change how you approach challenges and spark energy that never fades.',
  },
  {
    number: '06',
    title: 'Lasting Transformation',
    description: "Get Tony's scientifically backed tools and strategies for immediate and lasting change.",
  },
];

export function BenefitsSection() {
  return (
    <section className="bg-gradient-to-b from-[#BCE4E9] to-white py-16 px-4">
      <div className="container mx-auto max-w-4xl">
        {/* Header */}
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <p className="text-sm uppercase tracking-wider text-[#066381] mb-2">Get Everything You Need to</p>
          <h2 className="text-3xl md:text-4xl font-bold text-[#231f20]">
            Become The<br />Creator Of Your Life!
          </h2>
        </motion.div>

        {/* Benefits List */}
        <div className="space-y-6">
          {benefits.map((benefit, index) => (
            <motion.div
              key={benefit.number}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
            >
              <div className="flex gap-6 items-start group">
                <span className="text-[#066381] font-bold text-lg group-hover:scale-110 transition-transform">
                  {benefit.number}
                </span>
                <div>
                  <h3 className="font-bold text-lg text-[#231f20] mb-1">{benefit.title}</h3>
                  <p className="text-gray-600">{benefit.description}</p>
                </div>
              </div>
              {index < benefits.length - 1 && (
                <hr className="border-[#066381]/20 mt-6" />
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
