export interface SquircleOptions {
  cornerRadius?: number;
  cornerSmoothing?: number;
  preserveSmoothing?: boolean;
}

export interface CornerPathParams {
  a: number;
  b: number;
  c: number;
  d: number;
  p: number;
  cornerRadius: number;
  arcSectionLength: number;
}

export interface CornerParams {
  cornerRadius: number;
  cornerSmoothing: number;
  preserveSmoothing: boolean;
  roundingAndSmoothingBudget: number;
}

function toRadians(degrees: number): number {
  return (degrees * Math.PI) / 180;
}

function rounded(strings: TemplateStringsArray, ...values: number[]): string {
  return strings.reduce((acc, str, i) => {
    const value = values[i];
    if (typeof value === 'number') {
      return acc + str + value.toFixed(4);
    } else {
      return acc + str + (value ?? '');
    }
  }, '');
}

export function getPathParamsForCorner({
  cornerRadius,
  cornerSmoothing,
  preserveSmoothing,
  roundingAndSmoothingBudget,
}: CornerParams): CornerPathParams {
  let p = (1 + cornerSmoothing) * cornerRadius;

  if (!preserveSmoothing) {
    const maxCornerSmoothing = roundingAndSmoothingBudget / cornerRadius - 1;
    cornerSmoothing = Math.min(cornerSmoothing, maxCornerSmoothing);
    p = Math.min(p, roundingAndSmoothingBudget);
  }

  const arcMeasure = 90 * (1 - cornerSmoothing);
  const arcSectionLength =
    Math.sin(toRadians(arcMeasure / 2)) * cornerRadius * Math.sqrt(2);

  const angleAlpha = (90 - arcMeasure) / 2;
  const p3ToP4Distance = cornerRadius * Math.tan(toRadians(angleAlpha / 2));

  const angleBeta = 45 * cornerSmoothing;
  const c = p3ToP4Distance * Math.cos(toRadians(angleBeta));
  const d = c * Math.tan(toRadians(angleBeta));

  let b = (p - arcSectionLength - c - d) / 3;
  let a = 2 * b;

  if (preserveSmoothing && p > roundingAndSmoothingBudget) {
    const p1ToP3MaxDistance =
      roundingAndSmoothingBudget - d - arcSectionLength - c;

    const minA = p1ToP3MaxDistance / 6;
    const maxB = p1ToP3MaxDistance - minA;

    b = Math.min(b, maxB);
    a = p1ToP3MaxDistance - b;
    p = Math.min(p, roundingAndSmoothingBudget);
  }

  return {
    a,
    b,
    c,
    d,
    p,
    arcSectionLength,
    cornerRadius,
  };
}

function drawTopRightPath({
  cornerRadius,
  a,
  b,
  c,
  d,
  p,
  arcSectionLength,
}: CornerPathParams): string {
  if (cornerRadius) {
    return rounded`
    c ${a} 0 ${a + b} 0 ${a + b + c} ${d}
    a ${cornerRadius} ${cornerRadius} 0 0 1 ${arcSectionLength} ${arcSectionLength}
    c ${d} ${c}
        ${d} ${b + c}
        ${d} ${a + b + c}`;
  } else {
    return rounded`l ${p} 0`;
  }
}

function drawBottomRightPath({
  cornerRadius,
  a,
  b,
  c,
  d,
  p,
  arcSectionLength,
}: CornerPathParams): string {
  if (cornerRadius) {
    return rounded`
    c 0 ${a}
      0 ${a + b}
      ${-d} ${a + b + c}
    a ${cornerRadius} ${cornerRadius} 0 0 1 -${arcSectionLength} ${arcSectionLength}
    c ${-c} ${d}
      ${-(b + c)} ${d}
      ${-(a + b + c)} ${d}`;
  } else {
    return rounded`l 0 ${p}`;
  }
}

function drawBottomLeftPath({
  cornerRadius,
  a,
  b,
  c,
  d,
  p,
  arcSectionLength,
}: CornerPathParams): string {
  if (cornerRadius) {
    return rounded`
    c ${-a} 0
      ${-(a + b)} 0
      ${-(a + b + c)} ${-d}
    a ${cornerRadius} ${cornerRadius} 0 0 1 -${arcSectionLength} -${arcSectionLength}
    c ${-d} ${-c}
      ${-d} ${-(b + c)}
      ${-d} ${-(a + b + c)}`;
  } else {
    return rounded`l ${-p} 0`;
  }
}

function drawTopLeftPath({
  cornerRadius,
  a,
  b,
  c,
  d,
  p,
  arcSectionLength,
}: CornerPathParams): string {
  if (cornerRadius) {
    return rounded`
    c 0 ${-a}
      0 ${-(a + b)}
      ${d} ${-(a + b + c)}
    a ${cornerRadius} ${cornerRadius} 0 0 1 ${arcSectionLength} -${arcSectionLength}
    c ${c} ${-d}
      ${b + c} ${-d}
      ${a + b + c} ${-d}`;
  } else {
    return rounded`l 0 ${-p}`;
  }
}

export interface SVGPathInput {
  width: number;
  height: number;
  topRightPathParams: CornerPathParams;
  bottomRightPathParams: CornerPathParams;
  bottomLeftPathParams: CornerPathParams;
  topLeftPathParams: CornerPathParams;
}

export function getSVGPathFromPathParams({
  width,
  height,
  topLeftPathParams,
  topRightPathParams,
  bottomLeftPathParams,
  bottomRightPathParams,
}: SVGPathInput): string {
  return `
    M ${width - topRightPathParams.p} 0
    ${drawTopRightPath(topRightPathParams)}
    L ${width} ${height - bottomRightPathParams.p}
    ${drawBottomRightPath(bottomRightPathParams)}
    L ${bottomLeftPathParams.p} ${height}
    ${drawBottomLeftPath(bottomLeftPathParams)}
    L 0 ${topLeftPathParams.p}
    ${drawTopLeftPath(topLeftPathParams)}
    Z
  `
    .replace(/[\t\s\n]+/g, ' ')
    .trim();
}

/**
 * Generate SVG path for a squircle shape with uniform corners
 * Based on Figma's squircle implementation
 * https://www.figma.com/blog/desperately-seeking-squircles/
 */
export function getSquirclePath(
  width: number,
  height: number,
  cornerRadius: number = 30,
  cornerSmoothing: number = 0.6,
  preserveSmoothing: boolean = false
): string {
  const roundingAndSmoothingBudget = Math.min(width, height) / 2;
  const adjustedCornerRadius = Math.min(cornerRadius, roundingAndSmoothingBudget);

  const pathParams = getPathParamsForCorner({
    cornerRadius: adjustedCornerRadius,
    cornerSmoothing,
    preserveSmoothing,
    roundingAndSmoothingBudget,
  });

  return getSVGPathFromPathParams({
    width,
    height,
    topLeftPathParams: pathParams,
    topRightPathParams: pathParams,
    bottomLeftPathParams: pathParams,
    bottomRightPathParams: pathParams,
  });
}

/**
 * Generate SVG path for a squircle shape with per-corner customization
 * Allows different corner radii and smoothing for each corner
 */
export function getSquirclePathWithCorners(
  width: number,
  height: number,
  options: {
    topLeft?: { cornerRadius: number; cornerSmoothing?: number };
    topRight?: { cornerRadius: number; cornerSmoothing?: number };
    bottomRight?: { cornerRadius: number; cornerSmoothing?: number };
    bottomLeft?: { cornerRadius: number; cornerSmoothing?: number };
    cornerSmoothing?: number;
    preserveSmoothing?: boolean;
  }
): string {
  const {
    topLeft,
    topRight,
    bottomRight,
    bottomLeft,
    cornerSmoothing = 0.6,
    preserveSmoothing = false,
  } = options;

  const roundingAndSmoothingBudget = Math.min(width, height) / 2;

  const getCornerParams = (corner?: { cornerRadius: number; cornerSmoothing?: number }) => {
    const radius = corner?.cornerRadius ?? 0;
    const smoothing = corner?.cornerSmoothing ?? cornerSmoothing;
    return getPathParamsForCorner({
      cornerRadius: Math.min(radius, roundingAndSmoothingBudget),
      cornerSmoothing: smoothing,
      preserveSmoothing,
      roundingAndSmoothingBudget,
    });
  };

  return getSVGPathFromPathParams({
    width,
    height,
    topLeftPathParams: getCornerParams(topLeft),
    topRightPathParams: getCornerParams(topRight),
    bottomRightPathParams: getCornerParams(bottomRight),
    bottomLeftPathParams: getCornerParams(bottomLeft),
  });
}

/**
 * Apply squircle shape to any DOM element
 * Automatically reads border-radius from CSS if not provided
 */
export function applySquircle(
  element: HTMLElement,
  options: SquircleOptions = {}
): void {
  const { cornerSmoothing = 0.6, preserveSmoothing = false } = options;

  // Get dimensions from element
  const width = element.offsetWidth;
  const height = element.offsetHeight;

  // Get corner radius from CSS or use provided value
  let cornerRadius = options.cornerRadius;
  if (!cornerRadius) {
    const computedStyle = window.getComputedStyle(element);
    const borderRadius = computedStyle.borderRadius;
    cornerRadius = parseFloat(borderRadius) || 16;
  }

  const path = getSquirclePath(width, height, cornerRadius, cornerSmoothing, preserveSmoothing);

  // Apply using clip-path
  element.style.clipPath = `path('${path}')`;
}
