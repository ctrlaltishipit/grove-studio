import React, { useEffect, useRef, useState } from 'react';

// Short muted loops cut from the GroveStudio launch film (public/media/film).
// Nothing loads until the clip is near the screen; it plays only while in
// view. Under prefers-reduced-motion the still is shown and nothing plays.

const F = '/media/film/';

export const LOOPS = {
  hero: { name: 'grovestudio-hero', alt: 'A decision becomes a card with an owner and a due date before the call ends. The owner gets a ping, and the card moves across the team board.' },
  transcript: { name: 'grovestudio-01-transcript-and-notes-read-together', alt: 'The meeting transcript and the team’s notes side by side, with the same decision found in both.' },
  owner: { name: 'grovestudio-02-owner-and-date-before-the-call-ends', alt: 'A new card gets Arjun as its owner and Sat 28 Nov as its due date, before the call ends.' },
  ping: { name: 'grovestudio-03-ping-dashboard-and-team-board', alt: 'The owner gets a ping, the task lands on their dashboard and moves across the team board.' },
  catchup: { name: 'grovestudio-04-missed-the-call-catch-up-your-way', alt: 'The same notes become a summary, a mind map, a slide deck, an infographic and a two-host audio overview.' },
  sources: { name: 'grovestudio-05-answers-show-their-source', alt: 'A question about the notes gets an answer that shows the note it came from.' },
  checkin: { name: 'grovestudio-06-check-ins-on-track-blocked-done', alt: 'A quick check-in on a task in progress, answered with On track, I’m blocked or Mark done.' },
  standing: { name: 'grovestudio-07-everyone-sees-where-it-stands', alt: 'A client asks for an update on the deck, and the answer is already on the board for everyone to see.' },
  teams: { name: 'grovestudio-08-built-for-teams-access-and-privacy', alt: 'Teammates in different cities, then access you control, private by default, a record of every change and answers you can check.' },
};

export default function FilmLoop({ clip, className = '' }) {
  const { name, alt } = LOOPS[clip];
  const ref = useRef(null);
  const inView = useRef(false);
  const [near, setNear] = useState(false);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const io = new IntersectionObserver(([e]) => {
      inView.current = e.isIntersecting;
      if (e.isIntersecting) { setNear(true); if (v.currentSrc) v.play().catch(() => {}); } else v.pause();
    }, { rootMargin: '200px' });
    io.observe(v);
    return () => io.disconnect();
  }, []);

  // Once the source is attached, start it if it is still in view.
  useEffect(() => {
    const v = ref.current;
    if (near && v && inView.current) v.play().catch(() => {});
  }, [near]);

  return (
    <video ref={ref} className={'film-loop ' + className} src={near ? F + name + '.mp4' : undefined}
      poster={F + name + '.jpg'} muted loop playsInline preload="none" aria-label={alt}
      width="1280" height="720" />
  );
}
