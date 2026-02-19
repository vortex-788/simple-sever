# Simple HTTP Server

This project implements a basic HTTP server using Node.js built-in modules, without any external frameworks like Express.

## Features

- Handles multiple routes: `/`, `/about`, `/contact`
- Logs all incoming requests to `requests.log` with timestamp, method, and route
- Runs on port 3000

## Installation

No external dependencies required. Node.js must be installed.

## Usage

To start the server:

```bash
npm start
```

or

```bash
node server.js
```

The server will start on http://localhost:3000

## Routes

- `GET /` - Home page
- `GET /about` - About page
- `GET /contact` - Contact page
- Any other route returns 404

## Logging

All requests are logged to `requests.log` in the format:

```
2023-10-01T12:00:00.000Z - GET - /
```

Logs are appended to the file.