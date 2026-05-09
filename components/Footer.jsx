function Footer(){
  const cols = [
    {t:'Vehículos', l:['BAIC 0 km','Usados seleccionados','Outlet Autocyber','Utilitarios','Ecomovilidad']},
    {t:'Servicios', l:['Financiación','Toma de usado','Postventa & Taller','Garantía Lorenzo','Reservar test drive']},
    {t:'Empresa', l:['Nuestra historia','Pilares','Sucursales','Trabajá con nosotros','Prensa']},
    {t:'Ayuda', l:['Centro de ayuda','Contacto','Política de privacidad','Términos & condiciones','Defensa al consumidor']},
  ];
  return (
    <footer className="footer-pad" style={{background:'#0B1F35', color:'#fff', paddingTop:80}}>
      <div style={{maxWidth:1320, margin:'0 auto', padding:'0 32px'}}>
        <div className="footer-grid footer-cols-block" style={{display:'grid', gridTemplateColumns:'1.4fr repeat(4,1fr)', gap:48, paddingBottom:64, borderBottom:'1px solid rgba(255,255,255,0.08)'}}>
          <div>
            <Wordmark darkBg={true} scale={1.1}/>
            <p style={{fontSize:14, lineHeight:1.6, color:'rgba(255,255,255,0.7)', marginTop:24, maxWidth:340, textWrap:'pretty'}}>
              Tu próximo vehículo, con experiencia 0 km. Concesionaria moderna, confiable y cercana en Mendoza y San Luis.
            </p>
            <div style={{display:'flex', gap:10, marginTop:24}}>
              {[
                {n:'IG', l:'Instagram'},
                {n:'FB', l:'Facebook'},
                {n:'YT', l:'YouTube'},
                {n:'TT', l:'TikTok'},
              ].map(s => (
                <a key={s.n} href="#" aria-label={s.l} style={{
                  width:38, height:38, borderRadius:99,
                  border:'1px solid rgba(255,255,255,0.15)',
                  display:'inline-flex', alignItems:'center', justifyContent:'center',
                  fontSize:11, fontWeight:700, letterSpacing:'.04em', color:'rgba(255,255,255,0.85)',
                  transition:'all .15s',
                }}
                onMouseEnter={e=>{e.currentTarget.style.background='#078B65'; e.currentTarget.style.borderColor='#078B65';}}
                onMouseLeave={e=>{e.currentTarget.style.background='transparent'; e.currentTarget.style.borderColor='rgba(255,255,255,0.15)';}}
                >{s.n}</a>
              ))}
            </div>
          </div>
          {cols.map(c => (
            <div key={c.t}>
              <div style={{fontSize:11, fontWeight:700, letterSpacing:'.1em', textTransform:'uppercase', color:'#fff', marginBottom:16}}>{c.t}</div>
              <ul style={{listStyle:'none', padding:0, margin:0, display:'grid', gap:10}}>
                {c.l.map(x => (
                  <li key={x}>
                    <a href="#" style={{fontSize:13.5, color:'rgba(255,255,255,0.7)', transition:'color .12s'}}
                       onMouseEnter={e=>e.currentTarget.style.color='#fff'}
                       onMouseLeave={e=>e.currentTarget.style.color='rgba(255,255,255,0.7)'}>{x}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="footer-bottom" style={{padding:'28px 0', display:'flex', justifyContent:'space-between', alignItems:'center', flexWrap:'wrap', gap:16, fontSize:12, color:'rgba(255,255,255,0.5)'}}>
          <div>© 2026 Autoferia by Lorenzo · Grupo Lorenzo · Mendoza, Argentina</div>
          <div style={{display:'flex', gap:24}}>
            <a href="#" style={{color:'inherit'}}>Privacidad</a>
            <a href="#" style={{color:'inherit'}}>Términos</a>
            <a href="#" style={{color:'inherit'}}>Cookies</a>
          </div>
        </div>
      </div>
      {/* brand-kit accent strip */}
      <div style={{height:6, background:'linear-gradient(90deg, #0B1F35 0%, #0B1F35 60%, #078B65 60%, #078B65 80%, #155C9A 80%, #155C9A 100%)'}}/>
    </footer>
  );
}
window.Footer = Footer;
