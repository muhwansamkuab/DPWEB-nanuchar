var button = document.getElementById("btn");

button.addEventListener("click", function () {
    var r = Math.floor(Math.random() * 256);
    var g = Math.floor(Math.random() * 256);
    var b = Math.floor(Math.random() * 256);
    document.body.style.backgroundColor = "rgb(" + r + ", " + g + ", " + b + ")";
});
