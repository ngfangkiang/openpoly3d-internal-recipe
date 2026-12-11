// Asset: camping_spork | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Blueprint: Folding titanium camping spork with concave lofted bowl, 4 curved tines,
// articulated twin-wire handle (lever_pivot), prismatic lock collar, and optional carabiner/lume bead.

export const meta = {
  id: 'camping_spork',
  name: 'Folding Titanium Camping Spork',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.28,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'foldable_utensil', 'camping_gear', 'customizable_colorway'],
  sceneTags: ['camping', 'outdoor', 'spork', 'utensil', 'titanium', 'folding', 'survival', 'gear'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside the concave spork bowl cavity for stew, trail food, or small pickups',
    top_stack: 'Upper rim and neck surface for stacking small camp garnishes or condiment packets',
    slot_1: 'Rear tail loop anchor for clipping the spork to a backpack, mess kit, or gear rack'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'raw_titanium',
      options: ['raw_titanium', 'anodized_teal', 'campfire_amber']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    handleLength: {
      type: 'number',
      group: 'proportion',
      default: 0.24,
      min: 0.18,
      max: 0.32,
      step: 0.02
    },
    hasCarabiner: {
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Raw Titanium Spork',
      values: { colorway: 'raw_titanium', accentColor: '', handleLength: 0.24, hasCarabiner: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Ultralight Folded Spork',
      values: { colorway: 'raw_titanium', accentColor: '', handleLength: 0.18, hasCarabiner: false, openAmount: 0.85, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Long-Reach Campfire Spork',
      values: { colorway: 'campfire_amber', accentColor: '', handleLength: 0.32, hasCarabiner: true, openAmount: 0.0, nightMode: false, scale: 1.3 }
    },
    night_or_state: {
      label: 'Night-Lume Teal Spork',
      values: { colorway: 'anodized_teal', accentColor: '#00E5FF', handleLength: 0.26, hasCarabiner: true, openAmount: 0.35, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Half-Folded Bare Spork',
      values: { colorway: 'anodized_teal', accentColor: '#FF9E2C', handleLength: 0.28, hasCarabiner: false, openAmount: 0.5, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'titanium_camp_mug',
    'portable_gas_stove',
    'folding_camp_knife',
    'enamel_camp_plate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeLoftSurface,
    makeTaperedTube, makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['raw_titanium', 'anodized_teal', 'campfire_amber'], 'raw_titanium');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const handleLength = clamp(options.handleLength, 0.18, 0.32, 0.24);
  const hasCarabiner = options.hasCarabiner !== undefined ? Boolean(options.hasCarabiner) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, handleLength, hasCarabiner, openAmount, nightMode, scale: scaleVal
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
    raw_titanium:   { metal: '#A8B3BE', polished: '#CFD8E2', accent: '#E07A2F', grip: '#353C45', cord: '#4A6B4E', lume: '#64FFDA' },
    anodized_teal:  { metal: '#4D90A0', polished: '#A9CFD8', accent: '#D4A24C', grip: '#2C333B', cord: '#C94B3B', lume: '#00E5FF' },
    campfire_amber: { metal: '#B88A5A', polished: '#DEC29E', accent: '#C93B4B', grip: '#3A2E28', cord: '#3B6E5C', lume: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.raw_titanium;
  const accentHex = resolveHex(accentColor, pal.accent);
  const lumeHex = resolveHex(accentColor, pal.lume);

  const S = scaleVal;
  const handleL = handleLength * S;
  const neckL = 0.115 * S;
  const neckW = 0.044 * S;
  const neckH = 0.014 * S;
  const bowlStartZ = 0.100 * S;
  const bowlTipZ = 0.242 * S;
  const bowlMaxHalfW = 0.058 * S;
  const bowlDepth = 0.028 * S;
  const bowlWall = 0.007 * S;
  const hingeY = 0.036 * S;
  const railHalfW = 0.026 * S;
  const rWire = 0.0065 * S;
  const slideMax = 0.042 * S;
  const foldRad = openAmount * 2.52;
  const slideDist = Math.min(1.0, openAmount * 2.6) * slideMax;

  const L = strictLayout({
    S, handleL, neckL, neckW, neckH,
    bowlStartZ, bowlTipZ, bowlMaxHalfW, bowlDepth, bowlWall,
    hingeY, railHalfW, rWire, slideMax, foldRad, slideDist,
    hasCarabiner
  });

  const matMetal = makeMat('mat_spork_metal', 'primary_surface', {
    color: pal.metal,
    roughness: 0.28,
    metalness: 0.55,
    hdrMetalness: 0.90,
    microKind: 'metal',
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matPolished = makeMat('mat_spork_polished', 'metal_hardware', {
    color: pal.polished,
    roughness: 0.16,
    metalness: 0.58,
    hdrMetalness: 0.94,
    microKind: 'metal'
  });
  const matAccent = makeMat('mat_spork_accent', 'secondary_trim', {
    color: accentHex,
    roughness: 0.30,
    metalness: 0.50,
    hdrMetalness: 0.85,
    microKind: 'knurled_grip'
  });
  const matGrip = makeMat('mat_spork_grip', 'secondary_trim', {
    color: pal.grip,
    roughness: 0.84,
    metalness: 0.02,
    microKind: 'rubber'
  });
  const matCord = makeMat('mat_spork_cord', 'cloth_accent', {
    color: pal.cord,
    roughness: 0.88,
    metalness: 0.0,
    microKind: 'woven_basket'
  });
  const matLume = makeMat('mat_spork_lume', 'emissive_core', {
    color: lumeHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: lumeHex,
    emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: lumeHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: lumeHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.raw_titanium;
    const aHex = rHex(applied.accentColor, p.accent);
    const lHex = rHex(applied.accentColor, p.lume);
    if (matByName.mat_spork_metal) matByName.mat_spork_metal.color.set(p.metal);
    if (matByName.mat_spork_polished) matByName.mat_spork_polished.color.set(p.polished);
    if (matByName.mat_spork_accent) matByName.mat_spork_accent.color.set(aHex);
    if (matByName.mat_spork_grip) matByName.mat_spork_grip.color.set(p.grip);
    if (matByName.mat_spork_cord) matByName.mat_spork_cord.color.set(p.cord);
    if (matByName.mat_spork_lume) {
      matByName.mat_spork_lume.color.set(lHex);
      setDayEmissive(matByName.mat_spork_lume, lHex, 0.16);
      setNightEmissive(matByName.mat_spork_lume, lHex, 1.35);
    }
  });

  const makeCrescentProfile = (halfW, depth, wall) => {
    const pts = [];
    const segs = 8;
    const innerW = Math.max(halfW * 0.45, halfW - wall * 0.9);
    const innerDepth = Math.max(0.002 * S, depth - wall);
    for (let i = 0; i <= segs; i++) {
      const a = Math.PI + (i / segs) * Math.PI;
      pts.push([Math.cos(a) * halfW, Math.sin(a) * depth]);
    }
    for (let i = segs; i >= 0; i--) {
      const a = Math.PI + (i / segs) * Math.PI;
      pts.push([Math.cos(a) * innerW, Math.sin(a) * innerDepth + wall * 0.25]);
    }
    return pts;
  };

  const bowlPath = [
    [0, L.hingeY + 0.002 * S, L.bowlStartZ],
    [0, L.hingeY + 0.004 * S, L.bowlStartZ + 0.032 * S],
    [0, L.hingeY + 0.003 * S, L.bowlStartZ + 0.072 * S],
    [0, L.hingeY + 0.006 * S, L.bowlStartZ + 0.112 * S],
    [0, L.hingeY + 0.010 * S, L.bowlTipZ]
  ];
  const bowlStations = [
    { t: 0.0, profile: makeCrescentProfile(0.022 * S, 0.010 * S, L.bowlWall) },
    { t: 0.22, profile: makeCrescentProfile(0.046 * S, 0.022 * S, L.bowlWall) },
    { t: 0.52, profile: makeCrescentProfile(L.bowlMaxHalfW, L.bowlDepth, L.bowlWall) },
    { t: 0.80, profile: makeCrescentProfile(0.052 * S, 0.020 * S, L.bowlWall) },
    { t: 1.0, profile: makeCrescentProfile(0.046 * S, 0.012 * S, L.bowlWall * 0.88) }
  ];
  const bowlGeo = makeLoftSurface(bowlPath, bowlStations, {
    tubularSeg: 18,
    radialSeg: 18,
    normalHint: [1, 0, 0],
    binormalHint: [0, 1, 0],
    smoothCapNormals: true
  });
  const bowlMesh = markNamedPart(makeMesh('spork_bowl', bowlGeo, matPolished));
  animGroup.add(bowlMesh);
  bowlGeo.dispose();

  const tineSpecs = [
    { idx: 1, x0: -0.033 * S, x1: -0.036 * S, len: 0.044 * S, r0: 0.0072 * S, r1: 0.0032 * S, yLift: 0.009 * S },
    { idx: 2, x0: -0.011 * S, x1: -0.012 * S, len: 0.052 * S, r0: 0.0068 * S, r1: 0.0030 * S, yLift: 0.007 * S },
    { idx: 3, x0:  0.011 * S, x1:  0.012 * S, len: 0.052 * S, r0: 0.0068 * S, r1: 0.0030 * S, yLift: 0.007 * S },
    { idx: 4, x0:  0.033 * S, x1:  0.036 * S, len: 0.044 * S, r0: 0.0072 * S, r1: 0.0032 * S, yLift: 0.009 * S }
  ];
  for (const t of tineSpecs) {
    const baseY = L.hingeY + 0.004 * S + (Math.abs(t.x0) > 0.02 * S ? 0.004 * S : 0);
    const tineGeo = makeTaperedTube(
      [
        [t.x0, baseY, L.bowlTipZ - 0.014 * S],
        [(t.x0 + t.x1) * 0.5, baseY + t.yLift * 0.45, L.bowlTipZ + t.len * 0.52],
        [t.x1, baseY + t.yLift, L.bowlTipZ + t.len]
      ],
      [t.r0, (t.r0 + t.r1) * 0.58, t.r1],
      10, 8,
      { profile: 'ribbon', aspect: 0.46, normalHint: [0, 1, 0], capEnds: true }
    );
    const tineMesh = makeMesh(`spork_tine_${t.idx}`, tineGeo, matPolished);
    animGroup.add(tineMesh);
    tineGeo.dispose();
  }

  const serrationGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [
      [0, 0], [0.012 * S, 0.004 * S], [0.022 * S, 0], [0.032 * S, 0.004 * S],
      [0.042 * S, 0], [0.052 * S, 0.004 * S], [0.062 * S, 0], [0.062 * S, -0.006 * S], [0, -0.006 * S]
    ],
    0.005 * S, 0.0012 * S, { axis: 'x', bevelSegments: 1 }
  ));
  const serrationMesh = makeMesh('spork_serration_edge', serrationGeo, matMetal);
  serrationMesh.position.set(L.bowlMaxHalfW - 0.006 * S, L.hingeY + 0.001 * S, L.bowlStartZ + 0.036 * S);
  animGroup.add(serrationMesh);
  serrationGeo.dispose();

  const neckGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.neckW, L.neckH, L.neckL, 0.0045 * S, {
    segments: 2, smoothness: 2.3, taper: 0.94
  }));
  const neckMesh = markNamedPart(makeMesh('spork_neck', neckGeo, matMetal));
  neckMesh.position.set(0, L.hingeY, L.neckL * 0.48);
  animGroup.add(neckMesh);
  neckGeo.dispose();

  const spineGeo = makeTaperedTube(
    [
      [0, L.hingeY - L.neckH * 0.42, 0.008 * S],
      [0, L.hingeY - L.neckH * 0.56, L.neckL * 0.55],
      [0, L.hingeY - L.neckH * 0.48, L.bowlStartZ + 0.028 * S]
    ],
    [0.0065 * S, 0.008 * S, 0.0055 * S],
    10, 8,
    { profile: 'd_trim', aspect: 0.65, normalHint: [0, -1, 0], capEnds: true }
  );
  const spineMesh = makeMesh('spork_neck_spine', spineGeo, matMetal);
  animGroup.add(spineMesh);
  spineGeo.dispose();

  const matBrandDecal = makeCanvasDecal('mat_spork_brand_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#252C34';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#252C34';
    ctx2d.beginPath();
    ctx2d.moveTo(22, h - 22);
    ctx2d.lineTo(44, 20);
    ctx2d.lineTo(66, h - 22);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('TI-6AL-4V', 80, h * 0.52, w - 96);
  }, { width: 256, height: 96, roughness: 0.42, metalness: 0.35 });
  mountSurfaceDecal('spork_neck_etch', neckMesh, matBrandDecal, [L.neckW * 0.72, L.neckL * 0.58], {
    face: '+y',
    surfaceOffset: 0.0042 * S,
    rollDeg: 90,
    parent: animGroup
  });

  const footPadGeo = makeRoundedBox(0.011 * S, 0.020 * S, 0.028 * S, 0.003 * S, 2, 2.3);
  const rivetGeo = new THREE.SphereGeometry(0.0048 * S, 8, 6);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const footPad = makeMesh(`spork_foot_pad_${tag}`, footPadGeo, matGrip);
    footPad.position.set(sx * (L.neckW * 0.36), L.hingeY - 0.016 * S, 0.026 * S);
    animGroup.add(footPad);

    const rivet = makeMesh(`spork_neck_rivet_${tag}`, rivetGeo, matPolished);
    rivet.position.set(sx * (L.neckW * 0.30), L.hingeY + L.neckH * 0.48, 0.020 * S);
    animGroup.add(rivet);
  }
  footPadGeo.dispose();
  rivetGeo.dispose();

  const clevisGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [
      [-0.014 * S, -0.012 * S], [0.024 * S, -0.012 * S],
      [0.024 * S, 0.012 * S], [-0.014 * S, 0.012 * S],
      [-0.020 * S, 0]
    ],
    0.011 * S, 0.0022 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 1 }
  ));
  const washerGeo = makeLatheProfile(
    [[0, -0.003 * S], [0.010 * S, -0.003 * S], [0.010 * S, 0.003 * S], [0, 0.003 * S]],
    14
  );
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const clevis = markNamedPart(makeMesh(`hinge_clevis_${tag}`, clevisGeo, matMetal));
    clevis.position.set(sx * (L.railHalfW + 0.010 * S), L.hingeY, 0);
    animGroup.add(clevis);

    const washer = makeMesh(`hinge_washer_${tag}`, washerGeo, matAccent);
    washer.rotation.z = Math.PI * 0.5;
    washer.position.set(sx * (L.railHalfW + 0.017 * S), L.hingeY, 0);
    animGroup.add(washer);
  }
  clevisGeo.dispose();
  washerGeo.dispose();

  const pinHalfW = L.railHalfW + 0.022 * S;
  const pinGeo = makeLatheProfile([
    [0, -pinHalfW],
    [0.0062 * S, -pinHalfW],
    [0.0062 * S, pinHalfW],
    [0, pinHalfW]
  ], 14);
  const hingePin = markNamedPart(makeMesh('hinge_axle_pin', pinGeo, matPolished));
  hingePin.rotation.z = Math.PI * 0.5;
  hingePin.position.set(0, L.hingeY, 0);
  animGroup.add(hingePin);
  pinGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.hingeY, 0], {
    role: 'handle_fold_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 150] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_fold_offset', { rot: [L.foldRad, 0, 0] });

  const wirePts = [
    [ L.railHalfW,  0,           0],
    [ L.railHalfW, -0.004 * S,  -L.handleL * 0.28],
    [ L.railHalfW * 1.18, -0.014 * S, -L.handleL * 0.65],
    [ L.railHalfW * 0.92, -0.018 * S, -L.handleL * 0.92],
    [ 0,            -0.018 * S, -L.handleL],
    [-L.railHalfW * 0.92, -0.018 * S, -L.handleL * 0.92],
    [-L.railHalfW * 1.18, -0.014 * S, -L.handleL * 0.65],
    [-L.railHalfW, -0.004 * S,  -L.handleL * 0.28],
    [-L.railHalfW,  0,           0]
  ];
  const wireGeo = makeTaperedTube(wirePts, L.rWire, 32, 10, { profile: 'round', capEnds: true });
  const wireMesh = markNamedPart(makeMesh('handle_wire_frame', wireGeo, matMetal));
  leverOffset.add(wireMesh);
  wireGeo.dispose();

  const braceGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.railHalfW * 2.1, 0.012 * S, 0.016 * S, 0.0035 * S, 2, 2.3));
  const braceMesh = markNamedPart(makeMesh('handle_cross_brace', braceGeo, matMetal));
  braceMesh.position.set(0, -0.016 * S, -L.handleL * 0.80);
  leverOffset.add(braceMesh);
  braceGeo.dispose();

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const gripGeo = makeTaperedTube(
      [
        [sx * L.railHalfW * 1.05, -0.008 * S, -L.handleL * 0.40],
        [sx * L.railHalfW * 1.18, -0.014 * S, -L.handleL * 0.65],
        [sx * L.railHalfW * 1.08, -0.016 * S, -L.handleL * 0.78]
      ],
      [L.rWire * 1.55, L.rWire * 1.65, L.rWire * 1.55],
      10, 10,
      { profile: 'round', capEnds: true }
    );
    const gripMesh = makeMesh(`handle_grip_${tag}`, gripGeo, matGrip);
    leverOffset.add(gripMesh);
    gripGeo.dispose();
  }

  const eyeletGeo = new THREE.TorusGeometry(0.013 * S, 0.0042 * S, 8, 16);
  const eyeletMesh = markNamedPart(makeMesh('handle_tail_eyelet', eyeletGeo, matAccent));
  eyeletMesh.rotation.x = Math.PI * 0.5;
  eyeletMesh.position.set(0, -0.018 * S, -L.handleL - 0.008 * S);
  leverOffset.add(eyeletMesh);
  eyeletGeo.dispose();

  const lockSlidePivot = markNamedPart(mountPivotAtLocal('lock_slide_pivot', leverOffset, [0, -0.003 * S, -0.022 * S], {
    role: 'lock_collar_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [-L.slideMax, 0] },
    defaultOpenRatio: openAmount
  }));
  const lockSlideOffset = makeOffsetGroup(lockSlidePivot, 'lock_slide_offset', { pos: [0, 0, -L.slideDist] });

  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.railHalfW * 2.48, 0.020 * S, 0.036 * S, 0.005 * S, 2, 2.3));
  const collarMesh = markNamedPart(makeMesh('lock_collar_body', collarGeo, matAccent));
  lockSlideOffset.add(collarMesh);
  collarGeo.dispose();

  const ridgeGeo = makeRoundedBox(L.railHalfW * 1.85, 0.004 * S, 0.0045 * S, 0.0014 * S, 1, 2.4);
  for (const [ri, rz] of [[1, -0.009 * S], [2, 0], [3, 0.009 * S]]) {
    const ridge = makeMesh(`lock_ridge_${ri}`, ridgeGeo, matMetal);
    ridge.position.set(0, 0.0105 * S, rz);
    lockSlideOffset.add(ridge);
  }
  ridgeGeo.dispose();

  const pipGeo = new THREE.SphereGeometry(0.0048 * S, 10, 8);
  const pipMesh = makeMesh('lock_indicator_dot', pipGeo, matLume, false);
  pipMesh.position.set(0, 0.0102 * S, 0.013 * S);
  lockSlideOffset.add(pipMesh);
  pipGeo.dispose();

  if (L.hasCarabiner) {
    const tailZ = -L.handleL - 0.016 * S;
    const tailY = -0.018 * S;
    const caraPts = [
      [ 0.012 * S, tailY, tailZ],
      [ 0.022 * S, tailY, tailZ - 0.016 * S],
      [ 0.020 * S, tailY, tailZ - 0.048 * S],
      [ 0.000 * S, tailY, tailZ - 0.062 * S],
      [-0.018 * S, tailY, tailZ - 0.052 * S],
      [-0.016 * S, tailY, tailZ - 0.012 * S],
      [ 0.002 * S, tailY, tailZ - 0.002 * S]
    ];
    const caraGeo = makeTaperedTube(caraPts, 0.0052 * S, 20, 8, { profile: 'round', capEnds: true });
    const caraMesh = markNamedPart(makeMesh('carabiner_body', caraGeo, matAccent));
    leverOffset.add(caraMesh);
    caraGeo.dispose();

    makeStrutBetween(
      'carabiner_gate',
      [0.012 * S, tailY, tailZ - 0.004 * S],
      [0.020 * S, tailY, tailZ - 0.040 * S],
      0.0036 * S,
      matPolished,
      { embed: 0.004 * S, radialSeg: 8, parent: leverOffset }
    );

    const cordPts = [
      [ 0.004 * S, tailY, tailZ - 0.058 * S],
      [ 0.011 * S, tailY + 0.002 * S, tailZ - 0.088 * S],
      [ 0.000 * S, tailY + 0.003 * S, tailZ - 0.114 * S],
      [-0.011 * S, tailY + 0.002 * S, tailZ - 0.088 * S],
      [-0.004 * S, tailY, tailZ - 0.058 * S]
    ];
    const cordGeo = makeTaperedTube(cordPts, 0.0046 * S, 18, 8, { profile: 'round', capEnds: true });
    const cordMesh = markNamedPart(makeMesh('paracord_loop', cordGeo, matCord));
    leverOffset.add(cordMesh);
    cordGeo.dispose();

    const beadGeo = makeLatheProfile([
      [0, -0.013 * S],
      [0.008 * S, -0.012 * S],
      [0.012 * S, -0.005 * S],
      [0.012 * S,  0.005 * S],
      [0.008 * S,  0.012 * S],
      [0,  0.013 * S]
    ], 14);
    const beadMesh = markNamedPart(makeMesh('lume_locator_bead', beadGeo, matLume, false));
    beadMesh.rotation.x = Math.PI * 0.5;
    beadMesh.position.set(0, tailY + 0.002 * S, tailZ - 0.086 * S);
    leverOffset.add(beadMesh);
    beadGeo.dispose();

    const knotGeo = makeSmoothBlob(0.0075 * S, { wSeg: 8, hSeg: 6, amp: 0.10, freq: 3.0, seed: 11 });
    for (const [ki, kz] of [[1, tailZ - 0.068 * S], [2, tailZ - 0.104 * S]]) {
      const knot = makeMesh(`paracord_knot_${ki}`, knotGeo, matCord);
      knot.position.set(0, tailY + 0.002 * S, kz);
      leverOffset.add(knot);
    }
    knotGeo.dispose();
  }

  addSocket('interior_socket', animGroup, [0, L.hingeY - 0.006 * S, (L.bowlStartZ + L.bowlTipZ) * 0.5], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.hingeY + L.neckH * 0.5, L.neckL * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', leverOffset, [0, -0.018 * S, -L.handleL - 0.014 * S], [0, Math.PI, 0], {
    accepts: ['prop_small', 'pickup', 'tool']
  });

  addAutoCollider(animGroup, {
    name: 'col_spork_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(leverOffset, {
    name: 'col_spork_handle',
    type: 'box',
    parentNode: leverOffset,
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