import { vi, beforeEach } from 'vitest';

global.axios = {
    get: vi.fn(),
};

global.Storage = vi.fn().mockImplementation(() => {
    throw new Error('Storage not available');
});

global.Chart = vi.fn();

const localStorageMock = {
    getItem: vi.fn(),
    setItem: vi.fn(),
    removeItem: vi.fn(),
    clear: vi.fn(),
};

Object.defineProperty(window, 'localStorage', {
    value: localStorageMock,
    writable: true,
    configurable: true,
});

beforeEach(async () => {
    vi.clearAllMocks();
    localStorageMock.getItem.mockReturnValue(null);
    
    const { resetStorage } = await import('../src/services/storage');
    resetStorage();
});

