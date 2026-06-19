import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import igmLogoPath from "@assets/image_1751154298271.png";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const section = document.getElementById(sectionId);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      <header 
        className={`fixed w-full top-0 z-50 transition-all duration-300 ${
          isScrolled 
            ? "bg-white/95 backdrop-blur-sm shadow-lg" 
            : "bg-white shadow-lg"
        }`}
      >
        <nav className="container mx-auto px-4 py-2">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div className="flex items-center">
              <img 
                src={igmLogoPath} 
                alt="IGM Malerei Logo" 
                className="h-24 md:h-24 sm:h-16 h-12 w-auto"
              />
            </div>
            
            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              <button 
                onClick={() => scrollToSection("home")}
                className="text-gray-700 hover:text-brand-red transition-colors font-medium"
              >
                Start
              </button>
              <button 
                onClick={() => scrollToSection("services")}
                className="text-gray-700 hover:text-brand-red transition-colors font-medium"
              >
                Leistungen
              </button>
              <button 
                onClick={() => scrollToSection("about")}
                className="text-gray-700 hover:text-brand-red transition-colors font-medium"
              >
                Über uns
              </button>
              <button 
                onClick={() => scrollToSection("testimonials")}
                className="text-gray-700 hover:text-brand-red transition-colors font-medium"
              >
                Bewertungen
              </button>
              <button 
                onClick={() => scrollToSection("contact")}
                className="bg-brand-red text-white px-6 py-2 rounded-lg hover:bg-red-700 transition-colors font-medium"
              >
                Kontakt
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button 
              className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors text-gray-700"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden fixed inset-0 bg-black bg-opacity-50 z-40 backdrop-blur-sm">
          <div className="bg-white w-80 h-full shadow-2xl">
            <div className="p-6 border-b border-gray-100 flex items-center justify-between">
              <img 
                src={igmLogoPath} 
                alt="IGM Malerei Logo" 
                className="h-12 w-auto"
              />
              <button 
                className="p-2 rounded-lg hover:bg-gray-100 transition-colors text-gray-700"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <X size={24} />
              </button>
            </div>
            <nav className="p-6">
              <div className="space-y-1">
                <button 
                  onClick={() => scrollToSection("home")}
                  className="block py-4 px-4 text-gray-700 hover:text-brand-red hover:bg-red-50 w-full text-left rounded-lg transition-all duration-200 font-medium"
                >
                  Start
                </button>
                <button 
                  onClick={() => scrollToSection("services")}
                  className="block py-4 px-4 text-gray-700 hover:text-brand-red hover:bg-red-50 w-full text-left rounded-lg transition-all duration-200 font-medium"
                >
                  Leistungen
                </button>
                <button 
                  onClick={() => scrollToSection("about")}
                  className="block py-4 px-4 text-gray-700 hover:text-brand-red hover:bg-red-50 w-full text-left rounded-lg transition-all duration-200 font-medium"
                >
                  Über uns
                </button>
                <button 
                  onClick={() => scrollToSection("testimonials")}
                  className="block py-4 px-4 text-gray-700 hover:text-brand-red hover:bg-red-50 w-full text-left rounded-lg transition-all duration-200 font-medium"
                >
                  Bewertungen
                </button>
                <button 
                  onClick={() => scrollToSection("contact")}
                  className="block py-4 px-4 bg-brand-red text-white hover:bg-red-700 w-full text-left rounded-lg transition-all duration-200 font-medium mt-4"
                >
                  Kontakt
                </button>
              </div>
            </nav>
          </div>
        </div>
      )}
    </>
  );
}
