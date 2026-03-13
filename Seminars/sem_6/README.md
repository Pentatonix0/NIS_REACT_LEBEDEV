# Seminar 6

React + TypeScript frontend-клиент для работы с публичным REST API пользователей.

Что реализовано:

- RTK Query `GET` endpoint для списка пользователей;
- отображение `name + email`;
- форма добавления пользователя через `POST` mutation;
- обновление списка после создания через обновление RTK Query-кэша;
- форма редактирования пользователя через `PUT` mutation;
- отдельный Axios-запрос с `AbortController`;
- Axios interceptor, добавляющий `baseURL` и `Authorization: Bearer demo-token`.

Команды:

```bash
npm install
npm run dev
npm run build
```
