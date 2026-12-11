// Asset: dungeon_healing_well | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Stylized arcane dungeon healing well with hollow carved basin, glowing spring water,
// optional flared timber canopy + hanging lantern, and hovering faceted healing crystal.

export const meta = {
  id: 'dungeon_healing_well',
  name: 'Dungeon Healing Well',
  pack: 'dungeon_pack',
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
  affordances: ['placeable_floor', 'healing_station', 'light_source', 'customizable_colorway'],
  sceneTags: ['dungeon', 'well', 'healing', 'fountain', 'arcane', 'fantasy', 'sanctuary', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the healing water surface for floating arcane VFX or blessing pickups',
    top_stack: 'Front coping rim perch for placing potions, chalices, or candles',
    slot_1: 'Front step offering point for player interaction triggers or rune decals'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'sanctuary_jade',
      options: ['sanctuary_jade', 'moonwell_azure', 'sunstone_amber']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    wellRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.78,
      min: 0.62,
      max: 0.98,
      step: 0.04
    },
    hasCanopyRoof: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasHealingCrystal: {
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
      label: 'Sanctuary Healing Well',
      values: { colorway: 'sanctuary_jade', accentColor: '', wellRadius: 0.78, hasCanopyRoof: true, hasHealingCrystal: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Open Stone Basin',
      values: { colorway: 'moonwell_azure', accentColor: '', wellRadius: 0.62, hasCanopyRoof: false, hasHealingCrystal: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Cathedral Well',
      values: { colorway: 'sunstone_amber', accentColor: '', wellRadius: 0.98, hasCanopyRoof: true, hasHealingCrystal: true, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Moonlit Arcane Well',
      values: { colorway: 'moonwell_azure', accentColor: '#00E5FF', wellRadius: 0.82, hasCanopyRoof: true, hasHealingCrystal: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Uncovered Crystal Font',
      values: { colorway: 'sunstone_amber', accentColor: '#FF9E2C', wellRadius: 0.86, hasCanopyRoof: false, hasHealingCrystal: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'dungeon_mana_brazier',
    'stone_waypoint_obelisk',
    'healing_potion_flask',
    'mossy_dungeon_pillar'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, rand, strictLayout,
    mountPivotAtLocal, makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeFlaredRoof, evalFlaredRoofY, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, inferSpatialPropRoleProfile,
    registerStyleUpdater, registerMaterialEffect, markNamedPart,
    addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['sanctuary_jade', 'moonwell_azure', 'sunstone_amber'], 'sanctuary_jade');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const wellRadius = clamp(options.wellRadius, 0.62, 0.98, 0.78);
  const hasCanopyRoof = options.hasCanopyRoof !== undefined ? Boolean(options.hasCanopyRoof) : true;
  const hasHealingCrystal = options.hasHealingCrystal !== undefined ? Boolean(options.hasHealingCrystal) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, wellRadius, hasCanopyRoof, hasHealingCrystal, nightMode, scale: scaleVal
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
    sanctuary_jade: {
      stone: '#7C848F', stoneDark: '#535B66', wood: '#7D5330', roof: '#3B6454',
      metal: '#C99B48', moss: '#4E8C46', water: '#2CE8B5', crystal: '#38F5C2'
    },
    moonwell_azure: {
      stone: '#6D7686', stoneDark: '#454D5C', wood: '#5A4334', roof: '#3A4A6B',
      metal: '#9CA8B8', moss: '#3B785A', water: '#22C8FF', crystal: '#5AE4FF'
    },
    sunstone_amber: {
      stone: '#9C8D79', stoneDark: '#6B5E4E', wood: '#8A562C', roof: '#7D4132',
      metal: '#D9A74A', moss: '#6B8A3E', water: '#FFB340', crystal: '#FFCA5C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.sanctuary_jade;
  const waterHex = resolveHex(accentColor, pal.water);
  const crystalHex = resolveHex(accentColor, pal.crystal);

  const S = scaleVal;
  const rWell = wellRadius * S;
  const wallThick = 0.145 * S;
  const rInner = rWell - wallThick;
  const rPlinth = rWell + 0.22 * S;
  const rStep = rWell + 0.11 * S;
  const plinthH = 0.11 * S;
  const stepH = 0.08 * S;
  const wallBaseY = plinthH + stepH;
  const wallH = 0.68 * S;
  const rimY = wallBaseY + wallH;
  const waterY = rimY - 0.13 * S;
  const eaveY = rimY + 1.12 * S;
  const roofW = rWell * 2.55;
  const roofD = rWell * 2.15;
  const roofPitchH = 0.56 * S;
  const roofSag = 0.14;
  const crystalY = rimY + 0.34 * S;
  const lanternY = eaveY - 0.22 * S;
  const postX = rWell - wallThick * 0.45;
  const smoothVal = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    S, rWell, wallThick, rInner, rPlinth, rStep, plinthH, stepH,
    wallBaseY, wallH, rimY, waterY, eaveY, roofW, roofD, roofPitchH,
    roofSag, crystalY, lanternY, postX, smoothVal, hasCanopyRoof, hasHealingCrystal
  });

  const matStone = makeMat('mat_well_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'stone'
  });
  const matStoneDark = makeMat('mat_well_stone_dark', 'secondary_trim', {
    color: pal.stoneDark, roughness: 0.84, metalness: 0.03, microTexture: true, microKind: 'stone'
  });
  const matWood = makeMat('mat_well_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, microTexture: true, microKind: 'wood'
  });
  const matRoof = makeMat('mat_well_roof', 'primary_surface', {
    color: pal.roof, roughness: 0.78, metalness: 0.04, microTexture: true, microKind: 'roof_tiles'
  });
  const matMetal = makeMat('mat_well_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90
  });
  const matMoss = makeMat('mat_well_moss', 'cloth_accent', {
    color: pal.moss, roughness: 0.86, metalness: 0.0
  });
  const matWater = makeMat('mat_well_water', 'emissive_core', {
    color: waterHex, roughness: 0.12, metalness: 0.10,
    emissive: waterHex, emissiveIntensity: nightMode ? 1.25 : 0.32,
    dayEmissive: waterHex, dayEmissiveIntensity: 0.32,
    nightEmissive: waterHex, nightEmissiveIntensity: 1.25,
    nightUseAccent: true
  });
  registerMaterialEffect(matWater, { pulseHz: 0.45, pulseAmpRange: [0.80, 1.15] });

  const matCrystal = makeMat('mat_well_crystal', 'emissive_core', {
    color: crystalHex, roughness: 0.10, metalness: 0.18,
    emissive: crystalHex, emissiveIntensity: nightMode ? 1.55 : 0.42,
    dayEmissive: crystalHex, dayEmissiveIntensity: 0.42,
    nightEmissive: crystalHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  registerMaterialEffect(matCrystal, { pulseHz: 0.65, pulseAmpRange: [0.85, 1.20] });

  const matGlass = makeMat('mat_well_glass', 'glass_clear', {
    color: '#D4F4FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.42, depthWrite: false
  });

  const matRuneDecal = makeCanvasDecal('mat_well_rune_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rOuter = w * 0.44;
    ctx2d.fillStyle = '#2B323C';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = crystalHex;
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter * 0.84, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = crystalHex;
    ctx2d.fillRect(cx - w * 0.07, cy - h * 0.26, w * 0.14, h * 0.52);
    ctx2d.fillRect(cx - w * 0.26, cy - h * 0.07, w * 0.52, h * 0.14);
    ctx2d.strokeStyle = '#FFF6E5';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter * 0.46, 0, Math.PI * 2);
    ctx2d.stroke();
  }, {
    width: 256, height: 256, roughness: 0.26, metalness: 0.18,
    clipCircle: true,
    dayEmissive: crystalHex, dayEmissiveIntensity: 0.24,
    nightEmissive: crystalHex, nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.sanctuary_jade;
    const wHex = rHex(applied.accentColor, p.water);
    const cHex = rHex(applied.accentColor, p.crystal);
    if (matByName.mat_well_stone) matByName.mat_well_stone.color.set(p.stone);
    if (matByName.mat_well_stone_dark) matByName.mat_well_stone_dark.color.set(p.stoneDark);
    if (matByName.mat_well_wood) matByName.mat_well_wood.color.set(p.wood);
    if (matByName.mat_well_roof) matByName.mat_well_roof.color.set(p.roof);
    if (matByName.mat_well_metal) matByName.mat_well_metal.color.set(p.metal);
    if (matByName.mat_well_moss) matByName.mat_well_moss.color.set(p.moss);
    if (matByName.mat_well_water) {
      matByName.mat_well_water.color.set(wHex);
      setDayEmissive(matByName.mat_well_water, wHex, 0.32);
      setNightEmissive(matByName.mat_well_water, wHex, 1.25);
    }
    if (matByName.mat_well_crystal) {
      matByName.mat_well_crystal.color.set(cHex);
      setDayEmissive(matByName.mat_well_crystal, cHex, 0.42);
      setNightEmissive(matByName.mat_well_crystal, cHex, 1.55);
    }
    if (matByName.mat_well_rune_decal) {
      setDayEmissive(matByName.mat_well_rune_decal, cHex, 0.24);
      setNightEmissive(matByName.mat_well_rune_decal, cHex, 1.15);
    }
  });

  // 1. Stepped Octagonal Stone Plinth (Non-overlapping stepped tiers)
  const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rPlinth, 0],
    [L.rPlinth, L.plinthH * 0.78],
    [L.rPlinth - 0.028 * S, L.plinthH],
    [0, L.plinthH]
  ], 8, null, 35));
  const plinthMesh = markNamedPart(makeMesh('well_plinth_base', plinthGeo, matStoneDark));
  plinthMesh.rotation.y = Math.PI / 8;
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const stepGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.plinthH - 0.010 * S],
    [L.rStep, L.plinthH - 0.010 * S],
    [L.rStep, L.wallBaseY - 0.018 * S],
    [L.rStep - 0.022 * S, L.wallBaseY],
    [0, L.wallBaseY]
  ], 8, null, 35));
  const stepMesh = markNamedPart(makeMesh('well_plinth_step', stepGeo, matStone));
  stepMesh.rotation.y = Math.PI / 8;
  animGroup.add(stepMesh);
  stepGeo.dispose();

  // 2. Hollow Carved Stone Well Basin (Watertight lathe cavity)
  const basinGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.wallBaseY - 0.015 * S],
    [L.rWell + 0.018 * S, L.wallBaseY - 0.015 * S],
    [L.rWell + 0.028 * S, L.wallBaseY + L.wallH * 0.14],
    [L.rWell, L.wallBaseY + L.wallH * 0.52],
    [L.rWell + 0.048 * S, L.rimY - 0.095 * S],
    [L.rWell + 0.062 * S, L.rimY - 0.030 * S],
    [L.rWell + 0.042 * S, L.rimY],
    [L.rInner + 0.018 * S, L.rimY],
    [L.rInner, L.rimY - 0.025 * S],
    [L.rInner, L.waterY - 0.14 * S],
    [0, L.waterY - 0.14 * S]
  ], 16, null, 40));
  const basinMesh = markNamedPart(makeMesh('well_basin_wall', basinGeo, matStone));
  animGroup.add(basinMesh);
  basinGeo.dispose();

  // 3. Four Diagonal Stone Buttress Pilasters & Twin Forged Metal Tension Bands
  const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    0.15 * S, L.wallH * 0.88, 0.16 * S, 0.022 * S,
    { segments: 2, smoothness: L.smoothVal, taper: 0.86 }
  ));
  for (let i = 0; i < 4; i++) {
    const ang = Math.PI * 0.25 + i * Math.PI * 0.5;
    const pil = makeMesh(`well_pilaster_${i + 1}`, pilasterGeo, matStoneDark);
    pil.position.set(
      Math.cos(ang) * (L.rWell - 0.015 * S),
      L.wallBaseY + L.wallH * 0.42,
      Math.sin(ang) * (L.rWell - 0.015 * S)
    );
    pil.rotation.y = -ang + Math.PI * 0.5;
    animGroup.add(pil);
  }
  pilasterGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.016 * S, 8, 6);
  for (const [bIdx, bY, rOff] of [[1, L.wallBaseY + L.wallH * 0.25, 0.022 * S], [2, L.wallBaseY + L.wallH * 0.72, 0.024 * S]]) {
    const pts = [];
    const rBand = L.rWell + rOff;
    for (let k = 0; k < 16; k++) {
      const a = (k / 16) * Math.PI * 2;
      pts.push([Math.cos(a) * rBand, bY, Math.sin(a) * rBand]);
    }
    const bandGeo = bakeConvexEdgeHighlight(makeTaperedTube(pts, 0.024 * S, 24, 6, {
      profile: 'strap', closed: true, aspect: 0.42, normalHint: [0, 1, 0]
    }));
    animGroup.add(makeMesh(`well_iron_band_${bIdx}`, bandGeo, matMetal));
    bandGeo.dispose();
  }
  for (let rIdx = 0; rIdx < 8; rIdx++) {
    const a = (rIdx / 8) * Math.PI * 2 + Math.PI / 8;
    const rRiv = L.rWell + 0.032 * S;
    const rv = makeMesh(`well_band_rivet_${rIdx + 1}`, rivetGeo, matMetal);
    rv.position.set(Math.cos(a) * rRiv, L.wallBaseY + L.wallH * 0.72, Math.sin(a) * rRiv);
    animGroup.add(rv);
  }
  rivetGeo.dispose();

  // 4. Front (+Z) & Back (-Z) Carved Rune Medallion Plaques + Glowing Healing Rune Decals
  const plaquePts = [];
  const rPlaque = 0.145 * S;
  for (let k = 0; k < 8; k++) {
    const a = (k / 8) * Math.PI * 2 + Math.PI / 8;
    plaquePts.push([Math.cos(a) * rPlaque, Math.sin(a) * rPlaque]);
  }
  const plaqueGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(plaquePts, 0.044 * S, 0.010 * S, {
    axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2
  }));
  const plaqueY = L.wallBaseY + L.wallH * 0.48;
  for (const [sideTag, sz, faceName] of [['front', 1, '+z'], ['back', -1, '-z']]) {
    const plaque = markNamedPart(makeMesh(`well_${sideTag}_plaque`, plaqueGeo, matStoneDark));
    plaque.position.set(0, plaqueY, sz * (L.rWell + 0.008 * S));
    animGroup.add(plaque);
    mountSurfaceDecal(`well_${sideTag}_rune_decal`, plaque, matRuneDecal, [rPlaque * 1.62, rPlaque * 1.62], {
      face: faceName,
      shape: 'circle',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }
  plaqueGeo.dispose();

  // 5. Glowing Healing Spring Water Surface & Concentric Arcane Ripple Ring
  const waterPivot = markNamedPart(mountPivotAtLocal('water_surface', animGroup, [0, L.waterY, 0], {
    role: 'water_level',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 4, spinAxis: 'y', bobAmpMeters: 0.008 * S, bobHz: 0.45 }
  }));
  const waterGeo = makeLatheProfile([
    [0, -0.02 * S],
    [L.rInner + 0.015 * S, -0.02 * S],
    [L.rInner + 0.015 * S, 0.0],
    [L.rInner * 0.65, 0.010 * S],
    [L.rInner * 0.30, 0.004 * S],
    [0, 0.014 * S]
  ], 18, null, 60);
  const waterMesh = markNamedPart(makeMesh('well_healing_water', waterGeo, matWater, false));
  waterPivot.add(waterMesh);
  waterGeo.dispose();

  const ripplePts = [];
  const rRipple = L.rInner * 0.62;
  for (let k = 0; k < 20; k++) {
    const a = (k / 20) * Math.PI * 2;
    ripplePts.push([Math.cos(a) * rRipple, 0.014 * S, Math.sin(a) * rRipple]);
  }
  const rippleGeo = makeTaperedTube(ripplePts, 0.012 * S, 24, 6, { closed: true, profile: 'round' });
  waterPivot.add(makeMesh('well_water_rune_ring', rippleGeo, matCrystal, false));
  rippleGeo.dispose();

  // 6. Asymmetric Moss Tufts & Rim Healing Chalice (Storytelling Detail)
  const mossSpecs = [
    [-L.rWell * 0.72, L.wallBaseY + 0.025 * S, L.rWell * 0.62, 0.11 * S, 1.35, 0.55, 1.05, 11],
    [L.rWell * 0.68, L.wallBaseY + 0.020 * S, -L.rWell * 0.68, 0.10 * S, 1.25, 0.50, 1.15, 23],
    [-L.rWell * 0.85, L.plinthH + 0.015 * S, -L.rWell * 0.35, 0.085 * S, 1.15, 0.48, 0.95, 37]
  ];
  for (const [mIdx, [mx, my, mz, rM, sx, sy, sz, seedM]] of mossSpecs.entries()) {
    const mossGeo = makeSmoothBlob(rM, { wSeg: 10, hSeg: 7, amp: 0.12, freq: 2.8, scaleX: sx, scaleY: sy, scaleZ: sz, seed: seedM });
    const moss = makeMesh(`well_moss_tuft_${mIdx + 1}`, mossGeo, matMoss);
    moss.position.set(mx, my, mz);
    moss.rotation.set((rand() - 0.5) * 0.08, rand() * Math.PI, (rand() - 0.5) * 0.08);
    animGroup.add(moss);
    mossGeo.dispose();
  }

  const chaliceGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.044 * S, 0],
    [0.042 * S, 0.014 * S],
    [0.016 * S, 0.024 * S],
    [0.018 * S, 0.068 * S],
    [0.056 * S, 0.095 * S],
    [0.062 * S, 0.145 * S],
    [0.050 * S, 0.145 * S],
    [0.044 * S, 0.098 * S],
    [0, 0.088 * S]
  ], 12, null, 35));
  const chalice = markNamedPart(makeMesh('well_rim_chalice', chaliceGeo, matMetal));
  chalice.position.set(-L.rWell * 0.52, L.rimY - 0.008 * S, L.rWell * 0.64);
  animGroup.add(chalice);
  chaliceGeo.dispose();

  const basinColliders = [plinthMesh, stepMesh, basinMesh];

  // 7. Optional Timber & Slate Flared Canopy Roof + Hanging Healing Lantern
  const canopyParts = [];
  if (L.hasCanopyRoof) {
    const postH = L.eaveY - L.rimY + 0.12 * S;
    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(
      0.115 * S, postH, 0.115 * S, 0.018 * S, { segments: 2, smoothness: L.smoothVal, taper: 0.94 }
    ));
    const postBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(
      0.165 * S, 0.12 * S, 0.165 * S, 0.016 * S, { segments: 2, smoothness: L.smoothVal, taper: 0.88 }
    ));

    for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
      const px = sx * L.postX;
      const pBase = makeMesh(`well_post_collar_${sideTag}`, postBaseGeo, matStoneDark);
      pBase.position.set(px, L.rimY + 0.04 * S, 0);
      animGroup.add(pBase);

      const post = markNamedPart(makeMesh(`well_canopy_post_${sideTag}`, postGeo, matWood));
      post.position.set(px, L.rimY - 0.05 * S + postH * 0.5, 0);
      animGroup.add(post);
      canopyParts.push(post);

      const brace = makeStrutBetween(
        `well_knee_brace_${sideTag}`,
        [px - sx * 0.02 * S, L.eaveY - 0.30 * S, 0],
        [px - sx * 0.28 * S, L.eaveY - 0.02 * S, 0],
        [0.032 * S, 0.032 * S],
        matWood,
        { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
      );
      canopyParts.push(brace);
    }
    postGeo.dispose();
    postBaseGeo.dispose();

    const beamGeo = bakeConvexEdgeHighlight(makeRoundedBox(
      L.postX * 2 + 0.32 * S, 0.105 * S, 0.125 * S, 0.016 * S, { segments: 2, smoothness: L.smoothVal }
    ));
    const crossBeam = markNamedPart(makeMesh('well_crossbeam', beamGeo, matWood));
    crossBeam.position.set(0, L.eaveY - 0.02 * S, 0);
    animGroup.add(crossBeam);
    canopyParts.push(crossBeam);
    beamGeo.dispose();

    const roofGeo = bakeConvexEdgeHighlight(makeFlaredRoof(
      L.roofW, L.roofPitchH, L.roofD, 0.075 * S, L.roofSag, { ridgeAxis: 'x' }
    ));
    const roofMesh = markNamedPart(makeMesh('well_canopy_roof', roofGeo, matRoof));
    roofMesh.position.set(0, L.eaveY, 0);
    animGroup.add(roofMesh);
    canopyParts.push(roofMesh);
    roofGeo.dispose();

    const ridgeY = L.eaveY + evalFlaredRoofY(0, 0, L.roofW, L.roofPitchH, L.roofD, L.roofSag, 'x') + 0.055 * S;
    const ridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(
      L.roofW + 0.08 * S, 0.085 * S, 0.095 * S, 0.016 * S, { segments: 2, smoothness: L.smoothVal }
    ));
    const ridgeMesh = makeMesh('well_roof_ridge', ridgeGeo, matWood);
    ridgeMesh.position.set(0, ridgeY, 0);
    animGroup.add(ridgeMesh);
    canopyParts.push(ridgeMesh);
    ridgeGeo.dispose();

    const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [0.042 * S, 0],
      [0.032 * S, 0.04 * S],
      [0.052 * S, 0.08 * S],
      [0.020 * S, 0.15 * S],
      [0, 0.19 * S]
    ], 10, null, 35));
    for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
      const fin = makeMesh(`well_ridge_finial_${sideTag}`, finialGeo, matMetal);
      fin.position.set(sx * (L.roofW * 0.46), ridgeY + 0.02 * S, 0);
      animGroup.add(fin);
    }
    finialGeo.dispose();

    // Hanging Healing Lantern bridged via solid metal chain strut
    makeStrutBetween(
      'well_lantern_chain',
      [0, L.eaveY - 0.04 * S, 0],
      [0, L.lanternY + 0.085 * S, 0],
      [0.012 * S, 0.012 * S],
      matMetal,
      { embed: 0.015 * S, radialSeg: 8, parent: animGroup }
    );

    const lanCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [0.092 * S, 0],
      [0.072 * S, 0.045 * S],
      [0.032 * S, 0.085 * S],
      [0, 0.095 * S]
    ], 8, null, 35));
    const lanCap = markNamedPart(makeMesh('well_lantern_cap', lanCapGeo, matMetal));
    lanCap.position.set(0, L.lanternY + 0.035 * S, 0);
    animGroup.add(lanCap);
    lanCapGeo.dispose();

    const lanBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -0.04 * S],
      [0.045 * S, -0.025 * S],
      [0.078 * S, 0],
      [0, 0]
    ], 8, null, 35));
    const lanBase = makeMesh('well_lantern_base', lanBaseGeo, matMetal);
    lanBase.position.set(0, L.lanternY - 0.095 * S, 0);
    animGroup.add(lanBase);
    lanBaseGeo.dispose();

    const lanCoreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0)));
    const lanCore = makeMesh('well_lantern_core', lanCoreGeo, matCrystal, false);
    lanCore.position.set(0, L.lanternY - 0.028 * S, 0);
    animGroup.add(lanCore);
    lanCoreGeo.dispose();

    const lanGlassGeo = makeLatheProfile([
      [0, -0.095 * S],
      [0.068 * S, -0.095 * S],
      [0.078 * S, -0.028 * S],
      [0.068 * S, 0.038 * S],
      [0, 0.038 * S]
    ], 8, null, 45);
    const lanGlass = makeMesh('well_lantern_glass', lanGlassGeo, matGlass, false);
    lanGlass.position.set(0, L.lanternY, 0);
    animGroup.add(lanGlass);
    lanGlassGeo.dispose();
  }

  // 8. Optional Hovering Faceted Healing Crystal & Orbiting Halo (core_pivot)
  if (L.hasHealingCrystal) {
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.crystalY, 0], {
      role: 'energy_core',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [-360, 360] },
      idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.032 * S, bobHz: 0.7 }
    }));

    const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.135 * S, 0)));
    crystalGeo.scale(0.72, 1.48, 0.72);
    const crystalMesh = markNamedPart(makeMesh('well_healing_crystal', crystalGeo, matCrystal, false));
    crystalMesh.userData.allowFloat = true;
    corePivot.add(crystalMesh);
    crystalGeo.dispose();

    const haloGeo = new THREE.TorusGeometry(0.21 * S, 0.012 * S, 8, 24);
    const haloMesh = markNamedPart(makeMesh('well_crystal_halo', haloGeo, matMetal, false));
    haloMesh.rotation.set(Math.PI * 0.38, 0.25, 0.18);
    haloMesh.userData.allowFloat = true;
    corePivot.add(haloMesh);
    haloGeo.dispose();

    const shardGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.042 * S, 0)));
    shardGeo.scale(0.65, 1.55, 0.65);
    for (const [sIdx, sx, sy, sz] of [[1, 0.20 * S, 0.05 * S, 0.08 * S], [2, -0.19 * S, -0.06 * S, -0.09 * S]]) {
      const shard = makeMesh(`well_crystal_shard_${sIdx}`, shardGeo, matCrystal, false);
      shard.position.set(sx, sy, sz);
      shard.rotation.set(0.22 * sIdx, 0.65 * sIdx, -0.18 * sIdx);
      shard.userData.allowFloat = true;
      corePivot.add(shard);
    }
    shardGeo.dispose();
  }

  // 9. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.waterY + 0.04 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup']
  });
  addSocket('top_stack', animGroup, [L.rWell * 0.45, L.rimY, L.rWell * 0.68], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, L.plinthH, L.rPlinth + 0.12 * S], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });

  addAutoCollider(basinColliders, {
    name: 'col_well_basin',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (canopyParts.length > 0) {
    addAutoCollider(canopyParts, {
      name: 'col_well_canopy',
      type: 'box',
      parentNode: animGroup,
      layer: 'prop'
    });
  }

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