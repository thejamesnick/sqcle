# Sqcle 🔷

Beautiful squircle shapes for the web, based on Figma's corner smoothing algorithm. Create those smooth, continuous curves you see in modern app icons and UI elements.

A squircle is the perfect blend between a square and circle - it's what makes iOS icons and modern interfaces feel so polished.

## Features

- 🎨 **Figma-accurate** - Uses the exact same algorithm as Figma's corner smoothing
- 🚀 **Framework agnostic** - Works with vanilla JS, React, Vue, or any framework
- 📦 **Tiny** - Minimal bundle size, zero runtime dependencies
- 🎯 **Flexible API** - High-level helpers or low-level control
- 🔧 **TypeScript** - Full type definitions included
- 🎭 **CSS clip-path** - Uses native browser rendering for best performance

## Demo

Check out the interactive demo: [Open demo/index.html](demo/index.html)

## Installation

```bash
npm install sqcle
```

## Quick Start

### Simple Usage - Apply to DOM Elements

```javascript
import { applySquircle } from 'sqcle';

// Option 1: Auto-read from CSS (Recommended)
const button = document.querySelector('.my-button');
applySquircle(button, { cornerSmoothing: 0.6 });
// Automatically uses border-radius from CSS!

// Option 2: Specify radius manually
const card = document.querySelector('.card');
applySquircle(card, { 
  cornerRadius: 20, 
  cornerSmoothing: 0.6 
});

// Option 3: Just call it with no options
const avatar = document.querySelector('.avatar');
applySquircle(avatar);
// Uses CSS border-radius and default smoothing (0.6)
```

### Generate SVG Paths

```javascript
import { getSquirclePath } from 'sqcle';

// Generate path for any size
const path = getSquirclePath(
  200,  // width
  100,  // height
  20,   // cornerRadius
  0.6   // cornerSmoothing (0-1)
);

// Use in SVG
const svg = `<svg><path d="${path}" fill="blue" /></svg>`;
```

### Advanced - Per-Corner Control

```javascript
import { getSquirclePathWithCorners } from 'sqcle';

const path = getSquirclePathWithCorners(200, 200, {
  topLeft: { cornerRadius: 40, cornerSmoothing: 0.8 },
  topRight: { cornerRadius: 20, cornerSmoothing: 0.6 },
  bottomRight: { cornerRadius: 40, cornerSmoothing: 0.8 },
  bottomLeft: { cornerRadius: 20, cornerSmoothing: 0.6 },
});
```

### Low-Level API

```javascript
import { 
  getPathParamsForCorner, 
  getSVGPathFromPathParams 
} from 'sqcle';

// Full control over the algorithm
const params = getPathParamsForCorner({
  cornerRadius: 30,
  cornerSmoothing: 0.6,
  preserveSmoothing: false,
  roundingAndSmoothingBudget: 100
});

const path = getSVGPathFromPathParams({
  width: 200,
  height: 200,
  topLeftPathParams: params,
  topRightPathParams: params,
  bottomLeftPathParams: params,
  bottomRightPathParams: params,
});
```

## Live Demo

Run a local server to view the interactive demo:
```bash
npm install
npm run build
python3 -m http.server 8000
# Open http://localhost:8000/demo/
```

The demo includes interactive controls for:
- Square shapes
- Buttons
- Cards
- Avatars

Adjust corner radius and smoothing in real-time!

## Platform Support

Sqcle works across web and mobile platforms:
- ✅ **Web** - Vanilla JS, React, Vue, Svelte (CSS clip-path)
- ✅ **React Native** - iOS & Android (SVG rendering)
- ✅ **iOS** - Native Swift (SwiftUI & UIKit)
- ✅ **Android** - Native Kotlin

📖 **[See ADAPTERS.md for detailed platform guide](ADAPTERS.md)**

## Framework Examples

### React

**Option 1: Auto-read from CSS (Recommended)**
```jsx
import { useEffect, useRef } from 'react';
import { applySquircle } from 'sqcle';

function SquircleButton({ children }) {
  const ref = useRef(null);
  
  useEffect(() => {
    if (ref.current) {
      // Automatically reads border-radius from CSS!
      applySquircle(ref.current, { cornerSmoothing: 0.6 });
    }
  }, []);
  
  return (
    <button ref={ref} className="my-button">
      {children}
    </button>
  );
}

// CSS
.my-button {
  border-radius: 20px; /* Sqcle will use this! */
}
```

**Option 2: Specify radius manually**
```jsx
function SquircleButton({ children, cornerRadius = 20 }) {
  const ref = useRef(null);
  
  useEffect(() => {
    if (ref.current) {
      applySquircle(ref.current, { 
        cornerRadius, // Override CSS value
        cornerSmoothing: 0.6 
      });
    }
  }, [cornerRadius]);
  
  return <button ref={ref}>{children}</button>;
}
```

**Option 2: Using the React adapter** (requires separate import)
```jsx
// Note: React adapter is in src/adapters/react.tsx
// You can copy it to your project or import from source
import { Squircle, useSquircle } from 'sqcle/src/adapters/react';

// Component wrapper
<Squircle as="button" cornerRadius={20} cornerSmoothing={0.7}>
  Click me
</Squircle>

// Or use the hook
function MyComponent() {
  const ref = useSquircle({ cornerRadius: 20, cornerSmoothing: 0.7 });
  return <div ref={ref}>Content</div>;
}
```

### Vue

```vue
<template>
  <div ref="cardRef" class="card">
    <slot />
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { applySquircle } from 'sqcle';

const props = defineProps({
  cornerRadius: { type: Number, default: 30 }
});

const cardRef = ref(null);

onMounted(() => {
  applySquircle(cardRef.value, { 
    cornerRadius: props.cornerRadius,
    cornerSmoothing: 0.6 
  });
});
</script>
```

### Vanilla JS with Auto-Init

**Using the Vanilla adapter** (requires separate import)
```javascript
// Note: Vanilla adapter is in src/adapters/vanilla.ts
import { initSquircle } from 'sqcle/src/adapters/vanilla';

// Auto-initialize - scans for data-squircle attributes
const manager = initSquircle();

// HTML
<div data-squircle data-squircle-smoothing="0.8">Auto squircle!</div>
<button data-squircle data-squircle-radius="16">Button</button>

// Or manually add elements
manager.add(element, { cornerRadius: 20, cornerSmoothing: 0.7 });
```

### React Native

**Using the React Native adapter** (requires `react-native-svg`)
```bash
npm install react-native-svg
```

```jsx
import { SquircleView, SquircleButton, SquircleCard } from 'sqcle/src/adapters/react-native';
import { Text } from 'react-native';

// Basic squircle view
<SquircleView
  width={200}
  height={200}
  cornerRadius={40}
  cornerSmoothing={0.6}
  fillColor="#667eea"
>
  <Text style={{ color: 'white' }}>Content</Text>
</SquircleView>

// With gradient
<SquircleView
  width={300}
  height={150}
  cornerRadius={30}
  gradient={{
    colors: ['#667eea', '#764ba2'],
    start: { x: 0, y: 0 },
    end: { x: 1, y: 1 }
  }}
/>

// Button
<SquircleButton
  width={200}
  height={60}
  cornerRadius={16}
  title="Click Me"
  onPress={() => console.log('Pressed!')}
/>

// Card
<SquircleCard
  width={300}
  height={200}
  cornerRadius={24}
  padding={20}
>
  <Text>Card content</Text>
</SquircleCard>
```

### iOS (Swift)

```swift
import SwiftUI
import SquircleUI

// SwiftUI
Rectangle()
    .fill(Color.blue)
    .frame(width: 200, height: 200)
    .squircle(cornerRadius: 40, cornerSmoothing: 0.6)

// UIKit
let myView = UIView(frame: CGRect(x: 0, y: 0, width: 200, height: 200))
myView.backgroundColor = .systemBlue
myView.applySquircle(cornerRadius: 40, cornerSmoothing: 0.6)
```

📖 **[See ios/README.md for complete iOS guide](ios/README.md)**

### Android (Kotlin)

```kotlin
import com.squircleui.applySquircle

val myView = findViewById<View>(R.id.myView)
myView.applySquircle(cornerRadius = 40f, cornerSmoothing = 0.6f)
```

📖 **[See android/README.md for complete Android guide](android/README.md)**

### Svelte

```svelte
<script>
  import { onMount } from 'svelte';
  import { applySquircle } from 'sqcle';
  
  let element;
  export let cornerRadius = 30;
  
  onMount(() => {
    applySquircle(element, { cornerRadius, cornerSmoothing: 0.6 });
  });
</script>

<div bind:this={element} class="card">
  <slot />
</div>
```

## API Reference

### `applySquircle(element, options)`

Apply squircle shape to a DOM element using CSS `clip-path`.

**Parameters:**
- `element` (HTMLElement) - The element to apply squircle to
- `options` (object, optional)
  - `cornerRadius` (number, optional) - Corner radius in pixels. Auto-reads from CSS `border-radius` if not provided
  - `cornerSmoothing` (number, optional) - Smoothing amount 0-1. Default: 0.6
  - `preserveSmoothing` (boolean, optional) - Preserve smoothing when space is limited. Default: false

**Examples:**
```javascript
// Auto-read from CSS
const button = document.querySelector('.my-button');
applySquircle(button); // Uses CSS border-radius

// Or specify manually
applySquircle(button, { cornerRadius: 20, cornerSmoothing: 0.7 });
```

### `getSquirclePath(width, height, cornerRadius, cornerSmoothing, preserveSmoothing)`

Generate SVG path for a squircle with uniform corners.

**Parameters:**
- `width` (number) - Width in pixels
- `height` (number) - Height in pixels
- `cornerRadius` (number, optional) - Corner radius. Default: 30
- `cornerSmoothing` (number, optional) - Smoothing 0-1. Default: 0.6
- `preserveSmoothing` (boolean, optional) - Default: false

**Returns:** SVG path string

### `getSquirclePathWithCorners(width, height, options)`

Generate SVG path with different settings per corner.

**Parameters:**
- `width` (number) - Width in pixels
- `height` (number) - Height in pixels
- `options` (object)
  - `topLeft` (object, optional) - `{ cornerRadius, cornerSmoothing }`
  - `topRight` (object, optional) - `{ cornerRadius, cornerSmoothing }`
  - `bottomRight` (object, optional) - `{ cornerRadius, cornerSmoothing }`
  - `bottomLeft` (object, optional) - `{ cornerRadius, cornerSmoothing }`
  - `cornerSmoothing` (number, optional) - Default smoothing for all corners
  - `preserveSmoothing` (boolean, optional)

**Returns:** SVG path string

### Corner Smoothing Values

- `0.0` - Regular rounded rectangle (like `border-radius`)
- `0.6` - Figma's default, recommended for most UIs
- `0.8` - Very smooth, great for cards and large elements
- `1.0` - Maximum smoothness, almost circular

## How It Works

This library implements [Figma's corner smoothing algorithm](https://www.figma.com/blog/desperately-seeking-squircles/), which uses a combination of:
- Bézier curves for the smooth transitions
- Circular arcs for the corner sections
- Mathematical optimization to maintain visual consistency

The result is the same beautiful squircle shape you see in Figma, iOS icons, and modern design systems.

## Browser Support

Works in all modern browsers that support CSS `clip-path` with SVG path syntax:
- Chrome/Edge 90+
- Firefox 88+
- Safari 13.1+

Note: The `clip-path: path()` syntax is required. For older browsers, consider using the SVG path directly in an inline SVG element.

## Development

```bash
# Install dependencies
npm install

# Build the library
npm run build

# Watch mode for development
npm run dev

# Run tests
npm test              # Watch mode
npm run test:run      # Single run
npm run test:coverage # With coverage
```

The built files will be in the `dist/` folder:
- `dist/index.js` - CommonJS bundle
- `dist/index.esm.js` - ES Module bundle
- `dist/index.d.ts` - TypeScript definitions

## Testing

Tests are available for all platforms:
- ✅ **Web** - 32 tests passing (Vitest)
- ✅ **iOS** - XCTest suite
- ✅ **Android** - JUnit + Robolectric

📖 **[See TESTING.md for complete testing guide](TESTING.md)**

## License

MIT

## Credits

Algorithm based on Figma's corner smoothing, originally documented in their [blog post](https://www.figma.com/blog/desperately-seeking-squircles/) and implemented by [MartinRGB](https://github.com/MartinRGB/Figma_Squircles_Approximation).

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.
