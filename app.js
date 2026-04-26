document.addEventListener("DOMContentLoaded", () => {

  console.log("JS RUNNING ✅");

  const btn = document.createElement("button");

  btn.innerText = "GITHUB BUTTON TEST";
  btn.style.position = "fixed";
  btn.style.top = "100px";
  btn.style.left = "20px";
  btn.style.padding = "20px";
  btn.style.background = "red";
  btn.style.color = "white";
  btn.style.fontSize = "18px";
  btn.style.zIndex = "9999";

  document.body.appendChild(btn);

});