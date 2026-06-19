import { Facebook, Instagram, Phone, Mail } from "lucide-react";
import { Link } from "wouter";
import igmLogoPath from "@assets/image_1751154298271.png";

export default function Footer() {
  return (
    <footer className="bg-brand-charcoal text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center mb-4">
              <img 
                src={igmLogoPath} 
                alt="IGM Malerei Logo" 
                className="h-20 w-auto"
              />
            </div>
            <p className="text-gray-400 mb-4">
              Ihr zuverlässiger Partner für professionelle Malerarbeiten in Wien und Umgebung.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-brand-red transition-colors">
                <Facebook className="w-6 h-6" />
              </a>
              <a href="#" className="text-gray-400 hover:text-brand-red transition-colors">
                <Instagram className="w-6 h-6" />
              </a>
              <a href="#" className="text-gray-400 hover:text-brand-red transition-colors">
                <Phone className="w-6 h-6" />
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="font-semibold text-lg mb-4">Leistungen</h4>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#" className="hover:text-brand-red transition-colors">Malerei</a></li>
              <li><a href="#" className="hover:text-brand-red transition-colors">Anstrich</a></li>
              <li><a href="#" className="hover:text-brand-red transition-colors">Fassaden & Sanierung</a></li>
              <li><a href="#" className="hover:text-brand-red transition-colors">Brand- & Wasserschaden</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold text-lg mb-4">Unternehmen</h4>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#" className="hover:text-brand-red transition-colors">Über uns</a></li>
              <li><a href="#" className="hover:text-brand-red transition-colors">Referenzen</a></li>
              <li><a href="#" className="hover:text-brand-red transition-colors">Karriere</a></li>
              <li><a href="#" className="hover:text-brand-red transition-colors">Blog</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold text-lg mb-4">Kontakt</h4>
            <ul className="space-y-2 text-gray-400">
              <li>Fünfhausgasse 14/4, 1150 Wien</li>
              <li>+436765317608</li>
              <li>office@igm-malerei.at</li>
              <li>Mo-Fr: 8:00-18:00 Uhr</li>
            </ul>
          </div>
        </div>
        
        <hr className="border-gray-700 my-8" />
        
        <div className="flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm">
            © 2026 IGM Malerei. Alle Rechte vorbehalten.
          </p>
          <div className="flex space-x-6 text-sm text-gray-400 mt-4 md:mt-0">
            <Link href="/datenschutz" className="hover:text-brand-red transition-colors">Datenschutz</Link>
            <Link href="/impressum" className="hover:text-brand-red transition-colors">Impressum</Link>
            <Link href="/agb" className="hover:text-brand-red transition-colors">AGB</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
