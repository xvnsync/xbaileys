<div align="center">

# WhatsApp Baileys

<img src="https://e.top4top.io/p_38721hu6c1.jpg" alt="WhatsApp Baileys" width="250" />

<p align="center">
  A personal, independently maintained fork of <a href="https://github.com/rexxzyid/elaina-baileys">elaina-baileys</a> — a WhatsApp Web (multi-device) library over a raw WebSocket. No Selenium, no Puppeteer, no browser required.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Node.js-%3E%3D20-339933?logo=node.js&logoColor=white" alt="Node.js" />
  <img src="https://img.shields.io/badge/multi--device-supported-success" />
  <img src="https://img.shields.io/badge/version-0.0.1-blue" />
</p>

</div>

---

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
- [Credits](#credits)
- [License](#license)

---

## About

**WhatsApp Baileys** (`@xvnsync/xbaileys`) is a custom WhatsApp Web API library built on top of the Baileys ecosystem — enhanced, modernized, and equipped with a built-in **MessageBuilder**. It talks directly to WhatsApp Web over WebSocket, so there is no browser, no Selenium, and no Puppeteer to babysit.

It is made for building WhatsApp bots and automation tools that need more than plain text: interactive buttons, carousels, rich AI-style messages, newsletters, communities, and business features, all from a clean ESM codebase with full TypeScript declarations.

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
const {
    default: makeWASocket,
    useMultiFileAuthState
} = require('@whiskeysockets/baileys');

const { state, saveCreds } = await useMultiFileAuthState('auth_info');

const client = makeWASocket({
    auth: state,
    printQRInTerminal: true
});

client.ev.on('creds.update', saveCreds);
```

### With Pairing Code

```javascript
const {
    default: makeWASocket,
    useMultiFileAuthState
} = require('@whiskeysockets/baileys');

const { state, saveCreds } = await useMultiFileAuthState('auth_info');

const client = makeWASocket({
    auth: state,
    printQRInTerminal: false
});

client.ev.on('creds.update', saveCreds);

if (!client.authState.creds.registered) {

    const phoneNumber = '6281234567890';

    const code = await client.requestPairingCode(phoneNumber);

    console.log('Pairing code:', code);

    // or use custom pair code
    // const code = await client.requestPairingCode(phoneNumber, 'MYCODE01');
}
```

---

## Sending Messages

### Generic `sendMessage`

```javascript
(async () => {
    await client.sendMessage(m.chat, {
        text: 'Hello from xBaileys!'
    });
})();

(async () => {
    // reply to a message
    await client.sendMessage(m.chat, {
        text: 'Noted!'
    }, {
        quoted: m
    });
})();

(async () => {
    // raw relay — lower level than sendMessage, no content prep step
    await client.relayMessage(m.chat, {
        conversation: 'raw relay'
    }, {
        messageId: client.generateMessageTag()
    });
})();
```

### Text, Media, Location, Contacts

`sendMessage`'s second argument accepts any of these content shapes:

```javascript
(async () => {
    // image / video / document / audio, with a caption
    await client.sendMessage(m.chat, {
        image: { url: './photo.jpg' },
        caption: 'Check this out'
    });
})();

(async () => {
    // mention someone inside a text message
    await client.sendMessage(m.chat, {
        text: 'Hi @6281234567890',
        mentions: ['6281234567890@s.whatsapp.net']
    });
})();

(async () => {
    // location
    await client.sendMessage(m.chat, {
        location: { degreesLatitude: -6.2088, degreesLongitude: 106.8456 }
    });
})();

(async () => {
    // contact card
    await client.sendMessage(m.chat, {
        contacts: {
            displayName: 'John Doe',
            contacts: [{
                displayName: 'John Doe',
                vcard: 'BEGIN:VCARD\nVERSION:3.0\nN:Doe;John\nFN:John Doe\nTEL;type=CELL:+6281234567890\nEND:VCARD'
            }]
        }
    });
})();
```

### Polls

```javascript
(async () => {
    await client.sendMessage(m.chat, {
        poll: {
            name: 'Mau lanjut pakai xBaileys?',
            values: ['Ya', 'Tentu', 'Pasti'],
            selectableCount: 1
        }
    });
})();
```

### `ptcp` — No Self-Sync

`ptcp` is a custom flag layered on top of `relayMessage` / `sendMessage`. When set to `true`, the message is sent to the target **without syncing a copy to your own other linked devices** — handy for bots that don't want every outgoing message echoed back across every device session.

```javascript
(async () => {
    await client.sendMessage(m.chat, {
        text: 'XvnSynC'
    }, {
        ptcp: true
    });
})();

(async () => {
    // also works on the lower-level relayMessage directly
    await client.relayMessage(m.chat, {
        conversation: 'XvnSynC'
    }, {
        messageId: client.generateMessageTag(),
        ptcp: true
    });
})();
```

### Audio Sticker (`sendStcAudioMessage`)

Builds a sticker with an embedded voice/audio track — the recipient sees a sticker, but opening it plays the attached audio. Pass one visual source (`sticker` / `image` / `video`) plus an audio source (`audio` or a quoted audio/video message); images and videos are converted to webp the same way a normal sticker is.

```javascript
(async () => {
    await client.sendStcAudioMessage(m.chat, {
        image: { url: './sticker-face.png' },
        audio: { url: './voice-note.ogg' }
    });
})();

(async () => {
    // from a quoted audio/video message instead of a file
    await client.sendStcAudioMessage(m.chat, {
        image: { url: './sticker-face.png' },
        quoted: quotedAudioMsg
    });
})();
```

### Split Payment

Splits a total amount across a list of participants as a native WhatsApp split-the-bill message.

```javascript
(async () => {
    await client.sendMessage(m.chat, {
        splitPayment: {
            splitId: 'split-' + Date.now(),
            total: 150000,
            currency: 'IDR',
            description: 'Dinner split',
            requesterJid: client.user.id,
            participants: [
                { jid: '6281234567890@s.whatsapp.net', amount: 50000 },
                { jid: '6289876543210@s.whatsapp.net', amount: 50000 },
                { jid: '6281111111111@s.whatsapp.net', amount: 50000 }
            ]
        }
    });
})();
```

Reading an incoming split payment:

```javascript
const { readSplitPayment } = require('@whiskeysockets/baileys');

client.ev.on('messages.upsert', ({ messages }) => {

    for (const msg of messages) {

        const split = readSplitPayment(msg);

        if (split) {
            console.log(split);
        }
    }

});
```

---

## Group Theme (`setThemeGroup`)

Changes a **group**'s chat theme — wallpaper, bubble color scheme, a named preset, a solid background color, or a reset back to default. `m.chat` must be a group JID here.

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
(async () => {

    await client.setThemeGroup(m.chat, { theme: 'royal-blue' });

    await client.setThemeGroup(m.chat, {
        theme: { url: 'https://example.com/wallpaper.jpg' },
        bubble: 'pink-tonal'
    });

    await client.setThemeGroup(m.chat, { animatedWallpaper: 'aurora', dimLevel: 0.2 });

    await client.setThemeGroup(m.chat, { reset: true });

})();
```

---

## MessageBuilder (Interactive Messages)

xBaileys ships with `MessageBuilder` built in — no separate package to install.

```javascript
const { MB } = require('@whiskeysockets/baileys');
// or: const { Button, ButtonV2, Carousel, AIRich, Toolkit } = require('@whiskeysockets/baileys');
```

### Buttons

```javascript
(async () => {

    const button = new MB.Button(client)
        .setBody('Pilih salah satu menu di bawah ini')
        .setFooter('Powered by xBaileys')
        .addReply('Menu 1', 'menu-1')
        .addReply('Menu 2', 'menu-2')
        .addUrl('Visit Website', 'https://xvnsync.dev');

    await button.send(m.chat);

})();
```

### Carousel

```javascript
(async () => {

    const carousel = new MB.Carousel(client)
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

    await carousel.send(m.chat);

})();
```

### AIRich / HTML Responses

`AIRich` builds a rich, chat-style card response (text, code blocks, tables, suggested replies). It also supports in-place edits of a message that was sent through it.

```javascript
(async () => {

    const rich = new MB.AIRich(client)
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

    const sent = await rich.send(m.chat);

    // edit the same message in place later
    await rich.addText('Updated!').sendEdit(m.chat, sent.key.id);

})();
```

`Toolkit` exposes smaller helpers used alongside the builders (e.g. `Toolkit.getMp4Preview` for a video thumbnail frame, when `fluent-ffmpeg` is installed).

---

## Groups

```javascript
(async () => {

    const group = await client.groupCreate('My Group', ['628xxx@s.whatsapp.net']);

    await client.groupUpdateSubject(group.id, 'New Group Name');

    await client.groupUpdateDescription(group.id, 'Group description here');

    await client.groupParticipantsUpdate(group.id, ['628xxx@s.whatsapp.net'], 'add'); // add | remove | promote | demote

    await client.groupSettingUpdate(group.id, 'announcement'); // only admins can send

    await client.groupToggleEphemeral(group.id, 7 * 24 * 60 * 60); // disappearing messages

    const metadata = await client.groupMetadata(group.id);

    const { code } = await client.groupInviteCode(group.id);

    await client.groupLeave(group.id);

})();
```

## Communities

Communities mirror the group API under a `community*` prefix:

```javascript
(async () => {

    const community = await client.communityCreate('My Community', 'A community of groups');

    await client.communityLinkGroup(community.id, group.id);

    await client.communityParticipantsUpdate(community.id, ['628xxx@s.whatsapp.net'], 'add');

    const linkedGroups = await client.communityFetchLinkedGroups(community.id);

})();
```

---

## Newsletter / Channel

### Following & Creating

xBaileys automatically follows the maintainer's own update channel ~30 seconds after connecting (see [Configuration Reference](#configuration-reference) to disable it).

```javascript
(async () => {

    const channelJid = '123456789@newsletter';

    await client.newsletterFollow(channelJid);

    await client.newsletterUnfollow(channelJid);

    const channel = await client.newsletterCreate('My Channel', 'Channel description');

    await client.newsletterUpdateName(channel.id, 'New Channel Name');

    await client.newsletterUpdateDescription(channel.id, 'New description');

    const metadata = await client.newsletterMetadata(channelJid);

})();
```

### Channel Status

```javascript
(async () => {

    const channelJid = '123456789@newsletter';

    const status = await client.sendNewsletterStatus(channelJid, { text: 'Hello from the channel!' });

    console.log('server id:', status.newsletterStatusServerId);

    // media status
    await client.sendNewsletterStatus(channelJid, { image: { url: './photo.jpg' }, caption: 'New update' });

    await client.sendNewsletterStatusReaction(channelJid, status.newsletterStatusServerId, '❤️');

    await client.revokeNewsletterStatus(channelJid, status.key.id);

    const statuses = await client.getNewsletterStatuses(channelJid, { count: 20 });

    const updates = await client.getNewsletterStatusUpdates(channelJid, { count: 20 });

})();
```

---

## Calls

Incoming calls are surfaced through the `call` event. xBaileys already auto-handles missed/group-call timeout bookkeeping internally — your handler just decides what to *do* with a live call.

```javascript
client.ev.on('call', async ([call]) => {

    // call: { chatId, from, callerPn, id, date, offline, isGroup, isVideo, status }
    console.log('Incoming call from', call.from, 'status:', call.status);

    if (call.status === 'offer') {
        await client.rejectCall(call.id, call.from);
    }

});
```

---

## Account, Profile & Privacy

A large surface of account/profile/privacy helpers lives on the client directly:

```javascript
(async () => {

    await client.updateProfileName('New Name');

    await client.updateProfileStatus('busy building bots');

    await client.updateProfilePicture(m.chat, { url: './avatar.jpg' });

    await client.removeProfilePicture(m.chat);

    const [status] = await client.fetchStatus(m.chat);

    await client.presenceSubscribe(m.chat);

    await client.sendPresenceUpdate('available', m.chat);

    const available = await client.checkUsernameAvailability('myusername');

    await client.setUsername('myusername');

    await client.updateBlockStatus(m.chat, 'block'); // or 'unblock'

    await client.updateLastSeenPrivacy('contacts');

    await client.updateOnlinePrivacy('all');

    await client.updateProfilePicturePrivacy('contacts');

    const health = await client.checkAccountHealth(m.chat);

})();
```

---

## Business / Catalog

```javascript
(async () => {

    const businessJid = m.chat;

    const catalog = await client.getCatalog({ jid: businessJid });

    const collections = await client.getCollections({ jid: businessJid });

    await client.productCreate({
        name: 'My Product',
        retailerId: 'sku-001',
        price: 100000,
        currency: 'IDR',
        images: [{ url: './product.jpg' }]
    });

    await client.updateBusinessProfile({ description: 'We sell cool things' });

})();
```

---

## Events

Everything flows through `client.ev`, the same `EventEmitter`-style bus as upstream Baileys:

```javascript
client.ev.on('connection.update', (update) => {

    const { connection, lastDisconnect } = update;

    console.log('connection:', connection);

});

client.ev.on('creds.update', saveCreds);

client.ev.on('messages.upsert', ({ messages, type }) => {

    for (const msg of messages) {
        console.log(msg.key.remoteJid, msg.message);
    }

});

client.ev.on('messages.update', (updates) => {
    // edits, revokes, status
});

client.ev.on('groups.update', (updates) => {
    // ...
});

client.ev.on('call', ([call]) => {
    // ...
});
```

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