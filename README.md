# ChatGPT Apps SDK: Hello World + Name Input

This is a minimal ChatGPT app using the official Apps SDK. It says “Hello World!” and, if you provide a name (e.g., “hello Alice” or “name: Alice”), it greets you by name.

## Prerequisites
- Node.js 18+ and npm
- OpenAI developer account
- OpenAI Apps CLI installed:
  ```bash
  npm install -g openai-apps
  ```

## Quick start

1) (Optional) Initialize a new app directory
If you don’t already have one:
```bash
mkdir hello-world-chatgpt && cd hello-world-chatgpt
```

2) Add these files into the folder (see src/index.ts and openai-app.yaml in this repo).

3) Run locally
```bash
openai apps dev
```
The CLI will provide a preview URL to test in ChatGPT.

4) Try it
- Type anything → you’ll see “Hello World!”
- Type “hello Alice” → the app replies “Hello, Alice!”
- Or type “name: Bob” → the app replies “Hello, Bob!”

5) (Optional) Deploy
```bash
openai apps deploy
```

## What’s in here
- `openai-app.yaml` — app metadata and entrypoint.
- `src/index.ts` — app logic using the Apps SDK’s `onMessage`.

## How it works
- Every time the user sends a message, `onMessage` is called.
- We look for a name in the text (simple patterns like “hello Alice” or “name: Alice”).
- If found, we greet by name. Otherwise, we say “Hello World!” and explain how to provide a name.

You’ve built a real, minimal ChatGPT app. Next ideas:
- Add argument parsing for more formats.
- Add tools (e.g., a time tool or a fetch tool) and call them from `onMessage`.
- Validate inputs and return structured responses that ChatGPT can format nicely.