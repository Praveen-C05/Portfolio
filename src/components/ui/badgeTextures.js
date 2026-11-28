/**
 * High-resolution canvas texture generator for Praveen P's 3D Lanyard ID Badge
 */

export function generateBadgeTextures() {
  if (typeof document === 'undefined') {
    return { front: null, back: null, strap: null };
  }

  const width = 1024;
  const height = 1440;

  // 1. FRONT BADGE
  const frontCanvas = document.createElement('canvas');
  frontCanvas.width = width;
  frontCanvas.height = height;
  const fCtx = frontCanvas.getContext('2d');

  if (fCtx) {
    // Deep obsidian luxury gradient
    const bgGrad = fCtx.createLinearGradient(0, 0, width, height);
    bgGrad.addColorStop(0, '#0a0d0f');
    bgGrad.addColorStop(0.5, '#12171a');
    bgGrad.addColorStop(1, '#080a0c');
    fCtx.fillStyle = bgGrad;
    fCtx.fillRect(0, 0, width, height);

    // Subtle carbon grid lines
    fCtx.strokeStyle = 'rgba(255, 255, 255, 0.03)';
    fCtx.lineWidth = 1;
    for (let x = 0; x < width; x += 40) {
      fCtx.beginPath();
      fCtx.moveTo(x, 0);
      fCtx.lineTo(x, height);
      fCtx.stroke();
    }
    for (let y = 0; y < height; y += 40) {
      fCtx.beginPath();
      fCtx.moveTo(0, y);
      fCtx.lineTo(width, y);
      fCtx.stroke();
    }

    // Outer border with neon cyber-lime accent
    fCtx.strokeStyle = 'rgba(0, 210, 255, 0.35)';
    fCtx.lineWidth = 6;
    fCtx.strokeRect(36, 36, width - 72, height - 72);

    fCtx.strokeStyle = 'rgba(255, 255, 255, 0.12)';
    fCtx.lineWidth = 2;
    fCtx.strokeRect(46, 46, width - 92, height - 92);

    // Top cutout slot boundary marker
    fCtx.fillStyle = 'rgba(255, 255, 255, 0.06)';
    fCtx.beginPath();
    fCtx.roundRect(width / 2 - 120, 50, 240, 48, 12);
    fCtx.fill();
    fCtx.strokeStyle = 'rgba(255, 255, 255, 0.15)';
    fCtx.stroke();

    // Institution Header
    fCtx.textAlign = 'center';
    fCtx.fillStyle = '#00D2FF';
    fCtx.font = 'bold 24px monospace';
    fCtx.letterSpacing = '4px';
    fCtx.fillText('CMR UNIVERSITY · BENGALURU', width / 2, 160);

    fCtx.fillStyle = 'rgba(255, 255, 255, 0.6)';
    fCtx.font = '18px monospace';
    fCtx.letterSpacing = '2px';
    fCtx.fillText('SCHOOL OF SCIENCE & TECHNOLOGY · BCA CLOUD', width / 2, 195);

    // Pass Type Banner
    const passGrad = fCtx.createLinearGradient(120, 230, width - 120, 230);
    passGrad.addColorStop(0, 'rgba(0, 210, 255, 0.15)');
    passGrad.addColorStop(0.5, 'rgba(0, 210, 255, 0.35)');
    passGrad.addColorStop(1, 'rgba(0, 210, 255, 0.15)');
    fCtx.fillStyle = passGrad;
    fCtx.beginPath();
    fCtx.roundRect(140, 230, width - 280, 52, 26);
    fCtx.fill();
    fCtx.strokeStyle = '#00D2FF';
    fCtx.lineWidth = 1.5;
    fCtx.stroke();

    fCtx.fillStyle = '#ffffff';
    fCtx.font = 'bold 22px monospace';
    fCtx.letterSpacing = '6px';
    fCtx.fillText('★ OFFICIAL DEVELOPER PASS · 2026 ★', width / 2, 264);

    // Avatar Box / Cyber Monogram
    const avatarY = 330;
    const avatarSize = 340;
    const avatarX = (width - avatarSize) / 2;

    const avGrad = fCtx.createLinearGradient(avatarX, avatarY, avatarX + avatarSize, avatarY + avatarSize);
    avGrad.addColorStop(0, '#10171d');
    avGrad.addColorStop(1, '#0a0d10');
    fCtx.fillStyle = avGrad;
    fCtx.beginPath();
    fCtx.roundRect(avatarX, avatarY, avatarSize, avatarSize, 36);
    fCtx.fill();
    fCtx.strokeStyle = 'rgba(0, 210, 255, 0.5)';
    fCtx.lineWidth = 3;
    fCtx.stroke();

    // Geometric lines inside avatar
    fCtx.strokeStyle = 'rgba(0, 210, 255, 0.2)';
    fCtx.lineWidth = 2;
    fCtx.beginPath();
    fCtx.arc(width / 2, avatarY + avatarSize / 2, 130, 0, Math.PI * 2);
    fCtx.stroke();

    fCtx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
    fCtx.beginPath();
    fCtx.arc(width / 2, avatarY + avatarSize / 2, 100, 0, Math.PI * 2);
    fCtx.stroke();

    // Monogram "PP"
    fCtx.fillStyle = '#ffffff';
    fCtx.font = '900 130px sans-serif';
    fCtx.letterSpacing = '2px';
    fCtx.fillText('PP', width / 2, avatarY + avatarSize / 2 + 45);

    // Live Active pill
    fCtx.fillStyle = 'rgba(0, 210, 255, 0.2)';
    fCtx.beginPath();
    fCtx.roundRect(width / 2 - 100, avatarY + avatarSize - 22, 200, 36, 18);
    fCtx.fill();
    fCtx.strokeStyle = '#00D2FF';
    fCtx.lineWidth = 1.5;
    fCtx.stroke();

    fCtx.fillStyle = '#00D2FF';
    fCtx.beginPath();
    fCtx.arc(width / 2 - 70, avatarY + avatarSize - 4, 5, 0, Math.PI * 2);
    fCtx.fill();

    fCtx.fillStyle = '#ffffff';
    fCtx.font = 'bold 15px monospace';
    fCtx.letterSpacing = '2px';
    fCtx.fillText('STATUS: ACTIVE', width / 2 + 10, avatarY + avatarSize);

    // Primary Identity Name
    fCtx.fillStyle = '#ffffff';
    fCtx.font = 'bold 64px "Times New Roman", serif';
    fCtx.letterSpacing = '2px';
    fCtx.fillText('Praveen P', width / 2, 770);

    // Title / Specialization
    fCtx.fillStyle = '#00D2FF';
    fCtx.font = 'bold 26px monospace';
    fCtx.letterSpacing = '3px';
    fCtx.fillText('CLOUD & FULL STACK ARCHITECT', width / 2, 820);

    fCtx.fillStyle = 'rgba(255, 255, 255, 0.7)';
    fCtx.font = '20px sans-serif';
    fCtx.letterSpacing = '1px';
    fCtx.fillText('MERN Stack · AWS Serverless · Spring Boot', width / 2, 856);

    // Smart Microchip Graphic (Left)
    const chipX = 140;
    const chipY = 910;
    const chipW = 150;
    const chipH = 110;

    const goldGrad = fCtx.createLinearGradient(chipX, chipY, chipX + chipW, chipY + chipH);
    goldGrad.addColorStop(0, '#f5d77f');
    goldGrad.addColorStop(0.5, '#d4af37');
    goldGrad.addColorStop(1, '#997a15');
    fCtx.fillStyle = goldGrad;
    fCtx.beginPath();
    fCtx.roundRect(chipX, chipY, chipW, chipH, 16);
    fCtx.fill();
    fCtx.strokeStyle = '#4a3b0a';
    fCtx.lineWidth = 2;
    fCtx.stroke();

    // Chip contact patterns
    fCtx.strokeStyle = 'rgba(0, 0, 0, 0.4)';
    fCtx.lineWidth = 2;
    fCtx.beginPath();
    fCtx.moveTo(chipX + chipW / 2, chipY);
    fCtx.lineTo(chipX + chipW / 2, chipY + chipH);
    fCtx.moveTo(chipX, chipY + chipH / 2);
    fCtx.lineTo(chipX + chipW, chipY + chipH / 2);
    fCtx.stroke();
    fCtx.strokeRect(chipX + 35, chipY + 25, chipW - 70, chipH - 50);

    // Contactless Waves (Next to Chip)
    fCtx.strokeStyle = 'rgba(0, 210, 255, 0.8)';
    fCtx.lineWidth = 3;
    for (let r = 18; r <= 42; r += 12) {
      fCtx.beginPath();
      fCtx.arc(chipX + chipW + 40, chipY + chipH / 2, r, -Math.PI / 3, Math.PI / 3);
      fCtx.stroke();
    }

    // Access Level Badge (Right of Chip)
    const accessX = 420;
    const accessY = 915;
    fCtx.fillStyle = 'rgba(255, 255, 255, 0.04)';
    fCtx.beginPath();
    fCtx.roundRect(accessX, accessY, width - accessX - 140, 100, 16);
    fCtx.fill();
    fCtx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
    fCtx.stroke();

    fCtx.textAlign = 'left';
    fCtx.fillStyle = 'rgba(255, 255, 255, 0.4)';
    fCtx.font = '14px monospace';
    fCtx.fillText('SECURITY CLEARANCE', accessX + 24, accessY + 36);
    fCtx.fillStyle = '#00D2FF';
    fCtx.font = 'bold 22px monospace';
    fCtx.fillText('LEVEL 01 // PRODUCTION', accessX + 24, accessY + 68);

    // Technical Pillars Tags
    fCtx.textAlign = 'center';
    const tags = ['REACT 18+', 'NODE.JS', 'AWS LAMBDA', 'DYNAMODB', 'SPRING BOOT'];
    const tagY = 1070;
    let currentX = 140;
    const totalTagWidth = width - 280;
    const tagSpacing = totalTagWidth / tags.length;

    tags.forEach((tag, idx) => {
      const tx = 140 + idx * tagSpacing + tagSpacing / 2;
      fCtx.fillStyle = 'rgba(255, 255, 255, 0.05)';
      fCtx.beginPath();
      fCtx.roundRect(tx - tagSpacing * 0.45, tagY, tagSpacing * 0.9, 44, 12);
      fCtx.fill();
      fCtx.strokeStyle = 'rgba(0, 210, 255, 0.25)';
      fCtx.lineWidth = 1;
      fCtx.stroke();

      fCtx.fillStyle = '#ffffff';
      fCtx.font = 'bold 15px monospace';
      fCtx.fillText(tag, tx, tagY + 28);
    });

    // Barcode Zone
    const barY = 1170;
    const barH = 80;
    fCtx.fillStyle = '#ffffff';
    fCtx.fillRect(140, barY, width - 280, barH);

    // Barcode lines
    fCtx.fillStyle = '#000000';
    let bx = 160;
    const barEnd = width - 160;
    const barPattern = [3, 1, 4, 2, 6, 2, 1, 5, 3, 2, 4, 1, 2, 6, 1, 3, 5, 2, 1, 4, 3, 2, 5, 1, 6, 2, 3];
    let pIdx = 0;
    while (bx < barEnd) {
      const w = barPattern[pIdx % barPattern.length];
      fCtx.fillRect(bx, barY + 8, w, barH - 16);
      bx += w + (barPattern[(pIdx + 1) % barPattern.length] % 4) + 2;
      pIdx++;
    }

    // Serial & Auth Line
    fCtx.textAlign = 'center';
    fCtx.fillStyle = 'rgba(255, 255, 255, 0.5)';
    fCtx.font = '17px monospace';
    fCtx.letterSpacing = '3px';
    fCtx.fillText('CMR-PRV-2026-ENG-8.1 // VERIFIED AUTHENTIC', width / 2, 1295);

    fCtx.fillStyle = 'rgba(0, 210, 255, 0.6)';
    fCtx.font = '15px monospace';
    fCtx.fillText('TAP OR DRAG CARD TO ROTATE · FLIP ON CLICK', width / 2, 1340);
  }

  // 2. BACK BADGE
  const backCanvas = document.createElement('canvas');
  backCanvas.width = width;
  backCanvas.height = height;
  const bCtx = backCanvas.getContext('2d');

  if (bCtx) {
    const bGrad = bCtx.createLinearGradient(0, 0, width, height);
    bGrad.addColorStop(0, '#0d1012');
    bGrad.addColorStop(0.5, '#151b1f');
    bGrad.addColorStop(1, '#0a0d0e');
    bCtx.fillStyle = bGrad;
    bCtx.fillRect(0, 0, width, height);

    // Magnetic Stripe (Top)
    bCtx.fillStyle = '#050708';
    bCtx.fillRect(0, 140, width, 140);
    bCtx.fillStyle = 'rgba(255, 255, 255, 0.05)';
    bCtx.fillRect(0, 200, width, 8);

    // Border
    bCtx.strokeStyle = 'rgba(0, 210, 255, 0.3)';
    bCtx.lineWidth = 4;
    bCtx.strokeRect(36, 36, width - 72, height - 72);

    // Header
    bCtx.textAlign = 'center';
    bCtx.fillStyle = '#00D2FF';
    bCtx.font = 'bold 28px monospace';
    bCtx.letterSpacing = '4px';
    bCtx.fillText('VERIFIED SYSTEM CREDENTIALS', width / 2, 340);

    bCtx.fillStyle = 'rgba(255, 255, 255, 0.6)';
    bCtx.font = '18px monospace';
    bCtx.letterSpacing = '2px';
    bCtx.fillText('ENGINEERING IMPACT & ACADEMIC AUDIT', width / 2, 380);

    // 4 Metrics Grid
    const metrics = [
      { num: '8.1', label: 'BCA CGPA (2023-26)', sub: 'CMR University' },
      { num: '15+', label: 'AWS LAMBDA APIS', sub: 'Production Serverless' },
      { num: '1000+', label: 'CONCURRENT USERS', sub: 'MONARC ERP Platform' },
      { num: '1st', label: 'INTER-COLLEGE FEST', sub: 'Technical Exhibition' },
    ];

    const gridY = 440;
    const cardW = 340;
    const cardH = 150;
    const gap = 40;
    const startX = (width - (cardW * 2 + gap)) / 2;

    metrics.forEach((m, idx) => {
      const col = idx % 2;
      const row = Math.floor(idx / 2);
      const mx = startX + col * (cardW + gap);
      const my = gridY + row * (cardH + gap);

      bCtx.fillStyle = 'rgba(255, 255, 255, 0.03)';
      bCtx.beginPath();
      bCtx.roundRect(mx, my, cardW, cardH, 20);
      bCtx.fill();
      bCtx.strokeStyle = 'rgba(0, 210, 255, 0.2)';
      bCtx.lineWidth = 1.5;
      bCtx.stroke();

      bCtx.textAlign = 'left';
      bCtx.fillStyle = '#ffffff';
      bCtx.font = 'bold 48px "Times New Roman", serif';
      bCtx.fillText(m.num, mx + 24, my + 60);

      bCtx.fillStyle = '#00D2FF';
      bCtx.font = 'bold 15px monospace';
      bCtx.fillText(m.label, mx + 24, my + 98);

      bCtx.fillStyle = 'rgba(255, 255, 255, 0.5)';
      bCtx.font = '14px sans-serif';
      bCtx.fillText(m.sub, mx + 24, my + 124);
    });

    // Verification QR Box + Info block
    const qrY = 820;
    const qrSize = 220;
    const qrX = 140;

    bCtx.fillStyle = '#ffffff';
    bCtx.beginPath();
    bCtx.roundRect(qrX, qrY, qrSize, qrSize, 16);
    bCtx.fill();

    // Stylized QR pattern inside
    bCtx.fillStyle = '#0a0d10';
    bCtx.fillRect(qrX + 16, qrY + 16, 56, 56);
    bCtx.fillRect(qrX + qrSize - 72, qrY + 16, 56, 56);
    bCtx.fillRect(qrX + 16, qrY + qrSize - 72, 56, 56);
    bCtx.fillStyle = '#ffffff';
    bCtx.fillRect(qrX + 28, qrY + 28, 32, 32);
    bCtx.fillRect(qrX + qrSize - 60, qrY + 28, 32, 32);
    bCtx.fillRect(qrX + 28, qrY + qrSize - 60, 32, 32);

    // QR noise lines
    bCtx.fillStyle = '#0a0d10';
    for (let i = 0; i < 18; i++) {
      const rx = qrX + 80 + (i % 6) * 16;
      const ry = qrY + 20 + Math.floor(i / 6) * 30;
      bCtx.fillRect(rx, ry, 12, 12);
    }

    // Contact Details beside QR
    const infoX = qrX + qrSize + 40;
    bCtx.textAlign = 'left';

    bCtx.fillStyle = 'rgba(255, 255, 255, 0.4)';
    bCtx.font = '14px monospace';
    bCtx.fillText('DISPATCH CONTACT', infoX, qrY + 30);
    bCtx.fillStyle = '#ffffff';
    bCtx.font = 'bold 20px monospace';
    bCtx.fillText('mr5praveen55@gmail.com', infoX, qrY + 62);

    bCtx.fillStyle = 'rgba(255, 255, 255, 0.4)';
    bCtx.font = '14px monospace';
    bCtx.fillText('CONTACT NUMBER', infoX, qrY + 105);
    bCtx.fillStyle = '#ffffff';
    bCtx.font = 'bold 20px monospace';
    bCtx.fillText('+91 63628 27581', infoX, qrY + 137);

    bCtx.fillStyle = 'rgba(255, 255, 255, 0.4)';
    bCtx.font = '14px monospace';
    bCtx.fillText('PORTFOLIO REPOSITORY', infoX, qrY + 180);
    bCtx.fillStyle = '#00D2FF';
    bCtx.font = 'bold 20px monospace';
    bCtx.fillText('github.com/Praveen-C05', infoX, qrY + 212);

    // Signature Block
    const sigY = 1100;
    bCtx.fillStyle = 'rgba(255, 255, 255, 0.03)';
    bCtx.beginPath();
    bCtx.roundRect(140, sigY, width - 280, 140, 20);
    bCtx.fill();
    bCtx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
    bCtx.stroke();

    bCtx.fillStyle = 'rgba(255, 255, 255, 0.4)';
    bCtx.font = '14px monospace';
    bCtx.fillText('AUTHORIZED SIGNATURE & CRYPTOGRAPHIC SEAL', 170, sigY + 40);

    // Script Signature
    bCtx.fillStyle = '#00D2FF';
    bCtx.font = 'italic 52px "Brush Script MT", "Times New Roman", cursive';
    bCtx.fillText('Praveen P.', 180, sigY + 105);

    bCtx.textAlign = 'right';
    bCtx.fillStyle = 'rgba(255, 255, 255, 0.5)';
    bCtx.font = 'bold 16px monospace';
    bCtx.fillText('[256-BIT RSA VERIFIED]', width - 170, sigY + 105);

    // Footer
    bCtx.textAlign = 'center';
    bCtx.fillStyle = 'rgba(255, 255, 255, 0.4)';
    bCtx.font = '15px monospace';
    bCtx.fillText('CMR UNIVERSITY · SCHOOL OF SCIENCE & TECHNOLOGY', width / 2, 1310);
    bCtx.fillStyle = 'rgba(0, 210, 255, 0.6)';
    bCtx.fillText('CLICK ANYWHERE ON BADGE TO FLIP BACK TO FRONT', width / 2, 1345);
  }

  // 3. STRAP TEXTURE
  const strapCanvas = document.createElement('canvas');
  strapCanvas.width = 192;
  strapCanvas.height = 768;
  const sCtx = strapCanvas.getContext('2d');

  if (sCtx) {
    sCtx.fillStyle = '#0c0f12';
    sCtx.fillRect(0, 0, 192, 768);

    // Cyber edge stripes
    sCtx.fillStyle = '#00D2FF';
    sCtx.fillRect(8, 0, 4, 768);
    sCtx.fillRect(180, 0, 4, 768);

    // Repeat strap text horizontally (drawn rotated in Lanyard shader)
    sCtx.save();
    sCtx.translate(96, 0);
    sCtx.rotate(Math.PI / 2);
    sCtx.fillStyle = '#f4f6f2';
    sCtx.font = 'bold 36px monospace';
    sCtx.letterSpacing = '6px';
    sCtx.textAlign = 'left';
    sCtx.fillText('✦ PRAVEEN P ✦ CLOUD ARCHITECT ✦ FULL STACK ✦ CMR UNIVERSITY ', 30, 12);
    sCtx.restore();
  }

  return {
    front: frontCanvas.toDataURL('image/png'),
    back: backCanvas.toDataURL('image/png'),
    strap: strapCanvas.toDataURL('image/png'),
  };
}
