const { useState, useEffect } = React;

function App(){
  return (
    <div>
      <Nav />
      <Hero />
      <Marquee />
      <Categories />
      <ShowcaseGallery />
      <Stock />
      <Pillars />
      <Financiacion />
      <Testimonios />
      <Sucursales />
      <CTA />
      <Footer />
      <WhatsAppFab />
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
