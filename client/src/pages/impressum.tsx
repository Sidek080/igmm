import Header from "@/components/header";
import Footer from "@/components/footer";

export default function Impressum() {
  return (
    <div className="min-h-screen">
      <Header />
      <main className="pt-20 pb-16">
        <div className="container mx-auto px-4 max-w-4xl">
          <h1 className="text-4xl font-bold mb-8 text-gray-900">Impressum</h1>
          
          <div className="prose prose-lg max-w-none">
            <h2 className="text-2xl font-semibold mt-8 mb-4">Angaben gemäß § 5 TMG</h2>
            <div className="bg-gray-100 p-6 rounded-lg mb-6">
              <p className="mb-2"><strong>IGM Malerei</strong></p>
              <p className="mb-2">Inhaber: Herr Gümüs Ibrahim</p>
              <p className="mb-2">Fünfhausgasse 14/4</p>
              <p className="mb-2">1150 Wien, Österreich</p>
            </div>

            <h2 className="text-2xl font-semibold mt-8 mb-4">Kontakt</h2>
            <div className="bg-gray-100 p-6 rounded-lg mb-6">
              <p className="mb-2"><strong>Telefon:</strong> +436765317608</p>
              <p className="mb-2"><strong>E-Mail:</strong> office@igm-malerei.at</p>
              <p><strong>Website:</strong> igm-malerei.at</p>
            </div>

            <h2 className="text-2xl font-semibold mt-8 mb-4">Firmenbuch</h2>
            <p className="mb-4">
              Firmenbuchnummer: <strong>FN 608850 v</strong><br />
              Firmenbuchgericht: Handelsgericht Wien
            </p>

            <h2 className="text-2xl font-semibold mt-8 mb-4">Wirtschaftskammer</h2>
            <p className="mb-4">
              Mitglied der Wirtschaftskammer Wien<br />
              Fachgruppe: Maler und Anstreicher
            </p>

            <h2 className="text-2xl font-semibold mt-8 mb-4">Aufsichtsbehörde</h2>
            <p className="mb-4">
              Magistrat der Stadt Wien<br />
              Gewerberecht
            </p>

            <h2 className="text-2xl font-semibold mt-8 mb-4">Berufsrechtliche Regelungen</h2>
            <p className="mb-4">
              Es gelten folgende berufsrechtliche Regelungen:<br />
              Gewerbeordnung (GewO)<br />
              Einsehbar unter: <a href="https://www.ris.bka.gv.at" className="text-brand-red hover:underline">www.ris.bka.gv.at</a>
            </p>

            <h2 className="text-2xl font-semibold mt-8 mb-4">Haftung für Inhalte</h2>
            <p className="mb-4">
              Als Diensteanbieter sind wir gemäß § 7 Abs.1 TMG für eigene Inhalte auf diesen Seiten nach den 
              allgemeinen Gesetzen verantwortlich. Nach §§ 8 bis 10 TMG sind wir als Diensteanbieter jedoch nicht 
              unter der Verpflichtung, übermittelte oder gespeicherte fremde Informationen zu überwachen oder nach 
              Umständen zu forschen, die auf eine rechtswidrige Tätigkeit hinweisen.
            </p>

            <h2 className="text-2xl font-semibold mt-8 mb-4">Haftung für Links</h2>
            <p className="mb-4">
              Unser Angebot enthält Links zu externen Websites Dritter, auf deren Inhalte wir keinen Einfluss haben. 
              Deshalb können wir für diese fremden Inhalte auch keine Gewähr übernehmen. Für die Inhalte der verlinkten 
              Seiten ist stets der jeweilige Anbieter oder Betreiber der Seiten verantwortlich.
            </p>

            <h2 className="text-2xl font-semibold mt-8 mb-4">Urheberrecht</h2>
            <p className="mb-4">
              Die durch die Seitenbetreiber erstellten Inhalte und Werke auf diesen Seiten unterliegen dem österreichischen 
              Urheberrecht. Die Vervielfältigung, Bearbeitung, Verbreitung und jede Art der Verwertung außerhalb der 
              Grenzen des Urheberrechtes bedürfen der schriftlichen Zustimmung des jeweiligen Autors bzw. Erstellers.
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
