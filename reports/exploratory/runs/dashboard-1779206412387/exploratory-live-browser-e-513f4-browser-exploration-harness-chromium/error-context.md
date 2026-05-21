# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: exploratory/live-browser-exploration.harness.spec.ts >> live browser exploration harness
- Location: tests/exploratory/live-browser-exploration.harness.spec.ts:144:5

# Error details

```
Test timeout of 150000ms exceeded.
```

```
Error: Channel closed
```

# Page snapshot

```yaml
- generic [ref=e7]:
  - generic [ref=e8]:
    - img "cover-image" [ref=e9]
    - img "EP" [ref=e12]
    - generic [ref=e13]: © 2025 Entertainment Partners. All rights reserved.
  - generic [ref=e16]:
    - generic [ref=e17]: Welcome back!
    - generic [ref=e18]: You successfully signed in to your EP Account.
    - generic [ref=e20]:
      - button "Continue" [ref=e21] [cursor=pointer]:
        - generic [ref=e22]: Continue
      - generic [ref=e23]: EP recommends setting up at least two authentication methods, so you always have a backup.
      - button "Manage authentication methods" [ref=e24] [cursor=pointer]:
        - generic [ref=e25]: Manage authentication methods
```