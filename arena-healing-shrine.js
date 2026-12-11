// Asset: arena_healing_shrine | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Sculpted octagonal arena healing dais, basin, levitating faceted crystal core, orbiting astrolabe ring, rune pillars, and rear sanctuary arch.

export const meta = {
  id: 'arena_healing_shrine',
  name: 'Arena Healing Shrine',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.25,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'healing_zone', 'gameplay_trigger', 'customizable_colorway'],
  sceneTags: ['arena', 'shrine', 'healing', 'fountain', 'crystal', 'magic', 'gameplay', 'trigger'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Levitating crystal core center for healing aura or status VFX emitters',
    top_stack: 'Center of the healing basin above the glowing water surface',
    slot_1: 'Front altar offering step for potions, runes, or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'emerald_sanctuary',
      options: ['emerald_sanctuary', 'celestial_marble', 'obsidian_vitality']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    shrineHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.1,
      min: 1.6,
      max: 2.7,
      step: 0.1
    },
    pillarCount: {
      type: 'number',
      group: 'structure',
      default: 4,
      min: 0,
      max: 4,
      step: 2
    },
    hasHealingArch: {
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
      label: 'Emerald Sanctuary Shrine',
      values: { colorway: 'emerald_sanctuary', accentColor: '', shrineHeight: 2.1, pillarCount: 4, hasHealingArch: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Waypoint Basin',
      values: { colorway: 'celestial_marble', accentColor: '', shrineHeight: 1.6, pillarCount: 0, hasHealingArch: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Celestial Altar',
      values: { colorway: 'celestial_marble', accentColor: '', shrineHeight: 2.7, pillarCount: 4, hasHealingArch: true, nightMode: false, scale: 1.3 }
    },
    night_or_state: {
      label: 'Nocturne Vitality Beacon',
      values: { colorway: 'obsidian_vitality', accentColor: '#00E5FF', shrineHeight: 2.2, pillarCount: 4, hasHealingArch: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Twin-Pillar Amber Font',
      values: { colorway: 'emerald_sanctuary', accentColor: '#FF9E2C', shrineHeight: 2.0, pillarCount: 2, hasHealingArch: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'arena_mana_obelisk',
    'arena_speed_pad',
    'healing_potion_flask',
    'stone_brazier_torch'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween, makeRoundedBox, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeFaceted,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, registerMaterialEffect, markNamedPart,
    addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['emerald_sanctuary', 'celestial_marble', 'obsidian_vitality'], 'emerald_sanctuary');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const shrineHeight = clamp(options.shrineHeight, 1.6, 2.7, 2.1);
  const rawPillars = clampInt(options.pillarCount, 0, 4, 4);
  const pillarCount = rawPillars >= 3 ? 4 : rawPillars >= 1 ? 2 : 0;
  const hasHealingArch = options.hasHealingArch !== undefined ? Boolean(options.hasHealingArch) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, shrineHeight, pillarCount, hasHealingArch, nightMode, scale: scaleVal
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
    emerald_sanctuary: {
      stone: '#8A929B',
      stoneDark: '#5A626D',
      brass: '#D4A24C',
      iron: '#3E4652',
      moss: '#4E9A48',
      water: '#2EE6A6',
      core: '#3CFF9E'
    },
    celestial_marble: {
      stone: '#DFE6EE',
      stoneDark: '#9BA7B8',
      brass: '#E2B456',
      iron: '#586475',
      moss: '#56A868',
      water: '#4CD9FF',
      core: '#78F0FF'
    },
    obsidian_vitality: {
      stone: '#484F5C',
      stoneDark: '#2F3540',
      brass: '#C99644',
      iron: '#262B34',
      moss: '#3A7D56',
      water: '#1FD8B4',
      core: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.emerald_sanctuary;
  const coreHex = resolveHex(accentColor, pal.core);
  const waterHex = resolveHex(accentColor, pal.water);

  const S = scaleVal;
  const totalH = shrineHeight * S;
  const rDais = 1.06 * S;
  const daisLowerH = 0.13 * S;
  const rUpper = 0.86 * S;
  const daisUpperH = 0.11 * S;
  const daisTopY = daisLowerH + daisUpperH;
  const pedH = Math.max(0.46 * S, totalH * 0.28);
  const basinH = 0.24 * S;
  const rBasin = 0.44 * S;
  const basinTopY = daisTopY + pedH + basinH;
  const coreCenterY = basinTopY + Math.max(0.42 * S, totalH * 0.22);
  const rCrystal = 0.145 * S;
  const crystalH = Math.max(0.46 * S, totalH * 0.24);
  const rRing = 0.30 * S;
  const rPillarOrbit = 0.74 * S;
  const pillarH = daisTopY + pedH * 0.92;
  const archSpanR = 0.72 * S;
  const archTopY = coreCenterY + crystalH * 0.72 + 0.18 * S;

  const L = strictLayout({
    S, totalH, rDais, daisLowerH, rUpper, daisUpperH, daisTopY,
    pedH, basinH, rBasin, basinTopY, coreCenterY, rCrystal, crystalH,
    rRing, rPillarOrbit, pillarH, archSpanR, archTopY,
    pillarCount, hasHealingArch
  });

  const smoothVal = roleProfile.smoothness || 2.4;
  const weatherMode = roleProfile.weatheringPreset || 'subtle';

  const matStone = makeMat('mat_shrine_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'stone', weathering: weatherMode
  });
  const matStoneDark = makeMat('mat_shrine_stone_dark', 'secondary_trim', {
    color: pal.stoneDark, roughness: 0.82, metalness: 0.04,
    microTexture: true, microKind: 'stone', weathering: weatherMode
  });
  const matBrass = makeMat('mat_shrine_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_shrine_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.84
  });
  const matMoss = makeMat('mat_shrine_moss', 'primary_surface', {
    color: pal.moss, roughness: 0.88, metalness: 0.0,
    microTexture: true, microKind: 'cloth'
  });
  const matWater = makeMat('mat_healing_water', 'glass_clear', {
    color: waterHex, roughness: 0.12, metalness: 0.18,
    emissive: waterHex, emissiveIntensity: nightMode ? 1.15 : 0.28,
    dayEmissive: waterHex, dayEmissiveIntensity: 0.28,
    nightEmissive: waterHex, nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });
  const matCore = makeMat('mat_crystal_core', 'emissive_core', {
    color: coreHex, roughness: 0.10, metalness: 0.15,
    emissive: coreHex, emissiveIntensity: nightMode ? 1.65 : 0.38,
    dayEmissive: coreHex, dayEmissiveIntensity: 0.38,
    nightEmissive: coreHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerMaterialEffect(matCore, {
    pulseHz: 0.9,
    pulseAmpRange: [0.82, 1.22]
  });

  const matRuneFloor = makeCanvasDecal('mat_shrine_rune_floor', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rOut = w * 0.44;
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = coreHex;
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOut, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOut * 0.82, 0, Math.PI * 2);
    ctx2d.stroke();

    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      const x1 = cx + Math.cos(a) * rOut * 0.82;
      const y1 = cy + Math.sin(a) * rOut * 0.82;
      const x2 = cx + Math.cos(a) * rOut;
      const y2 = cy + Math.sin(a) * rOut;
      ctx2d.beginPath();
      ctx2d.moveTo(x1, y1);
      ctx2d.lineTo(x2, y2);
      ctx2d.stroke();

      const am = a + Math.PI / 8;
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.beginPath();
      ctx2d.arc(cx + Math.cos(am) * rOut * 0.91, cy + Math.sin(am) * rOut * 0.91, 8, 0, Math.PI * 2);
      ctx2d.fill();
    }

    ctx2d.strokeStyle = '#FFF6E5';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * Math.PI * 2 + Math.PI / 4;
      const px = cx + Math.cos(a) * rOut * 0.72;
      const py = cy + Math.sin(a) * rOut * 0.72;
      if (i === 0) ctx2d.moveTo(px, py); else ctx2d.lineTo(px, py);
    }
    ctx2d.closePath();
    ctx2d.stroke();
  }, {
    width: 512, height: 512, clipCircle: true, roughness: 0.24, metalness: 0.12,
    emissive: coreHex, emissiveIntensity: nightMode ? 1.35 : 0.22,
    dayEmissive: coreHex, dayEmissiveIntensity: 0.22,
    nightEmissive: coreHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  const matCrest = makeCanvasDecal('mat_shrine_crest_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#2A313A';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.46, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.fillStyle = coreHex;
    const armL = w * 0.25;
    const armW = w * 0.09;
    ctx2d.fillRect(cx - armW * 0.5, cy - armL, armW, armL * 2);
    ctx2d.fillRect(cx - armL, cy - armW * 0.5, armL * 2, armW);

    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.06, 0, Math.PI * 2);
    ctx2d.fill();
  }, {
    width: 256, height: 256, clipCircle: true, roughness: 0.28, metalness: 0.22,
    emissive: coreHex, emissiveIntensity: nightMode ? 1.1 : 0.18,
    dayEmissive: coreHex, dayEmissiveIntensity: 0.18,
    nightEmissive: coreHex, nightEmissiveIntensity: 1.1,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.emerald_sanctuary;
    const cHex = rHex(applied.accentColor, p.core);
    const wHex = rHex(applied.accentColor, p.water);
    if (matByName.mat_shrine_stone) matByName.mat_shrine_stone.color.set(p.stone);
    if (matByName.mat_shrine_stone_dark) matByName.mat_shrine_stone_dark.color.set(p.stoneDark);
    if (matByName.mat_shrine_brass) matByName.mat_shrine_brass.color.set(p.brass);
    if (matByName.mat_shrine_iron) matByName.mat_shrine_iron.color.set(p.iron);
    if (matByName.mat_shrine_moss) matByName.mat_shrine_moss.color.set(p.moss);
    if (matByName.mat_healing_water) {
      matByName.mat_healing_water.color.set(wHex);
      setDayEmissive(matByName.mat_healing_water, wHex, 0.28);
      setNightEmissive(matByName.mat_healing_water, wHex, 1.15);
    }
    if (matByName.mat_crystal_core) {
      matByName.mat_crystal_core.color.set(cHex);
      setDayEmissive(matByName.mat_crystal_core, cHex, 0.38);
      setNightEmissive(matByName.mat_crystal_core, cHex, 1.65);
    }
    if (matByName.mat_shrine_rune_floor) {
      setDayEmissive(matByName.mat_shrine_rune_floor, cHex, 0.22);
      setNightEmissive(matByName.mat_shrine_rune_floor, cHex, 1.35);
    }
    if (matByName.mat_shrine_crest_decal) {
      setDayEmissive(matByName.mat_shrine_crest_decal, cHex, 0.18);
      setNightEmissive(matByName.mat_shrine_crest_decal, cHex, 1.10);
    }
  });

  // 1. Primary Stepped Octagonal Dais
  const daisLowerGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rDais, 0],
    [L.rDais, L.daisLowerH * 0.72],
    [L.rDais * 0.96, L.daisLowerH],
    [0, L.daisLowerH]
  ], 8, null, 28));
  const daisLowerMesh = markNamedPart(makeMesh('shrine_dais_lower', daisLowerGeo, matStoneDark));
  daisLowerMesh.rotation.y = Math.PI / 8;
  animGroup.add(daisLowerMesh);
  daisLowerGeo.dispose();

  const daisUpperGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rUpper, 0],
    [L.rUpper, L.daisUpperH * 0.76],
    [L.rUpper * 0.96, L.daisUpperH],
    [0, L.daisUpperH]
  ], 8, null, 28));
  const daisUpperMesh = markNamedPart(makeMesh('shrine_dais_upper', daisUpperGeo, matStone));
  daisUpperMesh.position.set(0, L.daisLowerH - 0.008 * S, 0);
  daisUpperMesh.rotation.y = Math.PI / 8;
  animGroup.add(daisUpperMesh);
  daisUpperGeo.dispose();

  mountSurfaceDecal('shrine_floor_rune_ring', daisUpperMesh, matRuneFloor, [L.rUpper * 1.54, L.rUpper * 1.54], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Front & Back Sculpted Altar Steps
  const stepLowGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, L.daisLowerH * 0.92, 0.26 * S, 0.016 * S, 2, smoothVal));
  const stepHighGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.44 * S, L.daisUpperH * 0.96, 0.18 * S, 0.014 * S, 2, smoothVal));
  for (const [sTag, sz] of [['front', 1], ['back', -1]]) {
    const stepLow = makeMesh(`shrine_step_${sTag}_low`, stepLowGeo, matStone);
    stepLow.position.set(0, L.daisLowerH * 0.46, sz * (L.rDais * 0.92));
    animGroup.add(stepLow);

    const stepHigh = makeMesh(`shrine_step_${sTag}_high`, stepHighGeo, matStoneDark);
    stepHigh.position.set(0, L.daisLowerH + L.daisUpperH * 0.44, sz * (L.rUpper * 0.92));
    animGroup.add(stepHigh);
  }
  stepLowGeo.dispose();
  stepHighGeo.dispose();

  // 2. Sculpted Pedestal Column & Healing Basin
  const pedGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.34 * S, 0],
    [0.32 * S, L.pedH * 0.16],
    [0.24 * S, L.pedH * 0.30],
    [0.20 * S, L.pedH * 0.62],
    [0.25 * S, L.pedH * 0.86],
    [0.31 * S, L.pedH],
    [0, L.pedH]
  ], 12, null, 28));
  const pedMesh = markNamedPart(makeMesh('shrine_pedestal', pedGeo, matStone));
  pedMesh.position.set(0, L.daisTopY - 0.014 * S, 0);
  animGroup.add(pedMesh);
  pedGeo.dispose();

  const pedCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.29 * S, 0],
    [0.31 * S, 0.03 * S],
    [0.28 * S, 0.06 * S],
    [0, 0.06 * S]
  ], 16, null, 24));
  const pedCollar = makeMesh('shrine_pedestal_collar', pedCollarGeo, matBrass);
  pedCollar.position.set(0, L.daisTopY + L.pedH * 0.82, 0);
  animGroup.add(pedCollar);
  pedCollarGeo.dispose();

  const basinGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.28 * S, 0],
    [L.rBasin * 0.92, L.basinH * 0.42],
    [L.rBasin, L.basinH * 0.82],
    [L.rBasin * 0.96, L.basinH],
    [L.rBasin * 0.84, L.basinH],
    [L.rBasin * 0.78, L.basinH * 0.56],
    [0, L.basinH * 0.52]
  ], 16, null, 28));
  const basinMesh = markNamedPart(makeMesh('shrine_healing_basin', basinGeo, matStoneDark));
  basinMesh.position.set(0, L.daisTopY + L.pedH - 0.018 * S, 0);
  animGroup.add(basinMesh);
  basinGeo.dispose();

  const basinRimRing = makeMesh('shrine_basin_rim', new THREE.TorusGeometry(L.rBasin * 0.92, 0.022 * S, 8, 20), matBrass);
  basinRimRing.rotation.x = Math.PI / 2;
  basinRimRing.position.set(0, L.basinTopY - 0.012 * S, 0);
  animGroup.add(basinRimRing);

  const poolGeo = makeLatheProfile([
    [0, 0],
    [L.rBasin * 0.81, 0],
    [L.rBasin * 0.82, 0.035 * S],
    [0, 0.042 * S]
  ], 18, null, 20);
  const poolMesh = markNamedPart(makeMesh('shrine_healing_pool', poolGeo, matWater, false));
  poolMesh.position.set(0, L.basinTopY - 0.075 * S, 0);
  animGroup.add(poolMesh);
  poolGeo.dispose();

  // Pedestal Front & Back Relief Medallions + Basin Rim Rivets
  const tabletGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.12 * S, 0.14 * S], [0.12 * S, 0.14 * S], [0.10 * S, -0.11 * S], [0, -0.15 * S], [-0.10 * S, -0.11 * S]],
    0.032 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2 }
  ));
  for (const [tTag, tz, faceName] of [['front', 1, '+z'], ['back', -1, '-z']]) {
    const tablet = makeMesh(`shrine_altar_tablet_${tTag}`, tabletGeo, matBrass);
    tablet.position.set(0, L.daisTopY + L.pedH * 0.46, tz * 0.215 * S);
    animGroup.add(tablet);

    mountSurfaceDecal(`shrine_tablet_crest_${tTag}`, tablet, matCrest, [0.17 * S, 0.17 * S], {
      face: faceName,
      shape: 'circle',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }
  tabletGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.015 * S, 8, 6);
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
    const rivet = makeMesh(`shrine_basin_rivet_${i + 1}`, rivetGeo, matBrass);
    rivet.position.set(Math.cos(a) * L.rBasin * 0.99, L.basinTopY - 0.045 * S, Math.sin(a) * L.rBasin * 0.99);
    animGroup.add(rivet);
  }
  rivetGeo.dispose();

  // 3. Levitating Faceted Healing Crystal Core & Orbiting Astrolabe Ring
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreCenterY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'YXZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.045 * S, bobHz: 0.85 }
  }));

  const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, -L.crystalH * 0.52],
    [L.rCrystal * 0.72, -L.crystalH * 0.18],
    [L.rCrystal, L.crystalH * 0.08],
    [L.rCrystal * 0.68, L.crystalH * 0.34],
    [0, L.crystalH * 0.54]
  ], 6, null, 15)));
  const crystalMesh = markNamedPart(makeMesh('healing_crystal_core', crystalGeo, matCore, false));
  crystalMesh.userData.allowFloat = true;
  corePivot.add(crystalMesh);
  crystalGeo.dispose();

  const crystalCrownGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.025 * S],
    [L.rCrystal * 1.18, -0.02 * S],
    [L.rCrystal * 1.24, 0],
    [L.rCrystal * 1.14, 0.024 * S],
    [0, 0.024 * S]
  ], 6, null, 20));
  const crystalBand = makeMesh('healing_crystal_band', crystalCrownGeo, matBrass);
  crystalBand.position.set(0, -L.crystalH * 0.14, 0);
  crystalBand.userData.allowFloat = true;
  corePivot.add(crystalBand);
  crystalCrownGeo.dispose();

  const shardGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.046 * S, 0)));
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2 + Math.PI / 4;
    const shard = makeMesh(`healing_crystal_shard_${i + 1}`, shardGeo, matCore, false);
    shard.scale.set(0.65, 1.55, 0.65);
    shard.position.set(Math.cos(a) * L.rCrystal * 1.65, (i % 2 === 0 ? 0.06 : -0.06) * S, Math.sin(a) * L.rCrystal * 1.65);
    shard.rotation.set(0.18 * (i % 2 === 0 ? 1 : -1), a, 0.15);
    shard.userData.allowFloat = true;
    corePivot.add(shard);
  }
  shardGeo.dispose();

  const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, L.coreCenterY, 0], {
    role: 'vfx_spinner',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: -18, spinAxis: 'y', bobAmpMeters: 0.025 * S, bobHz: 0.65 }
  }));

  const astrolabeRing = makeMesh('shrine_astrolabe_ring', new THREE.TorusGeometry(L.rRing, 0.018 * S, 8, 24), matBrass);
  astrolabeRing.rotation.set(Math.PI * 0.34, 0, Math.PI * 0.12);
  astrolabeRing.userData.allowFloat = true;
  ringOuterPivot.add(astrolabeRing);

  const ringNodeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.052 * S, 0.052 * S, 0.010 * S, 1, 2.8));
  for (const [nIdx, ns] of [[1, 1], [2, -1]]) {
    const rNode = makeMesh(`shrine_astrolabe_node_${nIdx}`, ringNodeGeo, matIron);
    rNode.position.set(ns * L.rRing * 0.96, ns * L.rRing * 0.24, 0);
    rNode.userData.allowFloat = true;
    ringOuterPivot.add(rNode);
  }
  ringNodeGeo.dispose();

  // 4. Optional Corner Rune Pillars (structure knob: 0, 2, or 4)
  if (L.pillarCount > 0) {
    const pAngles = L.pillarCount === 2
      ? [0, Math.PI]
      : [Math.PI * 0.25, Math.PI * 0.75, Math.PI * 1.25, Math.PI * 1.75];

    const pBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.11 * S, 0.24 * S, 0.016 * S, 2, smoothVal));
    const pShaftH = Math.max(0.42 * S, L.pillarH - L.daisTopY - 0.18 * S);
    const pShaftGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [0.092 * S, 0],
      [0.074 * S, pShaftH * 0.55],
      [0.088 * S, pShaftH],
      [0, pShaftH]
    ], 8, null, 28));
    const pCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [0.095 * S, 0],
      [0.128 * S, 0.055 * S],
      [0.118 * S, 0.09 * S],
      [0.082 * S, 0.09 * S],
      [0, 0.055 * S]
    ], 8, null, 26));
    const pGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.052 * S, 0)));

    for (let i = 0; i < pAngles.length; i++) {
      const a = pAngles[i];
      const px = Math.cos(a) * L.rPillarOrbit;
      const pz = Math.sin(a) * L.rPillarOrbit;
      const tilt = (rand() - 0.5) * 0.03;

      const pBase = makeMesh(`shrine_pillar_base_${i + 1}`, pBaseGeo, matStoneDark);
      pBase.position.set(px, L.daisTopY + 0.042 * S, pz);
      pBase.rotation.y = a;
      animGroup.add(pBase);

      const pShaft = makeMesh(`shrine_pillar_shaft_${i + 1}`, pShaftGeo, matStone);
      pShaft.position.set(px, L.daisTopY + 0.085 * S, pz);
      pShaft.rotation.set(tilt, a, -tilt);
      animGroup.add(pShaft);

      const pCap = makeMesh(`shrine_pillar_cap_${i + 1}`, pCapGeo, matBrass);
      pCap.position.set(px, L.daisTopY + 0.085 * S + pShaftH - 0.012 * S, pz);
      pCap.rotation.y = a;
      animGroup.add(pCap);

      const pGem = makeMesh(`shrine_pillar_ember_${i + 1}`, pGemGeo, matCore, false);
      pGem.scale.set(0.85, 1.35, 0.85);
      pGem.position.set(px, L.daisTopY + 0.085 * S + pShaftH + 0.082 * S, pz);
      pGem.rotation.y = a + Math.PI / 4;
      animGroup.add(pGem);
    }

    pBaseGeo.dispose();
    pShaftGeo.dispose();
    pCapGeo.dispose();
    pGemGeo.dispose();
  }

  // 5. Optional Rear Sanctuary Arch (structure knob: hasHealingArch)
  let archKeystone = null;
  if (L.hasHealingArch) {
    const archZ = -0.34 * S;
    const archAnchorY = L.daisTopY - 0.02 * S;
    const archPts = [
      [-L.archSpanR, archAnchorY, archZ],
      [-L.archSpanR * 1.06, L.daisTopY + (L.archTopY - L.daisTopY) * 0.42, archZ - 0.05 * S],
      [-L.archSpanR * 0.72, L.daisTopY + (L.archTopY - L.daisTopY) * 0.84, archZ - 0.08 * S],
      [0, L.archTopY, archZ - 0.09 * S],
      [L.archSpanR * 0.72, L.daisTopY + (L.archTopY - L.daisTopY) * 0.84, archZ - 0.08 * S],
      [L.archSpanR * 1.06, L.daisTopY + (L.archTopY - L.daisTopY) * 0.42, archZ - 0.05 * S],
      [L.archSpanR, archAnchorY, archZ]
    ];
    const archRadii = [0.095 * S, 0.082 * S, 0.074 * S, 0.088 * S, 0.074 * S, 0.082 * S, 0.095 * S];
    const archGeo = bakeConvexEdgeHighlight(makeTaperedTube(archPts, archRadii, 24, 8, {
      profile: 'd_trim', aspect: 1.15, normalHint: [0, 0, 1]
    }));
    const archMesh = markNamedPart(makeMesh('shrine_sanctuary_arch', archGeo, matStone));
    animGroup.add(archMesh);
    archGeo.dispose();

    const archTrimGeo = makeTaperedTube(
      archPts.map(([x, y, z]) => [x * 0.94, y - 0.03 * S, z + 0.045 * S]),
      0.024 * S, 22, 6, { profile: 'round' }
    );
    const archTrim = makeMesh('shrine_arch_brass_inlay', archTrimGeo, matBrass);
    animGroup.add(archTrim);
    archTrimGeo.dispose();

    const keystoneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-0.14 * S, 0.16 * S], [0.14 * S, 0.16 * S], [0.10 * S, -0.15 * S], [0, -0.20 * S], [-0.10 * S, -0.15 * S]],
      0.16 * S, 0.016 * S, { axis: 'z', cornerRadius: 0.014 * S, bevelSegments: 2 }
    ));
    archKeystone = markNamedPart(makeMesh('shrine_arch_keystone', keystoneGeo, matStoneDark));
    archKeystone.position.set(0, L.archTopY, archZ - 0.09 * S);
    animGroup.add(archKeystone);
    keystoneGeo.dispose();

    mountSurfaceDecal('shrine_keystone_crest_front', archKeystone, matCrest, [0.19 * S, 0.19 * S], {
      face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });
    mountSurfaceDecal('shrine_keystone_crest_back', archKeystone, matCrest, [0.19 * S, 0.19 * S], {
      face: '-z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const archFootGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.14 * S, 0.24 * S, 0.018 * S, 2, smoothVal));
    for (const [fTag, sx] of [['l', 1], ['r', -1]]) {
      const archFoot = makeMesh(`shrine_arch_foot_${fTag}`, archFootGeo, matStoneDark);
      archFoot.position.set(sx * L.archSpanR, L.daisTopY + 0.055 * S, archZ);
      animGroup.add(archFoot);

      makeStrutBetween(
        `shrine_arch_buttress_${fTag}`,
        [sx * (L.archSpanR * 1.03), L.daisTopY + (L.archTopY - L.daisTopY) * 0.34, archZ - 0.05 * S],
        [sx * (L.rUpper * 0.88), L.daisTopY + 0.02 * S, archZ - 0.22 * S],
        [0.028 * S, 0.036 * S],
        matIron,
        { embed: 0.025 * S, radialSeg: 8, parent: animGroup }
      );
    }
    archFootGeo.dispose();
  }

  // 6. Asymmetric Organic Moss Accents (Hero Asymmetry)
  const mossGeoA = makeSmoothBlob(0.11 * S, { wSeg: 10, hSeg: 8, amp: 0.14, freq: 3.2, scaleX: 1.45, scaleY: 0.42, scaleZ: 0.95, seed: 11 });
  const mossA = makeMesh('shrine_moss_tuft_1', mossGeoA, matMoss);
  mossA.position.set(-0.56 * S, L.daisLowerH + 0.015 * S, 0.58 * S);
  mossA.rotation.set(0.05, 0.42, -0.04);
  animGroup.add(mossA);
  mossGeoA.dispose();

  const mossGeoB = makeSmoothBlob(0.085 * S, { wSeg: 10, hSeg: 8, amp: 0.16, freq: 3.4, scaleX: 1.25, scaleY: 0.46, scaleZ: 1.15, seed: 23 });
  const mossB = makeMesh('shrine_moss_tuft_2', mossGeoB, matMoss);
  mossB.position.set(0.48 * S, L.daisTopY + 0.01 * S, -0.46 * S);
  mossB.rotation.set(-0.04, -0.65, 0.05);
  animGroup.add(mossB);
  mossGeoB.dispose();

  // 7. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', corePivot, [0, 0, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup']
  });
  addSocket('top_stack', animGroup, [0, L.basinTopY + 0.02 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, L.daisLowerH + L.daisUpperH, L.rUpper * 0.72], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([daisLowerMesh, daisUpperMesh], {
    name: 'col_shrine_dais',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([pedMesh, basinMesh], {
    name: 'col_shrine_pedestal',
    type: 'capsule',
    axis: 'y',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (archKeystone) {
    addAutoCollider(archKeystone, {
      name: 'col_shrine_arch_crown',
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