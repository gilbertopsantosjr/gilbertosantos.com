// Published results from the market. Keep the source link beside each one.
export default function TenxResults() {
  return (
    <section className="band" id="tenx">
      <div className="wrap">
        <h2 className="max-w-[13em]">Projects planned in months, finished in weeks.</h2>
        <ul className="proof">
          <li>
            <h3>Salesforce</h3>
            <p className="soft">Planned: 231 days of work</p>
            <p className="big">13 days</p>
            <p>
              One product team moved 33 APIs to a new system with AI agents. Salesforce counts that as 18 times faster.
            </p>
            <a href="https://www.salesforce.com/news/stories/how-engineering-became-agentic/">Salesforce, 2026</a>
          </li>
          <li>
            <h3>Airbnb</h3>
            <p className="soft">Planned: 1.5 years by hand</p>
            <p className="big">6 weeks</p>
            <p>Rewrote almost 3,500 test files. AI finished 97% of them, and engineers did the rest by hand.</p>
            <a href="https://airbnb.tech/?p=366">Airbnb, 2025</a>
          </li>
          <li>
            <h3>Amazon</h3>
            <p className="soft">Planned: 30 developers, 12 to 18 months</p>
            <p className="big">76 days</p>
            <p>Six senior engineers rebuilt the software that runs AI models for Amazon’s cloud customers.</p>
            <a href="https://aws.amazon.com/blogs/machine-learning/how-frontier-teams-are-reinventing-ai-native-development/">
              Amazon, 2026
            </a>
          </li>
        </ul>
        <p className="note soft">
          Published by the companies themselves, and compared with their own estimates. They are examples from the
          market, not clients of this company.
        </p>
      </div>
    </section>
  )
}
