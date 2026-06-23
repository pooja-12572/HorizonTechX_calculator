# HorizonTechX Calculator

A modern, feature-rich calculator application built with HTML, CSS, and JavaScript.

## Features

✨ **Core Features:**
- ✅ All arithmetic operations (+, −, ×, ÷)
- ✅ Clear (C) functionality
- ✅ Delete (←) functionality
- ✅ Real-time display updates
- ✅ Decimal point support
- ✅ Error handling (division by zero)

🎮 **Bonus Features:**
- ⌨️ Full keyboard support
  - Numbers: 0-9
  - Operators: +, -, *, /
  - Enter or = for calculation
  - Backspace for delete
  - Escape for clear
- 🎨 Advanced styling with gradient effects
- 💫 Smooth animations and transitions
- 📱 Fully responsive design
- 🌟 Modern glassmorphism UI
- 📊 Operation history display

## Technical Details

### HTML Structure
- Semantic HTML5 structure
- Organized button grid layout
- Display screen with history tracking

### CSS Styling
- Modern gradient backgrounds
- Glassmorphism effects with backdrop-filter
- Smooth animations and transitions
- Responsive design with media queries
- Color scheme:
  - Primary: Cyan (#00d4ff)
  - Success: Green (#00ff88)
  - Error: Red (#ff3366)
  - Warning: Orange (#ffaa00)

### JavaScript Implementation
- Object-oriented design with Calculator class
- Event-driven architecture
- Keyboard event handling
- Floating-point error correction
- Real-time display updates

## Usage

1. **Basic Calculation:**
   - Click number buttons to input values
   - Click operator buttons to select operation
   - Click equals (=) to calculate result

2. **Keyboard Shortcuts:**
   - Type numbers directly
   - Press +, -, *, / for operations
   - Press Enter or = to calculate
   - Press Backspace to delete last character
   - Press Escape to clear all

3. **Screen Elements:**
   - **Display:** Shows current input or result
   - **History:** Shows the last operation performed

## File Structure

```
HorizonTechX_Calculator/
├── index.html       # Main HTML file
├── styles.css       # Stylesheet with responsive design
├── script.js        # JavaScript calculator logic
└── README.md        # This file
```

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Responsive Breakpoints

- Desktop: Full-size calculator
- Tablet: Optimized spacing and sizing
- Mobile (480px): Compact layout
- Small Mobile (320px): Ultra-compact layout

## Features Breakdown

### Arithmetic Operations
- **Addition (+):** Adds two numbers
- **Subtraction (−):** Subtracts second number from first
- **Multiplication (×):** Multiplies two numbers
- **Division (÷):** Divides first number by second (with zero check)

### Smart Features
- Prevents multiple decimal points in one number
- Handles leading zeros automatically
- Rounds results to avoid floating-point errors
- Prevents division by zero with error message
- Clears error message automatically after 2 seconds

## Future Enhancements

- Scientific calculator mode (trigonometry, logarithms)
- Calculation history with ability to reuse
- Dark/Light theme toggle
- Memory functions (M+, M-, MR, MC)
- Keyboard layout customization
- Export calculation results

## License

MIT License - Feel free to use this project for personal and commercial purposes.

## Author

Created as part of HorizonTechX Project Series

---

**Live Demo:** Open `index.html` in your web browser to use the calculator.
