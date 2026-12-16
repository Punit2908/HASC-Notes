# Session 20: Wireless Network Security and Mobile Platforms

**Course:** Ethical Hacking  
**Duration:** 3–3.5 Hours  
**Level:** Beginner to Intermediate  
**Made by:** Punit Jangra

---

# 1. Learning Objectives

By the end of this session, students should be able to:

1. Explain how wireless networks work.
2. Understand Wi-Fi standards, frequencies, channels, and access points.
3. Differentiate between WEP, WPA, WPA2, and WPA3.
4. Identify common wireless network attacks.
5. Understand wireless monitoring and the purpose of Kismet.
6. Understand the purpose of Aircrack-ng and Wireshark.
7. Apply basic wireless network security practices.
8. Explain Android architecture and application security.
9. Understand Android permissions and application sandboxing.
10. Use ADB to inspect an Android device.
11. Inspect an Android application package (APK) using JADX.
12. Identify common mobile application security weaknesses.

---

# PART 1: Introduction to Wireless Networks

## 2. What Is a Wireless Network?

A wireless network allows devices to communicate without requiring a physical network cable.

Instead of using Ethernet cables, devices communicate through radio signals.

Common wireless technologies include:

- Wi-Fi.
- Bluetooth.
- NFC.
- Cellular networks.
- Zigbee.

In this session, we will focus primarily on Wi-Fi and Android mobile security.

### Simple analogy

Imagine a classroom where students communicate with a teacher.

In a wired network, each student has a separate physical communication cable.

In a wireless network, students communicate using radio signals through a shared communication medium.

The wireless access point coordinates communication between connected devices.

## 3. Important Wireless Network Components

### 3.1 Wireless Access Point (AP)

An access point allows wireless devices to connect to a network.

A home Wi-Fi router usually includes:

- Wireless access point.
- Router.
- Network switch.
- DHCP server.
- Firewall features.

### 3.2 Wireless Client

A wireless client is a device that connects to a Wi-Fi network.

Examples:

- Laptop.
- Smartphone.
- Tablet.
- Smart television.
- IoT device.

### 3.3 SSID

SSID stands for Service Set Identifier.

It is the name associated with a Wi-Fi network.

Example:

```text
SSID: College_WiFi
```

When you open the Wi-Fi settings on your phone, the displayed network names are SSIDs.

### 3.4 BSSID

BSSID identifies a particular basic service set, commonly represented by the MAC address of a wireless access point radio.

Example:

```text
BSSID: 00:11:22:33:44:55
```

A network with multiple access points may have the same SSID but different BSSIDs.

### 3.5 Wireless Network Adapter

A wireless network adapter allows a computer to communicate over Wi-Fi.

Some adapters support special capabilities such as:

- Monitor mode.
- Packet injection.

These capabilities depend on the chipset, driver, firmware, and operating system.

---

## 4. How Does Wi-Fi Work?

A simplified Wi-Fi connection works like this:

1. A wireless access point broadcasts network information.
2. A client discovers the network.
3. The client selects the network.
4. The client and access point perform the required authentication and security negotiation.
5. The client obtains network configuration, commonly through DHCP.
6. The client can communicate with devices and services allowed by the network.

### Example

Suppose your laptop connects to:

```text
SSID: Student_WiFi
```

The laptop communicates with the access point using radio signals.

After the connection is established, the access point forwards permitted traffic into the network.

### Important distinction

Wi-Fi authentication and network authentication are not always the same thing.

For example:

- A Wi-Fi password may authenticate a device to a personal wireless network.
- An enterprise Wi-Fi network may use individual user credentials and an authentication server.

---

# PART 2: Wi-Fi Frequencies and Standards

## 5. Wi-Fi Frequency Bands

Wi-Fi commonly operates in the following frequency bands:

- 2.4 GHz.
- 5 GHz.
- 6 GHz.

### 2.4 GHz

Advantages:

- Longer range in many environments.
- Better ability to pass through certain obstacles.

Disadvantages:

- More interference.
- Fewer non-overlapping channels in common configurations.
- Often more crowded.

### 5 GHz

Advantages:

- More available channels in many regions.
- Often supports higher data rates.
- Usually experiences less congestion than 2.4 GHz.

Disadvantages:

- Range may be shorter in some environments.
- Signals may be more affected by walls and obstacles.

### 6 GHz

Advantages:

- Additional spectrum for supported Wi-Fi technologies.
- More room for high-performance wireless communication.

Disadvantages:

- Requires compatible devices and access points.
- Availability and permitted channels depend on regional regulations.
- Range and coverage characteristics may limit use in some environments.

### Comparison

| Band | General Characteristics |
|---|---|
| 2.4 GHz | Longer range, more congestion |
| 5 GHz | Higher capacity, often less congestion |
| 6 GHz | Additional spectrum, newer compatible devices required |

## 6. Wi-Fi Standards

Wi-Fi standards are developed by the IEEE 802.11 working group.

| Wi-Fi Generation | IEEE Standard | General Description |
|---|---|---|
| Wi-Fi 4 | 802.11n | Introduced significant improvements in wireless throughput |
| Wi-Fi 5 | 802.11ac | Improved performance, primarily in 5 GHz |
| Wi-Fi 6 | 802.11ax | Improved efficiency and performance in dense environments |
| Wi-Fi 6E | 802.11ax | Extends Wi-Fi 6 operation into the 6 GHz band where permitted |
| Wi-Fi 7 | 802.11be | Adds further throughput and multi-link capabilities |

Students do not need to memorize every technical specification. They should understand that newer generations generally improve performance and efficiency, but security still depends on proper configuration.

## 7. What Are Wi-Fi Channels?

A Wi-Fi channel is a portion of radio spectrum used for communication.

For example, 2.4 GHz Wi-Fi uses channels numbered from 1 upward, with available channels depending on the region.

Two nearby networks using heavily overlapping channels may interfere with each other.

### Why are channels important?

Incorrect channel planning can lead to:

- Wireless congestion.
- Reduced performance.
- Connection instability.
- Interference.

Network administrators use wireless analysis tools to understand channel usage and select suitable configurations.

---

# PART 3: Wireless Security Protocols

## 8. What Is WEP?

WEP stands for Wired Equivalent Privacy.

It was an early Wi-Fi security mechanism.

WEP has serious cryptographic weaknesses and is considered insecure.

**Security recommendation:** Never use WEP for a modern wireless network.

## 9. What Is WPA?

WPA stands for Wi-Fi Protected Access.

It was introduced as an improvement over WEP.

It was designed to address weaknesses in earlier wireless security systems.

However, WPA is now outdated and should not be selected for new deployments.

## 10. What Is WPA2?

WPA2 is based on the IEEE 802.11i security standard.

It commonly uses AES-based CCMP protection.

WPA2-Personal commonly uses a shared passphrase.

WPA2-Enterprise commonly uses an authentication server and individual user credentials.

### WPA2-Personal

Commonly used in:

- Homes.
- Small offices.
- Small wireless networks.

### WPA2-Enterprise

Commonly used in:

- Universities.
- Large organizations.
- Enterprise networks.

It commonly uses 802.1X authentication and an authentication server such as RADIUS.

## 11. What Is WPA3?

WPA3 is a newer Wi-Fi security generation.

WPA3-Personal uses Simultaneous Authentication of Equals (SAE), which improves protection compared with the traditional WPA2-Personal password-based handshake design.

WPA3-Enterprise provides enterprise security options.

WPA3 also supports Protected Management Frames as part of its security requirements.

### Comparison

| Protocol | Security Status |
|---|---|
| WEP | Insecure and obsolete |
| WPA | Outdated |
| WPA2 | Widely deployed; secure when configured appropriately |
| WPA3 | Newer recommended option where supported |

### Security recommendations

- Prefer WPA3 when supported by all required devices.
- Use WPA2-AES/CCMP when WPA3 is unavailable.
- Avoid WEP and obsolete WPA configurations.
- Use a long, unique Wi-Fi passphrase.
- Update router firmware.
- Disable WPS when it is not required.
- Use a separate guest network.
- Avoid sharing the main network password unnecessarily.

---

# PART 4: Common Wireless Network Attacks

## 12. What Is Wireless Network Hacking?

Wireless network attacks target weaknesses in wireless communication, access point configuration, authentication, or connected devices.

The purpose may include:

- Unauthorized network access.
- Traffic interception.
- Credential theft.
- Service disruption.
- Impersonation of legitimate access points.
- Unauthorized access to connected devices.

Understanding these attacks helps security professionals recognize and prevent them.

## 13. Rogue Access Point

A rogue access point is an unauthorized wireless access point connected to or operating within an organization's network environment.

It may be installed by:

- An employee without permission.
- An attacker who gains network access.
- Someone attempting to bypass existing security controls.

### Why is it dangerous?

It may:

- Create an unauthorized entry point.
- Bypass network security policies.
- Expose internal systems.
- Allow unapproved devices to connect.

**Defense:**

- Monitor wireless infrastructure.
- Maintain an approved access point inventory.
- Use network access controls.
- Investigate unknown wireless devices.

## 14. Evil Twin Attack

An evil twin is a fraudulent wireless access point that imitates a legitimate network.

### Example

A student visits a public location and sees two networks:

```text
College_WiFi
College_WiFi_Free
```

The second network may be an unauthorized imitation.

If the student connects to a fraudulent access point, their traffic may be exposed to interception or manipulation depending on encryption, application security, and device behavior.

### Prevention

- Verify the official network name and connection instructions.
- Avoid automatically connecting to unknown networks.
- Use HTTPS.
- Use trusted VPN services where appropriate.
- Do not ignore certificate warnings.
- Report suspicious access points.

## 15. Deauthentication Attacks

Wi-Fi management frames help coordinate communication between wireless devices and access points.

A deauthentication attack abuses deauthentication messages to disrupt wireless connectivity.

### Possible impact

- Devices may lose connectivity.
- Users may experience repeated disconnections.
- Wireless services may become unavailable.

Protected Management Frames (PMF), defined by IEEE 802.11w and incorporated into modern Wi-Fi security configurations, help protect against certain forged management-frame attacks.

### Prevention

- Use WPA3 where supported.
- Enable PMF where appropriate.
- Monitor unexpected disconnections.
- Investigate repeated wireless disruptions.

## 16. Wireless Eavesdropping

Wireless eavesdropping involves observing wireless communication without authorization.

The amount of information an observer can obtain depends on:

- Encryption.
- Network configuration.
- Application protocols.
- Device security.
- The observer's position and capabilities.

### Prevention

- Use modern Wi-Fi encryption.
- Prefer HTTPS.
- Keep devices updated.
- Avoid transmitting sensitive information over untrusted networks.
- Use a trusted VPN when appropriate.

## 17. WPS Security Risks

WPS stands for Wi-Fi Protected Setup.

It was designed to simplify connecting devices to wireless networks.

Some WPS implementations have had security weaknesses.

### Security recommendation

Disable WPS if it is not needed, particularly on networks where security is important.

---

# PART 5: Wireless Monitoring Tools

## 18. Kismet

Kismet is a wireless network detector, packet sniffer, and intrusion detection system.

It can help security analysts identify and monitor wireless activity.

### What can Kismet do?

Depending on the adapter and configuration, Kismet can help identify:

- Nearby wireless networks.
- SSIDs.
- BSSIDs.
- Channel information.
- Signal strength.
- Wireless device activity.
- Some suspicious wireless behavior.

Official website:

https://www.kismetwireless.net/

### Important requirement

Some wireless monitoring features require a compatible adapter and monitor-mode support.

The internal Wi-Fi adapter on a laptop may not support every feature.

---

## 19. Aircrack-ng

Aircrack-ng is a collection of wireless security assessment tools.

It includes utilities for:

- Wireless interface inspection.
- Packet capture.
- Wireless network analysis.
- Security auditing of authorized lab networks.

Official website:

https://www.aircrack-ng.org/

### Important tools in the suite

| Tool | Purpose |
|---|---|
| `airmon-ng` | Helps manage wireless monitor-mode interfaces |
| `airodump-ng` | Captures and displays wireless traffic information |
| `aireplay-ng` | Wireless packet injection and testing |
| `aircrack-ng` | Wireless security auditing |

These tools are dual-use. In this session, students will use them for tool identification and authorized monitoring only. Do not attempt to capture credentials, force disconnections, or crack networks belonging to other people.

---

# PART 6: Wireless Security Practical

## 20. Practical 1: Inspect Wireless Interfaces

On Linux, run:

```bash
ip link show
```

To inspect wireless devices:

```bash
iw dev
```

If `iw` is not installed on Arch:

```bash
sudo pacman -S iw
```

On Debian-based systems:

```bash
sudo apt install iw
```

Display wireless information:

```bash
iw dev
```

Inspect wireless link status:

```bash
iw dev wlan0 link
```

Replace `wlan0` with the actual interface name displayed on your machine.

### What should students observe?

- Wireless interface name.
- Connected SSID.
- Access point BSSID.
- Frequency.
- Signal information.
- Connection state.

Some information is only available when the interface is connected to a wireless network.

## 21. Practical 2: Inspect Available Wireless Networks

Use:

```bash
nmcli device wifi list
```

This displays wireless networks visible to NetworkManager.

Students should record:

- SSID.
- BSSID.
- Channel.
- Signal strength.
- Security type.

### Questions

1. Which SSID has the strongest signal?
2. Are multiple access points using the same SSID?
3. Which networks advertise WPA2 or WPA3?
4. Are any networks open?
5. Why should an unknown open network not automatically be trusted?

Do not attempt to connect to networks without permission.

---

## 22. Practical 3: Check Wireless Security Configuration

If students have access to their own router's administration interface, inspect:

- Wireless security mode.
- Encryption method.
- WPS status.
- Guest network settings.
- Firmware version.
- Administrator password policy.

### Security checklist

- [ ] WPA3 or WPA2-AES/CCMP enabled.
- [ ] WEP and obsolete WPA disabled.
- [ ] Strong unique Wi-Fi password configured.
- [ ] WPS disabled if unnecessary.
- [ ] Router firmware updated.
- [ ] Guest network separated from the main network.
- [ ] Default administrator password changed.
- [ ] Unnecessary remote administration disabled.

Students should not change shared college or public access point settings without written authorization.

---

## 23. Practical 4: Wireless Monitoring with Kismet

### Installation on Arch Linux

Check package availability:

```bash
pacman -Ss kismet
```

If available:

```bash
sudo pacman -S kismet
```

On Kali or Debian-based systems:

```bash
sudo apt update
sudo apt install kismet
```

### Starting Kismet

The exact launch procedure depends on package configuration and wireless interface support.

Check the installed version:

```bash
kismet --version
```

For a compatible wireless adapter, configure the approved capture interface according to the distribution's Kismet documentation.

### What should students observe?

- Detected wireless networks.
- SSIDs and BSSIDs.
- Channel information.
- Signal strength.
- Device observations.
- Network security information.

### Discussion

Ask students:

1. Can two access points share the same SSID?
2. Why is BSSID useful?
3. Why does signal strength change?
4. Why might a network appear and disappear?
5. What might indicate an unauthorized access point?

**Important:** Monitor only networks and devices you own or have explicit permission to assess. A passive monitoring exercise should not be turned into unauthorized packet collection.

---

# PART 7: Understanding Android Security

## 24. What Is Android?

Android is a mobile operating system based on the Linux kernel and developed as part of the Android Open Source Project.

It is used in:

- Smartphones.
- Tablets.
- Smart televisions.
- Wearable devices.
- Automotive systems.

Android provides security mechanisms to isolate applications, control permissions, and protect user data.

## 25. Android Architecture

A simplified Android architecture includes several layers.

### 1. Linux Kernel

The Linux kernel provides:

- Process management.
- Memory management.
- Device drivers.
- Networking.
- Low-level security mechanisms.

### 2. Hardware Abstraction Layer (HAL)

HAL provides standardized interfaces between Android system components and hardware implementations.

### 3. Android Runtime (ART)

ART is the managed runtime environment used to execute Android applications.

It handles application execution and related runtime services.

### 4. Native Libraries

Android includes native libraries that provide functionality such as:

- Graphics.
- Media processing.
- Database support.
- Cryptographic operations.

### 5. Application Framework

The application framework provides services and APIs used by applications.

Examples include:

- Activity Manager.
- Package Manager.
- Notification Manager.
- Location services.

### 6. Applications

This layer contains:

- System applications.
- User-installed applications.

### Architecture Diagram

```text
+-----------------------------+
|       Applications          |
+-----------------------------+
|    Application Framework    |
+-----------------------------+
| Android Runtime and         |
| Native Libraries            |
+-----------------------------+
| Hardware Abstraction Layer  |
+-----------------------------+
|        Linux Kernel         |
+-----------------------------+
|           Hardware          |
+-----------------------------+
```

---

# PART 8: Android Application Security

## 26. Android Application Sandbox

Android uses application isolation mechanisms to help prevent one application from freely accessing another application's private data.

Applications normally run with separate Linux identities.

This means one application should not automatically be able to read another application's private files.

### Example

Suppose you install:

- A banking application.
- A photo editing application.

The photo editor should not automatically be able to read the banking application's private storage.

Android's application sandbox helps enforce this separation.

### Why is this important?

It reduces the damage that a compromised or malicious application can cause to other applications.

However, sandboxing does not make applications automatically secure. Applications can still expose data through insecure APIs, exported components, excessive permissions, or other weaknesses.

## 27. Android Permissions

Android applications request permissions when they need access to protected resources.

Examples:

| Permission | Purpose |
|---|---|
| Camera | Access camera functionality |
| Microphone | Record audio |
| Location | Access location information |
| Contacts | Read or manage contacts |
| SMS | Access SMS functionality |
| Storage/media | Access supported files or media |
| Notifications | Send notifications, subject to Android version and user settings |

### Dangerous Permissions

Some permissions provide access to sensitive information or capabilities.

Examples include:

- Camera.
- Microphone.
- Location.
- Contacts.

Android versions and permission categories affect how these permissions are requested and granted.

### Security best practice

Applications should request only permissions they genuinely need.

Users should review permission requests carefully.

---

## 28. Android Application Components

Android applications are built using several important components.

### 1. Activity

An Activity represents a screen or user interaction entry point.

Example:

A login screen.

### 2. Service

A Service performs work without necessarily providing a user interface.

Example:

A music playback service.

### 3. Broadcast Receiver

A Broadcast Receiver responds to broadcast messages from the system or applications.

Example:

Receiving a permitted system event.

### 4. Content Provider

A Content Provider manages structured data that may be shared with other applications through controlled interfaces.

### Why are exported components important?

An exported component may be accessible to other applications, subject to Android's security rules.

If an application exposes a sensitive component without proper permission checks, another application may be able to invoke it unexpectedly.

---

# PART 9: Android Debug Bridge (ADB)

## 29. What Is ADB?

ADB stands for Android Debug Bridge.

It is a command-line tool used to communicate with Android devices.

Developers and security analysts use ADB for:

- Device inspection.
- Application installation.
- Application debugging.
- Log collection.
- Shell access.
- File transfer.
- Testing.

### Install ADB on Arch Linux

```bash
sudo pacman -S android-tools
```

On Debian / Ubuntu / Kali:

```bash
sudo apt update
sudo apt install adb
```

Check the version:

```bash
adb version
```

---

## 30. Enable USB Debugging on Android

For a device you own:

1. Open Settings.
2. Open About Phone.
3. Locate Build Number.
4. Tap Build Number repeatedly until Developer Options are enabled.
5. Open Developer Options.
6. Enable USB Debugging.
7. Connect the device to your computer using USB.
8. Approve the debugging authorization prompt on the phone.

The exact menu names may differ between manufacturers.

**Security warning:** USB debugging gives an authorized computer powerful access to device debugging interfaces. Disable it when not needed and revoke debugging authorizations on devices you no longer trust.

---

## 31. Basic ADB Commands

### Check connected devices

```bash
adb devices
```

Expected output resembles:

```text
List of devices attached
XXXXXXXX    device
```

The identifier will differ.

### Display device information

```bash
adb shell getprop
```

Display the Android version:

```bash
adb shell getprop ro.build.version.release
```

Display the device model:

```bash
adb shell getprop ro.product.model
```

Display the Android SDK version:

```bash
adb shell getprop ro.build.version.sdk
```

### Open an Android shell

```bash
adb shell
```

You can now execute supported Android shell commands.

Exit:

```bash
exit
```

### List installed packages

```bash
adb shell pm list packages
```

Search for a package:

```bash
adb shell pm list packages | grep camera
```

### Inspect an application

```bash
adb shell dumpsys package com.android.camera
```

The package name is an example. Use a package actually installed on your device.

### View Android logs

```bash
adb logcat
```

Filter messages using a tag when known:

```bash
adb logcat -s ActivityManager
```

Stop log monitoring with:

```text
Ctrl + C
```

### Important privacy warning

Android logs may contain personal or sensitive information. Do not publish raw logs without reviewing and removing sensitive content.

---

# PART 10: Practical - Inspect an Android Device Using ADB

## 32. Practical 5: Device Information Investigation

Connect your own Android phone.

Run:

```bash
adb devices
```

Then:

```bash
adb shell getprop ro.build.version.release
```

```bash
adb shell getprop ro.product.model
```

```bash
adb shell getprop ro.build.version.sdk
```

```bash
adb shell pm list packages
```

### Student Tasks

Record:

1. Android version.
2. Device model.
3. SDK version.
4. Number of installed application packages.
5. Three applications and their package names.

### Discussion

Ask students:

- Why does every application have a package name?
- Why should applications be updated?
- Why should debugging access be disabled when it is not needed?

---

# PART 11: APK Files and Reverse Engineering

## 33. What Is an APK?

APK stands for Android Package Kit.

It is the package format used to distribute and install Android applications.

An APK generally contains:

- Application code.
- AndroidManifest.xml.
- Resources.
- Assets.
- Native libraries, when included.
- Signing information.

### Important files

| File | Purpose |
|---|---|
| AndroidManifest.xml | Declares application components and configuration |
| classes.dex | Contains compiled Dalvik bytecode |
| resources.arsc | Contains compiled resource information |
| assets/ | Stores application assets |
| lib/ | Contains native libraries, when present |
| META-INF/ | May contain signing-related metadata in applicable APK formats |

---

## 34. What Is Reverse Engineering in Android?

Android reverse engineering is the process of examining an application package to understand its structure and behavior.

Security analysts may inspect:

- Application permissions.
- Manifest configuration.
- Exported components.
- Embedded URLs.
- API endpoints.
- Hardcoded secrets.
- Insecure configuration.
- Application code.

This is useful during mobile application security assessments.

**Important:** Reverse engineering should be performed on applications you own or are authorized to assess. Do not modify or redistribute someone else's application without permission.

---

## 35. What Is JADX?

JADX is an open-source tool that decompiles Android DEX and APK files into a more readable Java-like representation.

It helps analysts understand application logic.

Official project:

https://github.com/skylot/jadx

### Main uses

- View decompiled classes.
- Inspect methods.
- Search for strings.
- Examine application logic.
- Inspect manifest information.
- Review resources.

### Installation on Arch Linux

Check package availability:

```bash
pacman -Ss jadx
```

If available:

```bash
sudo pacman -S jadx
```

If not available through your configured repositories, use the official JADX release and installation instructions.

### Verify installation

```bash
jadx --version
```

---

# PART 12: Practical - Inspect a Harmless Android APK

## 36. Practical 6: Extract an APK from Your Own Device

We will inspect an application installed on a device you own or are authorized to analyze.

### Step 1: List installed packages

```bash
adb shell pm list packages
```

Select an appropriate application.

Avoid applications containing sensitive personal information for this exercise.

### Step 2: Find the APK path

For an example package:

```bash
adb shell pm path com.android.calculator2
```

The output may resemble:

```text
package:/system/priv-app/Calculator/Calculator.apk
```

Actual package names and paths vary by device.

### Step 3: Pull the APK

Copy the actual path reported by your device:

```bash
adb pull /actual/path/to/application.apk ./application.apk
```

### Step 4: Inspect the APK

```bash
file application.apk
```

Calculate its hash:

```bash
sha256sum application.apk
```

### Step 5: Open using JADX

```bash
jadx-gui application.apk
```

If the graphical command is unavailable, consult the installed package documentation for the correct launcher.

### Step 6: Inspect the application

Look at:

- Package name.
- Application manifest.
- Declared permissions.
- Activities.
- Services.
- Receivers.
- Strings.
- Decompiled classes.

### Step 7: Search for URLs

Use JADX's search functionality to look for:

```text
http
```

```text
https
```

Observe whether the application contains network endpoints.

Do not assume that every URL is a security problem.

### Step 8: Review the manifest

Look for:

- Exported components.
- Permissions.
- Debug configuration.
- Network security configuration.
- Backup-related settings.

### Learning outcome

Students should understand how an APK is structured and how a security analyst can inspect application configuration and code.

---

# PART 13: Common Android Security Weaknesses

## 37. Insecure Data Storage

Applications may accidentally store sensitive information in:

- Plaintext files.
- Logs.
- Shared preferences.
- Unprotected databases.
- External storage.

**Defense:**

- Avoid storing unnecessary sensitive data.
- Use Android Keystore for cryptographic key protection.
- Use suitable encrypted storage solutions.
- Protect backups and exported files.
- Avoid logging secrets.

## 38. Hardcoded Secrets

Developers sometimes place API keys, passwords, or tokens directly in source code.

These values may be discovered through application reverse engineering.

**Defense:**

- Never embed long-term server secrets in a mobile application.
- Keep sensitive credentials on the backend.
- Restrict API keys appropriately.
- Rotate exposed credentials.
- Apply authorization on the server.

## 39. Insecure Network Communication

An application that transmits sensitive information without suitable encryption may expose user data.

**Defense:**

- Use HTTPS.
- Configure TLS correctly.
- Avoid disabling certificate validation.
- Do not ignore certificate errors.
- Apply appropriate network security configuration.

## 40. Excessive Permissions

An application may request permissions unrelated to its functionality.

**Example:**

A simple calculator requests access to contacts and the microphone without a legitimate reason.

This deserves investigation.

**Defense:**

- Request only necessary permissions.
- Explain permission requirements to users.
- Avoid requesting sensitive access unnecessarily.

## 41. Insecure Exported Components

An application may expose activities, services, or receivers without suitable access restrictions.

**Defense:**

- Review exported component declarations.
- Apply appropriate permissions.
- Validate incoming requests.
- Avoid exposing sensitive functionality unnecessarily.

## 42. Debuggable Applications

Debuggable builds may expose debugging functionality that should not be enabled in production.

**Defense:**

- Disable debugging in release builds.
- Protect debugging interfaces.
- Use appropriate release build configurations.

---

# PART 14: Mobile Security Best Practices

## 43. Securing Android Devices

Users and administrators should:

1. Keep Android and application updates current.
2. Install applications from trusted sources.
3. Review application permissions.
4. Use a strong screen lock.
5. Enable device encryption where supported.
6. Avoid unknown APK files.
7. Disable USB debugging when not needed.
8. Avoid rooting devices without a clear security reason.
9. Use official security features.
10. Remove applications that are no longer needed.

## 44. Securing Android Applications

Developers should:

- Follow Android security guidelines.
- Use secure authentication.
- Protect sensitive local data.
- Use HTTPS.
- Validate server responses.
- Avoid hardcoded secrets.
- Use least privilege.
- Protect exported components.
- Disable production debugging.
- Keep dependencies updated.
- Apply secure backup policies.

---

# PART 15: Wireless vs Mobile Security

## 45. Comparison

| Wireless Network Security | Mobile Platform Security |
|---|---|
| Protects wireless communication | Protects mobile operating systems and applications |
| Focuses on access points and wireless clients | Focuses on devices, apps, and user data |
| Uses WPA2/WPA3 and network controls | Uses sandboxing, permissions, and application security |
| Tools: Kismet, Wireshark | Tools: ADB, JADX |
| Risks include evil twins and eavesdropping | Risks include insecure storage and excessive permissions |

Both areas overlap because mobile devices frequently connect to wireless networks.

An insecure wireless environment can increase the risks faced by mobile users.

---

# PART 16: Final Practical Assessment

## 46. Practical Assignment: Wireless and Android Security Review

**Scenario:**

You are conducting a basic security review of a wireless network and an Android device in an authorized lab.

### Wireless Tasks

1. Identify available wireless interfaces.
2. Identify nearby network SSIDs.
3. Record BSSID and channel information.
4. Explain the difference between 2.4 GHz and 5 GHz.
5. Identify the security protocol used by your own access point.
6. Explain why WEP is insecure.
7. Explain the purpose of PMF.
8. Identify potential evil twin warning signs.
9. Explain how Kismet helps monitor wireless environments.
10. Prepare a wireless security checklist.

### Android Tasks

1. Connect your own Android device using ADB.
2. Display the Android version.
3. Identify the device model.
4. List installed packages.
5. Inspect one application package.
6. Extract an authorized APK.
7. Calculate its SHA-256 hash.
8. Open it in JADX.
9. Inspect its manifest and permissions.
10. Identify three possible mobile security concerns.

### Report Requirements

Include:

- Tool names.
- Commands used.
- Screenshots without sensitive information.
- Observations.
- Security recommendations.

---

# PART 17: Assessment Questions

1. What is a wireless access point?
2. What is an SSID?
3. What is a BSSID?
4. Differentiate between 2.4 GHz and 5 GHz.
5. What is a Wi-Fi channel?
6. Differentiate between WEP, WPA2, and WPA3.
7. What is an evil twin attack?
8. What is a rogue access point?
9. What is wireless eavesdropping?
10. What is a deauthentication attack?
11. What is WPS?
12. What is Kismet?
13. What is Aircrack-ng?
14. What is monitor mode?
15. What is Android?
16. Explain Android architecture.
17. What is application sandboxing?
18. What are Android permissions?
19. What is an exported component?
20. What is ADB?
21. What is an APK?
22. What is JADX?
23. Why should applications avoid hardcoded secrets?
24. What is insecure data storage?
25. Why should USB debugging be disabled when not required?
26. Why should mobile applications use HTTPS?
27. Mention five Android security best practices.

---

# PART 18: Homework

## Assignment 1: Wireless Security Research

Research and explain:

- WEP.
- WPA.
- WPA2.
- WPA3.
- Evil twin attacks.
- Rogue access points.
- Deauthentication attacks.
- Protected Management Frames.

For each attack or technology, include an appropriate defensive measure.

## Assignment 2: Android Security Research

Explain:

- Android sandbox.
- Android permissions.
- Android Keystore.
- ADB.
- APK structure.
- JADX.
- Exported components.

## Assignment 3: Tool Comparison

Compare:

| Tool | Purpose |
|---|---|
| Kismet | Wireless monitoring |
| Aircrack-ng | Wireless security assessment |
| Wireshark | Network packet analysis |
| ADB | Android device debugging |
| JADX | Android application analysis |

## Assignment 4: Practical Report

Submit a report containing:

1. Wireless network security observations.
2. Android device information.
3. Application package information.
4. Permission observations.
5. Three security recommendations.

Do not include personal data, authentication tokens, session cookies, or private application files.

---

# PART 19: Instructor Notes

## Suggested Session Timing

| Section | Duration |
|---|---:|
| Wireless networking fundamentals | 25 minutes |
| Wi-Fi standards and security protocols | 25 minutes |
| Wireless attack concepts | 20 minutes |
| Wireless interface and network inspection | 25 minutes |
| Kismet introduction | 15 minutes |
| Android architecture and permissions | 25 minutes |
| ADB practical | 20 minutes |
| APK analysis using JADX | 25 minutes |
| Assessment and discussion | 15 minutes |
| **Total** | **3 hours 15 minutes** |

## Teaching Recommendations

1. Start by explaining how a phone connects to a Wi-Fi access point.
2. Draw the difference between SSID and BSSID.
3. Explain WPA2 and WPA3 without overwhelming students with cryptographic mathematics.
4. Explain evil twin attacks using a public Wi-Fi example.
5. Use Kismet to demonstrate wireless monitoring where compatible hardware is available.
6. Do not make wireless password cracking the objective of the class.
7. Explain Android architecture using a layered diagram.
8. Let students inspect their own devices using ADB.
9. Use a harmless APK for JADX demonstrations.
10. Make students explain why an application permission is necessary rather than simply listing permissions.

## Safety Rules

- Monitor only wireless networks you own or have permission to assess.
- Do not capture other people's credentials.
- Do not conduct unauthorized deauthentication or disconnection tests.
- Do not attempt to crack third-party Wi-Fi passwords.
- Do not connect to unknown wireless networks for testing.
- Use your own Android device or an authorized test device.
- Do not extract private information from other people's applications.
- Do not redistribute modified APKs without authorization.
- Disable USB debugging when it is not needed.
- Protect all captured network data and device logs.

---

# Session Summary

In this session, students learned how wireless networks operate and how Android protects mobile applications.

They studied:

- Wireless access points, SSIDs, and BSSIDs.
- Wi-Fi frequencies, channels, and generations.
- WEP, WPA, WPA2, and WPA3.
- Rogue access points and evil twin attacks.
- Deauthentication and wireless eavesdropping concepts.
- Kismet and Aircrack-ng.
- Android architecture.
- Android application sandboxing and permissions.
- Android Debug Bridge.
- APK structure.
- Reverse engineering using JADX.
- Common mobile application security weaknesses.
- Wireless and Android security best practices.

**Next Session: Session 21 – IoT, OT and Cloud Security**

We will explore Internet of Things devices, Operational Technology environments, cloud infrastructure, common security risks, and practical security assessment concepts using tools such as MQTT Explorer, Prowler, and ScoutSuite.