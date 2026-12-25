import Link from 'next/link'
import ContactSection from '@/app/components/ContactSection'
import PageHero from '@/app/components/PageHero'
import { pageMetadata } from '@/app/lib/metadata'

export const metadata = pageMetadata({
  title: 'AI training for companies | Gilberto Santos',
  description:
    'Developers bring their backlog. Finance brings invoices. Everyone leaves with one of their own jobs done with AI, and a way to repeat it.',
  path: '/training',
})

export default function TrainingPage() {
  return (
    <main>
      <PageHero image="/images/site/network.jpg" className="hero-network">
        <h1>Teach your team to get 10x from AI.</h1>
        <p className="lead soft">
          Developers bring their backlog. Finance brings invoices. Everyone leaves with one of their own jobs done with
          AI, and a way to repeat it.
        </p>
        <div className="acts">
          <a className="btn" href="#contact">
            Plan a session
          </a>
        </div>
      </PageHero>
      <section className="band pale">
        <div className="wrap">
          <h2 className="max-w-[13em] mb-[64px]">Which problem do you want to solve?</h2>
          <div className="track">
            <div>
              <h3>“Our developers use AI, but we aren’t faster.”</h3>
              <p className="soft">Engineers, two days, then pairing</p>
            </div>
            <p>
              Agree one way to build with AI, from a clear brief to a tested release. Then try it on your own backlog.
            </p>
            <ul>
              <li>Writing a clear brief</li>
              <li>Connecting AI to your code</li>
              <li>Testing before release</li>
            </ul>
          </div>
          <div className="track">
            <div>
              <h3>“We don’t know where to start.”</h3>
              <p className="soft">Leaders, half a day</p>
            </div>
            <p>Leave with a first project, a rough budget and simple rules for what staff may share with an AI tool.</p>
            <ul>
              <li>Choosing the first project</li>
              <li>Buying or building</li>
              <li>Privacy and staff rules</li>
            </ul>
          </div>
          <div className="track">
            <div>
              <h3>“People use it, but we can’t trust the results.”</h3>
              <p className="soft">Every team, one day, then monthly</p>
            </div>
            <p>Learn to ask clearly, check the answer against the source and spot one that sounds right and isn’t.</p>
            <ul>
              <li>Writing a clear request</li>
              <li>Checking against the source</li>
              <li>Sharing prompts that work</li>
            </ul>
          </div>
        </div>
      </section>
      <section className="band">
        <div className="wrap two">
          <div>
            <h2>One day with a software team.</h2>
            <p className="lead soft mt-[24px]">An example. The day runs on a video call, in small groups.</p>
          </div>
          <ol className="day">
            <li>
              <b>9:30</b>
              <span>Everyone brings a real task from the backlog and writes down how long it would normally take</span>
            </li>
            <li>
              <b>10:15</b>
              <span>What AI does well with code, and the mistakes it makes</span>
            </li>
            <li>
              <b>11:00</b>
              <span>Write the brief in pairs: the goal, the limits and how to test it</span>
            </li>
            <li>
              <b>13:30</b>
              <span>AI builds it in small parts, with tests, and the pair reviews each one</span>
            </li>
            <li>
              <b>15:00</b>
              <span>Save the prompts that worked in Promptfy, so the whole team can use them</span>
            </li>
            <li>
              <b>16:30</b>
              <span>Compare the time with the morning’s estimate, and agree what changes this week</span>
            </li>
          </ol>
        </div>
      </section>
      <section className="band rose">
        <div className="wrap two">
          <h2>Training works better with the right tools.</h2>
          <div>
            <p className="lead">
              You can book a session by itself. In a 6 or 12 month contract, training is included and timed for the week
              each new tool goes live.
            </p>
            <Link className="link mt-[12px]" href="/partnership">
              See how the contract works
            </Link>
          </div>
        </div>
      </section>
      <ContactSection />
    </main>
  )
}
