# Sqcle for Android

Beautiful squircle shapes for Android using the Figma corner smoothing algorithm.

## Installation

### Gradle

Add to your `build.gradle`:

```gradle
dependencies {
    implementation 'com.squircleui:sqcle:1.0.0'
}
```

Or if using Gradle Kotlin DSL (`build.gradle.kts`):

```kotlin
dependencies {
    implementation("com.squircleui:sqcle:1.0.0")
}
```

## Usage

### Basic Usage

```kotlin
import com.squircleui.applySquircle
import android.widget.ImageView
import android.widget.Button

class MainActivity : AppCompatActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContentView(R.layout.activity_main)
        
        // Apply to any view
        val myView = findViewById<View>(R.id.myView)
        myView.applySquircle(cornerRadius = 40f, cornerSmoothing = 0.6f)
        
        // Button
        val button = findViewById<Button>(R.id.button)
        button.applySquircle(cornerRadius = 16f, cornerSmoothing = 0.7f)
        
        // Image
        val imageView = findViewById<ImageView>(R.id.imageView)
        imageView.applySquircle(cornerRadius = 30f, cornerSmoothing = 0.8f)
    }
}
```

### With View Binding

```kotlin
class MainActivity : AppCompatActivity() {
    private lateinit var binding: ActivityMainBinding
    
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        binding = ActivityMainBinding.inflate(layoutInflater)
        setContentView(binding.root)
        
        // Apply squircles
        binding.cardView.applySquircle(cornerRadius = 24f, cornerSmoothing = 0.6f)
        binding.profileImage.applySquircle(cornerRadius = 30f, cornerSmoothing = 0.7f)
        binding.actionButton.applySquircle(cornerRadius = 16f, cornerSmoothing = 0.8f)
    }
}
```

### Jetpack Compose

For Compose, use the React Native adapter or create a custom Modifier:

```kotlin
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Shape
import androidx.compose.ui.graphics.asComposePath
import androidx.compose.ui.unit.Density
import androidx.compose.ui.unit.LayoutDirection
import com.squircleui.SquircleShape

class SquircleComposeShape(
    private val cornerRadius: Float,
    private val cornerSmoothing: Float = 0.6f,
    private val preserveSmoothing: Boolean = false
) : Shape {
    override fun createOutline(
        size: androidx.compose.ui.geometry.Size,
        layoutDirection: LayoutDirection,
        density: Density
    ): androidx.compose.ui.graphics.Outline {
        val squircle = SquircleShape(cornerRadius, cornerSmoothing, preserveSmoothing)
        val path = squircle.getPath(size.width, size.height)
        return androidx.compose.ui.graphics.Outline.Generic(path.asComposePath())
    }
}

// Usage
@Composable
fun SquircleCard() {
    Box(
        modifier = Modifier
            .size(200.dp)
            .clip(SquircleComposeShape(cornerRadius = 40f, cornerSmoothing = 0.6f))
            .background(Color.Blue)
    ) {
        Text("Squircle Card", color = Color.White)
    }
}
```

## API Reference

### SquircleShape

Class that generates a squircle path.

```kotlin
SquircleShape(
    cornerRadius: Float = 20f,
    cornerSmoothing: Float = 0.6f,
    preserveSmoothing: Boolean = false
)
```

**Parameters:**
- `cornerRadius` - The radius of the corners in pixels
- `cornerSmoothing` - Smoothing amount from 0 (regular rounded rectangle) to 1 (maximum smoothness). Default: 0.6
- `preserveSmoothing` - Whether to preserve smoothing when space is limited. Default: false

**Methods:**
- `getPath(width: Float, height: Float): Path` - Generates the squircle path

### View Extension

```kotlin
fun View.applySquircle(
    cornerRadius: Float = 20f,
    cornerSmoothing: Float = 0.6f,
    preserveSmoothing: Boolean = false
)
```

Applies a squircle outline to any View.

## Corner Smoothing Values

- `0.0f` - Regular rounded rectangle (like standard corner radius)
- `0.6f` - Figma's default, recommended for most UIs
- `0.8f` - Very smooth, great for cards and large elements
- `1.0f` - Maximum smoothness, almost circular

## Examples

### Profile Avatar

```kotlin
val avatarView = findViewById<ImageView>(R.id.avatar)
avatarView.applySquircle(cornerRadius = 30f, cornerSmoothing = 0.7f)
```

### Card Layout

```xml
<!-- layout/card_view.xml -->
<androidx.cardview.widget.CardView
    android:id="@+id/cardView"
    android:layout_width="match_parent"
    android:layout_height="wrap_content"
    android:layout_margin="16dp">
    
    <LinearLayout
        android:layout_width="match_parent"
        android:layout_height="wrap_content"
        android:orientation="vertical"
        android:padding="16dp">
        
        <ImageView
            android:id="@+id/thumbnail"
            android:layout_width="match_parent"
            android:layout_height="200dp"
            android:scaleType="centerCrop" />
        
        <TextView
            android:id="@+id/title"
            android:layout_width="match_parent"
            android:layout_height="wrap_content"
            android:text="Card Title"
            android:textSize="18sp"
            android:textStyle="bold"
            android:layout_marginTop="16dp" />
        
        <TextView
            android:id="@+id/description"
            android:layout_width="match_parent"
            android:layout_height="wrap_content"
            android:text="Description text"
            android:layout_marginTop="8dp" />
    </LinearLayout>
</androidx.cardview.widget.CardView>
```

```kotlin
// Apply squircle
val cardView = findViewById<CardView>(R.id.cardView)
cardView.applySquircle(cornerRadius = 24f, cornerSmoothing = 0.6f)

val thumbnail = findViewById<ImageView>(R.id.thumbnail)
thumbnail.applySquircle(cornerRadius = 16f, cornerSmoothing = 0.7f)
```

### Custom Button

```kotlin
class SquircleButton @JvmOverloads constructor(
    context: Context,
    attrs: AttributeSet? = null,
    defStyleAttr: Int = 0
) : androidx.appcompat.widget.AppCompatButton(context, attrs, defStyleAttr) {
    
    var cornerRadius: Float = 16f
        set(value) {
            field = value
            updateSquircle()
        }
    
    var cornerSmoothing: Float = 0.7f
        set(value) {
            field = value
            updateSquircle()
        }
    
    override fun onSizeChanged(w: Int, h: Int, oldw: Int, oldh: Int) {
        super.onSizeChanged(w, h, oldw, oldh)
        updateSquircle()
    }
    
    private fun updateSquircle() {
        if (width > 0 && height > 0) {
            applySquircle(cornerRadius, cornerSmoothing)
        }
    }
}
```

### RecyclerView Item

```kotlin
class CardViewHolder(itemView: View) : RecyclerView.ViewHolder(itemView) {
    private val cardContainer: View = itemView.findViewById(R.id.cardContainer)
    private val thumbnail: ImageView = itemView.findViewById(R.id.thumbnail)
    
    init {
        cardContainer.applySquircle(cornerRadius = 24f, cornerSmoothing = 0.6f)
        thumbnail.applySquircle(cornerRadius = 16f, cornerSmoothing = 0.7f)
    }
    
    fun bind(item: CardItem) {
        // Bind data
    }
}
```

## Requirements

- Android API 21+ (Android 5.0 Lollipop)
- Kotlin 1.5+

## Algorithm

This implementation uses the exact same algorithm as Figma's corner smoothing, documented in their [blog post](https://www.figma.com/blog/desperately-seeking-squircles/).

The algorithm combines:
- Bézier curves for smooth transitions
- Circular arcs for the corner sections
- Mathematical optimization for visual consistency

## Performance

The squircle path is calculated once and cached. Reapplying squircles after layout changes is efficient.

For best performance:
- Apply squircles after views are laid out (have non-zero dimensions)
- Avoid applying squircles in `onDraw()` or other frequently called methods
- Reuse SquircleShape instances when possible

## License

MIT

## Credits

Algorithm based on Figma's corner smoothing, originally implemented by [MartinRGB](https://github.com/MartinRGB/Figma_Squircles_Approximation).
