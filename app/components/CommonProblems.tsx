// Everyday problems that can be a first project.
export default function CommonProblems() {
  return (
    <section className="band pale" id="problems">
      <div className="wrap two">
        <div>
          <h2>Does one of these sound familiar?</h2>
          <p className="lead soft mt-[24px]">
            Each of these can be a first project. Start with the one people complain about most.
          </p>
        </div>
        <dl className="list">
          <div>
            <dt>The monthly report takes days</dt>
            <dd>
              The figures come straight from your systems, with a first draft that explains what changed since last
              month. Someone checks it and sends it.
            </dd>
          </div>
          <div>
            <dt>Quotes go out too late</dt>
            <dd>
              A draft quote made from the customer’s email, your price list and similar past quotes. Sales adjusts it
              and sends it the same day.
            </dd>
          </div>
          <div>
            <dt>Contracts renew by accident</dt>
            <dd>
              Every contract gets read once. Renewal dates and notice periods go into one list, with a reminder before
              each deadline.
            </dd>
          </div>
          <div>
            <dt>Supplier invoices pile up</dt>
            <dd>
              AI matches each invoice to its order and delivery. Finance sees only the ones that disagree, and approves
              every payment.
            </dd>
          </div>
          <div>
            <dt>The bug list keeps growing</dt>
            <dd>AI reproduces each bug, suggests a fix and adds a test. Your engineers review it before it goes in.</dd>
          </div>
        </dl>
      </div>
    </section>
  )
}
