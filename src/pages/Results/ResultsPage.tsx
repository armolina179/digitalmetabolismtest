import { useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { Window } from '../../components/Window';
import { ContourMap } from '../../components/ContourMap';
import { useTest } from '../../app/testState';
import { testSections } from '../Test/testData';

const VIDEO = 'https://res.cloudinary.com/drms0y8jz/video/upload/v1767085255/metabolisms_rwwqnz.mp4';

export function ResultsPage() {
  const navigate = useNavigate();
  const { done, reset } = useTest();
  const [open, setOpen] = useState(0); // one section is always open
  const [leaving, setLeaving] = useState(false);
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
                  <div className="acc-p" id={`acc-${s.id}`}>
                    {testSections.map((t, ti) => (
                      <p key={t.id} aria-hidden={ti === si ? undefined : true}>{t.result}</p>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </Window>
      </div>
      <div className="col">
        <Window title="Reflect" width={460}>
          <h2>Your Digital Metabolism</h2>      
          <p>Inspired by permaculture, your digital metabolism can be reframed through three kinds of care.</p>
          <p><b>Earth care:</b> Attending to the material and energy costs of digital systems.</p>
          <p><b>People care:</b> Recognizing the labor and bodies behind technological infrastructure.</p>
          <p><b>Fair share:</b> Practicing balance, restraint and reciprocity in digital life.</p>
          <video className="vid" src={VIDEO} autoPlay muted loop playsInline aria-hidden="true" style={{ marginBottom: 14, width: '50%', margin: '0 auto 14px', border: '1px solid var(--sep)' }} />    
          <p>"You are here" can mark a starting point — your digital life happens in the present, alongside the systems that sustain it, and it can always be reimagined.</p>
          <div className="btns">
            <button type="button" className="btn pri" onClick={() => { setLeaving(true); reset(); navigate('/'); }}>Begin again</button>
            <button type="button" className="btn" onClick={() => navigate('/resources')}>Learn more</button>
          </div>
        </Window>
      </div>
    </main>
  );
}
