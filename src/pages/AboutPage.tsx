import { Founder } from "../app/components/Founder";
import { About } from "../app/components/About";
import { Link } from "react-router";
import { ArrowLeft, TrendingUp, Users, DollarSign, Target, CheckCircle2, Quote } from "lucide-react";
import Header from "../app/components/Header";
import { Contact } from "../app/components/Contact";
import { Footer } from "../app/components/Footer";
function AboutPage() {

    return (

        <>
                <Header />
      



            <About />
            <Founder />


        
      <Header />
      

   

      <Contact />
      <Footer />
        </>
    )
}

export default AboutPage;