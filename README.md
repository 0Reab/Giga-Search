# <img src="assets/images/logo512.png" alt="Extension Logo" width="100" height="100" style="vertical-align: middle; margin-left: 10px;"> Giga-Search Chromium Extension

## Purpose & Usage

This extension allows you to have local URL to an HTML file with JS which will perform a web search in multiple search engines in new tabs using a query from your clipboard.

The idea is to have a (Vivaldi) browser command chains use a keybind of your choice navigate to that URL.

URL example: `chrome-extension://<EXTENSION_ID>/scripts/clipboard.html`

## How to install

1. Clone or download this repository to your local machine.
2. Open your Chrome-based browser and navigate to `chrome://extensions`.
3. Enable "Developer mode" by toggling the switch in the top right corner.
4. Click on "Load unpacked" button that appears after enabling developer mode (take note of the extension ID string for step 7).
5. Select the directory containing the extension files (the same directory as the `manifest.json` file).
6. The extension should now appear in your browser's toolbar. If it doesn't, check whether it's hidden behind the browser's "puzzle" icon.
7. Setup the browser quick command chain with a keybind (see picture below).

<img src="assets/images/example_command_chain.png" alt="Extension Logo" style="vertical-align: middle; margin-left: 10px;">

## Note

This is the only method that I managed to get working for reading the clipboard which requires trusted context.

Which JS bookmarklets, non TLS links or file:/// URIs were not, ergo rendering the clipboard JS API unusable.

Additionaly this keeps things local and easy to toggle ON/OFF if need be, and there is no active listeners or service-workers, just plain ol'e JS.