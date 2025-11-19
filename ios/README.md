# Sqcle for iOS

Beautiful squircle shapes for iOS using the Figma corner smoothing algorithm.

## Installation

### Swift Package Manager

Add to your `Package.swift`:

```swift
dependencies: [
    .package(url: "https://github.com/yourusername/sqcle", from: "1.0.0")
]
```

Or in Xcode:
1. File → Add Packages...
2. Enter the repository URL
3. Select version and add to your target

## Usage

### SwiftUI

```swift
import SwiftUI
import SquircleUI

struct ContentView: View {
    var body: some View {
        // Apply to any view
        Rectangle()
            .fill(Color.blue)
            .frame(width: 200, height: 200)
            .squircle(cornerRadius: 40, cornerSmoothing: 0.6)
        
        // With image
        Image("photo")
            .resizable()
            .frame(width: 300, height: 200)
            .squircle(cornerRadius: 30, cornerSmoothing: 0.7)
        
        // Button
        Button("Click Me") {
            print("Tapped!")
        }
        .padding()
        .background(Color.purple)
        .foregroundColor(.white)
        .squircle(cornerRadius: 16, cornerSmoothing: 0.8)
        
        // Card
        VStack(alignment: .leading, spacing: 12) {
            Text("Card Title")
                .font(.headline)
            Text("Card content goes here")
                .font(.body)
        }
        .padding()
        .background(Color.white)
        .squircle(cornerRadius: 24, cornerSmoothing: 0.6)
        .shadow(radius: 10)
    }
}
```

### UIKit

```swift
import UIKit
import SquircleUI

class ViewController: UIViewController {
    override func viewDidLoad() {
        super.viewDidLoad()
        
        // Create a view
        let myView = UIView(frame: CGRect(x: 50, y: 100, width: 200, height: 200))
        myView.backgroundColor = .systemBlue
        view.addSubview(myView)
        
        // Apply squircle
        myView.applySquircle(cornerRadius: 40, cornerSmoothing: 0.6)
        
        // Button
        let button = UIButton(frame: CGRect(x: 50, y: 350, width: 200, height: 60))
        button.setTitle("Click Me", for: .normal)
        button.backgroundColor = .systemPurple
        view.addSubview(button)
        button.applySquircle(cornerRadius: 16, cornerSmoothing: 0.7)
        
        // Image view
        let imageView = UIImageView(frame: CGRect(x: 50, y: 450, width: 300, height: 200))
        imageView.image = UIImage(named: "photo")
        imageView.contentMode = .scaleAspectFill
        view.addSubview(imageView)
        imageView.applySquircle(cornerRadius: 30, cornerSmoothing: 0.8)
    }
    
    override func viewDidLayoutSubviews() {
        super.viewDidLayoutSubviews()
        // Reapply squircles after layout changes
        view.subviews.forEach { subview in
            if subview.layer.mask != nil {
                // View has squircle applied, reapply it
                subview.applySquircle(cornerRadius: 40, cornerSmoothing: 0.6)
            }
        }
    }
}
```

## API Reference

### SquircleShape

SwiftUI Shape that creates a squircle path.

```swift
SquircleShape(
    cornerRadius: CGFloat = 20,
    cornerSmoothing: CGFloat = 0.6,
    preserveSmoothing: Bool = false
)
```

**Parameters:**
- `cornerRadius` - The radius of the corners in points
- `cornerSmoothing` - Smoothing amount from 0 (regular rounded rectangle) to 1 (maximum smoothness). Default: 0.6
- `preserveSmoothing` - Whether to preserve smoothing when space is limited. Default: false

### View Extension (SwiftUI)

```swift
func squircle(
    cornerRadius: CGFloat = 20,
    cornerSmoothing: CGFloat = 0.6,
    preserveSmoothing: Bool = false
) -> some View
```

Clips any SwiftUI view to a squircle shape.

### UIView Extension (UIKit)

```swift
func applySquircle(
    cornerRadius: CGFloat = 20,
    cornerSmoothing: CGFloat = 0.6,
    preserveSmoothing: Bool = false
)
```

Applies a squircle mask to any UIView.

## Corner Smoothing Values

- `0.0` - Regular rounded rectangle (like standard corner radius)
- `0.6` - Figma's default, recommended for most UIs
- `0.8` - Very smooth, great for cards and large elements
- `1.0` - Maximum smoothness, almost circular

## Examples

### Profile Avatar

```swift
Image("avatar")
    .resizable()
    .frame(width: 100, height: 100)
    .squircle(cornerRadius: 30, cornerSmoothing: 0.7)
```

### Card Component

```swift
struct CardView: View {
    var body: some View {
        VStack(alignment: .leading, spacing: 16) {
            Image("thumbnail")
                .resizable()
                .aspectRatio(contentMode: .fill)
                .frame(height: 200)
                .clipped()
            
            VStack(alignment: .leading, spacing: 8) {
                Text("Card Title")
                    .font(.headline)
                Text("Description text goes here")
                    .font(.subheadline)
                    .foregroundColor(.secondary)
            }
            .padding()
        }
        .background(Color.white)
        .squircle(cornerRadius: 24, cornerSmoothing: 0.6)
        .shadow(color: .black.opacity(0.1), radius: 10, y: 5)
    }
}
```

### Button Styles

```swift
struct SquircleButtonStyle: ButtonStyle {
    var cornerRadius: CGFloat = 16
    var cornerSmoothing: CGFloat = 0.7
    
    func makeBody(configuration: Configuration) -> some View {
        configuration.label
            .padding()
            .background(Color.blue)
            .foregroundColor(.white)
            .squircle(cornerRadius: cornerRadius, cornerSmoothing: cornerSmoothing)
            .scaleEffect(configuration.isPressed ? 0.95 : 1.0)
    }
}

// Usage
Button("Press Me") {
    print("Pressed!")
}
.buttonStyle(SquircleButtonStyle())
```

## Requirements

- iOS 13.0+
- Swift 5.0+

## Algorithm

This implementation uses the exact same algorithm as Figma's corner smoothing, documented in their [blog post](https://www.figma.com/blog/desperately-seeking-squircles/).

The algorithm combines:
- Bézier curves for smooth transitions
- Circular arcs for the corner sections
- Mathematical optimization for visual consistency

## License

MIT

## Credits

Algorithm based on Figma's corner smoothing, originally implemented by [MartinRGB](https://github.com/MartinRGB/Figma_Squircles_Approximation).
