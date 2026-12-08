# Web Project

A collection of small, dependency-free web exercises built with HTML, CSS, and vanilla JavaScript. The project includes a short story page, an interactive text formatter, and a simple shift-cipher tool.

## Included pages

### Story page

`index.html` presents **Tale of Two Coins**, an illustrated short story inspired by the prisoner's dilemma.

### Fancify My Text

`fancifymytext.html` provides a text area with controls that can:

- Increase the text size.
- Apply or remove bold, blue, underlined styling.
- Convert text to uppercase and add `-Moo` before sentence-ending periods.

Its behavior is implemented in `fancifymytext.js`.

### Encrypt-It

`encrypt-it.html` provides a simple message encoder. It converts input to lowercase and shifts each English letter forward by one position (`a` becomes `b`, and `z` wraps to `a`) while preserving non-letter characters.

The page uses `encrypt-it.js` for its behavior and `encrypt-style.css` for its dark, animated interface.

## Run locally

No installation or build step is required. Clone or download the repository, then open any HTML file in a modern web browser.

For a local development server, run the following command from the project directory:

```powershell
python -m http.server 8000
```

Then visit:

- `http://localhost:8000/` for the story page.
- `http://localhost:8000/fancifymytext.html` for the text formatter.
- `http://localhost:8000/encrypt-it.html` for the cipher tool.

Stop the server with `Ctrl+C`.

> The Encrypt-It page imports Google Fonts, so its intended typography requires an internet connection. Its core functionality works without one.

## Project structure

```text
.
|-- index.html              # Illustrated story page
|-- Illustration.jpg        # Story illustration
|-- fancifymytext.html      # Text formatter interface
|-- fancifymytext.js        # Text formatter behavior
|-- encrypt-it.html         # Shift-cipher interface
|-- encrypt-it.js           # Shift-cipher behavior
|-- encrypt-style.css       # Cipher page styles and animation
`-- README.md               # Project documentation
```

## Technologies

- HTML5
- CSS3
- Vanilla JavaScript

## Notes

- The pages are standalone exercises and do not share navigation or a common stylesheet.
- There is currently no automated test suite.
- The cipher is an educational encoding example, not secure encryption and should not be used to protect sensitive information.
