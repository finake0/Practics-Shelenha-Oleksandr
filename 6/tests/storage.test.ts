import { describe, it, expect, beforeEach, vi } from 'vitest';
import { getFavorites, saveFavorites } from '../src/services/storage';

const mockFavorites = [
    { id: 1, name: 'Rick Sanchez', species: 'Human', gender: 'Male', status: 'Alive' },
    { id: 2, name: 'Morty Smith', species: 'Human', gender: 'Male', status: 'Alive' },
];

beforeEach(() => {
    vi.clearAllMocks();
    (localStorage.getItem as any).mockReturnValue(null);
});

describe('Storage Service - Properties', () => {
    it('should return array from getFavorites', async () => {
        (localStorage.getItem as any).mockReturnValue(JSON.stringify(mockFavorites));
        const result = await getFavorites();
        expect(Array.isArray(result)).toBe(true);
    });

    it('should return empty array when storage is empty', async () => {
        (localStorage.getItem as any).mockReturnValue(null);
        const result = await getFavorites();
        expect(result).toEqual([]);
    });
});

describe('Storage Service - Methods', () => {
    it('should save favorites to localStorage', async () => {
        await saveFavorites(mockFavorites);
        expect(localStorage.setItem).toHaveBeenCalledWith(
            'favorites',
            JSON.stringify(mockFavorites)
        );
    });

    it('should retrieve favorites from localStorage', async () => {
        (localStorage.getItem as any).mockReturnValue(JSON.stringify(mockFavorites));
        const result = await getFavorites();
        expect(result).toEqual(mockFavorites);
    });

    it('should handle JSON parsing errors', async () => {
        (localStorage.getItem as any).mockReturnValue('invalid json');
        const result = await getFavorites();
        expect(Array.isArray(result)).toBe(true);
    });
});

describe('Storage Service - Async Operations', () => {
    it('should return favorites asynchronously', async () => {
        (localStorage.getItem as any).mockReturnValue(JSON.stringify(mockFavorites));
        const result = await getFavorites();
        expect(result).toEqual(mockFavorites);
    });

    it('should save favorites asynchronously', async () => {
        await saveFavorites(mockFavorites);
        expect(localStorage.setItem).toHaveBeenCalled();
    });

    it('should handle storage errors gracefully', async () => {
        (localStorage.getItem as any).mockImplementation(() => {
            throw new Error('Storage error');
        });
        const result = await getFavorites();
        expect(Array.isArray(result)).toBe(true);
    });

    it('should handle save errors gracefully', async () => {
        (localStorage.setItem as any).mockImplementation(() => {
            throw new Error('Save error');
        });
        await expect(saveFavorites(mockFavorites)).resolves.not.toThrow();
    });
});

