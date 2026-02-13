import { Button } from "./ui/button";
import { ArrowRight } from "lucide-react";
import { motion } from "motion/react";
export function Hero() {
  return (
    <section className="pt-40 pb-20 px-4 bg-gradient-to-br from-teal-900 via-emerald-800 to-teal-800 text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(16,185,129,0.2),transparent_50%)]"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(20,184,166,0.2),transparent_50%)]"></div>
      {/* <div className="absolute top-10 right-10 opacity-20 animate-pulse">
        <img
          src="figma:asset/eb870c87fd8d5505b0ffe04195f4fd611a91f3b7.png"
          alt=""
          className="w-80 h-80"
        />
      </div> */}
        <motion.div
        initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-4xl mx-auto"
          >
      <div className="container mx-auto max-w-5xl text-center relative z-10">
        {/* <div className="inline-block mb-6 px-6 py-2 bg-emerald-400/20 backdrop-blur-sm border border-emerald-400/30 rounded-full text-emerald-300 text-sm font-medium">
          🚀 Transform Your Digital Presence
        </div> */}
        <h1 className="mb-6 text-4xl md:text-6xl font-bold leading-tight">
          Growth Marketing That Works For  {" "}
          <span className="text-transparent  bg-clip-text bg-gradient-to-r from-emerald-300 to-teal-200 ">
            Startups
          </span>
        </h1>
        <p className="mb-10 text-teal-100 text-xl max-w-3xl leading-relaxed text-center">
          We’re building data-driven digital experiences for start-ups that are looking to resonate, scale and drive impact online.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
           <a
              href="#contact"
                   >
          <Button className="group cursor-pointer bg-gradient-to-r from-emerald-400 to-emerald-500 hover:from-emerald-500 hover:to-emerald-600 text-teal-900 px-10 py-7 font-bold text-lg shadow-2xl shadow-emerald-500/30 hover:shadow-emerald-500/50 transition-all hover:scale-105">
            Let’s Connect
            <ArrowRight className="ml-2 h-6 w-6 transition-transform group-hover:translate-x-1 duration-500" />
          </Button></a>
          {/* <Button
            variant="outline"
            className="border-2 border-teal-200 text-teal-500 hover:bg-white hover:text-teal-900 px-10 py-7 font-bold text-lg transition-all hover:scale-105"
          >
            View Our Work
          </Button> */}
        </div>
      </div></motion.div>
     
    </section>
  );
}