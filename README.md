<div align="center">

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:0B1120,50:128C7E,100:25D366&height=180&section=header&text=WHATSAPP%20BAILEYS&fontSize=52&fontColor=FFFFFF&fontAlignY=38&desc=%40xvnsync%2Fxbaileys%20%C2%B7%20Custom%20WhatsApp%20Web%20API%20Library&descSize=15&descAlignY=58" width="100%" alt="WhatsApp Baileys" />

<a href="https://github.com/xvnsync/xbaileys">
  <img src="https://readme-typing-svg.demolab.com?font=Fira+Code&weight=600&size=19&duration=3200&pause=900&color=25D366&center=true&vCenter=true&width=640&lines=WhatsApp+Web+API%2C+without+the+browser;Built-in+MessageBuilder+for+rich+messages;Modern+ESM+%C2%B7+Node.js+20%2B" alt="Typing SVG" />
</a>

<br/>

<p>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-success?style=flat-square&labelColor=0B1120" alt="license" /></a>
  <img src="https://img.shields.io/badge/Node.js-%3E%3D20-339933?style=flat-square&labelColor=0B1120&logo=node.js&logoColor=white" alt="Node.js" />
  <img src="https://img.shields.io/badge/Module-ESM-F7DF1E?style=flat-square&labelColor=0B1120&logo=javascript&logoColor=black" alt="ESM" />
  <img src="https://img.shields.io/badge/MessageBuilder-v4.7-25D366?style=flat-square&labelColor=0B1120" alt="Message Builder" />
  <a href="https://github.com/xvnsync/xbaileys/stargazers"><img src="https://img.shields.io/github/stars/xvnsync/xbaileys?style=flat-square&color=25D366&labelColor=0B1120&label=Stars&logo=github&logoColor=25D366" alt="Stars" /></a>
</p>

<p>
  <a href="https://whatsapp.com/channel/0029VbEGQYwFMqrOXqPPdz3W">
    <img src="https://img.shields.io/badge/Join-WhatsApp%20Channel-25D366?style=for-the-badge&logo=whatsapp&logoColor=white" alt="WhatsApp Channel" />
  </a>
</p>

</div>

---

> [!IMPORTANT]
> **`xvnsync/xbaileys`** is an unofficial WhatsApp Web API library. It is not affiliated with, authorized, maintained, sponsored, or endorsed by WhatsApp or Meta.
>
> Please use this project responsibly and ensure compliance with WhatsApp's Terms of Service and all applicable laws.

---

## About

**WhatsApp Baileys** (`@xvnsync/xbaileys`) is a custom WhatsApp Web API library built on top of the Baileys ecosystem — enhanced, modernized, and equipped with a built-in **MessageBuilder**. It talks directly to WhatsApp Web over WebSocket, so there is no browser, no Selenium, and no Puppeteer to babysit.

It is made for building WhatsApp bots and automation tools that need more than plain text: interactive buttons, carousels, rich AI-style messages, newsletters, communities, and business features, all from a clean ESM codebase with full TypeScript declarations.

---

## Highlights

| Feature | Description |
| --- | --- |
| **No browser required** | Direct WebSocket connection to WhatsApp Web, lightweight and fast |
| **MessageBuilder** | Build buttons, button v2, carousels, and AI rich messages with a fluent API |
| **Pairing code & QR** | Connect with a pairing code or QR, with multi-file auth state |
| **Groups & communities** | Create, manage, and moderate groups and communities |
| **Newsletter & business** | Newsletter channels, catalogs, and business profile support |
| **Media handling** | Send and download images, video, audio, documents, and stickers |
| **VoIP module** | Optional voice-call support through the `./voip` export |
| **TypeScript ready** | Complete `.d.ts` declarations for every public export |

---

## Installation

```bash
npm install github:xvnsync/xbaileys
```

> Requires **Node.js 20 or newer**. This package is ESM-only, so use `import`, not `require`.

---

## Quick Start

```javascript
import makeWASocket, {
    useMultiFileAuthState,
    DisconnectReason
} from "@xvnsync/xbaileys";

const { state, saveCreds } = await useMultiFileAuthState("session");

const sock = makeWASocket({
    auth: state,
    printQRInTerminal: true
});

sock.ev.on("creds.update", saveCreds);

sock.ev.on("connection.update", ({ connection, lastDisconnect }) => {
    if (connection === "open") {
        console.log("Connected to WhatsApp");
    }
    if (connection === "close") {
        const shouldReconnect =
            lastDisconnect?.error?.output?.statusCode !== DisconnectReason.loggedOut;
        console.log("Connection closed, reconnect:", shouldReconnect);
    }
});

sock.ev.on("messages.upsert", async ({ messages }) => {
    const msg = messages[0];
    if (!msg.message || msg.key.fromMe) return;

    const text =
        msg.message.conversation ||
        msg.message.extendedTextMessage?.text ||
        "";

    if (text === "!ping") {
        await sock.sendMessage(msg.key.remoteJid, { text: "Pong!" });
    }
});
```

---

## MessageBuilder

Rich and interactive messages are first-class citizens. The built-in builders are exported directly from the package:

```javascript
import { Button, Carousel, AIRich, MessageBuilder } from "@xvnsync/xbaileys";
```

- **Button / ButtonV2** — interactive reply and CTA buttons
- **Carousel** — swipeable card messages with media and actions
- **AIRich** — AI-style rich responses with structured content
- **Toolkit** — helpers for composing complex message payloads

---

## Project Structure

```text
xbaileys/
├── WAProto/          WhatsApp protocol definitions
├── src/
│   ├── Socket/       WebSocket connection and socket features
│   ├── MessageBuilder/  Buttons, carousels, AI rich messages
│   ├── Signal/       Signal protocol and session handling
│   ├── Store/        In-memory chat, contact, and message store
│   ├── Types/        Public TypeScript types
│   ├── Voip/         Optional voice-call module
│   └── index.js      Main entry point
├── LICENSE
└── package.json
```

---

## Creator

<div align="center">

<table>
<tr>
<td align="center">
<a href="https://github.com/xvnsync">
<img src="https://github.com/xvnsync.png" width="90" height="90" alt="Melvin D Zephyrine" />
<br/>
<b>Melvin D Zephyrine</b>
</a>
<br/>
<sub>@xvnsync · Founder · Lead Developer</sub>
</td>
</tr>
</table>

</div>

---

## Connect

- **Telegram:** [t.me/luyatiem](https://t.me/luyatiem)
- **Telegram Channel:** [t.me/aboutvin7x](https://t.me/aboutvin7x)
- **WhatsApp Channel:** [whatsapp.com/channel/0029VbEGQYwFMqrOXqPPdz3W](https://whatsapp.com/channel/0029VbEGQYwFMqrOXqPPdz3W)

---

## License

Released under the [MIT License](LICENSE). Use it responsibly, keep the credit, and respect WhatsApp's Terms of Service.

---

<div align="center">

<sub>Maintained by <a href="https://github.com/xvnsync">XvnSynC</a> · Investigated carefully. Tested honestly. Shared openly.</sub>

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:25D366,50:128C7E,100:0B1120&height=90&section=footer" width="100%" alt="Footer" />

</div>
