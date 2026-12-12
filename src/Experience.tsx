import type { ReactNode } from 'react'
import './experience.css'

type Entry = {
  company: string
  logo?: string
  location?: string
  role: string
  dates: string
  description?: string
  stack?: string
  details?: string
}

const ericsson = { company: 'Ericsson', logo: 'ericsson.webp', location: 'Montréal, QC' }

const entries: Entry[] = [
  {
    ...ericsson,
    role: 'DevOps Developer',
    dates: 'Nov 2026 – Present',
    description: 'I returned to Ericsson after two internships.',
  },
  {
    ...ericsson,
    role: 'Software Developer Intern',
    dates: 'May – Aug 2024',
    stack: 'Python · Linux · REST APIs · Mend',
    details: 'I built Python tools that used the Mend APIs to check dependencies for vulnerabilities and compliance issues. I profiled slow operations and sped them up with thread pools.',
  },
  {
    ...ericsson,
    role: 'Software Developer Intern',
    dates: 'Sep – Dec 2023',
    stack: 'Spring Boot · Node.js · MongoDB · Docker · Azure',
    details: 'I worked on Java and Node.js services backed by MongoDB, packaged them with Docker and supported Azure deployments. I also improved the team’s Git and CI/CD workflows.',
  },
  {
    company: 'Secret Garden TV',
    logo: 'sgtv.webp',
    location: 'Canada',
    role: 'Software Engineer & Technical Lead',
    dates: 'Jun 2026 – Present',
    description: 'As a volunteer, I’m planning the architecture for a children’s streaming app.',
    stack: 'Cloud architecture · APIs · Authentication · CI/CD',
  },
  {
    company: 'Pratt & Whitney Canada',
    logo: 'pratt.webp',
    location: 'Montréal, QC',
    role: 'Software Engineer & Technical Co-Lead',
    dates: 'Sep 2025 – Apr 2026',
    description: 'I co-led a team of 10+ on AeroML, our machine learning capstone for manufacturing.',
    stack: 'Python · FastAPI · React · Electron · DuckDB · PyArrow',
  },
  {
    company: 'Concordia University',
    role: 'Software Engineering',
    dates: '2026',
  },
]

function ExperienceRow({ entry }: { entry: Entry }) {
  const content = (
    <>
      <span className="experience-company">
        {entry.logo ? (
          <img src={`${import.meta.env.BASE_URL}${entry.logo}`} alt="" loading="lazy" />
        ) : (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" aria-hidden="true">
            <path d="m1 9 11-5 11 5-11 5zM5 11v6q7 5 14 0v-6M23 9v7" />
          </svg>
        )}
        <span>
          <strong>{entry.company}</strong>
          {entry.location}
        </span>
      </span>
      <span className="experience-role">
        <strong>{entry.role}</strong>
        {entry.description}
        {entry.stack && <span className="experience-stack">{entry.stack}</span>}
      </span>
      <span className="experience-dates">
        {entry.dates}
        {entry.details && <span className="experience-toggle" aria-hidden="true" />}
      </span>
    </>
  )

  return entry.details ? (
    <details>
      <summary className="experience-row">{content}</summary>
      <p>{entry.details}</p>
    </details>
  ) : (
    <div className="experience-row">{content}</div>
  )
}

export function Experience({ children }: { children?: ReactNode }) {
  return (
    <section className="shell section" id="experience" aria-labelledby="experience-heading">
      {children}
      <h2 id="experience-heading">Experience</h2>
      <ul className="experience-entries">
        {entries.map((entry) => (
          <li key={entry.company + entry.dates}>
            <ExperienceRow entry={entry} />
          </li>
        ))}
      </ul>
    </section>
  )
}
