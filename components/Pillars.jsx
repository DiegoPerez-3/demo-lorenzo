function Pillars(){
  const items = [
    {n:'01', t:'Condiciones transparentes', d:'Precio claro, sin sorpresas. Te mostramos historial, revisión y documentación de cada unidad.'},
    {n:'02', t:'Financiación personalizada', d:'Trabajamos con bancos y financieras locales. Plan a tu medida, en pesos o dólares.'},
    {n:'03', t:'Revisión completa',          d:'Cada usado pasa por una inspección de 80 puntos antes de salir a la venta.'},
    {n:'04', t:'Prueba sin compromiso',      d:'Coordiná un test drive en cualquiera de nuestras sucursales. Cero presión.'},
  ];

  const sectionRef = React.useRef(null);
  const [scrollRel, setScrollRel] = React.useState(0); // 0..1 relative scroll through section
  const [leftRef, leftRevealed]   = useScrollReveal({threshold:0.15});
  const [gridRef, gridRevealedIdx] = useScrollRevealList(items.length, {stagger:130, delay:100});

  React.useEffect(()=>{
    const onScroll = () => {
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const rel = Math.max(0, Math.min(1, -rect.top / (rect.height - window.innerHeight * 0.6)));
      setScrollRel(rel);
    };
    window.addEventListener('scroll', onScroll, {passive:true});
    return () => window.removeEventListener('scroll', onScroll);
  },[]);

  // Parallax offsets — SVG stripes move at different speed than cards
  const stripesY  = scrollRel * -80;
  const cardsY    = scrollRel * -30;

  return (
    <section id="pilares" ref={sectionRef} className="section-pad" style={{
      padding:'140px 32px', background:'#0B1F35', color:'#fff',
      position:'relative', overflow:'hidden',
    }}>

      {/* Layer 0: deep background stripes — slower parallax */}
      <div style={{
        position:'absolute', inset:0, pointerEvents:'none',
        transform:`translateY(${stripesY}px)`,
        willChange:'transform',
      }}>
        <svg width="1000" height="1000" viewBox="0 0 1000 1000"
          style={{position:'absolute', left:-300, bottom:-400, opacity:.55, overflow:'visible'}} aria-hidden>
          <g transform="rotate(-18 500 500)">
            <rect x="330" y="-1000" width="90"  height="3000" fill="#078B65" opacity=".22"/>
            <rect x="450" y="-1000" width="45"  height="3000" fill="#155C9A" opacity=".38"/>
            <rect x="520" y="-1000" width="22"  height="3000" fill="#078B65" opacity=".15"/>
          </g>
        </svg>
        {/* Star-dot field */}
        <div style={{
          position:'absolute', inset:0,
          backgroundImage:'radial-gradient(rgba(255,255,255,0.06) 1px, transparent 1px)',
          backgroundSize:'40px 40px',
        }}/>
      </div>

      {/* Glow orb — closer layer, moves faster */}
      <div style={{
        position:'absolute', right:-200, top:-200,
        width:700, height:700, borderRadius:'50%',
        background:'radial-gradient(circle, rgba(7,139,101,0.18) 0%, transparent 65%)',
        pointerEvents:'none',
        transform:`translateY(${scrollRel * 60}px)`,
        willChange:'transform',
      }}/>

      <div className="pillars-grid" style={{
        position:'relative', maxWidth:1320, margin:'0 auto',
        display:'grid', gridTemplateColumns:'1fr 1.2fr', gap:80, alignItems:'flex-start',
      }}>

        {/* Left text — slides in from left */}
        <div ref={leftRef} style={{
          opacity: leftRevealed ? 1 : 0,
          transform: leftRevealed ? 'translateX(0)' : 'translateX(-56px)',
          transition:'opacity .8s ease, transform .8s ease',
        }}>
          <div style={{fontSize:12, fontWeight:600, letterSpacing:'.12em', textTransform:'uppercase', color:'#078B65', marginBottom:14}}>· Pilares Autoferia</div>
          <h2 className="section-h2" style={{
            fontFamily:'Montserrat, sans-serif', fontWeight:800, letterSpacing:'-0.025em',
            fontSize:'clamp(40px, 4.5vw, 64px)', lineHeight:1, margin:0, textWrap:'balance',
          }}>
            Comprar tu próximo auto debería sentirse como una{' '}
            <span style={{fontStyle:'italic', color:'#078B65'}}>experiencia 0 km.</span>
          </h2>
          <p style={{fontSize:17, lineHeight:1.6, color:'rgba(255,255,255,0.72)', marginTop:28, maxWidth:480, textWrap:'pretty'}}>
            Por eso construimos cada parte del proceso para que vos elijas con seguridad, claridad y respaldo. Sin letras chicas, sin sorpresas.
          </p>
          <a href="#" style={{
            display:'inline-flex', alignItems:'center', gap:10, marginTop:40,
            padding:'14px 24px', background:'#fff', color:'#0B1F35',
            borderRadius:99, fontWeight:600, fontSize:14,
            transition:'transform .2s, box-shadow .2s',
          }}
          onMouseEnter={e=>{e.currentTarget.style.transform='translateY(-3px)'; e.currentTarget.style.boxShadow='0 16px 32px -10px rgba(0,0,0,0.3)';}}
          onMouseLeave={e=>{e.currentTarget.style.transform='translateY(0)'; e.currentTarget.style.boxShadow='none';}}>
            Conocer la empresa →
          </a>
        </div>

        {/* Right cards grid — staggered from right + parallax */}
        <div ref={gridRef} className="pillar-cards" style={{
          display:'grid', gridTemplateColumns:'1fr 1fr', gap:1,
          background:'rgba(255,255,255,0.07)', borderRadius:20, overflow:'hidden',
          transform:`translateY(${cardsY}px)`,
          willChange:'transform',
        }}>
          {items.map((it, i) => (
            <PillarCard key={it.n} it={it} i={i} revealed={gridRevealedIdx >= i}/>
          ))}
        </div>
      </div>
    </section>
  );
}

function PillarCard({it, i, revealed}){
  const [hover, setHover] = React.useState(false);
  return (
    <div style={{
      padding:'36px 32px', background:'#0B1F35', minHeight:240,
      display:'flex', flexDirection:'column', justifyContent:'space-between',
      borderBottom: i < 2 ? '1px solid rgba(255,255,255,0.07)' : 'none',
      opacity: revealed ? 1 : 0,
      background: hover ? 'rgba(7,139,101,0.12)' : '#0B1F35',
      transition:'background .3s ease, opacity .6s ease, transform .6s ease',
      transform: revealed ? 'translateX(0)' : 'translateX(40px)',
    }}
    onMouseEnter={()=>setHover(true)}
    onMouseLeave={()=>setHover(false)}>
      <div style={{fontFamily:'Barlow Condensed, sans-serif', fontWeight:600, fontSize:14, color:'#078B65', letterSpacing:'.1em'}}>{it.n}</div>
      <div>
        <div style={{
          fontFamily:'Montserrat, sans-serif', fontWeight:700, fontSize:20, color:'#fff',
          letterSpacing:'-0.01em', marginBottom:10, textWrap:'balance',
          transition:'color .3s',
          color: hover ? '#fff' : '#fff',
        }}>{it.t}</div>
        <div style={{fontSize:13.5, lineHeight:1.55, color:'rgba(255,255,255,0.7)', textWrap:'pretty'}}>{it.d}</div>
      </div>
    </div>
  );
}

window.Pillars = Pillars;
