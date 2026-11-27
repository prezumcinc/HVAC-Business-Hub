import { useState, type ReactNode } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ErrorBoundary } from '@/components/error-boundary';
import { Toaster } from '@/components/ui/toaster';
import { TooltipProvider } from '@/components/ui/tooltip';
import NotFound from '@/pages/not-found';
import heroImage from '@/assets/northstar-living-room.png';
import storyImage from '@/assets/northstar-home-detail.png';
import {
  ArrowDownRight,
  ArrowRight,
  BadgeCheck,
  Clock3,
  House,
  Mail,
  MapPin,
  Menu,
  Phone,
  Snowflake,
  Sun,
  Thermometer,
  Wrench,
  Waves,
  X,
} from 'lucide-react';
import {
  Link,
  Route,
  Switch,
  useLocation,
  Router as WouterRouter,
} from 'wouter';

const queryClient = new QueryClient();
const phoneNumber = '(555) 014-0187';
const phoneLink = 'tel:+15550140187';
const emailAddress = 'info@unitedmechanical.example';
const emailLink = `mailto:${emailAddress}`;

const navItems = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
];

function LighthouseMark({ size = 22 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 36 36"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M14 11h8l2 18H12l2-18Z" />
      <path d="M13 11h10l-1-4h-8l-1 4ZM16 7V4h4v3M18 17v5" />
      <path d="m13 12-6-3m16 3 6-3" />
      <path d="M5 32c2.4-1.5 4.6-1.5 7 0s4.6 1.5 7 0 4.6-1.5 7 0 4.6 1.5 7 0" />
    </svg>
  );
}

function TridentMark({ size = 28 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M16 5v23M8 7c0 6 3 9 8 9s8-3 8-9M8 7l4-4m12 4-4-4M11 24l5 4 5-4" />
    </svg>
  );
}

function Brand() {
  return (
    <Link href="/" className="brand" aria-label="United Mechanical Contractors home" data-testid="link-brand-home">
      <span className="brand-mark"><LighthouseMark /></span>
      <span>
        <span className="brand-name">United Mechanical Contractors</span>
        <span className="brand-sub">Coastal comfort, made simple</span>
      </span>
    </Link>
  );
}

function Header() {
  const [location] = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  const links = navItems.map((item) => (
    <Link
      key={item.href}
      href={item.href}
      className="nav-link"
      aria-current={location === item.href ? 'page' : undefined}
      data-testid={`link-nav-${item.label.toLowerCase()}`}
      onClick={() => setMenuOpen(false)}
    >
      {item.label}
    </Link>
  ));

  return (
    <header className="site-header">
      <div className="container-wide header-inner">
        <Brand />
        <nav className="nav-links" aria-label="Main navigation">{links}</nav>
        <a className="header-call" href={phoneLink} data-testid="link-header-phone">
          <Phone size={17} className="header-call-icon" aria-hidden="true" />
          <span>{phoneNumber}</span>
        </a>
        <button
          type="button"
          className="mobile-menu-button"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen((open) => !open)}
          data-testid="button-mobile-menu"
        >
          {menuOpen ? <X size={23} /> : <Menu size={23} />}
        </button>
      </div>
      {menuOpen && (
        <nav id="mobile-navigation" className="mobile-nav" aria-label="Mobile navigation">
          {links}
          <a className="button-primary" href={phoneLink} onClick={() => setMenuOpen(false)} data-testid="link-mobile-call">
            <Phone size={16} /> Call {phoneNumber}
          </a>
        </nav>
      )}
    </header>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="container-wide">
        <div className="footer-top">
          <div className="footer-about">
            <Brand />
            <p>Thoughtful heating and air conditioning help for the place you call home.</p>
          </div>
          <div className="footer-col">
            <h3>Find your way</h3>
            <Link href="/" data-testid="link-footer-home">Home</Link>
            <Link href="/about" data-testid="link-footer-about">About United Mechanical</Link>
            <Link href="/contact" data-testid="link-footer-contact">Contact</Link>
          </div>
          <div className="footer-col">
            <h3>Get in touch</h3>
            <a href={phoneLink} data-testid="link-footer-phone">{phoneNumber}</a>
            <a href={emailLink} data-testid="link-footer-email">{emailAddress}</a>
            <span>[Your City] &amp; nearby communities</span>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} United Mechanical Contractors</p>
          <p className="footer-placeholder">Sample contact details shown — replace before publishing.</p>
        </div>
      </div>
    </footer>
  );
}

function Shell({ children }: { children: ReactNode }) {
  return (
    <div className="site-shell">
      <div className="notice-bar" data-testid="text-sample-notice">
        <strong>Sample website:</strong> phone, email, and service area are placeholders to replace before publishing.
      </div>
      <Header />
      {children}
      <Footer />
    </div>
  );
}

function CallToAction() {
  return (
    <section className="contact-banner" aria-labelledby="banner-heading">
      <div className="container-wide banner-inner">
        <div className="banner-copy">
          <span className="eyebrow">A comfortable next step</span>
          <h2 id="banner-heading">A question about your home comfort?</h2>
        </div>
        <Link href="/contact" className="button-primary banner-cta" data-testid="link-banner-contact">
          Let’s talk <ArrowRight size={17} />
        </Link>
      </div>
    </section>
  );
}

const services = [
  {
    name: 'Heating',
    description: 'Help with home heating systems, from a seasonal check to troubleshooting an issue.',
    icon: Sun,
  },
  {
    name: 'Air conditioning',
    description: 'Cooling service and practical guidance to keep your home feeling more comfortable.',
    icon: Snowflake,
  },
  {
    name: 'Maintenance',
    description: 'Routine care for heating and cooling equipment, with clear explanations along the way.',
    icon: Wrench,
  },
  {
    name: 'System advice',
    description: 'A friendly conversation about your options when it is time to consider a new system.',
    icon: Thermometer,
  },
];

function Home() {
  return (
    <main>
      <section className="hero">
        <div className="container-wide hero-grid">
          <div className="hero-copy">
            <span className="eyebrow">Your home, feeling right</span>
            <h1 className="display">Comfort that feels <em>closer.</em></h1>
            <p className="hero-intro">
              Heating and cooling help from a local team that keeps things clear, considerate, and centered on your home.
            </p>
            <div className="hero-actions">
              <Link href="/contact" className="button-primary" data-testid="link-hero-contact">
                Get in touch <ArrowRight size={17} />
              </Link>
              <a href={phoneLink} className="button-outline" data-testid="link-hero-phone">
                <Phone size={16} /> {phoneNumber}
              </a>
            </div>
            <div className="hero-note">
              <span className="hero-note-mark"><MapPin size={15} /></span>
              Serving [Your City] and nearby communities
            </div>
          </div>
          <div className="hero-visual" aria-label="A light-filled, comfortable home interior">
            <div className="hero-photo" style={{ backgroundImage: `url("${heroImage}")` }} role="img" aria-label="Warm, sunlit contemporary home interior" data-testid="img-home-hero" />
            <div className="hero-stamp" aria-label="Virginia Beach coastal inspiration">
              <TridentMark size={31} />
              <b>Comfort by the coast</b>
              <small>Virginia Beach inspired</small>
            </div>
            <ArrowDownRight className="hero-scribble" strokeWidth={1.3} aria-hidden="true" />
          </div>
        </div>
      </section>

      <section className="service-strip" aria-label="What you can expect">
        <div className="container-wide strip-inner">
          <div className="strip-lead">Good service starts with listening.</div>
          <div className="strip-item"><BadgeCheck size={22} /> Straightforward answers</div>
          <div className="strip-item"><Clock3 size={22} /> Clear next steps</div>
          <div className="strip-item"><House size={22} /> Respect for your home</div>
        </div>
      </section>

      <section className="section" aria-labelledby="services-heading">
        <div className="container-wide">
          <div className="section-heading">
            <div>
              <span className="eyebrow">The help you need</span>
              <h2 className="display" id="services-heading">For every season at home.</h2>
            </div>
            <p>From an odd sound to a system that needs attention, we make it easier to know where to start.</p>
          </div>
          <div className="service-grid">
            {services.map(({ name, description, icon: Icon }, index) => (
              <article className="service-card" key={name} data-testid={`card-service-${index + 1}`}>
                <span className="service-number">0{index + 1}</span>
                <Icon className="service-icon" size={27} strokeWidth={1.6} aria-hidden="true" />
                <h3>{name}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 12 }} aria-labelledby="story-heading">
        <div className="container-wide split-section">
          <div className="story-image" style={{ backgroundImage: `url("${storyImage}")` }} role="img" aria-label="Comfortable, thoughtfully cared-for living space" data-testid="img-home-story">
            <div className="story-image-label">The little details make a difference.</div>
          </div>
          <div className="story-copy">
            <span className="eyebrow">A neighborly approach</span>
            <h2 className="display" id="story-heading">Your home deserves a thoughtful visit.</h2>
            <p>
              HVAC can feel complicated. We believe getting help should feel more human: listen first, explain what we find, and talk through the options without the pressure.
            </p>
            <Link href="/about" className="text-link" data-testid="link-home-about">
              Get to know United Mechanical <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      <section className="values-band">
        <div className="container-wide">
          <div className="values-head">
            <span className="eyebrow">Virginia Beach in the details</span>
            <h2 className="display">A steady light. An ocean spirit.</h2>
          </div>
          <div className="values-grid">
            <article className="value-item" data-testid="value-listening">
              <span className="value-symbol"><LighthouseMark size={25} /></span><h3>Cape Henry Lighthouse</h3>
              <p>A coastal beacon inspires clear guidance when it is time to consider your home comfort options.</p>
            </article>
            <article className="value-item" data-testid="value-clarity">
              <span className="value-symbol"><Waves size={25} strokeWidth={1.7} /></span><h3>Atlantic shoreline</h3>
              <p>Layered wave shapes and sea-glass colors bring the familiar rhythm of the coast into the design.</p>
            </article>
            <article className="value-item" data-testid="value-care">
              <span className="value-symbol"><TridentMark size={25} /></span><h3>Neptune’s trident</h3>
              <p>A small trident detail nods to the oceanfront’s unmistakable coastal icon.</p>
            </article>
          </div>
        </div>
      </section>
      <CallToAction />
    </main>
  );
}

function About() {
  return (
    <main>
      <section className="page-hero">
        <div className="container-wide">
          <span className="eyebrow">About United Mechanical</span>
          <h1 className="display">Here to make home feel more like home.</h1>
          <p>Heating and cooling are part of everyday comfort. We’re here to make getting help feel a little more straightforward.</p>
        </div>
      </section>
      <section className="about-intro">
        <div className="container-wide split-section">
          <div className="story-image" style={{ backgroundImage: `url("${storyImage}")` }} role="img" aria-label="A calm, welcoming home interior" data-testid="img-about-home">
            <div className="story-image-label">Comfort starts at home.</div>
          </div>
          <div className="about-text">
            <span className="eyebrow">What we do</span>
            <h2 className="display">Care for the systems that care for your home.</h2>
            <p>
              United Mechanical Contractors helps homeowners with heating and air conditioning service, routine maintenance, and conversations about system options.
            </p>
            <p>
              Our approach is simple: understand what is going on, share what we find in everyday language, and help you consider a sensible next step. No jargon required.
            </p>
            <div className="about-mark">A clear, considerate approach to home comfort</div>
          </div>
        </div>
      </section>
      <section className="approach-section">
        <div className="container-wide approach-row">
          <div className="approach-title">
            <span className="eyebrow">How we approach service</span>
            <h2 className="display">A little more care at every step.</h2>
          </div>
          <div className="approach-list">
            <article className="approach-step" data-testid="approach-step-1">
              <span>01</span><div><h3>We hear you out.</h3><p>We start with your questions and what you have noticed at home.</p></div>
            </article>
            <article className="approach-step" data-testid="approach-step-2">
              <span>02</span><div><h3>We explain what we see.</h3><p>We share the relevant details in plain language, so the situation makes sense.</p></div>
            </article>
            <article className="approach-step" data-testid="approach-step-3">
              <span>03</span><div><h3>We talk through what’s next.</h3><p>We help you understand possible next steps and leave room for your questions.</p></div>
            </article>
          </div>
        </div>
      </section>
      <CallToAction />
    </main>
  );
}

function Contact() {
  return (
    <main>
      <section className="page-hero">
        <div className="container-wide">
          <span className="eyebrow">Contact United Mechanical</span>
          <h1 className="display">Let’s make the next step simple.</h1>
          <p>Have a question or need help with your heating or cooling? Reach out by phone or email and tell us a little about what’s going on.</p>
        </div>
      </section>
      <section className="container-wide contact-layout">
        <div className="contact-details">
          <span className="eyebrow">We’re easy to reach</span>
          <h2 className="display">Start with a conversation.</h2>
          <p>Share what you need help with and we’ll take it from there. Phone and email below are sample contact details.</p>
          <div className="contact-methods">
            <div className="contact-method" data-testid="contact-phone">
              <Phone size={21} className="contact-method-icon" aria-hidden="true" />
              <div><small>Call us</small><a href={phoneLink} data-testid="link-contact-phone">{phoneNumber}</a></div>
            </div>
            <div className="contact-method" data-testid="contact-email">
              <Mail size={21} className="contact-method-icon" aria-hidden="true" />
              <div><small>Email us</small><a href={emailLink} data-testid="link-contact-email">{emailAddress}</a></div>
            </div>
            <div className="contact-method" data-testid="contact-area">
              <MapPin size={21} className="contact-method-icon" aria-hidden="true" />
              <div><small>Service area</small><strong>[Your City] and nearby communities</strong></div>
            </div>
          </div>
          <div className="placeholder-warning" role="note" data-testid="text-contact-placeholder">
            These are sample placeholders. Replace the phone, email, and service area with current business details before publishing.
          </div>
        </div>
        <aside className="service-area-card" aria-labelledby="area-heading">
          <div className="map-art" role="img" aria-label="Illustrated local service area map" data-testid="img-service-area-map" />
          <span className="eyebrow">Close to home</span>
          <h2 id="area-heading">Local comfort, nearby.</h2>
          <p>United Mechanical Contractors serves [Your City] and nearby communities. Get in touch to ask whether your home is in the service area.</p>
          <div className="area-chips" aria-label="Service area">
            <span className="area-chip">[Your City]</span>
            <span className="area-chip">Nearby communities</span>
            <span className="area-chip">Your neighborhood</span>
          </div>
          <Link href="/about" className="text-link" data-testid="link-contact-about">
            How we work <ArrowRight size={17} />
          </Link>
        </aside>
      </section>
    </main>
  );
}

function RouteContent() {
  return (
    <RoutedErrorBoundary>
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/about" component={About} />
        <Route path="/contact" component={Contact} />
        <Route component={NotFound} />
      </Switch>
    </RoutedErrorBoundary>
  );
}

function RoutedErrorBoundary({ children }: { children: ReactNode }) {
  const [location] = useLocation();
  return <ErrorBoundary resetKey={location}>{children}</ErrorBoundary>;
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, '')}>
          <Shell><RouteContent /></Shell>
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
