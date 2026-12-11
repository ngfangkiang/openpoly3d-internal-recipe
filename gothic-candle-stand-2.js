// Asset: gothic_candle_stand | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
export const meta = {
  id: 'gothic_candle_stand',
  name: 'Gothic Candle Stand',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.42,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'light_source', 'night_emissive', 'customizable_colorway'],
  sceneTags: ['gothic', 'candle', 'candelabra', 'lamp', 'dungeon', 'cathedral', 'lighting'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Central spire candle flame anchor for fire VFX or ambient ember emitters',
    slot_1: 'Branch 1 candle cup anchor for flame VFX or wax prop swaps',
    slot_2: 'Branch 2 candle cup anchor for flame VFX or wax prop swaps',
    slot_3: 'Branch 3 candle cup anchor for flame VFX or wax prop swaps',
    slot_4: 'Branch 4 candle cup anchor for flame VFX or wax prop swaps'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'obsidian_iron',
      options: ['obsidian_iron', 'gilded_cathedral', 'verdigris_crypt']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    standHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.75,
      min: 1.30,
      max: 2.20,
      step: 0.05
    },
    branchCount: {
      type: 'number',
      group: 'structure',
      default: 3,
      min: 2,
      max: 4,
      step: 1
    },
    hasGothicCage: {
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Obsidian Iron Candelabra',
      values: { colorway: 'obsidian_iron', accentColor: '', standHeight: 1.75, branchCount: 3, hasGothicCage: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Crypt Twin Stand',
      values: { colorway: 'verdigris_crypt', accentColor: '', standHeight: 1.35, branchCount: 2, hasGothicCage: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Cathedral Five-Flame',
      values: { colorway: 'gilded_cathedral', accentColor: '', standHeight: 2.15, branchCount: 4, hasGothicCage: true, nightMode: false, scale: 1.2 }
    },
    night_or_state: {
      label: 'Spectral Crypt Vigil',
      values: { colorway: 'obsidian_iron', accentColor: '#00E5FF', standHeight: 1.80, branchCount: 3, hasGothicCage: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Gilded Twin Altar Stand',
      values: { colorway: 'gilded_cathedral', accentColor: '#FF3B6B', standHeight: 1.60, branchCount: 2, hasGothicCage: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'gothic_wall_sconce',
    'wrought_iron_chandelier',
    'cathedral_stone_altar',
    'wax_candle_cluster'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween, makeRoundedBox, makeLatheProfile,
    makeTaperedTube, makeBeveledExtrude, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['obsidian_iron', 'gilded_cathedral', 'verdigris_crypt'], 'obsidian_iron');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const standHeight = clamp(options.standHeight, 1.30, 2.20, 1.75);
  const branchCount = clampInt(options.branchCount, 2, 4, 3);
  const hasGothicCage = options.hasGothicCage !== undefined ? Boolean(options.hasGothicCage) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, standHeight, branchCount, hasGothicCage, nightMode, scale: scaleVal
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
    obsidian_iron:    { iron: '#363C46', brass: '#D4A24C', stone: '#5F6774', wax: '#F5EBD6', flame: '#FF9E2C' },
    gilded_cathedral: { iron: '#4B4138', brass: '#E8BC58', stone: '#7C756D', wax: '#FFF6E5', flame: '#FFB347' },
    verdigris_crypt:  { iron: '#354946', brass: '#98A89A', stone: '#53605D', wax: '#DDE6DC', flame: '#3CE6C8' }
  };
  const pal = PALETTES[colorway] || PALETTES.obsidian_iron;
  const flameHex = resolveHex(accentColor, pal.flame);

  const S = scaleVal;
  const totalH = standHeight * S;
  const plinthH = 0.16 * S;
  const collarH = 0.085 * S;
  const rPlinth = 0.24 * S;
  const rShaft = 0.044 * S;
  const crownY = totalH - 0.34 * S;
  const knopY = plinthH + (crownY - plinthH) * 0.48;
  const branchRootY = crownY - 0.14 * S;
  const branchCupY = crownY - 0.055 * S;
  const branchSpread = (branchCount === 2 ? 0.30 : 0.27) * S;
  const centerCandleH = 0.24 * S;
  const rCenterCandle = 0.044 * S;
  const branchCandleH = 0.165 * S;
  const rBranchCandle = 0.032 * S;
  const rBoss = 0.056 * S;

  const L = strictLayout({
    S, totalH, plinthH, collarH, rPlinth, rShaft, crownY, knopY,
    branchRootY, branchCupY, branchSpread,
    centerCandleH, rCenterCandle, branchCandleH, rBranchCandle, rBoss,
    branchCount, hasGothicCage
  });

  const matIron = makeMat('mat_gothic_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.56,
    hdrMetalness: 0.88,
    microTexture: true,
    microKind: 'metal',
    weathering: roleProfile.weatheringPreset
  });
  const matBrass = makeMat('mat_gothic_brass', 'secondary_trim', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matStone = makeMat('mat_gothic_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset
  });
  const matWax = makeMat('mat_candle_wax', 'primary_surface', {
    color: pal.wax,
    roughness: 0.48,
    metalness: 0.02,
    aoMode: 'warm'
  });
  const matWick = makeMat('mat_candle_wick', 'secondary_trim', {
    color: '#24262B',
    roughness: 0.90,
    metalness: 0.0
  });
  const matFlame = makeMat('mat_flame_core', 'emissive_core', {
    color: flameHex,
    roughness: 0.14,
    metalness: 0.05,
    emissive: flameHex,
    emissiveIntensity: nightMode ? 1.85 : 0.48,
    dayEmissive: flameHex,
    dayEmissiveIntensity: 0.48,
    nightEmissive: flameHex,
    nightEmissiveIntensity: 1.85,
    nightUseAccent: true
  });
  const matHalo = makeMat('mat_flame_halo', 'glass_clear', {
    color: flameHex,
    roughness: 0.10,
    metalness: 0.04,
    transparent: true,
    opacity: nightMode ? 0.34 : 0.16,
    depthWrite: false,
    side: THREE.FrontSide,
    renderOrder: 6,
    emissive: flameHex,
    emissiveIntensity: nightMode ? 1.20 : 0.22,
    dayEmissive: flameHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: flameHex,
    nightEmissiveIntensity: 1.20,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.obsidian_iron;
    const fHex = rHex(applied.accentColor, p.flame);
    if (matByName.mat_gothic_iron) matByName.mat_gothic_iron.color.set(p.iron);
    if (matByName.mat_gothic_brass) matByName.mat_gothic_brass.color.set(p.brass);
    if (matByName.mat_gothic_stone) matByName.mat_gothic_stone.color.set(p.stone);
    if (matByName.mat_candle_wax) matByName.mat_candle_wax.color.set(p.wax);
    if (matByName.mat_flame_core) {
      matByName.mat_flame_core.color.set(fHex);
      setDayEmissive(matByName.mat_flame_core, fHex, 0.48);
      setNightEmissive(matByName.mat_flame_core, fHex, 1.85);
    }
    if (matByName.mat_flame_halo) {
      matByName.mat_flame_halo.color.set(fHex);
      matByName.mat_flame_halo.opacity = applied.nightMode ? 0.34 : 0.16;
      setDayEmissive(matByName.mat_flame_halo, fHex, 0.22);
      setNightEmissive(matByName.mat_flame_halo, fHex, 1.20);
    }
  });

  const baseColliderNodes = [];
  const crownColliderNodes = [];

  // 1. Stepped Octagonal Gothic Stone Plinth & Forged Collar
  const plinthGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, 0],
    [L.rPlinth, 0],
    [L.rPlinth, L.plinthH * 0.28],
    [L.rPlinth * 0.88, L.plinthH * 0.42],
    [L.rPlinth * 0.82, L.plinthH * 0.72],
    [L.rPlinth * 0.68, L.plinthH],
    [0, L.plinthH]
  ], 8)));
  const plinthMesh = markNamedPart(makeMesh('stand_stone_plinth', plinthGeo, matStone));
  plinthMesh.rotation.y = Math.PI / 8;
  animGroup.add(plinthMesh);
  baseColliderNodes.push(plinthMesh);
  plinthGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.plinthH - 0.012 * S],
    [L.rPlinth * 0.62, L.plinthH - 0.012 * S],
    [L.rPlinth * 0.58, L.plinthH + L.collarH * 0.42],
    [L.rPlinth * 0.40, L.plinthH + L.collarH],
    [0, L.plinthH + L.collarH]
  ], 12));
  const collarMesh = markNamedPart(makeMesh('stand_base_collar', collarGeo, matIron));
  animGroup.add(collarMesh);
  baseColliderNodes.push(collarMesh);
  collarGeo.dispose();

  // 2. Three Heavy Gothic Tripod Scroll Feet
  const pawGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.048 * S, 0.115 * S, 0.014 * S, 2, 2.3));
  for (let i = 0; i < 3; i++) {
    const ang = -Math.PI / 2 + (i * Math.PI * 2) / 3;
    const ca = Math.cos(ang);
    const sa = Math.sin(ang);
    const scrollPts = [
      [ca * (L.rShaft * 0.75), L.plinthH + L.collarH + 0.16 * S, sa * (L.rShaft * 0.75)],
      [ca * (L.rPlinth * 0.72), L.plinthH + 0.14 * S, sa * (L.rPlinth * 0.72)],
      [ca * (L.rPlinth * 1.12), L.plinthH * 0.78, sa * (L.rPlinth * 1.12)],
      [ca * (L.rPlinth * 1.24), 0.036 * S, sa * (L.rPlinth * 1.24)]
    ];
    const scrollGeo = bakeConvexEdgeHighlight(makeTaperedTube(
      scrollPts,
      [0.022 * S, 0.028 * S, 0.026 * S, 0.022 * S],
      12, 8, { profile: 'rect', aspect: 1.25, normalHint: [0, 1, 0] }
    ));
    const scrollMesh = markNamedPart(makeMesh(`stand_tripod_scroll_${i + 1}`, scrollGeo, matIron));
    animGroup.add(scrollMesh);
    baseColliderNodes.push(scrollMesh);
    scrollGeo.dispose();

    const pawMesh = makeMesh(`stand_tripod_paw_${i + 1}`, pawGeo, matBrass);
    pawMesh.position.set(ca * (L.rPlinth * 1.26), 0.024 * S, sa * (L.rPlinth * 1.26));
    pawMesh.rotation.y = Math.atan2(ca, sa);
    animGroup.add(pawMesh);
    baseColliderNodes.push(pawMesh);
  }
  pawGeo.dispose();

  // Front Plinth Medallion Boss & Gothic Rose Decal
  const bossPts = [];
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    bossPts.push([Math.cos(a) * L.rBoss, Math.sin(a) * L.rBoss]);
  }
  const bossGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bossPts, 0.022 * S, 0.005 * S, {
    axis: 'z', bevelSegments: 2
  }));
  const bossMesh = markNamedPart(makeMesh('stand_front_medallion', bossGeo, matBrass));
  bossMesh.position.set(0, L.plinthH * 0.56, L.rPlinth * 0.84);
  animGroup.add(bossMesh);
  bossGeo.dispose();

  const matCrestDecal = makeCanvasDecal('mat_gothic_rose_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rOuter = w * 0.44;
    ctx2d.fillStyle = '#2B2F38';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 8;
    ctx2d.stroke();
    ctx2d.lineWidth = 5;
    for (let k = 0; k < 8; k++) {
      const a = (k * Math.PI) / 4;
      ctx2d.beginPath();
      ctx2d.moveTo(cx, cy);
      ctx2d.lineTo(cx + Math.cos(a) * (rOuter - 12), cy + Math.sin(a) * (rOuter - 12));
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#F2C96B';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter * 0.24, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.30, metalness: 0.35 });

  mountSurfaceDecal('stand_rose_crest', bossMesh, matCrestDecal, [L.rBoss * 1.65, L.rBoss * 1.65], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 3. Turned Gothic Baluster Central Shaft & Brass Knop Rings
  const shaftY0 = L.plinthH + L.collarH - 0.015 * S;
  const shaftGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, shaftY0],
    [L.rShaft * 1.55, shaftY0],
    [L.rShaft * 1.15, shaftY0 + 0.08 * S],
    [L.rShaft * 0.88, L.knopY - 0.14 * S],
    [L.rShaft * 1.30, L.knopY - 0.065 * S],
    [L.rShaft * 1.88, L.knopY],
    [L.rShaft * 1.30, L.knopY + 0.065 * S],
    [L.rShaft * 0.82, L.knopY + 0.15 * S],
    [L.rShaft * 0.78, L.branchRootY - 0.06 * S],
    [L.rShaft * 1.48, L.branchRootY],
    [L.rShaft * 1.24, L.crownY - 0.05 * S],
    [L.rShaft * 1.65, L.crownY],
    [0, L.crownY]
  ], 14));
  const shaftMesh = markNamedPart(makeMesh('stand_baluster_shaft', shaftGeo, matIron));
  animGroup.add(shaftMesh);
  shaftGeo.dispose();

  for (const [idx, ry, rr] of [[1, L.knopY - 0.062 * S, L.rShaft * 1.44], [2, L.knopY + 0.062 * S, L.rShaft * 1.44], [3, L.branchRootY, L.rShaft * 1.62]]) {
    const ringGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, ry - 0.016 * S],
      [rr, ry - 0.016 * S],
      [rr + 0.012 * S, ry],
      [rr, ry + 0.016 * S],
      [0, ry + 0.016 * S]
    ], 14));
    const ringMesh = makeMesh(`stand_brass_ring_${idx}`, ringGeo, matBrass);
    animGroup.add(ringMesh);
    ringGeo.dispose();
  }

  // Studded Brass Rivets on Plinth Collar & Central Knop
  const rivetGeo = new THREE.SphereGeometry(0.010 * S, 6, 5);
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    const rCollar = makeMesh(`stand_collar_rivet_${i + 1}`, rivetGeo, matBrass);
    rCollar.position.set(Math.cos(a) * (L.rPlinth * 0.56), L.plinthH + L.collarH * 0.44, Math.sin(a) * (L.rPlinth * 0.56));
    animGroup.add(rCollar);

    const rKnop = makeMesh(`stand_knop_rivet_${i + 1}`, rivetGeo, matBrass);
    rKnop.position.set(Math.cos(a + Math.PI / 6) * (L.rShaft * 1.88), L.knopY, Math.sin(a + Math.PI / 6) * (L.rShaft * 1.88));
    animGroup.add(rKnop);
  }
  rivetGeo.dispose();

  // Shared Candle + Drip Pan + Flame Builder
  const addCandleAssembly = (tag, cx, cy, cz, candleH, rCandle, rPan, isCenter) => {
    const panGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, cy - 0.022 * S],
      [rPan * 0.42, cy - 0.022 * S],
      [rPan * 0.88, cy - 0.004 * S],
      [rPan, cy + 0.022 * S],
      [rPan * 0.88, cy + 0.028 * S],
      [rPan * 0.65, cy + 0.006 * S],
      [0, cy + 0.006 * S]
    ], 12));
    const panMesh = markNamedPart(makeMesh(`stand_pan_${tag}`, panGeo, matIron));
    panMesh.position.set(cx, 0, cz);
    animGroup.add(panMesh);
    crownColliderNodes.push(panMesh);
    panGeo.dispose();

    const rimGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(rPan * 0.94, 0.007 * S, 6, 14));
    const rimMesh = makeMesh(`stand_pan_rim_${tag}`, rimGeo, matBrass);
    rimMesh.rotation.x = Math.PI / 2;
    rimMesh.position.set(cx, cy + 0.024 * S, cz);
    animGroup.add(rimMesh);
    rimGeo.dispose();

    const cBaseY = cy + 0.002 * S;
    const cTopY = cBaseY + candleH;
    const waxGeo = makeLatheProfile([
      [0, cBaseY],
      [rCandle * 1.05, cBaseY],
      [rCandle, cBaseY + candleH * 0.35],
      [rCandle * 0.96, cBaseY + candleH * 0.78],
      [rCandle * 1.02, cTopY - 0.012 * S],
      [rCandle * 0.82, cTopY],
      [rCandle * 0.35, cTopY - 0.014 * S],
      [0, cTopY - 0.014 * S]
    ], 12);
    const waxMesh = markNamedPart(makeMesh(`stand_candle_${tag}`, waxGeo, matWax));
    waxMesh.position.set(cx, 0, cz);
    waxMesh.rotation.z = (rand() - 0.5) * 0.04;
    animGroup.add(waxMesh);
    crownColliderNodes.push(waxMesh);
    waxGeo.dispose();

    const dripCount = isCenter ? 2 : 1;
    for (let d = 0; d < dripCount; d++) {
      const da = rand() * Math.PI * 2;
      const dropLen = candleH * (0.38 + rand() * 0.32);
      const dripGeo = makeTaperedTube([
        [cx + Math.cos(da) * (rCandle * 0.92), cTopY - 0.010 * S, cz + Math.sin(da) * (rCandle * 0.92)],
        [cx + Math.cos(da) * (rCandle * 1.05), cTopY - dropLen * 0.45, cz + Math.sin(da) * (rCandle * 1.05)],
        [cx + Math.cos(da) * (rCandle * 1.02), cTopY - dropLen, cz + Math.sin(da) * (rCandle * 1.02)]
      ], [0.009 * S, 0.007 * S, 0.010 * S], 6, 5);
      const dripMesh = makeMesh(`stand_wax_drip_${tag}_${d + 1}`, dripGeo, matWax);
      animGroup.add(dripMesh);
      dripGeo.dispose();
    }

    const wickY0 = cTopY - 0.016 * S;
    const wickH = 0.026 * S;
    const wickGeo = makeTaperedTube([
      [cx, wickY0, cz],
      [cx + 0.002 * S, wickY0 + wickH, cz]
    ], [0.0038 * S, 0.0026 * S], 4, 5);
    const wickMesh = makeMesh(`stand_wick_${tag}`, wickGeo, matWick, false);
    animGroup.add(wickMesh);
    wickGeo.dispose();

    const fY0 = wickY0 + wickH - 0.006 * S;
    const fH = (isCenter ? 0.095 : 0.075) * S;
    const rFlame = (isCenter ? 0.024 : 0.019) * S;
    const flameGeo = makeLatheProfile([
      [0, fY0],
      [rFlame * 0.72, fY0 + fH * 0.16],
      [rFlame, fY0 + fH * 0.36],
      [rFlame * 0.62, fY0 + fH * 0.68],
      [rFlame * 0.16, fY0 + fH * 0.92],
      [0, fY0 + fH]
    ], 10);
    const flameMesh = markNamedPart(makeMesh(`stand_flame_${tag}`, flameGeo, matFlame, false));
    flameMesh.position.set(cx, 0, cz);
    animGroup.add(flameMesh);
    crownColliderNodes.push(flameMesh);

    const haloMesh = makeMesh(`stand_flame_halo_${tag}`, flameGeo, matHalo, false);
    haloMesh.position.set(cx, fY0 * (1 - 1.42) - 0.012 * S, cz);
    haloMesh.scale.set(1.52, 1.42, 1.52);
    animGroup.add(haloMesh);
    flameGeo.dispose();

    return fY0 + fH * 0.55;
  };

  // 4. Central Spire Candle
  const centerFlameY = addCandleAssembly(
    'center', 0, L.crownY, 0, L.centerCandleH, L.rCenterCandle, 0.088 * S, true
  );

  // 5. Curved Gothic Branch Arms & Candles
  const branchAngles = [];
  if (L.branchCount === 2) {
    branchAngles.push(0, Math.PI);
  } else if (L.branchCount === 3) {
    branchAngles.push(Math.PI / 6, (5 * Math.PI) / 6, -Math.PI / 2);
  } else {
    for (let i = 0; i < L.branchCount; i++) {
      branchAngles.push(Math.PI / 4 + (i * Math.PI * 2) / L.branchCount);
    }
  }

  const branchSocketCoords = [];
  for (let i = 0; i < branchAngles.length; i++) {
    const a = branchAngles[i];
    const ca = Math.cos(a);
    const sa = Math.sin(a);
    const tipX = ca * L.branchSpread;
    const tipZ = sa * L.branchSpread;

    const armGeo = bakeConvexEdgeHighlight(makeTaperedTube([
      [ca * (L.rShaft * 0.72), L.branchRootY, sa * (L.rShaft * 0.72)],
      [ca * (L.branchSpread * 0.42), L.branchRootY - 0.095 * S, sa * (L.branchSpread * 0.42)],
      [ca * (L.branchSpread * 0.86), L.branchRootY - 0.055 * S, sa * (L.branchSpread * 0.86)],
      [tipX, L.branchCupY - 0.014 * S, tipZ]
    ], [0.019 * S, 0.016 * S, 0.014 * S, 0.016 * S], 14, 8, {
      profile: 'rect', aspect: 1.25, normalHint: [0, 1, 0]
    }));
    const armMesh = markNamedPart(makeMesh(`stand_branch_arm_${i + 1}`, armGeo, matIron));
    animGroup.add(armMesh);
    crownColliderNodes.push(armMesh);
    armGeo.dispose();

    const braceGeo = bakeConvexEdgeHighlight(makeTaperedTube([
      [ca * (L.rShaft * 0.72), L.branchRootY - 0.14 * S, sa * (L.rShaft * 0.72)],
      [ca * (L.branchSpread * 0.46), L.branchRootY - 0.16 * S, sa * (L.branchSpread * 0.46)],
      [ca * (L.branchSpread * 0.68), L.branchRootY - 0.075 * S, sa * (L.branchSpread * 0.68)]
    ], [0.012 * S, 0.010 * S, 0.010 * S], 10, 6));
    const braceMesh = makeMesh(`stand_branch_scroll_${i + 1}`, braceGeo, matBrass);
    animGroup.add(braceMesh);
    braceGeo.dispose();

    const fY = addCandleAssembly(
      `branch_${i + 1}`, tipX, L.branchCupY, tipZ, L.branchCandleH, L.rBranchCandle, 0.068 * S, false
    );
    branchSocketCoords.push([tipX, fY, tipZ]);
  }

  // 6. Optional Ornate Gothic Filigree Cage & Hanging Pendants (Structure Knob)
  if (L.hasGothicCage) {
    const cageBotY = L.knopY + 0.14 * S;
    const cageTopY = L.branchRootY - 0.02 * S;
    const cageMidY = (cageBotY + cageTopY) * 0.52;
    const rCage = L.rShaft * 2.55;
    const finialGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0)));

    for (let i = 0; i < 4; i++) {
      const a = Math.PI / 4 + (i * Math.PI) / 2;
      const ca = Math.cos(a);
      const sa = Math.sin(a);
      const ribGeo = bakeConvexEdgeHighlight(makeTaperedTube([
        [ca * (L.rShaft * 0.76), cageBotY, sa * (L.rShaft * 0.76)],
        [ca * rCage, cageBotY + (cageTopY - cageBotY) * 0.34, sa * rCage],
        [ca * (rCage * 0.94), cageMidY + (cageTopY - cageMidY) * 0.45, sa * (rCage * 0.94)],
        [ca * (L.rShaft * 0.85), cageTopY, sa * (L.rShaft * 0.85)]
      ], [0.011 * S, 0.012 * S, 0.011 * S, 0.010 * S], 12, 6));
      const ribMesh = markNamedPart(makeMesh(`stand_gothic_rib_${i + 1}`, ribGeo, matIron));
      animGroup.add(ribMesh);
      ribGeo.dispose();

      const finialMesh = makeMesh(`stand_rib_finial_${i + 1}`, finialGeo, matBrass);
      finialMesh.position.set(ca * (rCage * 1.02), cageMidY, sa * (rCage * 1.02));
      animGroup.add(finialMesh);
    }

    for (let i = 0; i < branchAngles.length; i++) {
      const a = branchAngles[i];
      const px = Math.cos(a) * (L.branchSpread * 0.78);
      const pz = Math.sin(a) * (L.branchSpread * 0.78);
      const topY = L.branchRootY - 0.062 * S;
      const botY = topY - 0.095 * S;
      const chain = makeStrutBetween(`stand_pendant_chain_${i + 1}`, [px, topY, pz], [px, botY, pz], 0.0055 * S, matBrass, {
        embed: 0.012 * S, radialSeg: 6, parent: animGroup
      });
      crownColliderNodes.push(chain);

      const dropMesh = makeMesh(`stand_pendant_drop_${i + 1}`, finialGeo, matBrass);
      dropMesh.position.set(px, botY - 0.010 * S, pz);
      dropMesh.scale.set(0.85, 1.45, 0.85);
      animGroup.add(dropMesh);
    }
    finialGeo.dispose();
  }

  // 7. Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0, centerFlameY, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_trail']
  });
  for (let i = 0; i < branchSocketCoords.length; i++) {
    addSocket(`slot_${i + 1}`, animGroup, branchSocketCoords[i], [0, 0, 0], {
      accepts: ['vfx_status', 'pickup']
    });
  }

  addAutoCollider(baseColliderNodes, {
    name: 'col_stand_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(shaftMesh, {
    name: 'col_stand_shaft',
    type: 'capsule',
    axis: 'y',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(crownColliderNodes, {
    name: 'col_stand_crown',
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