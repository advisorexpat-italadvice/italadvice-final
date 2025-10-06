
'use client';
import Hero from '@/components/Hero';

export default function Page(){
  return (
    <>
      <Hero />

      {/* Trust band */}
      <section className="bg-gray-50">
        <div className="container py-10">
          <div className="grid grid-cols-2 md:grid-cols-6 gap-4 items-center opacity-80">
            {['UCITS','ETF','Custody','D. Mgmt','Insurance','Platforms'].map((t,i)=>(
              <div key={i} className="text-center text-sm border rounded-xl py-3 bg-white">{t}</div>
            ))}
          </div>
        </div>
      </section>

      {/* Value proposition */}
      <section className="section">
        <div className="container grid md:grid-cols-2 gap-10 items-center">
          <div className="reveal">
            <h2 className="h2">Italiani all’estero, soluzioni internazionali</h2>
            <p className="text-slate-700">Strategie d’investimento e piani pensione pensati per residenti in Medio Oriente, Asia, Africa e Sud America. Focus su efficienza dei costi, qualità dei provider e benefici tipici delle strutture offshore.</p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="card p-6 reveal"><div className="text-3xl font-bold">✔</div><div className="opacity-70">Gestione professionale</div></div>
            <div className="card p-6 reveal"><div className="text-3xl font-bold">✔</div><div className="opacity-70">Custodia sicura</div></div>
            <div className="card p-6 reveal"><div className="text-3xl font-bold">✔</div><div className="opacity-70">Accesso globale</div></div>
            <div className="card p-6 reveal"><div className="text-3xl font-bold">✔</div><div className="opacity-70">Report trasparenti</div></div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="servizi" className="section bg-gray-50">
        <div className="container">
          <h2 className="h2 text-center reveal">Servizi principali</h2>
          <div className="grid md:grid-cols-3 gap-6 mt-8">
            {[
              {title:'Piani pensione internazionali',desc:'Costruisci il reddito futuro con soluzioni pensionistiche flessibili e benefici tipici delle strutture offshore.', href:'/servizi/piani-pensione-internazionali', img:'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?q=80&w=1200&auto=format&fit=crop'},
              {title:'Investimenti Lump Sum',desc:'Portafogli gestiti attivamente per allocare liquidità importanti con controllo del rischio.', href:'/servizi/investimenti-lump-sum', img:'https://images.unsplash.com/photo-1551281044-8d8d0d8c9b6a?q=80&w=1200&auto=format&fit=crop'},
              {title:'Piani di risparmio offshore',desc:'Accumulo disciplinato per famiglie expat con accesso a mercati globali.', href:'/servizi/piani-di-risparmio-offshore', img:'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=1200&auto=format&fit=crop'}
            ].map((s,i)=>(
              <a key={i} href={s.href} className="card overflow-hidden hover:shadow-lg transition reveal" style={{transitionDelay:`${i*60}ms`}}>
                <div className="h-44 w-full" style={{backgroundImage:`url(${s.img})`, backgroundSize:'cover', backgroundPosition:'center'}} />
                <div className="p-6">
                  <h3 className="h3">{s.title}</h3>
                  <p className="text-slate-600 mt-2">{s.desc}</p>
                  <span className="text-blue-700 font-semibold mt-4 inline-block">Scopri di più →</span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Offshore benefits band (parallax) */}
      <section className="parallax" style={{backgroundImage:"url('https://images.unsplash.com/photo-1518779578993-ec3579fee39f?q=80&w=1920&auto=format&fit=crop')"}}>
        <div className="container py-24">
          <div className="card p-6 md:p-10 bg-white/90 backdrop-blur reveal">
            <h2 className="h2">Efficienza tipica delle strutture offshore</h2>
            <p className="text-slate-700 max-w-3xl">Non forniamo consulenza fiscale; progettiamo piani e account con <em>benefici fiscali</em> tipici di wrapper e piattaforme internazionali, coordinandoci con consulenti locali quando necessario.</p>
          </div>
        </div>
      </section>

      {/* Process timeline */}
      <section className="section">
        <div className="container grid md:grid-cols-2 gap-10 items-start">
          <div>
            <h2 className="h2 reveal">Il nostro processo</h2>
            <div className="timeline mt-6">
              {[
                {t:'Analisi', d:'Profilo, obiettivi, orizzonte temporale, tolleranza al rischio.'},
                {t:'Proposta', d:'Asset allocation, piattaforme, costi e governance.'},
                {t:'Implementazione', d:'Apertura account, trasferimenti, consolidamento.'},
                {t:'Monitoraggio', d:'Report periodici, ribilanciamento, supporto continuativo.'}
              ].map((x,i)=>(
                <div key={i} className="step mb-6 reveal" style={{transitionDelay:`${i*60}ms`}}>
                  <h3 className="h3">{x.t}</h3>
                  <p className="text-slate-600">{x.d}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="card p-6 reveal">
            <h3 className="h3">FAQ rapide</h3>
            <details className="border-b py-3">
              <summary className="cursor-pointer font-medium">Come funziona la fiscalità nel mio Paese?</summary>
              <p className="text-slate-600 mt-2">Non forniamo planning fiscale. Usiamo strutture offshore con vantaggi tipici; per temi fiscali lavoriamo con consulenti locali.</p>
            </details>
            <details className="border-b py-3">
              <summary className="cursor-pointer font-medium">Posso trasferire piani esistenti?</summary>
              <p className="text-slate-600 mt-2">Valutiamo costi/benefici e proponiamo eventuale consolidamento su piattaforme più efficienti.</p>
            </details>
            <details className="py-3">
              <summary className="cursor-pointer font-medium">Quali sono i costi?</summary>
              <p className="text-slate-600 mt-2">Trasparenti: piattaforma/custodia + gestione + eventuali wrapper assicurativi.</p>
            </details>
          </div>
        </div>
      </section>

      {/* Regions */}
      <section className="section bg-gray-50">
        <div className="container">
          <h2 className="h2 text-center reveal">Aree geografiche che serviamo</h2>
          <div className="grid md:grid-cols-4 gap-6 mt-8">
            {[
              {title:'Medio Oriente', city:'Dubai', img:'https://images.unsplash.com/photo-1526481280694-3f9a27ff0f88?q=80&w=1200&auto=format&fit=crop'},
              {title:'Asia', city:'Bangkok', img:'https://images.unsplash.com/photo-1508009603885-50cf7c579365?q=80&w=1200&auto=format&fit=crop'},
              {title:'Africa', city:'Cape Town', img:'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=1200&auto=format&fit=crop'},
              {title:'Sud America', city:'São Paulo', img:'https://images.unsplash.com/photo-1532453288672-3a27e9be9efd?q=80&w=1200&auto=format&fit=crop'}
            ].map((r,i)=>(
              <div key={i} className="card overflow-hidden reveal hover:shadow-lg transition" style={{transitionDelay:`${i*60}ms`}}>
                <div className="h-40" style={{backgroundImage:`url(${r.img})`, backgroundSize:'cover', backgroundPosition:'center'}} />
                <div className="p-5">
                  <div className="text-sm text-slate-500">{r.title}</div>
                  <div className="font-semibold">{r.city}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section">
        <div className="container">
          <h2 className="h2 text-center reveal">Cosa dicono i clienti</h2>
          <div className="slider mt-6">
            {[
              {q:'Strategia chiara e aggiornamenti puntuali. Ho ottimizzato investimenti già esistenti.', a:'G.M., Dubai'},
              {q:'Trasferimento lump sum senza intoppi. Reportistica cristallina.', a:'L.R., Bangkok'},
              {q:'Piano risparmio per famiglia expat ben strutturato e flessibile.', a:'S.F., São Paulo'},
              {q:'Assistenza reattiva e accesso a piattaforme globali serie.', a:'A.C., Doha'}
            ].map((t,i)=>(
              <div key={i} className="slide-card card p-6 mr-4 min-w-[18rem]">
                <p className="text-slate-700">“{t.q}”</p>
                <p className="text-slate-500 mt-3 text-sm">— {t.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section bg-gray-50">
        <div className="container text-center">
          <h2 className="h2 reveal">Pronto a iniziare?</h2>
        <p className="text-slate-600 max-w-2xl mx-auto reveal">Parliamo dei tuoi obiettivi e costruiamo un piano coerente con la tua vita da expat.</p>
          <div className="mt-6 reveal"><a className="btn-primary" href="/contatti">Prenota una chiamata</a></div>
        </div>
      </section>
    </>
  )
}
