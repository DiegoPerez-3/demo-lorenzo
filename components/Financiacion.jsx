function Financiacion(){
  const [precio, setPrecio] = React.useState(28900);
  const [anticipo, setAnticipo] = React.useState(35);
  const [plazo, setPlazo] = React.useState(60);

  const monto = Math.max(precio - (precio*anticipo/100), 0);
  const tasa = 0.149/12;
  const cuota = monto * (tasa*Math.pow(1+tasa,plazo)) / (Math.pow(1+tasa,plazo)-1);

  const fmt = n => 'US$ ' + Math.round(n).toLocaleString('es-AR');

  return (
    <section id="financiacion" className="section-pad" style={{padding:'120px 32px', background:'#fff'}}>
      <div className="fin-grid" style={{maxWidth:1320, margin:'0 auto', display:'grid', gridTemplateColumns:'1fr 1.1fr', gap:64, alignItems:'center'}}>
        <div>
          <div style={{fontSize:12, fontWeight:600, letterSpacing:'.12em', textTransform:'uppercase', color:'#078B65', marginBottom:14}}>· Financiación</div>
          <h2 className="section-h2" style={{fontFamily:'Montserrat, sans-serif', fontWeight:800, letterSpacing:'-0.025em', fontSize:'clamp(36px, 4vw, 56px)', lineHeight:1, margin:'0 0 24px', color:'#0B1F35', textWrap:'balance'}}>
            Calculá tu cuota en <span style={{fontStyle:'italic', color:'#078B65'}}>30 segundos.</span>
          </h2>
          <p style={{fontSize:17, lineHeight:1.6, color:'#3a4655', maxWidth:520, marginBottom:28, textWrap:'pretty'}}>
            Plan UVA, prendario o leasing — armamos el esquema que mejor se adapta a tu situación. Estimación orientativa, sujeta a aprobación crediticia.
          </p>
          <ul style={{listStyle:'none', padding:0, margin:0, display:'grid', gap:12}}>
            {['Aprobación crediticia en 24h','Sin gastos administrativos ocultos','Cancelación anticipada sin penalidad','Trabajamos con Galicia, Macro, Santander y BBVA'].map(b=>(
              <li key={b} style={{display:'flex', alignItems:'center', gap:12, fontSize:14.5, color:'#0B1F35'}}>
                <span style={{width:22, height:22, borderRadius:99, background:'rgba(7,139,101,0.12)', display:'inline-flex', alignItems:'center', justifyContent:'center'}}>
                  <svg width="11" height="11" viewBox="0 0 12 12" fill="none"><path d="M2 6.5 L5 9 L10 3.5" stroke="#078B65" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                </span>
                {b}
              </li>
            ))}
          </ul>
        </div>

        <div style={{
          background:'#F4F6F8', borderRadius:24, padding:40, border:'1px solid var(--line)',
        }}>
          <div style={{display:'flex', justifyContent:'space-between', alignItems:'baseline', marginBottom:8}}>
            <div style={{fontSize:11, fontWeight:600, letterSpacing:'.1em', textTransform:'uppercase', color:'#6B747D'}}>Cuota mensual estimada</div>
            <div style={{fontSize:11, color:'#6B747D'}}>TNA 14,9% · UVA</div>
          </div>
          <div style={{
            fontFamily:'Barlow Condensed, sans-serif', fontWeight:700,
            fontSize:84, lineHeight:1, color:'#0B1F35', letterSpacing:'-0.01em', marginBottom:32,
          }}>{fmt(cuota)}<span style={{fontSize:24, color:'#6B747D', marginLeft:8}}>/ mes</span></div>

          <Slider label="Precio del vehículo" value={fmt(precio)} min={8000} max={80000} step={500} v={precio} onChange={setPrecio}/>
          <Slider label="Anticipo" value={`${anticipo}% · ${fmt(precio*anticipo/100)}`} min={10} max={70} step={5} v={anticipo} onChange={setAnticipo}/>
          <Slider label="Plazo" value={`${plazo} cuotas`} min={12} max={84} step={6} v={plazo} onChange={setPlazo}/>

          <button style={{
            width:'100%', marginTop:24, padding:'16px 24px',
            background:'#0B1F35', color:'#fff', borderRadius:12,
            fontWeight:600, fontSize:15,
            display:'inline-flex', alignItems:'center', justifyContent:'center', gap:10,
          }}>
            Solicitar pre-aprobación
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M2 7 H12 M8 3 L12 7 L8 11" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </button>
        </div>
      </div>
    </section>
  );
}

function Slider({label, value, min, max, step, v, onChange}){
  return (
    <div style={{marginBottom:18}}>
      <div style={{display:'flex', justifyContent:'space-between', alignItems:'baseline', marginBottom:8}}>
        <span style={{fontSize:13, fontWeight:600, color:'#0B1F35'}}>{label}</span>
        <span style={{fontFamily:'Barlow Condensed, sans-serif', fontWeight:600, fontSize:16, color:'#078B65'}}>{value}</span>
      </div>
      <input type="range" min={min} max={max} step={step} value={v} onChange={e=>onChange(+e.target.value)} style={{width:'100%', accentColor:'#078B65'}}/>
    </div>
  );
}

window.Financiacion = Financiacion;
