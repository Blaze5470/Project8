# Offline Notes PWA

A small Progressive Web Application demonstrating:
- A web app manifest for install metadata
- A service worker that caches app files for offline loading
- LocalStorage for saving notes in the browser
- Online/offline status display

## Run locally

Serve this folder from `localhost` (service workers do not work from a `file://` URL).

If Python is installed, open a terminal in this folder and run:

```bash
python -m http.server 8000
```

Then visit http://localhost:8000.

You can also use VS Code's Live Server extension.

## Test offline

1. Open the app while online and wait for the service worker to install.
2. Save a note.
3. In browser developer tools, enable Offline in the Network panel.
4. Refresh. The app should load from its cache and the note should remain.

## Files

- `index.html`: page structure
- `style.css`: styling
- `app.js`: notes, storage, status, and install prompt
- `sw.js`: offline resource caching
- `manifest.json`: PWA metadata
- `icon.svg`: application icon

Note: Install prompts and SVG icon support vary by browser and operating system.
