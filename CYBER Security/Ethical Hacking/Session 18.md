# Session 18: Session Hijacking and Web Server Security

**Course:** Ethical Hacking  
**Duration:** 3–3.5 Hours  
**Level:** Beginner to Intermediate  
**Made by:** Punit Jangra

---

# 1. Learning Objectives

By the end of this session, students should be able to:

1. Explain how web sessions work.
2. Understand cookies, session IDs, and authentication tokens.
3. Explain session hijacking and common session attacks.
4. Differentiate session hijacking, session fixation, and cookie theft.
5. Identify insecure session-management practices.
6. Understand secure cookie attributes.
7. Configure basic security protections in an Express application.
8. Understand common web server vulnerabilities and misconfigurations.
9. Perform basic web server security checks.
10. Use Burp Suite, OWASP ZAP, and Nikto for authorized security testing.
11. Prepare a basic web security assessment report.

---

# PART 1: Understanding Web Sessions

## 2. What Is a Web Session?

A web session is a way for a website to remember a user's interaction across multiple HTTP requests.

Remember from earlier sessions: HTTP is generally stateless.

This means that each HTTP request is independent. By default, the server does not automatically remember that two requests came from the same user.

### Example: Logging into a Website

Imagine visiting an online shopping website.

1. You open the website.
2. You enter your username and password.
3. The server verifies your credentials.
4. The server creates an authenticated session.
5. Your browser receives a session identifier.
6. Your browser sends that identifier with subsequent requests.
7. The server recognizes the session and knows that you are logged in.

Without sessions or another authentication mechanism, the user might have to authenticate again for every request.

### Simple analogy

Imagine entering a college library.

At the entrance, the receptionist checks your identity and gives you a temporary visitor pass.

When you move between different sections, you show the pass instead of proving your identity again every time.

A web session works similarly.

The session identifier acts like the temporary pass.

**Important:** A session ID is not a password, but anyone who obtains a valid session ID may be able to impersonate the session owner if the application does not have additional protections.

---

## 3. How Does a Web Session Work?

A simplified session lifecycle looks like this:

```text
       USER
         |
         | 1. Enter username and password
         v
    WEB SERVER
         |
         | 2. Verify credentials
         |
         | 3. Create session
         v
   SESSION STORAGE
         |
         | 4. Generate session ID
         v
    WEB SERVER
         |
         | 5. Send session ID
         v
       BROWSER
         |
         | 6. Store session cookie
         |
         | 7. Send cookie with next request
         v
    WEB SERVER
         |
         | 8. Validate session ID
         v
   AUTHENTICATED USER
```

### Important components

| Component | Purpose |
|---|---|
| Browser | Stores and sends session cookies |
| Web server | Processes requests |
| Session ID | Identifies a particular session |
| Session store | Stores session information |
| Cookie | Carries the session identifier between requests |

### Example

A server may send this response header:

```http
Set-Cookie: connect.sid=abc123; HttpOnly; Secure; SameSite=Lax
```

The browser stores the cookie and sends it with eligible future requests.

The actual session identifier should be unpredictable and sufficiently random. The short value `abc123` is only an illustrative placeholder, not a secure session ID.

---

# PART 2: Cookies and Session Management

## 4. What Is a Cookie?

A cookie is a small piece of data stored by the browser for a website.

Websites use cookies for purposes such as:

- Session management.
- User preferences.
- Shopping carts.
- Authentication state.
- Analytics.

### Example

A website sends:

```http
Set-Cookie: theme=dark; Path=/
```

The browser stores the preference.

On later requests, the browser may send:

```http
Cookie: theme=dark
```

This allows the website to remember the selected theme.

### Session Cookie vs Persistent Cookie

**Session cookie:** Normally removed when the browser session ends, depending on browser behavior and configuration.

**Persistent cookie:** Stored with an expiration time or maximum age.

Example:

```http
Set-Cookie: theme=dark; Max-Age=86400; Path=/
```

This cookie is configured to remain for 24 hours.

---

## 5. Important Cookie Security Attributes

These attributes help protect sensitive cookies.

### 5.1 HttpOnly

Example:

```http
Set-Cookie: sessionId=example; HttpOnly
```

`HttpOnly` prevents ordinary JavaScript running in the page from reading the cookie through `document.cookie`.

Why is this useful?

If an application has a cross-site scripting vulnerability, an attacker may try to use JavaScript to read sensitive cookies.

The HttpOnly attribute makes direct cookie reading through JavaScript more difficult.

**Limitation:** HttpOnly does not prevent all session abuse. Malicious scripts may still perform actions using the victim's browser session.

### 5.2 Secure

Example:

```http
Set-Cookie: sessionId=example; Secure
```

The Secure attribute instructs the browser to send the cookie only over secure connections, normally HTTPS.

It helps prevent accidental transmission of sensitive cookies over unencrypted HTTP.

### 5.3 SameSite

SameSite controls when browsers send cookies with cross-site requests.

Common values:

| Value | Meaning |
|---|---|
| Strict | Restricts sending the cookie in cross-site contexts |
| Lax | Allows cookies in certain cross-site top-level navigations |
| None | Allows cross-site cookie use, but requires Secure in modern browsers |

Example:

```http
Set-Cookie: sessionId=example; SameSite=Lax
```

SameSite helps reduce certain cross-site request forgery (CSRF) risks.

It is not a complete replacement for CSRF protection.

### 5.4 Max-Age and Expires

These attributes control cookie lifetime.

Example:

```http
Set-Cookie: sessionId=example; Max-Age=1800
```

This configures a lifetime of 30 minutes.

### 5.5 Path and Domain

These attributes control where a cookie is sent.

Example:

```http
Set-Cookie: sessionId=example; Path=/
```

A cookie with `Path=/` is eligible to be sent to paths throughout the website, subject to its other restrictions.

A carefully selected cookie domain also helps restrict where a cookie is sent.

---

## 6. Why Should Session IDs Be Protected?

A session ID may provide access to an authenticated user's account.

Think about a student portal.

If a student logs in and an attacker obtains a valid session identifier, the attacker may be able to use it to access the student's account without knowing the password.

This is called session hijacking when an attacker takes over an existing authenticated session.

Therefore:

- Never expose session IDs in URLs.
- Never share session cookies.
- Always use HTTPS.
- Use HttpOnly and Secure where appropriate.
- Set an appropriate SameSite policy.
- Regenerate session IDs after authentication.
- Expire inactive sessions.
- Invalidate sessions after logout.
- Protect against XSS and CSRF.

---

# PART 3: Session Hijacking

## 7. What Is Session Hijacking?

Session hijacking is an attack in which an attacker takes control of an authenticated user's session.

Instead of logging in with the victim's password, the attacker attempts to misuse an already authenticated session.

### Example

1. A user logs into a website.
2. The website creates a valid session.
3. An attacker obtains the session identifier through a security weakness.
4. The attacker attempts to use that identifier.
5. If the server accepts it, the attacker may gain access as the victim.

### Why is this dangerous?

The attacker may be able to:

- View private account information.
- Access restricted pages.
- Change account settings.
- Perform actions as the authenticated user.
- Access sensitive information depending on the user's permissions.

---

## 8. Common Types of Session Attacks

### 8.1 Session Hijacking Through Cookie Theft

An attacker obtains a user's session cookie through a security weakness.

Possible causes include:

- Cross-site scripting.
- Malware on the user's device.
- Insecure storage.
- Exposure through logs or debugging.
- Unencrypted network communication.

**Defense:** Protect cookies, use HTTPS, prevent XSS, and secure endpoints and logs.

### 8.2 Session Fixation

Session fixation occurs when an attacker causes a victim to authenticate using a session identifier that the attacker already knows.

A simplified example:

1. The attacker obtains or establishes a session identifier.
2. The victim is made to use that identifier.
3. The victim logs in.
4. The application fails to replace the old session identifier.
5. The attacker may attempt to reuse the known identifier.

**Defense:** Regenerate the session ID after successful authentication.

### 8.3 Session Sidejacking

Session sidejacking refers to capturing a valid session token through network observation and reusing it.

This is associated with insecure network communication or improperly protected session data.

**Defense:** Use HTTPS everywhere, configure Secure cookies, and avoid exposing session tokens.

### 8.4 Cross-Site Scripting (XSS)-Related Session Abuse

XSS occurs when an application allows untrusted content to execute as script in another user's browser.

An attacker may attempt to use this weakness to:

- Access sensitive page information.
- Perform actions through the victim's browser.
- Abuse an authenticated session.

HttpOnly can prevent direct JavaScript access to the session cookie, but it does not stop all XSS-related session abuse.

**Defense:** Apply output encoding, safe input handling, content security policies, and appropriate framework protections.

### 8.5 Cross-Site Request Forgery (CSRF)

CSRF tricks an authenticated browser into sending an unwanted request to a website.

For example, a victim is logged into an online service and visits a malicious external page. That page attempts to trigger an unwanted action on the service.

If the application does not properly validate the request, the browser may send the victim's authentication cookies.

**Defense:**

- CSRF tokens.
- SameSite cookie settings.
- Origin and Referer validation where appropriate.
- Re-authentication for sensitive actions.

### Important: XSS vs CSRF

| XSS | CSRF |
|---|---|
| Injects or executes unwanted script in a trusted website's context | Tricks a browser into making an unwanted request |
| Exploits unsafe handling of untrusted content | Exploits insufficient request validation |
| May expose page information or perform actions | May perform actions using an existing authenticated session |
| Defend with output encoding and other XSS protections | Defend with CSRF tokens, SameSite and request validation |

---

# PART 4: Preventing Session Hijacking

## 9. Session Security Best Practices

### 1. Use HTTPS

Always protect login pages and authenticated pages with HTTPS.

HTTPS protects communication between the browser and server against passive interception and tampering in transit.

### 2. Regenerate Session IDs

After successful authentication, generate a new session ID.

This helps prevent session fixation.

### 3. Use Secure Cookies

For authenticated session cookies, configure:

- HttpOnly.
- Secure.
- SameSite.

### 4. Set Session Expiration

Expire sessions after a suitable period of inactivity.

Highly sensitive applications may require shorter timeouts.

### 5. Implement Logout Properly

Logging out should invalidate the server-side session.

Simply redirecting a user to the login page is not sufficient.

### 6. Re-authenticate for Sensitive Actions

Ask users to verify their identity again before actions such as:

- Changing passwords.
- Changing recovery email addresses.
- Making sensitive payments.
- Modifying account security settings.

### 7. Prevent XSS

Use output encoding, safe templating, input validation, and other appropriate application security controls.

### 8. Protect Session Storage

Session data should be stored securely.

Do not expose session stores publicly or allow unauthorized access to them.

### 9. Never Put Session IDs in URLs

URLs may appear in:

- Browser history.
- Server logs.
- Proxy logs.
- Analytics systems.
- Referer headers.

Use cookies or another appropriately protected mechanism instead.

---

# PART 5: Practical - Understand Cookies in a Browser

## 10. Practical 1: Inspect Browser Cookies

We will inspect cookies on a harmless local website.

### Step 1: Open Developer Tools

Open your browser and press:

```text
F12
```

Select the **Application** tab in Chromium-based browsers.

### Step 2: Find Cookies

Navigate to:

```text
Application → Storage → Cookies
```

Select a website you own or the local application created later in this session.

### Step 3: Inspect Cookie Attributes

Look for:

- Name.
- Value.
- Domain.
- Path.
- Expires or Max-Age.
- HttpOnly.
- Secure.
- SameSite.

### Step 4: Answer These Questions

1. Which cookie identifies the session?
2. Is HttpOnly enabled?
3. Is Secure enabled?
4. What is the SameSite value?
5. Does the cookie have an expiration time?

### Learning outcome

Students should understand that cookies are not all equally sensitive.

A theme preference cookie and an authentication session cookie have very different security implications.

**Privacy warning:** Never copy or share a real authentication cookie. Treat session cookies as credentials.

---

# PART 6: Practical - Build a Secure Session-Based Application

## 11. Lab Requirements

We will build a small Express application that demonstrates:

- Login.
- Session creation.
- Protected routes.
- Logout.
- Secure cookie configuration.
- Session ID regeneration.

This is a local educational application, not a production authentication system.

### Step 1: Create the project

```bash
mkdir session-security-lab
cd session-security-lab
npm init -y
```

### Step 2: Install dependencies

```bash
npm install express express-session helmet
```

### Step 3: Create the application

Create:

```text
server.js
```

Add the following code:

```javascript
const express = require("express");
const session = require("express-session");
const helmet = require("helmet");

const app = express();

app.use(helmet());
app.use(express.urlencoded({ extended: false }));
app.use(express.json());

// Demonstration credentials only.
// Real applications must use securely stored password hashes.
const demoUser = {
    username: "student",
    password: "Training123"
};

app.use(
    session({
        name: "student.sid",

        secret: process.env.SESSION_SECRET,

        resave: false,
        saveUninitialized: false,

        cookie: {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax",
            maxAge: 15 * 60 * 1000
        }
    })
);

// Home route
app.get("/", (req, res) => {
    res.send(`
        <h1>Session Security Lab</h1>
        <p>Welcome to the training application.</p>
        <a href="/login">Login</a>
    `);
});

// Login form
app.get("/login", (req, res) => {
    res.send(`
        <h2>Student Login</h2>

        <form method="POST" action="/login">
            <input name="username" placeholder="Username" required>
            <input name="password" type="password"
                placeholder="Password" required>
            <button type="submit">Login</button>
        </form>
    `);
});

// Login processing
app.post("/login", (req, res, next) => {
    const { username, password } = req.body;

    if (
        username !== demoUser.username ||
        password !== demoUser.password
    ) {
        return res.status(401).send("Invalid credentials");
    }

    // Replace the pre-authentication session ID.
    req.session.regenerate((err) => {
        if (err) {
            return next(err);
        }

        req.session.user = {
            username: demoUser.username
        };

        req.session.save((err) => {
            if (err) {
                return next(err);
            }

            res.redirect("/dashboard");
        });
    });
});

// Authentication middleware
function requireLogin(req, res, next) {
    if (!req.session.user) {
        return res.status(401).send("Please login first");
    }

    next();
}

// Protected dashboard
app.get("/dashboard", requireLogin, (req, res) => {
    res.send(`
        <h1>Dashboard</h1>
        <p>Welcome ${req.session.user.username}</p>
        <a href="/logout">Logout</a>
    `);
});

// Logout
app.get("/logout", (req, res, next) => {
    req.session.destroy((err) => {
        if (err) {
            return next(err);
        }

        res.clearCookie("student.sid", {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax",
            path: "/"
        });

        res.send("You have been logged out.");
    });
});

app.listen(3000, "127.0.0.1", () => {
    console.log("Server running at http://127.0.0.1:3000");
});
```

### Important notes about this code

1. The username and password are hardcoded only for this classroom demonstration.
2. Real applications must store securely hashed passwords, not plaintext passwords.
3. `SESSION_SECRET` must be a long, random secret and must not be committed to Git.
4. `express-session` uses an in-memory store by default. It is unsuitable for production deployment.
5. The Secure cookie setting is enabled in production mode. Production deployments must use HTTPS.
6. The example demonstrates session handling, not a complete production authentication system.
7. CSRF protection and appropriate error handling must also be added before using a real application.

### Step 4: Set the session secret and start the server

On Linux:

```bash
export SESSION_SECRET="$(openssl rand -hex 32)"
node server.js
```

### Step 5: Open the application

Visit:

```text
http://127.0.0.1:3000
```

Use the classroom credentials:

```text
Username: student
Password: Training123
```

### Step 6: Test the dashboard

Open:

```text
http://127.0.0.1:3000/dashboard
```

Before login, access should be denied.

After login, the dashboard should be available.

### Step 7: Inspect the session cookie

Open Developer Tools:

```text
F12 → Application → Cookies
```

Find:

```text
student.sid
```

Observe:

- HttpOnly.
- SameSite.
- Expiration.
- Secure.

In this local HTTP exercise, Secure is disabled because the server is not using HTTPS. Do not copy that configuration into an internet-facing production deployment.

### Step 8: Test logout

Click Logout.

Try opening `/dashboard` again.

The server should reject the request because the session has been destroyed.

### Step 9: Test session ID regeneration

1. Open Developer Tools.
2. Inspect the session cookie before logging in.
3. Log in.
4. Inspect the cookie again.
5. Compare the session identifier.

The application regenerates the session ID after successful authentication.

The value should change.

### What did we learn?

- The server creates and manages sessions.
- The browser stores the session cookie.
- Protected routes check authentication state.
- Login regenerates the session ID.
- Logout destroys the server-side session.

---

# PART 7: Web Server Security

## 12. What Is a Web Server?

A web server is software that receives HTTP requests and sends responses to clients.

Examples include:

- Nginx.
- Apache HTTP Server.
- Microsoft IIS.
- Caddy.

A web server may serve static files, reverse-proxy requests to applications, or provide other web services.

### Simple architecture

```text
          BROWSER
             |
             | HTTP / HTTPS
             v
        WEB SERVER
         NGINX
             |
             | Reverse Proxy
             v
      EXPRESS APPLICATION
             |
             v
          DATABASE
```

In this architecture:

- Nginx receives external requests.
- Nginx forwards application requests to Express.
- Express processes application logic.
- The database stores application information.

A secure deployment must protect every layer, not only the web server.

---

## 13. Common Web Server Security Risks

### 13.1 Default Credentials

Some services are deployed with default usernames or passwords.

Attackers may try known default credentials.

**Defense:** Change defaults and use strong authentication.

### 13.2 Directory Listing

A misconfigured web server may display the contents of a directory.

For example:

```text
https://example.com/uploads/
```

The server might display a list of files.

This may expose:

- Backups.
- Configuration files.
- Private documents.
- Application source files.

**Defense:** Disable directory listing unless there is a specific authorized requirement.

### 13.3 Information Disclosure

A server may reveal unnecessary information through:

- Error messages.
- HTTP headers.
- Default pages.
- Debug endpoints.
- Exposed configuration files.

**Defense:** Limit unnecessary information and configure error handling correctly.

### 13.4 Outdated Software

Old server versions may contain publicly documented security vulnerabilities.

**Defense:** Apply security updates and remove unsupported components.

### 13.5 Weak File Permissions

Web applications may expose sensitive files because permissions are too broad.

**Defense:** Use least privilege and restrict access to configuration files, credentials, and private data.

### 13.6 Insecure HTTP Configuration

A website that does not enforce HTTPS may expose communication to interception.

**Defense:** Configure TLS correctly and redirect HTTP traffic to HTTPS.

### 13.7 Exposed Administrative Interfaces

Administrative pages should not be publicly accessible without appropriate access controls.

**Defense:** Use strong authentication, restricted access, and monitoring.

### 13.8 Unnecessary Services

Running services that are not needed increases the attack surface.

**Defense:** Disable unnecessary services and close unused ports.

---

# PART 8: Security Headers

## 14. What Are HTTP Security Headers?

Security headers are HTTP response headers that tell browsers how to handle certain security-sensitive features.

They can reduce some web application risks.

### Important security headers

| Header | Purpose |
|---|---|
| Strict-Transport-Security | Tells browsers to use HTTPS for future connections |
| Content-Security-Policy | Restricts which sources may load certain content |
| X-Content-Type-Options | Helps prevent MIME-type sniffing |
| Referrer-Policy | Controls how much referrer information is sent |
| X-Frame-Options | Provides clickjacking protection in supported browsers |
| Permissions-Policy | Controls access to certain browser features |

### Example

```http
X-Content-Type-Options: nosniff
```

This instructs browsers not to guess a resource's MIME type.

### Content Security Policy

A CSP can restrict where scripts, styles, images, and other resources may load from.

Example:

```http
Content-Security-Policy: default-src 'self'
```

This is a restrictive starting example, not a universal production policy. Real websites may require carefully configured exceptions for their legitimate resources.

### HSTS

Example:

```http
Strict-Transport-Security: max-age=31536000
```

This instructs supported browsers to remember to use HTTPS for the domain for the specified period.

Only enable HSTS after HTTPS is correctly configured for the domain and its relevant subdomains.

---

# PART 9: Practical - Secure Express Response Headers

## 15. Practical 2: Use Helmet

Helmet is Express middleware that helps set HTTP security headers.

We already installed it in the session lab.

This line:

```javascript
app.use(helmet());
```

enables Helmet's default security middleware configuration.

### Inspect response headers

Start the Express application.

Open another terminal:

```bash
curl -I http://127.0.0.1:3000
```

Observe the response headers.

Depending on Helmet's version and configuration, you may see headers such as:

```text
Content-Security-Policy
Cross-Origin-Opener-Policy
Origin-Agent-Cluster
Referrer-Policy
Strict-Transport-Security
X-Content-Type-Options
X-Frame-Options
```

Some headers may be absent or configured differently depending on the application and environment.

### Student task

Identify at least four security-related headers and explain their purpose.

**Important:** Helmet helps with HTTP security headers. It does not automatically fix SQL injection, weak authentication, XSS, CSRF, or insecure authorization.

---

# PART 10: Web Server Security with Nginx

## 16. What Is Nginx?

Nginx is a web server that can also work as a reverse proxy, load balancer, and HTTP cache.

It is commonly used in production web deployments.

### Install on Arch Linux

```bash
sudo pacman -S nginx
```

Check the version:

```bash
nginx -v
```

Check the configuration:

```bash
sudo nginx -t
```

The configuration test checks whether the Nginx configuration has valid syntax.

### Important Nginx commands

Start the service:

```bash
sudo systemctl start nginx
```

Enable it at boot:

```bash
sudo systemctl enable nginx
```

Check status:

```bash
systemctl status nginx
```

Stop the service:

```bash
sudo systemctl stop nginx
```

Reload after a configuration change:

```bash
sudo nginx -t && sudo systemctl reload nginx
```

### Default configuration location

On Arch Linux, the main configuration file is normally:

```text
/etc/nginx/nginx.conf
```

The document root and additional configuration files depend on the package configuration.

Check the active configuration rather than assuming a particular directory layout:

```bash
sudo nginx -T
```

This command prints the effective configuration. Review it carefully because configuration files can contain sensitive information.

---

## 17. Practical 3: Inspect Nginx Configuration

After installing Nginx:

```bash
sudo nginx -t
```

Then inspect the configuration:

```bash
sudo nginx -T
```

Look for:

- Server blocks.
- Listening ports.
- Document root.
- Index files.
- Directory listing configuration.
- Error logs.
- Access logs.
- Security-related settings.

### Useful log locations

A common Nginx log directory is:

```text
/var/log/nginx/
```

Inspect access logs:

```bash
sudo tail -n 20 /var/log/nginx/access.log
```

Inspect error logs:

```bash
sudo tail -n 20 /var/log/nginx/error.log
```

The exact paths may differ according to configuration.

### Why are logs important?

Logs can help administrators identify:

- Repeated failed requests.
- Unexpected URL paths.
- Server errors.
- Unusual request patterns.
- Possible scanning activity.

Logs should be protected from unauthorized access and should not unnecessarily record passwords, session cookies, or other secrets.

---

# PART 11: Web Security Testing Tools

## 18. Burp Suite

Burp Suite is a web security testing platform.

It helps security professionals inspect and test HTTP and HTTPS communication.

Common uses include:

- Intercepting requests in an authorized test environment.
- Inspecting HTTP headers.
- Reviewing cookies.
- Testing authentication flows.
- Identifying common web application weaknesses.
- Repeating and modifying test requests.

### Main Burp Suite components

| Component | Purpose |
|---|---|
| Proxy | Intercepts and inspects browser traffic |
| Repeater | Repeats and modifies requests |
| Intruder | Automates controlled request testing |
| Decoder | Encodes and decodes data |
| Comparer | Compares requests and responses |
| Scanner | Automated vulnerability scanning in supported editions |

Burp Community Edition provides core manual testing features. Automated scanning availability depends on the edition.

Official website:

https://portswigger.net/burp

## 19. OWASP ZAP

OWASP ZAP is an open-source web application security testing tool.

It can help identify:

- Missing security headers.
- Common web configuration weaknesses.
- Suspicious responses.
- Potential application vulnerabilities.

Official website:

https://www.zaproxy.org/

## 20. Nikto

Nikto is a web server scanner.

It can check for:

- Insecure server configurations.
- Default files.
- Exposed directories.
- Outdated software indicators.
- Known dangerous files and paths.

Official project:

https://github.com/sullo/nikto

**Important:** These tools generate findings that need manual validation. A scanner result is not automatically proof of an exploitable vulnerability.

---

# PART 12: Practical - Authorized Web Server Assessment

## 21. Practical 4: Inspect a Local Web Server

We will test the Nginx server running on our own computer.

First, start Nginx:

```bash
sudo systemctl start nginx
```

Check the service:

```bash
systemctl status nginx
```

Check the response:

```bash
curl -I http://127.0.0.1
```

Inspect the listening port:

```bash
sudo ss -ltnp
```

Students should identify:

- The listening address.
- The listening port.
- The server process.
- The HTTP response status.
- The response headers.

### What should students investigate?

1. Does the server respond?
2. Is it listening on an expected port?
3. Does it reveal unnecessary server information?
4. Are appropriate security headers present?
5. Are directory listings enabled?
6. Are error messages exposing unnecessary details?

---

## 22. Practical 5: Use Nikto Against the Local Server

Nikto is available through many Linux package sources.

On Arch Linux, check availability:

```bash
pacman -Ss nikto
```

If available through your configured repositories or AUR helper, install the appropriate package.

On Kali or Debian-based systems:

```bash
sudo apt update
sudo apt install nikto
```

Run the scanner only against your local lab:

```bash
nikto -h http://127.0.0.1
```

### What should students observe?

Nikto may report:

- HTTP response headers.
- Server information.
- Potentially interesting paths.
- Missing or weak configurations.
- Other findings requiring manual verification.

### Discussion

Ask students:

1. Which findings are informational?
2. Which findings require further investigation?
3. Does a missing header always mean the server is vulnerable?
4. How would you confirm whether a reported issue is real?

**Safety rule:** Only scan systems you own or have explicit permission to assess. Do not run Nikto against public websites without authorization.

---

# PART 13: Practical - Basic Security Review with OWASP ZAP

## 23. Inspect the Local Application

Start the Express session application on:

```text
http://127.0.0.1:3000
```

Open OWASP ZAP.

For the introductory exercise:

1. Configure ZAP to use the local application as the target.
2. Browse the application through ZAP's browser or configured proxy.
3. Visit the login page.
4. Visit the dashboard after authentication.
5. Inspect HTTP requests and responses.
6. Review the Alerts section.
7. Identify missing headers or other observations.

### What should students examine?

- Cookie security attributes.
- HTTP response headers.
- Login and logout behavior.
- Access control on `/dashboard`.
- Error responses.
- Whether the session cookie is exposed unnecessarily.

Do not use aggressive active scanning against systems outside the authorized lab.

### Important limitation

An automated scanner cannot fully determine whether an application has correct business logic or authorization.

Manual testing is still necessary.

---

# PART 14: Web Server Hardening Checklist

## 24. How to Secure a Web Server

Use this checklist when reviewing a web server.

### Software and Services

- Keep server software updated.
- Remove unnecessary modules.
- Disable unused services.
- Remove default sample applications.
- Avoid running services with unnecessary privileges.

### Authentication and Access

- Use strong administrative authentication.
- Restrict access to administrative interfaces.
- Apply least privilege.
- Protect configuration files.
- Use secure session management.

### Network Security

- Use HTTPS.
- Redirect HTTP to HTTPS.
- Restrict unnecessary ports.
- Configure firewalls.
- Monitor incoming and outgoing traffic.

### Application Security

- Validate input.
- Encode output.
- Use parameterized database queries.
- Protect against XSS and CSRF.
- Avoid exposing debug information.
- Keep dependencies updated.

### File Security

- Disable unnecessary directory listing.
- Restrict file permissions.
- Store uploads outside executable directories where appropriate.
- Prevent unauthorized access to backups and configuration files.

### Monitoring

- Enable access and error logs.
- Monitor unusual requests.
- Review authentication failures.
- Monitor resource usage.
- Back up important configurations and data.

---

# PART 15: Final Practical Assessment

## 25. Practical Assignment: Secure a Web Application

**Scenario:**

You are assigned to review a small student portal running locally.

The portal has:

- A login page.
- A protected dashboard.
- Session cookies.
- An Express backend.
- An Nginx web server.

Your task is to perform a basic security assessment.

### Tasks

1. Explain how the application creates and uses sessions.
2. Inspect the session cookie in browser developer tools.
3. Identify its HttpOnly, Secure, and SameSite attributes.
4. Explain why the application regenerates the session ID after login.
5. Verify that the dashboard requires authentication.
6. Verify that logout invalidates the session.
7. Inspect HTTP security headers.
8. Identify the Nginx listening ports.
9. Inspect Nginx configuration and logs.
10. Run Nikto against the local server.
11. Inspect the local application using OWASP ZAP.
12. Prepare a security assessment report with evidence and recommendations.

## 26. Assessment Questions

1. What is a web session?
2. Why is HTTP called stateless?
3. What is a session ID?
4. What is a cookie?
5. Differentiate between session cookies and persistent cookies.
6. What is the purpose of HttpOnly?
7. What does the Secure cookie attribute do?
8. What is SameSite?
9. What is session hijacking?
10. Explain session fixation.
11. Differentiate between XSS and CSRF.
12. Why should session IDs not be stored in URLs?
13. Why should a session ID be regenerated after authentication?
14. What should happen when a user logs out?
15. What is a web server?
16. What is Nginx?
17. What is a reverse proxy?
18. What is directory listing?
19. What is the purpose of HTTP security headers?
20. What does Helmet do in Express?
21. What is Burp Suite?
22. What is OWASP ZAP?
23. What is Nikto?
24. Why must scanner findings be manually verified?
25. Why should web server logs be protected?

---

# PART 16: Homework

## Assignment 1: Session Security Research

Write short explanations of:

- Session hijacking.
- Session fixation.
- Cookie theft.
- Session expiration.
- Secure cookies.
- CSRF protection.

For each topic, include one prevention technique.

## Assignment 2: Security Header Research

Explain the purpose of:

```text
Strict-Transport-Security
```

```text
Content-Security-Policy
```

```text
X-Content-Type-Options
```

```text
Referrer-Policy
```

```text
X-Frame-Options
```

## Assignment 3: Web Server Research

Compare:

- Nginx.
- Apache HTTP Server.
- Microsoft IIS.

Explain their uses and mention two security practices applicable to all three.

## Assignment 4: Practical Report

Use the local Express and Nginx applications from this session.

Submit:

1. A screenshot of the session cookie attributes.
2. A screenshot of HTTP security headers.
3. The output of `nginx -t`.
4. A brief description of Nikto findings.
5. A short list of recommended security improvements.

Do not include actual session cookie values in screenshots or reports.

---

# PART 17: Instructor Notes

## Suggested Session Timing

| Section | Duration |
|---|---:|
| Web sessions and cookies | 25 minutes |
| Session hijacking concepts | 25 minutes |
| Cookie inspection practical | 15 minutes |
| Express session application | 35 minutes |
| Web server security concepts | 25 minutes |
| Security headers and Helmet | 20 minutes |
| Nginx practical | 20 minutes |
| Burp Suite, ZAP and Nikto introduction | 20 minutes |
| Assessment and discussion | 15 minutes |
| **Total** | **3 hours 20 minutes** |

## Teaching Recommendations

1. Begin with the library visitor-pass analogy.
2. Explain HTTP statelessness before discussing session hijacking.
3. Demonstrate cookies in browser developer tools.
4. Explain why session IDs are sensitive authentication-related data.
5. Build the Express application with students rather than simply showing the finished code.
6. Test login, dashboard, and logout behavior.
7. Demonstrate the purpose of each cookie security attribute.
8. Explain the difference between a web server and an application server.
9. Demonstrate Nginx configuration inspection and logs.
10. Use Burp Suite, ZAP, and Nikto only against the local lab.

## Safety Rules

- Never steal or reuse another person's session cookies.
- Never test session hijacking against real accounts without explicit authorization.
- Do not expose session IDs in screenshots or reports.
- Do not store production secrets in source code.
- Do not run web scanners against public systems without authorization.
- Keep classroom applications bound to localhost unless a controlled network lab is specifically required.
- Do not expose administrative interfaces unnecessarily.
- Protect server logs and configuration files.

---

# Session Summary

In this session, students learned how websites maintain authenticated sessions and how attackers may exploit weaknesses in session management.

They practiced:

- Understanding web sessions.
- Inspecting browser cookies.
- Understanding HttpOnly, Secure, and SameSite.
- Learning session hijacking and session fixation.
- Understanding XSS and CSRF.
- Building a session-based Express application.
- Regenerating session IDs after authentication.
- Implementing logout and session destruction.
- Understanding Nginx and web server security.
- Inspecting security headers using Helmet.
- Using Nikto and OWASP ZAP for authorized assessment.
- Reviewing web server configurations and logs.

**Next Session: Session 19 – IDS, Firewalls, Honeypots and Linux Firewall Management**

We will learn how network security systems detect suspicious activity, how firewalls control network access, how honeypots help observe threats, and how to manage Linux firewall rules using practical tools.