// Asset: giant_game_cartridge | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Hero vinyl-chibi oversized retro game cartridge with hinged top ROM expansion bay,
// exposed gold-finger PCB connector, tactile side lock switch, and optional console dock cradle.

export const meta = {
  id: 'giant_game_cartridge',
  name: 'Giant Game Cartridge',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.85,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'interactive_prop', 'customizable_colorway'],
  sceneTags: ['retro', 'game', 'cartridge', 'arcade', 'tech', 'prop', 'nostalgia'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside top ROM expansion bay for glowing memory chips or collectible pickups',
    top_stack: 'Top center of hinged expansion hatch for stacking mini trophies or figurines',
    slot_1: 'Front dock status ledge for small retro badges or collectible props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_gray',
      options: ['classic_gray', 'atomic_indigo', 'gold_collector']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    cartHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.65,
      min: 1.20,
      max: 2.20,
      step: 0.10
    },
    hasDisplayDock: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.0,
      min: 0.0,
      max: 1.0,
      step: 0.1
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
      min: 0.75,
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Gray Hero Cartridge',
      values: { colorway: 'classic_gray', accentColor: '', cartHeight: 1.65, hasDisplayDock: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Standalone Cartridge',
      values: { colorway: 'atomic_indigo', accentColor: '', cartHeight: 1.20, hasDisplayDock: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Gold Collector Monument',
      values: { colorway: 'gold_collector', accentColor: '', cartHeight: 2.20, hasDisplayDock: true, openAmount: 0.7, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Neon Arcade Night Edition',
      values: { colorway: 'atomic_indigo', accentColor: '#00E5FF', cartHeight: 1.75, hasDisplayDock: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Standalone Open Gold Edition',
      values: { colorway: 'gold_collector', accentColor: '#FF3B6B', cartHeight: 1.50, hasDisplayDock: false, openAmount: 0.4, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'retro_crt_monitor',
    'giant_arcade_joystick',
    'pixel_console_deck',
    'glowing_memory_card'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_gray', 'atomic_indigo', 'gold_collector'], 'classic_gray');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cartHeight = clamp(options.cartHeight, 1.20, 2.20, 1.65);
  const hasDisplayDock = options.hasDisplayDock !== undefined ? Boolean(options.hasDisplayDock) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, cartHeight, hasDisplayDock, openAmount, nightMode, scale: scaleVal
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
    classic_gray:   { shell: '#9CA4B0', trim: '#39404B', dock: '#48505C', accent: '#D63E4D', gold: '#E2B146', metal: '#B8C4D0', pcb: '#2B6E4A', glow: '#00E5FF', labelBg: '#232B45' },
    atomic_indigo:  { shell: '#4E469C', trim: '#292647', dock: '#323052', accent: '#FF5A79', gold: '#E8BC52', metal: '#B8C4D0', pcb: '#1E6B52', glow: '#00E5FF', labelBg: '#191836' },
    gold_collector: { shell: '#C99838', trim: '#3E3224', dock: '#4A3C2C', accent: '#C93B4B', gold: '#F2C95A', metal: '#D4D9E0', pcb: '#256644', glow: '#FF9E2C', labelBg: '#2B1F16' }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_gray;
  const glowHex = resolveHex(accentColor, pal.glow);
  const accentHex = resolveHex(accentColor, pal.accent);

  const S = scaleVal;
  const dockH = hasDisplayDock ? 0.24 * S : 0.0;
  const footH = 0.095 * S;
  const totalCartH = cartHeight * S;
  const bayH = 0.21 * S;
  const bodyH = totalCartH - bayH - footH;
  const bodyW = Math.min(totalCartH * 0.78, 1.52 * S);
  const bodyD = 0.28 * S;
  const cartBotY = hasDisplayDock ? dockH - 0.04 * S : 0.0;
  const bodyBotY = cartBotY + footH;
  const bodyCenterY = bodyBotY + bodyH * 0.5;
  const bodyTopY = bodyBotY + bodyH;
  const bayW = bodyW * 0.72;
  const bayD = bodyD * 0.86;
  const bayX = -bodyW * 0.08;
  const bayCenterY = bodyTopY + bayH * 0.5 - 0.012 * S;
  const lidThick = 0.056 * S;
  const lidHingeY = bodyTopY + bayH - 0.012 * S;
  const lidHingeZ = -bayD * 0.5;
  const labelW = bodyW * 0.74;
  const labelH = bodyH * 0.62;
  const labelFrameD = 0.032 * S;
  const labelRecessD = 0.012 * S;
  const dockW = bodyW + 0.28 * S;
  const dockD = bodyD + 0.30 * S;
  const rScrew = 0.022 * S;
  const rHinge = 0.020 * S;
  const rCore = 0.055 * S;

  const L = strictLayout({
    S, hasDisplayDock, dockH, footH, totalCartH, bayH, bodyH, bodyW, bodyD,
    cartBotY, bodyBotY, bodyCenterY, bodyTopY, bayW, bayD, bayX, bayCenterY,
    lidThick, lidHingeY, lidHingeZ, labelW, labelH, labelFrameD, labelRecessD,
    dockW, dockD, rScrew, rHinge, rCore
  });

  const matShell = makeMat('mat_cart_shell', 'primary_surface', {
    color: pal.shell,
    roughness: 0.46,
    metalness: colorway === 'gold_collector' ? 0.34 : 0.05,
    hdrMetalness: colorway === 'gold_collector' ? 0.72 : 0.08,
    microTexture: true,
    microKind: 'panel_lines',
    weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_cart_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.82,
    metalness: 0.03,
    microTexture: true,
    microKind: 'rubber'
  });
  const matDock = makeMat('mat_cart_dock', 'secondary_trim', {
    color: pal.dock,
    roughness: 0.62,
    metalness: 0.06,
    microTexture: true,
    microKind: 'panel_lines'
  });
  const matAccent = makeMat('mat_cart_accent', 'secondary_trim', {
    color: accentHex,
    roughness: 0.34,
    metalness: 0.06
  });
  const matMetal = makeMat('mat_cart_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matGold = makeMat('mat_cart_gold', 'metal_hardware', {
    color: pal.gold,
    roughness: 0.22,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matPcb = makeMat('mat_cart_pcb', 'secondary_trim', {
    color: pal.pcb,
    roughness: 0.54,
    metalness: 0.08
  });
  const matGlow = makeMat('mat_cart_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.35 : 0.24,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_gray;
    const gHex = rHex(applied.accentColor, p.glow);
    const aHex = rHex(applied.accentColor, p.accent);
    if (matByName.mat_cart_shell) matByName.mat_cart_shell.color.set(p.shell);
    if (matByName.mat_cart_trim) matByName.mat_cart_trim.color.set(p.trim);
    if (matByName.mat_cart_dock) matByName.mat_cart_dock.color.set(p.dock);
    if (matByName.mat_cart_accent) matByName.mat_cart_accent.color.set(aHex);
    if (matByName.mat_cart_metal) matByName.mat_cart_metal.color.set(p.metal);
    if (matByName.mat_cart_gold) matByName.mat_cart_gold.color.set(p.gold);
    if (matByName.mat_cart_pcb) matByName.mat_cart_pcb.color.set(p.pcb);
    if (matByName.mat_cart_glow) {
      matByName.mat_cart_glow.color.set(gHex);
      setDayEmissive(matByName.mat_cart_glow, gHex, 0.24);
      setNightEmissive(matByName.mat_cart_glow, gHex, 1.35);
    }
  });

  const smooth = roleProfile.smoothness || 2.35;

  // 1. Main Cartridge Body Housing
  const bodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW, L.bodyH, L.bodyD, 0.026 * S, 2, smooth));
  const bodyMesh = markNamedPart(makeMesh('cartridge_body', bodyGeo, matShell));
  bodyMesh.position.set(0, L.bodyCenterY, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  // Iconic Asymmetric Top-Right Chamfered Corner Notch Cap
  const notchW = L.bodyW * 0.22;
  const notchPts = [
    [-notchW * 0.5, -0.015 * S],
    [notchW * 0.5, -0.015 * S],
    [notchW * 0.5, L.bayH * 0.46],
    [notchW * 0.08, L.bayH * 0.88],
    [-notchW * 0.5, L.bayH * 0.88]
  ];
  const notchGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(notchPts, L.bayD * 0.94, 0.012 * S, {
    axis: 'z', cornerRadius: 0.014 * S, bevelSegments: 2
  }));
  const notchMesh = markNamedPart(makeMesh('cartridge_corner_notch', notchGeo, matTrim));
  notchMesh.position.set(L.bodyW * 0.5 - notchW * 0.5 - 0.024 * S, L.bodyTopY, 0);
  animGroup.add(notchMesh);
  notchGeo.dispose();

  // 2. Lower Bumper Feet & Exposed Gold-Finger PCB Edge Connector Bay
  const footW = L.bodyW * 0.20;
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(footW, L.footH + 0.024 * S, L.bodyD * 0.92, 0.016 * S, 2, smooth));
  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const foot = makeMesh(`cartridge_foot_${sideTag}`, footGeo, matShell);
    foot.position.set(sx * (L.bodyW * 0.5 - footW * 0.5 - 0.018 * S), L.cartBotY + (L.footH + 0.024 * S) * 0.5, 0);
    animGroup.add(foot);
  }
  footGeo.dispose();

  const pcbW = L.bodyW * 0.52;
  const pcbH = L.footH * 0.92;
  const pcbGeo = makeRoundedBox(pcbW, pcbH + 0.03 * S, 0.034 * S, 0.005 * S, 1, 2.8);
  const pcbMesh = markNamedPart(makeMesh('cartridge_pcb_board', pcbGeo, matPcb));
  pcbMesh.position.set(0, L.cartBotY + L.footH * 0.58, 0);
  animGroup.add(pcbMesh);
  pcbGeo.dispose();

  const pinCount = 8;
  const pinW = (pcbW * 0.80) / pinCount * 0.62;
  const pinGeo = bakeConvexEdgeHighlight(makeRoundedBox(pinW, pcbH * 0.72, 0.048 * S, 0.003 * S, 1, 3.0));
  for (let i = 0; i < pinCount; i++) {
    const u = (i / (pinCount - 1)) - 0.5;
    const pin = makeMesh(`cartridge_gold_pin_${i + 1}`, pinGeo, matGold);
    pin.position.set(u * pcbW * 0.76, L.cartBotY + L.footH * 0.52, 0);
    animGroup.add(pin);
  }
  pinGeo.dispose();

  // 3. Front Label Recessed Frame + 512px Retro Cover Art Decal + Grip Arrow + Status LED
  const frameGeo = makeRecessedPanel(L.labelW, L.labelH, L.labelFrameD, 0.024 * S, L.labelRecessD, 0.008 * S, { upAxis: '+z' });
  const frontFrame = markNamedPart(makeMesh('cartridge_label_frame', frameGeo, matTrim));
  frontFrame.position.set(0, L.bodyCenterY + L.bodyH * 0.05, L.bodyD * 0.5 + 0.006 * S);
  animGroup.add(frontFrame);
  frameGeo.dispose();

  const matFrontLabel = makeCanvasDecal('mat_cart_front_label', (ctx2d, w, h) => {
    const grad = ctx2d.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, '#1B1E4B');
    grad.addColorStop(0.56, '#48286E');
    grad.addColorStop(0.76, '#E85A71');
    grad.addColorStop(1, '#1A1733');
    ctx2d.fillStyle = grad;
    ctx2d.fillRect(0, 0, w, h);

    // Retro synthwave sun
    ctx2d.fillStyle = '#FFD15C';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.52, w * 0.22, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#E85A71';
    for (let s = 0; s < 4; s++) {
      ctx2d.fillRect(w * 0.24, h * (0.54 + s * 0.045), w * 0.52, h * 0.016);
    }

    // Stylized geometric peaks
    ctx2d.fillStyle = '#151938';
    ctx2d.beginPath();
    ctx2d.moveTo(0, h * 0.78);
    ctx2d.lineTo(w * 0.26, h * 0.54);
    ctx2d.lineTo(w * 0.48, h * 0.72);
    ctx2d.lineTo(w * 0.74, h * 0.48);
    ctx2d.lineTo(w, h * 0.78);
    ctx2d.lineTo(w, h);
    ctx2d.lineTo(0, h);
    ctx2d.closePath();
    ctx2d.fill();

    // Horizon grid lines
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 3;
    for (let g = 0; g < 4; g++) {
      const gy = h * (0.80 + g * 0.052);
      ctx2d.beginPath();
      ctx2d.moveTo(16, gy);
      ctx2d.lineTo(w - 16, gy);
      ctx2d.stroke();
    }

    // Top banner & title with strict maxWidth
    ctx2d.fillStyle = '#FF3B6B';
    ctx2d.fillRect(18, 18, w - 36, 56);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 38px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('STAR RUNNER 64', w * 0.5, 48, w - 56);

    ctx2d.fillStyle = '#FFD15C';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('SUPER PIXEL EDITION', w * 0.5, h * 0.21, w - 64);

    // Bottom corner seal
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.fillRect(24, h - 70, 96, 46);
    ctx2d.fillStyle = '#1A1733';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('OP-64', 72, h - 46, 84);

    ctx2d.strokeStyle = '#FFF6E5';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
  }, { width: 512, height: 512, roughness: 0.30, metalness: 0.08, transparent: false });

  mountSurfaceDecal('cartridge_front_label_decal', frontFrame, matFrontLabel, [L.labelW - 0.054 * S, L.labelH - 0.054 * S], {
    face: '+z',
    insideRecess: true,
    recessDepth: L.labelRecessD,
    surfaceOffset: 0.003 * S,
    parent: animGroup
  });

  // Molded front grip-down chevron arrow
  const arrowPts = [
    [-0.085 * S, 0.042 * S],
    [0.085 * S, 0.042 * S],
    [0.0, -0.052 * S]
  ];
  const arrowGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(arrowPts, 0.024 * S, 0.006 * S, {
    axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1
  }));
  const arrowMesh = makeMesh('cartridge_insert_arrow', arrowGeo, matTrim);
  arrowMesh.position.set(0, L.bodyBotY + L.bodyH * 0.11, L.bodyD * 0.5 + 0.006 * S);
  animGroup.add(arrowMesh);
  arrowGeo.dispose();

  // Front LED save/power indicator strip
  const ledGeo = makeRoundedBox(L.bodyW * 0.26, 0.028 * S, 0.022 * S, 0.007 * S, 1, 2.4);
  const frontLed = markNamedPart(makeMesh('cartridge_status_led', ledGeo, matGlow, false));
  frontLed.position.set(-L.bodyW * 0.24, L.bodyTopY - 0.068 * S, L.bodyD * 0.5 + 0.004 * S);
  animGroup.add(frontLed);
  ledGeo.dispose();

  // 4. Stepped Side Grip Ribs (Left & Right) + Side Lock Switch (lever_pivot)
  const ribCount = 5;
  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.042 * S, L.bodyD * 0.68, 0.010 * S, 1, 2.6));
  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    for (let r = 0; r < ribCount; r++) {
      const ry = L.bodyBotY + L.bodyH * (0.24 + r * 0.095);
      const rib = makeMesh(`cartridge_grip_${sideTag}_${r + 1}`, ribGeo, matTrim);
      rib.position.set(sx * (L.bodyW * 0.5 + 0.004 * S), ry, 0);
      animGroup.add(rib);
    }
  }
  ribGeo.dispose();

  const switchHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.14 * S, 0.095 * S, 0.012 * S, 1, 2.6));
  const switchHousing = makeMesh('cartridge_lock_housing', switchHousingGeo, matTrim);
  switchHousing.position.set(L.bodyW * 0.5 + 0.006 * S, L.bodyBotY + L.bodyH * 0.78, 0);
  animGroup.add(switchHousing);
  switchHousingGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.bodyW * 0.5 + 0.018 * S, L.bodyBotY + L.bodyH * 0.78, 0], {
    role: 'lock_switch',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-28, 28] }
  }));
  const leverNubGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.056 * S, 0.068 * S, 0.012 * S, 1, 2.4));
  const leverNub = makeMesh('cartridge_lock_toggle', leverNubGeo, matAccent);
  leverNub.position.set(0.016 * S, 0, 0);
  leverPivot.add(leverNub);
  leverNubGeo.dispose();

  // 5. Back (-Z) Detail: Spec Label Decal, Spine Ribs & 4 Security Screw Bosses
  const matBackLabel = makeCanvasDecal('mat_cart_back_spec', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#DCE2EA';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#39404B';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#2B313B';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('OPENPOLY ROM MODULE', w * 0.5, 52, w - 44);
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('MODEL OP-64 · 64MBIT', w * 0.5, 96, w - 44);
    ctx2d.fillStyle = '#525964';
    ctx2d.font = '16px sans-serif';
    ctx2d.fillText('STORE IN COOL DRY PLACE', w * 0.5, 142, w - 44);
    ctx2d.fillText('KEEP GOLD PINS CLEAN', w * 0.5, 174, w - 44);
    ctx2d.fillStyle = '#2B313B';
    for (let b = 0; b < 14; b++) {
      ctx2d.fillRect(36 + b * 13, 200, (b % 3 === 0 ? 7 : 4), 30);
    }
  }, { width: 256, height: 256, roughness: 0.44, metalness: 0.05, transparent: false });

  mountSurfaceDecal('cartridge_back_spec_decal', bodyMesh, matBackLabel, [L.bodyW * 0.56, L.bodyH * 0.36], {
    face: '-z',
    offsetUV: [0, 0.06 * S],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  const bossGeo = new THREE.CylinderGeometry(L.rScrew * 1.45, L.rScrew * 1.65, 0.022 * S, 10);
  const screwGeo = new THREE.CylinderGeometry(L.rScrew, L.rScrew, 0.026 * S, 6);
  for (const [si, sx, sy] of [
    [1, -0.38, 0.84], [2, 0.38, 0.84], [3, -0.38, 0.16], [4, 0.38, 0.16]
  ]) {
    const boss = makeMesh(`cartridge_screw_boss_${si}`, bossGeo, matTrim);
    boss.rotation.x = Math.PI * 0.5;
    boss.position.set(sx * L.bodyW, L.bodyBotY + sy * L.bodyH, -L.bodyD * 0.5 - 0.004 * S);
    animGroup.add(boss);

    const screw = makeMesh(`cartridge_back_screw_${si}`, screwGeo, matMetal);
    screw.rotation.x = Math.PI * 0.5;
    screw.position.set(sx * L.bodyW, L.bodyBotY + sy * L.bodyH, -L.bodyD * 0.5 - 0.008 * S);
    animGroup.add(screw);
  }
  bossGeo.dispose();
  screwGeo.dispose();

  // 6. Top Recessed ROM Expansion Bay (True Hollow Cavity) + Energy Core + Hinged Lid
  const bayGeo = makeRecessedPanel(L.bayW, L.bayH, L.bayD, 0.044 * S, L.bayH * 0.72, 0.014 * S, { upAxis: '+y' });
  const bayMesh = markNamedPart(makeMesh('cartridge_rom_bay', bayGeo, matShell));
  bayMesh.position.set(L.bayX, L.bayCenterY, 0);
  animGroup.add(bayMesh);
  bayGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [L.bayX, L.bayCenterY + 0.012 * S, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.010 * S, bobHz: 0.8 }
  }));
  const coreCollarGeo = new THREE.CylinderGeometry(L.rCore * 1.12, L.rCore * 1.28, 0.032 * S, 10);
  const coreCollar = makeMesh('rom_core_collar', coreCollarGeo, matGold);
  coreCollar.position.set(0, -0.022 * S, 0);
  corePivot.add(coreCollar);
  coreCollarGeo.dispose();

  const coreCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)));
  const coreCrystal = markNamedPart(makeMesh('rom_core_crystal', coreCrystalGeo, matGlow, false));
  coreCrystal.scale.set(1.0, 0.78, 1.0);
  coreCrystal.position.set(0, 0.014 * S, 0);
  corePivot.add(coreCrystal);
  coreCrystalGeo.dispose();

  // Hinged Top Expansion Hatch (Zeroed Rest Pose -> lid_open_offset)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [L.bayX, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-100, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.48, 0, 0] });

  const lidGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bayW + 0.016 * S, L.lidThick, L.bayD + 0.016 * S, 0.014 * S, 2, smooth));
  const lidMesh = markNamedPart(makeMesh('cartridge_top_lid', lidGeo, matTrim));
  lidMesh.position.set(0, L.lidThick * 0.5, L.bayD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const lidGripGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bayW * 0.42, 0.024 * S, 0.032 * S, 0.008 * S, 1, 2.4));
  const lidGrip = makeMesh('cartridge_lid_latch', lidGripGeo, matAccent);
  lidGrip.position.set(0, L.lidThick * 0.65, L.bayD + 0.006 * S);
  lidOffset.add(lidGrip);
  lidGripGeo.dispose();

  const knuckleGeo = new THREE.CylinderGeometry(L.rHinge, L.rHinge, 0.068 * S, 10);
  for (const [ki, kx] of [[1, -L.bayW * 0.28], [2, L.bayW * 0.28]]) {
    const knuckle = makeMesh(`cartridge_hinge_knuckle_${ki}`, knuckleGeo, matMetal);
    knuckle.rotation.z = Math.PI * 0.5;
    knuckle.position.set(kx, 0, 0);
    lidPivot.add(knuckle);
  }
  knuckleGeo.dispose();

  // 7. Optional Retro Console Display Dock Cradle (Structure Knob)
  if (hasDisplayDock) {
    const dockBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.dockW, L.dockH, L.dockD, 0.028 * S, 2, smooth, 0.94));
    const dockBase = markNamedPart(makeMesh('console_dock_base', dockBaseGeo, matDock));
    dockBase.position.set(0, L.dockH * 0.5, 0);
    animGroup.add(dockBase);
    dockBaseGeo.dispose();

    const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, L.dockH * 0.82, L.dockD * 0.84, 0.016 * S, 2, smooth));
    for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
      const cheek = makeMesh(`console_dock_cheek_${sideTag}`, cheekGeo, matTrim);
      cheek.position.set(sx * (L.bodyW * 0.5 + 0.048 * S), L.dockH + L.dockH * 0.24, 0);
      animGroup.add(cheek);
    }
    cheekGeo.dispose();

    const btnGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.046 * S, 0.042 * S, 0.010 * S, 1, 2.4));
    const powerBtn = makeMesh('console_dock_power_btn', btnGeo, matAccent);
    powerBtn.position.set(-L.dockW * 0.28, L.dockH * 0.52, L.dockD * 0.5 + 0.004 * S);
    animGroup.add(powerBtn);

    const resetBtn = makeMesh('console_dock_reset_btn', btnGeo, matMetal);
    resetBtn.position.set(-L.dockW * 0.14, L.dockH * 0.52, L.dockD * 0.5 + 0.004 * S);
    animGroup.add(resetBtn);
    btnGeo.dispose();

    const dockLedGeo = makeRoundedBox(L.dockW * 0.28, 0.026 * S, 0.024 * S, 0.006 * S, 1, 2.4);
    const dockLed = makeMesh('console_dock_led_bar', dockLedGeo, matGlow, false);
    dockLed.position.set(L.dockW * 0.22, L.dockH * 0.52, L.dockD * 0.5 + 0.006 * S);
    animGroup.add(dockLed);
    dockLedGeo.dispose();
  }

  // 8. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [L.bayX, L.bayCenterY + 0.01 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidThick, L.bayD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, hasDisplayDock ? L.dockH : L.footH, L.bodyD * 0.5 + 0.08 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(bodyMesh, {
    name: 'col_cartridge_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(lidMesh, {
    name: 'col_cartridge_lid',
    type: 'box',
    parentNode: lidOffset,
    layer: 'mechanism'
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