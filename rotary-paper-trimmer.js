// Asset: rotary_paper_trimmer | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Blueprint: Desktop rotary paper trimmer with ruled cutting deck, hinged dual-rod guide rail,
// prismatic sliding rotary carriage, acrylic paper clamp, LED cut-line guide, and fold-out extension arm.

export const meta = {
  id: 'rotary_paper_trimmer',
  name: 'Rotary Paper Trimmer',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.45,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_tabletop', 'sliding_carriage', 'hinged_clamp_rail', 'customizable_colorway'],
  sceneTags: ['craft', 'office', 'paper', 'trimmer', 'cutter', 'stationery', 'studio', 'tool'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Center of the ruled cutting deck for paper sheets, cardstock, or small craft tools',
    interior_socket: 'Rotary blade cutting head anchor for trim FX or blade cartridge attachments'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'studio_slate',
      options: ['studio_slate', 'mint_craft', 'industrial_amber']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    deckWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.56,
      min: 0.42,
      max: 0.74,
      step: 0.04
    },
    hasExtensionArm: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    carriagePos: {
      type: 'number',
      group: 'state',
      default: 0.35,
      min: 0.0,
      max: 1.0,
      step: 0.05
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
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Studio Slate Trimmer',
      values: { colorway: 'studio_slate', accentColor: '', deckWidth: 0.56, hasExtensionArm: true, carriagePos: 0.35, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Mint Craft',
      values: { colorway: 'mint_craft', accentColor: '', deckWidth: 0.42, hasExtensionArm: false, carriagePos: 0.15, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Wide Industrial Trimmer',
      values: { colorway: 'industrial_amber', accentColor: '', deckWidth: 0.74, hasExtensionArm: true, carriagePos: 0.70, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'LED Laser Guide Mode',
      values: { colorway: 'studio_slate', accentColor: '#00E5FF', deckWidth: 0.60, hasExtensionArm: true, carriagePos: 0.50, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Mid-Deck Coral Accent',
      values: { colorway: 'mint_craft', accentColor: '#FF6B4A', deckWidth: 0.66, hasExtensionArm: false, carriagePos: 0.85, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'self_healing_cutting_mat',
    'precision_craft_knife',
    'desktop_tape_dispenser',
    'metal_architect_ruler'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['studio_slate', 'mint_craft', 'industrial_amber'], 'studio_slate');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const deckWidth = clamp(options.deckWidth, 0.42, 0.74, 0.56);
  const hasExtensionArm = options.hasExtensionArm !== undefined ? Boolean(options.hasExtensionArm) : true;
  const carriagePos = clamp(options.carriagePos, 0.0, 1.0, 0.35);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, deckWidth, hasExtensionArm, carriagePos, nightMode, scale: scaleVal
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
    studio_slate: {
      body: '#3C4450',
      deck: '#E6EBF0',
      trim: '#262C34',
      accent: '#E05A2B',
      steel: '#C4CED8',
      darkMetal: '#48505C',
      rubber: '#23272D',
      glow: '#00E5FF'
    },
    mint_craft: {
      body: '#4FA892',
      deck: '#F5F3EC',
      trim: '#31524B',
      accent: '#FF6B4A',
      steel: '#CFD7DF',
      darkMetal: '#4D5C58',
      rubber: '#2F363A',
      glow: '#38F2B0'
    },
    industrial_amber: {
      body: '#484D54',
      deck: '#DCE1E6',
      trim: '#292D33',
      accent: '#E8A024',
      steel: '#BCC6D0',
      darkMetal: '#3E434A',
      rubber: '#202429',
      glow: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.studio_slate;
  const accentHex = resolveHex(accentColor, pal.accent);
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const deckW = deckWidth * S;
  const deckD = 0.44 * S;
  const footH = 0.015 * S;
  const deckH = 0.032 * S;
  const deckTopY = footH + deckH;
  const railX = deckW * 0.5 - 0.056 * S;
  const rearTowerZ = -deckD * 0.5 + 0.030 * S;
  const frontTowerZ = deckD * 0.5 - 0.030 * S;
  const railLen = frontTowerZ - rearTowerZ;
  const towerH = 0.054 * S;
  const railPivotY = deckTopY + 0.034 * S;
  const fenceH = 0.022 * S;
  const fenceD = 0.024 * S;
  const slideHalf = railLen * 0.34;
  const slideOffsetZ = (carriagePos * 2 - 1) * slideHalf;
  const gridW = Math.max(0.22 * S, deckW - 0.145 * S);
  const gridD = deckD - 0.088 * S;
  const gridOffsetX = -0.052 * S;
  const rBlade = 0.021 * S;
  const rRod = 0.0048 * S;
  const smooth = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    S, deckW, deckD, footH, deckH, deckTopY,
    railX, rearTowerZ, frontTowerZ, railLen, towerH, railPivotY,
    fenceH, fenceD, slideHalf, slideOffsetZ,
    gridW, gridD, gridOffsetX, rBlade, rRod, smooth,
    hasExtensionArm
  });

  const matBody = makeMat('mat_trimmer_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.06, weathering: 'subtle'
  });
  const matDeck = makeMat('mat_trimmer_deck', 'primary_surface', {
    color: pal.deck, roughness: 0.56, metalness: 0.04, microTexture: true, microKind: 'panel_lines'
  });
  const matTrim = makeMat('mat_trimmer_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.52, metalness: 0.10
  });
  const matAccent = makeMat('mat_trimmer_accent', 'secondary_trim', {
    color: accentHex, roughness: 0.36, metalness: 0.08
  });
  const matSteel = makeMat('mat_trimmer_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, microTexture: true, microKind: 'metal'
  });
  const matDarkMetal = makeMat('mat_trimmer_dark_metal', 'metal_hardware', {
    color: pal.darkMetal, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.84
  });
  const matRubber = makeMat('mat_trimmer_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'rubber'
  });
  const matClampGlass = makeMat('mat_trimmer_clamp_glass', 'glass_clear', {
    color: '#D4ECFA', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
  });
  const matLed = makeMat('mat_trimmer_led', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.15,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.studio_slate;
    const aHex = rHex(applied.accentColor, p.accent);
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_trimmer_body) matByName.mat_trimmer_body.color.set(p.body);
    if (matByName.mat_trimmer_deck) matByName.mat_trimmer_deck.color.set(p.deck);
    if (matByName.mat_trimmer_trim) matByName.mat_trimmer_trim.color.set(p.trim);
    if (matByName.mat_trimmer_accent) matByName.mat_trimmer_accent.color.set(aHex);
    if (matByName.mat_trimmer_steel) matByName.mat_trimmer_steel.color.set(p.steel);
    if (matByName.mat_trimmer_dark_metal) matByName.mat_trimmer_dark_metal.color.set(p.darkMetal);
    if (matByName.mat_trimmer_rubber) matByName.mat_trimmer_rubber.color.set(p.rubber);
    if (matByName.mat_trimmer_led) {
      matByName.mat_trimmer_led.color.set(gHex);
      setDayEmissive(matByName.mat_trimmer_led, gHex, 0.18);
      setNightEmissive(matByName.mat_trimmer_led, gHex, 1.45);
    }
  });

  // 1. Base Deck, Underside Skirt & Anti-Slip Feet
  const baseDeckGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.deckW, L.deckH, L.deckD, 0.011 * S, 2, L.smooth));
  const baseDeck = markNamedPart(makeMesh('trimmer_base_deck', baseDeckGeo, matDeck));
  baseDeck.position.set(0, L.footH + L.deckH * 0.5, 0);
  animGroup.add(baseDeck);
  baseDeckGeo.dispose();

  const skirtGeo = makeRoundedBox(L.deckW - 0.026 * S, 0.013 * S, L.deckD - 0.026 * S, 0.006 * S, 1, 2.5);
  const skirtMesh = makeMesh('trimmer_base_skirt', skirtGeo, matTrim);
  skirtMesh.position.set(0, L.footH + 0.004 * S, 0);
  animGroup.add(skirtMesh);
  skirtGeo.dispose();

  const footGeo = makeLatheProfile([
    [0, 0],
    [0.021 * S, 0],
    [0.024 * S, 0.005 * S],
    [0.025 * S, L.footH + 0.008 * S],
    [0, L.footH + 0.008 * S]
  ], 14);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`trimmer_foot_${sx > 0 ? 'r' : 'l'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.deckW * 0.5 - 0.052 * S), 0, sz * (L.deckD * 0.5 - 0.052 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  // Front ergonomic handle recess & rear spec nameplate
  const frontRecessGeo = makeRecessedPanel(L.deckW * 0.34, L.deckH * 0.58, 0.014 * S, 0.007 * S, 0.006 * S, 0.003 * S, { upAxis: '+z' });
  const frontRecess = makeMesh('trimmer_front_grip_recess', frontRecessGeo, matBody);
  frontRecess.position.set(-0.04 * S, L.footH + L.deckH * 0.5, L.deckD * 0.5 + 0.001 * S);
  animGroup.add(frontRecess);
  frontRecessGeo.dispose();

  const matRearPlate = makeCanvasDecal('mat_trimmer_rear_plate', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#242A32';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#9BA7B4';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#E6EDF3';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('RT-440 PRO', w * 0.5, h * 0.44, w - 24);
    ctx2d.fillStyle = '#A8B3BF';
    ctx2d.font = '13px monospace';
    ctx2d.fillText('ROTARY TRIMMER · MAX 15 SHEETS', w * 0.5, h * 0.74, w - 24);
  }, { width: 256, height: 80, roughness: 0.36, metalness: 0.25 });
  mountSurfaceDecal('trimmer_rear_plate_decal', baseDeck, matRearPlate, [0.15 * S, 0.022 * S], {
    face: '-z',
    offsetUV: [-0.04 * S, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 2. Cutting Mat Strip & LED Optical Cut-Line Guide
  const cutStripGeo = makeRoundedBox(0.024 * S, 0.012 * S, L.deckD - 0.068 * S, 0.003 * S, 1, 2.4);
  const cutStrip = markNamedPart(makeMesh('trimmer_cut_strip', cutStripGeo, matRubber));
  cutStrip.position.set(L.railX, L.deckTopY - 0.002 * S, 0);
  animGroup.add(cutStrip);
  cutStripGeo.dispose();

  const ledLineGeo = makeRoundedBox(0.004 * S, 0.005 * S, L.deckD - 0.088 * S, 0.0012 * S, 1, 2.2);
  const ledLine = markNamedPart(makeMesh('trimmer_led_cutline', ledLineGeo, matLed, false));
  ledLine.position.set(L.railX, L.deckTopY + 0.0035 * S, 0);
  animGroup.add(ledLine);
  ledLineGeo.dispose();

  // 3. 512x512 Metric & Imperial Alignment Grid Decal on Deck
  const matGridDecal = makeCanvasDecal('mat_trimmer_grid_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F2F5F8';
    ctx2d.fillRect(0, 0, w, h);

    // Outer border
    ctx2d.strokeStyle = '#334155';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);

    // Fine 1cm-style grid
    const padX = 24;
    const padY = 28;
    const cols = 12;
    const rows = 10;
    const stepX = (w - padX * 2) / cols;
    const stepY = (h - padY * 2) / rows;

    ctx2d.strokeStyle = '#CBD5E1';
    ctx2d.lineWidth = 1.5;
    for (let i = 0; i <= cols; i++) {
      const gx = padX + i * stepX;
      ctx2d.beginPath();
      ctx2d.moveTo(gx, padY);
      ctx2d.lineTo(gx, h - padY);
      ctx2d.stroke();
    }
    for (let j = 0; j <= rows; j++) {
      const gy = padY + j * stepY;
      ctx2d.beginPath();
      ctx2d.moveTo(padX, gy);
      ctx2d.lineTo(w - padX, gy);
      ctx2d.stroke();
    }

    // Standard paper format templates (A4, A5, B5)
    ctx2d.strokeStyle = '#475569';
    ctx2d.lineWidth = 2.5;
    ctx2d.setLineDash([8, 6]);
    ctx2d.strokeRect(w - padX - stepX * 9.5, padY, stepX * 9.5, stepY * 8.2);
    ctx2d.strokeRect(w - padX - stepX * 6.5, padY, stepX * 6.5, stepY * 5.6);
    ctx2d.setLineDash([]);

    // Protractor angle lines radiating from cut corner
    ctx2d.strokeStyle = '#D97706';
    ctx2d.lineWidth = 2;
    for (const deg of [30, 45, 60]) {
      const rad = (deg * Math.PI) / 180;
      const x0 = w - padX;
      const y0 = padY;
      const len = Math.min(w, h) * 0.52;
      ctx2d.beginPath();
      ctx2d.moveTo(x0, y0);
      ctx2d.lineTo(x0 - Math.cos(rad) * len, y0 + Math.sin(rad) * len);
      ctx2d.stroke();
    }

    // Numeric ruler markings
    ctx2d.fillStyle = '#1E293B';
    ctx2d.font = 'bold 14px monospace';
    ctx2d.textAlign = 'center';
    for (let i = 1; i <= cols - 1; i += 2) {
      const num = String((cols - i) * 2);
      ctx2d.fillText(num, padX + i * stepX, padY - 8, stepX * 1.4);
      ctx2d.fillText(num, padX + i * stepX, h - padY + 18, stepX * 1.4);
    }

    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillStyle = '#334155';
    ctx2d.fillText('A4 · 297×210mm', w - padX - stepX * 9.2, padY + stepY * 7.8, stepX * 6.0);
    ctx2d.fillText('A5 · 148×210mm', w - padX - stepX * 6.2, padY + stepY * 5.2, stepX * 5.0);
  }, { width: 512, height: 512, roughness: 0.50, metalness: 0.04 });

  mountSurfaceDecal('trimmer_grid_decal', baseDeck, matGridDecal, [L.gridW, L.gridD], {
    face: '+y',
    offsetUV: [L.gridOffsetX, 0.004 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 4. Rear Alignment Fence, Stiffening Ribs, Front Lip & Sliding Magnetic Paper Stop
  const fenceW = L.deckW - 0.112 * S;
  const fenceGeo = bakeConvexEdgeHighlight(makeRoundedBox(fenceW, L.fenceH, L.fenceD, 0.005 * S, 2, 2.4));
  const rearFence = markNamedPart(makeMesh('trimmer_rear_fence', fenceGeo, matBody));
  rearFence.position.set(-0.046 * S, L.deckTopY + L.fenceH * 0.5 - 0.005 * S, -L.deckD * 0.5 + L.fenceD * 0.5 + 0.008 * S);
  animGroup.add(rearFence);
  fenceGeo.dispose();

  const ribGeo = makeRoundedBox(0.012 * S, L.fenceH * 0.78, 0.012 * S, 0.003 * S, 1, 2.2);
  for (const [idx, rxFrac] of [[1, -0.34], [2, -0.06], [3, 0.22]]) {
    const rib = makeMesh(`trimmer_rear_rib_${idx}`, ribGeo, matTrim);
    rib.position.set(rxFrac * L.deckW, L.deckTopY + L.fenceH * 0.36, -L.deckD * 0.5 + 0.006 * S);
    animGroup.add(rib);
  }
  ribGeo.dispose();

  const frontLipGeo = makeRoundedBox(fenceW * 0.92, 0.010 * S, 0.016 * S, 0.003 * S, 1, 2.4);
  const frontLip = makeMesh('trimmer_front_lip', frontLipGeo, matBody);
  frontLip.position.set(-0.052 * S, L.deckTopY + 0.002 * S, L.deckD * 0.5 - 0.016 * S);
  animGroup.add(frontLip);
  frontLipGeo.dispose();

  // Magnetic paper stop clamped on rear fence
  const stopBlockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.fenceH + 0.010 * S, 0.038 * S, 0.005 * S, 1, 2.4));
  const stopBlock = markNamedPart(makeMesh('trimmer_paper_stop', stopBlockGeo, matAccent));
  stopBlock.position.set(-L.deckW * 0.22, L.deckTopY + L.fenceH * 0.5 + 0.002 * S, -L.deckD * 0.5 + L.fenceD * 0.5 + 0.012 * S);
  animGroup.add(stopBlock);
  stopBlockGeo.dispose();

  const knobGeo = makeLatheProfile([
    [0, 0],
    [0.005 * S, 0],
    [0.005 * S, 0.008 * S],
    [0.011 * S, 0.009 * S],
    [0.011 * S, 0.018 * S],
    [0.008 * S, 0.020 * S],
    [0, 0.020 * S]
  ], 12);
  const stopKnob = makeMesh('trimmer_stop_thumbscrew', knobGeo, matSteel);
  stopKnob.position.set(-L.deckW * 0.22, L.deckTopY + L.fenceH + 0.004 * S, -L.deckD * 0.5 + L.fenceD * 0.5 + 0.012 * S);
  animGroup.add(stopKnob);
  knobGeo.dispose();

  // 5. Rear & Front Sculpted Rail Towers
  const towerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, L.towerH, 0.052 * S, 0.009 * S, 2, 2.35, 0.88));
  const rearTower = markNamedPart(makeMesh('trimmer_tower_rear', towerGeo, matBody));
  rearTower.position.set(L.railX, L.deckTopY + L.towerH * 0.5 - 0.008 * S, L.rearTowerZ);
  animGroup.add(rearTower);

  const frontTower = markNamedPart(makeMesh('trimmer_tower_front', towerGeo, matBody));
  frontTower.position.set(L.railX, L.deckTopY + L.towerH * 0.5 - 0.008 * S, L.frontTowerZ);
  animGroup.add(frontTower);
  towerGeo.dispose();

  // Hinge bolt on rear tower & LED power indicator on front tower
  const pinGeo = makeLatheProfile([
    [0, -0.038 * S],
    [0.007 * S, -0.038 * S],
    [0.007 * S, 0.038 * S],
    [0, 0.038 * S]
  ], 12);
  const hingePin = makeMesh('trimmer_hinge_bolt', pinGeo, matSteel);
  hingePin.rotation.z = Math.PI / 2;
  hingePin.position.set(L.railX, L.railPivotY, L.rearTowerZ);
  animGroup.add(hingePin);
  pinGeo.dispose();

  const ledBezelGeo = makeLatheProfile([
    [0, 0],
    [0.009 * S, 0],
    [0.009 * S, 0.005 * S],
    [0.007 * S, 0.007 * S],
    [0, 0.007 * S]
  ], 12);
  const ledBezel = makeMesh('trimmer_power_led_bezel', ledBezelGeo, matSteel);
  ledBezel.rotation.x = Math.PI / 2;
  ledBezel.position.set(L.railX, L.deckTopY + L.towerH * 0.48, L.frontTowerZ + 0.023 * S);
  animGroup.add(ledBezel);
  ledBezelGeo.dispose();

  const ledDotGeo = new THREE.SphereGeometry(0.0055 * S, 10, 8);
  const ledDot = makeMesh('trimmer_power_led', ledDotGeo, matLed, false);
  ledDot.position.set(L.railX, L.deckTopY + L.towerH * 0.48, L.frontTowerZ + 0.028 * S);
  animGroup.add(ledDot);
  ledDotGeo.dispose();

  // 6. Hinged Rail & Acrylic Paper Clamp Assembly (lid_pivot at rear tower, opens -X)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [L.railX, L.railPivotY, L.rearTowerZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-45, 0] },
    defaultOpenRatio: 0
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [0, 0, 0] });

  // Twin brushed steel guide rods spanning rearTowerZ -> frontTowerZ
  for (const [sideTag, sx] of [['l', -0.011 * S], ['r', 0.011 * S]]) {
    makeStrutBetween(
      `trimmer_guide_rod_${sideTag}`,
      [sx, 0, -0.004 * S],
      [sx, 0, L.railLen + 0.004 * S],
      L.rRod,
      matSteel,
      { embed: 0.006 * S, radialSeg: 10, parent: lidOffset }
    );
  }

  // Upper rail bridge bar & front latch
  const bridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.030 * S, 0.011 * S, L.railLen - 0.018 * S, 0.003 * S, 1, 2.4));
  const railBridge = markNamedPart(makeMesh('trimmer_rail_bridge', bridgeGeo, matDarkMetal));
  railBridge.position.set(0, 0.012 * S, L.railLen * 0.5);
  lidOffset.add(railBridge);
  bridgeGeo.dispose();

  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.016 * S, 0.022 * S, 0.004 * S, 1, 2.4));
  const frontLatch = makeMesh('trimmer_front_latch', latchGeo, matAccent);
  frontLatch.position.set(0, 0.010 * S, L.railLen - 0.006 * S);
  lidOffset.add(frontLatch);
  latchGeo.dispose();

  // Transparent acrylic paper clamp strip + twin spring arms
  const clampGeo = makeRoundedBox(0.036 * S, 0.007 * S, L.railLen - 0.034 * S, 0.0025 * S, 1, 2.2);
  const clampBar = markNamedPart(makeMesh('trimmer_clamp_bar', clampGeo, matClampGlass, false));
  clampBar.position.set(-0.026 * S, -0.024 * S, L.railLen * 0.5);
  lidOffset.add(clampBar);
  clampGeo.dispose();

  for (const [idx, zFrac] of [[1, 0.14], [2, 0.86]]) {
    makeStrutBetween(
      `trimmer_clamp_arm_${idx}`,
      [-0.010 * S, 0.008 * S, L.railLen * zFrac],
      [-0.026 * S, -0.022 * S, L.railLen * zFrac],
      0.0042 * S,
      matDarkMetal,
      { embed: 0.005 * S, radialSeg: 8, parent: lidOffset }
    );
  }

  // 7. Prismatic Sliding Rotary Cutting Carriage & Spinning Blade
  const carriagePivot = markNamedPart(mountPivotAtLocal('carriage_pivot', lidOffset, [0, 0, L.railLen * 0.5], {
    role: 'carriage_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [-L.slideHalf, L.slideHalf] },
    defaultOpenRatio: carriagePos
  }));
  const carriageOffset = makeOffsetGroup(carriagePivot, 'carriage_slide_offset', {
    rot: [0, 0, 0],
    pos: [0, 0, L.slideOffsetZ]
  });

  // Sculpted ergonomic carriage housing (extruded along X)
  const carProfile = [
    [-0.044 * S, -0.012 * S],
    [0.044 * S, -0.012 * S],
    [0.048 * S, 0.018 * S],
    [0.026 * S, 0.048 * S],
    [0.0, 0.054 * S],
    [-0.026 * S, 0.048 * S],
    [-0.048 * S, 0.018 * S]
  ];
  const carBodyGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(carProfile, 0.056 * S, 0.007 * S, {
    axis: 'x',
    cornerRadius: 0.008 * S,
    bevelSegments: 2
  }));
  const carBody = markNamedPart(makeMesh('trimmer_carriage_body', carBodyGeo, matBody));
  carBody.position.set(0, 0.002 * S, 0);
  carriageOffset.add(carBody);
  carBodyGeo.dispose();

  // Accent ergonomic thumb saddle & rubber tactile ribs
  const gripGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.018 * S, 0.060 * S, 0.006 * S, 2, 2.2));
  const gripSaddle = markNamedPart(makeMesh('trimmer_carriage_grip', gripGeo, matAccent));
  gripSaddle.position.set(0, 0.050 * S, 0);
  carriageOffset.add(gripSaddle);
  gripGeo.dispose();

  const gripRibGeo = makeRoundedBox(0.046 * S, 0.005 * S, 0.006 * S, 0.002 * S, 1, 2.2);
  for (const [rIdx, rz] of [[1, -0.016 * S], [2, 0], [3, 0.016 * S]]) {
    const gRib = makeMesh(`trimmer_grip_rib_${rIdx}`, gripRibGeo, matRubber);
    gRib.position.set(0, 0.058 * S, rz);
    carriageOffset.add(gRib);
  }
  gripRibGeo.dispose();

  // Twin rail guide bushings & lower blade safety shroud
  const bushingGeo = makeRoundedBox(0.042 * S, 0.020 * S, 0.016 * S, 0.004 * S, 1, 2.3);
  for (const [bTag, bz] of [['f', 0.044 * S], ['r', -0.044 * S]]) {
    const bush = makeMesh(`trimmer_bushing_${bTag}`, bushingGeo, matDarkMetal);
    bush.position.set(0, 0.002 * S, bz);
    carriageOffset.add(bush);
  }
  bushingGeo.dispose();

  const shroudGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.024 * S, 0.056 * S, 0.005 * S, 1, 2.4));
  const shroud = makeMesh('trimmer_blade_shroud', shroudGeo, matDarkMetal);
  shroud.position.set(0, -0.012 * S, 0);
  carriageOffset.add(shroud);
  shroudGeo.dispose();

  // Spinning circular steel rotary blade
  const bladePivot = markNamedPart(mountPivotAtLocal('blade_wheel_pivot', carriageOffset, [0, -0.016 * S, 0], {
    role: 'rotary_blade',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-360, 360] }
  }));

  const bladeGeo = makeLatheProfile([
    [0, -0.0022 * S],
    [L.rBlade * 0.72, -0.0022 * S],
    [L.rBlade, 0],
    [L.rBlade * 0.72, 0.0022 * S],
    [0, 0.0022 * S]
  ], 24);
  const bladeMesh = markNamedPart(makeMesh('trimmer_rotary_blade', bladeGeo, matSteel));
  bladeMesh.rotation.z = Math.PI / 2;
  bladePivot.add(bladeMesh);
  bladeGeo.dispose();

  const hubGeo = makeLatheProfile([
    [0, -0.011 * S],
    [0.008 * S, -0.011 * S],
    [0.010 * S, -0.006 * S],
    [0.010 * S, 0.006 * S],
    [0.008 * S, 0.011 * S],
    [0, 0.011 * S]
  ], 12);
  const bladeHub = makeMesh('trimmer_blade_hub', hubGeo, matAccent);
  bladeHub.rotation.z = Math.PI / 2;
  bladePivot.add(bladeHub);
  hubGeo.dispose();

  // 8. Structure Knob: Fold-Out Left Extension Ruler Arm
  if (L.hasExtensionArm) {
    const extLen = 0.20 * S;
    const extW = 0.052 * S;
    const extH = 0.013 * S;
    const extPivot = markNamedPart(mountPivotAtLocal(
      'ext_arm_pivot',
      animGroup,
      [-L.deckW * 0.5, L.footH + L.deckH * 0.56, -L.deckD * 0.14],
      {
        role: 'extension_hinge',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-180, 0] },
        defaultOpenRatio: 1
      }
    ));
    const extOffset = makeOffsetGroup(extPivot, 'ext_arm_offset', { rot: [0, 0, 0] });

    const extHingeGeo = makeLatheProfile([
      [0, -0.011 * S],
      [0.012 * S, -0.011 * S],
      [0.012 * S, 0.011 * S],
      [0, 0.011 * S]
    ], 12);
    const extHinge = makeMesh('trimmer_ext_hinge', extHingeGeo, matSteel);
    extOffset.add(extHinge);
    extHingeGeo.dispose();

    const extArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(extLen, extH, extW, 0.004 * S, 1, 2.35));
    const extArm = markNamedPart(makeMesh('trimmer_ext_arm', extArmGeo, matDeck));
    extArm.position.set(-extLen * 0.5 - 0.004 * S, 0, 0);
    extOffset.add(extArm);
    extArmGeo.dispose();

    const extFootH = L.footH + L.deckH * 0.56 - extH * 0.5 + 0.004 * S;
    const extFootGeo = makeLatheProfile([
      [0, 0],
      [0.012 * S, 0],
      [0.014 * S, extFootH],
      [0, extFootH]
    ], 10);
    const extFoot = makeMesh('trimmer_ext_foot', extFootGeo, matRubber);
    extFoot.position.set(-extLen + 0.020 * S, -(L.footH + L.deckH * 0.56), 0);
    extOffset.add(extFoot);
    extFootGeo.dispose();

    const extStopGeo = makeRoundedBox(0.012 * S, 0.014 * S, extW * 0.72, 0.003 * S, 1, 2.2);
    const extStop = makeMesh('trimmer_ext_stop', extStopGeo, matAccent);
    extStop.position.set(-extLen + 0.004 * S, extH * 0.5 + 0.004 * S, 0);
    extOffset.add(extStop);
    extStopGeo.dispose();

    const matExtDecal = makeCanvasDecal('mat_trimmer_ext_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#EEF2F6';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#334155';
      ctx2d.lineWidth = 3;
      ctx2d.strokeRect(4, 4, w - 8, h - 8);
      for (let i = 1; i < 16; i++) {
        const tx = (w / 16) * i;
        const th = i % 4 === 0 ? h * 0.42 : h * 0.24;
        ctx2d.beginPath();
        ctx2d.moveTo(tx, 6);
        ctx2d.lineTo(tx, 6 + th);
        ctx2d.stroke();
      }
      ctx2d.fillStyle = '#1E293B';
      ctx2d.font = 'bold 16px monospace';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('38  36  34  32  30 cm', w * 0.5, h * 0.80, w - 16);
    }, { width: 256, height: 64, roughness: 0.48, metalness: 0.04 });
    mountSurfaceDecal('trimmer_ext_scale_decal', extArm, matExtDecal, [extLen * 0.82, extW * 0.72], {
      face: '+y',
      surfaceOffset: 0.0045 * S,
      parent: extOffset
    });
  }

  // 9. Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [L.gridOffsetX, L.deckTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', carriageOffset, [0, -0.016 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });

  addAutoCollider(baseDeck, {
    name: 'col_trimmer_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(carriageOffset, {
    name: 'col_trimmer_carriage',
    type: 'box',
    parentNode: carriageOffset,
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