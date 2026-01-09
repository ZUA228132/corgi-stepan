import { Recipe } from './types';

export const HERO_IMAGE = "https://images.unsplash.com/photo-1612536053381-696179b53685?q=80&w=1920&auto=format&fit=crop";

export const MOCK_RECIPES: Recipe[] = [
  {
    id: '1',
    title: 'Корги-Бургер "Королевский"',
    description: 'Сочный бургер, достойный самой королевы. Одобрено пушистыми экспертами.',
    ingredients: [
      'Булочка бриошь',
      'Говяжья котлета (200г)',
      'Сыр Чеддер',
      'Карамелизированный лук',
      'Секретный соус "Корги"'
    ],
    instructions: [
      'Обжарьте булочки до золотистой корочки.',
      'Приготовьте котлету на гриле (medium rare).',
      'Соберите бургер, щедро поливая соусом.',
      'Подавайте с улыбкой.'
    ],
    prepTime: '20 мин',
    servings: 1,
    difficulty: 'Средне',
    tags: ['Мясо', 'Ужин', 'Хит'],
    imageUrl: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: '2',
    title: 'Утренние Панкейки "Лапки"',
    description: 'Воздушные панкейки с кленовым сиропом для идеального начала дня.',
    ingredients: [
      'Мука (200г)',
      'Молоко (300мл)',
      'Яйца (2 шт)',
      'Разрыхлитель',
      'Кленовый сироп'
    ],
    instructions: [
      'Смешайте сухие ингредиенты.',
      'Взбейте яйца с молоком.',
      'Соедините смеси и жарьте на среднем огне.',
      'Украсьте ягодами.'
    ],
    prepTime: '15 мин',
    servings: 2,
    difficulty: 'Легко',
    tags: ['Завтрак', 'Сладкое'],
    imageUrl: 'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: '3',
    title: 'Энергетический Смузи "Зумми"',
    description: 'Когда нужно много энергии для беготни по парку.',
    ingredients: [
      'Шпинат',
      'Банан',
      'Яблоко',
      'Вода или кокосовое молоко',
      'Семена чиа'
    ],
    instructions: [
      'Поместите все в блендер.',
      'Взбейте до однородности.',
      'Выпейте немедленно!'
    ],
    prepTime: '5 мин',
    servings: 1,
    difficulty: 'Легко',
    tags: ['ЗОЖ', 'Напитки'],
    imageUrl: 'https://images.unsplash.com/photo-1610970881699-44a5587cabec?q=80&w=800&auto=format&fit=crop'
  }
];