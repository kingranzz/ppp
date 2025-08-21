exports.default = {
   names: ['Info'],
   tags: ['script'],
   command: ['script', 'sc', 'repo', 'repositori'],
   start: (m, {
      conn
   }) => {
      const script = 'Script Di Video Terbaru \n\nhttps://www.youtube.com/@Ayamenew'
      conn.adReply(m.chat, script, cover, m)
   }
};