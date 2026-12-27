import { readFileSync, writeFileSync } from "node:fs"
import { args, call } from "./client.mjs"


const [from, to] = args(2, "api/obfuscate.mjs <input> <output>")

const { code, build_id } = await call("POST", "/api/obfuscate", { code: readFileSync(from, "utf8") })

writeFileSync(to, code)
console.log(`${to} is ready. Keep this ID if you may need to revoke it: ${build_id}`)
