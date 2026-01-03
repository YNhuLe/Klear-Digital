import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { Services } from "./components/Services";
// import { Portfolio } from "./components/Portfolio";
import { About } from "./components/About";
import { Founder } from "./components/Founder";
import { ClientLogos } from "./components/ClientLogos";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";
import { Toaster } from "sonner";
export default function App() {
  return (

    <>
    <Toaster richColors position="top-right"/>
  
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <Hero />
        <Services />
        {/* <Portfolio /> */}
        <About />
        <Founder />
        <ClientLogos />
        <Contact />
      </main>
      <Footer />
    </div>
      </>
  );
}