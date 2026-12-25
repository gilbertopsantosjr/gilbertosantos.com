// The controls built into every tool.
export default function Safeguards() {
  return (
    <section className="band" id="safeguards">
      <div className="wrap two">
        <div>
          <h2>What stops it from making a mess.</h2>
          <p className="lead soft mt-[24px]">
            AI makes mistakes. These controls are part of every tool, from the first version.
          </p>
        </div>
        <dl className="list">
          <div>
            <dt>Approval</dt>
            <dd>
              The AI prepares payments, refunds and customer emails. A person releases them, until you decide a simple
              type can go out alone.
            </dd>
          </div>
          <div>
            <dt>A second check</dt>
            <dd>
              A separate AI reviews the first one’s work before anyone sees it, and sends back what it can’t confirm.
            </dd>
          </div>
          <div>
            <dt>Sources</dt>
            <dd>Every answer shows the document or record it came from.</dd>
          </div>
          <div>
            <dt>Limits</dt>
            <dd>Each tool has a cap on spending and on how many steps it can take alone.</dd>
          </div>
          <div>
            <dt>Your data</dt>
            <dd>It stays in systems you approve. The code and the accounts belong to you.</dd>
          </div>
        </dl>
      </div>
    </section>
  )
}
