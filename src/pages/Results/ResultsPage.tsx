import { useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { Window } from '../../components/Window';
import { ContourMap } from '../../components/ContourMap';
import { useTest } from '../../app/testState';
import { qid, testSections } from '../Test/testData';

const VIDEO = 'https://res.cloudinary.com/drms0y8jz/video/upload/v1767085255/metabolisms_rwwqnz.mp4';

export function ResultsPage() {
  const navigate = useNavigate();
  const { done, answers, reset } = useTest();
  const picks = (si: number) => testSections[si].qs.map((q, i) => q.a[answers[qid(si, i)]]).filter(Boolean);
  const [open, setOpen] = useState(0); // one section is always open
  const [leaving, setLeaving] = useState(false); // Begin again clears the test, so skip the lock on the way out
  if (!done && !leaving) return <Navigate to="/test" replace state={{ bounced: true }} />;

  return (
    <main className="desk cols">
      <div className="col">
        <Window title="Results" width={560}>
          <h1>You Are Here:</h1>
          <ContourMap />
          <div className="acc">
            {testSections.map((s, si) => (
              <div key={s.id}>
                <button type="button" className="acc-h" aria-expanded={open === si} aria-controls={`acc-${s.id}`} onClick={() => setOpen(si)}>
                  {s.name}
                </button>
                {open === si && (
                  // All four texts share one grid cell with only this one visible,
                  // so the window is the same height whichever section is open.
                  <div className="acc-p" id={`acc-${s.id}`}>
                    {testSections.map((t, ti) => (
                      <div key={t.id} aria-hidden={ti === si ? undefined : true}>
                        <p>{t.result}</p>
                        {picks(ti).length > 0 && <div className="ans"><b>Your answers</b><ul>{picks(ti).map((p) => <li key={p}>{p}</li>)}</ul></div>}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </Window>
      </div>
      <div className="col">
        <Window title="Reflect" width={460} className="o2">
          <h2>Reflecting on Your Digital Metabolism</h2>
          <p>Inspired by permaculture, your digital metabolism can be understood through three kinds of care.</p>
          <p><b>Earth care:</b> attending to the material and energy costs of digital systems.</p>
          <p><b>People care:</b> recognizing the labor and bodies behind technological infrastructure.</p>
          <p><b>Fair share:</b> practicing balance, restraint and reciprocity in digital life.</p>
          <p>"You are here" marks a starting point. Your digital life happens in the present, alongside the systems that sustain it, and it can always be reimagined.</p>
          <div className="btns">
            <button type="button" className="btn pri" onClick={() => { setLeaving(true); reset(); navigate('/'); }}>Begin again</button>
            <button type="button" className="btn" onClick={() => navigate('/resources')}>Learn more</button>
          </div>
        </Window>
        <Window title="Metabolisms" width={460} pad={8} className="o1">
          <video className="vid" src={VIDEO} autoPlay muted loop playsInline aria-hidden="true" />
        </Window>
      </div>
    </main>
  );
}
