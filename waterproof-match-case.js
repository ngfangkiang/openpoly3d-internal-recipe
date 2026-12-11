// Asset: waterproof_match_case | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Blueprint: Hollow waterproof survival match canister with O-ring seal, hinged compass lid,
// front toggle latch, side ferrocerium striker rod, rear paracord bail, and stormproof matches.

export const meta = {
  id: 'waterproof_match_case',
  name: 'Waterproof Match Case',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.28,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'camping_gear', 'customizable_colorway'],
  sceneTags: ['camping', 'outdoor', 'survival', 'match_case', 'waterproof', 'firestarter', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside hollow waterproof chamber for stormproof matches or tinder pickups',
    top_stack: 'Top center of closed lid above the compass bezel for small props or survival tags'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'rescue_orange',
      options: ['rescue_orange', 'expedition_brass', 'ranger_olive']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    caseHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.42,
      min: 0.32,
      max: 0.56,
      step: 0.02
    },
    hasMatchesAndStriker: {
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
      label: 'Rescue Orange Survival Case',
      values: { colorway: 'rescue_orange', accentColor: '', caseHeight: 0.42, hasMatchesAndStriker: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Olive Tube',
      values: { colorway: 'ranger_olive', accentColor: '', caseHeight: 0.34, hasMatchesAndStriker: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Expedition Brass Kit',
      values: { colorway: 'expedition_brass', accentColor: '', caseHeight: 0.54, hasMatchesAndStriker: true, openAmount: 0.7, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Lume Rescue Case',
      values: { colorway: 'rescue_orange', accentColor: '#00E5FF', caseHeight: 0.44, hasMatchesAndStriker: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Tall Brass Field Cylinder',
      values: { colorway: 'expedition_brass', accentColor: '#FF9E2C', caseHeight: 0.48, hasMatchesAndStriker: false, openAmount: 0.3, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'brass_camp_lantern',
    'camping_folding_knife',
    'survival_canteen_flask',
    'campfire_cooking_pot'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['rescue_orange', 'expedition_brass', 'ranger_olive'], 'rescue_orange');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const caseHeight = clamp(options.caseHeight, 0.32, 0.56, 0.42);
  const hasMatchesAndStriker = options.hasMatchesAndStriker !== undefined ? Boolean(options.hasMatchesAndStriker) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, caseHeight, hasMatchesAndStriker, openAmount, nightMode, scale: scaleVal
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
    rescue_orange:    { body: '#E85D24', trim: '#D4A24C', steel: '#B8C4D0', rubber: '#2B3038', cord: '#C93B4B', lume: '#00E5FF', matchTip: '#D93829' },
    expedition_brass: { body: '#C8963E', trim: '#E6B84C', steel: '#525964', rubber: '#322B26', cord: '#3B8C5A', lume: '#FF9E2C', matchTip: '#C93B4B' },
    ranger_olive:     { body: '#4A6345', trim: '#BFA054', steel: '#8E99A8', rubber: '#262B30', cord: '#D4A24C', lume: '#6CFF7A', matchTip: '#E04826' }
  };
  const pal = PALETTES[colorway] || PALETTES.rescue_orange;
  const lumeHex = resolveHex(accentColor, pal.lume);

  const S = scaleVal;
  const totalH = caseHeight * S;
  const rBody = 0.095 * S;
  const rBase = 0.098 * S;
  const rNeck = 0.078 * S;
  const rInner = 0.064 * S;
  const rLid = 0.098 * S;
  const rCompass = 0.056 * S;
  const bumperH = 0.042 * S;
  const neckH = 0.052 * S;
  const lidCapH = 0.082 * S;
  const bodyH = totalH - lidCapH * 0.58;
  const wallBotY = bumperH + 0.016 * S;
  const chamberH = bodyH - wallBotY;
  const lidHingeY = bodyH - neckH * 0.22;
  const lidHingeZ = -(rBody + 0.016 * S);
  const lidCenterZ = -lidHingeZ;
  const lidSkirtBotY = -neckH * 0.42;
  const lidInnerCeilY = lidCapH * 0.44;
  const lidWellFloorY = lidCapH * 0.62;
  const lidTotalH = lidCapH * 0.78;
  const rMatch = 0.011 * S;
  const rFerro = 0.015 * S;
  const smoothG2 = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    S, totalH, rBody, rBase, rNeck, rInner, rLid, rCompass,
    bumperH, neckH, lidCapH, bodyH, wallBotY, chamberH,
    lidHingeY, lidHingeZ, lidCenterZ, lidSkirtBotY, lidInnerCeilY, lidWellFloorY, lidTotalH,
    rMatch, rFerro, smoothG2, hasMatchesAndStriker
  });

  const matBody = makeMat('mat_case_body', 'primary_surface', {
    color: pal.body,
    roughness: 0.42,
    metalness: 0.28,
    hdrMetalness: 0.58,
    microTexture: true,
    microKind: 'knurled_grip',
    normalScale: 0.45,
    weathering: 'subtle'
  });
  const matRubber = makeMat('mat_case_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber',
    normalScale: 0.55
  });
  const matBrass = makeMat('mat_case_brass', 'metal_hardware', {
    color: pal.trim,
    roughness: 0.25,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matSteel = makeMat('mat_case_steel', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.28,
    metalness: 0.54,
    hdrMetalness: 0.88
  });
  const matFerro = makeMat('mat_case_ferro', 'stone_mineral', {
    color: '#343A42',
    roughness: 0.84,
    metalness: 0.14,
    microTexture: true,
    microKind: 'stone',
    normalScale: 0.60
  });
  const matMatchWood = makeMat('mat_match_wood', 'wood_natural', {
    color: '#D8B27C',
    roughness: 0.76,
    metalness: 0.02
  });
  const matMatchTip = makeMat('mat_match_tip', 'secondary_trim', {
    color: pal.matchTip,
    roughness: 0.22,
    metalness: 0.05
  });
  const matParacord = makeMat('mat_case_paracord', 'cloth_accent', {
    color: pal.cord,
    roughness: 0.82,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cloth_fold',
    normalScale: 0.50
  });
  const matGlass = makeMat('mat_compass_glass', 'glass_clear', {
    color: '#CFEFFF',
    roughness: 0.09,
    metalness: 0.12,
    transparent: true,
    opacity: 0.30,
    depthWrite: false
  });
  const matLume = makeMat('mat_case_lume', 'emissive_core', {
    color: lumeHex,
    roughness: 0.16,
    metalness: 0.10,
    emissive: lumeHex,
    emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: lumeHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: lumeHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.rescue_orange;
    const lHex = rHex(applied.accentColor, p.lume);
    if (matByName.mat_case_body) matByName.mat_case_body.color.set(p.body);
    if (matByName.mat_case_brass) matByName.mat_case_brass.color.set(p.trim);
    if (matByName.mat_case_steel) matByName.mat_case_steel.color.set(p.steel);
    if (matByName.mat_case_rubber) matByName.mat_case_rubber.color.set(p.rubber);
    if (matByName.mat_case_paracord) matByName.mat_case_paracord.color.set(p.cord);
    if (matByName.mat_match_tip) matByName.mat_match_tip.color.set(p.matchTip);
    if (matByName.mat_case_lume) {
      matByName.mat_case_lume.color.set(lHex);
      setDayEmissive(matByName.mat_case_lume, lHex, 0.16);
      setNightEmissive(matByName.mat_case_lume, lHex, 1.45);
    }
  });

  const radSeg = lodSeg(24, 14);

  // 1. Base Rubber Protective Bumper (grounded at y = 0)
  const bumperProfile = [
    [0, 0],
    [L.rBase * 0.86, 0],
    [L.rBase, 0.008 * S],
    [L.rBase * 1.02, L.bumperH * 0.52],
    [L.rBase * 0.99, L.bumperH],
    [L.rBody * 0.88, L.bumperH + 0.008 * S],
    [0, L.bumperH + 0.008 * S]
  ];
  const bumperGeo = makeLatheProfile(bumperProfile, radSeg, null, 38);
  const bumperMesh = markNamedPart(makeMesh('case_base_bumper', bumperGeo, matRubber));
  animGroup.add(bumperMesh);
  bumperGeo.dispose();

  // 2. Main Hollow Waterproof Canister Body (watertight lathe with real inner chamber)
  const shoulderY = L.bodyH - L.neckH;
  const bodyProfile = [
    [0, L.bumperH - 0.008 * S],
    [L.rBody * 0.94, L.bumperH - 0.008 * S],
    [L.rBody, L.bumperH + 0.010 * S],
    [L.rBody * 1.03, L.bumperH + (shoulderY - L.bumperH) * 0.22],
    [L.rBody * 0.97, L.bumperH + (shoulderY - L.bumperH) * 0.50],
    [L.rBody * 1.03, L.bumperH + (shoulderY - L.bumperH) * 0.78],
    [L.rBody * 1.01, shoulderY - 0.010 * S],
    [L.rNeck + 0.006 * S, shoulderY],
    [L.rNeck, shoulderY + 0.006 * S],
    [L.rNeck, L.bodyH - 0.006 * S],
    [L.rNeck - 0.004 * S, L.bodyH],
    [L.rInner + 0.004 * S, L.bodyH],
    [L.rInner, L.bodyH - 0.006 * S],
    [L.rInner, L.wallBotY + 0.008 * S],
    [L.rInner * 0.82, L.wallBotY],
    [0, L.wallBotY]
  ];
  const bodyGeo = makeLatheProfile(bodyProfile, radSeg, null, 42);
  const bodyMesh = markNamedPart(makeMesh('case_canister_body', bodyGeo, matBody));
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  // 3. Threaded Neck Collar Rings & Waterproof Rubber O-Ring Gasket
  const oringGeo = new THREE.TorusGeometry(L.rNeck + 0.004 * S, 0.0075 * S, 8, radSeg);
  const oringMesh = markNamedPart(makeMesh('case_waterproof_oring', oringGeo, matRubber));
  oringMesh.rotation.x = Math.PI / 2;
  oringMesh.position.set(0, shoulderY + L.neckH * 0.42, 0);
  animGroup.add(oringMesh);
  oringGeo.dispose();

  const threadRingGeo = new THREE.TorusGeometry(L.rNeck + 0.002 * S, 0.0032 * S, 6, radSeg);
  for (const [ti, ty] of [[1, shoulderY + L.neckH * 0.72], [2, shoulderY + L.neckH * 0.88]]) {
    const tr = makeMesh(`case_neck_thread_${ti}`, threadRingGeo, matBrass);
    tr.rotation.x = Math.PI / 2;
    tr.position.set(0, ty, 0);
    animGroup.add(tr);
  }
  threadRingGeo.dispose();

  // 4. Anti-Roll Vertical Grip Ribs (staggered around diagonals so +Z/-Z/+X/-X hardware stays clear)
  const ribH = (shoulderY - L.bumperH) * 0.64;
  const ribMidY = L.bumperH + (shoulderY - L.bumperH) * 0.50;
  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, ribH, 0.016 * S, 0.005 * S, 1, L.smoothG2));
  const ribAngles = [38, 142, 218, 322];
  for (const [ri, deg] of ribAngles.entries()) {
    const rad = (deg * Math.PI) / 180;
    const rib = makeMesh(`case_grip_rib_${ri + 1}`, ribGeo, matRubber);
    rib.position.set(Math.sin(rad) * (L.rBody - 0.002 * S), ribMidY, Math.cos(rad) * (L.rBody - 0.002 * S));
    rib.rotation.y = rad;
    animGroup.add(rib);
  }
  ribGeo.dispose();

  // 5. Front Spec Badge & Stencil Decal (+Z Hero Face)
  const badgeW = 0.092 * S;
  const badgeH = 0.052 * S;
  const badgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(badgeW, badgeH, 0.014 * S, 0.005 * S, 1, 2.8));
  const badgeMesh = markNamedPart(makeMesh('case_front_badge', badgeGeo, matSteel));
  badgeMesh.position.set(0, ribMidY - 0.018 * S, L.rBody - 0.001 * S);
  animGroup.add(badgeMesh);
  badgeGeo.dispose();

  const matSpecDecal = makeCanvasDecal('mat_case_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E232A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.beginPath();
    ctx2d.moveTo(42, 24);
    ctx2d.quadraticCurveTo(60, 56, 42, 92);
    ctx2d.quadraticCurveTo(24, 56, 42, 24);
    ctx2d.fill();
    ctx2d.fillStyle = '#F5F7FA';
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('DRY-SAFE', 72, 44, w - 88);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('IP68 · 50M', 72, 82, w - 88);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.22 });
  mountSurfaceDecal('case_spec_decal', badgeMesh, matSpecDecal, [badgeW * 0.86, badgeH * 0.82], {
    face: '+z',
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  // 6. Front Body Latch Catch Plate (+Z upper shoulder)
  const catchPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.028 * S, 0.022 * S], [0.028 * S, 0.022 * S], [0.022 * S, -0.028 * S], [-0.022 * S, -0.028 * S]],
    0.016 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1 }
  ));
  const catchPlate = markNamedPart(makeMesh('case_latch_catch', catchPlateGeo, matBrass));
  catchPlate.position.set(0, shoulderY - 0.022 * S, L.rBody + 0.002 * S);
  animGroup.add(catchPlate);
  catchPlateGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.006 * S, 8, 6);
  for (const sx of [-1, 1]) {
    const rv = makeMesh(`case_catch_rivet_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matSteel);
    rv.position.set(sx * 0.015 * S, shoulderY - 0.030 * S, L.rBody + 0.012 * S);
    animGroup.add(rv);
  }

  // 7. Rear Hinge Ears on Body (-Z upper shoulder, back_34 detail)
  const earGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.036 * S, 0.030 * S, 0.004 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    const ear = makeMesh(`case_hinge_ear_${sx > 0 ? 'l' : 'r'}`, earGeo, matBrass);
    ear.position.set(sx * 0.024 * S, L.lidHingeY - 0.008 * S, L.lidHingeZ + 0.008 * S);
    animGroup.add(ear);
  }
  earGeo.dispose();

  const pinGeo = new THREE.CylinderGeometry(0.0055 * S, 0.0055 * S, 0.072 * S, 8);
  const hingePin = markNamedPart(makeMesh('case_hinge_pin', pinGeo, matSteel));
  hingePin.rotation.z = Math.PI / 2;
  hingePin.position.set(0, L.lidHingeY, L.lidHingeZ);
  animGroup.add(hingePin);
  pinGeo.dispose();

  // 8. Rear Lanyard Bail & Carabiner Loop (-Z lower back, back_34 detail)
  const bailLugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.026 * S, 0.026 * S, 0.006 * S, 1, 2.4));
  const bailLug = markNamedPart(makeMesh('case_lanyard_lug', bailLugGeo, matBrass));
  bailLug.position.set(0, L.bumperH + 0.034 * S, -(L.rBody + 0.004 * S));
  animGroup.add(bailLug);
  bailLugGeo.dispose();

  const ringGeo = new THREE.TorusGeometry(0.024 * S, 0.0055 * S, 8, 16);
  const lanyardRing = markNamedPart(makeMesh('case_lanyard_ring', ringGeo, matSteel));
  lanyardRing.rotation.x = 0.42;
  lanyardRing.position.set(0, L.bumperH + 0.022 * S, -(L.rBody + 0.028 * S));
  animGroup.add(lanyardRing);
  ringGeo.dispose();

  // 9. Side Striker Plate (-X face) & Optional Ferrocerium Rod + Paracord + Stormproof Matches
  const strikeFrameGeo = makeRecessedPanel(0.016 * S, ribH * 0.82, 0.036 * S, 0.005 * S, 0.006 * S, 0.003 * S, { upAxis: '-x' });
  const strikeFrame = markNamedPart(makeMesh('case_striker_plate_frame', strikeFrameGeo, matSteel));
  strikeFrame.position.set(-(L.rBody - 0.001 * S), ribMidY, 0);
  animGroup.add(strikeFrame);
  strikeFrameGeo.dispose();

  const strikePadGeo = makeRoundedBox(0.008 * S, ribH * 0.70, 0.024 * S, 0.002 * S, 1, 2.6);
  const strikePad = makeMesh('case_striker_pad', strikePadGeo, matFerro);
  strikePad.position.set(-(L.rBody + 0.004 * S), ribMidY, 0);
  animGroup.add(strikePad);
  strikePadGeo.dispose();

  if (L.hasMatchesAndStriker) {
    // External Ferrocerium Striker Rod (+X side)
    const ferroBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.018 * S, 0.028 * S, 0.004 * S, 1, 2.6));
    const ferroX = L.rBody + L.rFerro + 0.012 * S;
    for (const [bi, by] of [[1, ribMidY - ribH * 0.34], [2, ribMidY + ribH * 0.34]]) {
      const brk = makeMesh(`case_ferro_bracket_${bi}`, ferroBracketGeo, matBrass);
      brk.position.set(L.rBody + 0.010 * S, by, 0);
      animGroup.add(brk);
    }
    ferroBracketGeo.dispose();

    const ferroLen = ribH * 1.06;
    const ferroProfile = [
      [0, -ferroLen * 0.5],
      [L.rFerro * 0.85, -ferroLen * 0.5],
      [L.rFerro, -ferroLen * 0.45],
      [L.rFerro, ferroLen * 0.45],
      [L.rFerro * 0.85, ferroLen * 0.5],
      [0, ferroLen * 0.5]
    ];
    const ferroGeo = makeLatheProfile(ferroProfile, 12, null, 35);
    const ferroRod = markNamedPart(makeMesh('case_ferro_rod', ferroGeo, matFerro));
    ferroRod.position.set(ferroX, ribMidY, 0);
    animGroup.add(ferroRod);
    ferroGeo.dispose();

    const ferroCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rFerro * 2.3, 0.024 * S, L.rFerro * 2.3, 0.006 * S, 1, 2.4));
    const ferroCap = makeMesh('case_ferro_cap', ferroCapGeo, matBrass);
    ferroCap.position.set(ferroX, ribMidY + ferroLen * 0.5 + 0.008 * S, 0);
    animGroup.add(ferroCap);
    ferroCapGeo.dispose();

    // Braided Paracord Pull-Loop anchored to the rear lanyard ring
    const cordPts = [
      [0, L.bumperH + 0.018 * S, -(L.rBody + 0.044 * S)],
      [0.018 * S, L.bumperH + 0.004 * S, -(L.rBody + 0.072 * S)],
      [0.012 * S, 0.016 * S, -(L.rBody + 0.095 * S)],
      [-0.012 * S, 0.016 * S, -(L.rBody + 0.095 * S)],
      [-0.018 * S, L.bumperH + 0.004 * S, -(L.rBody + 0.072 * S)],
      [0, L.bumperH + 0.018 * S, -(L.rBody + 0.044 * S)]
    ];
    const cordGeo = makeTaperedTube(cordPts, 0.0065 * S, 18, 8, { profile: 'round', closed: false });
    const cordMesh = markNamedPart(makeMesh('case_paracord_loop', cordGeo, matParacord));
    animGroup.add(cordMesh);
    cordGeo.dispose();

    // Interior Stormproof Match Bundle (1 center + 6 outer ring, strictly inside rInner)
    const matchStickH = Math.max(0.10 * S, L.chamberH * 0.78);
    const stickW = L.rMatch * 1.18;
    const stickGeo = makeRoundedBox(stickW, matchStickH, stickW, 0.0022 * S, 1, 2.6);
    const tipGeo = makeSmoothBlob(L.rMatch * 1.05, {
      wSeg: 10, hSeg: 8, amp: 0.04, freq: 2.2, scaleX: 0.96, scaleY: 1.85, scaleZ: 0.96, seed: 19
    });
    const rPack = Math.min(L.rInner - L.rMatch * 1.35, L.rMatch * 2.55);
    const matchSlots = [[0, 0, 0]];
    for (let mi = 0; mi < 6; mi++) {
      const ang = (mi * Math.PI) / 3 + 0.25;
      matchSlots.push([Math.cos(ang) * rPack, Math.sin(ang) * rPack, mi + 1]);
    }
    for (const [mx, mz, idx] of matchSlots) {
      const hJitter = (rand() - 0.5) * 0.018 * S;
      const tiltX = (rand() - 0.5) * 0.05;
      const tiltZ = (rand() - 0.5) * 0.05;
      const baseMatchY = L.wallBotY + 0.004 * S;

      const stick = makeMesh(`match_stick_${idx + 1}`, stickGeo, matMatchWood);
      stick.position.set(mx, baseMatchY + (matchStickH + hJitter) * 0.5, mz);
      stick.rotation.set(tiltX, idx * 0.4, tiltZ);
      animGroup.add(stick);

      const tip = makeMesh(`match_tip_${idx + 1}`, tipGeo, matMatchTip);
      tip.position.set(mx + tiltZ * matchStickH * 0.45, baseMatchY + matchStickH + hJitter + L.rMatch * 0.55, mz - tiltX * matchStickH * 0.45);
      tip.rotation.set(tiltX, idx * 0.4, tiltZ);
      animGroup.add(tip);
    }
    stickGeo.dispose();
    tipGeo.dispose();
  }

  // 10. Articulated Waterproof Flip-Cap Lid (lid_pivot at upper-rear rim, Zeroed Rest Pose)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-115, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.65, 0, 0] });

  // Central hinge knuckle on lid
  const knuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.030 * S, 0.026 * S, 0.032 * S, 0.006 * S, 1, 2.4));
  const knuckleMesh = markNamedPart(makeMesh('lid_hinge_knuckle', knuckleGeo, matBrass));
  knuckleMesh.position.set(0, 0.002 * S, 0.010 * S);
  lidOffset.add(knuckleMesh);
  knuckleGeo.dispose();

  // Hollow Waterproof Cap Shell (with recessed top compass bezel well)
  const lidProfile = [
    [0, L.lidInnerCeilY],
    [L.rNeck + 0.004 * S, L.lidInnerCeilY],
    [L.rNeck + 0.005 * S, L.lidSkirtBotY + 0.005 * S],
    [L.rLid * 0.96, L.lidSkirtBotY],
    [L.rLid, L.lidSkirtBotY + 0.010 * S],
    [L.rLid * 1.03, L.lidCapH * 0.22],
    [L.rLid * 1.01, L.lidCapH * 0.56],
    [L.rLid * 0.86, L.lidTotalH],
    [L.rCompass + 0.008 * S, L.lidTotalH],
    [L.rCompass + 0.003 * S, L.lidWellFloorY],
    [0, L.lidWellFloorY]
  ];
  const lidShellGeo = makeLatheProfile(lidProfile, radSeg, null, 38);
  const lidShell = markNamedPart(makeMesh('case_lid_cap', lidShellGeo, matBody));
  lidShell.position.set(0, 0, L.lidCenterZ);
  lidOffset.add(lidShell);
  lidShellGeo.dispose();

  // Inner Waterproof Lid Gasket Ring
  const lidGasketGeo = new THREE.TorusGeometry(L.rNeck * 0.92, 0.006 * S, 8, radSeg);
  const lidGasket = makeMesh('lid_inner_gasket', lidGasketGeo, matRubber);
  lidGasket.rotation.x = Math.PI / 2;
  lidGasket.position.set(0, L.lidInnerCeilY - 0.004 * S, L.lidCenterZ);
  lidOffset.add(lidGasket);
  lidGasketGeo.dispose();

  // Knurled Grip Band around Lid Outer Skirt
  const lidBandGeo = new THREE.TorusGeometry(L.rLid * 1.015, 0.0065 * S, 8, radSeg);
  const lidBand = makeMesh('lid_grip_band', lidBandGeo, matRubber);
  lidBand.rotation.x = Math.PI / 2;
  lidBand.position.set(0, L.lidCapH * 0.24, L.lidCenterZ);
  lidOffset.add(lidBand);
  lidBandGeo.dispose();

  // Front Toggle Latch Clasp & Glowing Lume Pip on Lid (+Z)
  const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.056 * S, 0.018 * S, 0.005 * S, 1, 2.8));
  const claspMesh = markNamedPart(makeMesh('lid_front_clasp', claspGeo, matBrass));
  claspMesh.position.set(0, L.lidSkirtBotY - 0.010 * S, L.lidCenterZ + L.rLid + 0.004 * S);
  lidOffset.add(claspMesh);
  claspGeo.dispose();

  const lumePipGeo = makeRoundedBox(0.018 * S, 0.010 * S, 0.008 * S, 0.003 * S, 1, 2.4);
  const lumePip = makeMesh('lid_latch_lume_pip', lumePipGeo, matLume, false);
  lumePip.position.set(0, L.lidSkirtBotY + 0.008 * S, L.lidCenterZ + L.rLid + 0.013 * S);
  lidOffset.add(lumePip);
  lumePipGeo.dispose();

  // 11. Top Recessed Survival Compass (top_down Hero Focal Detail)
  const bezelGeo = new THREE.TorusGeometry(L.rCompass + 0.005 * S, 0.0065 * S, 8, radSeg);
  const compassBezel = markNamedPart(makeMesh('lid_compass_bezel', bezelGeo, matBrass));
  compassBezel.rotation.x = Math.PI / 2;
  compassBezel.position.set(0, L.lidTotalH + 0.002 * S, L.lidCenterZ);
  lidOffset.add(compassBezel);
  bezelGeo.dispose();

  const dialBaseGeo = new THREE.CylinderGeometry(L.rCompass, L.rCompass, 0.008 * S, radSeg);
  const dialBase = markNamedPart(makeMesh('lid_compass_dial_base', dialBaseGeo, matRubber));
  dialBase.position.set(0, L.lidWellFloorY + 0.004 * S, L.lidCenterZ);
  lidOffset.add(dialBase);
  dialBaseGeo.dispose();

  const matCompassDecal = makeCanvasDecal('mat_compass_dial_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.46;
    ctx2d.fillStyle = '#141920';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.stroke();
    for (let i = 0; i < 24; i++) {
      const a = (i * Math.PI) / 12;
      const inner = i % 6 === 0 ? r * 0.72 : r * 0.84;
      ctx2d.strokeStyle = i % 6 === 0 ? '#FFF6E5' : '#7A828E';
      ctx2d.lineWidth = i % 6 === 0 ? 5 : 2.5;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * inner, cy + Math.sin(a) * inner);
      ctx2d.lineTo(cx + Math.cos(a) * (r * 0.94), cy + Math.sin(a) * (r * 0.94));
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#E8453C';
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy - r * 0.58);
    ctx2d.lineTo(cx + 16, cy);
    ctx2d.lineTo(cx - 16, cy);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#E6EDF3';
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy + r * 0.58);
    ctx2d.lineTo(cx + 16, cy);
    ctx2d.lineTo(cx - 16, cy);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 12, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillStyle = '#FF5252';
    ctx2d.fillText('N', cx, cy - r * 0.64, 42);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.fillText('S', cx, cy + r * 0.66, 42);
    ctx2d.fillText('E', cx + r * 0.66, cy, 42);
    ctx2d.fillText('W', cx - r * 0.66, cy, 42);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.32, metalness: 0.15 });

  mountSurfaceDecal('lid_compass_decal', dialBase, matCompassDecal, [L.rCompass * 1.82, L.rCompass * 1.82], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.004 * S,
    parent: lidOffset
  });

  // Glowing North Lume Marker on Compass Bezel
  const northPip = makeMesh('lid_compass_north_pip', rivetGeo, matLume, false);
  northPip.position.set(0, L.lidTotalH + 0.006 * S, L.lidCenterZ + L.rCompass + 0.005 * S);
  lidOffset.add(northPip);
  rivetGeo.dispose();

  // Domed Acrylic Compass Lens
  const lensProfile = [
    [0, 0.011 * S],
    [L.rCompass * 0.55, 0.009 * S],
    [L.rCompass * 0.92, 0.004 * S],
    [L.rCompass * 0.98, 0]
  ];
  const lensGeo = makeLatheProfile(lensProfile, radSeg, null, 45);
  const lensMesh = markNamedPart(makeMesh('lid_compass_lens', lensGeo, matGlass, false));
  lensMesh.position.set(0, L.lidWellFloorY + 0.013 * S, L.lidCenterZ);
  lidOffset.add(lensMesh);
  lensGeo.dispose();

  // 12. Standard Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, L.wallBotY + L.chamberH * 0.52, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidTotalH + 0.012 * S, L.lidCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_match_case_body',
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