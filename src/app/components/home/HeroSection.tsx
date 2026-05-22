// import { Link } from "react-router";
import {  Sparkles, Zap, Shield, BarChart3 } from "lucide-react";
import { motion, Variants } from "framer-motion";

export function HeroSection() {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: "circOut",
      },
    },
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#050505]">
      {/* Dynamic Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-600/10 blur-[150px] rounded-full animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-600/10 blur-[150px] rounded-full animate-pulse" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(circle_at_center,rgba(0,102,204,0.05)_0%,transparent_70%)]" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          className="max-w-5xl mx-auto text-center"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Badge */}
          <motion.div
            variants={itemVariants}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-[#0066cc] text-sm font-medium mb-8 backdrop-blur-sm"
          >
            <Sparkles size={16} />
            <span>Built for the AI Era</span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            variants={itemVariants}
            className="text-5xl md:text-7xl lg:text-8xl font-bold text-white leading-[1.1] tracking-tight mb-8"
          >
            Engineering Digital <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0066cc] via-[#8b5cf6] to-[#d4183d]">
              Intelligence
            </span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            variants={itemVariants}
            className="text-lg md:text-xl text-gray-400 mb-12 max-w-3xl mx-auto leading-relaxed"
          >
            We build scalable digital products, intelligent systems, and AI-driven solutions that transform businesses into future-ready enterprises.
          </motion.p>

          {/* CTAs */}
          {/* <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-20"
          >
            <Link
              to="/contact"
              className="group relative px-8 py-4 bg-gradient-to-r from-[#0066cc] to-[#8b5cf6] text-white font-bold rounded-2xl overflow-hidden shadow-lg shadow-blue-500/25 transition-all hover:scale-105 active:scale-95"
            >
              <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
              <span className="relative flex items-center gap-2 text-lg">
                Get Started <ArrowRight size={20} />
              </span>
            </Link>
            <Link
              to="/contact"
              className="px-8 py-4 bg-white/5 border border-white/10 text-white font-bold rounded-2xl backdrop-blur-sm hover:bg-white/10 transition-all hover:scale-105 active:scale-95 text-lg"
            >
              Book a Consultation
            </Link>
          </motion.div> */}

          {/* Stats / Trust */}
          <motion.div
            variants={itemVariants}
            className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-8 max-w-5xl mx-auto"
          >
            {[
              { icon: Zap, value: "10x", label: "Faster Deployment", color: "text-blue-400" },
              { icon: BarChart3, value: "95%", label: "Process Efficiency", color: "text-purple-400" },
              { icon: Shield, value: "100%", label: "Secure Systems", color: "text-indigo-400" },
              { icon: Sparkles, value: "AI", label: "Integrated Solutions", color: "text-blue-500" },
            ].map((stat, i) => (
              <div key={i} className="p-6 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-xl group hover:border-white/20 transition-all hover:-translate-y-1">
                <div className={`w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center mb-4 mx-auto ${stat.color} group-hover:scale-110 transition-transform`}>
                  <stat.icon size={24} />
                </div>
                <div className="text-2xl font-bold text-white mb-1">{stat.value}</div>
                <div className="text-gray-500 text-xs uppercase tracking-widest font-semibold">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-[10px] text-gray-500 uppercase tracking-widest font-bold">Scroll</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-[#0066cc] to-transparent" />
      </motion.div>
    </section>
  );
}
