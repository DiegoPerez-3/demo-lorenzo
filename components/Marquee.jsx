function Marquee(){
  const brands = ['BAIC', 'Toyota', 'Volkswagen', 'Ford', 'Chevrolet', 'Renault', 'Peugeot', 'Fiat', 'Honda', 'Citroën', 'Nissan', 'Jeep'];
  const items = [...brands, ...brands];
  return (
    <section style={{
      background:'#0B1F35', color:'#fff', overflow:'hidden',
      borderTop:'1px solid rgba(255,255,255,0.05)',
      borderBottom:'1px solid rgba(255,255,255,0.05)',
    }}>
      <div style={{maxWidth:1320, margin:'0 auto', padding:'24px 32px', display:'flex', alignItems:'center', gap:32}}>
        <div className="marquee-label" style={{flex:'0 0 auto', borderRight:'1px solid rgba(255,255,255,0.12)', paddingRight:32}}>
          <div style={{fontSize:11, fontWeight:600, letterSpacing:'.08em', textTransform:'uppercase', color:'rgba(255,255,255,0.6)'}}>Trabajamos con</div>
          <div style={{fontFamily:'Montserrat, sans-serif', fontWeight:700, fontSize:18, marginTop:4, letterSpacing:'-0.01em'}}>+12 marcas</div>
        </div>
        <div style={{flex:1, overflow:'hidden', maskImage:'linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent)', WebkitMaskImage:'linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent)'}}>
          <div style={{
            display:'flex', gap:48,
            animation:'scroll 32s linear infinite',
            width:'max-content',
          }}>
            {items.map((b,i)=>(
              <span key={i} style={{
                fontFamily:'Montserrat, sans-serif',
                fontWeight:700, fontSize:22, letterSpacing:'-0.01em',
                color:'rgba(255,255,255,0.65)',
                whiteSpace:'nowrap',
              }}>{b}</span>
            ))}
          </div>
        </div>
      </div>
      <style>{`@keyframes scroll { from { transform: translateX(0); } to { transform: translateX(-50%); } }`}</style>
    </section>
  );
}
window.Marquee = Marquee;
