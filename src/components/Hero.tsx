import { motion } from "motion/react";
import { ArrowRight, Sparkles, Activity, TrendingUp } from "lucide-react";

export const Hero = () => {
  return (
    <section className="relative pt-32 pb-20 overflow-hidden border-b border-dotted-custom">
      <div className="bg-dotted-grid absolute inset-0 -z-10 opacity-40" />
      
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-accent/10 border border-brand-accent/20 text-brand-accent text-xs font-mono mb-6">
            <Sparkles className="w-3 h-3" />
            <span>AI-DRIVEN DENTAL GROWTH</span>
          </div>
          
          <h1 className="text-6xl md:text-7xl font-display font-bold leading-[1.1] mb-6 tracking-tight">
            Inference is <br />
            <span className="text-gray-400">Everything.</span>
          </h1>
          
          <p className="text-xl text-gray-600 mb-8 max-w-lg leading-relaxed">
            The fastest path to a high-performance practice. Automated patient acquisition, seamless scheduling, and AI-optimized workflows.
          </p>
          
          <div className="flex flex-wrap gap-4">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="bg-black text-white px-8 py-4 rounded-sm font-medium flex items-center gap-3 group"
            >
              GET STARTED
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </motion.button>
            
            <motion.button
              whileHover={{ scale: 1.02, backgroundColor: "#f9fafb" }}
              whileTap={{ scale: 0.98 }}
              className="border border-dotted-custom px-8 py-4 rounded-sm font-medium flex items-center gap-3"
            >
              TALK TO AN EXPERT
            </motion.button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative lg:border-l border-dotted-custom lg:pl-12"
        >
          <div className="relative aspect-square max-w-md mx-auto">
            {/* Abstract AI Visualization inspired by Baseten */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-full h-full border border-dotted-custom rounded-full animate-[spin_20s_linear_infinite]" />
              <div className="absolute w-[80%] h-[80%] border border-dotted-custom rounded-full animate-[spin_15s_linear_infinite_reverse]" />
              
              <motion.div 
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-1/4 left-1/4 p-4 bg-white border border-dotted-custom shadow-xl rounded-lg z-10"
              >
                <Activity className="text-brand-accent w-6 h-6" />
              </motion.div>

              <motion.div 
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute bottom-1/4 right-1/4 p-4 bg-white border border-dotted-custom shadow-xl rounded-lg z-10"
              >
                <TrendingUp className="text-blue-500 w-6 h-6" />
              </motion.div>

              <div className="w-32 h-32 bg-black rounded-2xl flex items-center justify-center shadow-2xl z-0">
                <div className="w-16 h-16 border-4 border-brand-accent rounded-full border-t-transparent animate-spin" />
              </div>
            </div>
            
            {/* Grid labels like Baseten */}
            <div className="absolute top-0 left-0 font-mono text-[10px] text-gray-400">PATIENT_FLOW_V1</div>
            <div className="absolute bottom-0 right-0 font-mono text-[10px] text-gray-400">AI_OPTIMIZED_TRUE</div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
