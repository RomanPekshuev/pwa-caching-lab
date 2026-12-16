const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.static(path.join(__dirname, 'public')));

app.get('/api/news', (req, res) => {
    const news = [
        { id: 1, title: 'Вышел новый стандарт ECMAScript', category: 'JS', summary: 'Обзор новых возможностей языка.' },
        { id: 2, title: 'Браузеры ускоряют рендеринг', category: 'Web', summary: 'Новые движки показывают прирост 20%.' },
        { id: 3, title: 'PWA заменяют нативные приложения', category: 'Mobile', summary: 'Статистика установок за последний год.' },
        { id: 4, title: 'Безопасность в Service Worker', category: 'Security', summary: 'Лучшие практики изоляции данных.' },
        { id: 5, title: 'WebAssembly достигает новых высот', category: 'Performance', summary: 'Игры и тяжелые вычисления в браузере.' },
        { id: 6, title: 'CSS Container Queries в продакшене', category: 'CSS', summary: 'Как адаптировать компоненты без медиа-запросов.' }
    ];
    res.json({
        serverTime: new Date().toISOString(),
        items: news
    });
});

app.get('/api/tips', (req, res) => {
    setTimeout(() => {
        const tips = [
            { id: 1, title: 'Кэшируйте App Shell', text: 'Это гарантирует мгновенный запуск приложения.' },
            { id: 2, title: 'Используйте skipWaiting', text: 'Для немедленной активации нового Service Worker.' },
            { id: 3, title: 'Всегда клонируйте Response', text: 'Тело ответа можно прочитать только один раз!' },
            { id: 4, title: 'Проверяйте response.ok', text: 'Не кэшируйте ошибки 404 или 500.' }
        ];
        res.json({
            updatedAt: new Date().toISOString(),
            items: tips
        });
    }, 700);
});

app.listen(PORT, () => {
    console.log(`Сервер запущен: http://localhost:${PORT}`);
});