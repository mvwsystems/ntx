  const image = new Image();
  image.src = document.querySelector('#ntx-brand-asset').textContent.trim();
  await image.decode();
  const canvas = find('#wordmark'),
    ink = canvas.getContext('2d', { willReadFrequently: true });
  ink.drawImage(image, 90, 470, 1040, 242, 0, 0, 1040, 242);
  const px = ink.getImageData(0, 0, 1040, 242);
  for (let j = 0; j < px.data.length; j += 4) {
    px.data[j + 3] = (px.data[j + 1] - 38) * 1.27;
    px.data[j] = px.data[j + 1] = px.data[j + 2] = 255;
  }
  ink.putImageData(px, 0, 0);
  // A calibrated dial stays in screen space, independent of the camera.
  find('.dial').innerHTML =
    '<circle r="439" stroke-opacity=".42"/><circle r="482" stroke-opacity=".34" stroke-dasharray="2 11"/>' +
    Array.from(
      { length: 180 },
      (_, i) =>
        '<path transform="rotate(' +
        i * 2 +
        ')" d="M0 -451v' +
        (i % 15 === 0 ? 20 : i % 5 === 0 ? 12 : 5) +
        '" opacity="' +
        (i % 5 === 0 ? '.95' : '.52') +
        '"/>',
    ).join('');
  // WebGL can be blocked by an in-app browser, a GPU policy, or a lost driver.
  // Preserve access to the engineering copy outside the pinned experience.
  const drawing = document.createElement('canvas');
  const context = drawing.getContext('webgl2', {
    antialias: true,
    alpha: true,
    powerPreference: 'high-performance',
  });
