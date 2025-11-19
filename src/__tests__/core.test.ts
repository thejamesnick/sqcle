import { describe, it, expect } from 'vitest';
import {
  getSquirclePath,
  getSquirclePathWithCorners,
  getPathParamsForCorner,
  getSVGPathFromPathParams,
} from '../core';

describe('getSquirclePath', () => {
  it('should generate a valid SVG path', () => {
    const path = getSquirclePath(200, 200, 40, 0.6);
    
    expect(path).toBeTruthy();
    expect(path).toContain('M');
    expect(path).toContain('L');
    expect(path).toContain('c');
    expect(path).toContain('a');
    expect(path).toContain('Z');
  });

  it('should handle different dimensions', () => {
    const square = getSquirclePath(200, 200, 40, 0.6);
    const rectangle = getSquirclePath(300, 150, 40, 0.6);
    
    expect(square).not.toBe(rectangle);
    expect(square.length).toBeGreaterThan(0);
    expect(rectangle.length).toBeGreaterThan(0);
  });

  it('should handle different corner radii', () => {
    const small = getSquirclePath(200, 200, 20, 0.6);
    const large = getSquirclePath(200, 200, 60, 0.6);
    
    expect(small).not.toBe(large);
  });

  it('should handle different smoothing values', () => {
    const noSmooth = getSquirclePath(200, 200, 40, 0);
    const mediumSmooth = getSquirclePath(200, 200, 40, 0.6);
    const maxSmooth = getSquirclePath(200, 200, 40, 1.0);
    
    expect(noSmooth).not.toBe(mediumSmooth);
    expect(mediumSmooth).not.toBe(maxSmooth);
  });

  it('should limit corner radius to half of smallest dimension', () => {
    const path = getSquirclePath(100, 100, 200, 0.6);
    // Should not throw and should generate valid path
    expect(path).toBeTruthy();
    expect(path).toContain('M');
  });

  it('should handle zero corner radius', () => {
    const path = getSquirclePath(200, 200, 0, 0.6);
    expect(path).toBeTruthy();
  });

  it('should handle preserveSmoothing option', () => {
    const withoutPreserve = getSquirclePath(200, 200, 40, 0.6, false);
    const withPreserve = getSquirclePath(200, 200, 40, 0.6, true);
    
    expect(withoutPreserve).toBeTruthy();
    expect(withPreserve).toBeTruthy();
  });
});

describe('getSquirclePathWithCorners', () => {
  it('should generate path with different corner radii', () => {
    const path = getSquirclePathWithCorners(200, 200, {
      topLeft: { cornerRadius: 40, cornerSmoothing: 0.6 },
      topRight: { cornerRadius: 20, cornerSmoothing: 0.7 },
      bottomRight: { cornerRadius: 30, cornerSmoothing: 0.8 },
      bottomLeft: { cornerRadius: 10, cornerSmoothing: 0.5 },
    });
    
    expect(path).toBeTruthy();
    expect(path).toContain('M');
    expect(path).toContain('Z');
  });

  it('should use default smoothing for corners without specified smoothing', () => {
    const path = getSquirclePathWithCorners(200, 200, {
      topLeft: { cornerRadius: 40 },
      cornerSmoothing: 0.7,
    });
    
    expect(path).toBeTruthy();
  });

  it('should handle missing corners', () => {
    const path = getSquirclePathWithCorners(200, 200, {
      topLeft: { cornerRadius: 40 },
    });
    
    expect(path).toBeTruthy();
  });
});

describe('getPathParamsForCorner', () => {
  it('should calculate correct path parameters', () => {
    const params = getPathParamsForCorner({
      cornerRadius: 40,
      cornerSmoothing: 0.6,
      preserveSmoothing: false,
      roundingAndSmoothingBudget: 100,
    });
    
    expect(params).toHaveProperty('a');
    expect(params).toHaveProperty('b');
    expect(params).toHaveProperty('c');
    expect(params).toHaveProperty('d');
    expect(params).toHaveProperty('p');
    expect(params).toHaveProperty('cornerRadius');
    expect(params).toHaveProperty('arcSectionLength');
    
    expect(params.a).toBeGreaterThanOrEqual(0);
    expect(params.b).toBeGreaterThanOrEqual(0);
    expect(params.cornerRadius).toBe(40);
  });

  it('should limit smoothing when budget is exceeded', () => {
    const params = getPathParamsForCorner({
      cornerRadius: 40,
      cornerSmoothing: 0.9,
      preserveSmoothing: false,
      roundingAndSmoothingBudget: 50,
    });
    
    expect(params.p).toBeLessThanOrEqual(50);
  });

  it('should preserve smoothing when requested', () => {
    const params = getPathParamsForCorner({
      cornerRadius: 40,
      cornerSmoothing: 0.9,
      preserveSmoothing: true,
      roundingAndSmoothingBudget: 50,
    });
    
    expect(params).toBeTruthy();
  });
});

describe('getSVGPathFromPathParams', () => {
  it('should generate valid SVG path from parameters', () => {
    const params = getPathParamsForCorner({
      cornerRadius: 40,
      cornerSmoothing: 0.6,
      preserveSmoothing: false,
      roundingAndSmoothingBudget: 100,
    });
    
    const path = getSVGPathFromPathParams({
      width: 200,
      height: 200,
      topLeftPathParams: params,
      topRightPathParams: params,
      bottomLeftPathParams: params,
      bottomRightPathParams: params,
    });
    
    expect(path).toBeTruthy();
    expect(path).toContain('M');
    expect(path).toContain('L');
    expect(path).toContain('Z');
    expect(path).not.toContain('\n'); // Should be single line
  });
});

describe('Edge cases', () => {
  it('should handle very small dimensions', () => {
    const path = getSquirclePath(10, 10, 5, 0.6);
    expect(path).toBeTruthy();
  });

  it('should handle very large dimensions', () => {
    const path = getSquirclePath(10000, 10000, 500, 0.6);
    expect(path).toBeTruthy();
  });

  it('should handle extreme smoothing values', () => {
    const min = getSquirclePath(200, 200, 40, 0);
    const max = getSquirclePath(200, 200, 40, 1);
    
    expect(min).toBeTruthy();
    expect(max).toBeTruthy();
  });

  it('should handle rectangular shapes', () => {
    const wide = getSquirclePath(400, 100, 40, 0.6);
    const tall = getSquirclePath(100, 400, 40, 0.6);
    
    expect(wide).toBeTruthy();
    expect(tall).toBeTruthy();
    expect(wide).not.toBe(tall);
  });
});
