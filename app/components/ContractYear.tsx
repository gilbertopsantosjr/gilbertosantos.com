import Link from 'next/link'

// The twelve-month plan and the three steps to a contract.
export default function ContractYear() {
  return (
    <section className="band pale">
      <div className="wrap">
        <h2 className="max-w-[15em]">Advice, software and training in one contract.</h2>
        <p className="lead soft mt-[26px]">
          The first project aims for 10x on one job. The next teams start with what the first one learned, and there’s
          someone to call when a process changes.
        </p>
        <div className="year">
          <div className="row m">
            <span>Month</span>
            <span>1</span>
            <span>2</span>
            <span>3</span>
            <span>4</span>
            <span>5</span>
            <span>6</span>
            <span>7</span>
            <span>8</span>
            <span>9</span>
            <span>10</span>
            <span>11</span>
            <span>12</span>
          </div>
          <div className="row">
            <h3>
              Consulting<span>Months 1 to 4, then reviews in 7 and 10</span>
            </h3>
            <div className="bar a col-start-2 col-end-6">Pick what to automate and what to leave alone</div>
            <div className="bar a r col-start-8 col-end-9">Review</div>
            <div className="bar a r col-start-11 col-end-12">Review</div>
          </div>
          <div className="row">
            <h3>
              Software<span>Months 2 to 12</span>
            </h3>
            <div className="bar b col-start-3 col-end-[14]">
              Build one tool at a time, inside the systems you already use
            </div>
          </div>
          <div className="row">
            <h3>
              Training<span>Months 4 to 12</span>
            </h3>
            <div className="bar c col-start-5 col-end-[14]">
              Show each team how to use it, and how to spot a bad answer
            </div>
          </div>
        </div>
        <ol className="steps">
          <li>
            <p className="big">30 minutes</p>
            <h3>First call, free</h3>
            <p>
              Describe the job that takes too long. You hear whether AI fits, what could go wrong and what to try first.
            </p>
            <strong>You get a straight yes or no.</strong>
          </li>
          <li>
            <p className="big">2 weeks</p>
            <h3>AI assessment, fixed fee</h3>
            <p>
              The people doing the work are interviewed, and your data and systems are checked. Each possible project
              gets a cost and an expected saving.
            </p>
            <strong>You get a ranked plan, and it’s yours to keep.</strong>
          </li>
          <li>
            <p className="big">6 or 12 months</p>
            <h3>Partnership, monthly fee</h3>
            <p>
              The plan gets built one tool at a time. Your team tests each one on real cases, and problems get fixed
              before the next one starts.
            </p>
            <strong>You end up with tools people use, and people who can look after them.</strong>
          </li>
        </ol>
        <div className="acts mt-[52px]">
          <Link className="btn" href="/partnership">
            How the year works
          </Link>
        </div>
      </div>
    </section>
  )
}
