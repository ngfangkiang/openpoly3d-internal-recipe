// Asset: dungeon_pit_trap | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'dungeon_pit_trap',
  name: 'Dungeon Pit Trap',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.95,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'kinetic_trap', 'hinged_doors', 'customizable_colorway'],
  sceneTags: ['dungeon', 'trap', 'pit', 'spikes', 'hazard', 'fantasy', 'mechanism'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 28, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of pit cavity floor for status VFX, hazards, or fallen loot',
    top_stack: 'Center above closed trapdoors for bait chests or decoy props',
    slot_1: 'Front rim trigger plate for arcane rune VFX or tripwire anchors'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'ancient_crypt',
      options: ['ancient_crypt', 'mossy_ruin', 'volcanic_forge']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    pitWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.44,
      min: 1.10,
      max: 1.80,
      step: 0.05
    },
    hasSpikes: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.35,
      min: 0.0,
      max: 1.0,
      step: 0.05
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
      label: 'Ancient Crypt Pit Trap',
      values: { colorway: 'ancient_crypt', accentColor: '', pitWidth: 1.44, hasSpikes: true, openAmount: 0.35, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Concealed Cellar Hatch',
      values: { colorway: 'mossy_ruin', accentColor: '', pitWidth: 1.15, hasSpikes: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Forge Spike Pit',
      values: { colorway: 'volcanic_forge', accentColor: '', pitWidth: 1.80, hasSpikes: true, openAmount: 0.85, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Arcane Armed Pit Trap',
      values: { colorway: 'ancient_crypt', accentColor: '#00E5FF', pitWidth: 1.50, hasSpikes: true, openAmount: 0.55, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Empty Ruin Pit',
      values: { colorway: 'mossy_ruin', accentColor: '#3FB950', pitWidth: 1.65, hasSpikes: false, openAmount: 0.65, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'dungeon_floor_pressure_plate',
    'wall_mounted_dart_trap',
    'iron_dungeon_lever',
    'hanging_iron_cage'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeCogPoints, makeLatheProfile, makeFaceted,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['ancient_crypt', 'mossy_ruin', 'volcanic_forge'], 'ancient_crypt');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const pitWidth = clamp(options.pitWidth, 1.10, 1.80, 1.44);
  const hasSpikes = options.hasSpikes !== undefined ? Boolean(options.hasSpikes) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.35);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, pitWidth, hasSpikes, openAmount, nightMode, scale: scaleVal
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
    ancient_crypt: {
      stone: '#6F7784', stoneDark: '#484F5A', wood: '#7C5332',
      iron: '#363C46', brass: '#CFA049', steel: '#B4C0CC', rune: '#FF9E2C'
    },
    mossy_ruin: {
      stone: '#6D7A6E', stoneDark: '#47524A', wood: '#6A4E34',
      iron: '#3A4240', brass: '#B89B54', steel: '#A8B6B4', rune: '#3FB950'
    },
    volcanic_forge: {
      stone: '#4B4850', stoneDark: '#2E2B33', wood: '#5A3A28',
      iron: '#2C3038', brass: '#D98A3C', steel: '#C0C8D4', rune: '#FF3B6B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.ancient_crypt;
  const runeHex = resolveHex(accentColor, pal.rune);

  const S = scaleVal;
  const baseW = pitWidth * S;
  const baseD = pitWidth * 0.94 * S;
  const skirtH = 0.072 * S;
  const frameH = 0.38 * S;
  const topY = skirtH + frameH;
  const rimW = 0.19 * S;
  const cavityW = baseW - rimW * 2;
  const cavityD = baseD - rimW * 2;
  const cavityHalfW = cavityW * 0.5;
  const cavityHalfD = cavityD * 0.5;
  const cavityDepth = 0.31 * S;
  const pitFloorY = topY - cavityDepth;
  const leafThick = 0.042 * S;
  const leafW = cavityHalfW - 0.012 * S;
  const leafD = cavityD - 0.018 * S;
  const doorHingeY = topY;
  const leverX = baseW * 0.5 + 0.055 * S;
  const leverY = skirtH + frameH * 0.62;
  const leverZ = baseD * 0.16;

  const L = strictLayout({
    S, baseW, baseD, skirtH, frameH, topY, rimW,
    cavityW, cavityD, cavityHalfW, cavityHalfD, cavityDepth, pitFloorY,
    leafThick, leafW, leafD, doorHingeY, leverX, leverY, leverZ,
    hasSpikes, smoothness: roleProfile.smoothness || 2.4
  });

  const matStone = makeMat('mat_pit_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: 'subtle'
  });
  const matStoneDark = makeMat('mat_pit_stone_dark', 'stone_mineral', {
    color: pal.stoneDark, roughness: 0.91, metalness: 0.03, weathering: 'subtle'
  });
  const matWood = makeMat('mat_pit_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, weathering: 'subtle'
  });
  const matIron = makeMat('mat_pit_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_pit_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.92
  });
  const matSteel = makeMat('mat_pit_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matRune = makeMat('mat_pit_rune', 'emissive_core', {
    color: runeHex, roughness: 0.14, metalness: 0.12,
    emissive: runeHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
    dayEmissive: runeHex, dayEmissiveIntensity: 0.28,
    nightEmissive: runeHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matRuneDecal = makeCanvasDecal('mat_pit_rune_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252A32';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#CFA049';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.strokeStyle = '#FF9E2C';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.20, h * 0.50);
    ctx2d.lineTo(w * 0.35, h * 0.24);
    ctx2d.lineTo(w * 0.50, h * 0.50);
    ctx2d.lineTo(w * 0.35, h * 0.76);
    ctx2d.closePath();
    ctx2d.moveTo(w * 0.50, h * 0.50);
    ctx2d.lineTo(w * 0.65, h * 0.24);
    ctx2d.lineTo(w * 0.80, h * 0.50);
    ctx2d.lineTo(w * 0.65, h * 0.76);
    ctx2d.closePath();
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFE082';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.50, h * 0.50, 9, 0, Math.PI * 2);
    ctx2d.fill();
  }, {
    width: 256, height: 128, roughness: 0.36, metalness: 0.22,
    dayEmissive: runeHex, dayEmissiveIntensity: 0.22,
    nightEmissive: runeHex, nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.ancient_crypt;
    const rColor = rHex(applied.accentColor, p.rune);
    if (matByName.mat_pit_stone) matByName.mat_pit_stone.color.set(p.stone);
    if (matByName.mat_pit_stone_dark) matByName.mat_pit_stone_dark.color.set(p.stoneDark);
    if (matByName.mat_pit_wood) matByName.mat_pit_wood.color.set(p.wood);
    if (matByName.mat_pit_iron) matByName.mat_pit_iron.color.set(p.iron);
    if (matByName.mat_pit_brass) matByName.mat_pit_brass.color.set(p.brass);
    if (matByName.mat_pit_steel) matByName.mat_pit_steel.color.set(p.steel);
    if (matByName.mat_pit_rune) {
      matByName.mat_pit_rune.color.set(rColor);
      setDayEmissive(matByName.mat_pit_rune, rColor, 0.28);
      setNightEmissive(matByName.mat_pit_rune, rColor, 1.45);
    }
    if (matByName.mat_pit_rune_decal) {
      setDayEmissive(matByName.mat_pit_rune_decal, rColor, 0.22);
      setNightEmissive(matByName.mat_pit_rune_decal, rColor, 1.15);
    }
  });

  // Primary stone plinth skirt + hollow recessed pit frame
  const skirtGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.baseW + 0.072 * S, L.skirtH, L.baseD + 0.072 * S, 0.018 * S, 2, L.smoothness, 0.97
  ));
  const skirtMesh = markNamedPart(makeMesh('pit_stone_skirt', skirtGeo, matStoneDark));
  skirtMesh.position.set(0, L.skirtH * 0.5, 0);
  animGroup.add(skirtMesh);
  skirtGeo.dispose();

  const frameGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
    L.baseW, L.frameH, L.baseD, L.rimW, L.cavityDepth, 0.020 * S, { upAxis: '+y' }
  ));
  const frameMesh = markNamedPart(makeMesh('pit_stone_frame', frameGeo, matStone));
  frameMesh.position.set(0, L.skirtH + L.frameH * 0.5, 0);
  animGroup.add(frameMesh);
  frameGeo.dispose();

  const pitFloorGeo = makeRoundedBox(L.cavityW - 0.012 * S, 0.026 * S, L.cavityD - 0.012 * S, 0.008 * S, 1, 2.5);
  const pitFloorMesh = markNamedPart(makeMesh('pit_cavity_floor', pitFloorGeo, matStoneDark));
  pitFloorMesh.position.set(0, L.pitFloorY + 0.006 * S, 0);
  animGroup.add(pitFloorMesh);
  pitFloorGeo.dispose();

  // Corner masonry bollards, iron corner clamps, and rune studs
  const bollardGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.rimW + 0.028 * S, L.frameH + 0.036 * S, L.rimW + 0.028 * S, 0.018 * S, 2, L.smoothness, 0.94
  ));
  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.rimW + 0.044 * S, 0.048 * S, L.rimW + 0.044 * S, 0.010 * S, 1, 2.8
  ));
  const cornerRuneGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0)));
  const rRiv = 0.013 * S;
  const rivetGeo = new THREE.SphereGeometry(rRiv, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const cx = sx * (L.baseW * 0.5 - L.rimW * 0.5);
      const cz = sz * (L.baseD * 0.5 - L.rimW * 0.5);

      const bollard = makeMesh(`pit_corner_bollard_${tag}`, bollardGeo, matStone);
      bollard.position.set(cx, L.skirtH + L.frameH * 0.5 + 0.014 * S, cz);
      bollard.rotation.y = (rand() - 0.5) * 0.04;
      animGroup.add(bollard);

      const clampBand = makeMesh(`pit_corner_clamp_${tag}`, clampGeo, matIron);
      clampBand.position.set(cx, L.skirtH + L.frameH * 0.78, cz);
      animGroup.add(clampBand);

      const cornerRune = makeMesh(`pit_corner_rune_${tag}`, cornerRuneGeo, matRune, false);
      cornerRune.position.set(cx, L.topY + 0.036 * S, cz);
      cornerRune.scale.set(1.0, 0.55, 1.0);
      animGroup.add(cornerRune);

      const riv = makeMesh(`pit_corner_rivet_${tag}`, rivetGeo, matBrass);
      riv.position.set(cx + sx * (L.rimW * 0.5 + 0.024 * S), L.skirtH + L.frameH * 0.78, cz + sz * (L.rimW * 0.5 + 0.012 * S));
      animGroup.add(riv);
    }
  }
  bollardGeo.dispose(); clampGeo.dispose(); cornerRuneGeo.dispose();

  // Front arcane warning plaque (+Z) and back iron counterweight housing (-Z)
  const plaqueGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.22 * S, 0.085 * S], [0.22 * S, 0.085 * S], [0.19 * S, -0.085 * S], [-0.19 * S, -0.085 * S]],
    0.032 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 1 }
  ));
  const frontPlaque = markNamedPart(makeMesh('pit_front_rune_plaque', plaqueGeo, matIron));
  frontPlaque.position.set(0, L.skirtH + L.frameH * 0.52, L.baseD * 0.5 + 0.008 * S);
  animGroup.add(frontPlaque);
  plaqueGeo.dispose();

  mountSurfaceDecal('pit_front_rune_decal', frontPlaque, matRuneDecal, [0.33 * S, 0.12 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const tripPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.cavityW * 0.56, 0.022 * S, L.rimW * 0.46, 0.008 * S, 1, 2.8
  ));
  const tripPlate = markNamedPart(makeMesh('pit_front_trip_plate', tripPlateGeo, matBrass));
  tripPlate.position.set(0, L.topY + 0.006 * S, L.baseD * 0.5 - L.rimW * 0.5);
  animGroup.add(tripPlate);
  tripPlateGeo.dispose();

  const counterGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.cavityW * 0.44, L.frameH * 0.62, 0.095 * S, 0.014 * S, 2, 2.6
  ));
  const counterBox = markNamedPart(makeMesh('pit_rear_counterweight', counterGeo, matIron));
  counterBox.position.set(0, L.skirtH + L.frameH * 0.46, -L.baseD * 0.5 - 0.036 * S);
  animGroup.add(counterBox);
  counterGeo.dispose();

  const rRing = 0.044 * S;
  const ringGeo = new THREE.TorusGeometry(rRing, 0.011 * S, 8, 14);
  const ringPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, 0.085 * S, 0.024 * S, 0.008 * S, 1, 2.6));
  for (const [idx, rx] of [[1, -L.cavityHalfW * 0.48], [2, L.cavityHalfW * 0.48]]) {
    const rPlate = makeMesh(`pit_rear_plate_${idx}`, ringPlateGeo, matBrass);
    rPlate.position.set(rx, L.skirtH + L.frameH * 0.52, -L.baseD * 0.5 - 0.006 * S);
    animGroup.add(rPlate);

    const ring = makeMesh(`pit_rear_ring_${idx}`, ringGeo, matIron);
    ring.position.set(rx, L.skirtH + L.frameH * 0.48, -L.baseD * 0.5 - 0.032 * S);
    ring.rotation.x = 0.22;
    animGroup.add(ring);
  }
  const sideRing = makeMesh('pit_side_mooring_ring', ringGeo, matIron);
  sideRing.position.set(-L.baseW * 0.5 - 0.024 * S, L.skirtH + L.frameH * 0.50, 0);
  sideRing.rotation.y = Math.PI * 0.5;
  sideRing.rotation.z = 0.18;
  animGroup.add(sideRing);
  const sidePlate = makeMesh('pit_side_mooring_plate', ringPlateGeo, matBrass);
  sidePlate.position.set(-L.baseW * 0.5 - 0.006 * S, L.skirtH + L.frameH * 0.54, 0);
  sidePlate.rotation.y = Math.PI * 0.5;
  animGroup.add(sidePlate);
  ringGeo.dispose(); ringPlateGeo.dispose();

  // Pit interior arcane energy core + optional iron spike array
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.pitFloorY + 0.028 * S, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.0, bobHz: 0 }
  }));
  const coreRingGeo = new THREE.TorusGeometry(0.11 * S, 0.012 * S, 8, 18);
  const coreRing = makeMesh('pit_core_bezel', coreRingGeo, matBrass);
  coreRing.rotation.x = Math.PI * 0.5;
  corePivot.add(coreRing);
  coreRingGeo.dispose();

  const coreGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.052 * S, 0)));
  const coreGem = makeMesh('pit_core_crystal', coreGemGeo, matRune, false);
  coreGem.position.set(0, 0.020 * S, 0);
  coreGem.scale.set(1.0, 0.62, 1.0);
  corePivot.add(coreGem);
  coreGemGeo.dispose();

  if (L.hasSpikes) {
    const rSpikeBase = 0.036 * S;
    const spikeH = 0.205 * S;
    const spikeGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
      [0, 0], [rSpikeBase, 0], [rSpikeBase * 0.84, 0.032 * S],
      [rSpikeBase * 0.42, spikeH * 0.58], [0.004 * S, spikeH], [0, spikeH]
    ], 6)));
    const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [rSpikeBase * 1.42, 0], [rSpikeBase * 1.32, 0.022 * S],
      [rSpikeBase * 0.92, 0.030 * S], [0, 0.030 * S]
    ], 8));

    const cols = [-0.30, 0.0, 0.30];
    const rows = [-0.30, 0.0, 0.30];
    let sIdx = 0;
    for (const cxFrac of cols) {
      for (const czFrac of rows) {
        if (cxFrac === 0.0 && czFrac === 0.0) continue;
        sIdx += 1;
        const sx = cxFrac * L.cavityW;
        const sz = czFrac * L.cavityD;
        const collar = makeMesh(`pit_spike_collar_${sIdx}`, collarGeo, matIron);
        collar.position.set(sx, L.pitFloorY + 0.012 * S, sz);
        animGroup.add(collar);

        const spike = makeMesh(`pit_iron_spike_${sIdx}`, spikeGeo, matSteel);
        spike.position.set(sx, L.pitFloorY + 0.018 * S, sz);
        spike.rotation.set((rand() - 0.5) * 0.07, rand() * Math.PI, (rand() - 0.5) * 0.07);
        animGroup.add(spike);
      }
    }
    spikeGeo.dispose(); collarGeo.dispose();
  }

  // Side trip-lever ratchet mechanism (+X side)
  const housingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.16 * S, 0.26 * S, 0.014 * S, 2, 2.6));
  const leverHousing = markNamedPart(makeMesh('pit_lever_housing', housingGeo, matIron));
  leverHousing.position.set(L.baseW * 0.5 + 0.032 * S, L.leverY, L.leverZ);
  animGroup.add(leverHousing);
  housingGeo.dispose();

  const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeCogPoints(10, 0.076 * S, 0.056 * S, 0.45),
    0.026 * S, 0.005 * S, { axis: 'x', bevelSegments: 1 }
  ));
  const ratchetGear = markNamedPart(makeMesh('pit_ratchet_gear', cogGeo, matBrass));
  ratchetGear.position.set(L.baseW * 0.5 + 0.078 * S, L.leverY, L.leverZ - 0.055 * S);
  animGroup.add(ratchetGear);
  cogGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.leverX + 0.022 * S, L.leverY + 0.020 * S, L.leverZ + 0.040 * S], {
    role: 'trip_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-40, 45] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_offset', { rot: [(openAmount - 0.35) * 0.95, 0, 0] });

  const leverArm = makeStrutBetween('pit_lever_arm', [0, 0, 0], [0.028 * S, 0.24 * S, 0], [0.014 * S, 0.012 * S], matIron, {
    embedA: 0.015 * S, embedB: 0.015 * S, parent: leverOffset
  });
  markNamedPart(leverArm);

  const rOrb = 0.032 * S;
  const leverGripGeo = makeLatheProfile([
    [0, -rOrb], [rOrb * 0.72, -rOrb * 0.72], [rOrb, 0], [rOrb * 0.76, rOrb * 0.76], [0, rOrb]
  ], 12);
  const leverGrip = makeMesh('pit_lever_grip', leverGripGeo, matRune, false);
  leverGrip.position.set(0.028 * S, 0.25 * S, 0);
  leverOffset.add(leverGrip);
  leverGripGeo.dispose();

  // Twin articulated hinged trapdoor leaves (door_l_pivot on +X, door_r_pivot on -X)
  const leafWoodGeo = makeRoundedBox(L.leafW, L.leafThick, L.leafD, 0.010 * S, 1, 2.8);
  const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.leafW + 0.008 * S, 0.014 * S, 0.068 * S, 0.005 * S, 1, 2.8));
  const underBraceGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.leafW * 0.82, 0.018 * S, 0.056 * S, 0.005 * S, 1, 2.8));
  const hingeBarrelGeo = new THREE.CylinderGeometry(0.020 * S, 0.020 * S, 0.095 * S, 10);
  hingeBarrelGeo.rotateX(Math.PI * 0.5);
  const pullRingGeo = new THREE.TorusGeometry(0.034 * S, 0.009 * S, 8, 14);
  pullRingGeo.rotateX(Math.PI * 0.5);

  const openRad = openAmount * 1.48;

  const doorLPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [L.cavityHalfW, L.doorHingeY, 0], {
    role: 'trapdoor_hinge_l',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorLOffset = makeOffsetGroup(doorLPivot, 'door_l_offset', { rot: [0, 0, -openRad] });

  const doorRPivot = markNamedPart(mountPivotAtLocal('door_r_pivot', animGroup, [-L.cavityHalfW, L.doorHingeY, 0], {
    role: 'trapdoor_hinge_r',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [0, 95] },
    defaultOpenRatio: openAmount
  }));
  const doorROffset = makeOffsetGroup(doorRPivot, 'door_r_offset', { rot: [0, 0, openRad] });

  for (const [side, dirX, pivotOffset] of [['l', -1, doorLOffset], ['r', 1, doorROffset]]) {
    const centerX = dirX * (L.leafW * 0.5 + 0.004 * S);
    const leafMesh = markNamedPart(makeMesh(`pit_trapdoor_${side}`, leafWoodGeo, matWood));
    leafMesh.position.set(centerX, -L.leafThick * 0.5, 0);
    pivotOffset.add(leafMesh);

    for (const [bIdx, bz] of [[1, -L.leafD * 0.30], [2, L.leafD * 0.30]]) {
      const strap = makeMesh(`pit_door_${side}_strap_${bIdx}`, strapGeo, matIron);
      strap.position.set(centerX, 0.005 * S, bz);
      pivotOffset.add(strap);

      const brace = makeMesh(`pit_door_${side}_brace_${bIdx}`, underBraceGeo, matIron);
      brace.position.set(centerX, -L.leafThick - 0.007 * S, bz);
      pivotOffset.add(brace);

      const barrel = makeMesh(`pit_door_${side}_hinge_${bIdx}`, hingeBarrelGeo, matBrass);
      barrel.position.set(0, 0.006 * S, bz);
      pivotOffset.add(barrel);

      for (const [rIdx, rxFrac] of [[1, 0.22], [2, 0.78]]) {
        const riv = makeMesh(`pit_door_${side}_rivet_${bIdx}_${rIdx}`, rivetGeo, matBrass);
        riv.position.set(dirX * (L.leafW * rxFrac + 0.004 * S), 0.014 * S, bz);
        pivotOffset.add(riv);
      }
    }

    const pull = makeMesh(`pit_door_${side}_pull_ring`, pullRingGeo, matBrass);
    pull.position.set(dirX * (L.leafW * 0.82), 0.012 * S, 0);
    pivotOffset.add(pull);
  }
  leafWoodGeo.dispose(); strapGeo.dispose(); underBraceGeo.dispose();
  hingeBarrelGeo.dispose(); pullRingGeo.dispose(); rivetGeo.dispose();

  // Sockets and analytical colliders
  addSocket('interior_socket', animGroup, [0, L.pitFloorY + 0.06 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.topY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, L.topY + 0.018 * S, L.baseD * 0.5 - L.rimW * 0.5], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });

  addAutoCollider(frameMesh, {
    name: 'col_pit_frame',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(doorLOffset, {
    name: 'col_trapdoor_l',
    type: 'box',
    parentNode: doorLOffset,
    layer: 'mechanism'
  });
  addAutoCollider(doorROffset, {
    name: 'col_trapdoor_r',
    type: 'box',
    parentNode: doorROffset,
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