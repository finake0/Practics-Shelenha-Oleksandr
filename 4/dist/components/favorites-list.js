"use strict";
class FavoritesList extends HTMLElement {
    constructor() {
        super();
        this.favorites = [];
        this.shadow = this.attachShadow({ mode: 'open' });
        window.addEventListener('add-favorite', (e) => {
            this.favorites.push(e.detail);
            this.render();
        });
    }
    render() {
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
