import { Users, Award, TrendingUp } from "lucide-react";

export function About() {
  const stats = [
    { icon: Users, value: "10+ years ", label: "Industry Experience", gradient: "from-emerald-500 to-teal-600" },
    { icon: Award, value: "5+ years ", label: "Marketing Educator ", gradient: "from-teal-500 to-emerald-600" },
    { icon: TrendingUp, value: "25+  ", label: "Impacted Clients", gradient: "from-emerald-600 to-teal-700" },
  ];

  return (
    <section id="about" className="py-20 px-4 bg-gradient-to-br from-teal-900 to-emerald-900 text-white relative overflow-hidden">
      {/* <div className="absolute top-0 right-0 opacity-10">
        <img 
          src="figma:asset/eb870c87fd8d5505b0ffe04195f4fd611a91f3b7.png" 
          alt="" 
          className="w-96 h-96"
        />
      </div> */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_30%,rgba(16,185,129,0.15),transparent_50%)]"></div>
      <div className="container mx-auto max-w-5xl relative z-10">
        <div className="text-center mb-16">
          <div className="inline-block mb-4 px-5 py-2 bg-emerald-400/20 backdrop-blur-sm border border-emerald-400/30 rounded-full text-emerald-300 text-sm font-semibold">
            ABOUT US
          </div>
          <h2 className="mb-4 text-5xl font-bold">Making Marketing Klear</h2>
          <p className="text-teal-100 text-lg max-w-3xl mx-auto leading-relaxed">
          We make digital marketing clear for your business. We strive to make it easier for you by helping you resonate with your audience to grow your business through our key services at Klear Digital.     </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {stats.map((stat, index) => (
            <div key={index} className="relative group">
              <div className={`absolute inset-0 bg-gradient-to-br ${stat.gradient} rounded-2xl blur-xl opacity-50 group-hover:opacity-75 transition-opacity`}></div>
              <div className="relative bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-8 text-center hover:bg-white/20 transition-all hover:scale-105">
                <div className={`w-16 h-16 bg-gradient-to-br ${stat.gradient} rounded-xl flex items-center justify-center mx-auto mb-4 shadow-lg`}>
                  <stat.icon className="h-8 w-8 text-white" />
                </div>
                <div className="text-5xl font-bold mb-2">{stat.value}</div>
                <div className="text-teal-200 font-medium">{stat.label}</div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center max-w-3xl mx-auto bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-10">
          <p className="text-teal-100 text-lg mb-6 leading-relaxed">
            
            We’ve helped start-ups of all sizes reach their digital marketing goals. Our team of experts combines technical expertise with creative thinking to deliver marketing strategies that work.
               </p>
          <p className="text-teal-100 text-lg leading-relaxed">
          Our core values drive our success at Klear Digital. We strongly lean on fostering clarity in our storytelling, building authenticity in every interaction and focusing on purpose over performance with our clients.     </p>
        </div>
      </div>
    </section>
  );
}