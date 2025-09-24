function sayHello() {
  document.querySelector("h3").textContent =
    "Hej " + document.querySelector("#name").value;
}
document.querySelector("button").addEventListener("click", sayHello);
