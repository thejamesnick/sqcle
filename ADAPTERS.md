# Sqcle Adapters Guide

This document explains the different adapters available for Sqcle and when to use each one.

## Overview

Sqcle provides different adapters for different platforms:

| Platform | Adapter | Location | Method |
|----------|---------|----------|--------|
| **Web (Vanilla JS)** | Core | `sqcle` | CSS clip-path |
| **Web (React)** | React Adapter | `sqcle/src/adapters/react.tsx` | CSS clip-path |
| **Web (Vue/Svelte)** | Core | `sqcle` | CSS clip-path |
| **React Native** | RN Adapter | `sqcle/src/adapters/react-native.tsx` | SVG rendering |
| **iOS** | Swift | `ios/Sources/SquircleUI/` | Native Shape |
| **Android** | Kotlin | `android/src/main/java/` | Native Path |

## Web Adapters

### 1. Core (Vanilla JS)

**Use for:** Any web project (vanilla JS, Vue, Svelte, Angular, etc.)

```javascript
import { applySquircle, getSquirclePath } from 'sqcle';

// Apply to DOM element
applySquircle(element, { cornerSmoothing: 0.6 });

// Or get SVG path
const path = getSquirclePath(200, 200, 40, 0.6);
```

**How it works:** Uses CSS `clip-path: path()` to clip elements

### 2. Vanilla Adapter (Auto-init)

**Use for:** When you want automatic squircle application via data attributes

```javascript
import { initSquircle } from 'sqcle';

const manager = initSquircle();
```

```html
<div data-squircle data-squircle-smoothing="0.8">
  Auto squircle!
</div>
```

**How it works:** 
- Scans DOM for `data-squircle` attributes
- Automatically applies squircles
- Watches for new elements (MutationObserver)
- Handles window resize

### 3. React Adapter (Web)

**Use for:** React web applications

**Location:** `src/adapters/react.tsx`

```jsx
import { Squircle, useSquircle } from 'sqcle/src/adapters/react';

// Component
<Squircle as="button" cornerRadius={20}>Click me</Squircle>

// Hook
const ref = useSquircle({ cornerRadius: 20 });
<div ref={ref}>Content</div>
```

**How it works:** React wrapper around `applySquircle` with automatic resize handling

## Mobile Adapters

### 4. React Native Adapter

**Use for:** React Native iOS & Android apps

**Location:** `src/adapters/react-native.tsx`

**Requirements:** `react-native-svg`

```jsx
import { SquircleView, SquircleButton, SquircleCard } from 'sqcle/src/adapters/react-native';

<SquircleView
  width={200}
  height={200}
  cornerRadius={40}
  fillColor="#667eea"
>
  <Text>Content</Text>
</SquircleView>
```

**How it works:** 
- Uses SVG rendering (not CSS clip-path)
- Generates SVG path using core algorithm
- Renders with `react-native-svg`
- Works on both iOS and Android

**Why separate from React web adapter?**
- React Native doesn't support CSS clip-path
- Needs SVG-based rendering
- Different component API (requires width/height)

### 5. iOS Native (Swift)

**Use for:** Native iOS apps (SwiftUI or UIKit)

**Location:** `ios/Sources/SquircleUI/SquircleShape.swift`

```swift
// SwiftUI
Rectangle()
    .squircle(cornerRadius: 40, cornerSmoothing: 0.6)

// UIKit
myView.applySquircle(cornerRadius: 40, cornerSmoothing: 0.6)
```

**How it works:** Native Swift Shape and CAShapeLayer

### 6. Android Native (Kotlin)

**Use for:** Native Android apps

**Location:** `android/src/main/java/com/squircleui/SquircleShape.kt`

```kotlin
myView.applySquircle(cornerRadius = 40f, cornerSmoothing = 0.6f)
```

**How it works:** Native Android Path with ViewOutlineProvider

## Which Adapter Should I Use?

### For Web Projects:

- **Vanilla JS, Vue, Svelte, Angular** → Use core `applySquircle()`
- **React** → Use core `applySquircle()` OR React adapter for convenience
- **Need auto-init** → Use Vanilla adapter with data attributes

### For Mobile Projects:

- **React Native** → Use React Native adapter (requires `react-native-svg`)
- **Native iOS** → Use Swift implementation
- **Native Android** → Use Kotlin implementation
- **Flutter** → Not yet supported (contributions welcome!)

## Testing

Tests are available for:
- ✅ Core algorithm (`src/__tests__/core.test.ts`)
- ✅ DOM application (`src/__tests__/dom.test.ts`)
- ✅ Vanilla adapter (`src/__tests__/vanilla-adapter.test.ts`)

Run tests:
```bash
npm test          # Watch mode
npm run test:run  # Single run
```

## Contributing

Want to add an adapter for another platform? PRs welcome!

Potential adapters:
- Flutter/Dart
- Unity
- Xamarin
- Qt/QML
