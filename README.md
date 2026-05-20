# Приложение 20-01 — телефонный справочник

Express HTTP-сервер на порту **3000** (или `process.env.PORT` на Heroku).

## Запуск

```bash
npm install
npm start
```

Откройте в браузере: http://localhost:3000/

> Если порт 3000 занят (например, лабой 19), остановите другой процесс или задайте `PORT=3001`.

## Структура

- `app.js` — маршруты GET/POST
- `phonebook.json` — данные справочника (в корне приложения)
- `views/` — шаблоны Handlebars (layout, partial, формы)
- `public/` — статические CSS и JS

## Heroku (задание 03)

1. Установите [Heroku CLI](https://devcenter.heroku.com/articles/heroku-cli).
2. В каталоге `20-01`:

```bash
heroku login
heroku create
git init
git add .
git commit -m "Lab 20-01 phonebook"
heroku git:remote -a <имя-приложения>
git push heroku master
```

Heroku сам задаёт `PORT`; `Procfile` уже содержит `web: node app.js`.

## Ответы на вопросы (задание 04)

См. файл `../Задание_04_ответы.md` в родительской папке.
