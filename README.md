# FloatView: Picture-in-Picture Extension

FloatView is a lightweight Chromium browser extension that puts a playing video in a floating Picture-in-Picture (PiP) window. Keep watching while you switch tabs or work on another page.

## Features

- Start or close Picture-in-Picture from the extension popup.
- Toggle PiP with `Ctrl+Shift+Y` (or `Command+Shift+Y` on macOS).
- Optionally try to open PiP when you switch away from a page with **Auto PiP**.
- Automatically selects the largest visible video that is currently playing.
- Uses the browser's native Picture-in-Picture player.

## Install from source

1. Download or clone this repository.
2. Open your browser's extensions page (`chrome://extensions` in Chrome or `brave://extensions` in Brave).
3. Turn on **Developer mode**.
4. Select **Load unpacked** and choose the folder containing `manifest.json`.
5. Open a page with a playing video and select the FloatView extension.

FloatView is a Manifest V3 extension for Chromium-based desktop browsers. PiP availability depends on the browser and the website's video player. Some browser pages, protected video players, or sites that disable PiP may not work.

## Use the keyboard shortcut

Press `Ctrl+Shift+Y` on Windows or Linux, or `Command+Shift+Y` on macOS, to toggle Picture-in-Picture for the active tab. You can change the shortcut from the browser's extensions shortcut settings.

## Auto PiP

Turn on **Auto PiP** in the popup to let FloatView attempt Picture-in-Picture when you leave a page. Browsers can require a direct user action and may block this automatic attempt. When the page becomes visible again, FloatView attempts to close its PiP window.

## Permissions

| Permission | Why FloatView uses it |
| --- | --- |
| `storage` | Saves the Auto PiP preference on your device. |
| `tabs` | Finds the active tab and sends it the PiP toggle command. |
| Site access (`http://*/*`, `https://*/*`) | Detects playable video elements and handles PiP commands on web pages. |

## Project files

| File | Purpose |
| --- | --- |
| `manifest.json` | Extension metadata, permissions, shortcut, and content script setup. |
| `background.js` | Handles the keyboard shortcut. |
| `content.js` | Finds a playing video and controls native Picture-in-Picture. |
| `popup.html`, `popup.css`, `popup.js` | Extension popup and Auto PiP setting. |
| `icons/` | Extension icons and popup logo. |

## Development

There is no build step. After changing a file, open the extensions page and reload FloatView to try the update.

## GitHub repository details

Suggested repository description: **A lightweight Picture-in-Picture video extension for Chromium browsers.**

Suggested GitHub topics: `picture-in-picture`, `pip`, `browser-extension`, `chrome-extension`, `chromium`, `brave-browser`, `video-player`.

