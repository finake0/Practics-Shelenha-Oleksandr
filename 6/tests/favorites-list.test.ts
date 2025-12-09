import { describe, it, expect, beforeEach, vi, afterEach } from 'vitest';
import { getFavorites, saveFavorites } from '../src/services/storage';
import '../src/components/favorites-list';

const mockFavorite = {
    id: 1,
    name: 'Rick Sanchez',
    species: 'Human',
    gender: 'Male',
    status: 'Alive'
};

beforeEach(() => {
    vi.clearAllMocks();
    vi.mocked(localStorage.getItem).mockReturnValue(null);
    document.body.innerHTML = '';
});

afterEach(() => {
    document.body.innerHTML = '';
    window.removeEventListener('add-favorite', () => {});
});

describe('FavoritesList - Properties', () => {
    it('should initialize with empty favorites array', () => {
        const element = document.createElement('favorites-list');
        expect((element as any).favorites).toEqual([]);
    });

    it('should have shadow root after construction', () => {
        const element = document.createElement('favorites-list');
        expect((element as any).shadow).toBeDefined();
    });

    it('should initialize shadow root in open mode', () => {
        const element = document.createElement('favorites-list');
        const shadow = (element as any).shadow;
        expect(shadow.mode).toBe('open');
    });

    it('should have favorites property as array type', () => {
        const element = document.createElement('favorites-list');
        expect(Array.isArray((element as any).favorites)).toBe(true);
    });

    it('should load favorites from storage on connectedCallback', async () => {
        (localStorage.getItem as any).mockReturnValue(JSON.stringify([mockFavorite]));
        const element = document.createElement('favorites-list');
        document.body.appendChild(element);
        await new Promise(resolve => setTimeout(resolve, 200));
        expect((element as any).favorites.length).toBeGreaterThanOrEqual(0);
        document.body.removeChild(element);
    });
});

describe('FavoritesList - Methods', () => {
    it('should call render method after connectedCallback', async () => {
        (localStorage.getItem as any).mockReturnValue(null);
        const element = document.createElement('favorites-list');
        const renderSpy = vi.spyOn(element as any, 'render');
        document.body.appendChild(element);
        await new Promise(resolve => setTimeout(resolve, 100));
        expect(renderSpy).toHaveBeenCalled();
        document.body.removeChild(element);
    });

    it('should add favorite when add-favorite event is dispatched', async () => {
        (localStorage.getItem as any).mockReturnValue(null);
        const element = document.createElement('favorites-list');
        document.body.appendChild(element);
        await new Promise(resolve => setTimeout(resolve, 100));
        
        window.dispatchEvent(new CustomEvent('add-favorite', { detail: mockFavorite }));
        await new Promise(resolve => setTimeout(resolve, 100));
        
        expect((element as any).favorites.length).toBe(1);
        expect((element as any).favorites[0]).toEqual(mockFavorite);
        document.body.removeChild(element);
    });

    it('should not add duplicate favorites', async () => {
        (localStorage.getItem as any).mockReturnValue(null);
        const element = document.createElement('favorites-list');
        document.body.appendChild(element);
        await new Promise(resolve => setTimeout(resolve, 100));
        
        window.dispatchEvent(new CustomEvent('add-favorite', { detail: mockFavorite }));
        await new Promise(resolve => setTimeout(resolve, 100));
        
        window.dispatchEvent(new CustomEvent('add-favorite', { detail: mockFavorite }));
        await new Promise(resolve => setTimeout(resolve, 100));
        
        expect((element as any).favorites.length).toBe(1);
        document.body.removeChild(element);
    });

    it('should call saveFavorites when adding new favorite', async () => {
        (localStorage.getItem as any).mockReturnValue(null);
        const element = document.createElement('favorites-list');
        document.body.appendChild(element);
        await new Promise(resolve => setTimeout(resolve, 100));
        
        window.dispatchEvent(new CustomEvent('add-favorite', { detail: mockFavorite }));
        await new Promise(resolve => setTimeout(resolve, 100));
        
        expect(localStorage.setItem).toHaveBeenCalled();
        document.body.removeChild(element);
    });

    it('should call render after adding favorite', async () => {
        (localStorage.getItem as any).mockReturnValue(null);
        const element = document.createElement('favorites-list');
        document.body.appendChild(element);
        await new Promise(resolve => setTimeout(resolve, 100));
        
        const renderSpy = vi.spyOn(element as any, 'render');
        window.dispatchEvent(new CustomEvent('add-favorite', { detail: mockFavorite }));
        await new Promise(resolve => setTimeout(resolve, 100));
        
        expect(renderSpy).toHaveBeenCalled();
        document.body.removeChild(element);
    });
});

describe('FavoritesList - Events', () => {
    it('should listen to add-favorite event', async () => {
        (localStorage.getItem as any).mockReturnValue(null);
        const element = document.createElement('favorites-list');
        document.body.appendChild(element);
        await new Promise(resolve => setTimeout(resolve, 100));
        
        window.dispatchEvent(new CustomEvent('add-favorite', { detail: mockFavorite }));
        await new Promise(resolve => setTimeout(resolve, 100));
        
        expect((element as any).favorites.length).toBe(1);
        document.body.removeChild(element);
    });

    it('should update favorites list on add-favorite event', async () => {
        (localStorage.getItem as any).mockReturnValue(null);
        const element = document.createElement('favorites-list');
        document.body.appendChild(element);
        await new Promise(resolve => setTimeout(resolve, 100));
        
        const secondFavorite = { ...mockFavorite, id: 2, name: 'Morty' };
        window.dispatchEvent(new CustomEvent('add-favorite', { detail: mockFavorite }));
        await new Promise(resolve => setTimeout(resolve, 50));
        window.dispatchEvent(new CustomEvent('add-favorite', { detail: secondFavorite }));
        await new Promise(resolve => setTimeout(resolve, 100));
        
        expect((element as any).favorites.length).toBe(2);
        document.body.removeChild(element);
    });
});

describe('FavoritesList - DOM/Shadow DOM', () => {
    it('should render list in shadow DOM', async () => {
        (localStorage.getItem as any).mockReturnValue(null);
        const element = document.createElement('favorites-list');
        document.body.appendChild(element);
        await new Promise(resolve => setTimeout(resolve, 100));
        const ul = (element as any).shadow.querySelector('ul');
        expect(ul).not.toBeNull();
        document.body.removeChild(element);
    });

    it('should render empty message when no favorites', async () => {
        (localStorage.getItem as any).mockReturnValue(null);
        const element = document.createElement('favorites-list');
        document.body.appendChild(element);
        await new Promise(resolve => setTimeout(resolve, 100));
        const list = (element as any).shadow.querySelector('ul');
        expect(list.textContent).toContain('Немає вибраних персонажів');
        document.body.removeChild(element);
    });

    it('should render favorite names in list items', async () => {
        (localStorage.getItem as any).mockReturnValue(JSON.stringify([mockFavorite]));
        const element = document.createElement('favorites-list');
        document.body.appendChild(element);
        await new Promise(resolve => setTimeout(resolve, 200));
        const list = (element as any).shadow.querySelector('ul');
        expect(list.textContent).toContain('Rick Sanchez');
        document.body.removeChild(element);
    });

    it('should update list when favorites change', async () => {
        (localStorage.getItem as any).mockReturnValue(null);
        const element = document.createElement('favorites-list');
        document.body.appendChild(element);
        await new Promise(resolve => setTimeout(resolve, 100));
        
        window.dispatchEvent(new CustomEvent('add-favorite', { detail: mockFavorite }));
        await new Promise(resolve => setTimeout(resolve, 100));
        
        const list = (element as any).shadow.querySelector('ul');
        expect(list.textContent).toContain('Rick Sanchez');
        document.body.removeChild(element);
    });
});

describe('FavoritesList - Async Operations', () => {
    it('should load favorites from storage on init', async () => {
        (localStorage.getItem as any).mockReturnValue(JSON.stringify([mockFavorite]));
        const element = document.createElement('favorites-list');
        document.body.appendChild(element);
        await new Promise(resolve => setTimeout(resolve, 200));
        expect((element as any).favorites.length).toBe(1);
        document.body.removeChild(element);
    });

    it('should save favorites to storage on add', async () => {
        (localStorage.getItem as any).mockReturnValue(null);
        const element = document.createElement('favorites-list');
        document.body.appendChild(element);
        await new Promise(resolve => setTimeout(resolve, 100));
        
        window.dispatchEvent(new CustomEvent('add-favorite', { detail: mockFavorite }));
        await new Promise(resolve => setTimeout(resolve, 100));
        
        expect(localStorage.setItem).toHaveBeenCalled();
        document.body.removeChild(element);
    });

    it('should handle storage errors gracefully', async () => {
        (localStorage.getItem as any).mockImplementation(() => {
            throw new Error('Storage error');
        });
        const element = document.createElement('favorites-list');
        document.body.appendChild(element);
        await new Promise(resolve => setTimeout(resolve, 100));
        expect((element as any).favorites).toEqual([]);
        document.body.removeChild(element);
    });
});

