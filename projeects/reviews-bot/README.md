# Prompt Review Bot

Grades a prompt (Weak / Okay / Strong), explains what's weak, and writes 4 stronger versions.
Each visitor picks a provider (Google Gemini free, Groq free, or Anthropic paid) and pastes their own API key, so usage counts against their account, not yours.

## Run locally
    node server.js            # Node 18+, no npm install needed
    open http://localhost:3000

Env vars: `PORT` (3000), `GEMINI_MODEL` (gemini-2.5-flash), `GROQ_MODEL` (llama-3.3-70b-versatile), `MODEL` (Anthropic, claude-sonnet-5-5), `TRUST_PROXY=1` when behind a proxy.
Free-tier model names change over time; if a provider returns a model error, set the matching env var to a current model ID.

## Deploy
Any Node host works (Render, Fly.io, Railway, a VPS). Requirements:
1. Serve over **HTTPS only**. Keys travel from the browser to your server.
2. Don't add request logging that records headers or bodies (the `x-api-key` header is the user's secret).
3. Set `TRUST_PROXY=1` if a proxy sits in front, so the rate limit sees real client IPs.

## How the key is handled
Browser -> your server (`x-api-key` header) -> Anthropic. The server holds it in memory for one request,
never writes it anywhere. In the browser it lives in sessionStorage, or localStorage if "Remember" is ticked.
Users must trust your server not to misuse keys, so say clearly in your site that it's open source,
and tell users to create a dedicated key with a spend limit in the Anthropic Console.

## Later ideas
Saved history (needs accounts + a database), prompt "diff" view, export to Markdown, a Docker image.
