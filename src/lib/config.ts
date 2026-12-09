/**
 * Backend URLs. If NEXT_PUBLIC_* are unset (the all-in-one Docker image) the app talks to the
 * origin that served it, where the bundled proxy forwards /api and /ws to the Go server.
 * Call these in the browser only (effects/handlers), never during render on the server.
 */
export const apiUrl = () => process.env.NEXT_PUBLIC_API_URL ?? window.location.origin;
export const wsUrl = () => process.env.NEXT_PUBLIC_WS_URL ?? window.location.origin.replace(/^http/, "ws");
