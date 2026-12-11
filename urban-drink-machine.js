// Asset: urban_drink_machine | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Urban street drink vending machine with hollow chilled display bay, articulated glass door, pickup flap & side can-recycling bin.

export const meta = {
  id: 'urban_drink_machine',
  name: 'Urban Drink Machine',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.92,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'interactive_prop', 'night_illuminated', 'customizable_colorway'],
  sceneTags: ['urban', 'city', 'street', 'vending', 'drink', 'machine', 'prop', 'retro_tech', 'illuminated'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside chilled display bay for collectible drinks or glowing bottles',
    top_stack: 'Top roof deck of the vending machine for stacking crates or street signage',
    slot_1: 'Lower pickup chute tray for freshly dispensed drink cans'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'tokyo_crimson',
      options: ['tokyo_crimson', 'cyber_teal', 'retro_cream']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    machineWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.04,
      min: 0.84,
      max: 1.28,
      step: 0.04
    },
    hasSideRecycleBin: {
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
      label: 'Tokyo Crimson Street',
      values: { colorway: 'tokyo_crimson', accentColor: '', machineWidth: 1.04, hasSideRecycleBin: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Alley Unit',
      values: { colorway: 'retro_cream', accentColor: '', machineWidth: 0.84, hasSideRecycleBin: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Plaza Restock',
      values: { colorway: 'cyber_teal', accentColor: '', machineWidth: 1.24, hasSideRecycleBin: true, openAmount: 0.6, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Midnight Neon Glow',
      values: { colorway: 'cyber_teal', accentColor: '#00E5FF', machineWidth: 1.08, hasSideRecycleBin: true, openAmount: 0.2, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Solo Retro',
      values: { colorway: 'retro_cream', accentColor: '#FF9E2C', machineWidth: 1.16, hasSideRecycleBin: false, openAmount: 0.4, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'urban_street_lamp',
    'retro_payphone_booth',
    'street_neon_signboard',
    'chilled_soda_can_pack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['tokyo_crimson', 'cyber_teal', 'retro_cream'], 'tokyo_crimson');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const machineWidth = clamp(options.machineWidth, 0.84, 1.28, 1.04);
  const hasSideRecycleBin = options.hasSideRecycleBin !== undefined ? Boolean(options.hasSideRecycleBin) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, machineWidth, hasSideRecycleBin, openAmount, nightMode, scale: scaleVal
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
    tokyo_crimson: { primary: '#C93B4B', trim: '#F4EFE6', dark: '#343B45', steel: '#B8C4D0', glow: '#00E5FF', bin: '#2F6FD6', accent: '#FF9E2C' },
    cyber_teal:    { primary: '#247B8C', trim: '#E6EEF2', dark: '#29303B', steel: '#A8B7C6', glow: '#FF9E2C', bin: '#3B8C5A', accent: '#00E5FF' },
    retro_cream:   { primary: '#E5D3B3', trim: '#C64836', dark: '#3D3833', steel: '#D4A24C', glow: '#FF9E2C', bin: '#4A6E56', accent: '#FF3B6B' }
  };
  const pal = PALETTES[colorway] || PALETTES.tokyo_crimson;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const cabW = machineWidth * S;
  const cabD = 0.72 * S;
  const footH = 0.056 * S;
  const lowerH = 0.52 * S;
  const midH = 0.24 * S;
  const upperH = 0.96 * S;
  const lowerTopY = footH + lowerH;
  const midTopY = lowerTopY + midH;
  const cabTopY = midTopY + upperH;
  const dispBorder = 0.072 * S;
  const dispRecess = 0.24 * S;
  const chuteBorder = 0.082 * S;
  const chuteRecess = 0.21 * S;
  const roofCapH = 0.058 * S;
  const marqueeH = 0.16 * S;
  const binW = 0.34 * S;
  const binH = 0.78 * S;
  const binD = 0.42 * S;
  const binGap = 0.048 * S;
  const binX = -(cabW * 0.5 + binW * 0.5 + binGap);
  const canCols = Math.max(4, Math.min(6, Math.round(machineWidth / 0.20)));

  const L = strictLayout({
    S, cabW, cabD, footH, lowerH, midH, upperH,
    lowerTopY, midTopY, cabTopY,
    dispBorder, dispRecess, chuteBorder, chuteRecess,
    roofCapH, marqueeH, binW, binH, binD, binGap, binX, canCols,
    hasSideRecycleBin
  });

  const smoothBody = clamp(roleProfile.smoothness, 2.2, 2.55, 2.35);

  const matBody = makeMat('mat_vending_body', 'primary_surface', {
    color: pal.primary, roughness: 0.42, metalness: 0.08,
    microTexture: true, microKind: 'panel_lines', normalScale: 0.22, weathering: 'subtle'
  });
  const matTrim = makeMat('mat_vending_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.48, metalness: 0.05
  });
  const matDark = makeMat('mat_vending_dark', 'stone_mineral', {
    color: pal.dark, roughness: 0.86, metalness: 0.04,
    microTexture: true, microKind: 'rubber', normalScale: 0.25
  });
  const matSteel = makeMat('mat_vending_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBin = makeMat('mat_recycle_bin', 'cloth_accent', {
    color: pal.bin, roughness: 0.52, metalness: 0.04
  });
  const matGlass = makeMat('mat_display_glass', 'glass_clear', {
    color: '#A8E2F8', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.34, depthWrite: false
  });
  const matGlow = makeMat('mat_vending_glow', 'emissive_core', {
    color: glowHex, roughness: 0.16, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.24,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matCanA = makeMat('mat_drink_can_red', 'primary_surface', { color: '#D93B48', roughness: 0.30, metalness: 0.45, hdrMetalness: 0.72 });
  const matCanB = makeMat('mat_drink_can_amber', 'secondary_trim', { color: '#F29F38', roughness: 0.30, metalness: 0.45, hdrMetalness: 0.72 });
  const matCanC = makeMat('mat_drink_can_green', 'cloth_accent', { color: '#45A85C', roughness: 0.30, metalness: 0.45, hdrMetalness: 0.72 });
  const matCanD = makeMat('mat_drink_can_cyan', 'secondary_trim', { color: '#2F8AD6', roughness: 0.30, metalness: 0.45, hdrMetalness: 0.72 });

  const matMarqueeDecal = makeCanvasDecal('mat_marquee_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#141C28';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#FF9E2C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 54px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ICE COLD DRINKS', w * 0.5, h * 0.42, w - 56);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.fillText('24H URBAN REFRESHMENT', w * 0.5, h * 0.76, w - 64);
  }, {
    width: 512, height: 160, roughness: 0.22, metalness: 0.05, transparent: false,
    emissive: '#FFFFFF', emissiveIntensity: nightMode ? 1.25 : 0.20,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.20,
    nightEmissive: '#FFFFFF', nightEmissiveIntensity: 1.25
  });

  const matConsoleDecal = makeCanvasDecal('mat_console_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#18202C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#5C6E84';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 46px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('¥150', w * 0.5, h * 0.36, w - 36);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('TAP / COIN', w * 0.5, h * 0.74, w - 36);
  }, {
    width: 256, height: 160, roughness: 0.20, metalness: 0.08, transparent: false,
    emissive: '#A8F4FF', emissiveIntensity: nightMode ? 1.15 : 0.18,
    dayEmissive: '#A8F4FF', dayEmissiveIntensity: 0.18,
    nightEmissive: '#A8F4FF', nightEmissiveIntensity: 1.15
  });

  const matPushDecal = makeCanvasDecal('mat_push_flap_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B323C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('PUSH', w * 0.5, h * 0.5, w - 40);
  }, { width: 256, height: 96, roughness: 0.34, metalness: 0.20, transparent: false });

  const matBinDecal = makeCanvasDecal('mat_recycle_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2F6FD6';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#2F6FD6';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.40, 46, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('♻', w * 0.5, h * 0.41, 76);
    ctx2d.fillStyle = '#1E2A38';
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.fillText('CANS ONLY', w * 0.5, h * 0.78, w - 36);
  }, { width: 256, height: 256, roughness: 0.38, metalness: 0.04, transparent: false });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.tokyo_crimson;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_vending_body) matByName.mat_vending_body.color.set(p.primary);
    if (matByName.mat_vending_trim) matByName.mat_vending_trim.color.set(p.trim);
    if (matByName.mat_vending_dark) matByName.mat_vending_dark.color.set(p.dark);
    if (matByName.mat_vending_steel) matByName.mat_vending_steel.color.set(p.steel);
    if (matByName.mat_recycle_bin) matByName.mat_recycle_bin.color.set(p.bin);
    if (matByName.mat_vending_glow) {
      matByName.mat_vending_glow.color.set(gHex);
      setDayEmissive(matByName.mat_vending_glow, gHex, 0.24);
      setNightEmissive(matByName.mat_vending_glow, gHex, 1.45);
    }
    if (matByName.mat_marquee_decal) {
      setDayEmissive(matByName.mat_marquee_decal, '#FFFFFF', 0.20);
      setNightEmissive(matByName.mat_marquee_decal, '#FFFFFF', 1.25);
    }
    if (matByName.mat_console_decal) {
      setDayEmissive(matByName.mat_console_decal, '#A8F4FF', 0.18);
      setNightEmissive(matByName.mat_console_decal, '#A8F4FF', 1.15);
    }
  });

  const mainGroup = makeGroup('vending_main_cluster');
  animGroup.add(mainGroup);

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, L.footH, 0.11 * S, 0.014 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`vending_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matDark);
      foot.position.set(sx * (L.cabW * 0.5 - 0.095 * S), L.footH * 0.5, sz * (L.cabD * 0.5 - 0.095 * S));
      mainGroup.add(foot);
    }
  }
  footGeo.dispose();

  const kickGeo = makeRoundedBox(L.cabW - 0.06 * S, L.footH * 0.85, L.cabD - 0.06 * S, 0.010 * S, 1, 2.8);
  const kickMesh = makeMesh('vending_kickplate', kickGeo, matDark);
  kickMesh.position.set(0, L.footH * 0.62, 0);
  mainGroup.add(kickMesh);
  kickGeo.dispose();

  const lowerGeo = makeRecessedPanel(L.cabW, L.lowerH, L.cabD, L.chuteBorder, L.chuteRecess, 0.016 * S, { upAxis: '+z' });
  const lowerBody = markNamedPart(makeMesh('vending_lower_chute_body', lowerGeo, matBody));
  lowerBody.position.set(0, L.footH + L.lowerH * 0.5, 0);
  mainGroup.add(lowerBody);
  lowerGeo.dispose();

  const midGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.018 * S, L.midH, L.cabD + 0.020 * S, 0.018 * S, 2, smoothBody));
  const midFascia = markNamedPart(makeMesh('vending_control_fascia', midGeo, matTrim));
  midFascia.position.set(0, L.lowerTopY + L.midH * 0.5, 0);
  mainGroup.add(midFascia);
  midGeo.dispose();

  const upperGeo = makeRecessedPanel(L.cabW, L.upperH, L.cabD, L.dispBorder, L.dispRecess, 0.018 * S, { upAxis: '+z' });
  const upperBody = markNamedPart(makeMesh('vending_upper_display_body', upperGeo, matBody));
  upperBody.position.set(0, L.midTopY + L.upperH * 0.5, 0);
  mainGroup.add(upperBody);
  upperGeo.dispose();

  const innerW = L.cabW - L.dispBorder * 2 - 0.016 * S;
  const innerBackZ = L.cabD * 0.5 - L.dispRecess + 0.012 * S;
  const shelfD = L.dispRecess - 0.045 * S;
  const shelfGeo = bakeConvexEdgeHighlight(makeRoundedBox(innerW, 0.018 * S, shelfD, 0.005 * S, 1, 2.8));

  const rCan = 0.032 * S;
  const canH = 0.125 * S;
  const canGeo = makeLatheProfile([
    [0, 0],
    [rCan * 0.88, 0],
    [rCan, 0.012 * S],
    [rCan, canH - 0.018 * S],
    [rCan * 0.84, canH - 0.005 * S],
    [rCan * 0.82, canH],
    [0, canH]
  ], 12);

  const rBottle = 0.031 * S;
  const bottleH = 0.165 * S;
  const bottleGeo = makeLatheProfile([
    [0, 0],
    [rBottle * 0.88, 0],
    [rBottle, 0.015 * S],
    [rBottle * 0.96, 0.092 * S],
    [rBottle * 0.44, 0.135 * S],
    [rBottle * 0.42, 0.155 * S],
    [rBottle * 0.48, 0.158 * S],
    [rBottle * 0.48, bottleH],
    [0, bottleH]
  ], 12);

  const drinkMats = [matCanA, matCanB, matCanC, matCanD];
  const shelfYs = [
    L.midTopY + L.dispBorder + 0.055 * S,
    L.midTopY + L.dispBorder + 0.315 * S,
    L.midTopY + L.dispBorder + 0.575 * S
  ];

  for (let row = 0; row < shelfYs.length; row++) {
    const sy = shelfYs[row];
    const shelf = makeMesh(`display_shelf_${row + 1}`, shelfGeo, matSteel);
    shelf.position.set(0, sy, innerBackZ + shelfD * 0.5);
    mainGroup.add(shelf);

    const railGeo = makeRoundedBox(innerW - 0.01 * S, 0.020 * S, 0.008 * S, 0.003 * S, 1, 2.8);
    const rail = makeMesh(`shelf_rail_${row + 1}`, railGeo, matTrim);
    rail.position.set(0, sy + 0.018 * S, innerBackZ + shelfD - 0.008 * S);
    mainGroup.add(rail);
    railGeo.dispose();

    const stepX = (innerW - 0.09 * S) / Math.max(1, L.canCols - 1);
    const startX = -((L.canCols - 1) * stepX) * 0.5;
    for (let col = 0; col < L.canCols; col++) {
      const isBottle = row === 2;
      const dMat = drinkMats[(row + col) % drinkMats.length];
      const item = makeMesh(`drink_item_${row + 1}_${col + 1}`, isBottle ? bottleGeo : canGeo, dMat);
      item.position.set(startX + col * stepX, sy + 0.009 * S, innerBackZ + shelfD * 0.52);
      mainGroup.add(item);
    }
  }
  shelfGeo.dispose();

  const interiorLedGeo = makeRoundedBox(innerW * 0.90, 0.018 * S, 0.024 * S, 0.006 * S, 1, 2.5);
  const interiorLed = makeMesh('display_interior_led', interiorLedGeo, matGlow, false);
  interiorLed.position.set(0, L.cabTopY - L.dispBorder - 0.014 * S, L.cabD * 0.5 - 0.055 * S);
  mainGroup.add(interiorLed);
  interiorLedGeo.dispose();

  const dispensedCan = makeMesh('chute_dispensed_can', canGeo, matCanA);
  dispensedCan.rotation.z = Math.PI * 0.5;
  dispensedCan.rotation.y = 0.22;
  dispensedCan.position.set(-0.04 * S, L.footH + L.chuteBorder + rCan + 0.004 * S, L.cabD * 0.5 - L.chuteRecess * 0.52);
  mainGroup.add(dispensedCan);
  canGeo.dispose();
  bottleGeo.dispose();

  const doorW = L.cabW - 0.068 * S;
  const doorH = L.upperH - 0.056 * S;
  const doorThick = 0.028 * S;
  const doorFrameBar = 0.044 * S;
  const doorHingeX = -doorW * 0.5;
  const doorCenterY = L.midTopY + L.upperH * 0.5;
  const doorHingeZ = L.cabD * 0.5 + 0.008 * S;

  const doorLPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [doorHingeX, doorCenterY, doorHingeZ], {
    role: 'door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-110, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorLOffset = makeOffsetGroup(doorLPivot, 'door_l_open_offset', { rot: [0, -openAmount * 1.45, 0] });

  const hBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(doorW, doorFrameBar, doorThick, 0.008 * S, 1, 2.8));
  const vBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(doorFrameBar, doorH - doorFrameBar * 2 + 0.004 * S, doorThick, 0.008 * S, 1, 2.8));
  const topBar = makeMesh('door_frame_top', hBarGeo, matSteel);
  topBar.position.set(doorW * 0.5, doorH * 0.5 - doorFrameBar * 0.5, doorThick * 0.5);
  doorLOffset.add(topBar);
  const botBar = makeMesh('door_frame_bot', hBarGeo, matSteel);
  botBar.position.set(doorW * 0.5, -doorH * 0.5 + doorFrameBar * 0.5, doorThick * 0.5);
  doorLOffset.add(botBar);
  const leftBar = makeMesh('door_frame_left', vBarGeo, matSteel);
  leftBar.position.set(doorFrameBar * 0.5, 0, doorThick * 0.5);
  doorLOffset.add(leftBar);
  const rightBar = makeMesh('door_frame_right', vBarGeo, matSteel);
  rightBar.position.set(doorW - doorFrameBar * 0.5, 0, doorThick * 0.5);
  doorLOffset.add(rightBar);
  hBarGeo.dispose();
  vBarGeo.dispose();

  const glassGeo = makeRoundedBox(doorW - doorFrameBar * 2 + 0.010 * S, doorH - doorFrameBar * 2 + 0.010 * S, 0.008 * S, 0.002 * S, 1, 2.6);
  const glassPane = markNamedPart(makeMesh('door_glass_pane', glassGeo, matGlass, false));
  glassPane.position.set(doorW * 0.5, 0, doorThick * 0.5);
  doorLOffset.add(glassPane);
  glassGeo.dispose();

  const handleBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.22 * S, 0.028 * S, 0.008 * S, 1, 2.5));
  const doorHandle = markNamedPart(makeMesh('door_pull_handle', handleBarGeo, matSteel));
  doorHandle.position.set(doorW - 0.024 * S, -0.04 * S, doorThick + 0.022 * S);
  doorLOffset.add(doorHandle);
  handleBarGeo.dispose();

  for (const hy of [-0.08 * S, 0.08 * S]) {
    const post = makeStrutBetween(
      `door_handle_post_${hy > 0 ? 'top' : 'bot'}`,
      [doorW - 0.024 * S, -0.04 * S + hy, doorThick * 0.6],
      [doorW - 0.024 * S, -0.04 * S + hy, doorThick + 0.022 * S],
      0.008 * S, matDark, { embed: 0.006 * S, radialSeg: 8, parent: doorLOffset }
    );
    doorLOffset.add(post);
  }

  const hingePinGeo = new THREE.CylinderGeometry(0.012 * S, 0.012 * S, 0.065 * S, 8);
  for (const [hi, hy] of [[1, doorH * 0.34], [2, -doorH * 0.34]]) {
    const hPin = makeMesh(`door_hinge_barrel_${hi}`, hingePinGeo, matDark);
    hPin.position.set(0, hy, 0);
    doorLOffset.add(hPin);
  }
  hingePinGeo.dispose();

  const flapW = L.cabW - L.chuteBorder * 2 - 0.020 * S;
  const flapH = L.lowerH - L.chuteBorder * 2 - 0.024 * S;
  const flapHingeY = L.lowerTopY - L.chuteBorder - 0.006 * S;
  const flapHingeZ = L.cabD * 0.5 - 0.016 * S;

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, flapHingeY, flapHingeZ], {
    role: 'dispense_flap',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 62] },
    defaultOpenRatio: openAmount * 0.6
  }));
  const flapOffset = makeOffsetGroup(leverPivot, 'flap_open_offset', { rot: [openAmount * 0.72, 0, 0] });

  const flapGeo = bakeConvexEdgeHighlight(makeRoundedBox(flapW, flapH, 0.018 * S, 0.006 * S, 1, 2.8));
  const flapMesh = markNamedPart(makeMesh('chute_push_flap', flapGeo, matSteel));
  flapMesh.position.set(0, -flapH * 0.5, 0);
  flapOffset.add(flapMesh);
  flapGeo.dispose();

  mountSurfaceDecal('chute_push_decal', flapMesh, matPushDecal, [flapW * 0.52, flapH * 0.38], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: flapOffset
  });

  const btnGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, 0.042 * S, 0.024 * S, 0.008 * S, 1, 2.4));
  const btnSpan = L.cabW * 0.44;
  const btnStartX = -L.cabW * 0.40;
  for (let i = 0; i < 5; i++) {
    const bx = btnStartX + (i / 4) * btnSpan;
    const isLit = i % 2 === 0;
    const btn = makeMesh(`select_button_${i + 1}`, btnGeo, isLit ? matGlow : matSteel, !isLit);
    btn.position.set(bx, L.lowerTopY + L.midH * 0.52, L.cabD * 0.5 + 0.018 * S);
    mainGroup.add(btn);
  }
  btnGeo.dispose();

  const payPanelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, L.midH * 0.78, 0.026 * S, 0.008 * S, 1, 2.8));
  const payPanel = markNamedPart(makeMesh('payment_console_bezel', payPanelGeo, matDark));
  payPanel.position.set(L.cabW * 0.28, L.lowerTopY + L.midH * 0.5, L.cabD * 0.5 + 0.016 * S);
  mainGroup.add(payPanel);
  payPanelGeo.dispose();

  mountSurfaceDecal('payment_screen_decal', payPanel, matConsoleDecal, [0.19 * S, L.midH * 0.58], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: mainGroup
  });

  const coinReturnGeo = makeRoundedBox(0.058 * S, 0.052 * S, 0.022 * S, 0.006 * S, 1, 2.8);
  const coinReturn = makeMesh('coin_return_slot', coinReturnGeo, matSteel);
  coinReturn.position.set(L.cabW * 0.43, L.lowerTopY + L.midH * 0.36, L.cabD * 0.5 + 0.014 * S);
  mainGroup.add(coinReturn);
  coinReturnGeo.dispose();

  const roofCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW - 0.03 * S, L.roofCapH, L.cabD - 0.03 * S, 0.014 * S, 1, 2.6));
  const roofCap = markNamedPart(makeMesh('vending_roof_cap', roofCapGeo, matTrim));
  roofCap.position.set(0, L.cabTopY + L.roofCapH * 0.5, 0);
  mainGroup.add(roofCap);
  roofCapGeo.dispose();

  const marqueeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW * 0.90, L.marqueeH, 0.14 * S, 0.018 * S, 2, 2.4));
  const marqueeMesh = markNamedPart(makeMesh('vending_top_marquee', marqueeGeo, matBody));
  marqueeMesh.position.set(0, L.cabTopY + L.roofCapH + L.marqueeH * 0.5 - 0.008 * S, L.cabD * 0.5 - 0.095 * S);
  mainGroup.add(marqueeMesh);
  marqueeGeo.dispose();

  mountSurfaceDecal('marquee_sign_decal', marqueeMesh, matMarqueeDecal, [L.cabW * 0.80, L.marqueeH * 0.74], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: mainGroup
  });

  const hvacGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW * 0.46, 0.095 * S, 0.28 * S, 0.014 * S, 1, 2.8));
  const hvacUnit = makeMesh('rooftop_hvac_unit', hvacGeo, matDark);
  hvacUnit.position.set(L.cabW * 0.14, L.cabTopY + L.roofCapH + 0.042 * S, -L.cabD * 0.16);
  mainGroup.add(hvacUnit);
  hvacGeo.dispose();

  const fanRingGeo = new THREE.TorusGeometry(0.075 * S, 0.012 * S, 8, 16);
  const fanRing = makeMesh('rooftop_hvac_fan_ring', fanRingGeo, matSteel);
  fanRing.rotation.x = Math.PI * 0.5;
  fanRing.position.set(L.cabW * 0.14, L.cabTopY + L.roofCapH + 0.092 * S, -L.cabD * 0.16);
  mainGroup.add(fanRing);
  fanRingGeo.dispose();

  const rearVentGeo = makeRecessedPanel(L.cabW * 0.74, 0.42 * S, 0.055 * S, 0.036 * S, 0.032 * S, 0.008 * S, { upAxis: '-z' });
  const rearVent = markNamedPart(makeMesh('rear_condenser_vent', rearVentGeo, matDark));
  rearVent.position.set(0, L.footH + 0.34 * S, -L.cabD * 0.5 - 0.014 * S);
  mainGroup.add(rearVent);
  rearVentGeo.dispose();

  const slatGeo = makeRoundedBox(L.cabW * 0.64, 0.018 * S, 0.022 * S, 0.004 * S, 1, 2.8);
  for (let i = 0; i < 4; i++) {
    const slat = makeMesh(`rear_vent_slat_${i + 1}`, slatGeo, matSteel);
    slat.position.set(0, L.footH + 0.22 * S + i * 0.075 * S, -L.cabD * 0.5 - 0.032 * S);
    slat.rotation.x = 0.24;
    mainGroup.add(slat);
  }
  slatGeo.dispose();

  const cableGeo = makeTaperedTube([
    [L.cabW * 0.28, L.footH + 0.26 * S, -L.cabD * 0.5 + 0.01 * S],
    [L.cabW * 0.32, L.footH + 0.16 * S, -L.cabD * 0.5 - 0.055 * S],
    [L.cabW * 0.24, L.footH + 0.06 * S, -L.cabD * 0.5 - 0.048 * S],
    [L.cabW * 0.18, L.footH + 0.02 * S, -L.cabD * 0.5 - 0.01 * S]
  ], 0.014 * S, 12, 8);
  const powerCable = makeMesh('rear_power_cable', cableGeo, matDark);
  mainGroup.add(powerCable);
  cableGeo.dispose();

  const sideBumperGeo = makeRoundedBox(0.026 * S, 0.34 * S, 0.26 * S, 0.008 * S, 1, 2.6);
  const sideGrille = makeMesh('side_r_service_plate', sideBumperGeo, matSteel);
  sideGrille.position.set(L.cabW * 0.5 + 0.008 * S, L.footH + 0.32 * S, -0.04 * S);
  mainGroup.add(sideGrille);
  sideBumperGeo.dispose();

  if (L.hasSideRecycleBin) {
    const binGroup = makeGroup('side_recycle_bin_assembly');
    animGroup.add(binGroup);

    const binBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.binW, L.binH, L.binD, 0.028 * S, 2, 2.35, 1.04));
    const binBody = markNamedPart(makeMesh('recycle_bin_body', binBodyGeo, matBin));
    binBody.position.set(L.binX, L.binH * 0.5, 0.02 * S);
    binGroup.add(binBody);
    binBodyGeo.dispose();

    const binLidGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.binW + 0.026 * S, 0.11 * S, L.binD + 0.026 * S, 0.026 * S, 2, 2.25));
    const binLid = makeMesh('recycle_bin_hood', binLidGeo, matTrim);
    binLid.position.set(L.binX, L.binH + 0.045 * S, 0.02 * S);
    binGroup.add(binLid);
    binLidGeo.dispose();

    const holeRimGeo = new THREE.TorusGeometry(0.068 * S, 0.014 * S, 8, 16);
    const holeRim = makeMesh('recycle_bin_slot_rim', holeRimGeo, matSteel);
    holeRim.rotation.x = Math.PI * 0.5;
    holeRim.position.set(L.binX, L.binH + 0.098 * S, 0.04 * S);
    binGroup.add(holeRim);
    holeRimGeo.dispose();

    const holeCoreGeo = new THREE.CylinderGeometry(0.056 * S, 0.056 * S, 0.016 * S, 12);
    const holeCore = makeMesh('recycle_bin_slot_core', holeCoreGeo, matDark);
    holeCore.position.set(L.binX, L.binH + 0.094 * S, 0.04 * S);
    binGroup.add(holeCore);
    holeCoreGeo.dispose();

    mountSurfaceDecal('recycle_bin_front_decal', binBody, matBinDecal, [L.binW * 0.68, L.binW * 0.68], {
      face: '+z',
      offsetUV: [0, 0.06 * S],
      surfaceOffset: 0.0045 * S,
      parent: binGroup
    });

    for (const [bi, by] of [[1, 0.24 * S], [2, 0.62 * S]]) {
      const bracket = makeStrutBetween(
        `recycle_bin_bracket_${bi}`,
        [-L.cabW * 0.5 + 0.02 * S, by, 0.02 * S],
        [L.binX + L.binW * 0.5 - 0.02 * S, by, 0.02 * S],
        0.016 * S, matSteel, { embed: 0.012 * S, radialSeg: 8, parent: binGroup }
      );
      binGroup.add(bracket);
    }

    addAutoCollider(binGroup, {
      name: 'col_recycle_bin',
      type: 'box',
      parentNode: animGroup,
      layer: 'prop'
    });
  }

  addSocket('interior_socket', animGroup, [0, shelfYs[1] + 0.02 * S, innerBackZ + shelfD * 0.5], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [-L.cabW * 0.16, L.cabTopY + L.roofCapH, -L.cabD * 0.10], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, L.footH + L.chuteBorder + 0.02 * S, L.cabD * 0.5 - L.chuteRecess * 0.5], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider(mainGroup, {
    name: 'col_machine_body',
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