import { motion } from "framer-motion";
import {
    Rocket,
    ArrowRight,
    Sparkles,
    Target,
    Cpu,
    ShieldCheck,
    Globe
} from "lucide-react";
import { Link } from "react-router";

export function CareersPage() {
    const benefits = [
        {
            icon: Cpu,
            title: "AI-First Culture",
            description: "Work on cutting-edge autonomous systems and neural architectures.",
            accent: "text-blue-400"
        },
        {
            icon: Rocket,
            title: "Hyper-Growth",
            description: "Fast-track your career in an environment that rewards bold innovation.",
            accent: "text-purple-400"
        },
        {
            icon: Target,
            title: "Deep Impact",
            description: "Solve complex global challenges for Fortune 500 enterprises.",
            accent: "text-blue-400"
        },
        {
            icon: ShieldCheck,
            title: "Stability & Trust",
            description: "Competitive compensation with comprehensive global benefits.",
            accent: "text-purple-400"
        }
    ];

    const jobs = [
        {
            title: "Senior AI Research Engineer",
            location: "Pune / Remote",
            type: "Full-Time",
            dept: "Intelligence",
            description: "Architect and implement distributed neural networks for large-scale industrial data."
        },
        {
            title: "Full Stack Engineer (L5)",
            location: "Pune",
            type: "Full-Time",
            dept: "Product",
            description: "Lead the development of our core SaaS platform using React 19 and high-performance backends."
        },
        {
            title: "Cloud Infrastructure Architect",
            location: "Remote",
            type: "Full-Time",
            dept: "Platform",
            description: "Design multi-region Kubernetes clusters with focus on security and zero-trust architecture."
        },
        {
            title: "Product Designer (UX)",
            location: "Pune / Remote",
            type: "Full-Time",
            dept: "Design",
            description: "Create futuristic, intuitive interfaces for our suite of AI-powered digital products."
        }
    ];

    return (
        <div className="bg-[#050505] min-h-screen pt-32 pb-24 relative overflow-hidden">
            {/* Dynamic Ambience */}
            <div className="absolute top-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-600/5 blur-[120px] rounded-full pointer-events-none" />
            <div className="absolute bottom-[-10%] left-[-10%] w-[40%] h-[40%] bg-purple-600/5 blur-[120px] rounded-full pointer-events-none" />

            <div className="container mx-auto px-6 relative z-10">
                {/* Hero Section */}
                <div className="max-w-4xl mb-32">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 text-[#0066cc] text-sm font-medium mb-8"
                    >
                        <Sparkles size={16} />
                        <span>Join the Intelligence Revolution</span>
                    </motion.div>
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-6xl md:text-8xl font-bold text-white mb-8 leading-[1.1]"
                    >
                        Engineer Your <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0066cc] via-[#8b5cf6] to-[#d4183d]">Legacy.</span>
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="text-xl text-gray-400 max-w-2xl leading-relaxed"
                    >
                        At Indravex, we don't just build software; we engineer cognitive systems that redefine industries. Join a team where your code powers the future of intelligence.
                    </motion.p>
                </div>

                {/* Benefits Grid */}
                <section className="mb-32">
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {benefits.map((benefit, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="p-8 rounded-3xl bg-white/5 border border-white/10 hover:border-white/20 transition-all group"
                            >
                                <div className={`w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center mb-6 ${benefit.accent} group-hover:scale-110 transition-transform`}>
                                    <benefit.icon size={24} />
                                </div>
                                <h3 className="text-xl font-bold text-white mb-3">{benefit.title}</h3>
                                <p className="text-gray-400 leading-relaxed text-sm">
                                    {benefit.description}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </section>

                {/* Open Roles Section */}
                <section id="jobs" className="relative">
                    <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
                        <div>
                            <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">Open <span className="text-gray-500">Missions</span></h2>
                            <p className="text-gray-400 text-lg max-w-xl leading-relaxed">
                                We're actively seeking pioneers in AI, product engineering, and platform scale. Find your next challenge.
                            </p>
                        </div>
                        <div className="flex gap-4">
                            <div className="px-6 py-3 rounded-2xl bg-white/5 border border-white/10 text-white text-sm font-bold">
                                All Departments
                            </div>
                        </div>
                    </div>

                    <div className="space-y-4">
                        {jobs.map((job, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.05 }}
                                className="group p-1 rounded-[2rem] bg-gradient-to-r from-transparent to-transparent hover:from-blue-600/20 hover:to-purple-600/20 transition-all duration-500"
                            >
                                <div className="bg-[#0a0a0a] rounded-[1.8rem] p-8 md:p-10 flex flex-col md:flex-row md:items-center justify-between gap-8 border border-white/5 group-hover:border-white/10 transition-colors">
                                    <div className="flex-1 space-y-4">
                                        <div className="flex flex-wrap gap-3">
                                            <span className="px-4 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-[#0066cc] text-[10px] font-black uppercase tracking-[0.2em]">
                                                {job.dept}
                                            </span>
                                            <span className="px-4 py-1 rounded-full bg-white/5 border border-white/10 text-gray-500 text-[10px] font-black uppercase tracking-[0.2em]">
                                                {job.location}
                                            </span>
                                        </div>
                                        <h3 className="text-2xl md:text-3xl font-bold text-white group-hover:text-[#0066cc] transition-colors">{job.title}</h3>
                                        <p className="text-gray-500 max-w-2xl leading-relaxed">
                                            {job.description}
                                        </p>
                                    </div>
                                    <div className="shrink-0">
                                        <Link
                                            to="/contact"
                                            className="inline-flex items-center gap-3 px-8 py-4 bg-white text-black font-black rounded-2xl hover:bg-[#0066cc] hover:text-white transition-all transform active:scale-95 group/btn"
                                        >
                                            Apply Now <ArrowRight size={20} className="group-hover/btn:translate-x-1 transition-transform" />
                                        </Link>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </section>

                {/* Global Influence Section */}
                <section className="mt-40 text-center relative py-20 px-8 rounded-[3.5rem] bg-gradient-to-br from-blue-600/10 to-purple-600/10 border border-white/5 overflow-hidden">
                    <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10" />
                    <div className="relative z-10">
                        <Globe className="mx-auto text-blue-500 mb-8" size={64} strokeWidth={1} />
                        <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">Cognitive <span className="text-gray-500">Globalism.</span></h2>
                        <p className="text-gray-400 text-lg max-w-2xl mx-auto mb-12 leading-relaxed">
                            Our team represents over 15 nationalities working synchronously from our hubs in Pune and distributed global nodes. We believe intelligence has no borders.
                        </p>
                        <div className="flex flex-wrap justify-center gap-10 text-white font-black opacity-30 tracking-[0.3em] text-xs uppercase">
                            <span>Silicon Valley</span>
                            <span>Pune (HQ)</span>
                            <span>Singapore</span>
                            <span>London</span>
                        </div>
                    </div>
                </section>
            </div>
        </div>
    );
}
