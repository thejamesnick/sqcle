import { applySquircle, SquircleOptions } from '../core';

/**
 * Vanilla JS adapter for automatic squircle application
 * Finds all elements with data-squircle attribute and applies squircle
 */
export class SquircleManager {
  private elements: Map<HTMLElement, SquircleOptions> = new Map();
  private resizeTimeout?: number;
  private observer?: MutationObserver;

  constructor() {
    this.handleResize = this.handleResize.bind(this);
  }

  /**
   * Initialize and scan for elements with data-squircle attribute
   */
  init() {
    this.scanElements();
    this.setupResizeHandler();
    this.setupMutationObserver();
  }

  /**
   * Scan DOM for elements with data-squircle attribute
   */
  scanElements() {
    const elements = document.querySelectorAll('[data-squircle]');
    elements.forEach((el) => {
      if (el instanceof HTMLElement) {
        this.add(el);
      }
    });
  }

  /**
   * Add an element to be managed
   */
  add(element: HTMLElement, options?: SquircleOptions) {
    // Read options from data attributes if not provided
    const finalOptions: SquircleOptions = options || {
      cornerRadius: element.dataset.squircleRadius
        ? parseFloat(element.dataset.squircleRadius)
        : undefined,
      cornerSmoothing: element.dataset.squircleSmoothing
        ? parseFloat(element.dataset.squircleSmoothing)
        : 0.6,
      preserveSmoothing: element.dataset.squirclePreserve === 'true',
    };

    this.elements.set(element, finalOptions);
    applySquircle(element, finalOptions);
  }

  /**
   * Remove an element from management
   */
  remove(element: HTMLElement) {
    this.elements.delete(element);
    element.style.clipPath = '';
  }

  /**
   * Update options for an element
   */
  update(element: HTMLElement, options: SquircleOptions) {
    this.elements.set(element, options);
    applySquircle(element, options);
  }

  /**
   * Refresh all elements (useful after layout changes)
   */
  refresh() {
    this.elements.forEach((options, element) => {
      applySquircle(element, options);
    });
  }

  /**
   * Clean up and remove all event listeners
   */
  destroy() {
    window.removeEventListener('resize', this.handleResize);
    if (this.observer) {
      this.observer.disconnect();
    }
    this.elements.clear();
  }

  private handleResize() {
    if (this.resizeTimeout) {
      clearTimeout(this.resizeTimeout);
    }
    this.resizeTimeout = window.setTimeout(() => {
      this.refresh();
    }, 100);
  }

  private setupResizeHandler() {
    window.addEventListener('resize', this.handleResize);
  }

  private setupMutationObserver() {
    this.observer = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        mutation.addedNodes.forEach((node) => {
          if (node instanceof HTMLElement) {
            if (node.hasAttribute('data-squircle')) {
              this.add(node);
            }
            // Check children
            const children = node.querySelectorAll('[data-squircle]');
            children.forEach((child) => {
              if (child instanceof HTMLElement) {
                this.add(child);
              }
            });
          }
        });

        mutation.removedNodes.forEach((node) => {
          if (node instanceof HTMLElement && this.elements.has(node)) {
            this.remove(node);
          }
        });
      });
    });

    this.observer.observe(document.body, {
      childList: true,
      subtree: true,
    });
  }
}

/**
 * Create and initialize a global squircle manager
 */
export function initSquircle(): SquircleManager {
  const manager = new SquircleManager();
  manager.init();
  return manager;
}

/**
 * Auto-initialize when DOM is ready (only in browser, not in tests)
 */
if (
  typeof window !== 'undefined' &&
  typeof document !== 'undefined' &&
  typeof process === 'undefined'
) {
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
      if (!(window as any).__sqcleManager) {
        (window as any).__sqcleManager = initSquircle();
      }
    });
  } else {
    if (!(window as any).__sqcleManager) {
      (window as any).__sqcleManager = initSquircle();
    }
  }
}
