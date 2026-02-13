import  Header  from "./components/Header";
import { Hero } from "./components/Hero";
import { Services } from "./components/Services";
// import { Portfolio } from "./components/Portfolio";
import { About } from "./components/About";
import { Founder } from "./components/Founder";
import { ClientLogos } from "./components/ClientLogos";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";
import { Toaster } from "sonner";
import HomePage from "../pages/HomePage";
import CaseStudyPage from "../pages/CaseStudyPage";
import ServicesPage from "../pages/ServicesPage";
import { RouterProvider, createBrowserRouter } from 'react-router-dom';
import AboutPage from "../pages/AboutPage";

const router = createBrowserRouter([
{
    path: "/",
    Component: HomePage,
  },
  {
    path: "/case-studies",
    Component: CaseStudyPage,
  },
  {
    path: "/services",
    Component: ServicesPage,
  },
  {
    path:"/about-us",
    Component: AboutPage
  }
]);

export default function App() {
  return (

    <>
    <Toaster richColors position="top-right"/>
  
    {/* <div className="min-h-screen bg-white">
      <Header />
      <main>
        <Hero />
        <Services />
  
        <About />
        <Founder />
        <ClientLogos />
        <Contact />
      </main>
      <Footer />
    </div> */}

     <RouterProvider router={router} />
      </>
  );
}