import { motion } from "framer-motion";
import { Sparkles, Brain, Bot, Network, Target } from "lucide-react";

export function AIHighlightSection() {
    const capabilities = [
        {
            icon: Brain,
            title: "Machine Learning",
            desc: "Custom models designed to predict trends and automate decision-making.",
        },
        {
            icon: Bot,
            title: "Intelligent Bots",
            desc: "Next-gen NLP and conversational AI for enhanced user engagement.",
        },
        {
            icon: Network,
            title: "Neural Networks",
            desc: "Deep learning architectures for complex pattern recognition.",
        },
        {
            icon: Target,
            title: "Predictive Analytics",
            desc: "Data-driven insights that help you stay ahead of the curve.",
        },
    ];

    return (
        <section className="py-24 bg-[#050505] relative">
            <div className="container mx-auto px-6">
                <div className="text-center max-w-3xl mx-auto mb-20">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 text-[#0066cc] text-sm font-medium mb-6"
                    >
                        <Sparkles size={16} />
                        <span>The Intelligence Layer</span>
                    </motion.div>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-4xl md:text-5xl font-bold text-white mb-6"
                    >
                        Built for the AI Era
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="text-gray-400 text-lg leading-relaxed"
                    >
                        We don&apos;t just add AI; we integrate intelligence across business processes to create self-evolving systems that thrive in the digital age.
                    </motion.p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {capabilities.map((cap, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                            className="p-8 rounded-[2rem] bg-gradient-to-b from-white/5 to-transparent border border-white/10 hover:border-blue-500/30 transition-all text-center group"
                        >
                            <div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center mb-6 mx-auto text-[#0066cc] group-hover:scale-110 transition-transform">
                                <cap.icon size={32} />
                            </div>
                            <h3 className="text-xl font-bold text-white mb-3">{cap.title}</h3>
                            <p className="text-gray-400 text-sm leading-relaxed">{cap.desc}</p>
                        </motion.div>
                    ))}
                </div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    className="mt-20 p-12 rounded-[3rem] bg-gradient-to-r from-blue-600/20 via-purple-600/20 to-indigo-600/20 border border-white/10 backdrop-blur-xl flex flex-col md:flex-row items-center justify-between gap-10"
                >
                    <div className="max-w-xl text-center md:text-left">
                        <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">Transform Your Business with AI</h3>
                        <p className="text-gray-400">Our team of experts will help you design, build, and deploy intelligent solutions tailored to your unique needs.</p>
                    </div>
                    <button className="px-10 py-5 bg-white text-black font-bold rounded-2xl hover:bg-gray-200 transition-all whitespace-nowrap">
                        Start Your AI Journey
                    </button>
                </motion.div>
            </div>
        </section>
    );
}
