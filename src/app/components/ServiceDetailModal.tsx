import { Dialog, DialogContent, DialogHeader, DialogTitle } from "./ui/dialog";
import { Search, TrendingUp, Target, Mail, LayoutGrid, Zap } from "lucide-react";
import { motion } from "motion/react";

const servicesData = [
  {
    id: "seo",
    icon: Search,
    title: "Search Engine Optimization (SEO)",
    tagline: "Dominate Search Rankings & Drive Organic Growth",
    areasOfFocus: "Keyword Research, On-page Optimization, Technical SEO Audit, Link Building, Generative Engine Optimization (GEO).",
    description: "Our comprehensive SEO services help your business rank higher on search engines, attract qualified traffic, and convert visitors into customers. We use data-driven strategies and white-hat techniques to deliver sustainable, long-term results.",
    image:"../images/SEO.jpeg",
    
     gradient: "from-emerald-500 to-teal-600",
    process: [
      { step: "SEO Audit & Analysis" },
      { step: "Keyword Research"},
      { step: "On-Page Optimization"},
      { step: "Technical SEO"},
      { step: "Content Strategy"},
      { step: "Link Building" },
      { step: "Monitoring & Reporting"}
    ],
    deliverables: [
      "Monthly SEO performance reports",
      "Keyword ranking tracking",
      "Technical SEO improvements",
      "Content optimization recommendations",
      "Backlink analysis and acquisition",
      "Competitor analysis"
    ]
  },
  {
    id: "digital-advertising",
    icon: TrendingUp,
    title: "Digital Advertising",
    tagline: "Maximize ROI with Targeted Ad Campaigns",
    areasOfFocus: "Google Search Ads, Google Display Ads, YouTube Ads, Meta Ads, LinkedIn Ads, Conversion Rate Optimization (CRO).",
    description: "Drive immediate results with our data-driven digital advertising services. We create and manage high-performing campaigns across Google Ads, Facebook, Instagram, LinkedIn, and more, ensuring every dollar delivers measurable returns.",
    image:"../images/ADVER.jpeg",
      gradient: "from-teal-500 to-emerald-600",
    process: [
      { step: "Strategy Development" },
      { step: "Campaign Setup"},
      { step: "Audience Targeting"},
      { step: "Launch & Monitor" },
      { step: "A/B Testing" },
      { step: "Optimization"},
      { step: "Reporting" }
    ],
    deliverables: [
      "Multi-channel campaign management",
      "Custom ad creative and copywriting",
      "Advanced audience segmentation",
      "Conversion tracking setup",
      "Weekly performance reports",
      "Monthly strategy sessions"
    ]
  },
  {
    id: "content-marketing",
    icon: Target,
    title: "Content Marketing",
    tagline: "Engage, Educate & Convert with Compelling Content",
    areasOfFocus: "Content Creation through User Generated Content (UGC), Social Media Management (SMM).",
    description: "Transform your brand into a trusted authority with strategic content marketing. We create valuable, engaging content that attracts your target audience, builds trust, and drives conversions across all channels.",
    image: "../images/SOCIALMEDIA.jpeg",
    
    
     gradient: "from-emerald-600 to-teal-700",
    process: [
      { step: "Content Strategy" },
      { step: "Audience Research"},
      { step: "Content Calendar"},
      { step: "Content Creation" },
      { step: "SEO Optimization" },
      { step: "Distribution"},
      { step: "Performance Analysis" }
    ],
    deliverables: [
      "Short-form video content",
      "Social media content calendar",
      "Email newsletters",
      "Infographics and visual content",
      "Video scripts and content",
      "Content performance reports"
    ]
  },
  {
    id: "email-marketing",
    icon: Mail,
    title: "Email Marketing",
    tagline: "Build Relationships & Drive Revenue Through Email",
    areasOfFocus: "Campaign Management, List Management, Automations, Technology Integrations, A/B Testing.",
    description: "Leverage the power of email marketing to nurture leads, engage customers, and drive sales. Our strategic email campaigns deliver personalized messages that resonate with your audience and generate impressive ROI.",
    image:
    "../images/EMAIL.jpeg",
    gradient: "from-teal-600 to-emerald-700",
    process: [
      { step: "Email Strategy"},
      { step: "List Building & Segmentation" },
      { step: "Template Design"},
      { step: "Content Creation"},
      { step: "Automation Setup" },
      { step: "A/B Testing"},
      { step: "Analytics & Optimization" }
    ],
    deliverables: [
      "Email marketing strategy document",
      "Custom email templates",
      "Automated email sequences",
      "Monthly email campaigns",
      "List segmentation and management",
      "Performance reports and insights"
    ]
  },
  {
    id: "web-development-analytics",
    icon: LayoutGrid,
    title: "Website Development and Analytics",
    tagline: "Build Fast, Beautiful & Converting Websites",
    areasOfFocus: "Front-end, Back-end, UX and UI Design, Web Maintenance and Hosting, Tag Management, Conversion Tracking, Funnel Optimization.",
    description: "Create powerful, user-friendly websites that drive results. Our web development services combine stunning design with robust functionality, while our analytics ensure you understand user behavior and make data-driven decisions.",
    image:"../images/WEBDEV.jpeg",
       gradient: "from-emerald-500 to-teal-600",
    process: [
      { step: "Discovery & Planning" },
      { step: "Design & Prototyping" },
      { step: "Development"},
      { step: "Analytics Setup"},
      { step: "Testing & QA", },
      { step: "Launch", },
      { step: "Monitoring & Support" }
    ],
    deliverables: [
      "Custom website design",
      "Responsive mobile development",
      "Content management system",
      "Google Analytics 4 setup",
      "Tag Manager configuration",
      "Conversion tracking implementation",
      "Monthly analytics reports"
    ]
  }
];

interface ServiceDetailModalProps {
  serviceId: string | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function ServiceDetailModal({ serviceId, open, onOpenChange }: ServiceDetailModalProps) {
  const service = servicesData.find(s => s.id === serviceId);
  
  if (!service) return null;

  const Icon = service.icon;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto p-0">
        {/* Header Section with Image */}
        <div className={`bg-gradient-to-br ${service.gradient} text-white pt-8 px-6 pb-6`}>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
              <Icon className="w-6 h-6 text-white" />
            </div>
            <div className="px-4 py-1.5 bg-white/20 backdrop-blur-sm rounded-full">
              <span className="text-sm font-semibold">{service.title}</span>
            </div>
          </div>
          
          <h2 className="text-3xl md:text-4xl font-bold mb-4 leading-tight">
            {service.tagline}
          </h2>
          
          <p className="text-white/90 text-base leading-relaxed mb-6">
            {service.description}
          </p>

          {/* Service Image */}
          <div className="rounded-2xl overflow-hidden shadow-2xl">
            <img 
              src={service.image}
              alt={service.title}
              className="w-full h-64 object-cover"
            />
          </div>
        </div>

        {/* Content Section */}
        <div className="px-6 py-8 space-y-8">
          {/* Process Section */}
          <div>
            <h3 className="text-2xl font-bold text-teal-900 mb-6">Our Process</h3>
            <div className="grid md:grid-cols-2 gap-4">
              {service.process.map((item, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: idx * 0.05 }}
                  className="bg-gradient-to-br from-gray-50 to-white p-5 rounded-xl border-2 border-gray-100 hover:border-teal-200 transition-all"
                >
                  <div className="flex items-start gap-3">
                    <div className={`w-10 h-10 bg-gradient-to-r ${service.gradient} rounded-lg flex items-center justify-center text-white font-bold text-sm flex-shrink-0`}>
                      {idx + 1}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-bold text-teal-900 mb-1 text-sm md:text-base">{item.step}</h4>
                      {/* <p className="text-gray-600 text-xs md:text-sm leading-relaxed">{item.description}</p> */}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Deliverables Section */}
          <div className={`bg-gradient-to-br ${service.gradient} p-6 md:p-8 rounded-2xl text-white`}>
            <h3 className="text-2xl font-bold mb-4">What You'll Receive</h3>
            <div className="grid md:grid-cols-2 gap-3">
              {service.deliverables.map((deliverable, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: idx * 0.05 }}
                  className="flex items-center gap-3"
                >
                  <Zap className="w-5 h-5 flex-shrink-0" />
                  <span className="text-sm md:text-base leading-relaxed">{deliverable}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

export { servicesData };
