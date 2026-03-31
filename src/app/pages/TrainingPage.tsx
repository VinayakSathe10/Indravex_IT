import { motion } from "framer-motion";
import { useInView } from "../components/hooks/useInView";
import { useState } from "react";
import { GraduationCap, Code, Users, Award, Target, Briefcase, FileText, HeartHandshake, Send, Clock } from "lucide-react";

export function TrainingPage() {
  const [heroRef, heroInView] = useInView({ threshold: 0.1 });
  const [programsRef, programsInView] = useInView({ threshold: 0.1 });
  const [formRef, formInView] = useInView({ threshold: 0.1 });

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    qualification: "",
    program: "",
    duration: "",
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const benefits = [
    {
      icon: Target,
      title: "Interview Preparation",
      description: "Comprehensive mock interviews with technical and HR rounds to boost your confidence.",
    },
    {
      icon: Briefcase,
      title: "Real-time Project Exposure",
      description: "Work on live industry projects and gain practical hands-on experience.",
    },
    {
      icon: Award,
      title: "Industry Certification",
      description: "Receive a recognized certificate that adds value to your resume.",
    },
    {
      icon: FileText,
      title: "Resume Building",
      description: "Professional guidance to create an impressive, job-winning resume.",
    },
    {
      icon: HeartHandshake,
      title: "Placement Support",
      description: "Dedicated assistance to help you land your dream job in the IT industry.",
    },
    {
      icon: Users,
      title: "Expert Mentorship",
      description: "Learn from experienced industry professionals with real-world expertise.",
    },
  ];

  const programs = [
    {
      title: "Web Development",
      duration: "3-6 Months",
      skills: ["HTML, CSS, JavaScript", "React.js", "Node.js", "Database Management"],
    },
    {
      title: "Mobile App Development",
      duration: "3-6 Months",
      skills: ["React Native", "Flutter", "API Integration", "App Deployment"],
    },
    {
      title: "Full Stack Development",
      duration: "6 Months",
      skills: ["Frontend & Backend", "Database Design", "DevOps Basics", "Project Management"],
    },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Application submitted:", formData);
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({ name: "", email: "", phone: "", qualification: "", program: "", duration: "" });
    }, 3000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="pt-20">








      {/* Hero Section */}
      <section ref={heroRef} className="py-20 bg-gradient-to-br from-[#0066cc] to-[#003d7a] text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-full h-full bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC40Ij48cGF0aCBkPSJNMzYgMzRjMC0yLjIxLTEuNzktNC00LTRzLTQgMS43OS00IDQgMS43OSA0IDQgNCA0LTEuNzkgNC00em0wLTEwYzAtMi4yMS0xLjc5LTQtNC00cy00IDEuNzktNCA0IDEuNzkgNCA0IDQgNC0xLjc5IDQtNHptMC0xMGMwLTIuMjEtMS43OS00LTQtNHMtNCAxLjc5LTQgNCAxLjc5IDQgNCA0IDQtMS43OSA0LTR6Ii8+PC9nPjwvZz48L3N2Zz4=')]"></div>
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={heroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl mx-auto"
          >
            <div className="inline-flex items-center justify-center w-24 h-24 bg-white/20 backdrop-blur-sm rounded-full mb-6">
              <GraduationCap size={48} />
            </div>
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Industrial Training & Internship Program
            </h1>
            <p className="text-2xl text-white/90 mb-4">Start Your Career With Industry Experts</p>
            <p className="text-lg text-white/80">
              Transform your theoretical knowledge into practical skills and launch a successful IT career.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Who Can Apply */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900">Who Can Apply?</h2>
            <div className="w-20 h-1 bg-gradient-to-r from-[#0066cc] to-[#003d7a] mx-auto mb-6"></div>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 max-w-5xl mx-auto">
            {["BCA", "BSc IT", "BTech", "MCA", "BE", "Freshers"].map((degree, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-gradient-to-br from-[#e6f2ff] to-white p-6 rounded-xl shadow-lg text-center"
              >
                <Code className="mx-auto mb-3 text-[#0066cc]" size={32} />
                <h3 className="font-bold text-gray-900">{degree}</h3>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20 bg-gradient-to-br from-[#f0f7ff] to-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900">Program Benefits</h2>
            <div className="w-20 h-1 bg-gradient-to-r from-[#0066cc] to-[#003d7a] mx-auto mb-6"></div>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Everything you need to kickstart your IT career and stand out in the job market.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-all"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-[#0066cc] to-[#003d7a] rounded-lg flex items-center justify-center mb-6">
                  <benefit.icon className="text-white" size={32} />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{benefit.title}</h3>
                <p className="text-gray-600">{benefit.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Training Programs */}
      <section ref={programsRef} className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={programsInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900">Training Programs</h2>
            <div className="w-20 h-1 bg-gradient-to-r from-[#0066cc] to-[#003d7a] mx-auto mb-6"></div>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Choose from our specialized training programs designed for industry demands.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {programs.map((program, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={programsInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                className="bg-gradient-to-br from-[#e6f2ff] to-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-all"
              >
                <h3 className="text-2xl font-bold text-gray-900 mb-3">{program.title}</h3>
                <div className="flex items-center text-[#0066cc] mb-6">
                  <Clock size={20} className="mr-2" />
                  <span className="font-medium">{program.duration}</span>
                </div>
                <h4 className="font-bold text-gray-900 mb-3">Skills You'll Learn:</h4>
                <ul className="space-y-2">
                  {program.skills.map((skill, idx) => (
                    <li key={idx} className="text-gray-700 flex items-start">
                      <span className="text-[#0066cc] mr-2">•</span>
                      {skill}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Application Form */}
      <section ref={formRef} className="py-20 bg-gradient-to-br from-[#f0f7ff] to-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={formInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="max-w-3xl mx-auto"
          >
            <div className="text-center mb-12">
              <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900">Apply Now</h2>
              <div className="w-20 h-1 bg-gradient-to-r from-[#0066cc] to-[#003d7a] mx-auto mb-6"></div>
              <p className="text-lg text-gray-600">
                Take the first step towards your IT career. Fill out the form below to apply.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="bg-white p-8 rounded-xl shadow-lg">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div>
                  <label htmlFor="name" className="block text-gray-900 mb-2">Full Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-[#0066cc] focus:outline-none focus:ring-2 focus:ring-[#0066cc]/20"
                    placeholder="John Doe"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-gray-900 mb-2">Email Address</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-[#0066cc] focus:outline-none focus:ring-2 focus:ring-[#0066cc]/20"
                    placeholder="john@example.com"
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="block text-gray-900 mb-2">Phone Number</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-[#0066cc] focus:outline-none focus:ring-2 focus:ring-[#0066cc]/20"
                    placeholder="+1 (555) 123-4567"
                  />
                </div>

                <div>
                  <label htmlFor="qualification" className="block text-gray-900 mb-2">Qualification</label>
                  <select
                    id="qualification"
                    name="qualification"
                    value={formData.qualification}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-[#0066cc] focus:outline-none focus:ring-2 focus:ring-[#0066cc]/20"
                  >
                    <option value="">Select Qualification</option>
                    <option value="BCA">BCA</option>
                    <option value="BSc IT">BSc IT</option>
                    <option value="BTech">BTech</option>
                    <option value="MCA">MCA</option>
                    <option value="BE">BE</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="program" className="block text-gray-900 mb-2">Program Interest</label>
                  <select
                    id="program"
                    name="program"
                    value={formData.program}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-[#0066cc] focus:outline-none focus:ring-2 focus:ring-[#0066cc]/20"
                  >
                    <option value="">Select Program</option>
                    <option value="Web Development">Web Development</option>
                    <option value="Mobile App Development">Mobile App Development</option>
                    <option value="Full Stack Development">Full Stack Development</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="duration" className="block text-gray-900 mb-2">Preferred Duration</label>
                  <select
                    id="duration"
                    name="duration"
                    value={formData.duration}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-[#0066cc] focus:outline-none focus:ring-2 focus:ring-[#0066cc]/20"
                  >
                    <option value="">Select Duration</option>
                    <option value="1 Month">1 Month</option>
                    <option value="3 Months">3 Months</option>
                    <option value="6 Months">6 Months</option>
                  </select>
                </div>
              </div>

              <button
                type="submit"
                className="w-full px-8 py-4 bg-gradient-to-r from-[#0066cc] to-[#003d7a] text-white rounded-lg hover:opacity-90 transition-opacity flex items-center justify-center space-x-2"
              >
                <Send size={20} />
                <span>{isSubmitted ? "Application Submitted!" : "Submit Application"}</span>
              </button>

              {isSubmitted && (
                <p className="text-green-600 text-center mt-4">
                  Thank you for applying! We'll contact you soon.
                </p>
              )}
            </form>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
