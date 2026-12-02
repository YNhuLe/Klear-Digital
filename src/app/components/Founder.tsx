import { Linkedin, Mail, Quote } from "lucide-react";

export function Founder() {
  return (
    <section className="py-20 px-4 bg-gradient-to-b from-white to-gray-50">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <div className="inline-block mb-4 px-5 py-2 bg-gradient-to-r from-emerald-50 to-teal-50 border border-emerald-200 rounded-full text-teal-800 text-sm font-semibold">
            LEADERSHIP
          </div>
          <h2 className="mb-4 text-5xl font-bold text-teal-900">Meet Our Founder</h2>
        </div>

        <div className="bg-white rounded-3xl overflow-hidden shadow-2xl border-2 border-gray-100">
          <div className="grid md:grid-cols-5 gap-0">
            <div className="md:col-span-2 relative h-full min-h-[500px]">
              {/* <img
              src="/images/founder-klear.jpeg"
                 alt="Founder"
                className="w-full h-full object-cover"
              /> */}
              <div className="absolute inset-0 bg-gradient-to-t from-teal-900/80 via-transparent to-transparent"></div>
              <div className="absolute bottom-8 left-8 text-white">
                <h3 className="text-3xl font-bold mb-2">Nichoson Nguyen</h3>
                <p className="text-emerald-300 font-semibold text-lg">Founder & CEO</p>
              </div>
            </div>

            <div className="md:col-span-3 p-12 flex flex-col justify-center bg-gradient-to-br from-white to-gray-50">
              <div className="mb-8">
                <div className="w-16 h-16 bg-gradient-to-br from-emerald-400 to-teal-600 rounded-2xl flex items-center justify-center mb-6 shadow-lg">
                  <Quote className="h-8 w-8 text-white" />
                </div>
                <p className="text-gray-800 text-xl font-medium mb-6 leading-relaxed">
                  “After 10+ years in the industry and educating over 400 students in marketing, I founded Klear Digital with a simple mission: to help businesses cut through the noise and achieve a clear path to growth in the digital space.” </p>
                <p className="text-gray-600 mb-4 leading-relaxed">
               Building Klear Digital came from my passion for helping others achieve their ‘a-ha’ moments with marketing. My work to-date has supported hundreds of customers and students globally in finding their voice, showing up with purpose and turning digital channels into meaningful, measurable impact.   </p>
              </div>

              <div className="flex gap-3 mb-8">
                {/* <a 
                  href="#" 
                  className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-xl flex items-center justify-center text-white hover:shadow-lg hover:scale-110 transition-all"
                >
                  <a href="https://www.linkedin.com/in/nichosonnguyen/" target="_blank" rel="noopener noreferrer">
                  <Linkedin className="h-6 w-6"  />
                  </a>
                </a> */}
                <a 
                  href="#" 
                  className="w-12 h-12 bg-gradient-to-br from-teal-500 to-emerald-600 rounded-xl flex items-center justify-center text-white hover:shadow-lg hover:scale-110 transition-all"
                >
                  <a href="mailto:nic@kleardigital.co" target="_blank" rel="noopener noreferrer" >
                  <Mail className="h-6 w-6" /> </a>
                </a>
              </div>

              {/* <div className="grid grid-cols-3 gap-6">
                <div className="text-center p-4 bg-white rounded-xl border-2 border-emerald-100">
                  <div className="font-bold text-3xl bg-gradient-to-r from-emerald-600 to-teal-700 bg-clip-text text-transparent">15+</div>
                  <div className="text-xs text-gray-600 font-semibold mt-1">Years</div>
                </div>
                <div className="text-center p-4 bg-white rounded-xl border-2 border-teal-100">
                  <div className="font-bold text-3xl bg-gradient-to-r from-teal-600 to-emerald-700 bg-clip-text text-transparent">500+</div>
                  <div className="text-xs text-gray-600 font-semibold mt-1">Clients</div>
                </div>
                <div className="text-center p-4 bg-white rounded-xl border-2 border-emerald-100">
                  <div className="font-bold text-3xl bg-gradient-to-r from-emerald-700 to-teal-800 bg-clip-text text-transparent">$50M+</div>
                  <div className="text-xs text-gray-600 font-semibold mt-1">Revenue</div>
                </div>
              </div> */}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}