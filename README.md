# Kobzar SweetStudio

Двомовна сторінка домашніх тортів на замовлення в Торонто.

## Локальний перегляд

Запустіть `python3 -m http.server 8080 --directory docs` і відкрийте http://localhost:8080.

## GitHub Pages

Settings → Pages → Deploy from a branch → main → /docs → Save.

## Публікація через Cloudflare Pages

У Workers & Pages створіть проєкт Pages із GitHub. Надайте Cloudflare доступ лише до цього репозиторію.

| Поле | Значення |
| --- | --- |
| Project name | kobzar-sweetstudio |
| Production branch | main |
| Framework preset | None |
| Build command | Залишити порожнім |
| Build output directory | docs |
| Root directory | За замовчуванням |

Після першого розгортання перевірте галерею, форму та посилання на Facebook. Зміни у main автоматично оновлюють сайт після підключення Git.

## Редагування

Усі публічні файли розташовані в docs. Основний текст міститься в index.html та en/index.html, назви тортів і текст запиту в uk-CA.js та en-CA.js відповідно. Форма готує повідомлення для копіювання. Відвідувач надсилає його через Facebook самостійно.
