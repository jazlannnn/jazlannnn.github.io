import { useEffect, useState } from 'react';
import emailjs from '@emailjs/browser';

const projects = [
  {
    title: 'AgroRiceLens - Weedy Rice Classification Mobile App',
    description:
      'AI-powered mobile app using CNN to detect weedy rice for sustainable farming in Malaysia.',
    tags: ['Flutter', 'PyTorch', 'TensorFlow Lite', 'Firebase'],
    url: 'https://github.com/jazlannnn/Weedy_Rice_Classification',
  },
  {
    title: 'KRONEAKERS Online Footwear Store System',
    description:
      'Web-based e-commerce platform for footwear brand, featuring inventory management, customer tracking, and easy order processing.',
    tags: ['PHP', 'CSS', 'Oracle SQL Developer'],
    url: 'https://github.com/jazlannnn/Sneaker_E-Commerce',
  },
  {
    title: 'Palace Kino Cinema System Application',
    description:
      'Desktop application for cinema booking and management, featuring movie scheduling, seat selection, and customer data tracking.',
    tags: ['VB.NET', 'WinForms', 'Microsoft SQL Server'],
    url: 'https://github.com/jazlannnn/Palace_Kino_Cinema_System',
  },
  {
    title: 'TicTacToe Game Application',
    description:
      'Android app with 4x4 gameplay, user login, and leaderboard tracking.',
    tags: ['Android Studio', 'Java', 'XML', 'SQLite'],
    url: 'https://github.com/jazlannnn/TicTacToe',
  },
  {
    title: 'CRIMELERT - Crime Alert Management System',
    description:
      'Web-based platform that enables users to report crimes and track investigation status.',
    tags: ['Java', 'JSP', 'Servlets', 'DAO', 'Bootstrap'],
    url: 'https://github.com/jazlannnn/Crime_Alert',
  },
  {
    title: 'KEERA Calculator Application',
    description:
      'Educational Java app designed to help primary students practice math operations aligned with Malaysia\'s KSSR syllabus.',
    tags: ['Java', 'Java Swing', 'NetBeans'],
    url: 'https://github.com/jazlannnn/KEERA_Calculator',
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

function App() {
  const [activeTab, setActiveTab] = useState('skills');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [typedText, setTypedText] = useState('');
  const [formData, setFormData] = useState({
    user_name: '',
    user_email: '',
    message: '',
  });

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
      { threshold: 0.2 }
    );

    const elements = document.querySelectorAll('.fade-in');
    elements.forEach((element) => observer.observe(element));

    return () => {
      elements.forEach((element) => observer.unobserve(element));
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    const texts = ['Muhammad Jazlan', 'a Software Engineer', 'a Mobile & Web Developer'];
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

    try {
      const templateParams = {
        ...formData,
        from_name: formData.user_name,
        from_email: formData.user_email,
        reply_to: formData.user_email,
        to_email: 'jazlanmuhd123@gmail.com',
      };

      await emailjs.send('service_g943gyn', 'template_imyi1rs', templateParams);
      window.alert('Message sent successfully!');
      setFormData({ user_name: '', user_email: '', message: '' });
    } catch (error) {
      window.alert('Failed to send message. Please try again.');
      console.error(error);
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
          <div className="menu-toggle" onClick={() => setIsMenuOpen((prev) => !prev)}>
            <i className="fas fa-bars" />
          </div>
          <ul className={isMenuOpen ? 'active' : ''}>
            <li><a href="#home" onClick={(event) => handleNavClick(event, 'home')}>Home</a></li>
            <li><a href="#about" onClick={(event) => handleNavClick(event, 'about')}>About</a></li>
            <li><a href="#projects" onClick={(event) => handleNavClick(event, 'projects')}>Projects</a></li>
            <li><a href="#contact-me" onClick={(event) => handleNavClick(event, 'contact-me')}>Contact</a></li>
          </ul>
        </nav>
      </header>

      <section id="home" className="hero">
        <div className="hero-content fade-in">
          <h1 className="typewriter-line">
            Hello, I am <span id="typewriter-text">{typedText}</span>
          </h1>
          <p className="hero-subtext">Code with purpose, design with passion.</p>
        </div>
      </section>

      <section id="about" className="about-modern section fade-in">
        <div className="container about-grid">
          <div className="about-photo">
            <img src="/img/Lan.jpg" alt="Muhammad Jazlan" />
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

      <section id="projects" className="projects-section section fade-in">
        <div className="container">
          <h2 className="section-title">Projects</h2>
          <div className="project-grid-modern">
            {projects.map((project) => (
              <div className="project-card-modern" key={project.title}>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="project-tags">
                  {project.tags.map((tag) => <span key={tag}>{tag}</span>)}
                </div>
                <div className="project-links">
                  <a href={project.url} className="btn-outline" target="_blank" rel="noreferrer">
                    <i className="fab fa-github" /> Preview on GitHub
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="contact-me" className="contact-section fade-in">
        <div className="container contact-grid">
          <div className="contact-info-left">
            <h2 className="section-title">Contact Me</h2>
            <div className="contact-details">
              <p>
                <i className="fas fa-paper-plane" />
                <a href="mailto:jazlanmuhd123@gmail.com?subject=Portfolio%20Contact">
                  jazlanmuhd123@gmail.com
                </a>
              </p>
              <p>
                <i className="fab fa-github" />
                <a href="https://github.com/jazlannnn" target="_blank" rel="noreferrer">
                  github.com/jazlannnn
                </a>
              </p>
              <p>
                <i className="fab fa-linkedin" />
                <a
                  href="https://www.linkedin.com/in/muhammad-jazlan-6207aa264/"
                  target="_blank"
                  rel="noreferrer"
                >
                  linkedin.com/in/muhammad-jazlan
                </a>
              </p>
              <p>
                <i className="fab fa-twitter" />
                <a href="https://x.com/jazlannnn_" target="_blank" rel="noreferrer">
                  twitter.com/jazlannnn_
                </a>
              </p>
              <p>
                <i className="fab fa-instagram" />
                <a href="https://www.instagram.com/jazlan19_/?hl=en" target="_blank" rel="noreferrer">
                  @jazlan19_
                </a>
              </p>
            </div>
          </div>

          <div className="contact-form">
            <form id="contact-form" onSubmit={handleSubmit}>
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
              <button type="submit" className="btn-submit">Submit</button>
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
