var balloon = document.getElementById("balloon");
var colors = ["red", "green", "blue"];
var colorIndex = 0;
var size = 200;

function update() {
    balloon.style.width = size + "px";
    balloon.style.height = size + "px";
    balloon.style.backgroundColor = colors[colorIndex];
}

balloon.addEventListener("click", function () {
    size += 10;
    colorIndex = (colorIndex + 1) % colors.length;
    if (size > 420) {
        size = 200;
        colorIndex = 0;
    }
    update();
});

balloon.addEventListener("mouseleave", function () {
    if (size > 200) {
        size -= 5;
    }
    colorIndex = (colorIndex + colors.length - 1) % colors.length;
    update();
});
