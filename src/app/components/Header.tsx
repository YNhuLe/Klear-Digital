// import { useState } from "react";
// import { Button } from "./ui/button";
// import { Menu, X } from "lucide-react";

// export function Header() {
//   return (
//     <header className="fixed top-0 w-full bg-white/95 backdrop-blur-lg border-b border-gray-200 z-50 shadow-sm">
//       <div className="container mx-auto px-4 py-4">
//         <div className="flex items-center justify-between">
//           <div className="flex items-center">
//             <img
//               src="/images/klear.png"
//               alt="Klear Digital"
//               className="h-20 w-20"
//             />
//           </div>
//           {/* src="figma:asset/a3350339c95ff36b6c7844304e2d80a277103126.png"  */}
//           <nav className="hidden md:flex items-center gap-8">
//             <a
//               href="#services"
//               className="text-gray-700 hover:text-teal-700 transition-colors text-sm font-semibold"
//             >
//               Services
//             </a>
//             <a
//               href="#portfolio"
//               className="text-gray-700 hover:text-teal-700 transition-colors text-sm font-semibold"
//             >
//               Portfolio
//             </a>
//             <a
//               href="#about"
//               className="text-gray-700 hover:text-teal-700 transition-colors text-sm font-semibold"
//             >
//               About
//             </a>
//             <a
//               href="#contact"
//               className="px-6 py-3 bg-gradient-to-r from-emerald-500 to-teal-600 text-white rounded-xl hover:shadow-lg hover:scale-105 transition-all text-sm font-bold"
//             >
//               Contact
//             </a>
//           </nav>
//         </div>
//       </div>
//     </header>
//   );
// }
import { useState } from "react";
import { Button } from "./ui/button";
import { Menu, X } from "lucide-react";

export function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 w-full bg-white/95 backdrop-blur-lg border-b border-gray-200 z-50 shadow-sm">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <img
              src="/images/klear.png"
              alt="Klear Digital"
              className="h-15"
            />
          </div>
          {/* src="figma:asset/a3350339c95ff36b6c7844304e2d80a277103126.png"  */}
          
          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <a
              href="#services"
              className="text-gray-700 hover:text-teal-700 transition-colors text-sm font-semibold"
            >
              Services
            </a>
            <a
              href="#portfolio"
              className="text-gray-700 hover:text-teal-700 transition-colors text-sm font-semibold"
            >
              Portfolio
            </a>
            <a
              href="#about"
              className="text-gray-700 hover:text-teal-700 transition-colors text-sm font-semibold"
            >
              About
            </a>
            <a
              href="#contact"
              className="px-6 py-3 bg-gradient-to-r from-emerald-500 to-teal-600 text-white rounded-xl hover:shadow-lg hover:scale-105 transition-all text-sm font-bold"
            >
              Contact
            </a>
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
            <a
              href="#services"
              className="block px-4 py-3 text-gray-700 hover:bg-gradient-to-r hover:from-emerald-50 hover:to-teal-50 hover:text-teal-700 rounded-lg transition-all font-semibold"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Services
            </a>
            <a
              href="#portfolio"
              className="block px-4 py-3 text-gray-700 hover:bg-gradient-to-r hover:from-emerald-50 hover:to-teal-50 hover:text-teal-700 rounded-lg transition-all font-semibold"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Portfolio
            </a>
            <a
              href="#about"
              className="block px-4 py-3 text-gray-700 hover:bg-gradient-to-r hover:from-emerald-50 hover:to-teal-50 hover:text-teal-700 rounded-lg transition-all font-semibold"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              About
            </a>
            <a
              href="#contact"
              className="block px-4 py-3 bg-gradient-to-r from-emerald-500 to-teal-600 text-white rounded-xl hover:shadow-lg transition-all font-bold text-center"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Contact
            </a>
          </nav>
        )}
      </div>
    </header>
  );
}