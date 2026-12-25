# <img src="assets/images/logo512.png" alt="Extension Logo" width="100" height="100" style="vertical-align: middle; margin-left: 10px;"> Giga-Search Chromium Extension

## Purpose & Usage

This extension allows you to have local URL to an HTML file with JS which will perform a web search in multiple search engines in new tabs using a query from your clipboard.

The idea is to have a (Vivaldi) browser command chains use a keybind of your choice to navigate to that URL.

URL example: `chrome-extension://<EXTENSION_ID>/scripts/clipboard.html`

## How to install

1. Clone or `download` this repository to your local machine.
2. Open your Chromium browser and navigate to `chrome://extensions`.
3. Enable `Developer mode` by toggling the switch in the top right corner.
4. Click on `Load unpacked` button that appears after enabling developer mode.
5. Select the directory containing the extension files (the same directory as the `manifest.json` file).
6. Take a note of the extensions `id string`.
7. Setup the browser `command chain`, with a keybind ideally (see picture below).

<img src="assets/images/example_command_chain.png" alt="Extension Logo" style="vertical-align: middle; margin-left: 10px;">

## How to use

After you've installed the extension and set up the command chain:
- `Copy` text for the search query.
- Hit the `keybind` you've set up.
- Profit.

## Note

This is the only method that I managed to get working for reading the clipboard which requires trusted context.

Which JS bookmarklets, non `TLS` links, `file:///` URIs were not, ergo rendering the clipboard JS API unusable.

Additionaly this keeps things local and easy to toggle ON/OFF if need be, and there is no active listeners or service-workers, just plain ol'e JS.

## Updates

Script is currently hardcoded with the following search engines:
- Google
- Duckduckgo
- Brave

Following updates will include customization of search engines base URLs.
But it's up to the user to adjust the `command chain -> select previous tab`, since that is outside the scope of this extension.