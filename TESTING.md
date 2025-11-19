# Testing Guide

This document explains how to run tests for all platforms.

## Web (TypeScript)

### Running Tests

```bash
# Run all tests
npm test

# Run tests once (CI mode)
npm run test:run

# Run with coverage
npm run test:coverage

# Run with UI
npm run test:ui
```

### Test Files

- `src/__tests__/core.test.ts` - Core algorithm tests (18 tests)
- `src/__tests__/dom.test.ts` - DOM application tests (7 tests)
- `src/__tests__/vanilla-adapter.test.ts` - Vanilla adapter tests (7 tests)

### Coverage

Tests cover:
- Path generation with different parameters
- Corner radius and smoothing variations
- Edge cases (small/large dimensions, extreme values)
- DOM element application
- Vanilla adapter functionality

## iOS (Swift)

### Running Tests

**Using Xcode:**
1. Open `ios/Package.swift` in Xcode
2. Press `Cmd + U` to run all tests
3. Or use Product → Test from the menu

**Using Command Line:**
```bash
cd ios
swift test
```

**Using Swift Package Manager:**
```bash
swift test --package-path ios
```

### Test Files

- `ios/Tests/SquircleUITests/SquircleShapeTests.swift`

### Tests Include

- Path generation for different dimensions
- Corner radius variations
- Smoothing value tests
- Edge cases (zero radius, oversized radius)
- UIKit extension tests
- Performance benchmarks

### Requirements

- Xcode 13.0+
- Swift 5.5+
- iOS 13.0+ / macOS 10.15+

## Android (Kotlin)

### Running Tests

**Using Android Studio:**
1. Open the `android` folder in Android Studio
2. Right-click on `SquircleShapeTest.kt`
3. Select "Run 'SquircleShapeTest'"

**Using Gradle:**
```bash
cd android
./gradlew test
```

**Run specific test:**
```bash
./gradlew test --tests "com.squircleui.SquircleShapeTest.testPathGeneration"
```

**With coverage:**
```bash
./gradlew testDebugUnitTestCoverage
```

### Test Files

- `android/src/test/java/com/squircleui/SquircleShapeTest.kt`

### Tests Include

- Path generation tests
- Different dimensions and radii
- Smoothing variations
- Edge cases
- Parameter calculation tests
- Budget limiting tests

### Requirements

- Android Studio Arctic Fox or later
- Gradle 7.0+
- JDK 11+
- Android SDK 21+

### Test Framework

Uses:
- JUnit 4
- Robolectric (for Android framework mocking)
- AndroidX Test

## React Native

React Native tests use the same TypeScript core tests since the adapter uses the core `getSquirclePath` function.

To test React Native components:

```bash
# Install dependencies
npm install --save-dev @testing-library/react-native jest

# Run tests
npm test
```

## Continuous Integration

### GitHub Actions Example

```yaml
name: Tests

on: [push, pull_request]

jobs:
  web:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
      - run: npm install
      - run: npm run build
      - run: npm run test:run
      - run: npm run test:coverage

  ios:
    runs-on: macos-latest
    steps:
      - uses: actions/checkout@v3
      - name: Run iOS tests
        run: swift test --package-path ios

  android:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-java@v3
        with:
          distribution: 'temurin'
          java-version: '11'
      - name: Run Android tests
        run: cd android && ./gradlew test
```

## Test Coverage Goals

- **Web**: 90%+ coverage (currently 100% for core functions)
- **iOS**: All public APIs tested
- **Android**: All public APIs tested

## Writing New Tests

### Web (Vitest)

```typescript
import { describe, it, expect } from 'vitest';
import { getSquirclePath } from '../core';

describe('My Feature', () => {
  it('should do something', () => {
    const result = getSquirclePath(200, 200, 40, 0.6);
    expect(result).toBeTruthy();
  });
});
```

### iOS (XCTest)

```swift
import XCTest
@testable import SquircleUI

final class MyTests: XCTestCase {
    func testSomething() {
        let shape = SquircleShape(cornerRadius: 40, cornerSmoothing: 0.6)
        let path = shape.path(in: CGRect(x: 0, y: 0, width: 200, height: 200))
        XCTAssertFalse(path.isEmpty)
    }
}
```

### Android (JUnit)

```kotlin
import org.junit.Test
import org.junit.Assert.*

class MyTest {
    @Test
    fun testSomething() {
        val squircle = SquircleShape(cornerRadius = 40f, cornerSmoothing = 0.6f)
        val path = squircle.getPath(200f, 200f)
        assertFalse(path.isEmpty)
    }
}
```

## Debugging Tests

### Web
```bash
# Run tests in watch mode with verbose output
npm test -- --reporter=verbose

# Debug specific test
npm test -- -t "test name"
```

### iOS
```bash
# Run with verbose output
swift test --verbose

# Run specific test
swift test --filter SquircleShapeTests.testPathGeneration
```

### Android
```bash
# Run with stack traces
./gradlew test --stacktrace

# Run with debug logging
./gradlew test --debug
```

## Common Issues

### Web Tests Hanging
- Check if there are infinite loops in the code
- Ensure async operations have timeouts
- Verify no browser-specific code is running in Node environment

### iOS Tests Failing
- Ensure Xcode Command Line Tools are installed: `xcode-select --install`
- Clean build folder: `swift package clean`
- Update dependencies: `swift package update`

### Android Tests Failing
- Clean build: `./gradlew clean`
- Invalidate caches in Android Studio
- Check Java version: `java -version` (should be 11+)
- Ensure Android SDK is properly installed

## Performance Testing

### Web
```bash
npm run test:run -- --reporter=verbose
```

Look for slow tests (>100ms) and optimize if needed.

### iOS
Use XCTest's `measure` block:
```swift
func testPerformance() {
    measure {
        // Code to measure
    }
}
```

### Android
Use JUnit's benchmarking:
```kotlin
@Test
fun testPerformance() {
    val start = System.nanoTime()
    // Code to measure
    val duration = System.nanoTime() - start
    assertTrue(duration < 1_000_000) // Less than 1ms
}
```

## Contributing

When adding new features:
1. Write tests first (TDD)
2. Ensure all existing tests pass
3. Add tests for edge cases
4. Update this document if adding new test commands
