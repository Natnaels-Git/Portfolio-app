import Image from "next/image";
const skills = [
  { title: "Cloud Computing", tools: "AWS · EC2 · S3 · RDS · Lambda · Amplify" },
  { title: "Infrastructure as Code", tools: "Terraform · AWS CDK · CloudFormation" },
  { title: "DevOps & CI/CD", tools: "Git · GitHub · GitHub Actions · OIDC" },
  { title: "Networking & Security", tools: "VPC · IAM · ALB · Route 53 · Secrets Manager" },
  { title: "Programming & Scripting", tools: "TypeScript · Bash · YAML" },
  { title: "Systems & Monitoring", tools: "Linux · AWS CLI · CloudWatch" },
];

const projects = [
  {
    number: "01",
    title: "TechHealth Cloud Migration",
    category: "AWS CDK / Infrastructure as Code",
    description:
      "Designed and deployed AWS infrastructure with automated CI/CD, secure networking, EC2 Auto Scaling, load balancing, and an isolated RDS database.",
    technologies: [
      "AWS CDK",
      "TypeScript",
      "EC2",
      "VPC",
      "RDS",
      "ALB",
      "GitHub Actions",
    ],
    status: "Completed",
    repositories: [
      {
        label: "View GitHub Repository",
        url: "https://github.com/Natnaels-Git/techhealth-migration",
      },
    ],
  },
  {
    number: "02",
    title: "Automated Cloud Portfolio Website",
    category: "AWS Amplify / Infrastructure as Code / CI/CD",
    description:
      "Designed and deployed a cloud-hosted portfolio website with independent application and infrastructure CI/CD pipelines, secure OIDC authentication, automated infrastructure testing, and AWS CDK provisioning.",
    technologies: [
      "AWS Amplify",
      "AWS CDK",
      "TypeScript",
      "Next.js",
      "GitHub Actions",
      "CloudFormation",
      "IAM",
      "OIDC",
      "Secrets Manager",
      "Jest",
    ],
    status: "Completed",
    repositories: [
      {
        label: "Infrastructure Repository",
        url: "https://github.com/Natnaels-Git/portfolio-infrastructure",
      },
      {
        label: "Application Repository",
        url: "https://github.com/Natnaels-Git/Portfolio-app",
      },
    ],
  },
];;

export default function Home() {
  return (
    <main>
      {/* Navigation */}
      <header className="navbar">
        <div className="nav-container">
          <a href="#home" className="logo">
            NN<span>.</span>
          </a>

          <nav className="nav-links">
            <a href="#about">About</a>
            <a href="#skills">Skills</a>
            <a href="#projects">Projects</a>
            <a href="#experience">Experience</a>
            <a href="#contact">Contact</a>
          </nav>

          <a href="#contact" className="nav-button">
            Let&apos;s Connect ↗
          </a>
        </div>
      </header>

      {/* Hero Section */}
      <section id="home" className="hero">
        <div className="hero-container">
          <div className="hero-content">
            <div className="availability">
              <span className="status-dot"></span>
              CLOUD ENGINEERING & INFRASTRUCTURE
            </div>

            <p className="hero-greeting">Hello, I&apos;m</p>

            <h1>
              Natnael
              <br />
              <span>Negash.</span>
            </h1>

            <h2>Cloud Engineer | AWS & Infrastructure Automation</h2>

            <p className="hero-description">
              Building scalable cloud infrastructure, automating deployments,
              and turning complex technical requirements into practical
              cloud solutions.
            </p>

            <div className="hero-buttons">
              <a href="#projects" className="primary-button">
                Explore My Projects ↗
              </a>

              <a href="#about" className="secondary-button">
                More About Me
              </a>
            </div>

            <div className="hero-socials">
  <a
    href="https://github.com/Natnaels-Git"
    target="_blank"
    rel="noopener noreferrer"
  >
    GitHub ↗
  </a>

  <span>·</span>

  <a
    href="https://www.linkedin.com/in/natnael-negash-879770171"
    target="_blank"
    rel="noopener noreferrer"
  >
    LinkedIn ↗
  </a>

  <span>·</span>

  <a href="mailto:natnaelpr@gmail.com">
    natnaelpr@gmail.com ↗
  </a>
</div>
</div>

          <div className="hero-visual">
            <div className="portrait-frame">
             <div className="portrait-placeholder">
  <Image
    src="/profile.webp"
    alt="Natnael Negash - Cloud Engineer"
    fill
    priority
    className="profile-image"
    sizes="(max-width: 768px) 90vw, 400px"
  />
</div> 
              

              <div className="floating-card">
                <span className="floating-icon">☁</span>
                <div>
                  <strong>Cloud Infrastructure</strong>
                  <p>Design · Build · Automate</p>
                </div>
              </div>
            </div>

            <div className="hero-decoration"></div>
          </div>
        </div>

        <div className="hero-bottom">
          <span>BASED IN THE UNITED STATES</span>
          <span>SCROLL TO EXPLORE ↓</span>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="section about-section">
        <div className="section-container">
          <div className="section-label">01 / ABOUT ME</div>

          <div className="about-grid">
            <div>
              <h2 className="section-heading">
                From designing
                <br />
                <span>structures</span> to
                <br />
                building cloud
                <br />
                infrastructure.
              </h2>
            </div>

            <div className="about-content">
              <p>
                My professional journey began in architecture, where I
                developed a foundation in technical design, problem-solving,
                and complex project coordination.
              </p>

              <p>
                Driven by an interest in technology and infrastructure, I
                transitioned into cloud engineering, focusing on AWS,
                infrastructure automation, and modern cloud architecture.
              </p>

              <p>
                Today, I work on hands-on projects involving Infrastructure
                as Code, cloud networking, scalable compute environments,
                and automated deployment pipelines.
              </p>

              <p>
                My goal is to build reliable, secure, and scalable cloud
                solutions while continuously expanding my engineering
                capabilities.
              </p>

              <a href="#contact" className="text-link">
                Let&apos;s connect ↗
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="section skills-section">
        <div className="section-container">
          <div className="section-label">02 / TECHNICAL EXPERTISE</div>

          <h2 className="section-heading">
            Technologies I work <span>with.</span>
          </h2>

          <p className="section-intro">
            Tools and technologies I use to design, provision, automate,
            and manage cloud infrastructure.
          </p>

          <div className="skills-grid">
            {skills.map((skill) => (
              <div className="skill-card" key={skill.title}>
                <h3>{skill.title}</h3>
                <p>{skill.tools}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="section projects-section">
        <div className="section-container">
          <div className="section-label">03 / SELECTED WORK</div>

          <div className="projects-heading">
            <div>
              <h2 className="section-heading">
                Projects & <span>implementations.</span>
              </h2>

              <p className="section-intro">
                Practical cloud engineering projects demonstrating
                architecture, automation, and infrastructure development.
              </p>
            </div>

            <span className="project-count">{String(projects.length).padStart(2, "0")} PROJECTS</span>
          </div>

          <div className="projects-grid">
            {projects.map((project) => (
              <article className="project-card" key={project.number}>
                <div className="project-card-top">
                  <span>{project.number} / PROJECT</span>
                  <span className="project-status">{project.status}</span>
                </div>

                

                <p className="project-category">{project.category}</p>

                <h3>{project.title}</h3>

                <p className="project-description">
                  {project.description}
                </p>

                <div className="technology-tags">
                  {project.technologies.map((technology) => (
                    <span key={technology}>{technology}</span>
                  ))}
                </div>

                {project.repositories.length > 0 && (
  <div className="project-links">
    {project.repositories.map((repository) => (
      <a
        key={repository.url}
        href={repository.url}
        target="_blank"
        rel="noopener noreferrer"
        className="repository-button"
      >
        {repository.label} ↗
      </a>
    ))}
  </div>
)}
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="section experience-section">
        <div className="section-container">
          <div className="section-label">04 / PROFESSIONAL JOURNEY</div>

          <h2 className="section-heading">
            Experience & <span>growth.</span>
          </h2>

          <div className="experience-item">
            <div className="experience-date">APR 2026 — PRESENT</div>
            <div className="experience-details">
              <h3>Cloud Engineering & Infrastructure Automation</h3>
              <p>Cloud Engineer Academy · Professional Development</p>
              <p className="experience-description">Hands-on AWS architecture, infrastructure as code, networking, security and CI/CD projects.</p>
            </div>
          </div>
          <div className="experience-item">
            <div className="experience-date">MAR 2018 — JAN 2026</div>
            <div className="experience-details">
              <h3>Senior Architectural Advisor & Head of Design Department</h3>
              <p>Various Architectural Firms — Ethiopia</p>
              <p className="experience-description">Led design teams, coordinated multidisciplinary projects and developed architectural designs and technical documentation.</p>
            </div>
          </div>
          <div className="experience-item">
            <div className="experience-date">2018</div>
            <div className="experience-details">
              <h3>Bachelor’s Degree in Architecture</h3>
              <p>University of Gondar — Ethiopia</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="contact-section">
        <div className="section-container">
          <div className="section-label">05 / GET IN TOUCH</div>

          <h2>
            Have a project
            <br />
            in <span>mind?</span>
          </h2>

          <p>
            I&apos;m always interested in connecting with professionals,
            discussing cloud technologies, and exploring new opportunities.
          </p>

          <a href="mailto:natnaelpr@gmail.com" className="contact-button">
            Get in Touch ↗
          </a>

          <div className="contact-socials">
  <a
    href="https://github.com/Natnaels-Git"
    target="_blank"
    rel="noopener noreferrer"
  >
    GitHub ↗
  </a>

  <a
    href="https://www.linkedin.com/in/natnael-negash-879770171"
    target="_blank"
    rel="noopener noreferrer"
  >
    LinkedIn ↗
  </a>

  <a href="mailto:natnaelpr@gmail.com">
    natnaelpr@gmail.com ↗
  </a>
</div>
</div>
 </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-container">
          <a href="#home" className="logo">
            NN<span>.</span>
          </a>

          <p>Designed & built with Next.js and TypeScript.</p>

          <p>© 2026 Natnael Negash.</p>
        </div>
      </footer>
    </main>
  );
}