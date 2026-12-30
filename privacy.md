---
title: Privacy policy
permalink: /privacy/
---

# Re:read privacy policy

*Updated 31 December 2026*

Re:read is an iPhone app that brings your Kindle highlights onto your phone and out to your notes app. It is built to keep your reading on your phone. This page says what leaves the phone, where it goes and what you can do about it.

## The short version

- Your highlights, notes, books and Amazon login stay on your iPhone. Re:read has no server that stores them, and we never see them.
- Unless you turn it off, the app sends anonymous usage counts and crash reports. They hold error codes, counts and timings, never your books, highlights, searches or Amazon account.
- A few things go straight from your phone to a service you chose or that the app needs: Amazon, Apple Books, Notion, your AI provider, your CrossPoint server. Each is listed below.
- We don't sell data, show ads or track you across other apps and websites.

## Website analytics

The [Re:read homepage](https://hady.geek.nz/reread/) uses [Amplitude](https://amplitude.com) in the EU to count page views and clicks on the TestFlight invitation. These counts help us see which sites bring readers here and which links they use. A click tells us someone followed the invitation. We can’t tell whether they installed the app.

Each page load gets a new random ID that connects clicks to that view. We don’t store this ID in cookies or browser storage, reuse it on another page load or connect it to your app install. We send the event time, a broad source category such as GitHub, screen width category, browser language and region setting, and which invitation link you used. Your region setting may differ from where you live.

The event contains no full URLs, search text, book titles or IP address. Amplitude receives the connection from your browser and may infer a location from its network address. This analytics code runs only on the homepage. It stays off when your browser sends Global Privacy Control or Do Not Track. The usage switch inside the iPhone app controls only the app.

## What stays on your iPhone

- **Highlights, notes and books.** The app fetches them from Amazon on your phone and stores them in its own database on your phone. No Re:read server receives them.
- **Your Amazon sign-in.** You sign in on Amazon's own page, inside the app. Re:read never sees your password. The sign-in session is kept in your iPhone's Keychain, on this device only.
- **Your keys and tokens.** AI keys, Notion's access tokens and CrossPoint credentials are kept in the Keychain, on this device only.
- **Your settings and chats.** AI chats are stored on your phone.

## Usage counts and crash reports

Settings → General → **Share usage and crash reports** is on by default and is one switch for both services below. When you turn it off, nothing more is sent, and the crash-report service is closed.

**Usage counts: Amplitude.** [Amplitude](https://amplitude.com) is an analytics service; our project is in its EU data centre. Each event says something happened (a sync finished, a book was sent to Notion, the paywall opened) with fixed words and numbers: whether it worked or the error code, how many books or highlights, how long it took. Every event also carries: your Kindle store's region, which sources and destinations are connected, a size band for your library (for example "50 to 199 books"), whether you have unlocked the app, which AI providers have a key, roughly how long ago you installed, whether the app is a test, TestFlight or App Store build, and the app version, iOS version, device model, language and country setting that Amplitude adds. The app tells Amplitude not to send your IP address, mobile carrier or Apple's device identifiers, and sends only these events: Amplitude records nothing on its own (no screens, taps, sessions or network requests). Amplitude may infer an approximate location from the connection the events arrive on. When you share a book or highlight, the app also records which app took it (for example Apple Notes or Obsidian) from a fixed list; anything not on the list is recorded as "other".

**Crash reports: Sentry, and Apple.** [Sentry](https://sentry.io) receives a report when the app crashes, freezes, or meets an Amazon, CrossPoint, Notion or AI response it can't read. A report holds the technical stack of the crash, device and iOS details, the app version, and fixed words saying which area and error code. Our Sentry project is in Sentry's EU region. We configured the app so that Sentry gets no screenshots, no record of what you tapped or which network requests were made, and no message or error text that could contain your content. Sentry may infer an approximate location (city level) from the connection it arrives on. If you also share crash data with app developers in iOS, or you use TestFlight, Apple sends us crash reports too; that depends on your iPhone's settings, not ours.

**What is never in them:** book titles, authors, highlight or note text, Amazon identifiers for books, searches, AI questions or answers, server addresses, user names, cookies, passwords or keys.

**The install ID.** The app makes a random identifier the first time it opens. It is not derived from your Amazon, Notion, CrossPoint or Apple account. Amplitude receives it as the user and device identifier, and Sentry as the only user detail, so a crash can be matched to a report you send. Settings → About & privacy shows it. It is kept until you delete the app or erase its data. If you tell us your install ID, we can delete what was sent under it.

## Book details from Apple Books

To fill in covers, descriptions and ratings, the app asks Apple Books' public search with each book's **title and author** and your Kindle store's country. It is on by default, needs no account, and Apple receives those searches (under [Apple's own privacy policy](https://www.apple.com/legal/privacy/)). Turn it off in Settings → Metadata providers; the app then sends no titles or authors for this. Covers are loaded from Amazon's and Apple's image servers by address; your Amazon login is not sent with them.

## Sending to your notes apps

- **Notion.** When you connect Notion, you sign in on Notion's page. The app then sends highlights straight from your phone to Notion's servers, using the access token it keeps in your Keychain. What Notion does with it is covered by Notion's privacy policy.
- **The sign-in helper.** Notion's sign-in needs a secret that an app can't safely carry, so a small service of ours (a Cloudflare Worker) handles the sign-in steps only: it passes Notion's sign-in code and tokens between Notion and your phone. It stores nothing (no database, no accounts, no tokens) and never receives your highlights. It writes a log line for each request holding only the kind of request, the provider, the result and the time. Cloudflare, which runs it, necessarily sees the network address of each request to deliver it.
- **Obsidian.** Re:read writes notes as files to a folder you choose on your phone or in iCloud Drive. Nothing is sent to us.
- **Share sheet, copy.** When you share or copy highlights, they go where you send them, under that app's rules.

## AI chat (optional)

AI chat works only if you add your own key from Anthropic (Claude) or Google (Gemini). When you chat, the app sends your question and the highlights and notes it needs to answer (from one book, or searched across your library) **from your phone straight to that provider**, using your key. No Re:read server is involved and we don't see your chats. What the provider does with it is covered by their terms.

- **Google's free tier:** with a free Gemini key, Google's terms let it use what you send to improve its products, and people may read it. Paid keys aren't used that way. If that isn't what you want, use a paid key or don't use Gemini.
- Without a key, nothing is sent for AI.
- To stop, remove the key in Settings → AI chat.

## CrossPoint Sync (optional)

If you add CrossPoint as a source, the app talks to the CrossPoint server you enter (CrossPoint's hosted service or your own) and keeps its address and your credentials in the Keychain. Highlights come from that server to your phone. Usage counts record only whether it was the hosted or a self-hosted server, never the address.

## TestFlight

If you test through TestFlight, Apple collects your feedback and crash data and shares it with us (your email if you choose to include it, screenshots and comments you send, device details). Apple's terms for TestFlight apply.

## Purchases

Purchases go through Apple's App Store. We see that the app is unlocked, not your payment details or Apple account.

## Your choices and deleting data

- **Stop usage counts and crash reports:** Settings → General → Share usage and crash reports.
- **Remove your Amazon sign-in:** Settings → Sources → Kindle → Forget login. Your highlights stay on the phone.
- **Remove AI keys and disconnect destinations:** in their screens in Settings.
- **Delete everything on your phone:** delete the app, which removes the library, chats and settings. iOS can keep Keychain items (sign-ins, keys, tokens) after an app is deleted, so use Forget login and remove your keys and connections first if you want them gone. Notes already sent to Notion or written to Obsidian stay there; delete them in those apps.
- **Delete what was sent to our analytics and crash services:** write to us with your install ID (Settings → About & privacy) and we'll delete it.
- **Revoke access from the other side:** you can remove Re:read's access from Notion's settings and revoke an API key at your AI provider.

## Children

Re:read is not directed at children under 13, and we don't knowingly collect their data. The app collects no names, emails or accounts at all.

## Where data is kept

Usage counts (Amplitude) and crash reports (Sentry) are processed in the EU. Other services you connect (Apple, Notion, Anthropic, Google, Amazon) work where they work.

## Changes to this policy

If what the app sends changes, we'll update this page and its effective date, and for a material change tell you in the app or its release notes before it takes effect. Older versions stay available on request.

## Contact

Email <hadyos@gmail.com>, or raise an issue at <https://github.com/hadynz/reread/issues>. In the app: Settings → Feedback.
