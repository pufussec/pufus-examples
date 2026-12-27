# Pufus examples

Small programs that use the [Pufus](https://pufus.win) API, and scripts that show what a hosted project can do. Each file works alone, so take the one you need.

## API

Node 20 or newer, nothing to install. Copy `config.example.json` to `config.json` and fill in your API key and project code. Git ignores that file.

| | |
|---|---|
| `node api/projects.mjs` | Lists your projects |
| `node api/issue-key.mjs 30d discord:3849102` | Creates a license key, with a duration and a note |
| `node api/reset-device.mjs lic_4091ab2e` | Lets a buyer use their key on a new device |
| `node api/obfuscate.mjs in.lua out.lua` | Protects one file, without a project |
| `node api/vpn.mjs 193.138.218.74` | Says if an address is a VPN, a proxy, Tor or a data center |

`obfuscate` and `vpn` work on the API, Pro and Max plans. The others need Pro or Max.

> Your API key belongs on a server or on your own computer. Never put it in a script that players run.

## Scripts

| | |
|---|---|
| [`luau/freemium.luau`](luau/freemium.luau) | One script with a free and a premium version |
| [`luau/hub.luau`](luau/hub.luau) | One loader that opens a different script for each game |
| [`fivem/server.lua`](fivem/server.lua) | Turns away VPN users when they join a FiveM server |

About `freemium.luau`: Pufus reads the `{{IF_PREMIUM}}` lines before it makes the build. Players without a key never receive the premium part, so there is nothing for them to unlock. In Roblox Studio those lines are plain comments, so both parts run while you test.

## More

- [Documentation](https://docs.pufus.win), with every endpoint, limit and error
- [deploy-action](https://github.com/pufussec/deploy-action), to publish from GitHub
- [Discord](https://discord.gg/ZnjkvEZH5u), if something here doesn't work

MIT license.
