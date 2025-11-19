import SwiftUI

// MARK: - Path Parameters
struct CornerPathParams {
    let a: CGFloat
    let b: CGFloat
    let c: CGFloat
    let d: CGFloat
    let p: CGFloat
    let cornerRadius: CGFloat
    let arcSectionLength: CGFloat
}

// MARK: - Squircle Shape
public struct SquircleShape: Shape {
    public var cornerRadius: CGFloat
    public var cornerSmoothing: CGFloat
    public var preserveSmoothing: Bool
    
    public init(cornerRadius: CGFloat = 20, cornerSmoothing: CGFloat = 0.6, preserveSmoothing: Bool = false) {
        self.cornerRadius = cornerRadius
        self.cornerSmoothing = cornerSmoothing
        self.preserveSmoothing = preserveSmoothing
    }
    
    public func path(in rect: CGRect) -> Path {
        let width = rect.width
        let height = rect.height
        let roundingAndSmoothingBudget = min(width, height) / 2
        let adjustedCornerRadius = min(cornerRadius, roundingAndSmoothingBudget)
        
        let params = getPathParamsForCorner(
            cornerRadius: adjustedCornerRadius,
            cornerSmoothing: cornerSmoothing,
            preserveSmoothing: preserveSmoothing,
            roundingAndSmoothingBudget: roundingAndSmoothingBudget
        )
        
        var path = Path()
        
        // Start at top edge, after top-left corner
        path.move(to: CGPoint(x: params.p, y: 0))
        
        // Top edge to top-right corner
        path.addLine(to: CGPoint(x: width - params.p, y: 0))
        
        // Top-right corner
        drawTopRightCorner(path: &path, params: params, width: width)
        
        // Right edge
        path.addLine(to: CGPoint(x: width, y: height - params.p))
        
        // Bottom-right corner
        drawBottomRightCorner(path: &path, params: params, width: width, height: height)
        
        // Bottom edge
        path.addLine(to: CGPoint(x: params.p, y: height))
        
        // Bottom-left corner
        drawBottomLeftCorner(path: &path, params: params, height: height)
        
        // Left edge
        path.addLine(to: CGPoint(x: 0, y: params.p))
        
        // Top-left corner
        drawTopLeftCorner(path: &path, params: params)
        
        path.closeSubpath()
        return path
    }
    
    private func getPathParamsForCorner(
        cornerRadius: CGFloat,
        cornerSmoothing: CGFloat,
        preserveSmoothing: Bool,
        roundingAndSmoothingBudget: CGFloat
    ) -> CornerPathParams {
        var smoothing = cornerSmoothing
        var p = (1 + smoothing) * cornerRadius
        
        if !preserveSmoothing {
            let maxCornerSmoothing = roundingAndSmoothingBudget / cornerRadius - 1
            smoothing = min(smoothing, maxCornerSmoothing)
            p = min(p, roundingAndSmoothingBudget)
        }
        
        let arcMeasure = 90 * (1 - smoothing)
        let arcSectionLength = sin(toRadians(arcMeasure / 2)) * cornerRadius * sqrt(2)
        
        let angleAlpha = (90 - arcMeasure) / 2
        let p3ToP4Distance = cornerRadius * tan(toRadians(angleAlpha / 2))
        
        let angleBeta = 45 * smoothing
        let c = p3ToP4Distance * cos(toRadians(angleBeta))
        let d = c * tan(toRadians(angleBeta))
        
        var b = (p - arcSectionLength - c - d) / 3
        var a = 2 * b
        
        if preserveSmoothing && p > roundingAndSmoothingBudget {
            let p1ToP3MaxDistance = roundingAndSmoothingBudget - d - arcSectionLength - c
            let minA = p1ToP3MaxDistance / 6
            let maxB = p1ToP3MaxDistance - minA
            
            b = min(b, maxB)
            a = p1ToP3MaxDistance - b
            p = min(p, roundingAndSmoothingBudget)
        }
        
        return CornerPathParams(
            a: a,
            b: b,
            c: c,
            d: d,
            p: p,
            cornerRadius: cornerRadius,
            arcSectionLength: arcSectionLength
        )
    }
    
    private func drawTopRightCorner(path: inout Path, params: CornerPathParams, width: CGFloat) {
        if params.cornerRadius > 0 {
            let startPoint = CGPoint(x: width - params.p, y: 0)
            let cp1 = CGPoint(x: startPoint.x + params.a, y: 0)
            let cp2 = CGPoint(x: startPoint.x + params.a + params.b, y: 0)
            let endPoint = CGPoint(x: startPoint.x + params.a + params.b + params.c, y: params.d)
            
            path.addCurve(to: endPoint, control1: cp1, control2: cp2)
            
            // Arc
            let arcCenter = CGPoint(
                x: width - params.cornerRadius,
                y: params.cornerRadius
            )
            path.addArc(
                center: arcCenter,
                radius: params.cornerRadius,
                startAngle: .degrees(-90 + (90 * params.cornerSmoothing)),
                endAngle: .degrees(0 - (90 * params.cornerSmoothing)),
                clockwise: false
            )
            
            // Second curve
            let arcEnd = CGPoint(x: width, y: params.cornerRadius + params.arcSectionLength)
            path.addCurve(
                to: CGPoint(x: width, y: arcEnd.y + params.d),
                control1: CGPoint(x: width, y: arcEnd.y + params.c),
                control2: CGPoint(x: width, y: arcEnd.y + params.b + params.c)
            )
        }
    }
    
    private func drawBottomRightCorner(path: inout Path, params: CornerPathParams, width: CGFloat, height: CGFloat) {
        if params.cornerRadius > 0 {
            let startPoint = CGPoint(x: width, y: height - params.p)
            path.addCurve(
                to: CGPoint(x: width, y: startPoint.y + params.a + params.b + params.c),
                control1: CGPoint(x: width, y: startPoint.y + params.a),
                control2: CGPoint(x: width, y: startPoint.y + params.a + params.b)
            )
            
            // Arc
            let arcCenter = CGPoint(
                x: width - params.cornerRadius,
                y: height - params.cornerRadius
            )
            path.addArc(
                center: arcCenter,
                radius: params.cornerRadius,
                startAngle: .degrees(0 - (90 * params.cornerSmoothing)),
                endAngle: .degrees(90 + (90 * params.cornerSmoothing)),
                clockwise: false
            )
            
            // Second curve
            path.addCurve(
                to: CGPoint(x: width - params.p, y: height),
                control1: CGPoint(x: width - params.cornerRadius + params.arcSectionLength - params.c, y: height),
                control2: CGPoint(x: width - params.cornerRadius + params.arcSectionLength - params.b - params.c, y: height)
            )
        }
    }
    
    private func drawBottomLeftCorner(path: inout Path, params: CornerPathParams, height: CGFloat) {
        if params.cornerRadius > 0 {
            let startPoint = CGPoint(x: params.p, y: height)
            path.addCurve(
                to: CGPoint(x: startPoint.x - params.a - params.b - params.c, y: height),
                control1: CGPoint(x: startPoint.x - params.a, y: height),
                control2: CGPoint(x: startPoint.x - params.a - params.b, y: height)
            )
            
            // Arc
            let arcCenter = CGPoint(
                x: params.cornerRadius,
                y: height - params.cornerRadius
            )
            path.addArc(
                center: arcCenter,
                radius: params.cornerRadius,
                startAngle: .degrees(90 + (90 * params.cornerSmoothing)),
                endAngle: .degrees(180 - (90 * params.cornerSmoothing)),
                clockwise: false
            )
            
            // Second curve
            path.addCurve(
                to: CGPoint(x: 0, y: height - params.p),
                control1: CGPoint(x: 0, y: height - params.cornerRadius + params.arcSectionLength - params.c),
                control2: CGPoint(x: 0, y: height - params.cornerRadius + params.arcSectionLength - params.b - params.c)
            )
        }
    }
    
    private func drawTopLeftCorner(path: inout Path, params: CornerPathParams) {
        if params.cornerRadius > 0 {
            let startPoint = CGPoint(x: 0, y: params.p)
            path.addCurve(
                to: CGPoint(x: 0, y: startPoint.y - params.a - params.b - params.c),
                control1: CGPoint(x: 0, y: startPoint.y - params.a),
                control2: CGPoint(x: 0, y: startPoint.y - params.a - params.b)
            )
            
            // Arc
            let arcCenter = CGPoint(
                x: params.cornerRadius,
                y: params.cornerRadius
            )
            path.addArc(
                center: arcCenter,
                radius: params.cornerRadius,
                startAngle: .degrees(180 - (90 * params.cornerSmoothing)),
                endAngle: .degrees(270 + (90 * params.cornerSmoothing)),
                clockwise: false
            )
            
            // Second curve
            path.addCurve(
                to: CGPoint(x: params.p, y: 0),
                control1: CGPoint(x: params.cornerRadius - params.arcSectionLength + params.c, y: 0),
                control2: CGPoint(x: params.cornerRadius - params.arcSectionLength + params.b + params.c, y: 0)
            )
        }
    }
    
    private func toRadians(_ degrees: CGFloat) -> CGFloat {
        return degrees * .pi / 180
    }
}

// MARK: - SwiftUI View Modifier
public extension View {
    func squircle(cornerRadius: CGFloat = 20, cornerSmoothing: CGFloat = 0.6, preserveSmoothing: Bool = false) -> some View {
        self.clipShape(SquircleShape(
            cornerRadius: cornerRadius,
            cornerSmoothing: cornerSmoothing,
            preserveSmoothing: preserveSmoothing
        ))
    }
}

// MARK: - UIKit Extension
#if canImport(UIKit)
import UIKit

public extension UIView {
    func applySquircle(cornerRadius: CGFloat = 20, cornerSmoothing: CGFloat = 0.6, preserveSmoothing: Bool = false) {
        let squirclePath = SquircleShape(
            cornerRadius: cornerRadius,
            cornerSmoothing: cornerSmoothing,
            preserveSmoothing: preserveSmoothing
        ).path(in: CGRect(origin: .zero, size: bounds.size))
        
        let maskLayer = CAShapeLayer()
        maskLayer.path = squirclePath.cgPath
        layer.mask = maskLayer
    }
}
#endif
