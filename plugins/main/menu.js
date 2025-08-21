exports.default = {
   names: ['Main Menu'],
   tags: ['menu'],
   command: ['menu', 'help', 'allmenu', 'command', 'm', 'all', 'meni'],
   start: async (m, {
      conn,
      text,
      prefix,
      command,
      Format
   }) => {
      const garis = '' //*────────────*'
      const side = '' //'*┆*'
      const top = '' //'┏⭓'
      const bot = '' //'*└*⭓'
      const { Upload, Download } = await Format.statistic();
      const title = `${setting.botName}\n${setting.footer}`;
      const music = setting.music
      const lolim = logo_limit || '*Ⓛ*';
      const loprem = logo_premium || '*Ⓟ*';
      const select = 'SELECT HERE';
      const header_sub = `LIST MENU`;
      const header = ``;
      const middle = ``;
      const pointer = `么`;
      const bottom = `\n`
      const left = `🜲`;
      const right = ``;
      const bigHeader = true;
      const type = db.settings.menu_type; //to change example type .setmenu 1 or .setmenu 2 or .setmenu 3 untuk ganti type menu ketik .setmenu 1 2 atau 3
      const top_1 = { left, right, bigHeader, text, header_sub, select, type, command };
      const sosmed = setting.sosmed.toLowerCase().replace('https://', '')
      const audio = () => conn.sendFile(m.chat, setting.music, '', m, { ptt: true });
      let info = `*🪸 𝘏𝘦𝘭𝘭𝘰 ${side} @${m.sender.split('@')[0]} Sԋιɳσɱιყα,𝘈𝘐 𝘢𝘴𝘴𝘪𝘴𝘵𝘢𝘯𝘵 𝘩𝘦𝘳𝘦 𝘵𝘰 𝘩𝘦𝘭𝘱 𝘺𝘰𝘶! 𝘞𝘩𝘢𝘵 𝘤𝘢𝘯 𝘐 𝘢𝘴𝘴𝘪𝘴𝘵 𝘺𝘰𝘶 𝘸𝘪𝘵𝘩 𝘵𝘰𝘥𝘢𝘺? 𝘋𝘰 𝘺𝘰𝘶 𝘩𝘢𝘷𝘦 𝘢𝘯𝘺 𝘲𝘶𝘦𝘴𝘵𝘪𝘰𝘯𝘴 𝘰𝘳 𝘱𝘳𝘰𝘣𝘭𝘦𝘮𝘴 𝘺𝘰𝘶'𝘥 𝘭𝘪𝘬𝘦 𝘵𝘰 𝘥𝘪𝘴𝘤𝘶𝘴𝘴? 𝘐'𝘮 𝘩𝘦𝘳𝘦 𝘵𝘰 𝘩𝘦𝘭𝘱!*\n\n`;
       info += `${side}*Network Bot Usage* :\n${side}Download: ${Download}\n${side}Upload: ${Upload}\n${side}${garis}\n`;
      info += `${side} ${lolim} = Limit \n${side} ${loprem} = Premium\n${bot}${garis}`
      if (type === 1) {
         m.react('🕑');
         const all_menu = await Format.Menu(header, middle, pointer, bottom, prefix, top_1);
         conn.adReply(m.chat, `${info}\n${all_menu}`, cover, m);
         audio();
      } else if (type === 2) {
         m.react('🕑');
         const sub_menu = await Format.Menu(header, middle, pointer, bottom, prefix, top_1);
         conn.adReply(m.chat, `${info}\n${sub_menu}`, cover, m);
         audio();
      } else if (type === 3) {
         m.react('🕑');
         const opts = [{
            title: 'Owner',
            id: '.owner'
         }, {
            title: 'Sewa',            
            id: '.sewa'
         }, {
            title: 'Source Code',
            id: '.sc'
         }]
         const { menu, message } = await Format.Menu(header, middle, pointer, bottom, prefix, top_1, opts);
         if (!text) {           
            conn.sendList(m.chat, info, message, m, {
               isMedia: true,
               media: {
                  image: {
                     url: cover
                  }
               }
            });
         } else if (text || text.toLowerCase() === 'all') {
            //conn.adReply(m.chat, `${info}\n${menu}`, cover, m);
            conn.sendList(m.chat, `${info}\n${menu}`, message, m, {
               isMedia: true,
               media: {
                  image: {
                     url: cover
                  }
               }
            });
           // audio();
         }
      }
   }
}