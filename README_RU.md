# Лендинг Dynasty by HRMNY

## Что внутри

- `index.html` — структура лендинга и форма регистрации.
- `styles.css` — визуальный стиль, адаптив и первый экран.
- `script.js` — логика отправки формы. Сейчас Google Sheets URL ещё не подключён.
- `assets/dynasty-hero.png` — фоновое изображение первого экрана.

## Как открыть локально

Можно открыть `index.html` двойным кликом в браузере. Для проверки через локальный сервер:

```powershell
python -m http.server 8080
```

После этого открыть:

```text
http://localhost:8080
```

## Как подключить Google Таблицу

1. Создать Google Sheet с колонками:
   `submittedAt`, `fullName`, `email`, `phone`, `source`.
2. В Google Таблице открыть `Extensions` → `Apps Script`.
3. Вставить Apps Script код, который принимает `POST` и добавляет строку в таблицу.
4. Опубликовать скрипт через `Deploy` → `New deployment` → `Web app`.
5. Доступ выбрать `Anyone`.
6. Скопировать Web app URL.
7. В `script.js` вставить URL в строку:

```js
const GOOGLE_SHEETS_WEB_APP_URL = "PASTE_WEB_APP_URL_HERE";
```

## Пример Apps Script

```js
const SHEET_NAME = "Sheet1";

function doPost(e) {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEET_NAME);
  const data = e.parameter;

  sheet.appendRow([
    data.submittedAt || new Date().toISOString(),
    data.fullName || "",
    data.email || "",
    data.phone || "",
    data.source || "dynasty-landing"
  ]);

  return ContentService
    .createTextOutput(JSON.stringify({ ok: true }))
    .setMimeType(ContentService.MimeType.JSON);
}
```

## Как залить на домен и хостинг

1. Загрузить на хостинг все файлы и папку `assets` в корневую папку сайта, обычно это `public_html`, `www`, `htdocs` или папка проекта.
2. Убедиться, что файл называется именно `index.html`.
3. Проверить, что рядом лежат `styles.css`, `script.js`, а путь `assets/dynasty-hero.png` открывается без ошибки.
4. Если домен уже привязан к хостингу, сайт откроется по домену автоматически.
5. Если используется отдельный билдер или CDN, загрузить файлы как статический сайт без сборки.
6. После подключения Google Sheets отправить тестовую заявку и проверить, что строка появилась в таблице.

## Важно перед публикацией

- Сейчас форма не пишет в таблицу, пока в `script.js` не вставлен Web app URL.
- После публикации Apps Script иногда нужно один раз вручную разрешить доступ к таблице от аккаунта владельца.
- Для продакшена лучше добавить страницу политики конфиденциальности или текст согласия на обработку данных, если этого требует юридическая часть проекта.
