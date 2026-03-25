import React from 'react';
import { Button } from '@vkontakte/vkui';
import '@vkontakte/vkui/dist/vkui.css';

interface StartScreenProps {
  onStart: () => void;
}

export const StartScreen: React.FC<StartScreenProps> = ({ onStart }) => {
  return (
    <div className="screen-container animate-fadeIn">
      <div className="logo-emoji">🎯</div>
      <h1 className="title">100 к 1</h1>
      <p className="subtitle">
        Угадай самый популярный ответ! Проверь, насколько ты предсказуем 😏
      </p>
      <Button
        size="l"
        mode="primary"
        onClick={onStart}
        className="action-btn"
        style={{ width: '100%', maxWidth: 280, marginTop: 8 }}
      >
        🎮 Играть
      </Button>
    </div>
  );
};
