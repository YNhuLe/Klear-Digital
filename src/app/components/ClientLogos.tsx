export function ClientLogos() {
  const clients = [
    { name: "TechFlow", tagline: "Cloud Solutions" },
    { name: "GreenLeaf", tagline: "Sustainable Living" },
    { name: "UrbanStyle", tagline: "Fashion Retail" },
    { name: "HealthHub", tagline: "Wellness Platform" },
    { name: "FinanceFirst", tagline: "Banking Services" },
    { name: "EduCore", tagline: "E-Learning" },
    { name: "FoodieBox", tagline: "Meal Delivery" },
    { name: "TravelPro", tagline: "Travel Agency" },
    { name: "FitLife", tagline: "Fitness Studio" },
    { name: "PropTech", tagline: "Real Estate" },
    { name: "AutoDrive", tagline: "Car Dealership" },
    { name: "PetCare", tagline: "Veterinary Services" },
  ];

  return (
    <section className="py-20 px-4 bg-gradient-to-b from-gray-50 to-white relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 opacity-5">
        <img 
          src="figma:asset/eb870c87fd8d5505b0ffe04195f4fd611a91f3b7.png" 
          alt="" 
          className="w-[600px] h-[600px]"
        />
      </div>
      <div className="container mx-auto relative z-10">
        <div className="text-center mb-16">
          <div className="inline-block mb-4 px-5 py-2 bg-gradient-to-r from-emerald-50 to-teal-50 border border-emerald-200 rounded-full text-teal-800 text-sm font-semibold">
            TRUSTED BY
          </div>
          <h2 className="mb-4 text-5xl font-bold text-teal-900">Our Clients</h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Trusted by innovative companies across industries
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {clients.map((client, index) => (
            <div
              key={index}
              className="group bg-white border-2 border-gray-200 rounded-2xl p-8 text-center hover:border-transparent hover:shadow-2xl transition-all hover:-translate-y-1 relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-emerald-500 to-teal-600 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <div className="relative z-10">
                <div className="font-bold text-lg text-teal-900 mb-1 group-hover:text-white transition-colors">
                  {client.name}
                </div>
                <div className="text-xs text-gray-500 group-hover:text-white/80 transition-colors">
                  {client.tagline}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}