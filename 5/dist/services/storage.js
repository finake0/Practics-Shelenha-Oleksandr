let store = null;
let initPromise = null;
async function initStorage() {
    if (!store) {
        if (!initPromise) {
            initPromise = (async () => {
                try {
                    store = new Storage();
                    await store.create();
                    return store;
                }
                catch (error) {
                    console.error('Помилка ініціалізації Storage:', error);
                    // Fallback на localStorage, если Ionic Storage не работает
                    return null;
                }
            })();
        }
        store = await initPromise;
    }
    return store;
}
export async function getFavorites() {
    try {
        const storage = await initStorage();
        if (storage) {
            const favorites = await storage.get('favorites');
            return favorites || [];
        }
        else {
            // Fallback на localStorage
            const stored = localStorage.getItem('favorites');
            return stored ? JSON.parse(stored) : [];
        }
    }
    catch (error) {
        console.error('Помилка отримання вибраного:', error);
        // Fallback на localStorage
        const stored = localStorage.getItem('favorites');
        return stored ? JSON.parse(stored) : [];
    }
}
export async function saveFavorites(list) {
    try {
        const storage = await initStorage();
        if (storage) {
            await storage.set('favorites', list);
        }
        else {
            // Fallback на localStorage
            localStorage.setItem('favorites', JSON.stringify(list));
        }
    }
    catch (error) {
        console.error('Помилка збереження вибраного:', error);
        // Fallback на localStorage
        localStorage.setItem('favorites', JSON.stringify(list));
    }
}
