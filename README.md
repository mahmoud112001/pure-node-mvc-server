# Mahmoud Awad — Portfolio Server
### Node.js Lectures 1–3 Project

A pure **Node.js** server (zero frameworks) that demonstrates every concept from the first three lectures.

---

## 📁 Project Structure (MVC — Lec-03 #15)

```
mahmoud-portfolio/
├── server.js                   ← Entry point, HTTP server, router
├── package.json
│
├── controllers/
│   └── pageController.js       ← C: handles requests, coordinates M & V
│
├── models/
│   └── templateEngine.js       ← M: reads HTML, replaces {{placeholders}}
│
├── views/
│   ├── home.html               ← V: Home page template
│   ├── contact.html            ← V: Contact form template
│   ├── feedback.html           ← V: Thank-you page template
│   ├── 404.html                ← V: Not-found page template
│   └── partials/
│       └── nav.html            ← Partial (Lec-03 #17)
│
├── public/
│   ├── style.css               ← Served as a static file (Lec-03 #23)
│   └── Mahmoud.png             ← ⬅ Place YOUR photo here
│
└── data/                       ← Auto-created; one .txt per submission
    └── 01012345678.txt         ← Named by phone number (Task #5)
```

---

## 🚀 How to Run

```bash
# 1 – Install nothing (no dependencies!)
# 2 – Add your photo to public/Mahmoud.png
# 3 – Start the server
node server.js

# Or with auto-restart on file change (Node 18+)
node --watch server.js
```

Open **http://127.0.0.1:3000** in your browser or Thunder Client.

---

## 🗺️ Endpoints (Lec-03 #25)

| Method | URL        | What it does                              |
|--------|------------|-------------------------------------------|
| GET    | `/`        | Renders Home page (200 OK)                |
| GET    | `/contact` | Renders Contact form (200 OK)             |
| POST   | `/contact` | Saves data to `/data/<phone>.txt`, redirects to `/feedback` (302) |
| GET    | `/feedback`| Renders Thank-you page (200 OK)           |
| GET    | `/public/*`| Serves static CSS / images (200 OK)       |
| ANY    | `*`        | Renders 404 page (404 Not Found)          |

---

## 📚 Lecture Concept Map

### Lecture 1
| Concept | Where in code |
|---------|--------------|
| Module system (CommonJS) | Every `require()` call |
| IIFE wrapper (why modules work) | Behind every `require()` — Node wraps your file |
| `__dirname`, `__filename` | `path.join(__dirname, ...)` in controller & server |
| `package.json` | Root `package.json` |

### Lecture 2
| Concept | Where in code |
|---------|--------------|
| Node.js global API | `require`, `__dirname`, `process` |
| Built-in / core modules | `http`, `fs`, `path`, `querystring` |
| EventEmitter | `req.on('data')`, `req.on('end')` in `handleContact` |
| Streams | `fs.createReadStream(...).pipe(res)` in `serveStatic` |
| Buffer → string | `chunk.toString()` in `handleContact` |
| Callbacks | Every `.on('event', callback)` |

### Lecture 3
| Concept | Where in code |
|---------|--------------|
| `http.createServer` | `server.js` line 72 |
| IP + Port | `HOSTNAME = '127.0.0.1'`, `PORT = 3000` |
| EventEmitter in server | `server` extends `EventEmitter`; `req` extends `ReadableStream` extends `EventEmitter` |
| `response.write` + `response.end` | `sendHTML()` in controller |
| `writeHead` vs `setHeader` | `sendHTML` uses `writeHead`; `serveStatic` uses `setHeader` then `writeHead` |
| Status codes | 200, 302, 404 all used |
| `path` module | `path.join`, `path.extname` in server & controller |
| `path.join` vs template literal | See comment in `serveStatic` |
| MVC | Folder structure + comments |
| Template agent `{{placeholder}}` | `templateEngine.js` |
| Chunk data / lazy load | `fs.createReadStream().pipe(res)` |
| GET / POST / redirect | Router in `server.js`; 302 in `handleContact` |
| Request object vs Response object | `req` = IncomingMessage, `res` = ServerResponse |
| `querystring.parse` | `handleContact` in controller |
| Static CSS handling | `serveStatic()` in server |
| Redirect after form | 302 → `/feedback` |
| Endpoints | Router comments |
| ReadableStream chain | `EventEmitter → ReadableStream → IncomingMessage` (req) |

---

## 💾 How Data is Saved (Lec-03 #21, #22)

1. Browser POSTs form as `application/x-www-form-urlencoded`
2. Server collects chunks: `req.on('data', chunk => body += chunk)`
3. On `req.on('end')`: `querystring.parse(body)` → object
4. `fs.writeFileSync('data/<phone>.txt', content)` saves the file
5. `res.writeHead(302, { Location: '/feedback' })` redirects

**Sample saved file** (`data/01012345678.txt`):
```
Name    : Ahmed Mohamed
Phone   : 01012345678
Email   : ahmed@example.com
Message : I'd love to work together on my new project!
Date    : 5/15/2026, 10:30:00 AM
```

---

## 🎨 Why These Packages? (Task #8)

This project uses **zero npm packages** intentionally — the assignment says to use only the built-in Node modules taught in lectures 1–3. Everything (server, file I/O, path handling, template engine, query string parsing) is done with Node's standard library.

If you wanted to add packages later:
- **nodemon** → auto-restart (now replaced by `node --watch`)
- **chalk** → coloured terminal output
- **dotenv** → environment variables for PORT

---

## ⚙️ Adding Your Photo

Place your photo at `public/Mahmoud.png`. The server will serve it automatically via the static file handler. If the image is missing the page gracefully falls back.
