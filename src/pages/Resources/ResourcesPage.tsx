import { useNavigate } from 'react-router-dom';
import { Window } from '../../components/Window';
import { TechnosphereScroller } from '../../components/TechnosphereScroller';
import { useTest } from '../../app/testState';

export function ResourcesPage() {
  const navigate = useNavigate();
  const { done } = useTest();
  return (
    <main className="desk learn">
      <Window title="Quote">
        <blockquote>"We must begin to tell new stories that illustrate our Anthropocenic togetherness. In our blind adoption of techno-reproduction as the apex of human progress, we have sentenced ourselves to lives lived with those technologies and the implications of their geophysical wastes."</blockquote>
        <p className="dim" style={{ marginTop: 12 }}>Amanda Starling Gould</p>
      </Window>
      <Window title="Digital Metabolism">
        <h2>What is digital metabolism?</h2>
        <p>Digital metabolism, or <a href="https://hdl.handle.net/10161/14457" target="_blank" rel="noopener noreferrer">digital–environmental metabolism</a>, describes how phones, computers, networks and the internet are embedded in physical, ecological and human systems. Running on exchanges of energy and resources that resemble the metabolism of a living body, they take in materials, consume power, and leave waste behind.</p>
        <p>Human labor is part of that metabolism too, in the mines and factories where devices begin. As we keep expanding the <a href="https://anthropocene.univie.ac.at/resources/technosphere/" target="_blank" rel="noopener noreferrer">technosphere</a>, with data centers, mines, wires and labor, grounding it in its physical and ecological realities becomes a more urgent project.</p>
      </Window>
      <Window title="About the Test">
        <h2>About the test</h2>
        <p>The test invites you to locate yourself in this system. Your habits, your devices, and the flows of energy, materials and labor they connect to are all "here." Where is here, exactly?</p>
        <div className="btns">
          <button type="button" className="btn pri" onClick={() => navigate(done ? '/results' : '/test')}>{done ? 'See results' : 'Take the test'}</button>
        </div>
      </Window>
      <Window title="Technosphere" pad={0}>
        <h2 style={{ padding: '20px 20px 0' }}>The Technosphere</h2>
        <p className="dim" style={{ padding: '0 20px' }}>Hover over an image to read its caption.</p>
        <TechnosphereScroller />
      </Window>
    </main>
  );
}
