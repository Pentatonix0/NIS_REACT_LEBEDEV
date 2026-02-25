# HW_3 - E-commerce Admin (React + TypeScript)

SPA административная панель для e-commerce сценариев на базе `DummyJSON` API.

## Стек

- React + TypeScript (strict mode)
- Redux Toolkit + RTK Query
- React Router v6
- i18next + react-i18next
- Vite

## Реализованные требования

### 1. Аутентификация и авторизация

- Страница входа: `/login`
- UI-заглушка регистрации: `/register`
- Логин через `POST /auth/login` (RTK Query)
- Инициализация пользователя через `GET /auth/me` при перезагрузке
- Хранение `accessToken` + пользователя в Redux (`auth` slice)
- Persist токена в `localStorage`
- Logout с полной очисткой сессии (`/logout` + кнопка в профиле)
- Protected routes + редиректы:
  - неавторизованный -> `/login`
  - авторизованный на публичных маршрутах -> `/`

### 2. Маршрутизация и layout

- Публичные маршруты: `/login`, `/register`
- Приватные маршруты: `/`, `/products`, `/products/:id`, `/profile`, `/settings`, `/logout`
- Страница `404` для `*`
- Lazy loading всех страниц
- Общий layout приватной части (Sidebar + Header)

### 3. Продукты (RTK Query)

- Список продуктов: `GET /products`
- Поиск: `GET /products/search`
- Детальная карточка: `GET /products/{id}`
- Пагинация через query params (`limit`, `skip`) и URL-параметры (`page`, `search`)
- Обработка loading / error / empty состояний
- Кэш RTK Query и переиспользование данных

### 4. Профиль

- Отображение `name`, `email`, `username`
- Быстрый logout

### 5. Настройки

- Язык: `ru / en`
- Тема: `light / dark`
- Размер страницы каталога
- Хранение настроек в Redux (`settings` slice)
- Persist настроек в `localStorage`
- Мгновенное применение темы и языка

### 6. Интернационализация

- Полная поддержка `ru` / `en`
- Переведены страницы, формы, базовые API-ошибки, empty-state
- Переключение языка без перезагрузки
- JSON-словарь переводов

### 7. Архитектура

Проект организован в FSD-структуре:

```text
src/
 ├── app/
 ├── pages/
 ├── widgets/
 ├── features/
 ├── entities/
 └── shared/
```

- UI и бизнес-логика разделены
- API-слой изолирован (`shared/api/baseApi` + entity endpoints)
- Переиспользуемые UI-компоненты в `shared/ui`
- Типизированные селекторы и хуки
- Error Boundary в корне приложения

## Быстрый старт

```bash
npm install
npm run dev
```

Сборка:

```bash
npm run build
```

Type check:

```bash
npm run typecheck
```

## Тестовые данные для входа (DummyJSON)

- `username`: `emilys`
- `password`: `emilyspass`

## Скриншоты

Ключевые сценарии для отчета размещайте в `docs/screenshots/`:

- `login.png`
- `dashboard.png`
- `products.png`
- `product-details.png`
- `settings.png`
- `profile.png`

### Login
![Login](docs/screenshots/login.png)

### Dashboard
![Dashboard](docs/screenshots/dashboard.png)

### Products
![Products](docs/screenshots/products.png)

### Product Details
![Product Details](docs/screenshots/product-details.png)

### Settings
![Settings](docs/screenshots/settings.png)

### Profile
![Profile](docs/screenshots/profile.png)
