// Asset: wooden_runner_sled | Pack: holiday | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'wooden_runner_sled',
  name: 'Wooden Runner Sled',
  pack: 'holiday',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.78,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'steerable_mechanism', 'rideable_prop', 'customizable_colorway'],
  sceneTags: ['holiday', 'winter', 'sled', 'toboggan', 'wood', 'snow', 'cozy', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    seat_point: 'Center of slatted wooden deck for a seated character or winter prop',
    top_stack: 'Rear deck cargo zone for blankets, gift boxes, or supplies',
    slot_1: 'Front steering crossbar mount for ribbons, bells, or trail markers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'alpine_red',
      options: ['alpine_red', 'nordic_pine', 'vintage_walnut']
    },
    sledLength: {
      type: 'number',
      group: 'proportion',
      default: 1.24,
      min: 0.95,
      max: 1.55,
      step: 0.05
    },
    scale: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.75,
      max: 1.35,
      step: 0.05
    },
    hasBackrest: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasWinterCargo: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    steerAmount: {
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
      label: 'Alpine Red Hero Sled',
      values: { colorway: 'alpine_red', sledLength: 1.24, scale: 1.0, hasBackrest: true, hasWinterCargo: true, steerAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Classic Racer',
      values: { colorway: 'vintage_walnut', sledLength: 0.95, scale: 0.80, hasBackrest: false, hasWinterCargo: false, steerAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Nordic Touring Sled',
      values: { colorway: 'nordic_pine', sledLength: 1.55, scale: 1.25, hasBackrest: true, hasWinterCargo: true, steerAmount: 0.4, nightMode: false }
    },
    night_or_state: {
      label: 'Lanternlit Night Sled',
      values: { colorway: 'nordic_pine', sledLength: 1.30, scale: 1.0, hasBackrest: true, hasWinterCargo: true, steerAmount: -0.5, nightMode: true }
    },
    alt_silhouette: {
      label: 'Open Walnut Cargo Sled',
      values: { colorway: 'vintage_walnut', sledLength: 1.35, scale: 1.05, hasBackrest: false, hasWinterCargo: true, steerAmount: 0.3, nightMode: false }
    }
  },
  relatedAssets: [
    'holiday_gift_stack',
    'brass_winter_lantern',
    'wooden_snow_skis',
    'cozy_firewood_bundle'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween, makeRoundedBox, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeFaceted,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['alpine_red', 'nordic_pine', 'vintage_walnut'], 'alpine_red');
  const sledLength = clamp(options.sledLength, 0.95, 1.55, 1.24);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);
  const hasBackrest = options.hasBackrest !== undefined ? Boolean(options.hasBackrest) : true;
  const hasWinterCargo = options.hasWinterCargo !== undefined ? Boolean(options.hasWinterCargo) : true;
  const steerAmount = clamp(options.steerAmount, -1.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, sledLength, scale: scaleVal, hasBackrest, hasWinterCargo, steerAmount, nightMode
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
    alpine_red: {
      wood: '#A67244',
      woodDark: '#754B27',
      paint: '#C93B4B',
      steel: '#4B5460',
      brass: '#D8A64A',
      blanket: '#2F5F4E',
      blanketTrim: '#C93B4B',
      leather: '#5A3A22',
      rope: '#D7BE92',
      glow: '#FF9E2C'
    },
    nordic_pine: {
      wood: '#B48454',
      woodDark: '#7B5430',
      paint: '#2E6F4A',
      steel: '#46505D',
      brass: '#E0B256',
      blanket: '#B83942',
      blanketTrim: '#E8D8B8',
      leather: '#54351F',
      rope: '#DAC49B',
      glow: '#FFAE38'
    },
    vintage_walnut: {
      wood: '#7A502E',
      woodDark: '#52331B',
      paint: '#2F5A8A',
      steel: '#3E4550',
      brass: '#CFA04A',
      blanket: '#C68B3E',
      blanketTrim: '#5A3A22',
      leather: '#4A2E1A',
      rope: '#CBB38A',
      glow: '#FF9A28'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.alpine_red;

  const S = scaleVal;
  const totalLen = sledLength * S;
  const halfL = totalLen * 0.5;
  const sledW = 0.46 * S;
  const runnerX = 0.195 * S;
  const runnerThickX = 0.022 * S;
  const shoeThick = 0.011 * S;
  const shoeThickX = runnerThickX + 0.006 * S;
  const runnerBarH = 0.026 * S;
  const noseArcR = 0.118 * S;
  const curveStartZ = halfL * 0.62;
  const deckY = 0.185 * S;
  const slatThick = 0.020 * S;
  const bolsterH = 0.028 * S;
  const bolsterD = 0.036 * S;
  const steerZ = halfL * 0.56;
  const steerHalfW = sledW * 0.58;
  const rBolt = 0.0095 * S;
  const rRope = 0.010 * S;
  const rBlanket = 0.068 * S;
  const rLantern = 0.044 * S;
  const rCrystal = 0.016 * S;
  const backHeight = 0.21 * S;
  const L = strictLayout({
    S, totalLen, halfL, sledW, runnerX, runnerThickX, shoeThick, shoeThickX,
    runnerBarH, noseArcR, curveStartZ, deckY, slatThick, bolsterH, bolsterD,
    steerZ, steerHalfW, rBolt, rRope, rBlanket, rLantern, rCrystal, backHeight
  });

  const smooth = roleProfile.smoothness || 2.35;
  const matWood = makeMat('mat_sled_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.03, microTexture: true, microKind: 'wood'
  });
  const matWoodDark = makeMat('mat_sled_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.76, metalness: 0.03, microTexture: true, microKind: 'wood'
  });
  const matPaint = makeMat('mat_sled_paint', 'primary_surface', {
    color: pal.paint, roughness: 0.44, metalness: 0.05
  });
  const matSteel = makeMat('mat_sled_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_sled_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matRope = makeMat('mat_sled_rope', 'cloth_accent', {
    color: pal.rope, roughness: 0.88, metalness: 0.0, microTexture: true, microKind: 'woven_basket'
  });
  const matBlanket = makeMat('mat_sled_blanket', 'cloth_accent', {
    color: pal.blanket, roughness: 0.86, metalness: 0.0, microTexture: true, microKind: 'cloth_fold'
  });
  const matBlanketTrim = makeMat('mat_sled_blanket_trim', 'cloth_accent', {
    color: pal.blanketTrim, roughness: 0.84, metalness: 0.0, microTexture: true, microKind: 'cloth_fold'
  });
  const matLeather = makeMat('mat_sled_leather', 'secondary_trim', {
    color: pal.leather, roughness: 0.66, metalness: 0.03, microTexture: true, microKind: 'leather'
  });
  const matGlass = makeMat('mat_sled_glass', 'glass_clear', {
    color: '#DDF2FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_sled_glow', 'emissive_core', {
    color: pal.glow, roughness: 0.14, metalness: 0.10,
    emissive: pal.glow, emissiveIntensity: nightMode ? 1.45 : 0.20,
    dayEmissive: pal.glow, dayEmissiveIntensity: 0.20,
    nightEmissive: pal.glow, nightEmissiveIntensity: 1.45
  });

  registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.alpine_red;
    if (matByName.mat_sled_wood) matByName.mat_sled_wood.color.set(p.wood);
    if (matByName.mat_sled_wood_dark) matByName.mat_sled_wood_dark.color.set(p.woodDark);
    if (matByName.mat_sled_paint) matByName.mat_sled_paint.color.set(p.paint);
    if (matByName.mat_sled_steel) matByName.mat_sled_steel.color.set(p.steel);
    if (matByName.mat_sled_brass) matByName.mat_sled_brass.color.set(p.brass);
    if (matByName.mat_sled_rope) matByName.mat_sled_rope.color.set(p.rope);
    if (matByName.mat_sled_blanket) matByName.mat_sled_blanket.color.set(p.blanket);
    if (matByName.mat_sled_blanket_trim) matByName.mat_sled_blanket_trim.color.set(p.blanketTrim);
    if (matByName.mat_sled_leather) matByName.mat_sled_leather.color.set(p.leather);
    if (matByName.mat_sled_glow) {
      matByName.mat_sled_glow.color.set(p.glow);
      setDayEmissive(matByName.mat_sled_glow, p.glow, 0.20);
      setNightEmissive(matByName.mat_sled_glow, p.glow, 1.45);
    }
  });

  // 1. Curved Wooden Runners + Forged Steel Runner Shoes (flat at y = 0)
  const arcCz = L.curveStartZ;
  const arcCy = L.shoeThick + L.noseArcR;
  const arcSegs = 12;
  const angStart = -Math.PI * 0.5;
  const angEnd = Math.PI * 0.36;

  const runnerPts = [[-L.halfL, L.shoeThick]];
  for (let i = 0; i <= arcSegs; i++) {
    const a = angStart + (angEnd - angStart) * (i / arcSegs);
    runnerPts.push([arcCz + L.noseArcR * Math.cos(a), arcCy + L.noseArcR * Math.sin(a)]);
  }
  const innerArcR = L.noseArcR - L.runnerBarH;
  for (let i = arcSegs; i >= 0; i--) {
    const a = angStart + (angEnd - angStart) * (i / arcSegs);
    runnerPts.push([arcCz + innerArcR * Math.cos(a), arcCy + innerArcR * Math.sin(a)]);
  }
  runnerPts.push([-L.halfL, L.shoeThick + L.runnerBarH]);

  const runnerGeo = makeBeveledExtrude(runnerPts, L.runnerThickX, 0.004 * S, {
    axis: 'x', cornerRadius: 0.003 * S, bevelSegments: 2
  });

  const shoeOuterR = L.noseArcR + L.shoeThick;
  const shoeInnerR = L.noseArcR - 0.002 * S;
  const shoeAngEnd = Math.PI * 0.34;
  const shoePts = [[-L.halfL - 0.008 * S, 0]];
  for (let i = 0; i <= arcSegs; i++) {
    const a = angStart + (shoeAngEnd - angStart) * (i / arcSegs);
    shoePts.push([arcCz + shoeOuterR * Math.cos(a), arcCy + shoeOuterR * Math.sin(a)]);
  }
  for (let i = arcSegs; i >= 0; i--) {
    const a = angStart + (shoeAngEnd - angStart) * (i / arcSegs);
    shoePts.push([arcCz + shoeInnerR * Math.cos(a), arcCy + shoeInnerR * Math.sin(a)]);
  }
  shoePts.push([-L.halfL - 0.008 * S, L.shoeThick + 0.002 * S]);

  const shoeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(shoePts, L.shoeThickX, 0.0025 * S, {
    axis: 'x', cornerRadius: 0.002 * S, bevelSegments: 1
  }));

  for (const [tag, sx] of [['l', 1], ['r', -1]]) {
    const runner = markNamedPart(makeMesh(`sled_runner_${tag}`, runnerGeo, matPaint));
    runner.position.set(sx * L.runnerX, 0, 0);
    animGroup.add(runner);

    const shoe = markNamedPart(makeMesh(`sled_shoe_${tag}`, shoeGeo, matSteel));
    shoe.position.set(sx * L.runnerX, 0, 0);
    animGroup.add(shoe);
  }
  runnerGeo.dispose();
  shoeGeo.dispose();

  // 2. Transverse Steel Arch Knees, Diagonal Braces & Wooden Cross-Bolsters
  const stationZs = [-L.halfL * 0.74, -L.halfL * 0.08, L.steerZ];
  const bolsterGeo = makeRoundedBox(L.sledW + 0.02 * S, L.bolsterH, L.bolsterD, 0.006 * S, 2, smooth);
  const footClampGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.runnerThickX + 0.016 * S, 0.024 * S, 0.044 * S, 0.005 * S, 1, 2.8));

  for (let i = 0; i < stationZs.length; i++) {
    const kz = stationZs[i];
    const bolster = markNamedPart(makeMesh(`sled_bolster_${i + 1}`, bolsterGeo, matWoodDark));
    bolster.position.set(0, L.deckY - L.slatThick - L.bolsterH * 0.5 + 0.003 * S, kz);
    animGroup.add(bolster);

    for (const [tag, sx] of [['l', 1], ['r', -1]]) {
      const clampMesh = makeMesh(`sled_knee_clamp_${i + 1}_${tag}`, footClampGeo, matSteel);
      clampMesh.position.set(sx * L.runnerX, L.shoeThick + L.runnerBarH * 0.55, kz);
      animGroup.add(clampMesh);

      makeStrutBetween(
        `sled_knee_post_${i + 1}_${tag}`,
        [sx * L.runnerX, L.shoeThick + L.runnerBarH * 0.7, kz],
        [sx * (L.runnerX - 0.014 * S), L.deckY - L.slatThick - L.bolsterH * 0.35, kz],
        [0.012 * S, 0.010 * S],
        matSteel,
        { embed: 0.014 * S, radialSeg: 8, parent: animGroup }
      );

      makeStrutBetween(
        `sled_knee_brace_${i + 1}_${tag}`,
        [sx * (L.runnerX - 0.006 * S), L.shoeThick + L.runnerBarH + 0.010 * S, kz],
        [sx * (L.runnerX * 0.36), L.deckY - L.slatThick - L.bolsterH * 0.65, kz],
        [0.0085 * S, 0.0085 * S],
        matSteel,
        { embed: 0.012 * S, radialSeg: 6, parent: animGroup }
      );
    }
  }
  bolsterGeo.dispose();
  footClampGeo.dispose();

  // Rear Steel Heel Brace & Front Nose Tie-Bar connecting left/right runners
  makeStrutBetween(
    'sled_rear_brace',
    [-L.runnerX, L.shoeThick + L.runnerBarH * 0.6, -L.halfL * 0.90],
    [L.runnerX, L.shoeThick + L.runnerBarH * 0.6, -L.halfL * 0.90],
    0.009 * S,
    matSteel,
    { embed: 0.012 * S, radialSeg: 8, parent: animGroup }
  );

  const noseTipZ = arcCz + L.noseArcR * Math.cos(angEnd * 0.85);
  const noseTipY = arcCy + L.noseArcR * Math.sin(angEnd * 0.85);
  makeStrutBetween(
    'sled_nose_tiebar',
    [-L.runnerX, noseTipY, noseTipZ],
    [L.runnerX, noseTipY, noseTipZ],
    0.010 * S,
    matSteel,
    { embed: 0.012 * S, radialSeg: 8, parent: animGroup }
  );

  // 3. Slatted Wooden Deck (5 sculpted longitudinal slats + carriage bolts + crest decal)
  const slatConfigs = [
    { name: 'deck_slat_outer_l', x: L.sledW * 0.42, w: 0.068 * S, len: L.totalLen * 0.84, zOff: -L.halfL * 0.05, mat: matPaint },
    { name: 'deck_slat_inner_l', x: L.sledW * 0.21, w: 0.072 * S, len: L.totalLen * 0.88, zOff: -L.halfL * 0.03, mat: matWood },
    { name: 'deck_slat_center',  x: 0,              w: 0.088 * S, len: L.totalLen * 0.93, zOff: 0,              mat: matWood },
    { name: 'deck_slat_inner_r', x: -L.sledW * 0.21, w: 0.072 * S, len: L.totalLen * 0.88, zOff: -L.halfL * 0.03, mat: matWood },
    { name: 'deck_slat_outer_r', x: -L.sledW * 0.42, w: 0.068 * S, len: L.totalLen * 0.84, zOff: -L.halfL * 0.05, mat: matPaint }
  ];

  let centerSlatMesh = null;
  const boltGeo = new THREE.SphereGeometry(L.rBolt, 8, 6);

  for (let si = 0; si < slatConfigs.length; si++) {
    const cfg = slatConfigs[si];
    const slatGeo = makeRoundedBox(cfg.w, L.slatThick, cfg.len, 0.0055 * S, 2, smooth);
    const slatMesh = markNamedPart(makeMesh(cfg.name, slatGeo, cfg.mat));
    slatMesh.position.set(cfg.x, L.deckY - L.slatThick * 0.5, cfg.zOff);
    if (si !== 2) slatMesh.rotation.z = (rand() - 0.5) * 0.012;
    animGroup.add(slatMesh);
    slatGeo.dispose();

    if (si === 2) centerSlatMesh = slatMesh;

    for (let bi = 0; bi < stationZs.length; bi++) {
      const bolt = makeMesh(`deck_bolt_${si + 1}_${bi + 1}`, boltGeo, matBrass, false);
      bolt.scale.set(1, 0.55, 1);
      bolt.position.set(cfg.x, L.deckY + 0.001 * S, stationZs[bi]);
      animGroup.add(bolt);
    }
  }
  boltGeo.dispose();

  // Rear Tail Plaque (back_34 detail)
  const tailPlaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.sledW * 0.72, 0.022 * S, 0.018 * S, 0.005 * S, 1, 2.8));
  const tailPlaque = makeMesh('sled_tail_plaque', tailPlaqueGeo, matBrass);
  tailPlaque.position.set(0, L.deckY - L.slatThick * 0.5, -L.halfL * 0.93 - 0.006 * S);
  animGroup.add(tailPlaque);
  tailPlaqueGeo.dispose();

  // Always-present Front Nose Bezel & Luminous Alpine Reflector Crystal (nightMode anchor)
  const noseBezelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0.036 * S], [0.032 * S, 0], [0, -0.036 * S], [-0.032 * S, 0]],
    0.012 * S, 0.003 * S, { axis: 'y', cornerRadius: 0.005 * S, bevelSegments: 1 }
  ));
  const noseBezel = markNamedPart(makeMesh('sled_nose_bezel', noseBezelGeo, matBrass));
  noseBezel.position.set(0, L.deckY + 0.005 * S, L.halfL * 0.84);
  animGroup.add(noseBezel);
  noseBezelGeo.dispose();

  const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCrystal, 0)));
  const noseCrystal = markNamedPart(makeMesh('sled_nose_crystal', crystalGeo, matGlow, false));
  noseCrystal.scale.set(1.0, 0.58, 1.25);
  noseCrystal.position.set(0, L.deckY + 0.014 * S, L.halfL * 0.84);
  animGroup.add(noseCrystal);
  crystalGeo.dispose();

  // Top-Down Vintage Sled Crest Decal on Center Slat
  const matDeckDecal = makeCanvasDecal('mat_sled_crest_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = '#D8A64A';
    ctx2d.lineWidth = 2.5;
    ctx2d.strokeRect(18, 18, w - 36, h - 36);
    ctx2d.fillStyle = '#3B2412';
    ctx2d.font = 'bold 28px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ALPINE', w * 0.5, h * 0.34, w - 52);
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.font = 'bold 24px Georgia, serif';
    ctx2d.fillText('FLYER', w * 0.5, h * 0.66, w - 52);
  }, { width: 256, height: 128, roughness: 0.45, metalness: 0.08 });

  if (centerSlatMesh) {
    mountSurfaceDecal('sled_deck_crest', centerSlatMesh, matDeckDecal, [0.074 * S, 0.24 * S], {
      face: '+y',
      offsetUV: [0, -0.06 * S],
      surfaceOffset: 0.0045 * S,
      conformToSurface: 'auto',
      parent: animGroup
    });
  }

  // 4. Articulated Front Steering Crossbar (hinge_mechanism: lever_pivot -> steer_offset)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.deckY + 0.015 * S, L.steerZ], {
    role: 'steering_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-28, 28] }
  }));
  const steerOffset = makeOffsetGroup(leverPivot, 'steer_offset', { rot: [0, steerAmount * 0.42, 0] });

  const steerBarGeo = makeRoundedBox(L.steerHalfW * 1.72, 0.024 * S, 0.040 * S, 0.007 * S, 2, smooth);
  const steerBar = markNamedPart(makeMesh('steer_crossbar', steerBarGeo, matPaint));
  steerOffset.add(steerBar);
  steerBarGeo.dispose();

  const kingpinGeo = makeLatheProfile([
    [0, -0.016 * S], [0.022 * S, -0.016 * S], [0.022 * S, 0.014 * S],
    [0.016 * S, 0.022 * S], [0, 0.024 * S]
  ], 14);
  const kingpin = makeMesh('steer_kingpin_cap', kingpinGeo, matBrass);
  steerOffset.add(kingpin);
  kingpinGeo.dispose();

  const gripGeo = makeLatheProfile([
    [0, 0], [0.016 * S, 0], [0.019 * S, 0.016 * S], [0.015 * S, 0.055 * S],
    [0.018 * S, 0.072 * S], [0.012 * S, 0.082 * S], [0, 0.084 * S]
  ], 12);
  const ferruleGeo = makeLatheProfile([
    [0, 0], [0.019 * S, 0], [0.019 * S, 0.016 * S], [0, 0.016 * S]
  ], 12);

  for (const [tag, sx] of [['l', 1], ['r', -1]]) {
    const grip = makeMesh(`steer_grip_${tag}`, gripGeo, matWoodDark);
    grip.rotation.z = -sx * Math.PI * 0.5;
    grip.position.set(sx * (L.steerHalfW * 0.84), 0, 0);
    steerOffset.add(grip);

    const ferrule = makeMesh(`steer_ferrule_${tag}`, ferruleGeo, matBrass);
    ferrule.rotation.z = -sx * Math.PI * 0.5;
    ferrule.position.set(sx * (L.steerHalfW * 0.82), 0, 0);
    steerOffset.add(ferrule);

    makeStrutBetween(
      `steer_tierod_${tag}`,
      [sx * (L.steerHalfW * 0.52), -0.010 * S, 0.010 * S],
      [sx * L.runnerX, noseTipY - (L.deckY + 0.015 * S) - 0.018 * S, noseTipZ - L.steerZ - 0.015 * S],
      0.0065 * S,
      matSteel,
      { embed: 0.008 * S, radialSeg: 6, parent: steerOffset }
    );
  }
  gripGeo.dispose();
  ferruleGeo.dispose();

  // Coiled Hemp Tow Rope + Wooden Pull Toggle anchored to steering crossbar
  const ropeSpanZ = (noseTipZ - L.steerZ) + 0.16 * S;
  const ropePts = [
    [-L.steerHalfW * 0.78, 0.002 * S, 0.012 * S],
    [-L.steerHalfW * 0.62, 0.018 * S, ropeSpanZ * 0.45],
    [-L.steerHalfW * 0.28, -0.022 * S, ropeSpanZ * 0.88],
    [0, -0.036 * S, ropeSpanZ],
    [L.steerHalfW * 0.28, -0.022 * S, ropeSpanZ * 0.88],
    [L.steerHalfW * 0.62, 0.018 * S, ropeSpanZ * 0.45],
    [L.steerHalfW * 0.78, 0.002 * S, 0.012 * S]
  ];
  const ropeGeo = makeTaperedTube(ropePts, L.rRope, 22, 8, { profile: 'round', capEnds: true });
  const towRope = markNamedPart(makeMesh('sled_tow_rope', ropeGeo, matRope));
  steerOffset.add(towRope);
  ropeGeo.dispose();

  const toggleGeo = makeLatheProfile([
    [0, -0.052 * S], [0.014 * S, -0.048 * S], [0.017 * S, -0.020 * S],
    [0.015 * S, 0], [0.017 * S, 0.020 * S], [0.014 * S, 0.048 * S], [0, 0.052 * S]
  ], 12);
  const towToggle = makeMesh('sled_tow_toggle', toggleGeo, matWoodDark);
  towToggle.rotation.z = Math.PI * 0.5;
  towToggle.position.set(0, -0.036 * S, ropeSpanZ);
  steerOffset.add(towToggle);
  toggleGeo.dispose();

  // 5. Optional Folding Wooden Backrest (structure knob: hasBackrest)
  if (hasBackrest) {
    const backRearZ = -L.halfL * 0.87;
    const backArmZ = -L.halfL * 0.44;
    const railY = L.deckY + L.backHeight;
    const railHalfW = L.sledW * 0.44;

    const railPts = [
      [-railHalfW, railY - 0.025 * S, backArmZ],
      [-railHalfW, railY - 0.010 * S, backRearZ + 0.06 * S],
      [-railHalfW * 0.72, railY, backRearZ],
      [0, railY + 0.014 * S, backRearZ - 0.012 * S],
      [railHalfW * 0.72, railY, backRearZ],
      [railHalfW, railY - 0.010 * S, backRearZ + 0.06 * S],
      [railHalfW, railY - 0.025 * S, backArmZ]
    ];
    const railGeo = makeTaperedTube(railPts, 0.016 * S, 24, 8, {
      profile: 'rect', aspect: 0.68, normalHint: [0, 1, 0], capEnds: true
    });
    const backRail = markNamedPart(makeMesh('sled_backrest_rail', railGeo, matPaint));
    animGroup.add(backRail);
    railGeo.dispose();

    const spindleGeo = makeLatheProfile([
      [0, 0], [0.011 * S, 0], [0.010 * S, L.backHeight * 0.25],
      [0.013 * S, L.backHeight * 0.50], [0.009 * S, L.backHeight * 0.78],
      [0.011 * S, L.backHeight + 0.012 * S], [0, L.backHeight + 0.012 * S]
    ], 10);

    const spindlePos = [
      [-railHalfW, backArmZ + 0.015 * S, -0.022 * S],
      [-railHalfW * 0.78, backRearZ + 0.010 * S, 0],
      [0, backRearZ - 0.008 * S, 0.010 * S],
      [railHalfW * 0.78, backRearZ + 0.010 * S, 0],
      [railHalfW, backArmZ + 0.015 * S, -0.022 * S]
    ];
    for (let pi = 0; pi < spindlePos.length; pi++) {
      const [px, pz, dy] = spindlePos[pi];
      const sp = makeMesh(`backrest_spindle_${pi + 1}`, spindleGeo, matWood);
      sp.position.set(px, L.deckY - 0.008 * S, pz);
      sp.scale.set(1, (L.backHeight + dy + 0.014 * S) / (L.backHeight + 0.012 * S), 1);
      animGroup.add(sp);
    }
    spindleGeo.dispose();

    for (const [tag, sx] of [['l', 1], ['r', -1]]) {
      makeStrutBetween(
        `backrest_brace_${tag}`,
        [sx * (railHalfW * 0.96), L.deckY - 0.005 * S, backRearZ + 0.03 * S],
        [sx * (railHalfW * 0.96), railY - 0.018 * S, backArmZ + 0.06 * S],
        0.0065 * S,
        matBrass,
        { embed: 0.010 * S, radialSeg: 6, parent: animGroup }
      );
    }
  }

  // 6. Optional Winter Cargo: Rolled Wool Blanket + Straps + Cozy Brass Lantern (structure knob: hasWinterCargo)
  if (hasWinterCargo) {
    const blanketZ = -L.halfL * 0.34;
    const blanketY = L.deckY + L.rBlanket - 0.005 * S;
    const blanketLen = L.sledW * 0.84;

    const blanketGeo = makeLatheProfile([
      [0, -blanketLen * 0.5], [L.rBlanket * 0.86, -blanketLen * 0.5],
      [L.rBlanket, -blanketLen * 0.44], [L.rBlanket * 1.03, 0],
      [L.rBlanket, blanketLen * 0.44], [L.rBlanket * 0.86, blanketLen * 0.5],
      [0, blanketLen * 0.5]
    ], 16);
    const blanket = markNamedPart(makeMesh('cargo_blanket_roll', blanketGeo, matBlanket));
    blanket.rotation.z = -Math.PI * 0.5;
    blanket.position.set(0, blanketY, blanketZ);
    animGroup.add(blanket);
    blanketGeo.dispose();

    const spiralEndGeo = new THREE.TorusGeometry(L.rBlanket * 0.48, 0.008 * S, 6, 14);
    for (const [tag, sx] of [['l', 1], ['r', -1]]) {
      const spiral = makeMesh(`cargo_blanket_spiral_${tag}`, spiralEndGeo, matBlanketTrim, false);
      spiral.rotation.y = Math.PI * 0.5;
      spiral.position.set(sx * (blanketLen * 0.5 + 0.002 * S), blanketY, blanketZ);
      animGroup.add(spiral);

      const strapX = sx * (blanketLen * 0.28);
      const strapR = L.rBlanket + 0.005 * S;
      const strapPts = [];
      for (let a = 0; a < 12; a++) {
        const ang = (a / 12) * Math.PI * 2;
        strapPts.push([strapX, blanketY + Math.sin(ang) * strapR, blanketZ + Math.cos(ang) * strapR]);
      }
      const strapGeo = makeTaperedTube(strapPts, 0.009 * S, 18, 6, {
        closed: true, profile: 'strap', aspect: 0.45
      });
      const strap = makeMesh(`cargo_strap_${tag}`, strapGeo, matLeather);
      animGroup.add(strap);
      strapGeo.dispose();

      const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.012 * S, 0.026 * S, 0.003 * S, 1, 2.8));
      const buckle = makeMesh(`cargo_buckle_${tag}`, buckleGeo, matBrass);
      buckle.position.set(strapX, blanketY + strapR + 0.003 * S, blanketZ);
      animGroup.add(buckle);
      buckleGeo.dispose();
    }
    spiralEndGeo.dispose();

    // Asymmetric Cozy Brass Winter Lantern mounted on right-front deck
    const lx = -L.sledW * 0.23;
    const lz = L.halfL * 0.16;
    const ly = L.deckY - 0.003 * S;
    const lanternH = 0.135 * S;

    const lBaseGeo = makeLatheProfile([
      [0, 0], [L.rLantern * 1.12, 0], [L.rLantern * 1.04, 0.024 * S],
      [L.rLantern * 0.88, 0.032 * S], [0, 0.032 * S]
    ], 14);
    const lBase = markNamedPart(makeMesh('cargo_lantern_base', lBaseGeo, matBrass));
    lBase.position.set(lx, ly, lz);
    animGroup.add(lBase);
    lBaseGeo.dispose();

    const lGlassGeo = makeLatheProfile([
      [L.rLantern * 0.72, 0.028 * S], [L.rLantern * 0.82, 0.068 * S],
      [L.rLantern * 0.70, lanternH - 0.030 * S]
    ], 14);
    const lGlass = makeMesh('cargo_lantern_glass', lGlassGeo, matGlass, false);
    lGlass.position.set(lx, ly, lz);
    animGroup.add(lGlass);
    lGlassGeo.dispose();

    const flameGeo = makeSmoothBlob(L.rLantern * 0.34, {
      wSeg: 10, hSeg: 8, amp: 0.10, freq: 2.5, scaleX: 0.85, scaleY: 1.45, scaleZ: 0.85, seed: 11
    });
    const lFlame = markNamedPart(makeMesh('cargo_lantern_core', flameGeo, matGlow, false));
    lFlame.position.set(lx, ly + 0.066 * S, lz);
    animGroup.add(lFlame);
    flameGeo.dispose();

    const lCapGeo = makeLatheProfile([
      [0, lanternH - 0.032 * S], [L.rLantern * 1.05, lanternH - 0.032 * S],
      [L.rLantern * 0.92, lanternH - 0.012 * S], [L.rLantern * 0.45, lanternH + 0.008 * S],
      [0, lanternH + 0.014 * S]
    ], 14);
    const lCap = makeMesh('cargo_lantern_cap', lCapGeo, matBrass);
    lCap.position.set(lx, ly, lz);
    animGroup.add(lCap);
    lCapGeo.dispose();

    for (let ci = 0; ci < 4; ci++) {
      const ca = (ci / 4) * Math.PI * 2 + Math.PI * 0.25;
      const gx = lx + Math.cos(ca) * (L.rLantern * 0.92);
      const gz = lz + Math.sin(ca) * (L.rLantern * 0.92);
      makeStrutBetween(
        `cargo_lantern_cage_${ci + 1}`,
        [gx, ly + 0.020 * S, gz],
        [gx, ly + lanternH - 0.026 * S, gz],
        0.004 * S,
        matBrass,
        { embed: 0.006 * S, radialSeg: 6, parent: animGroup }
      );
    }

    const bailPts = [
      [lx - L.rLantern * 0.72, ly + lanternH - 0.018 * S, lz],
      [lx - L.rLantern * 0.62, ly + lanternH + 0.038 * S, lz],
      [lx, ly + lanternH + 0.056 * S, lz],
      [lx + L.rLantern * 0.62, ly + lanternH + 0.038 * S, lz],
      [lx + L.rLantern * 0.72, ly + lanternH - 0.018 * S, lz]
    ];
    const bailGeo = makeTaperedTube(bailPts, 0.0045 * S, 14, 6, { profile: 'round', capEnds: true });
    const lBail = makeMesh('cargo_lantern_bail', bailGeo, matSteel);
    animGroup.add(lBail);
    bailGeo.dispose();
  }

  // 7. Standard Sockets & Analytical Physics Collider
  addSocket('seat_point', animGroup, [0, L.deckY + 0.006 * S, -0.04 * S], [0, 0, 0], {
    accepts: ['character_rider', 'prop_small', 'pickup']
  });
  addSocket('top_stack', animGroup, [0, L.deckY + 0.006 * S, -L.halfL * 0.36], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', steerOffset, [0, 0.020 * S, 0.025 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_wooden_runner_sled',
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