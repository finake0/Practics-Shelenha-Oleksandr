import { getFavorites, saveFavorites } from '../services/storage.js';

class FavoritesList extends HTMLElement {
    private shadow: ShadowRoot;
    private favorites: any[] = [];

    constructor() {
        super();
        this.shadow = this.attachShadow({ mode: 'open' });

        window.addEventListener('add-favorite', async (e: any) => {
            const item = e.detail;
            const exists = this.favorites.some(f => f.id === item.id);
            if (!exists) {
                this.favorites.push(item);
                try {
                    await saveFavorites(this.favorites);
                    this.render();
                    console.log('Персонаж додано у вибране:', item.name);
                } catch (error) {
                    console.error('Помилка збереження:', error);
                }
            } else {
                console.log('Персонаж вже є у вибраному');
            }
        });
    }

    async connectedCallback() {
        try {
            this.favorites = await getFavorites();
            this.render();
        } catch (error) {
            console.error('Помилка завантаження вибраного:', error);
            this.favorites = [];
            this.render();
        }
    }

    private render() {
        this.shadow.innerHTML = `
            <style>
                ul { padding: 0; }
                li { list-style: none; margin-bottom: 6px; padding: 4px; background: #f0f0f0; border-radius: 4px; }
            </style>

            <h2>Вибране</h2>
            <ul>
                ${this.favorites.length > 0 
                    ? this.favorites.map(f => `<li>${f.name}</li>`).join('')
                    : '<li>Немає вибраних персонажів</li>'
                }
            </ul>
        `;
    }
}

customElements.define('favorites-list', FavoritesList);

