import { args, call, conf } from "./client.mjs"


const [id] = args(1, "api/reset-device.mjs <license id>")

await call("POST", `/api/projects/${conf.project}/licenses/${encodeURIComponent(id)}/reset-hwid`, {})

console.log("Done. The key binds to the next device that uses it.")
