import PromptfyVideo from './PromptfyVideo'

// Promptfy, the prompt library product.
export default function PromptfySection() {
  return (
    <section className="band rose" id="promptfy">
      <div className="wrap two even">
        <div>
          <h2>Your best prompt is stuck in one person’s chat history.</h2>
          <p className="lead mt-[26px]">
            Promptfy puts it in a library the whole team can use. It’s a product built here, and it’s live today.
          </p>
          <div className="acts">
            <a className="btn" href="https://promptfy.it">
              Try Promptfy free
            </a>
            <PromptfyVideo />
            <a className="link" href="#contact">
              Set it up for a team
            </a>
          </div>
        </div>
        <figure>
          <div className="card">
            <div className="top">
              <b>Reply to a late delivery</b>
              <span>Version 4</span>
            </div>
            <p>
              Write to <mark>customer name</mark> about order <mark>order number</mark>. Say sorry once. Give the new
              date, <mark>delivery date</mark>, and offer a refund if that is too late. Keep it under 90 words.
            </p>
            <div className="tags">
              <span>Customer support</span>
              <span>Private</span>
            </div>
          </div>
          <figcaption>An example of a saved prompt. The highlighted parts change each time.</figcaption>
        </figure>
      </div>
      <div className="wrap">
        <ul className="points">
          <li>
            <h3>Used where people already work</h3>
            <p>Call a saved prompt from ChatGPT, Claude or Cursor, without copying and pasting.</p>
          </li>
          <li>
            <h3>Every edit is kept</h3>
            <p>If a change makes the answers worse, open the older version.</p>
          </li>
          <li>
            <h3>Private until you share it</h3>
            <p>Keep a prompt to yourself, share it with your team or make it public.</p>
          </li>
        </ul>
      </div>
    </section>
  )
}
