
'use client';
import { useEffect, useState } from 'react';

const slides = [
  "https://images.unsplash.com/photo-1526481280694-3f9a27ff0f88?q=80&w=1920&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1508009603885-50cf7c579365?q=80&w=1920&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1469474968028-56623f02e42e?q=80&w=1920&auto=format&fit=crop"
];

export default function Hero(){
  const [index, setIndex] = useState(0);
  const [showVideo, setShowVideo] = useState(true);

  useEffect(()=>{
    const t = setInterval(()=> setIndex(p => (p+1)%slides.length), 6000);
    return ()=>clearInterval(t);
  },[]);

  return (
    <section className="hero">
      {showVideo ? (
        <video src="https://cdn.coverr.co/videos/coverr-the-city-of-dubai-1544/1080p.mp4" autoPlay muted loop playsInline onError={()=>setShowVideo(false)} />
      ) : (
        slides.map((s,i)=>(
          <div key={i} className={"slide "+(i===index?'show ken':'')} style={{backgroundImage:`url(${s})`}} />
        ))
      )}
      <div className="overlay" />
      <div className="container content h-full flex flex-col justify-center">
        <h1 className="text-4xl md:text-5xl font-bold text-white max-w-4xl leading-tight reveal">
          Soluzioni d’investimento e piani pensione per <span className="text-blue-200">italiani all’estero</span>
        </h1>
        <p className="text-white/90 mt-6 text-lg md:text-xl max-w-3xl reveal">
          Piani internazionali sicuri, flessibili e fiscalmente efficienti per residenti in Medio Oriente, Asia, Africa e Sud America.
        </p>
        <div className="mt-8 reveal flex gap-4">
          <a href="/contatti" className="btn-primary">Richiedi consulenza</a>
          <a href="#servizi" className="inline-flex items-center gap-2 font-semibold text-white/90">Vedi servizi →</a>
        </div>
      </div>
    </section>
  );
}
