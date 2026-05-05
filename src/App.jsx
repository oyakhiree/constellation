import { useReducer, useEffect, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import Scene1_Arrival from './components/Scene1_Arrival.jsx';
import Scene2_Countdown from './components/Scene2_Countdown.jsx';
import Scene3_Constellation from './components/Scene3_Constellation.jsx';
import Scene4_Transition from './components/Scene4_Transition.jsx';
import Scene5_Letter from './components/Scene5_Letter.jsx';
import Scene6_Ending from './components/Scene6_Ending.jsx';

// ── Scene FSM ──────────────────────────────────────────────────────────────
const SCENE = {
  ARRIVAL:       'arrival',
  COUNTDOWN:     'countdown',
  CONSTELLATION: 'constellation',
  TRANSITION:    'transition',
  LETTER:        'letter',
  ENDING:        'ending',
};

const initialState = { scene: SCENE.ARRIVAL };

function sceneReducer(state, action) {
  switch (action.type) {
    case 'ENTER':           return { scene: SCENE.COUNTDOWN };
    case 'COUNTDOWN_DONE':  return { scene: SCENE.CONSTELLATION };
    case 'ORIGIN_CLICKED':  return { scene: SCENE.TRANSITION };
    case 'TRANSITION_DONE': return { scene: SCENE.LETTER };
    case 'LETTER_DONE':     return { scene: SCENE.ENDING };
    case 'REPLAY':          return { ...initialState };
    default: return state;
  }
}

// ── App ─────────────────────────────────────────────────────────────────────
export default function App() {
  const [state, dispatch] = useReducer(sceneReducer, initialState);
  const [fontsReady, setFontsReady] = useState(false);

  // ── Font loading gate — prevents FOUT on Scene 1 ──────────────────────────
  useEffect(() => {
    document.fonts.ready.then(() => setFontsReady(true));
  }, []);

  // ── Mobile viewport height fix ────────────────────────────────────────────
  useEffect(() => {
    const setVH = () => {
      document.documentElement.style.setProperty(
        '--vh', `${window.innerHeight * 0.01}px`
      );
    };
    setVH();
    window.addEventListener('resize', setVH);
    return () => window.removeEventListener('resize', setVH);
  }, []);

  // ── Hold on black until fonts are ready ──────────────────────────────────
  if (!fontsReady) {
    return (
      <div style={{ background: '#040408', width: '100vw', height: '100vh' }} />
    );
  }

  return (
    <AnimatePresence mode="wait">
      {state.scene === SCENE.ARRIVAL && (
        <Scene1_Arrival
          key="scene-arrival"
          onEnter={() => dispatch({ type: 'ENTER' })}
        />
      )}

      {state.scene === SCENE.COUNTDOWN && (
        <Scene2_Countdown
          key="scene-countdown"
          onComplete={() => dispatch({ type: 'COUNTDOWN_DONE' })}
        />
      )}

      {state.scene === SCENE.CONSTELLATION && (
        <Scene3_Constellation
          key="scene-constellation"
          onOriginClick={() => dispatch({ type: 'ORIGIN_CLICKED' })}
        />
      )}

      {state.scene === SCENE.TRANSITION && (
        <Scene4_Transition
          key="scene-transition"
          onComplete={() => dispatch({ type: 'TRANSITION_DONE' })}
        />
      )}

      {state.scene === SCENE.LETTER && (
        <Scene5_Letter
          key="scene-letter"
          onComplete={() => dispatch({ type: 'LETTER_DONE' })}
        />
      )}

      {state.scene === SCENE.ENDING && (
        <Scene6_Ending
          key="scene-ending"
          onReplay={() => dispatch({ type: 'REPLAY' })}
        />
      )}
    </AnimatePresence>
  );
}
