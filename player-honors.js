(() => {
  // Các năm cùng danh hiệu và chú thích trong ngoặc thuộc về cùng một mục.
  function splitHonor(text, kind) {
    const value = text
      .replace(/\((Á quân|Hạng Ba) (\d{4}(?:, \d{4})*)\)/g, (_, rank, years) =>
        '· ' + rank + (text.includes('World Cup') ? ' World Cup ' : ' ') + years)
      .replace(/\((Á quân (?:EURO|World Cup) \d{4})\)/g, '· $1')
      .replace(/\(([^()]*?)[·;]\s*(Á quân|Hạng Ba) ([^()]+)\)/g, (_, note, rank, years) =>
        '(' + note.trim() + ') · ' + rank + ' World Cup ' + years.replace(', Hạng Ba ', ' · Hạng Ba World Cup '))
      .replace(/\(([^()]*)\)/g, (_, note) => '(' + note.replace(/\s*[·;]\s*/g, ', ') + ')');
    const lines = value.split(/[·•;\n]+/).map(s => s.trim()).filter(Boolean);
    return lines.flatMap(line => {
      if (kind === 'club') {
        return line.split(/,\s+(?![^()]*\))(?!(?:19|20)\d\d\b)/);
      }
      const combined = line.match(/^(Vô địch|Á quân|Hạng ba|Hạng tư) và (.+?) ((?:World Cup|EURO|Copa América) \d{4})(.*)$/);
      if (combined) {
        const [,rank,award,tour,note] = combined;
        return [rank+' '+tour, award[0].toUpperCase()+award.slice(1)+' '+tour+note];
      }
      const shared = line.match(/^(Đội trưởng vô địch|Vô địch|Á quân|Hạng ba|Bán kết|Vua kiến tạo|Vòng 1\/8|Tham dự|Dự|Đội hình tiêu biểu|Đội trưởng ĐT Anh tại) (.+)$/);
      if (shared && kind === 'national') {
        const [,rank,tours] = shared;
        return tours.split(/(?:, | và | & )(?=(?:\d+ kỳ )?(?:UEFA |FIFA )?(?:EURO|World Cup|Nations League|Cúp Liên đoàn)\b)(?![^()]*\))/)
          .map(t => rank+' '+t);
      }
      return line.split(/, (?=HC[ĐBV] )| & (?=(?:Đội hình |Kỷ lục |\d+ (?:lần |bàn |trận |danh hiệu )))(?![^()]*\))/);
    });
  }

  window.playerHonorLines = (value, kind = 'individual') =>
    [value].flat(Infinity).filter(Boolean).flatMap(v => splitHonor(String(v),kind))
      .map(line => line.trim()).filter(Boolean);
})();
