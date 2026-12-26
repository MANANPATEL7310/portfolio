# HTTP Versions and DNS Records

*Phase 3 — Web and Backend Networking*

DNS helps a client locate a service. HTTP defines how a client and a server exchange application messages after connectivity has been established. These are separate protocols, even though both are involved when loading a website.

## 1. The complete starting example

Suppose a user opens `https://api.example.com:443/v1/users?limit=10`.

| Component | Example | Meaning |
|---|---|---|
| Scheme | https | HTTP communication protected using TLS |
| Hostname | api.example.com | Name of the service |
| Port | 443 | Default HTTPS service port |
| Path | /v1/users | Resource or logical route |
| Query | limit=10 | Request parameters |

```mermaid
flowchart TD
 A["Browser has URL"] --> B["DNS resolution"]
 B --> C["Choose IP and connect"]
 C --> D["Establish secure transport"]
 D --> E["HTTP request"]
 E --> F["Backend processes request"]
 F --> G["HTTP response"]
```

DNS does not return the API response. It provides records used to locate or describe services.

## 2. HTTP — Hypertext Transfer Protocol

HTTP is a protocol for exchanging requests and responses between clients and servers. HTTP semantics define methods, status codes, headers and other message properties. HTTP messages carry representations such as JSON, HTML or binary files.

Example HTTP/1.1 request (shown readable before TLS encryption):

```http
GET /v1/users?limit=10 HTTP/1.1
Host: api.example.com
Accept: application/json
```

Example response:

```http
HTTP/1.1 200 OK
Content-Type: application/json
Content-Length: 25

[{"id":1,"name":"Manan"}]
```

The example body is 25 bytes (ASCII, with no trailing line break). In practice a framework generates appropriate framing.

### Common methods

| Method | Typical purpose | Safe? | Idempotent by semantics? |
|---|---|---|---|
| GET | Retrieve a representation | Yes | Yes |
| HEAD | Retrieve response metadata without body | Yes | Yes |
| POST | Submit data or create an operation/resource | No | Not guaranteed |
| PUT | Replace or create a resource at a known URI | No | Yes |
| PATCH | Apply a partial change | No | Not guaranteed |
| DELETE | Request deletion | No | Yes |
| OPTIONS | Discover communication options | Yes | Yes |

**Safe** means the client is not requesting a state-changing action. **Idempotent** means repeating the same request has the same intended effect, not necessarily the same status or body. A payment POST can be made safely retryable using an application-level idempotency key.

### Status codes

- 2xx: Success (200 OK, 201 Created, 204 No Content).
- 3xx: Redirection or cache validation (301, 302, 304).
- 4xx: Client-side request problem or policy decision (400, 401, 403, 404, 409, 429).
- 5xx: Server or upstream failure (500, 502, 503, 504).

401 concerns missing or invalid authentication; 403 concerns refusal to fulfill the request. 502 indicates an invalid upstream response at a gateway; 504 indicates a gateway waited too long for an upstream. Exact application behavior can vary.

## 3. HTTP/1.0 — Basic request/response

Early HTTP typically opened a new TCP connection for each resource. Fetching HTML, CSS and an image could require separate connection setup.

```mermaid
sequenceDiagram
 participant B as Browser
 participant S as Server
 B->>S: Open TCP
 B->>S: GET HTML
 S-->>B: HTML and close
 B->>S: Open TCP
 B->>S: GET CSS
 S-->>B: CSS and close
```

Connection setup consumes time. HTTP/1.0 supported optional keep-alive mechanisms, but persistence was not its normal default.

## 4. HTTP/1.1 — Persistent connections

HTTP/1.1 normally keeps connections open for reuse, rather than creating a new connection for every request.

```text
One TCP/TLS connection:
GET HTML -> Response
GET CSS  -> Response
GET JS   -> Response
```

HTTP/1.1 added better framing and host-based virtual hosting. Its pipelining can allow several requests to be sent before earlier responses arrive, but responses must remain in order on that connection; browsers commonly use multiple connections instead of HTTP/1.1 pipelining.

**Head-of-line blocking:** Earlier work prevents later work from being delivered even if later work could otherwise complete.

## 5. HTTP/2 — Multiplexing

HTTP/2 retains familiar HTTP methods, headers and semantics but encodes messages in binary frames organized into independent streams within a connection.

```text
One TCP/TLS connection:
[stream 1: HTML][stream 3: CSS][stream 5: JS]
[stream 3: CSS response][stream 1: HTML response]...
```

Streams can be interleaved, so the application does not have to wait for one full response before another starts. HTTP/2 compresses headers using HPACK.

However, HTTP/2 generally uses TCP. When a TCP segment is lost, TCP's ordered byte stream may delay all HTTP/2 streams on that connection until the missing bytes are recovered.

## 6. HTTP/3 — QUIC over UDP

HTTP/3 carries HTTP over QUIC. QUIC is a secure transport protocol implemented over UDP; it provides reliable streams, congestion control and loss recovery. TLS 1.3 is integrated into QUIC.

```text
HTTP/1.1 and HTTP/2 over HTTPS:
HTTP -> TLS -> TCP -> IP

HTTP/3:
HTTP/3 -> QUIC (integrated TLS security) -> UDP -> IP
```

QUIC stream ordering is independent across different streams, reducing the TCP-wide head-of-line blocking problem. Congestion and packet loss can still affect throughput. QUIC also supports connection migration in appropriate configurations, for example through a network change.

HTTP/3 is not inherently unreliable because it uses UDP. QUIC implements reliability at its own layer.

### Comparison

| Property | HTTP/1.1 | HTTP/2 | HTTP/3 |
|---|---|---|---|
| Common transport | TCP | TCP | QUIC over UDP |
| Connection reuse | Yes | Yes | Yes |
| Message format | Text-oriented headers | Binary framing | QUIC streams and HTTP/3 frames |
| Concurrent streams | Not independently multiplexed | Yes | Yes |
| Header compression | No standard equivalent of HPACK | HPACK | QPACK |
| Transport-level cross-stream blocking | TCP-level | TCP-level | Reduced by independent QUIC streams |

The browser and server negotiate compatible protocols. For TLS over TCP, ALPN can select HTTP/2 or HTTP/1.1. HTTP/3 can be discovered through mechanisms such as Alt-Svc or HTTPS DNS records. A connection can fall back to another supported HTTP version when needed.

The HTTP version does not determine whether an API is REST or GraphQL; it determines how HTTP messages are transported.

---

## 7. DNS resolution in more detail

DNS = Domain Name System. It is a distributed naming database. A recursive resolver handles a client's query and consults cached data or the DNS hierarchy.

```mermaid
sequenceDiagram
 participant C as Client
 participant R as Recursive resolver
 participant Root as Root DNS
 participant T as TLD server
 participant A as Authoritative server
 C->>R: A or AAAA for api.example.com
 R->>Root: Find .com delegation
 Root-->>R: .com name servers
 R->>T: Find example.com delegation
 T-->>R: Authoritative name servers
 R->>A: Address record for api.example.com
 A-->>R: Record plus TTL
 R-->>C: Answer
```

This is a simplified uncached lookup. Real resolution may involve CNAMEs, additional records, DNSSEC validation, or already cached delegations.

## 8. DNS record types

All example IPs below are documentation ranges, not actual deployed servers.

| Record | Purpose | Example |
|---|---|---|
| A | Hostname to IPv4 | api.example.com -> 203.0.113.10 |
| AAAA | Hostname to IPv6 | api.example.com -> 2001:db8::10 |
| CNAME | Alias to another canonical hostname | www.example.com -> app.example.com |
| MX | Hosts that accept email for a domain | 10 mail.example.com |
| TXT | Text used by services for verification and policy | v=spf1 ... |
| NS | Authoritative name servers for a domain or delegated zone | ns1.example.net |
| SOA | Primary information about a DNS zone | serial and zone timers |
| PTR | Reverse DNS, address to hostname | IPv4/IPv6 reverse lookup |
| SRV | Service discovery with priority, weight, port and target | service-specific records |
| CAA | Which certificate authorities may issue certificates | issuer policy |
| HTTPS/SVCB | Service endpoint information and parameters | protocol hints |

### A vs CNAME

```text
A:     api.example.com  -> 203.0.113.10
CNAME: www.example.com  -> app.example.com
A:     app.example.com  -> 203.0.113.20
```

A CNAME is not a browser redirect. The URL can remain `www.example.com` even though the DNS resolver follows another name. A standard CNAME normally cannot coexist with other record types at the same name; special provider-specific apex alias mechanisms may behave differently.

### MX and TXT example

MX identifies mail delivery hosts. TXT records may support email policies such as SPF, DKIM and DMARC, or verify ownership of a domain. DNS records alone do not configure the receiving email server.

## 9. DNS TTL and cache

TTL = Time To Live, usually recorded in seconds for DNS data.

If an A record has TTL 300, a resolver may cache that answer for up to five minutes under normal TTL behavior. After an update, some users may still receive the previous answer while caches expire. TTL is not an exact global propagation timer. Negative answers can also be cached.

DNS TTL differs from IP TTL, which limits packet lifetime across routing hops, and from HTTP cache freshness.

## 10. DNS and security

- **DNSSEC:** Enables verification of signed DNS data and its integrity; it does not by itself encrypt DNS queries.
- **DoH:** DNS over HTTPS.
- **DoT:** DNS over TLS.

Encrypted DNS protects the query channel to its resolver, not every aspect of browsing metadata. HTTPS certificate verification remains important.

## 11. Practical commands for my own domains

```bash
# macOS/Linux, if dig is available:
dig example.com A
dig example.com AAAA
dig example.com MX
dig example.com TXT
dig example.com NS

# Show HTTP negotiation details; output depends on curl build:
curl -I -v https://example.com
```

The browser's developer tools Network panel may also show the HTTP protocol column. A CDN or reverse proxy may use HTTP/3 with the browser but HTTP/1.1 or HTTP/2 with its backend: each hop has its own connection and negotiation.

## Conclusion

DNS is the naming system; HTTP is the web message protocol. HTTP/1.1 improves connection reuse, HTTP/2 multiplexes streams over TCP, and HTTP/3 uses QUIC. A modern application may combine several versions across different hops.

### References

- [MDN — Evolution of HTTP](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Evolution_of_HTTP)
- [RFC 9110 — HTTP semantics](https://www.rfc-editor.org/rfc/rfc9110)
- [RFC 9114 — HTTP/3](https://www.rfc-editor.org/rfc/rfc9114)
- [Cloudflare — DNS record types](https://developers.cloudflare.com/dns/manage-dns-records/reference/dns-record-types/)
