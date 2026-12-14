import { useOutletContext } from 'react-router-dom';

export interface TestState {
  sec: number;
  answers: Record<string, number>;
  agreed: boolean;
  done: boolean;
  set: (patch: Partial<Pick<TestState, 'sec' | 'answers' | 'agreed'>>) => void;
  finish: () => void;
  reset: () => void;
}

export const useTest = () => useOutletContext<TestState>();
