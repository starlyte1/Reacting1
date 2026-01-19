import React, { useState, useEffect } from 'react';

// ============ MAIN APP ============
function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'skills', 'projects', 'contact'];
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      window.scrollTo({ top: element.offsetTop - 80, behavior: 'smooth' });
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <div className="portfolio-app">
      {/* Header */}
      <header className="header">
        <div className="container">
          <div className="nav-container">
            <a href="#home" className="logo">Portfolio</a>
            
            <button 
              className="mobile-menu-btn"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              <i className={`fas ${isMobileMenuOpen ? 'fa-times' : 'fa-bars'}`}></i>
            </button>

            <nav className={`nav ${isMobileMenuOpen ? 'open' : ''}`}>
              {['Home', 'About', 'Skills', 'Projects', 'Contact'].map((item) => {
                const id = item.toLowerCase();
                return (
                  <a
                    key={id}
                    href={`#${id}`}
                    className={`nav-link ${activeSection === id ? 'active' : ''}`}
                    onClick={() => scrollToSection(id)}
                  >
                    {item}
                  </a>
                );
              })}
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section id="home" className="hero">
        <div className="container">
          <div className="hero-content">
            <span className="subtitle">Hello, I'm</span>
            <h1 className="title">Alex Johnson</h1>
            <h2 className="role">Full Stack Developer</h2>
            <p className="description">
              I build exceptional digital experiences that are fast, accessible, 
              visually appealing, and responsive. Let's build something amazing together.
            </p>
            <div className="hero-buttons">
              <button 
                className="btn primary" 
                onClick={() => scrollToSection('contact')}
              >
                Get In Touch
              </button>
              <a href="#" className="btn secondary">
                <i className="fas fa-download" style={{ marginRight: '8px' }}></i>
                Download Resume
              </a>
            </div>
          </div>
          
          <a href="#about" className="scroll-down">
            <i className="fas fa-chevron-down"></i>
          </a>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="section about">
        <div className="container">
          <h2 className="section-title">About Me</h2>
          <div className="about-content">
            <div className="about-text">
              <p>
                Passionate software engineer with 5+ years of experience building 
                web applications and digital solutions. I specialize in React, 
                Node.js, and cloud technologies.
              </p>
              <p>
                My journey in tech started with a Computer Science degree and 
                evolved through various roles from frontend developer to full stack 
                engineer. I love turning complex problems into simple, beautiful, 
                and intuitive designs.
              </p>
            </div>
            
            <div className="features">
              <div className="feature">
                <div className="feature-icon">
                  <i className="fas fa-code"></i>
                </div>
                <h3>Clean Code</h3>
                <p>Writing maintainable, scalable, and well-documented code</p>
              </div>
              
              <div className="feature">
                <div className="feature-icon">
                  <i className="fas fa-users"></i>
                </div>
                <h3>Team Collaboration</h3>
                <p>Experienced in Agile methodologies and cross-functional teams</p>
              </div>
              
              <div className="feature">
                <div className="feature-icon">
                  <i className="fas fa-bullseye"></i>
                </div>
                <h3>Problem Solving</h3>
                <p>Strong analytical skills and creative solution finding</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="section skills">
        <div className="container">
          <h2 className="section-title">Skills & Technologies</h2>
          
          <div className="skills-grid">
            <div className="skill-category">
              <h3>Frontend</h3>
              {['React', 'TypeScript', 'JavaScript', 'HTML/CSS', 'Next.js', 'Tailwind'].map((skill) => (
                <div key={skill} className="skill-item">
                  <span>{skill}</span>
                  <div className="skill-bar">
                    <div 
                      className="skill-level" 
                      style={{ width: `${Math.floor(Math.random() * 30) + 70}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
            
            <div className="skill-category">
              <h3>Backend</h3>
              {['Node.js', 'Python', 'Express', 'MongoDB', 'PostgreSQL', 'REST APIs'].map((skill) => (
                <div key={skill} className="skill-item">
                  <span>{skill}</span>
                  <div className="skill-bar">
                    <div 
                      className="skill-level" 
                      style={{ width: `${Math.floor(Math.random() * 30) + 65}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
            
            <div className="skill-category">
              <h3>Tools & Others</h3>
              {['Git', 'Docker', 'AWS', 'CI/CD', 'Figma', 'Agile/Scrum'].map((skill) => (
                <div key={skill} className="skill-item">
                  <span>{skill}</span>
                  <div className="skill-bar">
                    <div 
                      className="skill-level" 
                      style={{ width: `${Math.floor(Math.random() * 30) + 60}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="section projects">
        <div className="container">
          <h2 className="section-title">My Projects</h2>
          
          <div className="projects-grid">
            {[
              {
                title: 'E-Commerce Platform',
                description: 'Full-featured online shopping platform with cart and payment integration',
                tech: ['React', 'Node.js', 'MongoDB', 'Stripe']
              },
              {
                title: 'Task Management App',
                description: 'Collaborative project management tool with real-time updates',
                tech: ['Next.js', 'TypeScript', 'Firebase']
              },
              {
                title: 'Weather Dashboard',
                description: 'Interactive weather application with forecasts and maps',
                tech: ['React', 'API', 'Chart.js']
              },
              {
                title: 'Fitness Tracker',
                description: 'Mobile fitness application with workout tracking',
                tech: ['React Native', 'Redux', 'Firebase']
              },
              {
                title: 'Blog Platform',
                description: 'Modern blogging platform with markdown support',
                tech: ['Next.js', 'Prisma', 'PostgreSQL']
              },
              {
                title: 'AI Content Generator',
                description: 'AI-powered content creation tool with templates',
                tech: ['React', 'OpenAI API', 'Node.js']
              }
            ].map((project, index) => (
              <div key={index} className="project-card">
                <div className="project-header">
                  <h3>{project.title}</h3>
                </div>
                <p className="project-desc">{project.description}</p>
                <div className="project-tech">
                  {project.tech.map((tech) => (
                    <span key={tech} className="tech-tag">{tech}</span>
                  ))}
                </div>
                <div className="project-links">
                  <a href="#" className="project-link">
                    <i className="fab fa-github"></i> Code
                  </a>
                  <a href="#" className="project-link">
                    <i className="fas fa-external-link-alt"></i> Live
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="section contact">
        <div className="container">
          <h2 className="section-title">Get In Touch</h2>
          
          <div className="contact-content">
            <div className="contact-info">
              <p>
                I'm currently open to new opportunities and interesting projects. 
                Whether you have a question or just want to say hi, I'll try my best 
                to get back to you!
              </p>
              
              <div className="contact-details">
                <div className="contact-item">
                  <i className="fas fa-envelope"></i>
                  <div>
                    <h4>Email</h4>
                    <p>hello@example.com</p>
                  </div>
                </div>
                
                <div className="contact-item">
                  <i className="fab fa-linkedin"></i>
                  <div>
                    <h4>LinkedIn</h4>
                    <p>linkedin.com/in/username</p>
                  </div>
                </div>
                
                <div className="contact-item">
                  <i className="fab fa-github"></i>
                  <div>
                    <h4>GitHub</h4>
                    <p>github.com/username</p>
                  </div>
                </div>
              </div>
            </div>
            
            <form className="contact-form">
              <div className="form-group">
                <input type="text" placeholder="Your Name" required />
              </div>
              
              <div className="form-group">
                <input type="email" placeholder="Your Email" required />
              </div>
              
              <div className="form-group">
                <input type="text" placeholder="Subject" required />
              </div>
              
              <div className="form-group">
                <textarea placeholder="Your Message" rows={5} required />
              </div>
              
              <button type="submit" className="btn primary">
                <i className="fas fa-paper-plane" style={{ marginRight: '8px' }}></i>
                Send Message
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <a href="#home" className="logo">Portfolio</a>
            <p>Building digital experiences that make a difference</p>
            
            <div className="social-links">
              <a href="#" className="social-link"><i className="fab fa-github"></i></a>
              <a href="#" className="social-link"><i className="fab fa-linkedin"></i></a>
              <a href="#" className="social-link"><i className="fas fa-envelope"></i></a>
            </div>
            
            <p className="copyright">
              © {new Date().getFullYear()} Alex Johnson. Made with <i className="fas fa-heart"></i> using React & TypeScript
            </p>
          </div>
        </div>
      </footer>

      {/* All CSS styles included in this file */}
      <style>{cssStyles}</style>
    </div>
  );
}

// ============ CSS STYLES ============
const cssStyles = `
  /* Global Styles */
  .portfolio-app {
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    line-height: 1.6;
    color: #1f2937;
    background-color: #f9fafb;
    scroll-behavior: smooth;
  }
  
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }
  
  .container {
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 1.5rem;
  }
  
  .section {
    padding: 5rem 0;
  }
  
  .section-title {
    font-size: 2.5rem;
    font-weight: 700;
    text-align: center;
    margin-bottom: 3rem;
    color: #1f2937;
    position: relative;
  }
  
  .section-title::after {
    content: '';
    position: absolute;
    bottom: -10px;
    left: 50%;
    transform: translateX(-50%);
    width: 60px;
    height: 4px;
    background: #3b82f6;
    border-radius: 2px;
  }
  
  .btn {
    display: inline-block;
    padding: 0.8rem 2rem;
    border-radius: 0.5rem;
    text-decoration: none;
    font-weight: 600;
    font-size: 1rem;
    border: none;
    cursor: pointer;
    transition: all 0.3s ease;
    display: inline-flex;
    align-items: center;
    justify-content: center;
  }
  
  .btn.primary {
    background: #3b82f6;
    color: white;
  }
  
  .btn.primary:hover {
    background: #2563eb;
    transform: translateY(-2px);
    box-shadow: 0 10px 20px rgba(37, 99, 235, 0.2);
  }
  
  .btn.secondary {
    background: transparent;
    border: 2px solid #3b82f6;
    color: #3b82f6;
  }
  
  .btn.secondary:hover {
    background: #3b82f6;
    color: white;
  }
  
  /* Header */
  .header {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    background: white;
    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
    z-index: 1000;
  }
  
  .nav-container {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 1rem 0;
  }
  
  .logo {
    font-size: 1.8rem;
    font-weight: 700;
    color: #3b82f6;
    text-decoration: none;
  }
  
  .nav {
    display: flex;
    gap: 2rem;
    align-items: center;
  }
  
  .nav-link {
    color: #4b5563;
    text-decoration: none;
    font-weight: 500;
    transition: color 0.3s;
    position: relative;
  }
  
  .nav-link:hover,
  .nav-link.active {
    color: #3b82f6;
  }
  
  .nav-link.active::after {
    content: '';
    position: absolute;
    bottom: -5px;
    left: 0;
    width: 100%;
    height: 2px;
    background: #3b82f6;
  }
  
  .mobile-menu-btn {
    display: none;
    background: none;
    border: none;
    font-size: 1.5rem;
    color: #4b5563;
    cursor: pointer;
  }
  
  /* Hero */
  .hero {
    min-height: 100vh;
    display: flex;
    align-items: center;
    padding-top: 80px;
    background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
  }
  
  .hero-content {
    max-width: 600px;
  }
  
  .subtitle {
    display: block;
    font-size: 1.2rem;
    color: #3b82f6;
    margin-bottom: 0.5rem;
    font-weight: 500;
  }
  
  .title {
    font-size: 3.5rem;
    font-weight: 800;
    line-height: 1.1;
    margin-bottom: 1rem;
    color: #1f2937;
  }
  
  .role {
    font-size: 1.8rem;
    color: #6b7280;
    margin-bottom: 1.5rem;
    font-weight: 500;
  }
  
  .description {
    font-size: 1.2rem;
    color: #6b7280;
    margin-bottom: 2.5rem;
    line-height: 1.8;
  }
  
  .hero-buttons {
    display: flex;
    gap: 1rem;
    flex-wrap: wrap;
  }
  
  .scroll-down {
    position: absolute;
    bottom: 2rem;
    left: 50%;
    transform: translateX(-50%);
    font-size: 2rem;
    color: #3b82f6;
    animation: bounce 2s infinite;
  }
  
  @keyframes bounce {
    0%, 20%, 50%, 80%, 100% {
      transform: translateX(-50%) translateY(0);
    }
    40% {
      transform: translateX(-50%) translateY(-10px);
    }
    60% {
      transform: translateX(-50%) translateY(-5px);
    }
  }
  
  /* About */
  .about-content {
    display: grid;
    gap: 3rem;
  }
  
  .about-text p {
    font-size: 1.1rem;
    color: #4b5563;
    margin-bottom: 1.5rem;
    line-height: 1.8;
  }
  
  .features {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
    gap: 2rem;
  }
  
  .feature {
    background: white;
    padding: 2rem;
    border-radius: 1rem;
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
    text-align: center;
    transition: transform 0.3s;
  }
  
  .feature:hover {
    transform: translateY(-5px);
  }
  
  .feature-icon {
    font-size: 2.5rem;
    color: #3b82f6;
    margin-bottom: 1rem;
  }
  
  .feature h3 {
    font-size: 1.3rem;
    margin-bottom: 0.8rem;
    color: #1f2937;
  }
  
  .feature p {
    color: #6b7280;
    font-size: 0.95rem;
  }
  
  /* Skills */
  .skills-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
    gap: 3rem;
  }
  
  .skill-category h3 {
    font-size: 1.5rem;
    margin-bottom: 1.5rem;
    color: #1f2937;
  }
  
  .skill-item {
    margin-bottom: 1.5rem;
  }
  
  .skill-item span {
    display: block;
    margin-bottom: 0.5rem;
    font-weight: 500;
  }
  
  .skill-bar {
    height: 8px;
    background: #e5e7eb;
    border-radius: 4px;
    overflow: hidden;
  }
  
  .skill-level {
    height: 100%;
    background: #3b82f6;
    border-radius: 4px;
    transition: width 1s ease-in-out;
  }
  
  /* Projects */
  .projects-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
    gap: 2rem;
  }
  
  .project-card {
    background: white;
    border-radius: 1rem;
    padding: 2rem;
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
    transition: all 0.3s;
  }
  
  .project-card:hover {
    transform: translateY(-10px);
    box-shadow: 0 20px 40px rgba(0, 0, 0, 0.15);
  }
  
  .project-header h3 {
    font-size: 1.3rem;
    margin-bottom: 1rem;
    color: #1f2937;
  }
  
  .project-desc {
    color: #6b7280;
    margin-bottom: 1.5rem;
    line-height: 1.6;
  }
  
  .project-tech {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
    margin-bottom: 1.5rem;
  }
  
  .tech-tag {
    background: #e0e7ff;
    color: #3b82f6;
    padding: 0.3rem 0.8rem;
    border-radius: 2rem;
    font-size: 0.85rem;
    font-weight: 500;
  }
  
  .project-links {
    display: flex;
    gap: 1rem;
  }
  
  .project-link {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    color: #3b82f6;
    text-decoration: none;
    font-weight: 500;
    font-size: 0.9rem;
  }
  
  .project-link:hover {
    text-decoration: underline;
  }
  
  /* Contact */
  .contact-content {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 4rem;
  }
  
  .contact-info p {
    font-size: 1.1rem;
    color: #4b5563;
    margin-bottom: 2rem;
    line-height: 1.8;
  }
  
  .contact-details {
    display: flex;
    flex-direction: column;
    gap: 1.5rem;
  }
  
  .contact-item {
    display: flex;
    align-items: center;
    gap: 1rem;
  }
  
  .contact-item i {
    font-size: 1.5rem;
    color: #3b82f6;
  }
  
  .contact-item h4 {
    font-size: 1.1rem;
    margin-bottom: 0.3rem;
    color: #1f2937;
  }
  
  .contact-item p {
    color: #6b7280;
    margin: 0;
    font-size: 1rem;
  }
  
  .contact-form {
    display: flex;
    flex-direction: column;
    gap: 1.5rem;
  }
  
  .form-group input,
  .form-group textarea {
    width: 100%;
    padding: 1rem;
    border: 2px solid #e5e7eb;
    border-radius: 0.5rem;
    font-size: 1rem;
    transition: border-color 0.3s;
  }
  
  .form-group input:focus,
  .form-group textarea:focus {
    outline: none;
    border-color: #3b82f6;
  }
  
  /* Footer */
  .footer {
    background: #1f2937;
    color: white;
    padding: 3rem 0;
  }
  
  .footer-content {
    text-align: center;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 1.5rem;
  }
  
  .footer .logo {
    color: white;
  }
  
  .footer p {
    color: #d1d5db;
    max-width: 600px;
  }
  
  .social-links {
    display: flex;
    gap: 1.5rem;
  }
  
  .social-link {
    color: white;
    font-size: 1.5rem;
    transition: color 0.3s;
  }
  
  .social-link:hover {
    color: #3b82f6;
  }
  
  .copyright {
    margin-top: 1rem;
    font-size: 0.9rem;
    color: #9ca3af;
  }
  
  .copyright i {
    color: #ef4444;
    margin: 0 0.3rem;
  }
  
  /* Responsive */
  @media (max-width: 768px) {
    .mobile-menu-btn {
      display: block;
    }
    
    .nav {
      position: fixed;
      top: 70px;
      left: 0;
      right: 0;
      background: white;
      flex-direction: column;
      padding: 2rem;
      box-shadow: 0 10px 20px rgba(0, 0, 0, 0.1);
      transform: translateY(-100%);
      opacity: 0;
      visibility: hidden;
      transition: all 0.3s;
    }
    
    .nav.open {
      transform: translateY(0);
      opacity: 1;
      visibility: visible;
    }
    
    .title {
      font-size: 2.5rem;
    }
    
    .role {
      font-size: 1.5rem;
    }
    
    .hero-buttons {
      justify-content: center;
    }
    
    .contact-content {
      grid-template-columns: 1fr;
      gap: 3rem;
    }
    
    .skills-grid {
      grid-template-columns: 1fr;
    }
    
    .section {
      padding: 3rem 0;
    }
    
    .section-title {
      font-size: 2rem;
    }
  }
`;

export default App;