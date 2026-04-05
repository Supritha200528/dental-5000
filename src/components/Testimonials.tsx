import { motion } from "motion/react";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Dr. Sarah Mitchell",
    practice: "Mitchell Dental Group",
    content: "The AI scheduling system is fantastic. It's motivating to see how much we've improved over time. The app has a great mix of automation and control.",
    rating: 4.9,
    avatar: "https://picsum.photos/seed/dentist1/100/100",
  },
  {
    name: "Dr. James Chen",
    practice: "Apex Orthodontics",
    content: "We scaled our patient acquisition by 3x in just four months. The developer-focused clarity of their dashboard makes managing growth effortless.",
    rating: 5.0,
    avatar: "https://picsum.photos/seed/dentist2/100/100",
  },
  {
    name: "Dr. Elena Rodriguez",
    practice: "Smile Design Studio",
    content: "The predictive analytics are scarily accurate. We've virtually eliminated no-shows and our revenue per chair has increased by 25%.",
    rating: 4.8,
    avatar: "https://picsum.photos/seed/dentist3/100/100",
  },
];

export const Testimonials = () => {
  return (
    <section id="case-studies" className="py-24 border-b border-dotted-custom bg-gray-50/50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-display font-bold tracking-tight mb-4">
            Our trusted <span className="bg-brand-accent/20 px-2 py-1 rounded text-brand-accent">Clients</span>
          </h2>
          <p className="text-gray-600 max-w-xl mx-auto">
            Our mission is to drive progress and enhance the lives of our customers by delivering superior AI systems that exceed expectations.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -5 }}
              className="bg-white p-8 rounded-2xl border border-dotted-custom shadow-sm flex flex-col gap-6"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1 text-brand-accent">
                  <span className="text-sm font-bold">{t.rating}</span>
                  <Star className="w-4 h-4 fill-current" />
                </div>
                <div className="text-[10px] font-mono text-gray-400 uppercase tracking-widest">Verified_Partner</div>
              </div>
              
              <p className="text-gray-600 italic leading-relaxed">
                "{t.content}"
              </p>
              
              <div className="flex items-center gap-4 mt-auto">
                <img 
                  src={t.avatar} 
                  alt={t.name} 
                  className="w-12 h-12 rounded-full border border-dotted-custom"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <h5 className="font-display font-bold text-sm">{t.name}</h5>
                  <p className="text-xs text-gray-400">{t.practice}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
