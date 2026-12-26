# WebRTC — Complete Real-Time Communication Guide

*From sockets and UDP to signaling, secure media, NAT traversal and P2P/SFU/MCU architectures*

This guide consolidates my existing WebRTC knowledge and extends it into a practical architecture for a browser-based video conferencing application, such as Convox. It builds on [[05 - Sockets and WebSockets]] and [[07 - STUN TURN and ICE]].

## 1. What is WebRTC?

**WebRTC = Web Real-Time Communication.** It is a collection of browser APIs, transport protocols and media mechanisms enabling real-time audio, video and arbitrary data exchange.

Examples:

- One-to-one audio or video calls.
- Group video conferences.
- Screen sharing.
- Peer-oriented data sharing and interactive collaboration.

WebRTC commonly uses UDP as the underlying transport for low-latency media communication. It can also operate through relays and alternative connectivity mechanisms when direct UDP is unavailable.

### Why isn't normal HTTP enough for video conferencing?

Suppose two browsers communicate through a central server.

```text
Browser A -> Application server -> Browser B
Browser B -> Application server -> Browser A
```

It is possible to transmit audio/video through various application protocols, including WebSocket. But a real-time media application needs more than bidirectional messages: capture, encoding, pacing, timestamps, jitter handling, network adaptation, packet loss recovery, decoding and rendering.

WebRTC brings these capabilities into a standardized browser-facing system. It can send media directly between peers when possible, or operate through media infrastructure.

```mermaid
flowchart LR
 A["Browser A"] <-->|"WebRTC audio, video and data"| B["Browser B"]
 A -. "Signaling" .-> S["Application server"]
 B -. "Signaling" .-> S
```

The signaling server exchanges setup information. The actual media path is a separate plane. WebRTC is not inherently serverless: TURN relays, SFUs, MCUs and application servers often remain involved.

## 2. TCP, UDP and ports in a video call

Recall that TCP provides reliable ordered byte-stream communication, while UDP provides datagrams without built-in delivery and ordering guarantees.

Video calls prioritize timely delivery. Suppose a video frame is divided into several network packets and one packet is late.

```text
Packet A -> received
Packet B -> late/lost
Packet C -> received
```

Depending on the codec and packet dependencies, losing B may cause artifacts, a dropped frame, a frozen image or audible distortion. Already obsolete media may not be useful to retransmit. WebRTC can use feedback, selective retransmission, error concealment, redundancy and request a keyframe when supported.

UDP does not implement these mechanisms itself. WebRTC's media stack implements suitable recovery and congestion behavior on top of the chosen transport.

Separate messages like meeting invitations or chat history may still require durable reliable communication through HTTP/WebSocket. WebRTC data channels themselves can also be reliable.

## 3. Main browser APIs

| API | Responsibility |
|---|---|
| navigator.mediaDevices.getUserMedia() | Ask for camera/microphone permission and acquire tracks |
| navigator.mediaDevices.getDisplayMedia() | Request user-selected screen/window/tab capture |
| MediaStream | Container grouping media tracks |
| MediaStreamTrack | Individual audio or video source/track |
| RTCPeerConnection | Manages negotiation, ICE, transport security and media/data |
| RTCDataChannel | Sends arbitrary application messages over the peer connection |
| getStats() | Reports connection and media statistics |

A MediaStream is not itself the camera permission API. getUserMedia() returns a MediaStream. A single RTCPeerConnection can carry several media tracks and data channels.

Camera/microphone capture normally requires a secure context such as HTTPS or a supported localhost development context, user permission, and compatible browser/embedding policy.

### Capture local media

```javascript
const localStream = await navigator.mediaDevices.getUserMedia({
  video: true,
  audio: true
});

document.querySelector("#localVideo").srcObject = localStream;
```

A local video element normally should be muted to avoid feedback. Permission denial and unavailable devices must be handled.

```html
<video id="localVideo" autoplay muted playsinline></video>
<video id="remoteVideo" autoplay playsinline></video>
```

Camera capture alone does not send any media over the network. Connecting and attaching tracks requires more steps.

---

# 4. Complete WebRTC lifecycle

I can organize WebRTC into four major responsibilities:

1. Signaling — exchange connection and media descriptions.
2. Connectivity — establish a working candidate path.
3. Security — authenticate the negotiated transport endpoint and establish keys.
4. Communication — transmit protected audio/video and data.

These are conceptual stages, not four strictly sequential, independent functions. Candidate gathering, negotiation and checks may overlap, and renegotiation can happen during an existing call.

```mermaid
flowchart TD
 C["Capture camera and microphone"] --> P["Create RTCPeerConnection"]
 P --> S["Signaling - exchange offer, answer and candidates"]
 S --> I["ICE - gather and test candidate paths"]
 I --> D["DTLS setup and key establishment"]
 D --> M["SRTP protected audio/video"]
 D --> A["SCTP data channels over DTLS"]
 M --> R["Receive, decode and render"]
 A --> X["Deliver app messages"]
```

## 5. Step 1 — Signaling and SDP

**Signaling** is the exchange of setup/control information between the endpoints involved in a call.

The WebRTC specification does not prescribe one application signaling transport. WebSocket, Socket.IO, HTTP or another reliable channel can carry signaling messages.

### What is SDP?

SDP = **Session Description Protocol**, a representation format for describing media sessions. It describes capabilities and parameters; it does not itself transmit offers to other users.

Information can include:

- Audio/video media sections and supported codec parameters.
- Media directions (send, receive, or both).
- ICE credentials and candidate information.
- DTLS certificate fingerprints.
- Media transport relationships.

**Offer/answer:** A negotiation mechanism in which one endpoint proposes session parameters and the other responds with compatible parameters.

An illustrative application signaling envelope:

```json
{
  "type": "offer",
  "roomId": "room-101",
  "to": "peer-b",
  "description": {
    "type": "offer",
    "sdp": "...browser-generated session description..."
  }
}
```

The SDP value here is a placeholder; the browser generates actual SDP using WebRTC APIs.

```mermaid
sequenceDiagram
 participant A as Peer A
 participant S as Signaling server
 participant B as Peer B
 A->>S: Join or request a call
 S->>B: Incoming call invitation
 B->>S: Accept call
 A->>S: SDP offer
 S->>B: Forward offer
 B->>S: SDP answer
 S->>A: Forward answer
 Note over A,B: Exchange ICE candidates as they arrive
```

The signaling server may continue to manage room membership, participant departure, renegotiation, ICE restarts and application control events. It is not necessarily discarded after the first connection.

**Important:** Authenticate signaling, validate the user's access to the room and target peer, and deliver descriptions only to the intended participants. The integrity of signaling matters for establishing the right secure peer.

## 6. Step 2 — ICE, STUN and TURN

Two peers may have only private IP addresses, so they need to discover and test reachable paths.

- **ICE (Interactive Connectivity Establishment):** gathers, exchanges and checks candidate endpoints, then selects a pair.
- **STUN (Session Traversal Utilities for NAT):** helps discover externally observed address/port mappings and perform connectivity checks.
- **TURN (Traversal Using Relays around NAT):** allocates a relay endpoint when needed.

```mermaid
flowchart TD
 A["Peer A"] --> S["STUN - observed mapping"]
 B["Peer B"] --> S
 A -. "Candidate exchange" .-> G["Signaling service"]
 B -. "Candidate exchange" .-> G
 A <-->|"Working direct candidate pair"| B
 A <-->|"Relay path if selected"| T["TURN server"]
 T <--> B
```

The two arrows represent alternative possible media routes, not a requirement to send media twice.

A direct call can work within the same LAN, across compatible NAT configurations, or through globally routable addresses. Restrictive networks may require TURN. If neither direct nor relay paths are reachable, the call cannot establish a media connection.

For the detailed address/port example and candidate types, see [[07 - STUN TURN and ICE]].

## 7. Step 3 — Securing communication

### DTLS — Datagram Transport Layer Security

DTLS provides TLS-like security suitable for datagram transport. WebRTC negotiates certificates and uses the DTLS handshake to establish cryptographic keys. The certificate fingerprints in the negotiated session description help verify that the endpoint matches the one described by signaling.

### SRTP — Secure Real-time Transport Protocol

SRTP protects RTP media packets using encryption, authentication and replay protection mechanisms. DTLS-SRTP derives the media protection keys through DTLS. RTP control communication is protected through SRTCP.

### Security relationships

```text
Signaling:   Browser A -- HTTPS/WSS -- Signaling server -- HTTPS/WSS -- Browser B
Peer media:  Browser A ============ DTLS-SRTP protected ============= Browser B
```

These are distinct connections. TLS protects the signaling transport to its server. DTLS and SRTP protect the negotiated media transport. A TURN relay forwards protected media without needing to decrypt its inner media content in an ordinary peer-to-peer session.

In an SFU architecture, each browser commonly establishes its media transport with the SFU, not every other browser. The SFU can access the encoded media under standard hop-by-hop WebRTC protection. True end-to-end content encryption across an SFU requires an additional design, such as encoded-frame encryption and appropriate key management. Transport encryption alone is not proof that only meeting participants can decrypt media.

---

## 8. Step 4 — Media and arbitrary data exchange

### RTP — Real-time Transport Protocol

RTP carries real-time encoded media. An RTP packet can include a sequence number, timestamp, payload type and SSRC (synchronization source identifier), among other fields.

- Sequence number helps detect gaps or reorder packets.
- Timestamp supports timing/playout for media.
- Payload type helps identify negotiated codec or payload format.
- SSRC identifies a stream within an RTP session.

### RTCP — RTP Control Protocol

RTCP exchanges feedback and reports about media quality, loss, timing and related control information. It can help a sender adapt to receiver/network conditions.

Media is carried as protected SRTP packets during WebRTC. RTCP feedback is protected via SRTCP.

### SCTP — Stream Control Transmission Protocol

WebRTC data channels use SCTP over DTLS, normally over the ICE-selected path. SCTP provides message-oriented channels and supports reliable or partially reliable delivery with ordering options.

A data channel is not the same thing as an audio/video track.

```text
Audio/video:
Capture -> Codec -> RTP -> SRTP -> Selected ICE transport

Control/feedback:
RTCP -> SRTCP -> Selected ICE transport

Arbitrary data:
Application message -> SCTP -> DTLS -> Selected ICE transport
```

In common direct UDP cases the selected transport uses UDP/IP. With TURN there may be additional relay encapsulation. WebRTC commonly multiplexes these flows over negotiated transports.

## 9. Media pipeline — from my camera to the other person's screen

```mermaid
flowchart TD
 C["Camera and microphone"] --> F["Raw frames and audio samples"]
 F --> E["Encode and compress"]
 E --> P["RTP packetization"]
 P --> S["SRTP protection"]
 S --> N["ICE-selected network path"]
 N --> D["Receive and decrypt"]
 D --> J["Reorder / jitter buffer / loss handling"]
 J --> X["Decode and render audio/video"]
```

### Important media terminology

| Term | Meaning |
|---|---|
| Codec | Algorithm that compresses and decompresses audio/video |
| Opus | An audio codec widely used in real-time communication |
| VP8/VP9/H.264/AV1 | Video codec families; support and negotiation vary |
| Resolution | Number of pixels in a video frame |
| FPS | Frames per second |
| Bitrate | Bits per second used for encoded data |
| Jitter | Variation in packet arrival timing |
| Jitter buffer | Temporarily holds incoming media to smooth uneven arrival |
| Keyframe | Frame from which decoding can begin without depending on earlier inter frames |
| Packet loss | Packets missing at the receiver |
| Congestion control | Adapts sending behavior to available path capacity |
| RTT | Round-trip time between network endpoints |

A weak connection can trigger lower bitrate, resolution or frame rate, or reduce subscribed video layers. Randomly discarding arbitrary packets is not a reliable way to achieve lower-quality video: encoded frames have dependencies.

---

# 10. Implementation example — one-to-one browser call

The browser provides WebRTC machinery, but the developer still writes the application and signaling integration.

The following is an explanatory client-side sketch. It assumes an authenticated signaling channel supplying a custom function called sendSignal(message), one accepted invitation, one peer, and a designated offerer to avoid simultaneous offers. A real app also needs target peer IDs, session IDs, signaling state validation and more robust negotiation.

### A. Construct the connection and attach local tracks

```javascript
const pc = new RTCPeerConnection({
  iceServers: [
    { urls: "stun:stun.example.com:3478" },
    {
      urls: "turn:turn.example.com:3478",
      username: "temporary-user",
      credential: "temporary-credential"
    }
  ]
});

const localStream = await navigator.mediaDevices.getUserMedia({
  video: true,
  audio: true
});

document.querySelector("#localVideo").srcObject = localStream;

for (const track of localStream.getTracks()) {
  pc.addTrack(track, localStream);
}

const remoteStream = new MediaStream();
document.querySelector("#remoteVideo").srcObject = remoteStream;

pc.ontrack = ({ track }) => {
  remoteStream.addTrack(track);
};

pc.onicecandidate = ({ candidate }) => {
  if (candidate) {
    sendSignal({ type: "candidate", candidate: candidate.toJSON() });
  }
};
```

The server addresses are placeholders. Provide a working STUN/TURN service and temporary credentials before testing. Both clients run this setup, with camera/microphone permission requested appropriately.

### B. Caller creates an offer

```javascript
async function startCall() {
  await pc.setLocalDescription(await pc.createOffer());
  sendSignal({
    type: "offer",
    description: pc.localDescription.toJSON()
  });
}
```

### C. Both peers handle incoming signaling messages

```javascript
const pendingCandidates = [];

async function addPendingCandidates() {
  while (pendingCandidates.length) {
    await pc.addIceCandidate(pendingCandidates.shift());
  }
}

async function handleSignal(message) {
  switch (message.type) {
    case "offer":
      await pc.setRemoteDescription(message.description);
      await addPendingCandidates();
      await pc.setLocalDescription(await pc.createAnswer());
      sendSignal({
        type: "answer",
        description: pc.localDescription.toJSON()
      });
      break;

    case "answer":
      await pc.setRemoteDescription(message.description);
      await addPendingCandidates();
      break;

    case "candidate":
      if (!pc.remoteDescription) {
        pendingCandidates.push(message.candidate);
      } else {
        await pc.addIceCandidate(message.candidate);
      }
      break;
  }
}
```

Deliver messages serially to this handler so asynchronous operations do not race. Call startCall only on the designated offerer after both sides have been initialized and consented. Real multi-peer apps need one negotiation state per connection. For simultaneous changes, study the perfect negotiation pattern (polite/impolite peers and glare handling).

**Glare:** Both peers initiate overlapping negotiations, potentially resulting in conflicting offer state.

### D. Close and clean up

```javascript
function endCall() {
  pc.close();
  for (const track of localStream.getTracks()) {
    track.stop();
  }
  document.querySelector("#localVideo").srcObject = null;
  document.querySelector("#remoteVideo").srcObject = null;
}
```

Also notify the room service, clear event handlers/timers, release application state, and handle unexpected disconnects.

## 11. RTCDataChannel example

A data channel sends messages such as collaborative cursor positions, file chunks or ephemeral events between the negotiated endpoints.

On the initiator, create the channel before the initial offer if it should be negotiated as part of the first connection:

```javascript
const channel = pc.createDataChannel("chat", {
  ordered: true
});

channel.onopen = () => channel.send("Hello peer");
channel.onmessage = (event) => console.log(event.data);
```

On the remote endpoint:

```javascript
pc.ondatachannel = ({ channel }) => {
  channel.onmessage = (event) => console.log(event.data);
};
```

Set up the receiving handler early. A channel can use reliable ordered delivery, unordered delivery, or partial reliability options. For high-volume messages, use bufferedAmount and bufferedamountlow to avoid overwhelming the channel.

The data channel is not an alternative name for RTCPeerConnection: it is one feature running on a peer connection.

---

# 12. WebRTC architectures

Architecture determines how participants' media streams travel. The key options are P2P mesh, SFU and MCU.

## 12.1 P2P — Peer-to-Peer mesh

In a direct one-to-one call, two endpoints send media to each other. A full mesh extends this to every pair of participants.

```mermaid
graph LR
 A["A"] <--> B["B"]
 A <--> C["C"]
 A <--> D["D"]
 B <--> C
 B <--> D
 C <--> D
```

For four participants A, B, C, D:

- Every participant has three peer relationships.
- A sends media to B, C and D.
- A receives media from B, C and D.
- The same rule applies to every participant.
- Signaling and possibly TURN still exist even if there is no central media-processing server.

For N participants:

- Connections in full mesh: N × (N − 1) / 2.
- Outgoing and incoming media copies per participant: N − 1, assuming all publish and subscribe to all streams.

For N = 4, there are six peer relationships and 12 directed media copies. This is not necessarily the number of individual audio/video tracks or UDP sockets.

Assume each participant sends a 1 Mbps encoded video stream and ignore audio, overhead, retransmissions and adaptation.

| Per client | 4 participants | 10 participants |
|---|---:|---:|
| Upload | 3 Mbps | 9 Mbps |
| Download | 3 Mbps | 9 Mbps |

Mesh can require repeated encoding or transmission and grows expensive for constrained clients. It is a good option for some small calls, but the practical limit depends on quality, device hardware and network conditions.

## 12.2 SFU — Selective Forwarding Unit

An SFU is a media server that receives published tracks and forwards selected encoded packets or layers to subscribing participants rather than normally decoding and mixing every stream into one combined video.

```mermaid
graph LR
 A["A"] <--> S["SFU"]
 B["B"] <--> S
 C["C"] <--> S
 D["D"] <--> S
```

When A publishes a video track:

1. A sends its media to the SFU.
2. B, C and D subscribe to A's track when needed.
3. The SFU forwards suitable encoded media to each subscriber.
4. The receiving devices decode and render their subscribed tracks.

For four participants, an SFU reduces the repeated peer-to-peer upload at each publisher. A may publish several simulcast layers rather than exactly one encoded stream, and implementations may use separate send/receive peer connections.

### Simulcast and SVC

**Simulcast:** Publish multiple encodings of the same video with different qualities.

Example layers (illustrative, not fixed standards):

| Layer | Resolution | Example bitrate |
|---|---|---:|
| Low | 180p | 150 kbps |
| Medium | 360p | 400 kbps |
| High | 720p | 1.2 Mbps |

If B has weak network capacity or A's video is displayed in a small tile, the SFU can forward the lower layer. C might receive the high layer. The SFU selects valid quality representations; it does not simply remove random packets.

**SVC (Scalable Video Coding):** Produce a layered bitstream that can be selectively forwarded/decoded at different temporal or spatial qualities when supported. It differs from separate simulcast encodings.

### Additional SFU functions

- Select subscriptions based on layout, bandwidth or active speaker.
- Adapt forwarded quality using network feedback.
- Pause unsubscribed or unnecessary tracks.
- Support selective video, audio-only modes and screen sharing.
- Expose quality and transport statistics.

### SFU cost and advantage

For the simplified 4-participant example at 1 Mbps, each publisher sends 1 Mbps (ignoring multiple encodings) and each receiver may receive 3 Mbps. The SFU receives 4 Mbps total and sends 12 Mbps total. As the room grows, forwarding all streams to everyone can still produce quadratic egress. Selective subscriptions reduce that load.

The server takes on substantial network bandwidth and packet processing. Clients still decode multiple video streams. SFU is a common design for interactive multiparty calls.

## 12.3 MCU — Multipoint Control Unit

An MCU receives participants' media, decodes it, combines or mixes media, and encodes one or more output streams for receivers.

```mermaid
flowchart TD
 A["Participant A"] --> M["MCU"]
 B["Participant B"] --> M
 C["Participant C"] --> M
 D["Participant D"] --> M
 M --> X["Decode, mix or compose, re-encode"]
 X --> A
 X --> B
 X --> C
 X --> D
```

For example, the MCU may generate a composite four-person grid and a mixed audio stream. Each participant can receive a single composed video rather than separately decoding every participant's video. The exact output depends on the layout and mixer design.

Advantages:
- Lower receiver decoding and media subscription complexity.
- Consistent composed output for certain recording/legacy endpoint scenarios.
- Useful for some constrained clients or controlled layouts.

Trade-offs:
- High server computation for decoding, mixing and encoding.
- Additional latency and potentially re-encoding quality loss.
- Less flexible per-participant layout unless the MCU generates customized outputs.
- Requires server bandwidth and media processing capacity.

An MCU does not automatically support thousands of interactive users. Its actual capacity depends on CPU/GPU, media quality, outputs, scaling architecture and deployment.

## 12.4 P2P vs SFU vs MCU

| Feature | P2P full mesh | SFU | MCU |
|---|---|---|---|
| Media path | Peer-to-peer (possibly TURN) | Peer ↔ media server | Peer ↔ media server |
| Client upload | N−1 copies if all-to-all | Usually one publication, possibly several encodings | Usually one publication |
| Client download | N−1 streams | Selected individual streams/layers | Composed stream(s) |
| Server media CPU | Low if direct | Packet routing and adaptation | High media processing |
| Client decoding | Multiple remote tracks | Multiple subscribed tracks | Often fewer streams |
| Layout flexibility | Client controls | Client controls | Commonly mixer-controlled |
| Typical fit | Small calls | Interactive group calls | Composed output or special interoperability |

Illustrative 4-person bandwidth with 1 Mbps video, all-to-all subscriptions, one encoding per source, and no overhead:

| Metric | Mesh | SFU | MCU with one 1 Mbps composed output per user |
|---|---:|---:|---:|
| Per-client upload | 3 Mbps | 1 Mbps | 1 Mbps |
| Per-client download | 3 Mbps | 3 Mbps | 1 Mbps |
| Media server ingress | 0 if direct | 4 Mbps | 4 Mbps |
| Media server egress | 0 if direct | 12 Mbps | 4 Mbps |

MCU composition at the same bitrate is only a simplifying assumption, not an equal visual-quality guarantee. TURN usage, audio, overhead, simulcast, codecs, actual subscriptions and other factors change these numbers substantially.

---

# 13. Applying this to Convox — real-world architecture

My earlier Convox project design includes a React frontend, Node/Express backend, Socket.IO, Redis and LiveKit for group media. Here is how the responsibilities can fit together. This is a conceptual deployment, not an inspection of the current repository.

```mermaid
flowchart TD
 A["Browser A"]
 B["Browser B"]
 C["Browser C"]
 API["Node / Express application API"]
 DB["MongoDB - users, rooms and history"]
 SIG["Socket.IO - app events"]
 RED["Redis - shared event routing/state"]
 LK["LiveKit SFU"]
 REL["STUN/TURN infrastructure"]

 A -->|"HTTPS - login, join authorization"| API
 B -->|"HTTPS"| API
 C -->|"HTTPS"| API
 API --> DB
 A <-->|"App events and chat"| SIG
 B <--> SIG
 C <--> SIG
 SIG <--> RED
 A <-->|"LiveKit SDK signaling and WebRTC media"| LK
 B <--> LK
 C <--> LK
 A -. "ICE when needed" .-> REL
 B -. "ICE when needed" .-> REL
 C -. "ICE when needed" .-> REL
```

The media arrows represent logical browser-to-SFU connections; selected TURN paths may relay them. A LiveKit SDK provides its own media-session signaling, so an application using it does not need to duplicate low-level SDP/ICE exchange through Socket.IO. Socket.IO can still handle application-specific control events where useful.

### Example meeting flow

1. The user logs in through the application's authentication system.
2. The user requests to join a meeting room.
3. The backend checks meeting access and waiting-room policy.
4. A permitted participant receives scoped, short-lived credentials for the media service.
5. The client SDK connects to the appropriate room.
6. Browser permission is requested before acquiring camera/microphone.
7. The SDK negotiates WebRTC transport with the SFU.
8. The participant publishes selected tracks and subscribes to others.
9. The SFU forwards appropriate media layers. App chat/presence/waiting-room events may use the app backend or provided room mechanisms, according to the design.
10. When the user leaves, release resources and update participation.

### What is already handled by WebRTC and an SFU SDK?

| Developers build | WebRTC/browser implements | SFU/SDK commonly handles |
|---|---|---|
| Login, meeting lifecycle, authorization | Capture APIs and media pipeline | Media room signaling |
| UI, invitations, waiting room | ICE connectivity and security | Publication/subscription management |
| App chat/persistence and moderation | Packetization, retransmission mechanisms | Selective media forwarding |
| Token issuance and business rules | Peer connection and data channels | Adaptation mechanisms and stats |
| Deployment, monitoring, recovery policy | Codec negotiation and getStats | Room-side transport management |

The stack does not eliminate the need for application logic, secure permissions, network deployment or error handling.

---

## 14. Where the OSI model fits

The Internet stack does not map perfectly to all seven OSI layers. A practical conceptual mapping:

| Layer | In WebRTC |
|---|---|
| Application-related (5–7) | Video call UI, signaling, SDP, media logic, codecs, RTP and related control |
| Transport (4) | UDP/TCP, DTLS and SCTP mechanisms above the underlying transport |
| Network (3) | IP, routing through Internet, NAT |
| Data Link (2) | Ethernet/Wi-Fi or other link framing |
| Physical (1) | Radio, electrical or optical signals |

ICE coordinates usable network paths. DTLS and RTP/SRTP are part of the protocol stack above the underlying datagram transport; don't memorize them as exact independent OSI boxes.

Full direct IPv4 example:

```text
Camera -> WebRTC encode/SRTP -> UDP -> IP
  -> Wi-Fi frame -> Home router (NAT/firewall)
  -> ISP -> Internet routers -> Other NAT
  -> Receiving OS -> WebRTC decode -> Screen
```

The earlier networking guide's DHCP, DNS, gateway, ARP, NAT, packets and firewalls still apply. WebRTC adds real-time communication mechanisms on top of that infrastructure.

## 15. Monitoring and troubleshooting

Useful quantities from browser and media server stats:

- Selected ICE candidate pair and candidate types.
- Bytes sent/received and bitrate over a measured interval.
- RTT, jitter and packets lost.
- Encoded/decoded frames, frames dropped and quality changes.
- Available outgoing bitrate estimates where exposed.
- TURN relay percentage, SFU bandwidth and room capacity.

Common problems:

| Symptom | Possible areas to investigate |
|---|---|
| Works on same Wi-Fi but not different networks | TURN configuration, ICE candidates, firewall policies |
| Offer arrives but no connection | Signaling state, candidate timing, wrong peer, unavailable relay |
| Connected but no video | Camera permissions, track attachment, subscription, autoplay/UI |
| Video freezes or becomes blurry | Loss, jitter, insufficient bandwidth, device CPU, adaptive layers |
| Call fails after network change | ICE restart, reconnect, renegotiation and signaling recovery |
| Chat works but media fails | WebSocket signaling and WebRTC media use different paths |

Use pc.getStats(), connectionState, iceConnectionState and application logs to isolate the cause. Exact stats fields and interpretation depend on browser and deployment. Test on different networks and document results before concluding that a particular server is the problem.

## 16. Privacy and security

- Request media only after appropriate user interaction/consent; offer mute and stop controls.
- Authorize room join, media publish, and subscriptions using scoped credentials.
- Use HTTPS/WSS with certificate validation for signaling.
- Configure authenticated TURN and short-lived credentials.
- Limit room size, video quality, message size and resource use appropriately.
- Treat signaling events and remote data-channel messages as untrusted input.
- Minimize retention of IP/candidate and call metadata.
- Clearly disclose recording or server-side media processing where applicable.
- Do not equate ordinary transport encryption with end-to-end encryption across media servers.

## 17. Corrections to my initial understanding

| Initial note | Revised understanding |
|---|---|
| Socket = IP + port | Simplified endpoint; a socket is an OS abstraction with protocol, state and other properties. |
| TCP is slow; UDP is fast | Depends on workload and network. TCP has reliable ordered delivery; UDP provides best-effort datagrams. |
| Losing a video packet does not affect quality | Loss may cause artifacts or frame drops; recovery and adaptation can reduce visible impact. |
| WebRTC connects two devices serverlessly | Direct media may be possible, but signaling and possibly TURN/SFU/MCU are needed. |
| SDP exchanges IP addresses | SDP describes session/media/transport parameters; a separate signaling channel exchanges descriptions. |
| ICE = Internet Connectivity Established | ICE = Interactive Connectivity Establishment. |
| DLTS and SRTP | DTLS establishes secure transport and key material; SRTP protects RTP media. |
| MediaStream accesses the camera | getUserMedia() obtains tracks in a MediaStream. |
| RTCPeerConnection and RTCDataChannel both create pure data channels | Peer connection manages transport and media; RTCDataChannel carries application messages. |
| SFU sends fewer random packets to weak users | It selects suitable quality layers/streams and adapts forwarding based on feedback. |
| P2P has no servers at all | Direct media may bypass media servers, but signaling and relays may remain. |
| MCU can automatically handle thousands of users | Scale depends on compute, media quality, traffic pattern and architecture. |

## Conclusion

WebRTC is a complete real-time communication stack, not just a socket or a UDP library. It separates signaling, connectivity establishment, secure transport, media processing and application data exchange.

P2P can be efficient for small direct calls. SFUs are valuable for interactive group conferencing because they reduce repeated client uploads while permitting selective track subscriptions. MCUs are useful when composition or mixing is important, at the cost of server-side processing.

The application developer chooses the architecture and builds the user-facing logic, while the browser and media infrastructure provide much of the underlying communication machinery.

### References

- [MDN — WebRTC overview](https://developer.mozilla.org/en-US/docs/Glossary/WebRTC)
- [MDN — WebRTC connectivity](https://developer.mozilla.org/en-US/docs/Web/API/WebRTC_API/Connectivity)
- [MDN — Signaling and video calling](https://developer.mozilla.org/en-US/docs/Web/API/WebRTC_API/Signaling_and_video_calling)
- [MDN — RTCDataChannel](https://developer.mozilla.org/en-US/docs/Web/API/RTCDataChannel)
- [RFC 8835 — Transports for WebRTC](https://datatracker.ietf.org/doc/html/rfc8835)
- [RFC 8831 — WebRTC data channels](https://www.rfc-editor.org/rfc/rfc8831)
- [RFC 8827 — WebRTC security architecture](https://www.rfc-editor.org/rfc/rfc8827)
- [LiveKit — SFU internals](https://docs.livekit.io/reference/internals/livekit-sfu/)
