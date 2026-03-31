import { Link } from "react-router";
import {
  Code2,
  Cpu,
  Layers,
  BarChart,
  ArrowRight,
  Sparkles
} from "lucide-react";
import { motion } from "framer-motion";

export function ServicesSection() {
  const services = [
    {
      icon: Code2,
      title: "Product Engineering",
      description: "End-to-end digital product development from concept to scale.",
      gradient: "from-blue-600/20 to-indigo-600/20",
    },
    {
      icon: Cpu,
      title: "AI & Intelligent Automation",
      description: "Cognitive solutions that automate complex business workflows.",
      gradient: "from-purple-600/20 to-fuchsia-600/20",
    },
    {
      icon: Layers,
      title: "Cloud & Platform Solutions",
      description: "Scalable, resilient cloud architectures for modern enterprises.",
      gradient: "from-blue-400/20 to-cyan-500/20",
    },
    {
      icon: BarChart,
      title: "Data Intelligence",
      description: "Transforming raw data into actionable strategic insights.",
      gradient: "from-indigo-600/20 to-blue-700/20",
    },
  ];

  return (
    <section className="py-24 bg-[#050505] relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-[#0066cc] text-xs font-bold uppercase tracking-wider mb-4">
              <Sparkles size={14} />
              Our Core Expertise
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Engineering Excellence <br />
              <span className="text-gray-500 font-medium">for the Digital Age</span>
            </h2>
            <p className="text-gray-400 text-lg">
              We provide comprehensive technology solutions designed to help you innovate faster and scale smarter.
            </p>
          </div>
          <Link
            to="/services"
            className="group flex items-center gap-2 text-white font-bold hover:text-[#0066cc] transition-colors"
          >
            All Services <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={`group p-8 rounded-[2.5rem] bg-white/5 border border-white/10 hover:border-white/20 transition-all flex flex-col h-full relative overflow-hidden`}
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${service.gradient} opacity-0 group-hover:opacity-100 transition-opacity`} />

              <div className="relative z-10">
                <div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center mb-8 text-white group-hover:scale-110 group-hover:text-blue-400 transition-all duration-300">
                  <service.icon size={32} />
                </div>
                <h3 className="text-xl font-bold text-white mb-4 group-hover:text-blue-400 transition-colors">
                  {service.title}
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed mb-8">
                  {service.description}
                </p>
                <Link
                  to="/services"
                  className="mt-auto inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#0066cc] hover:text-white transition-colors"
                >
                  Explore <ArrowRight size={14} />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}