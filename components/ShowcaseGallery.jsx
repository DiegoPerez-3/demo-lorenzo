function ShowcaseGallery() {
  const [activeIndex, setActiveIndex] = React.useState(0);

  const slides = [
    {
      id: '01', title: 'BAIC X55 Plus', subtitle: 'SUV futurista con motor 1.5 Turbo y diseño aerodinámico avanzado.',
      bg: 'assets/gallery/x55plus.png', accent: '#7CFFB2',
      kicker: 'Tecnología', studio: 'Innovation Lab',
      specs: [{ k: 'Motor', v: '1.5T 185CV' }, { k: '0-100', v: '7.8s' }, { k: 'Transmisión', v: '7DCT' }, { k: 'Tracción', v: 'Delantera' }],
      meta: { label: 'Aerodinámica', value: '0.32 Cd', bar: '85%', fine: 'Eficiencia térmica: 39.2%' },
      badges: ['Autonomía L2', 'Pantalla 3D', 'Techo Panorámico']
    },
    {
      id: '02', title: 'BAIC BJ40 Plus', subtitle: 'Vehículo todoterreno extremo con chasis de largueros y techo desmontable.',
      bg: 'assets/gallery/bj40.png', accent: '#FF7D7D',
      kicker: 'Off-Road', studio: 'Adventure Div',
      specs: [{ k: 'Motor', v: '2.0T 221CV' }, { k: 'Torque', v: '380 Nm' }, { k: 'Despeje', v: '220 mm' }, { k: 'Tracción', v: '4x4 Part-time' }],
      meta: { label: 'Capacidad Off-Road', value: 'Extrema', bar: '95%', fine: 'Ángulo de ataque: 37°' },
      badges: ['Bloqueo Dif.', 'Techo Hardtop', 'Rollbar']
    },
    {
      id: '03', title: 'BAIC BJ60', subtitle: 'SUV Premium Híbrido con lujo excepcional y capacidades todoterreno.',
      bg: 'assets/gallery/bj60.png', accent: '#FFD36A',
      kicker: 'Premium', studio: 'Luxury Line',
      specs: [{ k: 'Motor', v: '2.0T + 48V' }, { k: 'Potencia', v: '267 CV' }, { k: 'Suspensión', v: 'Indep. 4 ruedas' }, { k: 'Tracción', v: '4x4 ATS' }],
      meta: { label: 'Confort de Marcha', value: 'Premium', bar: '90%', fine: 'Aislamiento acústico avanzado' },
      badges: ['Cuero Nappa', 'Masajes', 'Audio Infinity']
    },
    {
      id: '04', title: 'BAIC BJ30', subtitle: 'Híbrido urbano con diseño robusto y consumo ultra eficiente.',
      bg: 'assets/gallery/bj30.png', accent: '#7AA7FF',
      kicker: 'Híbrido', studio: 'Eco Tech',
      specs: [{ k: 'Sistema', v: 'HEV 1.5T' }, { k: 'Potencia', v: '403 CV' }, { k: 'Consumo', v: '6.4L/100km' }, { k: 'Autonomía', v: '1000+ km' }],
      meta: { label: 'Eficiencia', value: 'Máxima', bar: '92%', fine: 'Sistema dual motor' },
      badges: ['Magic Core', 'Regeneración', 'ADAS L2.5']
    }
  ];

  const go = (delta) => {
    setActiveIndex((prev) => (prev + delta + slides.length) % slides.length);
  };

  React.useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "ArrowLeft") go(-1);
      if (e.key === "ArrowRight") go(1);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <section className="sg-section" style={{ background: '#0a1020' }}>
      <style>{`
        .sg-section {
          padding: 80px 32px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #eaf0ff;
          position: relative;
          overflow: hidden;
          font-family: 'Inter', system-ui, sans-serif;
        }
        
        .sg-wrap {
          width: min(1320px, 100%);
          height: min(760px, 85vh);
          display: flex;
          flex-direction: column;
          gap: 20px;
          position: relative;
          z-index: 2;
        }

        .sg-topbar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 16px 24px;
          background: #0B1F35;
          border: 1px solid rgba(255,255,255,0.08);
          border-radius: 12px;
          box-shadow: 0 12px 40px rgba(0,0,0,0.25);
        }

        .sg-brand { display: flex; align-items: center; gap: 14px; }
        .sg-dot { width: 8px; height: 8px; border-radius: 50%; transition: background 0.4s, box-shadow 0.4s; }
        .sg-brand-title { font-weight: 700; letter-spacing: 0.5px; font-size: 15px; text-transform: uppercase; }
        .sg-brand-sub { font-size: 12px; color: rgba(255,255,255,0.5); margin-top: 1px; }

        .sg-stage {
          position: relative; flex: 1; border-radius: 18px; overflow: hidden;
          box-shadow: 0 40px 100px rgba(0,0,0,0.6);
          border: 1px solid rgba(255,255,255,0.08);
          background: #050a14;
        }

        .sg-accordion { height: 100%; display: flex; }

        .sg-panel {
          position: relative; flex: 1; cursor: pointer;
          transition: flex 850ms cubic-bezier(0.25, 1, 0.5, 1), filter 850ms ease;
          overflow: hidden; filter: saturate(0.6) brightness(0.8);
          isolation: isolate;
        }
        .sg-panel.active { flex: 4.5; filter: saturate(1) brightness(1); }

        .sg-panel-bg {
          position: absolute; inset: 0; background-size: cover; background-position: center;
          transform: scale(1.02); transition: transform 1200ms cubic-bezier(0.25, 1, 0.5, 1);
        }
        .sg-panel.active .sg-panel-bg { transform: scale(1.1); }

        .sg-panel::before {
          content: ""; position: absolute; inset: 0;
          background: linear-gradient(180deg, rgba(0,0,0,0) 20%, rgba(0,0,0,0.4) 60%, rgba(0,0,0,0.92) 100%);
          z-index: 1; opacity: 0.6; transition: opacity 0.6s;
        }
        .sg-panel.active::before { opacity: 1; }

        .sg-panel-content { 
          position: absolute; left: 40px; right: 40px; bottom: 40px; z-index: 2; color: #fff; 
          pointer-events: none;
        }

        .sg-kicker { 
          display: flex; gap: 8px; align-items: center; margin-bottom: 12px; 
          opacity: 0; transform: translateY(12px); 
          transition: opacity 800ms ease, transform 800ms ease;
        }
        .sg-panel.active .sg-kicker { opacity: 1; transform: translateY(0); transition-delay: 200ms; }
        .sg-pill { 
          font-size: 11px; font-weight: 700; letter-spacing: 0.1em; text-transform: uppercase;
          padding: 5px 12px; border-radius: 4px; border: 1px solid rgba(255,255,255,0.2); background: rgba(0,0,0,0.4); 
        }

        .sg-title { 
          font-family: 'Montserrat', sans-serif; font-size: 42px; font-weight: 800; margin: 0 0 10px 0; 
          opacity: 0; transform: translateY(20px); 
          transition: opacity 900ms ease, transform 900ms ease;
        }
        .sg-panel.active .sg-title { opacity: 1; transform: translateY(0); transition-delay: 350ms; }

        .sg-subtitle { 
          max-width: 580px; font-size: 16px; line-height: 1.6; color: rgba(255,255,255,0.7); margin-bottom: 24px; 
          opacity: 0; transform: translateY(20px); 
          transition: opacity 900ms ease, transform 900ms ease;
        }
        .sg-panel.active .sg-subtitle { opacity: 1; transform: translateY(0); transition-delay: 450ms; }

        .sg-grid { 
          display: grid; grid-template-columns: 1.1fr 0.9fr; gap: 24px; 
          opacity: 0; transform: translateY(20px); 
          transition: opacity 900ms ease, transform 900ms ease;
        }
        .sg-panel.active .sg-grid { opacity: 1; transform: translateY(0); transition-delay: 550ms; }

        .sg-specs { border-radius: 12px; padding: 8px; background: rgba(0,0,0,0.3); border: 1px solid rgba(255,255,255,0.1); }
        .sg-row { display: flex; justify-content: space-between; padding: 10px 14px; border-bottom: 1px solid rgba(255,255,255,0.05); }
        .sg-row:last-child { border-bottom: none; }
        .sg-k { color: rgba(255,255,255,0.5); font-size: 13px; font-weight: 500; }
        .sg-v { font-weight: 700; font-size: 14px; color: #fff; }

        .sg-meta-card { border-radius: 12px; padding: 16px; background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.08); margin-bottom: 12px; }
        .sg-meta-top { display: flex; justify-content: space-between; margin-bottom: 12px; }
        .sg-label { font-size: 12px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.05em; color: rgba(255,255,255,0.5); }
        .sg-value { font-size: 13px; font-weight: 800; color: #fff; }
        .sg-bar { height: 6px; border-radius: 99px; background: rgba(255,255,255,0.08); overflow: hidden; }
        .sg-bar-fill { height: 100%; transition: width 1.2s cubic-bezier(0.25, 1, 0.5, 1); transition-delay: 0.7s; }
        .sg-fine { margin-top: 10px; font-size: 12px; color: rgba(255,255,255,0.4); font-style: italic; }

        .sg-badges { display: flex; gap: 8px; flex-wrap: wrap; }
        .sg-badge { font-size: 11px; font-weight: 600; padding: 6px 12px; border-radius: 6px; border: 1px solid rgba(255,255,255,0.1); background: rgba(255,255,255,0.05); color: rgba(255,255,255,0.8); }
        
        .sg-nav {
          position: absolute; top: 50%; transform: translateY(-50%); width: 48px; height: 48px;
          border-radius: 50%; border: 1px solid rgba(255,255,255,0.1); background: rgba(11,31,53,0.6);
          color: #fff; cursor: pointer; display: flex; align-items: center; justify-content: center;
          backdrop-filter: blur(8px); z-index: 10; transition: all 0.3s;
        }
        .sg-nav:hover { background: #155C9A; border-color: transparent; transform: translateY(-50%) scale(1.1); }
        .sg-nav-prev { left: 20px; }
        .sg-nav-next { right: 20px; }
        .sg-nav svg { width: 20px; height: 20px; }

        @media (max-width: 1024px) {
          .sg-panel.active .sg-title { font-size: 32px; }
          .sg-panel.active .sg-subtitle { font-size: 14px; }
          .sg-panel.active { flex: 6; }
        }

        @media (max-width: 860px) {
          .sg-section { padding: 40px 16px; }
          .sg-wrap { height: auto; min-height: unset; gap: 16px; }
          .sg-accordion { flex-direction: column; }
          .sg-panel { min-height: 70px; }
          .sg-panel.active { flex: none; height: auto; min-height: 600px; padding-top: 150px; }
          .sg-grid { grid-template-columns: 1fr; gap: 12px; }
          .sg-panel-content { left: 16px; right: 16px; bottom: 16px; position: absolute; max-height: none; overflow-y: visible; pointer-events: auto; padding-bottom: 60px; }
          
          .sg-nav { top: auto; bottom: 16px; transform: none; width: 40px; height: 40px; }
          .sg-nav:hover { transform: scale(1.05); }
          .sg-nav-prev { left: calc(50% - 48px); }
          .sg-nav-next { left: calc(50% + 8px); }
          .sg-stage { height: auto; min-height: unset; }
          .sg-title { font-size: 26px; margin-bottom: 6px; }
          .sg-subtitle { font-size: 14px; margin-bottom: 16px; line-height: 1.4; }
          .sg-topbar { padding: 12px 16px; flex-direction: column; align-items: flex-start; gap: 8px; }
        }
        
        @media (max-width: 480px) {
          .sg-panel.active { min-height: 680px; padding-top: 180px; }
        }
      `}</style>

      {/* Decorative ambient gradients */}
      <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 0,
        background: 'radial-gradient(1200px 800px at 15% 10%, rgba(124,255,178,0.05), transparent 60%), radial-gradient(1000px 700px at 85% 25%, rgba(122,167,255,0.05), transparent 60%)'
      }}></div>

      <div className="sg-wrap">
        <header className="sg-topbar">
          <div className="sg-brand">
            <span className="sg-dot" style={{ 
              background: slides[activeIndex].accent, 
              boxShadow: `0 0 15px ${slides[activeIndex].accent}` 
            }}></span>
            <div>
              <div className="sg-brand-title">Línea BAIC 2026</div>
              <div className="sg-brand-sub">Explorá la innovación tecnológica y el diseño de vanguardia</div>
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <span style={{ fontSize: 11, fontWeight: 700, color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
              Modelo {activeIndex + 1} de {slides.length}
            </span>
          </div>
        </header>

        <main className="sg-stage">
          <section className="sg-accordion">
            {slides.map((s, i) => {
              const isActive = i === activeIndex;
              return (
                <article key={s.id} className={`sg-panel ${isActive ? 'active' : ''}`} onClick={() => setActiveIndex(i)}>
                  <div className="sg-panel-bg" style={{ backgroundImage: `url(${s.bg})` }}></div>
                  
                  <div className="sg-panel-content" style={{ opacity: isActive ? 1 : 0, transition: 'opacity 0.6s' }}>
                    <div className="sg-kicker">
                      <span className="sg-pill" style={{ color: s.accent, borderColor: `${s.accent}40` }}>{s.kicker}</span>
                    </div>

                    <h2 className="sg-title">{s.title}</h2>
                    <p className="sg-subtitle">{s.subtitle}</p>

                    <div className="sg-grid">
                      <div className="sg-specs">
                        {s.specs.map((sp, idx) => (
                          <div className="sg-row" key={idx}>
                            <span className="sg-k">{sp.k}</span>
                            <span className="sg-v">{sp.v}</span>
                          </div>
                        ))}
                      </div>

                      <div>
                        <div className="sg-meta-card">
                          <div className="sg-meta-top">
                            <span className="sg-label">{s.meta.label}</span>
                            <span className="sg-value">{s.meta.value}</span>
                          </div>
                          <div className="sg-bar">
                            <div className="sg-bar-fill" style={{ 
                              width: isActive ? s.meta.bar : '0%', 
                              background: `linear-gradient(90deg, ${s.accent}20, ${s.accent})`,
                              boxShadow: `0 0 10px ${s.accent}40`
                            }}></div>
                          </div>
                          <div className="sg-fine">{s.meta.fine}</div>
                        </div>
                        <div className="sg-badges">
                          {s.badges.map((b, idx) => <span className="sg-badge" key={idx}>{b}</span>)}
                        </div>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </section>

          <button className="sg-nav sg-nav-prev" onClick={(e) => { e.stopPropagation(); go(-1); }} aria-label="Anterior">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="15 18 9 12 15 6"></polyline>
            </svg>
          </button>
          <button className="sg-nav sg-nav-next" onClick={(e) => { e.stopPropagation(); go(1); }} aria-label="Siguiente">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="9 18 15 12 9 6"></polyline>
            </svg>
          </button>
        </main>
      </div>
    </section>
  );
}

window.ShowcaseGallery = ShowcaseGallery;
