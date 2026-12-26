# How the Internet Works: From My Device to a Web Server

*A complete guide to computer networking, Internet infrastructure, packet transmission and network security.*

## 1. Introduction

Whenever we open a browser, search on Google, watch a YouTube video or access a website, our device communicates with another device through a collection of interconnected networks.

Multiple networking concepts work together to make this communication possible:

- **Addressing:** IP addresses, MAC addresses and ports.
- **Network organization:** Subnets, subnet masks and network prefixes.
- **Network infrastructure:** Routers, switches, access points and ISPs.
- **Communication protocols:** ARP, DHCP, DNS, TCP, UDP and HTTP.
- **Network security:** Firewalls, HTTPS and VPNs.
- **Data transmission:** Frames, packets, segments and physical signals.

Instead of understanding these as independent concepts, we can understand them as different components of one complete communication process.

## 2. Overall Internet architecture

```mermaid
flowchart TD
 subgraph LAN[Home Network — 192.168.1.0/24]
 A[Laptop — 192.168.1.10] --> R[Home Router — 192.168.1.1]
 B[Phone — 192.168.1.11] --> R
 C[TV — 192.168.1.12] --> R
 end
 R -->|WAN / Fiber| I[ISP — Jio / Airtel]
 I --> N[Internet — Interconnected Routers]
 N --> S[Google / Wikipedia — HTTPS Port 443]
```

The Internet is not a single centralized network or server. It is a **network of interconnected networks** that communicate using standardized protocols. Actual communication involves additional infrastructure and may follow different routes.

---

## 3. OSI Model — How networking responsibilities are divided

The **OSI (Open Systems Interconnection) model** is a conceptual framework that divides network communication into seven layers.

Each layer performs a particular responsibility.

```mermaid
flowchart TD
 A[7. Application — HTTP, DNS] --> B[6. Presentation — Representation, encryption, compression]
 B --> C[5. Session — Managing communication sessions]
 C --> D[4. Transport — TCP, UDP, ports]
 D --> E[3. Network — IP, routing, packets]
 E --> F[2. Data Link — MAC, frames, local delivery]
 F --> G[1. Physical — Bits and signals]
```

When a sender transmits data, it moves logically from Layer 7 toward Layer 1. At the receiver, the reverse process happens.

In actual Internet implementations, the TCP/IP model is more commonly used. OSI helps us understand the responsibilities, but real protocols do not always fit perfectly into individual OSI layers.

---

## 4. Physical Layer and Data Link Layer

### Physical Layer — Layer 1

The Physical Layer is responsible for transmitting raw bits through a physical medium.

| Technology | Physical medium | Signal |
|---|---|---|
| Ethernet | Copper cable | Electrical signals |
| Fiber optics | Optical fiber | Light signals |
| Wi-Fi | Air | Radio waves |
| Mobile data | Air | Cellular radio waves |

The Physical Layer defines how bits are represented, transmitted and received.

### Data Link Layer — Layer 2

The Data Link Layer organizes network-layer packets into frames for communication over a local link.

Its responsibilities include framing, local addressing, medium access control and error detection.

```text
Layer 2 — Data Link (simplified frame)
[Destination MAC | Source MAC | IP Packet | FCS]
                         ↓
Layer 1 — Physical
             1 0 1 1 0 0 1 0 1 1 0
                         ↓
Physical signal transmitted through the medium
```

**FCS (Frame Check Sequence):** An error-detection field used to detect corruption in a received frame, commonly calculated using CRC.

**NIC (Network Interface Card):** The hardware interface that enables a device to communicate over a network.

### Ethernet vs Wi-Fi

Both technologies span the Physical and Data Link layers, but they implement them differently.

| Feature | Ethernet | Wi-Fi |
|---|---|---|
| Standard | IEEE 802.3 | IEEE 802.11 |
| Medium | Cable or fiber | Radio waves |
| Frame format | Ethernet frame | 802.11 frame |
| Medium access | Modern switched full-duplex Ethernet | CSMA/CA |
| Addressing | MAC | MAC |

**Conclusion:** The Physical Layer transmits signals, while the Data Link Layer defines how data is organized and delivered over the local link.

---

## 5. IP Address, MAC Address and Port

These three identifiers perform different responsibilities during network communication.

| Identifier | Example | Responsibility |
|---|---|---|
| IP Address — Layer 3 | 192.168.1.10 | Which logical network interface is the packet addressed to? |
| MAC Address — Layer 2 | AA:BB:CC:11:22:33 | Which interface should receive the frame on the local link? |
| Port Number — Layer 4 | 443 | Which transport-layer service or application endpoint should receive the data? |

### IP Address

An IP address is a logical address assigned to a network interface for identification and routing within an IP network.

There are two major versions:

| Feature | IPv4 | IPv6 |
|---|---|---|
| Size | 32 bits | 128 bits |
| Blocks | 4 octets | 8 hextets |
| Representation | Decimal | Hexadecimal |
| Example | `192.168.1.10` | `2001:db8::10` |
| Address space | Approximately 4.3 billion | Approximately 3.4 × 10³⁸ |

Individual blocks of an IP address do not automatically represent a country, state, city or device. The network and host portions are determined by the network prefix.

### MAC Address

A MAC (Media Access Control) address is a link-layer address used by technologies such as Ethernet and Wi-Fi.

A laptop can have different MAC addresses for its Ethernet and Wi-Fi interfaces.

MAC addresses are used for local delivery, whereas IP addresses are used for logical addressing and routing across networks.

### Port Number

A port is a numerical identifier used by transport protocols such as TCP and UDP to distinguish communication endpoints.

| Service | Common port |
|---|---:|
| HTTP | 80 |
| HTTPS | 443 |
| SSH | 22 |
| DNS | 53 |
| FTP control | 21 |
| PostgreSQL | 5432 |
| MongoDB | 27017 |

```text
Laptop: 192.168.1.10:52143
Server: 203.0.113.50:443
```

The IP identifies the network endpoint, while the port helps identify the relevant transport-layer endpoint.

---

## 6. Public, Private, Static and Dynamic IP Addresses

### Public IP Address

A public IP address is an address that can be globally routed on the Internet, subject to network and security policies.

It is commonly allocated to customers or network infrastructure by an ISP or cloud provider.

### Private IP Address

A private IPv4 address is used inside private networks and is not directly routable on the public Internet.

Reserved private IPv4 ranges:

| Range | CIDR |
|---|---|
| 10.0.0.0 – 10.255.255.255 | `10.0.0.0/8` |
| 172.16.0.0 – 172.31.255.255 | `172.16.0.0/12` |
| 192.168.0.0 – 192.168.255.255 | `192.168.0.0/16` |

Different homes can use identical private IP addresses because their private networks are separate.

### Static and Dynamic IP

A **static IP** remains fixed until its configuration or assignment is changed.

A **dynamic IP** is automatically assigned and may change over time.

Public/private and static/dynamic are independent classifications.

| Type | Real-world example |
|---|---|
| Public static | Cloud server with a fixed public IP |
| Public dynamic | Residential Internet connection with a changing public IP |
| Private static | Local printer with a fixed IP |
| Private dynamic | Laptop receiving an IP through DHCP |

---

## 7. Network Prefix, Subnet and Subnet Mask

### Network Prefix

The network prefix identifies the network portion of an IP address.

Consider `192.168.1.10/24`. The `/24` indicates that the first 24 bits represent the network prefix.

```text
11000000.10101000.00000001 | 00001010
       Network (24 bits)  | Host (8 bits)
```

| Prefix | Network address | Subnet mask | Total addresses | Traditionally usable |
|---|---|---|---:|---:|
| /8 | 192.0.0.0 | 255.0.0.0 | 16777216 | 16777214 |
| /16 | 192.168.0.0 | 255.255.0.0 | 65536 | 65534 |
| /24 | 192.168.1.0 | 255.255.255.0 | 256 | 254 |
| /26 | 192.168.1.0 | 255.255.255.192 | 64 | 62 |
| /28 | 192.168.1.0 | 255.255.255.240 | 16 | 14 |

### Subnet

A subnet is a logical IP network containing a defined range of IP addresses.

For example, a university can organize its network into multiple subnets.

```mermaid
flowchart TD
 A[University Network — Router / Layer 3 Switch] --> B[CSE — 192.168.10.0/24]
 A --> C[Administration — 192.168.20.0/24]
 A --> D[Library — 192.168.30.0/24]
```

Subnetting helps organize networks, manage address allocation, limit broadcast domains when combined with appropriate Layer 2 segmentation, and enforce security policies.

### Subnet Mask

A subnet mask identifies which bits of an IPv4 address belong to the network portion.

```text
IP Address:    192.168.1.10
Subnet Mask:   255.255.255.0
Network:       192.168.1.0
CIDR:          /24
```

The network address is calculated using a bitwise AND operation between the IP address and subnet mask.

For a conventional `/24` subnet:

| Address | Purpose |
|---|---|
| `192.168.1.0` | Network address |
| `192.168.1.1` | Possible router address |
| `192.168.1.2 – 192.168.1.254` | Other usable addresses |
| `192.168.1.255` | Broadcast address |

There are 256 total addresses and 254 traditionally usable host addresses. This does not mean a physical router necessarily supports 254 connected devices.

### Subnet vs Wi-Fi

Wi-Fi is a communication technology, whereas a subnet is a logical IP network.

Devices connected through Wi-Fi and Ethernet can belong to the same subnet. Similarly, a main Wi-Fi network and guest Wi-Fi network can belong to different subnets.

---

## 8. Network Infrastructure

### Router

A router connects different IP networks and forwards packets between them using routing information.

### Switch

A Layer 2 switch connects devices within a local network and forwards Ethernet frames using MAC addresses.

It maintains a MAC address table that associates learned MAC addresses with switch ports.

### Hub

A hub is a basic Physical Layer device that repeats incoming signals to its other ports. Unlike a switch, it does not make forwarding decisions using MAC addresses.

### Access Point (AP)

An access point provides wireless connectivity to a network. It enables Wi-Fi devices to communicate with the underlying local network.

### Modem and ONT

A modem adapts signals for an access-network technology. An ONT (Optical Network Terminal) terminates a fiber-optic access connection and provides connectivity to customer equipment.

### Why does a home router perform so many functions?

A typical home networking device combines multiple functionalities inside one physical box.

| Function | Responsibility |
|---|---|
| Router | Connects networks |
| Switch | Connects LAN devices |
| Access Point | Provides Wi-Fi |
| DHCP Server | Assigns configuration |
| NAT | Translates addresses |
| Firewall | Filters traffic |

These functions are logically different, even though they may be implemented by the same device.

---

## 9. DHCP — Dynamic Host Configuration Protocol

When a device connects to a network, it needs network configuration before it can communicate normally.

DHCP automatically provides configuration such as:

| Configuration | Example |
|---|---|
| IP address | `192.168.1.10` |
| Subnet mask | `255.255.255.0` |
| Default gateway | `192.168.1.1` |
| DNS server | `8.8.8.8` |
| Lease duration | Configurable |

A typical initial DHCP address allocation follows the DORA process.

```mermaid
sequenceDiagram
 participant L as Laptop
 participant D as DHCP Server
 L->>D: Discover — Is a DHCP server available?
 D->>L: Offer — You can use 192.168.1.10
 L->>D: Request — I request this IP address
 D->>L: Acknowledgement — Configuration confirmed
```

DHCP eliminates the need to manually configure the IP address, subnet mask, gateway and DNS server on every device.

---

## 10. Default Gateway and Routing

### Default Gateway

A default gateway is the next-hop router used when a device does not have a more specific route to a destination.

```text
Laptop:          192.168.1.10/24
Default Gateway: 192.168.1.1
```

Suppose the laptop wants to communicate with two different destinations.

```mermaid
flowchart TD
 L[Laptop — 192.168.1.10] --> Q{Destination on local subnet?}
 Q -->|Yes| P[Phone — 192.168.1.20]
 Q -->|No| G[Default Gateway — 192.168.1.1]
 G --> S[Remote Server — 203.0.113.50]
```

**Same subnet:** The laptop resolves the phone's MAC address and delivers the packet locally, without IP routing through the default gateway.

**Different subnet:** The laptop resolves the gateway's MAC address and sends the packet to the router. The destination IP remains the server's IP.

### Routing Table

A routing table contains information about destination networks and their next hops.

A simplified laptop routing table:

| Destination network | Next hop |
|---|---|
| `192.168.1.0/24` | Directly connected |
| `0.0.0.0/0` | `192.168.1.1` |

`0.0.0.0/0` represents the IPv4 default route.

Routers generally use **longest prefix matching**, selecting the most specific matching destination prefix.

### How is the final destination detected?

When the selected route indicates that the destination is on a directly connected Ethernet or Wi-Fi network, the last router can resolve the destination IP to its local MAC address and deliver the frame.

The destination device then processes the packet addressed to its IP.

The router never compares an IP address with a MAC address.

---

## 11. ARP — Address Resolution Protocol

ARP resolves an IPv4 address into a corresponding link-layer address on a local network.

For example, a laptop knows the gateway's IP address but does not know its MAC address.

```text
Laptop:
Who has 192.168.1.1?
Please tell me your MAC address.

Router:
192.168.1.1 belongs to me.
My MAC is AA:BB:CC:DD:EE:FF.
```

The laptop stores this mapping in its ARP cache.

ARP requests normally remain within the local broadcast domain and do not travel across routers.

For IPv6, a protocol called **NDP (Neighbor Discovery Protocol)** performs related functions.

---

## 12. NAT — Network Address Translation

Private IPv4 addresses cannot be directly routed across the public Internet.

NAT allows a device such as a home router to translate private addresses into other addresses, commonly a public IPv4 address.

```mermaid
flowchart LR
 A[Laptop — 192.168.1.10] --> R[Router — NAT]
 B[Phone — 192.168.1.11] --> R
 C[TV — 192.168.1.12] --> R
 R --> I[Internet — Public IP 49.36.120.8]
```

Multiple private devices share one public IP. The router can distinguish different connections by maintaining a translation table involving IP addresses, ports and protocols.

| Internal endpoint | Translated endpoint |
|---|---|
| `192.168.1.10:52143` | `49.36.120.8:62001` |
| `192.168.1.11:52143` | `49.36.120.8:62002` |
| `192.168.1.12:53000` | `49.36.120.8:62003` |

This particular form of NAT is commonly called **PAT (Port Address Translation)** or NAPT.

When the response arrives, the router uses its translation state to deliver the response to the appropriate internal device.

---

## 13. ISP — Internet Service Provider

An ISP is an organization that provides connectivity to the Internet.

Examples include Jio, Airtel, BSNL and Vi.

An ISP operates networking infrastructure such as access networks, aggregation routers, core routers and connections to other Internet networks.

```text
Home Router
     │
     ▼
ISP Access Network
     │
     ▼
ISP Aggregation Network
     │
     ▼
ISP Core Network
     │
     ▼
Other Internet Networks
     │
     ▼
Destination Server
```

### CGNAT — Carrier-Grade NAT

Due to the limited number of public IPv4 addresses, ISPs may allow multiple customers to share a single public IPv4 address.

This is called CGNAT.

```text
Home A ──┐
         │
Home B ──┼── ISP CGNAT ── Public IP ── Internet
         │
Home C ──┘
```

In this situation, even the WAN address of a home router may not be a globally routable public IP.

IPv6 can provide globally routable addresses without requiring this kind of address sharing.

### IP address and location tracking

An IP address does not directly contain a person's country, city, street address or identity.

IP geolocation databases estimate geographical locations using information associated with IP address ranges.

For lawful subscriber identification, ISP records may be required to correlate information such as the public IP, timestamp, session records and, in CGNAT situations, relevant port information.

Even identifying the subscriber does not necessarily identify the person who was using the connection.

---

## 14. How Mobile Data Works Without a Home Router

Mobile data uses cellular radio infrastructure instead of a home Wi-Fi access point.

```mermaid
flowchart TD
 subgraph W[Home Wi-Fi]
 A[Laptop / Phone] --> B[Home Router] --> C[Fixed-line ISP] --> D[Internet]
 end
 subgraph M[Mobile Data]
 E[4G / 5G Phone] --> F[Cell Tower] --> G[Mobile Core] --> H[Internet]
 end
```

The SIM helps authenticate the subscriber to the mobile network. The mobile operator establishes a data session and provides IP connectivity.

| Term | Meaning |
|---|---|
| SIM | Subscriber Identity Module |
| Base Station | Provides cellular radio connectivity |
| RAN | Radio Access Network connecting devices to the mobile core |
| Mobile Core | Manages subscriber sessions, connectivity and traffic forwarding |
| Backhaul | Connects base stations to other operator infrastructure |
| UPF | User Plane Function that handles user-data forwarding in 5G networks |

A home router is not required because the mobile operator's infrastructure performs the necessary network connectivity and gateway functions.

---

## 15. DNS — Domain Name System

Humans prefer domain names, while IP networks use IP addresses for packet delivery.

DNS resolves domain names to information such as IPv4 and IPv6 addresses.

```text
wikipedia.org → DNS → Destination IP Address
```

If the answer is not already cached, a recursive DNS resolver can consult the DNS hierarchy.

```mermaid
sequenceDiagram
 participant B as Browser / OS
 participant R as Recursive Resolver
 participant Root as Root DNS
 participant T as .org TLD
 participant A as Authoritative DNS
 B->>R: wikipedia.org?
 R->>Root: Where is .org?
 Root-->>R: TLD referral
 R->>T: Where is Wikipedia?
 T-->>R: Authoritative referral
 R->>A: IP address records?
 A-->>R: DNS answer
 R-->>B: IP address
```

**Recursive resolver:** Obtains DNS answers on behalf of the client.

**Root server:** Directs the resolver toward the appropriate top-level domain servers.

**TLD server:** Provides delegation information for domains under extensions such as `.com` and `.org`.

**Authoritative DNS server:** Provides authoritative DNS records for a domain.

DNS resolves the domain. It does not transport the webpage itself.

---

## 16. TCP, UDP, HTTP and HTTPS

### TCP — Transmission Control Protocol

TCP provides reliable, ordered delivery of a stream of bytes between communication endpoints.

It uses sequence numbers, acknowledgements, retransmissions, flow control and congestion control.

Before normal TCP data transmission begins, a connection is established using a three-way handshake.

```mermaid
sequenceDiagram
 participant C as Client
 participant S as Server
 C->>S: SYN
 S->>C: SYN-ACK
 C->>S: ACK
 Note over C,S: Connection established
```

### UDP — User Datagram Protocol

UDP is a connectionless transport protocol that does not itself guarantee delivery, ordering or retransmission.

| TCP | UDP |
|---|---|
| Connection-oriented | Connectionless |
| Reliable byte stream | Best-effort datagrams |
| Ordered delivery | No built-in ordering guarantee |
| Retransmission | No built-in retransmission |
| HTTP/1.1, HTTP/2, SSH | DNS, real-time media, QUIC |

Applications can implement additional reliability mechanisms over UDP.

### HTTP — Hypertext Transfer Protocol

HTTP is an application-layer protocol used for communication between web clients and servers.

```http
GET /wiki/Computer_network HTTP/1.1
Host: en.wikipedia.org
```

### HTTPS

HTTPS is HTTP communication protected using TLS.

**TLS (Transport Layer Security)** provides encryption, integrity protection and authentication of the communication endpoint.

Modern HTTP/3 uses QUIC over UDP instead of TCP, with TLS security integrated into QUIC.

---

## 17. Encapsulation and Decapsulation

When data moves down the networking layers, protocols add information needed for their responsibilities.

This process is called **encapsulation**.

```text
Application data:          [HTTP / TLS Data]
Transport — Segment:       [TCP | Data]
Network — Packet:          [IP | TCP | Data]
Data Link — Frame:         [L2 Header | IP | TCP | Data | FCS]
Physical Layer:            Bits and signals
```

At the receiver, the relevant protocol information is processed and removed as data moves upward through the layers. This is called **decapsulation**.

| Layer | Data unit |
|---|---|
| Application | Data |
| Transport | TCP segment / UDP datagram |
| Network | IP packet |
| Data Link | Frame |
| Physical | Bits represented as signals |

---

# 18. Complete Real-World Example — Opening Google and Wikipedia

Now we can combine all the networking concepts discussed above.

Suppose I open Google Chrome and search for **Computer Networking Wikipedia**.

There are two separate web interactions:

First, Chrome communicates with Google to obtain search results. When I click the Wikipedia result, Chrome establishes communication with Wikipedia's web infrastructure.

For simplicity, assume IPv4, home Wi-Fi, ordinary home NAT, HTTPS over TCP, no cached DNS records and no existing reusable connections.

### Step 1 — Connect to the home network

The laptop connects to the Wi-Fi access point.

DHCP provides the network configuration.

```text
Laptop IP:       192.168.1.10
Subnet Mask:     255.255.255.0
Default Gateway: 192.168.1.1
DNS Server:      8.8.8.8
```

### Step 2 — Search using Chrome

Chrome interprets the entered text as a search query and prepares to communicate with the configured search engine, Google in this example.

### Step 3 — DNS resolution

Chrome or the operating system obtains the IP address associated with Google's domain.

### Step 4 — Routing decision

The operating system checks its routing table.

Since Google's IP is outside the local subnet, the laptop selects its default gateway.

### Step 5 — ARP resolution

The laptop resolves the gateway's IPv4 address to its MAC address, unless the mapping is already cached.

### Step 6 — TCP and TLS connection

The laptop establishes a TCP connection to the server's port 443 and then establishes TLS security.

### Step 7 — Data encapsulation

The HTTP request is protected by TLS and carried using TCP, IP and Wi-Fi framing.

### Step 8 — Physical transmission

The Wi-Fi interface transmits the frame as radio signals.

### Step 9 — Home router processing

The router receives the frame, processes the IP packet, applies routing and firewall policies, and performs NAT where required.

### Step 10 — ISP and Internet routing

The ISP forwards the packet through its infrastructure and interconnected Internet networks toward the destination.

### Step 11 — Google processes the request

Google's web infrastructure receives and processes the search query and returns search results.

### Step 12 — Wikipedia communication

When I click a Wikipedia result, the browser performs a similar communication process for Wikipedia.

### Step 13 — Response and rendering

The response travels back through the network. NAT state helps the home router identify the internal device, and the laptop processes the response through its protocol stack.

Chrome renders the received HTML, CSS, JavaScript and other resources.

## Complete packet journey visualization

```mermaid
flowchart TD
 A[Chrome — Creates HTTP request] --> B[DNS + Connection Setup — DNS, TCP and TLS]
 B --> C[Transport Layer — Source and destination ports]
 C --> D[Network Layer — Source and destination IP addresses]
 D --> E[Data Link + Physical — Frames and radio signals]
 E --> F[Home Router — Firewall, NAT and routing]
 F --> G[ISP Network — Internet connectivity]
 G --> H[Internet Routers — Forward using IP prefixes]
 H --> I[Web Server — Processes request and generates response]
```

## How addresses change during the journey

Assume the destination server's IP is `203.0.113.50`, an illustrative address.

| Location | Source IP | Destination IP |
|---|---|---|
| Laptop | 192.168.1.10 | 203.0.113.50 |
| Before home NAT | 192.168.1.10 | 203.0.113.50 |
| After home NAT | 49.36.120.8 | 203.0.113.50 |
| ISP network | 49.36.120.8 | 203.0.113.50 |
| Destination server | 49.36.120.8 | 203.0.113.50 |

On Ethernet-style links, MAC addresses change when a router creates a new outgoing frame.

```mermaid
flowchart TD
 A[Laptop] -->|Laptop MAC to Router MAC| B[Home Router — NAT + forwarding]
 B -->|Router MAC to Next-hop MAC| C[Internet Router — IP forwarding]
 C -->|Last router MAC to Server MAC| D[Destination Server]
```

Destination IP remains `203.0.113.50` in this simplified example.

The key conclusion is that IP addressing provides end-to-end logical addressing, while link-layer addressing supports delivery over individual local links.

---

# 19. Firewall — Network Security

A firewall is a hardware or software security mechanism that monitors and controls network traffic according to predefined security policies.

### Why do we need a firewall?

Being connected to a network does not mean every other device should be permitted to access our services.

A firewall reduces unnecessary network exposure, prevents unauthorized connections, restricts access between networks and controls incoming and outgoing traffic.

```mermaid
flowchart TD
 A[Network Traffic] --> B[Firewall — Evaluate security rules]
 B --> C[ALLOW — Permitted traffic]
 B --> D[BLOCK — Unauthorized traffic]
```

### Firewall rules

A firewall can evaluate source IP, destination IP, source port, destination port, protocol, traffic direction and connection state.

Advanced firewalls can also evaluate application-level information, depending on configuration and encryption.

### Inbound and outbound traffic

Inbound traffic enters a device or network. Outbound traffic leaves a device or network.

A stateful firewall can permit responses belonging to an established outbound connection while blocking unrelated inbound connection attempts.

### Types of firewalls

| Type | Responsibility |
|---|---|
| Packet filtering firewall | Evaluates packet headers against rules |
| Stateful firewall | Tracks the state of network connections |
| Application-layer firewall | Evaluates application-level communication |
| NGFW | Combines advanced application and threat inspection |
| WAF | Protects web applications by inspecting HTTP traffic |

### Practical firewall example

| Traffic | Direction | Destination port | State | Decision |
|---|---|---|---|---|
| Chrome requests Wikipedia | Outbound | TCP 443 | New | Allow — outbound HTTPS permitted |
| Wikipedia returns a response | Inbound | TCP 52143 | Established | Allow — existing permitted connection |
| Unknown external device initiates SSH | Inbound | TCP 22 | New | Block — unsolicited inbound SSH not permitted |
| Laptop requests DNS | Outbound | UDP 53 | New | Allow — outbound DNS permitted |

Illustrative firewall policy. Actual rules vary by network.

### Firewall limitations

A firewall cannot guarantee complete security. Traffic permitted by the firewall may still contain malicious content or exploit a vulnerable application.

Authentication, software updates, encryption, antivirus and monitoring remain necessary.

---

# 20. VPN — Virtual Private Network

A VPN creates a logical private communication network over existing network infrastructure. Common remote-access and consumer VPNs use encrypted tunnels to protect traffic between VPN endpoints.

### Normal Internet vs VPN

```mermaid
flowchart TD
 subgraph N[Without VPN]
 A[Laptop] --> B[Home Router — NAT] --> C[ISP] --> D[Website — Sees ISP public IP]
 end
 subgraph V[With VPN]
 E[Laptop — VPN Client] --> F[Home Router — NAT] --> G[ISP] --> H[VPN Server — Tunnel endpoint] --> I[Website — Sees VPN exit IP]
 E -. Encrypted VPN tunnel .-> H
 end
```

The encrypted tunnel begins at the VPN client on the laptop, travels through the home router and ISP, and ends at the VPN server.

### Why is it called virtual?

A VPN creates a logical network connection using software instead of requiring a dedicated physical cable between the client and remote network.

The VPN client commonly creates a virtual network interface and assigns or configures a VPN-side IP address.

```text
Physical Wi-Fi Interface: 192.168.1.10
Virtual VPN Interface:    10.8.0.2
VPN Gateway:              10.8.0.1
```

### How VPN tunneling works

The VPN software encapsulates the original network packet inside VPN protocol traffic.

```text
Outer VPN Packet
┌──────────────────────────────────────────────┐
│ Outer destination: VPN server IP             │
│ Encrypted VPN Payload                        │
│ ┌──────────────────────────────────────────┐ │
│ │ Original IP Packet                       │ │
│ │ Destination: Website IP                  │ │
│ │ TCP 443 + TLS-protected HTTP data         │ │
│ └──────────────────────────────────────────┘ │
└──────────────────────────────────────────────┘
```

The ISP forwards the outer packet toward the VPN server. The VPN server removes the tunnel encapsulation and forwards the original traffic toward its destination.

### What can each party see?

| Party | VPN disabled | VPN enabled |
|---|---|---|
| Public source IP seen by website | 49.36.120.8 — ISP-assigned public IP | 203.0.113.80 — VPN exit IP |
| ISP | Can generally observe destination IPs and network metadata, but not HTTPS-encrypted application content. | Sees the connection to the VPN endpoint, timing and traffic volume. Normally cannot read the encrypted inner packets. |
| VPN Provider | Not involved in this connection. | Can potentially observe the client's connection and outgoing destination metadata. HTTPS content remains separately encrypted. |
| Website | Sees the Internet connection's public source IP and application-level information provided to it. | Sees the VPN exit IP and can still recognize accounts, cookies and browser characteristics. |

Assumes a correctly configured full-tunnel VPN and HTTPS website. Addresses are illustrative.

### Full-tunnel vs Split-tunnel VPN

| Full tunnel | Split tunnel |
|---|---|
| Routes most Internet traffic through the VPN | Routes selected traffic through the VPN |
| Common in consumer VPNs | Common in corporate environments |
| Website usually sees VPN exit IP | Other traffic can use the normal Internet path |

### Types of VPN

**Remote-access VPN:** Connects an individual device to a remote private network.

**Site-to-site VPN:** Connects two separate networks through a logical tunnel.

**Consumer VPN:** Routes selected or general Internet traffic through a VPN provider's infrastructure.

Common VPN technologies include WireGuard, OpenVPN and IPsec.

### Corporate VPN example

Suppose a company's internal database has a private IP address of `10.20.0.50`.

An authorized employee working from home can connect to the company's VPN gateway and access permitted internal resources.

```text
Employee Laptop
       │
       │ Encrypted VPN Tunnel
       ▼
Company VPN Gateway
       │
       ▼
Company Private Network
       │
       ├── Internal Website
       ├── Database
       └── Development Server
```

VPN access remains subject to authentication, firewall rules and authorization policies.

### VPN limitations

A VPN does not provide complete anonymity. Websites can still recognize logged-in users, cookies and other identifying information.

It does not change the user's physical location, prevent every type of tracking or replace application security.

---

## 21. HTTPS vs VPN vs Firewall vs NAT

These technologies solve different problems.

| Technology | Main responsibility |
|---|---|
| HTTPS | Protect web communication between client and HTTPS endpoint |
| VPN | Create a protected logical tunnel between VPN endpoints |
| Firewall | Allow or block traffic according to security policies |
| NAT | Translate network addresses and sometimes ports |
| Router | Forward packets between networks |
| Antivirus | Detect and handle malicious software |

```text
         ┌──────── HTTPS encryption ──────────┐
         │                                    │
      Laptop ───── VPN Server ─────────── Website
         │              │
         └─ VPN tunnel ─┘
```

When using HTTPS over a VPN, the original HTTPS protection extends from the browser to the website's HTTPS endpoint. The additional VPN encryption protects the traffic between the VPN client and VPN server.

---

## 22. Final Networking Terminology Cheat Sheet

| Term | Responsibility in simple words |
|---|---|
| OSI | Divides networking into seven conceptual layers |
| Protocol | Defines rules for communication |
| NIC | Connects a device to a network |
| IP | Logical addressing and packet routing |
| IPv4 | 32-bit IP addressing |
| IPv6 | 128-bit IP addressing |
| MAC | Local-link addressing |
| Port | Identifies a transport-layer endpoint |
| Subnet | Defines a logical IP network |
| Subnet mask | Separates IPv4 network and host portions |
| CIDR | Represents IP network prefixes |
| LAN | Local Area Network |
| WAN | Wide Area Network |
| Router | Connects and forwards packets between networks |
| Switch | Forwards local Ethernet frames |
| Hub | Repeats physical signals |
| Access Point | Provides wireless network connectivity |
| Gateway | Next hop toward other networks |
| Routing table | Stores destination network and next-hop information |
| ARP | Resolves local IPv4 addresses to link-layer addresses |
| NDP | IPv6 neighbor and router discovery |
| DHCP | Automatically provides network configuration |
| DNS | Resolves domain names to DNS records |
| NAT | Translates network addresses |
| PAT | Translates addresses and transport ports |
| CGNAT | ISP-level public IPv4 address sharing |
| ISP | Provides Internet connectivity |
| TCP | Reliable, ordered byte-stream transport |
| UDP | Connectionless datagram transport |
| HTTP | Web communication protocol |
| HTTPS | HTTP protected using TLS |
| TLS | Encryption, integrity and endpoint authentication |
| QUIC | Secure transport protocol built over UDP |
| Packet | Network-layer data unit |
| Frame | Data Link Layer data unit |
| Segment | TCP data unit |
| Encapsulation | Wraps data with protocol information |
| Decapsulation | Processes and removes protocol information |
| Hop | A forwarding step along a network path |
| TTL | Limits the lifetime of an IPv4 packet across routers |
| Firewall | Enforces network traffic security rules |
| VPN | Creates a logical private network or protected tunnel |
| Proxy | Acts as an intermediary for communication |
| DMZ | Network zone for controlled exposure of services |
| IP Geolocation | Estimates geographical location from IP information |

---

## 23. Final Conclusion

Computer networking is a combination of multiple technologies and protocols that work together to enable communication between devices.

When a device accesses a website, DHCP provides its network configuration, DNS resolves the domain name, the routing table determines the next hop, ARP resolves local IPv4 addresses, TCP or another transport protocol manages communication, IP provides logical addressing, and the Data Link and Physical layers transmit data across local links.

Routers forward packets between networks, NAT enables address translation, and ISPs provide access to the interconnected infrastructure of the Internet.

Security mechanisms such as firewalls control network access, HTTPS protects web communication, and VPNs provide protected tunnels over existing network infrastructure.

All these concepts are interconnected, rather than independent technologies.

### Complete networking mental model

| Concept | Question answered |
|---|---|
| DHCP | What is my network configuration? |
| DNS | What is the destination's IP address? |
| Subnet | Is the destination on my local network? |
| Gateway | Where should I send remote traffic? |
| ARP | What is the local next hop's MAC address? |
| TCP / UDP | How is data transported between endpoints? |
| IP | Where is the packet going? |
| MAC | Who receives the frame on this link? |
| Physical Layer | How are the bits physically transmitted? |
| Router | Where should the packet be forwarded next? |
| NAT | Which addresses or ports require translation? |
| ISP | How do I connect to other Internet networks? |
| Firewall | Should this traffic be permitted? |
| HTTPS | How is web communication protected? |
| VPN | How can traffic travel through a protected tunnel? |

---

## Appendix — Recommended note organization

Keep this article as a separate consolidated note.

```text
Computer Networking/
├── Physical Layer, Data Link Layer, MAC & ARP.md
├── IP Addressing, Subnet & Subnet Mask.md
├── Network Infrastructure & Internet Communication.md
├── Network Security - Firewall, VPN & HTTPS.md
└── How the Internet Works - Complete Networking Guide.md
```

Obsidian internal links:

- [[Physical Layer, Data Link Layer, MAC & ARP]]
- [[IP Addressing, Subnet & Subnet Mask]]
- [[Network Infrastructure & Internet Communication]]
- [[Network Security - Firewall, VPN & HTTPS]]
- [[How the Internet Works - Complete Networking Guide]]

The first four notes explain individual concepts. The fifth note connects everything using a real-world example and serves as the final consolidated knowledge and blog article.

### Important corrections to existing notes

| Existing understanding | Correct understanding |
|---|---|
| Wi-Fi and Ethernet use the same Layer 2 frame structure. | Wi-Fi uses IEEE 802.11 frames, while Ethernet uses IEEE 802.3/Ethernet frames. |
| MAC addresses are permanently fixed in hardware. | They may have factory-assigned addresses, but software can override or randomize them. |
| Every physical router port has a separate MAC address. | It depends on the router architecture. Multiple switched LAN ports can share a logical LAN interface. |
| MAC addressing is used at every Internet hop. | Link-layer addressing is used at each link, but not every link uses Ethernet-style MAC addresses. |
| The IP header never changes during transmission. | TTL changes at routers, and NAT can modify IP addresses and ports. |
| Wi-Fi always uses RTS/CTS and ACK for every transmission. | RTS/CTS is optional, and not every type of Wi-Fi frame requires an acknowledgement. |
| ARP is performed at every hop for every packet. | ARP results are cached and reused. IPv6 uses Neighbor Discovery instead of ARP. |

All example IP addresses, network configurations and routes are illustrative rather than measurements of the actual network.
