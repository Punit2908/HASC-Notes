
# Session 14: System Hacking – System Access, Password Auditing and Privilege Security

**Made by:** Punit Jangra  
**Duration:** 3–3.5 Hours  
**Level:** Beginner to Intermediate  
**Course:** Ethical Hacking – Cyber Security

---

# Today's Mission

Imagine that a company has asked you to assess one of its internal servers.

Previous sessions have already helped you:

- Discover the server.
- Identify its open ports.
- Enumerate its network services.
- Identify possible vulnerabilities.
- Understand vulnerability reports.

Now the company wants to know:

- How are users authenticated?
- Are passwords stored securely?
- Are weak credentials a security concern?
- Which users have administrative privileges?
- Are remote access services configured securely?
- Could an ordinary account gain more access than it should?
- How can the organization reduce the risk of unauthorized system access?

This is where **System Hacking and System Security Assessment** becomes important.

We will use controlled password-auditing exercises, inspect system access configurations and learn the Metasploit Framework.

> **Lab safety:** Perform practical activities only on your own machines or instructor-provided targets. Password auditing must use generated classroom hashes, never real employee credentials. Keep intentionally vulnerable virtual machines on an isolated network.

---

# 1. Learning Objectives

By the end of this session, students should be able to:

1. Explain system hacking in the context of an ethical security assessment.
2. Understand the stages involved in gaining and maintaining system access.
3. Differentiate authentication, authorization and privilege escalation.
4. Explain how password auditing works.
5. Use John the Ripper to audit sample password hashes.
6. Understand Hashcat and its supported hash modes.
7. Identify weak account and remote-access configurations.
8. Inspect administrative privileges on Linux.
9. Understand the purpose and structure of Metasploit Framework.
10. Identify common Metasploit module types.
11. Use a safe Metasploit auxiliary module in an isolated lab.
12. Document findings and recommend system-hardening measures.

---

# PART 1: Understanding System Hacking

## 2. What Is System Hacking?

System hacking is the process of assessing how a computer system could be accessed, controlled or misused through weaknesses in authentication, software, configuration or access controls.

In ethical hacking, this process is performed with permission to identify weaknesses before they are abused.

A system may have weaknesses such as:

- Weak or reused passwords.
- Insecure remote login settings.
- Unnecessary administrator accounts.
- Excessive privileges.
- Outdated operating systems.
- Insecure service configurations.
- Exposed credentials.
- Incorrectly configured authentication policies.

### Real-world example

Consider a company's Linux server.

It contains:

- Employee accounts.
- Company documents.
- Application files.
- Database connection details.
- Administrative accounts.

Suppose an employee account uses a weak password.

If that account is compromised, the attacker may gain access to the files and services available to that user.

If the account also has unnecessary administrative privileges, the possible impact becomes much greater.

The important question is not simply whether someone can log in.

It is also:

**What can that person do after logging in?**

## 3. The System Access Lifecycle

A simplified system-security assessment can be represented as:

```text
Identify the Target
       |
       v
Investigate Available Services
       |
       v
Review Authentication
       |
       v
Assess Access Controls
       |
       v
Evaluate Security Weaknesses
       |
       v
Validate Findings
       |
       v
Recommend Remediation
```

This is a simplified learning model, not a mandatory sequence for every penetration test.

## 4. Important Terms

| Term | Meaning |
|---|---|
| Authentication | Verifying a user's identity |
| Authorization | Determining what an authenticated user can access |
| Credential | Information used to authenticate |
| Password Hash | A derived value used for password verification |
| Privilege | Permission to perform a particular action |
| Privilege Escalation | Obtaining permissions beyond the current authorized level |
| Session | A period of interaction between a user and a system |
| Account Lockout | Temporarily preventing login after a defined number of failed attempts |

### Authentication vs Authorization

Authentication answers:

**Who are you?**

Authorization answers:

**What are you allowed to do?**

Example:

A student logs into a college LMS.

- The login process verifies the student's identity.
- The application allows the student to view course material.
- The application does not allow the student to delete other students' accounts.

The first step is authentication. The permission checks are authorization.

---

# PART 2: Understanding System Access and Privileges

## 5. Standard User vs Administrator

Operating systems separate ordinary user activities from administrative operations.

### Linux

Linux commonly uses:

- Standard user accounts.
- Root account.
- `sudo` for authorized administrative operations.

### Windows

Windows commonly uses:

- Standard user accounts.
- Administrator accounts.
- User Account Control (UAC).

| Linux | Windows |
|---|---|
| Root | Administrator |
| `sudo` | UAC elevation |
| User groups | Security groups |
| File permissions | NTFS permissions |
| `sudoers` | Local security policy and group membership |

The exact permission model differs, but the principle is similar: users should receive only the access they need.

## 6. What Is Privilege Escalation?

Privilege escalation occurs when a user or process obtains permissions beyond those originally assigned.

There are two common categories.

### A. Vertical Privilege Escalation

A user gains a higher level of access.

Example:

```text
Standard User
     |
     v
Administrator
```

### B. Horizontal Privilege Escalation

A user accesses another account's resources without gaining a higher privilege level.

Example:

```text
User A
  |
  v
Accesses User B's private data
```

### Why can privilege escalation happen?

Common causes include:

- Incorrect permissions.
- Misconfigured administrative tools.
- Vulnerable software.
- Insecure service configurations.
- Poorly protected credentials.
- Excessive privileges.

### Important distinction

Finding a possible privilege-escalation weakness does not prove it can be exploited.

A security analyst must verify the relevant conditions and document the evidence.

## 7. Review Linux Administrative Access

We already studied Linux users and permissions in earlier sessions. We will now use that knowledge for a security audit.

Identify the current user:

```bash
whoami
```

Display user and group information:

```bash
id
```

Review the current user's groups:

```bash
groups
```

Check permitted sudo operations:

```bash
sudo -l
```

### What should an analyst look for?

- Does an ordinary account have unnecessary administrative access?
- Are administrative commands restricted appropriately?
- Are old or unused accounts still active?
- Are service accounts being used interactively without a reason?
- Are privileged operations documented?

### Practical observation

Run:

```bash
id
sudo -l
```

Record the current account and the administrative operations it is allowed to perform.

Do not change account permissions during this exercise.

## 8. The Principle of Least Privilege

The principle of least privilege means that users and applications should receive only the access required to perform their assigned tasks.

Example:

| Account | Appropriate access |
|---|---|
| Student | Access course material |
| Teacher | Manage course material |
| Web application account | Access required application files |
| Database service account | Access required database resources |
| Administrator | Perform approved system administration |

Why is this important?

If an account is compromised, its available permissions limit the damage that can be caused.

---

# PART 3: Password Security and Auditing

## 9. What Is Password Auditing?

Password auditing is the process of evaluating password strength and password-storage security.

Organizations use it to identify weak password practices and improve authentication security.

Password auditing may examine:

- Password policy.
- Password reuse.
- Weak password patterns.
- Password-storage algorithms.
- Salt usage.
- Authentication configuration.
- Account lockout policies.

### Example

Suppose an organization uses these passwords:

```text
admin123
welcome123
company2026
```

These are predictable patterns.

A password audit helps identify whether users are choosing passwords that are too easy to guess.

## 10. How Does Password Auditing Work?

A password-auditing tool can test candidate passwords against authorized password hashes.

Simplified process:

```text
Sample Password Hash
        |
        v
Password Auditing Tool
        |
        v
Generate Candidate Passwords
        |
        v
Process Candidate Passwords
        |
        v
Compare Results
        |
        v
Report Matching Candidates
```

If a candidate matches a hash, the tool has demonstrated that the password was discoverable using the tested candidates.

It does not mean every password can be recovered.

## 11. Quick Revision: Password Hashing

A secure application should not store user passwords as readable plaintext.

Instead, it should use a suitable password-hashing algorithm.

Examples:

- Argon2id.
- bcrypt.
- scrypt.
- PBKDF2.

A password-hashing function is deliberately designed to make large-scale guessing more expensive.

### What Is a Salt?

A salt is a random value used with a password before password hashing.

It helps prevent identical passwords from producing identical stored hashes when unique salts are used.

### Important

SHA-256 is a cryptographic hash function, but using it directly for password storage is not recommended.

We will use a plain SHA-256 hash only for a small educational demonstration because it is easy to reproduce.

Do not use this demonstration as a real password-storage design.

---

# PART 4: John the Ripper

## 12. What Is John the Ripper?

John the Ripper is a password-auditing tool.

It can test candidate passwords against supported password hashes.

Security professionals use it to:

- Audit sample password hashes.
- Evaluate password policies.
- Identify weak passwords in authorized assessments.
- Demonstrate why predictable passwords are dangerous.

We will use only hashes generated for this classroom exercise.

## 13. Installation

### Arch Linux

```bash
sudo pacman -S john
```

### Ubuntu / Debian

```bash
sudo apt update
sudo apt install john
```

Verify installation:

```bash
john --version
```

## 14. Generate a Classroom Test Hash

Create a sample password:

```bash
printf '%s' 'CyberLab123' > sample-password.txt
```

Generate its SHA-256 hash:

```bash
sha256sum sample-password.txt
```

Example output:

```text
<generated-hash>  sample-password.txt
```

The actual hash will be different from a placeholder. Copy the generated hash value.

### Create a Hash File

```bash
nano hashes.txt
```

Paste the generated hash on one line:

```text
<generated-sha256-hash>
```

Save the file.

## 15. Create a Small Wordlist

A wordlist contains candidate passwords.

Create one:

```bash
nano wordlist.txt
```

Add:

```text
password
admin123
CyberLab123
welcome123
student123
```

Save the file.

## 16. Run John the Ripper

```bash
john --format=Raw-SHA256 --wordlist=wordlist.txt hashes.txt
```

Display matching results:

```bash
john --show --format=Raw-SHA256 hashes.txt
```

### Understanding the command

| Option | Meaning |
|---|---|
| `john` | Starts John the Ripper |
| `--format=Raw-SHA256` | Specifies the hash format |
| `--wordlist=wordlist.txt` | Provides candidate passwords |
| `hashes.txt` | Contains the sample hash |

### What should students observe?

The tool should identify the matching candidate if it is present in the supplied wordlist and the hash format is correct.

### Why might it fail?

- The candidate password is not in the wordlist.
- The hash was copied incorrectly.
- The selected hash format is wrong.
- The file contains unexpected characters.
- The hash algorithm is not supported by the selected format.

A failed match does not prove that the password is strong.

It only means the tested candidates did not produce a match.

---

# PART 5: Hashcat

## 17. What Is Hashcat?

Hashcat is an advanced password-auditing and recovery tool.

It supports many hash formats and can use compatible CPU or GPU computing resources.

Security professionals use it to assess the strength of password hashes in authorized environments.

### John the Ripper vs Hashcat

| John the Ripper | Hashcat |
|---|---|
| Password-auditing tool | Password-auditing and recovery tool |
| Supports many hash formats | Supports many hash formats |
| Useful for classroom audits | Useful for larger auditing workloads |
| Supports CPU and available accelerators | Strong support for GPU acceleration |

Both tools are useful. Students should first understand hashing, salts and password security.

## 18. Installation

### Arch Linux

```bash
sudo pacman -S hashcat
```

### Ubuntu / Debian

```bash
sudo apt update
sudo apt install hashcat
```

Verify:

```bash
hashcat --version
```

Check available compute devices:

```bash
hashcat -I
```

Available devices depend on the hardware and installed drivers.

## 19. Understanding Hashcat Modes

Hashcat uses numeric identifiers for hash formats.

A few examples:

| Hash type | Mode |
|---|---:|
| MD5 | 0 |
| SHA-1 | 100 |
| SHA-256 | 1400 |

For complete information, consult:

https://hashcat.net/wiki/doku.php?id=example_hashes

## 20. Classroom Practical

Use the same sample SHA-256 hash from the previous exercise.

Create:

```bash
nano hashcat-sample.txt
```

Paste the generated hash into the file.

Run the classroom wordlist audit:

```bash
hashcat -m 1400 -a 0 hashcat-sample.txt wordlist.txt
```

Explanation:

- `-m 1400`: Selects SHA-256.
- `-a 0`: Selects dictionary attack mode.
- `hashcat-sample.txt`: Contains the sample hash.
- `wordlist.txt`: Contains the candidate passwords.

Display results:

```bash
hashcat -m 1400 --show hashcat-sample.txt
```

### Student comparison

Use the same hash and wordlist with both tools.

Record:

| Question | John | Hashcat |
|---|---|---|
| Did the candidate match? | | |
| Which hash format was selected? | | |
| What command was used? | | |
| What did the result demonstrate? | | |

The objective is to understand the process, not to recover real people's passwords.

---

# PART 6: Metasploit Framework

## 21. What Is Metasploit?

Metasploit Framework is an open-source penetration-testing framework.

It helps security professionals organize and perform controlled security tests.

It includes modules for:

- Service identification.
- Information gathering.
- Vulnerability validation.
- Exploit research.
- Payload handling.
- Post-assessment activities.

Official website:

https://www.metasploit.com/

Source code:

https://github.com/rapid7/metasploit-framework

### Is Metasploit a Vulnerability Scanner?

Not exactly.

Greenbone and Nessus are primarily vulnerability-scanning platforms.

Metasploit is a broader penetration-testing framework that can help validate selected weaknesses in authorized environments.

## 22. Metasploit Architecture

Metasploit organizes functionality into modules.

| Module | Purpose |
|---|---|
| Auxiliary | Supporting checks such as service identification |
| Exploit | Attempts to take advantage of a vulnerability |
| Payload | Defines what runs after a successful exploit |
| Post | Performs post-exploitation activities |
| Encoder | Transforms payload representation |
| NOP | Provides no-operation instructions for certain exploit-development uses |

### Important distinction

An exploit and a payload are not the same thing.

- An exploit attempts to take advantage of a weakness.
- A payload defines the action performed after successful exploitation.

For this session, students will inspect module information and use a non-exploit auxiliary service-identification module.

## 23. Installation

### Kali Linux

Metasploit is commonly available through Kali's package repositories.

Check:

```bash
msfconsole --version
```

### Arch Linux

Check whether a package is available through your configured repositories:

```bash
pacman -Ss metasploit
```

If it is not available, use the official installation documentation rather than installing an untrusted copy.

Official documentation:

https://docs.metasploit.com/

**Instructor recommendation:** Use a dedicated Kali Linux VM for the Metasploit demonstration if installation on students' primary systems becomes a distraction.

## 24. Start Metasploit

```bash
msfconsole
```

You should see a prompt similar to:

```text
msf6 >
```

This is the Metasploit console.

### Useful commands

```text
help
```

Displays help.

```text
version
```

Displays the installed version.

```text
search <keyword>
```

Searches available modules.

```text
info <module>
```

Displays information about a module.

```text
show options
```

Displays the module's configuration options.

```text
back
```

Returns to the main console.

```text
exit
```

Closes Metasploit.

## 25. Understand a Module Before Using It

A security professional should never run a module without understanding its purpose.

Before using any module, inspect:

1. Module name.
2. Module type.
3. Description.
4. Required options.
5. Target requirements.
6. Expected output.
7. Whether the module performs intrusive actions.

For example, search for an SSH version-checking module:

```text
search ssh_version
```

Inspect its documentation:

```text
info auxiliary/scanner/ssh/ssh_version
```

This module is designed to identify SSH service information rather than exploit the service.

## 26. Practical: SSH Service Identification

Use only the isolated classroom target.

Start Metasploit:

```bash
msfconsole
```

Select the auxiliary module:

```text
use auxiliary/scanner/ssh/ssh_version
```

Inspect its options:

```text
show options
```

Set the target IP:

```text
set RHOSTS 192.168.56.105
```

Replace the example address with your assigned lab target.

Run:

```text
run
```

The output may identify:

- Target IP.
- SSH service information.
- Service banner or version information.

The exact result depends on the target.

### What did we learn?

Metasploit can perform service-related checks as part of a larger assessment.

The detected information should still be compared with other evidence, such as the target's package information and vendor documentation.

### Safety boundary

This practical uses an auxiliary service-identification module only.

Do not select exploit, payload or post-exploitation modules during this introductory exercise.

---

# PART 7: Reviewing Remote Access Security

## 27. Why Is Remote Access Important?

Organizations use remote-access services to manage systems from other locations.

Examples include:

- SSH on Linux.
- Remote Desktop Protocol (RDP) on Windows.
- Remote management services.
- VPN-based administrative access.

If remote access is poorly configured, an organization may expose important systems to unauthorized users.

## 28. Inspect SSH Security Settings

On the Ubuntu target:

```bash
sudo sshd -T | grep -E 'permitrootlogin|passwordauthentication|pubkeyauthentication'
```

This displays selected effective SSH settings.

Important settings include:

| Setting | Purpose |
|---|---|
| `PermitRootLogin` | Controls direct root login |
| `PasswordAuthentication` | Controls password-based SSH authentication |
| `PubkeyAuthentication` | Controls public-key authentication |
| `AllowUsers` | Restricts which users can log in |
| `MaxAuthTries` | Limits authentication attempts per connection |

### What should an administrator consider?

- Use strong authentication.
- Prefer public-key authentication where appropriate.
- Restrict administrative access.
- Disable unnecessary remote services.
- Keep the SSH server updated.
- Monitor failed login attempts.
- Use MFA where supported by the access architecture.

Do not change SSH authentication settings during the exercise. A careless change can lock administrators out of a server.

---

# PART 8: Complete Practical Assessment

## 29. Practical: System Security Audit

### Scenario

You are a junior security analyst.

Your instructor provides an Ubuntu Server inside an isolated classroom network.

Your responsibility is to investigate its account security, administrative access and remote-access configuration.

### Task 1: Identify the current account

```bash
whoami
id
groups
```

Record:

- Username.
- User ID.
- Group memberships.

### Task 2: Review administrative access

```bash
sudo -l
```

Record which administrative commands are permitted.

### Task 3: Inspect SSH configuration

```bash
sudo sshd -T | grep -E 'permitrootlogin|passwordauthentication|pubkeyauthentication'
```

Record the effective settings.

### Task 4: Generate a classroom password hash

```bash
printf '%s' 'CyberLab123' | sha256sum
```

Copy the generated hash into a file named `hashes.txt`.

### Task 5: Audit using John the Ripper

Use the instructor-provided wordlist:

```bash
john --format=Raw-SHA256 --wordlist=wordlist.txt hashes.txt
```

Display the result:

```bash
john --show --format=Raw-SHA256 hashes.txt
```

### Task 6: Audit using Hashcat

Use the same hash and wordlist:

```bash
hashcat -m 1400 -a 0 hashes.txt wordlist.txt
```

Compare the results.

### Task 7: Inspect Metasploit module information

Search:

```text
search ssh_version
```

Read the module description and identify its purpose.

### Task 8: Perform service identification

Use the SSH version-identification auxiliary module against the isolated target.

Record the output.

### Task 9: Prepare findings

| Area | Observation | Recommendation |
|---|---|---|
| Account security | | |
| Administrative access | | |
| SSH configuration | | |
| Password audit | | |
| Service information | | |

### Task 10: Prepare a report

Your report must contain:

1. Assessment overview.
2. Target information.
3. Tools used.
4. User and privilege observations.
5. Password-auditing results.
6. SSH configuration observations.
7. Evidence.
8. Security implications.
9. Recommended remediation.

Do not report a weakness as confirmed unless the evidence supports it.

---

# PART 9: Assessment Questions

## Theory Questions

1. What is system hacking?
2. What is the difference between authentication and authorization?
3. What is privilege escalation?
4. Explain vertical and horizontal privilege escalation.
5. What is the principle of least privilege?
6. What is password auditing?
7. Why should passwords not be stored in plaintext?
8. What is the purpose of a salt?
9. Why is SHA-256 alone not recommended for password storage?
10. What is John the Ripper?
11. What is Hashcat?
12. What is the difference between John and Hashcat?
13. What is Metasploit Framework?
14. What are auxiliary modules?
15. What is the difference between an exploit and a payload?
16. What is SSH?
17. Why is public-key authentication useful?
18. Why should administrative access be restricted?
19. Does a successful password audit prove that every account is weak?
20. Why must a security analyst verify findings?

## Practical Questions

1. Identify the current Linux user and its groups.
2. Inspect the user's sudo permissions.
3. Review selected SSH security settings.
4. Generate a sample SHA-256 hash.
5. Audit the sample hash using John the Ripper.
6. Audit the same hash using Hashcat.
7. Identify an SSH version-checking module in Metasploit.
8. Explain what the module does.
9. Prepare a short system-security assessment report.

---

# PART 10: Homework

## Homework 1: Research

Explain the following:

- Authentication.
- Authorization.
- Privilege escalation.
- Least privilege.
- Password auditing.
- Salt.
- Argon2id.
- bcrypt.
- John the Ripper.
- Hashcat.
- Metasploit.
- Auxiliary module.
- Exploit.
- Payload.

## Homework 2: Password Security Comparison

Compare the following password-storage approaches:

| Approach | Security consideration |
|---|---|
| Plaintext | Passwords are directly readable |
| SHA-256 alone | Too fast for secure password storage |
| SHA-256 with salt | Still not a dedicated password-hashing design |
| bcrypt | Designed for password hashing |
| Argon2id | Modern memory-hard password hashing |

Explain why modern applications should use a dedicated password-hashing algorithm.

## Homework 3: System Security Report

Prepare a report containing five observations from the classroom system.

For every observation, include:

1. Evidence.
2. Possible impact.
3. Priority.
4. Recommended remediation.

---

# PART 11: Instructor Notes

## Suggested Session Timing

| Activity | Duration |
|---|---:|
| System hacking introduction | 15 minutes |
| Authentication and privilege concepts | 25 minutes |
| Password security revision | 20 minutes |
| John the Ripper practical | 25 minutes |
| Hashcat practical | 20 minutes |
| Linux account and SSH audit | 25 minutes |
| Metasploit introduction and demonstration | 30 minutes |
| Final assessment and report | 30 minutes |

## Teaching Advice

Do not present system hacking as simply gaining access to a computer.

Explain the security concepts behind every activity.

Ask students:

1. How does the system identify a user?
2. How does it decide what that user can access?
3. Why are weak passwords dangerous?
4. Why is password hashing necessary?
5. What happens when a normal user has unnecessary administrative privileges?
6. How can remote access be secured?
7. What does Metasploit actually do in this practical?

The objective is to understand system access, identify weaknesses and recommend appropriate security improvements.

---

# Session Summary

In this session, we learned:

- System access and authentication.
- Authentication vs authorization.
- Vertical and horizontal privilege escalation.
- Password auditing.
- John the Ripper.
- Hashcat.
- Linux administrative access review.
- SSH security settings.
- Metasploit module architecture.
- Safe service identification.
- System-hardening recommendations.

The most important lesson:

> Getting access is only one part of a security assessment. Understanding the permissions, limitations and risks associated with that access is what makes the assessment useful.

---

# Next Session

## Session 15: Malware Threats and Analysis

Topics:

- What is malware?
- Virus, worm, Trojan, ransomware and spyware.
- Malware infection methods.
- Malware behavior and indicators of compromise.
- Static and dynamic malware analysis.
- File hashes and malware identification.
- Basic malware detection techniques.
- Malware prevention and incident response.

Tools planned:

- YARA.
- Ghidra.
- VirusTotal.
- Autopsy for selected forensic exercises.

Practical environment:

Use harmless training samples, instructor-created files and approved malware-analysis datasets. Never download or execute live malware on student computers.
