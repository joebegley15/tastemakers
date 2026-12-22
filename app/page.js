import Starfield from "./Starfield";
import {
  APPLY_URL,
  CONTACT_EMAIL,
  INSTAGRAM,
  INSTAGRAM_HANDLE,
  NEXT_SHOW,
  PAST_SPONSORS,
  RUN_OF_SHOW,
  SPONSORS,
} from "./site";

export default function Home() {
  return (
    <>
      <header className="hero">
        <Starfield />
        <div className="wrap hero-in">
          <p className="eyebrow">A live pitch competition &middot; Austin, Texas</p>
          <svg className="mark" viewBox="0 0 1000 290" role="img" aria-label="Tastemakers">
            <path id="arch" d="M 60 250 A 700 700 0 0 1 940 250" fill="none" />
            <text fontSize="112" textLength="900" lengthAdjust="spacing">
              <textPath href="#arch" startOffset="50%" textAnchor="middle">
                TASTEMAKERS
              </textPath>
            </text>
          </svg>
          <h1 className="tagline">
            Founders face the world.
            <span>But can they face a comedian and three investors?</span>
          </h1>
        </div>
        <svg className="ridge" viewBox="0 0 1440 150" preserveAspectRatio="none" aria-hidden="true">
          <polygon
            points="0,150 0,96 150,54 310,92 470,40 640,86 800,36 980,80 1150,44 1310,88 1440,58 1440,150"
            fill="#101a30"
          />
          <polygon
            points="0,150 0,122 180,86 360,120 540,78 720,116 900,74 1080,112 1260,80 1440,110 1440,150"
            fill="var(--ridge)"
          />
        </svg>
      </header>

      <section className="next" id="next-show">
        <div className="wrap next-in">
          <p className="next-label">Next show</p>
          <p className="next-date">{NEXT_SHOW.dateLabel}</p>
          <div className="next-meta">
            <b>
              {NEXT_SHOW.venue} &middot; {NEXT_SHOW.city}
            </b>
            <span>
              {NEXT_SHOW.details} Follow{" "}
              <a href={INSTAGRAM} target="_blank" rel="noopener noreferrer">
                {INSTAGRAM_HANDLE}
              </a>
              .
            </span>
          </div>
          <a className="btn btn--solid" href={NEXT_SHOW.ticketUrl} target="_blank" rel="noopener noreferrer">
            Get tickets
          </a>
        </div>
      </section>

      <section className="band" id="the-show">
        <div className="wrap">
          <h2 className="h2">The show</h2>
          <hr className="rule" />
          <p className="lead">
            Three founders pitch, one at a time, to three investor judges, in front of a live audience, with a
            comedian running the night. The judges score them, the room scores them, and everybody finds out
            together. The whole show is filmed.
          </p>
          <div className="cols">
            <div className="stat">
              <span className="n">3</span>
              <p>Founders on stage, each getting the room to themselves</p>
            </div>
            <div className="stat">
              <span className="n">3</span>
              <p>Investor judges, scoring live from their phones</p>
            </div>
            <div className="stat">
              <span className="n">1</span>
              <p>Comedian asking the questions an investor would not</p>
            </div>
          </div>
        </div>
      </section>

      <section className="band run" id="how-it-runs">
        <div className="wrap">
          <h2 className="h2">How a night runs</h2>
          <hr className="rule" />
          <ol className="steps">
            {RUN_OF_SHOW.map((s) => (
              <li className="step" key={s.title}>
                <time>{s.time}</time>
                <div>
                  <h3>{s.title}</h3>
                  <p>{s.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="band" id="pitch">
        <div className="wrap">
          <h2 className="h2">Get on the stage</h2>
          <hr className="rule" />
          <div className="two">
            <div className="card">
              <h3>Founders</h3>
              <p>
                Every show is a different three founders. If you are building something and you can hold a room
                for twenty minutes, we want to hear from you.
              </p>
              <p>
                You get the stage to yourself, three investors asking real questions, and an edited episode plus
                clips you can use afterwards.
              </p>
              <a className="btn btn--solid" href={APPLY_URL} target="_blank" rel="noopener noreferrer">
                Apply to pitch
              </a>
              <span className="addr">
                Questions? <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
              </span>
            </div>
            <div className="card">
              <h3>Sponsors</h3>
              <p>
                The room is founders and the people who fund them. We sell one position per category, so the
                show has a single banking partner, a single legal partner, and so on.
              </p>
              <p>
                That comes with acknowledgment on stage and in the episode, invitations, and introductions to
                founders who want what you sell.
              </p>
              <a className="btn" href={`mailto:${CONTACT_EMAIL}?subject=Tastemakers%20sponsorship`}>
                Talk sponsorship
              </a>
              <span className="addr">
                Or email <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="band partners" id="partners">
        <div className="wrap">
          <div className="current">
            <p className="kicker">Sponsors</p>
            <div className="sponsor-row">
              {SPONSORS.map((name) => (
                <p className="sponsor-name" key={name}>
                  {name}
                </p>
              ))}
            </div>
          </div>
          <div className="past">
            <p className="kicker">Previously backed by</p>
            <div className="logos">
              {PAST_SPONSORS.map((name) => (
                <span key={name}>{name}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <footer>
        <div className="wrap foot">
          <span className="wordmark">Tastemakers</span>
          <p>
            Austin, Texas &middot; <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> &middot;{" "}
            <a href={INSTAGRAM} target="_blank" rel="noopener noreferrer">
              {INSTAGRAM_HANDLE}
            </a>
          </p>
          <p>&copy;2026 Tastemakers</p>
        </div>
      </footer>
    </>
  );
}
