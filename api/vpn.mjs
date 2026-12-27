import { args, call } from "./client.mjs"


const [ip] = args(1, "api/vpn.mjs <ip>")

const { detected, type } = await call("GET", `/api/vpn/${encodeURIComponent(ip)}`)

console.log(detected ? type : "nothing found")
