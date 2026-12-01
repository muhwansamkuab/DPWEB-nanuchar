var list = document.getElementById("ft_list");
var newButton = document.getElementById("new");

function saveCookie() {
    var todos = [];
    for (var i = 0; i < list.children.length; i++) {
        todos.push(list.children[i].textContent);
    }
    var value = encodeURIComponent(JSON.stringify(todos));
    document.cookie = "todos=" + value + "; max-age=31536000; path=/";
}

function loadCookie() {
    var cookies = document.cookie.split("; ");
    for (var i = 0; i < cookies.length; i++) {
        if (cookies[i].indexOf("todos=") === 0) {
            var value = cookies[i].substring("todos=".length);
            try {
                return JSON.parse(decodeURIComponent(value));
            } catch (e) {
                return [];
            }
        }
    }
    return [];
}

function addTodo(text) {
    var item = document.createElement("div");
    item.textContent = text;
    item.addEventListener("click", function () {
        if (confirm("Do you want to remove this to-do?")) {
            list.removeChild(item);
            saveCookie();
        }
    });
    list.insertBefore(item, list.firstChild);
}

newButton.addEventListener("click", function () {
    var text = prompt("New TO DO:");
    if (text !== null && text.trim() !== "") {
        addTodo(text.trim());
        saveCookie();
    }
});

// load saved list: stored top-to-bottom, so add in reverse to keep order
var saved = loadCookie();
for (var i = saved.length - 1; i >= 0; i--) {
    addTodo(saved[i]);
}
