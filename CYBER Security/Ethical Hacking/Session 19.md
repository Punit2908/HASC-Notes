# Session 19: IDS, Firewalls, Honeypots and Linux Firewall Management

**Course:** Ethical Hacking  
**Duration:** 3–3.5 Hours  
**Level:** Beginner to Intermediate  
**Made by:** Punit Jangra

---

# 1. Learning Objectives

By the end of this session, students should be able to:

1. Explain the purpose of an Intrusion Detection System (IDS).
2. Differentiate between IDS and IPS.
3. Understand network-based and host-based intrusion detection.
4. Explain signature-based and anomaly-based detection.
5. Understand how firewalls filter network traffic.
6. Differentiate between packet-filtering, stateful, and application firewalls.
7. Explain honeypots and their role in cybersecurity.
8. Understand UFW, iptables, and nftables.
9. Create and inspect basic Linux firewall rules.
10. Analyze firewall and IDS alerts.
11. Understand firewall logging and rule management.
12. Prepare a basic network defense report.

---

# PART 1: Introduction to Intrusion Detection Systems

## 2. What Is an Intrusion Detection System?

An Intrusion Detection System (IDS) is a security system that monitors network traffic or computer activity to identify suspicious behavior and possible security threats.

Think of an IDS as a security camera inside a building.

A security camera observes activity and alerts security personnel when something unusual happens. It does not necessarily stop the person.

Similarly, an IDS monitors activity and generates alerts when it detects suspicious patterns.

### Example

Imagine a company network.

An employee's computer suddenly starts communicating with an unfamiliar external server and generates an unusual amount of network traffic.

An IDS may identify this activity and generate an alert for the security team to investigate.

### What can an IDS detect?

Depending on its configuration and detection capabilities, an IDS may identify:

- Suspicious network connections.
- Known attack signatures.
- Unusual traffic patterns.
- Repeated connection attempts.
- Known malicious payload patterns.
- Unexpected network behavior.
- Policy violations.

**Important:** An IDS does not automatically know whether every unusual event is malicious. Alerts require investigation.

---

## 3. Types of Intrusion Detection Systems

IDS solutions are commonly classified according to where and what they monitor.

### 3.1 Network-Based IDS (NIDS)

A Network Intrusion Detection System monitors network traffic to identify suspicious communication.

It may be deployed:

- At a network gateway.
- Near a firewall.
- Inside a network segment.
- At important network connection points.

**Example:** A company deploys an IDS to monitor traffic entering and leaving its internal network.

Common tools:

- Suricata.
- Snort.
- Zeek.

### 3.2 Host-Based IDS (HIDS)

A Host Intrusion Detection System monitors activity on an individual computer or server.

It may monitor:

- File modifications.
- System logs.
- Running processes.
- Configuration changes.
- User activity.
- File integrity.

**Example:** A Linux server is monitored for unauthorized modifications to important configuration files.

Common tools and platforms:

- Wazuh.
- OSSEC.
- AIDE for file-integrity monitoring.

### Comparison

| NIDS | HIDS |
|---|---|
| Monitors network activity | Monitors an individual host |
| Observes network packets | Observes system activity |
| Can detect suspicious communication | Can detect suspicious local changes |
| Often deployed at network observation points | Installed or configured on individual systems |
| Example: Suricata | Example: Wazuh |

### Can both be used together?

Yes.

A company may use NIDS to monitor network communication and HIDS to monitor important servers.

Combining both provides better visibility than relying on only one source of information.

---

## 4. IDS vs IPS

These two technologies are related, but their responsibilities are different.

### IDS: Intrusion Detection System

An IDS detects suspicious activity and generates alerts.

It primarily helps security teams understand what is happening.

### IPS: Intrusion Prevention System

An Intrusion Prevention System can detect suspicious activity and take action to block or prevent it.

It may be deployed inline, where traffic passes through it.

### Example

Suppose an unauthorized device attempts to communicate with a protected server.

- IDS: Detects the suspicious connection and generates an alert.
- IPS: May block the connection according to its configured rules.

### Comparison

| IDS | IPS |
|---|---|
| Detects suspicious activity | Detects and can prevent suspicious activity |
| Usually monitors traffic passively | Often deployed inline |
| Generates alerts | Can block or reject traffic |
| May not directly interrupt communication | Can affect network communication |
| Useful for monitoring and investigation | Useful for active prevention |

**Remember:** IDS tells you that something suspicious may be happening. IPS can take action to stop it.

---

## 5. How Does an IDS Detect Attacks?

Two common detection approaches are signature-based and anomaly-based detection.

### 5.1 Signature-Based Detection

Signature-based detection looks for known patterns associated with malicious activity.

A signature may describe:

- A known malicious byte sequence.
- A suspicious request pattern.
- A known exploit indicator.
- A recognizable network communication pattern.

**Example:**

An IDS has a rule that identifies a particular known malicious request pattern.

When matching traffic is observed, it generates an alert.

**Advantages:**

- Effective against known patterns.
- Often produces understandable alerts.
- Can be relatively precise when rules are well maintained.

**Limitations:**

- May not recognize previously unknown attacks.
- Requires updated detection rules.
- Attackers may change patterns to avoid detection.

### 5.2 Anomaly-Based Detection

Anomaly-based detection looks for activity that differs from expected normal behavior.

**Example:**

A server normally receives a few hundred requests per hour.

Suddenly, it receives an unusually high number of requests from unexpected sources.

An anomaly-based system may identify the unusual behavior.

**Advantages:**

- Can identify unusual activity not covered by known signatures.
- Useful for detecting deviations from normal behavior.

**Limitations:**

- Legitimate activity can also be unusual.
- Requires a useful baseline.
- May generate false positives.

### Comparison

| Signature-Based | Anomaly-Based |
|---|---|
| Matches known patterns | Identifies deviations from normal behavior |
| Good for known threats | May identify previously unseen behavior |
| Depends on detection rules | Depends on baseline and detection logic |
| Can miss modified attacks | Can generate false positives |

---

## 6. What Are False Positives and False Negatives?

These concepts are important when working with IDS alerts.

### False Positive

A false positive occurs when a security system identifies harmless activity as suspicious.

**Example:**

An employee downloads a large legitimate software update.

The IDS generates an alert because the traffic volume is unusual.

### False Negative

A false negative occurs when a real threat is not detected.

**Example:**

Malicious communication does not match the configured signatures, and the IDS fails to generate an alert.

### Why do these matter?

Too many false positives can cause alert fatigue.

Security analysts may start ignoring alerts because too many are harmless.

False negatives are dangerous because real threats may remain unnoticed.

A security analyst must investigate alerts instead of blindly trusting detection tools.

---

# PART 2: Firewalls

## 7. What Is a Firewall?

A firewall is a security system that controls network traffic according to configured rules.

It acts as a barrier between networks or devices.

A firewall can allow or block communication based on conditions such as:

- Source IP address.
- Destination IP address.
- Protocol.
- Source port.
- Destination port.
- Connection state.
- Application information, depending on firewall type.

### Simple analogy

Imagine a college building with a security gate.

The guard checks who is entering and whether they are allowed to enter.

A firewall performs a similar job for network traffic.

It checks incoming and outgoing communication against security rules.

### Example

A Linux server runs an SSH service on port 22.

An administrator configures a firewall to allow SSH only from an authorized management network.

Other incoming connections to that service can be blocked.

---

## 8. Why Are Firewalls Important?

Firewalls help organizations:

1. Restrict unauthorized access.
2. Control incoming connections.
3. Control outgoing connections.
4. Reduce exposed network services.
5. Enforce network access policies.
6. Limit communication between network segments.
7. Log selected network activity.

### Important concept: Firewall does not equal complete security

A firewall cannot independently prevent every security problem.

For example:

- It cannot guarantee that an application has no SQL injection vulnerability.
- It cannot guarantee that a user will not fall for phishing.
- It cannot guarantee that malware will not execute.
- It cannot replace authentication and authorization.

A firewall is one layer of a larger security system.

---

## 9. Types of Firewalls

### 9.1 Packet-Filtering Firewall

A packet-filtering firewall checks packet information such as:

- Source IP.
- Destination IP.
- Protocol.
- Port number.

It makes decisions based on configured rules.

**Example:**

Allow TCP traffic to port 443 and block other unauthorized incoming traffic.

### 9.2 Stateful Firewall

A stateful firewall tracks the state of network connections.

It can distinguish between:

- New connections.
- Established connections.
- Related connections.
- Invalid or unexpected packets.

**Example:**

A client establishes an outgoing connection to a web server.

A stateful firewall can allow the corresponding response traffic because it belongs to an established connection.

### 9.3 Application Firewall

An application firewall can inspect application-level communication.

For web applications, a Web Application Firewall (WAF) may inspect HTTP requests and apply rules to detect suspicious patterns.

It may help defend against certain web application attacks.

### 9.4 Next-Generation Firewall (NGFW)

A Next-Generation Firewall combines traditional firewall features with additional security capabilities.

Depending on the product, it may include:

- Application awareness.
- Intrusion prevention.
- URL filtering.
- User identity integration.
- Malware inspection.
- Threat intelligence.

### Comparison

| Firewall Type | Main Function |
|---|---|
| Packet Filtering | Filters using packet information |
| Stateful | Tracks connection state |
| Application Firewall | Inspects application-level traffic |
| NGFW | Combines firewall and advanced security capabilities |

---

# PART 3: Understanding Firewall Rules

## 10. What Is a Firewall Rule?

A firewall rule defines whether certain network traffic should be allowed, rejected, or dropped.

A rule may contain:

| Field | Example |
|---|---|
| Source | 192.168.1.10 |
| Destination | 192.168.1.20 |
| Protocol | TCP |
| Destination Port | 22 |
| Action | Allow |

### Example

Suppose a Linux server has an SSH service.

The administrator wants to allow SSH access from one trusted network.

The rule might be:

```text
Source:      192.168.1.0/24
Destination: Server
Protocol:    TCP
Port:        22
Action:      ALLOW
```

Traffic from other sources would not be allowed by this particular rule.

### Default Policies

Firewalls commonly use policies such as:

- ACCEPT: Allow matching traffic.
- DROP: Silently discard matching traffic.
- REJECT: Refuse matching traffic, often with an error response.

### DROP vs REJECT

| DROP | REJECT |
|---|---|
| Discards traffic silently | Refuses traffic explicitly |
| Sender may wait for a timeout | Sender may receive an error |
| Useful in certain filtering policies | Useful when explicit rejection is desired |

The correct choice depends on the network design and security policy.

---

# PART 4: Linux Firewall Management

## 11. Linux Firewall Tools

Linux provides several tools for managing packet filtering.

We will study three important tools.

| Tool | Purpose |
|---|---|
| UFW | Simplified firewall management |
| iptables | Traditional Linux packet-filtering interface |
| nftables | Modern Linux packet-filtering framework |

### Which one should students learn?

All three are useful to recognize.

- UFW is beginner-friendly and common in Ubuntu-based environments.
- iptables is important in older systems and existing infrastructure.
- nftables is the modern framework used for native Linux firewall management.

**Important:** These tools may interact with the same underlying firewall infrastructure. Do not blindly configure all three simultaneously on a production machine.

---

# PART 5: UFW - Uncomplicated Firewall

## 12. What Is UFW?

UFW stands for Uncomplicated Firewall.

It provides a simpler interface for managing Linux firewall rules.

Instead of writing complex firewall commands, administrators can use readable commands.

### Installation on Arch Linux

```bash
sudo pacman -S ufw
```

On Debian / Ubuntu / Kali:

```bash
sudo apt update
sudo apt install ufw
```

### Check UFW status

```bash
sudo ufw status
```

Detailed status:

```bash
sudo ufw status verbose
```

### Allow a port

Allow SSH:

```bash
sudo ufw allow 22/tcp
```

Allow HTTP:

```bash
sudo ufw allow 80/tcp
```

Allow HTTPS:

```bash
sudo ufw allow 443/tcp
```

### Block a port

```bash
sudo ufw deny 8080/tcp
```

### Remove a rule

```bash
sudo ufw delete deny 8080/tcp
```

### Allow a specific IP

```bash
sudo ufw allow from 192.168.1.10
```

### Allow SSH only from a particular network

```bash
sudo ufw allow from 192.168.1.0/24 to any port 22 proto tcp
```

### Enable UFW

```bash
sudo ufw enable
```

### Disable UFW

```bash
sudo ufw disable
```

### Reset UFW rules

```bash
sudo ufw reset
```

**Warning:** Enabling a firewall with the wrong rules can disconnect you from a remote server.

Before enabling UFW over SSH, ensure that the required SSH access rule exists and that you have a recovery method.

---

## 13. Practical 1: Inspect UFW Rules

Run:

```bash
sudo ufw status verbose
```

Observe:

- Whether the firewall is active.
- Default incoming policy.
- Default outgoing policy.
- Existing rules.

If UFW is not installed or configured, students can still learn the commands without enabling it.

### Classroom Exercise

Write the commands required to:

1. Allow HTTP.
2. Allow HTTPS.
3. Allow SSH.
4. Block TCP port 8080.
5. Delete the port 8080 blocking rule.
6. Display firewall status.

### Expected commands

```bash
sudo ufw allow 80/tcp
sudo ufw allow 443/tcp
sudo ufw allow 22/tcp
sudo ufw deny 8080/tcp
sudo ufw delete deny 8080/tcp
sudo ufw status verbose
```

Do not enable or change the host firewall on a shared or remote system without checking its existing configuration.

---

# PART 6: iptables

## 14. What Is iptables?

iptables is a command-line interface used to manage Linux packet-filtering rules.

It allows administrators to control traffic based on:

- Source and destination IP addresses.
- Protocol.
- Ports.
- Connection state.
- Network interfaces.

It is important because many existing Linux systems and security guides still use iptables commands.

### Important concepts

iptables organizes rules using tables, chains, and rules.

### Tables

Common tables include:

| Table | Purpose |
|---|---|
| filter | Packet filtering |
| nat | Network address translation |
| mangle | Packet modification |
| raw | Special packet-processing configuration |

### Chains

Common built-in chains include:

| Chain | Purpose |
|---|---|
| INPUT | Packets destined for the local machine |
| OUTPUT | Packets generated by the local machine |
| FORWARD | Packets routed through the machine |

### How does it work?

A packet enters the Linux networking stack.

The firewall checks the applicable rules.

If a rule matches, its action is applied.

If no rule matches, the chain's default policy determines what happens.

---

## 15. Basic iptables Commands

### Display existing rules

```bash
sudo iptables -L -n -v
```

### Display rules with line numbers

```bash
sudo iptables -L INPUT -n --line-numbers
```

### Allow incoming SSH

```bash
sudo iptables -A INPUT -p tcp --dport 22 -j ACCEPT
```

### Allow incoming HTTP

```bash
sudo iptables -A INPUT -p tcp --dport 80 -j ACCEPT
```

### Block incoming traffic from an IP

```bash
sudo iptables -A INPUT -s 192.168.1.50 -j DROP
```

### Allow loopback traffic

```bash
sudo iptables -A INPUT -i lo -j ACCEPT
```

### Delete a rule by line number

First inspect:

```bash
sudo iptables -L INPUT -n --line-numbers
```

Then delete the required rule:

```bash
sudo iptables -D INPUT 2
```

The number `2` is only an example. Use the actual line number displayed on your machine.

### Save rules

Persistence depends on the distribution and firewall management service.

Do not assume that rules created with iptables automatically survive a reboot.

---

# PART 7: nftables

## 16. What Is nftables?

nftables is the modern Linux framework for packet filtering.

It provides a unified system for managing firewall rules.

It is designed to replace much of the older iptables infrastructure.

### Why learn nftables?

- It is the modern native Linux firewall framework.
- It provides flexible rule management.
- It supports IPv4 and IPv6.
- It provides clear rule organization.
- It is widely relevant to Linux system administration.

### Install on Arch Linux

```bash
sudo pacman -S nftables
```

Check the version:

```bash
nft --version
```

### Display existing rules

```bash
sudo nft list ruleset
```

### Understand the structure

nftables uses:

1. Tables.
2. Chains.
3. Rules.

A table organizes firewall configuration.

A chain contains rules that process packets.

Rules define matching conditions and actions.

---

## 17. Basic nftables Commands

### Display current rules

```bash
sudo nft list ruleset
```

### Create a table

```bash
sudo nft add table inet training_filter
```

The `inet` family supports both IPv4 and IPv6.

### Create an input chain

```bash
sudo nft 'add chain inet training_filter input { type filter hook input priority 0; policy accept; }'
```

This creates an input chain that processes packets destined for the local machine.

Its default policy is ACCEPT, so unmatched traffic is not blocked by this training chain.

### Add a rule to block a port

```bash
sudo nft add rule inet training_filter input tcp dport 8081 drop
```

### Display the table

```bash
sudo nft list table inet training_filter
```

### Remove the training table

```bash
sudo nft delete table inet training_filter
```

**Important:** The training chain above has an ACCEPT policy. It is designed to demonstrate a specific drop rule without replacing the system's existing firewall policy.

Do not change the default policy to DROP on a machine you administer remotely unless you have prepared all required access rules and a recovery method.

---

# PART 8: Practical - Test a Linux Firewall Rule

## 18. Practical 2: Block a Local Test Service Using nftables

We will create a harmless HTTP service on localhost and then observe what happens when a firewall rule blocks its port.

### Step 1: Start a local test server

Open a terminal:

```bash
mkdir -p ~/firewall-lab
cd ~/firewall-lab
```

Create a test page:

```bash
echo "Firewall Training Lab" > index.html
```

Start the server:

```bash
python -m http.server 8081 --bind 127.0.0.1
```

The server is bound to localhost and is not exposed to other machines.

### Step 2: Test the server

Open another terminal:

```bash
curl http://127.0.0.1:8081
```

Expected response:

```text
Firewall Training Lab
```

### Step 3: Create a training firewall table

```bash
sudo nft add table inet training_filter
```

### Step 4: Create the input chain

```bash
sudo nft 'add chain inet training_filter input { type filter hook input priority 0; policy accept; }'
```

### Step 5: Block TCP port 8081

```bash
sudo nft add rule inet training_filter input tcp dport 8081 drop
```

### Step 6: Test again

```bash
curl --max-time 3 http://127.0.0.1:8081
```

The request should time out because matching traffic is dropped.

### Step 7: Inspect the rule

```bash
sudo nft list table inet training_filter
```

### Step 8: Remove the training firewall table

```bash
sudo nft delete table inet training_filter
```

### Step 9: Test again

```bash
curl http://127.0.0.1:8081
```

The server should respond again.

### Step 10: Stop the server

Return to the server terminal and press:

```text
Ctrl + C
```

### What did we learn?

- A service can be running while a firewall blocks access to it.
- A listening port does not automatically mean that the service is reachable.
- Firewall rules control network communication.
- Removing the rule restores access.

---

# PART 9: Firewall Rule Management and Persistence

## 19. Why Is Persistence Important?

Firewall rules created manually may not automatically survive a system restart.

For a production system, administrators need a reliable way to load the intended firewall configuration.

On Arch Linux, nftables can be configured using:

```text
/etc/nftables.conf
```

Check the current file before editing it.

Validate a configuration file:

```bash
sudo nft -c -f /etc/nftables.conf
```

Load a configuration:

```bash
sudo nft -f /etc/nftables.conf
```

Enable the nftables service:

```bash
sudo systemctl enable --now nftables
```

### Important warning

Loading a firewall configuration can change the active ruleset.

Before applying a new configuration:

1. Inspect the current rules.
2. Back up the existing configuration.
3. Ensure required SSH and management access is permitted.
4. Validate the configuration.
5. Keep local or console access available.
6. Apply changes carefully.

---

# PART 10: Honeypots

## 20. What Is a Honeypot?

A honeypot is a decoy system or service designed to attract and observe unauthorized activity.

It looks like a real system or service but is intentionally created for security monitoring.

### Simple analogy

Imagine a shop owner places a valuable-looking but fake object in a controlled display area.

If someone attempts to steal it, the owner can observe the behavior.

A honeypot works similarly.

It provides a controlled target that helps security teams observe suspicious activity.

### Why do organizations use honeypots?

- Detect unauthorized access attempts.
- Observe suspicious activity.
- Study attacker behavior.
- Collect threat intelligence.
- Identify common attack patterns.
- Improve security monitoring.

---

## 21. Types of Honeypots

### 21.1 Low-Interaction Honeypot

A low-interaction honeypot imitates selected services without providing a complete operating system or realistic application environment.

It is generally easier to deploy and manage.

### 21.2 High-Interaction Honeypot

A high-interaction honeypot provides a more realistic environment.

It may allow more extensive interaction with simulated or real services.

It requires stronger isolation and monitoring because the environment carries greater risk.

### 21.3 Production Honeypot

A production honeypot is deployed to help organizations detect and understand unauthorized activity in their operational environment.

### 21.4 Research Honeypot

A research honeypot is used to study attacker behavior, tools, techniques, and trends.

### Comparison

| Low-Interaction | High-Interaction |
|---|---|
| Simulates limited services | Provides a more realistic environment |
| Easier to manage | More complex to manage |
| Lower operational risk | Requires stronger isolation |
| Limited behavioral observations | Can provide richer observations |

---

## 22. What Is Cowrie?

Cowrie is an open-source honeypot designed to emulate SSH and Telnet services.

It can record interaction attempts and help security researchers study suspicious behavior.

Website:

https://cowrie.org/

### What can Cowrie record?

Depending on its configuration, Cowrie can record:

- Connection attempts.
- Login attempts.
- Commands entered by visitors.
- Session activity.
- Download attempts.
- Other interaction details.

### Example scenario

A honeypot exposes a simulated SSH service inside an isolated research environment.

An unauthorized visitor attempts to log in.

The honeypot records the interaction for analysis.

The security team can examine:

- Which username was attempted.
- Which commands were entered.
- What activity occurred during the session.
- Whether the behavior matches known patterns.

**Important:** Honeypot logs may contain IP addresses and other potentially sensitive information. Store and handle them according to an appropriate privacy and retention policy.

---

# PART 11: Safe Honeypot Demonstration

## 23. Practical 3: Build a Miniature Local Decoy Service

For the classroom, we will create a simple decoy TCP listener that records incoming connections.

This is a small demonstration of the honeypot concept. It is not a full Cowrie replacement and does not emulate SSH.

### Step 1: Create a Python file

```bash
mkdir -p ~/honeypot-lab
cd ~/honeypot-lab
nano decoy.py
```

Add:

```python
import socket
from datetime import datetime

HOST = "127.0.0.1"
PORT = 9090

server = socket.socket(socket.AF_INET, socket.SOCK_STREAM)

server.bind((HOST, PORT))
server.listen(5)

print(f"Decoy service listening on {HOST}:{PORT}")

while True:
    client, address = server.accept()

    timestamp = datetime.now().isoformat()

    print(f"[{timestamp}] Connection from {address}")

    client.sendall(
        b"Training decoy service. Unauthorized access is not permitted.\n"
    )

    client.close()
```

### Step 2: Start the decoy service

```bash
python decoy.py
```

### Step 3: Connect to the service

Open another terminal:

```bash
nc 127.0.0.1 9090
```

You should receive:

```text
Training decoy service. Unauthorized access is not permitted.
```

### Step 4: Inspect the first terminal

You should see a connection entry with a timestamp and client address.

### Step 5: Stop the service

Press:

```text
Ctrl + C
```

### What did we learn?

The decoy service:

- Waits for connections.
- Records connection attempts.
- Provides a harmless response.
- Helps demonstrate how a honeypot can observe interaction.

A real honeypot requires additional functionality, isolation, logging, monitoring, and careful security controls.

---

# PART 12: IDS Practical with Suricata

## 24. What Is Suricata?

Suricata is an open-source network threat detection engine.

It can operate as:

- Network Intrusion Detection System.
- Network Intrusion Prevention System.
- Network Security Monitoring tool.

It can analyze network traffic and generate alerts based on detection rules.

Official website:

https://suricata.io/

### Important Suricata Features

- Packet inspection.
- Protocol detection.
- Signature-based detection.
- Network traffic logging.
- Alert generation.
- File extraction in supported configurations.
- Intrusion prevention capabilities in supported deployment modes.

For this classroom, we will use Suricata in offline IDS mode against a locally generated packet capture.

This avoids monitoring unrelated network traffic.

---

## 25. Install Suricata

### Arch Linux

Check package availability:

```bash
pacman -Ss suricata
```

If available:

```bash
sudo pacman -S suricata
```

### Debian / Ubuntu / Kali

```bash
sudo apt update
sudo apt install suricata
```

Check the version:

```bash
suricata --build-info
```

---

## 26. Understanding a Suricata Rule

A Suricata rule describes traffic that should trigger an alert or another configured action.

Example:

```text
alert icmp any any -> any any (msg:"Training ICMP Detection"; itype:8; sid:1000001; rev:1;)
```

Let's understand it.

| Part | Meaning |
|---|---|
| `alert` | Generate an alert |
| `icmp` | Match ICMP traffic |
| `any any` | Any source IP and port |
| `->` | Traffic direction |
| `any any` | Any destination IP and port |
| `msg` | Alert description |
| `itype:8` | Match ICMP Echo Request |
| `sid` | Rule identifier |
| `rev` | Rule revision |

This is a harmless training detection rule.

It detects ICMP Echo Request packets, commonly generated by IPv4 ping commands.

---

## 27. Practical 4: Detect ICMP Traffic with Suricata

### Step 1: Create a working directory

```bash
mkdir -p ~/suricata-lab
cd ~/suricata-lab
```

### Step 2: Create a local rule file

```bash
nano local.rules
```

Add:

```text
alert icmp any any -> any any (msg:"Training ICMP Detection"; itype:8; sid:1000001; rev:1;)
```

Save the file.

### Step 3: Generate a packet capture

Start tcpdump:

```bash
sudo tcpdump -i lo -nn -w training.pcap icmp
```

Open another terminal:

```bash
ping -c 4 127.0.0.1
```

Stop tcpdump with Ctrl+C.

### Step 4: Analyze the capture with Suricata

Run:

```bash
suricata -r training.pcap -S local.rules -l ./logs
```

This tells Suricata to:

- Read the saved PCAP file.
- Load the custom detection rule.
- Write logs to the local `logs` directory.

### Step 5: Inspect the alerts

```bash
cat logs/fast.log
```

If the rule matched, you should see an alert containing:

```text
Training ICMP Detection
```

The exact output format depends on the installed Suricata version and configuration.

You can also inspect:

```bash
ls logs
```

Suricata commonly produces files such as:

- `fast.log`
- `eve.json`
- `stats.log`

The exact files depend on the configuration.

### Step 6: Understand the result

The alert means that Suricata identified traffic matching the rule.

It does not mean that the ping itself was malicious.

This is an important lesson: detection rules identify patterns, not necessarily attacks.

---

# PART 13: Understanding IDS Alerts

## 28. How Should an Analyst Investigate an Alert?

Suppose an IDS generates:

```text
Alert: Suspicious Network Activity
Source: 192.168.1.25
Destination: 192.168.1.10
Protocol: TCP
```

An analyst should not immediately conclude that the source device is compromised.

Instead, investigate:

1. What rule generated the alert?
2. What traffic matched the rule?
3. Is the source device known?
4. Is the destination expected?
5. Is the activity part of normal operations?
6. Has the same activity occurred before?
7. Are there related alerts?
8. Is there evidence of unauthorized access?

### Basic alert investigation workflow

```text
       IDS ALERT
           |
           v
     Identify Rule
           |
           v
    Examine Packet Data
           |
           v
    Check Source/Destination
           |
           v
   Compare Normal Activity
           |
           v
     Validate Findings
           |
           v
   Document and Respond
```

---

# PART 14: Comparing Security Technologies

## 29. Firewall vs IDS vs IPS vs Honeypot

Students often confuse these tools because all are used in network security.

| Technology | Main Responsibility |
|---|---|
| Firewall | Controls network traffic |
| IDS | Detects suspicious activity |
| IPS | Detects and blocks suspicious activity |
| Honeypot | Attracts and observes suspicious interaction |

### Example: Protecting a Company Server

Imagine a company runs an online application.

- Firewall: Controls which network connections can reach the server.
- IDS: Monitors traffic and generates alerts.
- IPS: Can block traffic matching configured prevention rules.
- Honeypot: Provides a decoy service to observe suspicious activity.

These technologies can work together as part of a defense-in-depth strategy.

---

# PART 15: Final Practical Assessment

## 30. Practical Assignment: Build a Basic Defensive Monitoring Lab

**Scenario:**

You are responsible for protecting a Linux server that hosts a small web application.

Your task is to demonstrate basic firewall management, intrusion detection, and honeypot monitoring.

### Tasks

1. Explain the difference between IDS and IPS.
2. Identify network interfaces using `ip link`.
3. Inspect existing firewall rules.
4. Create a local nftables training rule.
5. Test a local service before and after applying the rule.
6. Remove the training rule and confirm service availability.
7. Explain how UFW manages firewall policies.
8. Explain the role of iptables and nftables.
9. Create a local decoy service using Python.
10. Connect to the decoy and inspect its logs.
11. Create a custom Suricata rule.
12. Generate a harmless packet capture.
13. Analyze the PCAP with Suricata.
14. Inspect the generated IDS alert.
15. Write a short defensive security report.

## 31. Assessment Questions

1. What is an Intrusion Detection System?
2. Differentiate between IDS and IPS.
3. What is the difference between NIDS and HIDS?
4. Explain signature-based detection.
5. Explain anomaly-based detection.
6. What is a false positive?
7. What is a false negative?
8. What is a firewall?
9. Explain packet-filtering firewalls.
10. What is a stateful firewall?
11. Differentiate between DROP and REJECT.
12. What is UFW?
13. What is iptables?
14. What is nftables?
15. Explain tables and chains in nftables.
16. What is a honeypot?
17. Differentiate between low-interaction and high-interaction honeypots.
18. What is Cowrie?
19. What is Suricata?
20. What is a Suricata rule?
21. Why must IDS alerts be investigated?
22. Why should firewall configurations be backed up?
23. Why should honeypots be isolated?
24. Explain defense in depth.

---

# PART 16: Homework

## Assignment 1: Technology Comparison

Prepare a comparison of:

- UFW.
- iptables.
- nftables.

Explain their purpose, differences, and where they are useful.

## Assignment 2: IDS Research

Research Suricata and Snort.

Compare:

- Purpose.
- Detection methods.
- Rule systems.
- Logging.
- Typical deployment scenarios.

## Assignment 3: Honeypot Research

Research Cowrie.

Explain:

- What it is.
- Which services it emulates.
- What information it records.
- Why it is useful.
- Why it needs isolation.

Do not deploy it on a public network for this assignment.

## Assignment 4: Firewall Rules

Write commands to:

1. Display UFW status.
2. Allow TCP port 443.
3. Block TCP port 8080.
4. Display iptables rules.
5. Display the nftables ruleset.
6. Create a temporary nftables rule to block a specified test port.
7. Remove the temporary rule.

Use a local test environment and document the effect of each command.

---

# PART 17: Instructor Notes

## Suggested Session Timing

| Section | Duration |
|---|---:|
| IDS fundamentals | 25 minutes |
| IDS vs IPS and detection techniques | 20 minutes |
| Firewall concepts and rule structure | 25 minutes |
| UFW and iptables | 25 minutes |
| nftables practical | 25 minutes |
| Honeypot concepts and local demonstration | 20 minutes |
| Suricata practical | 30 minutes |
| Assessment and discussion | 20 minutes |
| **Total** | **3 hours 10 minutes** |

## Teaching Recommendations

1. Begin with the security-camera analogy for IDS and the security-gate analogy for firewalls.
2. Draw the difference between IDS and IPS.
3. Explain false positives and false negatives using everyday examples.
4. Demonstrate UFW first because its commands are easier to understand.
5. Explain iptables as an important existing interface and nftables as the modern framework.
6. Perform the nftables exercise using a local-only test service.
7. Explain honeypots using the decoy analogy.
8. Use Suricata offline PCAP analysis so students do not accidentally monitor unrelated network traffic.
9. Make students explain why an alert was generated instead of simply copying its output.

## Safety Rules

- Never change firewall rules on a remote server without a recovery plan.
- Never flush the existing firewall ruleset just to make a classroom exercise easier.
- Do not expose classroom honeypots directly to the public internet.
- Keep decoy services isolated.
- Capture only authorized network traffic.
- Do not treat every IDS alert as proof of an attack.
- Protect logs and investigation data.
- Remove temporary firewall rules after practical exercises.
- Verify the firewall configuration before making it persistent.

---

# Session Summary

In this session, students learned how organizations monitor and protect network infrastructure.

They practiced:

- Understanding IDS and IPS.
- Network-based and host-based detection.
- Signature-based and anomaly-based detection.
- Understanding false positives and false negatives.
- Firewall concepts and rule management.
- UFW commands.
- iptables fundamentals.
- nftables configuration.
- Creating and testing a temporary firewall rule.
- Understanding honeypots and Cowrie.
- Building a harmless local decoy service.
- Creating a Suricata detection rule.
- Analyzing a PCAP file with Suricata.
- Investigating IDS alerts.

**Next Session: Session 20 – Wireless Network Security and Mobile Platforms**

We will explore Wi-Fi security, wireless encryption, access point security, wireless monitoring, and mobile platform security using tools such as Kismet, Aircrack-ng, ADB, and JADX.