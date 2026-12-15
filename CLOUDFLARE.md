# Как выложить сайт на Cloudflare

## Вариант 1. Через GitHub (рекомендуется — обновляется сам)
1. Загрузите проект в репозиторий на GitHub (см. GITHUB.md).
2. Cloudflare → **Workers & Pages** → **Create** → вкладка **Pages** → **Connect to Git**.
3. Выберите репозиторий и укажите:
   - Framework preset: **React (Vite)** (или None)
   - Build command: `npm run build`
   - Build output directory: `dist`
4. **Save and Deploy**. Через 1–2 минуты сайт будет на адресе `ИМЯ.pages.dev`.
   После каждого коммита в GitHub Cloudflare пересобирает сайт сам.

## Вариант 2. Загрузить готовые файлы (без GitHub)
1. Cloudflare → **Workers & Pages** → **Create** → **Pages** → **Upload assets** (Direct Upload).
2. Придумайте имя проекта (например, `enactus-ec`) и перетащите архив `enactus_ec-site-dist.zip` или содержимое папки `dist`.
3. **Deploy site**.

## Вариант 3. Из командной строки
```bash
npm install
npm run build
npx wrangler login      # откроется браузер, войдите в Cloudflare
npx wrangler deploy     # настройки в wrangler.jsonc
```

## Свой домен
Проект → **Custom domains** → **Set up a custom domain** → введите домен (например, `enactus-ec.kg`) и следуйте подсказкам по DNS.

## Что уже настроено
- `public/_headers` — кэширование файлов и базовые заголовки безопасности.
- Старые адреса (`/projects`, `/team/hr` и др.) открывают нужный раздел: Pages отдаёт index.html для неизвестных путей, а для варианта 3 это задано в `wrangler.jsonc`.
- Все файлы меньше 25 МБ — это лимит Cloudflare на один файл (видео ≈ 24 МБ).
