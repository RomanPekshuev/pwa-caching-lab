const networkStatus = document.getElementById('network-status');
function updateNetworkStatus() {
    if (navigator.onLine) {
        networkStatus.textContent = 'Онлайн';
        networkStatus.className = 'online';
    } else {
        networkStatus.textContent = 'Офлайн';
        networkStatus.className = 'offline';
    }
}
window.addEventListener('online', updateNetworkStatus);
window.addEventListener('offline', updateNetworkStatus);
updateNetworkStatus();

const swStatus = document.getElementById('sw-status');
if ('serviceWorker' in navigator) {
    window.addEventListener('load', async () => {
        try {
            const reg = await navigator.serviceWorker.register('/sw.js');
            swStatus.textContent = `SW: Активен (scope: ${reg.scope})`;
            console.log('SW зарегистрирован:', reg);
        } catch (err) {
            swStatus.textContent = 'SW: Ошибка регистрации';
            console.error('Ошибка регистрации SW:', err);
        }
    });
}

let deferredPrompt;
const installBtn = document.getElementById('install-btn');

window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredPrompt = e;
    installBtn.style.display = 'inline-block';
});

installBtn.addEventListener('click', async () => {
    if (deferredPrompt) {
        deferredPrompt.prompt();
        const { outcome } = await deferredPrompt.userChoice;
        console.log(`Пользователь выбрал: ${outcome}`);
        if (outcome === 'accepted') {
            installBtn.style.display = 'none';
        }
        deferredPrompt = null;
    }
});

window.addEventListener('appinstalled', () => {
    console.log('PWA успешно установлено');
    installBtn.style.display = 'none';
    deferredPrompt = null;
});

async function fetchData() {
    try {
        const newsRes = await fetch('/api/news');
        const newsData = await newsRes.json();
        document.getElementById('news-time').textContent = `Время ответа сервера: ${newsData.serverTime}`;
        document.getElementById('news-list').innerHTML = newsData.items.map(item => 
            `<div class="item"><strong>${item.title}</strong> <span style="color:#666">[${item.category}]</span><br>${item.summary}</div>`
        ).join('');

        const tipsRes = await fetch('/api/tips');
        const tipsData = await tipsRes.json();
        document.getElementById('tips-time').textContent = `Время обновления: ${tipsData.updatedAt}`;
        document.getElementById('tips-list').innerHTML = tipsData.items.map(item => 
            `<div class="item"><strong>${item.title}:</strong> ${item.text}</div>`
        ).join('');
    } catch (error) {
        console.error('Ошибка загрузки данных:', error);
        document.getElementById('news-time').textContent = 'Ошибка загрузки (проверьте консоль)';
    }
}

fetchData();
document.getElementById('refresh-btn').addEventListener('click', fetchData);