# Session 22: DNS and Database Server Security + Final Assessment

**Made by:** Punit Jangra  
**Duration:** 3–3.5 Hours  
**Level:** Beginner to Intermediate

---

# PART A: DOMAIN NAME SYSTEM (DNS) SECURITY

## 1. Learning Objectives

By the end of this session, students should be able to:

1. Explain how DNS works and why it is important.
2. Understand DNS records and the DNS resolution process.
3. Use `nslookup` and `dig` to investigate DNS information.
4. Identify common DNS security threats.
5. Explain DNS spoofing, cache poisoning and DNS amplification.
6. Understand DNSSEC, DNS over HTTPS and DNS over TLS.
7. Identify basic DNS server security configurations.
8. Understand database server architecture and security.
9. Identify SQL injection and explain how to prevent it.
10. Secure database access using authentication, authorization and network restrictions.
11. Perform basic DNS and database security checks.
12. Demonstrate knowledge from the complete 22-session course through a final assessment.

## 2. What Is DNS?

DNS stands for **Domain Name System**.

It is a system that translates human-readable domain names into IP addresses.

Computers communicate using IP addresses, but humans find names easier to remember.

For example:

```text
google.com
```

is easier to remember than an IP address.

DNS helps a computer discover the IP address associated with a domain name.

### Real-Life Analogy

Imagine you want to call a person.

You remember their name but not their phone number.

You open your contacts application, search for the person's name and find their number.

DNS works similarly:

| Contact application | DNS |
|---|---|
| Person's name | Domain name |
| Phone number | IP address |
| Contacts database | DNS records |
| Searching a contact | DNS lookup |

When you enter a website address into your browser, DNS helps the computer discover where the website is hosted.

### Example

Suppose a domain has this DNS record:

```text
example.com → 93.184.216.34
```

When a user requests `example.com`, DNS resolution helps the system obtain the associated IP address.

The browser can then establish a connection to the server.

**Important:** DNS resolution does not itself load the website. It helps discover the destination address.

## 3. How DNS Resolution Works

Let's understand what happens when you enter:

```text
www.example.com
```

into your browser.

### Step-by-Step DNS Resolution

**Step 1: Browser Cache**

The browser may already know the IP address from a previous lookup.

If a valid cached result exists, it may use that result.

**Step 2: Operating System Cache**

If the browser does not have the result, the operating system may have a cached DNS entry.

**Step 3: Recursive DNS Resolver**

The computer asks a recursive resolver to find the answer.

This resolver may be provided by:
- Your internet service provider.
- Your network administrator.
- A public DNS provider.

**Step 4: Root DNS Server**

If the resolver needs to perform a full lookup, it starts by contacting a root DNS server.

The root server directs it toward the appropriate top-level domain servers.

**Step 5: TLD DNS Server**

A TLD server manages information about a top-level domain such as:

- `.com`
- `.org`
- `.in`
- `.net`

It directs the resolver toward the authoritative DNS server for the requested domain.

**Step 6: Authoritative DNS Server**

The authoritative server provides the DNS record for the domain.

**Step 7: Response**

The resolver returns the answer to the user's computer and may cache it for the specified duration.

### DNS Resolution Diagram

```text
          User Browser
               |
               v
        Browser / OS Cache
               |
               v
       Recursive DNS Resolver
               |
               v
          Root Server
               |
               v
          TLD Server
               |
               v
      Authoritative DNS Server
               |
               v
       IP Address Returned
               |
               v
         Website Connection
```

### Important DNS Server Types

| Server | Responsibility |
|---|---|
| Recursive Resolver | Finds DNS answers for clients |
| Root Server | Directs queries toward TLD servers |
| TLD Server | Directs queries toward authoritative servers |
| Authoritative Server | Provides records for a DNS zone |

A recursive resolver and an authoritative server perform different jobs, even though some DNS software can provide both services.

## 4. DNS Records

DNS records contain information about domains and related services.

Different record types provide different kinds of information.

### 4.1 A Record

An A record maps a hostname to an IPv4 address.

Example:

```dns
example.com.    IN    A    192.0.2.10
```

Meaning:

`example.com` points to IPv4 address `192.0.2.10`.

### 4.2 AAAA Record

An AAAA record maps a hostname to an IPv6 address.

Example:

```dns
example.com.    IN    AAAA    2001:db8::10
```

### 4.3 CNAME Record

CNAME stands for Canonical Name.

It creates an alias that points to another hostname.

Example:

```dns
www.example.com.    IN    CNAME    example.com.
```

This means `www.example.com` is an alias for `example.com`.

A CNAME normally cannot coexist with other ordinary record types at the same owner name.

### 4.4 MX Record

MX stands for Mail Exchange.

It specifies the mail servers responsible for receiving email for a domain.

Example:

```dns
example.com.    IN    MX    10 mail.example.com.
```

The number `10` represents the preference value. Lower preference numbers are preferred.

### 4.5 NS Record

An NS record identifies the authoritative name servers for a DNS zone.

Example:

```dns
example.com.    IN    NS    ns1.example.com.
```

### 4.6 TXT Record

TXT records store text information associated with a domain.

They are commonly used for:
- Domain verification.
- SPF email policies.
- DKIM public-key information.
- DMARC policies.

Example:

```dns
example.com.    IN    TXT    "v=spf1 include:mail.example.com -all"
```

This is an illustrative SPF record. Real SPF records must reflect the domain's actual email-sending infrastructure.

### 4.7 PTR Record

PTR records are used for reverse DNS lookups.

They map an IP address to a hostname.

Example:

```text
192.0.2.10 → server.example.com
```

### 4.8 SRV Record

SRV records specify the hostname and port for particular services.

They are used by various applications and network services.

### DNS Record Summary

| Record | Purpose |
|---|---|
| A | Hostname to IPv4 |
| AAAA | Hostname to IPv6 |
| CNAME | Alias to another hostname |
| MX | Mail server information |
| NS | Authoritative name servers |
| TXT | Text information and verification |
| PTR | Reverse DNS lookup |
| SRV | Service location information |

## 5. DNS Ports and Transport

DNS commonly uses:

| Protocol | Port | Purpose |
|---|---:|---|
| UDP | 53 | Traditional DNS queries |
| TCP | 53 | DNS queries and zone transfers |
| TCP | 853 | DNS over TLS, commonly |
| HTTPS | 443 | DNS over HTTPS, commonly |

Traditional DNS commonly uses UDP port 53 because it is efficient for many queries.

TCP port 53 is also important, including for larger responses and zone transfers.

Do not assume DNS only uses UDP.

## 6. DNS Caching and TTL

DNS caching helps reduce repeated lookups and improves performance.

TTL stands for **Time to Live**.

It specifies how long a DNS record may be cached.

Example:

```text
example.com
IP: 192.0.2.10
TTL: 3600 seconds
```

This means the record may be cached for up to 3600 seconds, or one hour.

### Why Is TTL Important?

Suppose a company moves its website to another server.

If DNS records have a long TTL, some resolvers may continue using the previously cached address until the cache expires.

A shorter TTL can help changes propagate sooner, but it also increases DNS query traffic.

**Important:** TTL does not guarantee that every resolver will update at exactly the same moment. Caching behavior can vary.

---

# 7. Practical 1: DNS Investigation Using Linux

**Objective:** Learn how to query DNS records and understand the output.

We will use `dig` and `nslookup`.

These commands are useful for troubleshooting and security analysis.

### Step 1: Install DNS Utilities

On Arch Linux:

```bash
sudo pacman -S bind
```

On Ubuntu/Debian:

```bash
sudo apt update
sudo apt install dnsutils
```

Check installation:

```bash
dig -v
```

### Step 2: Perform a Basic DNS Lookup

Run:

```bash
dig example.com
```

You will receive information containing:
- Query information.
- DNS response status.
- Answer records.
- Query time.
- DNS server used.

Focus on the ANSWER SECTION.

An example response may look like:

```text
;; ANSWER SECTION:
example.com.    3600    IN    A    93.184.216.34
```

The address shown here is illustrative. Actual responses may differ.

### Step 3: Query Specific Record Types

A record:

```bash
dig example.com A
```

AAAA record:

```bash
dig example.com AAAA
```

MX record:

```bash
dig example.com MX
```

NS record:

```bash
dig example.com NS
```

TXT record:

```bash
dig example.com TXT
```

### Step 4: Perform a Reverse DNS Lookup

Run:

```bash
dig -x 8.8.8.8
```

This asks DNS for the PTR record associated with the address.

### Step 5: Query a Specific DNS Resolver

For example:

```bash
dig @8.8.8.8 example.com
```

Here:

- `@8.8.8.8` selects the DNS server.
- `example.com` is the domain being queried.

You can compare results from different resolvers.

### Step 6: Use nslookup

Run:

```bash
nslookup example.com
```

Query a specific record:

```bash
nslookup -type=MX example.com
```

### Step 7: Understand the Result

Ask students to identify:

1. The queried domain.
2. The record type.
3. The returned value.
4. The TTL.
5. The DNS server that responded.
6. The query status.

### Step 8: Check the Local Resolver Configuration

Run:

```bash
cat /etc/resolv.conf
```

This file may show the DNS resolver configuration used by the system.

On systems using NetworkManager or systemd-resolved, the effective DNS configuration may be managed elsewhere.

You can also inspect:

```bash
resolvectl status
```

This command is available when systemd-resolved is installed and running.

### Practical Conclusion

Students have learned how to:
- Query DNS records.
- Identify DNS servers.
- Investigate reverse DNS.
- Inspect resolver configuration.
- Understand basic DNS troubleshooting.

**Safety:** Use ordinary DNS lookups for this exercise. Do not perform high-volume DNS queries or zone-transfer tests against systems without authorization.

---

# 8. DNS Security Threats

DNS is essential for internet communication, which makes it an attractive target.

Let's understand common DNS-related attacks.

## 8.1 DNS Spoofing

DNS spoofing occurs when false DNS information is provided to mislead a client into connecting to an unintended destination.

Example:

A user enters:

```text
bank.example
```

The user expects to reach the legitimate banking website.

However, a manipulated DNS response may direct the user to an attacker-controlled server.

Possible consequences:
- Phishing.
- Credential theft.
- Malicious website access.
- Traffic redirection.

### Prevention

- Use trusted DNS resolvers.
- Secure network infrastructure.
- Use DNSSEC where supported.
- Monitor unexpected DNS changes.
- Use HTTPS and validate certificates.

**Important:** HTTPS certificate validation provides an additional protection layer. A false DNS answer alone does not automatically allow an attacker to impersonate a properly protected HTTPS website.

## 8.2 DNS Cache Poisoning

DNS cache poisoning occurs when incorrect DNS information is inserted into a resolver's cache.

Other clients using that resolver may receive the incorrect information until the cached entry expires or is removed.

### Example

Suppose a resolver normally stores:

```text
bank.example → 192.0.2.20
```

An attacker attempts to cause it to cache:

```text
bank.example → 203.0.113.50
```

Clients using the poisoned cache may be directed to the wrong destination.

### Prevention

- Use modern DNS software.
- Keep DNS servers updated.
- Use unpredictable query identifiers and source ports.
- Apply DNSSEC validation.
- Restrict resolver access.
- Monitor unusual DNS responses.

## 8.3 DNS Amplification Attack

DNS amplification is a type of distributed denial-of-service attack.

It abuses DNS servers that respond to requests from spoofed source addresses.

The attacker sends small DNS queries using the victim's spoofed IP address.

The DNS servers send larger responses to the victim.

This can create a large amount of unwanted traffic.

### Simplified Diagram

```text
           Attacker
               |
               | Spoofed DNS Requests
               |
       ---------------------
       |         |         |
       v         v         v
    DNS 1     DNS 2     DNS 3
       |         |         |
       ---------------------
               |
               v
             Victim
       Large DNS Responses
```

### Prevention

- Disable open recursive DNS service on authoritative-only servers.
- Restrict recursion to trusted clients.
- Apply response rate limiting where appropriate.
- Use source-address validation at network boundaries.
- Monitor unusual DNS traffic.

## 8.4 DNS Tunneling

DNS tunneling uses DNS queries and responses to carry data that is not ordinary DNS information.

It may be abused to:
- Exfiltrate information.
- Establish unauthorized communication channels.
- Bypass poorly designed network restrictions.

### Possible Indicators

- Unusually long DNS queries.
- High volumes of DNS requests.
- Unusual domain names.
- Unexpected DNS traffic from systems that rarely perform lookups.

### Prevention

- Monitor DNS logs.
- Use trusted DNS resolvers.
- Apply suitable filtering policies.
- Investigate unusual query patterns.

## 8.5 DNS Hijacking

DNS hijacking occurs when DNS settings, records or resolution behavior are changed without proper authorization.

Possible causes include:
- Compromised router configuration.
- Unauthorized DNS setting changes.
- Compromised domain registrar accounts.
- Unauthorized changes to authoritative DNS records.

### Prevention

- Protect domain registrar accounts with MFA.
- Use registrar locks where available.
- Restrict DNS administration.
- Monitor DNS record changes.
- Protect router administration.

## 8.6 DNS Zone Transfer Misconfiguration

A zone transfer allows DNS servers to replicate DNS zone information.

It is commonly used between authoritative DNS servers.

If zone transfers are unrestricted, an unauthorized party may retrieve information about a domain's DNS records.

### Prevention

- Restrict zone transfers to approved secondary servers.
- Use TSIG authentication where supported.
- Monitor transfer activity.
- Avoid exposing unnecessary internal DNS information.

---

# 9. DNS Security Technologies

## 9.1 DNSSEC

DNSSEC stands for **Domain Name System Security Extensions**.

It adds cryptographic authentication to DNS data.

Its purpose is to help resolvers verify that DNS information is authentic and has not been modified in transit or during resolution.

DNSSEC uses digital signatures associated with DNS records.

### Important DNSSEC Records

| Record | Purpose |
|---|---|
| DNSKEY | Publishes DNSSEC public keys |
| RRSIG | Contains a signature for a DNS record set |
| DS | Links a child zone to its parent zone |
| NSEC / NSEC3 | Helps authenticate denial of existence |

### What DNSSEC Protects Against

DNSSEC helps protect against forged DNS responses and certain forms of cache poisoning.

### What DNSSEC Does Not Do

DNSSEC does not:
- Encrypt DNS queries.
- Hide which domains a user requests.
- Prevent every DNS-based attack.
- Replace HTTPS.
- Guarantee that a domain's owner is trustworthy.

DNSSEC authenticates DNS data; it does not make every destination safe.

## 9.2 DNS over HTTPS (DoH)

DoH sends DNS queries through HTTPS.

It commonly uses TCP port 443.

Benefits:
- Encrypts DNS traffic between the client and resolver.
- Helps prevent simple network-level inspection of DNS queries.

## 9.3 DNS over TLS (DoT)

DoT sends DNS queries through a TLS-protected connection.

It commonly uses TCP port 853.

### Comparison

| Technology | Main purpose |
|---|---|
| DNSSEC | Authenticate DNS data |
| DoH | Encrypt DNS queries over HTTPS |
| DoT | Encrypt DNS queries over TLS |
| HTTPS | Protect communication between a browser and website |

**Remember:** DNSSEC, DoH and DoT solve different problems. They are not interchangeable.

---

# 10. Securing a DNS Server

A DNS server should be configured according to its role.

An authoritative server and a recursive resolver have different responsibilities.

### Important Security Practices

1. Keep DNS software updated.
2. Disable unnecessary services.
3. Restrict recursive queries to trusted networks.
4. Restrict zone transfers.
5. Use DNSSEC validation where appropriate.
6. Protect DNS administration accounts.
7. Use secure zone-file permissions.
8. Monitor DNS logs.
9. Configure rate limiting where supported.
10. Back up DNS configurations.
11. Use redundant DNS infrastructure.
12. Avoid exposing internal DNS records publicly.

### BIND DNS Server

BIND is a widely used DNS server implementation.

On Arch Linux, the package is:

```bash
sudo pacman -S bind
```

On Ubuntu/Debian:

```bash
sudo apt install bind9
```

### Example: Restricting Recursion in BIND

A simplified configuration example:

```conf
options {
    directory "/var/named";

    recursion no;

    allow-query {
        any;
    };

    allow-transfer {
        none;
    };
};
```

Explanation:

- `recursion no;` disables recursive resolution.
- `allow-query` controls which clients may query the server.
- `allow-transfer` controls zone-transfer permissions.

This is an illustrative starting point for an authoritative-only server, not a complete production configuration.

An organization running a recursive resolver should instead restrict recursion to approved client networks.

### Example: Restricting Recursion to an Internal Network

```conf
acl trusted_clients {
    127.0.0.1;
    192.168.1.0/24;
};

options {
    recursion yes;

    allow-recursion {
        trusted_clients;
    };

    allow-query-cache {
        trusted_clients;
    };
};
```

The network range is an example. Replace it with the actual trusted network.

### Validate Configuration

Before restarting a DNS service, validate its configuration.

For BIND:

```bash
sudo named-checkconf
```

To check a zone file:

```bash
named-checkzone example.com /path/to/zone-file
```

Never replace a working DNS configuration blindly. DNS outages can make websites, email and other services unreachable.

---

# PART B: DATABASE SERVER SECURITY

## 11. What Is a Database?

A database is an organized collection of information that can be stored, searched, updated and managed.

Examples of database information:
- Student records.
- Employee details.
- Customer accounts.
- Product information.
- Orders and payments.
- Application sessions.

Most web applications depend on databases.

### Example: College Management System

A college application might store:

**Students table**

| id | name | course |
|---:|---|---|
| 1 | Rahul | BCA |
| 2 | Priya | B.Tech |
| 3 | Aman | MCA |

**Courses table**

| id | course_name |
|---:|---|
| 1 | BCA |
| 2 | B.Tech |
| 3 | MCA |

A database allows the application to retrieve and update this information.

## 12. What Is a Database Server?

A database server is a system that stores and manages databases and responds to authorized client requests.

Examples of database management systems:

- MySQL
- PostgreSQL
- MariaDB
- MongoDB
- Microsoft SQL Server
- SQLite

A web application usually communicates with a database server through a database driver or library.

### Web Application Architecture

```text
        User Browser
              |
              v
        Frontend Application
              |
              v
        Backend Application
              |
              v
        Database Server
              |
              v
           Database
```

Example:

A student opens a login page.

1. The student enters a username and password.
2. The frontend sends a request to the backend.
3. The backend validates the request.
4. The backend queries the database.
5. The database returns the required result.
6. The backend sends an appropriate response.

**Important:** The frontend should not connect directly to a private production database using privileged credentials. Database access should be controlled by a trusted backend or service layer.

## 13. Database Security Goals

Database security protects stored information from unauthorized access, modification, disclosure and destruction.

The main goals are:

### 13.1 Confidentiality

Only authorized people should be able to access sensitive data.

Example:

A student should not be able to view another student's private records without permission.

### 13.2 Integrity

Information should remain accurate and protected against unauthorized modification.

Example:

A user should not be able to change their examination marks without authorization.

### 13.3 Availability

Authorized users should be able to access the database when required.

Example:

A college management system should remain available during registration.

These goals are part of the CIA triad:

- Confidentiality
- Integrity
- Availability

---

# 14. Common Database Security Threats

## 14.1 Weak Passwords

Database accounts with weak passwords may be compromised.

Example:

```text
username: admin
password: admin123
```

This is an unsafe configuration.

### Prevention

- Use unique strong passwords.
- Avoid shared accounts.
- Disable unused accounts.
- Use MFA where supported.
- Rotate exposed credentials.

## 14.2 Excessive Privileges

A database user may have more permissions than required.

For example, a reporting application may only need to read records.

Giving it permission to delete entire databases is unnecessary.

### Prevention

Apply the principle of least privilege.

Example:

```sql
GRANT SELECT ON college.students TO report_user;
```

This example grants read access to a particular table, assuming the database and user have been configured appropriately.

## 14.3 SQL Injection

SQL injection is a vulnerability that occurs when untrusted input is incorrectly incorporated into SQL queries.

It can allow an attacker to interfere with the application's database queries.

### Example of Vulnerable Code

Suppose a login application uses:

```javascript
const username = req.body.username;
const password = req.body.password;

const query = `
    SELECT * FROM users
    WHERE username = '${username}'
    AND password = '${password}'
`;
```

The problem is that user input is inserted directly into the SQL query.

The application is treating input as part of the SQL command instead of treating it strictly as data.

### Why Is This Dangerous?

An attacker may provide specially crafted input that changes how the SQL query is interpreted.

Possible consequences include:
- Unauthorized access.
- Data exposure.
- Data modification.
- Data deletion.
- Authentication bypass.

### Prevention

Use parameterized queries.

Do not construct SQL queries by concatenating untrusted input.

## 14.4 Database Exposure

A database server may accidentally be accessible from the public internet.

Common database ports include:

| Database | Default port |
|---|---:|
| MySQL / MariaDB | 3306 |
| PostgreSQL | 5432 |
| MongoDB | 27017 |
| Microsoft SQL Server | 1433 |
| Redis | 6379 |

These are default ports, not guaranteed ports.

### Prevention

- Do not expose databases publicly unless there is a justified and secure design.
- Restrict access to approved application servers.
- Use private networks.
- Configure firewall rules.
- Monitor connection attempts.
- Require authentication.

## 14.5 Unencrypted Database Connections

If database communication is not encrypted, sensitive information may be exposed to someone able to monitor the network.

### Prevention

- Enable TLS for remote database connections.
- Validate server certificates.
- Use secure connection settings.
- Avoid transmitting credentials over untrusted networks.

## 14.6 Insecure Backups

Database backups may contain the same sensitive information as the production database.

If backups are stored without protection, attackers may access them.

### Prevention

- Encrypt backups.
- Restrict backup access.
- Store backups separately.
- Maintain retention policies.
- Test restoration.
- Protect backup credentials.

## 14.7 Insufficient Logging

Without appropriate logging, unauthorized database activity may go unnoticed.

Examples:
- Repeated login failures.
- Unexpected administrator access.
- Unusual data exports.
- Permission changes.
- Unexpected database modifications.

### Prevention

- Enable appropriate audit logging.
- Monitor authentication.
- Record privileged operations.
- Protect log files.
- Review suspicious events.

---

# 15. SQL Injection: Understanding and Prevention

This is one of the most important database security topics for web developers.

### Vulnerable Query

```javascript
const query = `
    SELECT * FROM users
    WHERE username = '${username}'
`;
```

This query is unsafe because user input is inserted directly into the SQL command.

### Secure Query Using Parameters

For a PostgreSQL application using the `pg` library:

```javascript
const result = await pool.query(
    "SELECT * FROM users WHERE username = $1",
    [username]
);
```

Here:

- `$1` is a parameter placeholder.
- `username` is supplied separately.
- The database driver handles the parameter as data.

For MySQL using `mysql2`:

```javascript
const [rows] = await connection.execute(
    "SELECT * FROM users WHERE username = ?",
    [username]
);
```

The placeholder syntax differs between database libraries.

### Important Security Rules

1. Always use parameterized queries for user-supplied values.
2. Never build SQL queries using unsafe string concatenation.
3. Validate input according to the application's requirements.
4. Use database accounts with limited permissions.
5. Do not expose database error details to ordinary users.
6. Keep database libraries and servers updated.
7. Apply authorization checks in the backend.
8. Do not store plain-text passwords.

### SQL Injection vs Input Validation

Input validation checks whether data follows expected rules.

Parameterized queries ensure input is treated as data rather than SQL instructions.

Both are useful, but input validation alone is not a replacement for parameterized queries.

---

# 16. Database Authentication and Authorization

Authentication and authorization are different concepts.

**Authentication:** Who are you?

**Authorization:** What are you allowed to do?

Example:

A database administrator successfully logs in.

Authentication confirms the administrator's identity.

Authorization determines whether the administrator can:
- Read records.
- Insert records.
- Update records.
- Delete records.
- Create tables.
- Create database users.

### Common SQL Permissions

| Permission | Meaning |
|---|---|
| SELECT | Read data |
| INSERT | Add data |
| UPDATE | Modify data |
| DELETE | Delete data |
| CREATE | Create database objects |
| ALTER | Modify database objects |
| DROP | Remove database objects |

A reporting application may need only `SELECT`.

A student registration application may need `SELECT` and `INSERT`, plus carefully controlled update permissions.

Avoid giving every application database user full administrative privileges.

---

# 17. Practical 2: Database Security with PostgreSQL

**Objective:** Understand database users, permissions and basic security checks.

We will use PostgreSQL as an example.

The commands below are intended for a local training installation.

### Step 1: Install PostgreSQL

On Arch Linux:

```bash
sudo pacman -S postgresql
```

On Ubuntu/Debian:

```bash
sudo apt update
sudo apt install postgresql
```

Package installation and initial database setup differ between distributions.

On Arch Linux, initialize a new local database cluster only if one does not already exist:

```bash
sudo -iu postgres initdb -D /var/lib/postgres/data
```

Do not run this against an existing initialized database directory.

Start the service:

```bash
sudo systemctl enable --now postgresql
```

On Ubuntu/Debian, the package normally initializes the cluster during installation. Check the service before performing any initialization.

### Step 2: Open the PostgreSQL Shell

On Arch or Ubuntu/Debian, if the local `postgres` account is configured:

```bash
sudo -iu postgres psql
```

You should see the PostgreSQL prompt.

### Step 3: Create a Training Database

```sql
CREATE DATABASE college_lab;
```

Connect to it:

```sql
\c college_lab
```

### Step 4: Create a Table

```sql
CREATE TABLE students (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100),
    course VARCHAR(100)
);
```

### Step 5: Insert Sample Records

```sql
INSERT INTO students (name, course)
VALUES
('Rahul', 'BCA'),
('Priya', 'B.Tech'),
('Aman', 'MCA');
```

### Step 6: Read the Records

```sql
SELECT * FROM students;
```

Expected result:

```text
 id | name  | course
----+-------+--------
  1 | Rahul | BCA
  2 | Priya | B.Tech
  3 | Aman  | MCA
```

The exact formatting may differ.

### Step 7: Create a Restricted Database User

```sql
CREATE ROLE report_user
LOGIN
PASSWORD 'ChangeThis_LabPassword_123!';
```

This is a classroom-only password. Do not reuse it in real environments.

Grant permission to connect to the database:

```sql
GRANT CONNECT ON DATABASE college_lab TO report_user;
```

Grant schema access:

```sql
GRANT USAGE ON SCHEMA public TO report_user;
```

Grant permission to read the students table:

```sql
GRANT SELECT ON TABLE students TO report_user;
```

### Step 8: Test the User's Permissions

Exit PostgreSQL:

```sql
\q
```

Connect as the restricted user:

```bash
psql -h 127.0.0.1 -U report_user -d college_lab
```

Enter the training password when prompted.

Try:

```sql
SELECT * FROM students;
```

This should work.

Now try:

```sql
DELETE FROM students;
```

This should fail because the user was not given DELETE permission.

### Step 9: Understand the Security Result

The reporting user can read the information but cannot delete it.

This demonstrates least privilege.

### Step 10: Remove the Training Environment

When the practical is complete, exit the database and remove the lab objects using the PostgreSQL administrator account.

```sql
DROP DATABASE college_lab;
DROP ROLE report_user;
```

**Warning:** `DROP DATABASE` permanently removes that database. Run it only for this disposable training database after confirming that you do not need its contents.

---

# 18. Practical 3: Database Security in a Node.js Application

**Objective:** Understand how a backend application should communicate securely with a database.

We will demonstrate parameterized queries using Node.js and PostgreSQL.

### Step 1: Create a Project

```bash
mkdir database-security-lab
cd database-security-lab
npm init -y
npm install express pg dotenv
```

### Step 2: Create `.env`

```env
PORT=3000
DB_HOST=127.0.0.1
DB_PORT=5432
DB_USER=report_user
DB_PASSWORD=ChangeThis_LabPassword_123!
DB_NAME=college_lab
```

Do not commit `.env` to Git.

Create `.gitignore`:

```text
node_modules/
.env
```

### Step 3: Create `server.js`

```javascript
require("dotenv").config();

const express = require("express");
const { Pool } = require("pg");

const app = express();

app.use(express.json());

const pool = new Pool({
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME
});

// Get all students
app.get("/students", async (req, res) => {
    try {
        const result = await pool.query(
            "SELECT id, name, course FROM students"
        );

        res.json(result.rows);
    } catch (error) {
        console.error("Database query failed:", error.message);
        res.status(500).json({
            message: "Unable to retrieve students"
        });
    }
});

// Search student by name
app.get("/students/search", async (req, res) => {
    const { name } = req.query;

    if (typeof name !== "string" || name.trim() === "") {
        return res.status(400).json({
            message: "A valid name is required"
        });
    }

    try {
        const result = await pool.query(
            "SELECT id, name, course FROM students WHERE name = $1",
            [name]
        );

        res.json(result.rows);
    } catch (error) {
        console.error("Database query failed:", error.message);
        res.status(500).json({
            message: "Search failed"
        });
    }
});

app.listen(process.env.PORT, () => {
    console.log(`Server running on port ${process.env.PORT}`);
});
```

### Step 4: Run the Application

```bash
node server.js
```

### Step 5: Test the API

Get all students:

```bash
curl http://localhost:3000/students
```

Search for a student:

```bash
curl "http://localhost:3000/students/search?name=Rahul"
```

### Step 6: Understand the Security

The important line is:

```javascript
"SELECT id, name, course FROM students WHERE name = $1",
[name]
```

The application uses a parameterized query.

The user input is supplied separately from the SQL statement.

This prevents input from being interpreted as part of the SQL command.

### Step 7: Discuss Further Improvements

This is a teaching example, not a production-ready application.

A production application should also include:

- Proper user authentication.
- Authorization checks.
- Secure secret management.
- TLS for remote database connections.
- Connection pool limits.
- Input validation.
- Rate limiting where appropriate.
- Database backup and recovery.
- Monitoring and audit logging.
- Safe error handling.
- Restricted database permissions.

**Important:** The `report_user` account can only read records. It is suitable for the GET examples but not for an application that needs to insert or modify data.

---

# 19. Securing Database Servers

A database server should not be treated as an ordinary public-facing web server.

It usually contains valuable information and should be accessible only to approved applications and administrators.

### 19.1 Restrict Network Access

Allow connections only from trusted systems.

For example:

```text
Frontend
   |
   v
Backend Application
   |
   v
Private Database Network
   |
   v
Database Server
```

The frontend should communicate with the backend. The backend should communicate with the database.

Avoid exposing the database directly to the public internet.

### 19.2 Secure Authentication

- Use strong passwords.
- Avoid shared administrator accounts.
- Disable unnecessary accounts.
- Use MFA where supported.
- Protect application credentials.

### 19.3 Apply Least Privilege

Create separate database users for different applications and tasks.

Example:

```text
report_user       → SELECT
application_user  → Required application operations
admin_user        → Database administration
```

Do not use the database administrator account inside an ordinary application.

### 19.4 Enable Encryption

Use TLS for remote database communication.

Encrypt sensitive backups and stored information where appropriate.

### 19.5 Secure Backups

A proper backup strategy should include:

- Scheduled backups.
- Restricted access.
- Encryption.
- Separate storage.
- Retention policies.
- Regular restoration tests.

A backup that has never been tested is just an optimistic collection of files.

### 19.6 Enable Logging and Monitoring

Monitor:
- Login failures.
- Privileged operations.
- Permission changes.
- Unusual queries.
- Large data exports.
- Unexpected connections.

### 19.7 Keep Software Updated

Database updates can fix:
- Security vulnerabilities.
- Authentication weaknesses.
- Reliability problems.
- Software defects.

Apply updates through a planned maintenance process.

---

# 20. Database Backup and Recovery

Backups protect information against accidental deletion, corruption, ransomware and hardware failure.

### PostgreSQL Backup

A logical database backup can be created using:

```bash
pg_dump -h 127.0.0.1 -U postgres college_lab > college_lab.sql
```

### Restore a Backup

For a plain SQL backup:

```bash
psql -h 127.0.0.1 -U postgres -d college_lab -f college_lab.sql
```

The target database must already exist.

### Important Backup Rules

1. Restrict access to backup files.
2. Encrypt sensitive backups.
3. Store backups separately from the production system.
4. Maintain multiple recovery points.
5. Test restoration regularly.
6. Protect backup credentials.
7. Define recovery objectives.

### RPO and RTO

Two useful disaster-recovery terms:

**RPO: Recovery Point Objective**

The maximum acceptable amount of data loss measured in time.

Example:

If RPO is one hour, the organization aims to lose no more than one hour of data.

**RTO: Recovery Time Objective**

The target time for restoring a service after an interruption.

Example:

If RTO is four hours, the service should be restored within four hours.

These values depend on business requirements.

---

# PART C: FINAL COURSE ASSESSMENT

## 21. Complete Course Revision

This course covered 22 sessions.

Use this table to revise the complete learning journey.

| Session | Topic | Key learning |
|---:|---|---|
| 1 | Introduction to Cyber Security and Ethical Hacking | Cybersecurity fundamentals |
| 2 | Linux Fundamentals and Security Lab Preparation | Linux environment and commands |
| 3 | Ethical Hacking Methodology and Professional Conduct | Authorization and professional ethics |
| 4 | Penetration Testing Lifecycle | Planning, testing and reporting |
| 5 | Linux Filesystem and File Operations | Files, directories and navigation |
| 6 | Linux Users, Groups and Permissions | Access control and permissions |
| 7 | Linux System Monitoring and Network Diagnostics | System and network troubleshooting |
| 8 | Security Lab Setup and Introduction to Reconnaissance | Safe lab and information gathering |
| 9 | Cryptography | Encryption, hashing and keys |
| 10 | Footprinting and Reconnaissance | Passive and active information gathering |
| 11 | Network Scanning – Fundamentals | Nmap, ports and services |
| 12 | Enumeration | SMB, SNMP, FTP and SSH enumeration |
| 13 | Vulnerability Analysis | CVE, CVSS and vulnerability assessment |
| 14 | System Hacking | Authentication and privilege security |
| 15 | Malware Threats and Analysis | Malware types and safe analysis |
| 16 | Sniffing and Network Traffic Analysis | Wireshark, tcpdump and packets |
| 17 | Social Engineering and Denial-of-Service | Human-based attacks and availability |
| 18 | Session Hijacking and Web Server Security | Cookies, sessions and web security |
| 19 | IDS, Firewalls, Honeypots and Linux Firewall Management | Detection and network protection |
| 20 | Wireless Network Security and Mobile Platforms | Wi-Fi and Android security |
| 21 | IoT, OT and Cloud Security | Connected and industrial systems |
| 22 | DNS and Database Server Security + Final Assessment | DNS, databases and final evaluation |

## 22. Final Assessment Structure

**Total Marks: 100**

| Assessment | Marks |
|---|---:|
| Section A: MCQs | 20 |
| Section B: Short Answer Questions | 20 |
| Section C: Practical Examination | 40 |
| Section D: Scenario-Based Viva | 20 |
| **Total** | **100** |

Suggested passing score: 40/100, subject to the institution's assessment rules.

---

## 23. Section A: Multiple Choice Questions

**20 Questions × 1 Mark = 20 Marks**

### 1. What is the primary goal of cybersecurity?

A. Increase internet speed  
B. Protect systems, networks and information  
C. Create websites  
D. Install applications  

### 2. Which Linux command displays the current working directory?

A. `ls`  
B. `pwd`  
C. `cd`  
D. `mkdir`  

### 3. Which Linux permission represents read access?

A. `r`  
B. `w`  
C. `x`  
D. `d`  

### 4. Which command changes file permissions?

A. `chmod`  
B. `chown`  
C. `passwd`  
D. `whoami`  

### 5. Which phase involves identifying systems and collecting information?

A. Reporting  
B. Reconnaissance  
C. Recovery  
D. Backup  

### 6. Which command is commonly used for network scanning?

A. `grep`  
B. `Nmap`  
C. `mkdir`  
D. `nano`  

### 7. What does an open port generally indicate?

A. The system is powered off  
B. A service is accepting connections on that port  
C. The firewall is always disabled  
D. The computer has no network  

### 8. Which protocol commonly uses port 22?

A. HTTP  
B. FTP  
C. SSH  
D. DNS  

### 9. What does CVE identify?

A. A vulnerability or exposure record  
B. A firewall rule  
C. A Linux user  
D. A network cable  

### 10. Which of the following is a password auditing tool?

A. John the Ripper  
B. LibreOffice  
C. Firefox  
D. VLC  

### 11. Which malware category can spread independently across networks?

A. Worm  
B. Adware only  
C. Text editor  
D. Compiler  

### 12. Which tool is commonly used for packet analysis?

A. Wireshark  
B. GIMP  
C. Calculator  
D. Blender  

### 13. What does DoS stand for?

A. Data Operating System  
B. Denial of Service  
C. Domain of Security  
D. Digital Operating Server  

### 14. Which cookie attribute helps prevent client-side JavaScript from reading a cookie?

A. Secure  
B. HttpOnly  
C. Domain  
D. Path  

### 15. Which technology is commonly used to filter network traffic?

A. Firewall  
B. Text editor  
C. Spreadsheet  
D. Image viewer  

### 16. Which wireless security protocol is generally preferable to WPA2 when supported and properly configured?

A. WEP  
B. WPA3  
C. Open Wi-Fi  
D. No encryption  

### 17. What does MQTT use to distribute messages?

A. Publisher-subscriber model  
B. File permissions  
C. Email forwarding  
D. Database replication only  

### 18. What does PLC stand for?

A. Program Logic Computer  
B. Programmable Logic Controller  
C. Private Local Connection  
D. Process Link Control  

### 19. Which DNS record maps a hostname to an IPv4 address?

A. MX  
B. PTR  
C. A  
D. TXT  

### 20. Which practice is the most effective general defense against SQL injection?

A. Concatenating user input into queries  
B. Using parameterized queries  
C. Giving every user administrator permissions  
D. Disabling database backups  

### Answer Key: Section A

| Question | Answer |
|---:|---|
| 1 | B |
| 2 | B |
| 3 | A |
| 4 | A |
| 5 | B |
| 6 | B |
| 7 | B |
| 8 | C |
| 9 | A |
| 10 | A |
| 11 | A |
| 12 | A |
| 13 | B |
| 14 | B |
| 15 | A |
| 16 | B |
| 17 | A |
| 18 | B |
| 19 | C |
| 20 | B |

---

## 24. Section B: Short Answer Questions

**10 Questions × 2 Marks = 20 Marks**

1. Differentiate between authentication and authorization.
2. Explain the CIA triad.
3. What is the difference between hashing and encryption?
4. Explain the difference between TCP and UDP.
5. What is the purpose of network enumeration?
6. Differentiate between IDS and IPS.
7. What is the difference between a virus and a worm?
8. Explain the purpose of the HttpOnly cookie attribute.
9. What is the shared responsibility model in cloud computing?
10. Explain the difference between DNSSEC and DNS over HTTPS.

### Suggested Evaluation Guide

Each answer should contain:
- A correct definition.
- A clear explanation or example.

Award partial marks where the concept is correct but the explanation is incomplete.

---

## 25. Section C: Practical Examination

**Total: 40 Marks**

Students should complete the assigned practical tasks in an isolated lab or on systems for which they have explicit authorization.

### Practical 1: Linux Fundamentals — 5 Marks

Perform the following:

1. Display the current working directory.
2. List files, including hidden files.
3. Create a directory named `security-lab`.
4. Create a file inside it.
5. Display the file permissions.

Suggested commands:

```bash
pwd
ls -la
mkdir security-lab
touch security-lab/test.txt
ls -l security-lab
```

### Practical 2: Network Investigation — 5 Marks

Perform a basic scan against your own local machine:

```bash
nmap -sV 127.0.0.1
```

Students should explain:
- What Nmap does.
- What an open port means.
- What service detection attempts to identify.

### Practical 3: Traffic Analysis — 5 Marks

Using Wireshark or tcpdump:

1. Capture traffic on the loopback interface.
2. Generate a few local ping requests.
3. Identify ICMP packets.
4. Explain source and destination addresses.

Example:

```bash
ping -c 4 127.0.0.1
```

### Practical 4: Firewall — 5 Marks

Inspect the existing firewall configuration using an available firewall tool.

For example:

```bash
sudo nft list ruleset
```

Students should explain:
- What a firewall does.
- What an input chain controls.
- The difference between ACCEPT, DROP and REJECT.

Do not ask students to flush existing rules or modify their host firewall without a controlled recovery plan.

### Practical 5: DNS Investigation — 5 Marks

Run:

```bash
dig example.com A
dig example.com MX
dig example.com NS
```

Students should identify the record type and explain the result.

### Practical 6: Database Security — 10 Marks

Using the local training database:

1. Create a database.
2. Create a table.
3. Insert sample records.
4. Create a restricted database user.
5. Grant only SELECT permission.
6. Demonstrate that the user can read records but cannot delete them.

### Practical Evaluation

| Criterion | Marks |
|---|---:|
| Correct execution | 4 |
| Understanding of commands | 2 |
| Security explanation | 2 |
| Safe working practices | 2 |
| **Total** | **10** |

The practical section totals 40 marks.

---

## 26. Section D: Scenario-Based Viva

**5 Questions × 4 Marks = 20 Marks**

### Scenario 1: Unauthorized Network Access

A company discovers that an unknown device is communicating with its internal server.

Ask the student:

1. What information should be collected first?
2. How can the device and its services be investigated?
3. Which logs may help?
4. Why should the investigation be authorized and documented?

### Scenario 2: Weak Password Security

An organization uses the same administrator password on multiple systems.

Ask:

1. Why is this dangerous?
2. What could happen if one system is compromised?
3. How can password security be improved?
4. What is the role of MFA?

### Scenario 3: Suspicious Network Traffic

A system is sending unusual amounts of network traffic.

Ask:

1. Which tools can help investigate it?
2. What is the difference between a packet capture and a display filter?
3. How can an IDS help?
4. What should be included in an incident report?

### Scenario 4: Public Cloud Database

A company accidentally exposes its database to the public internet.

Ask:

1. Why is this dangerous?
2. How should network access be restricted?
3. Why is least privilege important?
4. What should be checked after the exposure is discovered?

### Scenario 5: Suspicious DNS Response

Employees report that a legitimate website is resolving to an unexpected address.

Ask:

1. What is DNS spoofing?
2. How can DNS records be investigated?
3. What does DNSSEC help protect against?
4. What other security checks should be performed before trusting the destination?

---

# PART D: FINAL COURSE PROJECT

## 27. Final Project: Security Assessment of a Small Organization

**Project Type:** Individual or Group  
**Suggested Duration:** 3–5 Days  
**Evaluation:** Separate from the 100-mark classroom assessment unless the instructor chooses to include it.

### Scenario

You have been appointed as a junior cybersecurity analyst for a fictional educational institution.

The institution has:
- 20 computers.
- A Linux server.
- A web application.
- A database server.
- A Wi-Fi network.
- A network printer.
- A smart CCTV system.

Your task is to prepare a basic security assessment plan.

### Project Requirements

**Task 1: Asset Identification**

Prepare a list of important assets.

Example:

| Asset | Purpose | Importance |
|---|---|---|
| Linux server | Application hosting | High |
| Database | Student records | High |
| Computers | Employee work | Medium |
| Wi-Fi router | Network connectivity | High |
| CCTV | Physical monitoring | High |

**Task 2: Identify Security Risks**

Identify at least five possible security weaknesses.

Examples:
- Weak passwords.
- Unpatched systems.
- Unrestricted network access.
- Public database exposure.
- Missing backups.
- Insecure wireless configuration.
- Unnecessary services.

**Task 3: Security Testing Plan**

Describe which authorized tools could be used.

Examples:

| Purpose | Tool |
|---|---|
| Network scanning | Nmap |
| Traffic analysis | Wireshark |
| Password auditing | John the Ripper |
| Vulnerability analysis | Greenbone/OpenVAS |
| Web testing | OWASP ZAP |
| Firewall inspection | nftables |
| DNS investigation | dig |
| Database assessment | Database-native security tools |

**Task 4: Recommend Security Improvements**

Suggest practical controls for each identified weakness.

**Task 5: Prepare a Security Report**

The report must contain:

1. Introduction.
2. Scope and authorization.
3. Asset inventory.
4. Assessment methodology.
5. Findings.
6. Risk levels.
7. Recommended improvements.
8. Conclusion.

### Project Evaluation

| Criterion | Marks |
|---|---:|
| Asset identification | 10 |
| Risk identification | 15 |
| Testing methodology | 15 |
| Security recommendations | 20 |
| Report quality | 10 |
| **Total** | **70** |

The project is intended to evaluate understanding and reporting, not to reward the number of tools used.

---

# PART E: COURSE COMPLETION

## 28. Important Professional Skills

Completing an ethical hacking course does not automatically make someone a penetration tester.

Students should continue developing:

### Technical Skills
- Linux administration.
- Networking fundamentals.
- Web application security.
- Scripting and automation.
- Database security.
- Vulnerability analysis.
- Log analysis.
- Cloud security fundamentals.

### Professional Skills
- Report writing.
- Clear communication.
- Responsible disclosure.
- Documentation.
- Problem-solving.
- Ethical decision-making.
- Understanding business impact.

### Suggested Learning Tools

| Area | Tool or platform |
|---|---|
| Linux | Arch Linux, Ubuntu |
| Networking | Wireshark, Nmap |
| Web security | OWASP ZAP, Burp Suite Community |
| Vulnerability assessment | Greenbone/OpenVAS |
| Password auditing | John the Ripper |
| Traffic analysis | tcpdump, TShark |
| IDS | Suricata |
| DNS | dig, nslookup |
| Database | PostgreSQL, MySQL |
| Practice labs | OWASP Juice Shop, PortSwigger Web Security Academy, TryHackMe |

Use only authorized training environments and systems.

## 29. Final Instructor's Guidance

The objective of this course was not to make students memorize hundreds of commands.

The objective was to help them understand:

- How computer systems work.
- How networks communicate.
- Where security weaknesses originate.
- How vulnerabilities are identified.
- How attacks affect systems.
- How organizations defend their infrastructure.
- How to perform security work responsibly.

### Recommended Assessment Approach

1. Evaluate whether students understand the purpose of each command.
2. Ask students to explain what they observe during practical exercises.
3. Prefer reasoning over memorized definitions.
4. Reward safe testing practices and proper documentation.
5. Use scenario-based questions to evaluate problem-solving.
6. Never require students to test systems without authorization.

## 30. Course Completion Summary

Congratulations on completing the 22-session Ethical Hacking and Cyber Security course.

Students have covered:

- Cybersecurity fundamentals.
- Linux and system administration.
- Ethical hacking methodology.
- Penetration testing lifecycle.
- Cryptography.
- Reconnaissance.
- Network scanning and enumeration.
- Vulnerability analysis.
- System hacking.
- Malware analysis.
- Network traffic analysis.
- Social engineering and denial-of-service.
- Session hijacking and web server security.
- IDS, firewalls and honeypots.
- Wireless and mobile security.
- IoT, OT and cloud security.
- DNS and database server security.

### Final Message to Students

Cybersecurity is a field that requires continuous learning. New technologies introduce new vulnerabilities, and security professionals must constantly improve their knowledge.

The most important qualities of a good cybersecurity professional are curiosity, discipline, technical understanding and responsibility.

**Learn how systems work. Understand how they fail. Build the skills to protect them.**

**End of Course: Ethical Hacking and Cyber Security — 22 Sessions.**