function Testimonios(){
  const items = [
    {q:'Compré un usado y todo el proceso fue muy claro. Me mostraron el historial, hicieron prueba conmigo y la financiación quedó cerrada en una semana.', a:'Mariana G.', r:'BAIC X35 · 2024', stars:5},
    {q:'Tres autos compré con ellos en los últimos diez años. La postventa es lo que más valoro: siempre están cuando los necesitás.', a:'Javier R.', r:'Toyota Hilux · 2023', stars:5},
    {q:'No conocía BAIC y la verdad que la atención y el respaldo Lorenzo me terminaron de convencer. Excelente equipamiento por el precio.', a:'Carolina M.', r:'BAIC X55 · 2026', stars:5},
  ];

  const sectionRef = React.useRef(null);
  const [scrollRel, setScrollRel] = React.useState(0);
  const [headerRef, headerRevealed] = useScrollReveal({threshold:0.15});
  const [listRef, revealedIdx] = useScrollRevealList(items.length, {stagger:150, delay:80});

  React.useEffect(()=>{
    const onScroll = () => {
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const rel = Math.max(0, Math.min(1, -rect.top / Math.max(1, rect.height - window.innerHeight * 0.5)));
      setScrollRel(rel);
    };
    window.addEventListener('scroll', onScroll, {passive:true});
    return () => window.removeEventListener('scroll', onScroll);
  },[]);

  // Alternating parallax: odd cards go up, even go down slightly (only on desktop)
  const isMobile = window.innerWidth < 768;
  const parallaxA =  isMobile ? 0 : scrollRel * -24;
  const parallaxB =  isMobile ? 0 : scrollRel *  24;

  return (
    <section ref={sectionRef} className="section-pad" style={{
      padding:'120px 32px', background:'#F4F6F8', overflow:'hidden',
    }}>
      <div style={{maxWidth:1320, margin:'0 auto'}}>

        <div ref={headerRef} className="header-row" style={{
          display:'flex', justifyContent:'space-between', alignItems:'flex-end', marginBottom:56, gap:24, flexWrap:'wrap',
          opacity: headerRevealed ? 1 : 0,
          transform: headerRevealed ? 'translateY(0)' : 'translateY(36px)',
          transition:'opacity .7s ease, transform .7s ease',
        }}>
          <div>
            <div style={{fontSize:12, fontWeight:600, letterSpacing:'.12em', textTransform:'uppercase', color:'#078B65', marginBottom:12}}>· Clientes</div>
            <h2 className="section-h2" style={{
              fontFamily:'Montserrat, sans-serif', fontWeight:800, letterSpacing:'-0.025em',
              fontSize:'clamp(36px, 4vw, 56px)', lineHeight:1, margin:0, color:'#0B1F35',
              textWrap:'balance', maxWidth:680,
            }}>
              4.9 ★ en Google. <span style={{fontStyle:'italic', color:'#078B65'}}>2.500+</span> historias.
            </h2>
          </div>
          <div className="metric-row" style={{display:'flex', gap:32, alignItems:'center'}}>
            <Metric n="98%" l="recompraría"/>
            <Metric n="4.9★" l="234 reseñas"/>
            <Metric n="40+" l="años en Mendoza"/>
          </div>
        </div>

        <div ref={listRef} className="testi-grid" style={{display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:20}}>
          {items.map((t,i)=>(
            <TestiCard key={i} t={t} i={i} revealed={revealedIdx >= i}
              extraY={i % 2 === 0 ? parallaxA : parallaxB}/>
          ))}
        </div>
      </div>
    </section>
  );
}

function TestiCard({t, i, revealed, extraY}){
  const [hover, setHover] = React.useState(false);
  const isMobile = window.innerWidth < 768;
  const dirMap = isMobile 
    ? ['translateY(50px)', 'translateY(50px)', 'translateY(50px)']
    : ['translateX(-50px)', 'translateY(50px)', 'translateX(50px)'];

  return (
    <div style={{
      opacity: revealed ? 1 : 0,
      transform: revealed
        ? `translateY(${extraY}px)`
        : `${dirMap[i % 3]} translateY(${extraY}px)`,
      transition:`opacity .65s ease, transform .65s cubic-bezier(.22,.68,0,1.1)`,
      willChange:'transform',
    }}>
      <div style={{
        background:'#fff', borderRadius:20, padding:'32px 28px', border:'1px solid var(--line)',
        display:'flex', flexDirection:'column', justifyContent:'space-between', minHeight:280,
        transition:'transform .3s cubic-bezier(.34,1.26,.64,1), box-shadow .3s ease',
        transform: hover ? 'translateY(-6px)' : 'translateY(0)',
        boxShadow: hover ? '0 24px 48px -16px rgba(11,31,53,0.16)' : '0 1px 0 rgba(11,31,53,0.04)',
      }}
      onMouseEnter={()=>setHover(true)}
      onMouseLeave={()=>setHover(false)}>
        <div>
          <div style={{display:'flex', gap:2, marginBottom:18}}>
            {[...Array(t.stars)].map((_,j)=>(
              <svg key={j} width="14" height="14" viewBox="0 0 14 14" fill="#FFB000">
                <path d="M7 1 L8.8 5.2 L13 5.6 L9.8 8.4 L10.7 12.5 L7 10.3 L3.3 12.5 L4.2 8.4 L1 5.6 L5.2 5.2 Z"/>
              </svg>
            ))}
          </div>
          <p style={{
            fontFamily:'Montserrat, sans-serif', fontWeight:500, fontSize:17, lineHeight:1.48,
            color:'#0B1F35', margin:0, letterSpacing:'-0.005em', textWrap:'pretty',
          }}>"{t.q}"</p>
        </div>
        <div style={{marginTop:24, paddingTop:20, borderTop:'1px solid var(--line)'}}>
          <div style={{fontWeight:700, fontSize:14, color:'#0B1F35'}}>{t.a}</div>
          <div style={{fontSize:12, color:'#6B747D', marginTop:2}}>{t.r}</div>
        </div>
      </div>
    </div>
  );
}

function Metric({n,l}){
  return (
    <div>
      <div style={{fontFamily:'Barlow Condensed, sans-serif', fontWeight:700, fontSize:32, color:'#0B1F35', lineHeight:1}}>{n}</div>
      <div style={{fontSize:12, color:'#6B747D', marginTop:4}}>{l}</div>
    </div>
  );
}

window.Testimonios = Testimonios;
