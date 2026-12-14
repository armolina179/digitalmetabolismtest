import { Link } from 'react-router-dom';
import { Window } from '../../components/Window';

const VIDEO = 'https://res.cloudinary.com/drms0y8jz/video/upload/f_mp4,q_auto/pass7.5_ghdymj.mp4';
const POSTER = 'https://res.cloudinary.com/drms0y8jz/image/upload/f_auto,q_auto/pass7.5_ghdymj';

export function HomePage() {
  return (
    <main className="desk home cols">
      <Window title="Video" width={880} pad={8}>
        <video className="vid" src={VIDEO} poster={POSTER} autoPlay muted loop playsInline preload="auto" aria-hidden="true" />
      </Window>
      <Window title="You Are Here" width={460}>
        <h1>The Digital Metabolism Test</h1>
        <a className="byline" href="http://arielmolina.work" target="_blank" rel="noopener noreferrer">By Ariel Molina</a>
        <div className="list">
          <Link className="row-l pri" to="/test">Take the test</Link>
          <Link className="row-l" to="/resources">Learn more</Link>
        </div>
      </Window>
    </main>
  );
}
