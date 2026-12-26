// Why AI tools alone give small gains, and the working habits that change it.
export default function Method() {
  return (
    <section className="band pale" id="method">
      <div className="wrap two">
        <div>
          <h2>Why most companies get 10%, and a few get 10x.</h2>
          <p className="lead soft mt-[24px]">
            In a sample of 400 companies, AI use went up 65% and finished code changes went up about 8%.{' '}
            <a href="https://newsletter.getdx.com/p/ai-productivity-gains-are-10-not">DX, 2026</a>
          </p>
          <p className="lead soft mt-[18px]">
            At Amazon, 25 teams changed their tools and also how they work. The typical team got 4.5x, and some passed
            10x.{' '}
            <a href="https://aws.amazon.com/blogs/machine-learning/how-frontier-teams-are-reinventing-ai-native-development/">
              Amazon, 2026
            </a>
          </p>
        </div>
        <dl className="list">
          <div>
            <dt>A clear brief</dt>
            <dd>The task is written down before AI starts, including how you’ll know it’s finished.</dd>
          </div>
          <div>
            <dt>The right background</dt>
            <dd>AI gets your code, documents and rules, so it doesn’t have to guess.</dd>
          </div>
          <div>
            <dt>Smaller pieces</dt>
            <dd>A big project is cut into parts that AI can finish, and several run at the same time.</dd>
          </div>
          <div>
            <dt>Tests from the start</dt>
            <dd>Each part is tested as it’s made. Mistakes show up the same day.</dd>
          </div>
          <div>
            <dt>People on the hard part</dt>
            <dd>Your team spends its hours on decisions and review, and less on typing.</dd>
          </div>
        </dl>
      </div>
    </section>
  )
}
