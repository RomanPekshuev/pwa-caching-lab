const zlib = require('zlib'), fs = require('fs');
function png(size, rgb) {
    const raw = Buffer.alloc((size * 4 + 1) * size); let o = 0;
    for (let y = 0; y < size; y++) { raw[o++] = 0;
        for (let x = 0; x < size; x++) { raw[o++] = rgb[0]; raw[o++] = rgb[1]; raw[o++] = rgb[2]; raw[o++] = 255; } }
    const T = []; for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; T[n] = c >>> 0; }
    const crc = b => { let c = 0xFFFFFFFF; for (const x of b) c = T[(c ^ x) & 255] ^ (c >>> 8); return (c ^ 0xFFFFFFFF) >>> 0; };
    const chunk = (t, d) => { const l = Buffer.alloc(4); l.writeUInt32BE(d.length); const tb = Buffer.from(t); const cr = Buffer.alloc(4); cr.writeUInt32BE(crc(Buffer.concat([tb, d]))); return Buffer.concat([l, tb, d, cr]); };
    const ih = Buffer.alloc(13); ih.writeUInt32BE(size, 0); ih.writeUInt32BE(size, 4); ih[8] = 8; ih[9] = 6;
    return Buffer.concat([Buffer.from([137,80,78,71,13,10,26,10]), chunk('IHDR', ih), chunk('IDAT', zlib.deflateSync(raw)), chunk('IEND', Buffer.alloc(0))]);
}
fs.writeFileSync('public/icons/icon-192.png', png(192, [31,31,31]));
fs.writeFileSync('public/icons/icon-512.png', png(512, [31,31,31]));
console.log('Иконки созданы: 192x192 и 512x512');