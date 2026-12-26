# STUN, TURN and ICE — Connecting Peers Across NAT

*Phase 3 — Web and Backend Networking / WebRTC*

Before learning how WebRTC transfers audio and video, we need to understand how two browsers can communicate when they are behind different routers, NAT devices and firewalls.

## 1. The actual problem: both clients have private IPs

Imagine a video call between two users. A is on home Wi-Fi; B is on another Internet connection. Assume ordinary IPv4 NAT; the public addresses below are reserved documentation addresses used only as examples.

```mermaid
flowchart LR
 A["Peer A - 192.168.1.10:54000"] --> RA["NAT A - 198.51.100.10"]
 RA --> I["Internet"]
 I --> RB["NAT B - 203.0.113.20"]
 RB --> B["Peer B - 192.168.1.12:55000"]
```

A's local IP address cannot simply be used by B across the public Internet. The NAT devices may translate ports and addresses, and stateful firewalls may accept only expected inbound packets. Carrier-grade NAT can introduce another translation layer.

Earlier, we saw why an ordinary HTTP client can talk to a public server: opening an outbound connection creates translation and firewall state. But in a peer-to-peer call, both participants are usually clients. Each needs a reachable address and a communication path the network will permit.

The challenge is called **NAT traversal**: establishing connectivity across networks that translate addresses and may restrict inbound traffic.

---

## 2. STUN — Session Traversal Utilities for NAT

A STUN server can tell a client the IP address and port from which its request was received.

Example: Peer A sends a STUN Binding request from its local UDP endpoint.

```mermaid
sequenceDiagram
 participant A as Peer A
 participant N as NAT A
 participant S as STUN server
 A->>N: Binding request from 192.168.1.10:54000
 N->>S: Translated source 198.51.100.10:62001
 S-->>N: Observed mapped address 198.51.100.10:62001
 N-->>A: Binding response
```

Peer A learns an externally observed endpoint:

```text
Local endpoint:          192.168.1.10:54000
Server-reflexive address: 198.51.100.10:62001
```

A candidate with that external mapping is called a **server-reflexive candidate**, or srflx.

### Does STUN connect the two peers automatically?

No. STUN provides information and is also used by ICE to check connectivity. It does not, by itself, guarantee that an arbitrary remote device can reach the mapping.

Some NATs map traffic differently depending on the destination. The address/port observed by a STUN server might not work for a different peer. Firewall policies may also reject communication.

STUN normally does not carry the call's audio/video. It is much lighter than a media relay, but it still participates in connectivity-related messages.

---

## 3. TURN — Traversal Using Relays around NAT

When a direct connection cannot be established, a peer can allocate a reachable endpoint on a TURN server. The TURN server relays packets between endpoints without requiring the remote peer to access a private address directly.

```mermaid
flowchart LR
 A["Peer A behind NAT"] <-->|"Encrypted WebRTC packets"| T["TURN relay - public endpoint"]
 T <-->|"Encrypted WebRTC packets"| B["Peer B behind NAT or firewall"]
```

Suppose the TURN server gives A a relayed endpoint:

```text
TURN relayed candidate: 203.0.113.90:51000
```

A exchanges that candidate with B. The relay can forward permitted packets between A and B according to the TURN allocation and permissions. One or both peers may use relay candidates; TURN is not always exactly one common relay shared by both.

### Why does TURN matter in production?

- Restrictive NAT mappings or filtering can prevent direct peer connectivity.
- Corporate networks may block or restrict UDP.
- Public Wi-Fi and CGNAT introduce additional constraints.
- Users should still be able to join a call when a direct path is unavailable.

TURN may use UDP, TCP or TLS between a client and the TURN server, depending on deployment. No configuration can guarantee access through every network policy.

### TURN costs

Unlike a STUN server, a TURN server may transport the actual media traffic. It consumes server bandwidth and introduces another network path. A production deployment needs authentication, usage controls, capacity planning and monitoring.

For a normal browser-to-browser WebRTC session relayed through TURN, media remains encrypted between peers; TURN forwards the protected packets. The relay is not the same as an SFU that participates as a media endpoint.

---

## 4. ICE — Interactive Connectivity Establishment

ICE is the framework that gathers candidate network endpoints, exchanges them with the remote peer, tests potential paths and selects a working candidate pair.

It uses STUN and can use TURN. ICE is not called Internet Connectivity Established.

**ICE candidate:** A possible endpoint for sending or receiving traffic.

### Candidate types

| Type | Meaning | Example |
|---|---|---|
| host | Endpoint on a local interface | 192.168.1.10:54000 |
| srflx | External mapping learned from a STUN server | 198.51.100.10:62001 |
| prflx | Peer-reflexive endpoint learned during connectivity checks | Newly observed reachable mapping |
| relay | Endpoint allocated on TURN | 203.0.113.90:51000 |

Browsers may obscure local candidate hostnames using mDNS for privacy rather than exposing raw private IP addresses to the application. The ICE agent handles the network details.

## 5. Full example — two users in a call

Assume the signaling server has connected both users to the same room.

```mermaid
sequenceDiagram
 participant A as Peer A
 participant Sig as Signaling server
 participant B as Peer B
 participant S as STUN
 participant T as TURN
 A->>Sig: SDP offer
 Sig->>B: Forward offer
 B->>Sig: SDP answer
 Sig->>A: Forward answer
 A->>S: Gather mapped endpoint
 S-->>A: Reflexive candidate
 B->>S: Gather mapped endpoint
 S-->>B: Reflexive candidate
 opt Relay available
 A->>T: Allocate relay candidate
 T-->>A: Relay address
 end
 A->>Sig: Candidate information
 Sig->>B: Forward A candidates
 B->>Sig: Candidate information
 Sig->>A: Forward B candidates
 A->>B: ICE connectivity check
 B-->>A: Check response
 Note over A,B: Select a working pair, direct or relayed
```

The sequence is schematic: offer/answer, gathering, and candidate exchange commonly overlap rather than occurring strictly one after another. Connectivity checks can proceed as soon as enough information becomes available.

### Step 1 — Gather candidates

Each peer collects possible addresses through local interfaces, STUN, and configured TURN servers.

### Step 2 — Exchange candidates

The peers communicate candidates through a signaling channel (often WebSocket/Socket.IO). Candidate strings are not themselves media.

### Step 3 — Connectivity checks

ICE agents test candidate pairs using authenticated STUN messages. A candidate advertised as a public mapping is only a possibility until a pair actually passes checks.

### Step 4 — Nominate and use the pair

The controlling ICE agent nominates a suitable valid pair and both peers use the selected path. Direct candidates are normally preferred under common ICE policy, but policy, priorities and actual connectivity determine selection. An application can require relay-only connectivity when appropriate.

### Step 5 — Maintain connectivity

The WebRTC stack manages checks and consent/keepalive behavior. If the network changes or the selected path fails, recovery can involve an ICE restart and additional signaling.

**Trickle ICE:** Send candidates incrementally as they are discovered instead of waiting for all gathering to finish. It can reduce call setup time.

---

## 6. Three possible outcomes

```mermaid
flowchart TD
 A["Gather and exchange ICE candidates"] --> B["Check available pairs"]
 B --> C{"Local or direct path works?"}
 C -->|"Yes"| D["Direct media/data path"]
 C -->|"No"| E{"TURN relay path works?"}
 E -->|"Yes"| F["Relayed media/data path"]
 E -->|"No"| G["Connectivity fails - retry or show error"]
```

The real ICE process tests prioritized candidate pairs and is not literally a sequential try-STUN-then-TURN algorithm. Candidates may be gathered and checked in parallel. The chart illustrates the possible outcomes, not the exact protocol scheduler.

## 7. Example WebRTC configuration

```javascript
const peer = new RTCPeerConnection({
  iceServers: [
    { urls: "stun:stun.example.com:3478" },
    {
      urls: [
        "turn:turn.example.com:3478?transport=udp",
        "turns:turn.example.com:5349?transport=tcp"
      ],
      username: "short-lived-username",
      credential: "short-lived-credential"
    }
  ]
});

peer.onicecandidate = ({ candidate }) => {
  if (candidate) {
    // Send the candidate to the intended peer over signaling.
  }
};
```

These are placeholder server addresses and credentials, not usable hosted services. In production, create short-lived TURN credentials on an authorized backend and do not expose a long-term TURN shared secret to the browser. A TURN implementation such as coturn can be self-hosted or a managed service can be used.

An application usually uses a candidate callback to send data and addIceCandidate() to apply a received candidate. Queue remote candidates received before the remote session description is set.

## 8. STUN/TURN vs signaling server vs SFU

| Component | Main responsibility | Carries actual media? |
|---|---|---|
| Signaling server | Exchange offers, answers and candidates; manage rooms | Not normally |
| STUN server | Discover observed mappings / connectivity messages | No ordinary media relay |
| TURN server | Relay network packets when needed | Yes, if selected |
| ICE | Find a working route using candidates and checks | Not a server |
| SFU | Receive and selectively forward media tracks | Yes |
| MCU | Decode, combine and re-encode media | Yes |

A signaling server does not replace STUN or TURN. An SFU does not eliminate the need for ICE: browser-to-SFU connectivity may still require TURN.

## 9. Practical debugging

For my own WebRTC applications:

1. Inspect connectionState, iceConnectionState and iceGatheringState.
2. Confirm the signaling channel routes offers, answers and candidates to the correct peer.
3. Check whether remote descriptions are set before queued candidates are added.
4. Inspect getStats() for the selected/nominated candidate pair, candidate types, data transferred, packet loss and RTT. Stats fields vary with browser and transport.
5. Test across two separate networks as well as on one LAN.
6. Test a configured TURN path explicitly in a controlled environment using iceTransportPolicy: "relay", then restore the intended policy.
7. Monitor TURN availability and authentication; avoid publishing raw candidate IP logs containing unnecessary user information.

## Conclusion

STUN tells a client about externally observed network mappings. TURN provides a relay path. ICE is the mechanism selecting a working path. Together they help explain how WebRTC communication is possible even when devices are behind NAT and firewalls.

Next: [[08 - WebRTC Complete Guide]].

### References

- [RFC 8445 — ICE](https://datatracker.ietf.org/doc/rfc8445/)
- [RFC 8489 — STUN](https://www.rfc-editor.org/rfc/rfc8489)
- [RFC 8656 — TURN](https://www.rfc-editor.org/rfc/rfc8656)
- [MDN — WebRTC connectivity](https://developer.mozilla.org/en-US/docs/Web/API/WebRTC_API/Connectivity)
- [RFC 8835 — WebRTC transports](https://datatracker.ietf.org/doc/html/rfc8835)
