import Image from "next/image";
import { education } from "@/lib/portfolio-content";
import { email, employers, github, linkedin, projects, skills, work } from "@/lib/profile";
import { sitePath } from "@/lib/site-path";
import { HeaderMark } from "@/components/header-mark";
import { SectionNav } from "@/components/section-nav";
import "./profile.css";

const resume = sitePath("/Marco-Korcak-Resume.pdf");

function TimingComparison() {
  return <figure className="timing">
    <figcaption>Item-creation time</figcaption>
    <strong>≈83% <span>less time</span></strong>

    <div className="measure"><span>Before</span><i /><b>9 min</b></div>
    <div className="measure after"><span>Guided</span><i /><b>1.5 min</b></div>

  </figure>;
}

export default function Home() {
  return <div className="profile" id="home">
    <a className="skip-link" href="#main">Skip to content</a>
    <header className="mast"><a className="identity" href="#home"><HeaderMark />Marco Korcak</a>
      <SectionNav resume={resume} />
    </header>
    <main id="main">
      <section className="intro" aria-labelledby="intro-title"><div>
        <h1 id="intro-title">Hi, I’m Marco.</h1><p className="role">Software Engineer at Lowe’s</p>
        <p>I build full-stack applications and AI-powered systems that simplify enterprise operations and improve customer experiences. I&apos;m currently pursuing an MBA in Data Analytics at LSU Shreveport.</p>
        <p className="location">Charlotte, NC · Originally from New York</p>
        <div className="actions"><a className="resume" href={resume}>View résumé</a><a className="work-link" href="#work">Explore my work ↓</a></div>
      </div><figure className="portrait-block"><div className="intro-portrait"><Image src={sitePath("/images/marco-charlotte.webp")} alt="Marco Korcak overlooking the Charlotte skyline" width={1200} height={1600} unoptimized loading="eager" /></div><figcaption><a href={github}>GitHub ↗</a><a href={linkedin}>LinkedIn ↗</a></figcaption></figure></section>
      <section id="work" className="chapter"><h2>Professional Work</h2>
        {work.map((item, i) => <article className={i === 0 ? "work-row lead-story" : "work-row"} id={i === 0 ? "erp" : undefined} key={item.name}>
          <div><p className="field">{item.field}</p><h3>{item.name}</h3></div>
          <div className="work-copy"><p>{item.summary}</p><p className="stack">{item.stack}</p>
          <details><summary>Technical details<span className="sr-only"> to {item.name}</span></summary><p>{item.detail}</p></details></div>{i === 0 && <TimingComparison />}
        </article>)}</section>
      <section id="projects" className="chapter"><h2>Projects &amp; Research</h2><div className="projects-grid">
        {projects.map(item => <article key={item.name} className={item.image ? "project-feature" : undefined}>
          {item.image && item.recording && <video controls playsInline preload="none" aria-label="Pac-Man Remastered gameplay recording" poster={sitePath(item.image)} src={sitePath(item.recording)} />}
          <div>
            <h3>{item.name}</h3>
            <p>{item.body}</p>
            <p className="stack">{item.stack}</p>
            {item.url && <div className="actions"><a href={item.url}>{item.link} ↗</a></div>}
          </div>
        </article>)}
      </div></section>
      <section id="experience" className="chapter"><h2>Experience</h2>{employers.map(company => <article className="company" key={company.name}><h3>{company.name}</h3><div>{company.roles.map(([role, date, text]) => <div className="position" key={role}><p className="date">{date}</p><h4>{role}</h4>{text && <p>{text}</p>}</div>)}</div></article>)}</section>
      <section className="chapter"><h2>Education</h2>{education.map(item => <article className="degree" key={item.degree}><p className="date">{item.dates}</p><h3>{item.degree}</h3><p>{[item.concentration,item.school].filter(Boolean).join(" · ")}</p></article>)}</section>
      <section className="chapter"><h2>Technical Skills</h2><dl>{skills.map(([name, items]) => <div className="skill" key={name}><dt>{name}</dt><dd>{items}</dd></div>)}</dl></section>
    </main>
    <footer id="contact" className="chapter"><h2>Contact</h2><div className="actions"><a href={"mailto:" + email}>{email}</a><a href={linkedin}>LinkedIn ↗</a><a href={github}>GitHub ↗</a></div></footer>
  </div>;
}