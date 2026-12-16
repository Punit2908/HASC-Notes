# Session 15: Malware Threats and Analysis

**Course:** Ethical Hacking  
**Duration:** 3–3.5 Hours  
**Level:** Beginner to Intermediate  
**Made by:** Punit Jangra

---

## 1. Learning Objectives

By the end of this session, students should be able to:

1. Explain what malware is and why attackers create it.
2. Identify common malware categories and infection methods.
3. Differentiate between static and dynamic malware analysis.
4. Inspect suspicious files using Linux security tools.
5. Calculate and understand file hashes as malware identifiers.
6. Write basic YARA rules to identify suspicious file patterns.
7. Understand the purpose of VirusTotal and Ghidra.
8. Prepare a basic malware analysis report.

---

# PART 1: Understanding Malware

## 2. What Is Malware?

Malware stands for **Malicious Software**.

It is any software or code intentionally designed to damage systems, steal information, disrupt operations, spy on users, or gain unauthorized access.

Think of malware as a digital intruder.

A normal application performs tasks requested by its user. Malware performs harmful tasks without the user's informed permission.

### Real-world examples

- A fake PDF application secretly steals browser passwords.
- A ransomware program encrypts a company's files and demands payment.
- A spyware application secretly records user activity.
- A malicious USB device introduces harmful software into a computer.

## 3. Types of Malware

### 3.1 Virus

A virus attaches itself to another file or program and spreads when the infected file is executed or shared.

**Example:** An infected executable file that spreads when users share it.

### 3.2 Worm

A worm can spread between systems without needing to attach itself to another program.

**Example:** A worm exploiting a vulnerable network service to spread across connected computers.

**Difference between virus and worm:**

| Virus | Worm |
|---|---|
| Usually attaches to another file or program | Can operate independently |
| Often spreads when infected files are executed or shared | Can spread automatically over networks |
| May require user interaction | Can spread without direct user interaction |

### 3.3 Trojan Horse

A Trojan disguises itself as legitimate software but performs malicious activities.

**Example:** A fake video player that installs spyware in the background.

### 3.4 Ransomware

Ransomware blocks access to files or systems, commonly through encryption, and demands payment.

**Example:** A company's documents become inaccessible, and a ransom message appears.

### 3.5 Spyware

Spyware secretly collects information about a user or system.

It may collect:

- Browsing activity
- Personal information
- Login information
- Application usage
- System information

### 3.6 Keylogger

A keylogger records keyboard input.

It may be used to steal passwords, messages, and other sensitive information.

### 3.7 Rootkit

A rootkit is designed to hide malicious activity and maintain privileged access to a system.

It can make malicious files, processes, or system modifications difficult to detect.

### 3.8 Botnet Malware

Botnet malware turns infected systems into remotely controlled devices.

An attacker may use these devices to perform activities such as distributed denial-of-service attacks.

### 3.9 Fileless Malware

Fileless malware abuses legitimate system tools, scripts, or memory-based techniques instead of relying primarily on traditional malicious executable files stored on disk.

**Example:** Abuse of legitimate scripting environments to execute unauthorized commands.

---

## 4. How Does Malware Enter a System?

Common infection methods include:

1. Phishing emails and malicious attachments.
2. Fake software downloads.
3. Malicious websites.
4. Infected USB devices.
5. Exploitation of vulnerable software.
6. Compromised software updates.
7. Malicious browser extensions.
8. Unauthorized remote access.

### Practical scenario

Imagine receiving an email:

**Subject:** Your Exam Result.pdf

The attachment is actually an executable file disguised with a misleading name.

The user opens it, and the program performs unauthorized actions.

The security lesson: never trust a file based only on its name or icon. Examine its actual file type and source.

---

# PART 2: Malware Analysis Fundamentals

## 5. What Is Malware Analysis?

Malware analysis is the process of examining suspicious software to understand:

- What the file is.
- What it might do.
- Which systems or files it may affect.
- Whether it communicates with external systems.
- How to detect and prevent its activity.

Security analysts use malware analysis to investigate incidents, create detection rules, and understand threats.

## 6. Types of Malware Analysis

There are two major approaches.

### 6.1 Static Analysis

Static analysis means examining a file without executing it.

Think of it like examining a suspicious package without opening or activating anything inside it.

An analyst may inspect:

- File type
- File size
- Hash value
- Metadata
- Embedded strings
- Imported functions
- Executable structure
- Suspicious indicators

**Advantages:**
- Does not require executing the suspicious file.
- Useful for initial investigation.
- Can reveal useful indicators quickly.

**Limitations:**
- Some information may be hidden or encrypted.
- Obfuscated software may make analysis difficult.
- Static inspection cannot always reveal actual runtime behavior.

### 6.2 Dynamic Analysis

Dynamic analysis involves observing a program while it runs in a controlled environment.

Analysts may monitor:

- Processes
- File creation and modification
- Network connections
- Registry changes on Windows
- System calls
- Application behavior

Think of it as observing an animal in a controlled research enclosure rather than releasing it into a public environment.

**Advantages:**
- Reveals actual runtime behavior.
- Can expose activity that static analysis misses.
- Helps identify network and system interactions.

**Limitations:**
- Requires a carefully isolated environment.
- Malware may detect virtual machines or analysis tools.
- Running a suspicious sample can cause damage if containment fails.

### Static vs Dynamic Analysis

| Static Analysis | Dynamic Analysis |
|---|---|
| Does not execute the file | Executes the file in a controlled environment |
| Examines file properties and contents | Observes runtime behavior |
| Lower operational risk | Higher operational risk |
| Useful for initial investigation | Useful for behavior investigation |
| Tools: file, strings, YARA, Ghidra | Tools: isolated VM, process monitor, Wireshark |

**Important:** Never run unknown malware on your normal laptop, classroom computer, or a shared network. Dynamic malware analysis belongs in a properly isolated, disposable lab.

---

# PART 3: Practical File Investigation in Linux

## 7. Tools Required

For this session, we will use:

| Tool | Purpose |
|---|---|
| `file` | Identify actual file type |
| `stat` | Inspect file metadata |
| `sha256sum` | Calculate file hash |
| `strings` | Extract readable strings |
| `xxd` | Inspect hexadecimal content |
| `YARA` | Detect patterns using rules |
| `Ghidra` | Reverse-engineer executable files |
| VirusTotal | Check reputation and security detections |

### Installation on Arch Linux

```bash
sudo pacman -Syu
sudo pacman -S file binutils xxd yara
```

If `xxd` is unavailable as a separate package on your system, check which package provides it:

```bash
pacman -F xxd
```

Ghidra can be installed through the available Arch package sources or its official distribution. Check the current package availability before installation.

### Debian / Ubuntu / Kali

```bash
sudo apt update
sudo apt install file binutils xxd yara
```

---

## 8. Create a Safe Malware Analysis Lab

For today's exercises, we will create harmless text files that imitate suspicious indicators.

These are not malware. They are controlled training samples designed to teach investigation techniques.

Create a directory:

```bash
mkdir -p ~/malware-lab/samples
mkdir -p ~/malware-lab/reports
cd ~/malware-lab
```

Create a harmless training sample:

```bash
cat > samples/suspicious_note.txt << 'EOF'
TRAINING SAMPLE - NOT MALWARE

This file is intentionally harmless.

Suspicious indicators for analysis:
powershell
cmd.exe
download
http://example.invalid/update
startup
encoded_command

No malicious code is present.
EOF
```

Create another sample:

```bash
cat > samples/normal_note.txt << 'EOF'
This is a normal classroom document.

It contains information about computer security,
password protection, and safe browsing.
EOF
```

We now have two files to investigate.

---

## 9. Practical 1: Identify File Types

Use the `file` command:

```bash
file samples/suspicious_note.txt
file samples/normal_note.txt
```

Expected observation:

Both files should be identified as ASCII text or a similar text format.

### Why is this important?

A file's extension does not guarantee its actual format.

For example, a file named:

```text
invoice.pdf
```

may actually contain executable content.

Security analysts inspect the actual file type instead of trusting the filename.

---

## 10. Practical 2: Inspect File Metadata

Use:

```bash
stat samples/suspicious_note.txt
```

You will see information such as:

- File size
- File permissions
- Owner
- Modification time
- Access time
- Inode information

### Why is metadata useful?

Suppose an employee reports that a suspicious file appeared on their computer.

Its metadata may help an investigator understand:

- When it was modified.
- Who owns it.
- Whether its permissions are unusual.
- Whether multiple files appeared around the same time.

Metadata is evidence, but it does not independently prove that a file is malicious.

---

## 11. Practical 3: Calculate File Hashes

A hash is a fixed-length value calculated from file contents.

Even a small change in the file generally produces a different hash.

Calculate SHA-256:

```bash
sha256sum samples/suspicious_note.txt
```

Calculate the hash of the normal file:

```bash
sha256sum samples/normal_note.txt
```

The output will look similar to:

```text
<64-character-hash>  samples/suspicious_note.txt
```

The actual hash will be different on your system.

### Why are hashes useful?

Security analysts use hashes to identify known files.

For example:

- An antivirus product may recognize a known malicious file by its hash.
- An incident response team may check whether a particular file exists on multiple computers.
- An investigator may calculate a hash before and after analysis to verify file integrity.

### Important limitation

A hash is an identifier, not a verdict.

A file with an unknown hash is not automatically safe. A malicious file can also have a different hash from every previously known sample.

---

## 12. Practical 4: Extract Readable Strings

Use:

```bash
strings samples/suspicious_note.txt
```

This displays readable sequences of characters found inside the file.

You should notice strings such as:

```text
powershell
cmd.exe
download
http://example.invalid/update
startup
encoded_command
```

### Why does this matter?

An executable may contain readable information such as:

- URLs
- File paths
- Error messages
- Command names
- Library names
- Suspicious keywords

Analysts use these strings as clues.

However, finding a suspicious string does not prove malicious behavior. Legitimate applications may also contain commands, URLs, or system-related text.

---

## 13. Practical 5: Examine Hexadecimal Content

Use:

```bash
xxd samples/suspicious_note.txt | head
```

This displays the file's hexadecimal representation alongside readable characters.

Computers store information as binary data. Hexadecimal is a convenient way for analysts to inspect that data.

### What is a file signature?

Many file formats begin with recognizable byte sequences called magic bytes or file signatures.

For example:

| Format | Common signature |
|---|---|
| PDF | `%PDF` |
| PNG | `89 50 4E 47` |
| ZIP | `50 4B 03 04` |

The file extension can be changed easily, but changing an extension does not change the underlying file format.

---

# PART 4: YARA - Malware Pattern Detection

## 14. What Is YARA?

YARA is a pattern-matching tool used by security researchers and malware analysts to identify files based on specific characteristics.

Think of YARA as a security guard with a checklist.

For example, you tell it:

"If a file contains these particular strings, flag it for further investigation."

YARA rules can match:

- Text strings
- Hexadecimal patterns
- File characteristics
- Logical combinations of conditions

YARA is widely used in malware research and threat hunting.

## 15. Understanding YARA Rule Structure

A basic YARA rule looks like this:

```yara
rule Example_Rule
{
    meta:
        author = "Punit Jangra"
        description = "Example training rule"

    strings:
        $text1 = "powershell"
        $text2 = "cmd.exe"

    condition:
        any of them
}
```

Let's understand every section.

### Rule name

```yara
rule Example_Rule
```

Defines the name of the rule.

### Metadata

```yara
meta:
    author = "Punit Jangra"
    description = "Example training rule"
```

Stores information about the rule.

### Strings

```yara
strings:
    $text1 = "powershell"
    $text2 = "cmd.exe"
```

Defines patterns to search for.

### Condition

```yara
condition:
    any of them
```

The rule matches if at least one defined string is found.

---

## 16. Practical 6: Write Your First YARA Rule

Create a rule file:

```bash
nano malware_training.yar
```

Add:

```yara
rule Suspicious_Training_Indicators
{
    meta:
        author = "Punit Jangra"
        description = "Detects harmless training indicators"

    strings:
        $a = "powershell"
        $b = "cmd.exe"
        $c = "encoded_command"

    condition:
        2 of them
}
```

Save the file.

Now scan the training directory:

```bash
yara malware_training.yar samples/suspicious_note.txt
```

Expected result:

```text
Suspicious_Training_Indicators samples/suspicious_note.txt
```

Now scan the normal file:

```bash
yara malware_training.yar samples/normal_note.txt
```

Expected observation:

No match should be displayed.

### Understand the condition

```yara
2 of them
```

This means at least two of the defined strings must be present.

Try changing the condition to:

```yara
any of them
```

Then scan again.

Observe how the detection result changes.

### Practical Challenge

Create another rule that detects the presence of both:

- `download`
- `startup`

Use:

```yara
all of them
```

Test it against both training files.

### Important concept: False Positives

A false positive occurs when a detection rule flags a harmless file as suspicious.

For example, a legitimate system administration guide may contain the words `powershell` and `cmd.exe`.

Therefore, YARA matches should be treated as investigation leads, not proof of infection.

---

# PART 5: VirusTotal

## 17. What Is VirusTotal?

VirusTotal is an online service that analyzes submitted files, URLs, domains, and file hashes using multiple security tools and detection engines.

Website:

https://www.virustotal.com/

It can help analysts investigate:

- Known file hashes
- Suspicious URLs
- Domains
- Uploaded files
- Security vendor detections

### How does it work?

Suppose you have a suspicious file.

1. Calculate its SHA-256 hash.
2. Open VirusTotal.
3. Search for the hash.
4. Review available detection results.
5. Examine file information and community context.

### Understanding Detection Results

Suppose a report displays:

```text
5 / 70 security vendors flagged this file
```

This means five of the reporting engines flagged the file.

It does not automatically prove that the file is malicious.

Similarly, zero detections do not guarantee that a file is safe.

### Practical 7: Hash Lookup

Use the SHA-256 hash of one of your harmless training files.

Search for that hash on VirusTotal.

You may receive no existing report because the sample is newly created.

That is a useful learning point: an unknown hash is not proof of a threat.

**Privacy warning:** Do not upload confidential documents, personal files, company files, student records, or private samples to public analysis services without authorization. Public submissions may expose the submitted material or related information.

---

# PART 6: Introduction to Ghidra

## 18. What Is Reverse Engineering?

Reverse engineering is the process of examining a compiled program to understand how it works.

Normally, a programmer writes source code:

```text
Source Code → Compiler → Executable Program
```

Reverse engineering attempts to inspect the compiled program and understand its internal logic.

It is used in:

- Malware analysis
- Vulnerability research
- Software security
- Digital forensics
- Incident response

## 19. What Is Ghidra?

Ghidra is a software reverse-engineering framework developed by the National Security Agency (NSA).

It helps analysts examine compiled programs.

Official website:

https://ghidra-sre.org/

### Important Ghidra Features

| Feature | Purpose |
|---|---|
| Disassembler | Converts machine instructions into assembly |
| Decompiler | Produces a higher-level representation of program logic |
| Function analysis | Identifies program functions |
| Symbol analysis | Helps identify names and references |
| Graph view | Displays program control flow |
| Search | Helps locate strings and functions |

## 20. Practical 8: Analyze a Harmless Program in Ghidra

We will create a small C program and analyze its compiled executable.

Create a file:

```bash
nano hello.c
```

Add:

```c
#include <stdio.h>

int main()
{
    printf("Welcome to Malware Analysis Training\n");
    printf("This is a harmless training program.\n");

    return 0;
}
```

Compile it:

```bash
gcc hello.c -o hello
```

Check the executable:

```bash
file hello
```

Calculate its hash:

```bash
sha256sum hello
```

Open Ghidra and:

1. Create a new non-shared project.
2. Import the `hello` executable.
3. Select the appropriate file format.
4. Run automatic analysis.
5. Open the program in CodeBrowser.
6. Locate the `main` function.
7. Examine the decompiled code.
8. Find the printed text strings.

### What should students observe?

The original C program contains readable source code.

The compiled executable contains machine instructions, but Ghidra can help reconstruct a readable representation of its logic.

The decompiled output may not look exactly like the original source code.

This is because compilation transforms the original program and may remove or alter some source-level information.

---

# PART 7: Safe Malware Investigation Workflow

## 21. How a Security Analyst Investigates a Suspicious File

A professional investigation follows a controlled process.

### Step 1: Record the Evidence

Record:

- File name
- File location
- File size
- File type
- SHA-256 hash
- Date and time of collection

### Step 2: Perform Static Analysis

Use:

- `file`
- `stat`
- `sha256sum`
- `strings`
- `xxd`
- YARA

### Step 3: Check Reputation

Use approved threat intelligence services to investigate known hashes, URLs, and domains.

### Step 4: Perform Deeper Analysis

If necessary, use Ghidra or other reverse-engineering tools to understand the program.

### Step 5: Dynamic Analysis

Only when authorized and necessary, use a properly isolated disposable virtual machine with snapshots and controlled networking.

Never use your everyday laptop or a shared classroom network for live malware execution.

### Step 6: Document Findings

Record evidence, observations, limitations, and recommended actions.

---

# PART 8: Practical Assessment

## 22. Final Practical: Investigate a Suspicious Training File

**Scenario:**

An employee reports receiving an unfamiliar file named `security_update.txt`.

You are assigned to perform an initial investigation.

Use the harmless training sample created earlier.

### Tasks

1. Identify the actual file type.
2. Inspect its metadata.
3. Calculate its SHA-256 hash.
4. Extract readable strings.
5. Inspect its hexadecimal content.
6. Write a YARA rule to detect at least two suspicious training indicators.
7. Scan the file using YARA.
8. Explain whether the result proves the file is malicious.
9. Write a short investigation report.

### Assessment Questions

1. What does malware mean?
2. Differentiate between a virus and a worm.
3. What is a Trojan horse?
4. What is ransomware?
5. What is the difference between static and dynamic analysis?
6. Why do analysts calculate SHA-256 hashes?
7. What does the `strings` command do?
8. What is YARA?
9. What is a false positive?
10. Why should unknown malware never be executed on a normal computer?
11. What is reverse engineering?
12. What is the purpose of Ghidra?
13. Does zero detection on VirusTotal guarantee that a file is safe?
14. Why is a file extension not sufficient to identify a file?
15. Why should confidential files not be uploaded to public scanning services?

---

# PART 9: Homework

## Assignment 1: Malware Research

Choose any three malware families and prepare a short report covering:

- Malware category
- How it spreads
- Its typical impact
- Detection methods
- Prevention methods

Do not download or execute malware samples.

## Assignment 2: YARA

Create two YARA rules:

1. A rule that detects a specific string.
2. A rule that detects at least two strings together.

Test both rules against harmless files you create yourself.

## Assignment 3: Tool Research

Write a short explanation of:

- YARA
- VirusTotal
- Ghidra
- Static analysis
- Dynamic analysis

Explain where each is useful in a cybersecurity career.

---

# PART 10: Instructor Notes

## Suggested Session Timing

| Section | Duration |
|---|---:|
| Malware concepts and categories | 30 minutes |
| Malware analysis fundamentals | 25 minutes |
| Linux file investigation practicals | 35 minutes |
| YARA theory and practical | 35 minutes |
| VirusTotal demonstration | 15 minutes |
| Ghidra introduction and practical | 35 minutes |
| Assessment and discussion | 20 minutes |
| **Total** | **3 hours 15 minutes** |

## Teaching Recommendations

1. Start with familiar examples such as fake applications, phishing attachments, and ransomware.
2. Explain malware categories using real-world scenarios rather than asking students to memorize definitions.
3. Let students run every Linux command themselves.
4. Explain why a hash is useful, but emphasize that hashes alone cannot establish whether a file is malicious.
5. Spend extra time on YARA because students can immediately apply it to detection exercises.
6. Demonstrate Ghidra using only the harmless compiled program.
7. Keep all exercises within an authorized and isolated lab.

## Safety Rules

- Never download random malware from the internet for classroom practice.
- Never execute unknown files on a personal or classroom computer.
- Never disable antivirus protection to run suspicious samples.
- Never connect a malware-analysis VM to a production network.
- Use harmless training files and binaries for practical exercises.
- Obtain authorization before investigating real organizational files.
- Preserve evidence and document every analysis step.

---

## Session Summary

In this session, students learned how malware works, how it enters systems, and how security analysts investigate suspicious files.

They practiced:

- Identifying file types
- Inspecting file metadata
- Calculating SHA-256 hashes
- Extracting readable strings
- Examining hexadecimal content
- Creating and testing YARA rules
- Understanding VirusTotal reports
- Exploring reverse engineering with Ghidra

**Next Session: Session 16 – Sniffing and Network Traffic Analysis**

We will study how network packets travel, how analysts capture and inspect traffic, and how tools such as Wireshark and tcpdump help identify suspicious network activity.