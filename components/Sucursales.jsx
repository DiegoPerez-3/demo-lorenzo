function Sucursales(){
  const sucs = [
    {ciudad:'Mendoza Centro', dir:'San Martín 1450 · Ciudad', tel:'+54 9 261 366-9567', horario:'Lun-Vie 9-19h · Sáb 9-13h', main:true},
    {ciudad:'Godoy Cruz',     dir:'Acceso Sur 2200 · Mendoza', tel:'+54 9 261 412-8800', horario:'Lun-Vie 9-19h · Sáb 9-13h'},
    {ciudad:'San Luis',       dir:'Av. Illia 1080 · San Luis Capital', tel:'+54 9 266 442-1010', horario:'Lun-Vie 9-19h · Sáb 9-13h'},
  ];

  const [headerRef, headerRevealed] = useScrollReveal({threshold:0.2});
  const [listRef, revealedIdx] = useScrollRevealList(sucs.length, {stagger:140, delay:60});

  return (
    <section id="sucursales" className="section-pad" style={{padding:'120px 32px', background:'#fff', overflow:'hidden'}}>
      <div style={{maxWidth:1320, margin:'0 auto'}}>
        <div ref={headerRef} style={{
          marginBottom:48, maxWidth:680,
          opacity: headerRevealed ? 1 : 0,
          transform: headerRevealed ? 'translateY(0)' : 'translateY(36px)',
          transition:'opacity .7s ease, transform .7s ease',
        }}>
          <div style={{fontSize:12, fontWeight:600, letterSpacing:'.12em', textTransform:'uppercase', color:'#078B65', marginBottom:12}}>· Sucursales</div>
          <h2 className="section-h2" style={{
            fontFamily:'Montserrat, sans-serif', fontWeight:800, letterSpacing:'-0.025em',
            fontSize:'clamp(36px, 4vw, 56px)', lineHeight:1, margin:0, color:'#0B1F35', textWrap:'balance',
          }}>
            Estamos donde <span style={{fontStyle:'italic', color:'#078B65'}}>vos estás.</span>
          </h2>
        </div>

        <div ref={listRef} className="sucs-grid" style={{display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:20}}>
          {sucs.map((s,i)=>(
            <SucCard key={s.ciudad} s={s} i={i} revealed={revealedIdx >= i}/>
          ))}
        </div>
      </div>
    </section>
  );
}

function SucCard({s, i, revealed}){
  const [hover, setHover] = React.useState(false);
  const slideFrom = i === 0 ? 'translateX(-60px)' : i === 1 ? 'translateY(50px)' : 'translateX(60px)';

  return (
    <div style={{
      borderRadius:20, padding:'32px 28px',
      background: s.main ? '#0B1F35' : '#F4F6F8',
      color: s.main ? '#fff' : '#0B1F35',
      display:'flex', flexDirection:'column', justifyContent:'space-between',
      minHeight:280, position:'relative', overflow:'hidden',
      opacity: revealed ? 1 : 0,
      transform: revealed ? 'translate(0,0)' : slideFrom,
      transition:`opacity .65s ease, transform .7s cubic-bezier(.22,.68,0,1.1), box-shadow .3s ease`,
      boxShadow: hover ? (s.main ? '0 32px 64px -20px rgba(11,31,53,0.45)' : '0 24px 48px -16px rgba(11,31,53,0.14)') : '0 0 0 rgba(0,0,0,0)',
    }}
    onMouseEnter={()=>setHover(true)}
    onMouseLeave={()=>setHover(false)}>

      {/* Decorative inner glow for main card */}
      {s.main && (
        <div style={{
          position:'absolute', right:-60, top:-60,
          width:240, height:240, borderRadius:'50%',
          background:'radial-gradient(circle, rgba(7,139,101,0.22), transparent 65%)',
          pointerEvents:'none',
          transform: hover ? 'scale(1.2)' : 'scale(1)',
          transition:'transform .5s ease',
        }}/>
      )}

      {s.main && (
        <span style={{
          position:'absolute', top:18, right:18, fontSize:10, fontWeight:700,
          letterSpacing:'.08em', textTransform:'uppercase',
          padding:'4px 10px', background:'#078B65', color:'#fff', borderRadius:99,
        }}>Casa central</span>
      )}
      <div>
        <div style={{fontSize:11, fontWeight:600, letterSpacing:'.08em', textTransform:'uppercase', color: s.main ? 'rgba(255,255,255,0.55)' : '#6B747D', marginBottom:10}}>Sucursal</div>
        <div style={{fontFamily:'Montserrat, sans-serif', fontWeight:700, fontSize:24, letterSpacing:'-0.02em', textWrap:'balance'}}>{s.ciudad}</div>
      </div>
      <div style={{marginTop:24, fontSize:14, lineHeight:1.75, color: s.main ? 'rgba(255,255,255,0.78)' : '#3a4655'}}>
        <div>{s.dir}</div>
        <div>{s.tel}</div>
        <div>{s.horario}</div>
      </div>
      <a href="#" style={{
        marginTop:24, display:'inline-flex', alignItems:'center', gap:8,
        fontSize:13, fontWeight:600,
        color: s.main ? '#fff' : '#0B1F35',
        transition:'gap .2s',
      }}
      onMouseEnter={e=>e.currentTarget.style.gap='14px'}
      onMouseLeave={e=>e.currentTarget.style.gap='8px'}>
        Cómo llegar →
      </a>
    </div>
  );
}

window.Sucursales = Sucursales;
