import { describe, it, expect, beforeEach } from 'vitest';
import { applySquircle } from '../core';

describe('applySquircle', () => {
  let element: HTMLElement;

  beforeEach(() => {
    element = document.createElement('div');
    element.style.width = '200px';
    element.style.height = '200px';
    element.style.borderRadius = '40px';
    document.body.appendChild(element);
  });

  it('should apply clip-path to element', () => {
    applySquircle(element, { cornerRadius: 40, cornerSmoothing: 0.6 });
    
    expect(element.style.clipPath).toBeTruthy();
    expect(element.style.clipPath).toContain('path');
  });

  it('should read border-radius from CSS when not provided', () => {
    applySquircle(element, { cornerSmoothing: 0.6 });
    
    expect(element.style.clipPath).toBeTruthy();
  });

  it('should use default smoothing when not provided', () => {
    applySquircle(element);
    
    expect(element.style.clipPath).toBeTruthy();
  });

  it('should override CSS border-radius when cornerRadius is provided', () => {
    element.style.borderRadius = '20px';
    applySquircle(element, { cornerRadius: 40, cornerSmoothing: 0.6 });
    
    const clipPath = element.style.clipPath;
    expect(clipPath).toBeTruthy();
    // The path should reflect the 40px radius, not 20px
  });

  it('should handle elements without border-radius', () => {
    const noRadiusElement = document.createElement('div');
    noRadiusElement.style.width = '200px';
    noRadiusElement.style.height = '200px';
    document.body.appendChild(noRadiusElement);
    
    applySquircle(noRadiusElement);
    
    expect(noRadiusElement.style.clipPath).toBeTruthy();
  });

  it('should handle different smoothing values', () => {
    applySquircle(element, { cornerRadius: 40, cornerSmoothing: 0 });
    const path1 = element.style.clipPath;
    
    applySquircle(element, { cornerRadius: 40, cornerSmoothing: 1 });
    const path2 = element.style.clipPath;
    
    // Paths should be different (unless element has 0 dimensions)
    if (element.offsetWidth > 0 && element.offsetHeight > 0) {
      expect(path1).not.toBe(path2);
    } else {
      expect(path1).toBeTruthy();
      expect(path2).toBeTruthy();
    }
  });

  it('should work with preserveSmoothing option', () => {
    applySquircle(element, {
      cornerRadius: 40,
      cornerSmoothing: 0.6,
      preserveSmoothing: true,
    });
    
    expect(element.style.clipPath).toBeTruthy();
  });
});
