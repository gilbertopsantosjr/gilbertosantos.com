// The five texts that scroll over the 3D scene. Their heights are set in globals.css.
export default function StoryChapters() {
  return (
    <>
      <div className="ch">
        <div className="wrap w-full">
          <div className="in">
            <h1>Help your team do 10x more with AI.</h1>
            <p className="lead soft">
              Buying AI tools is the easy part. The big gains come when people change how they work with them. You get
              the method, the software and the training, starting with one job.
            </p>
            <div className="acts">
              <a className="btn" href="#contact">
                Book a first call
              </a>
              <a className="link" href="#cases">
                See the use cases
              </a>
            </div>
          </div>
        </div>
      </div>
      <div className="ch">
        <div className="wrap w-full">
          <div className="in">
            <h2>Small jobs eat the week.</h2>
            <p className="lead soft">
              Typing in orders. Chasing invoices. Fixing the same kind of bug. Writing the same report. The projects
              that would grow the company wait until there’s time.
            </p>
          </div>
        </div>
      </div>
      <div className="ch">
        <div className="wrap w-full">
          <div className="in">
            <h2>AI does the first pass.</h2>
            <p className="lead soft">
              It reads the documents, drafts the replies, and writes the code and its tests. Then it checks the result
              against your own records and rules.
            </p>
          </div>
        </div>
      </div>
      <div className="ch low">
        <div className="wrap w-full">
          <div className="in">
            <h2>Each team starts with the work half done.</h2>
            <p className="lead soft">
              Support has replies ready to check. Finance looks only at invoices that don’t match. Sales has its notes
              before the call. Developers review a tested change, not an empty file.
            </p>
          </div>
        </div>
      </div>
      <div className="ch">
        <div className="wrap w-full">
          <div className="in">
            <h2>Your people keep the final say.</h2>
            <p className="lead soft">
              Refunds, payments and anything unusual wait for a person, with the reason written next to them.
            </p>
          </div>
        </div>
      </div>
    </>
  )
}
