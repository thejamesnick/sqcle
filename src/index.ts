// Core exports - no dependencies
export {
  getSquirclePath,
  getSquirclePathWithCorners,
  applySquircle,
  getPathParamsForCorner,
  getSVGPathFromPathParams,
  SquircleOptions,
  CornerPathParams,
  CornerParams,
  SVGPathInput,
} from './core';

// Vanilla adapter - no dependencies
export { SquircleManager, initSquircle } from './adapters/vanilla';
