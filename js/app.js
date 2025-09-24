function sayHello() {
  document.querySelector("h3").textContent =
    "Hej " +
    document.querySelector("#name").value +
    " " +
    document.querySelector("#lastname").value +
    " " +
    document.querySelector("#alder").value +
    " år gammel";
}
document.querySelector("button").addEventListener("click", sayHello);
