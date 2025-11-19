package com.squircleui

import android.graphics.Path
import android.graphics.RectF
import android.view.View
import kotlin.math.*

data class CornerPathParams(
    val a: Float,
    val b: Float,
    val c: Float,
    val d: Float,
    val p: Float,
    val cornerRadius: Float,
    val arcSectionLength: Float
)

class SquircleShape(
    private val cornerRadius: Float = 20f,
    private val cornerSmoothing: Float = 0.6f,
    private val preserveSmoothing: Boolean = false
) {
    
    fun getPath(width: Float, height: Float): Path {
        val roundingAndSmoothingBudget = min(width, height) / 2
        val adjustedCornerRadius = min(cornerRadius, roundingAndSmoothingBudget)
        
        val params = getPathParamsForCorner(
            cornerRadius = adjustedCornerRadius,
            cornerSmoothing = cornerSmoothing,
            preserveSmoothing = preserveSmoothing,
            roundingAndSmoothingBudget = roundingAndSmoothingBudget
        )
        
        val path = Path()
        
        // Start at top edge, after top-left corner
        path.moveTo(params.p, 0f)
        
        // Top edge to top-right corner
        path.lineTo(width - params.p, 0f)
        
        // Top-right corner
        drawTopRightCorner(path, params, width)
        
        // Right edge
        path.lineTo(width, height - params.p)
        
        // Bottom-right corner
        drawBottomRightCorner(path, params, width, height)
        
        // Bottom edge
        path.lineTo(params.p, height)
        
        // Bottom-left corner
        drawBottomLeftCorner(path, params, height)
        
        // Left edge
        path.lineTo(0f, params.p)
        
        // Top-left corner
        drawTopLeftCorner(path, params)
        
        path.close()
        return path
    }
    
    private fun getPathParamsForCorner(
        cornerRadius: Float,
        cornerSmoothing: Float,
        preserveSmoothing: Boolean,
        roundingAndSmoothingBudget: Float
    ): CornerPathParams {
        var smoothing = cornerSmoothing
        var p = (1 + smoothing) * cornerRadius
        
        if (!preserveSmoothing) {
            val maxCornerSmoothing = roundingAndSmoothingBudget / cornerRadius - 1
            smoothing = min(smoothing, maxCornerSmoothing)
            p = min(p, roundingAndSmoothingBudget)
        }
        
        val arcMeasure = 90 * (1 - smoothing)
        val arcSectionLength = sin(toRadians(arcMeasure / 2)) * cornerRadius * sqrt(2f)
        
        val angleAlpha = (90 - arcMeasure) / 2
        val p3ToP4Distance = cornerRadius * tan(toRadians(angleAlpha / 2))
        
        val angleBeta = 45 * smoothing
        val c = p3ToP4Distance * cos(toRadians(angleBeta))
        val d = c * tan(toRadians(angleBeta))
        
        var b = (p - arcSectionLength - c - d) / 3
        var a = 2 * b
        
        if (preserveSmoothing && p > roundingAndSmoothingBudget) {
            val p1ToP3MaxDistance = roundingAndSmoothingBudget - d - arcSectionLength - c
            val minA = p1ToP3MaxDistance / 6
            val maxB = p1ToP3MaxDistance - minA
            
            b = min(b, maxB)
            a = p1ToP3MaxDistance - b
            p = min(p, roundingAndSmoothingBudget)
        }
        
        return CornerPathParams(
            a = a,
            b = b,
            c = c,
            d = d,
            p = p,
            cornerRadius = cornerRadius,
            arcSectionLength = arcSectionLength
        )
    }
    
    private fun drawTopRightCorner(path: Path, params: CornerPathParams, width: Float) {
        if (params.cornerRadius > 0) {
            // First cubic bezier
            path.cubicTo(
                width - params.p + params.a, 0f,
                width - params.p + params.a + params.b, 0f,
                width - params.p + params.a + params.b + params.c, params.d
            )
            
            // Arc
            val arcRect = RectF(
                width - 2 * params.cornerRadius,
                0f,
                width,
                2 * params.cornerRadius
            )
            val startAngle = -90f + (90f * params.cornerSmoothing)
            val sweepAngle = 90f * (1 - params.cornerSmoothing)
            path.arcTo(arcRect, startAngle, sweepAngle, false)
            
            // Second cubic bezier
            val arcEndY = params.cornerRadius + params.arcSectionLength
            path.cubicTo(
                width, arcEndY + params.c,
                width, arcEndY + params.b + params.c,
                width, arcEndY + params.a + params.b + params.c
            )
        }
    }
    
    private fun drawBottomRightCorner(path: Path, params: CornerPathParams, width: Float, height: Float) {
        if (params.cornerRadius > 0) {
            // First cubic bezier
            path.cubicTo(
                width, height - params.p + params.a,
                width, height - params.p + params.a + params.b,
                width - params.d, height - params.p + params.a + params.b + params.c
            )
            
            // Arc
            val arcRect = RectF(
                width - 2 * params.cornerRadius,
                height - 2 * params.cornerRadius,
                width,
                height
            )
            val startAngle = 0f - (90f * params.cornerSmoothing)
            val sweepAngle = 90f * (1 - params.cornerSmoothing)
            path.arcTo(arcRect, startAngle, sweepAngle, false)
            
            // Second cubic bezier
            val arcEndX = width - params.cornerRadius - params.arcSectionLength
            path.cubicTo(
                arcEndX - params.c, height,
                arcEndX - params.b - params.c, height,
                arcEndX - params.a - params.b - params.c, height
            )
        }
    }
    
    private fun drawBottomLeftCorner(path: Path, params: CornerPathParams, height: Float) {
        if (params.cornerRadius > 0) {
            // First cubic bezier
            path.cubicTo(
                params.p - params.a, height,
                params.p - params.a - params.b, height,
                params.p - params.a - params.b - params.c, height - params.d
            )
            
            // Arc
            val arcRect = RectF(
                0f,
                height - 2 * params.cornerRadius,
                2 * params.cornerRadius,
                height
            )
            val startAngle = 90f + (90f * params.cornerSmoothing)
            val sweepAngle = 90f * (1 - params.cornerSmoothing)
            path.arcTo(arcRect, startAngle, sweepAngle, false)
            
            // Second cubic bezier
            val arcEndY = height - params.cornerRadius - params.arcSectionLength
            path.cubicTo(
                0f, arcEndY - params.c,
                0f, arcEndY - params.b - params.c,
                0f, arcEndY - params.a - params.b - params.c
            )
        }
    }
    
    private fun drawTopLeftCorner(path: Path, params: CornerPathParams) {
        if (params.cornerRadius > 0) {
            // First cubic bezier
            path.cubicTo(
                0f, params.p - params.a,
                0f, params.p - params.a - params.b,
                params.d, params.p - params.a - params.b - params.c
            )
            
            // Arc
            val arcRect = RectF(
                0f,
                0f,
                2 * params.cornerRadius,
                2 * params.cornerRadius
            )
            val startAngle = 180f - (90f * params.cornerSmoothing)
            val sweepAngle = 90f * (1 - params.cornerSmoothing)
            path.arcTo(arcRect, startAngle, sweepAngle, false)
            
            // Second cubic bezier
            val arcEndX = params.cornerRadius + params.arcSectionLength
            path.cubicTo(
                arcEndX + params.c, 0f,
                arcEndX + params.b + params.c, 0f,
                arcEndX + params.a + params.b + params.c, 0f
            )
        }
    }
    
    private fun toRadians(degrees: Float): Float {
        return degrees * PI.toFloat() / 180f
    }
}

// Extension function for View
fun View.applySquircle(
    cornerRadius: Float = 20f,
    cornerSmoothing: Float = 0.6f,
    preserveSmoothing: Boolean = false
) {
    val squircle = SquircleShape(cornerRadius, cornerSmoothing, preserveSmoothing)
    val path = squircle.getPath(width.toFloat(), height.toFloat())
    
    clipToOutline = true
    outlineProvider = object : android.view.ViewOutlineProvider() {
        override fun getOutline(view: View, outline: android.graphics.Outline) {
            if (android.os.Build.VERSION.SDK_INT >= android.os.Build.VERSION_CODES.R) {
                outline.setPath(path)
            } else {
                // Fallback for older Android versions
                outline.setConvexPath(path)
            }
        }
    }
}
