import React, { useState, useEffect } from 'react';
import { Button } from '@vkontakte/vkui';
import '@vkontakte/vkui/dist/vkui.css';
import bridge from '@vkontakte/vk-bridge';
import type { Question } from '../types';

interface GameScreenProps {
  question: Question;
  questionNumber: number;
  totalQuestions: number;
  onAnswer: (points: number) => void;
  onFinish: () => void;
}

const POINTS = [50, 30, 20, 10];

function shuffleAnswers(answers: Question['answers']): Question['answers'] {
  return [...answers].sort(() => Math.random() - 0.5);
}

export const GameScreen: React.FC<GameScreenProps> = ({
  question,
  questionNumber,
  totalQuestions,
  onAnswer,
  onFinish,
}) => {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [hasAnswered, setHasAnswered] = useState(false);
  const [shuffledAnswers, setShuffledAnswers] = useState<Question['answers']>([]);
  const [earnedPoints, setEarnedPoints] = useState(0);

  useEffect(() => {
    setShuffledAnswers(shuffleAnswers(question.answers));
    setSelectedIndex(null);
    setHasAnswered(false);
    setEarnedPoints(0);
  }, [question]);

  const sortedByPercent = [...shuffledAnswers].sort((a, b) => b.percent - a.percent);

  const getPointsForAnswer = (answerText: string): number => {
    const rank = sortedByPercent.findIndex(a => a.text === answerText);
    return rank >= 0 ? POINTS[Math.min(rank, POINTS.length - 1)] : 0;
  };

  const handleAnswerClick = (answer: Question['answers'][0], idx: number) => {
    if (hasAnswered) return;

    const points = getPointsForAnswer(answer.text);
    setSelectedIndex(idx);
    setHasAnswered(true);
    setEarnedPoints(points);

    try {
      bridge.send('VKWebAppFlashSetLevel', { level: 1 });
    } catch (_) {
      // ignore
    }
  };

  const handleNext = () => {
    onAnswer(earnedPoints);
  };

  const isCorrectAnswer = (answer: Question['answers'][0]) => {
    return answer.text === sortedByPercent[0].text;
  };

  const getAnswerClass = (answer: Question['answers'][0], idx: number) => {
    const classes = ['answer-item'];
    if (hasAnswered) {
      classes.push('answer-btn');
      if (isCorrectAnswer(answer)) {
        classes.push('most-popular');
      }
      if (idx === selectedIndex) {
        if (isCorrectAnswer(answer)) {
          classes.push('correct-answer', 'winner');
        } else {
          classes.push('wrong-answer');
        }
      }
    }
    return classes.join(' ');
  };

  const isLast = questionNumber >= totalQuestions;

  return (
    <div className="screen-container animate-fadeIn" style={{ padding: '16px' }}>
      <div className="question-counter">
        Вопрос {questionNumber} из {totalQuestions}
      </div>

      <div className="question-card" style={{ width: '100%', maxWidth: 420 }}>
        <span className="category-badge">{question.category}</span>
        <h2 className="question-text">{question.text}</h2>

        <div className="answers-list">
          {shuffledAnswers.map((answer, idx) => (
            <button
              key={idx}
              className={getAnswerClass(answer, idx)}
              onClick={() => handleAnswerClick(answer, idx)}
              disabled={hasAnswered}
              style={{
                background: hasAnswered ? undefined : 'var(--vkui--button_background_secondary)',
                color: 'var(--vkui--text_primary)',
              }}
            >
              {hasAnswered && (
                <div
                  className="progress-bg"
                  style={{
                    width: `${answer.percent}%`,
                    backgroundColor: isCorrectAnswer(answer)
                      ? '#FFC107'
                      : idx === selectedIndex
                      ? '#f44336'
                      : '#aaa',
                  }}
                />
              )}
              <div className="answer-text">
                <div>{answer.text}</div>
                {hasAnswered && (
                  <div className="percent">👆 {answer.percent}%</div>
                )}
              </div>
            </button>
          ))}
        </div>

        {hasAnswered && earnedPoints > 0 && (
          <div className="score-popup">+{earnedPoints} 🏆</div>
        )}

        {hasAnswered && earnedPoints === 0 && (
          <div className="score-popup" style={{ fontSize: 32 }}>Мимо! 😅</div>
        )}
      </div>

      {hasAnswered && (
        <div className="buttons-row" style={{ marginTop: 20 }}>
          <Button
            size="l"
            mode="primary"
            onClick={isLast ? onFinish : handleNext}
            className="action-btn"
          >
            {isLast ? 'Посмотреть результат' : 'Следующий вопрос →'}
          </Button>
        </div>
      )}
    </div>
  );
};
