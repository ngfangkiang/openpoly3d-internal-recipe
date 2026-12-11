// Asset: arena_speed_shrine | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Stepped octagonal arena shrine with swept wing-pylons, levitating speed crystal core, and orbiting rune rings.
// Knobs: colorway, accentColor, shrineHeight, hasWingPylons, hasOrbitRings, nightMode, scale.

export const meta = {
  id: 'arena_speed_shrine',
  name: 'Arena Speed Shrine',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.85,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'gameplay_trigger', 'buff_shrine', 'customizable_colorway'],
  sceneTags: ['arena', 'shrine', 'speed', 'buff', 'trigger', 'arcane', 'pvp', 'fantasy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    vfx_origin: 'Center of levitating speed crystal core for buff aura and speed trail VFX',
    top_stack: 'Center of the upper altar rune dish for relic pickups or status emitters',
    front_entry: 'Front ground trigger point facing +Z where players activate the speed buff'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'azure_tempest',
      options: ['azure_tempest', 'solar_sprint', 'emerald_gale']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    shrineHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.05,
      min: 1.60,
      max: 2.60,
      step: 0.10
    },
    hasWingPylons: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasOrbitRings: {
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Azure Tempest Shrine',
      values: { colorway: 'azure_tempest', accentColor: '', shrineHeight: 2.05, hasWingPylons: true, hasOrbitRings: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Waypoint Pedestal',
      values: { colorway: 'emerald_gale', accentColor: '', shrineHeight: 1.60, hasWingPylons: false, hasOrbitRings: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Solar Overdrive Shrine',
      values: { colorway: 'solar_sprint', accentColor: '', shrineHeight: 2.50, hasWingPylons: true, hasOrbitRings: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Charged Night Surge Shrine',
      values: { colorway: 'azure_tempest', accentColor: '#00E5FF', shrineHeight: 2.15, hasWingPylons: true, hasOrbitRings: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Ringed Monolith Shrine',
      values: { colorway: 'emerald_gale', accentColor: '#FF9E2C', shrineHeight: 2.30, hasWingPylons: false, hasOrbitRings: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'arena_heal_fountain',
    'arena_jump_pad',
    'arcane_capture_obelisk',
    'speed_boost_orb_pickup'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, lodSeg,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeFaceted, bakeConvexEdgeHighlight, makeShockwaveRingGeo, makeVfxAlphaGradient,
    makeCanvasDecal, mountSurfaceDecal,
    inferSpatialPropRoleProfile, registerStyleUpdater, registerMaterialEffect,
    markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['azure_tempest', 'solar_sprint', 'emerald_gale'], 'azure_tempest');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const shrineHeight = clamp(options.shrineHeight, 1.60, 2.60, 2.05);
  const hasWingPylons = options.hasWingPylons !== undefined ? Boolean(options.hasWingPylons) : true;
  const hasOrbitRings = options.hasOrbitRings !== undefined ? Boolean(options.hasOrbitRings) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, shrineHeight, hasWingPylons, hasOrbitRings, nightMode, scale: scaleVal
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
    azure_tempest: { stone: '#788290', slate: '#4B5360', bronze: '#D4A24C', iron: '#3A414A', cloth: '#2F6FD6', core: '#00E5FF', aura: '#66F0FF' },
    solar_sprint:  { stone: '#8E857A', slate: '#59504A', bronze: '#E2AC4A', iron: '#433A36', cloth: '#C93B4B', core: '#FF9E2C', aura: '#FFD166' },
    emerald_gale:  { stone: '#74827C', slate: '#46544F', bronze: '#CCA052', iron: '#35403C', cloth: '#3B8C5A', core: '#2CE69B', aura: '#7AF5C0' }
  };
  const pal = PALETTES[colorway] || PALETTES.azure_tempest;
  const coreHex = resolveHex(accentColor, pal.core);
  const auraHex = resolveHex(accentColor, pal.aura);

  const S = scaleVal;
  const totalH = shrineHeight * S;
  const rBase = 0.68 * S;
  const plinthH = 0.16 * S;
  const rStep = 0.54 * S;
  const stepH = 0.12 * S;
  const drumBaseY = plinthH + stepH;
  const drumH = totalH * 0.34;
  const drumTopY = drumBaseY + drumH;
  const rDrumBot = 0.39 * S;
  const rDrumTop = 0.31 * S;
  const bowlH = 0.17 * S;
  const bowlTopY = drumTopY + bowlH;
  const rBowlOuter = 0.45 * S;
  const rBowlInner = 0.32 * S;
  const rDialDisc = rBowlInner * 0.84;
  const coreY = bowlTopY + totalH * 0.24;
  const coreH = totalH * 0.26;
  const rCore = 0.145 * S;
  const rOuterRing = 0.34 * S;
  const rInnerRing = 0.25 * S;
  const pylonSweepX = rOuterRing + 0.14 * S;
  const rGaugeBezel = 0.064 * S;

  const L = strictLayout({
    S, totalH, rBase, plinthH, rStep, stepH,
    drumBaseY, drumH, drumTopY, rDrumBot, rDrumTop,
    bowlH, bowlTopY, rBowlOuter, rBowlInner, rDialDisc,
    coreY, coreH, rCore, rOuterRing, rInnerRing, pylonSweepX, rGaugeBezel,
    hasWingPylons, hasOrbitRings
  });

  const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.6, 2.4);
  const matStone = makeMat('mat_shrine_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.03,
    microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
  });
  const matSlate = makeMat('mat_shrine_slate', 'secondary_trim', {
    color: pal.slate, roughness: 0.80, metalness: 0.05,
    microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
  });
  const matBronze = makeMat('mat_shrine_bronze', 'metal_hardware', {
    color: pal.bronze, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_shrine_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84
  });
  const matCloth = makeMat('mat_shrine_cloth', 'cloth_accent', {
    color: pal.cloth, roughness: 0.76, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matCrystal = makeMat('mat_shrine_crystal', 'emissive_core', {
    color: coreHex, roughness: 0.12, metalness: 0.18,
    emissive: coreHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
    dayEmissive: coreHex, dayEmissiveIntensity: 0.32,
    nightEmissive: coreHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  registerMaterialEffect(matCrystal, { pulseHz: 1.2, pulseAmpRange: [0.82, 1.18] });

  const auraAlphaTex = makeVfxAlphaGradient('rune_ring', {
    size: 128, wrap: 'repeat', seed: 19,
    colorRamp: ['#FFFFFF', auraHex, coreHex, '#102838']
  });
  const matAura = makeMat('mat_shrine_aura', 'emissive_core', {
    color: auraHex, map: auraAlphaTex,
    roughness: 0.16, metalness: 0.05,
    transparent: false, alphaTest: 0.35, side: THREE.DoubleSide,
    emissive: auraHex, emissiveIntensity: nightMode ? 1.35 : 0.28,
    dayEmissive: auraHex, dayEmissiveIntensity: 0.28,
    nightEmissive: auraHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });
  registerMaterialEffect(matAura, { scrollUV: [0.45, 0], pulseHz: 1.6, pulseAmpRange: [0.85, 1.15] });

  const matCrestDecal = makeCanvasDecal('mat_shrine_crest_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#242B35';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.strokeStyle = coreHex;
    ctx2d.lineWidth = 14;
    ctx2d.lineCap = 'round';
    ctx2d.lineJoin = 'round';
    for (const dy of [-26, 26]) {
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.26, h * 0.5 + dy + 22);
      ctx2d.lineTo(w * 0.50, h * 0.5 + dy - 18);
      ctx2d.lineTo(w * 0.74, h * 0.5 + dy + 22);
      ctx2d.stroke();
    }
  }, {
    width: 256, height: 256, roughness: 0.30, metalness: 0.22,
    dayEmissive: coreHex, dayEmissiveIntensity: 0.16,
    nightEmissive: coreHex, nightEmissiveIntensity: 0.95,
    nightUseAccent: true
  });

  const matDialDecal = makeCanvasDecal('mat_shrine_dial_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#1E2530';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = coreHex;
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.30, 0, Math.PI * 2);
    ctx2d.stroke();
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * w * 0.32, cy + Math.sin(a) * w * 0.32);
      ctx2d.lineTo(cx + Math.cos(a) * w * 0.40, cy + Math.sin(a) * w * 0.40);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = coreHex;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy - w * 0.18);
    ctx2d.lineTo(cx + w * 0.14, cy + w * 0.12);
    ctx2d.lineTo(cx, cy + w * 0.04);
    ctx2d.lineTo(cx - w * 0.14, cy + w * 0.12);
    ctx2d.closePath();
    ctx2d.fill();
  }, {
    width: 256, height: 256, clipCircle: true, roughness: 0.24, metalness: 0.20,
    dayEmissive: coreHex, dayEmissiveIntensity: 0.20,
    nightEmissive: coreHex, nightEmissiveIntensity: 1.10,
    nightUseAccent: true
  });

  const matGaugeDecal = makeCanvasDecal('mat_shrine_gauge_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#1B222B';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.40, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = coreHex;
    ctx2d.lineWidth = 12;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.26, Math.PI * 0.8, Math.PI * 2.15);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#FFF6E5';
    ctx2d.lineWidth = 7;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx + w * 0.20, cy - w * 0.14);
    ctx2d.stroke();
  }, {
    width: 128, height: 128, clipCircle: true, roughness: 0.22, metalness: 0.18,
    dayEmissive: coreHex, dayEmissiveIntensity: 0.14,
    nightEmissive: coreHex, nightEmissiveIntensity: 0.85,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.azure_tempest;
    const cHex = rHex(applied.accentColor, p.core);
    const aHex = rHex(applied.accentColor, p.aura);
    if (matByName.mat_shrine_stone) matByName.mat_shrine_stone.color.set(p.stone);
    if (matByName.mat_shrine_slate) matByName.mat_shrine_slate.color.set(p.slate);
    if (matByName.mat_shrine_bronze) matByName.mat_shrine_bronze.color.set(p.bronze);
    if (matByName.mat_shrine_iron) matByName.mat_shrine_iron.color.set(p.iron);
    if (matByName.mat_shrine_cloth) matByName.mat_shrine_cloth.color.set(p.cloth);
    if (matByName.mat_shrine_crystal) {
      matByName.mat_shrine_crystal.color.set(cHex);
      setDayEmissive(matByName.mat_shrine_crystal, cHex, 0.32);
      setNightEmissive(matByName.mat_shrine_crystal, cHex, 1.55);
    }
    if (matByName.mat_shrine_aura) {
      matByName.mat_shrine_aura.color.set(aHex);
      setDayEmissive(matByName.mat_shrine_aura, aHex, 0.28);
      setNightEmissive(matByName.mat_shrine_aura, aHex, 1.35);
    }
    if (matByName.mat_shrine_crest_decal) {
      setDayEmissive(matByName.mat_shrine_crest_decal, cHex, 0.16);
      setNightEmissive(matByName.mat_shrine_crest_decal, cHex, 0.95);
    }
    if (matByName.mat_shrine_dial_decal) {
      setDayEmissive(matByName.mat_shrine_dial_decal, cHex, 0.20);
      setNightEmissive(matByName.mat_shrine_dial_decal, cHex, 1.10);
    }
    if (matByName.mat_shrine_gauge_decal) {
      setDayEmissive(matByName.mat_shrine_gauge_decal, cHex, 0.14);
      setNightEmissive(matByName.mat_shrine_gauge_decal, cHex, 0.85);
    }
  });

  // 1. Stepped Octagonal Stone Plinth, Pedestal Drum & Flared Altar Dish
  const plinthGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, 0], [L.rBase, 0], [L.rBase, L.plinthH * 0.68],
    [L.rBase * 0.91, L.plinthH], [0, L.plinthH]
  ], 8)));
  const plinthMesh = markNamedPart(makeMesh('shrine_plinth', plinthGeo, matStone));
  plinthMesh.rotation.y = Math.PI / 8;
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const stepGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, L.plinthH - 0.012 * S], [L.rStep, L.plinthH - 0.012 * S],
    [L.rStep, L.plinthH + L.stepH * 0.72], [L.rStep * 0.90, L.drumBaseY],
    [0, L.drumBaseY]
  ], 8)));
  const stepMesh = markNamedPart(makeMesh('shrine_step_tier', stepGeo, matSlate));
  stepMesh.rotation.y = Math.PI / 8;
  animGroup.add(stepMesh);
  stepGeo.dispose();

  const drumGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, L.drumBaseY - 0.014 * S], [L.rDrumBot, L.drumBaseY - 0.014 * S],
    [L.rDrumBot * 0.96, L.drumBaseY + L.drumH * 0.22],
    [L.rDrumTop * 1.04, L.drumBaseY + L.drumH * 0.78],
    [L.rDrumTop, L.drumTopY], [0, L.drumTopY]
  ], 8)));
  const drumMesh = markNamedPart(makeMesh('shrine_pedestal_drum', drumGeo, matStone));
  drumMesh.rotation.y = Math.PI / 8;
  animGroup.add(drumMesh);
  drumGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, L.drumTopY - 0.036 * S], [L.rDrumTop * 1.15, L.drumTopY - 0.036 * S],
    [L.rDrumTop * 1.18, L.drumTopY + 0.012 * S], [0, L.drumTopY + 0.012 * S]
  ], 8)));
  const collarMesh = makeMesh('shrine_neck_collar', collarGeo, matBronze);
  collarMesh.rotation.y = Math.PI / 8;
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const bowlGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, L.drumTopY], [L.rDrumTop * 1.02, L.drumTopY],
    [L.rBowlOuter, L.drumTopY + L.bowlH * 0.62],
    [L.rBowlOuter * 0.97, L.bowlTopY],
    [L.rBowlInner, L.bowlTopY],
    [L.rBowlInner * 0.94, L.bowlTopY - 0.032 * S],
    [0, L.bowlTopY - 0.032 * S]
  ], 8)));
  const bowlMesh = markNamedPart(makeMesh('shrine_altar_bowl', bowlGeo, matSlate));
  bowlMesh.rotation.y = Math.PI / 8;
  animGroup.add(bowlMesh);
  bowlGeo.dispose();

  const dialDiscGeo = makeLatheProfile([
    [0, L.bowlTopY - 0.036 * S], [L.rDialDisc, L.bowlTopY - 0.036 * S],
    [L.rDialDisc, L.bowlTopY - 0.010 * S], [0, L.bowlTopY - 0.010 * S]
  ], lodSeg(20, 12));
  const dialDiscMesh = markNamedPart(makeMesh('shrine_rune_disc', dialDiscGeo, matBronze));
  animGroup.add(dialDiscMesh);
  dialDiscGeo.dispose();

  mountSurfaceDecal('shrine_top_rune_dial', dialDiscMesh, matDialDecal, [L.rDialDisc * 1.76, L.rDialDisc * 1.76], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 2. Corner Bollards, Bronze Ribs & Rivets
  const bollardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.24 * S, 0.115 * S, 0.016 * S, {
    segments: 2, smoothness: smoothVal, taper: 0.82
  }));
  const bollardCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.125 * S, 0.042 * S, 0.125 * S, 0.010 * S, 1, 2.8));
  const cornerGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.026 * S, 0)));
  const rivetGeo = new THREE.SphereGeometry(0.014 * S, 8, 6);

  for (let i = 0; i < 4; i++) {
    const ang = Math.PI * 0.25 + i * Math.PI * 0.5;
    const bx = Math.cos(ang) * (L.rBase * 0.76);
    const bz = Math.sin(ang) * (L.rBase * 0.76);
    const bollard = makeMesh(`shrine_bollard_${i + 1}`, bollardGeo, matStone);
    bollard.position.set(bx, L.plinthH + 0.095 * S, bz);
    bollard.rotation.y = -ang + Math.PI * 0.25;
    animGroup.add(bollard);

    const bCap = makeMesh(`shrine_bollard_cap_${i + 1}`, bollardCapGeo, matBronze);
    bCap.position.set(bx, L.plinthH + 0.222 * S, bz);
    bCap.rotation.y = -ang + Math.PI * 0.25;
    animGroup.add(bCap);

    const cGem = makeMesh(`shrine_bollard_gem_${i + 1}`, cornerGemGeo, matCrystal, false);
    cGem.position.set(bx, L.plinthH + 0.255 * S, bz);
    animGroup.add(cGem);
  }
  bollardGeo.dispose();
  bollardCapGeo.dispose();
  cornerGemGeo.dispose();

  // 3. Front Speed Crest Plaque (+Z) & Rear Conduit Gauge Housing (-Z)
  const plaqueW = 0.26 * S;
  const plaqueH = 0.30 * S;
  const plaqueD = 0.052 * S;
  const frontPlaqueGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
    plaqueW, plaqueH, plaqueD, 0.030 * S, 0.015 * S, 0.008 * S, { face: '+z' }
  ));
  const frontPlaque = markNamedPart(makeMesh('shrine_front_plaque', frontPlaqueGeo, matBronze));
  frontPlaque.position.set(0, L.drumBaseY + L.drumH * 0.52, L.rDrumBot * 0.90);
  animGroup.add(frontPlaque);
  frontPlaqueGeo.dispose();

  mountSurfaceDecal('shrine_front_crest', frontPlaque, matCrestDecal, [plaqueW - 0.072 * S, plaqueH - 0.072 * S], {
    face: '+z',
    insideRecess: true,
    recessDepth: 0.015 * S,
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const rv = makeMesh(`shrine_plaque_rivet_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, rivetGeo, matIron);
      rv.position.set(
        sx * (plaqueW * 0.5 - 0.016 * S),
        L.drumBaseY + L.drumH * 0.52 + sy * (plaqueH * 0.5 - 0.016 * S),
        L.rDrumBot * 0.90 + plaqueD * 0.5 + 0.004 * S
      );
      animGroup.add(rv);
    }
  }

  const rearBoxW = 0.24 * S;
  const rearBoxH = 0.26 * S;
  const rearBoxD = 0.088 * S;
  const rearHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(rearBoxW, rearBoxH, rearBoxD, 0.016 * S, 2, smoothVal));
  const rearHousing = markNamedPart(makeMesh('shrine_rear_housing', rearHousingGeo, matIron));
  rearHousing.position.set(0, L.drumBaseY + L.drumH * 0.50, -(L.rDrumBot * 0.88));
  animGroup.add(rearHousing);
  rearHousingGeo.dispose();

  const gaugeBezelGeo = makeLatheProfile([
    [0, -0.018 * S], [L.rGaugeBezel, -0.018 * S],
    [L.rGaugeBezel, 0.012 * S], [0, 0.012 * S]
  ], lodSeg(16, 10));
  const rearGauge = markNamedPart(makeMesh('shrine_rear_gauge', gaugeBezelGeo, matBronze));
  rearGauge.rotation.x = -Math.PI * 0.5;
  rearGauge.position.set(0, L.drumBaseY + L.drumH * 0.52, -(L.rDrumBot * 0.88 + rearBoxD * 0.5 + 0.008 * S));
  animGroup.add(rearGauge);
  gaugeBezelGeo.dispose();

  mountSurfaceDecal('shrine_rear_gauge_face', rearGauge, matGaugeDecal, [L.rGaugeBezel * 1.72, L.rGaugeBezel * 1.72], {
    face: '-z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  for (const sx of [-1, 1]) {
    makeStrutBetween(
      `shrine_rear_conduit_${sx > 0 ? 'l' : 'r'}`,
      [sx * 0.11 * S, L.plinthH + L.stepH * 0.45, -(L.rStep * 0.72)],
      [sx * 0.10 * S, L.drumTopY + L.bowlH * 0.32, -(L.rBowlOuter * 0.68)],
      0.018 * S, matBronze, { embed: 0.022 * S, radialSeg: 8, parent: animGroup }
    );
  }

  // 4. Hero Asymmetry: Side Arena Pennant (+X) & Relay Rune Stone (-X)
  makeStrutBetween(
    'shrine_pennant_mast',
    [L.rStep * 0.78, L.plinthH + L.stepH * 0.4, 0.08 * S],
    [L.rStep * 0.88, L.drumTopY + 0.08 * S, 0.08 * S],
    [0.016 * S, 0.012 * S], matBronze, { embed: 0.020 * S, radialSeg: 8, parent: animGroup }
  );
  const pennantGeo = makeBeveledExtrude([
    [0, 0.14 * S], [0.22 * S, 0.08 * S], [0.16 * S, 0], [0.22 * S, -0.08 * S], [0, -0.14 * S]
  ], 0.014 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 });
  const pennantMesh = markNamedPart(makeMesh('shrine_arena_pennant', pennantGeo, matCloth));
  pennantMesh.position.set(L.rStep * 0.87, L.drumTopY - 0.08 * S, 0.08 * S);
  pennantMesh.rotation.y = -0.22;
  animGroup.add(pennantMesh);
  pennantGeo.dispose();

  const relayGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.12 * S, 0.11 * S, 0.014 * S, 1, 2.8));
  const relayBox = makeMesh('shrine_side_relay', relayGeo, matIron);
  relayBox.position.set(-(L.rStep * 0.76), L.plinthH + L.stepH + 0.045 * S, -0.06 * S);
  relayBox.rotation.y = (rand() - 0.5) * 0.10;
  animGroup.add(relayBox);
  relayGeo.dispose();

  // 5. Optional Swept Aerodynamic Wing Pylons & Rear Stabilizer Fin
  if (L.hasWingPylons) {
    const pylonH = (L.coreY + L.coreH * 0.42) - (L.drumBaseY + L.drumH * 0.18);
    const pylonBaseY = L.drumBaseY + L.drumH * 0.18;
    const wingPylonGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
      [0, 0],
      [0.14 * S, 0.04 * S],
      [0.24 * S, pylonH * 0.48],
      [0.19 * S, pylonH],
      [0.06 * S, pylonH * 0.88],
      [0.11 * S, pylonH * 0.46],
      [-0.02 * S, pylonH * 0.14]
    ], 0.095 * S, 0.014 * S, { axis: 'z', cornerRadius: 0.014 * S, bevelSegments: 2 }));

    const wingAccentGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, pylonH * 0.42, 0.036 * S, 0.008 * S, 1, 2.6));

    for (const sx of [-1, 1]) {
      const sideTag = sx > 0 ? 'l' : 'r';
      const pylon = markNamedPart(makeMesh(`shrine_wing_pylon_${sideTag}`, wingPylonGeo, matStone));
      pylon.position.set(sx * (L.rDrumBot * 0.82), pylonBaseY, 0);
      if (sx < 0) pylon.rotation.y = Math.PI;
      animGroup.add(pylon);

      makeStrutBetween(
        `shrine_pylon_brace_${sideTag}`,
        [sx * (L.rBowlOuter * 0.82), L.bowlTopY - 0.05 * S, 0],
        [sx * (L.pylonSweepX + 0.02 * S), L.bowlTopY + 0.04 * S, 0],
        0.024 * S, matBronze, { embed: 0.025 * S, radialSeg: 8, parent: animGroup }
      );

      const accentStrip = makeMesh(`shrine_pylon_glow_${sideTag}`, wingAccentGeo, matCrystal, false);
      accentStrip.position.set(sx * (L.rDrumBot * 0.82 + 0.165 * S), pylonBaseY + pylonH * 0.56, 0);
      accentStrip.rotation.z = sx * -0.14;
      animGroup.add(accentStrip);

      const pRivet = makeMesh(`shrine_pylon_rivet_${sideTag}`, rivetGeo, matBronze);
      pRivet.position.set(sx * (L.rDrumBot * 0.82 + 0.12 * S), pylonBaseY + pylonH * 0.24, 0.052 * S);
      animGroup.add(pRivet);
    }
    wingPylonGeo.dispose();
    wingAccentGeo.dispose();

    const finH = (L.coreY + L.coreH * 0.20) - L.drumTopY;
    const rearFinGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
      [0, 0], [0.12 * S, 0.05 * S], [0.18 * S, finH], [0.06 * S, finH * 0.82], [-0.02 * S, finH * 0.18]
    ], 0.072 * S, 0.012 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }));
    const rearFin = markNamedPart(makeMesh('shrine_rear_fin', rearFinGeo, matSlate));
    rearFin.position.set(0, L.drumTopY - 0.02 * S, -(L.rBowlOuter * 0.86));
    rearFin.rotation.y = Math.PI;
    animGroup.add(rearFin);
    rearFinGeo.dispose();
  }
  rivetGeo.dispose();

  // 6. Levitating Speed Crystal Core (core_pivot, Zeroed Rest Pose, allowFloat = true)
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0.045 * S, bobHz: 0.9 }
  }));

  const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, -L.coreH * 0.52],
    [L.rCore * 0.62, -L.coreH * 0.18],
    [L.rCore, 0.02 * S],
    [L.rCore * 0.76, L.coreH * 0.22],
    [0, L.coreH * 0.52]
  ], 6)));
  const crystalMesh = markNamedPart(makeMesh('shrine_speed_crystal', crystalGeo, matCrystal, false));
  crystalMesh.userData.allowFloat = true;
  corePivot.add(crystalMesh);
  crystalGeo.dispose();

  const waistRingGeo = new THREE.TorusGeometry(L.rCore * 1.06, 0.016 * S, 8, 12);
  const waistRing = makeMesh('shrine_core_collar', waistRingGeo, matBronze, false);
  waistRing.rotation.x = Math.PI * 0.5;
  waistRing.userData.allowFloat = true;
  corePivot.add(waistRing);
  waistRingGeo.dispose();

  const coreWingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [0, -0.04 * S], [0.13 * S, 0.04 * S], [0.17 * S, 0.14 * S],
    [0.06 * S, 0.09 * S], [0, 0.05 * S]
  ], 0.022 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }));
  for (const sx of [-1, 1]) {
    const cw = makeMesh(`shrine_core_wing_${sx > 0 ? 'l' : 'r'}`, coreWingGeo, matBronze, false);
    cw.position.set(sx * (L.rCore * 0.92), 0.01 * S, 0);
    if (sx < 0) cw.rotation.y = Math.PI;
    cw.userData.allowFloat = true;
    corePivot.add(cw);
  }
  coreWingGeo.dispose();

  const chevronGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.075 * S, -0.028 * S], [0, 0.052 * S], [0.075 * S, -0.028 * S],
    [0.046 * S, -0.048 * S], [0, 0.004 * S], [-0.046 * S, -0.048 * S]
  ], 0.018 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }));
  for (const sz of [-1, 1]) {
    const chev = makeMesh(`shrine_core_chevron_${sz > 0 ? 'f' : 'b'}`, chevronGeo, matBronze, false);
    chev.position.set(0, 0.02 * S, sz * (L.rCore * 1.05));
    if (sz < 0) chev.rotation.y = Math.PI;
    chev.userData.allowFloat = true;
    corePivot.add(chev);
  }
  chevronGeo.dispose();

  // 7. Optional Dual Counter-Rotating Speed Rune Rings & Wind-Arc Aura
  if (L.hasOrbitRings) {
    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, L.coreY, 0], {
      role: 'vfx_spinner',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [-360, 360] },
      idleMotion: { spinRpm: 18, spinAxis: 'y' }
    }));

    const outerTorusGeo = new THREE.TorusGeometry(L.rOuterRing, 0.017 * S, 8, lodSeg(24, 14));
    const outerRingMesh = markNamedPart(makeMesh('shrine_outer_rune_ring', outerTorusGeo, matBronze, false));
    outerRingMesh.rotation.x = Math.PI * 0.5;
    outerRingMesh.userData.allowFloat = true;
    ringOuterPivot.add(outerRingMesh);
    outerTorusGeo.dispose();

    const studGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.028 * S, 0)));
    for (let i = 0; i < 4; i++) {
      const a = i * Math.PI * 0.5;
      const stud = makeMesh(`shrine_ring_stud_${i + 1}`, studGeo, matCrystal, false);
      stud.position.set(Math.cos(a) * L.rOuterRing, 0, Math.sin(a) * L.rOuterRing);
      stud.userData.allowFloat = true;
      ringOuterPivot.add(stud);
    }
    studGeo.dispose();

    const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', animGroup, [0, L.coreY, 0], {
      role: 'vfx_spinner',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [-360, 360] },
      idleMotion: { spinRpm: -30, spinAxis: 'y' }
    }));
    const ringInnerTilt = makeOffsetGroup(ringInnerPivot, 'ring_inner_tilt_offset', { rot: [0.24, 0, -0.18] });

    const auraGeo = makeShockwaveRingGeo(L.rInnerRing * 0.80, L.rInnerRing, 0.048 * S, {
      radialSeg: lodSeg(24, 14), ringSeg: 2, waveCount: 4, waveAmp: 0.010 * S
    });
    const auraMesh = markNamedPart(makeMesh('shrine_speed_aura_band', auraGeo, matAura, false));
    auraMesh.userData.allowFloat = true;
    ringInnerTilt.add(auraMesh);
    auraGeo.dispose();
  }

  // 8. Standard Sockets & Analytical Colliders
  addSocket('vfx_origin', corePivot, [0, 0, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_trail']
  });
  addSocket('top_stack', animGroup, [0, L.bowlTopY, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('front_entry', animGroup, [0, 0, L.rBase + 0.18 * S], [0, 0, 0], {
    accepts: ['vfx_status']
  });

  addAutoCollider([plinthMesh, stepMesh, drumMesh, bowlMesh], {
    name: 'col_shrine_pedestal',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(corePivot, {
    name: 'col_shrine_core',
    type: 'sphere',
    parentNode: corePivot,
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