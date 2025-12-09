import { getCharacters } from '../services/api.js';

declare const Chart: any;

class CharactersTable extends HTMLElement {
    private shadow: ShadowRoot;
    private data: any[] = [];

    constructor() {
        super();
        this.shadow = this.attachShadow({ mode: 'open' });
    }

    async connectedCallback() {
        this.data = await getCharacters();
        this.render();
        this.attachRowHandlers();
        this.drawStats();
    }

    private attachRowHandlers() {
        const rows = this.shadow.querySelectorAll('tr[data-id]');
        rows.forEach(row => {
            row.addEventListener('click', () => {
                const id = row.getAttribute('data-id');
                const item = this.data.find(i => i.id == id);
                window.dispatchEvent(new CustomEvent('open-popup', { detail: item }));
            });
        });
    }

    private drawStats() {
        const canvas = this.shadow.querySelector('#chart') as HTMLCanvasElement;
        const statuses = this.data.reduce((acc: any, item: any) => {
            acc[item.status] = (acc[item.status] || 0) + 1;
            return acc;
        }, {});

        new Chart(canvas, {
            type: 'pie',
            data: {
                labels: Object.keys(statuses),
                datasets: [{
                    data: Object.values(statuses)
                }]
            }
        });
    }

    private render() {
        this.shadow.innerHTML = `
            <style>
                table {
                    border-collapse: collapse;
                    width: 400px;
                }
                th, td {
                    border: 1px solid #888;
                    padding: 8px;
                }
                tr:hover {
                    background: #eef;
                    cursor: pointer;
                }
            </style>

            <h2>Усі персонажі</h2>

            <table>
                <tr>
                    <th>Ім'я</th>
                    <th>Вид</th>
                    <th>Стать</th>
                    <th>Статус</th>
                </tr>
                ${this.data
                    .map(
                        c => `
                    <tr data-id="${c.id}">
                        <td>${c.name}</td>
                        <td>${c.species}</td>
                        <td>${c.gender}</td>
                        <td>${c.status}</td>
                    </tr>
                `
                    )
                    .join('')}
            </table>

            <h3>Статистика за статусом</h3>
            <canvas id="chart" width="300" height="300"></canvas>
        `;
    }
}

customElements.define('characters-table', CharactersTable);

