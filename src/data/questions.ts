import type { Question } from '../types';

export const questions: Question[] = [
  {
    id: 1,
    text: 'Назовите вещь в кармане школьника',
    category: 'Школа',
    answers: [
      { text: 'Телефон', percent: 45 },
      { text: 'Ключи', percent: 25 },
      { text: 'Деньги', percent: 18 },
      { text: 'Жвачка', percent: 12 },
    ],
  },
  {
    id: 2,
    text: 'Что чаще всего теряют дома?',
    category: 'Быт',
    answers: [
      { text: 'Ключи', percent: 40 },
      { text: 'Пульт от TV', percent: 28 },
      { text: 'Телефон', percent: 20 },
      { text: 'Носки', percent: 12 },
    ],
  },
  {
    id: 3,
    text: 'Чем занимаются на работе вместо дел?',
    category: 'Работа',
    answers: [
      { text: 'Пьют чай', percent: 35 },
      { text: 'Смотрят в телефон', percent: 30 },
      { text: 'Общаются с коллегами', percent: 20 },
      { text: 'Едят', percent: 15 },
    ],
  },
  {
    id: 4,
    text: 'Что люди делают в очереди?',
    category: 'Быт',
    answers: [
      { text: 'Смотрят в телефон', percent: 40 },
      { text: 'Нервничают', percent: 25 },
      { text: 'Разговаривают', percent: 20 },
      { text: 'Зевают', percent: 15 },
    ],
  },
  {
    id: 5,
    text: 'Самый популярный вопрос на отдыхе',
    category: 'Отдых',
    answers: [
      { text: 'Как там дома?', percent: 38 },
      { text: 'Сколько стоит?', percent: 30 },
      { text: 'Когда домой?', percent: 22 },
      { text: 'Тебе нравится?', percent: 10 },
    ],
  },
  {
    id: 6,
    text: 'Что люди забывают взять в отпуск?',
    category: 'Отдых',
    answers: [
      { text: 'Зарядку для телефона', percent: 35 },
      { text: 'Документы', percent: 30 },
      { text: 'Купальник/плавки', percent: 20 },
      { text: 'Лекарства', percent: 15 },
    ],
  },
  {
    id: 7,
    text: 'О чём врет简历?',
    category: 'Работа',
    answers: [
      { text: 'Опыт работы', percent: 40 },
      { text: 'Языки', percent: 28 },
      { text: 'Зарплата', percent: 22 },
      { text: 'Возраст', percent: 10 },
    ],
  },
  {
    id: 8,
    text: 'Что самое сложное в готовке?',
    category: 'Быт',
    answers: [
      { text: 'Найти время', percent: 35 },
      { text: 'Выбрать рецепт', percent: 28 },
      { text: 'Купить продукты', percent: 22 },
      { text: 'Помыть посуду', percent: 15 },
    ],
  },
  {
    id: 9,
    text: 'О чём говорят на первом свидании?',
    category: 'Отношения',
    answers: [
      { text: 'Хобби и интересы', percent: 38 },
      { text: 'Работа', percent: 28 },
      { text: 'Путешествия', percent: 22 },
      { text: 'Еда', percent: 12 },
    ],
  },
  {
    id: 10,
    text: 'Что люди делают когда скучают?',
    category: 'Быт',
    answers: [
      { text: 'Листают ленту', percent: 42 },
      { text: 'Едят', percent: 25 },
      { text: 'Спят', percent: 20 },
      { text: 'Гуляют', percent: 13 },
    ],
  },
  {
    id: 11,
    text: 'Самая частая ложь в соцсетях',
    category: 'Быт',
    answers: [
      { text: 'Настроение', percent: 35 },
      { text: 'Отпуск/путешествия', percent: 32 },
      { text: 'Еда', percent: 20 },
      { text: 'Отношения', percent: 13 },
    ],
  },
  {
    id: 12,
    text: 'Что люди делают перед сном?',
    category: 'Быт',
    answers: [
      { text: 'Листают телефон', percent: 50 },
      { text: 'Смотрят TV/сериалы', percent: 28 },
      { text: 'Читают', percent: 14 },
      { text: 'Едят', percent: 8 },
    ],
  },
];
