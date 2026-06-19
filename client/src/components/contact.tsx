import { useState } from "react";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";

export default function Contact() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    service: "",
    message: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      await apiRequest("POST", "/api/contact", formData);
      toast({
        title: "Nachricht gesendet!",
        description: "Vielen Dank! Wir werden uns in Kürze bei Ihnen melden.",
      });
      setFormData({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        service: "",
        message: ""
      });
    } catch (error) {
      toast({
        title: "Fehler",
        description: "Beim Senden der Nachricht ist ein Fehler aufgetreten. Bitte versuchen Sie es erneut.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <section id="contact" className="py-20 bg-brand-black text-white">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16">
          <div className="fade-in">
            <h2 className="text-4xl md:text-5xl font-bold mb-8">
              <span className="text-brand-red">Kontaktieren</span><br />
              Sie uns heute
            </h2>
            <p className="text-xl text-gray-300 mb-8">
              Kostenlose Besichtigung vor Ort - Wir kommen gerne für eine Vor-Ort-Besichtigung zu Ihnen im Raum Wien und Umgebung.
            </p>
            
            <div className="space-y-6">
              <div className="flex items-center">
                <div className="bg-brand-red p-3 rounded-lg mr-4">
                  <Phone className="text-white w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-semibold mb-1">Telefon</h4>
                  <p className="text-gray-300">+436765317608</p>
                </div>
              </div>
              
              <div className="flex items-center">
                <div className="bg-brand-red p-3 rounded-lg mr-4">
                  <Mail className="text-white w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-semibold mb-1">E-Mail</h4>
                  <p className="text-gray-300">office@igm-malerei.at</p>
                </div>
              </div>
              
              <div className="flex items-center">
                <div className="bg-brand-red p-3 rounded-lg mr-4">
                  <MapPin className="text-white w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-semibold mb-1">Servicegebiet</h4>
                  <p className="text-gray-300">Wien und Umgebung</p>
                </div>
              </div>
              
              <div className="flex items-center">
                <div className="bg-brand-red p-3 rounded-lg mr-4">
                  <Clock className="text-white w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-semibold mb-1">Öffnungszeiten</h4>
                  <p className="text-gray-300">Mo-Fr: 8:00-18:00 Uhr<br />Sa: 9:00-16:00 Uhr</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="bg-white text-gray-900 rounded-xl p-8 fade-in">
            <h3 className="text-2xl font-bold mb-6 text-center">Kostenvoranschlag anfordern</h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Vorname *</label>
                  <Input
                    type="text"
                    required
                    value={formData.firstName}
                    onChange={(e) => handleInputChange("firstName", e.target.value)}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Nachname *</label>
                  <Input
                    type="text"
                    required
                    value={formData.lastName}
                    onChange={(e) => handleInputChange("lastName", e.target.value)}
                  />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-2">E-Mail *</label>
                <Input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => handleInputChange("email", e.target.value)}
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-2">Telefon</label>
                <Input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => handleInputChange("phone", e.target.value)}
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-2">Leistung *</label>
                <Select required value={formData.service} onValueChange={(value) => handleInputChange("service", value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Bitte wählen" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="malerei">Malerei</SelectItem>
                    <SelectItem value="anstrich">Anstrich</SelectItem>
                    <SelectItem value="fassaden">Fassaden & Sanierung</SelectItem>
                    <SelectItem value="brandwasser">Brand- & Wasserschaden</SelectItem>
                    <SelectItem value="bodenleger">Bodenleger</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-2">Nachricht</label>
                <Textarea
                  rows={4}
                  placeholder="Beschreiben Sie Ihr Projekt..."
                  value={formData.message}
                  onChange={(e) => handleInputChange("message", e.target.value)}
                />
              </div>
              
              <Button 
                type="submit" 
                className="w-full bg-brand-red hover:bg-red-700 text-white py-4"
                disabled={isSubmitting}
              >
                {isSubmitting ? "Wird gesendet..." : "Kostenvoranschlag anfordern"}
              </Button>
              
              <p className="text-sm text-gray-600 text-center">
                * Pflichtfelder. Ihre Daten werden vertraulich behandelt.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
