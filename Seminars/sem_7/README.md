# Seminar 7

React + TypeScript приложение для получения курса валют к рублю через сторонний API.

Что реализовано:

- запрос к внешнему API при монтировании компонента;
- получение курсов `USD`, `EUR`, `GBP` к `RUB`;
- отображение курсов в локали `ru-RU`;
- вывод времени успешного получения данных в полном формате `ru-RU`;
- обработка состояний загрузки, ошибки и отсутствующего API key;
- оформление в той же визуальной стилистике, что и прошлые проекты.

API:

- рекомендованный сервис: [ExchangeRate-API](https://www.exchangerate-api.com/)
- документация free-плана: [docs/free](https://www.exchangerate-api.com/docs/free)

Как получить ключ:

1. Откройте сайт [ExchangeRate-API](https://www.exchangerate-api.com/).
2. Нажмите `Get Free Key`.
3. Зарегистрируйтесь и откройте dashboard.
4. Скопируйте выданный API key.
5. Создайте файл `.env` на основе `.env.example`.
6. Добавьте ключ в переменную `VITE_EXCHANGE_RATE_API_KEY`.

Пример `.env`:

```bash
VITE_EXCHANGE_RATE_API_KEY=your_real_key
```

## Важно!

Я запушил .env! Я это знаю, в рамках этого задания так сделать проще всего

Команды:

```bash
npm install
npm run dev
npm run build
```
