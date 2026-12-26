# Web and Backend Networking — Phase 3

*A practical blog and study-note series for building modern web applications and understanding real-time communication.*

This collection continues my existing [[How the Internet Works - Complete Networking Guide]]. Keep that original foundational guide separate. These notes concentrate on web/backend and WebRTC topics, not the entire cloud networking or cybersecurity curriculum.

## Reading order

| Note | What it explains |
|---|---|
| [[01 - Forward and Reverse Proxy]] | Intermediaries, Nginx, TLS termination, upstreams |
| [[02 - Load Balancer and CDN]] | Scaling, healthy backends, edge caches |
| [[03 - HTTP Versions and DNS Records]] | HTTP/1.1, HTTP/2, HTTP/3, QUIC, DNS record types |
| [[04 - REST RPC gRPC and Server Sent Events]] | API styles, Protobuf, polling, SSE |
| [[05 - Sockets and WebSockets]] | OS sockets, localhost, TCP/UDP, WebSocket, Socket.IO |
| [[06 - CORS and Connection Management]] | Origins, preflight, credentials, pooling and keep-alive |
| [[07 - STUN TURN and ICE]] | NAT traversal, candidate paths, connectivity |
| [[08 - WebRTC Complete Guide]] | Browser APIs, SDP, signaling, encryption, RTP/SCTP, P2P/SFU/MCU |

If my priority is a video conferencing application, start with notes 05, 07 and 08 after reviewing the core network guide. Read the remaining notes to understand how to deploy and secure the surrounding web applications.

## One architecture connecting the topics

```mermaid
flowchart TD
 U["Browser"]
 DNS["DNS resolver"]
 EDGE["CDN / public reverse proxy"]
 LB["Load balancer"]
 A["Application backend"]
 B["Application backend replica"]
 DB["Database connections"]
 MS["Internal model service"]
 RTC["WebRTC SFU / peer"]
 TURN["STUN/TURN"]
 U --> DNS
 U -->|"HTTPS / REST / SSE / WebSocket"| EDGE
 EDGE --> LB
 LB --> A
 LB --> B
 A --> DB
 B --> DB
 A -->|"RPC / gRPC or HTTP"| MS
 U <-->|"Signaling and media connection"| RTC
 U -. "ICE connectivity when needed" .-> TURN
```

This diagram is conceptual. Components are not mandatory, and one platform can integrate several of them. HTTPS, WebSocket and media transport paths may use different endpoints.

## Quick decision table

| Goal | Technology |
|---|---|
| Send ordinary data from client to app | HTTP API |
| Organize resources | REST |
| Invoke structured internal operations | RPC or gRPC |
| Send one-way live backend updates | SSE |
| Send live bidirectional chat or signaling | WebSocket / Socket.IO |
| Stream real-time audio and video | WebRTC |
| Establish connectivity through NAT | ICE, STUN and TURN |
| Scale interactive group video | SFU, when appropriate |
| Route public HTTP requests to backend | Reverse proxy |
| Distribute requests to replicas | Load balancer |
| Reduce origin requests for cacheable resources | CDN |
| Permit browser cross-origin response access | CORS |
| Avoid repeated connection setup | Persistent connections and pooling |

## My practical learning checklist

- [ ] Draw a forward and reverse proxy architecture.
- [ ] Explain the difference between a CDN and a load balancer.
- [ ] Inspect HTTP versions and DNS records for a domain I control.
- [ ] Explain REST vs RPC/gRPC and choose a streaming approach.
- [ ] Understand listening sockets, connected sockets, WebSockets and Socket.IO.
- [ ] Debug a CORS preflight and explain credentialed requests.
- [ ] Understand keep-alive, connection pooling, timeouts and backpressure.
- [ ] Draw an ICE candidate exchange showing when TURN is needed.
- [ ] Explain the entire WebRTC call lifecycle and differentiate SDP, DTLS, SRTP, RTP, RTCP and SCTP.
- [ ] Compare P2P mesh, SFU, and MCU bandwidth/compute.
- [ ] Map the WebRTC architecture to my Convox project.

## Scope and use

All guides are standard UTF-8 Markdown with Mermaid diagrams, code blocks, tables, and Obsidian wiki-links. Keep the files in a single folder inside the same vault as the original foundation guide. Mermaid rendering depends on the Markdown reader; Obsidian supports Mermaid blocks. Code examples are educational fragments or local demos, not complete production-ready applications. Placeholder hostnames, credentials, IPs and example traffic figures are illustrative. No live repository or network configuration was changed.
