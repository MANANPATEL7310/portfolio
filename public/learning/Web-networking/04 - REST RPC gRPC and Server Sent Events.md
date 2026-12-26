# REST, RPC, gRPC and Server-Sent Events (SSE)

*Phase 3 — Web and Backend Networking*

A network connection provides the path for communication. Applications still need to decide what messages to exchange, how to represent them, and whether updates must be delivered continuously.

## 1. API vs protocol

An **API (Application Programming Interface)** is a defined interface for interacting with a software component. It might be local (a Java method) or remote (a web service).

A **protocol** defines the format and rules of communication. HTTP, TCP and WebSocket are protocols. REST is an architectural style, not a transport protocol. gRPC is a remote procedure call framework and protocol ecosystem.

## 2. REST — Representational State Transfer

REST models interactions around resources, which may be represented using JSON, XML, HTML or other media types. HTTP methods describe what the client intends to do.

For a project with an internship discovery backend:

| Action | Request |
|---|---|
| List opportunities | GET /opportunities |
| Get one | GET /opportunities/42 |
| Create one | POST /opportunities |
| Replace one | PUT /opportunities/42 |
| Partially update one | PATCH /opportunities/42 |
| Delete one | DELETE /opportunities/42 |

```mermaid
sequenceDiagram
 participant F as React frontend
 participant B as REST API
 participant D as Database
 F->>B: GET /opportunities/42
 B->>D: Read opportunity 42
 D-->>B: Record
 B-->>F: 200 OK and JSON
```

A typical response:

```json
{
  "id": 42,
  "title": "Software Engineering Intern",
  "status": "open"
}
```

### REST principles

- Client/server separation.
- Stateless requests: each request carries sufficient context; server-side resource state is still allowed.
- Cacheable responses where appropriate.
- Uniform interface for resource identification and representation.
- Layered intermediaries, such as reverse proxies.
- Optional code on demand.

Many practical JSON HTTP APIs follow some REST conventions without satisfying every formal REST constraint.

### When should I use it?

CRUD operations, user authentication endpoints, job submission, retrieving generated study materials, profile management, and public browser APIs. Standard HTTP tools make REST convenient for debugging.

## 3. RPC — Remote Procedure Call

RPC lets an application call a remote operation through a function-like interface.

Local function:

```javascript
const result = generateSummary(documentId);
```

Remote procedure conceptually:

```javascript
const result = await summaryService.generateSummary({ documentId });
```

The second operation needs networking. The client serializes parameters, sends a request, the server executes a method, and a response is returned. A timeout, network failure or remote error can occur.

**Serialization:** Converting structured data into a format suitable for storage or transmission.  
**Deserialization:** Reconstructing the structured data from that format.  
**Client stub:** Local code representing remote service methods.

RPC does not have to use gRPC; JSON-RPC and custom HTTP RPC designs are other possibilities.

| REST | RPC |
|---|---|
| Resource-oriented | Operation-oriented |
| GET /documents/12 | GetDocument(id=12) |
| POST /summary-jobs | GenerateSummary(documentId=12) |
| Often JSON over HTTP | Many possible serialization and transport options |

The choice depends on API design, consumers and infrastructure. Both styles can be implemented over HTTP.

## 4. gRPC

gRPC uses service definitions to specify remote methods. Protocol Buffers (Protobuf) is its usual schema and binary serialization format, and standard gRPC commonly runs over HTTP/2.

Example for ExamPrep AI:

```proto
syntax = "proto3";
package examprep;

service EmbeddingService {
  rpc Embed (EmbedRequest) returns (EmbedResponse);
}

message EmbedRequest {
  repeated string texts = 1;
}

message Vector {
  repeated float values = 1;
}

message EmbedResponse {
  repeated Vector embeddings = 1;
}
```

Code generators can produce client and server types from this contract. The Python embedding service can implement the operation while a separate backend consumes the generated client. The remote service still requires deployment, connectivity, authentication and error handling.

```mermaid
flowchart LR
 A["Backend code"] --> B["Generated gRPC client"]
 B -->|"HTTP/2 plus Protobuf"| C["gRPC server"]
 C --> D["Embedding model"]
 D --> C
 C --> B
```

### Four RPC communication patterns

| Pattern | Client sends | Server sends | Use case |
|---|---|---|---|
| Unary | One message | One message | Get a document |
| Server streaming | One message | Many messages | Stream generation updates |
| Client streaming | Many messages | One message | Batch chunks/results |
| Bidirectional streaming | Many messages | Many messages | Continuous interactive service |

A streaming method can look like:

```proto
rpc Generate (GenerateRequest) returns (stream GenerateEvent);
```

This is a declaration fragment; the message types would need definitions.

### gRPC strengths and limitations

- Strongly defined service contracts and generated language bindings.
- Compact binary serialization and reusable connections.
- Convenient internal service-to-service or streaming communication.
- Schema evolution needs care; do not repurpose used Protobuf field numbers.
- Native gRPC is not directly available through arbitrary standard browser fetch calls. Browser applications often use gRPC-Web or a compatible gateway/transport, with feature support depending on the chosen stack.
- HTTP/2 and Protobuf do not automatically guarantee better end-to-end performance. Measure real workloads.

## 5. Polling vs long polling vs server push

Suppose ExamPrep AI processes uploaded documents for several minutes. How does the frontend receive progress?

### Polling

The client repeatedly asks the server for the current job status.

```text
Browser -- GET /jobs/42 --> Server
Browser <-- 20% ------------
(wait)
Browser -- GET /jobs/42 --> Server
Browser <-- 35% ------------
```

Simple and robust, but frequent polling wastes resources when nothing changes. Use sensible intervals and backoff.

### Long polling

The server holds the HTTP response until an event arrives or a timeout occurs. The client opens another request after each response. This reduces empty polls but still requires repeated requests.

### Server push

A long-lived communication channel lets the server publish updates when they become available. SSE and WebSocket are common approaches.

## 6. Server-Sent Events — SSE

SSE is a text event stream sent from a server to a client over HTTP. The browser exposes it through the EventSource API.

```mermaid
sequenceDiagram
 participant C as Browser
 participant S as Backend
 C->>S: GET /jobs/42/events
 Note over C,S: HTTP response remains open
 S-->>C: progress 20
 S-->>C: progress 50
 S-->>C: completed
 Note over C,S: Client can close stream
```

The server uses a response with `Content-Type: text/event-stream`. Events are separated by a blank line.

```text
id: 1
event: progress
data: {"percent":20}

id: 2
event: progress
data: {"percent":50}

event: done
data: {"jobId":"42"}

```

Browser example:

```javascript
const events = new EventSource("/jobs/42/events");

events.addEventListener("progress", (event) => {
  const update = JSON.parse(event.data);
  console.log(update.percent);
});

events.addEventListener("done", () => events.close());
events.onerror = () => console.log("Stream interrupted");
```

For production, the endpoint must enforce access to the job. Native EventSource does not offer arbitrary request-header configuration, so use an appropriate authentication design, such as secure same-origin session cookies. Cross-origin cookie use requires appropriate credential and CORS settings.

### Minimal Express SSE stream (local demonstration)

```javascript
app.get("/demo/events", (req, res) => {
  res.set({
    "Content-Type": "text/event-stream",
    "Cache-Control": "no-cache",
  });
  res.flushHeaders();

  let count = 0;
  const timer = setInterval(() => {
    count++;
    res.write(`id: ${count}\ndata: ${JSON.stringify({ count })}\n\n`);
    if (count === 5) {
      clearInterval(timer);
      res.write("event: done\ndata: {}\n\n");
      res.end();
    }
  }, 1000);

  res.on("close", () => clearInterval(timer));
});
```

This fragment assumes an Express app already exists. A real service should account for backpressure, proxy buffering, timeout behavior, authorization, heartbeat comments and persistent event state if resuming matters.

EventSource can reconnect automatically. Event IDs and the Last-Event-ID mechanism can help with resuming, but the application must retain/replay missing events if it needs that behavior.

### When to use SSE

- Job progress, notifications and dashboards.
- AI-generated token or status updates.
- Stock price feeds when client commands can use separate HTTP requests.

SSE sends application events only server-to-client. The client can still issue other HTTP requests. Native EventSource uses a GET and event-stream format; an AI streaming API can also use a streaming fetch response without using native EventSource.

## 7. Choosing among REST, gRPC, SSE and WebSocket

| Need | Appropriate option |
|---|---|
| Create or fetch data occasionally | REST-style HTTP API |
| Structured service-to-service methods | gRPC or another RPC design |
| Server sends progress notifications | SSE |
| Continuous interactive messages both directions | WebSocket |
| Live audio/video with real-time transport | WebRTC |

Example combined system:

```mermaid
flowchart TD
 F["React frontend"] -->|"REST - upload and create job"| B["Backend"]
 B -->|"gRPC or HTTP - model requests"| M["Model service"]
 B --> Q["Queue and job database"]
 B -->|"SSE - stream progress"| F
```

This is a design option, not a requirement. For a small ExamPrep AI prototype, an HTTP JSON API for model services may be sufficient. Add gRPC only where its benefits justify complexity.

## Conclusion

REST describes resource-oriented interactions. RPC describes remote operations. gRPC supplies a structured implementation of RPC, including streaming. SSE provides browser-friendly one-way updates over HTTP. They can coexist in the same application.

Next: [[05 - Sockets and WebSockets]].

### References

- [gRPC — Core concepts](https://grpc.io/docs/what-is-grpc/core-concepts/)
- [MDN — EventSource](https://developer.mozilla.org/en-US/docs/Web/API/EventSource)
- [MDN — HTTP overview](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Overview)
