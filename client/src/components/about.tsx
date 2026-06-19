import { Check, Palette, Shield } from "lucide-react";

export default function About() {
  return (
    <section id="about" className="py-20 bg-brand-black text-white">
      <div className="container mx-auto px-4">
        <div className="fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-8">
            <span className="text-brand-red">Qualität</span> und<br />
            Präzision seit Jahren
          </h2>
          <div className="space-y-6">
              <div className="flex items-start">
                <div className="bg-brand-red p-3 rounded-lg mr-4 flex-shrink-0">
                  <Check className="text-white w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Umweltfreundliche Produkte</h3>
                  <p className="text-gray-300">
                    Der Umweltschutz liegt uns am Herzen, deshalb verwenden wir ausschließlich umweltfreundliche Produkte. Ob für den Innen- oder Außenbereich, Holzschutz oder Korrosionsschutz – wir wählen stets die optimalen Farben und Lasuren aus.
                  </p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="bg-brand-red p-3 rounded-lg mr-4 flex-shrink-0">
                  <Palette className="text-white w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Individuelle Farbberatung</h3>
                  <p className="text-gray-300">
                    Farben haben einen erstaunlich starken Einfluss auf unsere Stimmung. Das erfahrene Team der Malerei IGM berät Sie gerne bei der Wahl der passenden Farben für Ihr Zuhause oder Ihren Betrieb.
                  </p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="bg-brand-red p-3 rounded-lg mr-4 flex-shrink-0">
                  <Shield className="text-white w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Schutz für Holz und Metall</h3>
                  <p className="text-gray-300">
                    Mit unseren hochwertigen Holzschutzanstrichen und erstklassigem Rostschutz bleibt das Material in Form und bewahrt seine gewünschte Optik. Vor der Beschichtung entfernen wir sorgfältig vorhandenen Rost.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
  );
}
