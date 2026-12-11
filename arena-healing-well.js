// Asset: arena_healing_well | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Stylized arena healing well with stepped stone plinth, carved water basin, spouts,
// optional twin-pillar rune archway with hanging lanterns, and levitating healing crystal core.

export const meta = {
  id: 'arena_healing_well',
  name: 'Arena Healing Well',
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
  sceneTags: ['arena', 'healing', 'well', 'fountain', 'shrine', 'trigger', 'fantasy', 'mana'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    vfx_origin: 'Center of the levitating healing crystal for aura particles and pulse rings',
    interior_socket: 'Center of the healing water pool for floating pickups or status VFX',
    top_stack: 'Crown apex of the archway keystone or central spire for crests or beacons',
    slot_1: 'Front-left stone ledge for placing potions, scrolls, or ritual props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'emerald_sanctuary',
      options: ['emerald_sanctuary', 'sunlit_marble', 'arcane_obsidian']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    basinRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.86,
      min: 0.70,
      max: 1.05,
      step: 0.05
    },
    pillarCount: {
      type: 'number',
      group: 'structure',
      default: 4,
      min: 2,
      max: 6,
      step: 2
    },
    hasArchCanopy: {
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
      label: 'Emerald Sanctuary Well',
      values: {
        colorway: 'emerald_sanctuary',
        accentColor: '',
        basinRadius: 0.86,
        pillarCount: 4,
        hasArchCanopy: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Marble Basin',
      values: {
        colorway: 'sunlit_marble',
        accentColor: '',
        basinRadius: 0.70,
        pillarCount: 2,
        hasArchCanopy: false,
        nightMode: false,
        scale: 0.80
      }
    },
    grand_max: {
      label: 'Grand Sunlit Shrine',
      values: {
        colorway: 'sunlit_marble',
        accentColor: '#FF9E2C',
        basinRadius: 1.05,
        pillarCount: 6,
        hasArchCanopy: true,
        nightMode: false,
        scale: 1.25
      }
    },
    night_or_state: {
      label: 'Moonlit Obsidian Well',
      values: {
        colorway: 'arcane_obsidian',
        accentColor: '#00E5FF',
        basinRadius: 0.90,
        pillarCount: 4,
        hasArchCanopy: true,
        nightMode: true,
        scale: 1.05
      }
    },
    alt_silhouette: {
      label: 'Open Rune Ring Fountain',
      values: {
        colorway: 'arcane_obsidian',
        accentColor: '#FF3B6B',
        basinRadius: 0.95,
        pillarCount: 6,
        hasArchCanopy: false,
        nightMode: false,
        scale: 1.0
      }
    }
  },
  relatedAssets: [
    'arena_mana_pylon',
    'healing_potion_chalice',
    'stone_arena_brazier',
    'victory_laurel_pedestal'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, rand,
    mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeBeveledExtrude, makeTaperedTube,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    inferSpatialPropRoleProfile, registerStyleUpdater, registerMaterialEffect,
    markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['emerald_sanctuary', 'sunlit_marble', 'arcane_obsidian'], 'emerald_sanctuary');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const basinRadius = clamp(options.basinRadius, 0.70, 1.05, 0.86);
  const rawPillars = clampInt(options.pillarCount, 2, 6, 4);
  const pillarCount = rawPillars <= 2 ? 2 : rawPillars <= 4 ? 4 : 6;
  const hasArchCanopy = options.hasArchCanopy !== undefined ? Boolean(options.hasArchCanopy) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, basinRadius, pillarCount, hasArchCanopy, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: 'interactive_prop',
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    emerald_sanctuary: {
      stone: '#7C858F',
      trimStone: '#9DA6B0',
      brass: '#D4A24C',
      iron: '#3D4550',
      moss: '#48994B',
      water: '#2CE6B8',
      core: '#40FFB5',
      lantern: '#FF9E2C'
    },
    sunlit_marble: {
      stone: '#DDD6C8',
      trimStone: '#EFE9DC',
      brass: '#E0AE49',
      iron: '#555D69',
      moss: '#56A846',
      water: '#38D9F5',
      core: '#FFE066',
      lantern: '#FF9E2C'
    },
    arcane_obsidian: {
      stone: '#434A57',
      trimStone: '#626C7D',
      brass: '#C99B4E',
      iron: '#282E38',
      moss: '#3A7D6C',
      water: '#00D4FF',
      core: '#00E5FF',
      lantern: '#FF4D8D'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.emerald_sanctuary;
  const coreHex = resolveHex(accentColor, pal.core);
  const waterHex = resolveHex(accentColor, pal.water);

  const S = scaleVal;
  const rBasin = basinRadius * S;
  const rPlinthLow = rBasin + 0.34 * S;
  const rPlinthHigh = rBasin + 0.16 * S;
  const plinthLowH = 0.14 * S;
  const plinthHighH = 0.12 * S;
  const basinBaseY = plinthLowH + plinthHighH;
  const basinH = 0.56 * S;
  const rimY = basinBaseY + basinH;
  const waterY = rimY - 0.11 * S;
  const rInnerPool = rBasin * 0.78;
  const rSpire = Math.max(0.16 * S, rBasin * 0.22);
  const spireTopY = rimY + 0.38 * S;
  const coreY = spireTopY + 0.36 * S;
  const rCore = 0.14 * S;
  const archSpanX = rBasin * 0.94;
  const archColH = 1.24 * S;
  const archApexY = rimY + archColH + 0.42 * S;

  const L = strictLayout({
    S, rBasin, rPlinthLow, rPlinthHigh, plinthLowH, plinthHighH,
    basinBaseY, basinH, rimY, waterY, rInnerPool, rSpire, spireTopY,
    coreY, rCore, archSpanX, archColH, archApexY, pillarCount, hasArchCanopy
  });

  const matStone = makeMat('mat_well_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: Math.max(0.86, roleProfile.roughnessLadder.primary || 0.88),
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone',
    weathering: 'subtle'
  });
  const matTrimStone = makeMat('mat_well_trim_stone', 'secondary_trim', {
    color: pal.trimStone,
    roughness: 0.78,
    metalness: 0.04,
    microTexture: true,
    microKind: 'stone'
  });
  const matBrass = makeMat('mat_well_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_well_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.84
  });
  const matMoss = makeMat('mat_well_moss', 'cloth_accent', {
    color: pal.moss,
    roughness: 0.84,
    metalness: 0.02,
    microTexture: true,
    microKind: 'bark'
  });
  const matWater = makeMat('mat_well_water', 'glass_clear', {
    color: waterHex,
    roughness: 0.10,
    metalness: 0.12,
    emissive: waterHex,
    emissiveIntensity: nightMode ? 0.55 : 0.16,
    dayEmissive: waterHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: waterHex,
    nightEmissiveIntensity: 0.55,
    nightUseAccent: true
  });
  const matCore = makeMat('mat_well_core', 'emissive_core', {
    color: coreHex,
    roughness: 0.12,
    metalness: 0.18,
    emissive: coreHex,
    emissiveIntensity: nightMode ? 1.45 : 0.38,
    dayEmissive: coreHex,
    dayEmissiveIntensity: 0.38,
    nightEmissive: coreHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matLantern = makeMat('mat_well_lantern', 'emissive_core', {
    color: pal.lantern,
    roughness: 0.14,
    metalness: 0.10,
    emissive: pal.lantern,
    emissiveIntensity: nightMode ? 1.35 : 0.22,
    dayEmissive: pal.lantern,
    dayEmissiveIntensity: 0.22,
    nightEmissive: pal.lantern,
    nightEmissiveIntensity: 1.35
  });

  registerMaterialEffect(matCore, { pulseHz: 0.85, pulseAmpRange: [0.85, 1.25] });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.emerald_sanctuary;
    const cHex = rHex(applied.accentColor, p.core);
    const wHex = rHex(applied.accentColor, p.water);
    if (matByName.mat_well_stone) matByName.mat_well_stone.color.set(p.stone);
    if (matByName.mat_well_trim_stone) matByName.mat_well_trim_stone.color.set(p.trimStone);
    if (matByName.mat_well_brass) matByName.mat_well_brass.color.set(p.brass);
    if (matByName.mat_well_iron) matByName.mat_well_iron.color.set(p.iron);
    if (matByName.mat_well_moss) matByName.mat_well_moss.color.set(p.moss);
    if (matByName.mat_well_water) {
      matByName.mat_well_water.color.set(wHex);
      setDayEmissive(matByName.mat_well_water, wHex, 0.16);
      setNightEmissive(matByName.mat_well_water, wHex, 0.55);
    }
    if (matByName.mat_well_core) {
      matByName.mat_well_core.color.set(cHex);
      setDayEmissive(matByName.mat_well_core, cHex, 0.38);
      setNightEmissive(matByName.mat_well_core, cHex, 1.45);
    }
    if (matByName.mat_well_lantern) {
      matByName.mat_well_lantern.color.set(p.lantern);
      setDayEmissive(matByName.mat_well_lantern, p.lantern, 0.22);
      setNightEmissive(matByName.mat_well_lantern, p.lantern, 1.35);
    }
  });

  // 1. Stepped octagonal stone plinths (watertight lathe solids)
  const plinthLowGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, 0],
    [L.rPlinthLow, 0],
    [L.rPlinthLow, L.plinthLowH * 0.72],
    [L.rPlinthLow - 0.03 * S, L.plinthLowH],
    [0, L.plinthLowH]
  ], 8)));
  const plinthLow = markNamedPart(makeMesh('well_plinth_lower', plinthLowGeo, matStone));
  animGroup.add(plinthLow);
  plinthLowGeo.dispose();

  const plinthHighGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, L.plinthLowH - 0.01 * S],
    [L.rPlinthHigh, L.plinthLowH - 0.01 * S],
    [L.rPlinthHigh, L.basinBaseY - 0.025 * S],
    [L.rPlinthHigh - 0.028 * S, L.basinBaseY],
    [0, L.basinBaseY]
  ], 8)));
  const plinthHigh = markNamedPart(makeMesh('well_plinth_upper', plinthHighGeo, matTrimStone));
  animGroup.add(plinthHigh);
  plinthHighGeo.dispose();

  // Front (+Z) & Back (-Z) stepped stone thresholds
  const stepLowGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, L.plinthLowH * 0.92, 0.26 * S, 0.016 * S, 2, 2.5));
  const stepHighGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, L.plinthHighH * 0.92, 0.20 * S, 0.014 * S, 2, 2.5));
  for (const sz of [1, -1]) {
    const tag = sz > 0 ? 'front' : 'back';
    const sLow = makeMesh(`well_step_low_${tag}`, stepLowGeo, matTrimStone);
    sLow.position.set(0, L.plinthLowH * 0.46, sz * (L.rPlinthLow * 0.92 + 0.06 * S));
    animGroup.add(sLow);

    const sHigh = makeMesh(`well_step_high_${tag}`, stepHighGeo, matStone);
    sHigh.position.set(0, L.plinthLowH + L.plinthHighH * 0.46, sz * (L.rPlinthHigh * 0.92 + 0.03 * S));
    animGroup.add(sHigh);
  }
  stepLowGeo.dispose();
  stepHighGeo.dispose();

  // 2. Sculpted hollowed stone fountain basin
  const basinGeo = makeLatheProfile([
    [0, L.basinBaseY - 0.015 * S],
    [L.rBasin * 0.82, L.basinBaseY - 0.015 * S],
    [L.rBasin * 0.90, L.basinBaseY + L.basinH * 0.16],
    [L.rBasin * 0.96, L.basinBaseY + L.basinH * 0.56],
    [L.rBasin * 1.03, L.basinBaseY + L.basinH * 0.84],
    [L.rBasin * 1.01, L.rimY],
    [L.rInnerPool + 0.02 * S, L.rimY],
    [L.rInnerPool, L.rimY - 0.03 * S],
    [L.rInnerPool * 0.96, L.basinBaseY + 0.12 * S],
    [0, L.basinBaseY + 0.12 * S]
  ], 16, null, 34);
  const basinMesh = markNamedPart(makeMesh('well_basin', basinGeo, matStone));
  animGroup.add(basinMesh);
  basinGeo.dispose();

  // Ornamental brass belt & 8 chunky rivets around basin waist
  const waistBandGeo = new THREE.TorusGeometry(L.rBasin * 0.965, 0.022 * S, 8, 24);
  const waistBand = markNamedPart(makeMesh('well_basin_brass_band', waistBandGeo, matBrass));
  waistBand.rotation.x = Math.PI / 2;
  waistBand.position.y = L.basinBaseY + L.basinH * 0.54;
  animGroup.add(waistBand);
  waistBandGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.020 * S, 8, 6);
  for (let i = 0; i < 8; i++) {
    const ang = (i / 8) * Math.PI * 2 + Math.PI / 8;
    const rv = makeMesh(`well_waist_rivet_${i + 1}`, rivetGeo, matBrass);
    rv.position.set(Math.sin(ang) * L.rBasin * 0.985, L.basinBaseY + L.basinH * 0.54, Math.cos(ang) * L.rBasin * 0.985);
    animGroup.add(rv);
  }
  rivetGeo.dispose();

  // 3. Luminous healing water pool + concentric ripple ring
  const waterGeo = makeLatheProfile([
    [0, L.waterY - 0.06 * S],
    [L.rInnerPool * 0.98, L.waterY - 0.06 * S],
    [L.rInnerPool * 0.98, L.waterY],
    [0, L.waterY]
  ], 24);
  const waterMesh = markNamedPart(makeMesh('well_water_pool', waterGeo, matWater, false));
  animGroup.add(waterMesh);
  waterGeo.dispose();

  const rippleGeo = new THREE.TorusGeometry(L.rInnerPool * 0.58, 0.012 * S, 8, 28);
  const rippleRing = makeMesh('well_water_ripple_ring', rippleGeo, matCore, false);
  rippleRing.rotation.x = Math.PI / 2;
  rippleRing.position.y = L.waterY + 0.008 * S;
  animGroup.add(rippleRing);
  rippleGeo.dispose();

  // 4. Central sculpted water spire + 4 brass nozzles & pouring healing streams
  const spireGeo = makeLatheProfile([
    [0, L.basinBaseY + 0.10 * S],
    [L.rSpire * 1.15, L.basinBaseY + 0.10 * S],
    [L.rSpire * 0.92, L.waterY + 0.06 * S],
    [L.rSpire * 0.68, L.rimY + 0.06 * S],
    [L.rSpire * 0.96, L.rimY + 0.22 * S],
    [L.rSpire * 0.86, L.spireTopY - 0.04 * S],
    [L.rSpire * 0.52, L.spireTopY],
    [0, L.spireTopY]
  ], 12, null, 32);
  const spireMesh = markNamedPart(makeMesh('well_center_spire', spireGeo, matTrimStone));
  animGroup.add(spireMesh);
  spireGeo.dispose();

  const spireCollarGeo = new THREE.TorusGeometry(L.rSpire * 0.92, 0.020 * S, 8, 18);
  const spireCollar = makeMesh('well_spire_collar', spireCollarGeo, matBrass);
  spireCollar.rotation.x = Math.PI / 2;
  spireCollar.position.y = L.rimY + 0.20 * S;
  animGroup.add(spireCollar);
  spireCollarGeo.dispose();

  const nozzleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.056 * S, 0.085 * S, 0.012 * S, 2, 2.4));
  const streamY0 = L.rimY + 0.20 * S;
  for (let i = 0; i < 4; i++) {
    const ang = (i / 4) * Math.PI * 2 + Math.PI / 4;
    const dx = Math.sin(ang);
    const dz = Math.cos(ang);
    const nozzle = makeMesh(`well_spout_nozzle_${i + 1}`, nozzleGeo, matBrass);
    nozzle.position.set(dx * (L.rSpire * 0.90), streamY0, dz * (L.rSpire * 0.90));
    nozzle.rotation.y = ang;
    animGroup.add(nozzle);

    const rStart = L.rSpire * 0.98;
    const rEnd = L.rInnerPool * 0.58;
    const streamPts = [
      [dx * rStart, streamY0, dz * rStart],
      [dx * (rStart + (rEnd - rStart) * 0.35), streamY0 - 0.03 * S, dz * (rStart + (rEnd - rStart) * 0.35)],
      [dx * (rStart + (rEnd - rStart) * 0.72), L.waterY + 0.14 * S, dz * (rStart + (rEnd - rStart) * 0.72)],
      [dx * rEnd, L.waterY - 0.015 * S, dz * rEnd]
    ];
    const streamGeo = makeTaperedTube(streamPts, [0.018 * S, 0.016 * S, 0.014 * S, 0.022 * S], 10, 8, {
      profile: 'round', capEnds: true
    });
    const stream = makeMesh(`well_water_stream_${i + 1}`, streamGeo, matWater, false);
    animGroup.add(stream);
    streamGeo.dispose();
  }
  nozzleGeo.dispose();

  // 5. Levitating healing crystal energy core (standard core_pivot contract)
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.035 * S, bobHz: 0.8 }
  }));

  const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, -L.rCore * 1.65],
    [L.rCore * 0.78, -L.rCore * 0.30],
    [L.rCore * 0.94, L.rCore * 0.15],
    [0, L.rCore * 1.80]
  ], 6)));
  const crystalMesh = markNamedPart(makeMesh('well_healing_crystal', crystalGeo, matCore, false));
  crystalMesh.userData.allowFloat = true;
  corePivot.add(crystalMesh);
  crystalGeo.dispose();

  const haloGeo = new THREE.TorusGeometry(L.rCore * 1.65, 0.014 * S, 8, 24);
  const haloMesh = makeMesh('well_core_halo_ring', haloGeo, matBrass, false);
  haloMesh.rotation.set(Math.PI * 0.34, 0, Math.PI * 0.12);
  haloMesh.userData.allowFloat = true;
  corePivot.add(haloMesh);
  haloGeo.dispose();

  const shardGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.038 * S, 0)));
  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * Math.PI * 2;
    const shard = makeMesh(`well_core_shard_${i + 1}`, shardGeo, matCore, false);
    shard.position.set(Math.sin(a) * L.rCore * 1.85, (i - 1) * 0.045 * S, Math.cos(a) * L.rCore * 1.85);
    shard.rotation.set(0.35 * i, a, 0.25);
    shard.userData.allowFloat = true;
    corePivot.add(shard);
  }
  shardGeo.dispose();

  // 6. Structure knob A: Outer rune bollard pylons (2 / 4 / 6)
  const pylonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.15 * S, 0.44 * S, 0.15 * S, 0.018 * S, 2, 2.4, 0.84));
  const pylonCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.095 * S, 0],
    [0.088 * S, 0.04 * S],
    [0.045 * S, 0.095 * S],
    [0, 0.11 * S]
  ], 8));
  const pylonRuneGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, 0.14 * S, 0.022 * S, 0.006 * S, 1, 2.8));

  const pylonAngles = [];
  if (L.pillarCount === 2) {
    pylonAngles.push(Math.PI * 0.25, -Math.PI * 0.75);
  } else if (L.pillarCount === 4) {
    pylonAngles.push(Math.PI * 0.25, Math.PI * 0.75, -Math.PI * 0.75, -Math.PI * 0.25);
  } else {
    for (let i = 0; i < 6; i++) {
      pylonAngles.push((i / 6) * Math.PI * 2 + Math.PI / 6);
    }
  }

  const rPylonRing = L.rPlinthHigh * 0.88;
  for (let i = 0; i < pylonAngles.length; i++) {
    const ang = pylonAngles[i];
    const px = Math.sin(ang) * rPylonRing;
    const pz = Math.cos(ang) * rPylonRing;
    const pyBase = L.basinBaseY - 0.015 * S;

    const pylon = makeMesh(`well_rune_pylon_${i + 1}`, pylonGeo, matTrimStone);
    pylon.position.set(px, pyBase + 0.22 * S, pz);
    pylon.rotation.y = ang + (rand() - 0.5) * 0.05;
    animGroup.add(pylon);

    const cap = makeMesh(`well_pylon_cap_${i + 1}`, pylonCapGeo, matBrass);
    cap.position.set(px, pyBase + 0.43 * S, pz);
    cap.rotation.y = ang;
    animGroup.add(cap);

    const rune = makeMesh(`well_pylon_rune_${i + 1}`, pylonRuneGeo, matCore, false);
    rune.position.set(px + Math.sin(ang) * 0.068 * S, pyBase + 0.24 * S, pz + Math.cos(ang) * 0.068 * S);
    rune.rotation.y = ang;
    animGroup.add(rune);
  }
  pylonGeo.dispose();
  pylonCapGeo.dispose();
  pylonRuneGeo.dispose();

  // 7. Structure knob B: Twin-pillar stone archway with keystone & hanging brass lanterns
  const archNodes = [];
  if (L.hasArchCanopy) {
    const colGeo = makeLatheProfile([
      [0, -0.02 * S],
      [0.135 * S, -0.02 * S],
      [0.125 * S, 0.08 * S],
      [0.092 * S, 0.16 * S],
      [0.080 * S, L.archColH - 0.14 * S],
      [0.120 * S, L.archColH - 0.05 * S],
      [0.130 * S, L.archColH + 0.02 * S],
      [0, L.archColH + 0.02 * S]
    ], 10, null, 34);

    for (const sx of [-1, 1]) {
      const col = markNamedPart(makeMesh(`well_arch_column_${sx > 0 ? 'l' : 'r'}`, colGeo, matTrimStone));
      col.position.set(sx * L.archSpanX, L.rimY - 0.02 * S, 0);
      animGroup.add(col);
      archNodes.push(col);
    }
    colGeo.dispose();

    const archPts = [];
    const archSteps = 12;
    for (let i = 0; i <= archSteps; i++) {
      const t = i / archSteps;
      const theta = Math.PI * (1 - t);
      const ax = Math.cos(theta) * L.archSpanX;
      const ay = L.rimY + L.archColH - 0.03 * S + Math.sin(theta) * (L.archApexY - (L.rimY + L.archColH));
      archPts.push([ax, ay, 0]);
    }
    const archGeo = makeTaperedTube(archPts, 0.082 * S, 18, 8, {
      profile: 'rect', aspect: 1.18, capEnds: true
    });
    const archBeam = markNamedPart(makeMesh('well_arch_beam', archGeo, matStone));
    animGroup.add(archBeam);
    archNodes.push(archBeam);
    archGeo.dispose();

    const keystonePts = [
      [-0.13 * S, 0.14 * S],
      [0.13 * S, 0.14 * S],
      [0.095 * S, -0.11 * S],
      [0, -0.15 * S],
      [-0.095 * S, -0.11 * S]
    ];
    const keystoneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(keystonePts, 0.22 * S, 0.016 * S, {
      axis: 'z', cornerRadius: 0.014 * S, bevelSegments: 2
    }));
    const keystone = markNamedPart(makeMesh('well_arch_keystone', keystoneGeo, matTrimStone));
    keystone.position.set(0, L.archApexY + 0.02 * S, 0);
    animGroup.add(keystone);
    archNodes.push(keystone);
    keystoneGeo.dispose();

    const finialGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.068 * S, 0)));
    const finial = makeMesh('well_arch_finial', finialGeo, matBrass);
    finial.position.set(0, L.archApexY + 0.20 * S, 0);
    animGroup.add(finial);
    archNodes.push(finial);
    finialGeo.dispose();

    // Hanging brass lanterns suspended from the arch via makeStrutBetween chains
    const lanternCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [0.068 * S, 0], [0.048 * S, 0.055 * S], [0, 0.075 * S]
    ], 8));
    const lanternGlowGeo = makeSmoothBlob(0.044 * S, { wSeg: 10, hSeg: 8, amp: 0.02, scaleY: 1.25, seed: 3 });

    for (const sx of [-1, 1]) {
      const lx = sx * L.archSpanX * 0.62;
      const topY = L.rimY + L.archColH + Math.sin(Math.acos(0.62)) * (L.archApexY - (L.rimY + L.archColH)) - 0.02 * S;
      const lanY = topY - 0.24 * S;
      const tag = sx > 0 ? 'l' : 'r';

      const chain = makeStrutBetween(`well_lantern_chain_${tag}`, [lx, topY, 0], [lx, lanY + 0.05 * S, 0], 0.012 * S, matIron, {
        embed: 0.018 * S, radialSeg: 6, parent: animGroup
      });
      archNodes.push(chain);

      const lCap = makeMesh(`well_lantern_cap_${tag}`, lanternCapGeo, matBrass);
      lCap.position.set(lx, lanY + 0.03 * S, 0);
      animGroup.add(lCap);

      const lGlow = makeMesh(`well_lantern_glow_${tag}`, lanternGlowGeo, matLantern, false);
      lGlow.position.set(lx, lanY - 0.015 * S, 0);
      animGroup.add(lGlow);
    }
    lanternCapGeo.dispose();
    lanternGlowGeo.dispose();
  }

  // 8. Hero asymmetry & 4-view storytelling details (moss clusters, offering chalice, rear brass valve)
  const mossGeo = makeSmoothBlob(0.11 * S, { wSeg: 10, hSeg: 8, amp: 0.16, freq: 3.2, scaleX: 1.35, scaleY: 0.55, scaleZ: 1.10, seed: 11 });
  const mossPositions = [
    [-L.rBasin * 0.86, L.basinBaseY + 0.04 * S, L.rBasin * 0.52, 0.85],
    [L.rBasin * 0.76, L.basinBaseY + 0.03 * S, -L.rBasin * 0.68, 1.0],
    [-L.rBasin * 0.62, L.rimY - 0.01 * S, -L.rBasin * 0.72, 0.65]
  ];
  for (let i = 0; i < mossPositions.length; i++) {
    const [mx, my, mz, ms] = mossPositions[i];
    const moss = makeMesh(`well_moss_clump_${i + 1}`, mossGeo, matMoss);
    moss.position.set(mx, my, mz);
    moss.scale.setScalar(ms);
    moss.rotation.y = i * 1.4;
    animGroup.add(moss);
  }
  mossGeo.dispose();

  // Asymmetric brass offering chalice on front-right basin rim
  const chaliceGeo = makeLatheProfile([
    [0, 0], [0.052 * S, 0], [0.042 * S, 0.025 * S], [0.020 * S, 0.055 * S],
    [0.022 * S, 0.095 * S], [0.064 * S, 0.135 * S], [0.058 * S, 0.165 * S],
    [0.046 * S, 0.165 * S], [0.042 * S, 0.120 * S], [0, 0.115 * S]
  ], 12);
  const chalice = markNamedPart(makeMesh('well_offering_chalice', chaliceGeo, matBrass));
  chalice.position.set(-L.rBasin * 0.64, L.rimY - 0.008 * S, L.rBasin * 0.64);
  animGroup.add(chalice);
  chaliceGeo.dispose();

  // Rear (-Z) brass drain grate & valve wheel for back_34 polish
  const rearPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.22 * S, 0.036 * S, 0.010 * S, 2, 2.6));
  const rearPlate = makeMesh('well_rear_valve_plate', rearPlateGeo, matIron);
  rearPlate.position.set(0, L.basinBaseY + L.basinH * 0.42, -(L.rBasin * 0.94));
  animGroup.add(rearPlate);
  rearPlateGeo.dispose();

  const valveWheelGeo = new THREE.TorusGeometry(0.062 * S, 0.012 * S, 8, 16);
  const valveWheel = makeMesh('well_rear_valve_wheel', valveWheelGeo, matBrass);
  valveWheel.position.set(0, L.basinBaseY + L.basinH * 0.42, -(L.rBasin * 0.94 + 0.026 * S));
  animGroup.add(valveWheel);
  valveWheelGeo.dispose();

  // 9. Front & rear circular healing crest decals (clipCircle + shape: 'circle')
  const matCrestDecal = makeCanvasDecal('mat_well_crest_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B323D';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.48, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 14;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#40FFB5';
    ctx2d.fillRect(w * 0.43, h * 0.24, w * 0.14, h * 0.52);
    ctx2d.fillRect(w * 0.24, h * 0.43, w * 0.52, h * 0.14);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('HP', w * 0.5, h * 0.87, w * 0.5);
  }, {
    size: 256,
    clipCircle: true,
    roughness: 0.30,
    metalness: 0.24,
    dayEmissive: coreHex,
    dayEmissiveIntensity: 0.14,
    nightEmissive: coreHex,
    nightEmissiveIntensity: 0.65,
    nightUseAccent: true
  });

  const frontPlaqueGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.135 * S, 0], [0.130 * S, 0.024 * S], [0.115 * S, 0.032 * S], [0, 0.032 * S]
  ], 16));
  const frontPlaque = markNamedPart(makeMesh('well_front_medallion', frontPlaqueGeo, matBrass));
  frontPlaque.rotation.x = Math.PI / 2;
  frontPlaque.position.set(0, L.basinBaseY + L.basinH * 0.52, L.rBasin * 0.96);
  animGroup.add(frontPlaque);
  frontPlaqueGeo.dispose();

  mountSurfaceDecal('well_front_crest_decal', frontPlaque, matCrestDecal, [0.20 * S, 0.20 * S], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 10. Sockets & Analytical Colliders
  addSocket('vfx_origin', corePivot, [0, 0, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_impact']
  });
  addSocket('interior_socket', animGroup, [0, L.waterY + 0.02 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.hasArchCanopy ? L.archApexY + 0.26 * S : L.spireTopY + 0.02 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [L.rBasin * 0.64, L.rimY, L.rBasin * 0.64], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([plinthLow, plinthHigh, basinMesh], {
    name: 'col_well_basin',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (L.hasArchCanopy && archNodes.length > 0) {
    addAutoCollider(archNodes, {
      name: 'col_well_arch',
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