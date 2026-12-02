import React, { useRef, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../state/Store';
import PublicNav, { SiteFooter, Arrow, usePageMeta } from '../components/PublicNav';
import HeroMock from '../components/HeroMock';
import { StoryScroll, Bento, BentoArt, Marquee } from '../components/Tour';
import AppDemo from '../components/AppDemo';
import WaitlistBand from '../components/Waitlist';
import { Globe } from '../components/Visuals';
import { MarginNote } from '../components/Origin';
import { FigureStrip, ProofLine, NotOurs } from '../components/Proof';
import { FIG } from '../lib/evidence';
import { STORYLINE, CAST } from '../lib/tourSteps';
import { savePendingJoin } from '../lib/local';
import { HOME_FAQ as FAQ } from '../lib/faq';

// WHAT: six cards, each a value the app delivers today (07, section 2).
const WHAT = [
  ['A name and a date before anyone hangs up', 'Press Assign on the note, pick the owner and the date, and they’re told while they’re still on the call.'],
  ['Your transcript and your notes, read together', 'Paste the transcript from your meeting app into a note. The Studio reads it with your team’s notes and lists the next steps, each ready to assign.'],
  ['Everything that’s yours, and a quiet way to say you’re stuck', 'One dashboard for everything assigned to you. While a task is in progress, I’m blocked tells the person who gave it to you, and nobody else.'],
  ['Friday’s “any update?” answered from the board', 'Every card shows its owner, its date and where it stands. A task made from a note opens that note in one click.'],
  ['Missed the call? Catch up your way', 'A summary, mind map, slide deck, infographic or two-host audio overview from the notes you pick, and answers that show the note they came from.'],
  ['Try it alone, then bring your team in', 'Start free with Google or as a guest, look around a sample space, then read out a six-character code and your team is in.'],
];

// HOW: four steps from the call to done (07, section 3).
const HOW_STEPS = [
  ['Write it together', 'Start a note when the call starts. Your team writes in the same space, with a name at every cursor, and it saves as you type. Paste in the transcript when your meeting app sends it.'],
  ['Assign it before you hang up', 'Press Assign, pick the owner and the date, and press Add & notify. The task lands on their dashboard and on the board, linked to the note.'],
  ['Follow it without chasing', 'Owners see all their work on one dashboard. While a task is in progress they answer On track, I’m blocked or Mark done, and Blocked and Done reach the person who gave it to them.'],
  ['Catch up anyone who missed it', 'The Studio turns the notes you pick into a summary, mind map, slides, infographic or audio, and every answer shows the note it came from.'],
];

const BENTO = [
  { size: 'wide', art: BentoArt.cowrite, title: 'Live co-writing', body: 'The whole team types in one note. Names at every cursor, nothing written twice, every version kept.' },
  { art: BentoArt.formats, title: 'The Studio', body: 'Summary, mind map, slides, infographic, audio. Pick the format that makes it click.' },
  { art: BentoArt.board, title: 'Kanban board', body: 'To do, In progress, In review, Done. Assign, move and review cards in one view.' },
  { size: 'wide', art: BentoArt.transcript, title: 'Your meeting transcripts', body: 'Paste the transcript into a note. The Studio reads it along with your team’s notes.' },
  { art: BentoArt.due, title: 'Due dates you can see', body: 'Every task on your dashboard, amber when two days are left, red when it’s late.' },
  { art: BentoArt.comments, title: 'Comments and mentions', body: 'Comment on any note you can see. Type @ to bring someone in.' },
  { size: 'wide', art: BentoArt.roles, title: 'Roles and private spaces', body: 'Admins, editors and viewers per person. Private spaces stay yours, and authors can lock a note.' },
  { size: 'wide', art: BentoArt.history, title: 'Version history', body: 'Every edit is kept with who made it. Restore any earlier version in one click.' },
];

const TEAM_POINTS = [
  ['Access you control', 'Admin, editor or viewer for each person. Add your manager as a viewer, and they see where things stand without a status call.'],
  ['Private by default', 'Private spaces are visible only to their owner. Sharing a space never shows private notes.'],
  ['A record of every change', 'Version history shows who changed what, and nothing is lost when you restore.'],
  ['Answers you can check', 'The Studio is told to answer only from the notes you pick, and shows the source note.'],
];

// Glass cards that float over the product picture and lean with the cursor.
const CHIPS = [
  { cls: 'c1', icon: 'M5 12l5 5 9-11', t: 'Arjun joined the note', s: 'Weekly sync · just now', d: 1.2 },
  { cls: 'c2', icon: 'M6 16V11a6 6 0 0 1 12 0v5l2 2H4l2-2ZM10 21h4', t: 'Priya assigned you a task', s: 'Send the updated deck · Fri', d: 2 },
  { cls: 'c3', icon: 'M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6', t: 'Summary ready', s: '3 decisions · 4 tasks', d: 1.5 },
  { cls: 'c4', icon: 'M5 12l5 5 9-11', t: 'On track', s: 'Check-in answered', d: 2.4 },
];

export default function Landing() {
  const nav = useNavigate();
  const { user } = useAuth();
  usePageMeta(
    'GroveStudio: team meeting notes, tasks and follow-ups in one place',
    'GroveStudio is a collaborative workspace for teams. Write meeting notes together, turn them into summaries, slides and audio, assign tasks on a Kanban board, and track everything from one dashboard.'
  );
  const enter = () => nav(user ? '/app' : '/signin');

  const [joining, setJoining] = useState(false);
  const [code, setCode] = useState('');
  const validCode = /^[A-Z0-9]{6}$/.test(code);
  const joinWithCode = () => {
    if (!validCode) return;
    savePendingJoin(code);
    nav(user ? `/app?join=${code}` : `/signin?join=${code}`);
  };

  // Cursor parallax for the hero's floating cards.
  const heroRef = useRef(null);
  const onMove = (e) => {
    const el = heroRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty('--mx', ((e.clientX - r.left) / r.width - 0.5).toFixed(3));
    el.style.setProperty('--my', ((e.clientY - r.top) / r.height - 0.5).toFixed(3));
  };

  return (
    <div className="site">
      <PublicNav />
      <main id="main">
        <section className="hx" ref={heroRef} onMouseMove={onMove}>
          <div className="hx-bg" aria-hidden="true"><i className="o1" /><i className="o2" /><i className="o3" /></div>
          <div className="wrap hx-grid">
            <div className="hx-copy">
              <p className="hx-pill enter" style={{ '--d': 0 }}><span className="sprout-dot" />Free in early access · For teams that meet every day</p>
              <h1 className="enter" style={{ '--d': 1 }}>Meeting notes that turn into <span className="hx-glow">finished work.</span></h1>
              <p className="hx-sub enter" style={{ '--d': 2 }}>
                Write notes together in real time, or paste in your meeting transcript. Give each decision an owner and a date
                before the call ends, catch up in the format you like, and follow up from one dashboard.
              </p>
              <div className="enter" style={{ '--d': 3 }}>
                {!joining ? (
                  <div className="hero-actions">
                    <button className="s-btn s-btn-lg hx-primary" onClick={enter}>Start a space free <Arrow /></button>
                    <a className="s-btn s-btn-lg hx-ghost" href="#preview">Try the live preview</a>
                  </div>
                ) : (
                  <form className="hero-join" onSubmit={(e) => { e.preventDefault(); joinWithCode(); }}>
                    <label className="sr-only" htmlFor="join-code">Join code</label>
                    <input id="join-code" autoFocus className="join-input" placeholder="6-character code" value={code} maxLength={6}
                      autoCapitalize="characters" autoComplete="off" spellCheck={false}
                      onChange={(e) => setCode(e.target.value.replace(/[^a-z0-9]/gi, '').toUpperCase())} />
                    <button type="submit" className="s-btn s-btn-lg hx-primary" disabled={!validCode}>Join space <Arrow /></button>
                    <button type="button" className="s-btn s-btn-lg hx-ghost" onClick={() => { setJoining(false); setCode(''); }}>Back</button>
                  </form>
                )}
              </div>
              <ul className="hx-trust enter" style={{ '--d': 4 }}>
                <li>Works in any browser</li><li>Nothing to install</li>
                <li>{joining ? 'Try SAMPLE to look around' : <>Have a code? <button className="link-btn" onClick={() => setJoining(true)}>Join a space</button></>}</li>
              </ul>
            </div>
            <div className="hx-visual enter" style={{ '--d': 2 }}>
              <div className="hx-halo" aria-hidden="true" />
              <div className="hx-mock"><HeroMock /></div>
              {CHIPS.map((c) => (
                <div key={c.cls} className={'hx-chip ' + c.cls} style={{ '--depth': c.d }} aria-hidden="true">
                  <span className="hx-chip-ic"><svg viewBox="0 0 24 24" width="16" height="16"><path d={c.icon} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg></span>
                  <span><b>{c.t}</b><small>{c.s}</small></span>
                </div>
              ))}
            </div>
          </div>
          <div className="hx-marquee">
            <Marquee items={['Live co-writing', 'Summaries', 'Mind maps', 'Slide decks', 'Infographics', 'Audio overviews', 'Answers with sources', 'Kanban board', 'Transcripts', 'Check-ins', 'Notifications', 'Comments', 'Version history', 'Roles']} />
          </div>
        </section>

        {/* The preview overlaps the hero's lower edge. */}
        <section className="pull-up" id="preview" aria-labelledby="preview-h">
          <div className="wrap">
            <div className="glass-head rv">
              <p className="eyebrow">Try it before you sign in</p>
              <h2 id="preview-h">This is the app, working. Click in.</h2>
              <p className="lead">Watch someone sign in, write with a teammate, assign a task, use the Studio and clear the board. Or take over and try it yourself.</p>
            </div>
            <div className="rv"><AppDemo /></div>
          </div>
        </section>

        <section className="band tint-band" aria-labelledby="problem-h">
          <div className="wrap has-note">
            <MarginNote id="problem" side="left" tilt={-2} />
            <div className="sec-head center rv">
              <p className="eyebrow">The problem</p>
              <h2 id="problem-h">Every meeting leaves two jobs that nobody owns.</h2>
              <p className="lead">Saying who will do it and by when, while everyone is still on the call. And checking on it afterwards. Both feel a little awkward, so they get skipped, or they land on the person who runs the call.</p>
            </div>
            <div className="why-moment rv">
              <p>
                Your team meets every day. The call gets recorded, a notetaker writes the transcript, and a summary lands in every inbox. It all feels handled.
                On Monday someone said “I can take a look”, and everyone heard a yes. On Thursday the teammate who missed the call finds out part of the work was theirs.
                On Friday the client asks for the deck, and nobody can say who has it. So another meeting goes in the calendar, and one person spends the week chasing everyone in chat.
                In two separate surveys, more than half of workers said next steps are unclear when a meeting ends, or that they often leave without knowing who owns which task.
                <strong> GroveStudio lets your team put one name and one date on every decision before the call ends.</strong>
              </p>
              <p className="proof-src-line">
                <a className="proof-src" href="https://www.microsoft.com/en-us/worklab/work-trend-index/will-ai-fix-work" target="_blank" rel="noopener noreferrer">Microsoft Work Trend Index 2023, “Will AI Fix Work?”, 9 May 2023: 55% say next steps at the end of a meeting are unclear (31,000 workers, 31 markets including India).</a>{' '}
                <a className="proof-src" href={FIG.e2.src.href} target="_blank" rel="noopener noreferrer">Atlassian, “Workplace Woes: Meetings Edition”, 20 March 2024: 54% (5,000 knowledge workers).</a>
              </p>
            </div>
            <FigureStrip ids={['e2', 'e3', 'e17']} />
            <ProofLine id="s6" />
            <NotOurs />
          </div>
        </section>

        <section className="band what-band" id="what" aria-labelledby="what-h">
          <div className="wrap">
            <div className="sec-head center rv">
              <p className="eyebrow">What GroveStudio does</p>
              <h2 id="what-h">Give every decision from your meeting one name and one date, before the call ends.</h2>
              <p className="lead">GroveStudio is one shared space for your meeting notes and the work that comes out of them. Your team writes the notes together during the call, turns each decision into a task with an owner and a due date, and follows it from one dashboard. Anyone who missed the call catches up in the format they like.</p>
            </div>
            <ol className="what-grid">
              {WHAT.map(([t, d], i) => (
                <li key={t} className="what-card rv" style={{ '--rv': i % 3 }}>
                  <span className="what-n" aria-hidden="true">0{i + 1}</span>
                  <h3>{t}</h3>
                  <p>{d}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="band band-sunken" id="story" aria-labelledby="how-h">
          <div className="wrap">
            <div className="sec-head center rv">
              <p className="eyebrow">How it works</p>
              <h2 id="how-h">From the call to done, in four steps</h2>
            </div>
            <ol className="how-steps">
              {HOW_STEPS.map(([t, d], i) => (
                <li key={t} className="how-card rv" style={{ '--rv': i }}>
                  <span className="how-n">0{i + 1}</span>
                  <h3>{t}</h3>
                  <p>{d}</p>
                </li>
              ))}
            </ol>
            <div className="center-link rv"><Link to="/tour" className="text-link">See each step in the product tour <Arrow /></Link></div>

            <div className="has-note week-wrap">
            <MarginNote id="story" side="right" tilt={2} />
            <div className="sec-head center rv week-head">
              <h3 id="story-h" className="h2-sm">Follow one meeting through a week</h3>
              <p className="lead">Every picture below is the real app, signed in, with two people working in the same space. Scroll through their week.</p>
              <ul className="storyline-cast">
                {CAST.map(([n, r, c]) => (
                  <li key={n}><i style={{ background: c }}>{n.split(' ').map((w) => w[0]).join('').slice(0, 2)}</i><b>{n}</b><small>{r}</small></li>
                ))}
              </ul>
            </div>
            </div>
            <StoryScroll steps={STORYLINE} idPrefix="week" />
          </div>
        </section>

        <section className="band" aria-labelledby="bento-h">
          <div className="wrap has-note">
            <MarginNote id="bento" side="right" tilt={-1.5} />
            <div className="sec-head rv">
              <p className="eyebrow">Features</p>
              <h2 id="bento-h">Everything a working team needs</h2>
              <p className="lead">Notes, understanding, tasks and follow-up live together, so you are not copying between four tools and nobody asks where the latest version is.</p>
            </div>
            <Bento items={BENTO} />
            <div className="center-link rv"><Link to="/inside" className="text-link">Look inside the app <Arrow /></Link></div>
          </div>
        </section>

        <section className="band band-deep globe-band" aria-labelledby="teams-h">
          <div className="wrap globe-grid">
            <div className="split-head rv">
              <p className="eyebrow">For teams and enterprises</p>
              <h2 id="teams-h">Built for teams that collaborate every day, from anywhere</h2>
              <p className="lead">Daily stand-ups, client calls, planning sessions. When many people decide things together, in different cities and time zones, everyone needs the same notes, the same tasks and the same status.</p>
              <MarginNote id="teams" side="right" tilt={1.5} />
              <ul className="team-glass">
                {TEAM_POINTS.map(([t, d], i) => (
                  <li key={t} className="rv" style={{ '--rv': i }}><h3>{t}</h3><p>{d}</p></li>
                ))}
              </ul>
            </div>
            <div className="rv" style={{ '--rv': 1 }}><Globe /></div>
          </div>
        </section>

        <section className="band" aria-labelledby="faq-h">
          <div className="wrap split">
            <div className="split-head rv">
              <p className="eyebrow">Questions</p>
              <h2 id="faq-h">GroveStudio in short</h2>
              <p className="lead">More answers on <Link to="/features" className="text-link inline">Features</Link> and <Link to="/why" className="text-link inline">Why GroveStudio</Link>.</p>
            </div>
            <div className="faq-list rv">
              {FAQ.map(([q, a], i) => (
                <details key={q} className="faq-item" open={i === 0}>
                  <summary>{q}<span className="faq-plus" aria-hidden="true" /></summary>
                  <p>{a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <WaitlistBand source="home" />
      </main>
      <SiteFooter />
    </div>
  );
}
