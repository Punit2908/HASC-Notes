# Session 16: Sniffing and Network Traffic Analysis

**Course:** Ethical Hacking  
**Duration:** 3–3.5 Hours  
**Level:** Beginner to Intermediate  
**Made by:** Punit Jangra

---

# 1. Learning Objectives

By the end of this session, students should be able to:

1. Explain network sniffing and packet analysis.
2. Understand how data travels across a network.
3. Explain Ethernet frames, IP packets, TCP segments, and UDP datagrams.
4. Understand the purpose of network protocols and ports.
5. Capture network traffic using Wireshark.
6. Capture network traffic using tcpdump.
7. Apply capture filters and display filters.
8. Analyze DNS queries, TCP connections, and HTTP traffic.
9. Understand why HTTPS protects network communication.
10. Identify basic indicators of suspicious network activity.

---

# PART 1: Introduction to Network Sniffing

## 2. What Is Network Sniffing?

Network sniffing is the process of capturing and examining data packets travelling through a network.

Every time you:

- Open a website.
- Send a WhatsApp message.
- Download a file.
- Watch a video.
- Connect to a server.

Your device exchanges data with other devices through a network.

A network sniffer captures packets and helps us understand what is happening during that communication.

### Real-world analogy

Imagine a road with hundreds of vehicles travelling between different cities.

A traffic monitoring camera observes:

- Which vehicles are passing.
- Where they are coming from.
- Where they are going.
- When they are travelling.
- How frequently they appear.

A network sniffer performs a similar job, but instead of observing vehicles, it captures network packets.

It can help answer questions such as:

- Which IP address is communicating with my computer?
- Which protocol is being used?
- Which DNS server is receiving queries?
- Is a device repeatedly contacting an unfamiliar server?
- Is a connection repeatedly failing?

## 3. What Is a Packet?

A packet is a formatted unit of data transmitted across a network.

For example, when you open a website, your computer may exchange many packets with the website's server.

A simplified packet contains:

| Component | Meaning |
|---|---|
| Source IP | Address of the sender |
| Destination IP | Address of the receiver |
| Protocol | Communication protocol |
| Source Port | Port used by the sender |
| Destination Port | Port used by the receiver |
| Payload | Data being carried |

### Example

Suppose your computer visits a website hosted at `93.184.216.34`.

A simplified packet might look like this:

```text
Source IP:      192.168.1.10
Destination IP: 93.184.216.34
Protocol:       TCP
Source Port:    51520
Destination:    443
```

This tells us that a device on the local network is communicating with a remote server using TCP port 443.

Port 443 is commonly used for HTTPS.

**Important:** The example is illustrative. Actual packet details depend on the connection, network configuration, and protocol.

---

# PART 2: How Network Communication Works

## 4. Understanding the Network Layers

Before capturing packets, students need to understand what they are looking at.

Network communication is commonly explained using the TCP/IP model.

| Layer | Responsibility | Examples |
|---|---|---|
| Application | Provides network services to applications | HTTP, DNS, SSH |
| Transport | Handles communication between applications | TCP, UDP |
| Internet | Handles logical addressing and routing | IPv4, IPv6 |
| Network Access | Handles communication over the local network | Ethernet, Wi-Fi |

### Example: Opening a Website

Suppose you open:

```text
https://example.com
```

Your computer performs several operations:

1. DNS helps find the IP address associated with the domain.
2. TCP establishes a connection when TCP is used.
3. TLS helps establish an encrypted session.
4. HTTP exchanges the web request and response.
5. Network packets carry the data between devices.

This process involves multiple protocols working together.

## 5. Ethernet Frame, IP Packet and TCP Segment

Students often use the word packet for everything. Technically, different network layers have different names for their data units.

| Layer | Data unit |
|---|---|
| Network Access | Frame |
| Internet | Packet |
| Transport (TCP) | Segment |
| Transport (UDP) | Datagram |

### How encapsulation works

When an application sends data, each network layer adds information needed for communication.

```text
Application Data
       |
       v
TCP Header + Application Data
       |
       v
IP Header + TCP Segment
       |
       v
Ethernet Header + IP Packet
       |
       v
       Network
```

At the receiving end, the process is reversed. This is called decapsulation.

## 6. TCP vs UDP

### TCP: Transmission Control Protocol

TCP provides reliable, connection-oriented communication.

It includes mechanisms for:

- Establishing connections.
- Acknowledging received data.
- Retransmitting missing data.
- Maintaining data order.
- Detecting transmission errors.

Common uses include:

- HTTPS over TCP.
- SSH.
- Email protocols.
- File transfers.

### UDP: User Datagram Protocol

UDP provides connectionless communication with less protocol overhead.

It does not provide TCP-style delivery acknowledgements and retransmission guarantees.

Common uses include:

- DNS queries.
- Voice and video communication.
- Online gaming.
- Streaming and real-time applications.

### Comparison

| TCP | UDP |
|---|---|
| Connection-oriented | Connectionless |
| Reliable delivery mechanisms | No built-in delivery guarantee |
| Maintains ordered delivery | Does not guarantee ordering |
| More protocol overhead | Less protocol overhead |
| Used by SSH and HTTP/1.1 or HTTP/2 over TCP | Used by DNS queries and many real-time applications |

**Important:** HTTP/3 uses QUIC over UDP rather than TCP. Students should understand that application protocols do not always use the same transport protocol.

---

# PART 3: Understanding TCP Handshake

## 7. What Is the TCP Three-Way Handshake?

Before two devices exchange data over a new TCP connection, they normally establish the connection using a three-way handshake.

There are three steps:

1. SYN
2. SYN-ACK
3. ACK

### Step 1: SYN

The client sends a SYN packet to request a connection.

### Step 2: SYN-ACK

The server responds with SYN-ACK to acknowledge the request and indicate that it is ready.

### Step 3: ACK

The client sends ACK to complete the handshake.

### Diagram

```text
          CLIENT                  SERVER
             |                       |
             |------ SYN ----------->|
             |                       |
             |<----- SYN-ACK --------|
             |                       |
             |------ ACK ----------->|
             |                       |
             |   Connection Ready    |
```

### Why is this important in traffic analysis?

When examining packets in Wireshark, students may see:

- SYN packets.
- SYN-ACK packets.
- ACK packets.
- Connection resets.
- Retransmissions.

These observations help analysts understand whether a connection was established successfully or experienced problems.

---

# PART 4: Introduction to Network Sniffing Tools

## 8. Tools Used in Network Traffic Analysis

| Tool | Purpose |
|---|---|
| Wireshark | Graphical packet capture and analysis |
| tcpdump | Command-line packet capture |
| TShark | Command-line version of Wireshark's analysis engine |
| NetworkMiner | Network forensic analysis |
| Zeek | Network security monitoring and protocol analysis |

For this session, we will focus on Wireshark and tcpdump.

## 9. Installing Wireshark and tcpdump

### Arch Linux

```bash
sudo pacman -Syu
sudo pacman -S wireshark-qt wireshark-cli tcpdump
```

If the package names differ in your configured repositories, check availability:

```bash
pacman -Ss wireshark
pacman -Ss tcpdump
```

### Debian / Ubuntu / Kali

```bash
sudo apt update
sudo apt install wireshark tcpdump
```

During Wireshark installation on Debian-based systems, you may be asked whether non-root users should be allowed to capture packets.

Only enable this for trusted users who need the permission.

### Verify installation

```bash
wireshark --version
tcpdump --version
```

---

# PART 5: Discovering Network Interfaces

## 10. What Is a Network Interface?

A network interface is the point through which a device connects to a network.

Examples:

- Ethernet interface.
- Wi-Fi interface.
- Loopback interface.

Linux commonly uses interface names such as:

```text
lo
eth0
enp2s0
wlan0
wlp1s0
```

Actual names depend on the device.

### Practical 1: List Network Interfaces

Run:

```bash
ip link show
```

To display IP addresses:

```bash
ip addr show
```

To display the available interfaces using tcpdump:

```bash
sudo tcpdump -D
```

### Understanding the loopback interface

The loopback interface is normally called:

```text
lo
```

Its IPv4 address is:

```text
127.0.0.1
```

It allows a computer to communicate with itself.

We will use loopback for our first packet-capture exercise because it does not require capturing other people's network traffic.

---

# PART 6: Wireshark Practical

## 11. What Is Wireshark?

Wireshark is a graphical network protocol analyzer.

It captures packets and displays detailed information about them.

It is used by:

- Network administrators.
- Cybersecurity analysts.
- Penetration testers.
- Incident responders.
- Network engineers.

### Main Sections of Wireshark

When Wireshark opens, students should identify three main sections.

**1. Packet List**

Displays captured packets in rows.

Common columns:

- No.
- Time
- Source
- Destination
- Protocol
- Length
- Info

**2. Packet Details**

Displays the selected packet's protocol structure.

For example:

```text
Frame
Ethernet II
Internet Protocol Version 4
Transmission Control Protocol
Hypertext Transfer Protocol
```

**3. Packet Bytes**

Displays the raw packet data in hexadecimal and ASCII representations.

## 12. Practical 2: Capture Your First Packets

### Step 1: Open Wireshark

```bash
wireshark
```

Select the loopback interface:

```text
lo
```

Start capturing.

### Step 2: Generate Network Traffic

Open another terminal and run:

```bash
ping -c 4 127.0.0.1
```

You should see packet activity in Wireshark.

### Step 3: Stop the Capture

Click the red stop button.

### Step 4: Inspect the Packets

Select an ICMP packet.

Expand:

```text
Internet Protocol Version 4
Internet Control Message Protocol
```

Observe:

- Source IP.
- Destination IP.
- ICMP type.
- ICMP code.
- Packet length.

### What is ICMP?

ICMP stands for Internet Control Message Protocol.

It is used for network diagnostics and error reporting.

The `ping` command uses ICMP Echo Request and Echo Reply messages when using IPv4.

### Expected observation

You should see ICMP Echo Request packets and corresponding Echo Reply packets.

This confirms that you have captured and examined network traffic.

---

# PART 7: Generating More Useful Traffic

## 13. Practical 3: Capture DNS Traffic

DNS stands for Domain Name System.

It translates domain names into IP addresses.

For example:

```text
example.com → IP Address
```

Without DNS, users would need to remember IP addresses instead of website names.

### Generate a DNS Query

Run:

```bash
dig example.com
```

If `dig` is not installed on Arch:

```bash
sudo pacman -S bind
```

On Debian-based systems:

```bash
sudo apt install dnsutils
```

### Capture the traffic

Start Wireshark capture on your active network interface, then run:

```bash
dig example.com
```

Stop the capture after the query completes.

Apply this display filter:

```text
dns
```

### What should students observe?

Look for:

- DNS query.
- Requested domain.
- DNS response.
- Returned IP address.
- DNS transaction ID.

Expand:

```text
Domain Name System
```

Observe the query and response sections.

### Important concept

Traditional DNS queries commonly use UDP port 53, although DNS can also use TCP and encrypted DNS protocols.

---

## 14. Practical 4: Understand DNS Query and Response

A DNS query typically asks:

"Which IP address belongs to this domain?"

A DNS response provides the requested record or an error.

Example:

```text
Client
  |
  | DNS Query: example.com
  v
DNS Server
  |
  | DNS Response: IP Address
  v
Client
```

### Useful DNS Record Types

| Record | Purpose |
|---|---|
| A | Maps a name to an IPv4 address |
| AAAA | Maps a name to an IPv6 address |
| CNAME | Provides an alias for another domain name |
| MX | Identifies mail servers |
| NS | Identifies authoritative name servers |
| TXT | Stores text information, often used for verification and email security |

Students should learn to identify these records in DNS responses.

---

# PART 8: Display Filters in Wireshark

## 15. What Are Display Filters?

A display filter controls which already-captured packets Wireshark displays.

It does not delete other packets from the capture.

For example, if a capture contains TCP, UDP, DNS, and ICMP packets, a filter can display only DNS packets.

### Important Wireshark Display Filters

| Filter | Purpose |
|---|---|
| `dns` | Display DNS packets |
| `tcp` | Display TCP packets |
| `udp` | Display UDP packets |
| `icmp` | Display ICMP packets |
| `http` | Display decoded HTTP packets |
| `tls` | Display TLS packets |
| `ip.addr == 192.168.1.10` | Match packets involving an IP |
| `ip.src == 192.168.1.10` | Match a source IP |
| `ip.dst == 192.168.1.10` | Match a destination IP |
| `tcp.port == 443` | Match TCP packets involving port 443 |
| `udp.port == 53` | Match UDP packets involving port 53 |
| `tcp.flags.syn == 1` | Match TCP packets with the SYN flag set |
| `tcp.flags.reset == 1` | Match TCP packets with the RST flag set |

### Combining filters

Use:

```text
tcp && ip.addr == 192.168.1.10
```

This displays TCP packets involving the specified IP.

Use:

```text
dns || icmp
```

This displays DNS or ICMP packets.

### Practical 5: Filter Your Capture

Capture some DNS and ICMP traffic.

Then test these filters one by one:

```text
dns
```

```text
icmp
```

```text
ip.addr == 127.0.0.1
```

```text
tcp
```

Ask students to explain how the packet list changes.

---

# PART 9: Capture Filters vs Display Filters

## 16. Difference Between Capture and Display Filters

These two filter types are not interchangeable.

### Capture Filter

A capture filter decides which packets are recorded in the first place.

It is applied before or during packet capture.

Example:

```text
port 53
```

This captures traffic involving port 53.

### Display Filter

A display filter decides which packets are shown after capture.

Example:

```text
dns
```

This displays packets Wireshark recognizes as DNS.

### Comparison

| Capture Filter | Display Filter |
|---|---|
| Controls what gets captured | Controls what gets displayed |
| Applied during capture | Applied after capture |
| Uses libpcap filter syntax | Uses Wireshark display filter syntax |
| Example: `port 53` | Example: `dns` |

**Remember:** A packet excluded by a capture filter will not be available later for display filtering.

---

# PART 10: tcpdump Practical

## 17. What Is tcpdump?

tcpdump is a command-line packet analyzer.

It is useful when:

- Working on remote Linux servers.
- Investigating network problems through SSH.
- Working without a graphical interface.
- Capturing traffic for later analysis.
- Automating network diagnostics.

## 18. Basic tcpdump Commands

### List interfaces

```bash
sudo tcpdump -D
```

### Capture traffic on an interface

```bash
sudo tcpdump -i lo
```

### Capture only five packets

```bash
sudo tcpdump -i lo -c 5
```

### Capture ICMP traffic

```bash
sudo tcpdump -i lo icmp
```

### Capture DNS traffic

```bash
sudo tcpdump -i any port 53
```

### Capture TCP traffic

```bash
sudo tcpdump -i any tcp
```

### Display numeric addresses and ports

```bash
sudo tcpdump -n -i any
```

The `-n` option prevents name and service resolution, making output easier to interpret during analysis.

### Save packets to a file

```bash
sudo tcpdump -i lo -w capture.pcap
```

Stop capture using:

```text
Ctrl + C
```

The packets are saved in:

```text
capture.pcap
```

### Read a saved capture

```bash
tcpdump -r capture.pcap
```

### Display packet contents

```bash
sudo tcpdump -nn -X -r capture.pcap
```

The `-X` option displays packet contents in hexadecimal and ASCII.

---

## 19. Practical 6: Capture and Analyze Traffic with tcpdump

### Step 1: Start capture

Open a terminal:

```bash
sudo tcpdump -i lo -nn icmp
```

### Step 2: Generate traffic

Open another terminal:

```bash
ping -c 4 127.0.0.1
```

### Step 3: Stop capture

Press:

```text
Ctrl + C
```

### Step 4: Save traffic to a file

Repeat the exercise:

```bash
sudo tcpdump -i lo -nn -w icmp_capture.pcap icmp
```

Generate traffic again, then stop the capture.

### Step 5: Read the saved capture

```bash
tcpdump -nn -r icmp_capture.pcap
```

### Step 6: Open it in Wireshark

```bash
wireshark icmp_capture.pcap
```

### Expected observation

Students should be able to identify:

- Source and destination addresses.
- ICMP request and reply packets.
- Packet timestamps.
- Packet lengths.

They should also understand that tcpdump and Wireshark can analyze the same packet capture.

---

# PART 11: HTTP vs HTTPS Traffic Analysis

## 20. What Happens When We Open a Website?

HTTP is an application-layer protocol used for communication between web clients and servers.

HTTPS is HTTP communication protected by TLS encryption.

### HTTP

Traditional HTTP traffic is not encrypted by default.

An observer who can capture the traffic may be able to inspect application data, depending on the protocol and network position.

### HTTPS

HTTPS protects HTTP communication using TLS.

It provides:

- Encryption.
- Server authentication through certificates.
- Integrity protection.

### Comparison

| HTTP | HTTPS |
|---|---|
| No TLS encryption by default | Uses TLS |
| Commonly uses TCP port 80 | Commonly uses TCP port 443 |
| Application data may be readable in transit | Application data is encrypted in transit |
| Less suitable for protecting sensitive communication | Designed to protect web communication |

## 21. Practical 7: Observe HTTP Traffic

For a safe demonstration, we will create a local HTTP server containing only dummy data.

Create a directory:

```bash
mkdir -p ~/traffic-lab
cd ~/traffic-lab
```

Create a test page:

```bash
cat > index.html << 'EOF'
<!DOCTYPE html>
<html>
<head>
    <title>Traffic Analysis Lab</title>
</head>
<body>
    <h1>Welcome to the Network Lab</h1>
    <p>This is harmless demonstration data.</p>
</body>
</html>
EOF
```

Start a local HTTP server:

```bash
python -m http.server 8000 --bind 127.0.0.1
```

Open another terminal and start Wireshark on `lo`.

Visit:

```text
http://127.0.0.1:8000
```

Apply this display filter:

```text
http
```

You may also inspect the TCP connection:

```text
tcp.port == 8000
```

### What should students observe?

Look for:

- HTTP GET request.
- Requested path.
- HTTP response.
- Status code.
- Response content.

Select a packet and expand:

```text
Hypertext Transfer Protocol
```

Students should be able to identify the HTTP request and response.

### Stop the server

Return to the server terminal and press:

```text
Ctrl + C
```

## 22. Practical 8: Compare HTTPS Traffic

Now visit a legitimate HTTPS website in a browser while capturing traffic on your active network interface.

Use this display filter:

```text
tls
```

You may observe:

- TLS handshake messages.
- Server certificate information.
- Encrypted application data records.

### Important observation

You should not expect to read the actual HTTPS page contents from an ordinary packet capture.

TLS protects the application data.

Depending on the TLS version, configuration, and available session information, some connection metadata may still be visible.

**Security lesson:** Encryption makes passive network monitoring much less useful for reading application content, but analysts can still investigate metadata, connection patterns, DNS activity, and other observable indicators.

---

# PART 12: Follow TCP Streams

## 23. What Is Follow TCP Stream?

A TCP stream represents the communication between two endpoints over a TCP connection.

Wireshark can reconstruct the conversation from captured TCP packets.

### Practical 9: Follow a TCP Stream

1. Start the local HTTP server from Practical 7.
2. Capture traffic on the loopback interface.
3. Visit `http://127.0.0.1:8000`.
4. Stop the capture.
5. Right-click an HTTP or TCP packet.
6. Select **Follow → TCP Stream**.

You should see the reconstructed HTTP conversation.

It may include:

- HTTP request headers.
- Requested resource.
- HTTP response headers.
- Response content.

### Why is this useful?

It helps analysts understand what happened during a particular connection without manually inspecting every individual packet.

For HTTPS, the application payload remains encrypted unless the analyst has appropriate decryption material and authorization.

---

# PART 13: Network Traffic Investigation

## 24. What Can Suspicious Network Traffic Look Like?

Network analysts do not identify threats simply by looking at one packet.

They investigate patterns and compare them with normal system behavior.

Some possible indicators include:

### 1. Unusual Outbound Connections

A device repeatedly communicates with an unfamiliar external address.

This may be legitimate, but it deserves investigation when unexpected.

### 2. Repeated Failed Connections

A device repeatedly attempts to contact a server without establishing a successful connection.

Possible explanations include:

- Incorrect configuration.
- Network failure.
- A service outage.
- Unauthorized scanning activity.

### 3. Unusual DNS Queries

A device generates an unusually high number of DNS queries or requests suspicious-looking domains.

Possible explanations include:

- Misconfigured software.
- Advertising services.
- Malware-related activity.
- Automated applications.

### 4. Unusual Data Transfer

A device sends or receives a much larger volume of data than expected.

Possible explanations include:

- File backups.
- Software updates.
- Cloud synchronization.
- Unauthorized data transfer.

### 5. Unexpected Protocol Usage

A device uses protocols or ports that do not match its expected role.

For example, a workstation unexpectedly running a network service may deserve further investigation.

**Important:** These are investigation indicators, not automatic proof of an attack.

---

# PART 14: Basic Network Analysis Report

## 25. How to Document a Packet Investigation

A security analyst should not simply capture packets and announce that something looks suspicious.

Findings must be documented.

A basic report should contain:

### Investigation Details

| Field | Example |
|---|---|
| Investigation ID | LAB-001 |
| Date | Date of analysis |
| Analyst | Student name |
| Interface | lo |
| Capture tool | Wireshark |
| Capture file | icmp_capture.pcap |

### Observations

Record:

1. Source and destination IP addresses.
2. Protocols identified.
3. Relevant ports.
4. Number of packets examined.
5. Unusual behavior observed.
6. Evidence supporting each observation.

### Conclusion

Explain:

- What was observed?
- Was the behavior expected?
- Is further investigation necessary?
- What evidence supports the conclusion?

---

# PART 15: Final Practical Assessment

## 26. Practical Assignment: Network Traffic Investigation

**Scenario:**

A company employee reports that their computer is experiencing unusual network activity.

You are asked to perform an initial network traffic investigation in an authorized lab.

### Tasks

1. Identify the available network interfaces.
2. Capture ICMP traffic using Wireshark.
3. Generate DNS traffic using `dig`.
4. Identify DNS queries and responses.
5. Apply filters for TCP, UDP, DNS, and ICMP.
6. Capture traffic using tcpdump.
7. Save a capture file in PCAP format.
8. Open the saved capture in Wireshark.
9. Create a local HTTP server and capture its traffic.
10. Follow the TCP stream and inspect the HTTP request and response.
11. Explain why HTTPS application data is encrypted.
12. Prepare a short network investigation report.

### Assessment Questions

1. What is network sniffing?
2. What is a network packet?
3. Differentiate between a frame, packet, segment, and datagram.
4. What is the purpose of TCP?
5. What is the difference between TCP and UDP?
6. Explain the TCP three-way handshake.
7. What is ICMP?
8. What is DNS?
9. What is Wireshark?
10. What is tcpdump?
11. What is the difference between capture filters and display filters?
12. What does `tcp.port == 443` mean?
13. What does `dns` display in Wireshark?
14. What is a PCAP file?
15. What is the purpose of Follow TCP Stream?
16. Why is HTTPS more secure than HTTP?
17. Can a packet capture always reveal encrypted application data?
18. Mention three indicators that may justify further network investigation.

---

# PART 16: Homework

## Assignment 1: Protocol Research

Prepare a short comparison of:

- HTTP and HTTPS
- TCP and UDP
- DNS and DHCP
- ICMP and TCP

For each protocol, explain its purpose and provide a practical example.

## Assignment 2: Wireshark Filters

Write the purpose of these filters:

```text
dns
```

```text
tcp
```

```text
udp
```

```text
icmp
```

```text
ip.src == 192.168.1.10
```

```text
tcp.flags.syn == 1
```

```text
tcp.port == 443
```

## Assignment 3: Packet Capture

Capture traffic generated by:

1. A ping command.
2. A DNS query.
3. A local HTTP server.

Save each capture as a separate PCAP file and write two observations about each.

Do not capture other people's private traffic or collect credentials.

---

# PART 17: Instructor Notes

## Suggested Session Timing

| Section | Duration |
|---|---:|
| Introduction to sniffing and packets | 25 minutes |
| Network layers and TCP/UDP | 25 minutes |
| TCP handshake | 15 minutes |
| Wireshark introduction and practical | 30 minutes |
| DNS analysis and filters | 25 minutes |
| tcpdump practical | 25 minutes |
| HTTP, HTTPS and TCP streams | 30 minutes |
| Assessment and discussion | 20 minutes |
| **Total** | **3 hours 15 minutes** |

## Teaching Recommendations

1. Begin with the road traffic analogy to explain packet capture.
2. Draw the TCP three-way handshake on the board.
3. Explain each protocol before showing it in Wireshark.
4. Make students capture packets themselves rather than only watching a demonstration.
5. Use loopback traffic for initial exercises.
6. Explain the difference between capture filters and display filters carefully.
7. Demonstrate HTTP with a local server and dummy data.
8. Explain that encrypted HTTPS traffic cannot normally be read as plain HTTP content.
9. Ask students to explain what they see in each packet rather than memorizing filter commands.

## Safety and Privacy Rules

- Capture only traffic you own or have explicit permission to inspect.
- Never capture credentials or private communications belonging to other people.
- Do not monitor public Wi-Fi networks without authorization.
- Use local loopback traffic for introductory practicals.
- Do not share PCAP files containing sensitive information.
- Store investigation evidence securely.
- Obtain authorization before conducting network monitoring in an organization.

---

# Session Summary

In this session, students learned how network communication works and how analysts investigate it using packet captures.

They practiced:

- Understanding packets and network layers.
- TCP and UDP communication.
- TCP three-way handshake.
- Wireshark packet capture.
- DNS query and response analysis.
- Wireshark display filters.
- tcpdump packet capture.
- Saving and opening PCAP files.
- HTTP and HTTPS traffic analysis.
- Following TCP streams.
- Writing a basic network investigation report.

**Next Session: Session 17 – Social Engineering and Denial-of-Service (DoS)**

We will examine how attackers manipulate people, understand common social engineering techniques, and study denial-of-service attacks, their impact, detection, and defensive measures.