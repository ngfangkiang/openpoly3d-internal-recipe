// Asset: office_cork_board | Pack: office_tech | OpenPoly3D V1.0 Recipe
// Wall-mounted ergonomic office cork bulletin board with recessed oak/anodized frame,
// tactile pinned sprint notes, decals, bottom accessory tray, and localized night task light.

export const meta = {
  id: 'office_cork_board',
  name: 'Office Cork Board',
  pack: 'office_tech',
  archetype: 'ergonomic_furniture',
  rigClass: 'static_diorama',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.72,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_wall', 'bulletin_display', 'customizable_colorway', 'night_accent_light'],
  sceneTags: ['office', 'corkboard', 'bulletin', 'pinboard', 'workspace', 'wall_mount', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    wall_mount: 'Rear wall mounting anchor centered on the board back plane',
    slot_1: 'Upper-right cork surface pin slot for additional notices or cards',
    slot_2: 'Lower-left cork surface pin slot for memos or badges',
    top_stack: 'Tray or frame ledge anchor for small desk accessories'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'natural_oak',
      options: ['natural_oak', 'anodized_slate', 'espresso_brass']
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
    noteDensity: {
      type: 'select',
      group: 'structure',
      default: 'busy_sprint',
      options: ['clean_minimal', 'busy_sprint', 'archive_full']
    },
    hasBottomTray: {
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
      label: 'Natural Oak Sprint Board',
      values: { colorway: 'natural_oak', accentColor: '', boardWidth: 1.20, noteDensity: 'busy_sprint', hasBottomTray: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Minimal Pinboard',
      values: { colorway: 'anodized_slate', accentColor: '', boardWidth: 0.85, noteDensity: 'clean_minimal', hasBottomTray: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Executive Archive Board',
      values: { colorway: 'espresso_brass', accentColor: '', boardWidth: 1.55, noteDensity: 'archive_full', hasBottomTray: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Late Night Studio Board',
      values: { colorway: 'anodized_slate', accentColor: '#00E5FF', boardWidth: 1.25, noteDensity: 'busy_sprint', hasBottomTray: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Gallery Notice Board',
      values: { colorway: 'espresso_brass', accentColor: '#FF9E2C', boardWidth: 1.35, noteDensity: 'clean_minimal', hasBottomTray: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'office_ergonomic_chair',
    'desk_organizer_caddy',
    'rolling_whiteboard_easel',
    'modern_monitor_stand'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['natural_oak', 'anodized_slate', 'espresso_brass'], 'natural_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boardWidth = clamp(options.boardWidth, 0.85, 1.55, 1.20);
  const noteDensity = pick(options.noteDensity, ['clean_minimal', 'busy_sprint', 'archive_full'], 'busy_sprint');
  const hasBottomTray = options.hasBottomTray !== undefined ? Boolean(options.hasBottomTray) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, boardWidth, noteDensity, hasBottomTray, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    natural_oak:    { frame: '#A47143', cork: '#BE8A56', metal: '#B8C4D0', back: '#6E4F33', pin: '#D9434E', glow: '#FFF0C2' },
    anodized_slate: { frame: '#3C434E', cork: '#B3804E', metal: '#9AA6B4', back: '#2A2F38', pin: '#2F6FD6', glow: '#00E5FF' },
    espresso_brass: { frame: '#4E3320', cork: '#B6824C', metal: '#D4A24C', back: '#382416', pin: '#3B8C5A', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.natural_oak;
  const pinHex = resolveHex(accentColor, pal.pin);
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const bW = boardWidth * S;
  const bH = Math.max(0.68, boardWidth * 0.68) * S;
  const frameD = 0.044 * S;
  const frameRim = 0.052 * S;
  const recessD = 0.024 * S;
  const backOffsetZ = 0.010 * S;
  const frameCenterZ = backOffsetZ + frameD * 0.5;
  const innerW = bW - frameRim * 2.04;
  const innerH = bH - frameRim * 2.04;
  const corkD = 0.016 * S;
  const corkCenterZ = backOffsetZ + frameD - recessD + corkD * 0.5 + 0.002 * S;
  const corkFrontZ = corkCenterZ + corkD * 0.5;
  const trayW = bW * 0.62;
  const trayH = 0.028 * S;
  const trayD = 0.072 * S;
  const lightW = bW * 0.44;
  const rRivet = 0.0075 * S;
  const rPinHead = 0.0105 * S;
  const rPinNeedle = 0.0024 * S;

  const L = strictLayout({
    S, bW, bH, frameD, frameRim, recessD, backOffsetZ, frameCenterZ,
    innerW, innerH, corkD, corkCenterZ, corkFrontZ,
    trayW, trayH, trayD, lightW, rRivet, rPinHead, rPinNeedle
  });

  const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.6, 2.45);

  const matFrame = makeMat('mat_board_frame', 'wood_natural', {
    color: pal.frame, roughness: 0.70, metalness: 0.04, weathering: roleProfile.weatheringPreset
  });
  const matCork = makeMat('mat_cork_surface', 'primary_surface', {
    color: pal.cork, roughness: 0.88, metalness: 0.0, microTexture: true, microKind: 'cork', normalScale: 0.85
  });
  const matMetal = makeMat('mat_board_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matSteel = makeMat('mat_pin_steel', 'metal_hardware', {
    color: '#CFD8E3', roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92
  });
  const matBack = makeMat('mat_board_back', 'secondary_trim', {
    color: pal.back, roughness: 0.82, metalness: 0.02, microTexture: true, microKind: 'wood'
  });
  const matRubber = makeMat('mat_wall_bumper', 'secondary_trim', {
    color: '#2B3038', roughness: 0.86, metalness: 0.02, microTexture: true, microKind: 'rubber'
  });
  const matPaper = makeMat('mat_paper_white', 'cloth_accent', {
    color: '#F7F3E9', roughness: 0.84, metalness: 0.0
  });
  const matStickyY = makeMat('mat_sticky_yellow', 'cloth_accent', {
    color: '#F6DC6B', roughness: 0.78, metalness: 0.0
  });
  const matStickyC = makeMat('mat_sticky_coral', 'cloth_accent', {
    color: '#F28A8A', roughness: 0.78, metalness: 0.0
  });
  const matStickyM = makeMat('mat_sticky_mint', 'cloth_accent', {
    color: '#7AD7C4', roughness: 0.78, metalness: 0.0
  });
  const matPinAccent = makeMat('mat_pin_accent', 'secondary_trim', {
    color: pinHex, roughness: 0.24, metalness: 0.14
  });
  const matPinBlue = makeMat('mat_pin_blue', 'secondary_trim', {
    color: '#2F6FD6', roughness: 0.24, metalness: 0.14
  });
  const matPinAmber = makeMat('mat_pin_amber', 'secondary_trim', {
    color: '#E89B2D', roughness: 0.24, metalness: 0.14
  });
  const matYarn = makeMat('mat_link_yarn', 'cloth_accent', {
    color: '#C93B4B', roughness: 0.86, metalness: 0.0, microTexture: true, microKind: 'cloth_fold'
  });
  const matLed = makeMat('mat_task_led', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.04,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.12,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.natural_oak;
    const pHex = rHex(applied.accentColor, p.pin);
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_board_frame) matByName.mat_board_frame.color.set(p.frame);
    if (matByName.mat_cork_surface) matByName.mat_cork_surface.color.set(p.cork);
    if (matByName.mat_board_metal) matByName.mat_board_metal.color.set(p.metal);
    if (matByName.mat_board_back) matByName.mat_board_back.color.set(p.back);
    if (matByName.mat_pin_accent) matByName.mat_pin_accent.color.set(pHex);
    if (matByName.mat_task_led) {
      matByName.mat_task_led.color.set(gHex);
      setDayEmissive(matByName.mat_task_led, gHex, 0.12);
      setNightEmissive(matByName.mat_task_led, gHex, 1.45);
    }
  });

  // 1. Primary recessed frame & cork board core
  const frameGeo = makeRecessedPanel(L.bW, L.bH, L.frameD, L.frameRim, L.recessD, 0.011 * S, { upAxis: '+z' });
  const frameMesh = markNamedPart(makeMesh('corkboard_frame', frameGeo, matFrame));
  frameMesh.position.set(0, L.bH * 0.5, L.frameCenterZ);
  animGroup.add(frameMesh);
  frameGeo.dispose();

  const corkGeo = makeRoundedBox(L.innerW, L.innerH, L.corkD, 0.004 * S, 1, 2.8);
  const corkMesh = markNamedPart(makeMesh('corkboard_cork_core', corkGeo, matCork));
  corkMesh.position.set(0, L.bH * 0.5, L.corkCenterZ);
  animGroup.add(corkMesh);
  corkGeo.dispose();

  // 2. Chunky corner reinforcement brackets & rivets
  const bracketHGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.024 * S, L.frameD + 0.010 * S, 0.006 * S, 1, smoothVal));
  const bracketVGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.088 * S, L.frameD + 0.010 * S, 0.006 * S, 1, smoothVal));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`;
      const cx = sx * (L.bW * 0.5 - 0.036 * S);
      const cy = L.bH * 0.5 + sy * (L.bH * 0.5 - 0.036 * S);
      const bh = makeMesh(`corner_bracket_h_${tag}`, bracketHGeo, matMetal);
      bh.position.set(cx, L.bH * 0.5 + sy * (L.bH * 0.5 - 0.008 * S), L.frameCenterZ);
      const bv = makeMesh(`corner_bracket_v_${tag}`, bracketVGeo, matMetal);
      bv.position.set(sx * (L.bW * 0.5 - 0.008 * S), cy, L.frameCenterZ);
      const r1 = makeMesh(`corner_rivet_a_${tag}`, rivetGeo, matSteel);
      r1.position.set(sx * (L.bW * 0.5 - 0.022 * S), L.bH * 0.5 + sy * (L.bH * 0.5 - 0.014 * S), L.backOffsetZ + L.frameD + 0.006 * S);
      const r2 = makeMesh(`corner_rivet_b_${tag}`, rivetGeo, matSteel);
      r2.position.set(sx * (L.bW * 0.5 - 0.062 * S), L.bH * 0.5 + sy * (L.bH * 0.5 - 0.014 * S), L.backOffsetZ + L.frameD + 0.006 * S);
      animGroup.add(bh, bv, r1, r2);
    }
  }
  bracketHGeo.dispose(); bracketVGeo.dispose(); rivetGeo.dispose();

  // 3. Rear backing board, keyhole wall-hangers & corner bumpers (Back-3/4 detail)
  const backPanelGeo = makeRoundedBox(L.bW - 0.06 * S, L.bH - 0.06 * S, 0.010 * S, 0.004 * S, 1, 2.8);
  const backPanel = markNamedPart(makeMesh('corkboard_rear_backing', backPanelGeo, matBack));
  backPanel.position.set(0, L.bH * 0.5, L.backOffsetZ - 0.001 * S);
  animGroup.add(backPanel);
  backPanelGeo.dispose();

  const bumperGeo = new THREE.CylinderGeometry(0.015 * S, 0.017 * S, 0.010 * S, 8);
  const hangerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.036 * S, 0.009 * S, 0.003 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const bumper = makeMesh(`rear_bumper_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, bumperGeo, matRubber);
      bumper.rotation.x = Math.PI * 0.5;
      bumper.position.set(sx * (L.bW * 0.5 - 0.055 * S), L.bH * 0.5 + sy * (L.bH * 0.5 - 0.055 * S), 0.005 * S);
      animGroup.add(bumper);
    }
    const hanger = markNamedPart(makeMesh(`rear_hanger_${sx > 0 ? 'l' : 'r'}`, hangerGeo, matMetal));
    hanger.position.set(sx * (L.bW * 0.34), L.bH - 0.075 * S, 0.0045 * S);
    animGroup.add(hanger);
  }
  bumperGeo.dispose(); hangerGeo.dispose();
  makeStrutBetween('rear_mounting_cleat', [-L.bW * 0.34, L.bH - 0.075 * S, 0.006 * S], [L.bW * 0.34, L.bH - 0.075 * S, 0.006 * S], 0.006 * S, matMetal, { parent: animGroup, embed: 0.008 * S });

  // 4. Integrated overhead slim LED gallery task light bar
  const lightY = L.bH + 0.052 * S;
  const lightZ = L.backOffsetZ + L.frameD + 0.088 * S;
  const lightBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.lightW, 0.022 * S, 0.034 * S, 0.008 * S, 2, smoothVal));
  const lightBar = markNamedPart(makeMesh('board_task_light_bar', lightBarGeo, matMetal));
  lightBar.position.set(0, lightY, lightZ);
  lightBar.rotation.x = 0.22;
  animGroup.add(lightBar);
  lightBarGeo.dispose();

  const ledGeo = makeRoundedBox(L.lightW * 0.88, 0.008 * S, 0.016 * S, 0.003 * S, 1, 2.6);
  const ledStrip = markNamedPart(makeMesh('board_task_led_strip', ledGeo, matLed, false));
  ledStrip.position.set(0, lightY - 0.010 * S, lightZ - 0.002 * S);
  ledStrip.rotation.x = 0.22;
  animGroup.add(ledStrip);
  ledGeo.dispose();

  for (const sx of [-1, 1]) {
    const ax = sx * L.lightW * 0.36;
    makeStrutBetween(`light_arm_back_${sx > 0 ? 'l' : 'r'}`, [ax, L.bH - 0.012 * S, L.frameCenterZ], [ax, lightY + 0.006 * S, L.frameCenterZ + 0.018 * S], 0.007 * S, matMetal, { parent: animGroup, embed: 0.012 * S });
    makeStrutBetween(`light_arm_fwd_${sx > 0 ? 'l' : 'r'}`, [ax, lightY + 0.006 * S, L.frameCenterZ + 0.018 * S], [ax, lightY, lightZ], 0.0065 * S, matMetal, { parent: animGroup, embed: 0.012 * S });
  }

  // 5. Sculpted pushpin geometry shared across all pinned notes
  const pinHeadGeo = makeLatheProfile([
    [0, 0], [L.rPinHead * 0.72, 0], [L.rPinHead * 0.85, 0.004 * S],
    [L.rPinHead * 0.48, 0.011 * S], [L.rPinHead * 0.96, 0.018 * S],
    [L.rPinHead * 0.90, 0.022 * S], [0, 0.023 * S]
  ], 10);
  const pinNeedleGeo = new THREE.CylinderGeometry(L.rPinNeedle * 0.6, L.rPinNeedle, 0.016 * S, 6);
  const pinMats = [matPinAccent, matPinBlue, matPinAmber];

  // 6. Hero Sprint Kanban A4 Sheet (always present)
  const sheetW = 0.24 * S;
  const sheetH = 0.31 * S;
  const sheetX = -L.innerW * 0.26;
  const sheetY = L.bH * 0.56;
  const sheetZ = L.corkFrontZ + 0.0045 * S;
  const sheetGeo = makeRoundedBox(sheetW, sheetH, 0.005 * S, 0.002 * S, 1, 2.8);
  const sprintSheet = markNamedPart(makeMesh('pinned_sprint_sheet', sheetGeo, matPaper));
  sprintSheet.position.set(sheetX, sheetY, sheetZ);
  sprintSheet.rotation.z = 0.035;
  animGroup.add(sprintSheet);
  sheetGeo.dispose();

  const matSprintDecal = makeCanvasDecal('mat_sprint_sheet_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F7F3E9';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#2B3A4E';
    ctx2d.fillRect(16, 16, w - 32, 40);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('Q4 SPRINT PLAN', w * 0.5, 43, w - 48);
    const rows = [
      { y: 80, col: '#2F6FD6', label: 'UI POLISH' },
      { y: 126, col: '#3B8C5A', label: 'API SYNC' },
      { y: 172, col: '#E89B2D', label: 'QA AUDIT' },
      { y: 218, col: '#C93B4B', label: 'LAUNCH' }
    ];
    for (const r of rows) {
      ctx2d.strokeStyle = '#6A7380';
      ctx2d.lineWidth = 3;
      ctx2d.strokeRect(22, r.y, 20, 20);
      ctx2d.fillStyle = r.col;
      ctx2d.fillRect(54, r.y + 2, w - 80, 16);
      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.font = 'bold 12px sans-serif';
      ctx2d.textAlign = 'left';
      ctx2d.fillText(r.label, 62, r.y + 14, w - 96);
    }
    ctx2d.fillStyle = '#D5CEC0';
    ctx2d.fillRect(22, 266, w - 44, 6);
    ctx2d.fillRect(22, 284, w - 90, 6);
  }, { width: 256, height: 320, roughness: 0.78, metalness: 0.0 });

  mountSurfaceDecal('sprint_sheet_graphic', sprintSheet, matSprintDecal, [sheetW * 0.94, sheetH * 0.94], {
    face: '+z', surfaceOffset: 0.003 * S, parent: animGroup
  });

  const sprintPinPos = [sheetX - 0.005 * S, sheetY + sheetH * 0.42, L.corkFrontZ];
  const sprintPinHead = makeMesh('pin_head_sprint', pinHeadGeo, matPinAccent);
  sprintPinHead.rotation.x = Math.PI * 0.5;
  sprintPinHead.position.set(sprintPinPos[0], sprintPinPos[1], L.corkFrontZ + 0.006 * S);
  const sprintPinNeedle = makeMesh('pin_needle_sprint', pinNeedleGeo, matSteel);
  sprintPinNeedle.rotation.x = Math.PI * 0.5;
  sprintPinNeedle.position.set(sprintPinPos[0], sprintPinPos[1], L.corkFrontZ);
  animGroup.add(sprintPinHead, sprintPinNeedle);

  // 7. Secondary Calendar Card & Polaroid Photo (busy_sprint & archive_full)
  let calPinPos = null;
  let photoPinPos = null;
  if (noteDensity !== 'clean_minimal') {
    const calW = 0.21 * S;
    const calH = 0.22 * S;
    const calX = L.innerW * 0.25;
    const calY = L.bH * 0.62;
    const calGeo = makeRoundedBox(calW, calH, 0.005 * S, 0.002 * S, 1, 2.8);
    const calCard = markNamedPart(makeMesh('pinned_calendar_card', calGeo, matPaper));
    calCard.position.set(calX, calY, L.corkFrontZ + 0.005 * S);
    calCard.rotation.z = -0.04;
    animGroup.add(calCard);
    calGeo.dispose();

    const matCalDecal = makeCanvasDecal('mat_calendar_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.fillStyle = '#C93B4B';
      ctx2d.fillRect(0, 0, w, 54);
      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.font = 'bold 26px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('DEC 2026', w * 0.5, 37, w - 24);
      ctx2d.strokeStyle = '#D0D6DE';
      ctx2d.lineWidth = 2;
      for (let gx = 0; gx < 5; gx++) {
        for (let gy = 0; gy < 4; gy++) {
          ctx2d.strokeRect(18 + gx * 44, 68 + gy * 40, 38, 34);
        }
      }
      ctx2d.strokeStyle = '#C93B4B';
      ctx2d.lineWidth = 5;
      ctx2d.beginPath();
      ctx2d.arc(18 + 2 * 44 + 19, 68 + 1 * 40 + 17, 15, 0, Math.PI * 2);
      ctx2d.stroke();
    }, { width: 256, height: 256, roughness: 0.78, metalness: 0.0 });

    mountSurfaceDecal('calendar_card_graphic', calCard, matCalDecal, [calW * 0.94, calH * 0.94], {
      face: '+z', surfaceOffset: 0.003 * S, parent: animGroup
    });

    calPinPos = [calX + 0.004 * S, calY + calH * 0.40, L.corkFrontZ];
    const cHead = makeMesh('pin_head_calendar', pinHeadGeo, matPinBlue);
    cHead.rotation.x = Math.PI * 0.5;
    cHead.position.set(calPinPos[0], calPinPos[1], L.corkFrontZ + 0.006 * S);
    const cNeedle = makeMesh('pin_needle_calendar', pinNeedleGeo, matSteel);
    cNeedle.rotation.x = Math.PI * 0.5;
    cNeedle.position.set(calPinPos[0], calPinPos[1], L.corkFrontZ);
    animGroup.add(cHead, cNeedle);

    // Team snapshot polaroid card
    const phoW = 0.145 * S;
    const phoH = 0.175 * S;
    const phoX = L.innerW * 0.02;
    const phoY = L.bH * 0.34;
    const phoGeo = makeRoundedBox(phoW, phoH, 0.005 * S, 0.002 * S, 1, 2.8);
    const photoCard = markNamedPart(makeMesh('pinned_team_photo', phoGeo, matPaper));
    photoCard.position.set(phoX, phoY, L.corkFrontZ + 0.006 * S);
    photoCard.rotation.z = -0.08;
    animGroup.add(photoCard);
    phoGeo.dispose();

    const matPhotoDecal = makeCanvasDecal('mat_photo_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#F7F5F0';
      ctx2d.fillRect(0, 0, w, h);
      const grad = ctx2d.createLinearGradient(0, 14, 0, 170);
      grad.addColorStop(0, '#5FA8E6');
      grad.addColorStop(1, '#F6C68A');
      ctx2d.fillStyle = grad;
      ctx2d.fillRect(14, 14, w - 28, 156);
      ctx2d.fillStyle = '#3B6E52';
      ctx2d.beginPath();
      ctx2d.moveTo(14, 170); ctx2d.lineTo(76, 98); ctx2d.lineTo(138, 170);
      ctx2d.closePath(); ctx2d.fill();
      ctx2d.fillStyle = '#2B5440';
      ctx2d.beginPath();
      ctx2d.moveTo(86, 170); ctx2d.lineTo(148, 108); ctx2d.lineTo(w - 14, 170);
      ctx2d.closePath(); ctx2d.fill();
      ctx2d.fillStyle = '#FFF2A6';
      ctx2d.beginPath();
      ctx2d.arc(w - 48, 48, 18, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.fillStyle = '#4A5260';
      ctx2d.font = 'bold 16px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('TEAM OFFSITE', w * 0.5, 206, w - 28);
    }, { width: 192, height: 224, roughness: 0.42, metalness: 0.05 });

    mountSurfaceDecal('team_photo_graphic', photoCard, matPhotoDecal, [phoW * 0.94, phoH * 0.94], {
      face: '+z', surfaceOffset: 0.003 * S, parent: animGroup
    });

    photoPinPos = [phoX + 0.006 * S, phoY + phoH * 0.40, L.corkFrontZ];
    const pHead = makeMesh('pin_head_photo', pinHeadGeo, matPinAmber);
    pHead.rotation.x = Math.PI * 0.5;
    pHead.position.set(photoPinPos[0], photoPinPos[1], L.corkFrontZ + 0.007 * S);
    const pNeedle = makeMesh('pin_needle_photo', pinNeedleGeo, matSteel);
    pNeedle.rotation.x = Math.PI * 0.5;
    pNeedle.position.set(photoPinPos[0], photoPinPos[1], L.corkFrontZ);
    animGroup.add(pHead, pNeedle);
  }

  // 8. Sticky Notes Cluster (scaled by noteDensity)
  const stickyMats = [matStickyY, matStickyC, matStickyM];
  const stickySpecs = [
    { u: 0.02, v: 0.72, rot: -0.06, matIdx: 0, tier: 0 },
    { u: 0.16, v: 0.30, rot: 0.05,  matIdx: 1, tier: 0 },
    { u: -0.28, v: 0.24, rot: -0.04, matIdx: 2, tier: 0 },
    { u: 0.04, v: 0.54, rot: 0.08,  matIdx: 1, tier: 1 },
    { u: 0.31, v: 0.32, rot: -0.07, matIdx: 0, tier: 1 },
    { u: -0.11, v: 0.22, rot: 0.04,  matIdx: 0, tier: 1 },
    { u: -0.36, v: 0.78, rot: -0.09, matIdx: 2, tier: 2 },
    { u: 0.36, v: 0.76, rot: 0.07,  matIdx: 1, tier: 2 },
    { u: 0.22, v: 0.18, rot: -0.05, matIdx: 2, tier: 2 },
    { u: -0.04, v: 0.82, rot: 0.06,  matIdx: 0, tier: 2 }
  ];
  const maxTier = noteDensity === 'clean_minimal' ? 0 : (noteDensity === 'busy_sprint' ? 1 : 2);
  const stickySize = 0.098 * S;
  const stickyGeo = makeRoundedBox(stickySize, stickySize, 0.004 * S, 0.0015 * S, 1, 2.8);

  let stickyIdx = 0;
  for (const sp of stickySpecs) {
    if (sp.tier > maxTier) continue;
    stickyIdx += 1;
    const nx = sp.u * L.innerW;
    const ny = L.frameRim + sp.v * L.innerH;
    const nz = L.corkFrontZ + (0.004 + (stickyIdx % 3) * 0.002) * S;
    const note = makeMesh(`sticky_note_${stickyIdx}`, stickyGeo, stickyMats[sp.matIdx]);
    note.position.set(nx, ny, nz);
    note.rotation.z = sp.rot;
    const pHead = makeMesh(`sticky_pin_head_${stickyIdx}`, pinHeadGeo, pinMats[stickyIdx % pinMats.length]);
    pHead.rotation.x = Math.PI * 0.5;
    pHead.position.set(nx, ny + stickySize * 0.34, nz + 0.002 * S);
    const pNeedle = makeMesh(`sticky_pin_needle_${stickyIdx}`, pinNeedleGeo, matSteel);
    pNeedle.rotation.x = Math.PI * 0.5;
    pNeedle.position.set(nx, ny + stickySize * 0.34, L.corkFrontZ);
    animGroup.add(note, pHead, pNeedle);
  }
  stickyGeo.dispose();

  // 9. Connecting Red Yarn Strings between hero pins (busy_sprint & archive_full)
  if (calPinPos && photoPinPos) {
    const yarnZ = L.corkFrontZ + 0.015 * S;
    const mid1X = (sprintPinPos[0] + calPinPos[0]) * 0.5;
    const mid1Y = (sprintPinPos[1] + calPinPos[1]) * 0.5 - 0.035 * S;
    const yarnGeo1 = makeTaperedTube([
      [sprintPinPos[0], sprintPinPos[1], yarnZ],
      [mid1X, mid1Y, yarnZ + 0.004 * S],
      [calPinPos[0], calPinPos[1], yarnZ]
    ], 0.0026 * S, 10, 6);
    animGroup.add(makeMesh('board_link_yarn_top', yarnGeo1, matYarn));
    yarnGeo1.dispose();

    const mid2X = (sprintPinPos[0] + photoPinPos[0]) * 0.5;
    const mid2Y = (sprintPinPos[1] + photoPinPos[1]) * 0.5 - 0.025 * S;
    const yarnGeo2 = makeTaperedTube([
      [sprintPinPos[0], sprintPinPos[1], yarnZ],
      [mid2X, mid2Y, yarnZ + 0.004 * S],
      [photoPinPos[0], photoPinPos[1], yarnZ]
    ], 0.0026 * S, 10, 6);
    animGroup.add(makeMesh('board_link_yarn_diag', yarnGeo2, matYarn));
    yarnGeo2.dispose();
  }

  // 10. Optional Bottom Accessory Tray + Pushpin Cup & Markers
  if (hasBottomTray) {
    const trayY = L.trayH * 0.5 + 0.006 * S;
    const trayZ = L.backOffsetZ + L.frameD + L.trayD * 0.5 - 0.008 * S;
    const trayGeo = makeRecessedPanel(L.trayW, L.trayH, L.trayD, 0.010 * S, L.trayH * 0.65, 0.004 * S, { upAxis: '+y' });
    const trayMesh = markNamedPart(makeMesh('board_bottom_tray', trayGeo, matMetal));
    trayMesh.position.set(0, trayY, trayZ);
    animGroup.add(trayMesh);
    trayGeo.dispose();

    for (const sx of [-1, 1]) {
      makeStrutBetween(`tray_bracket_${sx > 0 ? 'l' : 'r'}`, [sx * L.trayW * 0.38, 0.016 * S, L.frameCenterZ], [sx * L.trayW * 0.38, trayY - 0.004 * S, trayZ], 0.007 * S, matMetal, { parent: animGroup, embed: 0.010 * S });
    }

    // Small pushpin cup on left of tray
    const cupX = -L.trayW * 0.34;
    const cupY = trayY - L.trayH * 0.14;
    const cupGeo = makeLatheProfile([
      [0, 0], [0.020 * S, 0], [0.024 * S, 0.044 * S], [0.020 * S, 0.044 * S],
      [0.017 * S, 0.008 * S], [0, 0.008 * S]
    ], 12);
    const pinCup = markNamedPart(makeMesh('tray_pushpin_cup', cupGeo, matRubber));
    pinCup.position.set(cupX, cupY, trayZ);
    animGroup.add(pinCup);
    cupGeo.dispose();

    for (const [ci, ox, oz] of [[1, -0.006, 0.004], [2, 0.006, -0.003], [3, 0.0, 0.006]]) {
      const sparePin = makeMesh(`tray_spare_pin_${ci}`, pinHeadGeo, pinMats[ci % pinMats.length]);
      sparePin.position.set(cupX + ox * S, cupY + 0.032 * S, trayZ + oz * S);
      sparePin.rotation.set(0.35 * ci, 0.5 * ci, -0.25);
      animGroup.add(sparePin);
    }

    // Two markers resting in tray
    const markerBodyGeo = makeLatheProfile([
      [0, 0], [0.0085 * S, 0], [0.009 * S, 0.105 * S], [0.006 * S, 0.115 * S], [0, 0.115 * S]
    ], 10);
    const markerCapGeo = makeLatheProfile([
      [0, 0], [0.0096 * S, 0], [0.0096 * S, 0.036 * S], [0, 0.038 * S]
    ], 10);

    for (const [mi, mx, mMat] of [[1, 0.04 * S, matPinBlue], [2, 0.20 * S, matPinAccent]]) {
      const mBody = makeMesh(`tray_marker_body_${mi}`, markerBodyGeo, matPaper);
      mBody.rotation.z = -Math.PI * 0.5;
      mBody.rotation.y = mi === 1 ? 0.06 : -0.05;
      mBody.position.set(mx, trayY + 0.004 * S, trayZ + (mi === 1 ? -0.008 : 0.010) * S);
      const mCap = makeMesh(`tray_marker_cap_${mi}`, markerCapGeo, mMat);
      mCap.rotation.z = -Math.PI * 0.5;
      mCap.rotation.y = mBody.rotation.y;
      mCap.position.set(mx + 0.102 * S, trayY + 0.004 * S, trayZ + (mi === 1 ? -0.008 : 0.010) * S);
      animGroup.add(mBody, mCap);
    }
    markerBodyGeo.dispose(); markerCapGeo.dispose();
  }

  pinHeadGeo.dispose(); pinNeedleGeo.dispose();

  // 11. Sockets & Analytical Physics Collider
  addSocket('wall_mount', animGroup, [0, L.bH * 0.5, 0], [0, 0, 0], {
    provides: 'prop_small',
    accepts: ['prop_small']
  });
  addSocket('slot_1', animGroup, [L.innerW * 0.24, L.bH * 0.42, L.corkFrontZ + 0.004 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_2', animGroup, [-L.innerW * 0.24, L.bH * 0.30, L.corkFrontZ + 0.004 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('top_stack', animGroup, [0, hasBottomTray ? L.trayH + 0.012 * S : L.bH, hasBottomTray ? L.backOffsetZ + L.frameD + L.trayD * 0.45 : L.frameCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_office_cork_board',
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
    alignMode: 'wall-back',
    rigMetrics: {}
  });
}