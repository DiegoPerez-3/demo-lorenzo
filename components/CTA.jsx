function CTA(){
  const sectionRef = React.useRef(null);
  const [scrollRel, setScrollRel] = React.useState(0);
  const [cardRef, cardRevealed] = useScrollReveal({threshold:0.15});

  React.useEffect(()=>{
    const onScroll = () => {
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const rel = Math.max(0, Math.min(1, (window.innerHeight - rect.top) / (window.innerHeight + rect.height)));
      setScrollRel(rel);
    };
    window.addEventListener('scroll', onScroll, {passive:true});
    return () => window.removeEventListener('scroll', onScroll);
  },[]);

  const stripeParallax = scrollRel * -40;

  return (
    <section ref={sectionRef} style={{padding:'40px 32px 120px', background:'#fff'}} className="section-pad">
      <div ref={cardRef} className="cta-card" style={{
        maxWidth:1320, margin:'0 auto',
        background:'linear-gradient(135deg, #078B65 0%, #035C46 100%)',
        borderRadius:32, padding:'72px 64px',
        position:'relative', overflow:'hidden',
        color:'#fff',
        // Scale up on reveal
        opacity: cardRevealed ? 1 : 0,
        transform: cardRevealed ? 'scale(1) translateY(0)' : 'scale(0.96) translateY(40px)',
        transition:'opacity .8s ease, transform .8s cubic-bezier(.22,.68,0,1.1)',
      }}>

        {/* Parallax stripe decoration */}
        <div style={{
          position:'absolute', inset:0, pointerEvents:'none', overflow:'hidden',
          borderRadius:32,
        }}>
          <svg width="700" height="700" viewBox="0 0 700 700"
            style={{position:'absolute', right:-120, top:-180, opacity:.12,
              transform:`translateY(${stripeParallax}px)`, willChange:'transform'}} aria-hidden>
            <g transform="rotate(28 350 350)">
              <rect x="220" y="-100" width="70" height="950" fill="#fff"/>
              <rect x="310" y="-100" width="35" height="950" fill="#fff"/>
              <rect x="365" y="-100" width="18" height="950" fill="#fff"/>
            </g>
          </svg>
          {/* Glow blob */}
          <div style={{
            position:'absolute', left:-100, bottom:-100,
            width:400, height:400, borderRadius:'50%',
            background:'radial-gradient(circle, rgba(255,255,255,0.12), transparent 65%)',
            transform:`translateY(${scrollRel * 30}px)`,
            willChange:'transform',
          }}/>
        </div>

        <div className="cta-grid" style={{
          position:'relative', display:'grid', gridTemplateColumns:'1.4fr 1fr', gap:48, alignItems:'center',
        }}>
          <div>
            <div style={{fontSize:12, fontWeight:600, letterSpacing:'.12em', textTransform:'uppercase', color:'rgba(255,255,255,0.7)', marginBottom:14}}>· Tu próximo paso</div>
            <h2 className="section-h2" style={{
              fontFamily:'Montserrat, sans-serif', fontWeight:800, letterSpacing:'-0.025em',
              fontSize:'clamp(40px, 4.5vw, 64px)', lineHeight:1, margin:0, textWrap:'balance',
            }}>
              ¿Buscás un SUV cómodo para la familia?
            </h2>
            <p style={{fontSize:17, lineHeight:1.6, color:'rgba(255,255,255,0.87)', marginTop:24, maxWidth:560, textWrap:'pretty'}}>
              Escribinos por WhatsApp y un asesor te cuenta disponibilidad, condiciones de financiación y coordina entrega o test drive.
            </p>
          </div>
          <div style={{display:'flex', flexDirection:'column', gap:12}}>
            <a href="#" style={{
              padding:'18px 28px', background:'#fff', color:'#0B1F35',
              borderRadius:14, fontWeight:600, fontSize:15,
              display:'inline-flex', alignItems:'center', justifyContent:'space-between', gap:12,
              transition:'transform .2s, box-shadow .2s',
            }}
            onMouseEnter={e=>{e.currentTarget.style.transform='translateY(-3px)'; e.currentTarget.style.boxShadow='0 16px 32px -8px rgba(0,0,0,0.3)';}}
            onMouseLeave={e=>{e.currentTarget.style.transform='translateY(0)'; e.currentTarget.style.boxShadow='none';}}>
              <span style={{display:'inline-flex', alignItems:'center', gap:12}}>
                <svg width="20" height="20" viewBox="0 0 32 32" fill="#078B65"><path d="M16 3C9 3 3 9 3 16c0 2.4.7 4.6 1.9 6.6L3 29l6.5-1.7c1.9 1.1 4.1 1.7 6.5 1.7 7 0 13-6 13-13S23 3 16 3zm6.1 15.2c-.3-.2-1.9-1-2.2-1.1-.3-.1-.5-.2-.7.2-.2.3-.8 1-.9 1.2-.2.2-.3.2-.6.1-.3-.2-1.3-.5-2.5-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6.1-.1.3-.4.4-.5.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5 0-.1-.7-1.7-1-2.3-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.4 0 1.4 1 2.8 1.2 3 .1.2 2 3 4.8 4.2.7.3 1.2.5 1.6.6.7.2 1.3.2 1.8.1.6-.1 1.9-.8 2.1-1.5.3-.7.3-1.4.2-1.5-.1-.2-.3-.2-.6-.4z"/></svg>
                <span>Hablar por WhatsApp</span>
              </span>
              <span>→</span>
            </a>
            <a href="#" style={{
              padding:'18px 28px', background:'rgba(255,255,255,0.1)', color:'#fff',
              border:'1px solid rgba(255,255,255,0.25)',
              borderRadius:14, fontWeight:600, fontSize:15,
              display:'inline-flex', alignItems:'center', justifyContent:'space-between', gap:12,
              transition:'background .2s',
            }}
            onMouseEnter={e=>e.currentTarget.style.background='rgba(255,255,255,0.18)'}
            onMouseLeave={e=>e.currentTarget.style.background='rgba(255,255,255,0.1)'}>
              <span>Reservar prueba sin compromiso</span>
              <span>→</span>
            </a>
            <div style={{fontSize:12, color:'rgba(255,255,255,0.7)', marginTop:6, textAlign:'center'}}>Respuesta en menos de 15 minutos · Lun-Sáb</div>
          </div>
        </div>
      </div>
    </section>
  );
}

window.CTA = CTA;
