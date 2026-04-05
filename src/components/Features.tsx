import { motion } from "motion/react";
import { Zap, Shield, BarChart3 } from "lucide-react";

const features = [
  {
    title: "Automated Patient Acquisition",
    description: "Our AI systems identify and convert high-value patients 24/7, reducing your marketing spend by up to 40%.",
    icon: Zap,
    color: "bg-brand-accent/10 text-brand-accent",
  },
  {
    title: "Predictive Scheduling",
    description: "Optimize your chair time with AI that predicts cancellations and automatically fills gaps with priority patients.",
    icon: BarChart3,
    color: "bg-blue-500/10 text-blue-500",
  },
  {
    title: "Compliance & Security",
    description: "Enterprise-grade AI that respects HIPAA compliance and ensures patient data is handled with absolute integrity.",
    icon: Shield,
    color: "bg-purple-500/10 text-purple-500",
  },
];

export const Features = () => {
  return (
    <section id="solutions" className="py-24 border-b border-dotted-custom relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-16">
          <h2 className="text-sm font-mono text-gray-400 mb-4 tracking-widest uppercase">The Value Proposition</h2>
          <h3 className="text-4xl font-display font-bold tracking-tight max-w-2xl">
            Engineered for the modern practice. <br />
            <span className="text-gray-400">Built to scale.</span>
          </h3>
        </div>

        <div className="grid md:grid-cols-3 gap-0 border border-dotted-custom">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              whileHover={{ backgroundColor: "#f9fafb" }}
              className={`p-10 flex flex-col gap-6 ${
                index !== features.length - 1 ? "md:border-r border-dotted-custom" : ""
              } ${index !== 0 ? "border-t md:border-t-0 border-dotted-custom" : ""}`}
            >
              <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${feature.color}`}>
                <feature.icon className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-xl font-display font-bold mb-3">{feature.title}</h4>
                <p className="text-gray-600 leading-relaxed text-sm">
                  {feature.description}
                </p>
              </div>
              <div className="mt-auto pt-6">
                <button className="text-xs font-mono font-bold flex items-center gap-2 hover:gap-3 transition-all">
                  LEARN MORE <span className="text-brand-accent">→</span>
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
