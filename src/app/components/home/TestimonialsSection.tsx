import { Star, Quote, MessageCircle, Heart } from "lucide-react";

export function TestimonialsSection() {
  const testimonials = [
    {
      name: "Vaishanvi Shekhar",
      role: "CEO, TechStart Inc.",
      content:
        "Techorizon Solutions transformed our digital presence completely. Their team's expertise and dedication to quality is unmatched in the industry.",
      rating: 5,
      image:
        "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150",
    },
    {
      name: "Shubham Patil",
      role: "Founder, EcommerceHub",
      content:
        "Working with Techorizon was a game changer for our business. They delivered beyond our expectations and helped us scale rapidly.",
      rating: 5,
      image:
        "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150",
    },
    {
      name: "Ananya Desai",
      role: "Marketing Director, GrowthLabs",
      content:
        "The mobile app they developed for us is exceptional. User engagement increased by 200% within the first month of launch.",
      rating: 5,
      image:
        "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150",
    },
    {
      name: "Vinayak Sathe",
      role: "CTO, InnovateTech",
      content:
        "Techorizon's technical expertise is outstanding. They solved complex problems with elegant solutions and delivered ahead of schedule.",
      rating: 5,
      image:
        "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150",
    },
  ];

  return (
    <section className="py-24 bg-[#0b1120] text-white overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* HEADER */}
        <div className="text-center mb-20">
          <div className="inline-block p-3 bg-blue-500/20 rounded-full mb-6">
            <MessageCircle className="w-8 h-8 text-blue-400" />
          </div>

          <h2 className="text-4xl md:text-6xl font-bold mb-6 text-white">
            What Our Clients Say
          </h2>

          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            Real feedback from companies who trusted Techorizon Solutions to
            bring their digital visions to life.
          </p>
        </div>

        {/* TESTIMONIALS GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="relative">
              {/* Card */}
              <div className="relative bg-white/5 p-6 rounded-xl border border-white/10 h-full flex flex-col">
                {/* Quote Icon */}
                <div className="absolute top-4 right-4">
                  <Quote className="text-blue-400/30" size={32} />
                </div>

                {/* User Info */}
                <div className="flex items-center mb-4">
                  <div className="relative">
                    <img
                      src={testimonial.image}
                      alt={testimonial.name}
                      className="w-14 h-14 rounded-full object-cover border-2 border-blue-400/50"
                    />
                  </div>

                  <div className="ml-3">
                    <h4 className="font-semibold text-white">
                      {testimonial.name}
                    </h4>
                    <p className="text-xs text-gray-400">{testimonial.role}</p>
                  </div>
                </div>

                {/* Rating Stars */}
                <div className="flex mb-3">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star
                      key={i}
                      size={16}
                      className="text-yellow-400 fill-yellow-400 mr-1"
                    />
                  ))}
                </div>

                {/* Testimonial Content */}
                <p className="text-gray-300 text-sm leading-relaxed flex-grow">
                  "{testimonial.content}"
                </p>

                {/* Like Button */}
                <div className="mt-4 flex justify-end">
                  <button className="flex items-center gap-1 text-gray-400 hover:text-pink-400 transition-colors">
                    <Heart size={16} />
                    <span className="text-xs">Helpful</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
