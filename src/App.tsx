import React, { useState, useEffect, useCallback } from 'react';
import { AppRoot } from '@vkontakte/vkui';
import '@vkontakte/vkui/dist/vkui.css';
import './index.css';
import bridge from '@vkontakte/vk-bridge';
import type { Screen, Question } from './types';
import { questions as allQuestions } from './data/questions';
import { StartScreen } from './components/StartScreen';
import { GameScreen } from './components/GameScreen';
import { ResultScreen } from './components/ResultScreen';

const QUESTIONS_COUNT = 5;

function getRandomQuestions(): Question[] {
  const shuffled = [...allQuestions].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, QUESTIONS_COUNT);
}

const App: React.FC = () => {
  const [screen, setScreen] = useState<Screen>('start');
  const [gameQuestions, setGameQuestions] = useState<Question[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);

  useEffect(() => {
    try {
      bridge.send('VKWebAppInit', {});
    } catch (_) {
      // ignore
    }
  }, []);

  const handleStart = useCallback(() => {
    setGameQuestions(getRandomQuestions());
    setCurrentIndex(0);
    setScore(0);
    setScreen('game');
  }, []);

  const handleAnswer = useCallback((points: number) => {
    setScore(prev => prev + points);
    const next = currentIndex + 1;
    if (next >= QUESTIONS_COUNT) {
      setScreen('result');
    } else {
      setCurrentIndex(next);
    }
  }, [currentIndex]);

  const handleFinish = useCallback(() => {
    setScreen('result');
  }, []);

  const handleRestart = useCallback(() => {
    setScreen('start');
  }, []);

  return (
    <AppRoot>
      {screen === 'start' && (
        <StartScreen onStart={handleStart} />
      )}
      {screen === 'game' && gameQuestions[currentIndex] && (
        <GameScreen
          key={currentIndex}
          question={gameQuestions[currentIndex]}
          questionNumber={currentIndex + 1}
          totalQuestions={QUESTIONS_COUNT}
          onAnswer={handleAnswer}
          onFinish={handleFinish}
        />
      )}
      {screen === 'result' && (
        <ResultScreen
          score={score}
          total={50 * QUESTIONS_COUNT}
          onRestart={handleRestart}
        />
      )}
    </AppRoot>
  );
};

export default App;
