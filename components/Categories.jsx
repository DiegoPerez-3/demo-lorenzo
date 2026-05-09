function Categories(){
  const cats = [
    {id:'usados',      title:'Usados seleccionados', tag:'80+ unidades', desc:'Inspeccionados en 80 puntos, con historial verificado y garantía Lorenzo.', cta:'Explorar usados',      color:'#078B65', img:'assets/categorias/cat_usados.png'},
    {id:'nuevos',      title:'BAIC 0 km',            tag:'Importados',   desc:'SUV, crossovers y compactos con tecnología, equipamiento y diseño moderno.', cta:'Conocer línea BAIC',  color:'#0B1F35', img:'assets/categorias/cat_nuevos.png'},
    {id:'utilitarios', title:'Utilitarios',           tag:'Trabajo',      desc:'Para emprendedores y empresas. Carga útil, eficiencia y respaldo postventa.', cta:'Ver utilitarios',     color:'#155C9A', img:'assets/categorias/cat_utilitarios.png'},
    {id:'eco',         title:'Ecomovilidad',          tag:'Eléctricos',   desc:'Vehículos eléctricos e híbridos seleccionados — el futuro, hoy.',            cta:'Descubrir ecomovilidad', color:'#035C46', img:'assets/categorias/cat_eco.png'},
    {id:'promo',       title:'Ofertas Especiales',     tag:'Limitado',     desc:'Oportunidades únicas con bonificaciones exclusivas por tiempo limitado.',   cta:'Ver promociones',       color:'#FFB000', img:'assets/categorias/cat_promo.png'},
  ];

  const sectionRef = React.useRef(null);
  const containerRef = React.useRef(null);
  const [scrollProgress, setScrollProgress] = React.useState(0);
  const [maxMove, setMaxMove] = React.useState(0);

  React.useEffect(() => {
    const onScroll = () => {
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      const totalHeight = rect.height;
      const progress = Math.max(0, Math.min(1, -rect.top / (totalHeight - windowHeight)));
      setScrollProgress(progress);
    };

    const calcMaxMove = () => {
      if (containerRef.current) {
        setMaxMove(containerRef.current.scrollWidth - window.innerWidth);
      }
    };

    window.addEventListener('scroll', onScroll);
    window.addEventListener('resize', calcMaxMove);
    calcMaxMove();

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', calcMaxMove);
    };
  }, []);

  const translateX = scrollProgress * -maxMove;

  return (
    <section ref={sectionRef} style={{ height: '350vh', position: 'relative', background: '#fff' }}>
      <div style={{
        position: 'sticky', top: 0, height: '100vh', width: '100%',
        overflow: 'hidden', display: 'flex', flexDirection: 'column', justifyContent: 'center'
      }}>
        {/* Background text decoration */}
        <div style={{
          position: 'absolute', top: '10%', left: '5%', fontSize: '20vh', fontWeight: 900,
          color: 'rgba(11,31,53,0.03)', pointerEvents: 'none', whiteSpace: 'nowrap',
          transform: `translateX(${scrollProgress * -20}%)`
        }}>
          LORENZO · LORENZO · LORENZO
        </div>

        <div style={{ maxWidth: 1320, margin: '0 auto', width: '100%', padding: '0 32px', marginBottom: 48, position: 'relative', zIndex: 2 }}>
          <div style={{ fontSize: 12, fontWeight: 600, letterSpacing: '.12em', textTransform: 'uppercase', color: '#078B65', marginBottom: 12 }}>· Categorías</div>
          <h2 style={{
            fontFamily: 'Montserrat, sans-serif', fontWeight: 800, letterSpacing: '-0.025em',
            fontSize: 'clamp(36px, 4vw, 56px)', lineHeight: 1, margin: 0, color: '#0B1F35'
          }}>
            Deslizá para descubrir <span style={{ fontStyle: 'italic', color: '#078B65' }}>tu camino.</span>
          </h2>
        </div>

        <div 
          ref={containerRef}
          style={{
            display: 'flex', gap: 32, padding: '0 5%',
            width: 'max-content',
            transform: `translateX(${translateX}px)`,
            transition: 'transform 0.1s ease-out',
            willChange: 'transform'
          }}
        >
          {cats.map((c, i) => (
            <CatCard key={c.id} c={c} i={i} />
          ))}
        </div>

        {/* Progress bar at bottom */}
        <div style={{
          position: 'absolute', bottom: '10%', left: '10%', right: '10%',
          height: 2, background: 'rgba(11,31,53,0.1)', borderRadius: 99
        }}>
          <div style={{
            width: `${scrollProgress * 100}%`, height: '100%', background: '#078B65',
            transition: 'width 0.1s linear'
          }} />
        </div>
      </div>
    </section>
  );
}

function CatCard({ c, i }) {
  const [hover, setHover] = React.useState(false);
  return (
    <div
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        flex: '0 0 auto', width: 'min(450px, 85vw)', height: 'min(550px, 65vh)', position: 'relative',
        borderRadius: 32, overflow: 'hidden', cursor: 'pointer',
        boxShadow: hover ? '0 40px 80px -20px rgba(11,31,53,0.3)' : '0 10px 30px -10px rgba(11,31,53,0.1)',
        transform: hover ? 'scale(1.02) translateY(-10px)' : 'scale(1)',
        transition: 'all 0.4s cubic-bezier(0.165, 0.84, 0.44, 1)'
      }}
    >
      <div style={{
        position: 'absolute', inset: 0,
        backgroundImage: `url(${c.img})`, backgroundSize: 'cover', backgroundPosition: 'center',
        transform: hover ? 'scale(1.1)' : 'scale(1)', transition: 'transform 0.6s ease'
      }} />
      <div style={{
        position: 'absolute', inset: 0,
        background: `linear-gradient(to bottom, transparent 30%, ${c.color}CC 100%)`
      }} />
      
      <div style={{ position: 'absolute', inset: 0, padding: 40, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', color: '#fff' }}>
        <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '.1em', textTransform: 'uppercase', marginBottom: 12, opacity: 0.8 }}>{c.tag}</div>
        <div style={{ fontFamily: 'Montserrat, sans-serif', fontSize: 32, fontWeight: 800, lineHeight: 1.1, marginBottom: 16 }}>{c.title}</div>
        <div style={{ fontSize: 14, lineHeight: 1.5, opacity: hover ? 1 : 0, transform: hover ? 'translateY(0)' : 'translateY(20px)', transition: 'all 0.4s ease' }}>{c.desc}</div>
        
        <div style={{ marginTop: 24, display: 'flex', alignItems: 'center', gap: 12, fontWeight: 700, fontSize: 13 }}>
          {c.cta} <span>→</span>
        </div>
      </div>
    </div>
  );
}

window.Categories = Categories;
