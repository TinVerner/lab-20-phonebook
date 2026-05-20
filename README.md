# Приложение 20-01 — телефонный справочник

Express + Handlebars. Порт задаётся переменной `PORT` (на [Render](https://render.com) — автоматически), локально по умолчанию **3000**.

## Локальный запуск

```bash
npm install
npm start
```

http://localhost:3000/

## Деплой на Render (задание 03)

### 1. Репозиторий на GitHub

В папке `20-01`:

```bash
git add .
git commit -m "Lab 20-01 for Render"
```

Создайте репозиторий на GitHub и выполните:

```bash
git remote add origin https://github.com/<ваш-логин>/<имя-репо>.git
git branch -M main
git push -u origin main
```

### 2. Сервис на Render

1. [dashboard.render.com](https://dashboard.render.com) → **New +** → **Web Service**
2. Подключите GitHub-репозиторий с этим проектом
3. Параметры (часто подставятся из `render.yaml`):
   - **Root Directory** — оставить пустым, если репозиторий = только `20-01`; если весь репо — указать `20-01`
   - **Runtime:** Node
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
4. **Create Web Service** → дождаться Deploy

Готовый URL: `https://<имя-сервиса>.onrender.com`

### 3. Обновление после правок

```bash
git add .
git commit -m "update"
git push
```

Render пересоберёт приложение сам.

## Файлы проекта

| Файл / папка | Назначение |
|--------------|------------|
| `app.js` | Сервер и маршруты |
| `phonebook.json` | Данные справочника |
| `package.json` | Зависимости и `npm start` |
| `render.yaml` | Настройки деплоя Render |
| `views/` | Шаблоны `.hbs` |
| `public/` | CSS, JS |

## Задание 04

Ответы на вопросы: `../Задание_04_ответы.md`
