import fs from 'fs';
import path from 'path';

const videoPath = 'C:/Users/k.alilou/.gemini/antigravity/scratch/fbcom/frontend/public/videos/hero.mp4';

console.log('Inspecting video at:', videoPath);

if (!fs.existsSync(videoPath)) {
  console.error('File does not exist!');
  process.exit(1);
}

const stats = fs.statSync(videoPath);
console.log('File size:', stats.size, 'bytes', `(${(stats.size / 1024 / 1024).toFixed(2)} MB)`);

const buffer = fs.readFileSync(videoPath);

function parseBoxes(buf, offset = 0, end = buf.length) {
  const boxes = [];
  while (offset + 8 <= end) {
    const size = buf.readUInt32BE(offset);
    const type = buf.toString('ascii', offset + 4, offset + 8);
    const headerSize = size === 1 ? 16 : 8;
    const boxSize = size === 1 ? Number(buf.readBigUInt64BE(offset + 8)) : (size === 0 ? end - offset : size);
    
    if (boxSize < 8 || offset + boxSize > end) {
      console.log(`Box ${type} has invalid size: ${boxSize} (offset: ${offset}, end: ${end})`);
      break;
    }

    boxes.push({
      type,
      offset,
      size: boxSize,
      headerSize,
      dataOffset: offset + headerSize,
      dataEnd: offset + boxSize
    });

    offset += boxSize;
  }
  return boxes;
}

const rootBoxes = parseBoxes(buffer);
console.log('Root boxes:', rootBoxes.map(b => `${b.type} (${b.size} bytes)`));

const moovBox = rootBoxes.find(b => b.type === 'moov');
if (!moovBox) {
  console.log('No moov box found in root. Looking inside other boxes or maybe it is fragmented.');
} else {
  console.log('Found moov box at offset', moovBox.offset, 'size', moovBox.size);
  const moovChildren = parseBoxes(buffer, moovBox.dataOffset, moovBox.dataEnd);
  console.log('moov child boxes:', moovChildren.map(b => b.type));

  const mvhd = moovChildren.find(b => b.type === 'mvhd');
  if (mvhd) {
    const version = buffer.readUInt8(mvhd.dataOffset);
    let timescale, duration;
    if (version === 1) {
      timescale = buffer.readUInt32BE(mvhd.dataOffset + 20);
      duration = Number(buffer.readBigUInt64BE(mvhd.dataOffset + 24));
    } else {
      timescale = buffer.readUInt32BE(mvhd.dataOffset + 12);
      duration = buffer.readUInt32BE(mvhd.dataOffset + 16);
    }
    console.log(`mvhd: timescale=${timescale}, duration=${duration} ticks (${(duration / timescale).toFixed(2)}s)`);
  }

  const trakBoxes = moovChildren.filter(b => b.type === 'trak');
  console.log(`Found ${trakBoxes.length} trak box(es)`);

  trakBoxes.forEach((trak, i) => {
    console.log(`--- Track ${i + 1} ---`);
    const trakChildren = parseBoxes(buffer, trak.dataOffset, trak.dataEnd);
    const tkhd = trakChildren.find(b => b.type === 'tkhd');
    if (tkhd) {
      const version = buffer.readUInt8(tkhd.dataOffset);
      const widthOffset = version === 1 ? tkhd.dataOffset + 88 : tkhd.dataOffset + 76;
      const width = buffer.readUInt16BE(widthOffset);
      const height = buffer.readUInt16BE(widthOffset + 4);
      console.log(`Track ${i + 1} tkhd: width=${width}, height=${height}`);
    }

    const mdia = trakChildren.find(b => b.type === 'mdia');
    if (mdia) {
      const mdiaChildren = parseBoxes(buffer, mdia.dataOffset, mdia.dataEnd);
      const hdlr = mdiaChildren.find(b => b.type === 'hdlr');
      if (hdlr) {
        const handlerType = buffer.toString('ascii', hdlr.dataOffset + 8, hdlr.dataOffset + 12);
        console.log(`Track ${i + 1} handlerType=${handlerType}`);
      }

      const minf = mdiaChildren.find(b => b.type === 'minf');
      if (minf) {
        const minfChildren = parseBoxes(buffer, minf.dataOffset, minf.dataEnd);
        const stbl = minfChildren.find(b => b.type === 'stbl');
        if (stbl) {
          const stblChildren = parseBoxes(buffer, stbl.dataOffset, stbl.dataEnd);
          const stsd = stblChildren.find(b => b.type === 'stsd');
          if (stsd) {
            // stsd has version (1), flags (3), entry count (4)
            const entryCount = buffer.readUInt32BE(stsd.dataOffset + 4);
            let entryOffset = stsd.dataOffset + 8;
            for (let e = 0; e < entryCount; e++) {
              const entrySize = buffer.readUInt32BE(entryOffset);
              const format = buffer.toString('ascii', entryOffset + 4, entryOffset + 8);
              console.log(`  Sample description format: ${format} (size: ${entrySize})`);
              if (format === 'avc1' || format === 'mp4v' || format === 'hvc1') {
                const vidWidth = buffer.readUInt16BE(entryOffset + 28);
                const vidHeight = buffer.readUInt16BE(entryOffset + 30);
                console.log(`  Video format ${format}: resolution = ${vidWidth}x${vidHeight}`);
              } else if (format === 'mp4a' || format === 'ac-3' || format === 'alac') {
                const channels = buffer.readUInt16BE(entryOffset + 24);
                const sampleRate = buffer.readUInt16BE(entryOffset + 32);
                console.log(`  Audio format ${format}: channels = ${channels}, sampleRate = ${sampleRate} Hz`);
              }
              entryOffset += entrySize;
            }
          }
        }
      }
    }
  });
}
