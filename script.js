document.getElementById("changeTextBtn").addEventListener("click", function () {
  document.getElementById("text").innerHTML = "JavaScript successfully changed this text!";
});

document.getElementById("themeBtn").addEventListener("click", function () {
  document.body.classList.toggle("dark-mode");
});
