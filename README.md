# Reactive Keyboard

A simple HTML, CSS, and JavaScript project that displays a visual keyboard in the browser. When you press a key on your physical keyboard, the corresponding key on the visual keyboard highlights, providing real-time feedback.

## Features

- **Interactive Keyboard:** See a visual representation of a keyboard.
- **Key Highlighting:** Press any key and watch it highlight on the screen.
- **Responsive Design:** Works on desktops and laptops.
- **Vanilla JS:** No frameworks or libraries required.

## Demo

![Demo GIF](demo.gif)  
*Example: Pressing keys and seeing them highlight.*

## How It Works

- The keyboard layout is built using HTML and styled with CSS.
- JavaScript listens for keyboard events (`keydown` and `keyup`).
- When a key is pressed, the corresponding key element gets a highlight style.
- When released, the highlight is removed.

## Getting Started

1. **Clone the repo**

   ```bash
   git clone https://github.com/Abdulaziz-developer1/reactive-keyboard.git
   cd reactive-keyboard
   ```

2. **Open `index.html` in your browser**

   No build step required. Just double-click or serve the file.

## File Structure

```
reactive-keyboard/
├── index.html
├── styles.css
├── script.js
└── README.md
```

## Usage

- Open the page.
- Press any key on your keyboard.
- The corresponding key lights up!

## Customization

- **Layout:** Edit `index.html` to change keyboard layout.
- **Styles:** Tweak `style.css` for different highlight colors or effects.
- **Logic:** Modify `app.js` for advanced behaviors (e.g., combos, mouse events).

## Contributing

PRs, issues, and suggestions are welcome!  
Feel free to fork and improve.

## License

MIT

---

**Made by [Abdulaziz-developer1](https://github.com/Abdulaziz-developer1)**
