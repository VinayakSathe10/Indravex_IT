import { motion } from "framer-motion";
import { Cpu, Globe, Zap } from "lucide-react";

export function IntroSection() {
    const features = [
        {
            icon: Cpu,
            title: "Intelligent Systems",
            description: "Harnessing the power of advanced algorithms to solve complex business challenges.",
            color: "from-blue-500 to-indigo-600",
        },
        {
            icon: Globe,
            title: "Digital Ecosystems",
            description: "Building interconnected platforms that scale seamlessly with your growth.",
            color: "from-purple-500 to-fuchsia-600",
        },
        {
            icon: Zap,
            title: "Rapid Innovation",
            description: "Agile development cycles that turn visionary ideas into market-ready products.",
            color: "from-blue-400 to-cyan-500",
        },
    ];

    return (
        <section className="py-24 bg-[#050505] relative overflow-hidden">
            <div className="container mx-auto px-6 border-y border-white/5 py-16">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >
                        <h2 className="text-3xl md:text-5xl font-bold text-white mb-8 leading-tight">
                            Where Innovation <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0066cc] to-[#8b5cf6]">
                                Meets Intelligence
                            </span>
                        </h2>
                        <p className="text-lg text-gray-400 leading-relaxed mb-8">
                            Indravex Technologies is at the forefront of the cognitive revolution. We build intelligent digital ecosystems, combining AI, cloud, and product engineering to help businesses scale in an increasingly automated world.
                        </p>
                        <div className="flex flex-wrap gap-4">
                            <div className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm text-gray-300">
                                AI-First Approach
                            </div>
                            <div className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm text-gray-300">
                                Cloud Native
                            </div>
                            <div className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm text-gray-300">
                                Agile Engineering
                            </div>
                        </div>
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-1 gap-6">
                        {features.map((feature, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: i * 0.1 }}
                                className="group p-8 rounded-3xl bg-white/5 border border-white/10 hover:border-white/20 transition-all flex gap-6 items-start"
                            >
                                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${feature.color} flex items-center justify-center shrink-0 shadow-lg group-hover:scale-110 transition-transform`}>
                                    <feature.icon className="text-white" size={28} />
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold text-white mb-2">{feature.title}</h3>
                                    <p className="text-gray-400 text-sm leading-relaxed">{feature.description}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
