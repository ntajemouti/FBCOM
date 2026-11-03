const fs = require('fs');
const path = require('path');

// Check logo-fbcom.png
const logoPath = path.resolve(__dirname, '../../../frontend/public/logo-fbcom.png');
console.log('Logo exists:', fs.existsSync(logoPath));
if (fs.existsSync(logoPath)) {
  const stat = fs.statSync(logoPath);
  console.log('Logo size:', stat.size, 'bytes');
  
  // Read PNG header to get width and height
  const buf = fs.readFileSync(logoPath);
  // PNG signature is 8 bytes, IHDR chunk is 25 bytes
  // Width is at offset 16 (4 bytes big-endian), Height at offset 20 (4 bytes big-endian)
  const width = buf.readUInt32BE(16);
  const height = buf.readUInt32BE(20);
  const bitDepth = buf.readUInt8(24);
  const colorType = buf.readUInt8(25);
  console.log(`Logo dimensions: ${width}x${height}, Bit depth: ${bitDepth}, Color type: ${colorType}`);
}

// Check hero.mp4 and other videos
const videosDir = path.resolve(__dirname, '../../../frontend/public/videos');
if (fs.existsSync(videosDir)) {
  const files = fs.readdirSync(videosDir);
  for (const f of files) {
    const full = path.join(videosDir, f);
    const stat = fs.statSync(full);
    console.log(`Video file: ${f}, Size: ${stat.size} bytes (${(stat.size / (1024 * 1024)).toFixed(2)} MB)`);
  }
}

// Check partners directory
const partnersDir = path.resolve(__dirname, '../../../frontend/public/partners');

if (fs.existsSync(partnersDir)) {
  const files = fs.readdirSync(partnersDir);
  for (const f of files) {
    const full = path.join(partnersDir, f);
    const stat = fs.statSync(full);
    if (f.endsWith('.png')) {
      const buf = fs.readFileSync(full);
      let dims = 'unknown';
      if (buf.length >= 24) {
        dims = `${buf.readUInt32BE(16)}x${buf.readUInt32BE(20)}`;
      }
      console.log(`Partner image: ${f}, Size: ${stat.size} bytes, Dimensions: ${dims}`);
    } else {
      console.log(`Partner asset: ${f}, Size: ${stat.size} bytes`);
    }
  }
}
