# Поддержка «Гайка Авто»

Публичные материалы для пользователей приложения. Для публикации используется GitHub Pages с Jekyll.

| Раздел | Файл |
| --- | --- |
| Главная | [index.md](index.md) |
| Контакты | [contacts.md](contacts.md) |
| Гараж и история ТО | [faq.md](faq.md) |
| ГайкаAI | [gaika-ai.md](gaika-ai.md) |
| [Политика конфиденциальности и согласие](https://screwauto.github.io/gayka-support/privacy/) | [privacy.md](privacy.md) · [PDF](docs/privacy.pdf) |
| [Использование ИИ](https://screwauto.github.io/gayka-support/ai-policy/) | [ai-policy.md](ai-policy.md) · [PDF](docs/ai-policy.pdf) |

## Как редактировать

Откройте файл раздела на GitHub, нажмите кнопку с карандашом и сохраните изменения. Контактная почта для всего сайта задаётся в [\_config.yml](_config.yml) в поле `support_email`.

## Как обновить PDF

Замените соответствующий файл в папке [docs](docs), сохранив его имя. Ссылки на страницу и PDF останутся прежними. Поле `pdf` в Markdown задаёт путь к документу от корня репозитория. Шаблон автоматически добавляет просмотр и скачивание.

Для просмотра используется локальная копия [PDF.js](https://www.npmjs.com/package/pdfjs-dist/v/5.4.624) 5.4.624 (Apache-2.0). Файлы в `assets/pdfjs` взяты из `legacy/build` пакета `pdfjs-dist`, расширение `.mjs` заменено на `.js`.

## Как добавить раздел

Скопируйте [faq.md](faq.md) в новый файл Markdown. В блоке между строками `---` оставьте `layout: support`, укажите свой заголовок в `title`, свободный адрес в `permalink` (например, `/updates/`), короткое описание в `summary` и номер в `order` (например, `4`). Ниже напишите текст страницы. Главная автоматически покажет ссылку в порядке `order`. Добавьте файл в таблицу этого README для удобства редакторов.

## Публикация

GitHub Pages публикует [сайт поддержки](https://screwauto.github.io/gayka-support/) из корня ветки `main` (Settings → Pages → Deploy from a branch → main → / (root)).
