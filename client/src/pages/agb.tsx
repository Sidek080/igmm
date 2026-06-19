import Header from "@/components/header";
import Footer from "@/components/footer";

export default function AGB() {
  return (
    <div className="min-h-screen">
      <Header />
      <main className="pt-20 pb-16">
        <div className="container mx-auto px-4 max-w-4xl">
          <h1 className="text-4xl font-bold mb-8 text-gray-900">Allgemeine Geschäftsbedingungen</h1>
          
          <div className="prose prose-lg max-w-none">
            <h2 className="text-2xl font-semibold mt-8 mb-4">1. Geltungsbereich</h2>
            <p className="mb-4">
              Diese Allgemeinen Geschäftsbedingungen (AGB) gelten für alle Verträge zwischen IGM Malerei 
              (nachfolgend "Auftragnehmer") und seinen Kunden (nachfolgend "Auftraggeber") über die 
              Erbringung von Malerarbeiten und verwandten Dienstleistungen.
            </p>

            <h2 className="text-2xl font-semibold mt-8 mb-4">2. Vertragsabschluss</h2>
            <p className="mb-4">
              Der Vertrag kommt durch die schriftliche Auftragsbestätigung des Auftragnehmers oder durch 
              Beginn der Arbeiten zustande. Mündliche Abreden bedürfen der schriftlichen Bestätigung.
            </p>

            <h2 className="text-2xl font-semibold mt-8 mb-4">3. Leistungsumfang</h2>
            <p className="mb-4">
              Der Umfang der zu erbringenden Leistungen ergibt sich aus der Auftragsbestätigung bzw. dem 
              Kostenvoranschlag. Zusätzliche Arbeiten werden nur gegen gesonderte Vergütung ausgeführt.
            </p>

            <h2 className="text-2xl font-semibold mt-8 mb-4">4. Preise und Zahlungsbedingungen</h2>
            <p className="mb-4">
              Es gelten die zum Zeitpunkt der Auftragserteilung gültigen Preise. Alle Preise verstehen sich 
              inklusive der gesetzlichen Mehrwertsteuer.
            </p>
            <ul className="mb-4 ml-6 list-disc">
              <li>Bei Aufträgen bis € 1.000: Zahlung bei Abnahme</li>
              <li>Bei Aufträgen über € 1.000: 30% Anzahlung, Rest bei Abnahme</li>
              <li>Zahlungsziel: 14 Tage netto</li>
            </ul>

            <h2 className="text-2xl font-semibold mt-8 mb-4">5. Ausführungsfristen</h2>
            <p className="mb-4">
              Vereinbarte Termine sind nur dann verbindlich, wenn sie vom Auftragnehmer schriftlich bestätigt wurden. 
              Verzögerungen durch höhere Gewalt, Witterungseinflüsse oder andere unvorhersehbare Umstände berechtigen 
              zur angemessenen Verlängerung der Ausführungsfristen.
            </p>

            <h2 className="text-2xl font-semibold mt-8 mb-4">6. Gewährleistung</h2>
            <p className="mb-4">
              Der Auftragnehmer gewährleistet für die ordnungsgemäße Ausführung der Arbeiten entsprechend den 
              anerkannten Regeln der Technik. Die Gewährleistungsfrist beträgt 2 Jahre ab Abnahme der Arbeiten.
            </p>

            <h2 className="text-2xl font-semibold mt-8 mb-4">7. Haftung</h2>
            <p className="mb-4">
              Die Haftung des Auftragnehmers beschränkt sich auf Vorsatz und grobe Fahrlässigkeit. Bei leichter 
              Fahrlässigkeit haftet der Auftragnehmer nur bei der Verletzung wesentlicher Vertragspflichten.
            </p>

            <h2 className="text-2xl font-semibold mt-8 mb-4">8. Eigentumsvorbehalt</h2>
            <p className="mb-4">
              Alle gelieferten Materialien bleiben bis zur vollständigen Bezahlung aller Forderungen aus 
              der Geschäftsbeziehung Eigentum des Auftragnehmers.
            </p>

            <h2 className="text-2xl font-semibold mt-8 mb-4">9. Datenschutz</h2>
            <p className="mb-4">
              Der Auftragnehmer verpflichtet sich, alle im Rahmen des Auftrags bekannt gewordenen Daten 
              vertraulich zu behandeln und nur zur Auftragserfüllung zu verwenden.
            </p>

            <h2 className="text-2xl font-semibold mt-8 mb-4">10. Schlussbestimmungen</h2>
            <p className="mb-4">
              Es gilt österreichisches Recht. Erfüllungsort und Gerichtsstand ist Wien. Sollten einzelne 
              Bestimmungen dieser AGB unwirksam sein, bleibt die Wirksamkeit der übrigen Bestimmungen unberührt.
            </p>

            <div className="bg-gray-100 p-6 rounded-lg mt-8">
              <p className="text-sm text-gray-600">
                Stand: Januar 2024<br />
                IGM Malerei, Wien
              </p>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}