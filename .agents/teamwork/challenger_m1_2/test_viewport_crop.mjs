// test_viewport_crop.mjs
// Empirical test of Showreel video player aspect ratio preservation and uncropped framing across breakpoints

const breakpoints = [
  { name: 'Mobile Small (SE)', width: 320, height: 568 },
  { name: 'Mobile Standard (iPhone 8)', width: 375, height: 667 },
  { name: 'Mobile Modern (iPhone 14)', width: 390, height: 844 },
  { name: 'Mobile Large (Max)', width: 428, height: 926 },
  { name: 'Tablet Portrait (iPad 768)', width: 768, height: 1024 },
  { name: 'Tablet Landscape (iPad 1024)', width: 1024, height: 768 },
  { name: 'Laptop (1366x768)', width: 1366, height: 768 },
  { name: 'Desktop Full HD (1920x1080)', width: 1920, height: 1080 },
  { name: 'Desktop QHD (2560x1440)', width: 2560, height: 1440 },
  { name: 'Ultrawide (3440x1440)', width: 3440, height: 1440 }
];

const VIDEO_WIDTH = 1920;
const VIDEO_HEIGHT = 1080;
const VIDEO_ASPECT = VIDEO_WIDTH / VIDEO_HEIGHT; // 16:9 = 1.7777777778

console.log('='.repeat(80));
console.log('VIEWPORT RESPONSIVENESS & ASPECT RATIO / CROPPING ANALYSIS');
console.log(`Video native resolution: ${VIDEO_WIDTH}x${VIDEO_HEIGHT} (Aspect ratio: ${VIDEO_ASPECT.toFixed(4)})`);
console.log('='.repeat(80));

for (const bp of breakpoints) {
  const isSm = bp.width >= 640;
  const isLg = bp.width >= 1024;

  // Container height rules from Hero.tsx:
  // "h-[48vh] sm:h-[70vh] lg:h-[85vh] min-h-[260px]"
  let vhFraction = 0.48;
  if (isLg) {
    vhFraction = 0.85;
  } else if (isSm) {
    vhFraction = 0.70;
  }

  const containerWidth = bp.width;
  const containerHeight = Math.max(260, bp.height * vhFraction);
  const containerAspect = containerWidth / containerHeight;

  // Object fit rule from Hero.tsx:
  // "object-contain sm:object-cover"
  const objectFit = isSm ? 'cover' : 'contain';

  let renderedVideoWidth = 0;
  let renderedVideoHeight = 0;
  let croppedWidth = 0;
  let croppedHeight = 0;
  let cropPercent = 0;

  if (objectFit === 'contain') {
    // Fits entire video inside container with letterboxing/pillarboxing
    if (containerAspect >= VIDEO_ASPECT) {
      // Container is wider than video: height is 100%, pillarbox left/right
      renderedVideoHeight = containerHeight;
      renderedVideoWidth = containerHeight * VIDEO_ASPECT;
    } else {
      // Container is taller than video: width is 100%, letterbox top/bottom
      renderedVideoWidth = containerWidth;
      renderedVideoHeight = containerWidth / VIDEO_ASPECT;
    }
    croppedWidth = 0;
    croppedHeight = 0;
    cropPercent = 0;
  } else {
    // object-fit: cover
    if (containerAspect >= VIDEO_ASPECT) {
      // Container is wider than video aspect: width is 100%, video overflows vertically
      renderedVideoWidth = containerWidth;
      renderedVideoHeight = containerWidth / VIDEO_ASPECT;
      croppedHeight = renderedVideoHeight - containerHeight;
      croppedWidth = 0;
      cropPercent = (croppedHeight / renderedVideoHeight) * 100;
    } else {
      // Container is narrower than video aspect: height is 100%, video overflows horizontally
      renderedVideoHeight = containerHeight;
      renderedVideoWidth = containerHeight * VIDEO_ASPECT;
      croppedWidth = renderedVideoWidth - containerWidth;
      croppedHeight = 0;
      cropPercent = (croppedWidth / renderedVideoWidth) * 100;
    }
  }

  const isCropped = cropPercent > 0.01;

  console.log(`\nBreakpoint: ${bp.name} (${bp.width}x${bp.height})`);
  console.log(`  Container: ${containerWidth.toFixed(1)} x ${containerHeight.toFixed(1)} px (Aspect ratio: ${containerAspect.toFixed(3)})`);
  console.log(`  CSS object-fit: ${objectFit}`);
  console.log(`  Rendered video size: ${renderedVideoWidth.toFixed(1)} x ${renderedVideoHeight.toFixed(1)} px`);
  if (isCropped) {
    const croppedPixels = croppedWidth > 0 ? `${croppedWidth.toFixed(1)} px horizontally (${(croppedWidth/2).toFixed(1)} px each side)` : `${croppedHeight.toFixed(1)} px vertically (${(croppedHeight/2).toFixed(1)} px top/bottom)`;
    console.log(`  ⚠️  CROPPED: YES! ${cropPercent.toFixed(2)}% of the video is clipped (${croppedPixels})`);
  } else {
    console.log(`  ✅ UNCROPPED: 100% of video frame is visible (letterbox/pillarbox contained)`);
  }
}
