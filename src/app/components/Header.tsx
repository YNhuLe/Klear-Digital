import { useState } from "react";
import { Button } from "./ui/button";
import { Menu, X } from "lucide-react";
import { Link, useLocation } from "react-router";
// export function Header() {
//   const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

//   return (
//     <header className="fixed top-0 w-full bg-white/95 backdrop-blur-lg border-b border-gray-200 z-50 shadow-sm">
//       <div className="container mx-auto px-4 py-4">
//         <div className="flex items-center justify-between">
//           <div className="flex items-center">
//             <Link to="/">
//             <img
//               src="/images/klear.png"
//               alt="Klear Digital"
//               className="h-15"
//             /></Link>
//           </div>
      
//           <nav className="hidden md:flex items-center gap-8">
//             <Link
//               to="/services"
//               className="text-gray-700 hover:text-teal-700 transition-colors text-sm font-semibold"
//             >
//               Services
//             </Link>

//                <Link
//               to="/case-studies"
//               className="text-gray-700 hover:text-teal-700 transition-colors text-sm font-semibold"
//             >
//               Case Studies
//             </Link>
         
//             <Link
//               to="/about-us"
//               className="text-gray-700 hover:text-teal-700 transition-colors text-sm font-semibold"
//             >
//               About Us
//             </Link>
//             <a
//               href="#contact"
//               className="px-6 py-3 bg-gradient-to-r from-emerald-500 to-teal-600 text-white rounded-xl hover:shadow-lg hover:scale-105 transition-all text-sm font-bold"
//             >
//               Contact
//             </a>
//           </nav>

//           {/* Mobile Menu Button */}
//           <button
//             className="md:hidden w-10 h-10 flex items-center justify-center rounded-lg hover:bg-gray-100 transition-colors"
//             onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
//             aria-label="Toggle menu"
//           >
//             {isMobileMenuOpen ? (
//               <X className="h-6 w-6 text-gray-700" />
//             ) : (
//               <Menu className="h-6 w-6 text-gray-700" />
//             )}
//           </button>
//         </div>

//         {/* Mobile Navigation */}
//         {isMobileMenuOpen && (
//           <nav className="md:hidden mt-4 pb-4 border-t border-gray-200 pt-4 space-y-3 animate-in slide-in-from-top">
//             <Link
//               to="/services"
//               className="block px-4 py-3 text-gray-700 hover:bg-gradient-to-r hover:from-emerald-50 hover:to-teal-50 hover:text-teal-700 rounded-lg transition-all font-semibold"
//               onClick={() => setIsMobileMenuOpen(false)}
//             >
//               Services
//             </Link>

//               <Link
//               to="/case-studies"
//               className="block px-4 py-3 text-gray-700 hover:bg-gradient-to-r hover:from-emerald-50 hover:to-teal-50 hover:text-teal-700 rounded-lg transition-all font-semibold"
//               onClick={() => setIsMobileMenuOpen(false)}
//             >
//               Case Studies
//             </Link>
        
//             <Link
//               to="/about-us"
//               className="block px-4 py-3 text-gray-700 hover:bg-gradient-to-r hover:from-emerald-50 hover:to-teal-50 hover:text-teal-700 rounded-lg transition-all font-semibold"
//               onClick={() => setIsMobileMenuOpen(false)}
//             >
//               About Us
//             </Link>
//             <a
//               href="#contact"
//               className="block px-4 py-3 bg-gradient-to-r from-emerald-500 to-teal-600 text-white rounded-xl hover:shadow-lg transition-all font-bold text-center"
//               onClick={() => setIsMobileMenuOpen(false)}
//             >
//               Contact
//             </a>
//           </nav>
//         )}
//       </div>
//     </header>
//   );
// }

 function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const isHomePage = location.pathname === "/";

  const isAboutPage = location.pathname === "/about";
  const isCaseStudiesPage = location.pathname === "/case-studies";

  return (
    <header className="fixed top-0 w-full bg-white/95 backdrop-blur-lg border-b border-gray-200 z-50 shadow-sm">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center">
                      <Link to="/">
            <img
              src="/images/klear.png"
              alt="Klear Digital"
              className="h-15"
            /></Link>
          </div>
          {/* src="figma:asset/a3350339c95ff36b6c7844304e2d80a277103126.png"  */}
          
          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">

              <Link
              to="/"
              className={`transition-colors text-sm font-semibold ${
                isHomePage 
                  ? "text-teal-700 font-bold" 
                  : "text-gray-700 hover:text-teal-700"
              }`}
            >
              Home
            </Link>
            {/* <Link
              to="/services"
              className={`transition-colors text-sm font-semibold ${
                isServicesPage 
                  ? "text-teal-700 font-bold" 
                  : "text-gray-700 hover:text-teal-700"
              }`}
            >
              Services
            </Link> */}
          
           
            <Link
              to="/case-studies"
              className={`transition-colors text-sm font-semibold ${
                isCaseStudiesPage 
                  ? "text-teal-700 font-bold" 
                  : "text-gray-700 hover:text-teal-700"
              }`}
            >
              Case Studies
            </Link>

             <Link
              to="/about-us"
              className={`transition-colors text-sm font-semibold ${
                isAboutPage 
                  ? "text-teal-700 font-bold" 
                  : "text-gray-700 hover:text-teal-700"
              }`}
            >
              About Us
            </Link>
            {isHomePage ? (
              <a
                href="#contact"
                className="px-6 py-3 bg-gradient-to-r from-emerald-500 to-teal-600 text-white rounded-xl hover:shadow-lg hover:scale-105 transition-all text-sm font-bold"
              >
                Contact
              </a>
            ) : (
              <Link
                to="/#contact"
                className="px-6 py-3 bg-gradient-to-r from-emerald-500 to-teal-600 text-white rounded-xl hover:shadow-lg hover:scale-105 transition-all text-sm font-bold"
              >
                Contact
              </Link>
            )}

            
          </nav>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden w-10 h-10 flex items-center justify-center rounded-lg hover:bg-gray-100 transition-colors"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? (
              <X className="h-6 w-6 text-gray-700" />
            ) : (
              <Menu className="h-6 w-6 text-gray-700" />
            )}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <nav className="md:hidden mt-4 pb-4 border-t border-gray-200 pt-4 space-y-3 animate-in slide-in-from-top">
         
            <Link
              to="/"
              className={`block px-4 py-3 rounded-lg transition-all font-semibold ${
                isHomePage
                  ? "bg-gradient-to-r from-emerald-50 to-teal-50 text-teal-700 font-bold"
                  : "text-gray-700 hover:bg-gradient-to-r hover:from-emerald-50 hover:to-teal-50 hover:text-teal-700"
              }`}
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Home
            </Link>
               {/* <Link
              to="/services"
              className={`block w-full text-left px-4 py-3 rounded-lg transition-all font-semibold ${
                isServicesPage
                  ? "bg-gradient-to-r from-emerald-50 to-teal-50 text-teal-700 font-bold"
                  : "text-gray-700 hover:bg-gradient-to-r hover:from-emerald-50 hover:to-teal-50 hover:text-teal-700"
              }`}
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Services
            </Link> */}
          
            <Link
              to="/case-studies"
              className={`block px-4 py-3 rounded-lg transition-all font-semibold ${
                isCaseStudiesPage
                  ? "bg-gradient-to-r from-emerald-50 to-teal-50 text-teal-700 font-bold"
                  : "text-gray-700 hover:bg-gradient-to-r hover:from-emerald-50 hover:to-teal-50 hover:text-teal-700"
              }`}
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Case Studies
            </Link>
              <Link
              to="/about-us"
              className={`block px-4 py-3 rounded-lg transition-all font-semibold ${
                isAboutPage
                  ? "bg-gradient-to-r from-emerald-50 to-teal-50 text-teal-700 font-bold"
                  : "text-gray-700 hover:bg-gradient-to-r hover:from-emerald-50 hover:to-teal-50 hover:text-teal-700"
              }`}
              onClick={() => setIsMobileMenuOpen(false)}
            >
              About Us
            </Link>
            {isHomePage ? (
              <a
                href="#contact"
                className="block px-4 py-3 bg-gradient-to-r from-emerald-500 to-teal-600 text-white rounded-xl hover:shadow-lg transition-all font-bold text-center"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Contact
              </a>
            ) : (
              <Link
                to="/#contact"
                className="block px-4 py-3 bg-gradient-to-r from-emerald-500 to-teal-600 text-white rounded-xl hover:shadow-lg transition-all font-bold text-center"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Contact
              </Link>
            )}
          </nav>
        )}
      </div>
    </header>
  );
}

export default Header;