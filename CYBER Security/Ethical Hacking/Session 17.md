# Session 17: Social Engineering and Denial-of-Service (DoS)

**Course:** Ethical Hacking  
**Duration:** 3–3.5 Hours  
**Level:** Beginner to Intermediate  
**Made by:** Punit Jangra

---

# 1. Learning Objectives

By the end of this session, students should be able to:

1. Explain social engineering and its psychological foundations.
2. Identify common social engineering techniques.
3. Recognize phishing, spear phishing, whaling, and pretexting.
4. Identify suspicious emails, messages, websites, and phone calls.
5. Understand how social engineering affects organizations.
6. Explain DoS and DDoS attacks.
7. Understand common DoS attack categories.
8. Identify signs of a denial-of-service incident.
9. Understand basic defensive measures and incident response.
10. Perform safe phishing-awareness and service-availability exercises.

---

# PART 1: Introduction to Social Engineering

## 2. What Is Social Engineering?

Social engineering is the practice of manipulating people into performing actions or revealing information that may compromise their security.

Instead of directly attacking a computer system, an attacker targets the person using it.

### Simple analogy

Imagine a bank with:

- Strong doors.
- Security cameras.
- Alarm systems.
- Access cards.

But an employee opens the secure door for a stranger because the stranger claims to be the bank manager.

The security system may be technically strong, but the attacker exploited human trust.

That is social engineering.

### Why do attackers use social engineering?

People often make decisions based on:

- Trust.
- Fear.
- Curiosity.
- Urgency.
- Authority.
- Greed.
- Helpfulness.

Attackers exploit these emotions to influence decisions.

### Example

A student receives a message:

"Your college account will be permanently blocked in 10 minutes. Verify your password immediately."

The student becomes worried and opens the supplied link.

The message may lead to a fake login page designed to steal credentials.

The attack targets the student's fear and urgency rather than a technical vulnerability in the college server.

---

## 3. Psychological Principles Behind Social Engineering

Understanding human behavior helps us recognize manipulation.

### 3.1 Authority

People tend to follow instructions from someone they believe is in a position of authority.

**Example:** An attacker pretends to be an IT administrator and asks an employee to reveal a login code.

### 3.2 Urgency

Attackers create pressure so victims act without checking the facts.

**Example:** "Your account will be deleted in five minutes."

### 3.3 Fear

Attackers threaten consequences to encourage immediate action.

**Example:** "Your bank account has been suspended because of suspicious activity."

### 3.4 Curiosity

People naturally want to investigate interesting information.

**Example:** "See your confidential salary report."

### 3.5 Trust

Attackers may pretend to be colleagues, friends, customer support staff, or service providers.

### 3.6 Greed or Reward

People may be tempted by offers that appear too good to be true.

**Example:** "You have won a free smartphone. Pay a small processing fee to claim it."

### 3.7 Helpfulness

An attacker may pretend to need urgent assistance.

**Example:** Someone claiming to be a new employee asks for another employee's login credentials because they cannot access their account.

**Teaching point:** The strongest defense is not simply telling people to be careful. It is giving them a clear process for verifying requests.

---

# PART 2: Types of Social Engineering Attacks

## 4. Phishing

Phishing is a fraudulent attempt to obtain sensitive information by pretending to be a trustworthy person or organization.

It commonly happens through email, fake websites, and messages.

### Example

An employee receives an email:

**Subject:** Urgent: Password Expiration Notice

"Your password will expire today. Click below to keep your account active."

The link opens a fake login page.

If the employee enters credentials, the attacker may steal them.

### Common signs of phishing

1. Unusual sender address.
2. Suspicious links.
3. Unexpected attachments.
4. Spelling or grammar problems.
5. Threatening or urgent language.
6. Requests for passwords or verification codes.
7. Unexpected payment requests.
8. Offers that seem unrealistic.

**Important:** Professional-looking messages can also be phishing. Grammar mistakes are not a reliable detection method by themselves.

## 5. Spear Phishing

Spear phishing is a targeted phishing attack against a particular individual or organization.

Unlike generic phishing, the message may contain personal or organizational information.

**Example:**

An employee receives a message that refers to their actual department and a project they are working on.

The message appears more believable because it contains relevant context.

## 6. Whaling

Whaling is a type of targeted phishing aimed at senior executives or other high-value individuals.

Common targets include:

- Company directors.
- CEOs.
- Financial officers.
- Senior administrators.

The attacker may attempt to obtain sensitive business information or influence financial transactions.

## 7. Smishing

Smishing is phishing conducted through SMS or text messages.

**Example:**

"Your parcel is waiting. Pay the delivery fee using this link."

The link may lead to a fraudulent website.

## 8. Vishing

Vishing means voice phishing.

The attacker uses a phone call or voice communication to manipulate the victim.

**Example:**

Someone calls an employee claiming to be from the bank and asks for a one-time password.

A legitimate support representative should not need the customer's password or OTP.

## 9. Pretexting

Pretexting involves creating a false identity or believable story to obtain information or access.

**Example:**

An attacker pretends to be a technician and claims that an employee's computer needs urgent maintenance.

They then ask the employee to share account details.

## 10. Baiting

Baiting uses an attractive offer or item to tempt a victim.

**Example:**

A USB drive labelled "Employee Salary Details" is left in a public area.

A curious employee connects it to a computer.

The device could contain malicious software.

Never connect an unknown USB device to your computer.

## 11. Quid Pro Quo

Quid pro quo means offering something in exchange for information or access.

**Example:**

An attacker offers free technical support in exchange for the employee's login credentials.

## 12. Tailgating

Tailgating occurs when an unauthorized person follows an authorized person into a restricted physical area.

**Example:**

An employee opens a secure office door, and a stranger follows them inside without presenting an access card.

## 13. Shoulder Surfing

Shoulder surfing involves observing someone's screen, keyboard, or other sensitive information directly.

**Example:**

Someone watches an employee enter their password in a crowded public place.

## 14. Comparison of Social Engineering Attacks

| Attack | Main channel or technique |
|---|---|
| Phishing | Fraudulent emails or websites |
| Spear phishing | Targeted phishing |
| Whaling | Phishing targeting senior individuals |
| Smishing | SMS messages |
| Vishing | Phone or voice communication |
| Pretexting | False identity or story |
| Baiting | Attractive offer or object |
| Quid pro quo | Service or reward in exchange for information |
| Tailgating | Unauthorized physical entry |
| Shoulder surfing | Observing sensitive information |

---

# PART 3: Phishing Email Analysis

## 15. How to Analyze a Suspicious Email

A security analyst should not judge an email only by its subject or appearance.

The message should be examined carefully.

Important areas include:

- Sender address.
- Reply-to address.
- Email headers.
- Links.
- Attachments.
- Message content.
- Requests for sensitive information.

### Example suspicious email

**From:** support@example-security.invalid

**Subject:** Urgent Account Verification

**Message:**

"Dear User,

Your account will be disabled today. Please verify your password immediately using the link below.

Failure to complete verification may result in permanent account suspension."

### What looks suspicious?

1. The message creates urgency.
2. It asks the user to act immediately.
3. It provides an unexpected verification link.
4. It threatens account suspension.
5. The sender's identity has not been independently verified.

### What should the user do?

1. Do not click the link.
2. Do not download unexpected attachments.
3. Verify the request using an independently obtained official contact method.
4. Report the message to the organization's security team.
5. Delete or quarantine the message according to organizational policy.

---

## 16. Understanding Email Headers

An email header contains technical information about an email's journey.

It can include:

- From
- To
- Subject
- Date
- Message-ID
- Received
- Reply-To
- Authentication results

### Important email authentication technologies

**SPF – Sender Policy Framework**

Helps a receiving mail server check whether the sending server is authorized to send email for a domain.

**DKIM – DomainKeys Identified Mail**

Uses a digital signature to help verify that signed email content and selected headers have not been modified in transit.

**DMARC – Domain-based Message Authentication, Reporting and Conformance**

Allows domain owners to publish policies for handling email that fails certain authentication checks and receive reports.

### Important limitation

Passing SPF, DKIM, or DMARC checks does not guarantee that an email is harmless. A legitimate account can be compromised and used to send malicious messages.

---

# PART 4: Safe Phishing Awareness Practical

## 17. Practical 1: Identify a Phishing Message

Read the following training email.

**Subject:** Important: Verify Your College Account

**From:** college-support@example.invalid

**Message:**

"Dear Student,

We detected an unusual login attempt on your account.

To prevent permanent suspension, verify your account immediately.

Your account will be blocked if you do not respond within 10 minutes."

### Student Tasks

Identify at least five warning signs.

Suggested observations:

1. Artificial urgency.
2. Threat of account suspension.
3. Unexpected security claim.
4. Unverified sender.
5. Pressure to respond immediately.

### Discussion

Ask students:

- Would you click the link?
- How would you verify whether the message is genuine?
- What information should never be shared?
- What should you do if you already entered your password?

### Instructor explanation

A good security habit is to visit the official website directly or contact the institution through a known, trusted channel.

Do not use contact details supplied only by the suspicious message.

---

## 18. Practical 2: Create a Phishing Awareness Poster

Ask students to create a small awareness poster containing:

- Three signs of phishing.
- Three actions to avoid.
- Three actions to take when receiving a suspicious email.

Suggested title:

**STOP – THINK – VERIFY**

This exercise teaches students how to communicate security advice to non-technical users.

---

# PART 5: Defending Against Social Engineering

## 19. Prevention Techniques

Organizations can reduce social engineering risks through several measures.

### 1. Security Awareness Training

Employees should learn how to identify suspicious requests and report them.

### 2. Multi-Factor Authentication

MFA requires an additional authentication factor beyond a password.

Examples:

- Authenticator application.
- Hardware security key.
- Passkey.
- Other approved authentication methods.

MFA reduces the impact of stolen passwords, although some phishing attacks can still target authentication sessions or approval requests.

### 3. Email Filtering

Email security systems can identify suspicious messages, malicious attachments, and known phishing links.

### 4. Verification Procedures

Employees should independently verify:

- Unusual payment requests.
- Requests to change bank details.
- Password reset requests.
- Requests for confidential information.

### 5. Least Privilege

Employees should only have the access necessary for their responsibilities.

This limits the potential damage if an account is compromised.

### 6. Reporting Mechanism

Organizations should make it easy to report suspicious emails and messages.

Employees should not be discouraged from reporting mistakes.

### 7. Physical Security

Use:

- Access cards.
- Visitor verification.
- Reception procedures.
- Secure disposal of documents.
- Restricted access to sensitive areas.

---

# PART 6: Introduction to Denial-of-Service

## 20. What Is a Denial-of-Service Attack?

A Denial-of-Service attack attempts to make a computer, network, website, or online service unavailable to legitimate users.

The attacker overwhelms or disrupts a service so that normal users cannot access it.

### Simple analogy

Imagine a small restaurant that can serve 30 customers at a time.

Suddenly, hundreds of people arrive with no intention of buying anything.

The restaurant becomes overcrowded, and genuine customers cannot enter.

A DoS attack creates a similar availability problem for a digital service.

### What can be affected?

- Websites.
- Web servers.
- Online applications.
- DNS services.
- Network infrastructure.
- Gaming servers.
- APIs.

## 21. What Is DDoS?

DDoS stands for Distributed Denial-of-Service.

In a normal DoS attack, the disruption may come from a single source.

In a DDoS attack, traffic or requests originate from many distributed sources.

These sources may include compromised devices controlled as part of a botnet.

### DoS vs DDoS

| DoS | DDoS |
|---|---|
| Usually involves a single attacking source | Involves multiple distributed sources |
| More centralized | Distributed across many devices |
| May be easier to trace to its source | Attribution can be more difficult |
| Impact depends on the attack and target | Can generate large-scale distributed traffic |

**Important:** The source IP addresses in a DDoS incident may belong to compromised devices. They are not necessarily the people controlling the attack.

---

# PART 7: Types of Denial-of-Service Attacks

## 22. Volumetric Attacks

Volumetric attacks attempt to consume available network bandwidth with excessive traffic.

The goal is to make it difficult for legitimate traffic to reach the target.

The impact may affect the target and other systems sharing the same network connection.

## 23. Protocol Attacks

Protocol attacks exploit weaknesses or resource-handling behavior in network protocols and infrastructure.

They may exhaust resources on:

- Firewalls.
- Load balancers.
- Network devices.
- Servers.

## 24. Application-Layer Attacks

Application-layer attacks target services such as websites or APIs.

They may attempt to exhaust application resources through excessive or costly requests.

For example, a web application may need to perform expensive database queries for every incoming request.

If it cannot handle the incoming workload, legitimate users may experience slow responses or service failure.

## 25. Common DoS Attack Categories

| Category | General idea |
|---|---|
| SYN flood | Abuses TCP connection-handling resources |
| UDP flood | Overwhelms a target with UDP traffic |
| ICMP flood | Uses excessive ICMP traffic |
| HTTP flood | Overwhelms web applications with requests |
| DNS amplification | Abuses DNS infrastructure to amplify traffic |
| Slow HTTP attacks | Attempts to exhaust server connection resources through slow request handling |

These are conceptual descriptions for recognition and defense. Students do not need to launch these attacks to understand them.

---

# PART 8: Understanding Service Availability

## 26. What Is Availability?

Availability is one of the three major principles of the CIA Triad.

The CIA Triad consists of:

1. Confidentiality
2. Integrity
3. Availability

### Confidentiality

Information should only be accessible to authorized users.

### Integrity

Information should remain accurate and protected from unauthorized modification.

### Availability

Systems and information should be accessible when authorized users need them.

### Example

Suppose a college examination portal contains student results.

- Confidentiality: Unauthorized people should not access private results.
- Integrity: Nobody should modify marks without authorization.
- Availability: Students should be able to access results when the portal is expected to work.

A DoS attack primarily targets availability.

---

# PART 9: Safe DoS Detection Practical

## 27. Practical 3: Monitor a Local Web Service

We will create a local web server and observe its normal behavior.

This is a safe availability-monitoring exercise, not a DoS attack.

### Step 1: Create a test directory

```bash
mkdir -p ~/dos-lab
cd ~/dos-lab
```

Create an HTML file:

```bash
cat > index.html << 'EOF'
<!DOCTYPE html>
<html>
<head>
    <title>Availability Lab</title>
</head>
<body>
    <h1>Service is Running</h1>
    <p>This is a harmless local monitoring exercise.</p>
</body>
</html>
EOF
```

### Step 2: Start the server

```bash
python -m http.server 8000 --bind 127.0.0.1
```

The server is bound to the loopback address, so it is not exposed to other machines on the network.

### Step 3: Check the service

Open another terminal:

```bash
curl -I http://127.0.0.1:8000
```

You should receive an HTTP response with a successful status, normally:

```text
HTTP/1.0 200 OK
```

### Step 4: Check the server port

```bash
ss -ltnp
```

Look for the listening TCP port `8000`.

### Step 5: Observe the service

Use:

```bash
watch -n 2 'curl -s -o /dev/null -w "%{http_code} %{time_total}\n" http://127.0.0.1:8000'
```

This checks the local server periodically and displays:

- HTTP status code.
- Response time.

### Step 6: Stop the server

Return to the server terminal and press:

```text
Ctrl + C
```

Observe the monitoring output.

The service should stop responding successfully.

### Learning outcome

Students have learned how to:

- Start a web service.
- Check whether it is available.
- Inspect a listening port.
- Monitor HTTP response status.
- Recognize service failure.

---

## 28. Practical 4: Understand Server Resource Monitoring

A service may become unavailable because of CPU, memory, or network resource exhaustion.

Linux provides several tools for investigating these conditions.

### Monitor CPU and memory

```bash
top
```

Or:

```bash
free -h
```

### Monitor processes

```bash
ps aux
```

### Monitor network connections

```bash
ss -s
```

### View listening services

```bash
ss -tulnp
```

### Monitor network interfaces

```bash
ip -s link
```

Look for:

- Received packets.
- Transmitted packets.
- Dropped packets.
- Interface errors.

### Teaching point

High CPU usage or high network traffic alone does not prove a DoS attack.

It may be caused by legitimate workload, software updates, backups, or configuration problems.

Analysts compare current activity with a normal baseline before reaching conclusions.

---

# PART 10: Detecting and Defending Against DoS/DDoS

## 29. Common Indicators of a DoS Incident

A security analyst may investigate the following observations:

1. Sudden increase in incoming traffic.
2. Unusually high numbers of connection attempts.
3. Slow website response.
4. Increased CPU or memory usage.
5. Repeated service timeouts.
6. Unusual network traffic patterns.
7. Large numbers of incomplete connections.
8. Unexpected spikes in application requests.

These are indicators that require investigation, not automatic proof of an attack.

## 30. Defensive Measures

### 1. Rate Limiting

Rate limiting controls how frequently a client can make requests.

Example:

An API may restrict how many requests a particular account or client can make within a defined period.

### 2. Load Balancing

Load balancing distributes incoming requests across multiple servers.

This helps prevent one server from handling all the workload.

### 3. Web Application Firewall

A WAF can inspect HTTP traffic and apply rules to filter certain unwanted requests.

### 4. CDN and DDoS Protection

Content Delivery Networks and specialized DDoS protection services can help absorb and filter malicious traffic.

### 5. Traffic Filtering

Firewalls and network security systems can block or limit traffic based on defined security policies.

### 6. Resource Monitoring

Monitor:

- CPU usage.
- Memory usage.
- Network throughput.
- Connection counts.
- Request rates.
- Application response times.

### 7. Redundancy

Use redundant infrastructure and appropriate failover mechanisms to reduce the impact of individual component failures.

### 8. Incident Response Plan

Organizations should have a documented procedure for detecting, escalating, mitigating, and recovering from service disruptions.

---

# PART 11: Incident Response Scenario

## 31. Practical 5: Investigate a Simulated Service Outage

**Scenario:**

A college website normally responds quickly.

Today, students report that:

- The website is loading very slowly.
- Some requests are timing out.
- The server's CPU usage is unusually high.
- Network traffic has increased.

You are part of the security investigation team.

### Student Tasks

Prepare an investigation plan.

Answer these questions:

1. How will you confirm whether the website is unavailable?
2. Which Linux commands will help you inspect server resources?
3. How will you check listening ports and network connections?
4. How can you compare current traffic with normal traffic?
5. What information should be collected before changing firewall rules?
6. When should the incident be escalated to the hosting provider or DDoS protection service?
7. How will you document the incident?

### Suggested investigation commands

```bash
uptime
```

```bash
top
```

```bash
free -h
```

```bash
ss -s
```

```bash
ss -tulnp
```

```bash
ip -s link
```

```bash
curl -I https://example.com
```

The final command is for checking a service you are authorized to test. Use your own lab or an approved monitoring target during practical work.

---

# PART 12: Incident Response and Recovery

## 32. What Should an Organization Do During a DoS Incident?

A structured response can be divided into stages.

### Step 1: Identify

Confirm that the service is experiencing abnormal behavior.

Collect:

- Time of incident.
- Affected services.
- Error rates.
- Traffic measurements.
- Server resource usage.

### Step 2: Analyze

Determine whether the issue is caused by:

- Legitimate traffic spikes.
- Application bugs.
- Infrastructure failure.
- Misconfiguration.
- A possible denial-of-service attack.

### Step 3: Mitigate

Depending on the incident:

- Enable appropriate rate limits.
- Apply approved traffic filtering.
- Activate CDN or DDoS protection.
- Contact the hosting provider.
- Scale infrastructure when appropriate.

Avoid blocking large address ranges without understanding the impact.

### Step 4: Recover

Restore normal service and verify:

- Website availability.
- Application functionality.
- Server resource levels.
- Error rates.
- Network performance.

### Step 5: Document

Record the incident timeline, evidence, mitigation steps, and lessons learned.

---

# PART 13: Final Practical Assessment

## 33. Assessment A: Social Engineering

Read the following situations and identify the technique.

1. An employee receives a fake bank SMS asking them to verify their account.
2. Someone calls an employee pretending to be an IT administrator.
3. A stranger follows an employee through a secure office entrance.
4. A fake email targets a company's CEO.
5. Someone leaves an unknown USB drive labelled "Confidential Salary Details."
6. A message creates urgency by threatening account suspension.

For each scenario, write:

- Attack type.
- Psychological technique used.
- Possible impact.
- Prevention method.

## 34. Assessment B: Denial-of-Service

Answer:

1. What is a DoS attack?
2. What is a DDoS attack?
3. Differentiate between DoS and DDoS.
4. What is a botnet?
5. What is a volumetric attack?
6. What is an application-layer attack?
7. What is a SYN flood?
8. Which part of the CIA Triad is primarily affected by DoS?
9. Mention four signs of a possible DoS incident.
10. How does rate limiting help?
11. What is the role of a WAF?
12. Why should server resource usage be monitored?
13. Why does high traffic not automatically prove an attack?
14. How can an organization recover from a DDoS incident?

---

# PART 14: Homework

## Assignment 1: Social Engineering Case Studies

Find three publicly documented social engineering incidents.

For each incident, describe:

- What happened.
- Which social engineering technique was involved.
- What the attacker wanted.
- How the victim or organization was affected.
- How the incident could have been prevented.

Use reliable public sources and do not reproduce instructions for carrying out the attacks.

## Assignment 2: Phishing Awareness

Create a one-page awareness guide titled:

**How to Identify and Report Phishing**

Include:

- Five warning signs.
- Five safe practices.
- Steps to report suspicious messages.

## Assignment 3: DoS and DDoS Comparison

Prepare a comparison covering:

- DoS.
- DDoS.
- Volumetric attacks.
- Protocol attacks.
- Application-layer attacks.

Include one defensive measure for each category.

## Assignment 4: Linux Monitoring

Run the following commands on your own Linux system:

```bash
uptime
```

```bash
free -h
```

```bash
top
```

```bash
ss -s
```

```bash
ip -s link
```

Write down what each command displays and explain why it may be useful during an availability investigation.

---

# PART 15: Instructor Notes

## Suggested Session Timing

| Section | Duration |
|---|---:|
| Introduction to social engineering | 20 minutes |
| Psychological principles | 20 minutes |
| Types of social engineering | 25 minutes |
| Phishing email analysis | 25 minutes |
| Social engineering practical | 15 minutes |
| Introduction to DoS and DDoS | 25 minutes |
| DoS categories and defenses | 25 minutes |
| Linux availability monitoring practical | 25 minutes |
| Assessment and discussion | 20 minutes |
| **Total** | **3 hours 20 minutes** |

## Teaching Recommendations

1. Begin with familiar examples such as fraudulent bank messages and fake account-verification emails.
2. Explain why people fall for manipulation without blaming victims.
3. Ask students to identify warning signs in the sample email before revealing the explanation.
4. Use the restaurant analogy to introduce DoS and DDoS.
5. Explain the difference between high traffic and malicious traffic.
6. Demonstrate Linux monitoring commands on a local system.
7. Emphasize that defense requires monitoring, filtering, planning, and incident response.
8. Never conduct DoS or DDoS demonstrations against public websites or networks.

## Safety Rules

- Do not send phishing messages to real people.
- Do not collect passwords or OTPs during awareness exercises.
- Use fictional identities and reserved example domains.
- Obtain written authorization for organizational security assessments.
- Do not generate denial-of-service traffic against public systems.
- Use local service monitoring for practical exercises.
- Do not install or operate botnet software.
- Preserve evidence during an incident and follow organizational response procedures.

---

# Session Summary

In this session, students learned how attackers manipulate people and how denial-of-service attacks affect digital services.

They studied:

- Social engineering and its psychological foundations.
- Phishing, spear phishing, whaling, smishing, and vishing.
- Pretexting, baiting, tailgating, and shoulder surfing.
- Email headers and SPF, DKIM, and DMARC.
- Security awareness and prevention.
- DoS and DDoS attacks.
- Volumetric, protocol, and application-layer attacks.
- Service availability and the CIA Triad.
- Linux resource and network monitoring.
- DoS incident response and recovery.

**Next Session: Session 18 – Session Hijacking and Web Server Security**

We will study how web sessions work, how session-related weaknesses can put users at risk, and how web servers can be configured and monitored securely.