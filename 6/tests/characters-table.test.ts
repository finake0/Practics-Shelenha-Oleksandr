import { describe, it, expect, beforeEach, vi } from 'vitest';
import { getCharacters } from '../src/services/api';
import '../src/components/characters-table';

const mockCharacters = [
    { id: 1, name: 'Rick Sanchez', species: 'Human', gender: 'Male', status: 'Alive' },
    { id: 2, name: 'Morty Smith', species: 'Human', gender: 'Male', status: 'Alive' },
    { id: 3, name: 'Summer Smith', species: 'Human', gender: 'Female', status: 'Alive' },
];

describe('CharactersTable - Properties', () => {
    it('should initialize with empty data array', () => {
        const element = document.createElement('characters-table');
        expect((element as any).data).toEqual([]);
    });

    it('should have shadow root after construction', () => {
        const element = document.createElement('characters-table');
        expect((element as any).shadow).toBeDefined();
    });

    it('should initialize shadow root in open mode', () => {
        const element = document.createElement('characters-table');
        const shadow = (element as any).shadow;
        expect(shadow.mode).toBe('open');
    });

    it('should have data property as array type', () => {
        const element = document.createElement('characters-table');
        expect(Array.isArray((element as any).data)).toBe(true);
    });

    it('should store characters data after connectedCallback', async () => {
        vi.mocked(global.axios.get).mockResolvedValue({
            data: { results: mockCharacters }
        });
        const element = document.createElement('characters-table');
        document.body.appendChild(element);
        await new Promise(resolve => setTimeout(resolve, 100));
        expect((element as any).data.length).toBeGreaterThan(0);
        document.body.removeChild(element);
    });
});

describe('CharactersTable - Attributes', () => {
    it('should have data-id attribute on table rows', async () => {
        vi.mocked(global.axios.get).mockResolvedValue({
            data: { results: mockCharacters }
        });
        const element = document.createElement('characters-table');
        document.body.appendChild(element);
        await new Promise(resolve => setTimeout(resolve, 100));
        const rows = (element as any).shadow.querySelectorAll('tr[data-id]');
        expect(rows.length).toBeGreaterThan(0);
        expect(rows[0].getAttribute('data-id')).toBeDefined();
        document.body.removeChild(element);
    });

    it('should have canvas element with id="chart"', async () => {
        vi.mocked(global.axios.get).mockResolvedValue({
            data: { results: mockCharacters }
        });
        const element = document.createElement('characters-table');
        document.body.appendChild(element);
        await new Promise(resolve => setTimeout(resolve, 100));
        const canvas = (element as any).shadow.querySelector('#chart');
        expect(canvas).toBeDefined();
        expect(canvas.tagName).toBe('CANVAS');
        document.body.removeChild(element);
    });

    it('should have table element with proper structure', async () => {
        vi.mocked(global.axios.get).mockResolvedValue({
            data: { results: mockCharacters }
        });
        const element = document.createElement('characters-table');
        document.body.appendChild(element);
        await new Promise(resolve => setTimeout(resolve, 100));
        const table = (element as any).shadow.querySelector('table');
        expect(table).toBeDefined();
        const headers = table.querySelectorAll('th');
        expect(headers.length).toBe(4);
        document.body.removeChild(element);
    });
});

describe('CharactersTable - Methods', () => {
    it('should call render method after data load', async () => {
        vi.mocked(global.axios.get).mockResolvedValue({
            data: { results: mockCharacters }
        });
        const element = document.createElement('characters-table');
        const renderSpy = vi.spyOn(element as any, 'render');
        document.body.appendChild(element);
        await new Promise(resolve => setTimeout(resolve, 100));
        expect(renderSpy).toHaveBeenCalled();
        document.body.removeChild(element);
    });

    it('should call attachRowHandlers after render', async () => {
        vi.mocked(global.axios.get).mockResolvedValue({
            data: { results: mockCharacters }
        });
        const element = document.createElement('characters-table');
        const attachSpy = vi.spyOn(element as any, 'attachRowHandlers');
        document.body.appendChild(element);
        await new Promise(resolve => setTimeout(resolve, 100));
        expect(attachSpy).toHaveBeenCalled();
        document.body.removeChild(element);
    });

    it('should call drawStats after render', async () => {
        vi.mocked(global.axios.get).mockResolvedValue({
            data: { results: mockCharacters }
        });
        const element = document.createElement('characters-table');
        const drawSpy = vi.spyOn(element as any, 'drawStats');
        document.body.appendChild(element);
        await new Promise(resolve => setTimeout(resolve, 100));
        expect(drawSpy).toHaveBeenCalled();
        document.body.removeChild(element);
    });

    it('should render table with correct number of rows', async () => {
        vi.mocked(global.axios.get).mockResolvedValue({
            data: { results: mockCharacters }
        });
        const element = document.createElement('characters-table');
        document.body.appendChild(element);
        await new Promise(resolve => setTimeout(resolve, 100));
        const rows = (element as any).shadow.querySelectorAll('tr[data-id]');
        expect(rows.length).toBe(mockCharacters.length);
        document.body.removeChild(element);
    });

    it('should initialize Chart with correct parameters', async () => {
        vi.mocked(global.axios.get).mockResolvedValue({
            data: { results: mockCharacters }
        });
        const element = document.createElement('characters-table');
        document.body.appendChild(element);
        await new Promise(resolve => setTimeout(resolve, 100));
        expect(global.Chart).toHaveBeenCalled();
        const chartCall = vi.mocked(global.Chart).mock.calls[0][0];
        expect(chartCall).toBeDefined();
        document.body.removeChild(element);
    });
});

describe('CharactersTable - Events', () => {
    it('should dispatch open-popup event on row click', async () => {
        vi.mocked(global.axios.get).mockResolvedValue({
            data: { results: mockCharacters }
        });
        const element = document.createElement('characters-table');
        document.body.appendChild(element);
        await new Promise(resolve => setTimeout(resolve, 100));
        
        const eventSpy = vi.fn();
        window.addEventListener('open-popup', eventSpy);
        
        const rows = (element as any).shadow.querySelectorAll('tr[data-id]');
        (rows[0] as HTMLElement).click();
        
        await new Promise(resolve => setTimeout(resolve, 50));
        expect(eventSpy).toHaveBeenCalled();
        expect(eventSpy.mock.calls[0][0].detail).toEqual(mockCharacters[0]);
        
        window.removeEventListener('open-popup', eventSpy);
        document.body.removeChild(element);
    });

    it('should dispatch event with correct character data', async () => {
        vi.mocked(global.axios.get).mockResolvedValue({
            data: { results: mockCharacters }
        });
        const element = document.createElement('characters-table');
        document.body.appendChild(element);
        await new Promise(resolve => setTimeout(resolve, 100));
        
        const eventSpy = vi.fn();
        window.addEventListener('open-popup', eventSpy);
        
        const rows = (element as any).shadow.querySelectorAll('tr[data-id]');
        (rows[1] as HTMLElement).click();
        
        await new Promise(resolve => setTimeout(resolve, 50));
        expect(eventSpy.mock.calls[0][0].detail.name).toBe('Morty Smith');
        
        window.removeEventListener('open-popup', eventSpy);
        document.body.removeChild(element);
    });
});

describe('CharactersTable - DOM/Shadow DOM', () => {
    it('should create table element in shadow DOM', async () => {
        vi.mocked(global.axios.get).mockResolvedValue({
            data: { results: mockCharacters }
        });
        const element = document.createElement('characters-table');
        document.body.appendChild(element);
        await new Promise(resolve => setTimeout(resolve, 100));
        const table = (element as any).shadow.querySelector('table');
        expect(table).not.toBeNull();
        document.body.removeChild(element);
    });

    it('should create one row per character', async () => {
        vi.mocked(global.axios.get).mockResolvedValue({
            data: { results: mockCharacters }
        });
        const element = document.createElement('characters-table');
        document.body.appendChild(element);
        await new Promise(resolve => setTimeout(resolve, 100));
        const rows = (element as any).shadow.querySelectorAll('tr[data-id]');
        expect(rows.length).toBe(mockCharacters.length);
        document.body.removeChild(element);
    });

    it('should render character names in table cells', async () => {
        vi.mocked(global.axios.get).mockResolvedValue({
            data: { results: mockCharacters }
        });
        const element = document.createElement('characters-table');
        document.body.appendChild(element);
        await new Promise(resolve => setTimeout(resolve, 100));
        const firstRow = (element as any).shadow.querySelector('tr[data-id]');
        const nameCell = firstRow.querySelector('td');
        expect(nameCell.textContent).toContain('Rick');
        document.body.removeChild(element);
    });

    it('should have canvas element for chart', async () => {
        vi.mocked(global.axios.get).mockResolvedValue({
            data: { results: mockCharacters }
        });
        const element = document.createElement('characters-table');
        document.body.appendChild(element);
        await new Promise(resolve => setTimeout(resolve, 100));
        const canvas = (element as any).shadow.querySelector('#chart');
        expect(canvas).not.toBeNull();
        expect(canvas.getAttribute('width')).toBe('300');
        document.body.removeChild(element);
    });
});

describe('CharactersTable - Async Operations', () => {
    it('should load characters from API', async () => {
        vi.mocked(global.axios.get).mockResolvedValue({
            data: { results: mockCharacters }
        });
        const element = document.createElement('characters-table');
        document.body.appendChild(element);
        await new Promise(resolve => setTimeout(resolve, 100));
        expect(global.axios.get).toHaveBeenCalledWith('https://rickandmortyapi.com/api/character');
        document.body.removeChild(element);
    });

    it('should handle API response correctly', async () => {
        vi.mocked(global.axios.get).mockResolvedValue({
            data: { results: mockCharacters }
        });
        const element = document.createElement('characters-table');
        document.body.appendChild(element);
        await new Promise(resolve => setTimeout(resolve, 100));
        expect((element as any).data).toEqual(mockCharacters);
        document.body.removeChild(element);
    });
});

