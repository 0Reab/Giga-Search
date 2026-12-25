let creatingOffscreen;

function gigaSearch(query) {
  chrome.tabs.create({ url: 'https://www.google.com/search?udm=14&q=' + query });
  chrome.tabs.create({ url: 'https://duckduckgo.com/?kp=-1&kl=us-en&q=' + query });
  chrome.tabs.create({ url: 'https://search.brave.com/search?q=' + query });
}

async function ensureOffscreenDocument() {
  if (await chrome.offscreen.hasDocument()) {
    return;
  }

  if (!creatingOffscreen) {
    creatingOffscreen = chrome.offscreen.createDocument({
      url: "scripts/clipboard.html",
      reasons: ["CLIPBOARD"],
      justification: "Read clipboard when the user presses a keyboard shortcut"
    }).finally(() => {
      creatingOffscreen = null;
    });
  }

  await creatingOffscreen;
}

chrome.commands.onCommand.addListener(async (command) => {
  if (command !== "read-clipboard") return;

  try {
    await ensureOffscreenDocument();

    const response = await chrome.runtime.sendMessage({
      target: "offscreen",
      type: "READ_CLIPBOARD"
    });

    if (!response?.success) {
      console.error("Clipboard read failed:", response?.error);
      return;
    }

    console.log("Clipboard contents:", response.text);

    gigaSearch(response.text);

  } catch (error) {
    console.error("Error:", error);
  }
});