
// ==================================================
// 1. IMPORTS
// ==================================================

import React, { useState, useEffect } from 'react';

import { createRoot } from 'react-dom/client';

import {
    profile,
    projects,
    skills,
    education,
    experience,
    training,
    certificates,
    achievements
} from './data';

import './style.css';
import PortfolioPDF from './PortfolioPDF';

// ==================================================
// 2. HELPER FUNCTIONS
// ==================================================

// Display technology and skill tags

const tags = (skills) => (
    <div className="tags">

        {skills.split(', ').map((skill) => (
            <span key={skill}>
                {skill}
            </span>
        ))}

    </div>
);


// Generate project URL slug

const slug = (project) =>
    project.name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-');


// ==================================================
// 3. NAVIGATION LINKS AND PROJECT CATEGORIES
// ==================================================

const links = [
    ['Home', '#/'],
    ['Work', '#/work'],
    ['About Me', '#/about']
];


const categories = [
    'All Projects',
    'Artificial Intelligence',
    'Software Development',
    'Machine Learning',
    'Data Engineering'
];


// ==================================================
// 4. PORTRAIT COMPONENT
// ==================================================

// Accepts a different photograph for each page

function Portrait({ photo = profile.photo }) {

    return (

        <div className="portrait tile">

            {photo ? (

                <img
                    src={photo}
                    alt={profile.name}
                />

            ) : (

                <div className="monogram">
                    VB<span>.</span>
                </div>

            )}

        </div>

    );

}


// ==================================================
// 5. WORK PAGE COMPONENT
// ==================================================

function Work({ featured = false, print = false }) {

    const [category, setCategory] = useState(categories[0]);


    // Filter projects according to the selected category

    const visible = featured
        ? projects.slice(0, 4)
        : print || category === categories[0]
            ? projects
            : projects.filter(
                (project) => project.category === category
            );


    return (

        <section>

            <h2>
                {featured
                    ? 'Things I’ve built.'
                    : 'Work samples.'}
            </h2>

            <p>
                A collection of my work across artificial
                intelligence, software development,
                machine learning and data engineering.
            </p>


            {/* Project category filters */}

            {!featured && !print && (

                <div
                    className="filters"
                    aria-label="Project categories"
                >

                    {categories.map((item) => (

                        <button
                            key={item}
                            aria-pressed={category === item}
                            onClick={() => setCategory(item)}
                        >
                            {item}
                        </button>

                    ))}

                </div>

            )}


            {/* Project cards */}

            <div className="samples">

                {visible.map((project) => (

                    <article
                        className="tile sample"
                        key={project.name}
                    >

                        <span className="eyebrow">
                            {project.category}
                        </span>

                        <h3>
                            <a href={'#/work/' + slug(project)}>
                                {project.name} ↗
                            </a>
                        </h3>

                        <p>{project.summary}</p>

                        {tags(project.stack)}


                        {/* Project links */}

                        <div className="actions">

                            {project.repo && (

                                <a
                                    href={project.repo}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    View on GitHub ↗
                                </a>

                            )}

                            {project.demo && (

                                <a href={project.demo}>
                                    Live demo ↗
                                </a>

                            )}

                        </div>

                    </article>

                ))}

            </div>


            {/* View all projects button */}

            {featured && (

                <a
                    className="primary"
                    href="#/work"
                >
                    View all work →
                </a>

            )}

        </section>

    );

}


// ==================================================
// 6. ABOUT ME PAGE COMPONENT
// ==================================================

function About() {

    const [credential, setCredential] = useState(null);


    return (

        <section>

            <h2>About me.</h2>

            <div className="aboutlayout">


                {/* ==================================
                    LEFT SIDE - PROFILE AND CONTACT
                ================================== */}

                <aside>

                    {/* About Me photograph */}

                    <Portrait photo={profile.aboutPhoto || profile.photo} />


                    {/* Contact information */}

                    <div className="tile contactcard">

                        <h3>{profile.name}</h3>

                        <a href={'mailto:' + profile.email}>
                            {profile.email}
                        </a>

                        <a href={'tel:' + profile.phone}>
                            {profile.phone}
                        </a>

                        {profile.linkedin && (

                            <a href={profile.linkedin}>
                                LinkedIn ↗
                            </a>

                        )}

                        {profile.github && (

                            <a href={profile.github}>
                                GitHub ↗
                            </a>

                        )}

                        <p>{profile.location}</p>

                    </div>

                </aside>


                {/* ==================================
                    RIGHT SIDE - ABOUT CONTENT
                ================================== */}

                <div className="aboutcontent">


                    {/* Personal story */}

                    <article className="tile">

                        <h3>
                            It usually starts with a “What if?”
                        </h3>

                        <p>
                            What if a computer could understand
                            what makes someone the right fit
                            for a job? What if an employee could
                            get answers without waiting for
                            someone to respond? What if I could
                            teach a model using a dataset I
                            created myself?
                        </p>

                        <p>
                            That's how most of my projects begin
                            — with curiosity, a question and
                            the urge to figure things out.
                        </p>

                        <p>
                            I enjoy the entire process of building
                            something, from the excitement of a
                            new idea to the frustrating bugs and
                            those little moments when everything
                            finally works. Along the way, I've
                            explored artificial intelligence,
                            software development, machine learning
                            and data engineering, and discovered
                            that I don't want to limit myself to
                            just one corner of technology.
                        </p>

                        <p>
                            I'm still exploring, experimenting
                            and learning. My goal is to become
                            an engineer who doesn't just know
                            how to use technology, but understands
                            how to turn it into something
                            genuinely useful.
                        </p>

                        <p>
                            There's always something new to
                            figure out, and that's what keeps
                            me going.
                        </p>

                    </article>


                    {/* Professional experience */}

                    <article className="tile">

                        <h3>Experience</h3>

                        {experience.map(
                            ([title, duration, description]) => (

                                <div
                                    className="event"
                                    key={title}
                                >

                                    <h4>{title}</h4>

                                    <small>{duration}</small>

                                    <p>{description}</p>

                                </div>

                            )
                        )}

                    </article>


                    {/* Training and professional development */}

                    <article className="tile">

                        <h3>
                            Training & professional development
                        </h3>

                        {training.map(
                            ([title, duration, description]) => (

                                <div
                                    className="event"
                                    key={title}
                                >

                                    <h4>{title}</h4>

                                    <small>{duration}</small>

                                    <p>{description}</p>

                                </div>

                            )
                        )}

                    </article>


                    {/* Education */}

                    <article className="tile">

                        <h3>Education</h3>

                        {education.map(
                            ([institution, degree, duration, grade]) => (

                                <div
                                    className="event"
                                    key={institution}
                                >

                                    <h4>{institution}</h4>

                                    <p>
                                        {degree} · {grade}
                                    </p>

                                    <small>{duration}</small>

                                </div>

                            )
                        )}

                    </article>


                    {/* Technical skills */}

                    <article className="tile">

                        <h3>Skills</h3>

                        {Object.entries(skills).map(
                            ([category, values]) => (

                                <div key={category}>

                                    <h4>{category}</h4>

                                    {tags(values)}

                                </div>

                            )
                        )}

                    </article>


                    {/* Certifications and courses */}

                    <article className="tile">

                        <h3>Certifications & courses</h3>

                        {certificates.map((certificate) => (

                            <div
                                className="event"
                                key={certificate.name}
                            >

                                <h4>

                                    {certificate.url ? (

                                        <button
                                            className="credential"
                                            onClick={() =>
                                                setCredential(certificate)
                                            }
                                        >
                                            {certificate.name} ↗
                                        </button>

                                    ) : (

                                        certificate.name

                                    )}

                                </h4>

                                <small>
                                    {certificate.issuer}
                                </small>

                                {certificate.url && (

                                    <button
                                        className="credential"
                                        onClick={() =>
                                            setCredential(certificate)
                                        }
                                    >
                                        View certificate
                                    </button>

                                )}

                            </div>

                        ))}

                    </article>


                    {/* Achievements and activities */}

                    <article className="tile">

                        <h3>Achievements & activities</h3>

                        {achievements.map(
                            ([id, title, description]) => (

                                <div
                                    className="event"
                                    key={id}
                                >

                                    <h4>{title}</h4>

                                    <p>{description}</p>

                                </div>

                            )
                        )}

                    </article>

                </div>

            </div>


            {/* ======================================
                CERTIFICATE VIEWER
            ====================================== */}

            {credential && (

                <dialog
                    open
                    className="certificateviewer"
                    aria-label={credential.name}
                >

                    {/* Close button */}

                    <button
                        className="close"
                        onClick={() => setCredential(null)}
                        aria-label="Close certificate"
                    >
                        ×
                    </button>


                    {/* Certificate title */}

                    <h3>{credential.name}</h3>


                    {/* Display image or PDF */}

                    {/\.(png|jpe?g|webp)(\?.*)?$/i.test(
                        credential.url
                    ) ? (

                        <img
                            src={credential.url}
                            alt={credential.name + ' certificate'}
                        />

                    ) : (

                        <iframe
                            title={credential.name}
                            src={credential.url}
                        />

                    )}


                    {/* Open original certificate */}

                    <a
                        href={credential.url}
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        Open original ↗
                    </a>

                </dialog>

            )}

        </section>

    );

}


// ==================================================
// 7. HOME PAGE COMPONENT
// ==================================================

function Home() {

    return (

        <>

            {/* Hero section */}

            <section className="hero bento">

                <article className="intro tile">

                    <span className="eyebrow">
                        HELLO, NICE TO MEET YOU!
                    </span>

                    <h1>
                        I'm Venigalla
                        <br />
                        Bhanusri<span>.</span>
                    </h1>

                    <p className="role">
                        Aspiring Software & AI Engineer
                    </p>

                    <p>
                        Curiosity is my starting point,
                        code is my playground, and building
                        something meaningful is what keeps
                        me going. I enjoy turning little
                        “what ifs” into things that actually work.
                    </p>


                    {/* Hero buttons */}

                    <div className="actions">

                        <a
                            className="primary"
                            href="#/work"
                        >
                            View my work ↗
                        </a>

                        <a
                            className="secondary"
                            href={'mailto:' + profile.email}
                        >
                            Message me
                        </a>

                    </div>

                </article>


                {/* Home page photograph */}

                <Portrait photo={profile.photo} />

            </section>


            {/* Featured work samples */}

            <Work featured />

        </>

    );

}


// ==================================================
// 8. MAIN APPLICATION COMPONENT
// ==================================================

function App() {


    // Current page route

    const [route, setRoute] = useState(
        location.hash || '#/'
    );


    // Light and dark mode

    const [dark, setDark] = useState(
        localStorage.getItem('theme') === 'dark'
    );


    // Handle page navigation

    useEffect(() => {

        const change = () => {

            setRoute(location.hash || '#/');

            window.scrollTo(0, 0);

        };

        window.addEventListener('hashchange', change);

        return () =>
            window.removeEventListener('hashchange', change);

    }, []);


    // Save theme preference

    useEffect(() => {

        document.documentElement.dataset.theme =
            dark ? 'dark' : 'light';

        localStorage.setItem(
            'theme',
            dark ? 'dark' : 'light'
        );

    }, [dark]);


    // Find the selected project

    const selectedProject = projects.find(
        (project) =>
            route === '#/work/' + slug(project)
    );


    return (

        <>

            {/* ======================================
                NAVIGATION BAR
            ====================================== */}

            <nav>

                <a
                    className="brand"
                    href="#/"
                >
                    vb.
                </a>


                {/* Navigation links */}

                <div className="navlinks">

                    {links.map(([name, href]) => (

                        <a
                            key={href}
                            href={href}
                            aria-current={
                                (
                                    route === href ||
                                    (
                                        href === '#/work' &&
                                        selectedProject
                                    )
                                )
                                    ? 'page'
                                    : undefined
                            }
                        >
                            {name}
                        </a>

                    ))}

                </div>


                {/* Theme toggle */}

                <button
                    className="theme"
                    aria-label="Toggle colour theme"
                    onClick={() => setDark(!dark)}
                >
                    {dark ? '☀' : '☾'}
                </button>

            </nav>


            {/* ======================================
                MAIN CONTENT
            ====================================== */}

            <main>

                <div className="screen">

                    {selectedProject ? (

                        /* Individual project page */

                        <section>

                            <a href="#/work">
                                ← Back to work
                            </a>

                            <article className="tile sample">

                                <span className="eyebrow">
                                    {selectedProject.category}
                                </span>

                                <h2>
                                    {selectedProject.name}
                                </h2>

                                <p>
                                    {selectedProject.summary}
                                    {' '}
                                    {selectedProject.details}
                                </p>

                                {tags(selectedProject.stack)}

                                {selectedProject.repo && (

                                    <a
                                        href={selectedProject.repo}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                    >
                                        View on GitHub ↗
                                    </a>

                                )}

                                {selectedProject.demo && (

                                    <a href={selectedProject.demo}>
                                        Live demo ↗
                                    </a>

                                )}

                            </article>

                        </section>

                    ) : route === '#/work' ? (

                        <Work />

                    ) : route === '#/about' ? (

                        <About />

                    ) : (

                        <Home />

                    )}

                </div>


                {/* ==================================
                    PROFESSIONAL PDF PORTFOLIO
                    ================================== */}

                <PortfolioPDF />


                {/* ==================================
                    FOUR-COLUMN FOOTER
                ================================== */}

                <footer className="fourfooter">


                    {/* Column 1 - Name */}

                    <strong>
                        {profile.name}
                    </strong>


                    {/* Column 2 - Navigation */}

                    <div>

                        <h4>Explore</h4>

                        {links.map(([name, href]) => (

                            <a
                                key={href}
                                href={href}
                            >
                                {name}
                            </a>

                        ))}

                    </div>


                    {/* Column 3 - Contact information */}

                    <div>

                        <h4>Contact</h4>

                        <a href={'mailto:' + profile.email}>
                            {profile.email}
                        </a>

                        <a href={'tel:' + profile.phone}>
                            {profile.phone}
                        </a>

                        {profile.linkedin && (

                            <a href={profile.linkedin}>
                                LinkedIn ↗
                            </a>

                        )}

                        {profile.github && (

                            <a href={profile.github}>
                                GitHub ↗
                            </a>

                        )}

                        <p>{profile.location}</p>

                    </div>


                    {/* Column 4 - Download portfolio */}

                    <div>

                        <h4>Portfolio</h4>

                        <button onClick={() => window.print()}>
                            Download PDF ↓
                        </button>

                    </div>

                </footer>

            </main>

        </>

    );

}


// ==================================================
// 9. RENDER APPLICATION
// ==================================================

createRoot(
    document.getElementById('root')
).render(

    <App />

);
