# Desktop Bridge Sandbox

Preview a desktop-style dashboard in a browser using a simulated application bridge.

**HTML · JavaScript · Canvas**

## How it works

The interface draws a status view and exposes controls that exercise the mock integration. Inspect `fake-bridge.js` alongside the inline page logic to see which responses are simulated.

## Run locally

Run this command from the project folder, then open [index.html](http://127.0.0.1:8080/index.html).

```powershell
python -m http.server 8080 --bind 127.0.0.1
```

## What to check

Open the dashboard, check the bridge indicator and exercise the controls while watching the browser console.

## Scope and limitations

A ready indicator represents the fake bridge only. Do not attach privileged desktop actions without reviewing the message boundary.
