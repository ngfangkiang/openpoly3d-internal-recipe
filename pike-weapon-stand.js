// Asset: pike_weapon_stand | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'pike_weapon_stand',
  name: 'Pike Weapon Stand',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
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
  affordances: ['placeable_floor', 'weapon_rack', 'interactive_latch', 'customizable_colorway'],
  sceneTags: ['dungeon', 'armory', 'medieval', 'pike', 'weapon_rack', 'stand', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Leftmost pike cradle slot for polearms or melee weapons',
    slot_2: 'Center-left pike cradle slot for polearms or melee weapons',
    slot_3: 'Center-right pike cradle slot for polearms or melee weapons',
    top_stack: 'Top center of armory crest beam for small banners, trophies, or candles'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'royal_garrison',
      options: ['royal_garrison', 'ironbound_crypt', 'gilded_paladin']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    rackWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.16,
      min: 0.90,
      max: 1.46,
      step: 0.08
    },
    pikeCount: {
      type: 'integer',
      group: 'structure',
      default: 4,
      min: 3,
      max: 5,
      step: 1
    },
    hasSideLantern: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.0,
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
      label: 'Royal Garrison Stand',
      values: { colorway: 'royal_garrison', accentColor: '', rackWidth: 1.16, pikeCount: 4, hasSideLantern: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Watchpost Rack',
      values: { colorway: 'ironbound_crypt', accentColor: '', rackWidth: 0.90, pikeCount: 3, hasSideLantern: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Armory Pike Rack',
      values: { colorway: 'gilded_paladin', accentColor: '', rackWidth: 1.46, pikeCount: 5, hasSideLantern: true, openAmount: 0.2, nightMode: false }
    },
    night_or_state: {
      label: 'Night Watch Unlocked',
      values: { colorway: 'ironbound_crypt', accentColor: '#00E5FF', rackWidth: 1.24, pikeCount: 4, hasSideLantern: true, openAmount: 0.7, nightMode: true }
    },
    alt_silhouette: {
      label: 'Gilded Hall Display',
      values: { colorway: 'gilded_paladin', accentColor: '#FF9E2C', rackWidth: 1.32, pikeCount: 5, hasSideLantern: false, openAmount: 0.4, nightMode: false }
    }
  },
  relatedAssets: [
    'medieval_shield_rack',
    'armory_armor_stand',
    'forged_iron_halberd',
    'dungeon_weapon_chest'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeDiamondBlade, makeSubdividedSheet, makeFaceted,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['royal_garrison', 'ironbound_crypt', 'gilded_paladin'], 'royal_garrison');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const rackWidth = clamp(options.rackWidth, 0.90, 1.46, 1.16);
  const pikeCount = clampInt(options.pikeCount, 3, 5, 4);
  const hasSideLantern = options.hasSideLantern !== undefined ? Boolean(options.hasSideLantern) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, rackWidth, pikeCount, hasSideLantern, openAmount, nightMode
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
    royal_garrison:  { wood: '#8B5A32', darkWood: '#5E3B1E', iron: '#3A414A', steel: '#B8C4D0', brass: '#D4A24C', cloth: '#C93B4B', leather: '#5A3A22', glow: '#FF9E2C' },
    ironbound_crypt: { wood: '#574638', darkWood: '#3A2E25', iron: '#2C323B', steel: '#9AA8B8', brass: '#8E99A8', cloth: '#2F6FD6', leather: '#3B2B22', glow: '#00E5FF' },
    gilded_paladin:  { wood: '#7C4B27', darkWood: '#4E2E17', iron: '#433A36', steel: '#CFD9E4', brass: '#E4B84A', cloth: '#3B8C5A', leather: '#633E24', glow: '#FFCA3A' }
  };
  const pal = PALETTES[colorway] || PALETTES.royal_garrison;
  const glowHex = resolveHex(accentColor, pal.glow);

  const smooth = roleProfile.smoothness || 2.35;
  const halfW = rackWidth * 0.5;
  const postW = 0.095;
  const postD = 0.105;
  const postX = halfW - postW * 0.5 - 0.03;
  const innerSpan = Math.max(0.56, postX * 2 - postW);
  const sledH = 0.11;
  const sledD = 0.54;
  const sledW = 0.135;
  const troughH = 0.115;
  const troughD = 0.25;
  const rackH = 1.48;
  const upperRailY = 1.14;
  const upperRailH = 0.095;
  const upperRailD = 0.072;
  const crestBarY = 1.38;
  const crestBarH = 0.078;
  const crestBarD = 0.058;
  const rearStretcherY = 0.58;
  const pikeBaseY = sledH * 0.52;
  const pikeH = 2.28;
  const rShaft = 0.019;
  const gateHingeY = upperRailY + upperRailH * 0.42;
  const gateHingeZ = upperRailD * 0.5 + 0.018;
  const gateDrop = 0.088;

  const L = strictLayout({
    rackWidth, halfW, postW, postD, postX, innerSpan,
    sledH, sledD, sledW, troughH, troughD,
    rackH, upperRailY, upperRailH, upperRailD,
    crestBarY, crestBarH, crestBarD, rearStretcherY,
    pikeBaseY, pikeH, rShaft, gateHingeY, gateHingeZ, gateDrop,
    pikeCount, hasSideLantern
  });

  const matWood = makeMat('mat_rack_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.02, weathering: 'subtle'
  });
  const matDarkWood = makeMat('mat_rack_wood_dark', 'wood_natural', {
    color: pal.darkWood, roughness: 0.80, metalness: 0.02, weathering: 'subtle'
  });
  const matIron = makeMat('mat_rack_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, weathering: 'subtle'
  });
  const matSteel = makeMat('mat_pike_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matBrass = makeMat('mat_rack_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90
  });
  const matCloth = makeMat('mat_pike_pennant', 'cloth_accent', {
    color: pal.cloth, roughness: 0.84, metalness: 0.0, microTexture: true, microKind: 'cloth_fold'
  });
  const matLeather = makeMat('mat_pike_grip', 'secondary_trim', {
    color: pal.leather, roughness: 0.72, metalness: 0.03, microTexture: true, microKind: 'leather'
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#A8DFF8', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.42, depthWrite: false
  });
  const matGlow = makeMat('mat_armory_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.royal_garrison;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_rack_wood) matByName.mat_rack_wood.color.set(p.wood);
    if (matByName.mat_rack_wood_dark) matByName.mat_rack_wood_dark.color.set(p.darkWood);
    if (matByName.mat_rack_iron) matByName.mat_rack_iron.color.set(p.iron);
    if (matByName.mat_pike_steel) matByName.mat_pike_steel.color.set(p.steel);
    if (matByName.mat_rack_brass) matByName.mat_rack_brass.color.set(p.brass);
    if (matByName.mat_pike_pennant) matByName.mat_pike_pennant.color.set(p.cloth);
    if (matByName.mat_pike_grip) matByName.mat_pike_grip.color.set(p.leather);
    if (matByName.mat_armory_glow) {
      matByName.mat_armory_glow.color.set(gHex);
      setDayEmissive(matByName.mat_armory_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_armory_glow, gHex, 1.45);
    }
  });

  // 1. Primary Architecture: Sled Feet, Recessed Lower Trough & Upright Posts
  const sledPts = [
    [-L.sledD * 0.5, 0],
    [L.sledD * 0.5, 0],
    [L.sledD * 0.44, L.sledH * 0.62],
    [L.sledD * 0.24, L.sledH],
    [-L.sledD * 0.24, L.sledH],
    [-L.sledD * 0.44, L.sledH * 0.62]
  ];
  const sledGeo = makeBeveledExtrude(sledPts, L.sledW, 0.012, {
    axis: 'x', cornerRadius: 0.014, bevelSegments: 2
  });
  const shoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.sledW + 0.014, 0.036, 0.072, 0.008, 2, smooth));
  const postGeo = makeRoundedBox(L.postW, L.rackH - L.sledH + 0.02, L.postD, 0.014, {
    segments: 2, smoothness: smooth, taper: 0.88, taperAnchor: 'bottom'
  });
  const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.044, 0], [0.048, 0.018], [0.030, 0.034],
    [0.040, 0.062], [0.022, 0.092], [0.009, 0.118], [0, 0.128]
  ], lodSeg(14, 10)));
  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.018, 0.056, L.postD + 0.018, 0.009, 2, smooth));
  const rivetGeo = new THREE.SphereGeometry(0.0095, 8, 6);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const sled = markNamedPart(makeMesh(`rack_sled_${tag}`, sledGeo, matDarkWood));
    sled.position.set(sx * L.postX, 0, 0);
    animGroup.add(sled);

    for (const sz of [-1, 1]) {
      const shoe = makeMesh(`rack_sled_shoe_${tag}_${sz > 0 ? 'f' : 'b'}`, shoeGeo, matIron);
      shoe.position.set(sx * L.postX, 0.019, sz * (L.sledD * 0.5 - 0.034));
      animGroup.add(shoe);
    }

    const post = markNamedPart(makeMesh(`rack_post_${tag}`, postGeo, matWood));
    post.position.set(sx * L.postX, L.sledH - 0.018 + (L.rackH - L.sledH + 0.02) * 0.5, 0);
    animGroup.add(post);

    const finial = markNamedPart(makeMesh(`rack_finial_${tag}`, finialGeo, matBrass));
    finial.position.set(sx * L.postX, L.rackH - 0.008, 0);
    animGroup.add(finial);

    for (const [ci, cy] of [[1, L.sledH + 0.045], [2, L.upperRailY], [3, L.crestBarY]]) {
      const collar = makeMesh(`rack_collar_${tag}_${ci}`, collarGeo, matIron);
      collar.position.set(sx * L.postX, cy, 0);
      animGroup.add(collar);

      for (const sz of [-1, 1]) {
        const rv = makeMesh(`rack_rivet_${tag}_${ci}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
        rv.position.set(sx * L.postX, cy, sz * (L.postD * 0.5 + 0.011));
        animGroup.add(rv);
      }
    }

    // Rear & front diagonal knee braces (4-view engineered solidity)
    makeStrutBetween(
      `rack_brace_rear_${tag}`,
      [sx * L.postX, L.sledH * 0.72, -L.sledD * 0.36],
      [sx * L.postX, L.rearStretcherY, -L.postD * 0.25],
      [0.026, 0.022], matDarkWood, { embed: 0.018, radialSeg: 8, parent: animGroup }
    );
    makeStrutBetween(
      `rack_brace_front_${tag}`,
      [sx * L.postX, L.sledH * 0.72, L.sledD * 0.36],
      [sx * L.postX, L.sledH + 0.28, L.postD * 0.25],
      [0.024, 0.020], matDarkWood, { embed: 0.018, radialSeg: 8, parent: animGroup }
    );
  }
  sledGeo.dispose(); shoeGeo.dispose(); postGeo.dispose(); finialGeo.dispose(); collarGeo.dispose();

  // Recessed Lower Weapon Trough (true hollow cavity, zero Z-fighting)
  const troughGeo = makeRecessedPanel(L.innerSpan + 0.04, L.troughH, L.troughD, 0.036, L.troughH * 0.54, 0.012, { upAxis: '+y' });
  const troughMesh = markNamedPart(makeMesh('rack_lower_trough', troughGeo, matWood));
  troughMesh.position.set(0, L.troughH * 0.5 + 0.008, 0);
  animGroup.add(troughMesh);
  troughGeo.dispose();

  // Rear Structural Stretcher Beam & Back Strap Detail
  const rearBeamGeo = makeRoundedBox(L.innerSpan + 0.04, 0.068, 0.048, 0.009, 2, smooth);
  const rearBeam = markNamedPart(makeMesh('rack_rear_stretcher', rearBeamGeo, matDarkWood));
  rearBeam.position.set(0, L.rearStretcherY, -L.postD * 0.42);
  animGroup.add(rearBeam);
  rearBeamGeo.dispose();

  const rearPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16, 0.088, 0.018, 0.006, 2, smooth));
  const rearPlate = makeMesh('rack_rear_tie_plate', rearPlateGeo, matIron);
  rearPlate.position.set(0, L.rearStretcherY, -L.postD * 0.42 - 0.022);
  animGroup.add(rearPlate);
  rearPlateGeo.dispose();

  // Upper Notched Yoke Crossbeam & Top Armory Crest Bar
  const upperRailGeo = makeRoundedBox(L.innerSpan + 0.04, L.upperRailH, L.upperRailD, 0.012, 2, smooth);
  const upperRail = markNamedPart(makeMesh('rack_upper_rail', upperRailGeo, matWood));
  upperRail.position.set(0, L.upperRailY, 0);
  animGroup.add(upperRail);
  upperRailGeo.dispose();

  const crestBarGeo = makeRoundedBox(L.innerSpan + 0.04, L.crestBarH, L.crestBarD, 0.010, 2, smooth);
  const crestBar = markNamedPart(makeMesh('rack_crest_bar', crestBarGeo, matDarkWood));
  crestBar.position.set(0, L.crestBarY, 0);
  animGroup.add(crestBar);
  crestBarGeo.dispose();

  // Center Heraldic Crest Shield + Decal on Front & Iron Backing on Rear
  const shieldPts = [
    [-0.088, 0.072], [0.088, 0.072], [0.078, -0.025], [0, -0.098], [-0.078, -0.025]
  ];
  const shieldGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(shieldPts, 0.026, 0.006, {
    axis: 'z', cornerRadius: 0.010, bevelSegments: 2
  }));
  const crestShield = markNamedPart(makeMesh('rack_crest_shield', shieldGeo, matBrass));
  crestShield.position.set(0, L.crestBarY - 0.012, L.crestBarD * 0.5 + 0.010);
  animGroup.add(crestShield);
  shieldGeo.dispose();

  const matHeraldryDecal = makeCanvasDecal('mat_rack_heraldry_decal', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
      bgColor: '#2B231D',
      primaryColor: pal.brass,
      accentColor: pal.cloth,
      transparentBg: false
    });
  }, { width: 256, height: 256, roughness: 0.36, metalness: 0.22 });
  mountSurfaceDecal('rack_crest_heraldry', crestShield, matHeraldryDecal, [0.112, 0.112], {
    face: '+z',
    offsetUV: [0, 0.008],
    surfaceOffset: 0.0045,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // 2. Articulated Forged-Iron Retaining Gate (lever_pivot -> lever_open_offset)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.gateHingeY, L.gateHingeZ], {
    role: 'retaining_latch',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_open_offset', { rot: [-openAmount * 1.42, 0, 0] });

  const hingeKnuckleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.018], [0.016, -0.018], [0.016, 0.018], [0, 0.018]
  ], 10));
  const gateBarW = L.innerSpan - 0.06;
  const armX = gateBarW * 0.46;

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const knuckle = makeMesh(`rack_hinge_knuckle_${tag}`, hingeKnuckleGeo, matIron);
    knuckle.rotation.z = Math.PI * 0.5;
    knuckle.position.set(sx * armX, 0, 0);
    leverOffset.add(knuckle);

    makeStrutBetween(
      `rack_gate_arm_${tag}`,
      [sx * armX, 0, 0.006],
      [sx * armX, -L.gateDrop, 0.036],
      [0.011, 0.011], matIron, { embed: 0.008, radialSeg: 8, parent: leverOffset }
    );
  }
  hingeKnuckleGeo.dispose();

  const gateBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(gateBarW, 0.026, 0.022, 0.006, 2, smooth));
  const gateBar = markNamedPart(makeMesh('rack_retaining_bar', gateBarGeo, matIron));
  gateBar.position.set(0, -L.gateDrop, 0.036);
  leverOffset.add(gateBar);
  gateBarGeo.dispose();

  const latchPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072, 0.064, 0.024, 0.007, 2, smooth));
  const latchPlate = markNamedPart(makeMesh('rack_lock_escutcheon', latchPlateGeo, matBrass));
  latchPlate.position.set(0, -L.gateDrop, 0.044);
  leverOffset.add(latchPlate);
  latchPlateGeo.dispose();

  const lockGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.019, 0)));
  const lockGem = markNamedPart(makeMesh('rack_lock_gem', lockGemGeo, matGlow, false));
  lockGem.position.set(0, -L.gateDrop, 0.058);
  leverOffset.add(lockGem);
  lockGemGeo.dispose();

  // 3. Pike Cradles, Floor Cups & Mounted Medieval Pikes (structure knob: pikeCount)
  const cupGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.032, 0], [0.035, 0.024], [0.030, 0.056],
    [0.022, 0.056], [0.020, 0.018], [0, 0.018]
  ], lodSeg(12, 8)));

  const yokePts = [
    [-0.036, 0.036], [-0.024, 0.036], [-0.022, 0.002],
    [0.022, 0.002], [0.024, 0.036], [0.036, 0.036],
    [0.034, -0.016], [-0.034, -0.016]
  ];
  const yokeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(yokePts, 0.024, 0.004, {
    axis: 'y', cornerRadius: 0.004, bevelSegments: 1
  }));

  const buttCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.012, 0.018], [0.022, 0.075], [0.020, 0.135], [0, 0.135]
  ], lodSeg(10, 8)));

  const shaftLen = L.pikeH - 0.52;
  const shaftGeo = makeLatheProfile([
    [0, 0], [L.rShaft * 0.96, 0], [L.rShaft, shaftLen * 0.45],
    [L.rShaft * 0.92, shaftLen * 0.85], [L.rShaft * 0.84, shaftLen], [0, shaftLen]
  ], lodSeg(10, 8));

  const gripGeo = makeLatheProfile([
    [0, 0], [L.rShaft + 0.005, 0], [L.rShaft + 0.0065, 0.06],
    [L.rShaft + 0.005, 0.12], [L.rShaft + 0.0065, 0.18],
    [L.rShaft + 0.005, 0.24], [0, 0.24]
  ], lodSeg(10, 8));

  const langetGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [L.rShaft + 0.005, 0], [L.rShaft + 0.008, 0.045],
    [L.rShaft + 0.004, 0.14], [L.rShaft * 0.82, 0.175], [0, 0.175]
  ], lodSeg(10, 8)));

  const lugPts = [
    [-0.082, 0.014], [-0.038, 0.032], [0, 0.022],
    [0.038, 0.032], [0.082, 0.014], [0.056, -0.018],
    [0, -0.010], [-0.056, -0.018]
  ];
  const lugGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(lugPts, 0.016, 0.004, {
    axis: 'z', cornerRadius: 0.004, bevelSegments: 1
  }));

  const bladeGeo = bakeConvexEdgeHighlight(makeDiamondBlade(0.38, 0.036, 0.066, 0.016, 0.28));
  const pennantGeo = makeSubdividedSheet(0.095, 0.28, 0.008, {
    segX: 5, segY: 7, topWidthRatio: 0.95, bottomWidthRatio: 0.25,
    curveZ: 0.026, pleatAmp: 0.006, pleatCount: 2, centered: false
  });
  const tasselRingGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(L.rShaft + 0.008, 0.0065, 8, 12));

  const slotMargin = 0.12;
  const usableSpan = Math.max(0.42, L.innerSpan - slotMargin * 2);
  const slotPositions = [];

  for (let i = 0; i < L.pikeCount; i++) {
    const t = L.pikeCount === 1 ? 0.5 : i / (L.pikeCount - 1);
    const sx = -usableSpan * 0.5 + t * usableSpan;
    const idx = i + 1;
    slotPositions.push(sx);

    const cup = makeMesh(`pike_cup_${idx}`, cupGeo, matIron);
    cup.position.set(sx, L.pikeBaseY - 0.008, 0.016);
    animGroup.add(cup);

    const yoke = makeMesh(`pike_yoke_${idx}`, yokeGeo, matIron);
    yoke.position.set(sx, L.upperRailY, L.upperRailD * 0.5 + 0.012);
    animGroup.add(yoke);

    const pikeZ = 0.016;
    const microYaw = (rand() - 0.5) * 0.22;

    const butt = makeMesh(`pike_butt_${idx}`, buttCapGeo, matIron);
    butt.position.set(sx, L.pikeBaseY + 0.006, pikeZ);
    animGroup.add(butt);

    const shaft = markNamedPart(makeMesh(`pike_shaft_${idx}`, shaftGeo, matWood));
    shaft.position.set(sx, L.pikeBaseY + 0.12, pikeZ);
    animGroup.add(shaft);

    const grip = makeMesh(`pike_grip_${idx}`, gripGeo, matLeather);
    grip.position.set(sx, L.pikeBaseY + 0.72, pikeZ);
    animGroup.add(grip);

    const headBaseY = L.pikeBaseY + 0.12 + shaftLen - 0.025;
    const langet = makeMesh(`pike_collar_${idx}`, langetGeo, matIron);
    langet.position.set(sx, headBaseY, pikeZ);
    animGroup.add(langet);

    const lug = makeMesh(`pike_lugs_${idx}`, lugGeo, matBrass);
    lug.position.set(sx, headBaseY + 0.15, pikeZ);
    lug.rotation.y = microYaw;
    animGroup.add(lug);

    const blade = markNamedPart(makeMesh(`pike_blade_${idx}`, bladeGeo, matSteel));
    blade.position.set(sx, headBaseY + 0.155, pikeZ);
    blade.rotation.y = microYaw;
    animGroup.add(blade);

    const tRing = makeMesh(`pike_tassel_ring_${idx}`, tasselRingGeo, matBrass);
    tRing.rotation.x = Math.PI * 0.5;
    tRing.position.set(sx, headBaseY + 0.02, pikeZ);
    animGroup.add(tRing);

    const pennant = makeMesh(`pike_pennant_${idx}`, pennantGeo, matCloth);
    pennant.position.set(sx, headBaseY + 0.015, pikeZ + L.rShaft + 0.010);
    pennant.rotation.y = microYaw + (i % 2 === 0 ? 0.16 : -0.16);
    animGroup.add(pennant);
  }

  cupGeo.dispose(); yokeGeo.dispose(); buttCapGeo.dispose(); shaftGeo.dispose();
  gripGeo.dispose(); langetGeo.dispose(); lugGeo.dispose(); bladeGeo.dispose();
  pennantGeo.dispose(); tasselRingGeo.dispose();

  // 4. Optional Asymmetric Side Armory Lantern (structure knob: hasSideLantern)
  if (L.hasSideLantern) {
    const hookX = L.postX + L.postW * 0.5;
    const hookY = L.crestBarY - 0.02;
    const lanternX = hookX + 0.17;
    const hookCurve = [
      [hookX - 0.015, hookY - 0.02, 0],
      [hookX + 0.075, hookY + 0.035, 0],
      [lanternX, hookY + 0.015, 0],
      [lanternX, hookY - 0.045, 0]
    ];
    const bracketGeo = bakeConvexEdgeHighlight(makeTaperedTube(hookCurve, [0.013, 0.012, 0.010, 0.009], 12, 8));
    const bracket = markNamedPart(makeMesh('rack_lantern_bracket', bracketGeo, matIron));
    animGroup.add(bracket);
    bracketGeo.dispose();

    makeStrutBetween(
      'rack_lantern_brace',
      [hookX - 0.012, hookY - 0.14, 0],
      [hookX + 0.095, hookY + 0.022, 0],
      [0.009, 0.009], matIron, { embed: 0.010, radialSeg: 8, parent: animGroup }
    );

    const lanternTopY = hookY - 0.055;
    const roofGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [0.088, 0], [0.064, 0.042], [0.028, 0.068], [0.012, 0.086], [0, 0.092]
    ], 6));
    const lanternRoof = markNamedPart(makeMesh('rack_lantern_cap', roofGeo, matBrass));
    lanternRoof.position.set(lanternX, lanternTopY - 0.075, 0);
    animGroup.add(lanternRoof);
    roofGeo.dispose();

    const lanternBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [0.036, 0.008], [0.068, 0.032], [0.064, 0.048], [0, 0.048]
    ], 6));
    const lanternBase = makeMesh('rack_lantern_base', lanternBaseGeo, matIron);
    lanternBase.position.set(lanternX, lanternTopY - 0.255, 0);
    animGroup.add(lanternBase);
    lanternBaseGeo.dispose();

    const glassGeo = makeLatheProfile([
      [0, 0], [0.052, 0], [0.064, 0.135], [0, 0.135]
    ], 6);
    const lanternGlass = makeMesh('rack_lantern_glass', glassGeo, matGlass, false);
    lanternGlass.position.set(lanternX, lanternTopY - 0.212, 0);
    animGroup.add(lanternGlass);
    glassGeo.dispose();

    const flameGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.030, 0)));
    const flameCore = markNamedPart(makeMesh('rack_lantern_core', flameGeo, matGlow, false));
    flameCore.scale.set(0.75, 1.35, 0.75);
    flameCore.position.set(lanternX, lanternTopY - 0.145, 0);
    animGroup.add(flameCore);
    flameGeo.dispose();

    for (let k = 0; k < 3; k++) {
      const ang = (k * Math.PI * 2) / 3 + Math.PI / 6;
      const rxBot = Math.cos(ang) * 0.056;
      const rzBot = Math.sin(ang) * 0.056;
      const rxTop = Math.cos(ang) * 0.068;
      const rzTop = Math.sin(ang) * 0.068;
      makeStrutBetween(
        `rack_lantern_rib_${k + 1}`,
        [lanternX + rxBot, lanternTopY - 0.218, rzBot],
        [lanternX + rxTop, lanternTopY - 0.072, rzTop],
        [0.006, 0.006], matIron, { embed: 0.008, radialSeg: 6, parent: animGroup }
      );
    }
  }

  rivetGeo.dispose();

  // 5. Standard Sockets & Analytical Collider
  for (let sIdx = 0; sIdx < Math.min(3, slotPositions.length); sIdx++) {
    addSocket(`slot_${sIdx + 1}`, animGroup, [slotPositions[sIdx], L.upperRailY, 0.016], [0, 0, 0], {
      accepts: ['weapon_melee']
    });
  }
  addSocket('top_stack', animGroup, [0, L.crestBarY + L.crestBarH * 0.5, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_pike_weapon_stand',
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