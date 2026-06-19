export default function Hero() {
  const scrollToSection = (sectionId: string) => {
    const section = document.getElementById(sectionId);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="home" className="bg-brand-black text-white pt-20">
      <div 
        className="relative min-h-screen flex items-center"
        style={{
          backgroundImage: `linear-gradient(rgba(0,0,0,0.7), rgba(0,0,0,0.7)), url('https://images.unsplash.com/photo-1581244277943-fe4a9c777189?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1920&h=1080')`,
          backgroundSize: "cover",
          backgroundPosition: "center"
        }}
      >
        <div className="container mx-auto px-6 sm:px-4">
          <div className="max-w-4xl fade-in">
            <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold mb-6 leading-normal">
              IHRE <span className="text-brand-red">FACHLEUTE</span><br />
              FÜR MALERARBEITEN
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-gray-200 max-w-2xl">
              Bei IGM Malerei stehen Präzision und Qualität an erster Stelle. Wir nehmen uns die Zeit, Sie ausführlich zu beraten und individuelle, kreative Lösungen für Ihre Wünsche zu entwickeln.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button 
                onClick={() => scrollToSection("contact")}
                className="bg-brand-red text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-red-700 transition-colors"
              >
                Kostenlose Besichtigung
              </button>
              <button 
                onClick={() => scrollToSection("services")}
                className="border-2 border-white text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-white hover:text-black transition-colors"
              >
                Unsere Leistungen
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
