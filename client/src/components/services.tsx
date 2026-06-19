import { ArrowRight } from "lucide-react";
import { useState } from "react";

const services = [
  {
    id: "malerei",
    title: "Malerei",
    shortDescription: "Wir gestalten Wände und Decken in privaten Wohnräumen und Geschäftslokalen ganz nach Ihren Wünschen...",
    fullDescription: "Wir gestalten Wände und Decken in privaten Wohnräumen und Geschäftslokalen ganz nach Ihren Wünschen – mit hochwertigen Farben und professionellen Techniken. Unser erfahrenes Team sorgt für perfekte Ergebnisse, von der Vorbereitung der Oberflächen bis zum finalen Anstrich. Wir verwenden nur erstklassige Materialien und berücksichtigen dabei sowohl ästhetische als auch funktionale Aspekte. Gerne beraten wir Sie bei der Farbauswahl und erstellen individuelle Konzepte für Ihre Räumlichkeiten.",
    image:
      "https://images.unsplash.com/photo-1562259949-e8e7689d7828?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600",
  },
  {
    id: "anstrich",
    title: "Anstrich",
    shortDescription: "Ein hochwertiger Anstrich sorgt nicht nur für eine ansprechende Optik, sondern schützt auch wertvolle Materialien...",
    fullDescription: "Ein hochwertiger Anstrich sorgt nicht nur für eine ansprechende Optik, sondern schützt auch wertvolle Materialien wie Holz und Metall zuverlässig vor Korrosion und Witterungseinflüssen. Unser Expertenteam führt sowohl Innen- als auch Außenanstriche durch und wählt die passenden Farben und Lacke je nach Untergrund und Verwendungszweck aus. Wir achten auf gründliche Vorbehandlung, professionelle Ausführung und nachhaltige Ergebnisse, die jahrelang halten.",
    image:
      "https://images.unsplash.com/photo-1534237710431-e2fc698436d0?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600",
  },
  {
    id: "fassaden",
    title: "Fassaden & Sanierung",
    shortDescription: "IGM gestaltet Ihre Fassade ganz nach Ihren Vorstellungen. Wir kümmern uns um die funktionale und optische...",
    fullDescription: "IGM gestaltet Ihre Fassade ganz nach Ihren Vorstellungen. Wir kümmern uns um die funktionale und optische Sanierung von Fassaden und sorgen für langanhaltenden Schutz Ihres Gebäudes. Von der Rissbeseitigung über Wärmedämmung bis hin zu modernen Beschichtungssystemen bieten wir komplette Lösungen. Unsere Fachkräfte analysieren den Zustand Ihrer Fassade, entwickeln maßgeschneiderte Sanierungskonzepte und setzen diese mit hochwertigen Materialien um.",
    image:
      "https://images.unsplash.com/photo-1560518883-ce09059eeffa?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600",
  },
  {
    id: "brandwasser",
    title: "Brand- & Wasserschaden",
    shortDescription: "Bei Brand- oder Wasserschäden ist schnelle Hilfe entscheidend. Wir sind Ihre Experten für eine zügige...",
    fullDescription: "Bei Brand- oder Wasserschäden ist schnelle Hilfe entscheidend. Wir sind Ihre Experten für eine zügige und fachgerechte Sanierung nach Schadensfällen. Unser Notdienst-Team ist rund um die Uhr erreichbar und beginnt sofort mit den ersten Sicherungsmaßnahmen. Von der Schadensaufnahme über die Trocknung bis zur kompletten Wiederherstellung begleiten wir Sie durch den gesamten Sanierungsprozess und arbeiten dabei eng mit Versicherungen zusammen.",
    image:
      "https://images.unsplash.com/photo-1503387762-592deb58ef4e?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600",
  },
  {
    id: "bodenleger",
    title: "Bodenleger",
    shortDescription: "Professionelle Bodenverlegung für alle Arten von Böden. Von Parkett und Laminat bis hin zu Fliesen...",
    fullDescription: "Professionelle Bodenverlegung für alle Arten von Böden. Von Parkett und Laminat bis hin zu Fliesen und Vinylböden – wir verlegen Ihren neuen Boden fachgerecht und präzise. Unser Team verfügt über jahrelange Erfahrung mit verschiedensten Bodenbelägen und sorgt für eine perfekte, langlebige Verlegung. Wir kümmern uns um die Vorbereitung des Untergrunds, die fachgerechte Installation und alle Abschlussarbeiten für ein makelloses Ergebnis.",
    image:
      "https://media.istockphoto.com/id/1226393557/de/foto/bevor-sie-selbst-mit-der-verlegung-von-laminatb%C3%B6den-beginnen-empfehlen-wir-ihnen-die.jpg?s=612x612&w=0&k=20&c=c-wsKamP0sadYEjcPw2cUjbv0ILIUo1CRW3R5ZwZkwE=",
  },
];

export default function Services() {
  const [expandedServices, setExpandedServices] = useState<Set<string>>(new Set());

  const toggleExpanded = (serviceId: string) => {
    const newExpanded = new Set(expandedServices);
    if (newExpanded.has(serviceId)) {
      newExpanded.delete(serviceId);
    } else {
      newExpanded.add(serviceId);
    }
    setExpandedServices(newExpanded);
  };

  return (
    <section id="services" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 fade-in">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Unsere <span className="text-brand-red">Leistungen</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Wir kommen gerne für eine Vor-Ort-Besichtigung zu Ihnen – im Raum
            Wien und Umgebung.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service) => (
            <div
              key={service.id}
              className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow group fade-in"
            >
              <img
                src={service.image}
                alt={service.title}
                className="w-full h-48 object-cover group-hover:scale-105 transition-transform"
              />
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {service.title}
                </h3>
                <p className="text-gray-600 mb-4">
                  {expandedServices.has(service.id) ? service.fullDescription : service.shortDescription}
                </p>
                <button 
                  onClick={() => toggleExpanded(service.id)}
                  className="text-brand-red font-semibold hover:underline flex items-center"
                  data-testid={`button-mehr-${service.id}`}
                >
                  {expandedServices.has(service.id) ? 'Weniger anzeigen' : 'Mehr erfahren'} 
                  <ArrowRight className={`ml-1 w-4 h-4 transition-transform ${
                    expandedServices.has(service.id) ? 'rotate-180' : ''
                  }`} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
