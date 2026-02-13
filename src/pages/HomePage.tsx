import  Header from "../app/components/Header";
import { Hero } from "../app/components/Hero";
import { Services } from "../app/components/Services";
// import { Portfolio } from "./components/Portfolio";
import { About } from "../app/components/About";
import { Founder } from "../app/components/Founder";
import { ClientLogos } from "../app/components/ClientLogos";
import { Contact } from "../app/components/Contact";
import { Footer } from "../app/components/Footer";
import CaseStudies from "../app/components/CaseStudies";
import ServicesPage from "./ServicesPage";

 function HomePage() {
  return (


  
  
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <Hero />
        {/* <Services /> */}
        {/* <Portfolio /> */}
        {/* <About /> */}
        {/* <Founder /> */}
        {/* <ClientLogos /> */}
        <ServicesPage />
        <CaseStudies />
        <Contact />
      </main>
      <Footer />
    </div>
      
  );
}

export default HomePage;