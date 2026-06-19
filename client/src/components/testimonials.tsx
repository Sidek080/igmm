import { Star } from "lucide-react";

const testimonials = [
  {
    id: 1,
    name: "Maria Schneider",
    location: "Wien, 1030",
    rating: 5,
    text: "Ausgezeichnete Arbeit! Das Team von IGM Malerei hat unser Haus komplett neu gestrichen. Sehr professionell und pünktlich. Können wir nur weiterempfehlen!",
    initial: "M"
  },
  {
    id: 2,
    name: "Thomas Weber",
    location: "Wien, 1200",
    rating: 5,
    text: "Sehr zufrieden mit der Fassadensanierung. Faire Preise und erstklassige Qualität. Das IGM Team war sehr kompetent und freundlich.",
    initial: "T"
  },
  {
    id: 3,
    name: "Andrea Müller",
    location: "Wien, 1150",
    rating: 5,
    text: "Nach einem Wasserschaden hat IGM Malerei unsere Wohnung perfekt saniert. Schnelle Reaktion und professionelle Abwicklung. Vielen Dank!",
    initial: "A"
  }
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 fade-in">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Was unsere <span className="text-brand-red">Kunden</span> sagen
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Zufriedene Kunden sind unser bester Beweis für Qualität und Professionalität
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <div key={testimonial.id} className="bg-gray-50 rounded-xl p-6 shadow-lg fade-in">
              <div className="flex mb-4">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star key={i} className="text-yellow-400 w-5 h-5 fill-current" />
                ))}
              </div>
              <p className="text-gray-700 mb-4 italic">
                "{testimonial.text}"
              </p>
              <div className="flex items-center">
                <div className="w-12 h-12 bg-brand-red rounded-full flex items-center justify-center text-white font-bold text-lg">
                  {testimonial.initial}
                </div>
                <div className="ml-3">
                  <h4 className="font-semibold text-gray-900">{testimonial.name}</h4>
                  <p className="text-gray-600 text-sm">{testimonial.location}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        
      </div>
    </section>
  );
}
