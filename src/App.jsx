import { useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import './App.css';

const navigation = [
  { label: 'WORK', href: '#work' },
  { label: 'ABOUT', href: '#about' },
  { label: 'EXPERTISE', href: '#expertise' },
  { label: 'CONTACT', href: '#contact' },
];

const projects = [
  {
    number: '01',
    title: 'Architecture Website',
    category: 'WEB DESIGN / LANDING PAGE',
    type: 'uiux',
    description: 'A website landing page concept for an architecture-focused brand, exploring layout, typography, and visual presentation.',
    tools: ['Landing Page', 'Web Design', 'Figma'],
    image: '/projects/architecture-landing.png',
    visual: 'web-visual',
    visualText: 'ARCHITECTURE',
    visualSubtext: 'WEBSITE DESIGN / 01',
  },
  {
    number: '02',
    title: 'Camera Website',
    category: 'WEB DESIGN / LANDING PAGE',
    type: 'uiux',
    description: 'A camera website landing page concept with a focus on product presentation, visual hierarchy, and web layout.',
    tools: ['Landing Page', 'Web Design', 'Figma'],
    image: '/projects/camera-landing.png',
    visual: 'uiux-visual',
    visualText: 'CAMERA CULTURE',
    visualSubtext: 'WEBSITE DESIGN / 02',
  },
  {
    number: '03',
    title: 'Grunge Typography Poster',
    category: 'POSTER / TYPOGRAPHY',
    type: 'graphic',
    description: 'A poster design exploring grunge-inspired texture, expressive typography, and layered visual composition.',
    tools: ['Poster Design', 'Typography', 'Visual Experiment'],
    image: '/projects/grunge-poster.png',
    visual: 'poster-visual',
    visualText: 'GRUNGE TYPE',
    visualSubtext: 'POSTER DESIGN / 03',
  },
  {
    number: '04',
    title: 'Monochrome Poster',
    category: 'POSTER / GRAPHIC DESIGN',
    type: 'graphic',
    description: 'A monochromatic poster study exploring contrast, composition, and the relationship between image and type.',
    tools: ['Poster Design', 'Monochrome', 'Composition'],
    image: '/projects/monochrome-poster.png',
    visual: 'poster-visual',
    visualText: 'MONOCHROME',
    visualSubtext: 'POSTER DESIGN / 04',
  },
  {
    number: '05',
    title: 'Pixel Stretch Study',
    category: 'EXPERIMENTAL TYPOGRAPHY',
    type: 'graphic',
    description: 'An experimental typographic artwork using pixel-stretch effects to explore distortion, rhythm, and form.',
    tools: ['Experimental Type', 'Digital Art', 'Visual Study'],
    image: '/projects/pixel-stretch.png',
    visual: 'poster-visual',
    visualText: 'PIXEL STRETCH',
    visualSubtext: 'TYPE EXPERIMENT / 05',
  },
  {
    number: '06',
    title: 'Logo Design',
    category: 'BRANDING / LOGO DESIGN',
    type: 'branding',
    description: 'A logo concept focused on creating a distinctive visual mark and a clear, memorable identity.',
    tools: ['Logo Design', 'Brand Identity', 'Visual Identity'],
    image: '/projects/logo.png',
    visual: 'social-visual',
    visualText: 'BRAND MARK',
    visualSubtext: 'LOGO DESIGN / 06',
  },
  {
    number: '07',
    title: 'Jeem Calligraphy Brand Identity',
    category: 'BRANDING / VISUAL IDENTITY',
    type: 'branding',
    description: 'A visual identity board for Jeem Calligraphy, exploring Arabic calligraphy through a cohesive brand identity and visual direction.',
    tools: ['Brand Identity', 'Arabic Calligraphy', 'Visual Design'],
    image: '/projects/jeem-calligraphy-brand-board.png',
    visual: 'social-visual',
    visualText: 'JEEM CALLIGRAPHY',
    visualSubtext: 'BRAND IDENTITY / 07',
  },
  {
    number: '08',
    title: 'Burger Social Media Post',
    category: 'SOCIAL MEDIA / FOOD',
    type: 'social',
    description: 'A promotional social media visual for a burger, designed to present the product through engaging composition.',
    tools: ['Social Media', 'Food Creative', 'Graphic Design'],
    image: '/projects/burger-post.png',
    visual: 'social-visual',
    visualText: 'BURGER CAMPAIGN',
    visualSubtext: 'SOCIAL MEDIA / 08',
  },
];

const foodDeliveryScreens = [
  { name: 'Splash Screen', image: '/projects/food-delivery/splash.png' },
  { name: 'Discovery', image: '/projects/food-delivery/discovery.png' },
  { name: 'Item Customization', image: '/projects/food-delivery/customization.png' },
  { name: 'Live Order Tracking', image: '/projects/food-delivery/tracking.png' },
];

function PhoneMockup({ screen, className = '' }) {
  return (
    <div className={`phone-mockup ${className}`}>
      <div className="phone-frame">
        <div className="phone-camera" />
        <img src={screen.image} alt={`${screen.name} mobile app screen`} />
      </div>
      <p className="phone-label">{screen.name}</p>
    </div>
  );
}

function FoodDeliveryProject() {
  const featuredScreens = [
    foodDeliveryScreens[1],
    foodDeliveryScreens[2],
    foodDeliveryScreens[3],
  ];

  return (
    <section className="food-project-section" id="food-project">
      <div className="food-project-topline">
        <span>FEATURED UI/UX PROJECT / 001</span>
        <span>MOBILE APPLICATION DESIGN</span>
      </div>

      <div className="food-project-intro">
        <div>
          <p className="eyebrow">
            <span className="eyebrow-dot" />
            PRODUCT DESIGN / FIGMA
          </p>
          <h2>Food delivery,<br />made <span>simple.</span></h2>
          <p className="food-project-description">
            A mobile food ordering experience designed to make discovering
            restaurants, customizing meals, and placing orders feel simple
            and seamless.
          </p>
          <div className="food-project-tags">
            <span>UI/UX DESIGN</span>
            <span>MOBILE APP</span>
            <span>FIGMA</span>
          </div>
        </div>

        <div className="food-project-visual">
          {featuredScreens.map((screen, index) => (
            <PhoneMockup
              key={screen.name}
              screen={screen}
              className={`featured-phone phone-${index + 1}`}
            />
          ))}
        </div>
      </div>

      <div className="food-project-details">
        <div><span>PROJECT TYPE</span><p>Mobile App Design</p></div>
        <div><span>TOOLS</span><p>Figma</p></div>
        <div><span>FOCUS</span><p>Food Ordering Experience</p></div>
        <div><span>SCREENS</span><p>4 Mobile Screens</p></div>
      </div>

      <div className="screen-gallery-heading">
        <div>
          <span>THE COMPLETE EXPERIENCE</span>
          <h3>Every screen, one journey.</h3>
        </div>
        <span>SCROLL TO EXPLORE →</span>
      </div>

      <div className="screen-gallery">
        {foodDeliveryScreens.map((screen) => (
          <PhoneMockup key={screen.name} screen={screen} />
        ))}
      </div>
    </section>
  );
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="header">
      <a href="#home" className="logo" onClick={() => setMenuOpen(false)} aria-label="Go to homepage">
        JAVERIA<span>®</span>
      </a>

      <nav className={`nav ${menuOpen ? 'nav-open' : ''}`}>
        {navigation.map((item) => (
          <a key={item.label} href={item.href} onClick={() => setMenuOpen(false)}>
            {item.label}
          </a>
        ))}
      </nav>

      <a href="#contact" className="header-contact">
        LET'S TALK <ArrowUpRight size={15} />
      </a>

      <button
        className="menu-toggle"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
        aria-expanded={menuOpen}
      >
        {menuOpen ? <X size={23} /> : <Menu size={23} />}
      </button>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-topline">
        <span>JAVERIA ANWAR / INDEPENDENT DESIGNER</span>
        <span>LAHORE, PAKISTAN</span>
      </div>

      <div className="hero-content">
        <div className="hero-copy">
          <p className="eyebrow">
            <span className="eyebrow-dot" />
            JAVERIA ANWAR — UI/UX & VISUAL DESIGNER
          </p>

          <h1>
            Designing digital<br />
            experiences.<br />
            Creating visual<br />
            <span>stories.</span>
          </h1>

          <div className="hero-description-row">
            <p className="hero-description">
              I'm Javeria, a visual and UI/UX designer based in Lahore,
              passionate about creating meaningful digital experiences,
              thoughtful interfaces, and visually engaging designs.
            </p>
            <a href="#work" className="round-link" aria-label="Explore my work">
              <ArrowUpRight size={24} />
            </a>
          </div>
        </div>

        <div className="hero-visual">
          <div className="visual-top">
            <span>CREATIVITY</span>
            <span>001 — 2026</span>
          </div>
          <div className="visual-center">
            <span className="visual-symbol">J<span>×</span>A</span>
            <div className="visual-circle visual-circle-one" />
            <div className="visual-circle visual-circle-two" />
          </div>
          <div className="visual-bottom">
            <span>DESIGN MEETS EXPERIENCE</span>
            <span>EST. IN CURIOSITY</span>
          </div>
        </div>
      </div>

      <div className="hero-bottom">
        <span>UI/UX DESIGN</span>
        <span className="hero-bottom-divider" />
        <span>VISUAL DESIGN</span>
        <span className="hero-bottom-divider" />
        <span>GRAPHIC DESIGN</span>
        <span className="hero-scroll">SCROLL TO EXPLORE ↓</span>
      </div>
    </section>
  );
}

function SectionHeading({ number, label, title, description }) {
  return (
    <div className="section-heading">
      <div className="section-meta">
        <span>{number} / {label}</span>
        <span>SELECTED PRACTICE</span>
      </div>
      <div className="section-heading-content">
        <h2>{title}</h2>
        {description && <p>{description}</p>}
      </div>
    </div>
  );
}

function ProjectCard({ project, featured }) {
  const [imageAvailable, setImageAvailable] = useState(true);

  return (
    <article className={`project-card ${featured ? 'project-featured' : ''}`}>
      <div className={`project-image ${project.visual}`}>
        {imageAvailable ? (
          <img
            src={project.image}
            alt={`${project.title} preview`}
            onError={() => setImageAvailable(false)}
          />
        ) : (
          <div className="project-placeholder">
            <span className="placeholder-number">{project.number}</span>
            <div className="placeholder-center">
              <span className="placeholder-label">DESIGN CONCEPT</span>
              <h3>{project.visualText}</h3>
              <span className="placeholder-subtitle">{project.visualSubtext}</span>
            </div>
            <span className="placeholder-bottom">YOUR WORK GOES HERE ↗</span>
          </div>
        )}
      </div>

      <div className="project-information">
        <div className="project-title-row">
          <div>
            <span className="project-category">{project.category}</span>
            <h3>{project.title}</h3>
          </div>
          <span className="project-number">{project.number}</span>
        </div>
        <p className="project-description">{project.description}</p>
        <div className="project-tags">
          {project.tools.map((tool) => <span key={tool}>{tool}</span>)}
        </div>
      </div>
    </article>
  );
}

function SelectedWork() {
  const [activeFilter, setActiveFilter] = useState('ALL WORK');
  const filters = ['ALL WORK', 'UI/UX & WEB', 'GRAPHIC & POSTER', 'BRANDING', 'SOCIAL MEDIA'];

  const filteredProjects = projects.filter((project) => {
    if (activeFilter === 'ALL WORK') return true;
    if (activeFilter === 'UI/UX & WEB') return project.type === 'uiux';
    if (activeFilter === 'GRAPHIC & POSTER') return project.type === 'graphic';
    if (activeFilter === 'BRANDING') return project.type === 'branding';
    if (activeFilter === 'SOCIAL MEDIA') return project.type === 'social';
    return true;
  });

  return (
    <section className="work-section section-padding" id="work">
      <SectionHeading
        number="01"
        label="SELECTED WORK"
        title={<>A selection of<br />things I've created<span>.</span></>}
        description="A selection of web interfaces, posters, typography experiments, branding, and social media design."
      />

      <div className="work-toolbar">
        <span className="work-count">
          SHOWING {String(filteredProjects.length).padStart(2, '0')} PROJECTS
        </span>
        <div className="work-filters" aria-label="Filter projects">
          {filters.map((filter) => (
            <button
              key={filter}
              className={activeFilter === filter ? 'filter-active' : ''}
              onClick={() => setActiveFilter(filter)}
            >
              {filter}
            </button>
          ))}
        </div>
      </div>

      <div className="projects-grid">
        {filteredProjects.map((project, index) => (
          <ProjectCard
            key={project.number}
            project={project}
            featured={activeFilter === 'ALL WORK' && index === 0}
          />
        ))}
      </div>

      <div className="work-closing">
        <span>MORE CREATIVE WORK IN PROGRESS</span>
        <span>↗</span>
      </div>
    </section>
  );
}


function About() {
  return (
    <section className="about-section section-padding" id="about">
      <SectionHeading
        number="02"
        label="A LITTLE ABOUT ME"
        title={<>Curiosity is where<br />good design begins<span>.</span></>}
      />

      <div className="about-content">
        <div className="about-marker">
          <span className="about-marker-symbol">J<span>+</span>A</span>
          <span>THINK / MAKE / REFINE</span>
        </div>

        <div className="about-copy">
          <p className="about-lead">
            I'm Javeria Anwar, a designer based in Lahore, Pakistan. I enjoy
            turning ideas into clear, thoughtful, and visually engaging experiences.
          </p>

          <p>
            My interests sit at the intersection of UI/UX and visual design.
            I enjoy exploring layouts, typography, color, and the small
            details that make a design feel considered and easy to use.
          </p>

          <p>
            I'm continuously learning, experimenting with new ideas, and
            developing my design practice one project at a time.
          </p>

          <a href="#contact" className="text-link">
            LET'S CONNECT <ArrowUpRight size={17} />
          </a>
        </div>
      </div>
    </section>
  );
}


function Expertise() {
  const expertise = [
    { number: '01', title: 'UI/UX DESIGN', details: 'Wireframing, interface design, responsive layouts, and prototyping.' },
    { number: '02', title: 'VISUAL DESIGN', details: 'Visual hierarchy, typography, composition, and color exploration.' },
    { number: '03', title: 'GRAPHIC DESIGN', details: 'Posters, social media creatives, and digital visual content.' },
    { number: '04', title: 'DESIGN TOOLS', details: 'Figma, Illustrator, and other creative tools as part of my workflow.' },
  ];

  return (
    <section className="expertise-section section-padding" id="expertise">
      <SectionHeading
        number="03"
        label="WHAT I DO"
        title={<>Designing across<br />different dimensions<span>.</span></>}
        description="A few areas I enjoy exploring and developing through practice."
      />
      <div className="expertise-list">
        {expertise.map((item) => (
          <div className="expertise-item" key={item.number}>
            <span className="expertise-number">{item.number}</span>
            <h3>{item.title}</h3>
            <p>{item.details}</p>
            <ArrowUpRight className="expertise-arrow" size={21} />
          </div>
        ))}
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section className="contact-section section-padding" id="contact">
      <div className="contact-topline">
        <span>04 / GET IN TOUCH</span>
        <span>HAVE A PROJECT IN MIND?</span>
      </div>

      <div className="contact-content">
        <p className="eyebrow">
          <span className="eyebrow-dot" />
          OPEN TO CREATIVE OPPORTUNITIES
        </p>
        <h2>Have an idea?<br />Let's make it<br /><span>happen.</span></h2>
        <p className="contact-description">
          I'm always interested in connecting, sharing ideas, and exploring
          creative opportunities.
        </p>
        <a href="mailto:javeriabhatti94@gmail.com" className="contact-button">
          SAY HELLO <ArrowUpRight size={19} />
        </a>

        <div className="contact-details">
          <div className="contact-detail-item">
            <span className="contact-detail-label">EMAIL</span>
            <a href="mailto:javeriabhatti94@gmail.com">
              javeriabhatti94@gmail.com
            </a>
          </div>

          <div className="contact-detail-item">
            <span className="contact-detail-label">PHONE</span>
            <a href="tel:+923336868294">
              +92 333 6868294
            </a>
          </div>

          <div className="contact-detail-item">
            <span className="contact-detail-label">BASED IN</span>
            <span className="contact-detail-value">Lahore, Pakistan</span>
          </div>
        </div>
      </div>

      <div className="contact-bottom">
        <span>THANK YOU FOR STOPPING BY.</span>
        <span>LET'S CREATE SOMETHING MEANINGFUL.</span>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <a href="#home" className="logo">JAVERIA ANWAR<span>®</span></a>
      <span>DESIGNED WITH CURIOSITY.</span>
      <a href="#home" className="back-to-top">BACK TO TOP ↑</a>
      <span>© {new Date().getFullYear()}</span>
    </footer>
  );
}

function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <FoodDeliveryProject />
        <SelectedWork />
        <About />
        <Expertise />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export default App;
