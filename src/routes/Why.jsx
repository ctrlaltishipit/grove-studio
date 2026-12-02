import React from 'react';
import PublicNav, { SiteFooter, usePageMeta } from '../components/PublicNav';
import WaitlistBand from '../components/Waitlist';
import { OriginStory, HackathonStory } from '../components/Origin';
import { WHY_FAQ as FAQ } from '../lib/faq';
import { FigureStrip, ProofLine, NotOurs } from '../components/Proof';
import { LiveWriting } from '../components/StoryVisuals';
import FilmLoop from '../components/FilmLoop';

// "Why GroveStudio": the story page. Plain words, short paragraphs, real
// answers. No dashes, no jargon.

const STORY = [
  {
    eyebrow: 'Write',
    title: 'Everyone writes in the same note',
    body: 'A shared note works like a doc that several people hold at once. You see each teammate typing, with their name at their cursor. Mention anyone with @, comment on a single line, or talk instead of typing. Every change is saved, and you can go back to any version in one click.',
    visual: <LiveWriting />,
  },
  {
    eyebrow: 'Assign',
    title: 'Decisions become tasks with owners',
    body: 'Press Assign on the note, pick an owner and a date, and press Add & notify. It becomes a card on the board, linked back to the note, so the owner always knows why the task exists.',
    visual: <FilmLoop clip="owner" />, film: true,
  },
  {
    eyebrow: 'Understand',
    title: 'Notes you can read, see or hear',
    body: 'Long notes are hard to take in. GroveStudio turns them into a slide deck, a mind map, an infographic, or a short audio episode you can play on the way home. Write once, then take it in whichever way suits you.',
    visual: <FilmLoop clip="catchup" />, film: true,
  },
  {
    eyebrow: 'Protect',
    title: 'Private when it matters',
    body: 'Private spaces are only yours. In shared spaces, admins decide who edits and who only views, and any author can lock a note. Sharing a space never shows your private notes.',
    visual: <FilmLoop clip="teams" />, film: true,
  },
];

const REASONS = [
  ['One place for the whole job', 'Docs hold words. Boards hold tasks. GroveStudio holds both, and links them.'],
  ['Answers you can check', 'The Studio is told to answer only from the notes you pick, and shows the source note.'],
  ['Easy to join', 'A six-character code or an email invite gets a teammate in from any browser.'],
  ['Follow-up is built in', 'While a task is in progress, the owner gets a short check-in, and I’m blocked tells the person who gave it to them.'],
];


export default function Why() {
  usePageMeta(
    'Why GroveStudio? Meeting notes that turn into tasks, slides and audio',
    'GroveStudio is a note-taking app for teams. Write notes together, turn decisions into tasks with owners and dates, and turn notes into slides, mind maps, infographics and audio.'
  );
  return (
    <div className="site">
      <PublicNav />
      <main id="main">
        <section className="page-hero">
          <div className="hero-ground" aria-hidden="true" />
          <div className="wrap page-hero-inner">
            <p className="eyebrow enter" style={{ '--d': 0 }}><span className="sprout-dot" />Why GroveStudio</p>
            <h1 className="enter" style={{ '--d': 1 }}>Most meeting notes are never read again. <span className="ink-accent">Yours will be.</span></h1>
            <p className="hero-sub enter" style={{ '--d': 2 }}>
              Every team writes notes. Few teams use them. The ideas sit in a doc, the decisions fade, and by Friday
              nobody remembers who said they would do what. We built GroveStudio to fix that.
            </p>
          </div>
        </section>

        <HackathonStory />

        <OriginStory id="origin" />

        <section className="band band-deep" id="why-now" aria-labelledby="why-now-h">
          <div className="wrap">
            <div className="sec-head center rv">
              <p className="eyebrow">Why now</p>
              <h2 id="why-now-h">Teams are spread out, and the call is where decisions get made.</h2>
              <p className="lead" style={{ marginInline: 'auto' }}>Your team sits in different offices, homes and time zones. Not everyone can join every call, so what was decided has to reach them in writing, with a name and a date on it.</p>
            </div>
            <FigureStrip ids={['e19', 'e23', 'e9']} dark />
            <ProofLine id="s8" />
            <NotOurs />
          </div>
        </section>

        <section className="band band-sunken showcase-head" aria-labelledby="showcase-h">
          <div className="wrap">
            <div className="sec-head center rv" style={{ marginBottom: 0 }}>
              <p className="eyebrow">What we built</p>
              <h2 id="showcase-h">Four things GroveStudio does for your team</h2>
              <p className="lead">Write together, turn decisions into tasks, understand notes your way, and keep private work private.</p>
            </div>
          </div>
        </section>

        {STORY.map((s, i) => (
          <section key={s.title} className={'band' + (i % 2 ? ' band-sunken' : '')} aria-labelledby={`story-${i}`}>
            <div className={'wrap split split-visual' + (i % 2 ? ' rev' : '')}>
              {i % 2 ? <div className={'visual-card' + (s.film ? ' film-card' : '')}>{s.visual}</div> : null}
              <div className="split-head">
                <p className="eyebrow">{s.eyebrow}</p>
                <h2 id={`story-${i}`}>{s.title}</h2>
                <p className="lead">{s.body}</p>
              </div>
              {i % 2 ? null : <div className={'visual-card' + (s.film ? ' film-card' : '')}>{s.visual}</div>}
            </div>
          </section>
        ))}

        <section className="band" aria-labelledby="reasons-h">
          <div className="wrap">
            <div className="sec-head">
              <p className="eyebrow">In short</p>
              <h2 id="reasons-h">Why teams pick GroveStudio</h2>
            </div>
            <ul className="reason-grid">
              {REASONS.map(([t, d]) => (
                <li key={t} className="reason"><h3>{t}</h3><p>{d}</p></li>
              ))}
            </ul>
          </div>
        </section>

        <section className="band band-sunken" aria-labelledby="faq-h">
          <div className="wrap split">
            <div className="split-head">
              <p className="eyebrow">Questions</p>
              <h2 id="faq-h">Questions people ask</h2>
              <p className="lead">Short answers to what people ask before they start a space.</p>
            </div>
            <div className="faq-list">
              {FAQ.map(([q, a], i) => (
                <details key={q} className="faq-item" open={i === 0}>
                  <summary>{q}<span className="faq-plus" aria-hidden="true" /></summary>
                  <p>{a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <WaitlistBand source="why" />
      </main>
      <SiteFooter />
    </div>
  );
}
