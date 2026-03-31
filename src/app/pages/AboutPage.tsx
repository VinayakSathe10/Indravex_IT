import { motion } from "framer-motion";
import { Zap, Users, Award, Shield, CheckCircle2, Cpu, Globe, Sparkles } from "lucide-react";
import { AboutSection } from "../components/home/AboutSection";

export function AboutPage() {
  const values = [
    {
      icon: Zap,
      title: "Agile Innovation",
      description: "We move fast and embrace change, ensuring our clients always lead their industries.",
      accent: "text-blue-400"
    },
    {
      icon: Users,
      title: "Radical Transparency",
      description: "Open communication is the bedrock of our long-term client partnerships.",
      accent: "text-purple-400"
    },
    {
      icon: Award,
      title: "Engineering Rigor",
      description: "We don't just build software; we engineer robust, high-availability systems.",
      accent: "text-blue-400"
    },
    {
      icon: Shield,
      title: "Security by Design",
      description: "Privacy and security are integrated into every line of code we write.",
      accent: "text-purple-400"
    }
  ];

  return (
    <div className="bg-[#050505] min-h-screen pt-20">
      <AboutSection />

      {/* VALUES SECTION */}
      <section className="py-24 relative overflow-hidden">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-3xl mx-auto mb-20"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 text-[#0066cc] text-sm font-medium mb-6">
              <Sparkles size={16} />
              <span>Our DNA</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Our Core Values
            </h2>
            <p className="text-gray-400 text-lg leading-relaxed">
              Rooted in excellence and driven by shared prosperity, our values define how we deliver impact.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="p-8 rounded-3xl bg-white/5 border border-white/10 hover:border-white/20 transition-all group"
              >
                <div className={`w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center mb-6 ${value.accent} group-hover:scale-110 transition-transform`}>
                  <value.icon size={28} />
                </div>
                <h3 className="text-xl font-bold text-white mb-3 tracking-tight">{value.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="py-24 bg-gradient-to-b from-transparent to-blue-900/10 border-t border-white/5">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-5xl font-bold text-white mb-8">
                Why Leading Enterprises <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0066cc] to-[#8b5cf6]">Choose Indravex</span>
              </h2>
              <p className="text-gray-400 text-lg mb-10">
                We don't just provide services; we provide a competitive advantage through technology.
              </p>
              <div className="space-y-4">
                {[
                  "AI-integrated software development lifecycle",
                  "Deep domain expertise in cloud & product engineering",
                  "Dedicated support and adaptive maintenance",
                  "Cost-effective global delivery model from Pune, India"
                ].map((text, i) => (
                  <div key={i} className="flex items-center gap-3 text-white/80">
                    <CheckCircle2 size={20} className="text-[#0066cc]" />
                    <span>{text}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="absolute inset-0 bg-blue-500/20 blur-3xl rounded-full" />
              <div className="relative p-10 rounded-[3rem] bg-white/5 border border-white/10 backdrop-blur-xl">
                <div className="flex items-center gap-6 mb-10">
                  <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-[#0066cc] to-[#8b5cf6] flex items-center justify-center text-white">
                    <Cpu size={40} />
                  </div>
                  <div>
                    <h4 className="text-2xl font-bold text-white">AI-Ready</h4>
                    <p className="text-gray-400">Future-proof your infrastructure</p>
                  </div>
                </div>
                <div className="flex items-center gap-6 mb-10">
                  <div className="w-20 h-20 rounded-3xl bg-white/5 border border-white/10 flex items-center justify-center text-white">
                    <Globe size={40} />
                  </div>
                  <div>
                    <h4 className="text-2xl font-bold text-white">Global Reach</h4>
                    <p className="text-gray-400">Supporting clients across 3 continents</p>
                  </div>
                </div>
                <div className="p-6 rounded-2xl bg-blue-600/10 border border-blue-500/20 text-center">
                  <p className="text-white font-medium italic">"Indravex is more than a vendor; they are our technical backbone."</p>
                  <p className="text-gray-500 text-xs mt-2 font-bold uppercase tracking-widest">— CTO, Leading Fintech</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}