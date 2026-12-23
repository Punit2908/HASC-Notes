# **HTTP Requests & Responses, Headers, Fetch API & Axios**

## **1. Introduction to HTTP**

**HTTP (HyperText Transfer Protocol)** is an application-layer protocol used for communication between a client and a server.

It defines how a client sends requests to a server and how the server responds.

For example:

- Browser requests a list of users from the backend.
- Backend retrieves users from the database.
- Backend sends the user data back to the browser.

### **How HTTP Communication Works**

```
       CLIENT (Browser / React)
                |
                |
          HTTP REQUEST
                |
                v
        SERVER (Express.js)
                |
                |
        Process the Request
                |
                v
          DATABASE (MongoDB)
                |
                |
          Return Data
                |
                v
         SERVER (Express.js)
                |
                |
         HTTP RESPONSE
                |
                v
       CLIENT (Browser / React)
```

### **Important Characteristics of HTTP**

1. **Client-Server Architecture:** The client sends requests, and the server responds.
2. **Stateless Protocol:** Every HTTP request is independent. The server does not automatically remember previous requests.
3. **Request-Response Model:** Communication generally follows a request followed by a response.
4. **Extensible:** Headers allow additional information to be transferred.
5. **Supports Different Data Formats:** JSON, HTML, XML, plain text, images, files, etc.

### **HTTP vs HTTPS**

| HTTP                                         | HTTPS                                 |
| -------------------------------------------- | ------------------------------------- |
| HyperText Transfer Protocol                  | HyperText Transfer Protocol Secure    |
| Data is not encrypted by HTTP itself.        | Communication is encrypted using TLS. |
| Default port 80                              | Default port 443                      |
| Vulnerable to interception and modification. | Protects data during transmission.    |

HTTPS does not automatically make an application secure. Authentication, authorization, validation, and other security measures are still necessary.

## **2. Understanding HTTP Requests**

An HTTP request is a message sent by a client to a server to perform an operation.

An HTTP request generally contains the following parts:

| Part        | Meaning                                                      |
| ----------- | ------------------------------------------------------------ |
| URL         | Where to send the request                                    |
| Method      | What operation to perform                                    |
| Headers     | Additional request metadata                                  |
| Body        | Data being sent to the server                                |
| Credentials | Authentication-related information such as cookies or tokens |

### **Example HTTP Request**

```
POST /users HTTP/1.1
Host: localhost:3000
Content-Type: application/json
Accept: application/json
Authorization: Bearer abc123

{
    "name": "Punit",
    "email": "punit@example.com"
}
```

Let's understand each part.

**1. Request Method**

```
POST
```

Defines what operation the client wants to perform.

**2. Request URL**

```
/users
```

Defines the resource the client wants to access.

**3. HTTP Version**

```
HTTP/1.1
```

Specifies the HTTP protocol version.

**4. Headers**

```
Content-Type: application/json
Accept: application/json
Authorization: Bearer abc123
```

Provide additional information about the request.

**5. Request Body**

```
{
    "name": "Punit",
    "email": "punit@example.com"
}
```

Contains the actual data being sent to the server.

## **3. Understanding HTTP Responses**

An HTTP response is the message returned by the server after processing a request.

A response generally contains:

| Part        | Meaning                             |
| ----------- | ----------------------------------- |
| Status Code | Indicates the result of the request |
| Status Text | Human-readable status description   |
| Headers     | Additional response metadata        |
| Body        | Actual response data                |

### **Example HTTP Response**

```
HTTP/1.1 201 Created
Content-Type: application/json
Cache-Control: no-store

{
    "success": true,
    "message": "User created successfully",
    "user": {
        "id": 1,
        "name": "Punit"
    }
}
```

### **Understanding the Response**

- `201`: Resource successfully created.
- `Created`: Human-readable status text.
- `Content-Type`: Response body contains JSON.
- `Cache-Control`: Provides caching instructions.
- Response Body: Contains the actual result.

### **Important HTTP Status Codes**

HTTP status codes are divided into five categories.

| Category      | Range   | Meaning                                |
| ------------- | ------- | -------------------------------------- |
| Informational | 100–199 | Request processing information         |
| Success       | 200–299 | Request completed successfully         |
| Redirection   | 300–399 | Further action or redirection required |
| Client Error  | 400–499 | Problem with the client request        |
| Server Error  | 500–599 | Server failed to process the request   |

#### **Common Status Codes**

**1xx: Informational**

| Status | Meaning             |
| ------ | ------------------- |
| 100    | Continue            |
| 101    | Switching Protocols |

**2xx: Success**

| Status | Meaning    |
| ------ | ---------- |
| 200    | OK         |
| 201    | Created    |
| 202    | Accepted   |
| 204    | No Content |

**3xx: Redirection**

| Status | Meaning                    |
| ------ | -------------------------- |
| 301    | Moved Permanently          |
| 302    | Found (Temporary Redirect) |
| 304    | Not Modified               |
| 307    | Temporary Redirect         |
| 308    | Permanent Redirect         |

**4xx: Client Errors**

| Status | Meaning                                           |
| ------ | ------------------------------------------------- |
| 400    | Bad Request                                       |
| 401    | Unauthorized (Authentication required or invalid) |
| 403    | Forbidden (Insufficient permission)               |
| 404    | Not Found                                         |
| 405    | Method Not Allowed                                |
| 408    | Request Timeout                                   |
| 409    | Conflict                                          |
| 413    | Content Too Large                                 |
| 415    | Unsupported Media Type                            |
| 422    | Unprocessable Content                             |
| 429    | Too Many Requests                                 |

**5xx: Server Errors**

| Status | Meaning               |
| ------ | --------------------- |
| 500    | Internal Server Error |
| 501    | Not Implemented       |
| 502    | Bad Gateway           |
| 503    | Service Unavailable   |
| 504    | Gateway Timeout       |

## **4. Understanding HTTP Methods**

HTTP methods define the operation a client wants to perform on a resource.

| Method  | Purpose                                    | Request Body       |
| ------- | ------------------------------------------ | ------------------ |
| GET     | Retrieve data                              | Generally not used |
| POST    | Create a resource or perform an operation  | Usually used       |
| PUT     | Replace an existing resource               | Usually used       |
| PATCH   | Partially update a resource                | Usually used       |
| DELETE  | Delete a resource                          | Optional           |
| HEAD    | Retrieve headers without the response body | Not used           |
| OPTIONS | Discover supported communication options   | Not usually used   |

### **GET**

Used to retrieve information from the server.

```
GET /users HTTP/1.1
```

Express:

```
app.get("/users", (req, res) => {
    res.json([
        { id: 1, name: "Punit" },
        { id: 2, name: "Rahul" }
    ]);
});
```

### **POST**

Used to create a new resource or submit data for processing.

```
POST /users HTTP/1.1
Content-Type: application/json

{
    "name": "Amit"
}
```

Express:

```
app.post("/users", (req, res) => {
    const user = req.body;

    res.status(201).json({
        message: "User created",
        user
    });
});
```

### **PUT**

Used to replace an existing resource completely.

```
app.put("/users/:id", (req, res) => {
    const { id } = req.params;

    const updatedUser = {
        id,
        name: req.body.name,
        email: req.body.email
    };

    res.json(updatedUser);
});
```

### **PATCH**

Used to update specific fields of an existing resource.

```
app.patch("/users/:id", (req, res) => {
    const { id } = req.params;

    res.json({
        message: "User partially updated",
        id,
        changes: req.body
    });
});
```

### **DELETE**

Used to delete a resource.

```
app.delete("/users/:id", (req, res) => {
    const { id } = req.params;

    res.json({
        message: `User ${id} deleted`
    });
});
```

### **Important Differences: PUT vs PATCH**

Suppose the existing user is:

```
{
    "name": "Punit",
    "email": "punit@example.com",
    "age": 22
}
```

**PUT Request:**

```
{
    "name": "Rahul",
    "email": "rahul@example.com",
    "age": 25
}
```

The entire resource is replaced with the supplied representation. Fields not included may be removed or reset depending on the server's implementation.

**PATCH Request:**

```
{
    "name": "Rahul"
}
```

Only the name is updated. The email and age remain unchanged.

### **Important HTTP Method Properties**

Two important concepts associated with HTTP methods are:

**1. Safe Methods**

A safe method should not modify the server's resource state.

Examples:

- GET
- HEAD
- OPTIONS

**2. Idempotent Methods**

An idempotent method produces the same intended server state when the same request is repeated.

Examples:

- GET
- PUT
- DELETE
- HEAD
- OPTIONS

POST and PATCH are not guaranteed to be idempotent.

For example, repeating a POST request that creates an order might create multiple orders.

## **5. What Are HTTP Headers?**

HTTP headers carry additional metadata about an HTTP request or response.

They provide information about:

- Data formats.
- Authentication.
- Caching.
- Browser information.
- Content length.
- Security policies.
- Communication preferences.

### **Example Request Headers**

```
POST /users HTTP/1.1
Host: localhost:3000
Content-Type: application/json
Accept: application/json
Authorization: Bearer abc123
User-Agent: Mozilla/5.0
```

### **Important HTTP Headers**

| Header          | Purpose                                                                    |
| --------------- | -------------------------------------------------------------------------- |
| Content-Type    | Describes the format of the request or response body                       |
| Accept          | Specifies which response formats the client can understand                 |
| Authorization   | Contains authentication credentials                                        |
| Cache-Control   | Defines caching instructions                                               |
| User-Agent      | Identifies the client software                                             |
| Content-Length  | Specifies the message body length in bytes when applicable                 |
| Cookie          | Sends cookies from the client                                              |
| Set-Cookie      | Instructs the browser to store a cookie                                    |
| Origin          | Identifies the origin making a cross-origin request                        |
| Referer         | Identifies the page that initiated the request, subject to referrer policy |
| Host            | Identifies the target host in HTTP/1.1                                     |
| Accept-Language | Specifies preferred response languages                                     |
| Accept-Encoding | Specifies supported content encodings                                      |
| X-Request-ID    | Common custom identifier used for request tracking                         |

### **5.1 Content-Type**

Specifies the media type of the message body.

Common values:

| Content-Type                      | Purpose                           |
| --------------------------------- | --------------------------------- |
| application/json                  | JSON data                         |
| text/plain                        | Plain text                        |
| text/html                         | HTML content                      |
| application/xml                   | XML data                          |
| multipart/form-data               | Form submissions containing files |
| application/x-www-form-urlencoded | URL-encoded form data             |

Example:

```
fetch("/users", {
    method: "POST",
    headers: {
        "Content-Type": "application/json"
    },
    body: JSON.stringify({
        name: "Punit"
    })
});
```

### **5.2 Accept**

Specifies which response formats the client can understand.

```
fetch("/users", {
    headers: {
        Accept: "application/json"
    }
});
```

Difference:

- Content-Type: What format am I sending?
- Accept: What format do I want to receive?

### **5.3 Authorization**

Used to send authentication credentials.

Example using Bearer Token:

```
fetch("/profile", {
    headers: {
        Authorization: "Bearer my_access_token"
    }
});
```

The server can verify the token to identify the user.

### **5.4 Cache-Control**

Controls caching behavior.

Common values:

| Value        | Meaning                                        |
| ------------ | ---------------------------------------------- |
| no-cache     | Stored response must be validated before reuse |
| no-store     | Do not store the response                      |
| max-age=3600 | Response can be reused for 3600 seconds        |
| private      | Intended for private caches                    |
| public       | May be stored by shared caches                 |

Example:

```
Cache-Control: no-store
```

### **5.5 Cookie and Set-Cookie**

**Cookie:** Sends previously stored cookies from the browser to the server.

```
Cookie: sessionId=abc123
```

**Set-Cookie:** Server instructs the browser to store a cookie.

```
Set-Cookie: sessionId=abc123; HttpOnly; Secure; SameSite=Lax
```

Important cookie attributes:

| Attribute | Purpose                                              |
| --------- | ---------------------------------------------------- |
| HttpOnly  | Prevents JavaScript access through document.cookie   |
| Secure    | Sends the cookie only over secure connections        |
| SameSite  | Controls cross-site cookie sending                   |
| Max-Age   | Specifies cookie lifetime in seconds                 |
| Expires   | Specifies an expiration date                         |
| Path      | Restricts the URL paths for which the cookie is sent |
| Domain    | Specifies the domain scope                           |

## **6. Understanding CORS**

**CORS (Cross-Origin Resource Sharing)** is a browser security mechanism that controls whether a webpage can access resources from a different origin.

An origin consists of:

```
Protocol + Domain + Port
```

Example:

```
Frontend: http://localhost:5173
Backend:  http://localhost:3000
```

These are different origins because their ports are different.

Therefore, browser requests from the frontend to the backend are subject to CORS.

### **Why Does CORS Exist?**

Browsers implement the Same-Origin Policy to restrict webpages from freely accessing resources from other origins.

CORS allows servers to explicitly permit cross-origin access.

### **Enabling CORS in Express**

Install:

```
npm install cors
```

Allow all origins:

```
import express from "express";
import cors from "cors";

const app = express();

app.use(cors());

app.get("/users", (req, res) => {
    res.json([
        { id: 1, name: "Punit" }
    ]);
});

app.listen(3000);
```

Allow a specific origin:

```
app.use(cors({
    origin: "http://localhost:5173"
}));
```

Allow multiple origins:

```
const allowedOrigins = [
    "http://localhost:5173",
    "https://example.com"
];

app.use(cors({
    origin: allowedOrigins
}));
```

### **CORS with Credentials**

If your application uses cookies for authentication, credentials must be enabled.

Backend:

```
app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}));
```

Frontend:

```
fetch("http://localhost:3000/profile", {
    credentials: "include"
});
```

Important:

- When credentials are included, the server cannot use `Access-Control-Allow-Origin: *`.
- It must specify an allowed origin.
- The server must also send `Access-Control-Allow-Credentials: true`.
- Cookie attributes such as SameSite and Secure also affect whether cookies are sent.

### **Preflight Requests**

For certain cross-origin requests, the browser first sends an OPTIONS request to check whether the actual request is permitted.

Example:

```
OPTIONS /users HTTP/1.1
Origin: http://localhost:5173
Access-Control-Request-Method: PATCH
Access-Control-Request-Headers: content-type, authorization
```

The server responds with permission information:

```
Access-Control-Allow-Origin: http://localhost:5173
Access-Control-Allow-Methods: GET, POST, PATCH, DELETE
Access-Control-Allow-Headers: Content-Type, Authorization
```

If the preflight succeeds, the browser sends the actual request.

**Important:** CORS is enforced by browsers. It is not an authentication or authorization mechanism, and it does not prevent direct requests from tools such as Postman or curl.

# **7. Understanding the Fetch API**

The Fetch API is a built-in JavaScript API used to make HTTP requests.

It is available in modern browsers and modern versions of Node.js.

### **Basic Syntax**

```
const response = await fetch(url, options);
```

Parameters:

1. `url`: The resource URL.
2. `options`: Optional configuration object.

Example:

```
const response = await fetch("http://localhost:3000/users");
```

### **Common Fetch Options**

```
const response = await fetch(url, {
    method: "GET",
    headers: {},
    body: undefined,
    mode: "cors",
    credentials: "same-origin",
    cache: "default",
    redirect: "follow",
    referrerPolicy: "strict-origin-when-cross-origin",
    signal: undefined
});
```

| Option         | Purpose                                 |
| -------------- | --------------------------------------- |
| method         | HTTP method                             |
| headers        | Request headers                         |
| body           | Data sent to the server                 |
| mode           | Controls request mode and CORS behavior |
| credentials    | Controls whether credentials are sent   |
| cache          | Controls HTTP cache behavior            |
| redirect       | Controls redirect handling              |
| referrerPolicy | Controls Referer information            |
| signal         | Allows request cancellation             |

These are common options, not mandatory settings. Fetch uses defaults when options are omitted.

## **8. Understanding Fetch Options in Detail**

### **8.1 method**

Defines the HTTP method.

```
fetch("/users", {
    method: "GET"
});
```

Other methods:

```
method: "POST"
method: "PUT"
method: "PATCH"
method: "DELETE"
```

### **8.2 headers**

Used to send additional request information.

```
fetch("/users", {
    method: "POST",
    headers: {
        "Content-Type": "application/json",
        "Authorization": "Bearer token123",
        "Accept": "application/json"
    }
});
```

### **8.3 body**

Contains the data sent to the server.

For JSON, use `JSON.stringify()`.

```
fetch("/users", {
    method: "POST",
    headers: {
        "Content-Type": "application/json"
    },
    body: JSON.stringify({
        name: "Punit",
        age: 22
    })
});
```

Why use JSON.stringify?

JavaScript objects cannot directly be transmitted as JSON request bodies.

```
const user = {
    name: "Punit"
};

JSON.stringify(user);
```

Output:

```
{"name":"Punit"}
```

**Important:** GET and HEAD requests cannot have a request body in Fetch. For DELETE, a body is technically possible in some HTTP implementations but is not generally recommended because support is inconsistent.

### **8.4 mode**

Controls how the request is handled in relation to origins.

| Value       | Meaning                                               |
| ----------- | ----------------------------------------------------- |
| cors        | Allows cross-origin requests subject to CORS          |
| same-origin | Only allows same-origin requests                      |
| no-cors     | Restricts the request and produces an opaque response |

Example:

```
fetch("https://example.com/data", {
    mode: "cors"
});
```

**Important:** `no-cors` is not a solution for bypassing CORS. Its opaque response prevents JavaScript from reading the response body and most response headers.

### **8.5 credentials**

Controls whether credentials are included in requests.

| Value       | Meaning                                                                      |
| ----------- | ---------------------------------------------------------------------------- |
| omit        | Never send credentials                                                       |
| same-origin | Send credentials only to the same origin                                     |
| include     | Send credentials even for cross-origin requests, subject to browser policies |

Example:

```
fetch("http://localhost:3000/profile", {
    credentials: "include"
});
```

Useful for cookie-based authentication.

Remember that cross-origin cookies also depend on CORS and cookie attributes.

### **8.6 cache**

Controls how Fetch interacts with the browser's HTTP cache.

Common values:

| Value          | Meaning                                              |
| -------------- | ---------------------------------------------------- |
| default        | Use normal HTTP caching behavior                     |
| no-store       | Do not use the cache or store the response           |
| reload         | Fetch from the network and update the cache          |
| no-cache       | Revalidate cached responses before reuse             |
| force-cache    | Use a cached response if available                   |
| only-if-cached | Only use cached responses; requires same-origin mode |

Example:

```
fetch("/users", {
    cache: "no-store"
});
```

### **8.7 redirect**

Controls how redirects are handled.

| Value  | Meaning                                                    |
| ------ | ---------------------------------------------------------- |
| follow | Automatically follow redirects                             |
| error  | Reject if a redirect occurs                                |
| manual | Handle redirects manually, subject to browser restrictions |

Example:

```
fetch("/dashboard", {
    redirect: "follow"
});
```

### **8.8 referrerPolicy**

Controls how much referrer information is sent with the request.

Common values:

- no-referrer
- origin
- same-origin
- strict-origin
- strict-origin-when-cross-origin
- no-referrer-when-downgrade
- origin-when-cross-origin
- unsafe-url

Example:

```
fetch("/users", {
    referrerPolicy: "no-referrer"
});
```

### **8.9 signal**

Used to cancel an ongoing request.

It works with `AbortController`.

```
const controller = new AbortController();

fetch("/users", {
    signal: controller.signal
});

// Cancel the request
controller.abort();
```

# **9. Understanding the Fetch Response Object**

An important point: `fetch()` does not directly return the actual JSON data.

It returns a **Response object**.

```
const response = await fetch("http://localhost:3000/users");

console.log(response);
```

### **Important Response Properties**

| Property   | Purpose                                       |
| ---------- | --------------------------------------------- |
| status     | HTTP status code                              |
| statusText | Human-readable status                         |
| ok         | True when status is between 200 and 299       |
| headers    | Response headers                              |
| url        | Final response URL                            |
| redirected | Indicates whether the response was redirected |
| type       | Response type                                 |

Example:

```
const response = await fetch("/users");

console.log(response.status);
console.log(response.statusText);
console.log(response.ok);
console.log(response.headers);
console.log(response.url);
console.log(response.redirected);
console.log(response.type);
```

### **Understanding response.ok**

```
if (response.ok) {
    console.log("Request successful");
} else {
    console.log("Request failed");
}
```

`response.ok` returns:

- `true` for status codes 200–299.
- `false` for other HTTP status codes.

### **Extracting Response Data**

Fetch provides different methods to read the response body.

| Method        | Purpose                     |
| ------------- | --------------------------- |
| json()        | Parses JSON data            |
| text()        | Reads text or HTML          |
| blob()        | Reads binary data as a Blob |
| arrayBuffer() | Reads raw binary data       |
| formData()    | Parses multipart form data  |

#### **1. json()**

```
const response = await fetch("/users");

const data = await response.json();

console.log(data);
```

Converts a JSON response into a JavaScript value.

#### **2. text()**

```
const response = await fetch("/message");

const data = await response.text();

console.log(data);
```

Useful for plain text or HTML responses.

#### **3. blob()**

```
const response = await fetch("/image");

const imageBlob = await response.blob();

const imageUrl = URL.createObjectURL(imageBlob);

document.querySelector("img").src = imageUrl;
```

Useful for downloading or displaying images and files.

When finished with an object URL, release it using:

```
URL.revokeObjectURL(imageUrl);
```

#### **4. arrayBuffer()**

```
const response = await fetch("/file");

const buffer = await response.arrayBuffer();

console.log(buffer.byteLength);
```

Useful when working with raw binary data.

#### **5. formData()**

```
const response = await fetch("/form-data");

const formData = await response.formData();

console.log(formData.get("username"));
```

Useful when the response contains multipart form data.

### **Important: Response Body Can Only Be Read Once**

A Fetch response body is a stream.

Once consumed, it cannot be consumed again.

Incorrect:

```
const response = await fetch("/users");

const data1 = await response.json();
const data2 = await response.json(); // Error
```

Correct:

```
const response = await fetch("/users");

const clonedResponse = response.clone();

const data1 = await response.json();
const data2 = await clonedResponse.json();
```

`clone()` creates another response that can independently consume the body.

# **10. Handling Errors in Fetch**

One of the biggest differences between Fetch and Axios is their error-handling behavior.

**Fetch does not automatically reject promises for HTTP errors such as 404 or 500.**

Example:

```
const response = await fetch("/users/100");

console.log(response.status);
```

Even if the server returns `404 Not Found`, Fetch normally resolves successfully with a Response object.

Therefore, you should check `response.ok`.

### **Proper Error Handling**

```
async function getUsers() {
    try {
        const response = await fetch(
            "http://localhost:3000/users"
        );

        if (!response.ok) {
            throw new Error(`HTTP Error: ${response.status}`);
        }

        const data = await response.json();

        console.log(data);

    } catch (error) {
        console.error(error.message);
    }
}
```

### **Different Types of Fetch Errors**

1. Network errors.
2. CORS failures.
3. Request cancellation.
4. Invalid response JSON.
5. HTTP errors that you explicitly throw after checking `response.ok`.

Example of handling invalid JSON:

```
async function getUsers() {
    try {
        const response = await fetch("/users");

        if (!response.ok) {
            throw new Error(`HTTP ${response.status}`);
        }

        const data = await response.json();

        console.log(data);

    } catch (error) {
        console.log("Error:", error.message);
    }
}
```

# **11. HTTP Methods Using Fetch**

## **11.1 GET: Retrieve Data**

Backend:

```
app.get("/users", (req, res) => {
    res.json([
        { id: 1, name: "Punit" },
        { id: 2, name: "Rahul" }
    ]);
});
```

Frontend:

```
async function getUsers() {
    try {
        const response = await fetch(
            "http://localhost:3000/users"
        );

        if (!response.ok) {
            throw new Error(`HTTP ${response.status}`);
        }

        const data = await response.json();

        console.log(data);

    } catch (error) {
        console.error(error.message);
    }
}
```

## **11.2 POST: Create New Data**

Backend:

```
app.use(express.json());

app.post("/users", (req, res) => {
    const { name, email } = req.body;

    res.status(201).json({
        message: "User created successfully",
        user: { name, email }
    });
});
```

Frontend:

```
async function createUser() {
    try {
        const response = await fetch(
            "http://localhost:3000/users",
            {
                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify({
                    name: "Amit",
                    email: "amit@example.com"
                })
            }
        );

        if (!response.ok) {
            throw new Error(`HTTP ${response.status}`);
        }

        const data = await response.json();

        console.log(data);

    } catch (error) {
        console.error(error.message);
    }
}
```

## **11.3 PUT: Replace Existing Data**

```
async function replaceUser(id) {
    try {
        const response = await fetch(
            `http://localhost:3000/users/${id}`,
            {
                method: "PUT",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify({
                    name: "Rahul",
                    email: "rahul@example.com",
                    age: 25
                })
            }
        );

        if (!response.ok) {
            throw new Error(`HTTP ${response.status}`);
        }

        const data = await response.json();

        console.log(data);

    } catch (error) {
        console.error(error.message);
    }
}
```

## **11.4 PATCH: Update Specific Fields**

```
async function updateUser(id) {
    try {
        const response = await fetch(
            `http://localhost:3000/users/${id}`,
            {
                method: "PATCH",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify({
                    name: "Updated Name"
                })
            }
        );

        if (!response.ok) {
            throw new Error(`HTTP ${response.status}`);
        }

        const data = await response.json();

        console.log(data);

    } catch (error) {
        console.error(error.message);
    }
}
```

## **11.5 DELETE: Remove Data**

```
async function deleteUser(id) {
    try {
        const response = await fetch(
            `http://localhost:3000/users/${id}`,
            {
                method: "DELETE"
            }
        );

        if (!response.ok) {
            throw new Error(`HTTP ${response.status}`);
        }

        console.log("User deleted successfully");

    } catch (error) {
        console.error(error.message);
    }
}
```

Notice that a DELETE endpoint may return `204 No Content`.

In that case, do not call `response.json()` because there is no response body to parse.

# **12. Sending Query Parameters Using Fetch**

Query parameters are additional values passed through the URL.

Example:

```
/users?name=Punit&age=22
```

### **Using URLSearchParams**

```
const params = new URLSearchParams({
    name: "Punit",
    age: 22,
    city: "Kaithal"
});

const response = await fetch(
    `http://localhost:3000/users?${params}`
);
```

Express:

```
app.get("/users", (req, res) => {
    console.log(req.query);

    res.json(req.query);
});
```

Output:

```
{
    name: "Punit",
    age: "22",
    city: "Kaithal"
}
```

Query parameter values are generally received as strings.

# **13. Sending Files Using Fetch**

Fetch supports sending files through `FormData`.

### **Frontend**

```
async function uploadFile(file) {
    const formData = new FormData();

    formData.append("profile", file);

    const response = await fetch(
        "http://localhost:3000/upload",
        {
            method: "POST",
            body: formData
        }
    );

    if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
    }

    return await response.json();
}
```

### **HTML**

```
<input type="file" id="profile">
```

### **JavaScript**

```
const input = document.querySelector("#profile");

input.addEventListener("change", async (event) => {
    const file = event.target.files[0];

    if (!file) return;

    await uploadFile(file);
});
```

**Important:** Do not manually set `Content-Type: multipart/form-data` when using FormData.

The browser automatically sets the correct Content-Type, including the required boundary.

# **14. Request Cancellation Using AbortController**

Sometimes a request takes too long or is no longer required.

For example:

- User leaves a page.
- User searches for another keyword.
- Request takes too long.
- Component unmounts in React.

`AbortController` allows you to cancel an ongoing Fetch request.

### **Basic Example**

```
const controller = new AbortController();

async function getUsers() {
    try {
        const response = await fetch(
            "http://localhost:3000/users",
            {
                signal: controller.signal
            }
        );

        const data = await response.json();

        console.log(data);

    } catch (error) {
        if (error.name === "AbortError") {
            console.log("Request cancelled");
        } else {
            console.log(error.message);
        }
    }
}

getUsers();

// Cancel request
controller.abort();
```

### **Request Timeout**

You can use `AbortSignal.timeout()` in modern environments.

```
try {
    const response = await fetch("/users", {
        signal: AbortSignal.timeout(5000)
    });

    const data = await response.json();

    console.log(data);

} catch (error) {
    console.log(error.message);
}
```

The request is aborted if it exceeds five seconds.

# **15. Understanding Axios**

Axios is a popular promise-based HTTP client used to make HTTP requests.

It works in browsers and Node.js.

### **Installation**

```
npm install axios
```

Import:

```
import axios from "axios";
```

### **Basic Syntax**

```
const response = await axios.get(url);
```

Unlike Fetch, Axios automatically:

- Parses JSON responses.
- Serializes ordinary JavaScript object request bodies as JSON.
- Sets an appropriate JSON Content-Type for such request bodies.
- Rejects promises for HTTP status codes outside its default successful status range.
- Provides request and response interceptors.

# **16. Axios Response Object**

Axios returns a response object containing the server response and additional request information.

```
const response = await axios.get("/users");

console.log(response);
```

### **Important Axios Response Properties**

| Property   | Purpose                   |
| ---------- | ------------------------- |
| data       | Actual response body      |
| status     | HTTP status code          |
| statusText | HTTP status description   |
| headers    | Response headers          |
| config     | Request configuration     |
| request    | Underlying request object |

Example:

```
const response = await axios.get("/users");

console.log(response.data);
console.log(response.status);
console.log(response.statusText);
console.log(response.headers);
console.log(response.config);
console.log(response.request);
```

### **Fetch vs Axios Response**

Fetch:

```
const response = await fetch("/users");

const data = await response.json();

console.log(data);
```

Axios:

```
const response = await axios.get("/users");

console.log(response.data);
```

Axios automatically handles JSON response parsing.

# **17. Axios Configuration Options**

Axios supports several configuration options.

```
const response = await axios({
    url: "/users",
    method: "GET",
    baseURL: "http://localhost:3000",
    headers: {},
    params: {},
    data: {},
    timeout: 5000,
    withCredentials: false,
    responseType: "json"
});
```

### **Important Axios Options**

| Option          | Purpose                                            |
| --------------- | -------------------------------------------------- |
| url             | Request URL                                        |
| method          | HTTP method                                        |
| baseURL         | Base URL for requests                              |
| headers         | Request headers                                    |
| params          | URL query parameters                               |
| data            | Request body                                       |
| timeout         | Request timeout in milliseconds                    |
| withCredentials | Enables cross-origin credential handling           |
| responseType    | Expected response type                             |
| signal          | Request cancellation                               |
| validateStatus  | Determines which HTTP statuses resolve the promise |

### **17.1 baseURL**

Instead of writing the complete backend URL repeatedly:

```
axios.get("http://localhost:3000/users");
axios.get("http://localhost:3000/products");
axios.get("http://localhost:3000/orders");
```

Configure a base URL:

```
const api = axios.create({
    baseURL: "http://localhost:3000"
});
```

Now:

```
api.get("/users");
api.get("/products");
api.get("/orders");
```

### **17.2 params**

Used to send query parameters.

```
axios.get("/users", {
    params: {
        name: "Punit",
        age: 22,
        city: "Kaithal"
    }
});
```

Generated URL:

```
/users?name=Punit&age=22&city=Kaithal
```

### **17.3 data**

Used to send request body data.

```
axios.post("/users", {
    name: "Punit",
    email: "punit@example.com"
});
```

### **17.4 timeout**

Defines the maximum time Axios waits for a request before aborting it.

```
axios.get("/users", {
    timeout: 5000
});
```

If the request takes longer than five seconds, Axios rejects the promise.

### **17.5 withCredentials**

Used when cross-origin requests need browser credentials such as cookies.

```
axios.get("/profile", {
    withCredentials: true
});
```

Backend must also allow credentials through CORS.

### **17.6 responseType**

Specifies how Axios should interpret the response.

Common values:

| Value       | Purpose                 |
| ----------- | ----------------------- |
| json        | JSON data               |
| text        | Text                    |
| blob        | Binary Blob in browsers |
| arraybuffer | Binary data             |
| stream      | Stream in Node.js       |

Example:

```
const response = await axios.get("/image", {
    responseType: "blob"
});

const imageUrl = URL.createObjectURL(response.data);
```

### **17.7 validateStatus**

Controls which HTTP status codes Axios considers successful.

Default behavior generally accepts 2xx responses.

```
const response = await axios.get("/users", {
    validateStatus: (status) => status < 500
});
```

With this configuration, a 404 response resolves instead of entering `catch`.

# **18. HTTP Methods Using Axios**

## **18.1 GET**

```
async function getUsers() {
    try {
        const response = await axios.get(
            "http://localhost:3000/users"
        );

        console.log(response.data);

    } catch (error) {
        console.log(error.message);
    }
}
```

## **18.2 POST**

```
async function createUser() {
    try {
        const response = await axios.post(
            "http://localhost:3000/users",
            {
                name: "Amit",
                email: "amit@example.com"
            }
        );

        console.log(response.data);

    } catch (error) {
        console.log(error.message);
    }
}
```

## **18.3 PUT**

```
async function replaceUser(id) {
    try {
        const response = await axios.put(
            `http://localhost:3000/users/${id}`,
            {
                name: "Rahul",
                email: "rahul@example.com"
            }
        );

        console.log(response.data);

    } catch (error) {
        console.log(error.message);
    }
}
```

## **18.4 PATCH**

```
async function updateUser(id) {
    try {
        const response = await axios.patch(
            `http://localhost:3000/users/${id}`,
            {
                name: "Updated Name"
            }
        );

        console.log(response.data);

    } catch (error) {
        console.log(error.message);
    }
}
```

## **18.5 DELETE**

```
async function deleteUser(id) {
    try {
        const response = await axios.delete(
            `http://localhost:3000/users/${id}`
        );

        console.log("Deleted successfully");

    } catch (error) {
        console.log(error.message);
    }
}
```

### **Axios Method Signatures**

| Method  | Syntax                           |
| ------- | -------------------------------- |
| GET     | `axios.get(url, config)`         |
| POST    | `axios.post(url, data, config)`  |
| PUT     | `axios.put(url, data, config)`   |
| PATCH   | `axios.patch(url, data, config)` |
| DELETE  | `axios.delete(url, config)`      |
| HEAD    | `axios.head(url, config)`        |
| OPTIONS | `axios.options(url, config)`     |

Notice that POST, PUT and PATCH accept the request body as their second argument, while GET and DELETE accept configuration as their second argument.

# **19. Error Handling in Axios**

Axios automatically rejects requests when the response status does not satisfy `validateStatus`.

Example:

```
async function getUsers() {
    try {
        const response = await axios.get("/users");

        console.log(response.data);

    } catch (error) {
        console.log(error);
    }
}
```

### **Understanding Axios Errors**

Axios errors can contain:

| Property | Purpose                                       |
| -------- | --------------------------------------------- |
| message  | Error description                             |
| response | Server response, if available                 |
| request  | Request was made but no response was received |
| config   | Original request configuration                |
| code     | Axios error code                              |

### **Handling Different Error Types**

```
async function getUsers() {
    try {
        const response = await axios.get("/users");

        console.log(response.data);

    } catch (error) {

        if (error.response) {
            // Server responded with an unsuccessful status

            console.log("Status:", error.response.status);
            console.log("Data:", error.response.data);

        } else if (error.request) {
            // Request was sent but no response was received

            console.log("No response received");

        } else {
            // Error while setting up the request

            console.log("Error:", error.message);
        }
    }
}
```

### **Example: Handling 401 Unauthorized**

```
try {
    const response = await axios.get("/profile");

} catch (error) {

    if (error.response?.status === 401) {
        console.log("Please login first");
    }

    if (error.response?.status === 403) {
        console.log("You do not have permission");
    }

    if (error.response?.status === 404) {
        console.log("Resource not found");
    }

    if (error.response?.status >= 500) {
        console.log("Server error");
    }
}
```

# **20. Axios Interceptors**

Interceptors allow you to execute code before a request is sent or after a response is received.

They are especially useful for:

- Automatically attaching authentication tokens.
- Logging requests.
- Handling unauthorized responses.
- Refreshing expired access tokens.
- Centralized error handling.

There are two types:

1. Request Interceptors.
2. Response Interceptors.

### **20.1 Request Interceptors**

Execute before the request reaches the server.

Example: Automatically attach an authentication token.

```
import axios from "axios";

const api = axios.create({
    baseURL: "http://localhost:3000"
});

api.interceptors.request.use(
    (config) => {

        const token = localStorage.getItem("token");

        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }

        return config;
    },

    (error) => {
        return Promise.reject(error);
    }
);
```

Now every request made through `api` automatically includes the token when available.

```
api.get("/profile");
api.get("/users");
api.post("/orders", { productId: 1 });
```

### **20.2 Response Interceptors**

Execute after the server sends a response but before the response reaches your `.then()` or `await` code.

```
api.interceptors.response.use(

    (response) => {
        return response;
    },

    (error) => {

        if (error.response?.status === 401) {
            console.log("Unauthorized. Please login.");
        }

        return Promise.reject(error);
    }
);
```

### **Request and Response Flow**

```
       AXIOS REQUEST
             |
             v
     REQUEST INTERCEPTOR
             |
             v
          SERVER
             |
             v
     RESPONSE INTERCEPTOR
             |
             v
       YOUR COMPONENT
```

### **Removing an Interceptor**

Axios returns an interceptor ID when you register one.

```
const interceptorId = api.interceptors.request.use(
    (config) => config
);
```

Remove it:

```
api.interceptors.request.eject(interceptorId);
```

# **21. Creating a Reusable Axios Instance**

In a MERN application, repeatedly writing the backend URL and authentication configuration is unnecessary.

Instead, create one reusable Axios instance.

**api.js**

```
import axios from "axios";

const api = axios.create({
    baseURL: "http://localhost:3000/api",
    timeout: 10000,
    headers: {
        "Content-Type": "application/json"
    },
    withCredentials: true
});

api.interceptors.request.use(
    (config) => {

        const token = localStorage.getItem("token");

        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }

        return config;
    },

    (error) => Promise.reject(error)
);

api.interceptors.response.use(
    (response) => response,

    (error) => {

        if (error.response?.status === 401) {
            console.log("Authentication required");
        }

        return Promise.reject(error);
    }
);

export default api;
```

**users.js**

```
import api from "./api";

export const getUsers = async () => {
    const response = await api.get("/users");

    return response.data;
};

export const createUser = async (userData) => {
    const response = await api.post("/users", userData);

    return response.data;
};

export const updateUser = async (id, userData) => {
    const response = await api.patch(`/users/${id}`, userData);

    return response.data;
};

export const deleteUser = async (id) => {
    const response = await api.delete(`/users/${id}`);

    return response.data;
};
```

**Component.jsx**

```
import { useEffect, useState } from "react";
import { getUsers } from "./users";

function Users() {

    const [users, setUsers] = useState([]);

    useEffect(() => {

        async function fetchUsers() {
            try {
                const data = await getUsers();

                setUsers(data);

            } catch (error) {
                console.log(error.message);
            }
        }

        fetchUsers();

    }, []);

    return (
        <div>
            {users.map(user => (
                <h2 key={user.id}>{user.name}</h2>
            ))}
        </div>
    );
}

export default Users;
```

**Security Note:** Storing sensitive authentication tokens in localStorage exposes them to JavaScript running on the page, including injected scripts. For many web applications, HttpOnly, Secure cookies with appropriate SameSite settings are preferable. Never store passwords or server secrets in frontend code.

# **22. Request Cancellation in Axios**

Axios supports request cancellation through `AbortController`.

```
const controller = new AbortController();

async function getUsers() {
    try {
        const response = await axios.get("/users", {
            signal: controller.signal
        });

        console.log(response.data);

    } catch (error) {

        if (axios.isCancel(error) || error.code === "ERR_CANCELED") {
            console.log("Request cancelled");
        } else {
            console.log(error.message);
        }
    }
}

getUsers();

// Cancel the request
controller.abort();
```

### **Cancellation in React useEffect**

```
import { useEffect, useState } from "react";
import axios from "axios";

function Users() {

    const [users, setUsers] = useState([]);

    useEffect(() => {

        const controller = new AbortController();

        async function fetchUsers() {
            try {
                const response = await axios.get(
                    "http://localhost:3000/users",
                    {
                        signal: controller.signal
                    }
                );

                setUsers(response.data);

            } catch (error) {

                if (error.code !== "ERR_CANCELED") {
                    console.log(error.message);
                }
            }
        }

        fetchUsers();

        return () => {
            controller.abort();
        };

    }, []);

    return (
        <div>
            {users.map(user => (
                <p key={user.id}>{user.name}</p>
            ))}
        </div>
    );
}

export default Users;
```

The cleanup function cancels the request when the component unmounts or before the effect runs again.

# **23. Fetch vs Axios: Complete Comparison**

| Feature               | Fetch                           | Axios                                             |
| --------------------- | ------------------------------- | ------------------------------------------------- |
| Installation          | Built-in                        | Requires installation                             |
| JSON Parsing          | Manual using `.json()`          | Automatic                                         |
| Request Body          | Use `JSON.stringify()` for JSON | Automatically serializes ordinary objects         |
| HTTP Errors           | Does not reject for 404/500     | Rejects by default for unsuccessful HTTP statuses |
| Response Data         | `response.json()`               | `response.data`                                   |
| Request Cancellation  | AbortController                 | AbortController                                   |
| Interceptors          | Not built-in                    | Built-in                                          |
| Timeout               | AbortSignal.timeout()           | timeout option                                    |
| Base URL              | Must configure yourself         | Supports baseURL                                  |
| Query Parameters      | URLSearchParams                 | params option                                     |
| File Upload           | FormData                        | FormData                                          |
| Credentials           | credentials option              | withCredentials option                            |
| Request Configuration | Fetch options                   | Axios configuration                               |
| Browser Support       | Modern browsers                 | Modern browsers                                   |
| Node.js Support       | Modern Node.js                  | Yes                                               |

### **When Should You Use Fetch?**

Use Fetch when:

- You want a built-in HTTP client.
- Your application has simple API requirements.
- You don't need interceptors.
- You want to avoid additional dependencies.

### **When Should You Use Axios?**

Use Axios when:

- Your application has many API endpoints.
- You need centralized authentication.
- You want request and response interceptors.
- You need a reusable API configuration.
- You want convenient error handling.

Neither is universally better. Both can handle professional production applications.

# **24. Important Concepts to Remember**

### **1. JSON.stringify() vs JSON.parse()**

`JSON.stringify()` converts a JavaScript value into a JSON string.

```
const user = {
    name: "Punit",
    age: 22
};

const jsonString = JSON.stringify(user);

console.log(jsonString);
```

`JSON.parse()` converts a valid JSON string into a JavaScript value.

```
const jsonString = '{"name":"Punit","age":22}';

const user = JSON.parse(jsonString);

console.log(user.name);
```

### **2. Content-Type vs Accept**

```
headers: {
    "Content-Type": "application/json",
    "Accept": "application/json"
}
```

- Content-Type: Format of the body being sent.
- Accept: Format of the response the client wants.

### **3. Authentication vs Authorization**

**Authentication:** Determines who the user is.

Example: Logging in with email and password.

**Authorization:** Determines what the authenticated user is allowed to do.

Example: Only administrators can delete other users.

### **4. 401 vs 403**

- 401: Authentication is missing, invalid, or insufficient to establish the required identity.
- 403: The server understands the request but refuses to authorize it.

### **5. HTTP vs HTTPS**

- HTTP does not encrypt communication by itself.
- HTTPS uses TLS to protect communication.

### **6. Request Body vs Query Parameters**

Request Body:

```
POST /users

{
    "name": "Punit"
}
```

Query Parameters:

```
GET /users?name=Punit
```

- Body: Commonly used to send larger or structured data.
- Query: Commonly used for filtering, searching, sorting, and pagination.

### **7. Cookies vs LocalStorage**

| Cookies                                                   | LocalStorage                              |
| --------------------------------------------------------- | ----------------------------------------- |
| Automatically sent with matching requests when applicable | Not automatically sent                    |
| Can be HttpOnly                                           | Accessible through JavaScript             |
| Supports Secure and SameSite attributes                   | No equivalent cookie security attributes  |
| Can have expiration                                       | Usually persists until removed            |
| Commonly used for sessions                                | Commonly used for client-side preferences |

### **8. What Happens When You Enter a URL in the Browser?**

A simplified sequence:

1. Browser parses the URL.
2. Browser resolves the domain using DNS if necessary.
3. Browser establishes a network connection.
4. For HTTPS, TLS negotiation takes place.
5. Browser sends an HTTP request.
6. Server processes the request.
7. Server sends an HTTP response.
8. Browser processes and renders the response.

# **25. Practical Exercises**

Complete these exercises to understand Fetch, Axios, and HTTP communication properly.

## **Exercise 1: Basic API Communication**

Create an Express backend with these routes:

- `GET /users` - Return all users.
- `GET /users/:id` - Return one user.
- `POST /users` - Create a user.
- `PUT /users/:id` - Replace a user.
- `PATCH /users/:id` - Update specific fields.
- `DELETE /users/:id` - Delete a user.

Use an in-memory array initially.

## **Exercise 2: Fetch API**

Using Fetch:

1. Retrieve all users.
2. Retrieve a user using a dynamic ID.
3. Create a user.
4. Update a user's email using PATCH.
5. Replace a user using PUT.
6. Delete a user.
7. Handle HTTP errors.
8. Cancel a request using AbortController.

## **Exercise 3: Query Parameters**

Create:

```
GET /products?category=electronics&minPrice=1000&maxPrice=5000
```

Implement filtering using `req.query`.

Send the parameters using URLSearchParams.

## **Exercise 4: File Upload**

1. Create a file upload endpoint using Express and Multer.
2. Send an image using FormData.
3. Return the uploaded file information.
4. Display the uploaded image in React.

## **Exercise 5: Axios**

Repeat Exercise 2 using Axios.

Additionally:

1. Create an Axios instance.
2. Configure baseURL.
3. Set a request timeout.
4. Add an Authorization header using an interceptor.
5. Handle 401 and 403 responses.
6. Cancel a request.

## **Exercise 6: Authentication**

Create a basic authentication system.

1. Create a login endpoint.
2. Generate a JWT after successful login.
3. Send the JWT using the Authorization header.
4. Create authentication middleware in Express.
5. Protect `/profile`.
6. Return 401 when authentication fails.
7. Return 403 when the authenticated user lacks the required role.

## **26. Interview Questions**

**Q1. What is HTTP?**

HTTP is an application-layer protocol used for communication between clients and servers.

**Q2. What is the difference between HTTP and HTTPS?**

HTTPS uses TLS encryption to protect communication between the client and server.

**Q3. What are HTTP headers?**

Headers contain additional metadata about HTTP requests and responses.

**Q4. What is the difference between Content-Type and Accept?**

Content-Type describes the body format, whereas Accept specifies the response formats the client can understand.

**Q5. What is the difference between PUT and PATCH?**

PUT replaces a resource representation, while PATCH applies partial modifications.

**Q6. Does Fetch throw an error for 404?**

No. Fetch resolves with a Response object. You must check `response.ok` or `response.status`.

**Q7. Why do we use JSON.stringify() in Fetch?**

To convert a JavaScript object into a JSON string before sending it as a request body.

**Q8. Why does Axios not require JSON.stringify()?**

Axios automatically serializes ordinary JavaScript object request bodies into JSON.

**Q9. What is an interceptor?**

An interceptor is a function that processes requests before they are sent or responses before they reach the application code.

**Q10. What is AbortController?**

It is a browser and JavaScript API used to abort asynchronous operations such as Fetch requests.

**Q11. What is CORS?**

CORS is a browser-enforced mechanism that allows servers to specify which origins can access their resources.

**Q12. What is a preflight request?**

An OPTIONS request sent by the browser before certain cross-origin requests to verify whether the actual request is permitted.

**Q13. What is the difference between 401 and 403?**

401 indicates an authentication problem, whereas 403 indicates that the server refuses to authorize the request.

**Q14. Can GET requests have a body?**

Fetch does not permit a body for GET requests. GET data should generally be passed through query parameters.

**Q15. What is the difference between cookies and localStorage?**

Cookies can be automatically included in matching HTTP requests, whereas localStorage data must be accessed and sent manually through JavaScript.

**Q16. What is an idempotent HTTP method?**

A method is idempotent when repeating the same request has the same intended effect on server state as performing it once.

**Q17. Can Axios work in Node.js?**

Yes. Axios supports both browser and Node.js environments.

**Q18. Why do we use&#x20;**`withCredentials: true`**&#x20;in Axios?**

It enables browser credential handling for cross-origin requests, such as sending cookies, subject to browser and server policies.

**Q19. What happens if you call&#x20;**`response.json()`**&#x20;twice?**

The second call fails because the response body has already been consumed.

**Q20. What is the difference between&#x20;**`response.data`**&#x20;in Axios and&#x20;**`response.json()`**&#x20;in Fetch?**

Axios exposes the parsed response body through `response.data`, while Fetch requires you to explicitly consume and parse the body using `response.json()`.

## **27. Quick Revision Cheat Sheet**

| Concept          | Remember                             |
| ---------------- | ------------------------------------ |
| HTTP             | Client-server communication protocol |
| HTTPS            | HTTP secured using TLS               |
| GET              | Retrieve                             |
| POST             | Create / Submit                      |
| PUT              | Replace                              |
| PATCH            | Partially update                     |
| DELETE           | Remove                               |
| Headers          | Request/response metadata            |
| Body             | Actual transmitted data              |
| Content-Type     | Format being sent                    |
| Accept           | Format expected                      |
| Authorization    | Authentication credentials           |
| CORS             | Browser cross-origin access control  |
| Fetch            | Built-in HTTP API                    |
| Axios            | Promise-based HTTP client            |
| JSON.stringify() | JS value → JSON string               |
| JSON.parse()     | JSON string → JS value               |
| response.ok      | Checks for 2xx status                |
| response.json()  | Parses JSON response                 |
| response.data    | Axios response body                  |
| AbortController  | Cancels requests                     |
| Interceptors     | Modify requests/responses centrally  |
| baseURL          | Common API base address              |
| params           | Query parameters                     |
| withCredentials  | Browser credential handling          |
| 200              | OK                                   |
| 201              | Created                              |
| 204              | No Content                           |
| 400              | Bad Request                          |
| 401              | Unauthorized                         |
| 403              | Forbidden                            |
| 404              | Not Found                            |
| 500              | Internal Server Error                |

---

## Lecture 2
