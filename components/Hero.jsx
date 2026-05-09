function Hero(){
  const [scrollY, setScrollY] = React.useState(0);
  const [searchTab, setSearchTab] = React.useState('usados');
  const [marca, setMarca] = React.useState('Todas');
  const [precio, setPrecio] = React.useState(50);
  const [introState, setIntroState] = React.useState('animating'); // 'animating' or 'done'

  React.useEffect(()=>{
    const onScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', onScroll, {passive:true});
    return () => window.removeEventListener('scroll', onScroll);
  },[]);

  // Parallax layers
  const bgParallax   = scrollY * 0.5;
  const carParallax  = scrollY * 0.12;
  const textParallax = scrollY * 0.35;
  const fgParallax   = scrollY * 0.8; // Foreground moves much faster

  const baseOpacity = scrollY < 150 ? 1 : Math.max(0, 1 - (scrollY - 150) / 600); // Wait 150px before starting fade-out
  const heroOpacity = introState === 'done' ? baseOpacity : 0;

  return (
    <section className="hero-section" style={{
      position:'relative', overflow:'hidden', height:'100vh', minHeight:'800px',
      background:'linear-gradient(170deg, #fff 0%, #F0F4F8 60%, #E8EDF3 100%)',
      display:'flex', flexDirection:'column',
    }}>

      {/* Layer 0: Background Geometric */}
      <div style={{
        position:'absolute', inset:0, pointerEvents:'none',
        transform:`translateY(${bgParallax}px)`, willChange:'transform',
      }}>
        <div style={{
          position:'absolute', right:'-5%', top:'-10%', width:'70vw', height:'70vw',
          background:'radial-gradient(circle, rgba(7,139,101,0.08) 0%, transparent 70%)',
          borderRadius:'50%'
        }}/>
      </div>

      {/* Layer 1: The Giant 360 Viewer */}
      <div className={`hero-viewer ${introState}`} style={{
        position:'absolute', 
        transform:`translateY(${carParallax}px)`,
        transition: 'all 1.2s cubic-bezier(0.22, 1, 0.36, 1)',
        willChange:'transform, right, bottom, top',
        zIndex:2, filter:'drop-shadow(0 80px 100px rgba(11,31,53,0.25))',
      }}>
        <BaicViewer360 onIntroComplete={() => setIntroState('done')} />
        
        {/* Floating Badges with their own subtle movement */}
        <FloatingSpec className="spec-1" style={{
          top: '5%', left: '15%', transform: `translateY(${scrollY * -0.05}px)`,
          opacity: introState === 'done' ? 1 : 0, transition: 'opacity 1s 0.5s ease',
        }}
          label="Modelo destacado" value="BAIC X55 Plus" sub="Automática · 1.5 Turbo · 2026" />
        <FloatingSpec className="spec-2" style={{
          bottom: '25%', right: '5%', transform: `translateY(${scrollY * 0.05}px)`,
          opacity: introState === 'done' ? 1 : 0, transition: 'opacity 1s 0.7s ease',
        }}
          label="Financiación" value="US$ 295 / mes" sub="TNA 14,9% · Plan UVA" accent />
      </div>

      {/* Layer 2: Content (Text) */}
      <div className="hero-text-wrap" style={{
        position:'relative', zIndex:4, maxWidth:1320, margin:'0 auto', padding:'0 32px',
        width:'100%', flex:1, display:'flex', flexDirection:'column', justifyContent:'center',
        paddingBottom: '12vh', // Shift content upwards to compensate for nav and improve visual balance
        transform:`translateY(${textParallax}px)`, opacity: heroOpacity, 
        transition: 'opacity 1s cubic-bezier(0.22, 1, 0.36, 1)',
        willChange:'transform,opacity',
        pointerEvents: introState === 'done' ? 'none' : 'none' // Allow interaction with layers below
      }}>
        <div style={{maxWidth:650, pointerEvents: 'auto'}}>
          <div style={{
            display:'inline-flex', alignItems:'center', gap:10, padding:'8px 16px', borderRadius:99,
            background:'#fff', border:'1px solid var(--line)', boxShadow:'0 4px 12px rgba(11,31,53,0.05)',
            marginBottom:24, animation:'fadeSlideUp .6s ease both',
          }}>
            <span style={{width:8, height:8, borderRadius:99, background:'#078B65', animation:'pulse 2s infinite'}}/>
            <span style={{fontSize:13, fontWeight:600, color:'#0B1F35'}}>Showroom Mendoza: Unidades con entrega inmediata</span>
          </div>

          <h1 style={{
            fontFamily:'Montserrat, sans-serif', fontWeight:900, fontSize:'clamp(48px, 6vw, 96px)',
            lineHeight:0.9, letterSpacing:'-0.04em', margin:'0 0 24px', color:'#0B1F35',
            animation:'fadeSlideUp .8s .1s ease both',
          }}>
            Tu próximo<br/>
            auto, hoy.<br/>
            <span style={{color:'#078B65', fontStyle:'italic'}}>Sin esperas.</span>
          </h1>

          <p style={{
            fontSize:18, lineHeight:1.5, color:'#3a4655', maxWidth:500, margin:'0 0 32px',
            animation:'fadeSlideUp .8s .2s ease both',
          }}>
            La experiencia de un 0 km en usados seleccionados y la línea completa de BAIC con el respaldo de Lorenzo.
          </p>

          <div style={{display:'flex', gap:16, animation:'fadeSlideUp .8s .3s ease both'}}>
            <a href="#stock" style={{
              padding:'20px 40px', background:'#0B1F35', color:'#fff', borderRadius:99,
              fontWeight:700, fontSize:16, boxShadow:'0 20px 40px -10px rgba(11,31,53,0.4)',
              transition:'all .3s'
            }} onMouseEnter={e=>e.currentTarget.style.transform='translateY(-5px)'}
               onMouseLeave={e=>e.currentTarget.style.transform='translateY(0)'}>
              Ver Stock Disponible
            </a>
            <a href="#contacto" style={{
              padding:'20px 40px', background:'#fff', color:'#0B1F35', borderRadius:99,
              fontWeight:700, fontSize:16, border:'1px solid var(--line-strong)',
              transition:'all .3s'
            }} onMouseEnter={e=>e.currentTarget.style.background='#F4F6F8'}
               onMouseLeave={e=>e.currentTarget.style.background='#fff'}>
              Contactar Asesor
            </a>
          </div>
        </div>
      </div>

      {/* Layer 3: Foreground Cinematic Bokeh/Blur */}
      <div style={{
        position:'absolute', bottom:'-10%', left:'-5%', width:'400px', height:'400px',
        background:'radial-gradient(circle, rgba(7,139,101,0.2) 0%, transparent 70%)',
        filter:'blur(60px)', zIndex:10, pointerEvents:'none',
        transform:`translateY(${fgParallax * -1}px)`, willChange:'transform'
      }}/>
      
      <div style={{
        position:'absolute', top:'10%', right:'5%', width:'300px', height:'300px',
        background:'radial-gradient(circle, rgba(21,92,154,0.15) 0%, transparent 70%)',
        filter:'blur(80px)', zIndex:10, pointerEvents:'none',
        transform:`translateY(${fgParallax * -0.5}px)`, willChange:'transform'
      }}/>

      <style>{`
        @keyframes fadeSlideUp {
          from { opacity:0; transform:translateY(40px); }
          to   { opacity:1; transform:translateY(0); }
        }
        @keyframes pulse {
          0% { transform: scale(1); opacity: 1; }
          50% { transform: scale(1.5); opacity: 0.5; }
          100% { transform: scale(1); opacity: 1; }
        }
      `}</style>
    </section>
  );
}

function FloatingSpec({label, value, sub, accent, style={}, className=''}){
  return (
    <div className={className} style={{
      position:'absolute', background:'rgba(255,255,255,0.9)', backdropFilter:'blur(20px)',
      border:'1px solid rgba(255,255,255,0.3)', borderRadius:24, padding:'24px 28px',
      minWidth:240, boxShadow:'0 30px 60px -12px rgba(11,31,53,0.15)', zIndex: 10,
      pointerEvents: 'none', // Don't block the 360 viewer interaction
      ...style,
    }}>
      <div style={{fontSize:11, fontWeight:700, letterSpacing:'.1em', color:'#6B747D', textTransform:'uppercase', marginBottom:8}}>{label}</div>
      <div style={{
        fontFamily:'Montserrat, sans-serif', fontWeight:800, fontSize:28,
        color: accent ? '#078B65' : '#0B1F35', lineHeight:1.1,
      }}>{value}</div>
      <div style={{fontSize:12, color:'#6B747D', marginTop:8, fontWeight:500}}>{sub}</div>
    </div>
  );
}

window.Hero = Hero;
