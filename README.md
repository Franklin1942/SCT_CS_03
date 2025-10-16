# Password Strength Checker

A modern, interactive web-based tool that assesses password strength in real-time based on multiple security criteria.

## Features

### 🔒 **Real-time Password Assessment**
- Instant feedback as you type
- Visual strength meter with color-coded indicators
- Comprehensive scoring algorithm

### 📋 **Security Criteria Validation**
- **Length**: Minimum 8 characters (recommended 12+)
- **Uppercase Letters**: A-Z
- **Lowercase Letters**: a-z  
- **Numbers**: 0-9
- **Special Characters**: !@#$%^&*()_+-=[]{}|;:,.<>?

### 🎨 **Modern User Interface**
- Responsive design for all devices
- Gradient background with glassmorphism effects
- Smooth animations and transitions
- FontAwesome icons for visual feedback

### 🚀 **Additional Features**
- **Password Visibility Toggle**: Click the eye icon to show/hide password
- **Random Password Generator**: Press `Ctrl+G` to generate a secure password
- **Copy to Clipboard**: Double-click the password field to copy
- **Common Pattern Detection**: Identifies and penalizes weak patterns

## Strength Levels

| Level | Score Range | Color | Description |
|-------|-------------|-------|-------------|
| Very Weak | 0-19 | Red | Highly vulnerable |
| Weak | 20-39 | Light Red | Easily compromised |
| Fair | 40-59 | Orange | Moderate security |
| Good | 60-79 | Green | Good security |
| Strong | 80-100 | Blue | Excellent security |

## Scoring Algorithm

The tool uses a comprehensive scoring system:

### Base Points
- **8+ characters**: +20 points
- **12+ characters**: +10 bonus points  
- **16+ characters**: +10 additional bonus points

### Character Type Requirements
- **Uppercase letters**: +15 points
- **Lowercase letters**: +15 points
- **Numbers**: +15 points
- **Special characters**: +15 points

### Bonus Factors
- **Character variety**: +10 points (70%+ unique characters)

### Penalties
- **Common patterns**: -20 points
  - Sequential numbers (123456, 987654)
  - Common words (password, qwerty)
  - Repeated characters (aaa, 111)

## How to Use

1. **Open the Tool**: Open `index.html` in any modern web browser
2. **Enter Password**: Type your password in the input field
3. **View Results**: Watch the strength meter and criteria checklist update in real-time
4. **Toggle Visibility**: Click the eye icon to show/hide your password
5. **Generate Password**: Press `Ctrl+G` for a random secure password
6. **Copy Password**: Double-click the input field to copy to clipboard

## File Structure

```
SCT_CS_03/
├── index.html          # Main HTML structure
├── styles.css          # CSS styling and animations
├── script.js           # JavaScript functionality
└── README.md           # Documentation
```

## Browser Compatibility

- ✅ Chrome 60+
- ✅ Firefox 55+
- ✅ Safari 12+
- ✅ Edge 79+

## Security Best Practices

### Recommended Password Guidelines
- **Minimum 12 characters** for better security
- **Mix of all character types** (upper, lower, numbers, symbols)
- **Avoid personal information** (names, birthdays, addresses)
- **Use unique passwords** for each account
- **Consider passphrases** with random words

### Example Strong Passwords
- `MyDog#Loves2Run!` (16 chars, mixed case, numbers, symbols)
- `Coffee$Morning123` (17 chars, mixed case, numbers, symbols)
- `Tr@il&Hiking2024!` (17 chars, mixed case, numbers, symbols)

## Technical Details

### Dependencies
- **FontAwesome 6.0.0**: For icons (loaded via CDN)
- **Pure HTML/CSS/JavaScript**: No frameworks required

### Key Functions
- `assessPasswordStrength()`: Main assessment logic
- `calculateStrengthScore()`: Scoring algorithm
- `hasCommonPatterns()`: Pattern detection
- `generateRandomPassword()`: Secure password generation

## Customization

You can easily customize the tool by modifying:

- **Scoring weights** in `calculateStrengthScore()`
- **Visual themes** in `styles.css`
- **Criteria requirements** in the assessment logic
- **Common patterns** in `hasCommonPatterns()`

## License

This project is open source and available under the MIT License.

## Support

For issues or feature requests, please check the code comments or modify the source files as needed.
