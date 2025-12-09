class FavoritesList extends HTMLElement {
    private shadow: ShadowRoot;
    private favorites: any[] = [];

    constructor() {
        super();
        this.shadow = this.attachShadow({ mode: 'open' });

        window.addEventListener('add-favorite', (e: any) => {
            this.favorites.push(e.detail);
            this.render();
        });
    }

    private render() {
        this.shadow.innerHTML = `
            <style>
                ul { padding: 0; }
                li { list-style: none; margin-bottom: 6px; }
            </style>

            <h2>Вибране</h2>
            <ul>
                ${this.favorites.map(f => `<li>${f.name}</li>`).join('')}
            </ul>
        `;
    }
}

customElements.define('favorites-list', FavoritesList);

