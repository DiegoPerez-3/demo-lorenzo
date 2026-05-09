// Brand logo — uses the official Autoferia by Lorenzo wordmark image
function Wordmark({ darkBg = false, scale = 1 }){
  const src = darkBg ? 'assets/logo-autoferia-dark.png' : 'assets/logo-autoferia-light.png';
  return (
    <img
      src={src}
      alt="Autoferia by Lorenzo"
      style={{
        height: 42*scale,
        width: 'auto',
        display:'block',
      }}
    />
  );
}

// Small isotype for compact use (footer accent strip, etc.) — uses the colored stripe motif
function Isotipo({ size = 32 }){
  return (
    <div style={{
      width: size, height: size*0.42,
      borderRadius: 2,
      background: 'linear-gradient(90deg, #00A86B 0%, #00A86B 33%, #FFB000 33%, #FFB000 66%, #E63946 66%, #E63946 100%)',
    }}/>
  );
}

function Nav(){
  const [scrolled, setScrolled] = React.useState(false);
  const [openMenu, setOpenMenu] = React.useState(null);

  React.useEffect(()=>{
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  },[]);

  const items = [
    { id:'nuevos', label:'Nuevos', sub:[
      {label:'BAIC', desc:'Línea SUV y crossovers nuevos', tag:'Importados'},
      {label:'Utilitarios', desc:'Para tu trabajo y emprendimiento', tag:'Comerciales'},
    ]},
    { id:'usados', label:'Usados', sub:[
      {label:'Outlet Autocyber', desc:'Selección con precios especiales', tag:'Promo'},
      {label:'Stock disponible', desc:'Más de 80 unidades revisadas', tag:'En stock'},
    ]},
    { id:'eco', label:'Ecomovilidad', href:'#eco' },
    { id:'postventa', label:'Postventa', href:'#postventa' },
    { id:'empresa', label:'Nosotros', sub:[
      {label:'Nuestra empresa', desc:'40+ años en Mendoza', tag:''},
      {label:'Pilares', desc:'Confianza, transparencia, respaldo', tag:''},
      {label:'Sucursales', desc:'Mendoza · San Luis', tag:''},
    ]},
  ];

  return (
    <header style={{
      position:'sticky', top:0, zIndex:50,
      background: scrolled ? 'rgba(255,255,255,0.92)' : 'rgba(255,255,255,0.0)',
      backdropFilter: scrolled ? 'saturate(140%) blur(12px)' : 'none',
      WebkitBackdropFilter: scrolled ? 'saturate(140%) blur(12px)' : 'none',
      borderBottom: scrolled ? '1px solid var(--line)' : '1px solid transparent',
      transition:'all .25s ease',
    }}>
      {/* top utility bar */}
      <div className="top-bar" style={{
        background:'#0B1F35',
        color:'rgba(255,255,255,0.78)',
        fontSize:12,
        letterSpacing:'.02em',
      }}>
        <div className="top-bar-row" style={{maxWidth:1320, margin:'0 auto', padding:'8px 32px', display:'flex', justifyContent:'space-between', alignItems:'center', gap:24}}>
          <div className="top-bar-left" style={{display:'flex', gap:24, alignItems:'center'}}>
            <span style={{display:'inline-flex', alignItems:'center', gap:6}}>
              <span style={{width:6, height:6, borderRadius:99, background:'#078B65', boxShadow:'0 0 0 3px rgba(7,139,101,0.25)'}}/>
              Concesionario oficial · Mendoza &amp; San Luis
            </span>
            <span style={{opacity:.5}} className="hide-md">·</span>
            <span className="hide-md">Lun a Vie 9–19h · Sáb 9–13h</span>
          </div>
          <div className="top-bar-right" style={{display:'flex', gap:20, alignItems:'center'}}>
            <span>+54 9 261 366-9567</span>
            <span style={{opacity:.5}} className="hide-md">·</span>
            <a href="#" style={{color:'#fff'}} className="hide-md">Mi cuenta</a>
            <a href="#" style={{color:'#fff'}} className="hide-md">ES / EN</a>
          </div>
        </div>
      </div>

      <div className="nav-row" style={{maxWidth:1320, margin:'0 auto', padding:'14px 32px', display:'flex', alignItems:'center', justifyContent:'space-between', gap:32}}>
        <a href="#" style={{display:'inline-flex'}}>
          <Wordmark scale={1.05} />
        </a>

        <nav className="nav-links" style={{display:'flex', gap:4, alignItems:'center'}} onMouseLeave={()=>setOpenMenu(null)}>
          {items.map(it => (
            <div key={it.id} style={{position:'relative'}} onMouseEnter={()=> it.sub && setOpenMenu(it.id)}>
              <button style={{
                padding:'10px 14px',
                fontWeight:600, fontSize:14, color:'#0B1F35',
                display:'inline-flex', alignItems:'center', gap:6,
                borderRadius:8,
                background: openMenu===it.id ? 'var(--showroom)' : 'transparent',
                transition:'background .15s',
              }}>
                {it.label}
                {it.sub && (
                  <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                    <path d="M2 4 L5 7 L8 4" stroke="#0B1F35" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                )}
              </button>
              {it.sub && openMenu===it.id && (
                <div style={{
                  position:'absolute', top:'100%', left:0,
                  marginTop:8,
                  background:'#fff',
                  border:'1px solid var(--line)',
                  borderRadius:14,
                  padding:8,
                  minWidth:340,
                  boxShadow:'0 24px 60px -20px rgba(11,31,53,0.25), 0 8px 16px -8px rgba(11,31,53,0.1)',
                }}>
                  {it.sub.map(s => (
                    <a key={s.label} href="#" style={{
                      display:'block', padding:'12px 14px', borderRadius:10,
                      transition:'background .12s',
                    }}
                    onMouseEnter={e=>e.currentTarget.style.background='var(--showroom)'}
                    onMouseLeave={e=>e.currentTarget.style.background='transparent'}>
                      <div style={{display:'flex', alignItems:'center', justifyContent:'space-between', gap:12}}>
                        <span style={{fontWeight:600, fontSize:14, color:'#0B1F35'}}>{s.label}</span>
                        {s.tag && <span style={{fontSize:10, fontWeight:600, color:'#078B65', background:'rgba(7,139,101,0.1)', padding:'3px 8px', borderRadius:99, letterSpacing:'.04em', textTransform:'uppercase'}}>{s.tag}</span>}
                      </div>
                      <div style={{fontSize:12, color:'#6B747D', marginTop:2}}>{s.desc}</div>
                    </a>
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>

        <div style={{display:'flex', gap:10, alignItems:'center'}}>
          <button aria-label="Buscar" style={{
            width:38, height:38, borderRadius:99,
            display:'inline-flex', alignItems:'center', justifyContent:'center',
            border:'1px solid var(--line-strong)',
          }}>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <circle cx="7" cy="7" r="5" stroke="#0B1F35" strokeWidth="1.5"/>
              <path d="M11 11 L14 14" stroke="#0B1F35" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
          </button>
          <a href="#stock" style={{
            display:'inline-flex', alignItems:'center', gap:8,
            padding:'10px 18px',
            background:'#0B1F35',
            color:'#fff', borderRadius:99, fontWeight:600, fontSize:14,
            transition:'transform .15s, background .15s',
          }}
          onMouseEnter={e=>e.currentTarget.style.background='#155C9A'}
          onMouseLeave={e=>e.currentTarget.style.background='#0B1F35'}>
            <span className="nav-cta-text">Ver stock</span>
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
              <path d="M2 6 H10 M7 3 L10 6 L7 9" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </a>
          <button className="nav-mobile-toggle" aria-label="Menú" style={{
            display:'none', alignItems:'center', justifyContent:'center',
            width: 38, height: 38, borderRadius: 8, background: 'rgba(11,31,53,0.05)',
            color: '#0B1F35'
          }}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M4 6H20M4 12H20M4 18H20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </div>
      </div>
    </header>
  );
}

window.Nav = Nav;
window.Wordmark = Wordmark;
window.Isotipo = Isotipo;
