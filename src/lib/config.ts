/**
 * Backend URLs. If NEXT_PUBLIC_* are unset (the all-in-one Docker image) the app talks to the
 * origin that served it, where the bundled proxy forwards /api and /ws to the Go server.
 * TEMP TEST: the fallback is hardcoded to the EC2 backend (the LAN Docker image no longer uses same-origin until reverted).
 * Call these in the browser only (effects/handlers), never during render on the server.
 */
export const apiUrl = () => process.env.NEXT_PUBLIC_API_URL ?? "https://quiz-backend.bayos.shop";
export const wsUrl = () => process.env.NEXT_PUBLIC_WS_URL ?? "wss://quiz-backend.bayos.shop";
