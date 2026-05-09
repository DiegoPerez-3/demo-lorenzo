function Stock(){
  const [filter, setFilter] = React.useState('Todos');
  const [headerRef, headerRevealed] = useScrollReveal({threshold:0.15});

  const cars = [
    {id:1, marca:'BAIC',       modelo:'X55 Plus',         año:2026, km:'0',      combustible:'Nafta',   trans:'Automática', precio:'US$ 28.900', tipo:'SUV',    tag:'NUEVO',        img:'assets/vehiculos/baic-x55plus.jpg', pos:'center', size:'cover'},
    {id:2, marca:'BAIC',       modelo:'BJ40 Plus',        año:2023, km:'15.500', combustible:'Nafta',   trans:'Automática', precio:'US$ 45.000', tipo:'SUV',    tag:'OUTLET',       img:'assets/vehiculos/baic-bj40.jpg',    pos:'center', size:'cover'},
    {id:3, marca:'BAIC',       modelo:'BJ60',             año:2025, km:'0',      combustible:'Híbrido', trans:'Automática', precio:'US$ 68.400', tipo:'SUV',    tag:'PREMIUM',      img:'assets/vehiculos/baic-bj60.jpg',    pos:'center', size:'cover'},
    {id:4, marca:'BAIC',       modelo:'BJ30',             año:2024, km:'5.100',  combustible:'Híbrido', trans:'Automática', precio:'US$ 35.900', tipo:'SUV',    tag:'NUEVO INGRESO',img:'assets/vehiculos/baic-bj30.jpg',    pos:'center', size:'cover'},
    {id:5, marca:'BAIC',       modelo:'X35 Lujo',         año:2026, km:'0',      combustible:'Nafta',   trans:'Manual',     precio:'US$ 21.500', tipo:'SUV',    tag:'NUEVO',        img:'assets/vehiculos/baic-x35.jpg',     pos:'center', size:'cover'},
    {id:6, marca:'BAIC',       modelo:'X55',              año:2023, km:'34.800', combustible:'Nafta',   trans:'Automática', precio:'US$ 24.900', tipo:'SUV',    tag:'',             img:'assets/vehiculos/baic-x55.jpg',     pos:'center', size:'cover'},
  ];

  const filters = ['Todos','SUV','Pick-up','0 km','Outlet'];
  const filtered = cars.filter(c => {
    if (filter==='Todos') return true;
    if (filter==='0 km') return c.km==='0';
    if (filter==='Outlet') return c.tag==='OUTLET';
    return c.tipo===filter;
  });

  return (
    <section id="stock" className="section-pad" style={{
      padding:'120px 32px', background:'#F4F6F8', position:'relative', overflow:'hidden',
    }}>

      {/* Background parallax texture */}
      <div style={{
        position:'absolute', inset:0, pointerEvents:'none',
        backgroundImage:'radial-gradient(rgba(11,31,53,0.04) 1px, transparent 1px)',
        backgroundSize:'32px 32px',
      }}/>

      <div style={{maxWidth:1320, margin:'0 auto', position:'relative'}}>

        {/* Header */}
        <div ref={headerRef} className="header-row" style={{
          display:'flex', alignItems:'flex-end', justifyContent:'space-between', marginBottom:40, gap:24, flexWrap:'wrap',
          opacity: headerRevealed ? 1 : 0,
          transform: headerRevealed ? 'translateY(0)' : 'translateY(36px)',
          transition:'opacity .7s ease, transform .7s ease',
        }}>
          <div>
            <div style={{fontSize:12, fontWeight:600, letterSpacing:'.12em', textTransform:'uppercase', color:'#078B65', marginBottom:12}}>· Stock destacado</div>
            <h2 className="section-h2" style={{
              fontFamily:'Montserrat, sans-serif', fontWeight:800, letterSpacing:'-0.025em',
              fontSize:'clamp(36px, 4vw, 56px)', lineHeight:1, margin:0, color:'#0B1F35',
              textWrap:'balance', maxWidth:680,
            }}>Unidades <span style={{fontStyle:'italic', color:'#078B65'}}>seleccionadas</span> esta semana.</h2>
          </div>
          <div className="filter-pills" style={{display:'flex', gap:6, padding:6, background:'#fff', borderRadius:99, border:'1px solid var(--line)'}}>
            {filters.map(f=>(
              <button key={f} onClick={()=>setFilter(f)} style={{
                padding:'9px 16px', borderRadius:99, fontSize:13, fontWeight:600,
                color: filter===f ? '#fff' : '#0B1F35',
                background: filter===f ? '#0B1F35' : 'transparent',
                transition:'all .2s ease',
              }}>{f}</button>
            ))}
          </div>
        </div>

        {/* Cards grid — horizontal stagger */}
        <StockGrid cars={filtered}/>

        <div style={{textAlign:'center', marginTop:48}}>
          <a href="#" style={{
            display:'inline-flex', alignItems:'center', gap:10, padding:'16px 28px',
            background:'#fff', color:'#0B1F35', border:'1px solid var(--line-strong)',
            borderRadius:99, fontWeight:600, fontSize:15,
            transition:'transform .2s, box-shadow .2s',
          }}
          onMouseEnter={e=>{e.currentTarget.style.transform='translateY(-2px)'; e.currentTarget.style.boxShadow='0 12px 28px -10px rgba(11,31,53,0.15)';}}
          onMouseLeave={e=>{e.currentTarget.style.transform='translateY(0)'; e.currentTarget.style.boxShadow='none';}}>
            Ver los 80+ vehículos en stock <span style={{color:'#6B747D'}}>→</span>
          </a>
        </div>
      </div>
    </section>
  );
}

function StockGrid({cars}){
  const [gridRef, revealedIdx] = useScrollRevealList(cars.length, {stagger:110, delay:60});
  // Direction alternates per row (3 cols): left, center-up, right
  const dirs = ['translateX(-70px)', 'translateY(50px)', 'translateX(70px)'];

  return (
    <div ref={gridRef} className="stock-grid car-card-grid" style={{display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:20}}>
      {cars.map((c,i)=>(
        <div key={c.id} style={{
          opacity: revealedIdx >= i ? 1 : 0,
          transform: revealedIdx >= i ? 'translate(0,0)' : dirs[i % 3],
          transition:`opacity .6s ease, transform .6s cubic-bezier(.22,.68,0,1.2)`,
        }}>
          <CarCard c={c}/>
        </div>
      ))}
    </div>
  );
}

function CarCard({c}){
  const [hover, setHover] = React.useState(false);
  const [fav, setFav] = React.useState(false);
  return (
    <article style={{
      background:'#fff', borderRadius:20, overflow:'hidden',
      border:'1px solid var(--line)',
      transition:'transform .3s cubic-bezier(.34,1.26,.64,1), box-shadow .3s ease',
      transform: hover ? 'translateY(-6px)' : 'translateY(0)',
      boxShadow: hover ? '0 28px 56px -16px rgba(11,31,53,0.2)' : '0 1px 0 rgba(11,31,53,0.02)',
    }}
    onMouseEnter={()=>setHover(true)}
    onMouseLeave={()=>setHover(false)}>
      <div style={{position:'relative', aspectRatio:'4/3', background:'linear-gradient(140deg, #F4F6F8, #e9edf2)', overflow:'hidden'}}>
        <div style={{
          position:'absolute', inset:0,
          backgroundImage:`url(${c.img})`,
          backgroundSize:c.size, backgroundPosition:c.pos, backgroundRepeat:'no-repeat',
          transform: hover ? 'scale(1.06)' : 'scale(1)',
          transition:'transform .6s ease',
        }}/>
        {c.tag && (
          <span style={{
            position:'absolute', top:14, left:14,
            padding:'5px 10px', fontSize:10, fontWeight:700, letterSpacing:'.08em', textTransform:'uppercase',
            background: c.tag==='OUTLET' ? '#FFB000' : '#0B1F35',
            color: c.tag==='OUTLET' ? '#0B1F35' : '#fff',
            borderRadius:99,
          }}>{c.tag}</span>
        )}
        <button onClick={()=>setFav(!fav)} style={{
          position:'absolute', top:14, right:14, width:36, height:36, borderRadius:99,
          background:'rgba(255,255,255,0.92)', backdropFilter:'blur(8px)',
          display:'inline-flex', alignItems:'center', justifyContent:'center',
          transition:'transform .2s',
          transform: fav ? 'scale(1.15)' : 'scale(1)',
        }}>
          <svg width="16" height="16" viewBox="0 0 16 16" fill={fav?'#078B65':'none'}>
            <path d="M8 14 L2.5 8.5 C 1 7 1 4.5 2.5 3 C 4 1.5 6 2 8 4 C 10 2 12 1.5 13.5 3 C 15 4.5 15 7 13.5 8.5 Z" stroke={fav?'#078B65':'#0B1F35'} strokeWidth="1.5" strokeLinejoin="round"/>
          </svg>
        </button>
      </div>
      <div style={{padding:'20px 22px 22px'}}>
        <div style={{display:'flex', alignItems:'flex-start', justifyContent:'space-between', gap:12, marginBottom:6}}>
          <div>
            <div style={{fontSize:11, fontWeight:600, letterSpacing:'.06em', color:'#6B747D', textTransform:'uppercase'}}>{c.marca}</div>
            <div style={{fontFamily:'Montserrat, sans-serif', fontWeight:700, fontSize:19, color:'#0B1F35', letterSpacing:'-0.01em', marginTop:2}}>{c.modelo}</div>
          </div>
          <div style={{textAlign:'right'}}>
            <div style={{fontFamily:'Barlow Condensed, sans-serif', fontWeight:700, fontSize:24, color:'#0B1F35', lineHeight:1}}>{c.precio}</div>
            <div style={{fontSize:11, color:'#6B747D', marginTop:2}}>o financiado</div>
          </div>
        </div>
        <div style={{display:'flex', gap:0, flexWrap:'wrap', marginTop:14, paddingTop:14, borderTop:'1px solid var(--line)', fontFamily:'Barlow Condensed, sans-serif', fontWeight:500, fontSize:14, color:'#3a4655'}}>
          <Spec v={c.año}/><Sep/><Spec v={`${c.km} km`}/><Sep/><Spec v={c.combustible}/><Sep/><Spec v={c.trans}/>
        </div>
        <button style={{
          marginTop:16, width:'100%', padding:'11px 16px',
          background: hover ? '#0B1F35' : 'transparent',
          color: hover ? '#fff' : '#0B1F35',
          border:'1px solid var(--line-strong)', borderRadius:10,
          fontWeight:600, fontSize:13, fontFamily:'inherit',
          transition:'all .25s ease', cursor:'pointer',
        }}>Ver detalles</button>
      </div>
    </article>
  );
}

const Spec = ({v}) => <span style={{padding:'0 8px'}}>{v}</span>;
const Sep  = ()    => <span style={{color:'rgba(11,31,53,0.2)'}}>·</span>;

window.Stock = Stock;
