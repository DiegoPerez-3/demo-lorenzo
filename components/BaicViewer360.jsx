// Interactive 360° viewer for BAIC X55 Plus — full screen hero, drag to rotate
function BaicViewer360({ compact = false, onIntroComplete }){
  const FRAMES = 37;
  const [frame, setFrame] = React.useState(8); // Start at frame 9 as requested
  const [loaded, setLoaded] = React.useState(0);
  const [userInteracted, setUserInteracted] = React.useState(false);
  const dragRef = React.useRef({dragging:false, startX:0, startFrame:0});
  const containerRef = React.useRef(null);

  // Preload all frames
  React.useEffect(()=>{
    let count = 0;
    for (let i=1; i<=FRAMES; i++){
      const img = new Image();
      img.onload = () => {
        count++;
        setLoaded(count);
      };
      img.src = `assets/baic-360/X55-Plus_BAIC-Argentina-360-${i}.webp`;
    }
  },[]);

  // Intro animation: one full rotation
  const introRun = React.useRef(false);
  React.useEffect(() => {
    if (loaded === FRAMES && !introRun.current) {
      introRun.current = true;
      let count = 0;
      // Small delay before starting
      setTimeout(() => {
        const timer = setInterval(() => {
          count++;
          setFrame(prev => (prev + 1) % FRAMES);
          if (count >= FRAMES) {
            clearInterval(timer);
            if (onIntroComplete) onIntroComplete();
          }
        }, 35); // ~1.3s for full rotation
      }, 300);
    }
  }, [loaded, FRAMES, onIntroComplete]);

  const startInteraction = (e) => {
    setUserInteracted(true);
    const x = e.touches ? e.touches[0].clientX : e.clientX;
    dragRef.current = {dragging:true, startX:x, startFrame:frame};
  };

  const onMove = (e) => {
    if (!dragRef.current.dragging) return;
    e.preventDefault?.();
    const x = e.touches ? e.touches[0].clientX : e.clientX;
    const dx = x - dragRef.current.startX;
    
    // Sensitivity: how many pixels for a full rotation
    const w = containerRef.current?.clientWidth || 900;
    const delta = Math.round((dx / w) * FRAMES * 1.6);
    
    let nf = (dragRef.current.startFrame + delta) % FRAMES;
    if (nf < 0) nf += FRAMES;
    setFrame(nf);
  };

  const onUp = () => { 
    dragRef.current.dragging = false;
  };

  React.useEffect(()=>{
    const moveHandler = (e) => onMove(e);
    const upHandler = () => onUp();
    
    window.addEventListener('mousemove', moveHandler);
    window.addEventListener('mouseup', upHandler);
    window.addEventListener('touchmove', moveHandler, {passive:false});
    window.addEventListener('touchend', upHandler);
    return () => {
      window.removeEventListener('mousemove', moveHandler);
      window.removeEventListener('mouseup', upHandler);
      window.removeEventListener('touchmove', moveHandler);
      window.removeEventListener('touchend', upHandler);
    };
  }, []); // Only register once on mount

  return (
    <div ref={containerRef} style={{
      width:'100%', height:'100%', position:'relative', cursor: dragRef.current.dragging ? 'grabbing' : 'grab',
      userSelect:'none', touchAction:'none',
      display:'flex', alignItems:'center', justifyContent:'center',
    }}
    onMouseDown={startInteraction}
    onTouchStart={startInteraction}>
      
      {/* Loading state */}
      {loaded < FRAMES && (
        <div style={{
          position:'absolute', inset:0, display:'flex', flexDirection:'column',
          alignItems:'center', justifyContent:'center', background:'rgba(255,255,255,0.8)',
          zIndex:10, gap:16,
        }}>
          <div style={{width:200, height:2, background:'rgba(11,31,53,0.1)', borderRadius:99, overflow:'hidden'}}>
            <div style={{width:`${(loaded/FRAMES)*100}%`, height:'100%', background:'#078B65', transition:'width .3s'}}/>
          </div>
          <div style={{fontSize:12, fontWeight:600, color:'#0B1F35', textTransform:'uppercase', letterSpacing:'.1em'}}>
            Cargando experiencia 360° ({Math.round((loaded/FRAMES)*100)}%)
          </div>
        </div>
      )}

      {/* 360 Images */}
      <div style={{
        width:'100%', height:'100%', position:'relative',
        display:'flex', alignItems:'center', justifyContent:'center',
        transform: 'scale(1.15)', // Make the car look slightly bigger
      }}>
        {Array.from({length:FRAMES}).map((_, i) => (
          <img
            key={i}
            src={`assets/baic-360/X55-Plus_BAIC-Argentina-360-${i+1}.webp`}
            alt=""
            style={{
              position:'absolute',
              width:'100%', height:'auto',
              objectFit:'contain',
              opacity: i === frame ? 1 : 0,
              pointerEvents:'none',
              // Removed transition to prevent "white flashes" during rotation
            }}
          />
        ))}
      </div>

      {/* Hint UI - only show if user hasn't interacted */}
      {!userInteracted && loaded === FRAMES && (
        <div style={{
          position:'absolute', bottom:'10%', left:'50%', transform:'translateX(-50%)',
          display:'flex', flexDirection:'column', alignItems:'center', gap:12,
          pointerEvents:'none', zIndex:5,
        }}>
          <div style={{
            width:48, height:48, borderRadius:99, background:'rgba(11,31,53,0.8)',
            display:'flex', alignItems:'center', justifyContent:'center', color:'#fff',
            animation:'bounceSideways 2s infinite',
          }}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 8L22 12L18 16M6 8L2 12L6 16M2 12H22"/></svg>
          </div>
          <div style={{fontSize:11, fontWeight:700, color:'#0B1F35', textTransform:'uppercase', letterSpacing:'.12em', background:'rgba(255,255,255,0.9)', padding:'4px 12px', borderRadius:99}}>
            Arrastrá para rotar
          </div>
        </div>
      )}

      <style>{`
        @keyframes bounceSideways {
          0%, 100% { transform: translateX(0); }
          50% { transform: translateX(10px); }
        }
      `}</style>
    </div>
  );
}

window.BaicViewer360 = BaicViewer360;
