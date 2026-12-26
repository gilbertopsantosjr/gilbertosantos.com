import ContactSection from '@/app/components/ContactSection'
import PageHero from '@/app/components/PageHero'
import { pageMetadata } from '@/app/lib/metadata'

export const metadata = pageMetadata({
  title: 'AI partnership | Gilberto Santos',
  description:
    'Aim for 10x on one job, then move to the next team. One monthly fee covers the advice, the software and the training.',
  path: '/partnership',
})

export default function PartnershipPage() {
  return (
    <main>
      <PageHero image="/images/site/wall.jpg" className="hero-wall">
        <h1>A year to speed up the whole company.</h1>
        <p className="lead soft">
          Aim for 10x on one job, then move to the next team. One monthly fee covers the advice, the software and the
          training.
        </p>
        <div className="acts">
          <a className="btn" href="#contact">
            Book a first call
          </a>
        </div>
      </PageHero>
      <section className="band pale">
        <div className="wrap">
          <h2 className="max-w-[14em]">A year at a distributor, as an example.</h2>
          <p className="lead soft mt-[24px]">Your plan would follow your own problems. This one shows the pace.</p>
          <ol className="quarters">
            <li>
              <p>Months 1 to 3</p>
              <h3>Orders by email</h3>
              <p>
                AI turns emailed orders into entries in the order system. Staff check the ones with something missing.
              </p>
            </li>
            <li>
              <p>Months 4 to 6</p>
              <h3>Supplier invoices</h3>
              <p>Each invoice is matched to its order and delivery. Finance sees only the ones that disagree.</p>
            </li>
            <li>
              <p>Months 7 to 9</p>
              <h3>The online shop</h3>
              <p>
                Your developers learn to build with AI on their own list of fixes, the ones customers keep asking for.
              </p>
            </li>
            <li>
              <p>Months 10 to 12</p>
              <h3>Handover</h3>
              <p>
                Your team runs both tools and keeps building this way. You renew for the next set of problems, or stop
                there.
              </p>
            </li>
          </ol>
        </div>
      </section>
      <section className="band">
        <div className="wrap">
          <h2>What happens each month</h2>
          <ol className="weeks">
            <li>
              <p className="soft">Week 1</p>
              <h3>Choose</h3>
              <p>Look at last month’s numbers and agree the next thing to build or fix.</p>
            </li>
            <li>
              <p className="soft">Week 2</p>
              <h3>Build</h3>
              <p>The people who’ll use the tool see it early, on a shared screen, and say what’s missing.</p>
            </li>
            <li>
              <p className="soft">Week 3</p>
              <h3>Test</h3>
              <p>Your staff run it on real cases and compare its answers with their own.</p>
            </li>
            <li>
              <p className="soft">Week 4</p>
              <h3>Launch</h3>
              <p>It goes live, with a training session for everyone who needs it.</p>
            </li>
          </ol>
        </div>
      </section>
      <section className="band pale">
        <div className="wrap two">
          <div>
            <h2>What the contract says.</h2>
            <p className="lead soft mt-[24px]">The questions most buyers ask first.</p>
          </div>
          <dl className="list">
            <div>
              <dt>How long?</dt>
              <dd>6 or 12 months. You decide about renewing before it ends.</dd>
            </div>
            <div>
              <dt>What does it cost?</dt>
              <dd>One monthly fee, set after the assessment and fixed for the contract.</dd>
            </div>
            <div>
              <dt>How much time do you get?</dt>
              <dd>Hours per week are agreed before you sign.</dd>
            </div>
            <div>
              <dt>Who owns the software?</dt>
              <dd>You do. The code, prompts, tests and documents live in your accounts.</dd>
            </div>
            <div>
              <dt>Where does the data go?</dt>
              <dd>Only into systems you approve. A confidentiality agreement is signed before any data is shared.</dd>
            </div>
            <div>
              <dt>Is it on site?</dt>
              <dd>The work is remote, on your chat, your calls and your systems.</dd>
            </div>
            <div>
              <dt>What if it doesn’t work?</dt>
              <dd>
                The monthly numbers show it early. That tool gets changed or dropped, and the time goes to the next
                problem.
              </dd>
            </div>
          </dl>
        </div>
      </section>
      <section className="band rose">
        <div className="wrap">
          <h2 className="max-w-[13em]">Is your company ready for this?</h2>
          <div className="quotes mt-[52px]">
            <div>
              <h3>Start now if</h3>
              <p className="mt-[12px]">
                People read, copy or check the same things every week, and a manager can give access to the systems and
                an hour or two of the team’s time.
              </p>
            </div>
            <div>
              <h3>Wait if</h3>
              <p className="mt-[12px]">
                The process changes every month, the records live only in people’s heads, or nobody would own the tool
                after launch.
              </p>
            </div>
          </div>
        </div>
      </section>
      <ContactSection />
    </main>
  )
}
