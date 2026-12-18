import React from 'react';
import { profile, projects, skills, education, experience, training, certificates, achievements } from './data';
import './portfolio-print.css';

function Page({ number, title, children }) {
    return <section className="book-page">
        <header className="book-header">VB. / PORTFOLIO <span>{profile.name}</span></header>
        {title && <h2>{title}</h2>}
        <div className="book-body">{children}</div>
        <div className="book-footer">{profile.name} <span>{String(number).padStart(2, '0')}</span></div>
    </section>;
}

function Entries({ items }) {
    return items.map(([name, date, description]) => <div className="book-entry" key={name}>
        <h3>{name}</h3><small>{date}</small><p>{description}</p>
    </div>);
}

export default function PortfolioPDF() {
    const groups = ['Artificial Intelligence', 'Software Development', 'Machine Learning', 'Data Engineering'];
    const projectPages = groups.flatMap(category => {
        const items = projects.filter(p => p.category === category);
        return Array.from({ length: Math.ceil(items.length / 3) }, (_, i) => ({ category, items: items.slice(i * 3, i * 3 + 3), continued: i > 0 }));
    });
    return <div className="portfolio-book">
        <Page number={1}>
            <div className="book-cover">
                <div><div className="book-kicker">PROFESSIONAL PORTFOLIO</div><h1>{profile.name}</h1><h3>Aspiring Software & AI Engineer</h3><p>Curiosity is my starting point, code is my playground, and building something meaningful is what keeps me going.</p></div>
                {(profile.aboutPhoto || profile.photo) && <img src={profile.aboutPhoto || profile.photo} alt={profile.name} />}
            </div>
            <div className="book-contact"><a href={'mailto:' + profile.email}>{profile.email}</a><span>{profile.phone}</span><span>{profile.location}</span>{profile.linkedin && <a href={profile.linkedin}>LinkedIn</a>}{profile.github && <a href={profile.github}>GitHub</a>}</div>
            <h2>It usually starts with a “What if?”</h2>
            <p>What if a computer could understand what makes someone the right fit for a job? What if an employee could get answers without waiting for someone to respond? What if I could teach a model using a dataset I created myself?</p>
            <p>That's how most of my projects begin — with curiosity, a question and the urge to figure things out. I enjoy the entire process of building something, from the excitement of a new idea to the frustrating bugs and those little moments when everything finally works.</p>
            <p>My goal is to become an engineer who understands how to turn technology into something genuinely useful.</p>
            <div className="book-index">{groups.map(g => <div key={g}><strong>{projects.filter(p => p.category === g).length}</strong>{g}</div>)}</div>
        </Page>
        <Page number={2} title="Professional journey">
            <h4>Experience</h4><Entries items={experience}/>
            <h4>Training & professional development</h4><Entries items={training}/>
            <h4>Education</h4>{education.map(([name, degree, date, grade]) => <div className="book-entry" key={name}><h3>{name}</h3><p>{degree} · {grade}</p><small>{date}</small></div>)}
        </Page>
        <Page number={3} title="Technical toolkit">
            <div className="book-grid">{Object.entries(skills).map(([name, values]) => <div className="book-skill" key={name}><h3>{name}</h3><p>{Array.isArray(values) ? values.join(' · ') : values}</p></div>)}</div>
            <h4>Achievements & activities</h4>{achievements.map(([id, name, description]) => <div className="book-entry" key={id}><h3>{name}</h3><p>{description}</p></div>)}
        </Page>
        {projectPages.map(({category, items, continued}, i) => <Page key={i} number={i + 4} title={category + (continued ? ' / continued' : '')}>
            {items.map(p => <article className="book-project" key={p.name}><div className="book-kicker">PROJECT {String(projects.indexOf(p) + 1).padStart(2, '0')}</div><h3>{p.name}</h3><p>{p.summary}</p><p>{p.details}</p><div className="book-stack">{p.stack}</div>{p.repo && <a href={p.repo}>View source on GitHub ↗</a>}{p.demo && <a href={p.demo}>Live demo ↗</a>}</article>)}
        </Page>)}
        <Page number={projectPages.length + 4} title="Certifications & courses">
            <div className="book-grid">{certificates.map(c => <div className="book-skill" key={c.name}><h3>{c.name}</h3><p>{c.issuer}</p></div>)}</div>
        </Page>
    </div>;
}
