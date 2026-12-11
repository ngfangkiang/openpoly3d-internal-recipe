// Asset: arena_damage_shrine | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Sculpted octagonal arena buff shrine with floating damage crystal, forged obelisk pillars, and orbiting rune halo.

export const meta = {
  id: 'arena_damage_shrine',
  name: 'Arena Damage Shrine',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.98,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'buff_shrine', 'gameplay_trigger', 'emissive_beacon', 'customizable_colorway'],
  sceneTags: ['arena', 'shrine', 'damage', 'buff', 'altar', 'trigger', 'fantasy', 'pvp', 'crystal'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    vfx_origin: 'Center of the floating damage crystal core for aura, pulse, or buff activation VFX',
    top_stack: 'Upper altar basin focal point for orb, relic, or buff icon attachments',
    front_entry: 'Front step activation trigger pad facing +Z'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'crimson_fury',
      options: ['crimson_fury', 'obsidian_ember', 'arcane_cobalt']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    shrineHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.10,
      min: 1.65,
      max: 2.55,
      step: 0.1
    },
    pillarCount: {
      type: 'integer',
      group: 'structure',
      default: 4,
      min: 2,
      max: 4,
      step: 1
    },
    hasRuneHalo: {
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
      label: 'Crimson Fury Shrine',
      values: { colorway: 'crimson_fury', accentColor: '', shrineHeight: 2.10, pillarCount: 4, hasRuneHalo: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Dual-Pillar Altar',
      values: { colorway: 'obsidian_ember', accentColor: '', shrineHeight: 1.65, pillarCount: 2, hasRuneHalo: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Champion Monolith',
      values: { colorway: 'crimson_fury', accentColor: '#FF4500', shrineHeight: 2.55, pillarCount: 4, hasRuneHalo: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Overcharged Arcane Beacon',
      values: { colorway: 'arcane_cobalt', accentColor: '#00E5FF', shrineHeight: 2.15, pillarCount: 4, hasRuneHalo: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Tri-Obelisk Ember Shrine',
      values: { colorway: 'obsidian_ember', accentColor: '#FF9E2C', shrineHeight: 1.90, pillarCount: 3, hasRuneHalo: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'arena_speed_shrine',
    'arena_healing_fountain',
    'arena_spike_trap',
    'arena_champion_banner'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeSubdividedSheet, makeDiamondBlade, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['crimson_fury', 'obsidian_ember', 'arcane_cobalt'], 'crimson_fury');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const shrineHeight = clamp(options.shrineHeight, 1.65, 2.55, 2.10);
  const pillarCount = clampInt(options.pillarCount, 2, 4, 4);
  const hasRuneHalo = options.hasRuneHalo !== undefined ? Boolean(options.hasRuneHalo) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, shrineHeight, pillarCount, hasRuneHalo, nightMode, scale: scaleVal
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
    crimson_fury:   { stone: '#58606E', stoneDark: '#363C47', iron: '#2B313B', brass: '#D4A24C', cloth: '#B8293D', core: '#FF3B4E', glass: '#FF7A88' },
    obsidian_ember: { stone: '#444954', stoneDark: '#282C34', iron: '#23262E', brass: '#C98A3E', cloth: '#8C3B24', core: '#FF8A2B', glass: '#FFB66E' },
    arcane_cobalt:  { stone: '#546175', stoneDark: '#323B4B', iron: '#2A3342', brass: '#C5B06B', cloth: '#2B5EA8', core: '#00E5FF', glass: '#7CEEFF' }
  };
  const pal = PALETTES[colorway] || PALETTES.crimson_fury;
  const coreHex = resolveHex(accentColor, pal.core);

  const S = scaleVal;
  const totalH = shrineHeight * S;
  const rDais1 = 0.86 * S;
  const rDais2 = 0.64 * S;
  const dais1H = 0.14 * S;
  const dais2H = 0.11 * S;
  const daisTopY = dais1H + dais2H;
  const shaftH = totalH * 0.44;
  const altarTopY = daisTopY + shaftH;
  const rBowl = 0.34 * S;
  const bowlH = 0.13 * S;
  const coreH = totalH * 0.28;
  const rCore = 0.125 * S;
  const coreY = altarTopY + bowlH + coreH * 0.62;
  const rHalo = 0.34 * S;
  const pillarH = daisTopY + shaftH * 0.72;
  const rPillarRing = rDais1 * 0.81;

  const L = strictLayout({
    S, totalH, rDais1, rDais2, dais1H, dais2H, daisTopY,
    shaftH, altarTopY, rBowl, bowlH, coreH, rCore, coreY,
    rHalo, pillarH, rPillarRing, pillarCount, hasRuneHalo
  });

  const smoothVal = roleProfile.smoothness || 2.35;
  const bevSeg = roleProfile.bevelSegments || 2;
  const weatherMode = roleProfile.weatheringPreset || 'subtle';

  const matStone = makeMat('mat_shrine_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.03,
    microTexture: true, microKind: 'stone', weathering: weatherMode
  });
  const matStoneDark = makeMat('mat_shrine_stone_dark', 'primary_surface', {
    color: pal.stoneDark, roughness: 0.82, metalness: 0.05,
    microTexture: true, microKind: 'stone', weathering: weatherMode
  });
  const matIron = makeMat('mat_shrine_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_shrine_brass', 'secondary_trim', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matCloth = makeMat('mat_shrine_cloth', 'cloth_accent', {
    color: pal.cloth, roughness: 0.72, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matCore = makeMat('mat_shrine_core', 'emissive_core', {
    color: coreHex, roughness: 0.10, metalness: 0.18,
    emissive: coreHex, emissiveIntensity: nightMode ? 1.55 : 0.42,
    dayEmissive: coreHex, dayEmissiveIntensity: 0.42,
    nightEmissive: coreHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matRune = makeMat('mat_shrine_rune', 'emissive_core', {
    color: coreHex, roughness: 0.16, metalness: 0.12,
    emissive: coreHex, emissiveIntensity: nightMode ? 1.25 : 0.26,
    dayEmissive: coreHex, dayEmissiveIntensity: 0.26,
    nightEmissive: coreHex, nightEmissiveIntensity: 1.25,
    nightUseAccent: true
  });
  const matGlass = makeMat('mat_shrine_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.08, metalness: 0.12,
    transparent: true, opacity: 0.32, depthWrite: false, side: THREE.FrontSide
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.crimson_fury;
    const cHex = rHex(applied.accentColor, p.core);
    if (matByName.mat_shrine_stone) matByName.mat_shrine_stone.color.set(p.stone);
    if (matByName.mat_shrine_stone_dark) matByName.mat_shrine_stone_dark.color.set(p.stoneDark);
    if (matByName.mat_shrine_iron) matByName.mat_shrine_iron.color.set(p.iron);
    if (matByName.mat_shrine_brass) matByName.mat_shrine_brass.color.set(p.brass);
    if (matByName.mat_shrine_cloth) matByName.mat_shrine_cloth.color.set(p.cloth);
    if (matByName.mat_shrine_glass) matByName.mat_shrine_glass.color.set(p.glass);
    if (matByName.mat_shrine_core) {
      matByName.mat_shrine_core.color.set(cHex);
      setDayEmissive(matByName.mat_shrine_core, cHex, 0.42);
      setNightEmissive(matByName.mat_shrine_core, cHex, 1.55);
    }
    if (matByName.mat_shrine_rune) {
      matByName.mat_shrine_rune.color.set(cHex);
      setDayEmissive(matByName.mat_shrine_rune, cHex, 0.26);
      setNightEmissive(matByName.mat_shrine_rune, cHex, 1.25);
    }
  });

  const makeOctagonPts = (radius) => {
    const pts = [];
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
      pts.push([Math.cos(a) * radius, Math.sin(a) * radius]);
    }
    return pts;
  };

  // --- Primary Massing: Stepped Octagonal Arena Dais ---
  const dais1Geo = bakeConvexEdgeHighlight(makeFaceted(makeBeveledExtrude(
    makeOctagonPts(L.rDais1), L.dais1H, 0.018 * S, { axis: 'y', cornerRadius: 0.03 * S, bevelSegments: 1 }
  )));
  const dais1Mesh = markNamedPart(makeMesh('shrine_dais_lower', dais1Geo, matStoneDark));
  dais1Mesh.position.set(0, L.dais1H * 0.5, 0);
  animGroup.add(dais1Mesh);
  dais1Geo.dispose();

  const dais2Geo = bakeConvexEdgeHighlight(makeFaceted(makeBeveledExtrude(
    makeOctagonPts(L.rDais2), L.dais2H + 0.014 * S, 0.016 * S, { axis: 'y', cornerRadius: 0.025 * S, bevelSegments: 1 }
  )));
  const dais2Mesh = markNamedPart(makeMesh('shrine_dais_upper', dais2Geo, matStone));
  dais2Mesh.position.set(0, L.dais1H + L.dais2H * 0.5 - 0.007 * S, 0);
  animGroup.add(dais2Mesh);
  dais2Geo.dispose();

  // Front +Z approach steps (non-overlapping Z depths)
  const step1Geo = bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, L.dais1H * 0.72, 0.22 * S, 0.014 * S, bevSeg, smoothVal));
  const step1 = markNamedPart(makeMesh('shrine_front_step_lower', step1Geo, matStone));
  step1.position.set(0, L.dais1H * 0.36, L.rDais1 * 0.92 + 0.08 * S);
  animGroup.add(step1);
  step1Geo.dispose();

  const step2Geo = bakeConvexEdgeHighlight(makeRoundedBox(0.44 * S, L.dais2H * 0.88, 0.16 * S, 0.012 * S, bevSeg, smoothVal));
  const step2 = makeMesh('shrine_front_step_upper', step2Geo, matStoneDark);
  step2.position.set(0, L.dais1H + L.dais2H * 0.44 - 0.008 * S, L.rDais2 * 0.92 + 0.06 * S);
  animGroup.add(step2);
  step2Geo.dispose();

  // Dais perimeter brass corner rivets & stone curb lugs
  const rivetGeo = new THREE.SphereGeometry(0.018 * S, 8, 6);
  const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, L.dais1H * 0.65, 0.065 * S, 0.01 * S, 1, 2.8));
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
    const lx = Math.cos(a) * (L.rDais1 * 0.95);
    const lz = Math.sin(a) * (L.rDais1 * 0.95);
    const lug = makeMesh(`shrine_dais_lug_${i + 1}`, lugGeo, matIron);
    lug.position.set(lx, L.dais1H * 0.42, lz);
    lug.rotation.y = -a + Math.PI / 2;
    animGroup.add(lug);

    const rv = makeMesh(`shrine_dais_rivet_${i + 1}`, rivetGeo, matBrass);
    rv.position.set(Math.cos(a) * (L.rDais2 * 0.94), L.daisTopY + 0.006 * S, Math.sin(a) * (L.rDais2 * 0.94));
    animGroup.add(rv);
  }
  lugGeo.dispose();

  // --- Central Sculpted Altar Pedestal & Focus Basin ---
  const shaftProfile = [
    [0, 0],
    [0.34 * S, 0],
    [0.35 * S, 0.06 * S],
    [0.28 * S, 0.14 * S],
    [0.21 * S, L.shaftH * 0.46],
    [0.23 * S, L.shaftH * 0.72],
    [0.31 * S, L.shaftH * 0.90],
    [0.33 * S, L.shaftH],
    [0, L.shaftH]
  ];
  const shaftGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile(shaftProfile, 8)));
  const shaftMesh = markNamedPart(makeMesh('shrine_pedestal_shaft', shaftGeo, matStone));
  shaftMesh.position.set(0, L.daisTopY - 0.014 * S, 0);
  animGroup.add(shaftMesh);
  shaftGeo.dispose();

  // Forged iron vertical ribs clasping the pedestal shaft
  const ribPts = [
    [0.31 * S, L.daisTopY + 0.02 * S, 0],
    [0.23 * S, L.daisTopY + L.shaftH * 0.45, 0],
    [0.30 * S, L.altarTopY - 0.02 * S, 0]
  ];
  const ribGeo = makeTaperedTube(ribPts, [0.028 * S, 0.022 * S, 0.032 * S], 10, 6, { profile: 'd_trim', normalHint: [1, 0, 0] });
  for (let i = 0; i < 4; i++) {
    const rib = makeMesh(`shrine_shaft_rib_${i + 1}`, ribGeo, matIron);
    rib.rotation.y = (i / 4) * Math.PI * 2 + Math.PI / 4;
    animGroup.add(rib);
  }
  ribGeo.dispose();

  // Upper altar focus bowl + brass rim collar + glowing rune focus dish
  const bowlProfile = [
    [0, 0],
    [0.29 * S, 0],
    [L.rBowl, L.bowlH * 0.55],
    [L.rBowl * 1.04, L.bowlH],
    [L.rBowl * 0.86, L.bowlH],
    [L.rBowl * 0.78, L.bowlH * 0.45],
    [0, L.bowlH * 0.45]
  ];
  const bowlGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile(bowlProfile, 8)));
  const bowlMesh = markNamedPart(makeMesh('shrine_altar_bowl', bowlGeo, matStoneDark));
  bowlMesh.position.set(0, L.altarTopY - 0.015 * S, 0);
  animGroup.add(bowlMesh);
  bowlGeo.dispose();

  const collarGeo = new THREE.TorusGeometry(L.rBowl * 0.99, 0.022 * S, 8, 16);
  const collarMesh = markNamedPart(makeMesh('shrine_altar_collar', collarGeo, matBrass));
  collarMesh.rotation.x = Math.PI / 2;
  collarMesh.position.set(0, L.altarTopY + L.bowlH - 0.022 * S, 0);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const dishGeo = makeLatheProfile([
    [0, 0], [L.rBowl * 0.74, 0], [L.rBowl * 0.74, 0.022 * S], [0, 0.022 * S]
  ], 16);
  const dishMesh = makeMesh('shrine_altar_rune_dish', dishGeo, matRune, false);
  dishMesh.position.set(0, L.altarTopY + L.bowlH * 0.44 - 0.01 * S, 0);
  animGroup.add(dishMesh);
  dishGeo.dispose();

  // Top-down 512px circular damage rune medallion inside the focus bowl
  const matTopMedallion = makeCanvasDecal('mat_shrine_top_medallion', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#1B1E26';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.43, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.strokeStyle = '#FF5252';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.34, 0, Math.PI * 2);
    ctx2d.stroke();

    // Crossed attack chevrons
    ctx2d.fillStyle = '#FFD166';
    for (const rot of [-Math.PI / 4, Math.PI / 4]) {
      ctx2d.save();
      ctx2d.translate(cx, cy);
      ctx2d.rotate(rot);
      ctx2d.beginPath();
      ctx2d.moveTo(0, -w * 0.28);
      ctx2d.lineTo(w * 0.055, w * 0.16);
      ctx2d.lineTo(0, w * 0.24);
      ctx2d.lineTo(-w * 0.055, w * 0.16);
      ctx2d.closePath();
      ctx2d.fill();
      ctx2d.restore();
    }
  }, {
    width: 256, height: 256, clipCircle: true, roughness: 0.26, metalness: 0.25,
    dayEmissive: coreHex, dayEmissiveIntensity: 0.18,
    nightEmissive: coreHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
  });
  mountSurfaceDecal('shrine_bowl_medallion', dishMesh, matTopMedallion, [L.rBowl * 1.32, L.rBowl * 1.32], {
    face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // --- Front Emblem Plaque & War-Cloth Pennant ---
  const plaqueGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.14 * S, 0.13 * S], [0.14 * S, 0.13 * S], [0.11 * S, -0.11 * S], [0, -0.17 * S], [-0.11 * S, -0.11 * S]],
    0.036 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 1 }
  ));
  const frontPlaque = markNamedPart(makeMesh('shrine_front_plaque', plaqueGeo, matIron));
  frontPlaque.position.set(0, L.daisTopY + L.shaftH * 0.56, 0.245 * S);
  animGroup.add(frontPlaque);
  plaqueGeo.dispose();

  const matFrontEmblem = makeCanvasDecal('mat_shrine_front_emblem', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#241C24';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#FF4D5E';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, 28);
    ctx2d.lineTo(w * 0.72, h * 0.56);
    ctx2d.lineTo(w * 0.5, h * 0.44);
    ctx2d.lineTo(w * 0.28, h * 0.56);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#FFF3D6';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ATK +', w * 0.5, h * 0.76, w - 36);
  }, {
    width: 256, height: 256, roughness: 0.34, metalness: 0.20,
    dayEmissive: coreHex, dayEmissiveIntensity: 0.14,
    nightEmissive: coreHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
  });
  mountSurfaceDecal('shrine_front_emblem_decal', frontPlaque, matFrontEmblem, [0.18 * S, 0.18 * S], {
    face: '+z', offsetUV: [0, 0.01 * S], surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const bannerGeo = makeSubdividedSheet(0.18 * S, 0.28 * S, 0.012 * S, {
    segX: 4, segY: 6, topWidthRatio: 1.0, bottomWidthRatio: 0.52, curveZ: 0.025 * S, pleatAmp: 0.006 * S, pleatCount: 2, centered: false
  });
  const frontBanner = markNamedPart(makeMesh('shrine_front_banner', bannerGeo, matCloth));
  frontBanner.position.set(0, L.daisTopY + L.shaftH * 0.39, 0.268 * S);
  animGroup.add(frontBanner);
  bannerGeo.dispose();

  // --- Back-3/4 Hero Anchor: Sculpted Rear War-Stele Blade Monolith ---
  const steleH = L.shaftH * 1.18;
  const stelePts = [
    [-0.17 * S, 0],
    [0.17 * S, 0],
    [0.13 * S, steleH * 0.72],
    [0, steleH],
    [-0.13 * S, steleH * 0.72]
  ];
  const steleGeo = bakeConvexEdgeHighlight(makeFaceted(makeBeveledExtrude(
    stelePts, 0.095 * S, 0.016 * S, { axis: 'z', cornerRadius: 0.016 * S, bevelSegments: 1 }
  )));
  const rearStele = markNamedPart(makeMesh('shrine_rear_stele', steleGeo, matStoneDark));
  rearStele.position.set(0, L.daisTopY - 0.018 * S, -L.rDais2 * 0.62);
  rearStele.rotation.x = -0.07;
  animGroup.add(rearStele);
  steleGeo.dispose();

  const steleSpineGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, steleH * 0.84, 0.115 * S, 0.010 * S, 1, 2.8));
  const steleSpine = makeMesh('shrine_rear_stele_spine', steleSpineGeo, matIron);
  steleSpine.position.set(0, L.daisTopY + steleH * 0.44, -L.rDais2 * 0.62 - 0.014 * S);
  steleSpine.rotation.x = -0.07;
  animGroup.add(steleSpine);
  steleSpineGeo.dispose();

  const steleRuneGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.045 * S, 0)));
  const steleRune = makeMesh('shrine_rear_stele_gem', steleRuneGeo, matRune, false);
  steleRune.position.set(0, L.daisTopY + steleH * 0.68, -L.rDais2 * 0.62 - 0.072 * S);
  animGroup.add(steleRune);
  steleRuneGeo.dispose();

  // --- Secondary Structure: Dynamic Guard Obelisk Pillars & Forged Tether Struts ---
  const pillarAngles =
    L.pillarCount === 2 ? [Math.PI * 0.42, -Math.PI * 0.42] :
    L.pillarCount === 3 ? [Math.PI * 0.34, -Math.PI * 0.34, Math.PI] :
    [Math.PI * 0.27, -Math.PI * 0.27, Math.PI * 0.73, -Math.PI * 0.73];

  const obeliskShaftGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(
    0.15 * S, L.pillarH * 0.78, 0.15 * S, 0.014 * S, { segments: 1, smoothness: 2.6, taper: 0.72 }
  )));
  const obeliskCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.145 * S, 0.048 * S, 0.145 * S, 0.010 * S, 1, 2.8));
  const obeliskGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.044 * S, 0)));

  for (let i = 0; i < pillarAngles.length; i++) {
    const a = pillarAngles[i];
    const px = Math.sin(a) * L.rPillarRing;
    const pz = Math.cos(a) * L.rPillarRing;
    const baseY = L.dais1H - 0.018 * S;
    const shaftY = baseY + L.pillarH * 0.39;
    const topY = baseY + L.pillarH * 0.78;

    const ob = markNamedPart(makeMesh(`shrine_obelisk_${i + 1}`, obeliskShaftGeo, matStone));
    ob.position.set(px, shaftY, pz);
    ob.rotation.y = a;
    ob.rotation.z = (rand() - 0.5) * 0.035;
    animGroup.add(ob);

    const cap = makeMesh(`shrine_obelisk_cap_${i + 1}`, obeliskCapGeo, matBrass);
    cap.position.set(px, topY, pz);
    cap.rotation.y = a;
    animGroup.add(cap);

    const gem = makeMesh(`shrine_obelisk_ember_${i + 1}`, obeliskGemGeo, matRune, false);
    gem.position.set(px, topY + 0.062 * S, pz);
    gem.rotation.y = a + Math.PI / 4;
    animGroup.add(gem);

    // Forged iron structural brace linking obelisk upper collar into the central pedestal
    const innerX = Math.sin(a) * (L.rBowl * 0.85);
    const innerZ = Math.cos(a) * (L.rBowl * 0.85);
    makeStrutBetween(
      `shrine_tether_strut_${i + 1}`,
      [px, topY - 0.08 * S, pz],
      [innerX, L.altarTopY - 0.04 * S, innerZ],
      [0.018 * S, 0.014 * S],
      matIron,
      { embed: 0.025 * S, radialSeg: 6, parent: animGroup }
    );
  }
  obeliskShaftGeo.dispose();
  obeliskCapGeo.dispose();
  obeliskGemGeo.dispose();

  // --- Hero Focal Point: Floating Spinning Damage Crystal Core (`core_pivot`) ---
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 20, spinAxis: 'y', bobAmpMeters: 0.045 * S, bobHz: 0.85 }
  }));

  const crystalProfile = [
    [0, -L.coreH * 0.5],
    [L.rCore * 0.72, -L.coreH * 0.22],
    [L.rCore, 0],
    [L.rCore * 0.76, L.coreH * 0.26],
    [0, L.coreH * 0.5]
  ];
  const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile(crystalProfile, 6)));
  const crystalMesh = markNamedPart(makeMesh('shrine_damage_crystal', crystalGeo, matCore, false));
  crystalMesh.userData.allowFloat = true;
  corePivot.add(crystalMesh);
  crystalGeo.dispose();

  const auraProfile = [
    [0, -L.coreH * 0.56],
    [L.rCore * 1.18, 0],
    [0, L.coreH * 0.56]
  ];
  const auraGeo = makeFaceted(makeLatheProfile(auraProfile, 6));
  const auraMesh = makeMesh('shrine_crystal_aura', auraGeo, matGlass, false);
  auraMesh.userData.allowFloat = true;
  corePivot.add(auraMesh);
  auraGeo.dispose();

  // Brass waist clasp & twin forged attack blade-fins cradling the crystal
  const beltGeo = new THREE.TorusGeometry(L.rCore * 1.12, 0.016 * S, 6, 12);
  const beltMesh = makeMesh('shrine_crystal_belt', beltGeo, matBrass);
  beltMesh.rotation.x = Math.PI / 2;
  beltMesh.userData.allowFloat = true;
  corePivot.add(beltMesh);
  beltGeo.dispose();

  const finGeo = bakeConvexEdgeHighlight(makeDiamondBlade(L.coreH * 0.68, 0.042 * S, 0.056 * S, 0.016 * S, 0.28));
  for (const [fIdx, sx] of [[1, -1], [2, 1]]) {
    const fin = makeMesh(`shrine_damage_fin_${fIdx}`, finGeo, matIron);
    fin.position.set(sx * (L.rCore * 1.38), -L.coreH * 0.28, 0);
    fin.rotation.z = -sx * 0.14;
    fin.userData.allowFloat = true;
    corePivot.add(fin);
  }
  finGeo.dispose();

  // --- Optional Orbiting Rune Halo (`ring_outer_pivot`) ---
  if (L.hasRuneHalo) {
    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, L.coreY, 0], {
      role: 'vfx_spinner',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [-360, 360] },
      idleMotion: { spinRpm: -14, spinAxis: 'y', bobAmpMeters: 0.02 * S, bobHz: 0.6 }
    }));
    const ringTiltOffset = makeOffsetGroup(ringOuterPivot, 'ring_tilt_offset', { rot: [0.22, 0, -0.14] });

    const ringPts = [];
    const segN = 20;
    for (let i = 0; i < segN; i++) {
      const a = (i / segN) * Math.PI * 2;
      ringPts.push([Math.cos(a) * L.rHalo, 0, Math.sin(a) * L.rHalo]);
    }
    const ringGeo = makeTaperedTube(ringPts, 0.020 * S, 24, 6, { closed: true, profile: 'd_trim', normalHint: [0, 1, 0] });
    const ringMesh = markNamedPart(makeMesh('shrine_rune_ring', ringGeo, matBrass));
    ringMesh.userData.allowFloat = true;
    ringTiltOffset.add(ringMesh);
    ringGeo.dispose();

    const nodeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.032 * S, 0)));
    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * Math.PI * 2;
      const rNode = makeMesh(`shrine_halo_rune_${i + 1}`, nodeGeo, matRune, false);
      rNode.position.set(Math.cos(a) * L.rHalo, 0, Math.sin(a) * L.rHalo);
      rNode.userData.allowFloat = true;
      ringTiltOffset.add(rNode);
    }
    nodeGeo.dispose();
  }

  // Tertiary scattered arena rubble stones on lower dais rim
  const rubbleGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.075 * S, 0.048 * S, 0.062 * S, 0.012 * S, 1, 2.2)));
  for (const [ri, rx, rz] of [[1, 0.42, 0.56], [2, -0.46, 0.52], [3, 0.48, -0.44]]) {
    const chip = makeMesh(`shrine_rubble_stone_${ri}`, rubbleGeo, matStone);
    chip.position.set(rx * S, L.dais1H + 0.014 * S, rz * S);
    chip.rotation.set((rand() - 0.5) * 0.14, rand() * Math.PI, (rand() - 0.5) * 0.14);
    animGroup.add(chip);
  }
  rubbleGeo.dispose();
  rivetGeo.dispose();

  // --- Standard Sockets & Analytical Colliders ---
  addSocket('vfx_origin', corePivot, [0, 0, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_impact']
  });
  addSocket('top_stack', animGroup, [0, L.altarTopY + L.bowlH * 0.55, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('front_entry', animGroup, [0, 0, L.rDais1 + 0.22 * S], [0, 0, 0], {
    accepts: ['vfx_status']
  });

  addAutoCollider([dais1Mesh, dais2Mesh, step1], {
    name: 'col_shrine_dais',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([shaftMesh, bowlMesh, crystalMesh], {
    name: 'col_shrine_altar',
    type: 'capsule',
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