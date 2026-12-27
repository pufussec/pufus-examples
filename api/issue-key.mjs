import { args, call, conf } from "./client.mjs"


const [duration, note = ""] = args(1, "api/issue-key.mjs <duration> [note]")

const { licenses } = await call("POST", `/api/projects/${conf.project}/licenses`, { duration, note, count: 1 })

console.log(licenses[0].key)
