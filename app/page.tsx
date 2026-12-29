import Link from "next/link";

export default function Home() {
  return (
    <main>
      <header className="bg-white shadow-sm">
        <div className="max-w-5xl mx-auto px-4 py-4 flex justify-between items-center">
          <span className="text-2xl font-bold text-green-700">SME Invoice</span>
          <Link href="/invoice" className="bg-green-600 text-white px-4 py-2 rounded-lg">
            Factură nouă
          </Link>
        </div>
      </header>

      <section className="max-w-5xl mx-auto px-4 py-16 text-center">
        <h1 className="text-4xl md:text-5xl font-bold mb-6">Facturi în 30 de secunde</h1>
        <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
          Majoritatea firmelor mici din România încă lucrează pe Excel sau hârtie. 
          Acest tool îți permite să emiți facturi clare, să salvezi clienți și să fii organizat — fără să înveți un software complicat.
        </p>
        <Link href="/invoice" className="inline-block bg-green-600 text-white text-lg px-8 py-4 rounded-xl">
          Creează prima factură →
        </Link>
      </section>

      <section className="bg-white py-16">
        <div className="max-w-5xl mx-auto px-4 grid md:grid-cols-3 gap-8 text-center">
          <div>
            <h3 className="font-semibold text-lg mb-2">Rapid</h3>
            <p className="text-gray-600">Completezi datele, salvezi, descarci.</p>
          </div>
          <div>
            <h3 className="font-semibold text-lg mb-2">Simplu</h3>
            <p className="text-gray-600">Fără module inutile. Doar ce ai nevoie.</p>
          </div>
          <div>
            <h3 className="font-semibold text-lg mb-2">Românesc</h3>
            <p className="text-gray-600">RON, limbaj clar, fără bariere.</p>
          </div>
        </div>
      </section>

      <footer className="py-8 text-center text-sm text-gray-500">
        SME Invoice RO • Digitalizare practică pentru firme mici.
      </footer>
    </main>
  );
}
