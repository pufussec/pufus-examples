import { call } from "./client.mjs"


const { projects } = await call("GET", "/api/projects")

for (const p of projects) console.log(`${p.code}  ${p.name}  ${p.runs} runs`)
