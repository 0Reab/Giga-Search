(async () => {
    try {
        const text = await navigator.clipboard.readText();

        if (text.trim()) {
        var query = encodeURIComponent(text.trim());

        const links = JSON.parse(localStorage.getItem("links") || "[]");

        links.forEach(link => {
            chrome.tabs.create({
                url: link + encodeURIComponent(query)
            });
        }); 
        }
    } catch (error) {
        console.error("Clipboard error:", error);
    }
    window.close();
})();