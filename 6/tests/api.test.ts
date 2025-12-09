import { describe, it, expect, beforeEach, vi } from 'vitest';
import { getCharacters } from '../src/services/api';

const mockApiResponse = {
    data: {
        results: [
            { id: 1, name: 'Rick Sanchez', species: 'Human', gender: 'Male', status: 'Alive' },
            { id: 2, name: 'Morty Smith', species: 'Human', gender: 'Male', status: 'Alive' },
        ]
    }
};

describe('API Service - Async Operations', () => {
    beforeEach(() => {
        vi.clearAllMocks();
    });

    it('should call axios.get with correct URL', async () => {
        vi.mocked(global.axios.get).mockResolvedValue(mockApiResponse);
        await getCharacters();
        expect(global.axios.get).toHaveBeenCalledWith('https://rickandmortyapi.com/api/character');
    });

    it('should return characters array from API response', async () => {
        vi.mocked(global.axios.get).mockResolvedValue(mockApiResponse);
        const result = await getCharacters();
        expect(result).toEqual(mockApiResponse.data.results);
    });

    it('should handle API errors', async () => {
        vi.mocked(global.axios.get).mockRejectedValue(new Error('API Error'));
        await expect(getCharacters()).rejects.toThrow();
    });

    it('should return array of characters', async () => {
        vi.mocked(global.axios.get).mockResolvedValue(mockApiResponse);
        const result = await getCharacters();
        expect(Array.isArray(result)).toBe(true);
        expect(result.length).toBe(2);
    });
});

