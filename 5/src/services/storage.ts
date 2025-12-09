declare const Storage: any;

let store: any = null;
let initPromise: Promise<any> | null = null;

async function initStorage() {
    if (!store) {
        if (!initPromise) {
            initPromise = (async () => {
                try {
                    store = new Storage();
                    await store.create();
                    return store;
                } catch (error) {
                    console.error('Помилка ініціалізації Storage:', error);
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
        } else {
            const stored = localStorage.getItem('favorites');
            return stored ? JSON.parse(stored) : [];
        }
    } catch (error) {
        console.error('Помилка отримання вибраного:', error);
        const stored = localStorage.getItem('favorites');
        return stored ? JSON.parse(stored) : [];
    }
}

export async function saveFavorites(list: any[]) {
    try {
        const storage = await initStorage();
        if (storage) {
            await storage.set('favorites', list);
        } else {
            localStorage.setItem('favorites', JSON.stringify(list));
        }
    } catch (error) {
        console.error('Помилка збереження вибраного:', error);
        localStorage.setItem('favorites', JSON.stringify(list));
    }
}

