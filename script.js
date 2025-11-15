// console.log("js loaded");
let body = document.querySelector("body");
// console.log(body)

window.addEventListener("click", (e) => {
    // console.log('in the function');
    console.log(e.clientX);
    console.log(e.clientY);

    let circle = document.createElement("div");
    circle.className = 'circle';

    circle.style.top = `${e.clientY}px`;
    circle.style.left = `${e.clientX}px`;
    body.appendChild(circle);
})