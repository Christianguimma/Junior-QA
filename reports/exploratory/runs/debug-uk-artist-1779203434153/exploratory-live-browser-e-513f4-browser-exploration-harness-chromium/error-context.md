# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: exploratory/live-browser-exploration.harness.spec.ts >> live browser exploration harness
- Location: tests/exploratory/live-browser-exploration.harness.spec.ts:111:5

# Error details

```
Test timeout of 30000ms exceeded.
```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - navigation [ref=e3]:
    - generic [ref=e4]:
      - link "logo" [ref=e6] [cursor=pointer]:
        - /url: /
        - img "logo" [ref=e7]
      - generic [ref=e8]:
        - list [ref=e9]:
          - listitem [ref=e10]:
            - link "FAQ" [ref=e11] [cursor=pointer]:
              - /url: /faq
        - list [ref=e12]:
          - listitem [ref=e13]:
            - link "Login" [ref=e14] [cursor=pointer]:
              - /url: /login
  - generic [ref=e18]:
    - generic [ref=e19]:
      - heading "Welcome to Entertainment Partners" [level=1] [ref=e20]
      - paragraph [ref=e21]: Please login via our secure login app to access your Background Performer profile.
      - paragraph [ref=e22]: Don't have a Background Performer profile?
      - paragraph [ref=e23]:
        - link "Register Now" [ref=e24] [cursor=pointer]:
          - /url: https://auth-uat.ep.com/as/authorize?client_id=17004965-b0bd-40cb-83b7-78f29e8e83c0&response_type=code&scope=ep+openid&redirect_uri=https%3A%2F%2Fuk.staging.epcastingportal.com%2Foauth%2Fep%2Fcallback%3Fsite_id%3D1
    - generic [ref=e25]:
      - link "Log In" [ref=e26] [cursor=pointer]:
        - /url: https://auth-uat.ep.com/as/authorize?client_id=17004965-b0bd-40cb-83b7-78f29e8e83c0&response_type=code&scope=ep+openid&redirect_uri=https%3A%2F%2Fuk.staging.epcastingportal.com%2Foauth%2Fep%2Fcallback%3Fsite_id%3D1
      - text: "|"
      - link "Reset Password" [ref=e27] [cursor=pointer]:
        - /url: https://auth-uat.ep.com/as/authorize?client_id=17004965-b0bd-40cb-83b7-78f29e8e83c0&response_type=code&scope=ep+openid&redirect_uri=https%3A%2F%2Fuk.staging.epcastingportal.com%2Foauth%2Fep%2Fcallback%3Fsite_id%3D1
      - text: "|"
      - link "Register Now" [ref=e28] [cursor=pointer]:
        - /url: https://auth-uat.ep.com/as/authorize?client_id=17004965-b0bd-40cb-83b7-78f29e8e83c0&response_type=code&scope=ep+openid&redirect_uri=https%3A%2F%2Fuk.staging.epcastingportal.com%2Foauth%2Fep%2Fcallback%3Fsite_id%3D1
  - generic [ref=e30]:
    - paragraph
    - paragraph [ref=e32]: "EP UK Ltd is registered in England and Wales, company no. 08667465. Registered office: 1010 Eskdale Road, Winnersh Triangle, Wokingham, United Kingdom, RG41 5TS."
```