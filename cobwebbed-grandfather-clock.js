// Asset: cobwebbed_grandfather_clock | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Tiered gothic grandfather clock with recessed pendulum bay, hinged glass door, 512px Roman dial, and 3D cobwebs.
// Rig: hinge_mechanism (door_l_pivot, pendulum_pivot, hand_hour_pivot, hand_minute_pivot) | alignMode: bottom-only

export const meta = {
  id: 'cobwebbed_grandfather_clock',
  name: 'Cobwebbed Grandfather Clock',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.55,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'animated_pendulum', 'customizable_colorway'],
  sceneTags: ['dungeon', 'haunted', 'clock', 'grandfather_clock', 'cobweb', 'gothic', 'antique', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside lower pendulum cabinet behind the glass door for hidden keys, scrolls, or relics',
    top_stack: 'Crown pedestal mount between swan-neck scrolls for candles, ravens, or haunting props',
    slot_1: 'Front base plinth ledge for resting pocket watches, keys, or talismans'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'haunted_walnut',
      options: ['haunted_walnut', 'crypt_ebony', 'aged_mahogany']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    clockHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.15,
      min: 1.75,
      max: 2.55,
      step: 0.05
    },
    cobwebDensity: {
      type: 'select',
      group: 'structure',
      default: 'heavy',
      options: ['none', 'light', 'heavy']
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
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Haunted Walnut Clock',
      values: { colorway: 'haunted_walnut', accentColor: '', clockHeight: 2.15, cobwebDensity: 'heavy', openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Clean Parlor Clock',
      values: { colorway: 'aged_mahogany', accentColor: '', clockHeight: 1.75, cobwebDensity: 'none', openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Crypt Timepiece',
      values: { colorway: 'crypt_ebony', accentColor: '', clockHeight: 2.55, cobwebDensity: 'heavy', openAmount: 0.5, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Midnight Spectral Chime',
      values: { colorway: 'crypt_ebony', accentColor: '#00E5FF', clockHeight: 2.25, cobwebDensity: 'heavy', openAmount: 0.3, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Mahogany Pendulum',
      values: { colorway: 'aged_mahogany', accentColor: '#FF9E2C', clockHeight: 2.00, cobwebDensity: 'light', openAmount: 0.8, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'cobwebbed_candelabra',
    'gothic_iron_lantern',
    'antique_wooden_bookshelf',
    'cursed_velvet_armchair'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeBeveledExtrude,
    makeTaperedTube, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['haunted_walnut', 'crypt_ebony', 'aged_mahogany'], 'haunted_walnut');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const clockHeight = clamp(options.clockHeight, 1.75, 2.55, 2.15);
  const cobwebDensity = pick(options.cobwebDensity, ['none', 'light', 'heavy'], 'heavy');
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, clockHeight, cobwebDensity, openAmount, nightMode, scale: scaleVal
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
    haunted_walnut: { wood: '#5C3D28', darkWood: '#3A2518', velvet: '#4A1F28', brass: '#CFA049', iron: '#353B45', dial: '#E6D8B8', glow: '#7CF0C2', web: '#DCD8CC' },
    crypt_ebony:    { wood: '#34363E', darkWood: '#22242B', velvet: '#2E223D', brass: '#B69A64', iron: '#2A2F38', dial: '#D4D6DC', glow: '#00E5FF', web: '#D5DCE2' },
    aged_mahogany:  { wood: '#6B2F22', darkWood: '#431C14', velvet: '#3B281B', brass: '#DDA84B', iron: '#3B3430', dial: '#EFE0BE', glow: '#FF9E2C', web: '#E5DDD0' }
  };
  const pal = PALETTES[colorway] || PALETTES.haunted_walnut;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const totalH = clockHeight * S;
  const footH = 0.055 * S;
  const baseH = totalH * 0.21;
  const baseW = 0.56 * S;
  const baseD = 0.36 * S;
  const baseTopY = footH + baseH;

  const waistCollarH = 0.048 * S;
  const waistH = totalH * 0.44;
  const waistW = 0.44 * S;
  const waistD = 0.30 * S;
  const waistBotY = baseTopY + waistCollarH;
  const waistCenterY = waistBotY + waistH * 0.5;
  const waistTopY = waistBotY + waistH;
  const waistBorder = 0.052 * S;
  const waistRecessD = waistD * 0.74;

  const hoodCollarH = 0.052 * S;
  const hoodH = totalH * 0.23;
  const hoodW = 0.54 * S;
  const hoodD = 0.35 * S;
  const hoodBotY = waistTopY + hoodCollarH;
  const hoodCenterY = hoodBotY + hoodH * 0.5;
  const hoodTopY = hoodBotY + hoodH;

  const rDial = Math.min(hoodW * 0.32, hoodH * 0.36);
  const dialCenterY = hoodBotY + hoodH * 0.47;
  const dialFaceZ = hoodD * 0.5 - 0.018 * S;

  const doorW = waistW - 0.044 * S;
  const doorH = waistH - 0.044 * S;
  const doorThick = 0.026 * S;
  const stileW = 0.042 * S;
  const doorHingeX = -doorW * 0.5;
  const doorHingeZ = waistD * 0.5 + 0.012 * S;

  const pendulumPivotY = waistTopY - 0.045 * S;
  const pendulumZ = waistD * 0.5 - waistRecessD * 0.44;
  const pendulumLen = waistH * 0.68;
  const rBob = 0.068 * S;

  const crownPlinthH = 0.046 * S;
  const crownTopY = hoodTopY + crownPlinthH;

  const L = strictLayout({
    S, totalH, footH, baseH, baseW, baseD, baseTopY,
    waistCollarH, waistH, waistW, waistD, waistBotY, waistCenterY, waistTopY, waistBorder, waistRecessD,
    hoodCollarH, hoodH, hoodW, hoodD, hoodBotY, hoodCenterY, hoodTopY,
    rDial, dialCenterY, dialFaceZ,
    doorW, doorH, doorThick, stileW, doorHingeX, doorHingeZ,
    pendulumPivotY, pendulumZ, pendulumLen, rBob,
    crownPlinthH, crownTopY
  });

  const smooth = roleProfile.smoothness || 2.35;
  const matWood = makeMat('mat_clock_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.03, weathering: 'subtle'
  });
  const matWoodDark = makeMat('mat_clock_wood_dark', 'secondary_trim', {
    color: pal.darkWood, roughness: 0.78, metalness: 0.03, weathering: 'subtle'
  });
  const matVelvet = makeMat('mat_clock_velvet', 'cloth_accent', {
    color: pal.velvet, roughness: 0.88, metalness: 0.0, microTexture: true, microKind: 'cloth_fold'
  });
  const matBrass = makeMat('mat_clock_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, weathering: 'subtle'
  });
  const matIron = makeMat('mat_clock_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.38, metalness: 0.52, hdrMetalness: 0.84
  });
  const matGlass = makeMat('mat_clock_glass', 'glass_clear', {
    color: '#B8D4DE', roughness: 0.12, metalness: 0.12,
    transparent: true, opacity: 0.28, depthWrite: false, renderOrder: 4
  });
  const matGlow = makeMat('mat_clock_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.14,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.14,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.14,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matWeb = makeMat('mat_clock_cobweb', 'cloth_accent', {
    color: pal.web, roughness: 0.86, metalness: 0.0,
    transparent: true, opacity: 0.72, depthWrite: false, renderOrder: 6
  });
  const matSpider = makeMat('mat_clock_spider', 'organic_skin', {
    color: '#1E1B24', roughness: 0.36, metalness: 0.08
  });

  const matDialDecal = makeCanvasDecal('mat_clock_dial_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rOuter = w * 0.48;
    const grad = ctx2d.createRadialGradient(cx, cy, rOuter * 0.15, cx, cy, rOuter);
    grad.addColorStop(0, '#F0E4C8');
    grad.addColorStop(0.72, '#DDD0AE');
    grad.addColorStop(1, '#AE9C78');
    ctx2d.fillStyle = grad;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = '#3B2B1C';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter * 0.93, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter * 0.65, 0, Math.PI * 2);
    ctx2d.stroke();

    for (let i = 0; i < 60; i++) {
      const a = (i / 60) * Math.PI * 2 - Math.PI * 0.5;
      const isMajor = i % 5 === 0;
      const r0 = rOuter * (isMajor ? 0.83 : 0.88);
      const r1 = rOuter * 0.92;
      ctx2d.strokeStyle = isMajor ? '#2A1D12' : '#5A4834';
      ctx2d.lineWidth = isMajor ? 5 : 2;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0);
      ctx2d.lineTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1);
      ctx2d.stroke();
    }

    const romans = ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];
    ctx2d.fillStyle = '#24180F';
    ctx2d.font = 'bold 34px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2 - Math.PI * 0.5;
      const rx = cx + Math.cos(a) * rOuter * 0.74;
      const ry = cy + Math.sin(a) * rOuter * 0.74;
      ctx2d.fillText(romans[i], rx, ry, 52);
    }

    ctx2d.strokeStyle = 'rgba(72, 54, 34, 0.45)';
    ctx2d.lineWidth = 2.5;
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * rOuter * 0.16, cy + Math.sin(a) * rOuter * 0.16);
      ctx2d.lineTo(cx + Math.cos(a) * rOuter * 0.56, cy + Math.sin(a) * rOuter * 0.56);
      ctx2d.stroke();
    }

    ctx2d.fillStyle = '#3B2A1A';
    ctx2d.font = 'italic 20px Georgia, serif';
    ctx2d.fillText('TEMPUS', cx, cy + rOuter * 0.34, 140);
  }, {
    width: 512, height: 512, clipCircle: true, roughness: 0.62, metalness: 0.06,
    dayEmissive: '#221A10', dayEmissiveIntensity: 0.03,
    nightEmissive: glowHex, nightEmissiveIntensity: nightMode ? 0.42 : 0.03,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.haunted_walnut;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_clock_wood) matByName.mat_clock_wood.color.set(p.wood);
    if (matByName.mat_clock_wood_dark) matByName.mat_clock_wood_dark.color.set(p.darkWood);
    if (matByName.mat_clock_velvet) matByName.mat_clock_velvet.color.set(p.velvet);
    if (matByName.mat_clock_brass) matByName.mat_clock_brass.color.set(p.brass);
    if (matByName.mat_clock_iron) matByName.mat_clock_iron.color.set(p.iron);
    if (matByName.mat_clock_cobweb) matByName.mat_clock_cobweb.color.set(p.web);
    if (matByName.mat_clock_glow) {
      matByName.mat_clock_glow.color.set(gHex);
      setDayEmissive(matByName.mat_clock_glow, gHex, 0.14);
      setNightEmissive(matByName.mat_clock_glow, gHex, 1.45);
    }
    if (matByName.mat_clock_dial_decal) {
      setDayEmissive(matByName.mat_clock_dial_decal, '#221A10', 0.03);
      setNightEmissive(matByName.mat_clock_dial_decal, gHex, 0.42);
    }
  });

  // ---- 1. Turned Bun Feet & Stepped Plinth Base ----
  const footGeo = makeLatheProfile([
    [0, 0], [0.038 * S, 0], [0.052 * S, 0.018 * S], [0.048 * S, 0.040 * S],
    [0.036 * S, L.footH], [0, L.footH]
  ], 12);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`clock_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matWoodDark);
      foot.position.set(sx * (L.baseW * 0.5 - 0.062 * S), 0, sz * (L.baseD * 0.5 - 0.062 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const baseGeo = makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.016 * S, 2, smooth, 0.96);
  const baseMesh = markNamedPart(makeMesh('clock_base_plinth', baseGeo, matWood));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const baseFrontPanelGeo = makeRecessedPanel(
    L.baseW * 0.74, L.baseH * 0.64, 0.034 * S, 0.036 * S, 0.014 * S, 0.008 * S, { face: '+z' }
  );
  const baseFrontPanel = makeMesh('clock_base_front_frame', baseFrontPanelGeo, matWoodDark);
  baseFrontPanel.position.set(0, L.footH + L.baseH * 0.50, L.baseD * 0.5 + 0.008 * S);
  animGroup.add(baseFrontPanel);
  baseFrontPanelGeo.dispose();

  const baseMedallionGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0.055 * S], [0.042 * S, 0], [0, -0.055 * S], [-0.042 * S, 0]],
    0.014 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  const baseMedallion = makeMesh('clock_base_medallion', baseMedallionGeo, matBrass);
  baseMedallion.position.set(0, L.footH + L.baseH * 0.50, L.baseD * 0.5 + 0.014 * S);
  animGroup.add(baseMedallion);
  baseMedallionGeo.dispose();

  const baseBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.065 * S, 0.042 * S, 0.008 * S, 1, 3.0));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const br = makeMesh(`clock_base_bracket_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, baseBracketGeo, matIron);
      br.position.set(sx * (L.baseW * 0.5 - 0.012 * S), L.footH + 0.038 * S, sz * (L.baseD * 0.5 - 0.012 * S));
      animGroup.add(br);
    }
  }
  baseBracketGeo.dispose();

  const waistCollarGeo = makeRoundedBox(L.baseW + 0.032 * S, L.waistCollarH, L.baseD + 0.032 * S, 0.014 * S, 2, smooth, 0.92);
  const waistCollar = markNamedPart(makeMesh('clock_waist_collar', waistCollarGeo, matWoodDark));
  waistCollar.position.set(0, L.baseTopY + L.waistCollarH * 0.5, 0);
  animGroup.add(waistCollar);
  waistCollarGeo.dispose();

  // ---- 2. Hollow Waist Trunk, Velvet Interior & Back Paneling ----
  const waistGeo = makeRecessedPanel(
    L.waistW, L.waistH, L.waistD, L.waistBorder, L.waistRecessD, 0.014 * S, { face: '+z' }
  );
  const waistMesh = markNamedPart(makeMesh('clock_waist_trunk', waistGeo, matWood));
  waistMesh.position.set(0, L.waistCenterY, 0);
  animGroup.add(waistMesh);
  waistGeo.dispose();

  const velvetBackGeo = makeRoundedBox(
    L.waistW - L.waistBorder * 2.15, L.waistH - L.waistBorder * 2.15, 0.012 * S, 0.003 * S, 1, 2.5
  );
  const velvetBack = makeMesh('clock_interior_velvet', velvetBackGeo, matVelvet, false);
  velvetBack.position.set(0, L.waistCenterY, L.waistD * 0.5 - L.waistRecessD + 0.012 * S);
  animGroup.add(velvetBack);
  velvetBackGeo.dispose();

  const rearPanelGeo = makeRecessedPanel(
    L.waistW * 0.72, L.waistH * 0.76, 0.024 * S, 0.032 * S, 0.010 * S, 0.006 * S, { face: '-z' }
  );
  const rearPanel = makeMesh('clock_rear_access_panel', rearPanelGeo, matWoodDark);
  rearPanel.position.set(0, L.waistCenterY, -L.waistD * 0.5 - 0.006 * S);
  animGroup.add(rearPanel);
  rearPanelGeo.dispose();

  const rearLatchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.068 * S, 0.014 * S, 0.004 * S, 1, 3.0));
  const rearLatch = makeMesh('clock_rear_latch', rearLatchGeo, matIron);
  rearLatch.position.set(L.waistW * 0.28, L.waistCenterY + 0.04 * S, -L.waistD * 0.5 - 0.018 * S);
  animGroup.add(rearLatch);
  rearLatchGeo.dispose();

  const pilasterGeo = makeLatheProfile([
    [0, 0], [0.030 * S, 0], [0.032 * S, 0.035 * S], [0.024 * S, 0.065 * S],
    [0.022 * S, L.waistH - 0.065 * S], [0.032 * S, L.waistH - 0.035 * S],
    [0.030 * S, L.waistH], [0, L.waistH]
  ], 10);
  for (const sx of [-1, 1]) {
    const pil = makeMesh(`clock_waist_pilaster_${sx > 0 ? 'l' : 'r'}`, pilasterGeo, matWoodDark);
    pil.position.set(sx * (L.waistW * 0.5 - 0.012 * S), L.waistBotY, L.waistD * 0.5 - 0.018 * S);
    animGroup.add(pil);
  }
  pilasterGeo.dispose();

  // ---- 3. Hanging Brass Counterweights & Articulated Pendulum ----
  const rWeight = 0.026 * S;
  const weightH = 0.18 * S;
  const weightGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [rWeight * 0.72, 0], [rWeight, 0.018 * S], [rWeight, weightH - 0.018 * S],
    [rWeight * 0.65, weightH], [0, weightH]
  ], 12));
  const weightConfigs = [
    { tag: 'l', x: -0.105 * S, yBot: L.waistBotY + L.waistH * 0.42 },
    { tag: 'r', x: 0.105 * S, yBot: L.waistBotY + L.waistH * 0.28 }
  ];
  for (const wc of weightConfigs) {
    const wt = makeMesh(`clock_weight_${wc.tag}`, weightGeo, matBrass);
    wt.position.set(wc.x, wc.yBot, L.pendulumZ - 0.036 * S);
    animGroup.add(wt);
    makeStrutBetween(
      `clock_weight_chain_${wc.tag}`,
      [wc.x, L.waistTopY - 0.028 * S, L.pendulumZ - 0.036 * S],
      [wc.x, wc.yBot + weightH, L.pendulumZ - 0.036 * S],
      0.005 * S, matIron, { embed: 0.010 * S, radialSeg: 6, parent: animGroup }
    );
  }
  weightGeo.dispose();

  const pendulumPivot = markNamedPart(mountPivotAtLocal('pendulum_pivot', animGroup, [0, L.pendulumPivotY, L.pendulumZ], {
    role: 'pendulum_swing',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-18, 18] },
    idleMotion: { swayAmpDeg: 11, swayHz: 0.5 }
  }));
  const pendulumOffset = makeOffsetGroup(pendulumPivot, 'pendulum_swing_offset', { rot: [0, 0, 0.07] });

  const rodGeo = makeTaperedTube([[0, 0, 0], [0, -L.pendulumLen, 0]], [0.008 * S, 0.010 * S], 8, 8);
  const rodMesh = makeMesh('clock_pendulum_rod', rodGeo, matBrass);
  pendulumOffset.add(rodMesh);
  rodGeo.dispose();

  const bobGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.018 * S], [L.rBob * 0.65, -0.016 * S], [L.rBob, -0.004 * S],
    [L.rBob, 0.004 * S], [L.rBob * 0.65, 0.016 * S], [0, 0.018 * S]
  ], 16));
  const bobMesh = markNamedPart(makeMesh('clock_pendulum_bob', bobGeo, matBrass));
  bobMesh.rotation.x = Math.PI * 0.5;
  bobMesh.position.set(0, -L.pendulumLen, 0);
  pendulumOffset.add(bobMesh);
  bobGeo.dispose();

  const bobGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.020 * S, 0)));
  const bobGem = makeMesh('clock_pendulum_gem', bobGemGeo, matGlow, false);
  bobGem.position.set(0, -L.pendulumLen, 0.018 * S);
  pendulumOffset.add(bobGem);
  bobGemGeo.dispose();

  // ---- 4. Hinged Glass Pendulum Door (door_l_pivot) ----
  const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [L.doorHingeX, L.waistCenterY, L.doorHingeZ], {
    role: 'door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorOffset = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [0, -openAmount * 1.52, 0] });

  const stileGeo = makeRoundedBox(L.stileW, L.doorH, L.doorThick, 0.006 * S, 1, smooth);
  const stileL = makeMesh('clock_door_stile_l', stileGeo, matWoodDark);
  stileL.position.set(L.stileW * 0.5, 0, L.doorThick * 0.5);
  doorOffset.add(stileL);

  const stileR = makeMesh('clock_door_stile_r', stileGeo, matWoodDark);
  stileR.position.set(L.doorW - L.stileW * 0.5, 0, L.doorThick * 0.5);
  doorOffset.add(stileR);
  stileGeo.dispose();

  const railGeo = makeRoundedBox(L.doorW - L.stileW * 2 + 0.008 * S, L.stileW, L.doorThick - 0.008 * S, 0.005 * S, 1, smooth);
  const railTop = makeMesh('clock_door_rail_top', railGeo, matWoodDark);
  railTop.position.set(L.doorW * 0.5, L.doorH * 0.5 - L.stileW * 0.5, L.doorThick * 0.5);
  doorOffset.add(railTop);

  const railBot = makeMesh('clock_door_rail_bot', railGeo, matWoodDark);
  railBot.position.set(L.doorW * 0.5, -L.doorH * 0.5 + L.stileW * 0.5, L.doorThick * 0.5);
  doorOffset.add(railBot);
  railGeo.dispose();

  const doorGlassGeo = makeRoundedBox(
    L.doorW - L.stileW * 1.88, L.doorH - L.stileW * 1.88, 0.006 * S, 0.002 * S, 1, 2.0
  );
  const doorGlass = markNamedPart(makeMesh('clock_door_glass', doorGlassGeo, matGlass, false));
  doorGlass.position.set(L.doorW * 0.5, 0, L.doorThick * 0.5);
  doorOffset.add(doorGlass);
  doorGlassGeo.dispose();

  const hingeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.022 * S, 0.012 * S, 0.004 * S, 1, 3.0));
  for (const [hi, hy] of [[1, L.doorH * 0.34], [2, -L.doorH * 0.34]]) {
    const hg = makeMesh(`clock_door_hinge_${hi}`, hingeGeo, matBrass);
    hg.position.set(0.012 * S, hy, L.doorThick + 0.004 * S);
    doorOffset.add(hg);
  }
  hingeGeo.dispose();

  const escutcheonGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0.036 * S], [0.016 * S, 0.014 * S], [0.012 * S, -0.032 * S], [0, -0.042 * S], [-0.012 * S, -0.032 * S], [-0.016 * S, 0.014 * S]],
    0.008 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }
  ));
  const escutcheon = makeMesh('clock_door_escutcheon', escutcheonGeo, matBrass);
  escutcheon.position.set(L.doorW - L.stileW * 0.5, 0.02 * S, L.doorThick + 0.004 * S);
  doorOffset.add(escutcheon);
  escutcheonGeo.dispose();

  const knobGeo = makeLatheProfile([
    [0, 0], [0.008 * S, 0], [0.007 * S, 0.014 * S], [0.016 * S, 0.022 * S],
    [0.014 * S, 0.034 * S], [0, 0.036 * S]
  ], 10);
  const knobMesh = markNamedPart(makeMesh('clock_door_knob', knobGeo, matBrass));
  knobMesh.rotation.x = Math.PI * 0.5;
  knobMesh.position.set(L.doorW - L.stileW * 0.5, 0.02 * S, L.doorThick + 0.006 * S);
  doorOffset.add(knobMesh);
  knobGeo.dispose();

  // ---- 5. Ornate Hood, Dial, Articulated Hands & Swan-Neck Crown ----
  const hoodCollarGeo = makeRoundedBox(L.hoodW + 0.034 * S, L.hoodCollarH, L.hoodD + 0.034 * S, 0.014 * S, 2, smooth, 1.06);
  const hoodCollar = markNamedPart(makeMesh('clock_hood_collar', hoodCollarGeo, matWoodDark));
  hoodCollar.position.set(0, L.waistTopY + L.hoodCollarH * 0.5, 0);
  animGroup.add(hoodCollar);
  hoodCollarGeo.dispose();

  const hoodGeo = makeRecessedPanel(
    L.hoodW, L.hoodH, L.hoodD, 0.048 * S, 0.055 * S, 0.016 * S, { face: '+z' }
  );
  const hoodMesh = markNamedPart(makeMesh('clock_hood_case', hoodGeo, matWood));
  hoodMesh.position.set(0, L.hoodCenterY, 0);
  animGroup.add(hoodMesh);
  hoodGeo.dispose();

  const sideFretGeoL = makeRecessedPanel(0.024 * S, L.hoodH * 0.56, L.hoodD * 0.52, 0.024 * S, 0.012 * S, 0.005 * S, { face: '+x' });
  const sideFretL = makeMesh('clock_hood_fret_l', sideFretGeoL, matWoodDark);
  sideFretL.position.set(L.hoodW * 0.5 + 0.006 * S, L.hoodCenterY, 0);
  animGroup.add(sideFretL);
  sideFretGeoL.dispose();

  const sideFretGeoR = makeRecessedPanel(0.024 * S, L.hoodH * 0.56, L.hoodD * 0.52, 0.024 * S, 0.012 * S, 0.005 * S, { face: '-x' });
  const sideFretR = makeMesh('clock_hood_fret_r', sideFretGeoR, matWoodDark);
  sideFretR.position.set(-L.hoodW * 0.5 - 0.006 * S, L.hoodCenterY, 0);
  animGroup.add(sideFretR);
  sideFretGeoR.dispose();

  const hoodColGeo = makeLatheProfile([
    [0, 0], [0.032 * S, 0], [0.034 * S, 0.032 * S], [0.024 * S, 0.055 * S],
    [0.022 * S, L.hoodH - 0.055 * S], [0.034 * S, L.hoodH - 0.032 * S],
    [0.032 * S, L.hoodH], [0, L.hoodH]
  ], 12);
  for (const sx of [-1, 1]) {
    const col = makeMesh(`clock_hood_column_${sx > 0 ? 'l' : 'r'}`, hoodColGeo, matWoodDark);
    col.position.set(sx * (L.hoodW * 0.5 - 0.024 * S), L.hoodBotY, L.hoodD * 0.5 - 0.010 * S);
    animGroup.add(col);
  }
  hoodColGeo.dispose();

  const dialBackGeo = makeLatheProfile([
    [0, -0.014 * S], [L.rDial, -0.014 * S], [L.rDial, 0.014 * S], [0, 0.014 * S]
  ], 24);
  const dialBackMesh = markNamedPart(makeMesh('clock_dial_plate', dialBackGeo, matBrass));
  dialBackMesh.rotation.x = Math.PI * 0.5;
  dialBackMesh.position.set(0, L.dialCenterY, L.dialFaceZ - 0.014 * S);
  animGroup.add(dialBackMesh);
  dialBackGeo.dispose();

  mountSurfaceDecal('clock_dial_face_decal', dialBackMesh, matDialDecal, [L.rDial * 1.80, L.rDial * 1.80], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const bezelMesh = markNamedPart(makeMesh(
    'clock_dial_bezel',
    new THREE.TorusGeometry(L.rDial + 0.006 * S, 0.016 * S, 10, 24),
    matBrass
  ));
  bezelMesh.position.set(0, L.dialCenterY, L.dialFaceZ + 0.006 * S);
  animGroup.add(bezelMesh);

  const hourPivot = markNamedPart(mountPivotAtLocal('hand_hour_pivot', animGroup, [0, L.dialCenterY, L.dialFaceZ + 0.012 * S], {
    role: 'clock_hand_hour',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-360, 360] }
  }));
  const hourOffset = makeOffsetGroup(hourPivot, 'hand_hour_offset', { rot: [0, 0, 0.42] });
  const hourHandGeo = makeBeveledExtrude([
    [-0.008 * S, -0.022 * S], [0.008 * S, -0.022 * S], [0.007 * S, L.rDial * 0.42],
    [0.018 * S, L.rDial * 0.48], [0, L.rDial * 0.60], [-0.018 * S, L.rDial * 0.48], [-0.007 * S, L.rDial * 0.42]
  ], 0.005 * S, 0.0015 * S, { axis: 'z', bevelSegments: 1 });
  hourOffset.add(makeMesh('clock_hand_hour', hourHandGeo, matIron, false));
  hourHandGeo.dispose();

  const minPivot = markNamedPart(mountPivotAtLocal('hand_minute_pivot', animGroup, [0, L.dialCenterY, L.dialFaceZ + 0.020 * S], {
    role: 'clock_hand_minute',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-360, 360] }
  }));
  const minOffset = makeOffsetGroup(minPivot, 'hand_minute_offset', { rot: [0, 0, 0.52] });
  const minHandGeo = makeBeveledExtrude([
    [-0.006 * S, -0.026 * S], [0.006 * S, -0.026 * S], [0.005 * S, L.rDial * 0.64],
    [0.013 * S, L.rDial * 0.72], [0, L.rDial * 0.84], [-0.013 * S, L.rDial * 0.72], [-0.005 * S, L.rDial * 0.64]
  ], 0.005 * S, 0.0015 * S, { axis: 'z', bevelSegments: 1 });
  minOffset.add(makeMesh('clock_hand_minute', minHandGeo, matIron, false));
  minHandGeo.dispose();

  const centerCap = makeMesh('clock_dial_center_cap', new THREE.SphereGeometry(0.014 * S, 10, 8), matBrass, false);
  centerCap.position.set(0, L.dialCenterY, L.dialFaceZ + 0.025 * S);
  animGroup.add(centerCap);

  const hoodGlassGeo = new THREE.SphereGeometry(L.rDial * 0.99, 18, 12, 0, Math.PI * 2, 0, Math.PI * 0.5);
  hoodGlassGeo.scale(1, 0.14, 1);
  const hoodGlass = makeMesh('clock_dial_glass', hoodGlassGeo, matGlass, false);
  hoodGlass.rotation.x = Math.PI * 0.5;
  hoodGlass.position.set(0, L.dialCenterY, L.dialFaceZ + 0.016 * S);
  animGroup.add(hoodGlass);

  const moonGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0)));
  const moonGem = makeMesh('clock_moonphase_gem', moonGemGeo, matGlow, false);
  moonGem.position.set(0, L.dialCenterY + L.rDial + 0.036 * S, L.dialFaceZ + 0.010 * S);
  animGroup.add(moonGem);
  moonGemGeo.dispose();

  // ---- 6. Crown Cornice, Swan-Neck Pediment & 3 Spire Finials ----
  const crownCorniceGeo = makeRoundedBox(L.hoodW + 0.056 * S, L.crownPlinthH, L.hoodD + 0.056 * S, 0.014 * S, 2, smooth, 1.06);
  const crownCornice = markNamedPart(makeMesh('clock_crown_cornice', crownCorniceGeo, matWoodDark));
  crownCornice.position.set(0, L.hoodTopY + L.crownPlinthH * 0.5, 0);
  animGroup.add(crownCornice);
  crownCorniceGeo.dispose();

  for (const sx of [-1, 1]) {
    const scrollPts = [
      [sx * (L.hoodW * 0.48), L.crownTopY - 0.008 * S, L.hoodD * 0.18],
      [sx * (L.hoodW * 0.36), L.crownTopY + 0.115 * S, L.hoodD * 0.18],
      [sx * (L.hoodW * 0.19), L.crownTopY + 0.150 * S, L.hoodD * 0.18],
      [sx * (L.hoodW * 0.11), L.crownTopY + 0.095 * S, L.hoodD * 0.18]
    ];
    const scrollGeo = makeTaperedTube(scrollPts, [0.032 * S, 0.036 * S, 0.030 * S, 0.024 * S], 12, 8, {
      profile: 'd_trim', aspect: 1.25, normalHint: [0, 0, 1]
    });
    animGroup.add(makeMesh(`clock_swan_scroll_${sx > 0 ? 'l' : 'r'}`, scrollGeo, matWood));
    scrollGeo.dispose();

    const rosette = makeMesh(
      `clock_scroll_rosette_${sx > 0 ? 'l' : 'r'}`,
      new THREE.SphereGeometry(0.026 * S, 10, 8),
      matBrass
    );
    rosette.scale.set(1, 1, 0.65);
    rosette.position.set(sx * (L.hoodW * 0.11), L.crownTopY + 0.095 * S, L.hoodD * 0.18 + 0.018 * S);
    animGroup.add(rosette);
  }

  const centerPedestalGeo = makeRoundedBox(0.11 * S, 0.095 * S, 0.11 * S, 0.010 * S, 1, smooth, 0.90);
  const centerPedestal = makeMesh('clock_crown_pedestal', centerPedestalGeo, matWoodDark);
  centerPedestal.position.set(0, L.crownTopY + 0.044 * S, 0);
  animGroup.add(centerPedestal);
  centerPedestalGeo.dispose();

  const buildFinialGeo = (hScale, rScale) => makeLatheProfile([
    [0, 0], [0.028 * S * rScale, 0], [0.020 * S * rScale, 0.024 * S * hScale],
    [0.034 * S * rScale, 0.068 * S * hScale], [0.014 * S * rScale, 0.112 * S * hScale],
    [0.018 * S * rScale, 0.132 * S * hScale], [0.004 * S * rScale, 0.195 * S * hScale],
    [0, 0.205 * S * hScale]
  ], 12);

  const centerFinialGeo = bakeConvexEdgeHighlight(buildFinialGeo(1.0, 1.0));
  const centerFinial = markNamedPart(makeMesh('clock_finial_center', centerFinialGeo, matBrass));
  centerFinial.position.set(0, L.crownTopY + 0.088 * S, 0);
  animGroup.add(centerFinial);
  centerFinialGeo.dispose();

  const sideFinialGeo = bakeConvexEdgeHighlight(buildFinialGeo(0.72, 0.78));
  for (const sx of [-1, 1]) {
    const sf = makeMesh(`clock_finial_${sx > 0 ? 'l' : 'r'}`, sideFinialGeo, matBrass);
    sf.position.set(sx * (L.hoodW * 0.46), L.crownTopY - 0.004 * S, L.hoodD * 0.34);
    animGroup.add(sf);
  }
  sideFinialGeo.dispose();

  // ---- 7. Cobwebs & Tiny Spider (Structure Knob: cobwebDensity) ----
  const addCobwebFan = (prefix, parent, origin, anchors, rings) => {
    const rThread = 0.0036 * S;
    for (let i = 0; i < anchors.length; i++) {
      const a = anchors[i];
      const mid = [
        (origin[0] + a[0]) * 0.5,
        (origin[1] + a[1]) * 0.5 - 0.010 * S,
        (origin[2] + a[2]) * 0.5 + 0.006 * S
      ];
      const spokeGeo = makeTaperedTube([origin, mid, a], [rThread, rThread * 0.85, rThread], 6, 5);
      parent.add(makeMesh(`${prefix}_spoke_${i + 1}`, spokeGeo, matWeb, false));
      spokeGeo.dispose();
    }
    for (let ri = 1; ri <= rings; ri++) {
      const t = ri / (rings + 0.35);
      for (let i = 0; i < anchors.length - 1; i++) {
        const p0 = [
          origin[0] + (anchors[i][0] - origin[0]) * t,
          origin[1] + (anchors[i][1] - origin[1]) * t,
          origin[2] + (anchors[i][2] - origin[2]) * t
        ];
        const p1 = [
          origin[0] + (anchors[i + 1][0] - origin[0]) * t,
          origin[1] + (anchors[i + 1][1] - origin[1]) * t,
          origin[2] + (anchors[i + 1][2] - origin[2]) * t
        ];
        const sag = [
          (p0[0] + p1[0]) * 0.5,
          (p0[1] + p1[1]) * 0.5 - 0.012 * S * t,
          (p0[2] + p1[2]) * 0.5 + 0.005 * S
        ];
        const arcGeo = makeTaperedTube([p0, sag, p1], rThread * 0.82, 5, 4);
        parent.add(makeMesh(`${prefix}_ring_${ri}_${i + 1}`, arcGeo, matWeb, false));
        arcGeo.dispose();
      }
    }
  };

  if (cobwebDensity !== 'none') {
    addCobwebFan(
      'clock_web_crown_r',
      animGroup,
      [-0.02 * S, L.crownTopY + 0.14 * S, L.hoodD * 0.18],
      [
        [-L.hoodW * 0.44, L.crownTopY + 0.09 * S, L.hoodD * 0.32],
        [-L.hoodW * 0.34, L.crownTopY + 0.12 * S, L.hoodD * 0.19],
        [-L.hoodW * 0.22, L.crownTopY + 0.02 * S, L.hoodD * 0.24],
        [-0.02 * S, L.crownTopY + 0.25 * S, 0.01 * S]
      ],
      cobwebDensity === 'heavy' ? 3 : 2
    );

    addCobwebFan(
      'clock_web_hood_l',
      animGroup,
      [L.hoodW * 0.46, L.hoodTopY - 0.02 * S, L.hoodD * 0.5 + 0.008 * S],
      [
        [L.hoodW * 0.12, L.hoodTopY - 0.02 * S, L.hoodD * 0.5 + 0.008 * S],
        [L.hoodW * 0.20, L.hoodTopY - 0.14 * S, L.hoodD * 0.5 + 0.014 * S],
        [L.hoodW * 0.44, L.hoodTopY - 0.24 * S, L.hoodD * 0.5 + 0.008 * S]
      ],
      cobwebDensity === 'heavy' ? 3 : 2
    );

    if (cobwebDensity === 'heavy') {
      addCobwebFan(
        'clock_web_door_corner',
        doorOffset,
        [L.stileW * 0.9, L.doorH * 0.5 - L.stileW * 0.9, L.doorThick + 0.006 * S],
        [
          [L.doorW * 0.58, L.doorH * 0.5 - L.stileW * 0.9, L.doorThick + 0.006 * S],
          [L.doorW * 0.42, L.doorH * 0.5 - L.stileW * 3.4, L.doorThick + 0.008 * S],
          [L.stileW * 0.9, L.doorH * 0.5 - L.stileW * 4.8, L.doorThick + 0.006 * S]
        ],
        3
      );

      addCobwebFan(
        'clock_web_plinth_r',
        animGroup,
        [-L.waistW * 0.48, L.waistBotY + 0.16 * S, L.waistD * 0.5 + 0.010 * S],
        [
          [-L.baseW * 0.48, L.baseTopY + L.waistCollarH * 0.8, L.baseD * 0.5 + 0.008 * S],
          [-L.waistW * 0.28, L.waistBotY + 0.01 * S, L.waistD * 0.5 + 0.014 * S],
          [-L.waistW * 0.48, L.waistBotY + 0.01 * S, L.waistD * 0.10]
        ],
        2
      );

      // Tiny stylized vinyl spider perched on the upper-right crown cobweb
      const spX = -L.hoodW * 0.27;
      const spY = L.crownTopY + 0.095 * S;
      const spZ = L.hoodD * 0.24;
      const spiderAbdomen = markNamedPart(makeMesh(
        'clock_spider_abdomen',
        makeSmoothBlob(0.022 * S, { wSeg: 10, hSeg: 8, amp: 0.04, scaleX: 0.92, scaleY: 0.88, scaleZ: 1.15, seed: 11 }),
        matSpider
      ));
      spiderAbdomen.position.set(spX, spY + 0.016 * S, spZ);
      animGroup.add(spiderAbdomen);

      const spiderHead = makeMesh('clock_spider_head', new THREE.SphereGeometry(0.014 * S, 8, 6), matSpider);
      spiderHead.position.set(spX, spY - 0.006 * S, spZ + 0.012 * S);
      animGroup.add(spiderHead);

      for (const sx of [-1, 1]) {
        const spEye = makeMesh(`clock_spider_eye_${sx > 0 ? 'l' : 'r'}`, new THREE.SphereGeometry(0.0038 * S, 6, 6), matGlow, false);
        spEye.position.set(spX + sx * 0.0055 * S, spY - 0.011 * S, spZ + 0.023 * S);
        animGroup.add(spEye);

        for (let li = 0; li < 4; li++) {
          const spreadY = (1.5 - li) * 0.012 * S;
          const legGeo = makeTaperedTube([
            [spX + sx * 0.008 * S, spY + spreadY * 0.4, spZ + 0.006 * S],
            [spX + sx * 0.032 * S, spY + spreadY + 0.012 * S, spZ + 0.016 * S],
            [spX + sx * 0.044 * S, spY + spreadY - 0.016 * S, spZ + 0.004 * S]
          ], [0.0032 * S, 0.0024 * S, 0.0016 * S], 6, 4);
          animGroup.add(makeMesh(`clock_spider_leg_${sx > 0 ? 'l' : 'r'}_${li + 1}`, legGeo, matSpider, false));
          legGeo.dispose();
        }
      }
    }
  }

  // ---- 8. Sockets & Analytical Colliders ----
  addSocket('interior_socket', animGroup, [0, L.waistBotY + 0.08 * S, L.pendulumZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.crownTopY + 0.095 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, L.baseTopY + L.waistCollarH, L.baseD * 0.5 - 0.015 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider([baseMesh, waistMesh], {
    name: 'col_clock_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([hoodMesh, crownCornice], {
    name: 'col_clock_hood',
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