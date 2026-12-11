// Asset: soul_brazier | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Faceted basalt ritual pedestal, claw-cradled forged iron bowl, optional gothic containment cage, and rotating soul-fire core.

export const meta = {
  id: 'soul_brazier',
  name: 'Soul Brazier',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.62,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'light_source', 'ritual_beacon', 'customizable_colorway'],
  sceneTags: ['dungeon', 'brazier', 'soul', 'fire', 'ritual', 'lamp', 'fantasy', 'arcane'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the brazier basin for offerings, relics, or ritual focus items',
    vfx_flame_origin: 'Origin point on the ember bed for custom particle flames or soul smoke',
    top_stack: 'Crown apex above the brazier or ritual cage for floating status runes or beacons'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'necrotic_cyan',
      options: ['necrotic_cyan', 'abyssal_violet', 'cinder_amber']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    pedestalHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.80,
      min: 0.55,
      max: 1.15,
      step: 0.05
    },
    hasRitualCage: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    isLit: {
      type: 'boolean',
      group: 'state',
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
      label: 'Necrotic Soul Brazier',
      values: { colorway: 'necrotic_cyan', accentColor: '', pedestalHeight: 0.80, hasRitualCage: true, isLit: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Low Cinder Firebowl',
      values: { colorway: 'cinder_amber', accentColor: '', pedestalHeight: 0.55, hasRitualCage: false, isLit: true, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Abyssal Beacon',
      values: { colorway: 'abyssal_violet', accentColor: '', pedestalHeight: 1.15, hasRitualCage: true, isLit: true, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Midnight Soul Beacon',
      values: { colorway: 'necrotic_cyan', accentColor: '#00E5FF', pedestalHeight: 0.90, hasRitualCage: true, isLit: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Extinguished Crypt Bowl',
      values: { colorway: 'abyssal_violet', accentColor: '#FF3B6B', pedestalHeight: 0.70, hasRitualCage: false, isLit: false, nightMode: false, scale: 1.10 }
    }
  },
  relatedAssets: [
    'dungeon_rune_obelisk',
    'hanging_soul_lantern',
    'crypt_stone_altar',
    'iron_dungeon_candelabra'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand, lodSeg,
    inferSpatialPropRoleProfile,
    mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeBeveledExtrude, makeTaperedTube,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, registerMaterialEffect,
    markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['necrotic_cyan', 'abyssal_violet', 'cinder_amber'], 'necrotic_cyan');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const pedestalHeight = clamp(options.pedestalHeight, 0.55, 1.15, 0.80);
  const hasRitualCage = options.hasRitualCage !== undefined ? Boolean(options.hasRitualCage) : true;
  const isLit = options.isLit !== undefined ? Boolean(options.isLit) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, pedestalHeight, hasRitualCage, isLit, nightMode, scale: scaleVal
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
    necrotic_cyan: {
      stone: '#525964',
      iron: '#2F3640',
      brass: '#9E8A5E',
      ash: '#282C33',
      soul: '#00E5FF',
      flame: '#42F5E6',
      ember: '#00B8D4'
    },
    abyssal_violet: {
      stone: '#4D475C',
      iron: '#2A2838',
      brass: '#B89362',
      ash: '#24202E',
      soul: '#C752FF',
      flame: '#FF4FD8',
      ember: '#9D3BFF'
    },
    cinder_amber: {
      stone: '#665E57',
      iron: '#363331',
      brass: '#D4A24C',
      ash: '#2E2824',
      soul: '#FF9E2C',
      flame: '#FFD166',
      ember: '#FF5E1A'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.necrotic_cyan;
  const soulHex = resolveHex(accentColor, pal.soul);
  const flameHex = resolveHex(accentColor, pal.flame);
  const emberHex = resolveHex(accentColor, pal.ember);

  const S = scaleVal;
  const pedH = pedestalHeight * S;
  const plinthH = 0.16 * S;
  const rPlinth = 0.38 * S;
  const rShaftBot = 0.21 * S;
  const rShaftWaist = 0.155 * S;
  const rShaftTop = 0.23 * S;
  const collarH = 0.08 * S;
  const bowlBaseY = pedH - 0.03 * S;
  const bowlH = 0.26 * S;
  const bowlRimY = bowlBaseY + bowlH;
  const rBowlBot = 0.21 * S;
  const rBowlOuter = 0.42 * S;
  const rBowlInner = 0.34 * S;
  const ashTopY = bowlBaseY + bowlH * 0.62;
  const cageH = 0.48 * S;
  const rCageTop = 0.24 * S;
  const coreY = bowlRimY + (hasRitualCage ? cageH * 0.44 : 0.20 * S);
  const topSocketY = hasRitualCage ? bowlRimY + cageH + 0.06 * S : bowlRimY + 0.34 * S;

  const L = strictLayout({
    S, pedH, plinthH, rPlinth, rShaftBot, rShaftWaist, rShaftTop, collarH,
    bowlBaseY, bowlH, bowlRimY, rBowlBot, rBowlOuter, rBowlInner,
    ashTopY, cageH, rCageTop, coreY, topSocketY
  });

  const matStone = makeMat('mat_brazier_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: Math.max(0.86, roleProfile.roughnessLadder?.primary ?? 0.88),
    metalness: 0.03,
    microTexture: true,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset || 'subtle'
  });

  const matIron = makeMat('mat_brazier_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.56,
    hdrMetalness: 0.88,
    microTexture: true,
    microKind: 'metal',
    weathering: 'subtle'
  });

  const matBrass = makeMat('mat_brazier_brass', 'secondary_trim', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.58,
    hdrMetalness: 0.92
  });

  const matAsh = makeMat('mat_brazier_ash', 'primary_surface', {
    color: pal.ash,
    roughness: 0.92,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone'
  });

  const dayCoreInt = isLit ? 0.85 : 0.04;
  const nightCoreInt = isLit ? 1.85 : 0.14;
  const matSoulCore = makeMat('mat_soul_core', 'emissive_core', {
    color: isLit ? soulHex : '#4A5563',
    roughness: 0.12,
    metalness: 0.14,
    emissive: soulHex,
    emissiveIntensity: nightMode ? nightCoreInt : dayCoreInt,
    dayEmissive: soulHex,
    dayEmissiveIntensity: dayCoreInt,
    nightEmissive: soulHex,
    nightEmissiveIntensity: nightCoreInt,
    nightUseAccent: true
  });

  const dayEmberInt = isLit ? 0.65 : 0.05;
  const nightEmberInt = isLit ? 1.50 : 0.12;
  const matEmber = makeMat('mat_brazier_ember', 'emissive_core', {
    color: isLit ? emberHex : '#383A40',
    roughness: 0.42,
    metalness: 0.06,
    emissive: emberHex,
    emissiveIntensity: nightMode ? nightEmberInt : dayEmberInt,
    dayEmissive: emberHex,
    dayEmissiveIntensity: dayEmberInt,
    nightEmissive: emberHex,
    nightEmissiveIntensity: nightEmberInt,
    nightUseAccent: true
  });

  const dayFlameInt = isLit ? 0.95 : 0.0;
  const nightFlameInt = isLit ? 1.75 : 0.0;
  const matSoulFlame = makeMat('mat_soul_flame', 'emissive_core', {
    color: flameHex,
    roughness: 0.16,
    metalness: 0.0,
    transparent: true,
    opacity: 0.78,
    depthWrite: false,
    side: THREE.DoubleSide,
    emissive: flameHex,
    emissiveIntensity: nightMode ? nightFlameInt : dayFlameInt,
    dayEmissive: flameHex,
    dayEmissiveIntensity: dayFlameInt,
    nightEmissive: flameHex,
    nightEmissiveIntensity: nightFlameInt,
    nightUseAccent: true
  });

  if (isLit) {
    registerMaterialEffect(matSoulCore, { pulseHz: 1.4, pulseAmpRange: [0.85, 1.18] });
    registerMaterialEffect(matSoulFlame, { scrollUV: [0, -0.45], pulseHz: 2.2, pulseAmpRange: [0.82, 1.15] });
  }

  const dayRuneInt = isLit ? 0.32 : 0.05;
  const nightRuneInt = isLit ? 1.30 : 0.18;
  const matRuneDecal = makeCanvasDecal('mat_brazier_rune_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#FFFFFF';
    ctx2d.lineWidth = 10;
    ctx2d.lineCap = 'round';
    ctx2d.lineJoin = 'round';
    ctx2d.strokeRect(24, 24, w - 48, h - 48);
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, 44);
    ctx2d.lineTo(w * 0.74, h * 0.5);
    ctx2d.lineTo(w * 0.5, h - 44);
    ctx2d.lineTo(w * 0.26, h * 0.5);
    ctx2d.closePath();
    ctx2d.stroke();
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, 78);
    ctx2d.lineTo(w * 0.5, h - 78);
    ctx2d.moveTo(w * 0.34, h * 0.42);
    ctx2d.lineTo(w * 0.66, h * 0.42);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.58, 13, 0, Math.PI * 2);
    ctx2d.fill();
  }, {
    width: 256,
    height: 256,
    tint: soulHex,
    roughness: 0.35,
    metalness: 0.12,
    alphaTest: 0.25,
    emissive: soulHex,
    emissiveIntensity: nightMode ? nightRuneInt : dayRuneInt,
    dayEmissive: soulHex,
    dayEmissiveIntensity: dayRuneInt,
    nightEmissive: soulHex,
    nightEmissiveIntensity: nightRuneInt,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.necrotic_cyan;
    const lit = applied.isLit !== undefined ? Boolean(applied.isLit) : isLit;
    const sHex = rHex(applied.accentColor, p.soul);
    const fHex = rHex(applied.accentColor, p.flame);
    const eHex = rHex(applied.accentColor, p.ember);

    if (matByName.mat_brazier_stone) matByName.mat_brazier_stone.color.set(p.stone);
    if (matByName.mat_brazier_iron) matByName.mat_brazier_iron.color.set(p.iron);
    if (matByName.mat_brazier_brass) matByName.mat_brazier_brass.color.set(p.brass);
    if (matByName.mat_brazier_ash) matByName.mat_brazier_ash.color.set(p.ash);
    if (matByName.mat_soul_core) {
      matByName.mat_soul_core.color.set(lit ? sHex : '#4A5563');
      setDayEmissive(matByName.mat_soul_core, sHex, lit ? 0.85 : 0.04);
      setNightEmissive(matByName.mat_soul_core, sHex, lit ? 1.85 : 0.14);
    }
    if (matByName.mat_brazier_ember) {
      matByName.mat_brazier_ember.color.set(lit ? eHex : '#383A40');
      setDayEmissive(matByName.mat_brazier_ember, eHex, lit ? 0.65 : 0.05);
      setNightEmissive(matByName.mat_brazier_ember, eHex, lit ? 1.50 : 0.12);
    }
    if (matByName.mat_soul_flame) {
      matByName.mat_soul_flame.color.set(fHex);
      setDayEmissive(matByName.mat_soul_flame, fHex, lit ? 0.95 : 0.0);
      setNightEmissive(matByName.mat_soul_flame, fHex, lit ? 1.75 : 0.0);
    }
    if (matByName.mat_brazier_rune_decal) {
      matByName.mat_brazier_rune_decal.color.set(sHex);
      setDayEmissive(matByName.mat_brazier_rune_decal, sHex, lit ? 0.32 : 0.05);
      setNightEmissive(matByName.mat_brazier_rune_decal, sHex, lit ? 1.30 : 0.18);
    }
  });

  // 1. Primary Stone Plinth & Sculpted Ritual Pillar
  const plinthPts = [
    [0, 0],
    [L.rPlinth, 0],
    [L.rPlinth, L.plinthH * 0.42],
    [L.rPlinth * 0.88, L.plinthH * 0.56],
    [L.rPlinth * 0.84, L.plinthH * 0.86],
    [L.rPlinth * 0.72, L.plinthH],
    [0, L.plinthH]
  ];
  const plinthGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile(plinthPts, 8, null, 25)));
  const plinthMesh = markNamedPart(makeMesh('brazier_stone_plinth', plinthGeo, matStone));
  plinthMesh.rotation.y = Math.PI / 8;
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.15 * S, 0.11 * S, 0.18 * S, 0.014 * S, {
    segments: 2, smoothness: 2.5, taper: 0.78
  }));
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) / 2 + Math.PI / 4;
    const foot = makeMesh(`brazier_corner_foot_${i + 1}`, footGeo, matStone);
    foot.position.set(Math.sin(ang) * (L.rPlinth * 0.84), 0.055 * S, Math.cos(ang) * (L.rPlinth * 0.84));
    foot.rotation.y = ang;
    animGroup.add(foot);
  }
  footGeo.dispose();

  const shaftBotY = L.plinthH - 0.015 * S;
  const shaftTopY = L.bowlBaseY + 0.03 * S;
  const shaftSpan = shaftTopY - shaftBotY;
  const shaftPts = [
    [0, shaftBotY],
    [L.rShaftBot, shaftBotY],
    [L.rShaftBot * 0.94, shaftBotY + shaftSpan * 0.18],
    [L.rShaftWaist, shaftBotY + shaftSpan * 0.50],
    [L.rShaftWaist * 1.08, shaftBotY + shaftSpan * 0.76],
    [L.rShaftTop, shaftTopY - L.collarH * 0.55],
    [L.rShaftTop * 1.08, shaftTopY - L.collarH * 0.20],
    [L.rShaftTop * 0.96, shaftTopY],
    [0, shaftTopY]
  ];
  const shaftGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile(shaftPts, 8, null, 28)));
  const shaftMesh = markNamedPart(makeMesh('brazier_stone_shaft', shaftGeo, matStone));
  shaftMesh.rotation.y = Math.PI / 8;
  animGroup.add(shaftMesh);
  shaftGeo.dispose();

  const midBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.022 * S],
    [L.rShaftWaist * 1.14, -0.022 * S],
    [L.rShaftWaist * 1.20, 0],
    [L.rShaftWaist * 1.14, 0.022 * S],
    [0, 0.022 * S]
  ], 16));
  const midBand = markNamedPart(makeMesh('brazier_shaft_band', midBandGeo, matBrass));
  midBand.position.set(0, shaftBotY + shaftSpan * 0.50, 0);
  animGroup.add(midBand);
  midBandGeo.dispose();

  // 4 Cardinal Carved Rune Tablets + Surface Decals (All 4 views detailed)
  const tabletW = 0.145 * S;
  const tabletH = Math.min(0.22 * S, shaftSpan * 0.44);
  const tabletD = 0.038 * S;
  const tabletY = shaftBotY + shaftSpan * 0.50;
  const tabletGeo = bakeConvexEdgeHighlight(makeRoundedBox(tabletW, tabletH, tabletD, 0.008 * S, {
    segments: 2, smoothness: 2.6
  }));
  const cardinalDefs = [
    { tag: 'front', pos: [0, tabletY, L.rShaftWaist + 0.012 * S], rotY: 0, face: '+z' },
    { tag: 'back', pos: [0, tabletY, -(L.rShaftWaist + 0.012 * S)], rotY: Math.PI, face: '-z' },
    { tag: 'left', pos: [L.rShaftWaist + 0.012 * S, tabletY, 0], rotY: Math.PI / 2, face: '+x' },
    { tag: 'right', pos: [-(L.rShaftWaist + 0.012 * S), tabletY, 0], rotY: -Math.PI / 2, face: '-x' }
  ];
  for (const c of cardinalDefs) {
    const tab = makeMesh(`brazier_rune_tablet_${c.tag}`, tabletGeo, matStone);
    tab.position.set(c.pos[0], c.pos[1], c.pos[2]);
    tab.rotation.y = c.rotY;
    animGroup.add(tab);
    mountSurfaceDecal(`brazier_rune_sigil_${c.tag}`, tab, matRuneDecal, [tabletW * 0.78, tabletH * 0.78], {
      face: c.face,
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }
  tabletGeo.dispose();

  // 2. Sculpted Forged Iron Claw Buttresses
  const clawSpanY = (L.bowlBaseY + L.bowlH * 0.78) - (L.plinthH * 0.62);
  const clawPts = [
    [L.rPlinth * 0.54, 0],
    [L.rPlinth * 0.78, 0],
    [L.rPlinth * 0.80, 0.055 * S],
    [L.rShaftWaist * 1.38, clawSpanY * 0.42],
    [L.rBowlOuter * 1.03, clawSpanY * 0.84],
    [L.rBowlOuter * 1.06, clawSpanY],
    [L.rBowlOuter * 0.86, clawSpanY],
    [L.rBowlOuter * 0.84, clawSpanY * 0.78],
    [L.rShaftWaist * 1.05, clawSpanY * 0.36],
    [L.rPlinth * 0.54, 0.06 * S]
  ];
  const clawGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(clawPts, 0.044 * S, 0.007 * S, {
    axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2
  }));
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) / 2 + Math.PI / 4;
    const claw = markNamedPart(makeMesh(`brazier_claw_buttress_${i + 1}`, clawGeo, matIron));
    claw.position.set(0, L.plinthH * 0.62, 0);
    claw.rotation.y = ang;
    animGroup.add(claw);
  }
  clawGeo.dispose();

  // 3. Watertight Double-Walled Forged Iron Fire Bowl & Brass Rim Hardware
  const bowlSegs = lodSeg(16, 12);
  const bowlPts = [
    [0, L.bowlBaseY],
    [L.rBowlBot, L.bowlBaseY],
    [L.rBowlOuter * 0.80, L.bowlBaseY + L.bowlH * 0.28],
    [L.rBowlOuter * 0.96, L.bowlBaseY + L.bowlH * 0.68],
    [L.rBowlOuter, L.bowlRimY - 0.022 * S],
    [L.rBowlOuter * 0.98, L.bowlRimY],
    [L.rBowlInner, L.bowlRimY],
    [L.rBowlInner * 0.92, L.bowlBaseY + L.bowlH * 0.56],
    [L.rBowlInner * 0.68, L.bowlBaseY + L.bowlH * 0.30],
    [0, L.bowlBaseY + L.bowlH * 0.26]
  ];
  const bowlGeo = bakeConvexEdgeHighlight(makeLatheProfile(bowlPts, bowlSegs, null, 32));
  const bowlMesh = markNamedPart(makeMesh('brazier_iron_bowl', bowlGeo, matIron));
  animGroup.add(bowlMesh);
  bowlGeo.dispose();

  const rimBandPts = [
    [L.rBowlOuter * 0.94, L.bowlRimY - 0.056 * S],
    [L.rBowlOuter + 0.012 * S, L.bowlRimY - 0.048 * S],
    [L.rBowlOuter + 0.014 * S, L.bowlRimY - 0.012 * S],
    [L.rBowlOuter * 0.97, L.bowlRimY + 0.006 * S],
    [L.rBowlInner + 0.010 * S, L.bowlRimY + 0.006 * S],
    [L.rBowlInner + 0.010 * S, L.bowlRimY - 0.008 * S],
    [L.rBowlOuter * 0.94, L.bowlRimY - 0.016 * S],
    [L.rBowlOuter * 0.94, L.bowlRimY - 0.056 * S]
  ];
  const rimBandGeo = bakeConvexEdgeHighlight(makeLatheProfile(rimBandPts, bowlSegs, null, 28));
  const rimBandMesh = markNamedPart(makeMesh('brazier_brass_rim', rimBandGeo, matBrass));
  animGroup.add(rimBandMesh);
  rimBandGeo.dispose();

  const rRivet = 0.014 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);
  for (let i = 0; i < 8; i++) {
    const ang = (i * Math.PI) / 4;
    const rivet = makeMesh(`brazier_rim_rivet_${i + 1}`, rivetGeo, matBrass);
    rivet.position.set(
      Math.sin(ang) * (L.rBowlOuter + 0.010 * S),
      L.bowlRimY - 0.030 * S,
      Math.cos(ang) * (L.rBowlOuter + 0.010 * S)
    );
    animGroup.add(rivet);
  }
  rivetGeo.dispose();

  const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.058 * S, 0.044 * S, 0.008 * S, 1, 2.8));
  const rHandleRing = 0.054 * S;
  const handleRingGeo = new THREE.TorusGeometry(rHandleRing, 0.011 * S, 8, 14);
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) / 2;
    const lugR = L.rBowlOuter * 0.94;
    const lugY = L.bowlBaseY + L.bowlH * 0.62;
    const lug = makeMesh(`brazier_side_lug_${i + 1}`, lugGeo, matBrass);
    lug.position.set(Math.sin(ang) * lugR, lugY, Math.cos(ang) * lugR);
    lug.rotation.y = ang;
    animGroup.add(lug);

    const ring = makeMesh(`brazier_side_ring_${i + 1}`, handleRingGeo, matIron);
    ring.position.set(Math.sin(ang) * (lugR + 0.022 * S), lugY - 0.042 * S, Math.cos(ang) * (lugR + 0.022 * S));
    ring.rotation.y = ang;
    ring.rotation.x = 0.14;
    animGroup.add(ring);
  }
  lugGeo.dispose();
  handleRingGeo.dispose();

  // 4. Optional Gothic Containment Cage (Structure Knob)
  if (hasRitualCage) {
    const haloY = L.bowlRimY + L.cageH;
    const haloGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(L.rCageTop, 0.018 * S, 10, lodSeg(24, 16)));
    const haloMesh = markNamedPart(makeMesh('brazier_cage_halo', haloGeo, matBrass));
    haloMesh.rotation.x = Math.PI / 2;
    haloMesh.position.set(0, haloY, 0);
    animGroup.add(haloMesh);
    haloGeo.dispose();

    const finialGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.032 * S, 0)));
    for (let i = 0; i < 4; i++) {
      const ang = (i * Math.PI) / 2 + Math.PI / 4;
      const sx = Math.sin(ang);
      const cz = Math.cos(ang);
      const ribPts = [
        [sx * (L.rBowlOuter * 0.92), L.bowlRimY - 0.025 * S, cz * (L.rBowlOuter * 0.92)],
        [sx * (L.rBowlOuter * 1.06), L.bowlRimY + L.cageH * 0.28, cz * (L.rBowlOuter * 1.06)],
        [sx * (L.rBowlOuter * 0.88), L.bowlRimY + L.cageH * 0.68, cz * (L.rBowlOuter * 0.88)],
        [sx * L.rCageTop, haloY, cz * L.rCageTop]
      ];
      const ribGeo = bakeConvexEdgeHighlight(makeTaperedTube(ribPts, [0.024 * S, 0.020 * S, 0.017 * S, 0.015 * S], 12, 6, {
        profile: 'd_trim', capEnds: true
      }));
      const ribMesh = makeMesh(`brazier_cage_rib_${i + 1}`, ribGeo, matIron);
      animGroup.add(ribMesh);
      ribGeo.dispose();

      const finial = makeMesh(`brazier_cage_finial_${i + 1}`, finialGeo, matBrass);
      finial.position.set(sx * L.rCageTop, haloY + 0.028 * S, cz * L.rCageTop);
      finial.scale.set(0.75, 1.55, 0.75);
      animGroup.add(finial);

      const nextAng = ang + Math.PI / 4;
      const pArch = [sx * (L.rBowlOuter * 1.02), L.bowlRimY + L.cageH * 0.34, cz * (L.rBowlOuter * 1.02)];
      const pLug = [Math.sin(nextAng) * (L.rBowlOuter * 0.95), L.bowlRimY - 0.010 * S, Math.cos(nextAng) * (L.rBowlOuter * 0.95)];
      makeStrutBetween(`brazier_cage_stay_${i + 1}`, pArch, pLug, [0.009 * S, 0.009 * S], matIron, {
        embed: 0.012 * S, radialSeg: 6, parent: animGroup
      });
    }
    finialGeo.dispose();
  }

  // 5. Ash Bed, Glowing Embers & Soul Core Energy Node
  const ashGeo = makeSmoothBlob(L.rBowlInner * 0.86, {
    wSeg: 12, hSeg: 8, amp: 0.09, freq: 3.2, scaleX: 1.0, scaleY: 0.24, scaleZ: 1.0, seed: 19
  });
  const ashMesh = markNamedPart(makeMesh('brazier_ash_bed', ashGeo, matAsh));
  ashMesh.position.set(0, L.ashTopY - 0.025 * S, 0);
  animGroup.add(ashMesh);
  ashGeo.dispose();

  const rEmber = 0.044 * S;
  const emberGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(rEmber, 0)));
  const emberCoords = [
    [-0.14, 0.012, 0.09, 1.05],
    [0.15, 0.010, 0.08, 0.92],
    [-0.10, 0.014, -0.14, 1.12],
    [0.12, 0.011, -0.12, 0.88],
    [0.01, 0.022, 0.16, 0.96],
    [-0.02, 0.018, -0.02, 1.25]
  ];
  for (let i = 0; i < emberCoords.length; i++) {
    const [ex, ey, ez, sc] = emberCoords[i];
    const ember = makeMesh(`brazier_ember_${i + 1}`, emberGeo, matEmber, false);
    ember.position.set(ex * S, L.ashTopY + ey * S, ez * S);
    ember.scale.set(sc, sc * 0.65, sc * 0.9);
    ember.rotation.set(rand() * 0.6, rand() * Math.PI, rand() * 0.6);
    animGroup.add(ember);
  }
  emberGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: {
      spinRpm: isLit ? 16 : 0,
      spinAxis: 'y',
      bobAmpMeters: isLit ? 0.032 * S : 0,
      bobHz: isLit ? 0.85 : 0
    }
  }));

  if (isLit) {
    const rCore = 0.072 * S;
    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(rCore, 0)));
    const coreMesh = markNamedPart(makeMesh('brazier_soul_crystal', coreGeo, matSoulCore, false));
    coreMesh.scale.set(0.82, 1.48, 0.82);
    coreMesh.userData.allowFloat = true;
    corePivot.add(coreMesh);
    coreGeo.dispose();

    const wispGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.028 * S, 0)));
    for (let i = 0; i < 2; i++) {
      const side = i === 0 ? 1 : -1;
      const wisp = makeMesh(`brazier_soul_wisp_${i + 1}`, wispGeo, matSoulCore, false);
      wisp.position.set(side * 0.135 * S, side * 0.045 * S, -side * 0.04 * S);
      wisp.scale.set(0.78, 1.35, 0.78);
      wisp.rotation.z = side * 0.25;
      wisp.userData.allowFloat = true;
      corePivot.add(wisp);
    }
    wispGeo.dispose();

    const flameDefs = [
      { ang: 0.0, rOff: 0.0, h: 0.34, leanX: 0.02, leanZ: 0.01, rBase: 0.078 },
      { ang: 0.4, rOff: 0.11, h: 0.25, leanX: -0.05, leanZ: -0.03, rBase: 0.054 },
      { ang: 2.0, rOff: 0.12, h: 0.23, leanX: 0.04, leanZ: -0.04, rBase: 0.050 },
      { ang: 3.6, rOff: 0.11, h: 0.26, leanX: 0.03, leanZ: 0.05, rBase: 0.052 },
      { ang: 5.1, rOff: 0.10, h: 0.22, leanX: -0.04, leanZ: 0.04, rBase: 0.048 }
    ];
    for (let i = 0; i < flameDefs.length; i++) {
      const f = flameDefs[i];
      const bx = Math.sin(f.ang) * f.rOff * S;
      const bz = Math.cos(f.ang) * f.rOff * S;
      const baseY = L.ashTopY - 0.015 * S;
      const pts = [
        [bx, baseY, bz],
        [bx * 0.75 + f.leanX * 0.35 * S, baseY + f.h * 0.36 * S, bz * 0.75 + f.leanZ * 0.35 * S],
        [bx * 0.35 - f.leanX * 0.25 * S, baseY + f.h * 0.72 * S, bz * 0.35 - f.leanZ * 0.25 * S],
        [f.leanX * 0.6 * S, baseY + f.h * S, f.leanZ * 0.6 * S]
      ];
      const flameGeo = makeTaperedTube(
        pts,
        [f.rBase * S, f.rBase * 0.82 * S, f.rBase * 0.42 * S, 0.004 * S],
        10,
        7,
        { profile: 'round', capEnds: true }
      );
      const flameMesh = makeMesh(`brazier_soul_flame_${i + 1}`, flameGeo, matSoulFlame, false);
      flameMesh.renderOrder = 2;
      animGroup.add(flameMesh);
      flameGeo.dispose();
    }
  } else {
    const dormantGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.068 * S, 0)));
    const dormantCrystal = markNamedPart(makeMesh('brazier_dormant_crystal', dormantGeo, matSoulCore));
    dormantCrystal.position.set(0, L.ashTopY + 0.042 * S, 0);
    dormantCrystal.scale.set(0.85, 1.25, 0.85);
    dormantCrystal.rotation.set(0.22, 0.4, -0.18);
    animGroup.add(dormantCrystal);
    dormantGeo.dispose();
  }

  // 6. Standard Sockets & Physics Collider
  addSocket('interior_socket', animGroup, [0, L.ashTopY + 0.04 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('vfx_flame_origin', animGroup, [0, L.ashTopY, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_impact']
  });
  addSocket('top_stack', animGroup, [0, L.topSocketY, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_soul_brazier_body',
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
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}