# Click-to-Place Circles

A simple, interactive web project that demonstrates fundamental client-side event handling and DOM manipulation in JavaScript. When a user clicks anywhere on the viewport, a green circle is dynamically generated and placed exactly at the mouse cursor's coordinates.

## Features

*   **Event Handling:** Uses the `addEventListener` method to capture clicks on the document body.
*   **Coordinate Capture:** Utilizes `MouseEvent` properties (`clientX` and `clientY`) to get precise mouse position data.
*   **DOM Manipulation:** Dynamically creates new `div` elements and appends them to the page.
*   **CSS Positioning:** Uses `position: absolute` and CSS `transform` to accurately center the circles on the clicked coordinates.

## Technologies Used

*   HTML5
*   CSS3
*   JavaScript (ES6+)

## How to Run the Project

1.  **Clone or Download:** Get the project files (or create the three files listed below in the same folder).
2.  **Open `index.html`:** Open the `index.html` file in your preferred web browser.
3.  **Interact:** Click anywhere on the page to watch new circles appear.
4.  **Inspect:** Open your browser's developer console (`F12`) to see the `clientX` and `clientY` coordinates logged for each click.

## Code Snippets

The core logic lies within the `script.js` file:

```javascript
document.body.addEventListener("click", (e) => {
    console.log(`ClientX: ${e.clientX}`);
    console.log(`ClientY: ${e.clientY}`);

    let circle = document.createElement("div");
    circle.className = 'circle';

    // Position the circle using the event coordinates and units
    circle.style.top = `${e.clientY}px`;
    circle.style.left = `${e.clientX}px`;
    
    document.body.appendChild(circle);
});
```

## 👨‍💻 Author

This project was created by **Waqar Ahmad **  
**GitHub Profile:** @Waqar-Ahmad76 

## 🤝 Contribution
Feel free to fork the repository, suggest improvements, or submit pull requests.