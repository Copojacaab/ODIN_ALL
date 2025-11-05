
// your JavaScript file
const container = document.querySelector("#container");

const content = document.createElement("div");
content.classList.add("content");
content.textContent = "This is the glorious text-content!";

container.appendChild(content);

const redParagraph = document.createElement("p");
redParagraph.textContent = "Hey I'm red";
redParagraph.style.color = "red";

container.appendChild(redParagraph);

const blueH3 = document.createElement("h3");
blueH3.textContent = "I'm a blue h3";
blueH3.style.color = "blue"

container.appendChild(blueH3);

const innerDiv = document.createElement("div");
innerDiv.classList.add("secondDiv");
innerDiv.style["border-color"] = "black";
innerDiv.style["border-style"] = "solid";

const h1InInner = document.createElement("h1");
h1InInner.textContent = "I'm in a div";

innerDiv.appendChild(h1InInner);

const pInInner = document.createElement("p");
pInInner.textContent = "ME TOO!";

innerDiv.appendChild(pInInner);

container.appendChild(innerDiv);


const btn = document.querySelector("#btn");
btn.addEventListener("click", function(e) {
    btn.style.background = "blue";
});
