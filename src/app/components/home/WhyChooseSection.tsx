import {
  Lightbulb,
  Users,
  DollarSign,
  Shield,
  Heart,
  HeadphonesIcon,
} from "lucide-react";

export function WhyChooseSection() {
  const reasons = [
    {
      icon: Lightbulb,
      title: "Innovative Solutions",
      description:
        "Cutting-edge technology for solving complex business problems.",
      image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b",
    },
    {
      icon: Users,
      title: "Experienced Team",
      description: "Highly skilled professionals with industry expertise.",
      image: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d",
    },
    {
      icon: DollarSign,
      title: "Affordable Pricing",
      description: "Flexible pricing models delivering great value.",
      image: "https://images.unsplash.com/photo-1560472355-536de3962603",
    },
    {
      icon: Shield,
      title: "Secure & Scalable",
      description: "Enterprise level security and scalable architecture.",
      image: "https://images.unsplash.com/photo-1555949963-aa79dcee981c",
    },
    {
      icon: Heart,
      title: "Client Centric",
      description: "We focus on long term client relationships.",
      image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c",
    },
    {
      icon: HeadphonesIcon,
      title: "24/7 Support",
      description: "End-to-end support for your business.",
      image: "https://images.unsplash.com/photo-1551434678-e076c223a692",
    },
  ];

  return (
    <section className="py-24 bg-black text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        {/* TITLE */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Why Techorizon Solutions
          </h2>

          <p className="text-gray-400 max-w-2xl mx-auto">
            We combine innovation, security and expert engineering to deliver
            powerful digital solutions.
          </p>
        </div>

        {/* STATIC GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {reasons.map((reason, index) => {
            const Icon = reason.icon;

            return (
              <div key={index} className="group">
                <div className="bg-[#0f172a] rounded-xl overflow-hidden h-full border border-gray-800">
                  {/* IMAGE */}
                  <div className="h-40 md:h-44 overflow-hidden">
                    <img
                      src={reason.image}
                      className="w-full h-full object-cover"
                      alt={reason.title}
                    />
                  </div>

                  {/* CONTENT */}
                  <div className="p-5 md:p-6 relative">
                    {/* FLOAT ICON */}
                    <div className="absolute -top-7 md:-top-8 left-6 w-12 h-12 md:w-14 md:h-14 bg-white rounded-full flex items-center justify-center shadow-xl">
                      <Icon className="text-[#0066cc]" size={24} />
                    </div>

                    <h3 className="text-base md:text-lg font-semibold mt-6">
                      {reason.title}
                    </h3>

                    <p className="text-gray-400 text-xs md:text-sm mt-2">
                      {reason.description}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}