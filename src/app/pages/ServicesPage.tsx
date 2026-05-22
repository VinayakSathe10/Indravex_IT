import { motion } from "framer-motion";
import {
  Cpu,
  Code2,
  Layers,
  BarChart,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  Zap
} from "lucide-react";
import { Link } from "react-router";

export function ServicesPage() {
  const allServices = [
    {
      id: "ai",
      icon: Cpu,
      image: "/images/services/AI Automation.jpg.jpeg",
      title: "AI & Intelligent Automation",
      description: "We build cognitive systems that learn, adapt, and automate complex decision-making processes.",
      longDescription: "Our AI solutions go beyond simple automation. We deploy sophisticated machine learning models and neural networks that integrate deeply into your business operations, providing predictive insights and autonomous workflows.",
      features: [
        "Natural Language Processing (NLP)",
        "Computer Vision & Recognition",
        "Predictive Modeling",
        "Custom LLM Integration"
      ],
      gradient: "from-blue-600/20 to-indigo-600/20",
      accent: "text-blue-400"
    },
    {
      id: "product",
      icon: Code2,
      image: "/images/services/Microservices.jpg.jpeg",
      title: "Product Engineering",
      description: "End-to-end digital product development focused on scalability and high-performance user experiences.",
      longDescription: "From architectural design to deployment, we engineer products that are built to scale. Our team follows agile methodologies to deliver robust, high-quality software that meets modern market demands.",
      features: [
        "Cloud-Native Development",
        "Microservices Architecture",
        "Full-Stack Web & Mobile",
        "DevOps & CI/CD Pipelines"
      ],
      gradient: "from-purple-600/20 to-fuchsia-600/20",
      accent: "text-purple-400"
    },
    {
      id: "cloud",
      icon: Layers,
      image: "/images/services/Cloude Platform.jpg.jpeg",
      title: "Cloud & Platform Solutions",
      description: "Modernizing IT infrastructure with resilient, distributed cloud-native platforms.",
      longDescription: "We help enterprises migrate, optimize, and manage their cloud infrastructure. Our expertise spans multi-cloud strategies, serverless computing, and high-availability architecture design.",
      features: [
        "AWS/Azure/GCP Migration",
        "Serverless Computing",
        "Kubernetes & Orchestration",
        "Infrastructure as Code (IaC)"
      ],
      gradient: "from-cyan-600/20 to-blue-600/20",
      accent: "text-cyan-400"
    },
    {
      id: "data",
      icon: BarChart,
      image: "/images/services/data intellegen.jpg.jpeg",
      title: "Data Intelligence",
      description: "Turning vast data streams into strategic assets through advanced analytics and visualizations.",
      longDescription: "Empower your decision-making with data-driven clarity. We build comprehensive data pipelines and visualization dashboards that reveal hidden patterns and growth opportunities.",
      features: [
        "Real-time Data Streaming",
        "Big Data Processing",
        "Business Intelligence (BI)",
        "Data Warehouse Design"
      ],
      gradient: "from-indigo-600/20 to-blue-700/20",
      accent: "text-indigo-400"
    }
  ];

  return (
    <div className="bg-[#050505] min-h-screen pt-32 pb-24">
      {/* Background Ambience */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-600/5 blur-[120px] rounded-full" />
        <div className="absolute bottom-[10%] right-[-10%] w-[40%] h-[40%] bg-purple-600/5 blur-[120px] rounded-full" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        {/* Header Section */}
        <div className="max-w-4xl mb-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 text-[#0066cc] text-sm font-medium mb-8"
          >
            <Sparkles size={16} />
            <span>Our Capabilities</span>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-7xl font-bold text-white mb-8 leading-tight"
          >
            Empowering Your Business <br />
            <span className="text-gray-500 font-medium italic">with Intelligent Solutions</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-gray-400 leading-relaxed max-w-2xl"
          >
            Indravex Technologies provides a suite of high-end specialized services designed to navigate the complexities of the digital-first era.
          </motion.p>
        </div>

        {/* Services List */}
        <div className="space-y-32">
          {allServices.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              className={`flex flex-col lg:flex-row gap-16 items-center ${index % 2 !== 0 ? 'lg:flex-row-reverse' : ''}`}
            >
              {/* Content Side */}
              <div className="flex-1 space-y-8">
                <div className={`w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center ${service.accent} shadow-lg shadow-black/50`}>
                  <service.icon size={32} />
                </div>
                <h2 className="text-3xl md:text-5xl font-bold text-white">
                  {service.title}
                </h2>
                <p className="text-lg text-gray-400 leading-relaxed">
                  {service.longDescription}
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {service.features.map((feature, idx) => (
                    <div key={idx} className="flex items-center gap-3 text-white/80">
                      <CheckCircle2 className={service.accent} size={20} />
                      <span className="text-sm font-medium">{feature}</span>
                    </div>
                  ))}
                </div>
                <div className="pt-4">
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-2 text-white font-bold hover:text-[#0066cc] transition-colors group"
                  >
                    Inquire About {service.title} <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>

              {/* Visual Side */}
              <div className="flex-1 w-full">
                <div className={`relative aspect-[4/3] rounded-[2.5rem] md:rounded-[3rem] border border-white/10 bg-gradient-to-br ${service.gradient} group overflow-hidden shadow-2xl z-10`}>
                  {/* Service Image */}
                  <motion.img
                    src={service.image}
                    alt={service.title}
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.6, ease: [0.25, 1, 0.5, 1] }}
                    className="absolute inset-0 w-full h-full object-cover mix-blend-normal opacity-90 transition-opacity duration-300 group-hover:opacity-100"
                  />

                  {/* Blending Overlay - Vignette and Ambient Gradient Gradients */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/40 to-transparent opacity-85 group-hover:opacity-75 transition-opacity duration-300" />
                  <div className={`absolute inset-0 bg-gradient-to-br ${service.gradient} mix-blend-color opacity-30 group-hover:opacity-20 transition-opacity duration-300`} />

                  {/* Decorative Subtle Corner Details */}
                  <div className="absolute top-8 right-8 text-white/40 drop-shadow-md group-hover:text-white/80 transition-colors duration-300">
                    <Sparkles size={24} />
                  </div>

                  {/* Light Reflection glow overlay */}
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(255,255,255,0.08)_0%,transparent_75%)] pointer-events-none" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Final CTA */}
        <motion.section
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="mt-48 p-16 md:p-24 rounded-[4rem] bg-gradient-to-br from-blue-600/20 via-[#050505] to-purple-600/20 border border-white/10 text-center relative overflow-hidden"
        >
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,rgba(0,102,204,0.05)_0%,transparent_80%)]" />

          <div className="relative z-10 max-w-3xl mx-auto">
            <Zap className="mx-auto text-blue-400 mb-8" size={64} strokeWidth={1} />
            <h2 className="text-4xl md:text-6xl font-bold text-white mb-8">
              Need a Custom <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0066cc] to-[#8b5cf6]">Solution?</span>
            </h2>
            <p className="text-xl text-gray-400 mb-12 leading-relaxed">
              Every business is unique. We provide tailored technology consultation to help you build the right tools for your specific goals.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <Link
                to="/contact"
                className="px-12 py-5 bg-white text-black font-bold rounded-2xl hover:bg-gray-200 transition-all text-lg"
              >
                Schedule a Consultation
              </Link>
              <Link
                to="/contact"
                className="px-12 py-5 bg-white/5 border border-white/10 text-white font-bold rounded-2xl hover:bg-white/10 transition-all text-lg"
              >
                View Case Studies
              </Link>
            </div>
          </div>
        </motion.section>
      </div>
    </div>
  );
}