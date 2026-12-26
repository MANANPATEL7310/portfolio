# Forward Proxy and Reverse Proxy

*Phase 3 — Web and Backend Networking*

This note builds on [[How the Internet Works - Complete Networking Guide]]. We already know how a packet moves from a client through a router and ISP. Now we consider what happens when an additional server deliberately sits between the client and the destination.

## 1. What is a proxy?

A **proxy** is an intermediary that receives communication on behalf of another system. Depending on its type, it may forward requests, create a separate connection, cache results, apply security rules, or modify HTTP headers.

Without a proxy:

```text
Browser ──────────────── Website
```

With a typical application proxy:

```text
Browser ─── Proxy ─── Website
        connection A  connection B
```

The proxy is not merely another router. A router forwards packets based mainly on destination IP. An HTTP proxy understands requests and responses and may terminate one connection and create another. Not all proxies operate at HTTP level; SOCKS and TCP proxies are examples of lower-level intermediaries.

## 2. Forward proxy

A forward proxy acts on behalf of the **client**.

Imagine a college wants students' web requests to pass through a managed Internet access service.

```mermaid
flowchart LR
 A["Student laptop"] --> P["Forward proxy"]
 B["Student phone"] --> P
 P --> W["External website"]
 P --> X["Other website"]
```

### What happens when a student opens a website?

1. The browser is configured to send the request through the forward proxy.
2. The proxy checks the institution's network policy.
3. If permitted, the proxy contacts the external service or opens a tunnel to it.
4. The response travels back through the proxy to the browser.

For a conventional HTTP forward proxy, an unencrypted HTTP request can carry its complete destination URL. For HTTPS, a browser commonly uses the HTTP `CONNECT` method to request a tunnel to the website's host and port. TLS still runs between the browser and the website, unless a specifically configured and trusted interception system terminates it.

```text
Client -- CONNECT example.com:443 --> Forward proxy
Client <-- Tunnel established ------- Forward proxy
Client ===== TLS-protected HTTPS tunnel ===== Website
```

### Why use a forward proxy?

- Enforce approved network access policies.
- Centralize outbound traffic management.
- Cache suitable resources or reduce redundant traffic.
- Separate client network connectivity from the external service.

The destination commonly sees the proxy's outgoing IP as the network source. That does not mean the person is anonymous: authentication, cookies, and logging may still identify a session.

## 3. Reverse proxy

A reverse proxy acts on behalf of the **server**. The browser connects to a public-facing address, but an intermediary accepts the request and forwards it to the appropriate backend.

Suppose my application has a React frontend and Node.js API. I deploy the API on a private service at `10.0.1.20:3000`.

```mermaid
flowchart TD
 C["Browser"] -->|"HTTPS api.example.com:443"| P["Reverse proxy"]
 P -->|"HTTP or HTTPS upstream"| B["Node.js API - 10.0.1.20:3000"]
 B --> D["Private database"]
```

**Upstream:** The backend service the proxy contacts.  
**Downstream:** The client-facing side of the proxy.  
**Origin server:** The service responsible for generating the original content.

### Request flow

1. The browser resolves `api.example.com` using DNS.
2. It connects to the reverse proxy, usually using HTTPS.
3. The proxy may terminate TLS, validate the request, limit traffic and select the upstream.
4. It forwards the request to the backend.
5. The backend processes the request and returns a response.
6. The reverse proxy sends the response to the browser.

The browser does not need to know the private IP or port of the backend.

### Path-based routing example

One public hostname can expose several services.

| Public path | Internal target |
|---|---|
| `example.com/` | Frontend |
| `example.com/api/` | Node.js API |
| `example.com/files/` | File service |
| `example.com/ws` | WebSocket service |

This also allows frontend and API requests to share one browser origin if they are exposed with the same scheme, hostname and port.

### Why use a reverse proxy?

- Centralize HTTPS certificates and TLS termination.
- Expose one public endpoint instead of each internal service.
- Route requests by hostname or path.
- Distribute traffic across replicas.
- Apply rate limits, authentication checks or request size limits.
- Cache suitable responses and compress content where appropriate.

**TLS termination** means the proxy completes the client's encrypted TLS connection. The next hop may use a separate encrypted connection; it is not automatically protected just because the inbound request was HTTPS.

## 4. Practical configuration — Nginx

Nginx is a web server that can also act as a reverse proxy. This is a minimal illustrative HTTP-only local deployment, not a production configuration.

```nginx
server {
    listen 80;
    server_name app.example.com;

    location /api/ {
        proxy_pass http://127.0.0.1:3000;
        proxy_set_header Host $host;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

Here, the proxy preserves the request path and sends it to a backend on the same machine. A production deployment needs a valid certificate, HTTPS, timeouts, controlled upstream access, and suitable limits.

### How does the API know the original client IP?

The backend's direct TCP peer may be the proxy. Headers such as `Forwarded` or `X-Forwarded-For` can convey client connection metadata.

Do not blindly trust client-supplied forwarding headers. Configure the application to trust only known proxy hops, and define how the public edge strips or replaces untrusted values. Such headers are not proof of identity.

## 5. Forward vs reverse proxy

| Question | Forward proxy | Reverse proxy |
|---|---|---|
| Represents | Client | Backend server |
| Who configures it? | Client, network administrator | Service operator |
| Destination | One of many external services | One or more upstreams |
| Common use | Managed Internet access | Production web hosting |
| Who sees it directly? | Client | Client connecting to public server endpoint |
| Example | Organization's outbound HTTP proxy | Nginx before Node.js |

## 6. Proxy vs VPN vs NAT vs firewall

| Component | Main responsibility |
|---|---|
| Router | Forward IP packets |
| NAT | Rewrite addresses or ports |
| Firewall | Allow or deny traffic according to policy |
| Forward proxy | Intermediate communication for clients |
| Reverse proxy | Intermediate communication for services |
| VPN | Establish a logical private network, usually with an encrypted tunnel |
| Load balancer | Select a backend instance |
| CDN | Deliver content from distributed edge infrastructure |

A proxy is not automatically encrypted, and a VPN is not a substitute for HTTPS. A reverse proxy may also implement load balancing, but a load balancer can operate without understanding HTTP.

## 7. Real-world project connection

For a project like GlobeTrotter or ExamPrep AI, an edge or reverse proxy could receive public requests and send them to the correct backend. Application authorization remains essential: placing a service behind a proxy does not automatically secure every API endpoint.

## Conclusion

Forward proxies represent clients. Reverse proxies represent servers. Both introduce an intermediary, but their purpose and the direction in which they provide service are different.

Next: [[02 - Load Balancer and CDN]].

### References

- [MDN — Proxy servers and tunneling](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Proxy_servers_and_tunneling)
- [Nginx — HTTP proxy module](https://nginx.org/en/docs/http/ngx_http_proxy_module.html)
