const fs = require('fs');
const path = require('path');

function parseMp4(filePath) {
  console.log('=== Inspecting:', filePath, '===');
  const fd = fs.openSync(filePath, 'r');
  const stat = fs.fstatSync(fd);
  console.log('File size:', stat.size, 'bytes', `(${(stat.size / 1024 / 1024).toFixed(2)} MB)`);

  let offset = 0;
  const tracks = [];

  function readBox(pos, maxPos, depth = 0) {
    while (pos < maxPos) {
      const headerBuf = Buffer.alloc(8);
      const readBytes = fs.readSync(fd, headerBuf, 0, 8, pos);
      if (readBytes < 8) break;

      let size = headerBuf.readUInt32BE(0);
      const type = headerBuf.toString('ascii', 4, 8);
      let headerSize = 8;

      if (size === 1) { // 64-bit size
        const extSizeBuf = Buffer.alloc(8);
        fs.readSync(fd, extSizeBuf, 0, 8, pos + 8);
        size = Number(extSizeBuf.readBigUInt64BE(0));
        headerSize = 16;
      } else if (size === 0) {
        size = stat.size - pos;
      }

      const indent = '  '.repeat(depth);
      // Log important containers
      if (['ftyp', 'moov', 'mvhd', 'trak', 'tkhd', 'mdia', 'mdhd', 'hdlr', 'minf', 'stbl', 'stsd'].includes(type)) {
        // console.log(`${indent}Box: ${type}, size: ${size}, pos: ${pos}`);
      }

      if (type === 'ftyp') {
        const ftypBuf = Buffer.alloc(Math.min(size - headerSize, 64));
        fs.readSync(fd, ftypBuf, 0, ftypBuf.length, pos + headerSize);
        const majorBrand = ftypBuf.toString('ascii', 0, 4);
        const minorVer = ftypBuf.readUInt32BE(4);
        const compat = [];
        for (let i = 8; i < ftypBuf.length; i += 4) {
          compat.push(ftypBuf.toString('ascii', i, i + 4));
        }
        console.log(`${indent}Major brand: ${majorBrand}, minor: ${minorVer}, compatible: ${compat.join(', ')}`);
      }

      if (type === 'mvhd') {
        const mvhdBuf = Buffer.alloc(Math.min(size - headerSize, 32));
        fs.readSync(fd, mvhdBuf, 0, mvhdBuf.length, pos + headerSize);
        const version = mvhdBuf.readUInt8(0);
        let timescale, duration;
        if (version === 1) {
          timescale = mvhdBuf.readUInt32BE(20);
          duration = Number(mvhdBuf.readBigUInt64BE(24));
        } else {
          timescale = mvhdBuf.readUInt32BE(12);
          duration = mvhdBuf.readUInt32BE(16);
        }
        console.log(`${indent}Movie duration: ${(duration / timescale).toFixed(2)}s (timescale: ${timescale}, ticks: ${duration})`);
      }

      if (type === 'trak') {
        const currentTrack = { id: tracks.length + 1 };
        tracks.push(currentTrack);
        readBox(pos + headerSize, pos + size, depth + 1);
      } else if (type === 'hdlr') {
        const hdlrBuf = Buffer.alloc(Math.min(size - headerSize, 32));
        fs.readSync(fd, hdlrBuf, 0, hdlrBuf.length, pos + headerSize);
        const handlerType = hdlrBuf.toString('ascii', 8, 12);
        console.log(`${indent}Track handler type: '${handlerType}' (${handlerType === 'vide' ? 'VIDEO' : handlerType === 'soun' ? 'AUDIO' : handlerType})`);
        if (tracks.length > 0) {
          tracks[tracks.length - 1].handler = handlerType;
        }
      } else if (type === 'tkhd') {
        const tkhdBuf = Buffer.alloc(Math.min(size - headerSize, 84));
        fs.readSync(fd, tkhdBuf, 0, tkhdBuf.length, pos + headerSize);
        const version = tkhdBuf.readUInt8(0);
        const offsetW = version === 1 ? 76 : 76;
        if (tkhdBuf.length >= 84) {
          const width = tkhdBuf.readUInt32BE(76) >> 16;
          const height = tkhdBuf.readUInt32BE(80) >> 16;
          if (width > 0 || height > 0) {
            console.log(`${indent}Track dimensions (tkhd): ${width}x${height}`);
            if (tracks.length > 0) {
              tracks[tracks.length - 1].width = width;
              tracks[tracks.length - 1].height = height;
            }
          }
        }
      } else if (type === 'stsd') {
        // Sample description
        const stsdBuf = Buffer.alloc(Math.min(size - headerSize, 64));
        fs.readSync(fd, stsdBuf, 0, stsdBuf.length, pos + headerSize);
        // entries start at offset 8
        const count = stsdBuf.readUInt32BE(4);
        if (count > 0 && stsdBuf.length >= 16) {
          const entrySize = stsdBuf.readUInt32BE(8);
          const codec = stsdBuf.toString('ascii', 12, 16);
          console.log(`${indent}Codec / format: '${codec}'`);
          if (tracks.length > 0) {
            tracks[tracks.length - 1].codec = codec;
          }
        }
      } else if (['moov', 'mdia', 'minf', 'stbl'].includes(type)) {
        readBox(pos + headerSize, pos + size, depth + 1);
      }

      pos += size;
    }
  }

  readBox(0, stat.size, 0);
  fs.closeSync(fd);
  console.log('Detected tracks for', path.basename(filePath), tracks);
}

const vDir = path.resolve(__dirname, '../../../frontend/public/videos');
parseMp4(path.join(vDir, 'hero.mp4'));
parseMp4(path.join(vDir, 'fbcom_reel_1.mp4'));
parseMp4(path.join(vDir, 'fbcom_reel_2.mp4'));
parseMp4(path.join(vDir, 'fbcom_reel_3.mov'));
