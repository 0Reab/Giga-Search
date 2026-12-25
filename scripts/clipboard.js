(async () => {
    try {
        const text = await navigator.clipboard.readText();

        if (text.trim()) {
        var query = encodeURIComponent(text.trim());

        chrome.tabs.create({url: "https://www.google.com/search?udm=14&q=" + query});
        chrome.tabs.create({url: "https://duckduckgo.com/?kp=-1&q=" + query});
        chrome.tabs.create({url: "https://search.brave.com/search?q=" + query});
        }
    } catch (error) {
        console.error("Clipboard error:", error);
    }
    window.close();
})();