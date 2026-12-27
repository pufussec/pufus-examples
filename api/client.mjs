import { readFileSync } from "node:fs"


const read = () => {
  try {
    return JSON.parse(readFileSync(new URL("../config.json", import.meta.url), "utf8"))
  } catch {
    console.error("config.json is missing or is not valid. Start from config.example.json.")
    process.exit(1)
  }
}


export const conf = read()


export const call = async (method, path, body) => {
  const res = await fetch(`https://api.pufus.win${path}`, {
    method,
    headers: { Authorization: `Bearer ${conf.key}`, "Content-Type": "application/json" },
    body: body && JSON.stringify(body),
    signal: AbortSignal.timeout(120000)
  })
  const data = await res.json().catch(() => ({}))

  if (res.status === 429) {
    console.error(`Limit reached. Try again in ${data.retry_after ?? 60} seconds.`)
    process.exit(1)
  }
  if (!res.ok || !data.ok) {
    console.error(`${res.status}: ${data.msg ?? "no message"}`)
    process.exit(1)
  }
  return data
}


export const args = (min, usage) => {
  const list = process.argv.slice(2)

  if (list.length < min) {
    console.error(`usage: node ${usage}`)
    process.exit(1)
  }
  return list
}
