# Vpulz Card Server

Lightweight Express server for storing and serving workout session JSON and sessions list. Includes a simple API key check and user-scoped sessions.

Getting started

1. Install dependencies:

```bash
npm install
```

2. Run in development (requires `tsx`):

```bash
npm run dev
```

3. Or compile and run:

```bash
npm run build
npm start
```

Environment

- `SESSION_API_KEY` (optional) - API key used by client. Defaults to `dev-key`.

API

- `GET /last_session.json` - returns last saved session JSON (public)
- `POST /save_session` - saves JSON body to `last_session.json`. Requires header `x-api-key` and body contains `userId`.
- `GET /sessions?userId=<id>` - returns saved sessions for user. Requires `x-api-key`.
- `POST /sessions` - append a session to server store (requires `x-api-key` and `userId` in body).

Push to GitHub

To create a remote repository and push this code:

```bash
cd vpulz-card-server
git init
git add .
git commit -m "Initial commit: vpulz card server"
# create remote repo on GitHub or use gh CLI, then push:
# gh repo create <your-username>/vpulz-card-server --public --source=. --remote=origin
git branch -M main
git remote add origin https://github.com/<your-username>/vpulz-card-server.git
git push -u origin main
```

Replace `<your-username>` with your GitHub username or use the `gh` CLI to create the repo automatically.
