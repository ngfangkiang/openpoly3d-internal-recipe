// Asset: siege_war_banner | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Standing medieval siege war standard with skinned swallowtail banner, halberd finial, optional war brazier & kite shield.

export const meta = {
  id: 'siege_war_banner',
  name: 'Siege War Banner',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.78,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'faction_marker', 'battlefield_prop', 'night_beacon', 'customizable_colorway'],
  sceneTags: ['siege', 'banner', 'war', 'medieval', 'fantasy', 'standard', 'prop', 'battlefield'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Front rally point facing the war banner heraldry (+Z)',
    top_stack: 'Finial crown mount for war trophies or arcane VFX aura',
    slot_1: 'Base plinth mount for brazier, weapon rack, or supply crate'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'crimson_vanguard',
      options: ['crimson_vanguard', 'obsidian_siege', 'royal_cobalt']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bannerHeight: {
      type: 'number',
      group: 'proportion',
      default: 3.10,
      min: 2.40,
      max: 3.90,
      step: 0.15
    },
    hasWarBrazier: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    streamerCount: {
      type: 'number',
      group: 'structure',
      default: 2,
      min: 0,
      max: 2,
      step: 1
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
      label: 'Crimson Vanguard Standard',
      values: { colorway: 'crimson_vanguard', accentColor: '', bannerHeight: 3.10, hasWarBrazier: true, streamerCount: 2, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Outpost Field Marker',
      values: { colorway: 'obsidian_siege', accentColor: '', bannerHeight: 2.40, hasWarBrazier: false, streamerCount: 0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Citadel War Standard',
      values: { colorway: 'royal_cobalt', accentColor: '', bannerHeight: 3.90, hasWarBrazier: true, streamerCount: 2, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Siege Ember Beacon',
      values: { colorway: 'obsidian_siege', accentColor: '#FF9E2C', bannerHeight: 3.25, hasWarBrazier: true, streamerCount: 1, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Royal Twin-Pennant Standard',
      values: { colorway: 'royal_cobalt', accentColor: '#00E5FF', bannerHeight: 2.85, hasWarBrazier: false, streamerCount: 2, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'siege_battering_ram',
    'iron_war_brazier',
    'medieval_wooden_barricade',
    'faction_shield_rack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    mountPivotAtLocal, makeBonePivot,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeDiamondBlade,
    makeSubdividedSheet, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    bindAutoSkinByAxis, inferSpatialPropRoleProfile,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['crimson_vanguard', 'obsidian_siege', 'royal_cobalt'], 'crimson_vanguard');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bannerHeight = clamp(options.bannerHeight, 2.40, 3.90, 3.10);
  const hasWarBrazier = options.hasWarBrazier !== undefined ? Boolean(options.hasWarBrazier) : true;
  const streamerCount = clampInt(options.streamerCount, 0, 2, 2);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, bannerHeight, hasWarBrazier, streamerCount, nightMode, scale: scaleVal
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
    crimson_vanguard: { cloth: '#B8293A', clothTrim: '#E2B44F', wood: '#6E4726', stone: '#737B87', iron: '#383F48', brass: '#D4A24C', ember: '#FF9E2C' },
    obsidian_siege:   { cloth: '#3B2838', clothTrim: '#C96A32', wood: '#4D3320', stone: '#585F6B', iron: '#2A3038', brass: '#B88440', ember: '#FF5E2B' },
    royal_cobalt:     { cloth: '#2759B5', clothTrim: '#E6C25A', wood: '#7D512D', stone: '#828B98', iron: '#434B57', brass: '#DEB150', ember: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.crimson_vanguard;
  const emberHex = resolveHex(accentColor, pal.ember);

  const S = scaleVal;
  const totalH = bannerHeight * S;
  const rPlinth = 0.44 * S;
  const plinthH = 0.14 * S;
  const plinthTierH = 0.08 * S;
  const plinthTopY = plinthH + plinthTierH;
  const rPoleBot = 0.056 * S;
  const rPoleTop = 0.038 * S;
  const finialH = 0.36 * S;
  const poleTopY = totalH - finialH;
  const crossbarY = poleTopY - 0.15 * S;
  const crossbarHalfW = 0.62 * S;
  const rCrossbar = 0.030 * S;
  const clothW = crossbarHalfW * 1.56;
  const clothH = Math.max(0.95 * S, Math.min(totalH * 0.54, crossbarY - plinthTopY - 0.46 * S));
  const clothZ = rPoleTop + 0.034 * S;
  const brazierX = -0.25 * S;
  const brazierZ = 0.17 * S;
  const rBrazier = 0.13 * S;
  const shieldX = 0.25 * S;
  const shieldZ = 0.18 * S;

  const L = strictLayout({
    S, totalH, rPlinth, plinthH, plinthTierH, plinthTopY,
    rPoleBot, rPoleTop, finialH, poleTopY,
    crossbarY, crossbarHalfW, rCrossbar,
    clothW, clothH, clothZ,
    brazierX, brazierZ, rBrazier,
    shieldX, shieldZ,
    hasWarBrazier, streamerCount
  });

  const matStone = makeMat('mat_banner_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.88,
    metalness: 0.02,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset
  });
  const matWood = makeMat('mat_banner_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.74,
    metalness: 0.03,
    microKind: 'wood',
    weathering: 'subtle'
  });
  const matCloth = makeMat('mat_banner_cloth', 'cloth_accent', {
    color: pal.cloth,
    roughness: 0.82,
    metalness: 0.02,
    microKind: 'cloth_fold',
    side: THREE.DoubleSide
  });
  const matClothTrim = makeMat('mat_banner_cloth_trim', 'secondary_trim', {
    color: pal.clothTrim,
    roughness: 0.62,
    metalness: 0.14,
    microKind: 'cloth_fold',
    side: THREE.DoubleSide
  });
  const matIron = makeMat('mat_banner_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.86,
    microKind: 'metal',
    weathering: 'subtle'
  });
  const matBrass = makeMat('mat_banner_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92,
    microKind: 'metal'
  });
  const matEmber = makeMat('mat_banner_ember', 'emissive_core', {
    color: emberHex,
    roughness: 0.16,
    metalness: 0.12,
    emissive: emberHex,
    emissiveIntensity: nightMode ? 1.55 : 0.30,
    dayEmissive: emberHex,
    dayEmissiveIntensity: 0.30,
    nightEmissive: emberHex,
    nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.crimson_vanguard;
    const eHex = rHex(applied.accentColor, p.ember);
    if (matByName.mat_banner_stone) matByName.mat_banner_stone.color.set(p.stone);
    if (matByName.mat_banner_wood) matByName.mat_banner_wood.color.set(p.wood);
    if (matByName.mat_banner_cloth) matByName.mat_banner_cloth.color.set(p.cloth);
    if (matByName.mat_banner_cloth_trim) matByName.mat_banner_cloth_trim.color.set(p.clothTrim);
    if (matByName.mat_banner_iron) matByName.mat_banner_iron.color.set(p.iron);
    if (matByName.mat_banner_brass) matByName.mat_banner_brass.color.set(p.brass);
    if (matByName.mat_banner_ember) {
      matByName.mat_banner_ember.color.set(eHex);
      setDayEmissive(matByName.mat_banner_ember, eHex, 0.30);
      setNightEmissive(matByName.mat_banner_ember, eHex, 1.55);
    }
  });

  // 1. Octagonal Stepped War Plinth & Iron Mast Socket
  const octPts = (rad) => {
    const pts = [];
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
      pts.push([Math.cos(a) * rad, Math.sin(a) * rad]);
    }
    return pts;
  };

  const plinthGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(octPts(L.rPlinth), L.plinthH, 0.018 * S, {
    axis: 'y', cornerRadius: 0.025 * S, bevelSegments: 2
  }));
  const plinthMesh = markNamedPart(makeMesh('banner_plinth_base', plinthGeo, matStone));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const tierGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(octPts(L.rPlinth * 0.78), L.plinthTierH, 0.014 * S, {
    axis: 'y', cornerRadius: 0.02 * S, bevelSegments: 2
  }));
  const tierMesh = markNamedPart(makeMesh('banner_plinth_tier', tierGeo, matStone));
  tierMesh.position.set(0, L.plinthH + L.plinthTierH * 0.5 - 0.008 * S, 0);
  animGroup.add(tierMesh);
  tierGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.145 * S, 0],
    [0.135 * S, 0.06 * S],
    [0.095 * S, 0.14 * S],
    [0.088 * S, 0.24 * S],
    [0.068 * S, 0.27 * S],
    [0, 0.27 * S]
  ], 10));
  const collarMesh = markNamedPart(makeMesh('banner_pole_socket', collarGeo, matIron));
  collarMesh.position.set(0, L.plinthTopY - 0.015 * S, 0);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.014 * S, 8, 6);
  for (let i = 0; i < 4; i++) {
    const a = (i * Math.PI) / 2 + Math.PI / 4;
    const pTop = [Math.cos(a) * 0.072 * S, L.plinthTopY + 0.21 * S, Math.sin(a) * 0.072 * S];
    const pBot = [Math.cos(a) * (L.rPlinth * 0.68), L.plinthTopY - 0.01 * S, Math.sin(a) * (L.rPlinth * 0.68)];
    makeStrutBetween(`plinth_buttress_${i + 1}`, pTop, pBot, [0.016 * S, 0.022 * S], matIron, {
      embed: 0.018 * S, radialSeg: 8, parent: animGroup
    });
    const rv = makeMesh(`plinth_rivet_${i + 1}`, rivetGeo, matBrass);
    rv.position.set(Math.cos(a) * (L.rPlinth * 0.68), L.plinthTopY + 0.006 * S, Math.sin(a) * (L.rPlinth * 0.68));
    animGroup.add(rv);
  }

  // 2. Main Timber War Mast, Iron Reinforcing Bands & Crossbar
  const poleLen = L.poleTopY - (L.plinthTopY - 0.04 * S);
  const poleGeo = makeLatheProfile([
    [0, 0],
    [L.rPoleBot, 0],
    [L.rPoleBot * 0.96, poleLen * 0.35],
    [L.rPoleTop * 1.12, poleLen * 0.72],
    [L.rPoleTop, poleLen],
    [0, poleLen]
  ], 12);
  const poleMesh = markNamedPart(makeMesh('banner_pole_shaft', poleGeo, matWood));
  poleMesh.position.set(0, L.plinthTopY - 0.04 * S, 0);
  animGroup.add(poleMesh);
  poleGeo.dispose();

  const bandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rPoleBot * 1.18, 0],
    [L.rPoleBot * 1.24, 0.022 * S],
    [L.rPoleBot * 1.24, 0.068 * S],
    [L.rPoleBot * 1.18, 0.090 * S],
    [0, 0.090 * S]
  ], 10));
  for (const [bIdx, frac] of [[1, 0.26], [2, 0.56], [3, 0.80]]) {
    const by = L.plinthTopY + poleLen * frac;
    const band = makeMesh(`pole_iron_band_${bIdx}`, bandGeo, matIron);
    band.position.set(0, by, 0);
    animGroup.add(band);
    for (const sz of [-1, 1]) {
      const rv = makeMesh(`pole_band_rivet_${bIdx}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      rv.position.set(0, by + 0.045 * S, sz * (L.rPoleBot * 1.24));
      animGroup.add(rv);
    }
  }
  bandGeo.dispose();

  // Cruciform Crossbar Hub + Front/Back Bosses
  const hubGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.15 * S, 0.14 * S, 0.022 * S, 2, 2.4));
  const hubMesh = markNamedPart(makeMesh('crossbar_hub', hubGeo, matIron));
  hubMesh.position.set(0, L.crossbarY, 0);
  animGroup.add(hubMesh);
  hubGeo.dispose();

  const bossGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.056 * S, 0],
    [0.048 * S, 0.018 * S],
    [0.022 * S, 0.032 * S],
    [0, 0.036 * S]
  ], 10));
  for (const sz of [-1, 1]) {
    const boss = makeMesh(`crossbar_boss_${sz > 0 ? 'f' : 'b'}`, bossGeo, matBrass);
    boss.rotation.x = sz > 0 ? Math.PI / 2 : -Math.PI / 2;
    boss.position.set(0, L.crossbarY, sz * 0.066 * S);
    animGroup.add(boss);
  }
  bossGeo.dispose();

  // Horizontal Crossbar Beam + Spiked End Caps + Diagonal Braces
  const beamGeo = makeLatheProfile([
    [0, -L.crossbarHalfW],
    [L.rCrossbar * 0.90, -L.crossbarHalfW],
    [L.rCrossbar, -L.crossbarHalfW * 0.4],
    [L.rCrossbar, L.crossbarHalfW * 0.4],
    [L.rCrossbar * 0.90, L.crossbarHalfW],
    [0, L.crossbarHalfW]
  ], 10);
  const beamMesh = markNamedPart(makeMesh('crossbar_beam', beamGeo, matWood));
  beamMesh.rotation.z = -Math.PI * 0.5;
  beamMesh.position.set(0, L.crossbarY, 0);
  animGroup.add(beamMesh);
  beamGeo.dispose();

  const capGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rCrossbar * 1.38, 0],
    [L.rCrossbar * 1.44, 0.045 * S],
    [L.rCrossbar * 1.15, 0.075 * S],
    [L.rCrossbar * 0.55, 0.14 * S],
    [0, 0.19 * S]
  ], 10));
  for (const sx of [-1, 1]) {
    const cap = makeMesh(`crossbar_cap_${sx > 0 ? 'l' : 'r'}`, capGeo, matBrass);
    cap.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    cap.position.set(sx * (L.crossbarHalfW - 0.012 * S), L.crossbarY, 0);
    animGroup.add(cap);

    makeStrutBetween(
      `crossbar_brace_${sx > 0 ? 'l' : 'r'}`,
      [sx * 0.03 * S, L.crossbarY - 0.24 * S, 0],
      [sx * (L.crossbarHalfW * 0.46), L.crossbarY - 0.01 * S, 0],
      [0.014 * S, 0.014 * S],
      matIron,
      { embed: 0.018 * S, radialSeg: 8, parent: animGroup }
    );
  }
  capGeo.dispose();

  // 3. Sculpted Halberd / Spearhead Finial & Energy Core Node
  const finialCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.068 * S, 0],
    [0.078 * S, 0.035 * S],
    [0.056 * S, 0.085 * S],
    [0.044 * S, 0.11 * S],
    [0, 0.11 * S]
  ], 10));
  const finialCollar = markNamedPart(makeMesh('finial_collar', finialCollarGeo, matBrass));
  finialCollar.position.set(0, L.poleTopY - 0.02 * S, 0);
  animGroup.add(finialCollar);
  finialCollarGeo.dispose();

  const spearGeo = bakeConvexEdgeHighlight(makeDiamondBlade(L.finialH * 0.88, 0.044 * S, 0.078 * S, 0.026 * S, 0.34));
  const spearMesh = markNamedPart(makeMesh('finial_spearhead', spearGeo, matIron));
  spearMesh.position.set(0, L.poleTopY + 0.065 * S, 0);
  animGroup.add(spearMesh);
  spearGeo.dispose();

  const hookGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [0, 0],
    [0.095 * S, 0.035 * S],
    [0.145 * S, 0.115 * S],
    [0.105 * S, 0.075 * S],
    [0.045 * S, 0.055 * S],
    [0, 0.065 * S]
  ], 0.018 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }));
  for (const sx of [-1, 1]) {
    const hook = makeMesh(`finial_hook_${sx > 0 ? 'l' : 'r'}`, hookGeo, matBrass);
    hook.rotation.y = sx > 0 ? 0 : Math.PI;
    hook.position.set(sx * 0.026 * S, L.poleTopY + 0.07 * S, 0);
    animGroup.add(hook);
  }
  hookGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.poleTopY + 0.115 * S, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.008 * S, bobHz: 0.8 }
  }));
  const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0)));
  const coreMesh = makeMesh('finial_rune_core', coreGeo, matEmber, false);
  coreMesh.position.set(0, 0, 0.026 * S);
  corePivot.add(coreMesh);
  coreGeo.dispose();

  // 4. Skinned Swallowtail War Banner Cloth + Suspension Rings + Heraldic Header Plaque
  const ringGeo = new THREE.TorusGeometry(L.rCrossbar * 1.48, 0.0085 * S, 8, 12);
  for (let i = 0; i < 5; i++) {
    const rx = -L.clothW * 0.44 + (i / 4) * (L.clothW * 0.88);
    const ring = makeMesh(`banner_ring_${i + 1}`, ringGeo, matBrass);
    ring.rotation.y = Math.PI * 0.5;
    ring.position.set(rx, L.crossbarY - 0.012 * S, 0.008 * S);
    animGroup.add(ring);
  }
  ringGeo.dispose();

  const headerBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.clothW * 1.03, 0.056 * S, 0.036 * S, 0.010 * S, 2, 2.4));
  const headerBar = markNamedPart(makeMesh('banner_header_bar', headerBarGeo, matBrass));
  headerBar.position.set(0, L.crossbarY - L.rCrossbar - 0.024 * S, L.clothZ);
  animGroup.add(headerBar);
  headerBarGeo.dispose();

  const flagMainPivot = markNamedPart(makeBonePivot('flag_main_pivot', animGroup, [0, L.crossbarY - L.rCrossbar - 0.028 * S, L.clothZ], {
    role: 'cloth_chain',
    kind: 'skinned_bone',
    order: 'XYZ',
    axes: ['x', 'y', 'z'],
    limitsDeg: { x: [-18, 36], y: [-18, 18], z: [-14, 14] }
  }));

  const clothGeo = makeSubdividedSheet(L.clothW, L.clothH, 0.016 * S, {
    segX: 10,
    segY: 14,
    topWidthRatio: 1.0,
    bottomWidthRatio: 0.84,
    curveZ: 0.072 * S,
    slopeZ: 0.045 * S,
    pleatAmp: 0.024 * S,
    pleatCount: 3,
    centered: false
  });
  const clothRig = bindAutoSkinByAxis('banner_cloth_main', clothGeo, matCloth, {
    boneCount: 4,
    bonePrefix: 'flag_main',
    axis: 'y',
    invert: true,
    pinRoot: true,
    parent: flagMainPivot,
    ignoreGroundAlign: true
  });
  if (clothRig && clothRig.mesh) clothRig.mesh.receiveShadow = false;
  clothGeo.dispose();

  // Gilded Heraldic Crest Plaque suspended cleanly on upper banner
  const crestPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.14 * S, 0.14 * S],
    [0.14 * S, 0.14 * S],
    [0.13 * S, -0.05 * S],
    [0, -0.17 * S],
    [-0.13 * S, -0.05 * S]
  ], 0.024 * S, 0.007 * S, { axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 1 }));
  const crestPlate = markNamedPart(makeMesh('banner_crest_plaque', crestPlateGeo, matIron));
  crestPlate.position.set(0, L.crossbarY - 0.30 * S, L.clothZ + 0.036 * S);
  animGroup.add(crestPlate);
  crestPlateGeo.dispose();

  const matHeraldryDecal = makeCanvasDecal('mat_siege_heraldry_decal', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
      bgColor: pal.cloth,
      primaryColor: pal.clothTrim,
      accentColor: '#FFF6E5'
    });
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 44px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('IX', w * 0.5, h * 0.80, w - 48);
  }, { width: 256, height: 256, roughness: 0.42, metalness: 0.22 });

  mountSurfaceDecal('banner_crest_emblem', crestPlate, matHeraldryDecal, [0.21 * S, 0.21 * S], {
    face: '+z',
    offsetUV: [0, 0.01 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 5. Flanking Side War Streamers (structure knob: streamerCount 0..2)
  if (L.streamerCount >= 1) {
    const sides = L.streamerCount === 2 ? [-1, 1] : [-1];
    const streamerLen = L.clothH * 0.66;
    const streamerW = 0.14 * S;
    for (const sx of sides) {
      const sideTag = sx > 0 ? 'l' : 'r';
      const sxPos = sx * (L.crossbarHalfW - 0.06 * S);
      const sidePivot = markNamedPart(makeBonePivot(`flag_side_${sideTag}_pivot`, animGroup, [sxPos, L.crossbarY - L.rCrossbar - 0.015 * S, L.clothZ * 0.65], {
        role: 'cloth_chain',
        kind: 'skinned_bone',
        order: 'XYZ',
        axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-22, 38], y: [-24, 24], z: [-18, 18] }
      }));
      const sGeo = makeSubdividedSheet(streamerW, streamerLen, 0.012 * S, {
        segX: 4,
        segY: 10,
        topWidthRatio: 1.0,
        bottomWidthRatio: 0.32,
        curveZ: 0.055 * S,
        slopeZ: 0.03 * S,
        pleatAmp: 0.014 * S,
        pleatCount: 2,
        centered: false
      });
      const sRig = bindAutoSkinByAxis(`banner_streamer_${sideTag}`, sGeo, matClothTrim, {
        boneCount: 3,
        bonePrefix: `flag_side_${sideTag}`,
        axis: 'y',
        invert: true,
        pinRoot: true,
        parent: sidePivot,
        ignoreGroundAlign: true
      });
      if (sRig && sRig.mesh) sRig.mesh.receiveShadow = false;
      sGeo.dispose();
    }
  }

  // 6. Optional Siege War Brazier & Propped Battle Shield (structure knob: hasWarBrazier)
  if (L.hasWarBrazier) {
    const bowlY = L.plinthTopY + 0.13 * S;
    const bowlGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [L.rBrazier * 0.55, 0],
      [L.rBrazier * 0.96, 0.055 * S],
      [L.rBrazier * 1.08, 0.105 * S],
      [L.rBrazier * 0.88, 0.115 * S],
      [L.rBrazier * 0.72, 0.055 * S],
      [0, 0.045 * S]
    ], 10));
    const bowlMesh = markNamedPart(makeMesh('war_brazier_bowl', bowlGeo, matIron));
    bowlMesh.position.set(L.brazierX, bowlY, L.brazierZ);
    animGroup.add(bowlMesh);
    bowlGeo.dispose();

    for (let i = 0; i < 3; i++) {
      const a = (i / 3) * Math.PI * 2 + 0.35;
      makeStrutBetween(
        `brazier_leg_${i + 1}`,
        [L.brazierX + Math.cos(a) * L.rBrazier * 0.72, bowlY + 0.03 * S, L.brazierZ + Math.sin(a) * L.rBrazier * 0.72],
        [L.brazierX + Math.cos(a) * L.rBrazier * 0.92, L.plinthTopY - 0.012 * S, L.brazierZ + Math.sin(a) * L.rBrazier * 0.92],
        [0.012 * S, 0.015 * S],
        matIron,
        { embed: 0.014 * S, radialSeg: 6, parent: animGroup }
      );
    }

    makeStrutBetween(
      'brazier_anchor_chain',
      [L.brazierX + L.rBrazier * 0.68, bowlY + 0.08 * S, L.brazierZ - 0.04 * S],
      [-0.06 * S, L.plinthTopY + 0.20 * S, 0.05 * S],
      [0.009 * S, 0.009 * S],
      matBrass,
      { embed: 0.014 * S, radialSeg: 6, parent: animGroup }
    );

    const emberGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(L.rBrazier * 0.68, {
      wSeg: 10, hSeg: 7, amp: 0.14, freq: 3.4, scaleX: 1.0, scaleY: 0.62, scaleZ: 1.0, seed: 19
    })));
    const emberMesh = markNamedPart(makeMesh('war_brazier_embers', emberGeo, matEmber, false));
    emberMesh.position.set(L.brazierX, bowlY + 0.095 * S, L.brazierZ);
    animGroup.add(emberMesh);
    emberGeo.dispose();

    // Propped Kite Shield on right side of plinth (hero asymmetry)
    const shieldH = 0.52 * S;
    const shieldGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
      [-0.17 * S, shieldH * 0.48],
      [0.17 * S, shieldH * 0.48],
      [0.155 * S, -0.04 * S],
      [0, -shieldH * 0.52],
      [-0.155 * S, -0.04 * S]
    ], 0.032 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 1 }));
    const shieldMesh = markNamedPart(makeMesh('siege_kite_shield', shieldGeo, matWood));
    const microYaw = -0.34 + (rand() - 0.5) * 0.05;
    shieldMesh.position.set(L.shieldX, L.plinthTopY + shieldH * 0.48, L.shieldZ);
    shieldMesh.rotation.set(-0.22, microYaw, 0.06);
    animGroup.add(shieldMesh);
    shieldGeo.dispose();

    const shieldBossGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [0.052 * S, 0],
      [0.042 * S, 0.020 * S],
      [0, 0.036 * S]
    ], 10));
    const shieldBoss = makeMesh('siege_shield_boss', shieldBossGeo, matBrass);
    shieldBoss.rotation.x = Math.PI * 0.5;
    shieldBoss.position.set(0, 0.04 * S, 0.020 * S);
    shieldMesh.add(shieldBoss);
    shieldBossGeo.dispose();

    mountSurfaceDecal('siege_shield_emblem', shieldMesh, matHeraldryDecal, [0.22 * S, 0.24 * S], {
      face: '+z',
      offsetUV: [0, 0.03 * S],
      surfaceOffset: 0.0045 * S,
      parent: shieldMesh
    });
  }

  rivetGeo.dispose();

  // 7. Standard Sockets & Colliders
  addSocket('front_entry', animGroup, [0, 0, L.rPlinth + 0.16 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.totalH, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });
  addSocket('slot_1', animGroup, [0, L.plinthTopY, L.rPlinth * 0.52], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider([plinthMesh, tierMesh], {
    name: 'col_banner_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([poleMesh, beamMesh, spearMesh], {
    name: 'col_banner_mast',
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