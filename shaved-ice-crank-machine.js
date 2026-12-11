// Asset: shaved_ice_crank_machine | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'shaved_ice_crank_machine',
  name: 'Shaved Ice Crank Machine',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.45,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_tabletop', 'crank_operated', 'culinary_station', 'customizable_colorway'],
  sceneTags: ['retro', 'kitchen', 'shaved_ice', 'kakigori', 'crank', 'machine', 'prop', 'street_food'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the drip tray platform directly beneath the shaving chute for ice bowls',
    slot_1: 'Side counter caddy zone for syrup bottles or garnish cups',
    top_stack: 'Top center of the vertical ice-clamp handwheel cap'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'mint_enamel',
      options: ['mint_enamel', 'crimson_retro', 'cobalt_vintage']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    hasServingBowl: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasSyrupRack: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    crankAngle: {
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
      label: 'Mint Enamel Shaver',
      values: { colorway: 'mint_enamel', accentColor: '', hasServingBowl: true, hasSyrupRack: true, crankAngle: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Countertop Unit',
      values: { colorway: 'cobalt_vintage', accentColor: '', hasServingBowl: false, hasSyrupRack: false, crankAngle: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Crimson Stall Shaver',
      values: { colorway: 'crimson_retro', accentColor: '', hasServingBowl: true, hasSyrupRack: true, crankAngle: 0.35, nightMode: false, scale: 1.3 }
    },
    night_or_state: {
      label: 'Night Market Illuminated',
      values: { colorway: 'cobalt_vintage', accentColor: '#00E5FF', hasServingBowl: true, hasSyrupRack: false, crankAngle: 0.65, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Syrup Caddy Prep Mode',
      values: { colorway: 'crimson_retro', accentColor: '#FF9E2C', hasServingBowl: false, hasSyrupRack: true, crankAngle: 0.25, nightMode: false, scale: 1.15 }
    }
  },
  relatedAssets: [
    'retro_syrup_bottle_set',
    'vintage_soda_fountain_dispenser',
    'countertop_waffle_iron',
    'enamel_serving_tray_set'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal, makeStrutBetween,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['mint_enamel', 'crimson_retro', 'cobalt_vintage'], 'mint_enamel');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const hasServingBowl = options.hasServingBowl !== undefined ? Boolean(options.hasServingBowl) : true;
  const hasSyrupRack = options.hasSyrupRack !== undefined ? Boolean(options.hasSyrupRack) : true;
  const crankAngle = clamp(options.crankAngle, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, hasServingBowl, hasSyrupRack, crankAngle, nightMode, scale: scaleVal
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
    mint_enamel:    { enamel: '#4FB5A8', trim: '#FFF6E5', brass: '#D4A24C', steel: '#B8C4D0', darkIron: '#3A414A', wood: '#9C6B3F', syrupA: '#FF3B6B', syrupB: '#56A846', glow: '#FF9E2C' },
    crimson_retro:  { enamel: '#C93B4B', trim: '#FFF6E5', brass: '#E0AE52', steel: '#C2CDD8', darkIron: '#333942', wood: '#8C5B32', syrupA: '#FF9E2C', syrupB: '#2F6FD6', glow: '#FF9E2C' },
    cobalt_vintage: { enamel: '#2F6FD6', trim: '#F2F6FA', brass: '#D4A24C', steel: '#B8C4D0', darkIron: '#2F3640', wood: '#9C6B3F', syrupA: '#FF3B6B', syrupB: '#00C2D1', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.mint_enamel;
  const accentHex = resolveHex(accentColor, pal.syrupA);
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const smooth = roleProfile.smoothness || 2.35;
  const L = strictLayout({
    S,
    footH: 0.024 * S,
    rFoot: 0.026 * S,
    baseW: 0.38 * S,
    baseH: 0.072 * S,
    baseD: 0.34 * S,
    baseTopY: 0.096 * S,
    trayW: 0.24 * S,
    trayH: 0.024 * S,
    trayD: 0.22 * S,
    trayZ: 0.032 * S,
    colX: 0.145 * S,
    colZ: -0.025 * S,
    bladeDeckY: 0.305 * S,
    archTopY: 0.565 * S,
    rIcePlate: 0.118 * S,
    iceW: 0.142 * S,
    iceH: 0.132 * S,
    iceD: 0.142 * S,
    rSpindle: 0.015 * S,
    topWheelY: 0.655 * S,
    rTopWheel: 0.076 * S,
    crankX: 0.228 * S,
    crankY: 0.365 * S,
    crankZ: -0.025 * S,
    rFlywheel: 0.148 * S,
    handleLen: 0.092 * S,
    rBowl: 0.088 * S,
    bowlH: 0.082 * S,
    caddyX: 0.258 * S,
    rBottle: 0.028 * S,
    bottleH: 0.145 * S
  });

  const matEnamel = makeMat('mat_shaver_enamel', 'primary_surface', {
    color: pal.enamel, roughness: 0.36, metalness: 0.08, clearcoat: 0.45, clearcoatRoughness: 0.18,
    weathering: 'subtle', aoMode: 'warm'
  });
  const matCream = makeMat('mat_shaver_cream', 'secondary_trim', {
    color: pal.trim, roughness: 0.44, metalness: 0.04, aoMode: 'warm'
  });
  const matBrass = makeMat('mat_shaver_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matSteel = makeMat('mat_shaver_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
  });
  const matIron = makeMat('mat_shaver_iron', 'metal_hardware', {
    color: pal.darkIron, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84
  });
  const matRubber = makeMat('mat_shaver_rubber', 'secondary_trim', {
    color: '#2A2F36', roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'rubber'
  });
  const matWood = makeMat('mat_shaver_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.02, microTexture: true, microKind: 'wood'
  });
  const matIce = makeMat('mat_shaver_ice', 'glass_clear', {
    color: '#D8F3FF', roughness: 0.12, metalness: 0.10,
    transparent: true, opacity: 0.68, depthWrite: false, side: THREE.FrontSide
  });
  const matGlass = makeMat('mat_shaver_glass', 'glass_clear', {
    color: '#8FD3F4', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.52, depthWrite: false, side: THREE.FrontSide
  });
  const matSnow = makeMat('mat_shaver_snow', 'stone_mineral', {
    color: '#EEF5FB', roughness: 0.90, metalness: 0.0, aoMode: 'cool'
  });
  const matSyrupA = makeMat('mat_shaver_syrup_a', 'cloth_accent', {
    color: accentHex, roughness: 0.14, metalness: 0.06, clearcoat: 0.6, clearcoatRoughness: 0.12
  });
  const matSyrupB = makeMat('mat_shaver_syrup_b', 'cloth_accent', {
    color: pal.syrupB, roughness: 0.14, metalness: 0.06, clearcoat: 0.6, clearcoatRoughness: 0.12
  });
  const matLamp = makeMat('mat_shaver_lamp', 'emissive_core', {
    color: glowHex, roughness: 0.16, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.mint_enamel;
    const aHex = rHex(applied.accentColor, p.syrupA);
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_shaver_enamel) matByName.mat_shaver_enamel.color.set(p.enamel);
    if (matByName.mat_shaver_cream) matByName.mat_shaver_cream.color.set(p.trim);
    if (matByName.mat_shaver_brass) matByName.mat_shaver_brass.color.set(p.brass);
    if (matByName.mat_shaver_steel) matByName.mat_shaver_steel.color.set(p.steel);
    if (matByName.mat_shaver_iron) matByName.mat_shaver_iron.color.set(p.darkIron);
    if (matByName.mat_shaver_wood) matByName.mat_shaver_wood.color.set(p.wood);
    if (matByName.mat_shaver_syrup_a) matByName.mat_shaver_syrup_a.color.set(aHex);
    if (matByName.mat_shaver_syrup_b) matByName.mat_shaver_syrup_b.color.set(p.syrupB);
    if (matByName.mat_shaver_lamp) {
      matByName.mat_shaver_lamp.color.set(gHex);
      setDayEmissive(matByName.mat_shaver_lamp, gHex, 0.16);
      setNightEmissive(matByName.mat_shaver_lamp, gHex, 1.45);
    }
  });

  // 1. Pedestal Base, Rubber Feet & Rear Plaque Brace
  const footGeo = makeLatheProfile([
    [0, 0], [L.rFoot, 0], [L.rFoot * 0.94, L.footH * 0.65], [L.rFoot * 0.72, L.footH], [0, L.footH]
  ], 12);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`shaver_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.baseW * 0.5 - 0.048 * S), 0, sz * (L.baseD * 0.5 - 0.046 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const baseGeo = makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.018 * S, { segments: 2, smoothness: smooth, taper: 0.94 });
  const baseMesh = markNamedPart(makeMesh('shaver_base_plinth', baseGeo, matEnamel));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const trimBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW + 0.012 * S, 0.014 * S, L.baseD + 0.012 * S, 0.005 * S, 1, 2.6));
  const trimBand = makeMesh('shaver_base_trim', trimBandGeo, matCream);
  trimBand.position.set(0, L.footH + L.baseH * 0.24, 0);
  animGroup.add(trimBand);
  trimBandGeo.dispose();

  const rearBraceGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.088 * S, 0.036 * S, 0.008 * S, 1, 2.6));
  const rearBrace = makeMesh('shaver_rear_brace', rearBraceGeo, matEnamel);
  rearBrace.position.set(0, L.baseTopY + 0.042 * S, -L.baseD * 0.5 + 0.036 * S);
  animGroup.add(rearBrace);
  rearBraceGeo.dispose();

  const matSerialDecal = makeCanvasDecal('mat_shaver_serial_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3A2A14';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('NO. 1958-K', w * 0.5, h * 0.52, w - 32);
  }, { width: 256, height: 96, roughness: 0.30, metalness: 0.45 });
  mountSurfaceDecal('shaver_serial_plate', rearBrace, matSerialDecal, [0.13 * S, 0.048 * S], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 2. Sliding Drip Tray (Prismatic Slide)
  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_tray_pivot', animGroup, [0, L.baseTopY + 0.004 * S, L.trayZ], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, 0.095 * S] },
    defaultOpenRatio: 0.0
  }));
  const drawerOffset = makeOffsetGroup(drawerPivot, 'drawer_tray_offset', { pos: [0, 0, 0] });

  const trayGeo = makeRecessedPanel(L.trayW, L.trayH, L.trayD, 0.016 * S, L.trayH * 0.65, 0.005 * S, { upAxis: '+y' });
  const trayMesh = markNamedPart(makeMesh('shaver_drip_tray', trayGeo, matSteel));
  trayMesh.position.set(0, L.trayH * 0.5, 0);
  drawerOffset.add(trayMesh);
  trayGeo.dispose();

  const grateGeo = makeRoundedBox(L.trayW - 0.042 * S, 0.006 * S, 0.012 * S, 0.002 * S, 1, 2.2);
  for (let i = -2; i <= 2; i++) {
    const slat = makeMesh(`shaver_tray_grate_${i + 3}`, grateGeo, matBrass);
    slat.position.set(0, L.trayH - 0.004 * S, i * 0.032 * S);
    drawerOffset.add(slat);
  }
  grateGeo.dispose();

  const pullKnobGeo = makeLatheProfile([
    [0, 0], [0.008 * S, 0], [0.008 * S, 0.010 * S], [0.016 * S, 0.016 * S], [0.014 * S, 0.024 * S], [0, 0.026 * S]
  ], 10);
  const pullKnob = makeMesh('shaver_tray_knob', pullKnobGeo, matBrass);
  pullKnob.rotation.x = Math.PI * 0.5;
  pullKnob.position.set(0, L.trayH * 0.48, L.trayD * 0.5 - 0.003 * S);
  drawerOffset.add(pullKnob);
  pullKnobGeo.dispose();

  // 3. Twin Sculpted Cast-Iron Arch Columns, Upper Crown & Shaving Deck
  const colFootGeo = makeLatheProfile([
    [0, 0], [0.044 * S, 0], [0.040 * S, 0.022 * S], [0.030 * S, 0.044 * S], [0, 0.044 * S]
  ], 14);
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const colBase = makeMesh(`shaver_col_base_${tag}`, colFootGeo, matBrass);
    colBase.position.set(sgn * L.colX, L.baseTopY - 0.008 * S, L.colZ);
    animGroup.add(colBase);

    const archPts = [
      [sgn * L.colX, L.baseTopY + 0.012 * S, L.colZ],
      [sgn * (L.colX + 0.016 * S), L.bladeDeckY - 0.04 * S, L.colZ],
      [sgn * (L.colX + 0.010 * S), L.bladeDeckY + 0.08 * S, L.colZ],
      [sgn * (L.colX * 0.72), L.archTopY - 0.045 * S, L.colZ],
      [sgn * 0.038 * S, L.archTopY, L.colZ]
    ];
    const colGeo = makeTaperedTube(archPts, [0.026 * S, 0.028 * S, 0.024 * S, 0.022 * S, 0.024 * S], 18, 12, {
      normalHint: [0, 0, 1], capEnds: true
    });
    const colMesh = markNamedPart(makeMesh(`shaver_arch_col_${tag}`, colGeo, matEnamel));
    animGroup.add(colMesh);
    colGeo.dispose();
  }
  colFootGeo.dispose();

  const crownBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.072 * S, 0.076 * S, 0.014 * S, 2, smooth));
  const crownBeam = markNamedPart(makeMesh('shaver_crown_beam', crownBeamGeo, matEnamel));
  crownBeam.position.set(0, L.archTopY, L.colZ);
  animGroup.add(crownBeam);
  crownBeamGeo.dispose();

  const crownBossGeo = makeLatheProfile([
    [0, 0], [0.038 * S, 0], [0.036 * S, 0.026 * S], [0.026 * S, 0.044 * S], [0, 0.044 * S]
  ], 14);
  const crownBoss = makeMesh('shaver_crown_boss', crownBossGeo, matBrass);
  crownBoss.position.set(0, L.archTopY + 0.026 * S, L.colZ);
  animGroup.add(crownBoss);
  crownBossGeo.dispose();

  // Front Retro Medallion Badge & Bezel on Crown Beam
  const matBadgeDecal = makeCanvasDecal('mat_shaver_badge_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#2F6FD6';
    ctx2d.font = 'bold 46px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ICE', cx, cy - 18, w * 0.64);
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.fillText('1958', cx, cy + 28, w * 0.64);
  }, { size: 256, clipCircle: true, roughness: 0.28, metalness: 0.15 });
  mountSurfaceDecal('shaver_front_badge', crownBeam, matBadgeDecal, [0.056 * S, 0.056 * S], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const badgeBezel = makeMesh('shaver_badge_bezel', new THREE.TorusGeometry(0.030 * S, 0.0045 * S, 8, 20), matBrass);
  badgeBezel.position.set(0, L.archTopY, L.colZ + 0.038 * S + 0.003 * S);
  animGroup.add(badgeBezel);

  // Shaving Deck Plate, Snow Chute, Steel Blade & Under-Deck Night Lamp
  const deckGeo = makeLatheProfile([
    [0, -0.020 * S], [L.rIcePlate * 0.94, -0.020 * S], [L.rIcePlate, -0.008 * S],
    [L.rIcePlate, 0.016 * S], [L.rIcePlate * 0.92, 0.022 * S], [0, 0.022 * S]
  ], 22);
  const deckMesh = markNamedPart(makeMesh('shaver_ice_deck', deckGeo, matCream));
  deckMesh.position.set(0, L.bladeDeckY, L.colZ);
  animGroup.add(deckMesh);
  deckGeo.dispose();

  const deckBridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.colX * 2 + 0.024 * S, 0.034 * S, 0.068 * S, 0.008 * S, 1, 2.6));
  const deckBridge = makeMesh('shaver_deck_bridge', deckBridgeGeo, matEnamel);
  deckBridge.position.set(0, L.bladeDeckY - 0.004 * S, L.colZ);
  animGroup.add(deckBridge);
  deckBridgeGeo.dispose();

  const chuteGeo = makeLatheProfile([
    [0, -0.048 * S], [0.044 * S, -0.048 * S], [0.062 * S, -0.012 * S], [0.072 * S, 0.0], [0, 0.0]
  ], 18);
  const chuteMesh = markNamedPart(makeMesh('shaver_snow_chute', chuteGeo, matSteel));
  chuteMesh.position.set(0, L.bladeDeckY - 0.014 * S, L.colZ + 0.022 * S);
  animGroup.add(chuteMesh);
  chuteGeo.dispose();

  const bladeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.008 * S, 0.024 * S, 0.002 * S, 1, 2.2));
  const bladeMesh = makeMesh('shaver_steel_blade', bladeGeo, matSteel);
  bladeMesh.position.set(0, L.bladeDeckY - 0.024 * S, L.colZ + 0.078 * S);
  bladeMesh.rotation.x = 0.28;
  animGroup.add(bladeMesh);
  bladeGeo.dispose();

  const thumbScrewGeo = makeLatheProfile([
    [0, 0], [0.006 * S, 0], [0.006 * S, 0.014 * S], [0.013 * S, 0.016 * S], [0.013 * S, 0.024 * S], [0, 0.024 * S]
  ], 10);
  for (const sgn of [-1, 1]) {
    const screw = makeMesh(`shaver_blade_screw_${sgn > 0 ? 'l' : 'r'}`, thumbScrewGeo, matBrass);
    screw.rotation.x = Math.PI * 0.5;
    screw.position.set(sgn * 0.062 * S, L.bladeDeckY - 0.004 * S, L.colZ + 0.095 * S);
    animGroup.add(screw);
  }
  thumbScrewGeo.dispose();

  const lampHousingGeo = makeRoundedBox(0.082 * S, 0.018 * S, 0.026 * S, 0.005 * S, 1, 2.4);
  const lampHousing = makeMesh('shaver_lamp_housing', lampHousingGeo, matIron);
  lampHousing.position.set(0, L.bladeDeckY - 0.022 * S, L.colZ + 0.092 * S);
  animGroup.add(lampHousing);
  lampHousingGeo.dispose();

  const lampLensGeo = makeRoundedBox(0.066 * S, 0.010 * S, 0.014 * S, 0.004 * S, 1, 2.2);
  const lampLens = markNamedPart(makeMesh('shaver_counter_lamp', lampLensGeo, matLamp, false));
  lampLens.position.set(0, L.bladeDeckY - 0.029 * S, L.colZ + 0.094 * S);
  animGroup.add(lampLens);
  lampLensGeo.dispose();

  // Rear Gear Box Housing (Back-3/4 Polish)
  const gearBoxGeo = makeLatheProfile([
    [0, 0], [0.048 * S, 0], [0.046 * S, 0.036 * S], [0.034 * S, 0.052 * S], [0, 0.054 * S]
  ], 16);
  const gearBox = makeMesh('shaver_rear_gearbox', gearBoxGeo, matIron);
  gearBox.rotation.x = -Math.PI * 0.5;
  gearBox.position.set(0, L.crankY, L.colZ - 0.022 * S);
  animGroup.add(gearBox);
  gearBoxGeo.dispose();

  // 4. Ice Block, Spiked Clamp Disc, Threaded Spindle & Top Handwheel Pivot
  const iceCoreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.iceW * 0.34, 1)));
  const iceCore = makeMesh('shaver_ice_frost_core', iceCoreGeo, matSnow, false);
  iceCore.position.set(0, L.bladeDeckY + 0.022 * S + L.iceH * 0.48, L.colZ);
  iceCore.scale.set(0.95, 0.85, 0.95);
  animGroup.add(iceCore);
  iceCoreGeo.dispose();

  const iceBlockGeo = makeRoundedBox(L.iceW, L.iceH, L.iceD, 0.018 * S, 2, 2.4);
  const iceBlock = markNamedPart(makeMesh('shaver_ice_block', iceBlockGeo, matIce, false));
  iceBlock.position.set(0, L.bladeDeckY + 0.020 * S + L.iceH * 0.5, L.colZ);
  animGroup.add(iceBlock);
  iceBlockGeo.dispose();

  const clampY = L.bladeDeckY + 0.020 * S + L.iceH;
  const clampDiscGeo = makeLatheProfile([
    [0, -0.008 * S], [0.068 * S, -0.008 * S], [0.072 * S, 0.006 * S],
    [0.054 * S, 0.018 * S], [0.024 * S, 0.026 * S], [0, 0.026 * S]
  ], 18);
  const clampDisc = markNamedPart(makeMesh('shaver_ice_clamp', clampDiscGeo, matBrass));
  clampDisc.position.set(0, clampY, L.colZ);
  animGroup.add(clampDisc);
  clampDiscGeo.dispose();

  const spikeGeo = new THREE.ConeGeometry(0.008 * S, 0.018 * S, 6);
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
    const spike = makeMesh(`shaver_clamp_spike_${i + 1}`, spikeGeo, matSteel);
    spike.rotation.x = Math.PI;
    spike.position.set(Math.cos(ang) * 0.046 * S, clampY - 0.010 * S, L.colZ + Math.sin(ang) * 0.046 * S);
    animGroup.add(spike);
  }
  spikeGeo.dispose();

  const spindleGeo = makeLatheProfile([
    [0, 0], [L.rSpindle, 0], [L.rSpindle, L.topWheelY - clampY], [0, L.topWheelY - clampY]
  ], 14);
  const spindleMesh = makeMesh('shaver_lead_screw', spindleGeo, matSteel);
  spindleMesh.position.set(0, clampY + 0.012 * S, L.colZ);
  animGroup.add(spindleMesh);
  spindleGeo.dispose();

  const clampWheelPivot = markNamedPart(mountPivotAtLocal('clamp_wheel_pivot', animGroup, [0, L.topWheelY, L.colZ], {
    role: 'tension_wheel',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] }
  }));
  const clampWheelOffset = makeOffsetGroup(clampWheelPivot, 'clamp_wheel_offset', { rot: [0, crankAngle * 1.6, 0] });

  const topRim = makeMesh('shaver_top_wheel_rim', new THREE.TorusGeometry(L.rTopWheel, 0.011 * S, 10, 22), matBrass);
  topRim.rotation.x = Math.PI * 0.5;
  clampWheelOffset.add(topRim);

  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) * 0.5;
    makeStrutBetween(`shaver_top_spoke_${i + 1}`, [0, 0, 0], [Math.cos(ang) * L.rTopWheel, 0, Math.sin(ang) * L.rTopWheel], [0.008 * S, 0.006 * S], matBrass, {
      embed: 0.006 * S, radialSeg: 8, parent: clampWheelOffset
    });
  }
  const topCapGeo = makeLatheProfile([
    [0, -0.012 * S], [0.022 * S, -0.012 * S], [0.024 * S, 0.006 * S], [0.016 * S, 0.020 * S], [0, 0.024 * S]
  ], 14);
  const topCap = makeMesh('shaver_top_wheel_cap', topCapGeo, matEnamel);
  clampWheelOffset.add(topCap);
  topCapGeo.dispose();

  // 5. Hero Side Flywheel & Wooden Hand Crank (lever_pivot on -X side)
  const bearingGeo = makeLatheProfile([
    [0, 0], [0.032 * S, 0], [0.030 * S, 0.038 * S], [0.022 * S, 0.056 * S], [0, 0.056 * S]
  ], 14);
  const bearing = makeMesh('shaver_crank_bearing', bearingGeo, matIron);
  bearing.rotation.z = Math.PI * 0.5;
  bearing.position.set(-L.colX, L.crankY, L.crankZ);
  animGroup.add(bearing);
  bearingGeo.dispose();

  makeStrutBetween('shaver_crank_axle', [-L.colX + 0.015 * S, L.crankY, L.crankZ], [-L.crankX - 0.010 * S, L.crankY, L.crankZ], 0.014 * S, matSteel, {
    embed: 0.008 * S, radialSeg: 10, parent: animGroup
  });

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [-L.crankX, L.crankY, L.crankZ], {
    role: 'crank_flywheel',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-360, 360] },
    defaultOpenRatio: crankAngle,
    idleMotion: { spinRpm: 24, spinAxis: 'x' }
  }));
  const crankOffset = makeOffsetGroup(leverPivot, 'crank_spin_offset', { rot: [crankAngle * Math.PI * 2, 0, 0] });

  const flywheelRim = markNamedPart(makeMesh('shaver_flywheel_rim', new THREE.TorusGeometry(L.rFlywheel, 0.018 * S, 12, 28), matEnamel));
  flywheelRim.rotation.y = Math.PI * 0.5;
  crankOffset.add(flywheelRim);

  const flywheelTrim = makeMesh('shaver_flywheel_trim', new THREE.TorusGeometry(L.rFlywheel - 0.014 * S, 0.006 * S, 8, 24), matBrass);
  flywheelTrim.rotation.y = Math.PI * 0.5;
  flywheelTrim.position.set(-0.008 * S, 0, 0);
  crankOffset.add(flywheelTrim);

  for (let i = 0; i < 5; i++) {
    const ang = (i * Math.PI * 2) / 5;
    const py = Math.cos(ang) * (L.rFlywheel - 0.006 * S);
    const pz = Math.sin(ang) * (L.rFlywheel - 0.006 * S);
    makeStrutBetween(`shaver_flywheel_spoke_${i + 1}`, [0, 0, 0], [0, py, pz], [0.011 * S, 0.008 * S], matCream, {
      embed: 0.008 * S, radialSeg: 8, parent: crankOffset
    });
  }

  const hubGeo = makeLatheProfile([
    [0, -0.022 * S], [0.028 * S, -0.022 * S], [0.032 * S, 0.008 * S], [0.020 * S, 0.026 * S], [0, 0.030 * S]
  ], 14);
  const hubMesh = makeMesh('shaver_flywheel_hub', hubGeo, matBrass);
  hubMesh.rotation.z = Math.PI * 0.5;
  crankOffset.add(hubMesh);
  hubGeo.dispose();

  const handleY = L.rFlywheel * 0.88;
  makeStrutBetween('shaver_handle_pin', [0.006 * S, handleY, 0], [-L.handleLen - 0.012 * S, handleY, 0], 0.009 * S, matSteel, {
    embed: 0.006 * S, radialSeg: 8, parent: crankOffset
  });

  const handleGeo = makeLatheProfile([
    [0, 0.012 * S], [0.014 * S, 0.014 * S], [0.022 * S, 0.036 * S],
    [0.025 * S, 0.068 * S], [0.018 * S, L.handleLen], [0, L.handleLen + 0.006 * S]
  ], 14);
  const handleMesh = markNamedPart(makeMesh('shaver_crank_handle', handleGeo, matWood));
  handleMesh.rotation.z = Math.PI * 0.5;
  handleMesh.position.set(0, handleY, 0);
  crankOffset.add(handleMesh);
  handleGeo.dispose();

  const endNut = makeMesh('shaver_handle_nut', new THREE.SphereGeometry(0.012 * S, 10, 8), matBrass);
  endNut.position.set(-L.handleLen - 0.008 * S, handleY, 0);
  crankOffset.add(endNut);

  // 6. Optional Serving Bowl with Shaved Ice Mountain (hasServingBowl)
  if (hasServingBowl) {
    const bowlBaseY = L.trayH - 0.002 * S;
    const bowlGeo = makeLatheProfile([
      [0, 0], [L.rBowl * 0.52, 0], [L.rBowl * 0.44, 0.016 * S], [L.rBowl * 0.28, 0.024 * S],
      [L.rBowl * 0.82, 0.042 * S], [L.rBowl, L.bowlH], [L.rBowl * 0.88, L.bowlH],
      [L.rBowl * 0.72, 0.044 * S], [0, 0.034 * S]
    ], 22);
    const bowlMesh = markNamedPart(makeMesh('shaver_serving_bowl', bowlGeo, matGlass, false));
    bowlMesh.position.set(0, bowlBaseY, 0);
    drawerOffset.add(bowlMesh);
    bowlGeo.dispose();

    const snowGeo = makeSmoothBlob(L.rBowl * 0.88, {
      wSeg: 14, hSeg: 10, amp: 0.07, freq: 3.4, scaleX: 1.0, scaleY: 0.92, scaleZ: 1.0, seed: 11
    });
    const snowMesh = markNamedPart(makeMesh('shaver_ice_mound', snowGeo, matSnow));
    snowMesh.position.set(0, bowlBaseY + L.bowlH * 0.88, 0);
    drawerOffset.add(snowMesh);
    snowGeo.dispose();

    const syrupCapGeo = makeSmoothBlob(L.rBowl * 0.68, {
      wSeg: 12, hSeg: 8, amp: 0.09, freq: 4.0, scaleX: 1.02, scaleY: 0.52, scaleZ: 1.02, seed: 19
    });
    const syrupCap = makeMesh('shaver_syrup_drizzle', syrupCapGeo, matSyrupA);
    syrupCap.position.set(0, bowlBaseY + L.bowlH + 0.034 * S, 0);
    drawerOffset.add(syrupCap);
    syrupCapGeo.dispose();

    const cherry = makeMesh('shaver_cherry_topper', new THREE.SphereGeometry(0.015 * S, 10, 8), matSyrupA);
    cherry.position.set(0.008 * S, bowlBaseY + L.bowlH + 0.068 * S, 0.006 * S);
    drawerOffset.add(cherry);

    const spoonGeo = makeRoundedBox(0.014 * S, 0.095 * S, 0.005 * S, 0.002 * S, 1, 2.2);
    const spoon = makeMesh('shaver_tasting_spoon', spoonGeo, matWood);
    spoon.position.set(0.056 * S, bowlBaseY + L.bowlH + 0.022 * S, 0.024 * S);
    spoon.rotation.set(0.18, 0.25, -0.58);
    drawerOffset.add(spoon);
    spoonGeo.dispose();
  }

  // 7. Optional Asymmetric Side Syrup Caddy & Twin Retro Bottles (hasSyrupRack)
  if (hasSyrupRack) {
    const caddyTrayGeo = makeRecessedPanel(0.105 * S, 0.022 * S, 0.185 * S, 0.012 * S, 0.012 * S, 0.004 * S, { upAxis: '+y' });
    const caddyTray = markNamedPart(makeMesh('shaver_syrup_caddy', caddyTrayGeo, matBrass));
    caddyTray.position.set(L.caddyX, L.footH + L.baseH * 0.56, 0);
    animGroup.add(caddyTray);
    caddyTrayGeo.dispose();

    for (const sz of [-1, 1]) {
      makeStrutBetween(`shaver_caddy_strut_${sz > 0 ? 'f' : 'b'}`,
        [L.baseW * 0.5 - 0.016 * S, L.footH + L.baseH * 0.54, sz * 0.055 * S],
        [L.caddyX - 0.038 * S, L.footH + L.baseH * 0.54, sz * 0.055 * S],
        0.009 * S, matIron, { embed: 0.006 * S, radialSeg: 8, parent: animGroup });
    }

    const railPts = [
      [L.caddyX - 0.044 * S, L.footH + L.baseH * 0.56 + 0.048 * S, -0.082 * S],
      [L.caddyX + 0.044 * S, L.footH + L.baseH * 0.56 + 0.048 * S, -0.082 * S],
      [L.caddyX + 0.044 * S, L.footH + L.baseH * 0.56 + 0.048 * S, 0.082 * S],
      [L.caddyX - 0.044 * S, L.footH + L.baseH * 0.56 + 0.048 * S, 0.082 * S]
    ];
    const railGeo = makeTaperedTube(railPts, 0.0055 * S, 16, 8, { normalHint: [0, 1, 0], capEnds: true });
    const railMesh = makeMesh('shaver_caddy_rail', railGeo, matBrass);
    animGroup.add(railMesh);
    railGeo.dispose();

    for (const [pi, px, pz] of [[1, -0.042, -0.080], [2, 0.042, -0.080], [3, 0.042, 0.080], [4, -0.042, 0.080]]) {
      makeStrutBetween(`shaver_caddy_post_${pi}`,
        [L.caddyX + px * S, L.footH + L.baseH * 0.56 + 0.006 * S, pz * S],
        [L.caddyX + px * S, L.footH + L.baseH * 0.56 + 0.048 * S, pz * S],
        0.005 * S, matBrass, { embed: 0.004 * S, radialSeg: 6, parent: animGroup });
    }

    const bottleGlassGeo = makeLatheProfile([
      [0, 0], [L.rBottle, 0], [L.rBottle, L.bottleH * 0.58],
      [L.rBottle * 0.44, L.bottleH * 0.82], [L.rBottle * 0.44, L.bottleH], [0, L.bottleH]
    ], 16);
    const liquidGeo = makeLatheProfile([
      [0, 0.006 * S], [L.rBottle * 0.84, 0.006 * S], [L.rBottle * 0.84, L.bottleH * 0.52],
      [L.rBottle * 0.56, L.bottleH * 0.66], [0, L.bottleH * 0.66]
    ], 14);
    const spoutGeo = makeLatheProfile([
      [0, 0], [L.rBottle * 0.48, 0], [L.rBottle * 0.48, 0.014 * S],
      [0.005 * S, 0.022 * S], [0.004 * S, 0.042 * S], [0, 0.044 * S]
    ], 10);

    const bottleSpecs = [
      { idx: 1, z: -0.040 * S, mat: matSyrupA },
      { idx: 2, z: 0.040 * S, mat: matSyrupB }
    ];
    const bottleBaseY = L.footH + L.baseH * 0.56 + 0.010 * S;
    for (const b of bottleSpecs) {
      const liq = makeMesh(`shaver_syrup_liquid_${b.idx}`, liquidGeo, b.mat);
      liq.position.set(L.caddyX, bottleBaseY, b.z);
      animGroup.add(liq);

      const btl = makeMesh(`shaver_syrup_bottle_${b.idx}`, bottleGlassGeo, matGlass, false);
      btl.position.set(L.caddyX, bottleBaseY, b.z);
      animGroup.add(btl);

      const spout = makeMesh(`shaver_syrup_spout_${b.idx}`, spoutGeo, matSteel);
      spout.position.set(L.caddyX, bottleBaseY + L.bottleH - 0.003 * S, b.z);
      animGroup.add(spout);
    }
    bottleGlassGeo.dispose(); liquidGeo.dispose(); spoutGeo.dispose();
  }

  // 8. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', drawerOffset, [0, L.trayH, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_1', animGroup, [L.caddyX, L.footH + L.baseH * 0.56 + 0.012 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('top_stack', clampWheelOffset, [0, 0.024 * S, 0], [0, 0, 0], {
    accepts: ['prop_small']
  });

  addAutoCollider(baseMesh, {
    name: 'col_shaver_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([crownBeam, deckMesh, iceBlock], {
    name: 'col_shaver_frame',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(flywheelRim, {
    name: 'col_shaver_flywheel',
    type: 'sphere',
    parentNode: leverPivot,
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