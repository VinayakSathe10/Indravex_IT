import { motion } from "framer-motion";
import { useState } from "react";
import {
  Mail,
  Phone,
  MapPin,
  Send,
  Linkedin,
  Twitter,
  Github,
  Sparkles,
  MessageSquare,
  Globe
} from "lucide-react";

export function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "General Inquiry",
    message: "",
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({ name: "", email: "", phone: "", subject: "General Inquiry", message: "" });
    }, 3000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const contactMethods = [
    {
      icon: Mail,
      title: "Email",
      value: "indravextechnologies@gmail.com",
      link: "mailto:indravextechnologies@gmail.com",
      accent: "text-blue-400"
    },
    {
      icon: Phone,
      title: "Phone",
      value: "+91 7666506689",
      link: "tel:917666506689",
      accent: "text-purple-400"
    },
    {
      icon: MapPin,
      title: "Headquarters",
      value: "Pimple Gurav, Pune, India",
      link: "#",
      accent: "text-blue-400"
    }
  ];

  return (
    <div className="bg-[#050505] min-h-screen pt-32 pb-24 relative overflow-hidden">
      {/* Ambience */}
      <div className="absolute top-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-600/5 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-[-10%] left-[-10%] w-[40%] h-[40%] bg-purple-600/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="max-w-4xl mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 text-[#0066cc] text-sm font-medium mb-8"
          >
            <MessageSquare size={16} />
            <span>Connect With Us</span>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-7xl font-bold text-white mb-8"
          >
            Let's Build the <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0066cc] to-[#8b5cf6]">Next Intelligence.</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-gray-400 max-w-2xl"
          >
            Ready to scale your digital presence? Reach out to our team of experts in Pune and let's discuss your roadmap.
          </motion.p>
        </div>

        <div className="grid lg:grid-cols-3 gap-12">
          {/* Contact Details */}
          <div className="space-y-6">
            {contactMethods.map((method, index) => (
              <motion.a
                key={index}
                href={method.link}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="block p-8 rounded-3xl bg-white/5 border border-white/10 hover:border-white/20 transition-all group"
              >
                <div className={`w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center mb-6 ${method.accent} group-hover:scale-110 transition-transform`}>
                  <method.icon size={24} />
                </div>
                <h4 className="text-gray-500 text-xs font-bold uppercase tracking-widest mb-2">{method.title}</h4>
                <p className="text-xl font-bold text-white">{method.value}</p>
              </motion.a>
            ))}

            {/* Socials card */}
            <div className="p-8 rounded-3xl bg-gradient-to-br from-blue-600/10 to-purple-600/10 border border-white/5">
              <h4 className="text-white font-bold mb-6">Digital Footprint</h4>
              <div className="flex gap-4">
                {[Linkedin, Twitter, Github].map((Icon, i) => (
                  <a key={i} href="#" className="w-12 h-12 rounded-xl bg-black/40 border border-white/10 flex items-center justify-center text-white hover:bg-[#0066cc] transition-colors">
                    <Icon size={20} />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="lg:col-span-2"
          >
            <div className="p-1 rounded-[2.5rem] bg-gradient-to-br from-blue-500/20 to-purple-500/20">
              <form
                onSubmit={handleSubmit}
                className="bg-[#0a0a0a] rounded-[2.3rem] p-8 md:p-12 space-y-8"
              >
                <div className="grid md:grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-500 uppercase tracking-widest px-1">Full Name</label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Jane Doe"
                      className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-[#0066cc] transition-colors"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-500 uppercase tracking-widest px-1">Email Address</label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="jane@company.com"
                      className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-[#0066cc] transition-colors"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-500 uppercase tracking-widest px-1">Phone (Optional)</label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+91 000-000-0000"
                      className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-[#0066cc] transition-colors"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-500 uppercase tracking-widest px-1">Subject</label>
                    <select
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-[#0066cc] transition-colors appearance-none"
                    >
                      <option className="bg-[#0a0a0a]">General Inquiry</option>
                      <option className="bg-[#0a0a0a]">Project Collaboration</option>
                      <option className="bg-[#0a0a0a]">AI Consultation</option>
                      <option className="bg-[#0a0a0a]">Career Opportunities</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-500 uppercase tracking-widest px-1">Message</label>
                  <textarea
                    name="message"
                    required
                    rows={5}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell us about your project or vision..."
                    className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-[#0066cc] transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitted}
                  className="w-full py-5 bg-white text-black font-black text-lg rounded-2xl hover:bg-blue-600 hover:text-white transition-all transform active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed group flex items-center justify-center gap-3"
                >
                  {isSubmitted ? (
                    <>Success <Sparkles size={20} /></>
                  ) : (
                    <>Send Enlightenment <Send size={20} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" /></>
                  )}
                </button>
              </form>
            </div>
          </motion.div>
        </div>

        {/* Global Map section placeholder */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-32 rounded-[3.5rem] bg-white/5 border border-white/10 p-12 md:p-20 text-center relative overflow-hidden"
        >
          <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10" />
          <div className="relative z-10">
            <Globe className="mx-auto text-blue-500 mb-8" size={64} strokeWidth={1} />
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">Global Intelligence, <span className="text-gray-500 italic">Local Presence</span></h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto mb-12">
              While our heart is in Pune, our work powers enterprises globally. We operate with a distributed model to ensure seamless collaboration across timezones.
            </p>
            <div className="flex flex-wrap justify-center gap-8 text-white font-bold opacity-50">
              <span>San Francisco</span>
              <span>Pune (HQ)</span>
              <span>London</span>
              <span>Singapore</span>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
