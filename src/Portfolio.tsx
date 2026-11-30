import { useEffect, useRef, useState } from 'react'
import './Portfolio.css'
import portrait from './assets/images/profile_photo.jpg'
import suriyaHospitalImage from './assets/images/suriyahospital-img.png'
import vritikaAyurvedaImage from './assets/images/vritikadevi-img.png'

const experience = [
  {
    years: '2026 - Present',
    role: 'Web Developer',
    company: 'Z6 IT Technologies · Chennai',
    copy: 'Working as a Web Developer, building responsive and user-friendly websites using modern frontend and backend technologies. Involved in developing website interfaces, implementing functionality, integrating APIs, and working on real-time client projects.'
  },
  {
    years: '2025 - 2026',
    role: 'Full stack Developer, Intern',
    company: 'Uniq Technologies · Chennai',
    copy: 'Completed a six-month internship as a Full Stack Developer, gaining hands-on experience in developing web applications and working on real-time projects. Worked with Java, Spring Boot, JSP, Servlets, HTML, CSS, JavaScript, and MySQL to build responsive interfaces and implement backend functionality. Strengthened problem-solving skills and gained practical experience in full-stack development.',
  },
]

const education = [
  {
    years: '2022 - 2025',
    role: 'B.Sc Computer Science',
    company: 'Manonmaniam Sundaranar University',
    copy: 'Graduated with a Bachelor of Science degree in Computer Science, gaining knowledge of programming, database management, software development, and computer fundamentals.',
  },
//   {
//     years: '2011 - 2015',
//     role: 'BA Communication Design',
//     company: 'Hamburg School of Design',
//     copy: 'Focus on typography, information hierarchy, and design fundamentals.',
//   },
]

const skills = [
  ['HTML & CSS', '95%', 'yellow'],
  ['JavaScript', '92%', 'red'],
  ['React.js', '90%', 'aqua'],
  ['PHP', '88%', 'orange'],
  ['Node js', '85%', 'red'],
  ['MongoDB & MySQL', '94%', 'aqua'],
] as const

const featuredProject = {
  image: suriyaHospitalImage,
  code: 'P.01 — 2026',
  title: 'Suriya Hospital – Healthcare Website Development',
  copy: 'Developed a responsive healthcare website for Suriya Hospital, Tenkasi, to showcase hospital facilities, medical services, treatments, and doctor information. Implemented user-friendly navigation, enquiry forms, and informative content to help patients easily access hospital information and connect with the hospital.',
  role: 'Web Developer',
  platform: 'PHP Full Stack',
  year: '2026',
  outcome: '+100% task completion',
}

const projects = [
  {
    code: 'P.02 — 2026',
    title: 'Vritika Devi – Ayurveda Healthcare Website',
    copy: 'Designed and developed a responsive website for Vritika Devi, an Ayurveda healthcare platform, to present treatment services, healthcare information, and clinic details. Implemented an interactive contact form with email integration to help visitors submit enquiries and connect with the clinic easily.',
    image: vritikaAyurvedaImage,
    alt: 'Vritika Devi Ayurveda website homepage',
    role: 'Web Developer',
    platform: 'PHP Full Stack',
    year: '2026',
    outcome: '+100% task completion',
  },
]

function Portfolio() {
  const [portraitInColor, setPortraitInColor] = useState(false)
  const [skillsVisible, setSkillsVisible] = useState(() => typeof IntersectionObserver === 'undefined')
  const skillsRowRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const skillsRow = skillsRowRef.current
    if (!skillsRow || typeof IntersectionObserver === 'undefined') return

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setSkillsVisible(true)
        observer.disconnect()
      }
    }, { threshold: 0.2 })

    observer.observe(skillsRow)
    return () => observer.disconnect()
  }, [])

  return (
    <div className="portfolio" id="top">
      <header className="topbar">
        <a className="brand" href="/#top" aria-label="Zayn home">
          <span className="brand-dot" />
          <strong>Athisakthi</strong>
          <span>Web Developer</span>
        </a>
        <nav aria-label="Main navigation">
          <a href="/#experience">Experience</a>
          <a href="/#projects">Projects</a>
          <a href="/#contact">Contact</a>
        </nav>
      </header>

      <main>
        <section className="hero" aria-labelledby="welcome-title">
          <div className="portrait-wrap">
            <span className="corner corner-tl" />
            <span className="corner corner-tr" />
            <span className="corner corner-bl" />
            <span className="corner corner-br" />
            <button
              className={`portrait-circle${portraitInColor ? ' is-color' : ''}`}
              type="button"
              aria-label={portraitInColor ? 'Show profile photo in grayscale' : 'Show profile photo in color'}
              aria-pressed={portraitInColor}
              onClick={() => setPortraitInColor((current) => !current)}
            >
              <img src={portrait} alt="Athisakthi, Web Developer" />
            </button>
            <p> — ATHISAKTHI, WEB DEVELOPER, CHENNAI</p>
          </div>

          <div className="hero-copy">
            <h1 id="welcome-title">Welcome</h1>
            <h2>Hi, I'm Athisakthi A</h2>
            <p className="hero-role">Web Developer | Full Stack Developer</p>
            <p>
              I&apos;m a passionate Web Developer who enjoys creating modern, responsive, and
              user-friendly web experiences. With hands-on experience in frontend and backend
              development, I focus on building functional websites, developing interactive
              interfaces, and turning creative ideas into real-world digital solutions.
            </p>
            <p>
              <strong>My Technologies:</strong> 
            </p>
            <p>React.js · JavaScript · HTML · CSS · PHP · Node.js
              · MongoDB · MySQL
            </p>
            <div className="action-row">
              <a className="action action-green" href="/#resume">Resume</a>
              <a className="action action-blue" href="/#experience">Experience</a>
              <a className="action action-black" href="/#contact">Let&apos;s talk</a>
            </div>
          </div>
        </section>

        <section className="resume-section" id="resume">
          <p className="section-index">01 — ROLE</p>
          <h2>Full stack &<br />Web Developer</h2>
          <div className="section-rule" />

          <div className="resume-row" id="experience">
            <div className="resume-label">
              <p className="sub-index">02 – Experience</p>
              <h3>Where I&apos;ve worked</h3>
              <p>Building real-world projects, developing technical skills, and gaining hands-on experience in web development.</p>
            </div>
            <div className="timeline">
              {experience.map((item) => (
                <article className="timeline-item" key={item.role}>
                  <p className="years">{item.years}</p>
                  <div>
                    <h4>{item.role}</h4>
                    <p className="company">{item.company}</p>
                    <p className="description">{item.copy}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <div className="resume-row">
            <div className="resume-label">
              <p className="sub-index">01.2 — EDUCATION</p>
              <h3>Where I studied</h3>
              <p>Building a strong foundation in computer science, programming, and software development through academic learning and practical projects.</p>
            </div>
            <div className="timeline">
              {education.map((item) => (
                <article className="timeline-item" key={item.role}>
                  <p className="years">{item.years}</p>
                  <div>
                    <h4>{item.role}</h4>
                    <p className="company">{item.company}</p>
                    <p className="description">{item.copy}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <div className="resume-row skills-row" ref={skillsRowRef}>
            <div className="resume-label">
              <p className="sub-index">01.3 — SKILLS</p>
              <h3>What I bring</h3>
              <p>A growing toolkit built through real-world projects, hands-on development, and continuous learning. Focused on creating responsive interfaces and reliable web applications.</p>
            </div>
            <div className="skills-grid">
              {skills.map(([name, score, color]) => (
                <div className="skill" key={name}>
                  <div className="skill-name">
                    <h4>{name}</h4>
                    <span>{score}</span>
                  </div>
                  <div className="skill-track">
                    <div className={`skill-fill ${color}`} style={{ width: skillsVisible ? score : '0%' }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="projects" id="projects" aria-labelledby="projects-title">
          <p className="section-index">02 — PROJECTS</p>
          <h2 id="projects-title">Selected work</h2>
          <p className="projects-intro">
            Two projects that show how I think: start with people, prototype early,
            measure honestly, and polish until it feels effortless.
          </p>

          <article className="featured-project">
            <div className="featured-image">
              <span className="corner corner-tl" />
              <span className="corner corner-tr" />
              <span className="corner corner-bl" />
              <span className="corner corner-br" />
              <div className="image-zoom featured-photo">
                <img src={featuredProject.image} alt="Suriya Hospital website homepage" />
              </div>
              <p>Project. 01 - SuriyaHospital , Website</p>
            </div>
            <div className="featured-copy">
              <p className="project-code">{featuredProject.code}</p>
              <h3>{featuredProject.title}</h3>
              <p className="project-description">{featuredProject.copy}</p>
              <div className="project-rule" />
              <dl className="project-facts">
                <div>
                  <dt>ROLE</dt>
                  <dd>{featuredProject.role}</dd>
                </div>
                <div>
                  <dt>PLATFORM</dt>
                  <dd>{featuredProject.platform}</dd>
                </div>
                <div>
                  <dt>YEAR</dt>
                  <dd>{featuredProject.year}</dd>
                </div>
                <div>
                  <dt>OUTCOME</dt>
                  <dd>{featuredProject.outcome}</dd>
                </div>
              </dl>
            </div>
          </article>

          {projects.map((project) => (
            <article className="featured-project" key={project.title}>
              <div className="featured-image">
                <span className="corner corner-tl" />
                <span className="corner corner-tr" />
                <span className="corner corner-bl" />
                <span className="corner corner-br" />
                <div className="image-zoom featured-photo">
                  <img src={project.image} alt={project.alt} />
                </div>
                <p>Project. 02 - VritikaDevi , Website</p>
              </div>
              <div className="featured-copy">
                <p className="project-code">{project.code}</p>
                <h3>{project.title}</h3>
                <p className="project-description">{project.copy}</p>
                <div className="project-rule" />
                <dl className="project-facts">
                  <div>
                    <dt>ROLE</dt>
                    <dd>{project.role}</dd>
                  </div>
                  <div>
                    <dt>PLATFORM</dt>
                    <dd>{project.platform}</dd>
                  </div>
                  <div>
                    <dt>YEAR</dt>
                    <dd>{project.year}</dd>
                  </div>
                  <div>
                    <dt>OUTCOME</dt>
                    <dd>{project.outcome}</dd>
                  </div>
                </dl>
              </div>
            </article>
          ))}
        </section>

        <section className="contact" id="contact" aria-labelledby="contact-title">
          <p className="section-index">03 — CONTACT</p>
          <h2 id="contact-title">Contact Details</h2>
          <div className="contact-layout">
            <aside className="contact-details">
              <div>
                <p>EMAIL</p>
                <a href="mailto:aathisakthi402@gmail.com">aathisakthi402@gmail.com</a>
              </div>
              <div>
                <p>PHONE</p>
                <a href="tel:+918667039636">+91 8667039636</a>
              </div>
              <div>
                <p>Location</p>
                <span>Chrompet, Chennai</span>
              </div>
              <div className="follow">
                <p>FOLLOW ME</p>
                <div>
                  <a href="https://www.linkedin.com/in/athisakthi/" aria-label="LinkedIn">in</a>
                  <a
                    className="github-icon"
                    href="https://github.com/Athisakthi"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub profile"
                    title="https://github.com/Athisakthi"
                  >
                    <img src="/github.svg" alt="" />
                  </a>
                </div>
              </div>
            </aside>
          </div>
        </section>

        <footer className="footer">
          <p className="copyright">© 2026 Designed & Built by AthiSakthi.</p>
          <p className="footer-role">Full-Stack Developer · Web-Developer</p>
        </footer>
      </main>
    </div>
  )
}

export default Portfolio
