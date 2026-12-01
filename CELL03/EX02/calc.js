var form = document.getElementById("calc-form");

form.addEventListener("submit", function (event) {
    event.preventDefault();

    var leftText = document.getElementById("left").value;
    var rightText = document.getElementById("right").value;
    var op = document.getElementById("operator").value;

    // accept only non-negative integers (digits only)
    var isInteger = /^[0-9]+$/;
    if (!isInteger.test(leftText) || !isInteger.test(rightText)) {
        alert("Error :(");
        return;
    }

    var left = parseInt(leftText, 10);
    var right = parseInt(rightText, 10);
    var result;

    if ((op === "/" || op === "%") && right === 0) {
        alert("It's over 9000!");
        return;
    }

    if (op === "+") {
        result = left + right;
    } else if (op === "-") {
        result = left - right;
    } else if (op === "*") {
        result = left * right;
    } else if (op === "/") {
        result = left / right;
    } else if (op === "%") {
        result = left % right;
    }

    console.log(result);
    alert(result);
});

setInterval(function () {
    alert("Please, use me...");
}, 30000);
