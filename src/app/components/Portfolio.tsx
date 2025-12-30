import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { ArrowUpRight } from "lucide-react";

const projects = [
  {
    title: "E-commerce SEO Growth",
    category: "SEO",
    image: "https://images.unsplash.com/photo-1682336869523-2c6859f781cb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaWdpdGFsJTIwbWFya2V0aW5nJTIwd29ya3NwYWNlfGVufDF8fHx8MTc2NjAzMjYwMnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    result: "+420% Organic Traffic",
    description: "Helped a fashion brand increase organic traffic by 420% in 6 months through strategic SEO and keyword optimization.",
  },
  {
    title: "Data-Driven Ad Campaign",
    category: "Advertising",
    image: "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMHN1Y2Nlc3N8ZW58MXx8fHwxNzY1OTUwODUzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    result: "3.2x ROI on Ad Spend",
    description: "Launched a successful Google and Facebook ad campaign generating 5000+ qualified leads with exceptional ROI.",
  },
  {
    title: "Email Marketing Automation",
    category: "Email Marketing",
    image: "https://images.unsplash.com/photo-1553877522-43269d4ea984?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjcmVhdGl2ZSUyMGFnZW5jeXxlbnwxfHx8fDE3NjYwMzgyODZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    result: "68% Open Rate",
    description: "Built automated email sequences that increased engagement and drove $250K in revenue over 3 months.",
  },
  {
    title: "Analytics Implementation",
    category: "Analytics",
    image: "https://images.unsplash.com/photo-1748346918817-0b1b6b2f9bab?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBvZmZpY2UlMjB0ZWFtfGVufDF8fHx8MTc2NjAwMjczNnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    result: "Complete Visibility",
    description: "Set up advanced analytics tracking to provide real-time insights and improve decision-making across all channels.",
  },
];

export function Portfolio() {
  const caseStudies = [
    {
      title: "E-commerce SEO Success",
      category: "SEO Optimization",
      result: "300% increase in organic traffic",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&auto=format&fit=crop",
      gradient: "from-emerald-500 to-teal-600",
    },
    {
      title: "Analytics Dashboard Implementation",
      category: "Website Analytics",
      result: "Real-time insights across 50+ metrics",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&auto=format&fit=crop",
      gradient: "from-teal-500 to-emerald-600",
    },
    {
      title: "Multi-Platform Ad Campaign",
      category: "Digital Advertising",
      result: "450% ROI in first quarter",
      image: "https://images.unsplash.com/photo-1533750349088-cd871a92f312?w=800&auto=format&fit=crop",
      gradient: "from-emerald-600 to-teal-700",
    },
    {
      title: "Email Automation Strategy",
      category: "Email Marketing",
      result: "65% open rate, 28% click-through",
      image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?w=800&auto=format&fit=crop",
      gradient: "from-teal-600 to-emerald-700",
    },
  ];

  return (
    <section id="portfolio" className="py-20 px-4 bg-gradient-to-b from-gray-50 to-white">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <div className="inline-block mb-4 px-5 py-2 bg-gradient-to-r from-emerald-50 to-teal-50 border border-emerald-200 rounded-full text-teal-800 text-sm font-semibold">
            SUCCESS STORIES
          </div>
          <h2 className="mb-4 text-5xl font-bold text-teal-900">Case Studies</h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Real results from real clients
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {caseStudies.map((study, index) => (
            <div key={index} className="group relative bg-white rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
              <div className="relative h-64 overflow-hidden">
                <img
                  src={study.image}
                  alt={study.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className={`absolute inset-0 bg-gradient-to-br ${study.gradient} opacity-60 group-hover:opacity-40 transition-opacity`}></div>
                <div className="absolute top-4 left-4">
                  <span className="px-4 py-2 bg-white/90 backdrop-blur-sm rounded-full text-xs font-bold text-teal-900">
                    {study.category}
                  </span>
                </div>
              </div>
              <div className="p-8">
                <h3 className="mb-3 text-2xl font-bold text-teal-900">{study.title}</h3>
                <div className={`inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r ${study.gradient} rounded-lg text-white font-bold text-sm shadow-lg`}>
                  📈 {study.result}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}