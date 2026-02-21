# Nuxt Shop — Тестовое задание

Nuxt 4 приложение с каталогом товаров.

## Стек

- **Nuxt 4** + TypeScript
- **SCSS** + БЭМ методология
- **SSR** (Server-Side Rendering)
- Grid + Flex вёрстка
- Адаптивный дизайн (mobile, tablet, desktop)

## Запуск

```bash
# Установка зависимостей
npm install

# Разработка
npm run dev

# Продакшн сборка
npm run build
npm run preview
```

## Структура проекта

```
app/
├── pages/
│   ├── index.vue       # Главная страница
│   └── catalog.vue     # Каталог товаров
├── components/
│   ├── AppHeader.vue   # Шапка
│   ├── AppFooter.vue   # Подвал
│   └── ProductCard.vue # Карточка товара
├── composables/
│   └── useProducts.ts  # Composable для работы с API
├── types/
│   └── index.ts        # TypeScript типы
└── assets/scss/
    ├── _variables.scss  # SCSS переменные
    └── main.scss        # Глобальные стили
```

## Функциональность

- **Главная страница** — Hero секция + преимущества. Кнопка «В каталог» переходит на `/catalog`
- **Каталог** — SSR рендеринг первой страницы, бесконечная подгрузка через «Показать ещё»
- **Карточка товара** — изображение, название, категория, цена и цена x2 (цена/2 с округлением вверх), рейтинг, кнопка избранного (заглушка)
- **Обработка ошибок** — блок с кнопкой «Повторить» при сетевой ошибке
- **Адаптивность** — mobile (375px+), tablet (768px+), desktop (1280px+)

## API

`GET https://test-task-api.tapir.ws/products?page=1&limit=8`
