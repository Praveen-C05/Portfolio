// projectCardTextures.js
// Generates high-resolution canvas textures for CircularCarousel project cards

const ACCENT_COLORS = {
  'monarc-erp': { primary: '#00D2FF', secondary: '#090D12', text: '#040D14' },
  'luna-health': { primary: '#4053D6', secondary: '#1B2022', text: '#FFFFFF' },
  'road-safety': { primary: '#FF9900', secondary: '#1B2022', text: '#101315' },
  'cmrvibewaves': { primary: '#ED8B00', secondary: '#1B2022', text: '#FFFFFF' },
  'react-movie-app': { primary: '#F02E65', secondary: '#1B2022', text: '#FFFFFF' },
  'railway-reservation': { primary: '#00C4DF', secondary: '#1B2022', text: '#101315' },
  'github-profile-portfolio': { primary: '#00D2FF', secondary: '#090D12', text: '#040D14' }
};

export const createProjectCardTexture = (project, loadedImage = null) => {
  const canvas = document.createElement('canvas');
  const width = 640;
  const height = 860;
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return '';

  const colors = ACCENT_COLORS[project.id] || { primary: '#00D2FF', secondary: '#090D12', text: '#040D14' };

  // 1. Dark Futuristic Background
  const bgGrad = ctx.createLinearGradient(0, 0, width, height);
  bgGrad.addColorStop(0, '#161A1D');
  bgGrad.addColorStop(0.5, '#101315');
  bgGrad.addColorStop(1, '#0B0D0E');
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, width, height);

  // Subtle Cyber Grid Lines
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.035)';
  ctx.lineWidth = 1;
  for (let x = 30; x < width; x += 40) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, height);
    ctx.stroke();
  }
  for (let y = 30; y < height; y += 40) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(width, y);
    ctx.stroke();
  }

  // Top Radiant Corner Ambient Glow
  const glow = ctx.createRadialGradient(width - 60, 60, 10, width - 60, 60, 320);
  glow.addColorStop(0, colors.primary + '33');
  glow.addColorStop(1, 'transparent');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, width, height);

  // 2. Outer Card Border
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.12)';
  ctx.lineWidth = 2;
  ctx.strokeRect(10, 10, width - 20, height - 20);

  // Corner Accent Brackets
  ctx.strokeStyle = colors.primary;
  ctx.lineWidth = 3;
  // Top-left
  ctx.beginPath();
  ctx.moveTo(10, 35);
  ctx.lineTo(10, 10);
  ctx.lineTo(35, 10);
  ctx.stroke();
  // Top-right
  ctx.beginPath();
  ctx.moveTo(width - 35, 10);
  ctx.lineTo(width - 10, 10);
  ctx.lineTo(width - 10, 35);
  ctx.stroke();
  // Bottom-left
  ctx.beginPath();
  ctx.moveTo(10, height - 35);
  ctx.lineTo(10, height - 10);
  ctx.lineTo(35, height - 10);
  ctx.stroke();
  // Bottom-right
  ctx.beginPath();
  ctx.moveTo(width - 35, height - 10);
  ctx.lineTo(width - 10, height - 10);
  ctx.lineTo(width - 10, height - 35);
  ctx.stroke();

  // 3. Top Header Bar: Badge & Project Category
  ctx.save();
  // Badge Pill
  const badgeText = (project.badge || 'FEATURED').toUpperCase();
  ctx.font = 'bold 16px "SF Mono", "Fira Code", monospace';
  const badgeWidth = ctx.measureText(badgeText).width + 24;
  
  ctx.fillStyle = colors.primary;
  ctx.beginPath();
  ctx.roundRect(30, 30, badgeWidth, 32, 6);
  ctx.fill();

  ctx.fillStyle = colors.text;
  ctx.fillText(badgeText, 42, 52);

  // Category Tag (Right side)
  ctx.fillStyle = 'rgba(217, 224, 223, 0.6)';
  ctx.font = '13px "SF Mono", "Fira Code", monospace';
  ctx.textAlign = 'right';
  ctx.fillText(project.category || 'SOFTWARE DELIVERABLE', width - 30, 52);
  ctx.restore();

  // 4. Project Preview Image Area (Top ~46% of Card)
  const imgX = 30;
  const imgY = 80;
  const imgW = width - 60;
  const imgH = 360;

  // Image Frame Background
  ctx.fillStyle = '#07090A';
  ctx.beginPath();
  ctx.roundRect(imgX, imgY, imgW, imgH, 12);
  ctx.fill();

  ctx.save();
  ctx.beginPath();
  ctx.roundRect(imgX, imgY, imgW, imgH, 12);
  ctx.clip();

  if (loadedImage) {
    // Draw Loaded Project Screenshot
    const hRatio = imgW / loadedImage.width;
    const vRatio = imgH / loadedImage.height;
    const ratio = Math.max(hRatio, vRatio);
    const centerShiftX = (imgW - loadedImage.width * ratio) / 2;
    const centerShiftY = (imgH - loadedImage.height * ratio) / 2;
    ctx.drawImage(
      loadedImage,
      0,
      0,
      loadedImage.width,
      loadedImage.height,
      imgX + centerShiftX,
      imgY + centerShiftY,
      loadedImage.width * ratio,
      loadedImage.height * ratio
    );
  } else {
    // Architectural Cyber Graphic Placeholder
    const innerGrad = ctx.createLinearGradient(imgX, imgY, imgX + imgW, imgY + imgH);
    innerGrad.addColorStop(0, '#101315');
    innerGrad.addColorStop(1, '#1E2427');
    ctx.fillStyle = innerGrad;
    ctx.fillRect(imgX, imgY, imgW, imgH);

    // Decorative Circuit Rings
    ctx.strokeStyle = colors.primary + '40';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(imgX + imgW / 2, imgY + imgH / 2, 80, 0, Math.PI * 2);
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(imgX + imgW / 2, imgY + imgH / 2, 45, 0, Math.PI * 2);
    ctx.stroke();

    ctx.fillStyle = colors.primary;
    ctx.beginPath();
    ctx.arc(imgX + imgW / 2, imgY + imgH / 2, 10, 0, Math.PI * 2);
    ctx.fill();
  }

  // Dark vignette overlay at bottom of image for seamless contrast
  const vignette = ctx.createLinearGradient(0, imgY + imgH - 120, 0, imgY + imgH);
  vignette.addColorStop(0, 'transparent');
  vignette.addColorStop(1, '#101315');
  ctx.fillStyle = vignette;
  ctx.fillRect(imgX, imgY + imgH - 120, imgW, 120);

  ctx.restore();

  // Image Frame Border
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.roundRect(imgX, imgY, imgW, imgH, 12);
  ctx.stroke();

  // 5. Card Body: Title, Headline, Metrics, and Tags
  let textY = imgY + imgH + 42;

  // Project Title (Bold, High Contrast, Wrapped if needed)
  ctx.save();
  ctx.fillStyle = '#F4F6F2';
  ctx.font = 'bold 32px "SF Pro Display", "Inter", -apple-system, sans-serif';
  ctx.textAlign = 'left';
  
  // Format clean project title
  let displayTitle = project.title;
  if (displayTitle.includes('—')) {
    displayTitle = displayTitle.split('—')[1].trim();
  }
  if (displayTitle.includes('(')) {
    displayTitle = displayTitle.split('(')[0].trim();
  }

  // Word wrap title
  const words = displayTitle.split(' ');
  let line = '';
  for (let n = 0; n < words.length; n++) {
    const testLine = line + words[n] + ' ';
    const metrics = ctx.measureText(testLine);
    if (metrics.width > width - 70 && n > 0) {
      ctx.fillText(line.trim(), 34, textY);
      line = words[n] + ' ';
      textY += 36;
    } else {
      line = testLine;
    }
  }
  ctx.fillText(line.trim(), 34, textY);
  textY += 36;

  // Headline / Summary
  ctx.fillStyle = 'rgba(217, 224, 223, 0.65)';
  ctx.font = '15px "Inter", sans-serif';
  const headline = project.headline || project.description || '';
  const headWords = headline.split(' ');
  let hLine = '';
  let lineCount = 0;
  for (let n = 0; n < headWords.length; n++) {
    const test = hLine + headWords[n] + ' ';
    if (ctx.measureText(test).width > width - 70 && n > 0) {
      ctx.fillText(hLine.trim(), 34, textY);
      hLine = headWords[n] + ' ';
      textY += 22;
      lineCount++;
      if (lineCount >= 2) break; // Max 2 lines
    } else {
      hLine = test;
    }
  }
  if (lineCount < 2 && hLine) {
    ctx.fillText(hLine.trim(), 34, textY);
    textY += 26;
  }
  ctx.restore();

  // 6. Highlight Metric Pill
  if (project.metrics && project.metrics[0]) {
    ctx.save();
    const metricText = '⚡ ' + project.metrics[0];
    ctx.font = 'bold 14px "SF Mono", monospace';
    const mW = ctx.measureText(metricText).width + 24;

    ctx.fillStyle = 'rgba(0, 210, 255, 0.08)';
    ctx.strokeStyle = colors.primary + '50';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.roundRect(34, textY, Math.min(mW, width - 68), 32, 8);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = colors.primary;
    ctx.fillText(metricText, 46, textY + 21);
    ctx.restore();
    textY += 46;
  } else {
    textY += 15;
  }

  // 7. Tech Stack Component Pills
  if (project.tags && project.tags.length > 0) {
    ctx.save();
    ctx.font = '12px "SF Mono", monospace';
    let pillX = 34;
    const pillY = textY;
    const maxPillWidth = width - 68;

    project.tags.slice(0, 4).forEach(tag => {
      const tagText = tag;
      const tW = ctx.measureText(tagText).width + 16;
      if (pillX + tW < maxPillWidth) {
        ctx.fillStyle = '#101315';
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.15)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.roundRect(pillX, pillY, tW, 26, 6);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#D9E0DF';
        ctx.fillText(tagText, pillX + 8, pillY + 17);
        pillX += tW + 8;
      }
    });
    ctx.restore();
  }

  // 8. Bottom Interactive Prompt Bar
  ctx.save();
  ctx.fillStyle = 'rgba(255, 255, 255, 0.06)';
  ctx.fillRect(30, height - 60, width - 60, 1);

  ctx.fillStyle = colors.primary;
  ctx.font = 'bold 12px "SF Mono", monospace';
  ctx.textAlign = 'center';
  ctx.fillText('CLICK CARD TO EXPAND DETAILS ↓', width / 2, height - 32);
  ctx.restore();

  return canvas.toDataURL('image/png');
};

export const generateProjectTextures = (projects) => {
  const textures = {};
  projects.forEach(project => {
    textures[project.id] = createProjectCardTexture(project);
  });
  return textures;
};
