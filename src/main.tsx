import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './style.css';

const address = 'Shop No. 4, VMRDA/VUDA Complex (Udyog Bhavan), Siripuram, Visakhapatnam, Andhra Pradesh 530003';
const maps = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent('Well Groom Family Salon, ' + address)}`;
const instagram = 'https://www.instagram.com/wellgroomfamily/';
const whatsapp = 'https://wa.me/917995223111';
const photos = {
  hero: 'photo-1522337360788-8b13dee7a37e',
  hair: 'photo-1562322140-8baeececf3df',
  men: 'photo-1503951914875-452162b0f3f1',
  skin: 'photo-1570172619644-dfd03ed5d881',
  makeup: 'photo-1487412947147-5cebf100ffc2',
  salon: 'photo-1600948836101-f9ffda59d250'
};
const services = [
  { name: 'Hair & Styling', image: photos.hair, text: 'A fresh cut, a new colour, or simply a good hair day.', items: ['Haircut', 'Hair styling', 'Hair colouring', 'Hair smoothing', 'Hair spa'] },
  { name: "Men’s Grooming", image: photos.men, text: 'Considered cuts and clean, confident grooming.', items: ['Men’s haircut', 'Beard trimming', 'Beard styling', 'Hair patch consultation'] },
  { name: 'Skin & Beauty', image: photos.skin, text: 'Time for yourself, with care tailored to your skin.', items: ['Facial', 'Skin care', 'Beauty treatment', 'Spa enquiry'] },
  { name: 'Bridal & Makeup', image: photos.makeup, text: 'A look that feels like you, on your most memorable days.', items: ['Bridal makeup', 'Engagement makeup', 'Party makeup', 'Occasion hairstyling'] }
];
const links = ['Home', 'About', 'Services', 'Bridal', 'Gallery', 'Contact'];
const route = (name: string) => name === 'Home' ? '#/' : '#/' + name.toLowerCase();

function Photo({ id, alt, eager = false }: { id: string; alt: string; eager?: boolean }) {
  return <img src={`https://images.unsplash.com/${id}?auto=format&fit=crop&w=1400&q=85`} alt={alt} loading={eager ? 'eager' : 'lazy'} onError={event => { event.currentTarget.style.visibility = 'hidden'; }} />;
}

const slides = [
  { title: 'HAIRCARE', image: photos.hair, subtitle: 'Cut. Colour. Care.' },
  { title: 'GROOMING', image: photos.men, subtitle: 'A sharper sense of style.' },
  { title: 'SKINCARE', image: photos.skin, subtitle: 'Care that feels personal.' },
  { title: 'MAKEUP', image: photos.makeup, subtitle: 'Made for your moment.' },
];

function Hero({ book }: { book: (service?: string) => void }) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = window.setInterval(() => setActive(i => (i + 1) % slides.length), 5500);
    return () => window.clearInterval(timer);
  }, [paused, active]);
  return (
    <section className="cinema" aria-label="Signature salon services">
      {slides.map((slide, index) => (
        <div key={slide.title} className={'cinema-image ' + (index === active ? 'visible' : '')}>
          <Photo id={slide.image} alt="" eager={index === 0} />
        </div>
      ))}
      <div className="cinema-shade" />
      <div className="cinema-copy" key={active}>
        <span className="cinema-rule" />
        <h1>{slides[active].title}</h1>
        <p>{slides[active].subtitle}</p>
        <button className="cinema-cta" onClick={() => book()}>BOOK AN APPOINTMENT ↗</button>
      </div>
      <div className="cinema-controls">
        <div className="slide-tabs">
          {slides.map((slide, index) => (
            <button key={slide.title} className={index === active ? 'current' : ''} onClick={() => setActive(index)} aria-label={'Show ' + slide.title} aria-pressed={index === active} />
          ))}
        </div>
        <button className="pause" onClick={() => setPaused(!paused)} aria-label={paused ? 'Play slideshow' : 'Pause slideshow'}>{paused ? '▶' : 'Ⅱ'}</button>
        <span>0{active + 1} / 0{slides.length}</span>
      </div>
    </section>
  );
}

// Confirm these brands with the salon owner before commercial publication.
const brands = [
  { name: 'L’Oréal', style: 'loreal' },
  { name: 'dyson', style: 'dyson' },
  { name: 'MARC', style: 'marc' },
  { name: 'WELLA', style: 'wella' },
  { name: 'MOROCCANOIL', style: 'moroccanoil' },
  { name: 'IKONIC', style: 'ikonic' },
];

const celebrityPhotos = [
  'photo-1524504388940-b1c1722653e1',
  'photo-1529139574466-a303027c1d8b',
  'photo-1534528741775-53994a69da69',
  'photo-1500648767791-00dcc994a43e',
  'photo-1524250502761-1ac6f2e30d43',
  'photo-1531123897727-8f129e1688ce'
];

function CelebritySpotlight() {
  return (
    <section className="editorial-gallery celebrity-spotlight">

      <div className="editorial-heading">

        <span className="eyebrow">
          IN THE SPOTLIGHT
        </span>

        <h2>
          CELEBRITY
          <em>SPOTLIGHT</em>
        </h2>

        <p>Preview gallery — sample photographs.</p>

      </div>

      <div className="filmstrip">

        <div className="filmtrack">

          {[...celebrityPhotos, ...celebrityPhotos].map(
            (id, index) => (

              <div
                className="celebrity-photo"
                key={index}
                aria-hidden={index >= celebrityPhotos.length}
              >

                <Photo
                  id={id}
                  alt="Demo portrait"
                />

              </div>

            )
          )}

        </div>

      </div>

    </section>
  );
}

function Products() {
  return (
    <section className="products section">
      <span className="eyebrow">THE PRODUCT EDIT</span>
      <h2>GOOD HAIR STARTS<br />WITH GOOD<br />PRODUCTS.</h2>
      <div className="brand-grid">
        {brands.map(brand => (
          <span key={brand.name} className={'brand-word ' + brand.style}>
            {brand.name}
          </span>
        ))}
      </div>
    </section>
  );
}

function AppointmentCTA({ book }: { book: () => void }) {
  return (
    <section className="appointment-cta">
      <h2>MAKE TIME FOR<br />YOURSELF.</h2>
      <p>A fresh look, a little care, a moment that's yours.</p>
      <button onClick={book}>BOOK AN APPOINTMENT <span>↗</span></button>
    </section>
  );
}

function App() {
  const [page, setPage] = useState(location.hash.slice(2) || 'home');
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 60);
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);
  const [menu, setMenu] = useState(false);
  const [booking, setBooking] = useState(false);
  const [selected, setSelected] = useState('');
  const [lightbox, setLightbox] = useState<string | null>(null);
  useEffect(() => {
    const change = () => {
      setPage(location.hash.slice(2) || 'home');
      setMenu(false);
      window.scrollTo(0, 0);
    };
    window.addEventListener('hashchange', change);
    return () => window.removeEventListener('hashchange', change);
  }, []);
  useEffect(() => {
    const close = (event: KeyboardEvent) => {
      if (event.key === 'Escape') { setBooking(false); setLightbox(null); }
    };
    window.addEventListener('keydown', close);
    return () => window.removeEventListener('keydown', close);
  }, []);
  const book = (service = '') => { setSelected(service); setBooking(true); };
  const serviceSection = <section className="section" id="services">
    <div className="section-heading"><span className="eyebrow">THE SERVICE MENU</span><h2>Style, made personal.</h2><p>Hair, skin and makeup. Care for every occasion.</p></div>
    <div className="service-grid">{services.map((service, index) => <article key={service.name} className="service">
      <div className="photo"><Photo id={service.image} alt={service.name + ' inspiration'} /></div>
      <span className="number">0{index + 1} /</span><h3>{service.name}</h3><p>{service.text}</p>
      <button className="text-link" onClick={() => book(service.name)}>Request appointment ↗</button>
      {page === 'services' && <ul>{service.items.map(item => <li key={item}><button className="plain" onClick={() => book(item)}>{item} ↗</button></li>)}</ul>}
    </article>)}</div>
  </section>;
  const about = <section className="split section"><div className="photo tall"><Photo id={photos.salon} alt="Salon interior inspiration" /></div><div className="split-copy"><span className="eyebrow">SIRIPURAM · VISAKHAPATNAM</span><h2>The Well Groom experience.</h2><p>From a fresh haircut to styling for a special occasion, Well Groom brings hair, skin and makeup together in one welcoming space. Personal care, attention to detail and your individual preferences are at the heart of every visit.</p><a className="button outline" href={maps} target="_blank" rel="noreferrer">Find our salon ↗</a></div></section>;
  const bridal = <section className="split dark section"><div className="split-copy"><span className="eyebrow">BRIDAL & OCCASION</span><h2>Made for your moment.</h2><p>Thoughtfully styled hair and makeup for the moments you will remember. Speak with us about your bridal, engagement or party look.</p><button className="button" onClick={() => book('Bridal makeup')}>Enquire about bridal services</button></div><div className="photo tall"><Photo id={photos.makeup} alt="Makeup inspiration" /></div></section>;
  const gallery = (
    <section className="editorial-gallery">
      <div className="editorial-heading">
        <span className="eyebrow">THE WELL GROOM EDIT</span>
        <h2>STYLE <em>INSPIRATION</em></h2>
        <p>Explore looks and ideas for your next visit.</p>
      </div>
      {[0, 1].map(row => (
        <div className="filmstrip" key={row}>
          <div className={'filmtrack ' + (row ? 'reverse' : '')}>
            {[...Object.values(photos), ...Object.values(photos)].map((id, index) => (
              <button key={index} onClick={() => setLightbox(id)} aria-label="Enlarge inspiration image">
                <Photo id={id} alt="Editorial salon inspiration" />
              </button>
            ))}
          </div>
        </div>
      ))}
      <div className="editorial-heading gallery-end">
        <a className="text-link" href={instagram} target="_blank" rel="noreferrer">Discover our salon on Instagram ↗</a>
      </div>
    </section>
  );
  const contact = <section className="section contact"><div><span className="eyebrow">VISIT US</span><h2>We’d love to see you.</h2><p>{address}</p><p><a href="tel:+917995223111">+91 79952 23111</a><br /><a href="tel:+919849873999">+91 98498 73999</a></p><div className="actions"><a className="button" href={whatsapp}>WhatsApp us</a><a className="button outline" href={maps} target="_blank" rel="noreferrer">Get directions ↗</a></div></div><div className="location-panel"><span className="eyebrow">WELL GROOM FAMILY SALON</span><h3>Find us in Siripuram.</h3><p>Udyog Bhavan · Shop No. 4</p><a href={maps} className="text-link" target="_blank" rel="noreferrer">Open Google Maps ↗</a></div></section>;
  return <><header className={page === 'home' && !scrolled && !menu ? 'transparent' : 'solid'}><a href="#/" aria-label="Well Groom home"><div className="header-logo-wrapper">
    <img
      className="header-logo logo-light"
      src="/well-groom-logo.webp"
      alt="Well Groom Family Salon"
    />

    <img
      className="header-logo logo-dark"
      src="/well-groom-logo-dark.webp"
      alt="Well Groom Family Salon"
    />
  </div></a><nav className={menu ? 'open' : ''}>{links.map(link => <a key={link} className={page === link.toLowerCase() ? 'active' : ''} href={route(link)}>{link}</a>)}</nav><button className="button header-book" onClick={() => book()}>Book appointment</button><button className="menu" aria-label="Toggle navigation" aria-expanded={menu} onClick={() => setMenu(!menu)}>{menu ? '✕' : '☰'}</button></header>
    <main>{page === 'home' ? <><Hero book={book} />
      {gallery}
      <CelebritySpotlight />
      {serviceSection}{about}{bridal}<Products /><AppointmentCTA book={() => book()} />{contact}</> : page === 'services' ? serviceSection : page === 'about' ? about : page === 'bridal' ? bridal : page === 'gallery' ? gallery : page === 'contact' ? contact : <section className="section"><h2>Page not found.</h2><a href="#/">Return home</a></section>}</main>
    <footer><div><img className="logo" src="/logo.jpg" alt="Well Groom" /><p>Hair. Skin. Makeup. Personal style.</p></div><div><h4>Explore</h4>{links.map(link => <a key={link} href={route(link)}>{link}</a>)}</div><div><h4>Contact</h4><p>{address}</p><a href="tel:+917995223111">+91 79952 23111</a><a href="tel:+919849873999">+91 98498 73999</a><a href={instagram}>Instagram ↗</a><a href="https://wa.me/919849873999">Alternate WhatsApp ↗</a></div><small className="copyright">© {new Date().getFullYear()} Well Groom Family Salon. All rights reserved. · Demo imagery for inspiration.</small></footer>
    <div className="mobile-bar"><a href="tel:+917995223111">Call</a><a href={whatsapp}>WhatsApp</a><a href={maps}>Directions</a><button onClick={() => book()}>Book now</button></div>
    {booking && <div className="overlay" onClick={() => setBooking(false)}><section className="modal" role="dialog" aria-modal="true" aria-label="Request appointment" onClick={e => e.stopPropagation()}><button className="close" onClick={() => setBooking(false)} aria-label="Close">✕</button><span className="eyebrow">YOUR NEXT VISIT</span><h2>Book an appointment.</h2><p>Send your preferred time to our team. Your booking is confirmed only by the salon.</p><form onSubmit={e => { e.preventDefault(); const data = new FormData(e.currentTarget); const message = `Hello Well Groom, I would like to request an appointment.\nName: ${data.get('name')}\nMobile: ${data.get('phone')}\nService: ${data.get('service')}\nDate: ${data.get('date')}\nTime: ${data.get('time')}\nNotes: ${data.get('notes') || '-'}\nPlease confirm availability.`; window.location.href = `${whatsapp}?text=${encodeURIComponent(message)}`; }}><label>Name<input name="name" required autoComplete="name" /></label><label>Mobile number<input name="phone" type="tel" required pattern="[0-9+ ()-]{10,16}" autoComplete="tel" /></label><label>Service<select name="service" required defaultValue={selected}><option value="">Choose service</option>{services.map(s => <optgroup key={s.name} label={s.name}><option>{s.name}</option>{s.items.map(i => <option key={i}>{i}</option>)}</optgroup>)}</select></label><div className="form-row"><label>Preferred date<input type="date" name="date" min={new Date().toLocaleDateString('en-CA')} required /></label><label>Preferred time<input type="time" name="time" required /></label></div><label>Notes<textarea name="notes" rows={2} /></label><small>Your details will be shared with the salon via WhatsApp when you send the message.</small><button className="button" type="submit">Continue to WhatsApp ↗</button></form></section></div>}
    {lightbox && <div className="overlay" onClick={() => setLightbox(null)}><div className="lightbox"><button className="close" onClick={() => setLightbox(null)} aria-label="Close image">✕</button><Photo id={lightbox} alt="Enlarged style inspiration" /></div></div>}
  </>;
}

createRoot(document.getElementById('root')!).render(<App />);
