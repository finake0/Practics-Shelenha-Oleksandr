export class TriangleCalculator extends HTMLElement {
    private shadow: ShadowRoot;

    constructor() {
        super();
        this.shadow = this.attachShadow({ mode: 'open' });
    }

    connectedCallback() {
        this.render();
        this.addListeners();
    }

    private addListeners() {
        const btn = this.shadow.querySelector('#calc-btn') as HTMLButtonElement;
        btn.addEventListener('click', () => this.calculate());
    }

    private getNumber(selector: string): number | null {
        const input = this.shadow.querySelector(selector) as HTMLInputElement;
        const value = parseFloat(input.value);
        return isFinite(value) && value > 0 ? value : null;
    }

    private calculate() {
        const a = this.getNumber('#a');
        const b = this.getNumber('#b');
        const result = this.shadow.querySelector('#result') as HTMLDivElement;

        if (a === null || b === null) {
            result.textContent = 'Некоректні дані';
            return;
        }

        const c = Math.sqrt(a * a + b * b);
        const s = (a * b) / 2;

        result.textContent = `Гіпотенуза: ${c.toFixed(2)}, Площа: ${s.toFixed(2)}`;
    }

    private render() {
        this.shadow.innerHTML = `
            <style>
                :host {
                    display: block;
                    padding: 20px;
                    border: 1px solid #ccc;
                    width: 300px;
                    border-radius: 8px;
                    font-family: Arial, sans-serif;
                }
                input {
                    display: block;
                    margin: 8px 0;
                    padding: 6px;
                    width: 100%;
                }
                button {
                    padding: 8px 12px;
                    width: 100%;
                    cursor: pointer;
                }
                #result {
                    margin-top: 12px;
                    font-weight: bold;
                }
            </style>
            <input type="number" id="a" placeholder="Катет a">
            <input type="number" id="b" placeholder="Катет b">
            <button id="calc-btn">Обчислити</button>
            <div id="result"></div>
        `;
    }
}

customElements.define('triangle-calculator', TriangleCalculator);

