# Half-Space Integrity Lab

A small React + TypeScript offline diagnostic for Persian U+200C (zero-width non-joiner, or ZWNJ). Text that looks similar can differ at the Unicode codepoint level. Type or paste a fixture, save a JSON snapshot and reopen to compare exact strings. U+200C count and first differing codepoint index (zero-based) are displayed alongside each Unicode scalar. A missing character may shift following indexes; this is not a full diff or a linguistic validator.

**Demo:** open `dist/half-space-integrity.html` in Chromium or Chrome. No server, API, network requests or application-level persistence; only in-page state. Use the explicit Save and Reopen buttons. Edit the JSON to simulate other transformations, and use the checkbox to deliberately remove all U+200C at save. The negative control should fail for fixtures with U+200C and pass for input containing none.

## Build and test (Windows PowerShell)

Install Node.js 24 and Chrome or Chromium. Extract the source archive, open its folder in PowerShell, then:

```powershell
npm.cmd ci
npm.cmd run typecheck
npm.cmd run build
npx.cmd playwright install chromium
$env:CHROMIUM_PATH = "C:\Program Files\Google\Chrome\Application\chrome.exe"
npm.cmd test
Start-Process .\dist\half-space-integrity.html
```

Set CHROMIUM_PATH to an installed Chrome/Chromium path, or omit it to use the browser installed by Playwright. Dependencies are needed for development/testing only; the bundled HTML works offline.

## Motivation and scope

- [ONLYOFFICE DocumentServer #3180](https://github.com/ONLYOFFICE/DocumentServer/issues/3180) describes a typing-direction problem involving U+200C.
- [DeepSeek-V3 #1105](https://github.com/deepseek-ai/DeepSeek-V3/issues/1105) reports problems preserving Persian half-spaces.

These are motivation only. This independent synthetic fixture does not reproduce or diagnose either application. It does not audit IME, clipboard, persistence across reloads, real backend storage, linguistic correctness, screen readers or cross-browser behavior. No real user data is included. Built with AI assistance; claims are limited to actual checks.

## Verified environment

Linux, Node 24.24.0, Playwright 1.66.1, Chromium 158.0.8127.0 (Sparticuz 158.0.1). Typecheck and production build passed. Offline browser tests exercised four fixtures, edited mixed-direction text including an emoji, deliberate ZWNJ stripping, unrelated mutation, invalid JSON, direction toggle, 1440/768/390/320 px layout, zero HTTP requests and zero page/console errors. Windows, Safari and NVDA were not tested.
