function WhatsAppFab(){
  const [open, setOpen] = React.useState(false);
  const [msg, setMsg] = React.useState('');

  return (
    <>
      {open && (
        <div className="wa-panel" style={{
          position:'fixed', right:24, bottom:90, zIndex:60,
          width:340, background:'#fff',
          borderRadius:18, overflow:'hidden',
          boxShadow:'0 24px 60px -16px rgba(11,31,53,0.35)',
          border:'1px solid var(--line)',
          fontFamily:'Inter, sans-serif',
        }}>
          <div style={{background:'#078B65', color:'#fff', padding:'18px 20px', display:'flex', alignItems:'center', gap:12}}>
            <div style={{width:40, height:40, borderRadius:99, background:'rgba(255,255,255,0.2)', display:'inline-flex', alignItems:'center', justifyContent:'center'}}>
              <svg width="20" height="20" viewBox="0 0 32 32" fill="#fff"><path d="M16 3C9 3 3 9 3 16c0 2.4.7 4.6 1.9 6.6L3 29l6.5-1.7c1.9 1.1 4.1 1.7 6.5 1.7 7 0 13-6 13-13S23 3 16 3z"/></svg>
            </div>
            <div>
              <div style={{fontWeight:700, fontSize:14}}>Asesor Autoferia</div>
              <div style={{fontSize:11.5, color:'rgba(255,255,255,0.85)'}}>Suele responder en minutos</div>
            </div>
            <button onClick={()=>setOpen(false)} style={{marginLeft:'auto', color:'#fff', fontSize:18, padding:4}}>×</button>
          </div>
          <div style={{padding:'20px', background:'#F4F6F8'}}>
            <div style={{
              background:'#fff', borderRadius:14, padding:'14px 16px',
              fontSize:13.5, color:'#0B1F35', lineHeight:1.5, maxWidth:'85%',
              boxShadow:'0 1px 0 rgba(11,31,53,0.06)',
            }}>
              Hola, ¿cómo estás? Soy de Autoferia by Lorenzo. Te puedo pasar disponibilidad, detalles, financiación y coordinar una visita o prueba sin compromiso.
            </div>
          </div>
          <div style={{padding:16, display:'flex', gap:8, borderTop:'1px solid var(--line)'}}>
            <input
              value={msg} onChange={e=>setMsg(e.target.value)}
              placeholder="Escribí tu consulta…"
              style={{flex:1, padding:'10px 14px', border:'1px solid var(--line)', borderRadius:99, fontSize:13, fontFamily:'inherit', outline:'none'}}
            />
            <button style={{
              padding:'10px 16px', background:'#078B65', color:'#fff', borderRadius:99, fontSize:13, fontWeight:600,
            }}>Enviar</button>
          </div>
        </div>
      )}
      <button className="fab-btn" onClick={()=>setOpen(!open)} style={{
        position:'fixed', right:24, bottom:24, zIndex:60,
        width:60, height:60, borderRadius:99,
        background:'#078B65', color:'#fff',
        display:'inline-flex', alignItems:'center', justifyContent:'center',
        boxShadow:'0 16px 32px -8px rgba(7,139,101,0.6)',
        transition:'transform .15s',
      }}
      onMouseEnter={e=>e.currentTarget.style.transform='scale(1.06)'}
      onMouseLeave={e=>e.currentTarget.style.transform='scale(1)'}>
        <svg width="28" height="28" viewBox="0 0 32 32" fill="#fff"><path d="M16 3C9 3 3 9 3 16c0 2.4.7 4.6 1.9 6.6L3 29l6.5-1.7c1.9 1.1 4.1 1.7 6.5 1.7 7 0 13-6 13-13S23 3 16 3zm6.1 15.2c-.3-.2-1.9-1-2.2-1.1-.3-.1-.5-.2-.7.2-.2.3-.8 1-.9 1.2-.2.2-.3.2-.6.1-.3-.2-1.3-.5-2.5-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6.1-.1.3-.4.4-.5.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5 0-.1-.7-1.7-1-2.3-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.4 0 1.4 1 2.8 1.2 3 .1.2 2 3 4.8 4.2.7.3 1.2.5 1.6.6.7.2 1.3.2 1.8.1.6-.1 1.9-.8 2.1-1.5.3-.7.3-1.4.2-1.5-.1-.2-.3-.2-.6-.4z"/></svg>
      </button>
    </>
  );
}
window.WhatsAppFab = WhatsAppFab;
