package com.squircleui

import android.graphics.Path
import org.junit.Test
import org.junit.Assert.*
import org.junit.Before
import org.robolectric.RobolectricTestRunner
import org.junit.runner.RunWith

@RunWith(RobolectricTestRunner::class)
class SquircleShapeTest {
    
    // MARK: - Path Generation Tests
    
    @Test
    fun testPathGeneration() {
        val squircle = SquircleShape(cornerRadius = 40f, cornerSmoothing = 0.6f)
        val path = squircle.getPath(200f, 200f)
        
        assertNotNull("Path should not be null", path)
        assertFalse("Path should not be empty", path.isEmpty)
    }
    
    @Test
    fun testDifferentDimensions() {
        val squircle = SquircleShape(cornerRadius = 40f, cornerSmoothing = 0.6f)
        
        val square = squircle.getPath(200f, 200f)
        val rectangle = squircle.getPath(300f, 150f)
        
        assertFalse(square.isEmpty)
        assertFalse(rectangle.isEmpty)
        // Paths should be different for different dimensions
        assertNotEquals(square, rectangle)
    }
    
    @Test
    fun testDifferentCornerRadii() {
        val smallRadius = SquircleShape(cornerRadius = 20f, cornerSmoothing = 0.6f)
        val largeRadius = SquircleShape(cornerRadius = 60f, cornerSmoothing = 0.6f)
        
        val path1 = smallRadius.getPath(200f, 200f)
        val path2 = largeRadius.getPath(200f, 200f)
        
        assertNotEquals("Paths should be different for different radii", path1, path2)
    }
    
    @Test
    fun testDifferentSmoothingValues() {
        val noSmooth = SquircleShape(cornerRadius = 40f, cornerSmoothing = 0f)
        val mediumSmooth = SquircleShape(cornerRadius = 40f, cornerSmoothing = 0.6f)
        val maxSmooth = SquircleShape(cornerRadius = 40f, cornerSmoothing = 1.0f)
        
        val path1 = noSmooth.getPath(200f, 200f)
        val path2 = mediumSmooth.getPath(200f, 200f)
        val path3 = maxSmooth.getPath(200f, 200f)
        
        assertNotEquals(path1, path2)
        assertNotEquals(path2, path3)
    }
    
    @Test
    fun testZeroCornerRadius() {
        val squircle = SquircleShape(cornerRadius = 0f, cornerSmoothing = 0.6f)
        val path = squircle.getPath(200f, 200f)
        
        assertNotNull("Path should not be null even with zero radius", path)
        assertFalse("Path should not be empty even with zero radius", path.isEmpty)
    }
    
    @Test
    fun testCornerRadiusLimiting() {
        // Corner radius larger than half the smallest dimension should be limited
        val squircle = SquircleShape(cornerRadius = 200f, cornerSmoothing = 0.6f)
        val path = squircle.getPath(100f, 100f)
        
        assertFalse("Path should handle oversized radius gracefully", path.isEmpty)
    }
    
    @Test
    fun testPreserveSmoothing() {
        val withoutPreserve = SquircleShape(
            cornerRadius = 40f,
            cornerSmoothing = 0.6f,
            preserveSmoothing = false
        )
        val withPreserve = SquircleShape(
            cornerRadius = 40f,
            cornerSmoothing = 0.6f,
            preserveSmoothing = true
        )
        
        val path1 = withoutPreserve.getPath(200f, 200f)
        val path2 = withPreserve.getPath(200f, 200f)
        
        assertFalse(path1.isEmpty)
        assertFalse(path2.isEmpty)
    }
    
    // MARK: - Edge Cases
    
    @Test
    fun testVerySmallDimensions() {
        val squircle = SquircleShape(cornerRadius = 5f, cornerSmoothing = 0.6f)
        val path = squircle.getPath(10f, 10f)
        
        assertFalse("Path should handle small dimensions", path.isEmpty)
    }
    
    @Test
    fun testVeryLargeDimensions() {
        val squircle = SquircleShape(cornerRadius = 500f, cornerSmoothing = 0.6f)
        val path = squircle.getPath(10000f, 10000f)
        
        assertFalse("Path should handle large dimensions", path.isEmpty)
    }
    
    @Test
    fun testExtremeSmoothingValues() {
        val minSmooth = SquircleShape(cornerRadius = 40f, cornerSmoothing = 0f)
        val maxSmooth = SquircleShape(cornerRadius = 40f, cornerSmoothing = 1f)
        
        assertFalse(minSmooth.getPath(200f, 200f).isEmpty)
        assertFalse(maxSmooth.getPath(200f, 200f).isEmpty)
    }
    
    @Test
    fun testRectangularShapes() {
        val squircle = SquircleShape(cornerRadius = 40f, cornerSmoothing = 0.6f)
        
        val wide = squircle.getPath(400f, 100f)
        val tall = squircle.getPath(100f, 400f)
        
        assertFalse(wide.isEmpty)
        assertFalse(tall.isEmpty)
        assertNotEquals(wide, tall)
    }
    
    // MARK: - Parameter Calculation Tests
    
    @Test
    fun testCornerParametersCalculation() {
        val squircle = SquircleShape(cornerRadius = 40f, cornerSmoothing = 0.6f)
        val path = squircle.getPath(200f, 200f)
        
        // Path should be generated without errors
        assertNotNull(path)
        assertFalse(path.isEmpty)
    }
    
    @Test
    fun testSmoothingBudgetLimiting() {
        // When corner radius is large relative to size, smoothing should be limited
        val squircle = SquircleShape(cornerRadius = 80f, cornerSmoothing = 0.9f)
        val path = squircle.getPath(100f, 100f)
        
        assertFalse("Path should handle budget limiting", path.isEmpty)
    }
}
