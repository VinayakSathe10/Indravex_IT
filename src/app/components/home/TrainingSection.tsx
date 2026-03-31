import {
  GraduationCap,
  Briefcase,
  Target,
  Award,
  FileText,
  HeartHandshake,
} from "lucide-react";

export function TrainingSection() {
  const benefits = [
    {
      icon: Target,
      title: "Interview Preparation",
      description: "Mock interviews & preparation",
    },
    {
      icon: Briefcase,
      title: "Live Project Experience",
      description: "Hands-on real world projects",
    },
    {
      icon: Award,
      title: "Industry Certification",
      description: "Recognized certificates",
    },
    {
      icon: FileText,
      title: "Resume Building",
      description: "Professional resume guidance",
    },
    {
      icon: HeartHandshake,
      title: "Placement Support",
      description: "Dedicated placement assistance",
    },
    {
      icon: GraduationCap,
      title: "Expert Mentorship",
      description: "Learn from industry experts",
    },
  ];

  return (
    <section className="relative py-28 bg-[#0b1120] text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* HEADER */}
        <div className="text-center mb-20">
          <div className="w-20 h-20 bg-[#0066cc] rounded-full flex items-center justify-center mx-auto mb-6">
            <GraduationCap size={36} />
          </div>

          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            🚀 Career Acceleration Program
          </h2>

          <p className="text-gray-400 max-w-3xl mx-auto text-lg">
            Launch your IT career with expert mentors, real projects and
            placement support.
          </p>
        </div>

        {/* STATIC GRID OF CARDS */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;

            return (
              <div key={index} className="group">
                {/* CARD */}
                <div className="bg-[#0f172a] p-6 md:p-8 rounded-xl border border-gray-800 h-full">
                  {/* ICON */}
                  <div className="w-12 h-12 md:w-14 md:h-14 bg-[#0066cc] rounded-lg flex items-center justify-center mb-6">
                    <Icon size={26} />
                  </div>

                  <h3 className="text-lg md:text-xl font-semibold mb-2">
                    {benefit.title}
                  </h3>

                  <p className="text-gray-400 text-xs md:text-sm">
                    {benefit.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}