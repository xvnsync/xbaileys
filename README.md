<p align="center">
  <img src="https://github.com/xvnsync.png" width="140" style="border-radius:50%;" alt="xBaileys" />
</p>

<h1 align="center">xBaileys</h1>

<p align="center">
  A personal, independently maintained fork of <a href="https://github.com/rexxzyid/elaina-baileys">elaina-baileys</a> — a WhatsApp Web (multi-device) library over a raw WebSocket. No Selenium, no Puppeteer, no browser required.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Node.js-%3E%3D20-339933?logo=node.js&logoColor=white" alt="Node.js" />
  <img src="https://img.shields.io/badge/module-ESM-informational" />
  <img src="https://img.shields.io/badge/multi--device-supported-success" />
  <img src="https://img.shields.io/badge/version-0.0.1-blue" />
</p>

> [!NOTE]
> `@whiskeysockets/baileys` is an unofficial WhatsApp Web API library. It is not affiliated with, authorized, maintained, sponsored, or endorsed by WhatsApp or Meta.
>
> Use it responsibly and in compliance with the WhatsApp Terms of Service and applicable laws.

---

## Table of Contents

- [About](#about)
- [Requirements](#requirements)
- [Installation](#installation)
- [Quick Start](#quick-start)
  - [With QR Code](#with-qr-code)
  - [With Pairing Code](#with-pairing-code)
- [Sending Messages](#sending-messages)
  - [Generic `sendMessage`](#generic-sendmessage)
  - [Text, Media, Location, Contacts](#text-media-location-contacts)
  - [Polls](#polls)
  - [`ptcp` — No Self-Sync](#ptcp--no-self-sync)
  - [Audio Sticker (`sendStcAudioMessage`)](#audio-sticker-sendstcaudiomessage)
  - [Split Payment](#split-payment)
- [Group Theme](#group-theme-setthemegroup)
- [MessageBuilder (Interactive Messages)](#messagebuilder-interactive-messages)
  - [Buttons](#buttons)
  - [Carousel](#carousel)
  - [AIRich / HTML Responses](#airich--html-responses)
- [Groups](#groups)
- [Communities](#communities)
- [Newsletter / Channel](#newsletter--channel)
  - [Following & Creating](#following--creating)
  - [Channel Status](#channel-status)
- [Calls](#calls)
- [Account, Profile & Privacy](#account-profile--privacy)
- [Business / Catalog](#business--catalog)
- [Events](#events)
- [Configuration Reference](#configuration-reference)
- [Credits](#credits)
- [License](#license)

---

## About

xBaileys started as a personal fork of `elaina-baileys` (itself a fork in the Baileys family tree) with a handful of behavior changes layered on top: a fixed default pairing code, a quieter `ptcp` relay mode, an automatic update-channel follow, and a simplified startup banner. It's kept in sync with upstream `elaina-baileys` on a rolling basis, so protocol-level fixes (proto schema, native-flow/business interactivity, auth/media/ack reliability, VOIP) land here shortly after they land there.

This is a personal project, not a published npm package — it's installed straight from GitHub.

---

## Requirements

- Node.js **>= 20**
- Optional, depending on the features you use:
  - `sharp` or `jimp` — image processing (stickers, thumbnails)
  - `link-preview-js` — link previews inside text messages
  - `fluent-ffmpeg` — media transcoding (audio stickers, video thumbnails)

---

## Installation

```bash
npm install github:xvnsync/xbaileys
```

or in `package.json`:

```json
{
  "dependencies": {
    "@whiskeysockets/baileys": "github:xvnsync/xbaileys"
  }
}
```

---

## Quick Start

### With QR Code

```javascript
import makeWASocket, { useMultiFileAuthState } from '@whiskeysockets/baileys';

const { state, saveCreds } = await useMultiFileAuthState('auth_info');

const sock = makeWASocket({
    auth: state,
    printQRInTerminal: true
});

sock.ev.on('creds.update', saveCreds);
```

### With Pairing Code

By default, `requestPairingCode` always returns **`XVINSYNC`** instead of a random 8-character code. Pass your own 8-character code as the second argument if you need a different one.

```javascript
import makeWASocket, { useMultiFileAuthState } from '@whiskeysockets/baileys';

const { state, saveCreds } = await useMultiFileAuthState('auth_info');

const sock = makeWASocket({
    auth: state,
    printQRInTerminal: false
});

sock.ev.on('creds.update', saveCreds);

if (!sock.authState.creds.registered) {
    const phoneNumber = '6281234567890';

    const code = await sock.requestPairingCode(phoneNumber);
    console.log('Pairing code:', code); // -> "XVINSYNC"

    // or bring your own 8-char code
    // const code = await sock.requestPairingCode(phoneNumber, 'MYCODE01');
}
```

---

## Sending Messages

### Generic `sendMessage`

```javascript
await sock.sendMessage(jid, { text: 'Hello from xBaileys!' });

// reply to a message
await sock.sendMessage(jid, { text: 'Noted!' }, { quoted: msg });

// raw relay — lower level than sendMessage, no content prep step
await sock.relayMessage(jid, { conversation: 'raw relay' }, { messageId: sock.generateMessageTag() });
```

### Text, Media, Location, Contacts

`sendMessage`'s second argument accepts any of these content shapes:

```javascript
// image / video / document / audio, with a caption
await sock.sendMessage(jid, {
    image: { url: './photo.jpg' },
    caption: 'Check this out'
});

// mention someone inside a text message
await sock.sendMessage(jid, {
    text: 'Hi @6281234567890',
    mentions: ['6281234567890@s.whatsapp.net']
});

// location
await sock.sendMessage(jid, {
    location: { degreesLatitude: -6.2088, degreesLongitude: 106.8456 }
});

// contact card
await sock.sendMessage(jid, {
    contacts: {
        displayName: 'John Doe',
        contacts: [{ displayName: 'John Doe', vcard: 'BEGIN:VCARD\nVERSION:3.0\nN:Doe;John\nFN:John Doe\nTEL;type=CELL:+6281234567890\nEND:VCARD' }]
    }
});
```

### Polls

```javascript
await sock.sendMessage(jid, {
    poll: {
        name: 'Mau lanjut pakai xBaileys?',
        values: ['Ya', 'Tentu', 'Pasti'],
        selectableCount: 1
    }
});
```

### `ptcp` — No Self-Sync

`ptcp` is a custom flag layered on top of `relayMessage` / `sendMessage`. When set to `true`, the message is sent to the target **without syncing a copy to your own other linked devices** — handy for bots that don't want every outgoing message echoed back across every device session.

```javascript
await sock.sendMessage(jid, { text: 'Only this device sees this being sent' }, {
    ptcp: true
});

// also works on the lower-level relayMessage directly
await sock.relayMessage(jid, { conversation: 'raw relay, no self-sync' }, {
    messageId: sock.generateMessageTag(),
    ptcp: true
});
```

### Audio Sticker (`sendStcAudioMessage`)

Builds a sticker with an embedded voice/audio track — the recipient sees a sticker, but opening it plays the attached audio. Pass one visual source (`sticker` / `image` / `video`) plus an audio source (`audio` or a quoted audio/video message); images and videos are converted to webp the same way a normal sticker is.

```javascript
await sock.sendStcAudioMessage(jid, {
    image: { url: './sticker-face.png' },
    audio: { url: './voice-note.ogg' }
});

// from a quoted audio/video message instead of a file
await sock.sendStcAudioMessage(jid, {
    image: { url: './sticker-face.png' },
    quoted: quotedAudioMsg
});
```

### Split Payment

Splits a total amount across a list of participants as a native WhatsApp split-the-bill message.

```javascript
await sock.sendMessage(jid, {
    splitPayment: {
        splitId: 'split-' + Date.now(),
        total: 150000,
        currency: 'IDR',
        description: 'Dinner split',
        requesterJid: sock.user.id,
        participants: [
            { jid: '6281234567890@s.whatsapp.net', amount: 50000 },
            { jid: '6289876543210@s.whatsapp.net', amount: 50000 },
            { jid: '6281111111111@s.whatsapp.net', amount: 50000 }
        ]
    }
});
```

Reading an incoming split payment:

```javascript
import { readSplitPayment } from '@whiskeysockets/baileys';

sock.ev.on('messages.upsert', ({ messages }) => {
    for (const msg of messages) {
        const split = readSplitPayment(msg);
        if (split) console.log(split);
    }
});
```

---

## Group Theme (`setThemeGroup`)

Changes a **group**'s chat theme — wallpaper, bubble color scheme, a named preset, a solid background color, or a reset back to default. `jid` must be a group JID.

`content` accepts one of:
- `{ theme: 'royal-blue' }` — a named theme preset
- `{ bubble: 'pink-tonal' }` — only the bubble color scheme, independent of wallpaper
- `{ theme: 'wallpaper_bloom' }` — one of WhatsApp's own built-in stock wallpapers
- `{ animatedWallpaper: 'aurora' }` — `'gradient'`, `'iridescent'`, `'aurora'`, or `'lava-lamp'`
- `{ theme: { url: './wallpaper.jpg' } }` or `{ theme: <Buffer> }` — a custom wallpaper image
- `{ color: '#1e90ff' }` — a solid background color instead of an image
- `{ dimLevel: 0.2 }` — combine with a wallpaper/stockWallpaper/animatedWallpaper to dim it
- `{ reset: true }` — resets the group back to the default theme

```javascript
await sock.setThemeGroup(groupJid, { theme: 'royal-blue' });

await sock.setThemeGroup(groupJid, {
    theme: { url: 'https://example.com/wallpaper.jpg' },
    bubble: 'pink-tonal'
});

await sock.setThemeGroup(groupJid, { animatedWallpaper: 'aurora', dimLevel: 0.2 });
await sock.setThemeGroup(groupJid, { reset: true });
```

---

## MessageBuilder (Interactive Messages)

xBaileys ships with `MessageBuilder` built in — no separate package to install.

```javascript
import { MB } from '@whiskeysockets/baileys';
// or: import { Button, ButtonV2, Carousel, AIRich, Toolkit } from '@whiskeysockets/baileys';
```

### Buttons

```javascript
const button = new MB.Button(sock)
    .setBody('Pilih salah satu menu di bawah ini')
    .setFooter('Powered by xBaileys')
    .addReply('Menu 1', 'menu-1')
    .addReply('Menu 2', 'menu-2')
    .addUrl('Visit Website', 'https://xvnsync.dev');

await button.send(jid);
```

### Carousel

```javascript
const carousel = new MB.Carousel(sock)
    .setBody('Browse our picks')
    .addCard({
        image: { url: './card-1.jpg' },
        title: 'Card One',
        buttons: [{ type: 'reply', text: 'Pick this', id: 'card-1' }]
    })
    .addCard({
        image: { url: './card-2.jpg' },
        title: 'Card Two',
        buttons: [{ type: 'reply', text: 'Pick this', id: 'card-2' }]
    });

await carousel.send(jid);
```

### AIRich / HTML Responses

`AIRich` builds a rich, chat-style card response (text, code blocks, tables, suggested replies). It also supports in-place edits of a message that was sent through it.

```javascript
const rich = new MB.AIRich(sock)
    .setTitle('XvnSync')
    .setFooter('Dibuat dengan AIRich')
    .addText('Halo! Ini respons rich.')
    .addCode('javascript', "console.log('hi')")
    .addTable([
        ['Fitur', 'Status'],
        ['Button', 'Tersedia'],
        ['Carousel', 'Tersedia']
    ])
    .addSuggest(['List Menu', 'Help', 'About']);

const sent = await rich.send(jid);

// edit the same message in place later
await rich.addText('Updated!').sendEdit(jid, sent.key.id);
```

`Toolkit` exposes smaller helpers used alongside the builders (e.g. `Toolkit.getMp4Preview` for a video thumbnail frame, when `fluent-ffmpeg` is installed).

---

## Groups

```javascript
const group = await sock.groupCreate('My Group', ['628xxx@s.whatsapp.net']);

await sock.groupUpdateSubject(group.id, 'New Group Name');
await sock.groupUpdateDescription(group.id, 'Group description here');
await sock.groupParticipantsUpdate(group.id, ['628xxx@s.whatsapp.net'], 'add'); // add | remove | promote | demote
await sock.groupSettingUpdate(group.id, 'announcement'); // only admins can send
await sock.groupToggleEphemeral(group.id, 7 * 24 * 60 * 60); // disappearing messages

const metadata = await sock.groupMetadata(group.id);
const { code } = await sock.groupInviteCode(group.id);
await sock.groupLeave(group.id);
```

## Communities

Communities mirror the group API under a `community*` prefix:

```javascript
const community = await sock.communityCreate('My Community', 'A community of groups');

await sock.communityLinkGroup(community.id, group.id);
await sock.communityParticipantsUpdate(community.id, ['628xxx@s.whatsapp.net'], 'add');

const linkedGroups = await sock.communityFetchLinkedGroups(community.id);
```

---

## Newsletter / Channel

### Following & Creating

xBaileys automatically follows the maintainer's own update channel ~30 seconds after connecting (see [Configuration Reference](#configuration-reference) to disable it).

```javascript
await sock.newsletterFollow(channelJid);
await sock.newsletterUnfollow(channelJid);

const channel = await sock.newsletterCreate('My Channel', 'Channel description');
await sock.newsletterUpdateName(channel.id, 'New Channel Name');
await sock.newsletterUpdateDescription(channel.id, 'New description');

const metadata = await sock.newsletterMetadata(channelJid);
```

### Channel Status

```javascript
const status = await sock.sendNewsletterStatus(channelJid, { text: 'Hello from the channel!' });
console.log('server id:', status.newsletterStatusServerId);

// media status
await sock.sendNewsletterStatus(channelJid, { image: { url: './photo.jpg' }, caption: 'New update' });

await sock.sendNewsletterStatusReaction(channelJid, status.newsletterStatusServerId, '❤️');
await sock.revokeNewsletterStatus(channelJid, status.key.id);

const statuses = await sock.getNewsletterStatuses(channelJid, { count: 20 });
const updates = await sock.getNewsletterStatusUpdates(channelJid, { count: 20 });
```

---

## Calls

Incoming calls are surfaced through the `call` event. xBaileys already auto-handles missed/group-call timeout bookkeeping internally — your handler just decides what to *do* with a live call.

```javascript
sock.ev.on('call', async ([call]) => {
    // call: { chatId, from, callerPn, id, date, offline, isGroup, isVideo, status }
    console.log('Incoming call from', call.from, 'status:', call.status);

    if (call.status === 'offer') {
        await sock.rejectCall(call.id, call.from);
    }
});
```

---

## Account, Profile & Privacy

A large surface of account/profile/privacy helpers lives on the socket directly:

```javascript
await sock.updateProfileName('New Name');
await sock.updateProfileStatus('busy building bots');
await sock.updateProfilePicture(jid, { url: './avatar.jpg' });
await sock.removeProfilePicture(jid);

const [status] = await sock.fetchStatus(jid);
await sock.presenceSubscribe(jid);
await sock.sendPresenceUpdate('available', jid);

const available = await sock.checkUsernameAvailability('myusername');
await sock.setUsername('myusername');

await sock.updateBlockStatus(jid, 'block'); // or 'unblock'
await sock.updateLastSeenPrivacy('contacts');
await sock.updateOnlinePrivacy('all');
await sock.updateProfilePicturePrivacy('contacts');

const health = await sock.checkAccountHealth(jid);
```

---

## Business / Catalog

```javascript
const catalog = await sock.getCatalog({ jid: businessJid });
const collections = await sock.getCollections({ jid: businessJid });

await sock.productCreate({
    name: 'My Product',
    retailerId: 'sku-001',
    price: 100000,
    currency: 'IDR',
    images: [{ url: './product.jpg' }]
});

await sock.updateBusinessProfile({ description: 'We sell cool things' });
```

---

## Events

Everything flows through `sock.ev`, the same `EventEmitter`-style bus as upstream Baileys:

```javascript
sock.ev.on('connection.update', (update) => {
    const { connection, lastDisconnect } = update;
    console.log('connection:', connection);
});

sock.ev.on('creds.update', saveCreds);

sock.ev.on('messages.upsert', ({ messages, type }) => {
    for (const msg of messages) {
        console.log(msg.key.remoteJid, msg.message);
    }
});

sock.ev.on('messages.update', (updates) => { /* edits, revokes, status */ });
sock.ev.on('groups.update', (updates) => { /* ... */ });
sock.ev.on('call', ([call]) => { /* ... */ });
```

---

## Configuration Reference

Options passed to `makeWASocket(config)` on top of the standard Baileys config:

| Option | Type | Default | Description |
| --- | --- | --- | --- |
| `autoFollow` | `boolean` | `true` | Automatically follow the maintainer's update channel ~30s after connecting. Set `false` to disable. |

```javascript
const sock = makeWASocket({
    auth: state,
    autoFollow: false // disable the automatic channel follow
});
```

Pairing code defaults to the fixed string `XVINSYNC` unless you pass your own 8-character code to `requestPairingCode(phoneNumber, customPairingCode)`.

---

## Credits

Built on top of [elaina-baileys](https://github.com/rexxzyid/elaina-baileys) by **RexxHayanasi**, which itself builds on the [Baileys](https://github.com/WhiskeySockets/Baileys) / [WhiskeySockets](https://github.com/WhiskeySockets) lineage.

<p align="center">
  <a href="https://t.me/aboutvin7x">
    <img src="https://img.shields.io/badge/Telegram-Updates-2CA5E0?style=flat-square&logo=telegram&logoColor=white" alt="Telegram Channel"/>
  </a>
</p>

---

## License

MIT — see [LICENSE](./LICENSE).
