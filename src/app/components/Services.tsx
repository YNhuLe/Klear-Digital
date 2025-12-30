import { Card } from "./ui/card";
import { Search, BarChart3, Target, Mail } from "lucide-react";

export function Services() {
  const services = [
    {
      icon: Search,
      title: "SEO Optimization",
      description: "Improve your search rankings and drive organic traffic with data-driven SEO strategies.",
      gradient: "from-emerald-500 to-teal-600",
    },
    {
      icon: BarChart3,
      title: "Website Analytics",
      description: "Gain actionable insights from your data to make informed marketing decisions.",
      gradient: "from-teal-500 to-emerald-600",
    },
    {
      icon: Target,
      title: "Digital Advertising",
      description: "Reach your ideal customers with targeted ad campaigns across all platforms.",
      gradient: "from-emerald-600 to-teal-700",
    },
    {
      icon: Mail,
      title: "Email Marketing",
      description: "Build relationships and drive conversions with personalized email campaigns.",
      gradient: "from-teal-600 to-emerald-700",
    },
  ];

  return (
    <section id="services" className="py-20 px-4 bg-gradient-to-b from-white to-gray-50 relative">
      <div className="absolute bottom-0 left-0 opacity-5">
        <img 
          src="figma:asset/eb870c87fd8d5505b0ffe04195f4fd611a91f3b7.png" 
          alt="" 
          className="w-48 h-48"
        />
      </div>
      <div className="container mx-auto relative z-10">
        <div className="text-center mb-16">
          <div className="inline-block mb-4 px-5 py-2 bg-gradient-to-r from-emerald-50 to-teal-50 border border-emerald-200 rounded-full text-teal-800 text-sm font-semibold">
            WHAT WE DO
          </div>
          <h2 className="mb-4 text-5xl font-bold text-teal-900">Our Services</h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Comprehensive digital marketing solutions tailored to your business needs
          </p>
        </div>

        <div className="grid md:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <div key={index} className="group relative bg-white p-8 rounded-2xl border-2 border-gray-200 hover:border-transparent transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 overflow-hidden">
              <div className={`absolute inset-0 bg-gradient-to-br ${service.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}></div>
              <div className="relative z-10">
                <div className={`w-16 h-16 bg-gradient-to-br ${service.gradient} rounded-xl flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                  <service.icon className="h-8 w-8 text-white" />
                </div>
                <h3 className="mb-3 text-xl font-bold text-teal-900 group-hover:text-white transition-colors">{service.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed group-hover:text-white/90 transition-colors">{service.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}