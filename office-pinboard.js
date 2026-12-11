// Asset: office_pinboard | Pack: office_tech | OpenPoly3D V1.0 Recipe
// Wall-mountable stylized office cork pinboard with recessed frame, pinned Kanban/calendar cards, sticky notes, yarn links, optional LED gallery light, and pushpin tray.

export const meta = {
  id: 'office_pinboard',
  name: 'Office Cork Pinboard',
  pack: 'office_tech',
  archetype: 'ergonomic_furniture',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.72,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['wall_mountable', 'office_display', 'customizable_colorway', 'night_illuminated'],
  sceneTags: ['office', 'pinboard', 'corkboard', 'bulletin', 'workstation', 'notes', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    wall_mount: 'Rear French cleat anchor on -Z face for flush wall mounting',
    top_stack: 'Top frame center for clip-on signs, mini plants, or desk figurines',
    slot_1: 'Lower accessory tray slot for pushpin jars, markers, or erasers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'warm_oak',
      options: ['warm_oak', 'anodized_silver', 'studio_charcoal']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boardWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.20,
      min: 0.85,
      max: 1.55,
      step: 0.05
    },
    hasGalleryLight: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasPinTray: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    },
    scale: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.80,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Warm Oak Studio Board',
      values: { colorway: 'warm_oak', accentColor: '', boardWidth: 1.20, hasGalleryLight: true, hasPinTray: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Aluminum Mini Board',
      values: { colorway: 'anodized_silver', accentColor: '', boardWidth: 0.85, hasGalleryLight: false, hasPinTray: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Charcoal War Room',
      values: { colorway: 'studio_charcoal', accentColor: '', boardWidth: 1.55, hasGalleryLight: true, hasPinTray: true, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Late Night Sprint Board',
      values: { colorway: 'studio_charcoal', accentColor: '#FF9E2C', boardWidth: 1.30, hasGalleryLight: true, hasPinTray: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Clean Silver Tray Board',
      values: { colorway: 'anodized_silver', accentColor: '#00E5FF', boardWidth: 1.10, hasGalleryLight: false, hasPinTray: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'office_ergonomic_desk',
    'office_swivel_chair',
    'office_filing_cabinet',
    'office_whiteboard_easel'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, rand, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['warm_oak', 'anodized_silver', 'studio_charcoal'], 'warm_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boardWidth = clamp(options.boardWidth, 0.85, 1.55, 1.20);
  const hasGalleryLight = options.hasGalleryLight !== undefined ? Boolean(options.hasGalleryLight) : true;
  const hasPinTray = options.hasPinTray !== undefined ? Boolean(options.hasPinTray) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, boardWidth, hasGalleryLight, hasPinTray, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    warm_oak:        { frame: '#9C6B3F', frameRough: 0.72, frameMetal: 0.03, cork: '#C69764', hardware: '#D4A24C', rear: '#6E4726', glow: '#FF9E2C' },
    anodized_silver: { frame: '#B8C4D0', frameRough: 0.30, frameMetal: 0.52, cork: '#CEA372', hardware: '#525964', rear: '#7A828E', glow: '#00E5FF' },
    studio_charcoal: { frame: '#3A414A', frameRough: 0.46, frameMetal: 0.32, cork: '#B98A58', hardware: '#D4A24C', rear: '#2B3038', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.warm_oak;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const boardW = boardWidth * S;
  const boardH = 0.82 * S;
  const frameD = 0.056 * S;
  const frameBorder = 0.054 * S;
  const recessD = 0.024 * S;
  const innerW = boardW - frameBorder * 2;
  const innerH = boardH - frameBorder * 2;
  const boardCenterY = boardH * 0.5;
  const corkFrontZ = frameD * 0.5 - recessD + 0.014 * S;
  const trayW = boardW * 0.78;
  const trayH = 0.030 * S;
  const trayD = 0.086 * S;
  const smooth = clamp(roleProfile?.smoothness, 2.2, 2.65, 2.45);
  const L = strictLayout({
    S, boardW, boardH, frameD, frameBorder, recessD, innerW, innerH,
    boardCenterY, corkFrontZ, trayW, trayH, trayD, smooth
  });

  const matFrame = makeMat('mat_pinboard_frame', 'primary_surface', {
    color: pal.frame, roughness: pal.frameRough, metalness: pal.frameMetal, hdrMetalness: pal.frameMetal > 0.2 ? 0.86 : 0.08
  });
  const matCork = makeMat('mat_pinboard_cork', 'wood_natural', {
    color: pal.cork, roughness: 0.86, metalness: 0.01, microKind: 'cork'
  });
  const matHardware = makeMat('mat_pinboard_hardware', 'metal_hardware', {
    color: pal.hardware, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRear = makeMat('mat_pinboard_rear', 'wood_natural', {
    color: pal.rear, roughness: 0.78, metalness: 0.02
  });
  const matRubber = makeMat('mat_pinboard_rubber', 'secondary_trim', {
    color: '#2E333B', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matPaper = makeMat('mat_pinboard_paper', 'secondary_trim', {
    color: '#FFF6E5', roughness: 0.82, metalness: 0.0, microKind: 'cloth'
  });
  const matStickyYellow = makeMat('mat_sticky_yellow', 'cloth_accent', { color: '#FFE066', roughness: 0.78, metalness: 0.0 });
  const matStickyCoral = makeMat('mat_sticky_coral', 'cloth_accent', { color: '#FF8A80', roughness: 0.78, metalness: 0.0 });
  const matStickyMint = makeMat('mat_sticky_mint', 'cloth_accent', { color: '#7AE582', roughness: 0.78, metalness: 0.0 });
  const matStickyBlue = makeMat('mat_sticky_blue', 'cloth_accent', { color: '#74C0FC', roughness: 0.78, metalness: 0.0 });
  const matPinRed = makeMat('mat_pushpin_red', 'secondary_trim', { color: '#C93B4B', roughness: 0.26, metalness: 0.04 });
  const matPinBlue = makeMat('mat_pushpin_blue', 'secondary_trim', { color: '#2F6FD6', roughness: 0.26, metalness: 0.04 });
  const matPinGreen = makeMat('mat_pushpin_green', 'secondary_trim', { color: '#3B8C5A', roughness: 0.26, metalness: 0.04 });
  const matYarn = makeMat('mat_pinboard_yarn', 'cloth_accent', { color: '#C93B4B', roughness: 0.84, metalness: 0.0, microKind: 'cloth_fold' });
  const matGlow = makeMat('mat_pinboard_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.05,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.18,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
    const p = PALETTES[applied.colorway] || PALETTES.warm_oak;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_pinboard_frame) {
      matByName.mat_pinboard_frame.color.set(p.frame);
      setBasePbr(matByName.mat_pinboard_frame, { roughness: p.frameRough, metalness: p.frameMetal, hdrMetalness: p.frameMetal > 0.2 ? 0.86 : 0.08 });
    }
    if (matByName.mat_pinboard_cork) matByName.mat_pinboard_cork.color.set(p.cork);
    if (matByName.mat_pinboard_hardware) matByName.mat_pinboard_hardware.color.set(p.hardware);
    if (matByName.mat_pinboard_rear) matByName.mat_pinboard_rear.color.set(p.rear);
    if (matByName.mat_pinboard_glow) {
      matByName.mat_pinboard_glow.color.set(gHex);
      setDayEmissive(matByName.mat_pinboard_glow, gHex, 0.18);
      setNightEmissive(matByName.mat_pinboard_glow, gHex, 1.55);
    }
  });

  const frameGeo = makeRecessedPanel(L.boardW, L.boardH, L.frameD, L.frameBorder, L.recessD, 0.011 * S, { upAxis: '+z' });
  const frameMesh = markNamedPart(makeMesh('pinboard_frame', frameGeo, matFrame));
  frameMesh.position.set(0, L.boardCenterY, 0);
  animGroup.add(frameMesh);
  frameGeo.dispose();

  const corkGeo = makeRoundedBox(L.innerW + 0.008 * S, L.innerH + 0.008 * S, 0.016 * S, 0.004 * S, 1, L.smooth);
  const corkMesh = markNamedPart(makeMesh('pinboard_cork_surface', corkGeo, matCork));
  corkMesh.position.set(0, L.boardCenterY, L.corkFrontZ - 0.008 * S);
  animGroup.add(corkMesh);
  corkGeo.dispose();

  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.068 * S, L.frameD + 0.012 * S, 0.010 * S, 2, L.smooth));
  const rivetGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const tag = `${sy > 0 ? 't' : 'b'}_${sx > 0 ? 'l' : 'r'}`;
      const cx = sx * (L.boardW * 0.5 - 0.030 * S);
      const cy = L.boardCenterY + sy * (L.boardH * 0.5 - 0.030 * S);
      const corner = makeMesh(`pinboard_corner_${tag}`, cornerGeo, matHardware);
      corner.position.set(cx, cy, 0);
      animGroup.add(corner);

      const rivet = makeMesh(`pinboard_rivet_${tag}`, rivetGeo, matHardware);
      rivet.position.set(cx, cy, L.frameD * 0.5 + 0.008 * S);
      animGroup.add(rivet);
    }
  }
  cornerGeo.dispose();
  rivetGeo.dispose();

  const rearPanelGeo = makeRecessedPanel(L.boardW - 0.12 * S, L.boardH - 0.12 * S, 0.014 * S, 0.024 * S, 0.006 * S, 0.004 * S, { upAxis: '-z' });
  const rearPanel = markNamedPart(makeMesh('pinboard_rear_panel', rearPanelGeo, matRear));
  rearPanel.position.set(0, L.boardCenterY, -L.frameD * 0.5 - 0.003 * S);
  animGroup.add(rearPanel);
  rearPanelGeo.dispose();

  const ribGeo = makeRoundedBox(0.036 * S, L.boardH - 0.16 * S, 0.014 * S, 0.004 * S, 1, L.smooth);
  const flangeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.044 * S, 0.014 * S, 0.005 * S, 1, L.smooth));
  const bumperGeo = new THREE.CylinderGeometry(0.018 * S, 0.020 * S, 0.014 * S, 8);
  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    const rx = sx * (L.boardW * 0.30);
    const rib = makeMesh(`pinboard_rear_rib_${sideTag}`, ribGeo, matRear);
    rib.position.set(rx, L.boardCenterY, -L.frameD * 0.5 - 0.010 * S);
    animGroup.add(rib);

    const flange = makeMesh(`pinboard_mount_flange_${sideTag}`, flangeGeo, matHardware);
    flange.position.set(rx, L.boardCenterY + L.boardH * 0.34, -L.frameD * 0.5 - 0.013 * S);
    animGroup.add(flange);

    const bumper = makeMesh(`pinboard_wall_bumper_${sideTag}`, bumperGeo, matRubber);
    bumper.rotation.x = Math.PI * 0.5;
    bumper.position.set(sx * (L.boardW * 0.38), L.boardCenterY - L.boardH * 0.36, -L.frameD * 0.5 - 0.011 * S);
    animGroup.add(bumper);
  }
  ribGeo.dispose();
  flangeGeo.dispose();
  bumperGeo.dispose();

  const cleatGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boardW * 0.66, 0.038 * S, 0.016 * S, 0.005 * S, 1, L.smooth));
  const cleatMesh = markNamedPart(makeMesh('pinboard_wall_cleat', cleatGeo, matHardware));
  cleatMesh.position.set(0, L.boardCenterY + L.boardH * 0.34, -L.frameD * 0.5 - 0.012 * S);
  animGroup.add(cleatMesh);
  cleatGeo.dispose();

  const matSprintDecal = makeCanvasDecal('mat_decal_sprint', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFF9EE';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#2F6FD6';
    ctx2d.fillRect(0, 0, w, 58);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.fillText('Q4 SPRINT BOARD', 22, 39, w - 44);
    const cols = ['TODO', 'DOING', 'DONE'];
    const colColors = ['#FF8A80', '#FFD166', '#56A846'];
    for (let c = 0; c < 3; c++) {
      const cx = 18 + c * 162;
      ctx2d.fillStyle = '#EAE4D8';
      ctx2d.fillRect(cx, 74, 148, h - 92);
      ctx2d.fillStyle = '#3A414A';
      ctx2d.font = 'bold 18px sans-serif';
      ctx2d.fillText(cols[c], cx + 10, 98, 128);
      for (let r = 0; r < 3; r++) {
        ctx2d.fillStyle = r === 0 ? colColors[c] : '#FFFFFF';
        ctx2d.fillRect(cx + 10, 112 + r * 58, 128, 46);
        ctx2d.fillStyle = '#525964';
        ctx2d.fillRect(cx + 18, 126 + r * 58, 86, 8);
        ctx2d.fillRect(cx + 18, 140 + r * 58, 62, 6);
      }
    }
  }, { width: 512, height: 384, roughness: 0.78, metalness: 0.0 });

  const matScheduleDecal = makeCanvasDecal('mat_decal_schedule', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFFDF7';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.fillRect(0, 0, w, 46);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText('DECEMBER', 18, 31, w - 36);
    ctx2d.strokeStyle = '#D5CEC0';
    ctx2d.lineWidth = 2;
    for (let r = 0; r < 4; r++) {
      for (let c = 0; c < 5; c++) {
        const gx = 16 + c * 45;
        const gy = 62 + r * 44;
        ctx2d.strokeRect(gx, gy, 40, 38);
        if ((r === 1 && c === 2) || (r === 2 && c === 4)) {
          ctx2d.strokeStyle = '#C93B4B';
          ctx2d.lineWidth = 4;
          ctx2d.beginPath();
          ctx2d.arc(gx + 20, gy + 19, 13, 0, Math.PI * 2);
          ctx2d.stroke();
          ctx2d.strokeStyle = '#D5CEC0';
          ctx2d.lineWidth = 2;
        }
      }
    }
  }, { width: 256, height: 256, roughness: 0.78, metalness: 0.0 });

  const matPhotoDecal = makeCanvasDecal('mat_decal_photo', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFFDF8';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#8FD3F4';
    ctx2d.fillRect(18, 18, w - 36, h - 72);
    ctx2d.fillStyle = '#FFD166';
    ctx2d.beginPath();
    ctx2d.arc(w - 64, 58, 22, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#3B8C5A';
    ctx2d.beginPath();
    ctx2d.moveTo(18, h - 54);
    ctx2d.lineTo(92, 92);
    ctx2d.lineTo(164, h - 54);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#2E6F40';
    ctx2d.beginPath();
    ctx2d.moveTo(110, h - 54);
    ctx2d.lineTo(182, 108);
    ctx2d.lineTo(w - 18, h - 54);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#525964';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('TEAM OFFSITE', 24, h - 22, w - 48);
  }, { width: 256, height: 256, roughness: 0.42, metalness: 0.04 });

  const paperZ = L.corkFrontZ + 0.002 * S;
  const sprintW = Math.min(0.32 * S, L.innerW * 0.38);
  const sprintH = 0.23 * S;
  const sprintPos = [-L.innerW * 0.24, L.boardCenterY + L.innerH * 0.18];
  const sprintCard = markNamedPart(makeMesh('pinboard_card_sprint', makeRoundedBox(sprintW, sprintH, 0.008 * S, 0.003 * S, 1, 2.5), matPaper));
  sprintCard.position.set(sprintPos[0], sprintPos[1], paperZ);
  sprintCard.rotation.z = -0.036;
  animGroup.add(sprintCard);
  mountSurfaceDecal('pinboard_decal_sprint', sprintCard, matSprintDecal, [sprintW * 0.92, sprintH * 0.90], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: sprintCard
  });

  const schedW = Math.min(0.24 * S, L.innerW * 0.30);
  const schedH = 0.24 * S;
  const schedPos = [L.innerW * 0.27, L.boardCenterY + L.innerH * 0.16];
  const schedCard = markNamedPart(makeMesh('pinboard_card_schedule', makeRoundedBox(schedW, schedH, 0.008 * S, 0.003 * S, 1, 2.5), matPaper));
  schedCard.position.set(schedPos[0], schedPos[1], paperZ);
  schedCard.rotation.z = 0.030;
  animGroup.add(schedCard);
  mountSurfaceDecal('pinboard_decal_schedule', schedCard, matScheduleDecal, [schedW * 0.90, schedH * 0.90], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: schedCard
  });

  const photoW = Math.min(0.155 * S, L.innerW * 0.21);
  const photoH = 0.185 * S;
  const photoPos = [0, L.boardCenterY - L.innerH * 0.20];
  const photoCard = markNamedPart(makeMesh('pinboard_card_photo', makeRoundedBox(photoW, photoH, 0.008 * S, 0.003 * S, 1, 2.5), matPaper));
  photoCard.position.set(photoPos[0], photoPos[1], paperZ);
  photoCard.rotation.z = -0.068;
  animGroup.add(photoCard);
  mountSurfaceDecal('pinboard_decal_photo', photoCard, matPhotoDecal, [photoW * 0.90, photoH * 0.90], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: photoCard
  });

  const stickyS = Math.min(0.110 * S, L.innerW * 0.145);
  const stickyGeo = makeRoundedBox(stickyS, stickyS, 0.007 * S, 0.003 * S, 1, 2.5);
  const stickySpecs = [
    { id: '1', x: -L.innerW * 0.35, y: L.boardCenterY - L.innerH * 0.22, rot: 0.055 + (rand() - 0.5) * 0.03, mat: matStickyYellow, pinMat: matPinRed },
    { id: '2', x: -L.innerW * 0.18, y: L.boardCenterY - L.innerH * 0.26, rot: -0.048 + (rand() - 0.5) * 0.03, mat: matStickyCoral, pinMat: matPinBlue },
    { id: '3', x: L.innerW * 0.19, y: L.boardCenterY - L.innerH * 0.25, rot: 0.042 + (rand() - 0.5) * 0.03, mat: matStickyMint, pinMat: matPinRed },
    { id: '4', x: L.innerW * 0.36, y: L.boardCenterY - L.innerH * 0.19, rot: -0.062 + (rand() - 0.5) * 0.03, mat: matStickyBlue, pinMat: matPinGreen }
  ];
  for (const st of stickySpecs) {
    const note = makeMesh(`pinboard_sticky_${st.id}`, stickyGeo, st.mat);
    note.position.set(st.x, st.y, paperZ);
    note.rotation.z = st.rot;
    animGroup.add(note);
  }
  stickyGeo.dispose();

  const rPin = 0.012 * S;
  const pinGeo = makeLatheProfile([
    [0, 0], [0.003 * S, 0.002 * S], [rPin * 0.95, 0.006 * S], [rPin * 0.55, 0.014 * S],
    [rPin * 0.88, 0.022 * S], [rPin * 0.68, 0.026 * S], [0, 0.027 * S]
  ], 10);
  const pinAnchors = [
    { id: 'sprint', x: sprintPos[0], y: sprintPos[1] + sprintH * 0.42, mat: matPinRed },
    { id: 'sched', x: schedPos[0], y: schedPos[1] + schedH * 0.42, mat: matPinBlue },
    { id: 'photo', x: photoPos[0] + 0.005 * S, y: photoPos[1] + photoH * 0.41, mat: matHardware },
    ...stickySpecs.map((st) => ({ id: `sticky_${st.id}`, x: st.x, y: st.y + stickyS * 0.38, mat: st.pinMat }))
  ];
  for (const pa of pinAnchors) {
    const pin = makeMesh(`pinboard_pushpin_${pa.id}`, pinGeo, pa.mat);
    pin.rotation.x = Math.PI * 0.5;
    pin.position.set(pa.x, pa.y, L.corkFrontZ + 0.004 * S);
    animGroup.add(pin);
  }
  pinGeo.dispose();

  const yarnZ = L.corkFrontZ + 0.014 * S;
  const yarn1Geo = makeTaperedTube([
    [pinAnchors[0].x, pinAnchors[0].y, yarnZ],
    [(pinAnchors[0].x + pinAnchors[2].x) * 0.5, (pinAnchors[0].y + pinAnchors[2].y) * 0.5 - 0.045 * S, yarnZ + 0.005 * S],
    [pinAnchors[2].x, pinAnchors[2].y, yarnZ]
  ], 0.0032 * S, 12, 6);
  const yarn2Geo = makeTaperedTube([
    [pinAnchors[2].x, pinAnchors[2].y, yarnZ],
    [(pinAnchors[2].x + pinAnchors[1].x) * 0.5, (pinAnchors[2].y + pinAnchors[1].y) * 0.5 - 0.038 * S, yarnZ + 0.005 * S],
    [pinAnchors[1].x, pinAnchors[1].y, yarnZ]
  ], 0.0032 * S, 12, 6);
  animGroup.add(makeMesh('pinboard_yarn_1', yarn1Geo, matYarn, false), makeMesh('pinboard_yarn_2', yarn2Geo, matYarn, false));
  yarn1Geo.dispose();
  yarn2Geo.dispose();

  if (hasGalleryLight) {
    const lampSpanX = L.boardW * 0.22;
    const lampBarW = L.boardW * 0.56;
    const lampY = L.boardH + 0.078 * S;
    const lampZ = L.frameD * 0.5 + 0.115 * S;
    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.032 * S, L.frameD + 0.016 * S, 0.008 * S, 1, L.smooth));
    for (const sx of [-1, 1]) {
      const sideTag = sx > 0 ? 'l' : 'r';
      const armX = sx * lampSpanX;
      const clampMesh = makeMesh(`pinboard_light_clamp_${sideTag}`, clampGeo, matHardware);
      clampMesh.position.set(armX, L.boardH - 0.004 * S, 0);
      animGroup.add(clampMesh);

      const armGeo = makeTaperedTube([
        [armX, L.boardH + 0.006 * S, 0],
        [armX, L.boardH + 0.072 * S, 0.016 * S],
        [armX, lampY + 0.012 * S, lampZ * 0.62],
        [armX, lampY, lampZ]
      ], 0.009 * S, 12, 8);
      animGroup.add(makeMesh(`pinboard_light_arm_${sideTag}`, armGeo, matHardware));
      armGeo.dispose();
    }
    clampGeo.dispose();

    const barGeo = bakeConvexEdgeHighlight(makeRoundedBox(lampBarW, 0.034 * S, 0.046 * S, 0.011 * S, 2, L.smooth));
    const barMesh = markNamedPart(makeMesh('pinboard_light_bar', barGeo, matHardware));
    barMesh.position.set(0, lampY, lampZ);
    barMesh.rotation.x = 0.26;
    animGroup.add(barMesh);
    barGeo.dispose();

    const glowGeo = makeRoundedBox(lampBarW * 0.88, 0.010 * S, 0.022 * S, 0.004 * S, 1, 2.5);
    const glowMesh = markNamedPart(makeMesh('pinboard_light_diffuser', glowGeo, matGlow, false));
    glowMesh.position.set(0, lampY - 0.014 * S, lampZ - 0.004 * S);
    glowMesh.rotation.x = 0.26;
    animGroup.add(glowMesh);
    glowGeo.dispose();
  }

  if (hasPinTray) {
    const trayY = L.trayH * 0.5 + 0.010 * S;
    const trayZ = L.frameD * 0.5 + L.trayD * 0.5 - 0.008 * S;
    const trayGeo = makeRecessedPanel(L.trayW, L.trayH, L.trayD, 0.010 * S, 0.014 * S, 0.005 * S, { upAxis: '+y' });
    const trayMesh = markNamedPart(makeMesh('pinboard_pin_tray', trayGeo, matHardware));
    trayMesh.position.set(0, trayY, trayZ);
    animGroup.add(trayMesh);
    trayGeo.dispose();

    const brkGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.028 * S, L.trayD * 0.72, 0.005 * S, 1, L.smooth));
    for (const sx of [-1, 1]) {
      const brk = makeMesh(`pinboard_tray_bracket_${sx > 0 ? 'l' : 'r'}`, brkGeo, matHardware);
      brk.position.set(sx * (L.trayW * 0.34), trayY - 0.014 * S, L.frameD * 0.5 + L.trayD * 0.26);
      animGroup.add(brk);
    }
    brkGeo.dispose();

    const rCup = 0.024 * S;
    const cupGeo = makeLatheProfile([[0, 0], [rCup * 0.86, 0], [rCup, 0.044 * S], [rCup * 0.82, 0.044 * S], [rCup * 0.76, 0.008 * S], [0, 0.008 * S]], 12);
    const cupMesh = markNamedPart(makeMesh('pinboard_pushpin_cup', cupGeo, matFrame));
    cupMesh.position.set(-L.trayW * 0.32, trayY + 0.002 * S, trayZ);
    animGroup.add(cupMesh);
    cupGeo.dispose();

    const rMarker = 0.010 * S;
    const markerGeo = makeLatheProfile([[0, 0], [rMarker, 0.004 * S], [rMarker, 0.110 * S], [0, 0.112 * S]], 10);
    const markerBody = makeMesh('pinboard_marker_body', markerGeo, matPaper);
    markerBody.rotation.z = -Math.PI * 0.5;
    markerBody.position.set(L.trayW * 0.10, trayY + rMarker + 0.002 * S, trayZ);
    animGroup.add(markerBody);
    markerGeo.dispose();

    const capGeo = makeLatheProfile([[0, 0], [rMarker * 1.12, 0.002 * S], [rMarker * 1.06, 0.036 * S], [0, 0.038 * S]], 10);
    const markerCap = makeMesh('pinboard_marker_cap', capGeo, matPinBlue);
    markerCap.rotation.z = -Math.PI * 0.5;
    markerCap.position.set(L.trayW * 0.10 + 0.104 * S, trayY + rMarker + 0.002 * S, trayZ);
    animGroup.add(markerCap);
    capGeo.dispose();
  }

  addSocket('wall_mount', animGroup, [0, L.boardCenterY + L.boardH * 0.34, -L.frameD * 0.5 - 0.020 * S], [0, Math.PI, 0], {
    accepts: ['prop_small'], provides: 'wall_mount'
  });
  addSocket('top_stack', animGroup, [0, L.boardH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, L.trayH + 0.012 * S, L.frameD * 0.5 + L.trayD * 0.45], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_office_pinboard',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'bottom-only',
    rigMetrics: {}
  });
}