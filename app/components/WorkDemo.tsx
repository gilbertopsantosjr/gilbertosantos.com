'use client'

import { useEffect, useRef, useState, type KeyboardEvent } from 'react'

// `result` is what the named company published itself, and `source` links to it.
const CASES = [
  {
    tab: 'Citi',
    area: 'Software development',
    problem: 'Finished code waits days for a review, and the upgrades nobody enjoys keep getting postponed.',
    steps: [
      'Reads each change and checks it against your own coding rules.',
      'Flags bugs and security problems, with the line and the reason.',
      'Does the routine upgrades and patches, and adds the tests.',
      'Leaves the design questions to an engineer.',
    ],
    person: 'An engineer approves every change.',
    label: 'Developer time freed each week',
    figure: '100,000 hours',
    result:
      'Citi’s own count for its automated code reviews, which had been used more than a million times that year by October.',
    source: 'Constellation Research, 2025',
    url: 'https://www.constellationr.com/insights/news/citigroup-ai-agent-pilot-underway-5000-workers',
  },
  {
    tab: 'ServiceNow',
    area: 'IT support',
    problem: 'Password resets and access requests fill the queue, so the serious problems wait behind them.',
    steps: [
      'Reads the request and checks who is asking.',
      'Solves the common ones, such as passwords and software installs.',
      'Updates the ticket and tells the employee what was done.',
      'Passes the rest to a technician, with what it already tried.',
    ],
    person: 'A person approves access to sensitive systems.',
    label: 'Handled by AI agents',
    figure: '90% of requests',
    result: 'Employee IT support inside ServiceNow, which runs on its own AI agents.',
    source: 'ServiceNow, 2026',
    url: 'https://www.servicenow.com/uk/blogs/2026/how-is-servicenow-using-ai-agents',
  },
  {
    tab: 'Globalization Partners',
    area: 'Hiring in other countries',
    problem:
      'Every new country has its own employment rules. Each question takes hours of reading, or goes to an outside lawyer.',
    steps: [
      'Answers from checked legal sources and your own policies.',
      'Shows the source next to each answer.',
      'Drafts the policy or onboarding checklist for that country.',
      'Says when a question needs a lawyer.',
    ],
    person: 'HR or your lawyer signs off before anything is used.',
    label: 'Before: hours',
    figure: 'Seconds',
    result:
      'Time to research a compliance question at Boston Dynamics, which uses the HR assistant from Globalization Partners (G-P).',
    source: 'G-P, 2026',
    url: 'https://www.globalization-partners.com/blog/boston-dynamics-gia/',
  },
]

export default function WorkDemo() {
  const [active, setActive] = useState(0)
  const [seen, setSeen] = useState(false)
  const panelsRef = useRef<HTMLDivElement>(null)
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([])

  // Hold the step animation until the panel is on screen.
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        setSeen(true)
        observer.disconnect()
      },
      { threshold: 0.35 },
    )
    observer.observe(panelsRef.current!)
    return () => observer.disconnect()
  }, [])

  function onKeyDown(event: KeyboardEvent) {
    const last = CASES.length - 1
    const next = {
      ArrowRight: active === last ? 0 : active + 1,
      ArrowLeft: active === 0 ? last : active - 1,
      Home: 0,
      End: last,
    }[event.key]
    if (next === undefined) return
    event.preventDefault()
    setActive(next)
    tabRefs.current[next]?.focus()
  }

  return (
    <section className="band" id="cases">
      <div className="wrap">
        <h2 className="max-w-[15em]">AI at work in companies you know.</h2>
        <div className="tabs" role="tablist" aria-label="Choose a company" onKeyDown={onKeyDown}>
          {CASES.map(({ tab }, i) => (
            <button
              key={tab}
              ref={(el) => {
                tabRefs.current[i] = el
              }}
              type="button"
              role="tab"
              id={`case-tab-${i}`}
              aria-controls={`case-${i}`}
              aria-selected={i === active}
              tabIndex={i === active ? 0 : -1}
              onClick={() => setActive(i)}
            >
              {tab}
            </button>
          ))}
        </div>
        <div ref={panelsRef} className={seen ? 'seen' : undefined}>
          {CASES.map((c, i) => (
            <div
              key={c.tab}
              className="demo"
              role="tabpanel"
              id={`case-${i}`}
              aria-labelledby={`case-tab-${i}`}
              hidden={i !== active}
            >
              <div className="from">
                <p className="k">{c.area}</p>
                <p className="msg">{c.problem}</p>
                <div className="yours">
                  <p className="was">{c.label}</p>
                  <p className="now">{c.figure}</p>
                  <p>
                    {c.result} <a href={c.url}>{c.source}</a>
                  </p>
                </div>
              </div>
              <div className="to">
                <p className="k">What it would do for you</p>
                <ol>
                  {c.steps.map((step, n) => (
                    <li key={step} style={{ animationDelay: `${0.15 + n * 0.25}s` }}>
                      {step}
                    </li>
                  ))}
                </ol>
                <div className="out" style={{ animationDelay: '1.2s' }}>
                  <p className="ok">{c.person}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
        <p className="note soft">
          The figures come from the companies’ own statements. They are examples from the market, not clients of this
          company. Your own numbers get worked out in the assessment, before you commit to a longer contract.
        </p>
      </div>
    </section>
  )
}
