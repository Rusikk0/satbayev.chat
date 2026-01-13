# Инструкция по добавлению в GitHub репозиторий

## Вариант 1: Через веб-интерфейс GitHub (самый простой)

1. Зайдите на [github.com](https://github.com) и войдите в аккаунт
2. Нажмите кнопку **"+"** в правом верхнем углу → **"New repository"**
3. Заполните:
   - **Repository name**: `anonymous-chat` (или любое другое имя)
   - **Description**: "Анонимный чат с автоматическим удалением сообщений"
   - Выберите **Public** или **Private**
   - **НЕ** ставьте галочки на "Add a README file" и других опциях
4. Нажмите **"Create repository"**
5. На странице репозитория найдите раздел **"uploading an existing file"**
6. Перетащите все файлы из папки проекта:
   - `server.js`
   - `index.html`
   - `package.json`
   - `README.md`
   - `.gitignore`
   - `Procfile`
   - `chat.html` (если нужен)
7. Нажмите **"Commit changes"**

## Вариант 2: Через Git (если установлен)

Если у вас установлен Git, выполните в терминале:

```bash
# Инициализация репозитория
git init

# Добавление всех файлов
git add .

# Первый коммит
git commit -m "Initial commit: Анонимный чат"

# Добавление удаленного репозитория (замените YOUR_USERNAME на ваш GitHub username)
git remote add origin https://github.com/YOUR_USERNAME/anonymous-chat.git

# Отправка на GitHub
git branch -M main
git push -u origin main
```

## Вариант 3: Через GitHub Desktop

1. Скачайте [GitHub Desktop](https://desktop.github.com/)
2. Установите и войдите в аккаунт
3. File → Add Local Repository
4. Выберите папку с проектом
5. Нажмите "Publish repository"
6. Выберите имя и описание
7. Нажмите "Publish Repository"

## После загрузки на GitHub

После того как файлы будут на GitHub, вы можете:

1. **Задеплоить на Render/Railway** - подключите GitHub репозиторий к платформе
2. **Поделиться ссылкой** - другие смогут скачать и использовать ваш чат
3. **Клонировать на другой компьютер** - `git clone https://github.com/YOUR_USERNAME/anonymous-chat.git`

## Важные файлы для репозитория

✅ **Обязательно добавьте:**
- `server.js` - сервер
- `index.html` - интерфейс
- `package.json` - зависимости
- `README.md` - документация
- `.gitignore` - игнорируемые файлы

❌ **НЕ добавляйте:**
- `node_modules/` - будет установлен через `npm install`
- `.env` - если будете использовать
- Логи и временные файлы
