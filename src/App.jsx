import { useEffect, useRef, useState } from 'react';
import emailjs from '@emailjs/browser';
import {
  BarsIcon,
  GithubIcon,
  LinkedinIcon,
  TwitterIcon,
  InstagramIcon,
  PaperPlaneIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
} from './Icons';

const projects = [
  {
    title: 'AgroRiceLens - Weedy Rice Classification Mobile App',
    featured: true,
    description:
      'AI-powered mobile app using CNN to detect weedy rice for sustainable farming in Malaysia. Built with YOLOv5 and TensorFlow Lite for real-time, on-device detection.',
    tags: ['Flutter', 'YOLOv5', 'PyTorch', 'ONNX', 'TensorFlow Lite', 'Firebase'],
    url: 'https://github.com/jazlannnn/Weedy_Rice_Classification',
    images: [
      '/img/projects/agrorice.png',
      '/img/projects/agrorice2.png',
      '/img/projects/agrorice3.png',
    ],
  },
  {
    title: 'KRONEAKERS Online Footwear Store System',
    description:
      'Web-based e-commerce platform for a footwear brand, featuring catalog browsing, cart, checkout, and an admin dashboard for inventory and sales.',
    tags: ['PHP', 'CSS', 'jQuery', 'Font Awesome', 'Oracle SQL Developer'],
    url: 'https://github.com/jazlannnn/Sneaker_E-Commerce',
    images: [
      '/img/projects/kroneakers.jpg',
      '/img/projects/kroneakers-2.png',
      '/img/projects/kroneakers-3.png',
    ],
  },
  {
    title: 'Palace Kino Cinema System Application',
    description:
      'Desktop application for cinema booking and management, covering movie scheduling, seat selection, and category-based ticket pricing.',
    tags: ['VB.NET', 'WinForms', 'ADO.NET', 'Microsoft SQL Server'],
    url: 'https://github.com/jazlannnn/Palace_Kino_Cinema_System',
    images: [
      '/img/projects/palace-kino.png',
      '/img/projects/palace-kino-2.png',
      '/img/projects/palace-kino-3.png',
    ],
  },
  {
    title: 'TicTacToe Game Application',
    description:
      'Android app for 4x4 TicTacToe with local player accounts via SQLite, plus a stats dashboard with charts and a win/draw/loss leaderboard.',
    tags: ['Android Studio', 'Android SDK', 'Java', 'XML', 'SQLite'],
    url: 'https://github.com/jazlannnn/TicTacToe',
    images: [
      '/img/projects/tictactoe.png',
      '/img/projects/tictactoe-2.png',
      '/img/projects/tictactoe-3.png',
    ],
  },
  {
    title: 'CRIMELERT - Crime Alert Management System',
    description:
      'Web-based platform that lets the public report crimes and track investigation status, with a separate admin portal for police.',
    tags: ['Java', 'JSP', 'Servlets', 'JavaBeans', 'DAO', 'NetBeans', 'Bootstrap'],
    url: 'https://github.com/jazlannnn/Crime_Alert',
    images: [
      '/img/projects/crimelert.png',
      '/img/projects/crimelert-2.png',
      '/img/projects/crimelert-3.png',
    ],
  },
  {
    title: 'KEERA Calculator Application',
    description:
      'Educational Java Swing app that helps primary students practice math aligned with Malaysia\'s KSSR syllabus, with three difficulty levels.',
    tags: ['Java', 'Java Swing', 'NetBeans'],
    url: 'https://github.com/jazlannnn/KEERA_Calculator',
    images: ['/img/projects/keera.png'],
  },
];

const tabContent = {
  skills: (
    <ul>
      <li>
        <strong>AI & Machine Learning</strong> <br />
        Python, TensorFlow, Keras, PyTorch, YOLOv5, ONNX
      </li>
      <li>
        <strong>Web Development</strong> <br />
        PHP, React, Spring Boot, JavaScript, HTML, CSS, MySQL, Oracle SQL Developer
      </li>
      <li>
        <strong>Mobile App Development</strong> <br />
        Flutter, Firebase, Dart, TensorFlow Lite, Android Studio
      </li>
      <li>
        <strong>Desktop Application Development</strong> <br />
        VB.NET, WinForms, ADO.NET, Java Swing, NetBeans, Microsoft SQL Server
      </li>
    </ul>
  ),
  experience: (
    <ul>
      <li>
        <strong>Sep 2025 - Current</strong> <br />
        Application Developer at Protech Digital Sdn. Bhd.
      </li>
      <li>
        <strong>Mar 2025 - Jun 2025</strong> <br />
        Data Science Intern at AGA Touch (M) Sdn. Bhd.
      </li>
      <li>
        <strong>Sep 2022 - Mar 2023</strong> <br />
        Web Developer Intern at Artanis Cloud Sdn. Bhd.
      </li>
    </ul>
  ),
  education: (
    <ul>
      <li>
        <strong>Mar 2023 - Jun 2025</strong>
        <br />
        Bachelor of Computer Science (Hons.) - UiTM
      </li>
      <li>
        <strong>Oct 2020 - Feb 2023</strong>
        <br />
        Diploma Computer Science - UiTM
      </li>
    </ul>
  ),
};

function ProjectThumb({ images, title }) {
  const [index, setIndex] = useState(0);
  const pausedRef = useRef(false);

  useEffect(() => {
    if (!images || images.length <= 1) return;
    const id = setInterval(() => {
      if (!pausedRef.current) {
        setIndex((i) => (i + 1) % images.length);
      }
    }, 3500);
    return () => clearInterval(id);
  }, [images]);

  if (!images || images.length === 0) return null;

  const showPrev = (event) => {
    event.stopPropagation();
    setIndex((i) => (i - 1 + images.length) % images.length);
  };

  const showNext = (event) => {
    event.stopPropagation();
    setIndex((i) => (i + 1) % images.length);
  };

  return (
    <div
      className="project-thumb"
      style={{ '--thumb-bg': `url(${images[index]})` }}
      onMouseEnter={() => {
        pausedRef.current = true;
      }}
      onMouseLeave={() => {
        pausedRef.current = false;
      }}
    >
      {images.map((src, i) => (
        <img
          key={src}
          src={src}
          alt={`${title} screenshot ${i + 1}`}
          loading="lazy"
          className={i === index ? 'active' : ''}
        />
      ))}
      {images.length > 1 && (
        <>
          <button type="button" className="thumb-nav thumb-prev" aria-label="Previous screenshot" onClick={showPrev}>
            <ChevronLeftIcon />
          </button>
          <button type="button" className="thumb-nav thumb-next" aria-label="Next screenshot" onClick={showNext}>
            <ChevronRightIcon />
          </button>
          <div className="thumb-dots">
            {images.map((_, i) => (
              <button
                key={i}
                type="button"
                className={`thumb-dot ${i === index ? 'active' : ''}`}
                aria-label={`Show screenshot ${i + 1}`}
                onClick={(event) => {
                  event.stopPropagation();
                  setIndex(i);
                }}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}

function ProjectsGrid({ projects }) {
  const cardRefs = useRef([]);

  useEffect(() => {
    const measure = () => {
      const regularRefs = cardRefs.current.filter((_, i) => !projects[i].featured);
      regularRefs.forEach((el) => {
        if (el) el.style.minHeight = '';
      });
      const heights = regularRefs.map((el) => el?.offsetHeight || 0);
      const max = Math.max(...heights);
      regularRefs.forEach((el) => {
        if (el) el.style.minHeight = `${max}px`;
      });
    };

    measure();
    document.fonts?.ready.then(measure);
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, [projects]);

  return (
    <div className="project-grid-modern">
      {projects.map((project, index) => (
        <div
          className={`project-card-wrap ${project.featured ? 'project-card-wrap--featured' : ''}`}
          key={project.title}
        >
          <div
            className={`project-card-modern ${project.featured ? 'project-card-modern--featured' : ''}`}
            ref={(el) => {
              cardRefs.current[index] = el;
            }}
          >
            <ProjectThumb images={project.images} title={project.title} />
            <h3>{project.title}</h3>
            <div className="project-tags">
              {project.tags.map((tag) => <span key={tag}>{tag}</span>)}
            </div>
            <p>{project.description}</p>
            <div className="project-links">
              <a href={project.url} className="btn-outline" target="_blank" rel="noreferrer">
                <GithubIcon /> Preview on GitHub
              </a>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

function App() {
  const [activeTab, setActiveTab] = useState('skills');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [typedText, setTypedText] = useState('');
  const [formData, setFormData] = useState({
    user_name: '',
    user_email: '',
    message: '',
    company: '', // honeypot: real users never fill this in
  });
  const [isSending, setIsSending] = useState(false);
  const [formStatus, setFormStatus] = useState(null); // { type: 'success' | 'error', message }

  useEffect(() => {
    emailjs.init({ publicKey: 'RRZHPIViQs_APh5Wi' });
  }, []);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('show');
        });
      },
      { threshold: 0, rootMargin: '0px 0px -10% 0px' }
    );

    const elements = document.querySelectorAll('.fade-in');
    elements.forEach((element) => observer.observe(element));

    return () => {
      elements.forEach((element) => observer.unobserve(element));
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    const texts = ['Muhammad Jazlan', 'a Software Engineer', 'a Mobile & Web Developer', 'a Desktop & AI Enthusiast'];
    let textIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let timerId;

    const type = () => {
      const current = texts[textIndex];
      charIndex = isDeleting ? charIndex - 1 : charIndex + 1;
      setTypedText(current.substring(0, charIndex));

      let speed = isDeleting ? 70 : 100;
      if (!isDeleting && charIndex === current.length) {
        speed = 1500;
        isDeleting = true;
      } else if (isDeleting && charIndex === 0) {
        speed = 500;
        isDeleting = false;
        textIndex = (textIndex + 1) % texts.length;
      }

      timerId = window.setTimeout(type, speed);
    };

    timerId = window.setTimeout(type, 120);
    return () => window.clearTimeout(timerId);
  }, []);

  const handleInputChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (formData.company) return; // honeypot triggered, silently drop

    setIsSending(true);
    setFormStatus(null);

    try {
      const templateParams = {
        user_name: formData.user_name,
        user_email: formData.user_email,
        message: formData.message,
        name: formData.user_name,
        email: formData.user_email,
        from_name: formData.user_name,
        from_email: formData.user_email,
        reply_to: formData.user_email,
        to_email: 'jazlanmuhd123@gmail.com',
      };

      await emailjs.send('service_g943gyn', 'template_imyi1rs', templateParams);
      setFormStatus({ type: 'success', message: 'Message sent successfully! I’ll get back to you soon.' });
      setFormData({ user_name: '', user_email: '', message: '', company: '' });
    } catch (error) {
      setFormStatus({ type: 'error', message: 'Failed to send message. Please try again.' });
      console.error(error);
    } finally {
      setIsSending(false);
    }
  };

  const closeMenu = () => setIsMenuOpen(false);
  const handleNavClick = (event, sectionId) => {
    event.preventDefault();
    const section = document.getElementById(sectionId);
    section?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    window.history.replaceState(null, '', window.location.pathname + window.location.search);
    closeMenu();
  };

  return (
    <>
      <header className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
        <nav className="container">
          <button
            type="button"
            className="menu-toggle"
            aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isMenuOpen}
            onClick={() => setIsMenuOpen((prev) => !prev)}
          >
            <BarsIcon />
          </button>
          <ul className={isMenuOpen ? 'active' : ''}>
            <li><a href="#home" onClick={(event) => handleNavClick(event, 'home')}>01 : Home</a></li>
            <li><a href="#about" onClick={(event) => handleNavClick(event, 'about')}>02 : About</a></li>
            <li><a href="#projects" onClick={(event) => handleNavClick(event, 'projects')}>03 : Projects</a></li>
            <li><a href="#contact-me" onClick={(event) => handleNavClick(event, 'contact-me')}>04 : Contact</a></li>
          </ul>
        </nav>
      </header>

      <section id="home" className="hero">
        <div className="container hero-content fade-in">
          <h1 className="typewriter-line">
            Hello, I am <span id="typewriter-text">{typedText}</span>
          </h1>
        </div>
      </section>

      <section id="about" className="about-modern fade-in">
        <div className="container about-grid">
          <div className="about-photo">
            <div className="about-photo-frame">
              <img src="/img/Lan.jpg" alt="Muhammad Jazlan" width="320" height="500" />
            </div>
          </div>

          <div className="about-content">
            <h2 className="section-title">About Me</h2>
            <p className="about-desc">
              A Computer Science graduate with experience in web and mobile development,
              software engineering, and data-driven projects. Skilled in building scalable and
              efficient systems using Java, Python, Spring Boot, React, and RESTful APIs.
              Experienced in developing web and mobile applications, AI-based systems, and data
              dashboards, with additional knowledge in PHP, .NET, and TensorFlow. Passionate about
              creating impactful software solutions that combine performance, functionality, and
              user-focused design.
            </p>

            <div className="tab-buttons">
              <button
                className={`tab-btn ${activeTab === 'skills' ? 'active' : ''}`}
                onClick={() => setActiveTab('skills')}
              >
                Skills
              </button>
              <button
                className={`tab-btn ${activeTab === 'experience' ? 'active' : ''}`}
                onClick={() => setActiveTab('experience')}
              >
                Experience
              </button>
              <button
                className={`tab-btn ${activeTab === 'education' ? 'active' : ''}`}
                onClick={() => setActiveTab('education')}
              >
                Education
              </button>
            </div>

            <div className="tab-content-wrapper">
              <div className="tab-content active">{tabContent[activeTab]}</div>
            </div>
          </div>
        </div>
      </section>

      <section id="projects" className="projects-section fade-in">
        <div className="container">
          <h2 className="section-title">Projects</h2>
          <ProjectsGrid projects={projects} />
        </div>
      </section>

      <section id="contact-me" className="contact-section fade-in">
        <div className="container contact-grid">
          <div className="contact-info-left">
            <h2 className="section-title">Contact Me</h2>
            <div className="contact-details">
              <p>
                <span className="contact-index">01</span>
                <PaperPlaneIcon />
                <a href="mailto:jazlanmuhd123@gmail.com?subject=Portfolio%20Contact">
                  jazlanmuhd123@gmail.com
                </a>
              </p>
              <p>
                <span className="contact-index">02</span>
                <GithubIcon />
                <a href="https://github.com/jazlannnn" target="_blank" rel="noreferrer">
                  github.com/jazlannnn
                </a>
              </p>
              <p>
                <span className="contact-index">03</span>
                <LinkedinIcon />
                <a
                  href="https://www.linkedin.com/in/muhammad-jazlan-6207aa264/"
                  target="_blank"
                  rel="noreferrer"
                >
                  linkedin.com/in/muhammad-jazlan
                </a>
              </p>
            </div>
          </div>

          <div className="contact-form">
            <form id="contact-form" onSubmit={handleSubmit}>
              <input
                type="text"
                name="company"
                autoComplete="off"
                tabIndex={-1}
                value={formData.company}
                onChange={handleInputChange}
                className="hp-field"
                aria-hidden="true"
              />
              <input
                type="text"
                name="user_name"
                placeholder="Your Name"
                required
                value={formData.user_name}
                onChange={handleInputChange}
              />
              <input
                type="email"
                name="user_email"
                placeholder="Your Email"
                required
                value={formData.user_email}
                onChange={handleInputChange}
              />
              <textarea
                name="message"
                rows="5"
                placeholder="Your Message"
                required
                value={formData.message}
                onChange={handleInputChange}
              />
              <button type="submit" className="btn-submit" disabled={isSending}>
                {isSending ? 'Sending…' : 'Submit'}
              </button>
              {formStatus && (
                <p className={`form-status form-status-${formStatus.type}`} role="status">
                  {formStatus.message}
                </p>
              )}
            </form>
          </div>
        </div>
      </section>

      <footer>
        <p>Designed by &copy; Muhammad Jazlan 2025</p>
      </footer>
    </>
  );
}

export default App;
