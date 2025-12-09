"use strict";
class PopupInfo extends HTMLElement {
    constructor() {
        super();
        this.shadow = this.attachShadow({ mode: 'open' });
        window.addEventListener('open-popup', (e) => {
            this.render(e.detail);
        });
    }
    render(item) {
        this.shadow.innerHTML = `
            <style>
                #popup {
                    position: fixed;
                    top: 50%;
                    left: 50%;
                    transform: translate(-50%, -50%);
                    background: white;
                    padding: 20px;
                    border: 1px solid #aaa;
                    border-radius: 8px;
                    z-index: 10;
                }
                #overlay {
                    position: fixed;
                    top: 0;
                    left: 0;
                    width: 100%;
                    height: 100%;
                    background: rgba(0,0,0,0.4);
                    z-index: 5;
                }
                button {
                    margin-top: 10px;
                    padding: 8px 12px;
                }
            </style>

            <div id="overlay"></div>
            <div id="popup">
                <h3>${item.name}</h3>
                <p><b>Вид:</b> ${item.species}</p>
                <p><b>Стать:</b> ${item.gender}</p>
                <p><b>Статус:</b> ${item.status}</p>

                <button id="add">Додати у вибране</button>
                <button id="close">Закрити</button>
            </div>
        `;
        this.shadow.querySelector('#close')?.addEventListener('click', () => {
            this.shadow.innerHTML = '';
        });
        this.shadow.querySelector('#add')?.addEventListener('click', () => {
            window.dispatchEvent(new CustomEvent('add-favorite', { detail: item }));
            // Закрываем попап после добавления
            this.shadow.innerHTML = '';
        });
    }
}
customElements.define('popup-info', PopupInfo);
