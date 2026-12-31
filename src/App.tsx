import { useEffect, useState } from 'react'
import {
  ArrowRight,
  ArrowUpRight,
  Menu,
  X,
  Cloud,
  BrainCircuit,
  Code2,
  ShieldCheck,
  Gauge,
  Workflow,
  Layers3,
  Sparkles,
  Target,
  Compass,
  Lightbulb,
  Network,
  Cpu,
  Database,
  Activity,
  CheckCircle2,
  Globe2,
  Mail,
} from 'lucide-react'

import {
  NavLink,
  Routes,
  Route,
  Link,
  useLocation,
} from 'react-router-dom'

const emailAddress = 'hello@averenne.com'

const products = [
  {
    number: '01',
    name: 'Averenne Engineering Intelligence',
    category: 'CLOUD & DEVOPS INTELLIGENCE',
    description:
      'An engineering intelligence platform designed to help cloud and DevOps teams understand, monitor and improve their engineering environments.',
    icon: BrainCircuit,
    path: '/products/engineering-intelligence',
    status: 'Flagship product',
  },
]

const values = [
  {
    icon: Lightbulb,
    title: 'Innovation',
    description:
      'We explore new possibilities and turn promising ideas into useful technology.',
  },
  {
    icon: ShieldCheck,
    title: 'Trust',
    description:
      'We value security, transparency and reliability in everything we build.',
  },
  {
    icon: Target,
    title: 'Excellence',
    description:
      'We approach engineering with discipline, quality and attention to detail.',
  },
  {
    icon: Compass,
    title: 'Independence',
    description:
      'We build with a long-term perspective, curiosity and the freedom to innovate.',
  },
]

const solutions = [
  {
    icon: Gauge,
    title: 'Engineering Operations',
    description:
      'Improve operational visibility, engineering workflows and infrastructure efficiency.',
  },
  {
    icon: Network,
    title: 'Cloud Transformation',
    description:
      'Design and evolve cloud environments with scalable, automated engineering practices.',
  },
  {
    icon: Cpu,
    title: 'Intelligent Workflows',
    description:
      'Bring automation and AI capabilities into business and technology processes.',
  },
  {
    icon: Database,
    title: 'Data & Platform Systems',
    description:
      'Develop dependable foundations for data-driven applications and digital products.',
  },
]

function Brand() {
  return (
    <Link to="/" className="brand" aria-label="Averenne home">
      <span className="brand-symbol">A</span>
      <span className="brand-name">AVERENNE</span>
    </Link>
  )
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false)

  const links = [
    { label: 'Home', path: '/' },
    { label: 'Products', path: '/products' },
    { label: 'Solutions', path: '/solutions' },
    { label: 'About', path: '/about' },
    { label: 'Contact', path: '/contact' },
  ]

  return (
    <header className="site-header">
      <div className="nav-container">
        <Brand />

        <nav className={`desktop-nav ${menuOpen ? 'mobile-open' : ''}`}>
          {links.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              end={link.path === '/'}
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </NavLink>
          ))}

          <Link
            to="/contact"
            className="nav-cta"
            onClick={() => setMenuOpen(false)}
          >
            Let's talk <ArrowUpRight size={16} />
          </Link>
        </nav>

        <button
          className="mobile-menu-button"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  )
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-company">
          <Brand />
          <p className="footer-description">
            Building intelligent technology for a smarter digital future.
          </p>
          <span className="footer-tagline">Think intelligently. Engineer boldly.</span>
        </div>

        <div className="footer-links">
          <div>
            <h4>Company</h4>
            <Link to="/about">About us</Link>
            <Link to="/solutions">Solutions</Link>
            <Link to="/contact">Contact</Link>
          </div>

          <div>
            <h4>Explore</h4>
            <Link to="/products">Products</Link>
            <Link to="/products/engineering-intelligence">
              Engineering Intelligence
            </Link>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} Averenne. All rights reserved.</span>
        <span>Building intelligent technology.</span>
      </div>
    </footer>
  )
}

function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string
  title: string
  description?: string
}) {
  return (
    <div className="section-heading">
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  )
}

function CTASection() {
  return (
    <section className="cta-section">
      <div className="cta-content">
        <span className="eyebrow">LET'S BUILD WHAT'S NEXT</span>
        <h2>Have an idea worth engineering?</h2>
        <p>
          We are interested in meaningful technology, ambitious ideas and
          opportunities to create something useful.
        </p>
        <Link to="/contact" className="primary-button">
          Connect with Averenne <ArrowRight size={18} />
        </Link>
      </div>
    </section>
  )
}

function HomePage() {
  return (
    <main className="reference-home">

      <section className="reference-hero">
        <div className="reference-hero-inner">

          <div className="reference-hero-copy">
            <span className="reference-eyebrow">
              <span className="reference-eyebrow-dot" />
              CLOUD ENGINEERING · AI · SOFTWARE
            </span>

            <h1>
              Building <span>intelligent</span> technology for modern businesses.
            </h1>

            <p>
              We engineer intelligent products and digital solutions
              across cloud infrastructure, artificial intelligence
              and software.
            </p>

            <div className="reference-actions">
              <Link to="/products" className="reference-primary-button">
                Explore our products <ArrowRight size={17} />
              </Link>

              <Link to="/solutions" className="reference-secondary-button">
                Explore solutions <ArrowUpRight size={17} />
              </Link>
            </div>

            <div className="reference-proof">
              <span className="reference-proof-dot" />
              Engineering technology for meaningful progress
            </div>
          </div>

          <div className="reference-dashboard">
            <div className="reference-dashboard-top">
              <span>
                <i />
                averenne.engineering
              </span>
              <span>PLATFORM OVERVIEW</span>
            </div>

            <div className="reference-dashboard-heading">
              <div>
                <span>ENGINEERING INTELLIGENCE</span>
                <h2>Technology ecosystem</h2>
              </div>
              <Activity size={21} />
            </div>

            <div className="reference-module-grid">
              <div className="reference-module">
                <Cloud />
                <span>Cloud infrastructure</span>
                <strong>Cloud engineering</strong>
                <div className="reference-progress"><i style={{width:"83%"}} /></div>
              </div>

              <div className="reference-module">
                <BrainCircuit />
                <span>Intelligent systems</span>
                <strong>Artificial intelligence</strong>
                <div className="reference-progress"><i style={{width:"76%"}} /></div>
              </div>

              <div className="reference-module">
                <Workflow />
                <span>Engineering workflows</span>
                <strong>Automation</strong>
                <div className="reference-progress"><i style={{width:"88%"}} /></div>
              </div>

              <div className="reference-module">
                <ShieldCheck />
                <span>Platform foundations</span>
                <strong>Reliability</strong>
                <div className="reference-progress"><i style={{width:"79%"}} /></div>
              </div>

              <div className="reference-module">
                <Activity />
                <span>Operational signals</span>
                <strong>Observability</strong>
                <div className="reference-progress"><i style={{width:"86%"}} /></div>
              </div>

              <div className="reference-module">
                <Code2 />
                <span>Digital products</span>
                <strong>Software engineering</strong>
                <div className="reference-progress"><i style={{width:"91%"}} /></div>
              </div>
            </div>

            <div className="reference-dashboard-status">
              <span>Engineering platform capabilities</span>
              <span><i /> Built with purpose</span>
            </div>
          </div>

        </div>

        <div className="reference-hero-bottom">
          <span>01 — CLOUD ENGINEERING</span>
          <span>02 — ARTIFICIAL INTELLIGENCE</span>
          <span>03 — SOFTWARE INTELLIGENCE</span>
        </div>
      </section>

      <section className="reference-capabilities">
        <div className="reference-capabilities-inner">
          <div className="reference-section-intro">
            <span className="reference-section-eyebrow">CORE CAPABILITIES</span>
            <h2>Engineering disciplines, delivered as a connected practice.</h2>
            <p>
              A focused set of technology capabilities spanning
              infrastructure, intelligence and digital products.
            </p>
          </div>

          <div className="reference-capability-grid">
            <article className="reference-capability-card">
              <div className="reference-capability-icon"><Cloud /></div>
              <span>01 / INFRASTRUCTURE</span>
              <h3>Cloud engineering</h3>
              <p>
                Cloud architecture, infrastructure automation
                and dependable engineering foundations.
              </p>
              <Link to="/solutions">Explore capability <ArrowUpRight size={15} /></Link>
            </article>

            <article className="reference-capability-card">
              <div className="reference-capability-icon"><BrainCircuit /></div>
              <span>02 / INTELLIGENCE</span>
              <h3>Artificial intelligence</h3>
              <p>
                Intelligent systems and practical AI applications
                designed to solve real-world challenges.
              </p>
              <Link to="/solutions">Explore capability <ArrowUpRight size={15} /></Link>
            </article>

            <article className="reference-capability-card">
              <div className="reference-capability-icon"><Code2 /></div>
              <span>03 / DIGITAL PRODUCTS</span>
              <h3>Software engineering</h3>
              <p>
                Thoughtful software products and platforms
                built around usability, quality and reliability.
              </p>
              <Link to="/products">Explore products <ArrowUpRight size={15} /></Link>
            </article>
          </div>
        </div>
      </section>

      <section className="reference-product-strip">
        <div>
          <span className="reference-section-eyebrow">OUR FLAGSHIP PRODUCT</span>
          <h2>Introducing Averenne Engineering Intelligence.</h2>
          <p>
            Bringing greater clarity to cloud and DevOps engineering
            environments through intelligent engineering insights.
          </p>
        </div>
        <Link to="/products/engineering-intelligence" className="reference-primary-button">
          Discover the platform <ArrowRight size={17} />
        </Link>
      </section>

      <CTASection />
    </main>
  )
}

function ProductsPage() {
  return (
    <main>
      <section className="page-hero">
        <span className="eyebrow">OUR PRODUCTS</span>
        <h1>Technology with a purpose.</h1>
        <p>
          We build intelligent digital products designed to solve meaningful
          problems and create better ways of working.
        </p>
      </section>

      <section className="product-list-section section-padding">
        {products.map((product) => {
          const Icon = product.icon
          return (
            <article className="product-feature-card" key={product.name}>
              <div className="product-feature-copy">
                <span className="eyebrow">{product.category}</span>
                <span className="product-status">{product.status}</span>
                <h2>{product.name}</h2>
                <p>{product.description}</p>
                <Link to={product.path} className="primary-button">
                  Explore product <ArrowRight size={18} />
                </Link>
              </div>
              <div className="product-feature-art">
                <div className="product-art-circle">
                  <Icon size={76} strokeWidth={1.1} />
                </div>
                <span>ENGINEERING / INTELLIGENCE</span>
              </div>
            </article>
          )
        })}

        <div className="future-products">
          <Sparkles size={24} />
          <h3>More intelligent products are on the horizon.</h3>
          <p>
            Averenne is building a broader technology portfolio. New products
            and capabilities will be introduced as they develop.
          </p>
        </div>
      </section>

      <CTASection />
    </main>
  )
}

function EngineeringIntelligencePage() {
  const features = [
    {
      icon: Activity,
      title: 'Operational visibility',
      description:
        'Bring useful engineering signals together to better understand your environment.',
    },
    {
      icon: Cloud,
      title: 'Cloud awareness',
      description:
        'Build a clearer view of cloud infrastructure and its operational context.',
    },
    {
      icon: BrainCircuit,
      title: 'Engineering intelligence',
      description:
        'Turn engineering information into insights that support better decisions.',
    },
    {
      icon: ShieldCheck,
      title: 'Reliability mindset',
      description:
        'Designed around dependable engineering practices, security and resilience.',
    },
  ]

  return (
    <main>
      <section className="product-hero">
        <span className="eyebrow">AVERENNE / FLAGSHIP PRODUCT</span>
        <h1>
          Engineering intelligence.
          <span> Clarity for complex environments.</span>
        </h1>
        <p>
          An engineering intelligence platform for cloud and DevOps teams,
          designed to make infrastructure and engineering operations easier
          to understand.
        </p>
        <div className="hero-actions">
          <Link to="/contact" className="primary-button">
            Discuss the product <ArrowRight size={18} />
          </Link>
          <Link to="/products" className="text-button">
            All products <ArrowUpRight size={17} />
          </Link>
        </div>
      </section>

      <section className="product-overview section-padding">
        <div>
          <span className="eyebrow">THE PRODUCT</span>
          <h2>Better visibility. More informed engineering.</h2>
        </div>
        <div>
          <p>
            Modern engineering environments generate significant amounts of
            operational information. Understanding that information and
            translating it into useful action can be challenging.
          </p>
          <p>
            Averenne Engineering Intelligence is being developed to help
            engineering teams gain a more coherent understanding of their
            cloud and DevOps environments.
          </p>
        </div>
      </section>

      <section className="product-capabilities section-padding">
        <SectionHeading
          eyebrow="PRODUCT CAPABILITIES"
          title="Designed around engineering needs."
          description="A product direction grounded in practical cloud and platform engineering challenges."
        />

        <div className="product-capability-grid">
          {features.map((feature) => {
            const Icon = feature.icon
            return (
              <article className="product-capability-card" key={feature.title}>
                <Icon size={27} />
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </article>
            )
          })}
        </div>
      </section>

      <section className="product-note-section section-padding">
        <div className="product-note">
          <Layers3 size={30} />
          <span className="eyebrow">OUR ENGINEERING APPROACH</span>
          <h2>Built with reliability at its core.</h2>
          <p>
            The platform is being developed with attention to security,
            tenant isolation, maintainability and production readiness.
          </p>
        </div>
      </section>

      <CTASection />
    </main>
  )
}

function SolutionsPage() {
  return (
    <main>
      <section className="page-hero">
        <span className="eyebrow">SOLUTIONS</span>
        <h1>Solving complex challenges through intelligent engineering.</h1>
        <p>
          We explore practical applications of cloud, AI and software
          technologies to help businesses and engineering teams move forward.
        </p>
      </section>

      <section className="solutions-section section-padding">
        <div className="solutions-grid">
          {solutions.map((solution) => {
            const Icon = solution.icon
            return (
              <article className="solution-card" key={solution.title}>
                <Icon size={29} />
                <h3>{solution.title}</h3>
                <p>{solution.description}</p>
              </article>
            )
          })}
        </div>
      </section>

      <section className="solution-statement section-padding">
        <span className="eyebrow">OUR APPROACH</span>
        <h2>
          Start with the problem.
          <span> Engineer the right solution.</span>
        </h2>
        <p>
          We believe good technology begins with understanding the problem,
          choosing the right tools and building with purpose.
        </p>
      </section>

      <CTASection />
    </main>
  )
}

function AboutPage() {
  return (
    <main className="about-page">

      <section className="about-hero">
        <div className="about-hero-inner">
          <div className="about-hero-copy">
            <span className="eyebrow">ABOUT AVERENNE / OUR STORY</span>
            <h1>
              Engineering a more
              <span> intelligent </span>
              future.
            </h1>
            <p>
              We are an independent technology company building at the
              intersection of cloud engineering, artificial intelligence
              and software innovation.
            </p>
          </div>

          <div className="about-hero-aside">
            <span className="about-index">01 — OUR PERSPECTIVE</span>
            <div className="about-aside-line" />
            <p>
              Complexity is a challenge. Intelligence is an opportunity.
              We believe the right technology can turn one into the other.
            </p>
          </div>
        </div>

        <div className="about-hero-bottom">
          <span>INDEPENDENT BY DESIGN</span>
          <span>ENGINEERED WITH PURPOSE</span>
          <span>BUILT FOR WHAT'S NEXT</span>
        </div>
      </section>

      <section className="about-story section-padding">
        <div className="about-story-heading">
          <span className="eyebrow">02 — THE COMPANY</span>
          <h2>
            Technology should create
            <span> meaningful progress.</span>
          </h2>
        </div>

        <div className="about-story-copy">
          <p className="about-lead">
            Averenne brings together engineering, intelligence and
            innovation to create technology with a purpose.
          </p>
          <p>
            Our focus spans cloud engineering, artificial intelligence
            and software development. These disciplines form the
            foundation of the products and solutions we aim to build.
          </p>
          <p>
            We approach every challenge with curiosity, technical
            discipline and a commitment to creating something useful.
            Our ambition is not simply to follow technology trends,
            but to engineer solutions that matter.
          </p>
        </div>
      </section>

      <section className="about-domains">
        <div className="about-domains-heading">
          <span className="eyebrow">03 — OUR TECHNOLOGY LANDSCAPE</span>
          <h2>Three disciplines. One direction.</h2>
          <p>
            Different technologies, connected by a common ambition:
            making the digital world more intelligent.
          </p>
        </div>

        <div className="about-domain-grid">
          <article className="about-domain-card">
            <span className="about-domain-number">01</span>
            <Cloud size={27} />
            <h3>Cloud engineering</h3>
            <p>
              Building the foundations for scalable, resilient
              and dependable digital environments.
            </p>
          </article>

          <article className="about-domain-card domain-highlight">
            <span className="about-domain-number">02</span>
            <BrainCircuit size={27} />
            <h3>Artificial intelligence</h3>
            <p>
              Exploring intelligent capabilities that turn
              information into understanding and action.
            </p>
          </article>

          <article className="about-domain-card">
            <span className="about-domain-number">03</span>
            <Code2 size={27} />
            <h3>Software innovation</h3>
            <p>
              Creating thoughtful digital products that
              address real problems and improve how people work.
            </p>
          </article>
        </div>
      </section>

      <section className="about-purpose section-padding">
        <div className="about-purpose-heading">
          <span className="eyebrow">04 — WHY WE EXIST</span>
          <h2>Purpose gives technology direction.</h2>
          <p>
            Our vision defines where we want to go.
            Our mission defines the work that takes us there.
          </p>
        </div>

        <div className="about-purpose-grid">
          <article className="purpose-card vision-card">
            <div className="purpose-card-top">
              <span>OUR VISION</span>
              <Globe2 size={25} />
            </div>
            <h3>
              To shape a future where intelligent technology
              creates meaningful possibilities.
            </h3>
            <p>
              We aspire to become a globally recognised technology
              company through meaningful innovation across cloud,
              AI and software.
            </p>
            <span className="purpose-watermark">V</span>
          </article>

          <article className="purpose-card mission-card">
            <div className="purpose-card-top">
              <span>OUR MISSION</span>
              <Target size={25} />
            </div>
            <h3>
              Build technology that makes complex things
              simpler, smarter and more dependable.
            </h3>
            <p>
              We create intelligent, reliable and accessible products
              and solutions that help businesses and engineering
              teams work smarter.
            </p>
            <span className="purpose-watermark">M</span>
          </article>
        </div>
      </section>

      <section className="about-values section-padding">
        <div className="about-values-intro">
          <span className="eyebrow">05 — WHAT GUIDES US</span>
          <h2>Our principles are part of the engineering.</h2>
          <p>
            The standards behind our decisions, our products
            and the company we are building.
          </p>
        </div>

        <div className="about-values-list">
          {values.map((item, index) => {
            const Icon = item.icon
            return (
              <article className="about-value-row" key={item.title}>
                <span className="about-value-number">
                  0{index + 1}
                </span>
                <Icon size={22} />
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
                <ArrowUpRight size={18} className="about-value-arrow" />
              </article>
            )
          })}
        </div>
      </section>

      <CTASection />

    </main>
  )
}

function ContactPage() {
  return (
    <main>
      <section className="contact-hero">
        <span className="eyebrow">CONTACT AVERENNE</span>
        <h1>Let's talk about what's possible.</h1>
        <p>
          Have a technology idea, a product enquiry or an opportunity to
          collaborate? We'd be glad to hear from you.
        </p>
      </section>

      <section className="contact-content section-padding">
        <div className="contact-card">
          <div className="contact-icon"><Mail size={27} /></div>
          <span className="eyebrow">GENERAL ENQUIRIES</span>
          <h2>Start a conversation.</h2>
          <p>
            Reach out to discuss Averenne, our products or potential
            technology collaborations.
          </p>
          <a className="primary-button" href={`mailto:${emailAddress}`}>
            Email Averenne <ArrowUpRight size={18} />
          </a>
          <span className="contact-email">{emailAddress}</span>
        </div>

        <div className="contact-side">
          <span className="eyebrow">WHAT WE'RE INTERESTED IN</span>
          <h2>Meaningful technology conversations.</h2>
          <ul>
            <li><CheckCircle2 size={18} /> Product and platform enquiries</li>
            <li><CheckCircle2 size={18} /> Technology collaborations</li>
            <li><CheckCircle2 size={18} /> Cloud and AI opportunities</li>
            <li><CheckCircle2 size={18} /> Business partnerships</li>
          </ul>
        </div>
      </section>
    </main>
  )
}

function NotFoundPage() {
  return (
    <main className="page-hero">
      <span className="eyebrow">404</span>
      <h1>That page doesn't exist.</h1>
      <p>Let's get you back to the Averenne homepage.</p>
      <Link to="/" className="primary-button">
        Back to home <ArrowRight size={18} />
      </Link>
    </main>
  )
}

function App() {
  const location = useLocation()

  useEffect(() => {
    const pageMetadata: Record<string, { title: string; description: string }> = {
      '/': {
        title: 'Averenne | Building Intelligent Technology',
        description: 'Averenne builds intelligent technology across cloud engineering, artificial intelligence and software intelligence.',
      },
      '/products': {
        title: 'Products | Averenne',
        description: 'Explore Averenne\'s intelligent technology products, designed to solve meaningful problems across engineering and digital operations.',
      },
      '/products/engineering-intelligence': {
        title: 'Engineering Intelligence | Averenne',
        description: 'Discover Averenne Engineering Intelligence, a platform for cloud and DevOps teams seeking clearer operational understanding and engineering insights.',
      },
      '/solutions': {
        title: 'Solutions | Averenne',
        description: 'Explore Averenne\'s technology solutions across cloud transformation, engineering operations, intelligent workflows and data platforms.',
      },
      '/about': {
        title: 'About Averenne | Our Vision and Mission',
        description: 'Learn about Averenne, an independent technology company building at the intersection of cloud engineering, artificial intelligence and software.',
      },
      '/contact': {
        title: 'Contact Averenne',
        description: 'Connect with Averenne to discuss intelligent technology, engineering initiatives, products and collaboration opportunities.',
      },
    }

    const metadata = pageMetadata[location.pathname] || {
      title: 'Averenne | Building Intelligent Technology',
      description: 'Averenne builds intelligent technology across cloud engineering, artificial intelligence and software intelligence.',
    }

    document.title = metadata.title

    const updateMeta = (selector: string, content: string) => {
      const element = document.querySelector<HTMLMetaElement>(selector)
      if (element) element.content = content
    }

    updateMeta('meta[name="description"]', metadata.description)
    updateMeta('meta[property="og:title"]', metadata.title)
    updateMeta('meta[property="og:description"]', metadata.description)

    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [location.pathname])

  return (
    <>
      <Header />

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/products" element={<ProductsPage />} />
        <Route
          path="/products/engineering-intelligence"
          element={<EngineeringIntelligencePage />}
        />
        <Route path="/solutions" element={<SolutionsPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>

      <Footer />
    </>
  )
}

export default App
