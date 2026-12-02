import { Facebook, Twitter, Instagram, Linkedin, Youtube, Mail } from "lucide-react";

export function Footer() {
  const services = ["Search Engine Optimization (SEO)","Digital Advertising", "Content Marketing", "Email Marketing","Website Development and Analytics"];
  const company = ["About Us",  "Contact"];
const date = new Date().getFullYear();
  return (
    <footer className="bg-gradient-to-br from-teal-900 via-emerald-900 to-teal-900 text-white py-16 px-4 relative overflow-hidden">
      <div className="absolute top-10 left-10">
        {/* <img 
          // src="../public/images/V2-WHITE.png" 
          alt="klear-logo" 
          className="w-20 h-20"
        /> */}
      </div>
      <div className="container mx-auto relative z-10">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          <div className="">
            <img 
            loading="lazy"
              src="/images/klear-footer.png" 
              alt="Klear Digital" 
                    className="h-20"
            />
            <p className="text-teal-200 leading-relaxed mt-6">
              Growth Marketing That Works For Startups.
            </p>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-6">Services</h4>
            <ul className="space-y-3">
              {services.map((service, index) => (
                <li key={index}>
                  <a href="#" className="text-teal-200 hover:text-emerald-300 transition-colors">
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-6">Company</h4>
            <ul className="space-y-3">
              {company.map((item, index) => (
                <li key={index}>
                  <a href="#" className="text-teal-200 hover:text-emerald-300 transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-6">Connect</h4>
            <div className="flex gap-3">
              {/* <a href="https://www.linkedin.com/in/nichosonnguyen/" className="w-12 h-12 bg-white/10 backdrop-blur-sm rounded-xl flex items-center justify-center hover:bg-emerald-500 transition-all hover:scale-110">
                <Linkedin className="h-6 w-6" />
              </a> */}
              {/* <a href="#" className="w-12 h-12 bg-white/10 backdrop-blur-sm rounded-xl flex items-center justify-center hover:bg-emerald-500 transition-all hover:scale-110">
                <Twitter className="h-6 w-6" />
              </a> */}
              <a href="mailto:nic@kleardigital.co" className="w-12 h-12 bg-white/10 backdrop-blur-sm rounded-xl flex items-center justify-center hover:bg-emerald-500 transition-all hover:scale-110">
                <Mail className="h-6 w-6" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-teal-800/50 pt-8 text-center text-teal-300">
          <p>© {date} Klear Digital. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}