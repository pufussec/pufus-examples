# FiveM VPN check

Copy this folder to your resources, add a `config.json` with `{ "key": "YOUR_API_KEY" }` next to `server.lua`, and start the resource.

The key stays on the server: `config.json` isn't in the `files` of `fxmanifest.lua`, so players never download it. Keep it that way.

If the check fails, the player gets in. That is on purpose, since a short outage shouldn't close your server. Detection also makes mistakes, so use it as a filter and not as a reason to ban.
