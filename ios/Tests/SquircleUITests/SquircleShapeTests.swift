import XCTest
import SwiftUI
@testable import SquircleUI

final class SquircleShapeTests: XCTestCase {
    
    // MARK: - Path Generation Tests
    
    func testPathGeneration() {
        let shape = SquircleShape(cornerRadius: 40, cornerSmoothing: 0.6)
        let rect = CGRect(x: 0, y: 0, width: 200, height: 200)
        let path = shape.path(in: rect)
        
        XCTAssertFalse(path.isEmpty, "Path should not be empty")
    }
    
    func testDifferentDimensions() {
        let shape = SquircleShape(cornerRadius: 40, cornerSmoothing: 0.6)
        
        let square = shape.path(in: CGRect(x: 0, y: 0, width: 200, height: 200))
        let rectangle = shape.path(in: CGRect(x: 0, y: 0, width: 300, height: 150))
        
        XCTAssertFalse(square.isEmpty)
        XCTAssertFalse(rectangle.isEmpty)
        XCTAssertNotEqual(square, rectangle, "Paths should be different for different dimensions")
    }
    
    func testDifferentCornerRadii() {
        let smallRadius = SquircleShape(cornerRadius: 20, cornerSmoothing: 0.6)
        let largeRadius = SquircleShape(cornerRadius: 60, cornerSmoothing: 0.6)
        let rect = CGRect(x: 0, y: 0, width: 200, height: 200)
        
        let path1 = smallRadius.path(in: rect)
        let path2 = largeRadius.path(in: rect)
        
        XCTAssertNotEqual(path1, path2, "Paths should be different for different radii")
    }
    
    func testDifferentSmoothingValues() {
        let noSmooth = SquircleShape(cornerRadius: 40, cornerSmoothing: 0)
        let mediumSmooth = SquircleShape(cornerRadius: 40, cornerSmoothing: 0.6)
        let maxSmooth = SquircleShape(cornerRadius: 40, cornerSmoothing: 1.0)
        let rect = CGRect(x: 0, y: 0, width: 200, height: 200)
        
        let path1 = noSmooth.path(in: rect)
        let path2 = mediumSmooth.path(in: rect)
        let path3 = maxSmooth.path(in: rect)
        
        XCTAssertNotEqual(path1, path2)
        XCTAssertNotEqual(path2, path3)
    }
    
    func testZeroCornerRadius() {
        let shape = SquircleShape(cornerRadius: 0, cornerSmoothing: 0.6)
        let rect = CGRect(x: 0, y: 0, width: 200, height: 200)
        let path = shape.path(in: rect)
        
        XCTAssertFalse(path.isEmpty, "Path should not be empty even with zero radius")
    }
    
    func testCornerRadiusLimiting() {
        // Corner radius larger than half the smallest dimension should be limited
        let shape = SquircleShape(cornerRadius: 200, cornerSmoothing: 0.6)
        let rect = CGRect(x: 0, y: 0, width: 100, height: 100)
        let path = shape.path(in: rect)
        
        XCTAssertFalse(path.isEmpty, "Path should handle oversized radius gracefully")
    }
    
    func testPreserveSmoothing() {
        let withoutPreserve = SquircleShape(cornerRadius: 40, cornerSmoothing: 0.6, preserveSmoothing: false)
        let withPreserve = SquircleShape(cornerRadius: 40, cornerSmoothing: 0.6, preserveSmoothing: true)
        let rect = CGRect(x: 0, y: 0, width: 200, height: 200)
        
        let path1 = withoutPreserve.path(in: rect)
        let path2 = withPreserve.path(in: rect)
        
        XCTAssertFalse(path1.isEmpty)
        XCTAssertFalse(path2.isEmpty)
    }
    
    // MARK: - Edge Cases
    
    func testVerySmallDimensions() {
        let shape = SquircleShape(cornerRadius: 5, cornerSmoothing: 0.6)
        let rect = CGRect(x: 0, y: 0, width: 10, height: 10)
        let path = shape.path(in: rect)
        
        XCTAssertFalse(path.isEmpty)
    }
    
    func testVeryLargeDimensions() {
        let shape = SquircleShape(cornerRadius: 500, cornerSmoothing: 0.6)
        let rect = CGRect(x: 0, y: 0, width: 10000, height: 10000)
        let path = shape.path(in: rect)
        
        XCTAssertFalse(path.isEmpty)
    }
    
    func testExtremeSmoothingValues() {
        let rect = CGRect(x: 0, y: 0, width: 200, height: 200)
        
        let minSmooth = SquircleShape(cornerRadius: 40, cornerSmoothing: 0)
        let maxSmooth = SquircleShape(cornerRadius: 40, cornerSmoothing: 1)
        
        XCTAssertFalse(minSmooth.path(in: rect).isEmpty)
        XCTAssertFalse(maxSmooth.path(in: rect).isEmpty)
    }
    
    func testRectangularShapes() {
        let shape = SquircleShape(cornerRadius: 40, cornerSmoothing: 0.6)
        
        let wide = shape.path(in: CGRect(x: 0, y: 0, width: 400, height: 100))
        let tall = shape.path(in: CGRect(x: 0, y: 0, width: 100, height: 400))
        
        XCTAssertFalse(wide.isEmpty)
        XCTAssertFalse(tall.isEmpty)
        XCTAssertNotEqual(wide, tall)
    }
    
    // MARK: - UIKit Extension Tests
    
    #if canImport(UIKit)
    func testUIViewExtension() {
        let view = UIView(frame: CGRect(x: 0, y: 0, width: 200, height: 200))
        view.applySquircle(cornerRadius: 40, cornerSmoothing: 0.6)
        
        XCTAssertNotNil(view.layer.mask, "View should have a mask layer")
        XCTAssertTrue(view.layer.mask is CAShapeLayer, "Mask should be a CAShapeLayer")
    }
    
    func testUIViewExtensionWithDifferentParameters() {
        let view = UIView(frame: CGRect(x: 0, y: 0, width: 200, height: 200))
        
        view.applySquircle(cornerRadius: 20, cornerSmoothing: 0.5)
        let mask1 = view.layer.mask as? CAShapeLayer
        
        view.applySquircle(cornerRadius: 40, cornerSmoothing: 0.8)
        let mask2 = view.layer.mask as? CAShapeLayer
        
        XCTAssertNotNil(mask1)
        XCTAssertNotNil(mask2)
        XCTAssertNotEqual(mask1?.path, mask2?.path, "Masks should be different")
    }
    #endif
    
    // MARK: - Performance Tests
    
    func testPathGenerationPerformance() {
        let shape = SquircleShape(cornerRadius: 40, cornerSmoothing: 0.6)
        let rect = CGRect(x: 0, y: 0, width: 200, height: 200)
        
        measure {
            for _ in 0..<1000 {
                _ = shape.path(in: rect)
            }
        }
    }
}
