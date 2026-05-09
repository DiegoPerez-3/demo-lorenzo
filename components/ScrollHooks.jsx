// Shared scroll animation hook — detects when element enters viewport
function useScrollReveal(options = {}){
  const ref = React.useRef(null);
  const [revealed, setRevealed] = React.useState(false);
  React.useEffect(()=>{
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([entry])=>{
      if (entry.isIntersecting){ setRevealed(true); obs.disconnect(); }
    }, { threshold: options.threshold || 0.12, rootMargin: options.rootMargin || '0px 0px -40px 0px' });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return [ref, revealed];
}

// Stagger reveal hook for lists
function useScrollRevealList(count, options = {}){
  const ref = React.useRef(null);
  const [revealedIdx, setRevealedIdx] = React.useState(-1);
  React.useEffect(()=>{
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([entry])=>{
      if (entry.isIntersecting){
        obs.disconnect();
        let i = 0;
        const tick = () => {
          setRevealedIdx(i);
          i++;
          if (i < count) setTimeout(tick, options.stagger || 100);
        };
        setTimeout(tick, options.delay || 0);
      }
    }, { threshold: 0.1 });
    obs.observe(el);
    return () => obs.disconnect();
  }, [count]);
  return [ref, revealedIdx];
}

window.useScrollReveal = useScrollReveal;
window.useScrollRevealList = useScrollRevealList;
