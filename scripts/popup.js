const container = document.getElementById("links");

const defaults = [
    "https://www.google.com/search?udm=14&q=",
    "https://duckduckgo.com/?kp=-1&q=",
    "https://search.brave.com/search?q="
];

function init() {
    let links = JSON.parse(localStorage.getItem("links") || "[]");

    if (!links.length) {
        links = defaults;
        localStorage.setItem("links", JSON.stringify(links));
    }

    links.forEach(link => {
        const input = document.createElement("input");
        input.value = link;
        container.appendChild(input);
    });

    const input = document.createElement("input");
    input.placeholder = "Add new link...";
    container.appendChild(input);
}

document.getElementById("save").onclick = () => {
    localStorage.setItem("links", JSON.stringify(
        [...container.querySelectorAll("input")]
            .map(input => input.value.trim())
            .filter(Boolean)
    ));
};

init();