// Asset: jungle_buff_altar | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Blueprint: Stylized stepped jungle temple buff altar with carved totem obelisks, gnarled vines, brazier & levitating rune crystal core.

export const meta = {
  id: 'jungle_buff_altar',
  name: 'Jungle Buff Altar',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.05,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_trigger', 'buff_shrine', 'customizable_colorway'],
  sceneTags: ['jungle', 'altar', 'buff', 'shrine', 'trigger', 'arcane', 'ruins', 'moba'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Center of carved offering basin for relics, buff orbs, or status VFX',
    vfx_origin: 'Attached to levitating buff crystal core for aura or pulse effects',
    slot_1: 'Front-left plinth offering ledge for secondary candles or pickups',
    slot_2: 'Front-right plinth offering ledge for secondary relics or pickups'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'emerald_vitality',
      options: ['emerald_vitality', 'amber_fury', 'cobalt_mana']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    scale: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.75,
      max: 1.35,
      step: 0.05
    },
    pillarCount: {
      type: 'number',
      group: 'structure',
      default: 2,
      min: 0,
      max: 4,
      step: 2
    },
    hasJungleOvergrowth: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    chargeLevel: {
      type: 'number',
      group: 'state',
      default: 0.7,
      min: 0.0,
      max: 1.0,
      step: 0.1
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Emerald Vitality Shrine',
      values: { colorway: 'emerald_vitality', accentColor: '', scale: 1.0, pillarCount: 2, hasJungleOvergrowth: true, chargeLevel: 0.7, nightMode: false }
    },
    compact_min: {
      label: 'Dormant Waystone Pedestal',
      values: { colorway: 'cobalt_mana', accentColor: '', scale: 0.75, pillarCount: 0, hasJungleOvergrowth: false, chargeLevel: 0.2, nightMode: false }
    },
    grand_max: {
      label: 'Grand Fury Sanctum',
      values: { colorway: 'amber_fury', accentColor: '', scale: 1.30, pillarCount: 4, hasJungleOvergrowth: true, chargeLevel: 1.0, nightMode: false }
    },
    night_or_state: {
      label: 'Moonlit Mana Altar',
      values: { colorway: 'cobalt_mana', accentColor: '#00E5FF', scale: 1.05, pillarCount: 2, hasJungleOvergrowth: true, chargeLevel: 1.0, nightMode: true }
    },
    alt_silhouette: {
      label: 'Cleared Four-Pillar Dais',
      values: { colorway: 'amber_fury', accentColor: '#FF9E2C', scale: 1.0, pillarCount: 4, hasJungleOvergrowth: false, chargeLevel: 0.5, nightMode: false }
    }
  },
  relatedAssets: [
    'jungle_healing_totem',
    'ancient_rune_waystone',
    'mossy_offering_brazier',
    'arcane_buff_orb'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeFaceted,
    bakeConvexEdgeHighlight, makeGroundFoliageClump,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['emerald_vitality', 'amber_fury', 'cobalt_mana'], 'emerald_vitality');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);
  const rawPillars = clampInt(options.pillarCount, 0, 4, 2);
  const pillarCount = rawPillars >= 3 ? 4 : rawPillars >= 1 ? 2 : 0;
  const hasJungleOvergrowth = options.hasJungleOvergrowth !== undefined ? Boolean(options.hasJungleOvergrowth) : true;
  const chargeLevel = clamp(options.chargeLevel, 0.0, 1.0, 0.7);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, scale: scaleVal, pillarCount, hasJungleOvergrowth, chargeLevel, nightMode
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
    emerald_vitality: { stone: '#76807A', slate: '#4A5450', bronze: '#C99848', moss: '#4A8C42', vine: '#5B432C', gem: '#2EE88A', ember: '#FF9E2C' },
    amber_fury:       { stone: '#85786E', slate: '#544842', bronze: '#D4A24C', moss: '#688A38', vine: '#69462B', gem: '#FF8C24', ember: '#FF4B2B' },
    cobalt_mana:      { stone: '#6E7887', slate: '#434C5C', bronze: '#B8A878', moss: '#3B7D66', vine: '#4E3F35', gem: '#00E5FF', ember: '#5CA8FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.emerald_vitality;
  const gemHex = resolveHex(accentColor, pal.gem);

  const S = scaleVal;
  const rStep1 = 0.82 * S;
  const step1H = 0.16 * S;
  const rStep2 = 0.64 * S;
  const step2H = 0.14 * S;
  const wellW = 0.76 * S;
  const wellH = 0.08 * S;
  const pedBaseY = step1H + step2H + wellH * 0.55;
  const pedH = 0.78 * S;
  const rPedBase = 0.27 * S;
  const rPedWaist = 0.17 * S;
  const rPedTop = 0.31 * S;
  const basinTopY = pedBaseY + pedH;
  const coreRestY = basinTopY + 0.34 * S;
  const coreLiftY = chargeLevel * 0.18 * S;
  const rCore = 0.14 * S;
  const rRingOuter = 0.30 * S;
  const rRingInner = 0.22 * S;
  const pillarDist = 0.70 * S;
  const pillarH = 1.24 * S;
  const rBrazier = 0.13 * S;
  const smoothVal = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    S, rStep1, step1H, rStep2, step2H, wellW, wellH,
    pedBaseY, pedH, rPedBase, rPedWaist, rPedTop, basinTopY,
    coreRestY, coreLiftY, rCore, rRingOuter, rRingInner,
    pillarDist, pillarH, rBrazier, pillarCount, hasJungleOvergrowth
  });

  const matStone = makeMat('mat_altar_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'stone', weathering: 'subtle'
  });
  const matSlate = makeMat('mat_altar_slate', 'secondary_trim', {
    color: pal.slate, roughness: 0.84, metalness: 0.04,
    microTexture: true, microKind: 'stone', weathering: 'subtle'
  });
  const matBronze = makeMat('mat_altar_bronze', 'metal_hardware', {
    color: pal.bronze, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90,
    weathering: 'subtle'
  });
  const matMoss = makeMat('mat_altar_moss', 'organic_skin', {
    color: pal.moss, roughness: 0.78, metalness: 0.01,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matVine = makeMat('mat_altar_vine', 'wood_natural', {
    color: pal.vine, roughness: 0.74, metalness: 0.02,
    microTexture: true, microKind: 'bark'
  });
  const matCrystal = makeMat('mat_buff_crystal', 'emissive_core', {
    color: gemHex, roughness: 0.10, metalness: 0.14,
    emissive: gemHex, emissiveIntensity: nightMode ? 1.45 : 0.32 + chargeLevel * 0.25,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.32 + chargeLevel * 0.25,
    nightEmissive: gemHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matEmber = makeMat('mat_brazier_ember', 'emissive_core', {
    color: pal.ember, roughness: 0.38, metalness: 0.05,
    emissive: pal.ember, emissiveIntensity: nightMode ? 1.30 : 0.38,
    dayEmissive: pal.ember, dayEmissiveIntensity: 0.38,
    nightEmissive: pal.ember, nightEmissiveIntensity: 1.30
  });
  const matAura = makeMat('mat_buff_aura', 'glass_clear', {
    color: gemHex, roughness: 0.12, metalness: 0.08,
    transparent: true, opacity: 0.26, depthWrite: false,
    emissive: gemHex, emissiveIntensity: nightMode ? 0.65 : 0.18,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.18,
    nightEmissive: gemHex, nightEmissiveIntensity: 0.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.emerald_vitality;
    const gHex = rHex(applied.accentColor, p.gem);
    const chg = clamp(applied.chargeLevel, 0.0, 1.0, 0.7);
    if (matByName.mat_altar_stone) matByName.mat_altar_stone.color.set(p.stone);
    if (matByName.mat_altar_slate) matByName.mat_altar_slate.color.set(p.slate);
    if (matByName.mat_altar_bronze) matByName.mat_altar_bronze.color.set(p.bronze);
    if (matByName.mat_altar_moss) matByName.mat_altar_moss.color.set(p.moss);
    if (matByName.mat_altar_vine) matByName.mat_altar_vine.color.set(p.vine);
    if (matByName.mat_buff_crystal) {
      matByName.mat_buff_crystal.color.set(gHex);
      setDayEmissive(matByName.mat_buff_crystal, gHex, 0.32 + chg * 0.25);
      setNightEmissive(matByName.mat_buff_crystal, gHex, 1.45);
    }
    if (matByName.mat_buff_aura) {
      matByName.mat_buff_aura.color.set(gHex);
      setDayEmissive(matByName.mat_buff_aura, gHex, 0.18);
      setNightEmissive(matByName.mat_buff_aura, gHex, 0.65);
    }
    if (matByName.mat_brazier_ember) {
      matByName.mat_brazier_ember.color.set(p.ember);
      setDayEmissive(matByName.mat_brazier_ember, p.ember, 0.38);
      setNightEmissive(matByName.mat_brazier_ember, p.ember, 1.30);
    }
  });

  const makeOctagonPts = (rad) => {
    const pts = [];
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
      pts.push([Math.cos(a) * rad, Math.sin(a) * rad]);
    }
    return pts;
  };

  // Primary: Stepped octagonal jungle temple plinth
  const step1Geo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeOctagonPts(L.rStep1), L.step1H, 0.018 * S, {
    axis: 'y', cornerRadius: 0.025 * S, bevelSegments: 2
  }));
  const step1Mesh = markNamedPart(makeMesh('altar_plinth_lower', step1Geo, matStone));
  step1Mesh.position.set(0, L.step1H * 0.5, 0);
  animGroup.add(step1Mesh);
  step1Geo.dispose();

  const step2Geo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeOctagonPts(L.rStep2), L.step2H, 0.016 * S, {
    axis: 'y', cornerRadius: 0.020 * S, bevelSegments: 2
  }));
  const step2Mesh = markNamedPart(makeMesh('altar_plinth_upper', step2Geo, matSlate));
  step2Mesh.position.set(0, L.step1H + L.step2H * 0.5, 0);
  animGroup.add(step2Mesh);
  step2Geo.dispose();

  // Recessed central offering well
  const wellGeo = makeRecessedPanel(L.wellW, L.wellH, L.wellW, 0.095 * S, L.wellH * 0.58, 0.014 * S, { upAxis: '+y' });
  const wellMesh = markNamedPart(makeMesh('altar_rune_well', wellGeo, matStone));
  wellMesh.position.set(0, L.step1H + L.step2H + L.wellH * 0.5, 0);
  animGroup.add(wellMesh);
  wellGeo.dispose();

  // Front & rear stepped stone stairs (inset cleanly to avoid coplanar overlap)
  const stairGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.52 * S, L.step1H * 0.72, 0.24 * S, 0.018 * S, 2, smoothVal, 0.94));
  for (const [sTag, sz] of [['front', 1], ['rear', -1]]) {
    const stair = makeMesh(`altar_stair_${sTag}`, stairGeo, matSlate);
    stair.position.set(0, L.step1H * 0.36, sz * (L.rStep1 - 0.02 * S));
    animGroup.add(stair);
  }
  stairGeo.dispose();

  // 4 diagonal carved stone corner bollards with bronze caps
  const bollardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.15 * S, 0.22 * S, 0.15 * S, 0.016 * S, 2, smoothVal, 0.88));
  const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.17 * S, 0.036 * S, 0.17 * S, 0.010 * S, 1, 2.8));
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
    const bx = Math.cos(ang) * (L.rStep1 - 0.10 * S);
    const bz = Math.sin(ang) * (L.rStep1 - 0.10 * S);
    const bollard = makeMesh(`plinth_bollard_${i + 1}`, bollardGeo, matStone);
    bollard.position.set(bx, L.step1H + 0.09 * S, bz);
    bollard.rotation.y = -ang;
    animGroup.add(bollard);

    const cap = makeMesh(`plinth_bollard_cap_${i + 1}`, capGeo, matBronze);
    cap.position.set(bx, L.step1H + 0.21 * S, bz);
    cap.rotation.y = -ang;
    animGroup.add(cap);
  }
  bollardGeo.dispose();
  capGeo.dispose();

  // Primary: Central sculpted temple pedestal & offering basin (watertight lathe)
  const pedProfile = [
    [0, 0],
    [L.rPedBase, 0],
    [L.rPedBase * 1.04, L.pedH * 0.10],
    [L.rPedBase * 0.86, L.pedH * 0.22],
    [L.rPedWaist, L.pedH * 0.48],
    [L.rPedWaist * 1.08, L.pedH * 0.68],
    [L.rPedTop * 0.94, L.pedH * 0.82],
    [L.rPedTop, L.pedH * 0.92],
    [L.rPedTop * 0.96, L.pedH],
    [0, L.pedH]
  ];
  const pedGeo = bakeConvexEdgeHighlight(makeLatheProfile(pedProfile, 16, null, 34));
  const pedMesh = markNamedPart(makeMesh('altar_pedestal', pedGeo, matStone));
  pedMesh.position.set(0, L.pedBaseY, 0);
  animGroup.add(pedMesh);
  pedGeo.dispose();

  // Bronze collar ring around pedestal waist & rim
  const waistRingGeo = new THREE.TorusGeometry(L.rPedWaist + 0.014 * S, 0.018 * S, 8, 20);
  const waistRing = makeMesh('pedestal_waist_ring', waistRingGeo, matBronze);
  waistRing.rotation.x = Math.PI * 0.5;
  waistRing.position.set(0, L.pedBaseY + L.pedH * 0.48, 0);
  animGroup.add(waistRing);
  waistRingGeo.dispose();

  const rimRingGeo = new THREE.TorusGeometry(L.rPedTop - 0.015 * S, 0.022 * S, 10, 24);
  const rimRing = markNamedPart(makeMesh('basin_bronze_rim', rimRingGeo, matBronze));
  rimRing.rotation.x = Math.PI * 0.5;
  rimRing.position.set(0, L.basinTopY + 0.008 * S, 0);
  animGroup.add(rimRing);
  rimRingGeo.dispose();

  // 4 carved stone buttress fins supporting the pedestal
  const finPts = [
    [0, 0],
    [0.14 * S, 0],
    [0.12 * S, L.pedH * 0.26],
    [0.05 * S, L.pedH * 0.64],
    [0.10 * S, L.pedH * 0.86],
    [0, L.pedH * 0.86]
  ];
  const finGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(finPts, 0.065 * S, 0.010 * S, {
    axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1
  }));
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) * 0.5;
    const fin = makeMesh(`pedestal_buttress_${i + 1}`, finGeo, matSlate);
    fin.position.set(
      Math.cos(ang) * (L.rPedWaist * 0.86),
      L.pedBaseY + 0.02 * S,
      Math.sin(ang) * (L.rPedWaist * 0.86)
    );
    fin.rotation.y = -ang;
    animGroup.add(fin);
  }
  finGeo.dispose();

  // Front (+Z) & rear (-Z) carved glyph stone tablets with mounted decals
  const tabletGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.34 * S, 0.055 * S, 0.010 * S, 2, smoothVal, 0.92));
  const frontTablet = markNamedPart(makeMesh('altar_tablet_front', tabletGeo, matSlate));
  frontTablet.position.set(0, L.pedBaseY + L.pedH * 0.44, L.rPedBase * 0.82);
  animGroup.add(frontTablet);

  const rearTablet = makeMesh('altar_tablet_rear', tabletGeo, matSlate);
  rearTablet.position.set(0, L.pedBaseY + L.pedH * 0.44, -L.rPedBase * 0.82);
  animGroup.add(rearTablet);
  tabletGeo.dispose();

  // Top-down circular rune dial decal on the offering basin
  const matRuneDial = makeCanvasDecal('mat_altar_rune_dial', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rOuter = w * 0.46;
    ctx2d.fillStyle = '#2B3330';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter * 0.88, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.strokeStyle = gemHex;
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      const x = cx + Math.cos(a) * rOuter * 0.64;
      const y = cy + Math.sin(a) * rOuter * 0.64;
      if (i === 0) ctx2d.moveTo(x, y);
      else ctx2d.lineTo(x, y);
    }
    ctx2d.closePath();
    ctx2d.stroke();

    ctx2d.fillStyle = gemHex;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter * 0.22, 0, Math.PI * 2);
    ctx2d.fill();
  }, {
    width: 256, height: 256, clipCircle: true, roughness: 0.34, metalness: 0.20,
    emissive: gemHex, emissiveIntensity: nightMode ? 0.90 : 0.22,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.22,
    nightEmissive: gemHex, nightEmissiveIntensity: 0.90,
    nightUseAccent: true
  });
  const dialDiam = L.rPedTop * 1.66;
  mountSurfaceDecal('altar_basin_rune_dial', pedMesh, matRuneDial, [dialDiam, dialDiam], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  // Front & rear tribal mask glyph decal
  const matGlyphDecal = makeCanvasDecal('mat_altar_glyph_tablet', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#363D3B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#C99848';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);

    ctx2d.strokeStyle = gemHex;
    ctx2d.lineWidth = 7;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.16);
    ctx2d.lineTo(w * 0.78, h * 0.44);
    ctx2d.lineTo(w * 0.5, h * 0.72);
    ctx2d.lineTo(w * 0.22, h * 0.44);
    ctx2d.closePath();
    ctx2d.stroke();

    ctx2d.fillStyle = '#F2C14E';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('BUFF', w * 0.5, h * 0.89, w - 36);
  }, {
    width: 192, height: 256, roughness: 0.42, metalness: 0.18,
    emissive: gemHex, emissiveIntensity: nightMode ? 0.65 : 0.14,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.14,
    nightEmissive: gemHex, nightEmissiveIntensity: 0.65,
    nightUseAccent: true
  });
  mountSurfaceDecal('altar_front_glyph', frontTablet, matGlyphDecal, [0.18 * S, 0.26 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });
  mountSurfaceDecal('altar_rear_glyph', rearTablet, matGlyphDecal, [0.18 * S, 0.26 * S], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Secondary (Structure Knob): Carved Jungle Totem Obelisk Pillars (0, 2, or 4)
  if (L.pillarCount > 0) {
    const angles = L.pillarCount === 2
      ? [Math.PI * 0.06, Math.PI * 0.94]
      : [Math.PI * 0.18, Math.PI * 0.82, -Math.PI * 0.18, -Math.PI * 0.82];

    const obeliskGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, L.pillarH, 0.20 * S, 0.022 * S, 2, smoothVal, 0.72));
    const obeliskBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.18 * S, 0.28 * S, 0.018 * S, 2, smoothVal, 0.90));
    const obeliskCrownGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(0.14 * S, 0.22 * S, 4)));
    const runeSlitGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.34 * S, 0.024 * S, 0.006 * S, 1, 2.8));
    const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.21 * S, 0.045 * S, 0.21 * S, 0.008 * S, 1, 2.8));

    for (let i = 0; i < angles.length; i++) {
      const ang = angles[i];
      const px = Math.cos(ang) * L.pillarDist;
      const pz = Math.sin(ang) * L.pillarDist;
      const pGroup = makeGroup(`totem_pillar_group_${i + 1}`);
      pGroup.position.set(px, L.step1H - 0.015 * S, pz);
      pGroup.rotation.y = Math.atan2(-px, -pz);
      pGroup.rotation.z = (rand() - 0.5) * 0.045;
      animGroup.add(pGroup);

      const pBase = makeMesh(`totem_pillar_foot_${i + 1}`, obeliskBaseGeo, matSlate);
      pBase.position.set(0, 0.09 * S, 0);
      pGroup.add(pBase);

      const pShaft = markNamedPart(makeMesh(`totem_pillar_shaft_${i + 1}`, obeliskGeo, matStone));
      pShaft.position.set(0, 0.14 * S + L.pillarH * 0.5, 0);
      pGroup.add(pShaft);

      const pCollar = makeMesh(`totem_pillar_collar_${i + 1}`, collarGeo, matBronze);
      pCollar.position.set(0, 0.14 * S + L.pillarH * 0.84, 0);
      pGroup.add(pCollar);

      const pCrown = makeMesh(`totem_pillar_crown_${i + 1}`, obeliskCrownGeo, matSlate);
      pCrown.position.set(0, 0.14 * S + L.pillarH + 0.09 * S, 0);
      pCrown.rotation.y = Math.PI * 0.25;
      pGroup.add(pCrown);

      // Glowing inner rune slit facing the altar core
      const pRune = makeMesh(`totem_pillar_rune_${i + 1}`, runeSlitGeo, matCrystal, false);
      pRune.position.set(0, 0.14 * S + L.pillarH * 0.54, 0.092 * S);
      pGroup.add(pRune);
    }

    obeliskGeo.dispose();
    obeliskBaseGeo.dispose();
    obeliskCrownGeo.dispose();
    runeSlitGeo.dispose();
    collarGeo.dispose();
  }

  // Hero Asymmetry: Ritual Incense Brazier (+X, +Z) & Carved Relic Stone (-X, -Z)
  const brazierProfile = [
    [0, 0],
    [L.rBrazier * 0.72, 0],
    [L.rBrazier * 0.45, 0.07 * S],
    [L.rBrazier * 0.52, 0.16 * S],
    [L.rBrazier * 1.05, 0.24 * S],
    [L.rBrazier * 0.96, 0.30 * S],
    [L.rBrazier * 0.68, 0.26 * S],
    [0, 0.24 * S]
  ];
  const brazierGeo = bakeConvexEdgeHighlight(makeLatheProfile(brazierProfile, 14, null, 32));
  const brazierMesh = markNamedPart(makeMesh('ritual_brazier', brazierGeo, matBronze));
  brazierMesh.position.set(0.46 * S, L.step1H - 0.012 * S, 0.46 * S);
  animGroup.add(brazierMesh);
  brazierGeo.dispose();

  const emberGeo = makeFaceted(makeSmoothBlob(L.rBrazier * 0.66, {
    wSeg: 10, hSeg: 8, amp: 0.14, freq: 3.2, scaleX: 1.0, scaleY: 0.48, scaleZ: 1.0, seed: 19
  }));
  const emberMesh = makeMesh('ritual_brazier_embers', emberGeo, matEmber, false);
  emberMesh.position.set(0.46 * S, L.step1H + 0.245 * S, 0.46 * S);
  animGroup.add(emberMesh);
  emberGeo.dispose();

  // Asymmetric carved jungle relic stone on rear-right step (-X, -Z)
  const relicGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, 0.26 * S, 0.16 * S, 0.024 * S, 2, smoothVal, 0.86));
  const relicStone = makeMesh('jungle_relic_stone', relicGeo, matStone);
  relicStone.position.set(-0.44 * S, L.step1H + 0.11 * S, -0.44 * S);
  relicStone.rotation.set(0.04, 0.62, -0.05);
  animGroup.add(relicStone);
  relicGeo.dispose();

  // Secondary (Structure Knob): Jungle Overgrowth (gnarled vines, mossy rocks, broad fern clumps)
  if (L.hasJungleOvergrowth) {
    const vinePts1 = [
      [0.64 * S, 0.03 * S, -0.42 * S],
      [0.52 * S, L.step1H + 0.04 * S, -0.34 * S],
      [0.34 * S, L.pedBaseY + 0.06 * S, -0.22 * S],
      [0.24 * S, L.pedBaseY + L.pedH * 0.36, -0.04 * S],
      [0.20 * S, L.pedBaseY + L.pedH * 0.62, 0.15 * S],
      [0.26 * S, L.basinTopY - 0.04 * S, 0.20 * S]
    ];
    const vine1Geo = makeTaperedTube(vinePts1, [0.036 * S, 0.032 * S, 0.028 * S, 0.024 * S, 0.020 * S, 0.014 * S], 18, 8);
    const vine1 = markNamedPart(makeMesh('jungle_vine_spiral', vine1Geo, matVine));
    animGroup.add(vine1);
    vine1Geo.dispose();

    const vinePts2 = [
      [-0.68 * S, 0.03 * S, 0.32 * S],
      [-0.50 * S, L.step1H + 0.03 * S, 0.24 * S],
      [-0.32 * S, L.step1H + L.step2H + 0.02 * S, 0.18 * S],
      [-0.24 * S, L.pedBaseY + L.pedH * 0.25, 0.08 * S]
    ];
    const vine2Geo = makeTaperedTube(vinePts2, [0.032 * S, 0.026 * S, 0.021 * S, 0.014 * S], 14, 7);
    const vine2 = makeMesh('jungle_vine_root', vine2Geo, matVine);
    animGroup.add(vine2);
    vine2Geo.dispose();

    const rockSeeds = [
      { id: 1, pos: [0.76 * S, 0.06 * S, -0.34 * S], r: 0.12 * S, sx: 1.25, sy: 0.72, sz: 1.05 },
      { id: 2, pos: [-0.74 * S, 0.05 * S, 0.38 * S], r: 0.10 * S, sx: 1.15, sy: 0.68, sz: 1.20 },
      { id: 3, pos: [-0.54 * S, L.step1H + 0.03 * S, 0.42 * S], r: 0.075 * S, sx: 1.30, sy: 0.55, sz: 0.95 }
    ];
    for (const rk of rockSeeds) {
      const rGeo = makeFaceted(makeSmoothBlob(rk.r, {
        wSeg: 8, hSeg: 6, amp: 0.18, freq: 2.6, scaleX: rk.sx, scaleY: rk.sy, scaleZ: rk.sz, seed: 30 + rk.id
      }));
      const rMesh = makeMesh(`moss_boulder_${rk.id}`, rGeo, rk.id === 3 ? matMoss : matStone);
      rMesh.position.set(rk.pos[0], rk.pos[1], rk.pos[2]);
      rMesh.rotation.set((rand() - 0.5) * 0.1, rand() * Math.PI, (rand() - 0.5) * 0.1);
      animGroup.add(rMesh);
      rGeo.dispose();
    }

    const fernSpots = [
      { id: 1, pos: [0.68 * S, 0.01 * S, -0.46 * S], w: 0.12 * S, h: 0.28 * S, blades: 7 },
      { id: 2, pos: [-0.72 * S, 0.01 * S, 0.28 * S], w: 0.11 * S, h: 0.25 * S, blades: 6 },
      { id: 3, pos: [0.38 * S, L.step1H - 0.01 * S, -0.52 * S], w: 0.09 * S, h: 0.21 * S, blades: 6 },
      { id: 4, pos: [-0.36 * S, L.step1H - 0.01 * S, 0.50 * S], w: 0.09 * S, h: 0.20 * S, blades: 5 }
    ];
    for (const fn of fernSpots) {
      const fern = makeGroundFoliageClump(`jungle_fern_clump_${fn.id}`, matMoss, {
        blades: fn.blades, width: fn.w, height: fn.h, tiltDeg: 34, shadow: true
      });
      fern.position.set(fn.pos[0], fn.pos[1], fn.pos[2]);
      fern.rotation.y = rand() * Math.PI * 2;
      animGroup.add(fern);
    }
  }

  // Hero Focal Point: Levitating Jungle Buff Crystal Core (zeroed pivot + offset sink)
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreRestY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0.045 * S, bobHz: 0.85 }
  }));
  const coreOffset = makeOffsetGroup(corePivot, 'core_charge_offset', { pos: [0, L.coreLiftY, 0] });

  const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)));
  crystalGeo.scale(0.82, 1.55, 0.82);
  const crystalMesh = markNamedPart(makeMesh('buff_crystal_core', crystalGeo, matCrystal, false));
  crystalMesh.userData.allowFloat = true;
  coreOffset.add(crystalMesh);

  const auraGeo = new THREE.OctahedronGeometry(L.rCore * 1.18, 0);
  auraGeo.scale(0.86, 1.58, 0.86);
  const auraMesh = makeMesh('buff_crystal_aura', auraGeo, matAura, false);
  auraMesh.userData.allowFloat = true;
  coreOffset.add(auraMesh);
  crystalGeo.dispose();
  auraGeo.dispose();

  // 3 orbiting mini crystal shards
  const shardGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.042 * S, 0)));
  shardGeo.scale(0.65, 1.45, 0.65);
  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * Math.PI * 2;
    const shard = makeMesh(`buff_crystal_shard_${i + 1}`, shardGeo, matCrystal, false);
    shard.position.set(Math.cos(a) * 0.16 * S, (i - 1) * 0.045 * S, Math.sin(a) * 0.16 * S);
    shard.rotation.set(0.22, -a, 0.18);
    shard.userData.allowFloat = true;
    coreOffset.add(shard);
  }
  shardGeo.dispose();

  // Outer & Inner Kinetic Rune Rings (parented under animGroup, zeroed pivots)
  const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, L.coreRestY + L.coreLiftY, 0], {
    role: 'vfx_spinner',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.02 * S, bobHz: 0.85 }
  }));
  const ringOuterOffset = makeOffsetGroup(ringOuterPivot, 'ring_outer_tilt_offset', {
    rot: [0.24 + chargeLevel * 0.22, 0, 0.16]
  });

  const ringOuterGeo = new THREE.TorusGeometry(L.rRingOuter, 0.016 * S, 8, 28);
  const ringOuterMesh = makeMesh('rune_ring_outer', ringOuterGeo, matBronze, false);
  ringOuterMesh.rotation.x = Math.PI * 0.5;
  ringOuterMesh.userData.allowFloat = true;
  ringOuterOffset.add(ringOuterMesh);
  ringOuterGeo.dispose();

  const beadGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0)));
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2;
    const bead = makeMesh(`rune_ring_bead_${i + 1}`, beadGeo, matCrystal, false);
    bead.position.set(Math.cos(a) * L.rRingOuter, 0, Math.sin(a) * L.rRingOuter);
    bead.userData.allowFloat = true;
    ringOuterOffset.add(bead);
  }
  beadGeo.dispose();

  const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', animGroup, [0, L.coreRestY + L.coreLiftY, 0], {
    role: 'vfx_spinner',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: -22, spinAxis: 'y', bobAmpMeters: 0.025 * S, bobHz: 0.85 }
  }));
  const ringInnerOffset = makeOffsetGroup(ringInnerPivot, 'ring_inner_tilt_offset', {
    rot: [-0.26 - chargeLevel * 0.18, 0, -0.18]
  });

  const ringInnerGeo = new THREE.TorusGeometry(L.rRingInner, 0.012 * S, 8, 24);
  const ringInnerMesh = makeMesh('rune_ring_inner', ringInnerGeo, matBronze, false);
  ringInnerMesh.rotation.x = Math.PI * 0.5;
  ringInnerMesh.userData.allowFloat = true;
  ringInnerOffset.add(ringInnerMesh);
  ringInnerGeo.dispose();

  // Sockets
  addSocket('top_stack', animGroup, [0, L.basinTopY + 0.01 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('vfx_origin', coreOffset, [0, 0, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_impact']
  });
  addSocket('slot_1', animGroup, [0.48 * S, L.step1H + L.step2H, 0.16 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_2', animGroup, [-0.48 * S, L.step1H + L.step2H, 0.16 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  // Analytical Colliders
  addAutoCollider([step1Mesh, step2Mesh, wellMesh], {
    name: 'col_altar_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([pedMesh, frontTablet, rearTablet], {
    name: 'col_altar_pedestal',
    type: 'capsule',
    axis: 'y',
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