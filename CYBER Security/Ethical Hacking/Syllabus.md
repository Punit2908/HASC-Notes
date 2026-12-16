
# Ethical Hacking – Complete Course Syllabus

**Made by:** Punit Jangra  
**Course:** Cyber Security – Ethical Hacking  
**Total Sessions:** 22  
**Additional Workshop:** Nmap Masterclass  
**Level:** Beginner to Intermediate

---

## Course Overview

This course introduces students to cybersecurity and ethical hacking through theoretical explanations, practical demonstrations, controlled laboratory exercises and security assessment activities.

Students will learn how to:

- Understand cybersecurity fundamentals.
- Investigate systems and network services.
- Identify and analyze security weaknesses.
- Understand common attack techniques.
- Use industry-relevant security tools.
- Apply defensive security practices.
- Prepare technical security assessment reports.

All practical activities must be performed on systems owned by the student or explicitly authorized for testing.

---

# Complete 22-Session Roadmap

## Module 1: Cybersecurity Foundations

| Session | Topic | Main Coverage |
|---:|---|---|
| 1 | Introduction to Cyber Security and Ethical Hacking | Cybersecurity fundamentals, CIA triad, hacker types, threats, vulnerabilities, attacks, ethical hacking and authorization |
| 2 | Linux Fundamentals and Security Lab Preparation | Linux terminal, filesystem basics, commands, processes, services and basic system operations |
| 3 | Ethical Hacking Methodology and Professional Conduct | Authorization, scope, rules of engagement, responsible disclosure, professional ethics |
| 4 | Penetration Testing Lifecycle | Planning, reconnaissance, scanning, enumeration, vulnerability assessment, reporting, remediation and retesting |
| 5 | Linux Filesystem and File Operations | Linux directory structure, paths, file operations, searching and text processing |
| 6 | Linux Users, Groups and Permissions | User accounts, groups, ownership, permissions, sudo, access control and least privilege |
| 7 | Linux System Monitoring and Network Diagnostics | Processes, services, logs, network interfaces, sockets and troubleshooting |
| 8 | Security Lab Setup and Introduction to Reconnaissance | Virtual machines, virtual networking, snapshots, passive and active reconnaissance, DNS fundamentals |
| 9 | Cryptography | Encoding, encryption, hashing, symmetric and asymmetric cryptography, digital signatures, TLS and password hashing |
| 10 | Footprinting and Reconnaissance | OSINT, WHOIS/RDAP, DNS investigation, certificate transparency, search operators and asset discovery |

## Module 2: Network Assessment and Vulnerability Analysis

| Session | Topic | Main Coverage |
|---:|---|---|
| 11 | Network Scanning – Fundamentals | IP addresses, ports, TCP/UDP, host discovery, basic Nmap scanning and service identification |
| 12 | Enumeration | SMB, FTP, SSH, SNMP, shared resources, exposed information and service investigation |
| 13 | Vulnerability Analysis | CVE, CWE, CPE, CVSS, Greenbone/OpenVAS, Nessus, SearchSploit, false positives, validation and risk prioritization |
| 14 | System Hacking | System access, authentication, password auditing, privilege escalation concepts, Metasploit, John the Ripper and Hashcat |

### Additional Workshop: Nmap Masterclass

A separate practical workshop that expands the Nmap topics from Session 11.

Coverage:

- Host discovery.
- TCP Connect and SYN scans.
- UDP scanning.
- Port selection.
- Service and version detection.
- OS detection.
- Nmap Scripting Engine.
- Timing and firewall behavior.
- Output formats.
- Scan interpretation and reporting.

**The Nmap Masterclass is additional practice and is not counted as one of the 22 numbered sessions.**

## Module 3: Attack Techniques and Defensive Security

| Session | Topic | Main Coverage |
|---:|---|---|
| 15 | Malware Threats and Analysis | Viruses, worms, Trojans, ransomware, spyware, malware behavior, static and dynamic analysis, indicators of compromise and malware prevention |
| 16 | Sniffing and Network Traffic Analysis | Packet capture, TCP/UDP analysis, DNS, HTTP, TLS, packet filters and traffic investigation |
| 17 | Social Engineering and Denial-of-Service | Social engineering methods, phishing awareness, human-factor security, DoS concepts, availability risks, detection and mitigation |
| 18 | Session Hijacking and Web Server Security | Sessions, cookies, tokens, session weaknesses, Burp Suite, OWASP ZAP, Nikto, HTTPS and web server hardening |
| 19 | IDS, Firewalls, Honeypots and Linux Firewall Management | IDS/IPS, Suricata, honeypots, Cowrie, firewall rules, UFW, iptables, nftables and Linux ACLs |

## Module 4: Specialized Security Domains

| Session | Topic | Main Coverage |
|---:|---|---|
| 20 | Wireless Network Security and Mobile Platforms | Wi-Fi security, wireless encryption, Aircrack-ng, Kismet, Android security, ADB, JADX and MobSF |
| 21 | IoT, OT and Cloud Security | IoT architecture, MQTT, OT security fundamentals, industrial systems, cloud security concepts, IAM, storage security, Prowler and ScoutSuite |
| 22 | DNS and Database Server Security + Final Assessment | DNS server security, BIND, DNS configuration, MySQL/PostgreSQL security, database access control, hardening, final practical assessment and reporting |

---

# Tool Integration Plan

Tools will be taught when students need them to understand a specific security concept.

| Tool | Planned Session | Purpose |
|---|---:|---|
| Nmap | 11 + Masterclass | Network scanning |
| SMBClient | 12 | SMB share investigation |
| Enum4linux-ng | 12 | SMB enumeration |
| SNMP utilities | 12 | SNMP enumeration |
| Greenbone/OpenVAS | 13 | Vulnerability scanning |
| Nessus | 13 | Vulnerability assessment demonstration |
| SearchSploit | 13 | Exploit research |
| John the Ripper | 14 | Password auditing |
| Hashcat | 14 | Password auditing |
| Metasploit Framework | 14 | Controlled security validation and module investigation |
| YARA | 15 | Pattern-based file detection |
| Ghidra | 15 | Reverse engineering introduction |
| VirusTotal | 15 | Malware intelligence and file analysis |
| Autopsy | 15 | Selected digital forensics exercises |
| Wireshark | 16 | Packet analysis |
| tcpdump | 16 | Command-line packet capture |
| GoPhish | 17 | Authorized phishing-awareness simulation |
| Burp Suite Community | 18 | HTTP request and session analysis |
| OWASP ZAP | 18 | Web application security testing |
| Nikto | 18 | Web server checks |
| Suricata | 19 | Network intrusion detection |
| Cowrie | 19 | SSH/Telnet honeypot |
| UFW | 19 | Linux firewall management |
| iptables/nftables | 19 | Linux packet filtering |
| Aircrack-ng | 20 | Authorized wireless security assessment |
| Kismet | 20 | Wireless discovery and monitoring |
| ADB | 20 | Android debugging and inspection |
| JADX | 20 | Android application reverse engineering |
| MobSF | 20 | Mobile application security analysis |
| MQTT Explorer | 21 | IoT MQTT investigation |
| Prowler | 21 | Cloud security assessment |
| ScoutSuite | 21 | Cloud configuration assessment |
| BIND utilities | 22 | DNS administration and investigation |
| MySQL/PostgreSQL tools | 22 | Database security and access review |

Tool availability, installation methods and licensing will be checked when preparing the corresponding session.

---

# Teaching Methodology

Each session should include:

1. Learning objectives.
2. Concept explanations from beginner level.
3. Real-world examples and analogies.
4. Relevant commands and tools.
5. Guided practical exercises.
6. Expected observations and output explanations.
7. Security implications.
8. Defensive recommendations.
9. Practical challenges.
10. Theory and practical assessment questions.
11. Homework and research tasks.
12. Instructor notes and session timing.

Students should understand why a command or tool is being used instead of simply memorizing commands.

---

# Final Course Outcome

By completing the course, students should be able to:

- Understand cybersecurity fundamentals.
- Use Linux for basic security operations.
- Perform authorized reconnaissance and network scanning.
- Enumerate common network services.
- Understand vulnerability reports and risk.
- Audit password security.
- Understand common system and application weaknesses.
- Analyze network traffic.
- Recognize social engineering and availability attacks.
- Understand session, wireless, mobile, IoT and cloud security.
- Configure basic defensive controls.
- Prepare a structured security assessment report.

## Final Practical Assessment

Students will complete a controlled security assessment using an instructor-provided lab.

The final submission should include:

- Lab and target information.
- Scope and authorization.
- Reconnaissance observations.
- Network scan results.
- Enumeration findings.
- Vulnerability assessment.
- Selected security analysis exercises.
- Defensive recommendations.
- Evidence and final report.

---

## Course Rules

- Never scan or test systems without permission.
- Do not use real employee credentials for password auditing.
- Do not run live malware on personal or classroom computers.
- Use isolated virtual machines for vulnerable targets.
- Do not conduct denial-of-service exercises against public services.
- Do not perform phishing exercises against real people without explicit organizational approval.
- Preserve evidence and document findings accurately.
- Treat security tools as assessment instruments, not toys.
