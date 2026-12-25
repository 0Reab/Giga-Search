chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (
    message.target !== "offscreen" ||
    message.type !== "READ_CLIPBOARD"
  ) {
    return;
  }

  try {
    const textarea = document.createElement("textarea");

    textarea.style.position = "fixed";
    textarea.style.left = "-9999px";

    document.body.appendChild(textarea);

    textarea.focus();

    const success = document.execCommand("paste");
    const text = textarea.value;

    textarea.remove();

    sendResponse({
      success,
      text
    });

  } catch (error) {
    sendResponse({
      success: false,
      error: error.message
    });
  }

  return true;
});