import React from "react";

// Verda Solar - Single-file React component (Tailwind CSS assumed)
// Default export: App
// Instructions: Add your logo at /public/logo.png or replace the <img> src.

export default function App() {
  return (
    <div className="min-h-screen font-sans text-slate-800 bg-gray-50">
      {/* Navbar */}
      <header className="bg-white shadow-sm sticky top-0 z-40">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img src="/logo.png" alt="Verda Solar" className="h-10 w-10 object-contain rounded" />
            <div>
              <h1 className="text-lg font-bold">Verda Solar</h1>
              <div className="text-xs text-slate-500">Sisteme fotovoltaice — instalare & mentenanță</div>
            </div>
          </div>
          <nav className="hidden md:flex gap-6 items-center text-sm">
            <a href="#home" className="hover:text-green-600">Acasă</a>
            <a href="#despre" className="hover:text-green-600">Despre</a>
            <a href="#servicii" className="hover:text-green-600">Servicii</a>
            <a href="#proiecte" className="hover:text-green-600">Proiecte</a>
            <a href="#contact" className="btn-primary px-4 py-2 rounded bg-green-600 text-white">Contact</a>
          </nav>
          <button className="md:hidden p-2">☰</button>
        </div>
      </header>

      {/* Hero */}
      <section id="home" className="bg-gradient-to-r from-green-600 to-emerald-500 text-white">
        <div className="max-w-6xl mx-auto px-6 py-20 lg:py-28 flex flex-col lg:flex-row items-center gap-10">
          <div className="flex-1">
            <h2 className="text-3xl lg:text-4xl font-extrabold leading-tight">Instalări fotovoltaice sigure și eficiente pentru casa și afacerea ta</h2>
            <p className="mt-4 text-lg text-emerald-100/90">La <strong>Verda Solar</strong> combinăm tehnologie de vârf și practici de instalare profesioniste. Sistemele noastre cu <strong>ArcBox</strong> și control la nivel de panou asigură monitorizare și siguranță superioare, cu o producție medie cu <strong>30% mai mare</strong> decât soluțiile standard.</p>
            <div className="mt-6 flex gap-4">
              <a href="#contact" className="px-5 py-3 rounded bg-white text-green-700 font-semibold">Cere ofertă</a>
              <a href="#proiecte" className="px-5 py-3 rounded border border-white/30">Vezi proiecte</a>
            </div>
            <ul className="mt-6 space-y-2 text-sm text-emerald-100">
              <li>✅ Instalare profesională certificată</li>
              <li>✅ Monitorizare și testare la nivel de panou</li>
              <li>✅ Protecție avansată la scântei și arcuri electrice (ArcBox)</li>
            </ul>
          </div>
          <div className="flex-1">
            <div className="bg-white/10 rounded-2xl p-6 shadow-xl">
              <img src="/hero-solar.jpg" alt="panouri fotovoltaice" className="w-full rounded-lg object-cover h-64" />
              <div className="mt-4 text-sm text-emerald-50/90">Imagine reprezentativă. Înlocuiește cu fotografii din proiectele Verda Solar.</div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust & Stats */}
      <section className="max-w-6xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-lg p-6 shadow-sm">
          <h3 className="text-2xl font-bold">Siguranță</h3>
          <p className="mt-2 text-sm text-slate-600">Sisteme cu ArcBox și verificări la nivel de panou pentru detecție rapidă și eliminarea riscurilor.</p>
        </div>
        <div className="bg-white rounded-lg p-6 shadow-sm">
          <h3 className="text-2xl font-bold">Eficiență +30%</h3>
          <p className="mt-2 text-sm text-slate-600">Tehnologie de optimizare la nivelul panoului și proiectare orientată spre randament maxim.</p>
        </div>
        <div className="bg-white rounded-lg p-6 shadow-sm">
          <h3 className="text-2xl font-bold">Instalatori autorizați</h3>
          <p className="mt-2 text-sm text-slate-600">Echipă cu experiență, echipamente profesionale și garanție pentru fiecare proiect.</p>
        </div>
      </section>

      {/* Servicii */}
      <section id="servicii" className="bg-white py-12">
        <div className="max-w-6xl mx-auto px-6">
          <h3 className="text-3xl font-bold">Serviciile noastre</h3>
          <p className="mt-2 text-slate-600">Punem la dispoziție servicii complete — de la consultanță și proiectare până la instalare și mentenanță.</p>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 border rounded-lg">
              <h4 className="font-bold text-lg">Proiectare & consultanță</h4>
              <p className="mt-2 text-sm text-slate-600">Analizăm consumul și proprietatea pentru a propune soluția optimă.</p>
            </div>
            <div className="p-6 border rounded-lg">
              <h4 className="font-bold text-lg">Instalare profesională</h4>
              <p className="mt-2 text-sm text-slate-600">Instalări efectuate de echipa noastră cu proceduri stricte de calitate și siguranță.</p>
            </div>
            <div className="p-6 border rounded-lg">
              <h4 className="font-bold text-lg">Monitorizare & mentenanță</h4>
              <p className="mt-2 text-sm text-slate-600">Sistemul controlează și verifică fiecare panou — rapoarte, alerte și intervenții rapide.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Technology highlight */}
      <section className="max-w-6xl mx-auto px-6 py-12">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div>
            <h3 className="text-2xl font-bold">Tehnologie: ArcBox & Control la nivel de panou</h3>
            <p className="mt-4 text-slate-600">Implementăm ArcBox pentru detectarea și izolarea arcurilor electrice. Mai mult, fiecare panou este monitorizat individual — asta înseamnă detectare precoce a defecțiunilor, curbe de producție analizate și optimizare constantă a performanței.</p>
            <ul className="mt-4 space-y-2 text-sm text-slate-600">
              <li>• Detectare ARC în timp real</li>
              <li>• Optimizare randament la nivel de panou</li>
              <li>• Integrare cu aplicație de monitorizare și rapoarte</li>
            </ul>
          </div>
          <div>
            <div className="bg-gray-50 border rounded-lg p-6">
              <h4 className="font-semibold">Avantajul clienților Verda Solar</h4>
              <p className="mt-2 text-slate-600">Produție estimată cu <strong>+30%</strong> față de sisteme convenționale (în medie, în funcție de locație și orientare).</p>
              <div className="mt-4">
                <a href="#contact" className="inline-block px-4 py-2 rounded bg-green-600 text-white">Solicită audit gratuit</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Proiecte / Portofoliu */}
      <section id="proiecte" className="bg-white py-12">
        <div className="max-w-6xl mx-auto px-6">
          <h3 className="text-3xl font-bold">Proiecte recent finalizate</h3>
          <p className="mt-2 text-slate-600">Exemple de instalări realizate de echipa Verda Solar. Încarcă imagini reale din proiectele tale pentru a înlocui placeholder-ele.</p>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: 6 }).map((_, i) => (
              <article key={i} className="border rounded-lg overflow-hidden bg-gray-50">
                <img src={`/project-${i + 1}.jpg`} alt={`Proiect ${i + 1}`} className="w-full h-48 object-cover" />
                <div className="p-4">
                  <h5 className="font-semibold">Instalare rezidențială {i + 1}</h5>
                  <p className="text-sm text-slate-600 mt-1">Panouri, ArcBox, monitorizare la nivel de panou — instalare finalizată cu succes.</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="max-w-6xl mx-auto px-6 py-12">
        <h3 className="text-2xl font-bold">Ce spun clienții</h3>
        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
          <blockquote className="p-6 bg-white border rounded-lg">„Montaj profesionist și comunicare excelentă. Producția a crescut vizibil.” — Maria, Cluj-Napoca</blockquote>
          <blockquote className="p-6 bg-white border rounded-lg">„Monitorizarea la nivel de panou ne-a scos în evidență un modul defect — intervenție rapidă.” — Andrei, Timișoara</blockquote>
          <blockquote className="p-6 bg-white border rounded-lg">„Am ales Verda Solar pentru siguranță — recomand.” — Ioan, București</blockquote>
        </div>
      </section>

      {/* Contact */}
      <footer id="contact" className="bg-emerald-700 text-white py-12">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-8">
          <div>
            <h3 className="text-2xl font-bold">Contact</h3>
            <p className="mt-2 text-emerald-100/90">Trimite-ne un mesaj sau programează un audit gratuit — îți răspundem rapid.</p>
            <ul className="mt-4 text-sm text-emerald-100/90 space-y-2">
              <li>📍 Sediu: [Adresa ta aici]</li>
              <li>📞 Telefon: <a href="tel:+407XXXXXXXX" className="underline">+40 7XX XXX XXX</a></li>
              <li>✉️ Email: <a href="mailto:office@verdasolar.ro" className="underline">office@verdasolar.ro</a></li>
            </ul>
          </div>
          <div>
            <form className="bg-white p-6 rounded-lg text-slate-800">
              <label className="block text-sm font-medium">Nume</label>
              <input className="mt-1 block w-full p-2 border rounded" placeholder="Numele tău" />

              <label className="block text-sm font-medium mt-4">Email</label>
              <input className="mt-1 block w-full p-2 border rounded" placeholder="email@exemplu.ro" />

              <label className="block text-sm font-medium mt-4">Mesaj</label>
              <textarea className="mt-1 block w-full p-2 border rounded" rows={4} placeholder="Detalii proiect..." />

              <div className="mt-4 flex items-center justify-between">
                <button type="button" className="px-4 py-2 rounded bg-emerald-700 text-white">Trimite</button>
                <div className="text-xs text-emerald-100">Răspundem în 1-2 zile lucrătoare</div>
              </div>
            </form>
          </div>
        </div>
        <div className="max-w-6xl mx-auto px-6 mt-8 text-sm text-emerald-100/80">© {new Date().getFullYear()} Verda Solar — Toate drepturile rezervate</div>
      </footer>
    </div>
  );
}
