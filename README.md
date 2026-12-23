<div align="center">

# WhatsApp Baileys

<img src="https://e.top4top.io/p_38721hu6c1.jpg" alt="WhatsApp Baileys" width="250" />

**`@whiskeysockets/xbaileys`** — a custom WhatsApp Web API library built on top of Baileys, enhanced and modernized with a built-in MessageBuilder.

<p>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-success?style=flat-square&labelColor=0B1120" alt="license" /></a>
  <img src="https://img.shields.io/badge/Node.js-%3E%3D20-339933?style=flat-square&labelColor=0B1120&logo=node.js&logoColor=white" alt="Node.js" />
  <img src="https://img.shields.io/badge/Module-ESM-F7DF1E?style=flat-square&labelColor=0B1120&logo=javascript&logoColor=black" alt="ESM" />
  <img src="https://img.shields.io/badge/MessageBuilder-v4.7-25D366?style=flat-square&labelColor=0B1120" alt="Message Builder" />
  <a href="https://github.com/xvnsync/xbaileys/stargazers"><img src="https://img.shields.io/github/stars/xvnsync/xbaileys?style=flat-square&color=25D366&labelColor=0B1120&label=Stars&logo=github&logoColor=25D366" alt="Stars" /></a>
</p>

</div>

---

> [!IMPORTANT]
> **`xvnsync/xbaileys`** is an unofficial WhatsApp Web API library. It is not affiliated with, authorized, maintained, sponsored, or endorsed by WhatsApp or Meta.
>
> Please use this project responsibly and ensure compliance with WhatsApp's Terms of Service and all applicable laws.

---

## Table of Contents

- [About](#about)
- [Installation](#installation)
- [Quick Start](#quick-start)
- [Creator](#creator)
- [Contributor](#contributor)
- [Connect](#connect)
- [Credits](#credits)
- [License](#license)

---

## About

**WhatsApp Baileys** (`@xvnsync/xbaileys`) is a custom WhatsApp Web API library built on top of the Baileys ecosystem — enhanced, modernized, and equipped with a built-in **MessageBuilder**. It talks directly to WhatsApp Web over WebSocket, so there is no browser, no Selenium, and no Puppeteer to babysit.

It is made for building WhatsApp bots and automation tools that need more than plain text: interactive buttons, carousels, rich AI-style messages, newsletters, communities, and business features, all from a clean ESM codebase with full TypeScript declarations.

---

## Installation

```bash
npm install @whiskeysockets/xbaileys
```

Add it to your `package.json`:

```json
{
  "dependencies": {
    "@whiskeysockets/baileys": "github:xvnsync/xbaileys"
  }
}
```

> Requires **Node.js 20 or newer**.

---

## Quick Start

```javascript
import makeWASocket, {
    useMultiFileAuthState,
    DisconnectReason
} from "@whiskeysockets/xbaileys";

const { state, saveCreds } = await useMultiFileAuthState("session");

const sock = makeWASocket({
    auth: state
});

if (!sock.authState.creds.registered) {
    const phoneNumber = "6281234567890";
    const code = await sock.requestPairingCode(phoneNumber);
    console.log("Pairing code:", code);
}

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

## Contributor

<div align="center">

<table>
<tr>
    <td align="center">
      <a href="https://github.com/XazepysK">
        <img src="https://github.com/XazepysK.png" width="80px;" style="border-radius:50%;" alt="Yuukey"/>
        <br /><sub><b>Yuukey</b></sub>
      </a>
    </td>
    <td align="center">
      <a href="https://github.com/rexxzyid">
        <img src="https://github.com/rexxzyid.png" width="80px;" style="border-radius:50%;" alt="rexxzyid"/>
        <br /><sub><b>rexxzyid</b></sub>
      </a>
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

## Credits

**WhatsApp Baileys** (`xvnsync/xbaileys`) is a refork / remod of **Elaina Baileys**, originally developed by [rexxzyid](https://github.com/rexxzyid).

I took the original project as the foundation and developed it further to fit my own needs — refining the codebase, adjusting features, and maintaining it under my own direction as a personal fork. The goal is to keep a version that stays practical for building WhatsApp bots and automation, while continuing to improve it over time.

This project would not exist without the work of the original author and everyone who contributed to Elaina Baileys. Full credit and respect go to them.

**Original project:**

- GitHub: [rexxzyid/elaina-baileys](https://github.com/rexxzyid/elaina-baileys)
- npm: [@rexxhayanasidev/elaina-baileys](https://www.npmjs.com/package/@rexxhayanasidev/elaina-baileys)

If you are looking for the original, unmodified version, please visit the links above.

---

## License

Released under the [MIT License](LICENSE). Use it responsibly, keep the credit, and respect WhatsApp's Terms of Service.

---

<div align="center">

<sub>Maintained by <a href="https://github.com/xvnsync">XvnSynC</a> · Investigated carefully. Tested honestly. Shared openly.</sub>


</div>
