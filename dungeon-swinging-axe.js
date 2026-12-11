// Asset: dungeon_swinging_axe | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop (#11) | Rig: hinge_mechanism | Pivot: bottom-center
// Blueprint: Stone dungeon archway gantry + recessed rune trigger pad + swinging crescent axe pendulum + arming lever

export const meta = {
  id: 'dungeon_swinging_axe',
  name: 'Dungeon Swinging Axe Trap',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.55,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'hazard_trap', 'hinged_pendulum', 'arming_lever', 'customizable_colorway'],
  sceneTags: ['dungeon', 'trap', 'axe', 'pendulum', 'hazard', 'medieval', 'fantasy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of floor pressure plate corridor for bait loot or trap trigger VFX',
    top_stack: 'Top center of overhead stone lintel or gear housing for torches or status signifiers',
    blade_vfx: 'Mounted on swinging axe blade head for slash trail and impact spark VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'crypt_iron',
      options: ['crypt_iron', 'obsidian_ember', 'mossy_ruin']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    frameWidth: {
      type: 'number',
      group: 'proportion',
      default: 2.60,
      min: 2.30,
      max: 3.10,
      step: 0.10
    },
    doubleBlade: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasGearHousing: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    swingAngle: {
      type: 'number',
      group: 'state',
      default: 0.0,
      min: -1.0,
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
      label: 'Crypt Iron Pendulum',
      values: { colorway: 'crypt_iron', accentColor: '', frameWidth: 2.60, doubleBlade: true, hasGearHousing: true, swingAngle: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Ruin Cleaver',
      values: { colorway: 'mossy_ruin', accentColor: '', frameWidth: 2.30, doubleBlade: false, hasGearHousing: false, swingAngle: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Obsidian Guillotine',
      values: { colorway: 'obsidian_ember', accentColor: '', frameWidth: 3.10, doubleBlade: true, hasGearHousing: true, swingAngle: 0.7, nightMode: false }
    },
    night_or_state: {
      label: 'Arcane Armed Trap (Night)',
      values: { colorway: 'obsidian_ember', accentColor: '#00E5FF', frameWidth: 2.60, doubleBlade: true, hasGearHousing: false, swingAngle: -0.6, nightMode: true }
    },
    alt_silhouette: {
      label: 'Wide Mossy Executioner',
      values: { colorway: 'mossy_ruin', accentColor: '#FF9E2C', frameWidth: 2.80, doubleBlade: false, hasGearHousing: true, swingAngle: 0.5, nightMode: false }
    }
  },
  relatedAssets: [
    'dungeon_floor_spike_trap',
    'dungeon_iron_portcullis',
    'wall_mounted_dungeon_torch',
    'dungeon_pressure_plate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeCogPoints,
    makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['crypt_iron', 'obsidian_ember', 'mossy_ruin'], 'crypt_iron');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const frameWidth = clamp(options.frameWidth, 2.30, 3.10, 2.60);
  const doubleBlade = options.doubleBlade !== undefined ? Boolean(options.doubleBlade) : true;
  const hasGearHousing = options.hasGearHousing !== undefined ? Boolean(options.hasGearHousing) : true;
  const swingAngle = clamp(options.swingAngle, -1.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, frameWidth, doubleBlade, hasGearHousing, swingAngle, nightMode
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
    crypt_iron: {
      stone: '#737B88',
      stoneDark: '#4D5460',
      wood: '#7A4F2B',
      iron: '#3A414C',
      steel: '#BFCAD6',
      brass: '#D4A24C',
      grip: '#C93B4B',
      rune: '#FF3B6B'
    },
    obsidian_ember: {
      stone: '#484C58',
      stoneDark: '#30343E',
      wood: '#5C3A24',
      iron: '#2A2E38',
      steel: '#A8B4C4',
      brass: '#C98A3A',
      grip: '#E05A2B',
      rune: '#FF9E2C'
    },
    mossy_ruin: {
      stone: '#6D7A6E',
      stoneDark: '#4B574D',
      wood: '#6E5034',
      iron: '#424947',
      steel: '#B2BEC4',
      brass: '#C49A48',
      grip: '#B84438',
      rune: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.crypt_iron;
  const runeHex = resolveHex(accentColor, pal.rune);

  const S = 1.0;
  const frameW = frameWidth * S;
  const pillarW = 0.34 * S;
  const pillarD = 0.42 * S;
  const plinthW = pillarW + 0.14 * S;
  const plinthD = pillarD + 0.14 * S;
  const plinthH = 0.18 * S;
  const slabH = 0.09 * S;
  const slabD = 0.62 * S;
  const frameH = 2.22 * S;
  const beamH = 0.24 * S;
  const beamD = 0.36 * S;
  const pillarH = frameH - plinthH - beamH;
  const spanHalf = frameW * 0.5;
  const pivotY = frameH - beamH * 0.68;
  const armLen = 1.24 * S;
  const bladeH = 0.44 * S;
  const bladeHalfW = 0.30 * S;
  const maxSwingRad = (32 * Math.PI) / 180;
  const swingRad = swingAngle * maxSwingRad;
  const housingH = 0.34 * S;
  const lintelTopY = frameH + 0.10 * S;
  const rAxle = 0.078 * S;
  const rCog = 0.14 * S;
  const rRivet = 0.015 * S;

  const L = strictLayout({
    S, frameW, pillarW, pillarD, plinthW, plinthD, plinthH,
    slabH, slabD, frameH, beamH, beamD, pillarH, spanHalf,
    pivotY, armLen, bladeH, bladeHalfW, maxSwingRad, swingRad,
    housingH, lintelTopY, rAxle, rCog, rRivet,
    doubleBlade, hasGearHousing
  });

  const matStone = makeMat('mat_trap_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matStoneDark = makeMat('mat_trap_stone_dark', 'secondary_trim', {
    color: pal.stoneDark,
    roughness: 0.84,
    metalness: 0.04,
    microTexture: true,
    microKind: 'stone',
    weathering: 'subtle'
  });
  const matWood = makeMat('mat_trap_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.74,
    metalness: 0.02,
    microTexture: true,
    microKind: 'wood'
  });
  const matIron = makeMat('mat_trap_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.86,
    microTexture: true,
    microKind: 'metal'
  });
  const matSteel = makeMat('mat_trap_steel', 'primary_surface', {
    color: pal.steel,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92,
    microTexture: true,
    microKind: 'metal'
  });
  const matBrass = makeMat('mat_trap_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.28,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matGrip = makeMat('mat_trap_grip', 'cloth_accent', {
    color: pal.grip,
    roughness: 0.44,
    metalness: 0.04,
    microTexture: true,
    microKind: 'leather'
  });
  const matRune = makeMat('mat_trap_rune', 'emissive_core', {
    color: runeHex,
    roughness: 0.12,
    metalness: 0.15,
    emissive: runeHex,
    emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: runeHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: runeHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.crypt_iron;
    const rColor = rHex(applied.accentColor, p.rune);
    if (matByName.mat_trap_stone) matByName.mat_trap_stone.color.set(p.stone);
    if (matByName.mat_trap_stone_dark) matByName.mat_trap_stone_dark.color.set(p.stoneDark);
    if (matByName.mat_trap_wood) matByName.mat_trap_wood.color.set(p.wood);
    if (matByName.mat_trap_iron) matByName.mat_trap_iron.color.set(p.iron);
    if (matByName.mat_trap_steel) matByName.mat_trap_steel.color.set(p.steel);
    if (matByName.mat_trap_brass) matByName.mat_trap_brass.color.set(p.brass);
    if (matByName.mat_trap_grip) matByName.mat_trap_grip.color.set(p.grip);
    if (matByName.mat_trap_rune) {
      matByName.mat_trap_rune.color.set(rColor);
      setDayEmissive(matByName.mat_trap_rune, rColor, 0.22);
      setNightEmissive(matByName.mat_trap_rune, rColor, 1.45);
    }
  });

  // 1. Floor Threshold Slab & Recessed Pressure-Plate Trigger Pad
  const corridorW = L.frameW - L.plinthW + 0.04 * S;
  const slabGeo = makeRecessedPanel(corridorW, L.slabH, L.slabD, 0.09 * S, 0.032 * S, 0.014 * S, { upAxis: '+y' });
  const slabMesh = markNamedPart(makeMesh('corridor_slab', slabGeo, matStoneDark));
  slabMesh.position.set(0, L.slabH * 0.5, 0);
  animGroup.add(slabMesh);
  slabGeo.dispose();

  const plateW = Math.min(0.84 * S, corridorW * 0.48);
  const plateD = L.slabD - 0.22 * S;
  const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(plateW, 0.036 * S, plateD, 0.010 * S, 2, 2.4));
  const plateMesh = markNamedPart(makeMesh('trigger_plate', plateGeo, matIron));
  plateMesh.position.set(0, L.slabH - 0.012 * S, 0);
  animGroup.add(plateMesh);
  plateGeo.dispose();

  const floorRuneDecal = makeCanvasDecal('mat_floor_rune_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252A34';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = runeHex;
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.28, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.18);
    ctx2d.lineTo(w * 0.64, h * 0.5);
    ctx2d.lineTo(w * 0.5, h * 0.82);
    ctx2d.lineTo(w * 0.36, h * 0.5);
    ctx2d.closePath();
    ctx2d.fill();
  }, {
    size: 256,
    clipCircle: true,
    roughness: 0.26,
    metalness: 0.25,
    dayEmissive: runeHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: runeHex,
    nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });
  const rPlateDecal = Math.min(plateW, plateD) * 0.84;
  mountSurfaceDecal('floor_rune_decal', plateMesh, floorRuneDecal, [rPlateDecal, rPlateDecal], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 2. Twin Stone Plinths, Tapered Pillars, Iron Straps & Braces
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.022 * S, 2, 2.4, 0.94));
  const pillarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pillarW, L.pillarH + 0.03 * S, L.pillarD, 0.024 * S, 2, 2.35, 0.90));
  const capitalGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pillarW + 0.09 * S, 0.13 * S, L.pillarD + 0.09 * S, 0.018 * S, 2, 2.4, 1.06));
  const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pillarW + 0.032 * S, 0.068 * S, L.pillarD + 0.032 * S, 0.010 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  const ringGeo = new THREE.TorusGeometry(0.056 * S, 0.013 * S, 8, 14);
  const sconcePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, 0.10 * S, 0.024 * S, 0.008 * S, 1, 2.8));

  const pillarLeftNodes = [];
  const pillarRightNodes = [];

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const px = sx * L.spanHalf;
    const bucket = sx > 0 ? pillarLeftNodes : pillarRightNodes;

    const plinth = markNamedPart(makeMesh(`pillar_plinth_${tag}`, plinthGeo, matStoneDark));
    plinth.position.set(px, L.plinthH * 0.5, 0);
    animGroup.add(plinth);
    bucket.push(plinth);

    const pillar = markNamedPart(makeMesh(`stone_pillar_${tag}`, pillarGeo, matStone));
    pillar.position.set(px, L.plinthH + L.pillarH * 0.5 - 0.01 * S, 0);
    pillar.rotation.z = (rand() - 0.5) * 0.014;
    animGroup.add(pillar);
    bucket.push(pillar);

    const capital = makeMesh(`pillar_capital_${tag}`, capitalGeo, matStoneDark);
    capital.position.set(px, L.plinthH + L.pillarH - 0.04 * S, 0);
    animGroup.add(capital);
    bucket.push(capital);

    for (const [sIdx, sy] of [L.plinthH + L.pillarH * 0.28, L.plinthH + L.pillarH * 0.72].entries()) {
      const strap = makeMesh(`pillar_strap_${tag}_${sIdx + 1}`, strapGeo, matIron);
      strap.position.set(px, sy, 0);
      animGroup.add(strap);

      for (const sz of [-1, 1]) {
        const rv = makeMesh(`pillar_rivet_${tag}_${sIdx + 1}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
        rv.position.set(px, sy, sz * (L.pillarD * 0.5 + 0.020 * S));
        animGroup.add(rv);
      }
    }

    // Front and rear iron tie-rings for 4-view richness (front_34 & back_34)
    for (const sz of [-1, 1]) {
      const faceTag = sz > 0 ? 'f' : 'b';
      const sPlate = makeMesh(`sconce_plate_${tag}_${faceTag}`, sconcePlateGeo, matIron);
      sPlate.position.set(px, L.plinthH + L.pillarH * 0.50, sz * (L.pillarD * 0.5 + 0.008 * S));
      animGroup.add(sPlate);

      const sRing = makeMesh(`sconce_ring_${tag}_${faceTag}`, ringGeo, matBrass);
      sRing.position.set(px, L.plinthH + L.pillarH * 0.46, sz * (L.pillarD * 0.5 + 0.036 * S));
      sRing.rotation.x = sz * 0.22;
      animGroup.add(sRing);
    }

    // Twin diagonal iron gusset struts bracing pillar to overhead beam
    makeStrutBetween(
      `gusset_brace_${tag}`,
      [px - sx * (L.pillarW * 0.42), L.plinthH + L.pillarH - 0.34 * S, 0],
      [px - sx * (L.pillarW * 0.42 + 0.32 * S), L.frameH - L.beamH * 0.52, 0],
      [0.032 * S, 0.028 * S],
      matIron,
      { embed: 0.028 * S, radialSeg: 8, parent: animGroup }
    );
  }
  plinthGeo.dispose();
  pillarGeo.dispose();
  capitalGeo.dispose();
  strapGeo.dispose();
  ringGeo.dispose();
  sconcePlateGeo.dispose();

  // 3. Overhead Timber Crossbeam, Stone Lintel Cap & Warning Plaque
  const beamW = L.frameW + L.pillarW + 0.22 * S;
  const beamGeo = bakeConvexEdgeHighlight(makeRoundedBox(beamW, L.beamH, L.beamD, 0.022 * S, 2, 2.5));
  const beamMesh = markNamedPart(makeMesh('overhead_beam', beamGeo, matWood));
  beamMesh.position.set(0, L.frameH - L.beamH * 0.5, 0);
  animGroup.add(beamMesh);
  beamGeo.dispose();

  const lintelGeo = bakeConvexEdgeHighlight(makeRoundedBox(beamW - 0.08 * S, 0.11 * S, L.beamD + 0.08 * S, 0.018 * S, 2, 2.4, 0.94));
  const lintelMesh = markNamedPart(makeMesh('stone_lintel_cap', lintelGeo, matStone));
  lintelMesh.position.set(0, L.frameH + 0.045 * S, 0);
  animGroup.add(lintelMesh);
  lintelGeo.dispose();

  // End iron beam caps
  const endCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.06 * S, L.beamH + 0.024 * S, L.beamD + 0.024 * S, 0.010 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const cap = makeMesh(`beam_end_cap_${sx > 0 ? 'l' : 'r'}`, endCapGeo, matIron);
    cap.position.set(sx * (beamW * 0.5 - 0.01 * S), L.frameH - L.beamH * 0.5, 0);
    animGroup.add(cap);
  }
  endCapGeo.dispose();

  // Front & back bearing yokes holding the central pendulum axle
  const yokePts = [
    [-0.14 * S, 0.11 * S],
    [0.14 * S, 0.11 * S],
    [0.11 * S, -0.13 * S],
    [0, -0.17 * S],
    [-0.11 * S, -0.13 * S]
  ];
  const yokeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(yokePts, 0.052 * S, 0.010 * S, {
    axis: 'z', cornerRadius: 0.016 * S, bevelSegments: 1
  }));
  for (const sz of [-1, 1]) {
    const yoke = makeMesh(`bearing_yoke_${sz > 0 ? 'f' : 'b'}`, yokeGeo, matIron);
    yoke.position.set(0, L.pivotY + 0.02 * S, sz * (L.beamD * 0.5 + 0.012 * S));
    animGroup.add(yoke);
  }
  yokeGeo.dispose();

  // Warning stencil decal on front face of overhead beam (off-center left of yoke or on lintel)
  const matWarnDecal = makeCanvasDecal('mat_trap_warn_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B2F38';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('DANGER', w * 0.5, h * 0.52, w - 36);
  }, { width: 256, height: 80, roughness: 0.36, metalness: 0.22 });
  mountSurfaceDecal('lintel_warning_decal', lintelMesh, matWarnDecal, [0.46 * S, 0.075 * S], {
    face: '+z',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 4. Optional Overhead Clockwork Gear Housing & Exposed Cogs (structure knob)
  const overheadNodes = [beamMesh, lintelMesh];
  if (L.hasGearHousing) {
    const houseW = 0.62 * S;
    const houseD = L.beamD + 0.02 * S;
    const houseGeo = bakeConvexEdgeHighlight(makeRoundedBox(houseW, L.housingH, houseD, 0.024 * S, 2, 2.4, 0.86));
    const houseMesh = markNamedPart(makeMesh('gear_housing', houseGeo, matIron));
    houseMesh.position.set(0, L.lintelTopY + L.housingH * 0.5 - 0.015 * S, 0);
    animGroup.add(houseMesh);
    overheadNodes.push(houseMesh);
    houseGeo.dispose();

    const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [0.10 * S, 0],
      [0.11 * S, 0.04 * S],
      [0.055 * S, 0.09 * S],
      [0.075 * S, 0.14 * S],
      [0.022 * S, 0.21 * S],
      [0, 0.23 * S]
    ], 14));
    const finial = makeMesh('housing_finial', finialGeo, matBrass);
    finial.position.set(0, L.lintelTopY + L.housingH - 0.02 * S, 0);
    animGroup.add(finial);
    finialGeo.dispose();

    const cogPts = makeCogPoints(10, L.rCog, L.rCog * 0.72, 0.45);
    const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cogPts, 0.044 * S, 0.008 * S, {
      axis: 'z', bevelSegments: 1
    }));
    const smallCogPts = makeCogPoints(8, L.rCog * 0.66, L.rCog * 0.46, 0.45);
    const smallCogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(smallCogPts, 0.040 * S, 0.006 * S, {
      axis: 'z', bevelSegments: 1
    }));

    for (const sz of [-1, 1]) {
      const fTag = sz > 0 ? 'f' : 'b';
      const cogMain = makeMesh(`housing_cog_main_${fTag}`, cogGeo, matBrass);
      cogMain.position.set(-0.08 * S, L.lintelTopY + L.housingH * 0.48, sz * (houseD * 0.5 + 0.012 * S));
      animGroup.add(cogMain);

      const cogSub = makeMesh(`housing_cog_sub_${fTag}`, smallCogGeo, matSteel);
      cogSub.position.set(0.14 * S, L.lintelTopY + L.housingH * 0.56, sz * (houseD * 0.5 + 0.010 * S));
      cogSub.rotation.z = 0.24;
      animGroup.add(cogSub);
    }
    cogGeo.dispose();
    smallCogGeo.dispose();
  }

  // 5. Mechanical Arming Lever on Right Pillar (hinge_mechanism lever_pivot)
  const leverBoxGeo = makeRecessedPanel(0.12 * S, 0.26 * S, 0.16 * S, 0.022 * S, 0.045 * S, 0.010 * S, { upAxis: '-x' });
  const leverBox = markNamedPart(makeMesh('lever_ratchet_box', leverBoxGeo, matIron));
  const leverX = -L.spanHalf - L.pillarW * 0.5 - 0.04 * S;
  const leverY = L.plinthH + L.pillarH * 0.56;
  leverBox.position.set(leverX, leverY, 0);
  animGroup.add(leverBox);
  leverBoxGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [leverX - 0.03 * S, leverY, 0], {
    role: 'trap_arming_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-40, 40] },
    defaultOpenRatio: nightMode ? 1.0 : 0.0
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_arm_offset', { rot: [nightMode ? -0.52 : 0.42, 0, 0] });

  makeStrutBetween('lever_rod', [0, 0, 0], [-0.07 * S, 0.28 * S, 0], [0.018 * S, 0.015 * S], matSteel, {
    embed: 0.018 * S, radialSeg: 8, parent: leverOffset
  });
  const knobGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.024 * S, 0],
    [0.042 * S, 0.032 * S],
    [0.044 * S, 0.072 * S],
    [0.026 * S, 0.102 * S],
    [0, 0.112 * S]
  ], 12));
  const leverKnob = markNamedPart(makeMesh('lever_grip_knob', knobGeo, matGrip));
  leverKnob.position.set(-0.07 * S, 0.26 * S, 0);
  leverKnob.rotation.z = 0.24;
  leverOffset.add(leverKnob);
  knobGeo.dispose();

  // 6. Swinging Axe Pendulum Rig (Zeroed Rest Pose + Full-Arc Clearance)
  const pendulumPivot = markNamedPart(mountPivotAtLocal('pendulum_pivot', animGroup, [0, L.pivotY, 0], {
    role: 'pendulum_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-32, 32] },
    defaultOpenRatio: (swingAngle + 1.0) * 0.5
  }));
  const pendulumOffset = makeOffsetGroup(pendulumPivot, 'pendulum_swing_offset', { rot: [0, 0, L.swingRad] });

  // Central Lathe-Turned Iron Axle Hub bridging front & back bearing yokes
  const axleHalfL = L.beamD * 0.5 + 0.068 * S;
  const axleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -axleHalfL],
    [L.rAxle * 0.72, -axleHalfL],
    [L.rAxle * 0.92, -axleHalfL + 0.025 * S],
    [L.rAxle * 0.92, -axleHalfL + 0.07 * S],
    [L.rAxle * 1.15, -axleHalfL + 0.09 * S],
    [L.rAxle * 1.15, axleHalfL - 0.09 * S],
    [L.rAxle * 0.92, axleHalfL - 0.07 * S],
    [L.rAxle * 0.92, axleHalfL - 0.025 * S],
    [L.rAxle * 0.72, axleHalfL],
    [0, axleHalfL]
  ], 14));
  axleGeo.rotateX(Math.PI * 0.5);
  const axleMesh = markNamedPart(makeMesh('pendulum_axle_hub', axleGeo, matIron));
  pendulumOffset.add(axleMesh);
  axleGeo.dispose();

  // Heavy Pendulum Shaft + Forged Iron Strengthening Collars
  const shaftGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.076 * S, L.armLen + 0.06 * S, 0.068 * S, 0.014 * S, 2, 2.6, 1.12));
  const shaftMesh = markNamedPart(makeMesh('pendulum_shaft', shaftGeo, matIron));
  shaftMesh.position.set(0, -L.armLen * 0.5, 0);
  pendulumOffset.add(shaftMesh);
  shaftGeo.dispose();

  const collarBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.104 * S, 0.064 * S, 0.096 * S, 0.012 * S, 1, 2.8));
  for (const [cIdx, cy] of [-L.armLen * 0.30, -L.armLen * 0.62].entries()) {
    const band = makeMesh(`shaft_collar_${cIdx + 1}`, collarBandGeo, matBrass);
    band.position.set(0, cy, 0);
    pendulumOffset.add(band);
  }
  collarBandGeo.dispose();

  // Axe Head Socket Collar
  const headY = -L.armLen;
  const socketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.15 * S, 0.24 * S, 0.125 * S, 0.020 * S, 2, 2.4));
  const socketMesh = markNamedPart(makeMesh('axe_head_socket', socketGeo, matIron));
  socketMesh.position.set(0, headY, 0);
  pendulumOffset.add(socketMesh);
  socketGeo.dispose();

  // Lower shaft finial spike under axe head
  const tipGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.14 * S],
    [0.036 * S, -0.05 * S],
    [0.056 * S, 0.02 * S],
    [0, 0.02 * S]
  ], 8));
  const shaftFinial = makeMesh('axe_bottom_finial', tipGeo, matBrass);
  shaftFinial.position.set(0, headY - 0.12 * S, 0);
  pendulumOffset.add(shaftFinial);
  tipGeo.dispose();

  // Sculpted Crescent Axe Blade(s)
  const crescentPts = [
    [0.05 * S, 0.095 * S],
    [0.17 * S, 0.145 * S],
    [0.25 * S, 0.215 * S],
    [L.bladeHalfW, 0.115 * S],
    [L.bladeHalfW + 0.02 * S, 0.0],
    [L.bladeHalfW, -0.115 * S],
    [0.25 * S, -0.215 * S],
    [0.17 * S, -0.145 * S],
    [0.05 * S, -0.095 * S]
  ];
  const bladeGeoR = bakeConvexEdgeHighlight(makeBeveledExtrude(crescentPts, 0.044 * S, 0.016 * S, {
    axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 2, smoothBevel: false
  }));
  const axeHeadNodes = [socketMesh];

  // Primary Crescent Blade (-X side)
  const bladeMainGeo = bladeGeoR.clone();
  bladeMainGeo.rotateY(Math.PI);
  const bladeMain = markNamedPart(makeMesh('axe_blade_primary', bladeMainGeo, matSteel));
  bladeMain.position.set(0, headY, 0);
  pendulumOffset.add(bladeMain);
  axeHeadNodes.push(bladeMain);
  bladeMainGeo.dispose();

  if (L.doubleBlade) {
    // Symmetrical Twin Crescent Blade (+X side)
    const bladeTwin = markNamedPart(makeMesh('axe_blade_secondary', bladeGeoR, matSteel));
    bladeTwin.position.set(0, headY, 0);
    pendulumOffset.add(bladeTwin);
    axeHeadNodes.push(bladeTwin);
  } else {
    // Brutal Counterweight Executioner Spike Poll (+X side)
    const pollPts = [
      [0.05 * S, 0.085 * S],
      [0.16 * S, 0.068 * S],
      [0.27 * S, 0.0],
      [0.16 * S, -0.068 * S],
      [0.05 * S, -0.085 * S]
    ];
    const pollGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(pollPts, 0.056 * S, 0.014 * S, {
      axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1
    }));
    const pollMesh = markNamedPart(makeMesh('axe_counterweight_poll', pollGeo, matIron));
    pollMesh.position.set(0, headY, 0);
    pendulumOffset.add(pollMesh);
    axeHeadNodes.push(pollMesh);
    pollGeo.dispose();
  }
  bladeGeoR.dispose();

  // Glowing Arcane Rune Crystals + Brass Rivets on Both Sides of Axe Head (front_34 & back_34)
  const runeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.042 * S, 0)));
  for (const sz of [-1, 1]) {
    const fTag = sz > 0 ? 'f' : 'b';
    const rune = markNamedPart(makeMesh(`axe_rune_core_${fTag}`, runeGeo, matRune, false));
    rune.scale.set(0.85, 1.35, 0.55);
    rune.position.set(0, headY, sz * 0.068 * S);
    pendulumOffset.add(rune);

    for (const sy of [-0.078 * S, 0.078 * S]) {
      const rv = makeMesh(`axe_rivet_${fTag}_${sy > 0 ? 't' : 'b'}`, rivetGeo, matBrass);
      rv.position.set(0, headY + sy, sz * 0.066 * S);
      pendulumOffset.add(rv);
    }
  }
  runeGeo.dispose();
  rivetGeo.dispose();

  // 7. Standard Sockets & Analytical Colliders
  const topSocketY = L.hasGearHousing ? (L.lintelTopY + L.housingH + 0.18 * S) : L.lintelTopY;
  addSocket('interior_socket', animGroup, [0, L.slabH + 0.02 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, topSocketY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('blade_vfx', pendulumOffset, [0, headY, 0], [0, 0, 0], {
    accepts: ['vfx_trail', 'vfx_impact']
  });

  addAutoCollider(pillarLeftNodes, {
    name: 'col_pillar_l',
    type: 'box',
    parentNode: animGroup,
    layer: 'architecture'
  });
  addAutoCollider(pillarRightNodes, {
    name: 'col_pillar_r',
    type: 'box',
    parentNode: animGroup,
    layer: 'architecture'
  });
  addAutoCollider(overheadNodes, {
    name: 'col_overhead_beam',
    type: 'box',
    parentNode: animGroup,
    layer: 'architecture'
  });
  addAutoCollider(axeHeadNodes, {
    name: 'col_axe_head',
    type: 'box',
    parentNode: pendulumOffset,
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