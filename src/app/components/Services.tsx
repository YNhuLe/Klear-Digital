import { Card } from "./ui/card";
import { Search, BarChart3, Target, Mail, LayoutDashboard } from "lucide-react";
import { ArrowRight } from "lucide-react"
export function Services() {
  const services = [
    {
      icon: Search,
      title: "Search Engine Optimization (SEO)",
      description: "Areas of focus: Keyword Research, On-page Optimization, Technical SEO Audit, Link Building, Generative Engine Optimization (GEO).",
      gradient: "from-emerald-500 to-teal-600",
    },
    {
      icon: BarChart3,
      title: "Digital Advertising",
      description: "Areas of focus: Google Search Ads, Google Display Ads, YouTube Ads, Meta Ads, LinkedIn Ads, Conversion Rate Optimization (CRO).",
      gradient: "from-teal-500 to-emerald-600",
    },
    {
      icon: Target,
      title: "Content Marketing",
      description: "Areas of focus: Content Creation through User Generated Content (UGC), Social Media Management (SMM).",
      gradient: "from-emerald-600 to-teal-700",
    },
    {
      icon: Mail,
      title: "Email Marketing",
      description: "Areas of focus: Campaign Management, List Management, Automations, Technology Integrations, A/B Testing.",
      gradient: "from-teal-600 to-emerald-700",
    },
    {
      icon: LayoutDashboard,
      title: "Website Development and Analytics",
      description: "Areas of focus: Front-end, Back-end, UX and UI Design, Web Maintenance and Hosting, Tag Management, Conversion Tracking, Funnel Optimization.",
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
          <p className="text-gray-600 text-lg max-w-6xl mx-auto">
            We make things clear for you and your audience. We build your digital roadmap for success and design curated tactics that work best for you.


          </p>
          <p className="text-gray-600 text-lg max-w-6xl mx-auto mt-2"> We offer individual or bundled-based services across Search Engine Optimization (SEO), Digital Advertising, Content Marketing, Email Marketing, and Website Development and Analytics.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-6">
          {services.map((service, index) => (
            <div key={index} className="group w-xl relative bg-white p-8 rounded-2xl border-2 border-gray-200 hover:border-transparent transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 overflow-hidden">
              <div className={`absolute inset-0 bg-gradient-to-br ${service.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}></div>
              <div className="relative z-10">
                <div className={`w-16 h-16 bg-gradient-to-br ${service.gradient} rounded-xl flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                  <service.icon className="h-8 w-8 text-white" />
                </div>
                <h3 className="mb-3 text-xl font-bold text-teal-900 group-hover:text-white transition-colors">{service.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed group-hover:text-white/90 transition-colors">{service.description}</p>
              </div>
              <div className="flex items-center gap-2 text-teal-600 font-semibold text-sm group-hover:gap-3 transition-all group-hover:text-teal-600 mt-4">
                <p className=" group-hover:text-teal-800 transition-colors">Learn More</p>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          ))}
        </div>
        {/* </div> */}
      </div>
    </section>
  );
}