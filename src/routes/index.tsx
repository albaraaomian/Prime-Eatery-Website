import { createFileRoute, useHydrated } from '@tanstack/react-router';
import { useEffect, useId, useRef, useState, type MouseEvent } from 'react';
import * as Dialog from '@radix-ui/react-dialog';
import { ArrowRight, ArrowUpRight, Check, Clock3, Instagram, MapPin, Menu, Minus, Phone, Plus, Search, ShoppingBag, X, Flame, Utensils, CreditCard } from 'lucide-react';
import { z } from 'zod';
import { menu, categories, featuredIds, ORDER_URL, money, priceLabel, filterMenu, easternStatus, addToCart, changeQuantity, subtotal, dayNames, weeklyHours, orderingHoursLabel, mapEmbedUrl, directionsUrl, instagramUrl, phoneDisplay, phoneHref, building, streetAddress, city, region, postalCode, hoursSummary, pageTitle, metaDescription, metaKeywords, openingHoursSpecification, businessName, telephone, wingSauceOptions, type MenuItem, type CartLine } from '@/lib/menu';

const orderLinkProps = {
  href: ORDER_URL,
  ...(ORDER_URL ? { target: '_blank' as const, rel: 'noopener noreferrer' } : {}),
  onClick: (event: MouseEvent<HTMLAnchorElement>) => { if (!ORDER_URL) event.preventDefault(); },
};

export const Route = createFileRoute('/')({
  validateSearch: z.object({ q: z.string().optional(), hideSoldOut: z.boolean().optional() }),
  head: () => ({
    meta: [
      { title: pageTitle },
      { name: 'description', content: metaDescription },
      { name: 'keywords', content: metaKeywords },
      { property: 'og:title', content: pageTitle },
      { property: 'og:description', content: metaDescription },
      { property: 'og:type', content: 'website' },
      { name: 'twitter:card', content: 'summary_large_image' },
      { name: 'twitter:title', content: pageTitle },
      { name: 'twitter:description', content: metaDescription },
    ],
    scripts: [{ type: 'application/ld+json', children: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Restaurant', name: businessName, servesCuisine: ['Burgers', 'Sandwiches'], telephone, address: { '@type': 'PostalAddress', streetAddress, addressLocality: city, addressRegion: region, postalCode, addressCountry: 'US' }, openingHoursSpecification, menu: '/#menu', priceRange: '$$' }) }],
  }),
  component: Index,
});

const slug = (value: string) => value.toLowerCase().replace(/[^a-z0-9]+/g, '-');

function HeroFilm() {
  const videoRef = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) video.pause();
  }, []);
  return <div className="hero-visual">
    <video ref={videoRef} src="/videos/prime-hero.mp4" poster="/videos/prime-hero-poster.jpg" autoPlay muted loop playsInline aria-label="Film of Prime Eatery burgers, wings, and wraps" />
    <div className="fresh-stamp">BIG<br /><span>FLAVOR</span><br />DAILY</div>
  </div>;
}

const shopPhotos: { src: string; alt: string; caption?: string }[] = [
  { src: '/photos/shop-table.jpg', alt: 'Table of Prime Eatery food, including a wrap, rice, and burgers' },
  { src: '/photos/shop-wings.jpg', alt: 'Glazed bone-in chicken wings' },
  { src: '/photos/shop-waffle-fries.jpg', alt: 'Foil-wrapped item topped with red crumbs beside waffle fries' },
  { src: '/photos/shop-orange-burger.jpg', alt: 'Burger with an orange crumb-coated bun, cheese, and pickles' },
  { src: '/photos/shop-wrap.jpg', alt: 'Chicken wrap cut in half, with lettuce in a tomato basil tortilla' },
  { src: '/photos/shop-spread.jpg', alt: 'Prime Eatery spread with a wrap, burgers, and a skillet of food' },
  { src: '/photos/shop-bowl-spread.jpg', alt: 'Loaded bowl with burgers and fries in the background' },
];

function Logo() {
  const clipId = `bun-${useId().replace(/:/g, '')}`;
  return <span className="logo">
    <svg className="logo-mark" viewBox="0 0 64 64" aria-hidden="true">
      <defs><clipPath id={clipId}><circle cx="32" cy="32" r="32" /></clipPath></defs>
      <g clipPath={`url(#${clipId})`}>
        <rect width="64" height="64" fill="#F6B31A" />
        <rect y="40" width="64" height="24" fill="#F08C16" />
        <rect y="27" width="64" height="14" fill="#E2231A" />
      </g>
      <text x="32" y="24" textAnchor="middle" fill="#fff" fontFamily="Impact, 'Arial Black', sans-serif" fontSize="15.5" letterSpacing="0.2">PRIME</text>
    </svg>
    <span className="logo-words"><span>PRIME</span><span>EATERY</span></span>
  </span>;
}
function Index() {
  const hydrated = useHydrated();
  const { q = '', hideSoldOut = false } = Route.useSearch();
  const navigate = Route.useNavigate();
  const [cart, setCart] = useState<CartLine[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [mobileNav, setMobileNav] = useState(false);
  const [wingItem, setWingItem] = useState<MenuItem | null>(null);
  const [sauce, setSauce] = useState(wingSauceOptions[0] ?? '');
  const [active, setActive] = useState(categories[0] ?? 'Burgers');
  const [status, setStatus] = useState<{ open: boolean; day: string; label: string } | null>(null);
  const tabRefs = useRef(new Map<string, HTMLAnchorElement>());
  const filtered = filterMenu(q, hideSoldOut);
  const count = cart.reduce((sum, line) => sum + line.quantity, 0);
  useEffect(() => {
    const update = () => setStatus(easternStatus(new Date()));
    update(); const timer = window.setInterval(update, 60000);
    return () => window.clearInterval(timer);
  }, []);
  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) if (entry.isIntersecting) setActive(entry.target.getAttribute('data-category') ?? 'Burgers');
    }, { rootMargin: '-190px 0px -65% 0px', threshold: 0 });
    document.querySelectorAll('[data-category]').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, [q, hideSoldOut]);
  useEffect(() => {
    const tab = tabRefs.current.get(active);
    if (tab && tab.parentElement) {
      const parent = tab.parentElement;
      parent.scrollTo({ left: tab.offsetLeft - parent.offsetLeft - parent.clientWidth / 2 + tab.clientWidth / 2, behavior: 'smooth' });
    }
  }, [active]);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) if (entry.isIntersecting) { entry.target.classList.add("scroll-arrived"); observer.unobserve(entry.target); }
    }, { threshold: 0.12 });
    document.querySelectorAll(".featured-card, .how-to, .visit, .last-call").forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);
  function add(item: MenuItem) {
    if (item.id === 'wings-8pc') { setWingItem(item); setSauce(wingSauceOptions[0] ?? ''); return; }
    setCart(prev => addToCart(prev, item)); setCartOpen(true);
  }
  function jump(id: string) { setMobileNav(false); document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }); }
  const onlineButton = <a className="button primary" {...orderLinkProps}>Order Online <ArrowUpRight size={17} /></a>;
  return <>
    <a className="skip-link" href="#menu">Skip to menu</a>
    <header className="site-header"><div className="container header-inner">
      <a href="#" aria-label="Prime Eatery home"><img className="header-logo" src="/logo.png" alt="Prime Eatery" /></a>
      <nav className="desktop-nav" aria-label="Main navigation">{['Menu', 'Hours', 'Location', 'Contact'].map(label => <a key={label} href={`#${label.toLowerCase()}`}>{label}</a>)}</nav>
      <div className="header-actions"><a className="icon-button header-instagram" href={instagramUrl} target="_blank" rel="noopener noreferrer" aria-label="Follow us on Instagram"><Instagram size={21} /></a>{hydrated && <button className="icon-button header-cart" aria-label={`Open cart, ${count} items`} onClick={() => setCartOpen(true)}><ShoppingBag size={21} />{count > 0 && <span className="count-badge">{count}</span>}</button>}{onlineButton}<button className="icon-button nav-toggle" aria-label={mobileNav ? 'Close navigation' : 'Open navigation'} aria-expanded={mobileNav} onClick={() => setMobileNav(!mobileNav)}>{mobileNav ? <X /> : <Menu />}</button></div>
    </div>{mobileNav && <nav className="mobile-nav" aria-label="Mobile navigation">{['Menu', 'Hours', 'Location', 'Contact'].map(label => <button key={label} onClick={() => jump(label.toLowerCase())}>{label}<ArrowRight size={18} /></button>)}</nav>}</header>
    <main>
      <section className="hero container">
        <div className="hero-copy"><div className="eyebrow"><span /> PRIME EATERY · DEARBORN</div>
          <h1>Big Flavor.<br />Prime <em>Quality.</em></h1>
          <p className="hero-subline">Dearborn's Destination<br />for Burgers, Bowls & More.</p>
          <div className="hero-buttons">{onlineButton}<a className="button secondary" href="#menu">View Menu <ArrowRight size={18} /></a></div>
          <div className={`status-pill ${status?.open ? 'is-open' : ''}`}><span />{status ? status.label : 'Hours in Eastern time'}</div>
          <div className="hero-facts"><Clock3 size={15} /> Late night · see hours <span className="fact-divider">·</span><MapPin size={15} /><span>13530 Michigan Ave #120, Dearborn</span></div>
        </div>
        <HeroFilm />
      </section>
      <div className="promise-strip"><div className="container"><span><Flame size={17} /> Smash burgers</span><span><Check size={18} /> Rice bowls</span><span><Utensils size={17} /> Wings and wraps</span><span><MapPin size={17} /> Dearborn, Michigan</span></div></div>
      <section className="featured container" id="featured"><div className="section-heading"><div><div className="eyebrow">MOST LIKED</div><h2>Featured favorites.</h2></div><a className="text-link" href="#menu">Explore the full menu <ArrowRight size={17} /></a></div>
        <div className="featured-grid">{featuredIds.map((id, index) => { const item = menu.find(item => item.id === id); if (!item) return null; return <article className="featured-card" key={id}><div className={`featured-art art-${index}`}>{item.image && <img src={item.image} alt={item.name} loading="lazy" />}{item.badge && <span className="item-badge">{item.badge}</span>}</div><div className="featured-body"><div className="featured-title"><h3>{item.name}</h3><span>{priceLabel(item)}</span></div><p>{item.description}</p><button className="featured-order" onClick={() => add(item)}>Add to order <Plus size={18} /></button></div></article>; })}</div>
      </section>
      <section className="shop container" aria-label="Photos from the shop"><div className="section-heading"><div><div className="eyebrow">FROM THE SHOP</div><h2>The real thing.</h2></div></div><div className="shop-grid">{shopPhotos.map(photo => <figure key={photo.src}><img src={photo.src} alt={photo.alt} loading="lazy" />{photo.caption && <figcaption>{photo.caption}</figcaption>}</figure>)}</div></section>
      <section className="menu-section" id="menu"><div className="container"><div className="section-heading menu-heading"><div><div className="eyebrow">THE MENU</div><h2>Burgers, bowls, and more.</h2><p>Welcome to Prime Eatery Burgers & Sandwiches, located on Michigan Avenue in Dearborn, Michigan. Our menu brings together signature burgers, flavorful rice bowls, crispy chicken sandwiches, loaded wraps, chicken wings, delicious appetizers, and homemade milkshakes. Whether you're stopping by for lunch, dinner, or a late-night bite, explore a variety of bold flavors and satisfying meals at Prime Eatery.</p></div><div className="menu-controls"><label className="search-box"><Search size={18} /><input aria-label="Search the menu" placeholder="Search the menu…" value={q} onChange={e => navigate({ search: prev => ({ ...prev, q: e.target.value || undefined }), replace: true, resetScroll: false })} />{q && <button aria-label="Clear menu search" onClick={() => navigate({ search: prev => ({ ...prev, q: undefined }), replace: true, resetScroll: false })}><X size={16} /></button>}</label><label className="stock-toggle"><input type="checkbox" checked={hideSoldOut} onChange={e => navigate({ search: prev => ({ ...prev, hideSoldOut: e.target.checked || undefined }), replace: true, resetScroll: false })} />Hide sold-out items</label></div></div></div>
        <div className="category-bar"><nav className="category-tabs container" aria-label="Menu categories">{categories.map(category => <a key={category} ref={el => { if (el) tabRefs.current.set(category, el); else tabRefs.current.delete(category); }} href={`#category-${slug(category)}`} className={active === category ? 'active' : ''} aria-current={active === category ? 'location' : undefined} onClick={() => setActive(category)}>{category}</a>)}</nav></div>
        <div className="container menu-content">{filtered.length === 0 && <div className="empty-search"><Search size={30} /><h3>Nothing matches that search.</h3><p>Try another search or show sold-out items.</p></div>}{categories.map(category => { const items = filtered.filter(item => item.category === category); if (!items.length) return null; return <section className="menu-category" data-category={category} id={`category-${slug(category)}`} key={category}><div className="category-heading"><h3>{category}</h3><span>{`${items.length} items`}</span></div><div className="menu-grid">{items.map(item => <article className={`menu-item ${!item.inStock ? 'sold-out' : ''}`} key={item.id}>{item.image && <img className="menu-thumb" src={item.image} alt={item.name} loading="lazy" />}<div className="menu-item-copy"><h4>{item.name}{!item.inStock && <span className="sold-badge">Sold out</span>}</h4>{item.description && <p>{item.description}</p>}<span className="menu-price">{priceLabel(item)}</span></div><button className="add-button" aria-label={`Add ${item.name}`} disabled={!item.inStock} onClick={() => add(item)}><Plus size={19} /></button></article>)}</div></section>; })}</div>
      </section>
      <section className="how-to"><div className="container"><div><div className="eyebrow">ORDER ONLINE</div><h2>Order for pickup or delivery.</h2><p>Online ordering runs {orderingHoursLabel}. Pickup, delivery, group orders, and scheduled orders.</p></div><div className="order-steps">{[{ title: 'Browse', detail: 'Burgers, bowls, sandwiches, and more.', icon: <Utensils /> }, { title: 'Add to cart', detail: 'Build a preview, then finish on the ordering page.', icon: <ShoppingBag /> }, { title: 'Place your order', detail: 'Pickup, delivery, group, or scheduled.', icon: <CreditCard /> }].map((step, index) => <div className="order-step" key={step.title}><span className="step-number">0{index + 1}</span>{step.icon}<h3>{step.title}</h3><p>{step.detail}</p></div>)}</div></div></section>
      <section className="visit container" id="location"><div className="visit-info"><div className="eyebrow">MICHIGAN AVENUE · DEARBORN</div><h2>Visit Prime<br />Eatery</h2><div className="address-line"><MapPin size={21} /><p>{building}<br />{streetAddress}<br />{city}, {region} {postalCode}</p></div><a className="phone-link" href={phoneHref}><Phone size={18} />{phoneDisplay}</a><a className="button primary directions" href={directionsUrl} target="_blank" rel="noopener noreferrer">Get Directions <ArrowUpRight size={17} /></a><div className="hours-block" id="hours"><h3><Clock3 size={19} /> Weekly hours</h3><table><caption className="sr-only">Weekly opening hours in Eastern time</caption><tbody>{dayNames.map(day => <tr className={status?.day === day ? 'today' : ''} key={day}><th scope="row">{day}{status?.day === day && <span>TODAY</span>}</th><td>{weeklyHours[day].label}</td></tr>)}</tbody></table></div></div><div className="visit-side"><div className="visit-photos"><img src="/photos/storefront-day.jpg" alt="Daytime storefront of Prime Eatery on Michigan Avenue in Dearborn" loading="lazy" /><img src="/photos/storefront-night.jpg" alt="Night storefront of Prime Eatery on Michigan Avenue in Dearborn" loading="lazy" /></div><div className="map-wrap"><iframe title="Prime Eatery in Dearborn" src={mapEmbedUrl} loading="lazy" referrerPolicy="no-referrer-when-downgrade" /><div className="map-card"><MapPin /><div><strong>Visit Prime Eatery</strong><span>Michigan Ave · Dearborn</span></div><ArrowUpRight size={20} /></div></div></div></section>
      <section className="last-call container"><div><span className="eyebrow">ORDER WHEN YOU’RE READY.</span><h2>Big flavor. Prime quality.</h2></div>{onlineButton}</section>
    </main>
    <footer id="contact"><div className="container"><div className="footer-top"><a href="#" aria-label="Prime Eatery home"><Logo /></a><p>Burgers, bowls, and sandwiches.<br />Dearborn, Michigan.</p><div><strong>Visit Prime Eatery</strong><span>{building}, {streetAddress}, {city}, {region} {postalCode}</span><a href={phoneHref}>{phoneDisplay}</a><span>{hoursSummary}</span></div><div><strong>Order online</strong><a {...orderLinkProps}>Order online <ArrowUpRight size={14} /></a></div></div><a className="instagram-follow" href={instagramUrl} target="_blank" rel="noopener noreferrer"><Instagram size={20} aria-hidden="true" />Follow us</a><div className="footer-bottom"><span>© {new Date().getUTCFullYear()} Prime Eatery. All rights reserved.</span><span>Burgers & Sandwiches · Dearborn, MI</span></div></div></footer>
    {hydrated && <button className="floating-cart" aria-label={`View cart, ${count} items`} onClick={() => setCartOpen(true)}><ShoppingBag size={20} /><span>View cart</span><span className="floating-count">{count}</span>{count > 0 && <strong>{money(subtotal(cart))}{cart.some(line => line.item.price === null) ? ' + TBD' : ''}</strong>}</button>}
    <Dialog.Root open={cartOpen} onOpenChange={setCartOpen}><Dialog.Portal><Dialog.Overlay className="dialog-overlay" /><Dialog.Content className="cart-drawer"><div className="drawer-heading"><div><span className="eyebrow">YOUR ORDER</span><Dialog.Title>Your bag <span>({count})</span></Dialog.Title></div><Dialog.Close className="icon-button" aria-label="Close cart"><X /></Dialog.Close></div><Dialog.Description className="drawer-description">Preview only. Finish your order on the official ordering page.</Dialog.Description><div className="cart-lines">{cart.length === 0 ? <div className="empty-cart"><ShoppingBag size={45} /><h3>Your bag is empty.</h3><p>The menu is ready when you are.</p><Dialog.Close className="button primary">Explore the menu <ArrowRight size={18} /></Dialog.Close></div> : cart.map(line => <article className="cart-line" key={line.key}><div><h3>{line.item.name}</h3>{line.sauce && <p>Sauce: {line.sauce}</p>}<span>{priceLabel(line.item)}</span></div><div className="quantity"><button aria-label={`Decrease ${line.item.name}${line.sauce ? ` ${line.sauce}` : ''}`} onClick={() => setCart(prev => changeQuantity(prev, line.key, -1))}><Minus size={15} /></button><span>{line.quantity}</span><button aria-label={`Increase ${line.item.name}${line.sauce ? ` ${line.sauce}` : ''}`} onClick={() => setCart(prev => changeQuantity(prev, line.key, 1))}><Plus size={15} /></button></div></article>)}</div>{cart.length > 0 && <div className="cart-summary"><div><strong>Subtotal{cart.some(line => line.item.price === null) ? ' (priced items)' : ''}</strong><strong>{money(subtotal(cart))}</strong></div>{cart.some(line => line.item.price === null) && <p>Unpriced items are not included in this subtotal.</p>}<a className="button primary checkout" {...orderLinkProps}>Order online <ArrowUpRight size={18} /></a><p className="demo-note">Preview cart only. Items are not sent to the ordering page; choose them again there.</p></div>}</Dialog.Content></Dialog.Portal></Dialog.Root>
    <Dialog.Root open={wingItem !== null} onOpenChange={open => { if (!open) setWingItem(null); }}><Dialog.Portal><Dialog.Overlay className="dialog-overlay" /><Dialog.Content className="sauce-dialog"><Dialog.Close className="icon-button sauce-close" aria-label="Close sauce selector"><X /></Dialog.Close><span className="eyebrow">MAKE IT YOURS</span><Dialog.Title>{wingItem?.name ?? 'Add a sauce'}</Dialog.Title><Dialog.Description>Choose a sauce.</Dialog.Description><fieldset><legend>Choose a sauce</legend>{wingSauceOptions.map(option => <label key={option}><input type="radio" name="sauce" value={option} checked={sauce === option} onChange={() => setSauce(option)} />{option}</label>)}</fieldset><button className="button primary checkout" onClick={() => { if (wingItem) setCart(prev => addToCart(prev, wingItem, sauce)); setWingItem(null); setCartOpen(true); }}>Add to cart{wingItem ? ` · ${priceLabel(wingItem)}` : ''} <Plus size={17} /></button></Dialog.Content></Dialog.Portal></Dialog.Root>
  </>;
}
