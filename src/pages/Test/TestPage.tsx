import { useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Window } from '../../components/Window';
import { useTest } from '../../app/testState';
import { qid, testSections } from './testData';

const ROMAN = ['I', 'II', 'III', 'IV'];

export function TestPage() {
  const navigate = useNavigate();
  const bounced = (useLocation().state as { bounced?: boolean } | null)?.bounced;
  const { sec, answers, agreed, set, finish } = useTest();
  const section = testSections[sec];
  const last = sec === testSections.length - 1;

  useEffect(() => { window.scrollTo(0, 0); }, [sec]);

  const next = () => {
    if (!last) return set({ sec: sec + 1 });
    finish();
    navigate('/results');
  };

  return (
    <main className={`desk stack${agreed ? '' : ' veil'}`}>
      {section.qs.map((q, i) => {
        const id = qid(sec, i);
        return (
          <Window key={id} title={`Question ${sec * 3 + i + 1}`} width={540} style={{ marginLeft: `calc((100% - 540px) * ${0.2 + i * 0.1})` }}>
            <h2>{q.q}</h2>
            <div className="opts" role="radiogroup" aria-label={q.q}>
              {q.a.map((a, j) => (
                <label key={a}>
                  <input type="radio" name={id} checked={answers[id] === j} onChange={() => set({ answers: { ...answers, [id]: j } })} />
                  <span>{a}</span>
                </label>
              ))}
            </div>
          </Window>
        );
      })}

      <Window key={`nav-${sec}`} title={`${ROMAN[sec]}. ${section.name}`} dock>
        {bounced && <p>Results open when you finish the test.</p>}
        <div className="dim">Section {sec + 1} of {testSections.length}</div>
        <div className="prog">{testSections.map((s, i) => <i key={s.id} className={i <= sec ? 'on' : ''} />)}</div>
        <div className="btns">
          <button type="button" className="btn" disabled={!sec} onClick={() => set({ sec: sec - 1 })}>Back</button>
          <button type="button" className="btn pri" onClick={next}>{last ? 'See results' : 'Next'}</button>
        </div>
      </Window>

      {!agreed && (
        <Window title="Disclaimer" modal>
          <p>This test is presented as a work of digital art.</p>
          <p>Your responses are not collected, stored, or submitted to any database, and the experience does not produce a score or evaluation.</p>
          <p>The purpose of the test is to reconsider personal digital devices as embedded within a broader system of extraction, infrastructure, energy, and ecological consequence known as the <Link to="/resources">digital–environmental metabolism</Link>.</p>
          <div className="list">
            <button type="button" className="row-l pri" onClick={() => set({ agreed: true })}>Take test</button>
            <Link className="row-l" to="/">Home</Link>
          </div>
        </Window>
      )}
    </main>
  );
}
