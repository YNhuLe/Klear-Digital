
import Slider from "react-slick";

export function ClientLogos() {


const logos=[
"/logos/autism.png",
"/logos/bello.png",
"/logos/happy_planet.png",
"/logos/promoga.png",
"/logos/purpose_cpa.png",
"/logos/cropped.jpg",
"/logos/escape_room.jpg",
"/logos/korean_centre.png",
"/logos/nutra.jpg",
"/logos/Tandem_logo.png",
"/logos/Tiny-Planet-Digital.png",
"/logos/tripvia.png",
"/logos/cue.png",
]

  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 4,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    pauseOnHover: true,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 1,
        }
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
        }
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        }
      }
    ]
  };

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

        <div className="max-w-6xl mx-auto client-logo-carousel">
          <Slider {...settings}>
            {logos.map((logo, index) => (
              <div key={index} className="px-3">
                <div className="bg-white border-2 border-gray-200 rounded-2xl p-6 hover:border-transparent hover:shadow-2xl transition-all hover:-translate-y-1 relative overflow-hidden group h-32 flex items-center justify-center">
                  <div className="absolute inset-0 bg-gradient-to-br from-emerald-500 to-teal-600 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  <img 
                    src={logo} 
                    alt={`Client ${index + 1}`}
                    className="relative z-10 max-h-20 max-w-full object-contain grayscale group-hover:grayscale-0 transition-all"
                  />
                </div>
              </div>
            ))}
          </Slider>
        </div>
      </div>

      <style>{`
        .client-logo-carousel .slick-dots {
          bottom: -40px;
        }
        
        .client-logo-carousel .slick-dots li button:before {
          font-size: 12px;
          color: #14b8a6;
        }
        
        .client-logo-carousel .slick-dots li.slick-active button:before {
          color: #0d9488;
        }
        
        .client-logo-carousel .slick-prev,
        .client-logo-carousel .slick-next {
          width: 40px;
          height: 40px;
          z-index: 10;
        }
        
        .client-logo-carousel .slick-prev {
          left: -50px;
        }
        
        .client-logo-carousel .slick-next {
          right: -50px;
        }
        
        .client-logo-carousel .slick-prev:before,
        .client-logo-carousel .slick-next:before {
          font-size: 40px;
          color: #0d9488;
        }
        
        @media (max-width: 1280px) {
          .client-logo-carousel .slick-prev {
            left: 0;
          }
          .client-logo-carousel .slick-next {
            right: 0;
          }
        }
      `}</style>
    </section>
  );
}