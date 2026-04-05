import { motion } from "motion/react";
import { ArrowRight, Mail } from "lucide-react";

export const CTA = () => {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="bg-dotted-grid absolute inset-0 -z-10 opacity-20" />
      
      <div className="max-w-4xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-black text-white p-12 md:p-20 rounded-3xl relative overflow-hidden"
        >
          {/* Subtle background animation */}
          <motion.div
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.1, 0.2, 0.1],
            }}
            transition={{ duration: 10, repeat: Infinity }}
            className="absolute -top-1/2 -right-1/2 w-full h-full bg-brand-accent rounded-full blur-[120px]"
          />

          <h2 className="text-4xl md:text-5xl font-display font-bold mb-6 relative z-10">
            Ready to scale your practice?
          </h2>
          <p className="text-gray-400 text-lg mb-10 max-w-xl mx-auto relative z-10">
            Join 50+ dental practices using our AI systems to automate growth and reclaim their time.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 relative z-10">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-brand-accent text-black px-8 py-4 rounded-full font-bold flex items-center gap-2 group w-full sm:w-auto justify-center"
            >
              Get Started Now
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </motion.button>
            
            <motion.button
              whileHover={{ scale: 1.05, backgroundColor: "rgba(255,255,255,0.1)" }}
              whileTap={{ scale: 0.95 }}
              className="border border-white/20 text-white px-8 py-4 rounded-full font-bold flex items-center gap-2 w-full sm:w-auto justify-center"
            >
              <Mail className="w-5 h-5" />
              Contact Sales
            </motion.button>
          </div>
          
          <div className="mt-12 pt-12 border-t border-white/10 grid grid-cols-3 gap-4 relative z-10">
            <div>
              <div className="text-2xl font-display font-bold text-brand-accent">98%</div>
              <div className="text-[10px] font-mono text-gray-500 uppercase tracking-widest">Uptime_Guarantee</div>
            </div>
            <div>
              <div className="text-2xl font-display font-bold text-brand-accent">24/7</div>
              <div className="text-[10px] font-mono text-gray-500 uppercase tracking-widest">AI_Monitoring</div>
            </div>
            <div>
              <div className="text-2xl font-display font-bold text-brand-accent">HIPAA</div>
              <div className="text-[10px] font-mono text-gray-500 uppercase tracking-widest">Certified_Safe</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
