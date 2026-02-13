import  Header  from "../app/components/Header";
import { Footer } from "../app/components/Footer";
import { Link } from "react-router-dom";
import { useState } from "react";
import { 
  ArrowLeft, 
  Search, 
  TrendingUp, 
  Target, 
  Mail, 
  LayoutGrid,
  Zap,
  ArrowRight
} from "lucide-react";
import { motion } from "motion/react";
import { ServiceDetailModal, servicesData } from "../app/components/ServiceDetailModal";
import { Contact } from "../app/components/Contact";

const services = servicesData.map(service => ({
  ...service,
  image: service.id === "seo" 
    ? "https://images.unsplash.com/photo-1551288049-bebda4e38f71?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyfHxzZW8lMjBhbmFseXRpY3MlMjBkYXNoYm9hcmR8ZW58MXx8fHwxNzM5Mzk5NzM0fDA&ixlib=rb-4.1.0&q=80&w=1080"
    : service.id === "digital-advertising"
    ? "https://images.unsplash.com/photo-1460925895917-afdab827c52f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw1fHxkaWdpdGFsJTIwYWQlMjBjYW1wYWlnbnxlbnwxfHx8fDE3Mzk0MDAyNjB8MA&ixlib=rb-4.1.0&q=80&w=1080"
    : service.id === "content-marketing"
    ? "https://images.unsplash.com/photo-1552664730-d307ca884978?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw2fHxjb250ZW50JTIwY3JlYXRpb258ZW58MXx8fHwxNzM5NDAwMzA4fDA&ixlib=rb-4.1.0&q=80&w=1080"
    : service.id === "email-marketing"
    ? "https://images.unsplash.com/photo-1563986768609-322da13575f3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbWFpbCUyMG1hcmtldGluZ3xlbnwxfHx8fDE3Mzk0MDAzNDN8MA&ixlib=rb-4.1.0&q=80&w=1080"
    : "https://images.unsplash.com/photo-1498050108023-c5249f4df085?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWIlMjBkZXZlbG9wbWVudHxlbnwxfHx8fDE3Mzk0MDAzNzh8MA&ixlib=rb-4.1.0&q=80&w=1080"
}));

 function ServicesPage() {
  const [selectedServiceId, setSelectedServiceId] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleServiceClick = (serviceId: string) => {
    setSelectedServiceId(serviceId);
    setIsModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-white">
      {/* <Header />
 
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
              <span className="text-mint-200 font-bold text-sm tracking-wide">OUR SERVICES</span>
            </div> 
              <div className="inline-block mb-4 px-5 py-2 bg-emerald-400/20 backdrop-blur-sm border border-emerald-400/30 rounded-full text-emerald-300 text-sm font-semibold">
OUR SERVICES
          </div>
            <h1 className="text-6xl md:text-7xl font-bold text-white mb-6 leading-tight">
              Digital Marketing Services That Drive Results
            </h1>
            <p className="text-xl text-mint-100 max-w-3xl mx-auto leading-relaxed text-white/60 ">
              From SEO to web development, we offer comprehensive digital marketing solutions designed to help your business grow, engage customers, and maximize ROI.
            </p>
          </motion.div>
        </div>
      </section> */}

      {/* Services Grid */}
      <section className="py-20 px-4 bg-gradient-to-b from-gray-50 to-white">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-teal-900 mb-4">
              Explore Our Services
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Click on any service to learn more about our process and what you'll receive
            </p>
          </div>

          {/* Service Cards Grid - 2x2 + 1 centered */}
          <div className="grid md:grid-cols-2 gap-6 mb-6">
            {services.slice(0, 4).map((service, index) => {
              const Icon = service.icon;
              return (
                <motion.button
                  key={service.id}
                  onClick={() => handleServiceClick(service.id)}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="group bg-white rounded-2xl p-8 shadow-md border border-gray-200 hover:border-teal-300 hover:shadow-xl transition-all text-left w-full cursor-pointer"
                >
                  <div className="w-12 h-12 bg-gradient-to-r from-emerald-500 to-teal-600 rounded-xl flex items-center justify-center mb-4">
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-teal-900 mb-3">
                    {service.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    <span className="font-semibold">Areas of focus:</span> {service.areasOfFocus}
                  </p>

                    <div className="flex items-center gap-2 text-teal-600 font-semibold text-sm group-hover:gap-3 transition-all group-hover:text-teal-800 mt-4">
                  <p className=" group-hover:text-teal-800 transition-colors">Learn More</p>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
                </motion.button>
              );
            })}
          </div>

          {/* Fifth service centered */}
          <div className="flex justify-center">
            <motion.button
              onClick={() => handleServiceClick(services[4].id)}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.4 }}
              className="group bg-white rounded-2xl p-8 shadow-md border border-gray-200 hover:border-teal-300 hover:shadow-xl transition-all text-left w-full md:w-[calc(50%-12px)] cursor-pointer"
            >
              <div className="w-12 h-12 bg-gradient-to-r from-emerald-500 to-teal-600 rounded-xl flex items-center justify-center mb-4">
                <LayoutGrid className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-bold text-teal-900 mb-3">
                {services[4].title}
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                <span className="font-semibold">Areas of focus:</span> {services[4].areasOfFocus}
              </p>
               <div className="flex items-center gap-2 text-teal-600 font-semibold text-sm group-hover:gap-3 transition-all group-hover:text-teal-800 mt-4">
                  <p className=" group-hover:text-teal-800 transition-colors">Learn More</p>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
            </motion.button>
          </div>
        </div>
      </section>

      {/* Detailed Service Sections */}
      {/* {services.map((service, index) => {
        const Icon = service.icon;
        return (
          <section 
            key={service.id}
            id={service.id}
            className={`py-20 px-4 ${index % 2 === 0 ? 'bg-white' : 'bg-gradient-to-b from-gray-50 to-white'}`}
          >
            <div className="container mx-auto max-w-7xl">
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
            
                <div className="text-center mb-12">
                  <div className={`inline-flex items-center gap-3 mb-6 px-6 py-3 bg-gradient-to-r ${service.gradient} text-white rounded-full`}>
                    <Icon className="w-6 h-6" />
                    <span className="font-bold">{service.title}</span>
                  </div>
                  <h2 className="text-4xl md:text-5xl font-bold text-teal-900 mb-6">
                    {service.tagline}
                  </h2>
                  <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
                    {service.description}
                  </p>
                </div>

    
                <div className="mb-12 rounded-3xl overflow-hidden shadow-2xl">
                  <img 
                    src={service.image}
                    alt={service.title}
                    className="w-full h-96 object-cover"
                  />
                </div>

          
                <div className="mb-12">
                  <h3 className="text-3xl font-bold text-teal-900 mb-8 text-center">
                    Our Process
                  </h3>
                  <div className="grid md:grid-cols-2 gap-6">
                    {service.process.map((item, idx) => (
                      <motion.div
                        key={idx}
                        initial={{ opacity: 0, x: idx % 2 === 0 ? -20 : 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.4, delay: idx * 0.1 }}
                        className="relative bg-white p-6 rounded-2xl shadow-lg border-2 border-gray-100 hover:border-teal-200 transition-all group"
                      >
                        <div className="flex items-start gap-4">
                          <div className={`w-12 h-12 bg-gradient-to-r ${service.gradient} rounded-xl flex items-center justify-center text-white font-bold text-lg flex-shrink-0`}>
                            {idx + 1}
                          </div>
                          <div>
                            <h4 className="text-xl font-bold text-teal-900 mb-2">{item.step}</h4>
                            <p className="text-gray-600 leading-relaxed">{item.description}</p>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>

           
                <div className={`mb-12 bg-gradient-to-br ${service.gradient} p-8 md:p-12 rounded-3xl text-white`}>
                  <h3 className="text-3xl font-bold mb-6">What You'll Receive</h3>
                  <div className="grid md:grid-cols-2 gap-4">
                    {service.deliverables.map((deliverable, idx) => (
                      <div key={idx} className="flex items-center gap-3">
                        <Zap className="w-5 h-5 flex-shrink-0" />
                        <span className="leading-relaxed">{deliverable}</span>
                      </div>
                    ))}
                  </div>
                </div>

          
                {index < services.length - 1 && (
                  <div className="mt-20 h-px bg-gradient-to-r from-transparent via-gray-300 to-transparent"></div>
                )}
              </motion.div>
            </div>
          </section>
        );
      })}

  
      <section className="py-20 px-4 bg-gradient-to-br from-teal-900 via-emerald-800 to-teal-800 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS1vcGFjaXR5PSIwLjA1IiBzdHJva2Utd2lkdGg9IjEiLz48L3BhdHRlcm4+PC9kZWZzPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjZ3JpZCkiLz48L3N2Zz4=')] opacity-40"></div>
        
        <div className="container mx-auto text-center relative z-10 max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Ready to Transform Your Digital Presence?
            </h2>
            <p className="text-xl text-mint-100 mb-8 leading-relaxed">
              Let's discuss which services are right for your business. Schedule a free consultation with our team today.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/#contact"
                className="px-8 py-4 bg-white text-teal-900 rounded-xl font-bold hover:shadow-2xl hover:scale-105 transition-all inline-flex items-center justify-center gap-2"
              >
                Get Your Free Consultation
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                to="/case-studies"
                className="px-8 py-4 bg-white/10 backdrop-blur-md text-white rounded-xl font-bold border-2 border-white/30 hover:bg-white/20 transition-all inline-flex items-center justify-center gap-2"
              >
                View Success Stories
              </Link>
            </div>
          </motion.div>
        </div>
      </section> */}

      {/* <Contact />

      <Footer /> */}
      <ServiceDetailModal 
        serviceId={selectedServiceId}
        open={isModalOpen} 
        onOpenChange={setIsModalOpen}
      />
    </div>
  );
}
export default ServicesPage;