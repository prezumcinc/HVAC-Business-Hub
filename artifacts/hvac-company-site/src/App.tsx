import { useState, type ReactNode } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ErrorBoundary } from '@/components/error-boundary';
import { Toaster } from '@/components/ui/toaster';
import { TooltipProvider } from '@/components/ui/tooltip';
import NotFound from '@/pages/not-found';
import commercialImage from '@/assets/united-mechanical-commercial-hvac.jpg';
import {
  ArrowDownRight,
  ArrowRight,
  BadgeCheck,
  Clock3,
  Building2,
  Cog,
  Mail,
  MapPin,
  Menu,
  Phone,
  Snowflake,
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
const businessName = 'United Mechanical Contractors';
const brandName = 'United Mechanical Contractors Inc.';
const phoneNumber = '+1 (757) 468-6646';
const phoneLink = 'tel:+17574686646';
const emailAddress = 'prezumicinc@cox.net';
const emailLink = `mailto:${emailAddress}`;
const serviceArea = 'Southeast Virginia';
const businessAddress =
  '4940 Rutherford Rd. Suite 207, Virginia Beach, VA 23455';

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
    <Link href="/" className="brand" aria-label={`${brandName} home`} data-testid="link-brand-home">
      <span className="brand-mark"><LighthouseMark /></span>
      <span>
        <span className="brand-name">{brandName}</span>
        <span className="brand-sub">Residential &amp; Commercial HVAC - {serviceArea}</span>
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
        <div className="header-actions">
          <a className="header-email" href={emailLink} aria-label={`Email ${businessName}`} data-testid="link-header-email">
            <Mail size={17} className="header-call-icon" aria-hidden="true" />
            <span>{emailAddress}</span>
          </a>
          <a className="header-call" href={phoneLink} aria-label={`Call ${businessName} at ${phoneNumber}`} data-testid="link-header-phone">
            <Phone size={17} className="header-call-icon" aria-hidden="true" />
            <span>{phoneNumber}</span>
          </a>
        </div>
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
          <a className="button-outline mobile-email" href={emailLink} onClick={() => setMenuOpen(false)} data-testid="link-mobile-email">
            <Mail size={16} /> Email us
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
            <p>Commercial HVAC and mechanical contracting for businesses, facilities, and project teams.</p>
          </div>
          <div className="footer-col">
            <h3>Find your way</h3>
            <Link href="/" data-testid="link-footer-home">Home</Link>
            <Link href="/about" data-testid="link-footer-about">About {businessName}</Link>
            <Link href="/contact" data-testid="link-footer-contact">Contact</Link>
          </div>
          <div className="footer-col">
            <h3>Get in touch</h3>
            <a href={phoneLink} data-testid="link-footer-phone">{phoneNumber}</a>
            <a href={emailLink} data-testid="link-footer-email">{emailAddress}</a>
            <span>{businessAddress}</span>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} {businessName}</p>
        </div>
      </div>
    </footer>
  );
}

function Shell({ children }: { children: ReactNode }) {
  return (
    <div className="site-shell">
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
          <span className="eyebrow">Project support</span>
          <h2 id="banner-heading">Planning a project or need mechanical support?</h2>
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
    name: 'Residential & Commercial HVAC',
    description: 'Heating and cooling service for residences, offices, retail spaces, and other commercial facilities.',
    icon: Building2,
  },
  {
    name: 'Mechanical contracting',
    description: 'Mechanical installation and project support shaped around the building and its scope.',
    icon: Cog,
  },
  {
    name: 'Preventive maintenance',
    description: 'Planned equipment care to support reliable day-to-day building operations.',
    icon: Wrench,
  },
  {
    name: 'System upgrades',
    description: 'Practical conversations about replacements, improvements, and changing facility needs.',
    icon: Snowflake,
  },
];

function Home() {
  return (
    <main>
      <section className="hero">
        <div className="container-wide hero-grid">
          <div className="hero-copy">
            <span className="eyebrow">Residential &amp; Commercial HVAC &amp; mechanical contracting</span>
            <h1 className="display">United Mechanical Contractors Inc.</h1>
            <p className="hero-intro">
              HVAC and mechanical support for residential, businesses, and facilities.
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
              Serving {serviceArea}
            </div>
          </div>
          <div className="hero-visual" aria-label="Commercial building mechanical systems">
            <div className="hero-photo" style={{ backgroundImage: `url("${commercialImage}")` }} role="img" aria-label="Commercial HVAC equipment and organized mechanical systems" data-testid="img-commercial-hero" />
            <div className="hero-stamp" aria-label="Virginia Beach coastal inspiration">
              <TridentMark size={31} />
              <b>Built for business</b>
              <small>{businessName}</small>
            </div>
            <ArrowDownRight className="hero-scribble" strokeWidth={1.3} aria-hidden="true" />
          </div>
        </div>
      </section>

      <section className="service-strip" aria-label="What you can expect">
        <div className="container-wide strip-inner">
          <div className="strip-lead">Reliable systems keep business moving.</div>
          <div className="strip-item"><BadgeCheck size={22} /> Clear project communication</div>
          <div className="strip-item"><Clock3 size={22} /> Practical next steps</div>
          <div className="strip-item"><Building2 size={22} /> Commercial focus</div>
        </div>
      </section>

      <section className="section" aria-labelledby="services-heading">
        <div className="container-wide">
          <div className="section-heading">
            <div>
              <span className="eyebrow">Mechanical services</span>
              <h2 className="display" id="services-heading">Support for the systems that you depend on.</h2>
            </div>
            <p>From HVAC service to mechanical project needs, start with a straightforward conversation about your building.</p>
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
          <div className="story-image" style={{ backgroundImage: `url("${commercialImage}")` }} role="img" aria-label="Commercial HVAC equipment in a building mechanical room" data-testid="img-commercial-story">
            <div className="story-image-label">Mechanical systems, built around the building.</div>
          </div>
          <div className="story-copy">
            <span className="eyebrow">A practical partner</span>
            <h2 className="display" id="story-heading">A clear plan for complex building systems.</h2>
            <p>
              Commercial mechanical work depends on good coordination. We focus on understanding the facility, communicating the scope, and helping clients make informed decisions about their HVAC systems.
            </p>
            <Link href="/about" className="text-link" data-testid="link-home-about">
              Get to know {businessName} <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      <section className="values-band">
        <div className="container-wide">
          <div className="values-head">
            <span className="eyebrow">Virginia Beach in the details</span>
          <h2 className="display">Local character. Commercial purpose.</h2>
          </div>
          <div className="values-grid">
            <article className="value-item" data-testid="value-listening">
              <span className="value-symbol"><LighthouseMark size={25} /></span><h3>Cape Henry Lighthouse</h3>
              <p>Cape Henry Lighthouse represents a steady, dependable presence—an influence on the site’s clear, confident tone.</p>
            </article>
            <article className="value-item" data-testid="value-clarity">
              <span className="value-symbol"><Waves size={25} strokeWidth={1.7} /></span><h3>Atlantic shoreline</h3>
              <p>Atlantic wave lines and sea-glass colors bring Virginia Beach’s shoreline into the visual identity.</p>
            </article>
            <article className="value-item" data-testid="value-care">
              <span className="value-symbol"><TridentMark size={25} /></span><h3>Neptune’s trident</h3>
              <p>A restrained trident detail nods to the oceanfront while keeping the overall look professional.</p>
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
          <span className="eyebrow">About {businessName}</span>
          <h1 className="display">Commercial HVAC, approached with clarity.</h1>
          <p>Since 1998, United Mechanical Contractors has supported residents, businesses, and commercial facilities with HVAC and mechanical contracting services across southeastern Virginia.</p>
        </div>
      </section>
      <section className="about-intro">
        <div className="container-wide split-section">
          <div className="story-image" style={{ backgroundImage: `url("${commercialImage}")` }} role="img" aria-label="Commercial HVAC equipment and mechanical piping" data-testid="img-about-commercial">
            <div className="story-image-label">Built around commercial needs.</div>
          </div>
          <div className="about-text">
            <span className="eyebrow">What we do</span>
            <h2 className="display">Mechanical work for the places where business happens.</h2>
            <p>
              {businessName} is focused on commercial HVAC and mechanical work. We work with business owners, facility teams, and project partners on the systems that keep commercial spaces operating.
            </p>
            <p>
              Every building and project has its own requirements. We start by understanding the needs, communicating clearly, and discussing practical next steps for the work.
            </p>
            <div className="about-mark">Commercial mechanical contracting, with clear communication</div>
          </div>
        </div>
      </section>
      <section className="approach-section">
        <div className="container-wide approach-row">
          <div className="approach-title">
            <span className="eyebrow">How we approach the work</span>
            <h2 className="display">A clear process from scope to next steps.</h2>
          </div>
          <div className="approach-list">
            <article className="approach-step" data-testid="approach-step-1">
              <span>01</span><div><h3>We understand the facility.</h3><p>We learn about the building, equipment, operating needs, and project goals.</p></div>
            </article>
            <article className="approach-step" data-testid="approach-step-2">
              <span>02</span><div><h3>We define the work.</h3><p>We discuss the mechanical requirements, scope, and relevant considerations.</p></div>
            </article>
            <article className="approach-step" data-testid="approach-step-3">
              <span>03</span><div><h3>We keep communication clear.</h3><p>We talk through next steps and coordinate with the people involved in the project.</p></div>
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
          <span className="eyebrow">Contact {businessName}</span>
          <h1 className="display">Let’s talk about your facility or project.</h1>
          <p>Contact United Mechanical Contractors about commercial HVAC service, mechanical work, or an upcoming project.</p>
        </div>
      </section>
      <section className="container-wide contact-layout">
        <div className="contact-details">
          <span className="eyebrow">We’re easy to reach</span>
          <h2 className="display">Start with a conversation.</h2>
          <p>Tell us about your building, equipment, or project. Reach us by phone or email.</p>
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
              <div><small>Service area</small><strong>{serviceArea}</strong></div>
            </div>
          </div>
        </div>
        <aside className="service-area-card" aria-labelledby="area-heading">
          <div className="systems-art" role="img" aria-label="Abstract commercial mechanical system illustration" data-testid="img-commercial-systems" />
          <span className="eyebrow">Commercial mechanical support</span>
          <h2 id="area-heading">Built for business environments.</h2>
          <p>We support commercial HVAC needs across {serviceArea} for the people responsible for buildings, operations, and projects.</p>
          <div className="area-chips" aria-label="Commercial clients">
            <span className="area-chip">Business owners</span>
            <span className="area-chip">Facility teams</span>
            <span className="area-chip">Project partners</span>
          </div>
          <Link href="/about" className="text-link" data-testid="link-contact-about">
            About our approach <ArrowRight size={17} />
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
