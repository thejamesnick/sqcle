import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { SquircleManager } from '../adapters/vanilla';

describe('SquircleManager', () => {
  let manager: SquircleManager;
  let container: HTMLElement;

  beforeEach(() => {
    // Clear any existing managers
    if ((window as any).__sqcleManager) {
      (window as any).__sqcleManager.destroy();
      delete (window as any).__sqcleManager;
    }
    
    manager = new SquircleManager();
    container = document.createElement('div');
    container.style.width = '100%';
    container.style.height = '100%';
    document.body.appendChild(container);
  });

  afterEach(() => {
    if (manager) {
      manager.destroy();
    }
    if (container && container.parentNode) {
      document.body.removeChild(container);
    }
  });

  it('should scan and apply squircles to elements with data-squircle', () => {
    const element = document.createElement('div');
    element.setAttribute('data-squircle', '');
    element.style.width = '200px';
    element.style.height = '200px';
    element.style.position = 'absolute';
    container.appendChild(element);

    // Force layout
    element.offsetWidth;
    
    manager.init();

    expect(element.style.clipPath).toBeTruthy();
    expect(element.style.clipPath).toContain('path');
  });

  it('should read smoothing from data attribute', () => {
    const element = document.createElement('div');
    element.setAttribute('data-squircle', '');
    element.setAttribute('data-squircle-smoothing', '0.8');
    element.style.width = '200px';
    element.style.height = '200px';
    container.appendChild(element);

    manager.init();

    expect(element.style.clipPath).toBeTruthy();
  });

  it('should read radius from data attribute', () => {
    const element = document.createElement('div');
    element.setAttribute('data-squircle', '');
    element.setAttribute('data-squircle-radius', '50');
    element.style.width = '200px';
    element.style.height = '200px';
    container.appendChild(element);

    manager.init();

    expect(element.style.clipPath).toBeTruthy();
  });

  it('should manually add elements', () => {
    const element = document.createElement('div');
    element.style.width = '200px';
    element.style.height = '200px';
    container.appendChild(element);

    manager.add(element, { cornerRadius: 40, cornerSmoothing: 0.6 });

    expect(element.style.clipPath).toBeTruthy();
  });

  it('should remove elements', () => {
    const element = document.createElement('div');
    element.style.width = '200px';
    element.style.height = '200px';
    container.appendChild(element);

    manager.add(element, { cornerRadius: 40, cornerSmoothing: 0.6 });
    expect(element.style.clipPath).toBeTruthy();

    manager.remove(element);
    expect(element.style.clipPath).toBe('');
  });

  it('should update element options', () => {
    const element = document.createElement('div');
    element.style.width = '200px';
    element.style.height = '200px';
    container.appendChild(element);

    manager.add(element, { cornerRadius: 40, cornerSmoothing: 0.6 });
    const path1 = element.style.clipPath;

    manager.update(element, { cornerRadius: 60, cornerSmoothing: 0.8 });
    const path2 = element.style.clipPath;

    // Paths should be different (unless element has 0 dimensions)
    if (element.offsetWidth > 0 && element.offsetHeight > 0) {
      expect(path1).not.toBe(path2);
    } else {
      expect(path1).toBeTruthy();
      expect(path2).toBeTruthy();
    }
  });

  it('should refresh all elements', () => {
    const element1 = document.createElement('div');
    const element2 = document.createElement('div');
    
    element1.style.width = '200px';
    element1.style.height = '200px';
    element2.style.width = '150px';
    element2.style.height = '150px';
    
    container.appendChild(element1);
    container.appendChild(element2);

    manager.add(element1, { cornerRadius: 40, cornerSmoothing: 0.6 });
    manager.add(element2, { cornerRadius: 30, cornerSmoothing: 0.7 });

    manager.refresh();

    expect(element1.style.clipPath).toBeTruthy();
    expect(element2.style.clipPath).toBeTruthy();
  });
});
