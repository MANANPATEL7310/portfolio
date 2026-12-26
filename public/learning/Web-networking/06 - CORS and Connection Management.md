# CORS and Connection Management

*Phase 3 — Web and Backend Networking*

When deploying a React frontend and an Express API separately, it is common to encounter CORS errors. It is also important to understand how connections are reused and how long-running communication behaves.

## 1. What is an origin?

The **origin** of a web resource is commonly determined by three properties: scheme, hostname and port.

```text
https://app.example.com:443
  |           |           |
scheme       host         port
```

| URL A | URL B | Same origin? |
|---|---|---|
| http://localhost:5173 | http://localhost:3000 | No |
| https://app.example.com | https://api.example.com | No |
| https://example.com/a | https://example.com/b | Yes |
| http://example.com | https://example.com | No |

The path does not change the origin. An omitted default port is equivalent to its explicit default.

**Same-site** is a different concept used in cookie policy; subdomains may be same-site but still cross-origin. Do not confuse the two.

## 2. Same-origin policy

Web browsers restrict a script's ability to read data from a different origin. Otherwise, a malicious webpage could attempt to read responses from another site where the victim has an authenticated session.

For example:

```text
Page: https://app.example.com
API:  https://api.example.com
```

The browser needs confirmation that the API permits the frontend to read the response.

## 3. CORS — Cross-Origin Resource Sharing

CORS is an HTTP header-based mechanism that lets a server specify which browser origins may access a response, subject to the browser's enforcement.

```mermaid
sequenceDiagram
 participant B as Browser
 participant A as API
 B->>A: GET /profile with Origin
 A-->>B: Response plus Access-Control-Allow-Origin
 Note over B: Browser checks the response headers
```

Example API response header:

```http
Access-Control-Allow-Origin: https://app.example.com
Vary: Origin
```

If the browser's requesting origin matches the allowed origin, the response can be exposed to the script subject to other applicable conditions.

### Important: CORS is not a general network firewall

CORS is enforced by browser networking APIs. A backend-to-backend request, curl or Postman generally does not apply browser CORS restrictions. An API must still authenticate and authorize requests.

A CORS error does not necessarily mean the request never reached the server. Some cross-origin requests are sent and their responses are blocked from script access. Other requests are preceded by a preflight, which can stop the actual request.

## 4. Preflight requests

Certain requests, such as a JSON POST with a custom authorization header, cause the browser to send an OPTIONS request first.

```mermaid
sequenceDiagram
 participant F as React frontend
 participant B as API
 F->>B: OPTIONS /documents
 Note over F,B: Origin, requested method and headers
 B-->>F: Allowed origin, methods, headers
 F->>B: POST /documents
 B-->>F: Response plus CORS headers
```

Example preflight request:

```http
OPTIONS /documents HTTP/1.1
Origin: https://app.example.com
Access-Control-Request-Method: POST
Access-Control-Request-Headers: content-type,authorization
```

Example response:

```http
HTTP/1.1 204 No Content
Access-Control-Allow-Origin: https://app.example.com
Access-Control-Allow-Methods: GET, POST, OPTIONS
Access-Control-Allow-Headers: Content-Type, Authorization
Access-Control-Max-Age: 600
Vary: Origin
```

The actual response must also contain appropriate CORS headers.

Some requests using safelisted methods and headers (for example a basic GET) do not require a preflight. Browsers still check whether scripts may read the cross-origin response.

## 5. Cookie authentication and CORS

Suppose my frontend uses an API that sets an HttpOnly session cookie. To include cross-origin credentials when permitted:

```javascript
const response = await fetch("https://api.example.com/profile", {
  credentials: "include",
});
```

Server response needs a matching explicit origin and credential permission:

```http
Access-Control-Allow-Origin: https://app.example.com
Access-Control-Allow-Credentials: true
Vary: Origin
```

The wildcard Access-Control-Allow-Origin: * cannot be used with credentialed browser requests.

Cookies have separate rules such as Secure, HttpOnly, domain, path, SameSite and browser third-party cookie restrictions. If the frontend and backend are genuinely cross-site, SameSite=None with Secure is commonly required for cross-site cookies, but browser restrictions can still prevent them. Cross-site cookies should be a considered design, not a default.

**CSRF:** Cross-Site Request Forgery is a risk where another site triggers an unwanted action using a victim's authenticated browser. CORS is not a substitute for CSRF protection. Cookie-based applications may need CSRF tokens, origin validation and appropriate cookie settings. XSS is another distinct threat.

## 6. Express configuration example

```javascript
const cors = require("cors");

const origins = new Set([
  "http://localhost:5173",
  "https://app.example.com"
]);

app.use(cors({
  origin(origin, callback) {
    // Browser origins must match the allowlist.
    // Requests with no Origin can continue without CORS headers;
    // normal API authentication is still required.
    callback(null, origin ? origins.has(origin) : false);
  },
  credentials: true,
  methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization", "X-CSRF-Token"]
}));
```

This example assumes Express and its cors package. Adjust allowed methods, headers and origins to the exact routes. An Origin absent from a request is not proof of a trusted caller.

In a same-origin deployment, a reverse proxy can expose both the frontend and API under the same hostname and scheme:

```text
https://app.example.com/       -> Frontend
https://app.example.com/api/   -> Backend
```

Browser same-origin requests no longer need cross-origin permission; authentication and other policies still apply.

### How to debug

1. Inspect the request URL, method and Origin in Developer Tools.
2. Check whether an OPTIONS request failed.
3. Confirm API response headers on both success and error responses.
4. Check credentials, cookie attributes and HTTPS.
5. Check reverse proxy and redirects.
6. Fix the server policy; do not disable browser protections or use no-cors expecting a readable response.

WebSocket handshakes use their own origin and authentication checks rather than the normal fetch CORS preflight mechanism. Socket.IO's HTTP polling transport can be subject to CORS.

---

## 7. What is connection management?

A request is not necessarily a new network connection. The OS, HTTP client, browser and reverse proxy may reuse connections to avoid repeated setup cost.

### Without reuse

```text
Request A -> TCP handshake -> TLS handshake -> HTTP -> close
Request B -> TCP handshake -> TLS handshake -> HTTP -> close
```

### With reuse

```text
TCP + TLS setup
  |
  +-- Request A / Response A
  +-- Request B / Response B
  +-- Request C / Response C
```

HTTP/1.1 uses persistent connections by default under normal conditions. HTTP/2 and HTTP/3 can multiplex several streams on one connection. Connection reuse is not the same as reusing a login session.

## 8. Keep-alive: three meanings

| Term | Purpose |
|---|---|
| HTTP persistent connection | Reuse one transport connection for multiple exchanges |
| TCP keepalive | Optional OS-level probes to detect some dead idle peers |
| Application heartbeat | Detect responsiveness or keep a long-lived channel active |

These are separate mechanisms. HTTP/2 and HTTP/3 govern connection persistence through their own framing rules rather than HTTP/1.1's Connection header. Never assume an idle connection will remain open forever.

## 9. Connection pooling

A **connection pool** manages a bounded set of reusable connections to a remote service.

Example: a Node.js application processes 100 API requests that need PostgreSQL queries. It should not necessarily create 100 new database connections for every batch. Instead use a pool with a configured capacity.

```mermaid
flowchart TD
 R1["Request A"] --> P["Application connection pool"]
 R2["Request B"] --> P
 R3["Request C"] --> P
 P --> C1["DB connection 1"]
 P --> C2["DB connection 2"]
 C1 --> D["Database"]
 C2 --> D
```

The pool lends a connection when available, queues or rejects requests when capacity is exhausted, and releases connections for reuse. Transactions often need to hold the same checked-out connection until commit or rollback.

A useful sizing decision depends on database limits, number of app replicas and workload. Ten replicas each with a 20-connection pool could request up to 200 database connections; plan global capacity rather than only local settings.

## 10. Timeouts, retries and backoff

| Timeout | Meaning |
|---|---|
| Connection | Maximum wait to establish connection |
| Read/response | Maximum wait for response progress or result, depending on client |
| Idle | How long an unused connection is retained |
| Overall deadline | Maximum time for the entire operation |

A retry may be appropriate for temporary failures. Exponential backoff with jitter reduces synchronized retry storms. Retry only operations whose repeated effects are understood. For state-changing operations such as payment or creating jobs, use an idempotency mechanism or reconcile the previous result rather than blindly retrying.

**Circuit breaker:** Stops repeated calls to an unhealthy dependency temporarily, allowing recovery.  
**Backpressure:** Slows or limits production of work when the consumer cannot keep up.  
**Rate limit:** Restricts operation frequency according to configured policy.

## 11. Practical architecture

```mermaid
flowchart LR
 B["Browser"] -->|"Reused HTTPS connection"| E["Reverse proxy"]
 E -->|"Upstream connection pool"| A["Backend"]
 A -->|"DB pool"| D["Database"]
 A -->|"HTTP client pool"| M["Model API"]
```

Each hop manages its own connection lifetime. A client can remain connected to the proxy while the proxy pools separate connections to upstreams.

For long-lived WebSockets and SSE, coordinate proxy idle timeouts, heartbeat frequency, connection counts, graceful shutdown, reconnect and message recovery.

## Conclusion

CORS tells browsers which cross-origin responses scripts may access. Connection management controls how transport resources are created, reused, timed out and recovered. Both affect reliability of production applications, but neither replaces application-level security.

### References

- [MDN — CORS](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CORS)
- [MDN — HTTP overview](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Overview)
- [MDN — HTTP evolution](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Evolution_of_HTTP)
