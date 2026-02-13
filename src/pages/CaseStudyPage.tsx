import  Header  from "../app/components/Header";
import { Footer } from "../app/components/Footer";
import { Link } from "react-router";
import { ArrowLeft, TrendingUp, Users, DollarSign, Target, CheckCircle2, Quote } from "lucide-react";
import { Badge } from "../app/components/ui/badge";
import { motion } from "motion/react";
import { Contact } from "../app/components/Contact";

const caseStudies = [
  {
    id: 1,
    title: "Platform Development for Yoga Tech Start-Up",
    category: "Website Development and Analytics",
    client: "Promoga",
    industry: "Community Marketplace",

    heroImage: "../images/Promo.jpeg"
    
    ,
    gradient: "from-emerald-500 to-teal-600",
    challenge: "Promoga needed a modern, conversion‑focused website that could support its expanding service offerings. The previous site lacked clear user pathways, consistent branding, and reliable analytics. Without accurate tracking, the team had limited visibility into user behavior or marketing ROI.",
    solution: 
    "Klear Digital redesigned Promoga’s website from the ground up, implementing a streamlined site architecture, mobile‑first layouts, and clear conversion funnels. A full analytics and tracking framework was deployed, including event tracking, form attribution, and performance dashboards. This gave Promoga the clarity needed to make informed, data‑driven decisions.",
     metrics: [
      { label: "Organic Traffic Increase", value: "+62%", icon: TrendingUp },
      { label: "First Page Rankings", value: "25 keywords", icon: Target },
      { label: "Revenue from Organic", value: "+38%", icon: DollarSign },
      { label: "Domain Authority", value: "+20 points", icon: CheckCircle2 },
    ],
    results: [
      "62% increase in organic traffic within four months",
      "33% reduction in CPA after implementing new funnels and tracking",

      "47% increase in qualified leads driven by improved UX and data clarity",
  
    ],
    testimonial: {
      quote: "I came with just an idea and Nic and his team really has the vision. The Klear Digital team transformed our digital presence. The new site is beautiful, functional, and finally gives us the data clarity we were missing.",
      author: "Ravi",
      role: "Founder",
    }
  },
  {
    id: 2,
    title: "Lead Generation for SMB Grant Program",
    category: "Digital Advertising",
    client: "Purpose CPA",
    industry: "Accounnting/Finance",

    heroImage: "../images/TeamApp.jpeg",
    gradient: "from-teal-500 to-emerald-600",
    challenge: 
    
    "Purpose CPA needed to reach small and medium‑sized businesses eligible for a government recovery grant. Previous campaigns weren’t generating enough qualified leads, and the cost per acquisition was too high to scale effectively.",
    solution: 
    "Klear Digital developed a targeted Google Ads strategy centered on high‑intent search terms and remarketing display ads. Custom audiences were built to reach business owners actively seeking financial support. Ad creative was optimized for clarity and trust, and conversion tracking was implemented to measure lead quality rather than clicks alone.",
    
     metrics: [
      { label: "Return on Ad Spend", value: "+63%", icon: DollarSign },
      { label: "Cost Per Acquisition", value: "-46%", icon: TrendingUp },
      { label: "Qualified Leads", value: "+58%", icon: Users },
      { label: "Conversion Rate", value: "+34%", icon: Target },
    ],
    results: [
      "46% decrease in CPA across search and remarketing campaigns",
      "58% increase in qualified leads from high‑intent audiences",
      "63% improvement in ROAS through optimized targeting and messaging",
 
    ],
    testimonial: {
      quote:"Nic is seriously my go-to guy. His team helped us reach the right businesses at the right time. The campaign delivered more qualified leads than expected and at a cost we could sustain.",
      
       author: "Matthew",
      role: "Co-Founder",
    }
  },
  {
    id: 3,
    title: "App Downloads for Language Learning Community",
    category: "Digital Advertising",
    client: "Tandem Language Exchange",
    industry: "Education/E-learning",
    heroImage: "../images/ChatApp.jpeg",
     gradient: "from-emerald-600 to-teal-700",
    challenge:
   "Tandem wanted to capitalize on the New Year surge in self‑improvement goals. The challenge was standing out in a crowded app marketplace and driving cost‑efficient downloads from users genuinely interested in language learning.", 
     solution: 
     "Klear Digital built a multi‑channel acquisition strategy using high‑intent search ads, seasonal creative, and segmented audiences based on user motivation (travel, career growth, personal development). Campaigns were optimized daily to reduce CPA while increasing the quality of app users.",
     metrics: [
      { label: "Return on Ad Spend", value: "+49%", icon: TrendingUp },
      { label: "Cost Per Acquisition", value: "-38%", icon: Target },
      { label: "Conversion Rate", value: "+31%", icon: TrendingUp },
      { label: "Subscriber Growth", value: "+52%", icon: Users },
    ],
    results: [
      "38% decrease in CPA during the New Year promotional period",
      "52% increase in qualified app users driven by segmented targeting",
      "31% lift in conversion rate across acquisition channels",

    ],
    testimonial: {
      quote:
      "“Nic and the Klear Digital team really understood our audience deeply. The campaign delivered high‑quality downloads at a cost that allowed us to scale during our busiest season.”",
       author: "Rodolphe",
      role: "Head of Marketing",
    }
  },
];

 function CaseStudyPage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      {/* Hero Section */}
      <section className="pt-32 pb-16 px-4 bg-gradient-to-br from-teal-900 via-emerald-800 to-teal-800 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS1vcGFjaXR5PSIwLjA1IiBzdHJva2Utd2lkdGg9IjEiLz48L3BhdHRlcm4+PC9kZWZzPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjZ3JpZCkiLz48L3N2Zz4=')] opacity-40"></div>
        
        <div className="container mx-auto relative z-10">
          <Link 
            to="/"
            className="inline-flex items-center gap-2 text-mint-100 hover:text-white transition-colors mb-8 group"
          >
            <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform text-white/60 group-hover:text-white" />
            <span className="font-semibold text-white/60 group-hover:text-white">Back to Home</span>
          </Link>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-4xl mx-auto"
          >
            {/* <div className="inline-block mb-6 px-6 py-3 bg-white/10 backdrop-blur-md border border-white/20 rounded-full">
              <span className="text-mint-200 font-bold text-sm tracking-wide">SUCCESS STORIES</span>
            </div> */}
              <div className="inline-block mb-4 px-5 py-2 bg-emerald-400/20 backdrop-blur-sm border border-emerald-400/30 rounded-full text-emerald-300 text-sm font-semibold">
            SUCCESS STORIES
          </div>
            <h1 className="text-6xl md:text-7xl font-bold text-white mb-6 leading-tight">
              Case Studies
            </h1>
            <p className="text-xl text-mint-100 max-w-2xl mx-auto leading-relaxed text-white/60">
              Real results from real clients. See how we've helped businesses transform their digital presence and achieve remarkable growth.
            </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mt-8">
     
              <div className="flex flex-wrap gap-3 justify-center">
                {caseStudies.map((study) => (
                  <a
                    key={study.id}
                    href={`#-${study.id}`}
                    className="px-5 py-2.5 bg-white/10 backdrop-blur-md text-white rounded-xl font-semibold border border-white/20 hover:bg-white hover:text-teal-900 transition-all hover:scale-105 text-sm"
                  >
                    {study.category}
                  </a>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Case Studies */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-7xl">
          <div className="space-y-32">
            {caseStudies.map((study, index) => (
              <motion.div
                key={study.id}
                   id={`-${study.id}`}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="relative"
              >
                {/* Header */}
                <div className="mb-12">
                  <Badge className={`bg-gradient-to-r ${study.gradient} text-white border-0 px-4 py-2 text-sm font-bold mb-4`}>
                    {study.category}
                  </Badge>
                  <h2 className="text-4xl md:text-5xl font-bold text-teal-900 mb-4">
                    {study.title}
                  </h2>
                  <div className="flex flex-wrap gap-6 text-gray-600">
                    <div>
                      <span className="font-semibold text-teal-800">Client:</span> {study.client}
                    </div>
                    <div>
                      <span className="font-semibold text-teal-800">Industry:</span> {study.industry}
                    </div>
                
                  </div>
                </div>

                {/* Hero Image */}
                <div className="relative rounded-3xl overflow-hidden shadow-2xl mb-12 group">
                  <img 
                    src={study.heroImage}
                    alt={study.title}
                    className="w-full h-96 md:h-[500px] object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className={`absolute inset-0 bg-gradient-to-br ${study.gradient} opacity-30 group-hover:opacity-20 transition-opacity`}></div>
                </div>

                {/* Challenge & Solution */}
                <div className="grid md:grid-cols-2 gap-8 mb-12">
                  <div className="bg-gradient-to-br from-red-50 to-orange-50 p-8 rounded-2xl border-2 border-red-100">
                    <h3 className="text-2xl font-bold text-red-900 mb-4 flex items-center gap-3">
                      <span className="w-12 h-12 bg-red-500 text-white rounded-xl flex items-center justify-center text-2xl">⚠️</span>
                      The Challenge
                    </h3>
                    <p className="text-gray-700 leading-relaxed">
                      {study.challenge}
                    </p>
                  </div>
                  
                  <div className="bg-gradient-to-br from-emerald-50 to-teal-50 p-8 rounded-2xl border-2 border-emerald-200">
                    <h3 className="text-2xl font-bold text-teal-900 mb-4 flex items-center gap-3">
                      <span className="w-12 h-12 bg-gradient-to-r from-emerald-500 to-teal-600 text-white rounded-xl flex items-center justify-center text-2xl">💡</span>
                      Our Solution
                    </h3>
                    <p className="text-gray-700 leading-relaxed">
                      {study.solution}
                    </p>
                  </div>
                </div>

                {/* Metrics Grid */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
                  {study.metrics.map((metric, idx) => {
                    const Icon = metric.icon;
                    return (
                      <motion.div
                        key={idx}
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.4, delay: idx * 0.1 }}
                        className="bg-white p-6 rounded-2xl shadow-lg border-2 border-gray-100 hover:border-teal-200 hover:shadow-xl transition-all group"
                      >
                        <div className={`w-12 h-12 bg-gradient-to-r ${study.gradient} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                          <Icon className="w-6 h-6 text-white" />
                        </div>
                        <div className={`text-3xl font-bold bg-gradient-to-r ${study.gradient} bg-clip-text text-transparent mb-2`}>
                          {metric.value}
                        </div>
                        <div className="text-sm text-gray-600 font-medium">
                          {metric.label}
                        </div>
                      </motion.div>
                    );
                  })}
                </div>

                {/* Results */}
                <div className="bg-gradient-to-br from-gray-50 to-gray-100 p-8 md:p-12 rounded-2xl mb-12">
                  <h3 className="text-3xl font-bold text-teal-900 mb-6">Key Results</h3>
                  <div className="grid md:grid-cols-2 gap-4">
                    {study.results.map((result, idx) => (
                      <div key={idx} className="flex items-start gap-3">
                        <CheckCircle2 className="w-6 h-6 text-emerald-600 flex-shrink-0 mt-0.5" />
                        <span className="text-gray-700 leading-relaxed">{result}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Images Gallery */}
                {/* <div className="grid md:grid-cols-2 gap-6 mb-12">
                  {study.images.map((image, idx) => (
                    <div key={idx} className="rounded-2xl overflow-hidden shadow-xl">
                      <img 
                        src={image}
                        alt={`${study.title} - Image ${idx + 1}`}
                        className="w-full h-64 object-cover hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                  ))}
                </div> */}

                {/* Testimonial */}
                <div className={`relative bg-gradient-to-br ${study.gradient} p-8 md:p-12 rounded-3xl text-white overflow-hidden`}>
                  <div className="absolute top-0 right-0 text-white/10 text-[200px] leading-none font-bold">
                    "
                  </div>
                  <div className="relative z-10">
                    <Quote className="w-12 h-12 mb-6 opacity-80" />
                    <blockquote className="text-xl md:text-2xl mb-6 leading-relaxed font-medium">
                      "{study.testimonial.quote}"
                    </blockquote>
                    <div className="flex items-center gap-4">
                      <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-2xl font-bold">
                        {study.testimonial.author.charAt(0)}
                      </div>
                      <div>
                        <div className="font-bold text-lg">{study.testimonial.author}</div>
                        <div className="text-mint-100">{study.testimonial.role}</div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Divider */}
                {index < caseStudies.length - 1 && (
                  <div className="mt-32 h-px bg-gradient-to-r from-transparent via-gray-300 to-transparent"></div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Contact />

      {/* CTA Section */}
      {/* <section className="py-20 px-4 bg-gradient-to-br from-teal-900 via-emerald-800 to-teal-800 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS1vcGFjaXR5PSIwLjA1IiBzdHJva2Utd2lkdGg9IjEiLz48L3BhdHRlcm4+PC9kZWZzPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjZ3JpZCkiLz48L3N2Zz4=')] opacity-40"></div>
        
        <div className="container mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Ready to Write Your Success Story?
            </h2>
            <p className="text-xl text-mint-100 mb-8 max-w-2xl mx-auto">
              Let's discuss how we can help you achieve similar results and grow your business.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/#contact"
                className="px-8 py-4 bg-white text-teal-900 rounded-xl font-bold hover:shadow-2xl hover:scale-105 transition-all inline-flex items-center justify-center gap-2"
              >
                Get Started Today
                <ArrowLeft className="w-5 h-5 rotate-180" />
              </Link>
              <Link
                to="/"
                className="px-8 py-4 bg-white/10 backdrop-blur-md text-white rounded-xl font-bold border-2 border-white/30 hover:bg-white/20 transition-all inline-flex items-center justify-center gap-2"
              >
                Back to Home
              </Link>
            </div>
          </motion.div>
        </div>
      </section> */}

      <Footer />
    </div>
  );
}

export default CaseStudyPage;