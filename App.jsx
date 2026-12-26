import React, { useState } from 'react';
import {
  ArrowDownRight, ArrowRight, ArrowUpRight, BrainCircuit, Code2, Github,
  Linkedin, Mail, Menu, X, Sparkles, Terminal, Workflow, Layers3, Cpu,
  ExternalLink, Send, Download, ChevronRight
} from 'lucide-react';

const projects = [
  {
    number: '01', type: 'PROMPT ENGINEERING', title: 'Prompt Engineering Playground',
    description: 'A space to experiment with prompt structures, compare variations and document what makes an instruction effective.',
    tags: ['Prompt Design', 'LLMs', 'Evaluation'], status: 'PLANNED', icon: BrainCircuit
  },
  {
    number: '02', type: 'AI & PRODUCTIVITY', title: 'AI Workflow Assistant',
    description: 'A concept for turning repeatable tasks into clear, structured AI-assisted workflows.',
    tags: ['AI Workflows', 'Automation', 'Python'], status: 'PLANNED', icon: Workflow
  },
  {
    number: '03', type: 'DATA & PYTHON', title: 'Data Analytics Projects',
    description: 'A collection of analytical exercises and projects exploring data preparation, Python and communicating insights.',
    tags: ['Python', 'Data Analytics', 'Visualization'], status: 'IN PROGRESS', icon: Terminal
  }
];

const skills = [
  { group: 'AI & PROMPTING', items: ['Prompt Engineering', 'Generative AI', 'LLM Fundamentals', 'AI Tool Exploration'] },
  { group: 'PROGRAMMING', items: ['Python', 'JavaScript', 'HTML', 'CSS'] },
  { group: 'DATA & TOOLS', items: ['Data Analytics', 'SQL', 'Git', 'GitHub', 'VS Code'] },
  { group: 'DEVELOPMENT', items: ['React', 'MERN Fundamentals', 'DevOps Fundamentals'] }
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);
  const nav = [['About', '#about'], ['Skills', '#skills'], ['Projects', '#projects'], ['Journey', '#journey'], ['Contact', '#contact']];

  return (
    <div className="site-shell">
      <div className="ambient ambient-one" /><div className="ambient ambient-two" />
      <header className="topbar">
        <a className="brand" href="#home" onClick={closeMenu}><span className="brand-mark">P<span>.</span></span><span>PARVEEN SAYYED</span></a>
        <button className="menu-toggle" aria-label="Toggle navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
        <nav className={menuOpen ? 'nav-links open' : 'nav-links'}>
          {nav.map(([label, href]) => <a key={label} href={href} onClick={closeMenu}>{label}</a>)}
          <a className="nav-cta" href="#contact" onClick={closeMenu}>Let's connect <ArrowUpRight size={15}/></a>
        </nav>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <div className="eyebrow"><span className="live-dot"/> OPEN TO LEARNING & OPPORTUNITIES</div>
            <h1>Ideas into<br/><span className="gradient-text">intelligent</span><br/>experiences<span className="period">.</span></h1>
            <p className="hero-lede">Hi, I'm <strong>Parveen Sayyed</strong> — an aspiring Prompt Engineer exploring the intersection of AI, language and technology.</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">Explore my work <ArrowUpRight size={17}/></a>
              <a className="button button-quiet" href="#about">More about me <ArrowDownRight size={17}/></a>
            </div>
            <div className="hero-meta"><span><i/> PROMPT ENGINEERING</span><span><i/> GENERATIVE AI</span><span><i/> PYTHON</span></div>
          </div>
          <div className="hero-art" aria-label="Abstract AI visual">
            <div className="orbit orbit-a"/><div className="orbit orbit-b"/><div className="orbit orbit-c"/>
            <div className="core-glow"/>
            <div className="core-card">
              <div className="core-top"><span className="tiny-label">THINK / BUILD / ITERATE</span><span className="core-status">● ACTIVE</span></div>
              <div className="brain-icon"><BrainCircuit size={82} strokeWidth={1.05}/></div>
              <div className="core-code"><span>prompt</span> <b>→</b> <span>possibility</span></div>
            </div>
            <div className="float-chip chip-one"><Sparkles size={15}/> Curiosity first</div>
            <div className="float-chip chip-two"><Cpu size={15}/> Human + AI</div>
            <div className="art-caption">EXPLORING WHAT'S POSSIBLE WITH AI</div>
          </div>
          <a className="scroll-cue" href="#about"><span/> SCROLL TO EXPLORE</a>
        </section>

        <section className="intro-strip">
          <div className="section-wrap strip-inner"><span>CURIOUS BY NATURE</span><div className="strip-line"/><span>BUILDING WITH INTENTION</span><div className="strip-line"/><span>LEARNING EVERY DAY</span></div>
        </section>

        <section className="section-wrap content-section" id="about">
          <div className="section-heading"><div><span className="section-index">01 / ABOUT</span><h2>A little about<br/><span className="gradient-text">my journey.</span></h2></div><p className="heading-note">Technology keeps evolving. So do I.</p></div>
          <div className="about-grid">
            <div className="about-main">
              <p className="large-copy">I'm a Computer Science graduate with a growing interest in <em>Prompt Engineering, Generative AI and practical problem-solving.</em></p>
              <p>I enjoy learning how to communicate clearly with AI systems, exploring new tools, and turning ideas into useful experiments. I'm currently strengthening my foundations in Python, data analytics and modern development.</p>
              <p>This portfolio is a living record of that journey — the things I'm learning, the projects I'm building and the questions I'm exploring.</p>
              <a className="text-link" href="https://github.com/Parveen-Sayyed3690" target="_blank" rel="noreferrer">Visit my GitHub <ArrowUpRight size={16}/></a>
            </div>
            <div className="about-side">
              <div className="info-card"><span className="card-kicker">EDUCATION</span><strong>B.Sc. Computer Science</strong><span>Andhra University</span></div>
              <div className="info-card"><span className="card-kicker">CURRENT FOCUS</span><strong>Prompt Engineering & AI</strong><span>Learning through practice</span></div>
              <div className="info-card"><span className="card-kicker">APPROACH</span><strong>Stay curious. Build. Improve.</strong><span>One project at a time</span></div>
            </div>
          </div>
        </section>

        <section className="section-wrap content-section" id="skills">
          <div className="section-heading"><div><span className="section-index">02 / TOOLKIT</span><h2>Things I'm<br/><span className="gradient-text">working with.</span></h2></div><p className="heading-note">A growing toolkit, built one skill at a time.</p></div>
          <div className="skills-grid">
            {skills.map((s, i) => <div className="skill-card" key={s.group}><div className="skill-card-top"><span>0{i+1}</span><Layers3 size={18}/></div><h3>{s.group}</h3><div className="skill-pills">{s.items.map(item => <span key={item}>{item}</span>)}</div></div>)}
          </div>
          <p className="small-disclaimer">Skills represent areas of learning and exploration; proficiency grows through hands-on projects.</p>
        </section>

        <section className="projects-section" id="projects">
          <div className="section-wrap content-section">
            <div className="section-heading"><div><span className="section-index">03 / SELECTED WORK</span><h2>Ideas worth<br/><span className="gradient-text">making real.</span></h2></div><p className="heading-note">A selection of work in progress and ideas on my build list.</p></div>
            <div className="project-list">
              {projects.map(p => { const Icon = p.icon; return <article className="project-card" key={p.number}>
                <div className="project-number">{p.number}</div><div className="project-icon"><Icon size={25}/></div>
                <div className="project-info"><span className="project-type">{p.type}</span><h3>{p.title}</h3><p>{p.description}</p><div className="project-tags">{p.tags.map(t => <span key={t}>{t}</span>)}</div></div>
                <div className="project-end"><span className={p.status === 'IN PROGRESS' ? 'status status-progress' : 'status'}>{p.status}</span><ArrowUpRight size={20}/></div>
              </article>})}
            </div>
            <div className="project-footnote"><span className="live-dot"/> Projects will be linked here as they are completed and published.</div>
          </div>
        </section>

        <section className="section-wrap content-section" id="journey">
          <div className="section-heading"><div><span className="section-index">04 / THE JOURNEY</span><h2>Always in<br/><span className="gradient-text">progress.</span></h2></div><p className="heading-note">Learning is not a destination. It's a practice.</p></div>
          <div className="journey-grid">
            <div className="journey-item"><span className="journey-dot"/><span className="journey-label">FOUNDATION</span><h3>Computer Science</h3><p>Completed a B.Sc. in Computer Science at Andhra University.</p></div>
            <div className="journey-item"><span className="journey-dot"/><span className="journey-label">EXPLORATION</span><h3>Development & Data</h3><p>Exploring Python, data analytics, web development and software tools.</p></div>
            <div className="journey-item"><span className="journey-dot"/><span className="journey-label">CURRENT CHAPTER</span><h3>Prompt Engineering & AI</h3><p>Studying prompting techniques, LLM concepts and AI-powered workflows.</p></div>
          </div>
          <div className="cert-note"><Sparkles size={18}/><p><strong>Certifications & achievements</strong><br/>This section is ready for verified certificates, accreditations and accomplishments as you add them.</p></div>
        </section>

        <section className="contact-section" id="contact">
          <div className="section-wrap contact-inner">
            <span className="section-index">05 / SAY HELLO</span>
            <h2>Have an idea?<br/><span className="gradient-text">Let's connect.</span></h2>
            <p>I'm always interested in learning, sharing ideas and connecting with people working around AI and technology.</p>
            <div className="contact-actions">
              <a className="button button-primary" href="mailto:sayyedparveen3690@gmail.com"><Mail size={17}/> Email me <ArrowUpRight size={16}/></a>
              <a className="button button-outline" href="https://www.linkedin.com/in/parveen-sayyed-48b418366/" target="_blank" rel="noreferrer"><Linkedin size={17}/> LinkedIn <ArrowUpRight size={16}/></a>
              <a className="button button-outline" href="https://github.com/Parveen-Sayyed3690" target="_blank" rel="noreferrer"><Github size={17}/> GitHub <ArrowUpRight size={16}/></a>
            </div>
            <div className="contact-orb"><Send size={34}/></div>
          </div>
        </section>
      </main>

      <footer className="footer section-wrap"><a className="brand" href="#home"><span className="brand-mark">P<span>.</span></span><span>PARVEEN SAYYED</span></a><span>Designed with curiosity & built with intention.</span><a href="#home" className="back-top">BACK TO TOP ↑</a></footer>
    </div>
  );
}

export default App;
