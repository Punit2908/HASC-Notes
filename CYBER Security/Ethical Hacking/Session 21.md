# Session 21: IoT, OT and Cloud Security

**Made by:** Punit Jangra  
**Duration:** 3–3.5 Hours  
**Level:** Beginner to Intermediate

---

## 1. Learning Objectives

By the end of this session, students should be able to:

1. Explain what IoT (Internet of Things) is and how IoT devices communicate.
2. Identify common security weaknesses in IoT devices.
3. Understand MQTT and perform a basic local MQTT communication exercise.
4. Explain OT (Operational Technology), ICS, SCADA, PLCs and HMIs.
5. Differentiate between IT and OT security requirements.
6. Understand cloud computing models and deployment types.
7. Explain the cloud shared responsibility model.
8. Identify common cloud security misconfigurations.
9. Understand how tools such as Prowler and ScoutSuite are used in authorized cloud security assessments.
10. Recommend basic security controls for IoT, OT and cloud environments.

## 2. Introduction: Three Different Environments

Before discussing security, understand the three environments covered in this session.

| Environment | What it manages | Example |
|---|---|---|
| IoT | Connected physical devices | Smart cameras, smart bulbs, fitness bands |
| OT | Physical and industrial processes | Factory machines, power systems, water treatment |
| Cloud | Computing resources delivered over networks | Online storage, web applications, virtual servers |

All three environments depend on technology, but they have different priorities.

- IoT focuses on connecting devices and exchanging information.
- OT focuses on controlling and monitoring physical processes.
- Cloud computing focuses on providing computing resources over a network.

**Important observation:** A compromised smart bulb may expose personal information. A compromised industrial controller could affect a physical process. A compromised cloud account could expose thousands of records.

This is why security approaches must consider the environment being protected.

---

# PART A: INTERNET OF THINGS (IoT)

## 3. What Is IoT?

IoT stands for **Internet of Things**.

It refers to physical objects equipped with sensors, software, processors and communication capabilities that allow them to collect and exchange data.

In simple words:

IoT connects ordinary physical objects to digital systems so they can collect information, communicate and sometimes perform actions automatically.

### Everyday Examples

| Device | What it does |
|---|---|
| Smart watch | Measures heart rate and activity |
| Smart bulb | Allows remote control of lighting |
| Smart camera | Sends video to a mobile application |
| Smart thermostat | Monitors and adjusts temperature |
| Smart door lock | Allows controlled electronic access |
| Smart agriculture sensor | Measures soil moisture |
| Smart electricity meter | Reports electricity consumption |

### Traditional Device vs IoT Device

Consider an ordinary fan and a smart fan.

**Traditional fan:**
- You press a physical button.
- The fan changes speed.
- It does not necessarily communicate with another device.

**Smart fan:**
- It connects to Wi-Fi.
- It communicates with a mobile application.
- You can control it remotely.
- It may report operating information to a cloud service.

The addition of networking and software creates new security risks.

## 4. How Does an IoT System Work?

An IoT system generally contains five important components.

### 4.1 Sensors

Sensors collect information from the physical environment.

Examples:
- Temperature sensor
- Motion sensor
- Humidity sensor
- Light sensor
- Pressure sensor
- GPS receiver

A temperature sensor might collect a reading of 28°C and send it to a controller.

### 4.2 Actuators

An actuator performs a physical action based on a command.

Examples:
- Motor
- Electronic valve
- Relay
- Door lock
- Smart switch

A sensor collects information, while an actuator performs an action.

### 4.3 Controller

The controller processes information and decides what should happen.

Examples include:
- Arduino
- ESP32
- Raspberry Pi
- Dedicated embedded controllers

### 4.4 Network

The network allows devices to communicate.

Common technologies include:
- Wi-Fi
- Bluetooth Low Energy (BLE)
- Zigbee
- Ethernet
- Cellular networks

### 4.5 Application or Cloud Platform

The application displays information and may allow users to control devices.

For example, a smart agriculture application might display:
- Current soil moisture
- Temperature
- Water tank level
- Irrigation status

### Example: Smart Irrigation System

Imagine a farmer using an automated irrigation system.

1. A soil moisture sensor measures moisture.
2. The controller receives the reading.
3. The controller checks whether the soil is too dry.
4. If irrigation is needed, it activates a water pump.
5. The application displays the current status.

The basic flow is:

**Sensor → Controller → Network → Application**

The control path may also work in reverse:

**Application → Network → Controller → Actuator**

This is useful because a security weakness at any point may affect the entire system.

## 5. IoT Communication Protocols

Devices need communication protocols to exchange information.

A protocol defines how information is formatted, transmitted and understood.

### 5.1 HTTP and HTTPS

HTTP is commonly used by web applications and APIs.

An IoT device may send sensor readings to a web server using an HTTP request.

Example:

```http
POST /api/temperature HTTP/1.1
Host: example.com
Content-Type: application/json

{
  "temperature": 28,
  "deviceId": "sensor-101"
}
```

HTTPS is HTTP protected by TLS encryption.

**Security point:** Sending sensitive information through unencrypted HTTP can expose it to interception on an untrusted network.

### 5.2 MQTT

MQTT stands for **Message Queuing Telemetry Transport**.

It is a lightweight messaging protocol commonly used in IoT systems.

It follows a publish-subscribe communication model.

Three important components:

- **Publisher:** Sends messages.
- **Subscriber:** Receives messages.
- **Broker:** Receives published messages and distributes them to subscribers.

Example:

A temperature sensor publishes readings to:

```text
home/room1/temperature
```

A mobile application subscribes to that topic.

The MQTT broker receives the message and forwards it to the application.

### MQTT Architecture

```text
Temperature Sensor
       |
       | Publish
       v
   MQTT Broker
       |
       | Subscribe
       v
 Mobile Application
```

### MQTT Topics

Topics organize messages into categories.

Examples:

```text
home/livingroom/temperature
home/bedroom/humidity
factory/machine1/status
farm/field1/moisture
```

A subscriber can subscribe to a particular topic or, where permitted, a broader topic pattern.

### MQTT Security Concerns

- Anonymous access
- Weak broker credentials
- Unencrypted communication
- Excessive topic permissions
- Exposed MQTT broker ports
- Insecure device authentication

The default MQTT TCP port is commonly `1883`.

MQTT over TLS commonly uses port `8883`.

The port number alone does not prove whether a broker is secure. Configuration matters.

### 5.3 CoAP

CoAP stands for **Constrained Application Protocol**.

It is designed for constrained devices and networks.

It is useful when devices have limited processing power, memory or bandwidth.

CoAP commonly uses UDP and supports communication patterns similar to HTTP.

### 5.4 Zigbee

Zigbee is a low-power wireless communication technology often used in:

- Smart lighting
- Home automation
- Smart sensors
- Wireless switches

It is designed for low-power devices and can support mesh networking.

### 5.5 Bluetooth Low Energy (BLE)

BLE is designed for short-range communication with low power consumption.

Examples:
- Fitness bands
- Smart watches
- Bluetooth sensors
- Smart locks

BLE reduces power usage, but it does not automatically make a device secure.

### Protocol Comparison

| Protocol | Common use | Important security consideration |
|---|---|---|
| HTTP | Web communication | Use HTTPS for protected communication |
| MQTT | IoT messaging | Authentication and topic permissions |
| CoAP | Constrained devices | Protect communication and access |
| Zigbee | Home automation | Secure pairing and network keys |
| BLE | Short-range device communication | Secure pairing and device access |

---

## 6. Common IoT Security Threats

IoT devices often have limited processing power, storage and maintenance capabilities. Some devices also receive security updates less frequently than computers and smartphones.

These limitations create opportunities for attackers.

### 6.1 Default Credentials

Some devices are shipped with default usernames and passwords.

If users never change them, unauthorized people may gain access.

**Example:**

A smart camera is installed using its default administrator password. Someone who knows the manufacturer's default credentials may attempt to access it.

**Prevention:**
- Change default credentials immediately.
- Use unique passwords.
- Disable unused accounts.
- Enable MFA where supported.

### 6.2 Insecure Firmware

Firmware is the low-level software that controls an embedded device.

Outdated firmware may contain known vulnerabilities.

**Prevention:**
- Install firmware updates from trusted manufacturers.
- Verify update authenticity where supported.
- Avoid unsupported devices.
- Maintain an update inventory.

### 6.3 Exposed Network Services

An IoT device may expose services that are not required.

Examples:
- Telnet
- SSH
- HTTP administration panels
- MQTT broker services

Every unnecessary service increases the attack surface.

**Prevention:**
- Disable unused services.
- Restrict management access.
- Place devices on separate network segments.
- Monitor exposed services.

### 6.4 Insecure Communication

If devices transmit sensitive information without encryption, someone with access to the network may be able to inspect that information.

**Prevention:**
- Use TLS-protected communication where supported.
- Validate certificates.
- Avoid transmitting passwords or tokens in plaintext.
- Use secure device authentication.

### 6.5 Insecure Updates

A device that accepts unverified firmware updates may be exposed to malicious or unauthorized software.

**Prevention:**
- Use digitally signed firmware.
- Verify update sources.
- Restrict who can install updates.
- Protect the update process.

### 6.6 Privacy Leakage

IoT devices can collect sensitive information such as:
- Location
- Video
- Audio
- Daily routines
- Health measurements
- Household activity

**Prevention:**
- Collect only necessary information.
- Restrict application permissions.
- Protect stored information.
- Review privacy settings.
- Secure cloud accounts.

### 6.7 Botnets

A botnet is a group of compromised devices controlled by an attacker.

Infected IoT devices may be used for:
- Distributed denial-of-service attacks
- Spam distribution
- Unauthorized network activity

The Mirai botnet is a well-known example associated with compromised IoT devices.

**Prevention:**
- Change default credentials.
- Update firmware.
- Disable unnecessary services.
- Monitor unusual network traffic.
- Replace unsupported devices.

---

## 7. IoT Security Assessment

An IoT security assessment is the process of checking whether a device, its network communication and its supporting applications are configured securely.

A basic assessment should examine:

1. Device identification and ownership.
2. Firmware version and update status.
3. Authentication configuration.
4. Network exposure.
5. Communication encryption.
6. Unnecessary services.
7. Data collection and privacy.
8. Logging and monitoring.

### Common IoT Security Tools

| Tool | Purpose |
|---|---|
| Wireshark | Analyze authorized network traffic |
| Nmap | Identify services on authorized devices |
| Kismet | Monitor supported wireless environments |
| MQTT Explorer | Inspect MQTT topics and messages |
| Mosquitto | Run an MQTT broker and client utilities |
| Firmware analysis tools | Examine authorized firmware files |

**Important:** Never scan, access or modify someone else's smart camera, router, smart lock or IoT device without explicit authorization.

---

## 8. Practical 1: Build a Local MQTT Communication Lab

**Objective:** Understand how IoT devices publish and receive information using MQTT.

We will create a local MQTT broker on our own computer. No external device or cloud account is required.

### Step 1: Install Mosquitto

On Arch Linux:

```bash
sudo pacman -S mosquitto
```

If the package is unavailable in your configured repositories, check:

```bash
pacman -Ss mosquitto
```

On Ubuntu/Debian:

```bash
sudo apt update
sudo apt install mosquitto mosquitto-clients
```

On Arch, the command-line client utilities may be included in the Mosquitto package. Verify that they are installed:

```bash
command -v mosquitto
command -v mosquitto_pub
command -v mosquitto_sub
```

### Step 2: Start a Local Broker

Open a terminal:

```bash
mosquitto -p 1883 -v
```

Explanation:

- `-p 1883` selects the local MQTT port.
- `-v` enables verbose logging.

Keep this terminal open.

The broker is now listening locally for MQTT connections.

For this introductory exercise, use only your own computer and the loopback interface.

### Step 3: Subscribe to a Topic

Open another terminal:

```bash
mosquitto_sub -h 127.0.0.1 -p 1883 -t "home/room1/temperature" -v
```

Explanation:

| Option | Meaning |
|---|---|
| `-h` | Broker address |
| `-p` | Broker port |
| `-t` | Topic |
| `-v` | Display topic with message |

The subscriber waits for messages.

### Step 4: Publish a Message

Open a third terminal:

```bash
mosquitto_pub -h 127.0.0.1 -p 1883 -t "home/room1/temperature" -m "28"
```

The subscriber should display something similar to:

```text
home/room1/temperature 28
```

### Step 5: Publish More Sensor Data

Try:

```bash
mosquitto_pub -h 127.0.0.1 -t "home/room1/temperature" -m "30"
```

```bash
mosquitto_pub -h 127.0.0.1 -t "home/room1/humidity" -m "65"
```

Subscribe to all topics under `home`:

```bash
mosquitto_sub -h 127.0.0.1 -t "home/#" -v
```

The `#` wildcard matches multiple topic levels.

### Step 6: Observe the Broker

Look at the first terminal where Mosquitto is running.

You should see connection and message activity.

Ask students:

- Which terminal is the publisher?
- Which terminal is the subscriber?
- What is the broker doing?
- What happens if the subscriber is stopped?
- Why should an MQTT broker not allow unrestricted access?

### Step 7: Explore MQTT Explorer

MQTT Explorer provides a graphical interface for inspecting MQTT topics.

Install it through an available trusted package source or its official distribution.

Connect to the local broker:

```text
Host: 127.0.0.1
Port: 1883
```

Students should observe the topic hierarchy and published messages.

**Security lesson:** A broker that accepts unauthenticated connections and unrestricted subscriptions can expose device information. A real deployment needs authentication, access control and encrypted communication where appropriate.

### Practical Conclusion

You have created a small simulated IoT messaging environment.

A real temperature sensor could replace the manual publisher, while a dashboard could replace the terminal subscriber.

---

# PART B: OPERATIONAL TECHNOLOGY (OT)

## 9. What Is OT?

OT stands for **Operational Technology**.

It refers to hardware and software used to monitor, control or manage physical equipment and industrial processes.

Examples:
- Factory production lines
- Power generation systems
- Water treatment plants
- Manufacturing machines
- Industrial heating and cooling systems
- Transportation infrastructure

In simple words:

**IT manages information. OT manages physical operations.**

This is a useful starting distinction, although modern systems increasingly connect both environments.

## 10. IT vs OT

| Feature | IT | OT |
|---|---|---|
| Full form | Information Technology | Operational Technology |
| Main purpose | Manage information | Monitor and control physical processes |
| Main concern | Confidentiality, integrity and availability | Safety, availability and integrity |
| Examples | Servers, laptops, databases | PLCs, industrial controllers |
| Updates | Often scheduled frequently | Must be carefully planned and tested |
| Downtime | May interrupt digital services | May stop physical production |
| Typical systems | Business applications | Industrial control systems |

### Example

Imagine a manufacturing company.

Its IT department manages:
- Employee email
- Payroll
- Customer databases
- Office computers

Its OT department manages:
- Conveyor belts
- Industrial motors
- Temperature controllers
- Production machinery

A failure in the payroll system is serious, but a failure in an industrial control system may create physical safety risks.

That is why OT security must consider physical consequences.

## 11. Important OT Components

### 11.1 ICS: Industrial Control Systems

ICS is a general term for systems that monitor and control industrial processes.

Examples include manufacturing control systems and power plant control systems.

### 11.2 SCADA

SCADA stands for **Supervisory Control and Data Acquisition**.

SCADA systems allow operators to monitor and control industrial processes from a central location.

Typical functions:
- Collect data from remote devices.
- Display equipment status.
- Generate alarms.
- Allow authorized operators to issue commands.
- Store operational information.

Example:

A water treatment facility may use SCADA to monitor tank levels, pump status and water flow.

### 11.3 PLC: Programmable Logic Controller

A PLC is an industrial computer designed to control machinery and processes.

Example:

A conveyor belt system may use a PLC to:
- Read sensor information.
- Check safety conditions.
- Control motors.
- Stop the belt when a defined condition occurs.

### 11.4 HMI: Human-Machine Interface

An HMI is the interface through which a human operator interacts with an industrial system.

It may display:
- Temperature
- Pressure
- Motor status
- Alarm messages
- Production counts

An operator can use an HMI to monitor a process and issue authorized commands.

### 11.5 Sensors and Actuators

Sensors measure physical conditions.

Actuators perform physical actions.

Examples:

| Sensor | Actuator |
|---|---|
| Temperature sensor | Heating element |
| Pressure sensor | Control valve |
| Motion sensor | Motor |
| Water-level sensor | Water pump |

## 12. How an Industrial Control System Works

Consider an automated water tank.

1. A level sensor measures the amount of water.
2. The PLC receives the measurement.
3. The PLC compares it with configured limits.
4. The PLC decides whether the pump should operate.
5. The pump starts or stops.
6. The HMI displays the current state.

Simplified architecture:

```text
      Industrial Process
              |
       Sensors / Actuators
              |
             PLC
              |
       Industrial Network
              |
        SCADA / HMI
              |
       Operator / Control Room
```

The diagram is simplified. Real installations can contain multiple controllers, networks, safety systems and supervisory components.

## 13. Industrial Communication Protocols

Industrial systems use protocols designed for reliable communication between controllers, sensors and supervisory systems.

| Protocol | Common use |
|---|---|
| Modbus | Industrial device communication |
| DNP3 | Utilities and control systems |
| OPC UA | Industrial interoperability |
| PROFINET | Industrial Ethernet communication |
| EtherNet/IP | Industrial automation |
| BACnet | Building automation |

### Modbus

Modbus is a widely used industrial communication protocol.

It allows devices to exchange information such as register values and control data.

It can operate over serial communication or TCP/IP.

Modbus TCP commonly uses port `502`.

**Security concern:** Traditional Modbus deployments may lack built-in authentication and encryption. Network isolation and additional security controls are therefore important.

### OPC UA

OPC UA is an industrial communication framework designed for interoperability.

It can support:
- Authentication
- Encryption
- Certificate-based security
- Secure communication channels

Security still depends on correct configuration.

## 14. The Purdue Model

The Purdue Enterprise Reference Architecture is commonly used to understand industrial network segmentation.

It divides industrial environments into logical levels.

| Level | Description | Example |
|---|---|---|
| Level 0 | Physical process | Sensors and actuators |
| Level 1 | Basic control | PLCs and controllers |
| Level 2 | Supervisory control | HMI and local SCADA |
| Level 3 | Site operations | Manufacturing operations |
| Level 4 | Business planning | Enterprise applications |
| Level 5 | External enterprise services | External networks and cloud services |

The exact architecture differs between organizations.

### Why Is Segmentation Important?

Imagine an employee laptop connected to the office network.

If that laptop is compromised, an attacker should not automatically gain access to industrial controllers.

Network segmentation helps separate:
- Office networks
- Industrial control networks
- Management networks
- External connections

A carefully controlled boundary reduces the possibility that an incident in one environment spreads into another.

## 15. Common OT Security Threats

### 15.1 Legacy Systems

Some industrial systems operate for many years.

They may use outdated operating systems or unsupported software.

**Risk:** Known vulnerabilities may remain unpatched.

### 15.2 Weak Authentication

Shared accounts and weak passwords may allow unauthorized access.

**Prevention:**
- Use individual accounts.
- Apply role-based access control.
- Remove unused accounts.
- Use MFA for remote access where possible.

### 15.3 Poor Network Segmentation

If office and industrial networks are not properly separated, an incident in IT may affect OT.

**Prevention:**
- Separate network zones.
- Restrict communication between zones.
- Use controlled gateways and firewalls.
- Monitor authorized connections.

### 15.4 Insecure Remote Access

Remote access is useful for maintenance, but unrestricted remote connections increase risk.

**Prevention:**
- Use approved remote-access gateways.
- Require MFA.
- Restrict access to authorized users.
- Log remote sessions.
- Disable access when no longer required.

### 15.5 Unsafe Changes

An unauthorized change to a controller or process configuration can affect physical operations.

**Prevention:**
- Apply change-management procedures.
- Keep approved configuration backups.
- Require authorization.
- Test changes before production deployment.
- Maintain recovery procedures.

### 15.6 Physical Access

An attacker with physical access may tamper with devices, cables or control equipment.

**Prevention:**
- Secure equipment rooms.
- Restrict physical access.
- Monitor sensitive areas.
- Protect controller cabinets and network equipment.

## 16. OT Security: Safety Comes First

OT security is different from ordinary computer security because industrial systems interact with the physical world.

An active security test that appears harmless on an office network may disrupt an industrial process.

For example:
- Restarting a controller may interrupt production.
- Sending unexpected network traffic may affect a sensitive device.
- Changing configuration may create unsafe operating conditions.

**Never perform active scanning, exploitation, stress testing or configuration changes against live industrial systems without formal authorization, safety approval and a tested recovery plan.**

### OT Security Best Practices

1. Maintain an accurate asset inventory.
2. Separate IT and OT networks.
3. Restrict remote access.
4. Use strong authentication.
5. Monitor network traffic passively where possible.
6. Maintain secure backups.
7. Apply updates through approved procedures.
8. Protect physical access.
9. Document configuration changes.
10. Prepare incident response and recovery plans.

---

## 17. Practical 2: Understand a Simulated Industrial Process

**Objective:** Understand how sensors, PLC logic and actuators work together without connecting to real industrial equipment.

### Scenario

A water tank has:
- A level sensor.
- A water pump.
- A controller.
- An operator dashboard.

The pump should start when the water level is below 30% and stop when it reaches 80%.

### Step 1: Understand the Input

The sensor provides a water level:

```text
Water level = 20%
```

### Step 2: Apply Controller Logic

The simplified control logic is:

```text
IF water_level < 30:
    pump = ON

IF water_level >= 80:
    pump = OFF
```

### Step 3: Try Different Values

| Water level | Expected pump state |
|---:|---|
| 10% | ON |
| 25% | ON |
| 45% | Depends on previous state |
| 70% | Depends on previous state |
| 80% | OFF |
| 95% | OFF |

Notice that values between 30% and 80% depend on the previous state.

This is called hysteresis or deadband behavior in control systems. It prevents the pump from repeatedly switching on and off near a single threshold.

### Step 4: Discuss Security

Ask students:

1. What happens if someone sends false sensor readings?
2. What happens if an unauthorized person changes the pump-control logic?
3. Why should the controller not be directly accessible from the public internet?
4. Why should safety interlocks be independent and carefully engineered?
5. Why must control changes be approved and documented?

### Practical Conclusion

Students have learned the basic relationship between sensor input, controller logic and actuator output.

The exercise is a simulation only. Real industrial control logic must be designed and tested by qualified personnel under approved safety procedures.

---

# PART C: CLOUD COMPUTING SECURITY

## 18. What Is Cloud Computing?

Cloud computing is the delivery of computing resources over a network, usually the internet.

Instead of buying and maintaining every server yourself, you can rent computing resources from a cloud provider.

These resources may include:
- Virtual machines
- Storage
- Databases
- Networking
- Application hosting
- Security services
- Data analytics

### Traditional Hosting vs Cloud Computing

**Traditional approach:**

A company buys a physical server, installs it in a server room and manages the hardware.

**Cloud approach:**

A company rents a virtual server from a cloud provider and accesses it over a network.

Cloud computing makes it easier to scale resources without purchasing all the physical infrastructure.

## 19. Cloud Deployment Models

There are four commonly discussed deployment models.

### 19.1 Public Cloud

Cloud infrastructure is provided by a third-party provider and shared across multiple customers using logical isolation.

Examples:
- Amazon Web Services (AWS)
- Microsoft Azure
- Google Cloud Platform (GCP)

Customers manage their own resources within the provider's environment.

### 19.2 Private Cloud

Cloud infrastructure is dedicated to a single organization.

It may be hosted internally or by a service provider.

Common reasons for choosing it:
- Greater control over infrastructure
- Specific regulatory requirements
- Organization-specific configuration needs

### 19.3 Hybrid Cloud

A hybrid cloud combines private infrastructure with public cloud services.

Example:

A company may keep certain sensitive systems in a private environment while hosting its public website in a public cloud.

### 19.4 Community Cloud

Infrastructure is shared by organizations with common requirements.

For example, multiple institutions may use a cloud environment designed around shared compliance or operational needs.

## 20. Cloud Service Models

Cloud services are commonly divided into three models.

### 20.1 IaaS: Infrastructure as a Service

The provider offers computing infrastructure.

Examples:
- Virtual machines
- Storage
- Networking

The customer generally manages:
- Operating system
- Installed applications
- System configuration
- Data
- Access controls

Example: Renting a virtual Linux server.

### 20.2 PaaS: Platform as a Service

The provider manages much of the underlying infrastructure and platform.

The customer focuses more on application development and deployment.

Examples:
- Managed application platforms
- Managed database platforms
- Application hosting services

Example: Deploying a Node.js application without managing the underlying physical server.

### 20.3 SaaS: Software as a Service

The provider delivers a complete application.

Users access the application through a browser or client.

Examples:
- Gmail
- Microsoft 365
- Online document editors
- Cloud-based project management applications

### Service Model Comparison

| Responsibility | IaaS | PaaS | SaaS |
|---|---|---|---|
| Physical hardware | Provider | Provider | Provider |
| Virtualization | Provider | Provider | Provider |
| Operating system | Usually customer | Provider | Provider |
| Runtime/platform | Customer | Provider | Provider |
| Application | Customer | Customer | Provider |
| Application data and user access | Customer responsibility | Customer responsibility | Shared according to service |

Exact responsibilities vary by provider and service.

## 21. Shared Responsibility Model

This is one of the most important concepts in cloud security.

The shared responsibility model explains that cloud security responsibilities are divided between the cloud provider and the customer.

**The cloud provider secures the cloud infrastructure. The customer remains responsible for securing what they configure and store in the cloud.**

### Provider Responsibilities

Depending on the service, the provider generally manages:
- Physical data centers
- Physical servers
- Hardware maintenance
- Core networking infrastructure
- Virtualization infrastructure

### Customer Responsibilities

Depending on the service, the customer may manage:
- User permissions
- Passwords and MFA
- Data access
- Storage configuration
- Application security
- Network access rules
- Encryption configuration

### Example

Suppose a developer uploads a database backup to cloud storage.

The cloud provider protects its physical infrastructure.

However, if the developer accidentally makes the storage bucket publicly accessible, the data may be exposed.

The cloud provider does not automatically correct every customer configuration mistake.

### Shared Responsibility by Service Model

| Area | IaaS | PaaS | SaaS |
|---|---|---|---|
| Physical infrastructure | Provider | Provider | Provider |
| Operating system | Customer | Provider | Provider |
| Application code | Customer | Customer | Provider |
| User access configuration | Customer | Customer | Customer |
| Customer data | Customer | Customer | Customer |

This table is a simplified teaching model. Actual responsibilities depend on the provider and product.

---

## 22. Common Cloud Security Threats

### 22.1 Misconfigured Storage

A storage bucket or file repository may accidentally allow public access.

Possible consequences:
- Personal data exposure
- Business document leakage
- Public access to backups
- Exposure of confidential files

**Prevention:**
- Block public access unless explicitly required.
- Use least-privilege permissions.
- Review access policies.
- Monitor storage access.
- Classify sensitive data.

### 22.2 Weak IAM Configuration

IAM stands for **Identity and Access Management**.

It controls who can access cloud resources and what actions they can perform.

Example:

A developer needs permission to upload files to one storage bucket.

Giving that developer administrator access to the entire cloud account is unnecessary.

This violates the principle of least privilege.

**Prevention:**
- Give users only the permissions they need.
- Use separate roles for different tasks.
- Remove unused accounts.
- Review access regularly.
- Enable MFA.

### 22.3 Exposed Management Ports

A cloud virtual machine may expose administrative services to the entire internet.

Examples:
- SSH
- Remote Desktop
- Database management ports

**Prevention:**
- Restrict source IP addresses.
- Use a VPN or approved access gateway.
- Avoid exposing databases publicly.
- Monitor access attempts.

### 22.4 Hardcoded Secrets

Developers sometimes place API keys, passwords or tokens directly inside source code.

Example of an unsafe practice:

```javascript
const API_KEY = "my-secret-api-key";
```

If the source code is shared publicly, the secret may be exposed.

**Better approach:**

Use environment variables:

```javascript
const API_KEY = process.env.API_KEY;
```

In production, use an appropriate secrets-management service and restrict access to secrets.

**Important:** Environment variables reduce the risk of committing secrets to source control, but they are not a complete secrets-management solution.

### 22.5 Insecure APIs

Cloud applications often communicate through APIs.

Weak authentication, excessive permissions and insufficient input validation may expose cloud resources.

**Prevention:**
- Authenticate API requests.
- Authorize each operation.
- Validate input.
- Rate-limit sensitive endpoints.
- Avoid exposing internal information.
- Log important security events.

### 22.6 Lack of Monitoring

Without logs and alerts, suspicious activity may remain unnoticed.

Examples:
- Unexpected login locations
- Repeated failed login attempts
- Unusual storage downloads
- New administrator accounts
- Unexpected changes to network rules

**Prevention:**
- Enable audit logging.
- Monitor authentication activity.
- Configure alerts.
- Review important configuration changes.
- Maintain an incident response process.

### 22.7 Inadequate Backups

Cloud storage is not automatically a complete backup strategy.

A user may accidentally delete files or an attacker may compromise data.

**Prevention:**
- Maintain independent backups.
- Use versioning where appropriate.
- Restrict deletion permissions.
- Test restoration.
- Protect backup accounts and credentials.

### 22.8 Insecure Cloud Network Configuration

Cloud security groups, firewall rules and network access controls determine which resources can communicate.

An overly permissive rule may expose an internal service.

**Prevention:**
- Restrict inbound traffic.
- Use private networks for internal services.
- Separate application and database tiers.
- Review firewall rules.
- Remove unnecessary access.

---

## 23. Cloud Security Tools

Security professionals use assessment tools to identify cloud misconfigurations and risky settings.

### 23.1 Prowler

Prowler is an open-source cloud security assessment tool.

It can help assess cloud configurations against security best practices and compliance-related checks.

It supports multiple cloud environments, with exact features depending on the version and provider.

### 23.2 ScoutSuite

ScoutSuite is an open-source multi-cloud security auditing tool.

It can collect configuration information from supported cloud environments and generate reports highlighting potential security concerns.

### 23.3 Other Important Tools

| Tool | Purpose |
|---|---|
| Prowler | Cloud security posture assessment |
| ScoutSuite | Multi-cloud security auditing |
| Cloud provider IAM tools | Review users, roles and permissions |
| Cloud audit logs | Investigate account activity |
| Cloud security dashboards | Monitor configuration and security posture |
| Trivy | Scan supported container images and other artifacts |

**Important:** These tools do not automatically make a cloud environment secure. Their findings need to be reviewed, validated and prioritized.

---

## 24. Practical 3: Cloud Security Configuration Review

**Objective:** Learn to identify cloud security weaknesses without creating a paid cloud account or modifying a real cloud environment.

We will review a simulated cloud environment.

### Scenario

A fictional company has deployed a web application using cloud infrastructure.

The environment contains the following resources:

```text
Cloud Account
|
|-- Web Server
|     |-- Public IP: Enabled
|     |-- SSH Access: Open to all IP addresses
|
|-- Database Server
|     |-- Public Access: Enabled
|     |-- Password Authentication: Enabled
|
|-- Storage Bucket
|     |-- Public Access: Enabled
|
|-- IAM
|     |-- Developer: Administrator Role
|     |-- Old Employee: Active Account
|
|-- Logging
      |-- Audit Logging: Disabled
```

### Step 1: Identify the Assets

Ask students to identify what needs protection.

Expected answer:

- Web server
- Database
- Storage bucket
- IAM users and roles
- Application data
- Audit records

### Step 2: Identify the Weaknesses

Students should examine each configuration.

| Configuration | Security issue |
|---|---|
| SSH open to all IPs | Unrestricted management access |
| Public database | Potential unauthorized access |
| Public storage | Data exposure |
| Developer has administrator role | Excessive permissions |
| Old employee account active | Unnecessary access |
| Audit logging disabled | Reduced visibility |

### Step 3: Recommend Fixes

| Issue | Recommended action |
|---|---|
| SSH open to all IPs | Restrict access to approved addresses or an access gateway |
| Public database | Use private networking |
| Public storage | Disable public access unless explicitly required |
| Excessive permissions | Apply least privilege |
| Old employee account | Disable or remove access |
| Logging disabled | Enable audit logging and monitoring |

### Step 4: Prioritize the Findings

Ask students which issues should be addressed first.

A reasonable priority is:

1. Public database exposure.
2. Public storage exposure.
3. Excessive administrator permissions.
4. Unrestricted SSH access.
5. Active former employee account.
6. Missing audit logging.

The exact order should depend on the sensitivity of the data, exposure, business impact and available compensating controls.

### Step 5: Write a Short Audit Report

Students should write a report using this structure:

```text
Finding:
Public database access enabled

Risk:
Unauthorized parties may be able to access database services.

Impact:
Confidential information may be exposed or modified.

Recommendation:
Disable public access and use private networking.
Restrict access to approved application services.

Priority:
Critical / High / Medium / Low
```

### Practical Conclusion

Students have completed a basic cloud configuration review and learned how security professionals identify and report cloud misconfigurations.

---

## 25. Connecting IoT, OT and Cloud Security

Modern environments often combine all three technologies.

Consider a smart factory.

1. IoT sensors collect temperature and machine information.
2. Industrial controllers process operational data.
3. OT systems manage machinery.
4. A cloud platform stores selected operational information.
5. Engineers monitor dashboards remotely.

Simplified architecture:

```text
IoT Sensors
     |
     v
Industrial Controllers
     |
     v
OT Network
     |
     v
Secure Gateway
     |
     v
Cloud Platform
     |
     v
Monitoring Dashboard
```

This architecture is simplified. Real deployments need carefully designed security boundaries between IoT, OT and cloud systems.

### Security Risks Across the Architecture

| Layer | Possible weakness |
|---|---|
| IoT sensors | Default credentials |
| Industrial controllers | Unauthorized configuration changes |
| OT network | Poor segmentation |
| Gateway | Weak authentication |
| Cloud platform | Excessive permissions |
| Dashboard | Insecure user access |

### Security Recommendations

- Use unique device credentials.
- Secure communication channels.
- Separate IoT and OT networks.
- Restrict gateway access.
- Use MFA for cloud administration.
- Apply least privilege.
- Monitor system activity.
- Maintain secure backups.
- Prepare incident response procedures.

---

# PART D: REVISION AND ASSESSMENT

## 26. Important Terms

| Term | Meaning |
|---|---|
| IoT | Internet of Things |
| OT | Operational Technology |
| ICS | Industrial Control Systems |
| SCADA | Supervisory Control and Data Acquisition |
| PLC | Programmable Logic Controller |
| HMI | Human-Machine Interface |
| MQTT | Lightweight publish-subscribe messaging protocol |
| CoAP | Constrained Application Protocol |
| BLE | Bluetooth Low Energy |
| IAM | Identity and Access Management |
| IaaS | Infrastructure as a Service |
| PaaS | Platform as a Service |
| SaaS | Software as a Service |
| MFA | Multi-Factor Authentication |
| Cloud Misconfiguration | Incorrect cloud security settings |
| Shared Responsibility | Division of security responsibilities between provider and customer |

## 27. Assessment Questions

### Section A: Multiple Choice Questions

**1. What does IoT stand for?**

A. Internet of Technology  
B. Internet of Things  
C. Integration of Technology  
D. Information of Things  

**Answer: B**

**2. Which component performs a physical action in an IoT system?**

A. Sensor  
B. Actuator  
C. Database  
D. Broker  

**Answer: B**

**3. Which protocol uses a publish-subscribe messaging model?**

A. MQTT  
B. FTP  
C. SMTP  
D. SSH  

**Answer: A**

**4. What is the primary purpose of an MQTT broker?**

A. Store passwords  
B. Distribute messages between publishers and subscribers  
C. Control operating system permissions  
D. Encrypt hard drives  

**Answer: B**

**5. Which of the following is an example of an OT system?**

A. Payroll application  
B. Employee email  
C. Industrial PLC  
D. Online shopping website  

**Answer: C**

**6. What does SCADA stand for?**

A. Secure Control and Data Application  
B. Supervisory Control and Data Acquisition  
C. System Control and Digital Access  
D. Software Control and Data Analysis  

**Answer: B**

**7. Which device is commonly used to control industrial machinery?**

A. PLC  
B. Router  
C. Printer  
D. Monitor  

**Answer: A**

**8. What does IAM manage?**

A. Physical temperature  
B. Identity and access permissions  
C. Network cables  
D. Firmware updates only  

**Answer: B**

**9. Which cloud service model provides virtual machines and networking resources?**

A. SaaS  
B. PaaS  
C. IaaS  
D. Community Cloud  

**Answer: C**

**10. What is the shared responsibility model?**

A. Every cloud user has administrator access  
B. Security responsibilities are divided between the provider and customer  
C. The provider manages every customer setting  
D. The customer manages the provider's data center  

**Answer: B**

**11. Which is a common cloud security weakness?**

A. Enabling MFA  
B. Restricting permissions  
C. Publicly exposing sensitive storage  
D. Maintaining backups  

**Answer: C**

**12. Which tool can help assess cloud security configurations?**

A. Prowler  
B. Paint  
C. Calculator  
D. Notepad  

**Answer: A**

**13. Which port is commonly used by MQTT over TCP without TLS?**

A. 21  
B. 22  
C. 1883  
D. 3306  

**Answer: C**

**14. What is the main purpose of network segmentation in OT?**

A. Increase screen resolution  
B. Separate systems and restrict unnecessary communication  
C. Remove all passwords  
D. Disable monitoring  

**Answer: B**

**15. Which principle means users should receive only the permissions they need?**

A. Open access  
B. Least privilege  
C. Public access  
D. Shared passwords  

**Answer: B**

### Section B: Short Answer Questions

1. Define IoT with three examples.
2. Explain the difference between sensors and actuators.
3. Explain MQTT using the publisher, subscriber and broker model.
4. Write any four common IoT security threats.
5. Differentiate between IT and OT.
6. Explain the role of a PLC.
7. What is SCADA?
8. Explain the purpose of the Purdue Model.
9. Define cloud computing.
10. Differentiate between IaaS, PaaS and SaaS.
11. Explain the shared responsibility model.
12. What is IAM?
13. Why should databases not be publicly accessible without a specific security requirement?
14. Explain the principle of least privilege.
15. Why is network segmentation important in industrial environments?

### Section C: Practical and Scenario-Based Questions

**Question 1: IoT Security**

A smart camera uses default credentials and sends information over an unencrypted connection.

Identify at least three security weaknesses and recommend suitable protections.

**Question 2: MQTT**

A temperature sensor publishes information to:

```text
factory/room1/temperature
```

Explain the role of the publisher, broker and subscriber.

**Question 3: OT Security**

A manufacturing company connects its office network directly to its industrial control network.

Explain the risk and recommend a safer network design.

**Question 4: Cloud Security**

A developer has administrator permissions even though they only need access to one storage bucket.

Identify the security principle being violated and recommend a solution.

**Question 5: Cloud Incident**

A company discovers that its cloud storage bucket is publicly accessible.

List the immediate actions that should be taken to investigate and reduce the exposure.

---

## 28. Homework and Assignments

### Assignment 1: IoT Device Security Research

Choose one IoT device:

- Smart camera
- Smart watch
- Smart bulb
- Smart lock
- Smart thermostat

Prepare a short report covering:

1. How the device works.
2. What information it collects.
3. Which communication technologies it uses.
4. Three possible security weaknesses.
5. Five security recommendations.

### Assignment 2: OT Architecture

Draw a simple industrial control architecture containing:

- Sensor
- PLC
- Actuator
- HMI
- SCADA
- Industrial network

Explain how information travels through the system.

### Assignment 3: Cloud Security Audit

Use the simulated cloud configuration from Practical 3.

Prepare a report containing:

- Asset inventory
- Identified vulnerabilities or misconfigurations
- Risk level
- Possible impact
- Recommended fixes

### Assignment 4: Practical MQTT Exercise

Repeat Practical 1 and demonstrate:

1. Starting the MQTT broker.
2. Subscribing to a topic.
3. Publishing a message.
4. Subscribing to multiple topics.
5. Explaining why authentication and access control are important.

---

## 29. Instructor's Teaching Plan

| Time | Topic | Teaching approach |
|---|---|---|
| 0–15 min | Introduction to IoT, OT and Cloud | Explain using everyday examples |
| 15–45 min | IoT architecture and protocols | Draw the architecture and explain MQTT |
| 45–70 min | IoT security threats | Discuss practical security weaknesses |
| 70–100 min | MQTT practical | Run a local broker and exchange messages |
| 100–110 min | Break | — |
| 110–140 min | OT, ICS and SCADA | Use a factory or water tank example |
| 140–160 min | OT security | Explain segmentation and safety |
| 160–180 min | Cloud fundamentals | Explain service and deployment models |
| 180–200 min | Cloud security | Discuss IAM and misconfigurations |
| 200–215 min | Cloud audit practical | Review the simulated cloud environment |
| 215–210 min | Assessment | — |

**Timing correction:** The final assessment should be conducted after the practicals. For a 3–3.5-hour class, use approximately 15 minutes for the assessment and shorten earlier discussion or practical time as needed.

## 30. Instructor's Recommendations

1. Begin with familiar devices such as smart watches, smart bulbs and cameras.
2. Explain MQTT visually before running commands.
3. Do not rush into industrial terminology. First explain how a water tank or conveyor belt works.
4. Emphasize that OT security is closely connected to physical safety.
5. Explain the shared responsibility model using a real-world hosting example.
6. Use the simulated cloud audit instead of requiring students to create paid cloud accounts.
7. Encourage students to explain why a configuration is risky, not just memorize the definition.
8. Keep all practical exercises inside authorized, isolated environments.

## 31. Safety Rules

- Use only devices and networks that you own or have explicit permission to assess.
- Do not attempt to access third-party smart devices.
- Do not test MQTT brokers on public systems without authorization.
- Never scan, exploit or modify live industrial control systems as a classroom exercise.
- Do not change PLC logic or industrial safety settings.
- Do not expose cloud credentials, API keys or passwords in screenshots or reports.
- Use read-only access for cloud assessments whenever possible.
- Never upload confidential company or student data to public analysis services.

---

## 32. Session Summary

In this session, we studied three important areas of modern cybersecurity.

**IoT Security**
- IoT architecture and components
- Sensors, actuators and controllers
- MQTT, HTTP, CoAP, Zigbee and BLE
- Common IoT security weaknesses
- Local MQTT communication practical

**OT Security**
- IT vs OT
- ICS, SCADA, PLC and HMI
- Industrial communication protocols
- Purdue Model and network segmentation
- Industrial safety and security practices

**Cloud Security**
- Cloud computing and deployment models
- IaaS, PaaS and SaaS
- Shared responsibility model
- IAM and least privilege
- Cloud misconfigurations
- Prowler and ScoutSuite

### Key Takeaway

Cybersecurity is no longer limited to protecting computers and websites.

It also involves protecting connected devices, industrial operations and cloud infrastructure.

A security professional must understand not only how systems communicate, but also what happens in the real world when those systems fail or are compromised.

---

## 33. Next Session Preview

# Session 22: DNS and Database Server Security + Final Assessment

In the final session, we will study:

- DNS architecture and resolution.
- DNS records and DNS security.
- DNS spoofing and cache poisoning concepts.
- Securing DNS services.
- Database server security.
- Authentication and authorization.
- Database exposure and access control.
- SQL injection prevention.
- Backup and database auditing.
- Final practical assessment.
- Complete course revision and evaluation.