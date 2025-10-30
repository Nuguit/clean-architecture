import { health } from "./src/shared/health.js"

const result = health()
console.log(`Status: ${result.status}, TimeStamp: ${result.now}`)