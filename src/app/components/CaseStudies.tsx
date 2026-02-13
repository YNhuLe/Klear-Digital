import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router";

const caseStudies = [
  {
    id: 1,
    title: "Promoga",
    category: "Full-Service Digital Marketing",

    result: "+62% Organic Traffic",
    image:"../images/Promo.jpeg"
    
    ,theme: "blue",
    size: "large", },
  {
    id: 2,
    title: "Happy Planet",
    category: "Social Media",

    result: "150% Engagement ",
    image: "../images/HappyPlanet.jpeg"
    , theme: "green",
    size: "medium",
  },
  {
    id: 3,
    title: "InpiredGo",
    category: "Digital Advertising & Web Analytics",

    result: "3x ROAS",
    image:"../images/InpiredGo.jpeg",
    theme: "dark-grid",
    size: "medium",
  },
  {
    id: 4,
    title: "Bello Water",
    category: "Digital Advertising",

    result: "2.5x ROAS",
    image: "../images/Bello.jpeg",
        theme: "blue-accent",
    size: "small",
  },
  {
    id: 5,
    title: "Purpose CPA",
    category: "Full-Service Digital Marketing",

    result: "58% Qualified Leads",
    image:"../images/TeamApp.jpeg",
        theme: "light",
    size: "medium",
  },
  {
    id: 6,
    title: "Tandem Languages Exchange",
    category: "Digital Advertising & Social Media",
    tagline: "Your downtime is our enemy",
    result: "125% Revenue Growth",

        image:"../images/ChatApp.jpeg",
          theme: "yellow",
    size: "large",
  },
];

 function CaseStudies() {
  return (
    <section id="portfolio" className="py-20 px-4 bg-gradient-to-b from-white to-gray-50">
      <div className="container mx-auto max-w-7xl">
        <div className="text-center mb-16">
          <div className="inline-block mb-4 px-5 py-2 bg-gradient-to-r from-emerald-50 to-teal-50 border border-emerald-200 rounded-full text-teal-800 text-sm font-semibold">
            SUCCESS STORIES
          </div>
          <h2 className="mb-4 text-5xl font-bold text-teal-900">Trusted By Over 25+ Brands</h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Real results from real clients. See how we've helped businesses transform their digital presence.
          </p>
        </div>

        {/* Bento Box Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-12">
  
          <div
        
            className="group md:col-span-2 relative bg-black/50 rounded-3xl overflow-hidden h-[400px] hover:scale-[1.02] transition-all duration-300 "
          >
            <img
              src={caseStudies[0].image}
              alt={caseStudies[0].title}
              className="absolute inset-0 w-full h-full object-cover opacity-50 group-hover:opacity-60 group-hover:scale-105 transition-all duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent"></div>
            <div className="absolute top-6 left-6">
              <span className="px-4 py-1.5 bg-white/10 backdrop-blur-md border border-white/20 rounded-full text-xs font-bold text-white">
                {caseStudies[0].category}
              </span>
            </div>
            <div className="absolute bottom-6 left-6 right-6">
         
              <h3 className="text-3xl font-bold text-white mb-3">{caseStudies[0].title}</h3>
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-500 rounded-lg text-white font-bold text-sm">
                {caseStudies[0].result}
              </div>
            </div>
          </div>

          {/* Medium card - Happy Planet */}
          <div
            className="group relative bg-gradient-to-br from-green-900 to-blue-200 rounded-3xl overflow-hidden h-[400px] hover:scale-[1.02] transition-all duration-300"
          >
               <img
              src={caseStudies[1].image}
              alt={caseStudies[1].title}
              className="absolute inset-0 w-full h-full object-cover opacity-50 group-hover:opacity-60 group-hover:scale-105 transition-all duration-500"
            />
            {/* <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS1vcGFjaXR5PSIwLjEiIHN0cm9rZS13aWR0aD0iMSIvPjwvcGF0dGVybj48L2RlZnM+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0idXJsKCNncmlkKSIvPjwvc3ZnPg==')] opacity-30"></div> */}
            <div className="relative p-6 h-full flex flex-col justify-between">
              <div>
                <span className="px-3 py-1.5 bg-white/20 backdrop-blur-sm rounded-full text-xs font-bold text-white">
                  {caseStudies[1].category}
                </span>
              </div>
              <div>
                <h3 className="text-2xl font-bold text-white mb-2">{caseStudies[1].title}</h3>
                {/* <p className="text-blue-100 text-sm mb-3">{caseStudies[1].tagline}</p> */}
                <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-white rounded-lg text-blue-600 font-bold text-sm">
                  {caseStudies[1].result}
                </div>
              </div>
            </div>
          </div>

          {/* Medium card - Dark grid theme */}
          <div
            className="group relative bg-gray-900 rounded-3xl overflow-hidden h-[400px] hover:scale-[1.02] transition-all duration-300 "
          >
              <img
              src={caseStudies[2].image}
              alt={caseStudies[2].title}
              className="absolute inset-0 w-full h-full object-cover opacity-50 group-hover:opacity-60 group-hover:scale-105 transition-all duration-500"
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="grid grid-cols-12 gap-4 w-full h-full p-8 opacity-20">
                {Array.from({ length: 36 }).map((_, i) => (
                  <div key={i} className="bg-white/10 rounded"></div>
                ))}
              </div>
            </div>
            <div className="relative p-6 h-full flex flex-col justify-between">
              <div>
                <span className="px-3 py-1.5 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full text-xs font-bold text-white">
                  {caseStudies[2].category}
                </span>
              </div>
              <div>
                <h3 className="text-2xl font-bold text-white mb-2">{caseStudies[2].title}</h3>
       
                <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-teal-500 rounded-lg text-white font-bold text-sm">
                  {caseStudies[2].result}
                </div>
              </div>
            </div>
          </div>

          {/* Small card - Blue accent theme */}
          <div
            className="group relative bg-gradient-to-br from-orange-600 to-purple-200 rounded-3xl overflow-hidden h-[300px] hover:scale-[1.02] transition-all duration-300 "
          >
              <img
              src={caseStudies[3].image}
              alt={caseStudies[3].title}
              className="absolute inset-0 w-full h-full object-cover opacity-50 group-hover:opacity-60 group-hover:scale-105 transition-all duration-500"
            />
            <div className="relative p-6 h-full flex flex-col justify-between">
              <div className="flex items-center gap-3 mb-3">
               
                <span className="px-3 py-1.5 bg-white border border-gray-300 rounded-full text-xs font-bold text-gray-900">{caseStudies[3].category}</span>
              </div>
              <div>
                <p className="text-indigo-200 text-sm mb-2">{caseStudies[3].tagline}</p>
                <h3 className="text-2xl font-bold text-white mb-3">{caseStudies[3].title}</h3>
                <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-white/20 backdrop-blur-sm rounded-lg text-white font-bold text-sm">
                  {caseStudies[3].result}
                </div>
              </div>
            </div>
          </div>

          {/* Medium card - Light theme */}
          <div
            className="group relative bg-green-950 rounded-3xl overflow-hidden h-[300px] hover:scale-[1.02] transition-all duration-300 "
          >
            <img
              src={caseStudies[4].image}
              alt={caseStudies[4].title}
              className="absolute inset-0 w-full h-full object-cover opacity-20 group-hover:opacity-30 group-hover:scale-105 transition-all duration-500"
            />
            <div className="relative p-6 h-full flex flex-col justify-between">
              <div>
                <span className="px-3 py-1.5 bg-white border border-gray-300 rounded-full text-xs font-bold text-gray-900">
                  {caseStudies[4].category}
                </span>
              </div>
              <div>
                <h3 className="text-2xl font-bold text-white mb-2">{caseStudies[4].title}</h3>
                <p className="text-gray-600 text-sm mb-3">{caseStudies[4].tagline}</p>
                <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-emerald-500 rounded-lg text-white font-bold text-sm">
                  {caseStudies[4].result}
                </div>
              </div>
            </div>
          </div>

          {/* Large card - Yellow theme */}
          <div
            className="group md:col-span-2 relative bg-yellow-200 rounded-3xl overflow-hidden h-[300px] hover:scale-[1.02] transition-all duration-300"
          >
            <img
              src={caseStudies[5].image}
              alt={caseStudies[5].title}
              className="absolute right-0 top-0 h-full w-full object-cover opacity-80 group-hover:opacity-90 group-hover:scale-105 transition-all duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-teal-800/80 via-teal-400/40 to-transparent"></div>
            <div className="relative p-6 h-full flex flex-col justify-between">
              <div>
                <span className="px-3 py-1.5 bg-black text-yellow-400 rounded-full text-xs font-bold">
                  {caseStudies[5].category}
                </span>
              </div>
              <div>
                {/* <p className="text-yellow-900 text-sm mb-2 font-semibold">{caseStudies[5].tagline}</p> */}
                <h3 className="text-3xl font-bold text-white mb-3">{caseStudies[5].title}</h3>
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-gray-900 rounded-lg text-yellow-400 font-bold text-sm">
                  {caseStudies[5].result}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="text-center mt-12">
          <Link
            to="/case-studies"
            className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-emerald-500 to-teal-600 text-white rounded-xl font-bold hover:shadow-xl hover:scale-105 transition-all"
          >
            View All Case Studies
            <ArrowUpRight className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </section>
  );
}

export default CaseStudies;