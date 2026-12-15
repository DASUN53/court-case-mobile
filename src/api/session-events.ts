type Handler = () => void;

let unauthorizedHandler: Handler | null = null;

/** AuthContext registers a handler that clears the local session when the API says 401. */
export function setUnauthorizedHandler(handler: Handler | null) {
    unauthorizedHandler = handler;
}

export function notifyUnauthorized() {
    unauthorizedHandler?.();
}
