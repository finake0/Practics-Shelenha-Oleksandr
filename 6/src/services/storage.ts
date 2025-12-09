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
            if (!stored) return [];
            try {
                return JSON.parse(stored);
            } catch (parseError) {
                console.error('Помилка парсингу JSON:', parseError);
                return [];
            }
        }
    } catch (error) {
        console.error('Помилка отримання вибраного:', error);
        try {
            const stored = localStorage.getItem('favorites');
            if (!stored) return [];
            try {
                return JSON.parse(stored);
            } catch (parseError) {
                console.error('Помилка парсингу JSON:', parseError);
                return [];
            }
        } catch (localStorageError) {
            console.error('Помилка доступу до localStorage:', localStorageError);
            return [];
        }
    }
}

export async function saveFavorites(list: any[]) {
    try {
        const storage = await initStorage();
        if (storage) {
            await storage.set('favorites', list);
        } else {
            try {
                localStorage.setItem('favorites', JSON.stringify(list));
            } catch (localStorageError) {
                console.error('Помилка збереження в localStorage:', localStorageError);
            }
        }
    } catch (error) {
        console.error('Помилка збереження вибраного:', error);
        try {
            localStorage.setItem('favorites', JSON.stringify(list));
        } catch (localStorageError) {
            console.error('Помилка збереження в localStorage:', localStorageError);
        }
    }
}

export function resetStorage() {
    store = null;
    initPromise = null;
}

