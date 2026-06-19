import { Star, ExternalLink } from "lucide-react";

export default function Reviews() {
  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 fade-in">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Bewertungen unserer <span className="text-brand-red">Kunden</span>
          </h2>
          <p className="text-lg text-gray-600">
            Vertrauen Sie auf die Erfahrungen unserer zufriedenen Kunden
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* Google Reviews */}
          <div className="bg-gray-50 rounded-xl p-8 text-center fade-in">
            <div className="mb-6">
              <img 
                src="https://upload.wikimedia.org/wikipedia/commons/c/c1/Google_%22G%22_logo.svg" 
                alt="Google"
                className="h-8 mx-auto mb-4"
              />
              <h3 className="text-xl font-semibold text-gray-900">Google Bewertungen</h3>
            </div>
            
            <div className="mb-4">
              <div className="flex justify-center mb-2">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="text-yellow-400 w-6 h-6 fill-current" />
                ))}
              </div>
              <p className="text-2xl font-bold text-gray-900">4.8 von 5</p>
              <p className="text-gray-600">Basierend auf Google Bewertungen</p>
            </div>

            <a 
              href="https://www.google.com/search?q=IGM+Malerei+Wien+reviews"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center text-brand-red hover:text-red-700 font-medium transition-colors"
            >
              Alle Bewertungen ansehen <ExternalLink className="ml-1 w-4 h-4" />
            </a>
          </div>

          {/* Herold Reviews */}
          <div className="bg-gray-50 rounded-xl p-8 text-center fade-in">
            <div className="mb-6">
              <div className="bg-yellow-400 text-black px-3 py-1 rounded font-bold text-lg mx-auto w-fit mb-4">
                HEROLD
              </div>
              <h3 className="text-xl font-semibold text-gray-900">Herold Bewertungen</h3>
            </div>
            
            <div className="mb-4">
              <div className="flex justify-center mb-2">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="text-yellow-400 w-6 h-6 fill-current" />
                ))}
              </div>
              <p className="text-2xl font-bold text-gray-900">5.0 von 5</p>
              <p className="text-gray-600">Verifizierte Herold Bewertungen</p>
            </div>

            <a 
              href="https://www.herold.at/gelbe-seiten/wien/NxhFR/igm-malerei-eu/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center text-brand-red hover:text-red-700 font-medium transition-colors"
            >
              Profil auf Herold ansehen <ExternalLink className="ml-1 w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center mt-12 fade-in">
          <p className="text-gray-600 mb-4">
            Überzeugen Sie sich selbst von unserer Qualität
          </p>
          <button 
            onClick={() => {
              const section = document.getElementById('contact');
              if (section) {
                section.scrollIntoView({ behavior: 'smooth' });
              }
            }}
            className="bg-brand-red text-white px-8 py-3 rounded-lg font-semibold hover:bg-red-700 transition-colors"
          >
            Kostenlosen Termin vereinbaren
          </button>
        </div>
      </div>
    </section>
  );
}