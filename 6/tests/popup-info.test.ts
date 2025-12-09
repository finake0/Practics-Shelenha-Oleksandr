import { describe, it, expect, beforeEach, vi } from 'vitest';
import '../src/components/popup-info';

const mockCharacter = {
    id: 1,
    name: 'Rick Sanchez',
    species: 'Human',
    gender: 'Male',
    status: 'Alive'
};

describe('PopupInfo - Properties', () => {
    it('should initialize with shadow root', () => {
        const element = document.createElement('popup-info');
        expect((element as any).shadow).toBeDefined();
    });

    it('should have shadow root in open mode', () => {
        const element = document.createElement('popup-info');
        const shadow = (element as any).shadow;
        expect(shadow.mode).toBe('open');
    });

    it('should initialize with empty shadow DOM', () => {
        const element = document.createElement('popup-info');
        expect((element as any).shadow.innerHTML).toBe('');
    });
});

describe('PopupInfo - Attributes', () => {
    it('should have popup element with id="popup"', async () => {
        const element = document.createElement('popup-info');
        document.body.appendChild(element);
        window.dispatchEvent(new CustomEvent('open-popup', { detail: mockCharacter }));
        await new Promise(resolve => setTimeout(resolve, 50));
        const popup = (element as any).shadow.querySelector('#popup');
        expect(popup).toBeDefined();
        document.body.removeChild(element);
    });

    it('should have overlay element with id="overlay"', async () => {
        const element = document.createElement('popup-info');
        document.body.appendChild(element);
        window.dispatchEvent(new CustomEvent('open-popup', { detail: mockCharacter }));
        await new Promise(resolve => setTimeout(resolve, 50));
        const overlay = (element as any).shadow.querySelector('#overlay');
        expect(overlay).toBeDefined();
        document.body.removeChild(element);
    });

    it('should have buttons with correct ids', async () => {
        const element = document.createElement('popup-info');
        document.body.appendChild(element);
        window.dispatchEvent(new CustomEvent('open-popup', { detail: mockCharacter }));
        await new Promise(resolve => setTimeout(resolve, 50));
        const addButton = (element as any).shadow.querySelector('#add');
        const closeButton = (element as any).shadow.querySelector('#close');
        expect(addButton).toBeDefined();
        expect(closeButton).toBeDefined();
        document.body.removeChild(element);
    });
});

describe('PopupInfo - Methods', () => {
    it('should call render method on open-popup event', async () => {
        const element = document.createElement('popup-info');
        document.body.appendChild(element);
        const renderSpy = vi.spyOn(element as any, 'render');
        window.dispatchEvent(new CustomEvent('open-popup', { detail: mockCharacter }));
        await new Promise(resolve => setTimeout(resolve, 50));
        expect(renderSpy).toHaveBeenCalled();
        document.body.removeChild(element);
    });

    it('should render character name correctly', async () => {
        const element = document.createElement('popup-info');
        document.body.appendChild(element);
        window.dispatchEvent(new CustomEvent('open-popup', { detail: mockCharacter }));
        await new Promise(resolve => setTimeout(resolve, 50));
        const popup = (element as any).shadow.querySelector('#popup');
        expect(popup.textContent).toContain('Rick Sanchez');
        document.body.removeChild(element);
    });

    it('should render all character fields', async () => {
        const element = document.createElement('popup-info');
        document.body.appendChild(element);
        window.dispatchEvent(new CustomEvent('open-popup', { detail: mockCharacter }));
        await new Promise(resolve => setTimeout(resolve, 50));
        const popup = (element as any).shadow.querySelector('#popup');
        expect(popup.textContent).toContain('Human');
        expect(popup.textContent).toContain('Male');
        expect(popup.textContent).toContain('Alive');
        document.body.removeChild(element);
    });

    it('should clear shadow DOM on close button click', async () => {
        const element = document.createElement('popup-info');
        document.body.appendChild(element);
        window.dispatchEvent(new CustomEvent('open-popup', { detail: mockCharacter }));
        await new Promise(resolve => setTimeout(resolve, 50));
        const closeButton = (element as any).shadow.querySelector('#close');
        closeButton.click();
        await new Promise(resolve => setTimeout(resolve, 50));
        expect((element as any).shadow.innerHTML).toBe('');
        document.body.removeChild(element);
    });

    it('should clear shadow DOM on add button click', async () => {
        const element = document.createElement('popup-info');
        document.body.appendChild(element);
        window.dispatchEvent(new CustomEvent('open-popup', { detail: mockCharacter }));
        await new Promise(resolve => setTimeout(resolve, 50));
        const addButton = (element as any).shadow.querySelector('#add');
        addButton.click();
        await new Promise(resolve => setTimeout(resolve, 50));
        expect((element as any).shadow.innerHTML).toBe('');
        document.body.removeChild(element);
    });
});

describe('PopupInfo - Events', () => {
    it('should listen to open-popup event', async () => {
        const element = document.createElement('popup-info');
        document.body.appendChild(element);
        window.dispatchEvent(new CustomEvent('open-popup', { detail: mockCharacter }));
        await new Promise(resolve => setTimeout(resolve, 50));
        const popup = (element as any).shadow.querySelector('#popup');
        expect(popup).toBeDefined();
        document.body.removeChild(element);
    });

    it('should dispatch add-favorite event on add button click', async () => {
        const element = document.createElement('popup-info');
        document.body.appendChild(element);
        window.dispatchEvent(new CustomEvent('open-popup', { detail: mockCharacter }));
        await new Promise(resolve => setTimeout(resolve, 50));
        
        const eventSpy = vi.fn();
        window.addEventListener('add-favorite', eventSpy);
        
        const addButton = (element as any).shadow.querySelector('#add');
        addButton.click();
        
        await new Promise(resolve => setTimeout(resolve, 50));
        expect(eventSpy).toHaveBeenCalled();
        expect(eventSpy.mock.calls[0][0].detail).toEqual(mockCharacter);
        
        window.removeEventListener('add-favorite', eventSpy);
        document.body.removeChild(element);
    });

    it('should handle multiple open-popup events', async () => {
        const element = document.createElement('popup-info');
        document.body.appendChild(element);
        
        window.dispatchEvent(new CustomEvent('open-popup', { detail: mockCharacter }));
        await new Promise(resolve => setTimeout(resolve, 50));
        
        const secondCharacter = { ...mockCharacter, id: 2, name: 'Morty' };
        window.dispatchEvent(new CustomEvent('open-popup', { detail: secondCharacter }));
        await new Promise(resolve => setTimeout(resolve, 50));
        
        const popup = (element as any).shadow.querySelector('#popup');
        expect(popup.textContent).toContain('Morty');
        document.body.removeChild(element);
    });
});

describe('PopupInfo - DOM/Shadow DOM', () => {
    it('should create popup structure in shadow DOM', async () => {
        const element = document.createElement('popup-info');
        document.body.appendChild(element);
        window.dispatchEvent(new CustomEvent('open-popup', { detail: mockCharacter }));
        await new Promise(resolve => setTimeout(resolve, 50));
        const popup = (element as any).shadow.querySelector('#popup');
        const overlay = (element as any).shadow.querySelector('#overlay');
        expect(popup).not.toBeNull();
        expect(overlay).not.toBeNull();
        document.body.removeChild(element);
    });

    it('should render character information in popup', async () => {
        const element = document.createElement('popup-info');
        document.body.appendChild(element);
        window.dispatchEvent(new CustomEvent('open-popup', { detail: mockCharacter }));
        await new Promise(resolve => setTimeout(resolve, 50));
        const popup = (element as any).shadow.querySelector('#popup');
        expect(popup.innerHTML).toContain('Rick Sanchez');
        expect(popup.innerHTML).toContain('Human');
        document.body.removeChild(element);
    });

    it('should have both buttons in shadow DOM', async () => {
        const element = document.createElement('popup-info');
        document.body.appendChild(element);
        window.dispatchEvent(new CustomEvent('open-popup', { detail: mockCharacter }));
        await new Promise(resolve => setTimeout(resolve, 50));
        const buttons = (element as any).shadow.querySelectorAll('button');
        expect(buttons.length).toBe(2);
        document.body.removeChild(element);
    });
});

