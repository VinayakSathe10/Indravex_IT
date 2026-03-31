import { motion } from "framer-motion";
import { Brain, Rocket, Target, Sparkles } from "lucide-react";

export function AboutSection() {
  const stats = [
    { value: "10+", label: "Years of Innovation" },
    { value: "150+", label: "Expert Engineers" },
    { value: "500+", label: "Global Projects" },
    { value: "24/7", label: "Intelligent Support" },
  ];

  return (
    <section className="py-28 bg-[#050505] text-white relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-0 right-0 w-[50%] h-[50%] bg-blue-600/5 blur-[120px] rounded-full" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          {/* Content Side */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-[#0066cc] text-xs font-bold uppercase tracking-wider mb-6">
              <Sparkles size={14} />
              Our Story
            </div>
            <h2 className="text-4xl md:text-6xl font-bold text-white mb-8 leading-tight">
              Driving the <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0066cc] to-[#8b5cf6]">
                Cognitive Revolution
              </span>
            </h2>
            <p className="text-xl text-gray-400 mb-10 leading-relaxed">
              Indravex Technologies was born from a vision to bridge the gap between traditional engineering and artificial intelligence. We help enterprises transition from legacy systems to intelligent digital ecosystems.
            </p>

            <div className="space-y-8 mb-12">
              <div className="flex gap-5">
                <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-blue-400 shrink-0">
                  <Target size={24} />
                </div>
                <div>
                  <h4 className="text-lg font-bold text-white mb-1">Our Mission</h4>
                  <p className="text-gray-400 text-sm">To empower every business with the intelligence needed to thrive in an automated world.</p>
                </div>
              </div>
              <div className="flex gap-5">
                <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-purple-400 shrink-0">
                  <Brain size={24} />
                </div>
                <div>
                  <h4 className="text-lg font-bold text-white mb-1">Our Vision</h4>
                  <p className="text-gray-400 text-sm">To be the global benchmark for AI-driven product engineering and cloud modernization.</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Visual Side */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="grid grid-cols-2 gap-6"
          >
            {stats.map((stat, i) => (
              <div
                key={i}
                className="p-8 rounded-3xl bg-white/5 border border-white/10 hover:border-blue-500/30 transition-all group"
              >
                <div className="text-3xl md:text-4xl font-bold text-white mb-2 group-hover:text-blue-400 transition-colors">
                  {stat.value}
                </div>
                <p className="text-gray-500 text-sm font-medium tracking-tight uppercase">
                  {stat.label}
                </p>
              </div>
            ))}

            <div className="col-span-2 p-8 rounded-3xl bg-gradient-to-br from-blue-600/20 to-purple-600/20 border border-white/10 mt-4 flex items-center justify-between">
              <div>
                <h4 className="text-xl font-bold text-white mb-1">Ready to Innovate?</h4>
                <p className="text-gray-400 text-sm">Join 500+ companies scaling with Indravex.</p>
              </div>
              <Rocket className="text-white/50" size={48} strokeWidth={1} />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}