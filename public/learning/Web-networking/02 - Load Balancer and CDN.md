# Load Balancer and CDN

*Phase 3 — Web and Backend Networking*

A single server may be sufficient for a prototype. When requests grow, we need to handle many users without making one machine the only point of failure. Load balancers and CDNs solve different parts of this problem.

## 1. What is a load balancer?

A **load balancer** distributes incoming connections or requests among multiple backend instances.

Suppose an Express API initially handles 100 concurrent users. Instead of buying one infinitely powerful machine, we can run several copies of the application.

```mermaid
flowchart TD
 U["Users"] --> L["Load balancer - public endpoint"]
 L --> A["API replica A"]
 L --> B["API replica B"]
 L --> C["API replica C"]
 A --> D["Shared database"]
 B --> D
 C --> D
```

A **replica** is another running instance of a service. **Horizontal scaling** adds instances; **vertical scaling** increases the resources of an existing instance.

### Request example

If six independent requests arrive and three equal-weight healthy backends are available, round-robin selection might produce:

| Request | Backend |
|---|---|
| 1 | A |
| 2 | B |
| 3 | C |
| 4 | A |
| 5 | B |
| 6 | C |

This is an example, not a guarantee of equal CPU usage or response time.

## 2. Load balancing algorithms

| Algorithm | How it selects | Example use |
|---|---|---|
| Round robin | Rotate among backends | Similar short requests |
| Weighted round robin | Give stronger replicas a larger share | Different instance sizes |
| Least connections | Prefer fewer active connections | Variable or long-lived connections |
| Least response time | Consider observed latency and load | Adaptive routing |
| Hash-based | Select by a stable key | Consistent affinity or cache placement |

### Health checks and failures

A load balancer can periodically check backend availability, for example by requesting `/health` or `/ready`. If C is unhealthy, it can stop sending new traffic to C until recovery.

```mermaid
flowchart LR
 U["Client"] --> L["Load balancer"]
 L --> A["Replica A - healthy"]
 L --> B["Replica B - healthy"]
 L -. "Excluded from new traffic" .-> C["Replica C - unhealthy"]
```

A health endpoint should represent meaningful readiness. A server that can respond to a ping but cannot serve real requests may not be ready. **Connection draining** lets existing work finish during shutdown, when supported.

## 3. Layer 4 vs Layer 7 load balancer

| Type | Observes | Can route by | Example |
|---|---|---|---|
| Layer 4 | IP, ports and transport connection | TCP/UDP endpoint | TCP database traffic |
| Layer 7 | Application protocol, usually HTTP | Host, path, headers, cookies | Web API and frontend |

Layer 7 routing typically requires access to the HTTP request, often via TLS termination. Layer 4 implementations can pass encrypted traffic onward without decoding HTTP. A long-lived connection, such as a WebSocket, normally remains on its selected backend until it closes.

## 4. Stateful vs stateless backend

A **stateless** API does not depend on private, in-memory session state belonging to a specific replica for each request. It can still use a shared database, cache, or durable session store.

Example: request 1 logs a user in on A; request 2 arrives at B. The user should still be recognized. Shared sessions or verifiable tokens can enable this.

**Sticky session (session affinity):** A policy that attempts to keep traffic from the same client on a selected backend. It can help legacy apps, but reduces routing flexibility and cannot ensure that in-memory state survives backend failure.

For Convox, a WebSocket connection is stateful while open. Multiple signaling replicas may use a shared room directory and a pub/sub adapter such as Redis to route messages between replicas. Media forwarding is a separate concern explained in [[08 - WebRTC Complete Guide]].

## 5. Can the load balancer itself fail?

Yes. One standalone load balancer can be a single point of failure. Production deployments often use redundant or managed endpoints. Scaling the web tier also does not automatically scale the database, queues, cache or external APIs.

A minimal Nginx HTTP load-balancing example:

```nginx
upstream api_pool {
    least_conn;
    server 127.0.0.1:3001;
    server 127.0.0.1:3002;
    server 127.0.0.1:3003;
}

server {
    listen 80;

    location / {
        proxy_pass http://api_pool;
    }
}
```

This is a local teaching example, not a complete production deployment. HTTPS, upstream health strategy, graceful shutdown, timeouts and security need separate configuration.

---

## 6. What is a CDN?

CDN = **Content Delivery Network**. A CDN operates distributed servers near users or network edges so that suitable content need not travel all the way to the origin on every request.

Imagine a website's origin is far from a user in Ahmedabad. An edge location may serve a cached image from a nearer network.

```mermaid
flowchart TD
 A["User in India"] --> E1["Nearby CDN edge"]
 B["User in Europe"] --> E2["CDN edge"]
 C["User in America"] --> E3["CDN edge"]
 E1 --> O["Origin server"]
 E2 --> O
 E3 --> O
```

**PoP (Point of Presence):** Location where a network operates infrastructure.  
**Edge:** Infrastructure placed closer to end users or their network access path.  
**Cache:** A stored copy of a response or resource, reused under defined rules.

The edge selected is influenced by DNS or network routing, health, capacity and policy; it is not guaranteed to be the geographically closest server.

## 7. Cache hit and cache miss

Suppose `https://assets.example.com/logo.png` is cacheable.

```mermaid
sequenceDiagram
 participant U as User
 participant E as CDN edge
 participant O as Origin
 U->>E: Request logo.png
 E->>O: Cache miss - fetch
 O-->>E: Image and caching policy
 E-->>U: Image
 U->>E: Request logo.png again
 E-->>U: Cache hit - cached copy
```

- **Hit:** A suitable cached response can be returned.
- **Miss:** The edge retrieves the resource from another cache layer or origin.
- **TTL:** Time during which an item can generally remain fresh under caching rules.
- **Cache key:** Identifies cached variants, often using hostname, path, query parameters and relevant headers.
- **Revalidation:** Checking with the origin whether a cached response is still up to date, for example using an ETag.
- **Invalidation/purge:** Explicitly marking stored copies stale or removing them.

For example, a versioned file `app.a6bc.js` can use a long cache lifetime because a new release generates a different URL.

```http
Cache-Control: public, max-age=31536000, immutable
```

For a personalized account response, use a policy appropriate for the data. A simple conservative example is:

```http
Cache-Control: private, no-store
```

Never allow a shared CDN cache to serve one user's private documents or account details to another. Signed URLs, authentication and cache-key configuration require careful design.

## 8. CDN vs cloud object storage

Cloud object storage (such as the R2 storage planned for ExamPrep AI) stores files. A CDN delivers suitable content efficiently to users.

```text
User -> CDN edge -> Object storage origin
```

Storage and CDN may come from one provider, but they remain distinct functions. Private study files should not become public merely to obtain better cache performance.

## 9. How DNS, CDN and load balancer work together

```mermaid
flowchart TD
 U["Browser"] --> D["DNS resolution"]
 D -. "Returns edge address" .-> U
 U --> C["CDN / edge reverse proxy"]
 C -->|"Cache hit"| U
 C -->|"Uncached API or asset"| L["Origin load balancer"]
 L --> A["Backend A"]
 L --> B["Backend B"]
 A --> DB["Database"]
 B --> DB
```

DNS helps the browser locate an endpoint. The CDN may answer cached requests; for dynamic traffic it may forward to an origin. The origin load balancer selects a backend.

A CDN may also provide DDoS mitigation, TLS termination, or a WAF, depending on its configuration. These are additional capabilities, not defining requirements.

## 10. Comparison

| Reverse proxy | Load balancer | CDN |
|---|---|---|
| Intermediary for servers | Distributes traffic | Distributed edge delivery |
| Can route requests | Selects healthy backends | Caches suitable content |
| Can be one host | Often redundant or managed | Multiple edge locations |
| Example: Nginx | Example: pool of API instances | Example: edge asset delivery |

## 11. Performance terms

- **Latency:** Time for data or a request to travel and be processed; lower is better for responsiveness.
- **RTT:** Round-trip time between endpoints.
- **Bandwidth:** Available data transfer capacity.
- **Throughput:** Actual transfer rate.
- **Cache hit ratio:** Fraction of relevant cache requests served from cache.
- **P95 latency:** 95% of measured requests finish within this value over the specified sample.

A CDN may reduce network and origin load. A load balancer may improve available capacity. Neither guarantees low latency if the origin or database is overloaded.

## Conclusion

Use a load balancer to distribute traffic across backend instances. Use a CDN to deliver cacheable resources at the edge and reduce unnecessary origin requests. For a small app, start simple and scale when you have evidence of a bottleneck.

### References

- [Nginx — HTTP load balancing](https://nginx.org/en/docs/http/load_balancing.html)
- [MDN — HTTP caching](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Caching)
