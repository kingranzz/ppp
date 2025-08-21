exports.default = {
  names: ['Owner'],
  tags: ['info'],
  command: ['owner', 'pemilik', 'creator'],
  start: async (m, { conn }) => {
    let vcard1 = 'BEGIN:VCARD\n' + 'VERSION:3.0\n' + 'FN:Ayame\n' + 'TEL;type=CELL;type=VOICE;waid=6282122906251:+6282122906251\n' + 'END:VCARD';
    let vcard2 = 'BEGIN:VCARD\n' + 'VERSION:3.0\n' + 'FN:Relotaku\n' + 'TEL;type=CELL;type=VOICE;waid=6282261639578:+6282261639578\n' + 'END:VCARD';

    await conn.sendMessage(m.chat, {
      contacts: {
        displayName: 'Owner',
        contacts: [
          { vcard: vcard1 },
          { vcard: vcard2 }
        ]
      }
    }, { quoted: m });
  }
};