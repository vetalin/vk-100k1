import React from 'react';
import { Button } from '@vkontakte/vkui';
import '@vkontakte/vkui/dist/vkui.css';
import bridge from '@vkontakte/vk-bridge';

interface ResultScreenProps {
  score: number;
  total: number;
  onRestart: () => void;
}

function getResultEmoji(score: number, total: number): { emoji: string; text: string } {
  const pct = (score / total) * 100;
  if (pct >= 80) return { emoji: '🏆', text: 'Гений! Ты знаешь народ!' };
  if (pct >= 60) return { emoji: '🌟', text: 'Отлично! Почти гений!' };
  if (pct >= 40) return { emoji: '🤔', text: 'Неплохо! Но есть куда расти!' };
  if (pct >= 20) return { emoji: '😅', text: 'Ну... бывает!' };
  return { emoji: '🤦', text: 'Народ ты не понимаешь 😄' };
}

export const ResultScreen: React.FC<ResultScreenProps> = ({ score, total, onRestart }) => {
  const { emoji, text } = getResultEmoji(score, total);
  const maxScore = 50 * 5; // 5 questions × 50 max per question

  const handleShare = async () => {
    try {
      await bridge.send('VKWebAppShare', {
        link: 'https://vk.com/app1234567',
      });
    } catch (e) {
      // Fallback: try native share
      try {
        const shareUrl = `https://vk.com/app1234567`;
        window.open(shareUrl, '_blank');
      } catch (_) {
        // ignore
      }
    }
  };

  return (
    <div className="screen-container animate-fadeIn">
      <div className="result-emoji">{emoji}</div>
      <div className="result-label">Твой результат</div>
      <div className="result-score">{score}</div>
      <p style={{ opacity: 0.6, marginBottom: 4 }}>
        из {maxScore} возможных
      </p>
      <p style={{ fontSize: 18, marginTop: 8, fontWeight: 600 }}>{text}</p>

      <div className="buttons-row" style={{ flexDirection: 'column', alignItems: 'center', gap: 12 }}>
        <Button
          size="l"
          mode="primary"
          onClick={handleShare}
          className="action-btn"
          style={{ maxWidth: 280, width: '100%' }}
        >
          📤 Поделиться
        </Button>
        <Button
          size="l"
          mode="secondary"
          onClick={onRestart}
          className="action-btn"
          style={{ maxWidth: 280, width: '100%' }}
        >
          🔄 Играть снова
        </Button>
      </div>
    </div>
  );
};
