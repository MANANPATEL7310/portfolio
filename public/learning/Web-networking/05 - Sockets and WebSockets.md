# Sockets and WebSockets

*Phase 3 — Web and Backend Networking*

This guide expands my original socket notes and connects them to real-time browser communication. A socket, a WebSocket, and Socket.IO are related concepts, but they are not interchangeable.

## 1. What is a socket?

A **socket** is an operating-system/application abstraction representing a communication endpoint. Applications use socket APIs to send and receive data.

For an Internet transport endpoint, the useful simplified representation is:

```text
Endpoint = IP address + port number
```

However, a socket is more than this pair: it has an address family, transport protocol, state and operating-system resources. A newly created socket may not yet be bound to any address. Unix-domain sockets also exist without IP addresses or ports.

For a TCP connection, the two endpoints and protocol distinguish that connection:

```text
Protocol: TCP
Local endpoint:  192.168.1.10:52143
Remote endpoint: 203.0.113.10:443
```

## 2. Server socket vs client socket

Suppose a Node.js server listens on port 3000 and a browser requests an API.

```mermaid
flowchart LR
 C["Client - 127.0.0.1:52143"] <-->|"TCP connection"| S["Server - 127.0.0.1:3000"]
```

The server has a listening socket. For each accepted TCP connection, the operating system creates a connected socket. The listener remains available for new clients.

```text
Server listening on :3000
  |
  +-- connection A: client 192.168.1.10:52143
  +-- connection B: client 192.168.1.11:52143
  +-- connection C: client 192.168.1.12:53000
```

The clients can use identical source ports because their IPs or other connection fields differ. The server does not require a unique listening port for every client.

A TCP connection is identified in context by source IP, source port, destination IP, destination port and protocol (the five-tuple). TCP and UDP also have distinct port spaces.

### Basic socket operations

| Operation | Purpose |
|---|---|
| socket() | Create a socket |
| bind() | Associate it with a local address/port |
| listen() | Prepare a TCP socket to accept connections |
| accept() | Obtain a new connected socket from the listener |
| connect() | Establish a TCP connection to a remote endpoint |
| send()/recv() | Exchange bytes or datagrams |
| close() | Release the socket |

UDP sockets do not need TCP's listen/accept/handshake model. A connected UDP socket can set a default peer, but this is not a reliable TCP-style network connection.

## 3. localhost, 127.0.0.1 and 0.0.0.0

When I open `http://localhost:3000`, localhost resolves to a loopback address such as `127.0.0.1` or `::1`. The request generally stays inside the same machine's networking stack.

| Address | Meaning |
|---|---|
| 127.0.0.1 | IPv4 loopback address |
| ::1 | IPv6 loopback address |
| 192.168.1.10 | Example LAN interface address |
| 0.0.0.0 | Unspecified IPv4 address; often wildcard when binding a server |
| 0.0.0.0/0 | Default IPv4 route, a different context |

Binding to 127.0.0.1 normally restricts access to the local machine. Binding to 0.0.0.0 listens on available IPv4 interfaces, subject to OS and firewall rules. It does not mean all Internet users can reach the server: NAT, firewalls and cloud policies still matter. Use the actual reachable hostname or interface IP when connecting.

## 4. TCP vs UDP

| Feature | TCP | UDP |
|---|---|---|
| Setup | Connection-oriented handshake | No required transport handshake |
| Delivery | Reliable ordered byte stream or connection failure | Best-effort datagrams |
| Message boundaries | Application must define them | Datagrams preserve boundaries |
| Retransmissions | Built in | Not built in |
| Congestion control | Built in | Application/protocol must handle suitable congestion behavior |
| Common uses | HTTP/1.1, HTTP/2, SSH, WebSocket | DNS, real-time media, QUIC |

TCP is not always slow and UDP is not automatically fast. TCP reliability and ordered delivery can add waiting when packets are lost. A missed video packet can reduce visual or audio quality; real-time systems may choose concealment, selective retransmission or dropping data that arrives too late.

## 5. Raw TCP example (Node.js)

This experiment shows OS sockets directly. It is not a WebSocket server.

Server — tcp-server.js:

```javascript
const net = require("node:net");

const server = net.createServer((socket) => {
  console.log("Client:", socket.remoteAddress, socket.remotePort);
  socket.on("data", (chunk) => socket.write(chunk));
  socket.on("error", console.error);
});

server.listen(3000, "127.0.0.1");
```

Client — tcp-client.js:

```javascript
const net = require("node:net");

const message = Buffer.from("Hello network");
const client = net.createConnection(
  { host: "127.0.0.1", port: 3000 },
  () => client.write(message)
);
let received = Buffer.alloc(0);
client.on("data", (chunk) => {
  received = Buffer.concat([received, chunk]);
  if (received.length >= message.length) {
    console.log(received.toString());
    client.end();
  }
});
client.on("error", console.error);
```

Run the server in one terminal and client in another. TCP delivers bytes, not one guaranteed data event per application message. A real application needs explicit framing, input limits, errors and cleanup. The client accumulates the expected echo bytes before closing. This fixed-length example is deliberately small; general-purpose applications need a proper framing scheme, timeouts and maximum message sizes.

A regular browser page cannot use arbitrary raw TCP sockets through its standard JavaScript APIs. It can use browser-supported interfaces such as HTTP, WebSocket and WebRTC.

---

## 6. What is WebSocket?

WebSocket is a protocol providing a long-lived, bidirectional channel with message boundaries between endpoints, commonly a browser and a server.

Regular HTTP exchange:

```text
Client -> Request -> Server
Client <- Response <- Server
```

WebSocket exchange:

```mermaid
sequenceDiagram
 participant C as Browser
 participant S as WebSocket server
 C->>S: Establish WebSocket
 S-->>C: Connection accepted
 C->>S: Message A
 S-->>C: Update B
 S-->>C: Update C
 C->>S: Message D
 Note over C,S: Messages flow in both directions
```

**Full-duplex** means both endpoints may send and receive independently. No new HTTP request is necessary for each WebSocket message once the connection is established.

## 7. Why do we need WebSockets?

Imagine a chat application where user A sends a message to B.

With polling, B repeatedly asks the server for new messages. With WebSocket, the server can forward a new message immediately to B's open connection.

```mermaid
flowchart LR
 A["Browser A"] <-->|"WebSocket A"| S["Chat backend"]
 S <-->|"WebSocket B"| B["Browser B"]
 S --> D["Message database"]
```

A and B are not directly connected to each other in this architecture. Each has a separate connection to the server, which performs authentication, room membership checks, message routing and persistence.

## 8. WebSocket handshake

A common HTTP/1.1 opening handshake includes:

```http
GET /chat HTTP/1.1
Host: chat.example.com
Upgrade: websocket
Connection: Upgrade
Sec-WebSocket-Key: <random-base64-value>
Sec-WebSocket-Version: 13
Origin: https://app.example.com
```

The server validates the handshake and responds with a successful 101 Switching Protocols and calculated Sec-WebSocket-Accept header. Subsequent communication uses WebSocket frames rather than ordinary HTTP request/response messages on that connection. WebSocket can also be established using extended CONNECT in compatible HTTP/2 and HTTP/3 deployments; the classic upgrade is the easiest model.

- `ws://`: WebSocket without TLS.
- `wss://`: WebSocket protected by TLS.

Production browser connections should use WSS with an appropriate HTTPS deployment.

## 9. Practical WebSocket API

Local server example, using the npm ws library:

```javascript
const { WebSocketServer } = require("ws");
const wss = new WebSocketServer({ host: "127.0.0.1", port: 8080 });

wss.on("connection", (socket) => {
  socket.on("error", console.error);
  socket.on("message", (data) => {
    socket.send("Received: " + data.toString());
  });
});
```

Browser example (from an appropriate local development page):

```javascript
const ws = new WebSocket("ws://localhost:8080");

ws.onopen = () => ws.send("Hello server");
ws.onmessage = (event) => console.log(event.data);
ws.onerror = (event) => console.log("Socket error", event);
ws.onclose = () => console.log("Connection closed");
```

Run `npm install ws` in a local test project. These snippets are introductory echo examples, not production chat servers. The server binds only to loopback; deployment requires TLS, authentication, origin checks, validation and resource limits. A secure page can restrict insecure ws connections.

## 10. WebSocket connection management

Long-lived sockets need intentional lifecycle management.

- **Heartbeat:** Periodic ping/pong or application messages to detect dead connections. Browser WebSocket JS does not expose protocol ping/pong controls directly; servers/libraries can send protocol pings.
- **Reconnect:** Use backoff with jitter, then rejoin rooms and restore state.
- **Backpressure:** Avoid unbounded buffering. Inspect outgoing bufferedAmount where applicable, limit queue sizes and decide how to handle slow receivers.
- **Application acknowledgement:** Receiving a TCP acknowledgement does not mean the message has been stored or displayed. Use message IDs, acknowledgements and replay when required.
- **Authentication and authorization:** Validate sessions and restrict each room or action, not just the initial connection.
- **Close:** Release listeners, resources and presence state when a connection ends.

WebSocket over TCP provides ordered reliable transport while connected, but it does not guarantee that every application message survives a disconnection.

## 11. Socket.IO vs WebSocket

Socket.IO is an application-level real-time library with its own protocol. It may use WebSocket or HTTP long polling and provides features such as events, rooms, acknowledgements, reconnection and adapters. A plain WebSocket client does not automatically interoperate with a Socket.IO server.

For a video conference application like Convox, Socket.IO can carry signaling, presence, waiting-room and chat events. WebRTC is responsible for live media. In multi-replica deployments, shared event routing or a Redis adapter may be required; if HTTP polling is enabled, load balancer affinity may also be needed depending on architecture.

## 12. Browser WebSocket vs HTTP SSE vs WebRTC

| Feature | WebSocket | SSE | WebRTC |
|---|---|---|---|
| Direction | Bidirectional | Server to client events | Bidirectional media/data |
| Typical path | Client-server | Client-server | Peer, TURN relay or media server |
| Transport | Usually TCP, secure with TLS | HTTP transport | Usually UDP with ICE and DTLS/SRTP |
| Media optimization | Not built in | Not designed for media | Codecs, congestion control, real-time handling |
| Examples | Chat, signaling, collaboration | AI progress, dashboard | Audio/video, peer data channels |

A chat API may use REST for history, WebSocket for live messages, and WebRTC for video calls. They solve different parts of the application.

## Conclusion

A socket is an endpoint abstraction. WebSocket is a specific communication protocol commonly built over a persistent TCP connection. Socket.IO is a higher-level library with a distinct protocol. They are not the same thing.

Next: [[06 - CORS and Connection Management]] and [[08 - WebRTC Complete Guide]].

### References

- [Linux TCP socket documentation](https://www.man7.org/linux/man-pages/man7/tcp.7.html)
- [MDN — WebSocket API](https://developer.mozilla.org/en-US/docs/Web/API/WebSocket)
- [RFC 6455 — WebSocket protocol](https://www.rfc-editor.org/rfc/rfc6455)
