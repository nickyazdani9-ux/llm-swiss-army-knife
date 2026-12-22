# llm-swiss-army-knife

Small tools for the things LLM apps don't do for you.

Each tool lives in its own folder with a readable source file, a built version you can use straight away, and a test.

## Tools

| Tool | What it does | Works on |
|---|---|---|
| [chatgpt-export](chatgpt-export/) | Saves one ChatGPT conversation as a text file, maths kept as LaTeX | chatgpt.com in Chrome, desktop or phone |

## Ground rules

- Your data stays on your machine. No tool here sends anything anywhere.
- Each tool reads only the page you run it on.
- These depend on how each site builds its pages, so a site update can break one. If that happens, open an issue and say what you saw.

## Adding a tool

1. Make a folder named after the job it does.
2. Put the readable source in it, plus a README that says how to run it and what it cannot do.
3. Add a test that runs without an account on the real site (a mock page is fine).
4. Run `./build.sh` if it is a bookmarklet.

## Licence

MIT. See [LICENSE](LICENSE).
