// Asset: camp_spork | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Folding Titanium Camp Spork — dished 3D lofted bowl, 4 tines, hinged folding handle, sliding lock collar, optional carabiner + glowing tritium fob.

export const meta = {
  id: 'camp_spork',
  name: 'Folding Titanium Camp Spork',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.30,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'foldable_utensil', 'camping_gear', 'customizable_colorway'],
  sceneTags: ['camping', 'outdoor', 'spork', 'utensil', 'titanium', 'folding', 'survival', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Center of the spoon bowl cavity for small garnish or camp ration props',
    slot_1: 'Rear folding handle tail loop for carabiner, paracord, or camp tag attachments',
    grip: 'Mid-handle ergonomic grip anchor for character hand or display mounting'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'brushed_titanium',
      options: ['brushed_titanium', 'anodized_sage', 'campfire_brass']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    handleLength: {
      type: 'number',
      group: 'proportion',
      default: 0.28,
      min: 0.22,
      max: 0.36,
      step: 0.02
    },
    hasCarabinerKit: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    foldAmount: {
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
      min: 0.8,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Trail Titanium Spork',
      values: { colorway: 'brushed_titanium', accentColor: '', handleLength: 0.28, hasCarabinerKit: true, foldAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Ultralight Folded Spork',
      values: { colorway: 'anodized_sage', accentColor: '', handleLength: 0.22, hasCarabinerKit: false, foldAmount: 1.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Expedition Brass Spork',
      values: { colorway: 'campfire_brass', accentColor: '', handleLength: 0.36, hasCarabinerKit: true, foldAmount: 0.0, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Night Camp Tritium Spork',
      values: { colorway: 'anodized_sage', accentColor: '#00E5FF', handleLength: 0.30, hasCarabinerKit: true, foldAmount: 0.3, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Half-Folded Bare Brass',
      values: { colorway: 'campfire_brass', accentColor: '#FF9E2C', handleLength: 0.32, hasCarabinerKit: false, foldAmount: 0.5, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'camp_enamel_mug',
    'portable_camp_stove',
    'insulated_camp_canteen',
    'folded_camp_lantern'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLoftSurface, makeTaperedTube,
    makeLatheProfile, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['brushed_titanium', 'anodized_sage', 'campfire_brass'], 'brushed_titanium');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const handleLength = clamp(options.handleLength, 0.22, 0.36, 0.28);
  const hasCarabinerKit = options.hasCarabinerKit !== undefined ? Boolean(options.hasCarabinerKit) : true;
  const foldAmount = clamp(options.foldAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.8, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, handleLength, hasCarabinerKit, foldAmount, nightMode, scale: scaleVal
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
    brushed_titanium: { metal: '#B8C4D0', hardware: '#D4A24C', grip: '#8B5A32', rubber: '#3A414A', cord: '#C93B4B', glow: '#3FB950' },
    anodized_sage:    { metal: '#4D7C62', hardware: '#B8C4D0', grip: '#6E4726', rubber: '#2E333B', cord: '#E07A2F', glow: '#00E5FF' },
    campfire_brass:   { metal: '#CFA04E', hardware: '#464F5B', grip: '#5A3A22', rubber: '#323842', cord: '#3B8C5A', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.brushed_titanium;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const L = strictLayout({
    S,
    hingeY: 0.054 * S,
    neckLen: 0.068 * S,
    bowlStartZ: 0.062 * S,
    bowlLen: 0.175 * S,
    bowlMidZ: 0.142 * S,
    tineBaseZ: 0.237 * S,
    bowlRimY: 0.046 * S,
    handleLen: handleLength * S,
    railHalfW: 0.020 * S,
    lockRestZ: 0.024 * S,
    rPin: 0.0085 * S,
    rRail: 0.0056 * S,
    rCarabiner: 0.0058 * S,
    rCord: 0.0044 * S,
    rVial: 0.0065 * S
  });

  const matMetal = makeMat('mat_spork_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90,
    weathering: roleProfile.weatheringPreset
  });
  const matHardware = makeMat('mat_spork_hardware', 'metal_hardware', {
    color: pal.hardware, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matGrip = makeMat('mat_spork_grip', 'wood_natural', {
    color: pal.grip, roughness: 0.74, metalness: 0.02, microKind: 'wood'
  });
  const matRubber = makeMat('mat_spork_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.84, metalness: 0.02, microKind: 'rubber'
  });
  const matCord = makeMat('mat_spork_cord', 'cloth_accent', {
    color: pal.cord, roughness: 0.86, metalness: 0.0, microKind: 'woven_basket'
  });
  const matGlow = makeMat('mat_spork_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.25,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.50,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.brushed_titanium;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_spork_metal) matByName.mat_spork_metal.color.set(p.metal);
    if (matByName.mat_spork_hardware) matByName.mat_spork_hardware.color.set(p.hardware);
    if (matByName.mat_spork_grip) matByName.mat_spork_grip.color.set(p.grip);
    if (matByName.mat_spork_rubber) matByName.mat_spork_rubber.color.set(p.rubber);
    if (matByName.mat_spork_cord) matByName.mat_spork_cord.color.set(p.cord);
    if (matByName.mat_spork_glow) {
      matByName.mat_spork_glow.color.set(gHex);
      setDayEmissive(matByName.mat_spork_glow, gHex, 0.25);
      setNightEmissive(matByName.mat_spork_glow, gHex, 1.50);
    }
  });

  const makeBowlProfile = (halfW, outerY, innerY, rimY) => [
    [-halfW, rimY],
    [-halfW * 0.56, innerY + (rimY - innerY) * 0.26],
    [0, innerY],
    [halfW * 0.56, innerY + (rimY - innerY) * 0.26],
    [halfW, rimY],
    [halfW * 1.06, rimY - (rimY - outerY) * 0.22],
    [halfW * 0.62, outerY + (rimY - outerY) * 0.18],
    [0, outerY],
    [-halfW * 0.62, outerY + (rimY - outerY) * 0.18],
    [-halfW * 1.06, rimY - (rimY - outerY) * 0.22]
  ];

  const bowlGeo = makeLoftSurface(
    [[0, 0, L.bowlStartZ], [0, 0, L.tineBaseZ]],
    [
      { t: 0.00, profile: makeBowlProfile(0.020 * S, 0.032 * S, 0.041 * S, 0.046 * S) },
      { t: 0.18, profile: makeBowlProfile(0.052 * S, 0.008 * S, 0.017 * S, 0.044 * S) },
      { t: 0.45, profile: makeBowlProfile(0.068 * S, 0.000 * S, 0.010 * S, L.bowlRimY) },
      { t: 0.72, profile: makeBowlProfile(0.064 * S, 0.006 * S, 0.015 * S, 0.043 * S) },
      { t: 0.90, profile: makeBowlProfile(0.054 * S, 0.015 * S, 0.024 * S, 0.038 * S) },
      { t: 1.00, profile: makeBowlProfile(0.048 * S, 0.021 * S, 0.029 * S, 0.035 * S) }
    ],
    { tubularSeg: 18, radialSeg: 10, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true }
  );
  animGroup.add(markNamedPart(makeMesh('spork_bowl_shell', bowlGeo, matMetal)));
  bowlGeo.dispose();

  const tineSpecs = [
    [-0.037, -0.031, 0.054],
    [-0.013, -0.012, 0.064],
    [0.013, 0.012, 0.064],
    [0.037, 0.031, 0.054]
  ];
  for (const [ti, [x0, x1, tLen]] of tineSpecs.entries()) {
    const tineGeo = makeTaperedTube(
      [
        [x0 * S, 0.026 * S, L.tineBaseZ - 0.016 * S],
        [(x0 * 0.6 + x1 * 0.4) * S, 0.031 * S, L.tineBaseZ + tLen * 0.50 * S],
        [x1 * S, 0.039 * S, L.tineBaseZ + tLen * S]
      ],
      [0.0072 * S, 0.0056 * S, 0.0034 * S],
      8, 6, { profile: 'ribbon', aspect: 0.65, normalHint: [0, 1, 0] }
    );
    animGroup.add(makeMesh(`spork_tine_${ti + 1}`, tineGeo, matMetal));
    tineGeo.dispose();
  }

  const serrateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.008 * S, 0.007 * S, 0.048 * S, 0.002 * S, 1, 2.4));
  const serrateMesh = makeMesh('spork_serrated_edge', serrateGeo, matHardware);
  serrateMesh.position.set(-0.067 * S, 0.039 * S, L.bowlMidZ + 0.012 * S);
  serrateMesh.rotation.y = 0.08;
  animGroup.add(serrateMesh);
  serrateGeo.dispose();

  const neckGeo = makeTaperedTube(
    [
      [0, L.hingeY, -0.004 * S],
      [0, L.hingeY - 0.004 * S, L.bowlStartZ * 0.52],
      [0, 0.040 * S, L.bowlStartZ + 0.014 * S]
    ],
    [0.018 * S, 0.016 * S, 0.020 * S],
    10, 8, { profile: 'strap', aspect: 0.42, normalHint: [0, 1, 0] }
  );
  animGroup.add(markNamedPart(makeMesh('spork_neck', neckGeo, matMetal)));
  neckGeo.dispose();

  const clevisGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.011 * S, 0.026 * S, 0.034 * S, 0.004 * S, 1, 2.6));
  for (const [sideTag, sgn] of [['l', 1], ['r', -1]]) {
    const clevis = makeMesh(`spork_hinge_clevis_${sideTag}`, clevisGeo, matMetal);
    clevis.position.set(sgn * (L.railHalfW + 0.007 * S), L.hingeY, 0);
    animGroup.add(clevis);
  }
  clevisGeo.dispose();

  const pinSpan = (L.railHalfW + 0.016 * S) * 2;
  const pinGeo = makeLatheProfile([
    [0, -pinSpan * 0.5], [L.rPin, -pinSpan * 0.5],
    [L.rPin, pinSpan * 0.5], [0, pinSpan * 0.5]
  ], 12);
  const pinMesh = markNamedPart(makeMesh('spork_hinge_pin', pinGeo, matHardware));
  pinMesh.rotation.z = -Math.PI * 0.5;
  pinMesh.position.set(0, L.hingeY, 0);
  animGroup.add(pinMesh);
  pinGeo.dispose();

  const capGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [L.rPin * 1.45, 0], [L.rPin * 1.20, 0.005 * S], [0, 0.007 * S]
  ], 10));
  for (const [sideTag, sgn] of [['l', 1], ['r', -1]]) {
    const cap = makeMesh(`spork_hinge_cap_${sideTag}`, capGeo, matHardware);
    cap.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    cap.position.set(sgn * (pinSpan * 0.5 - 0.002 * S), L.hingeY, 0);
    animGroup.add(cap);
  }
  capGeo.dispose();

  const footH = L.hingeY - 0.006 * S;
  const footGeo = makeRoundedBox(0.044 * S, footH, 0.028 * S, 0.006 * S, 2, 2.35, 0.86);
  const footMesh = markNamedPart(makeMesh('spork_hinge_foot', footGeo, matRubber));
  footMesh.position.set(0, footH * 0.5, 0);
  animGroup.add(footMesh);
  footGeo.dispose();

  const lockSliderPivot = markNamedPart(mountPivotAtLocal('drawer_lock_pivot', animGroup, [0, L.hingeY, L.lockRestZ], {
    role: 'lock_collar_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [-0.042 * S, 0] },
    defaultOpenRatio: foldAmount
  }));
  const lockOffset = makeOffsetGroup(lockSliderPivot, 'lock_slide_offset', {
    pos: [0, 0, -foldAmount * 0.036 * S]
  });

  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.022 * S, 0.026 * S, 0.005 * S, 2, 2.4));
  lockOffset.add(markNamedPart(makeMesh('spork_lock_collar', collarGeo, matRubber)));
  collarGeo.dispose();

  const ridgeGeo = makeRoundedBox(0.034 * S, 0.004 * S, 0.003 * S, 0.001 * S, 1, 2.4);
  for (const [ri, rz] of [[-0.007, -0.007], [0, 0], [0.007, 0.007]].entries()) {
    const ridge = makeMesh(`spork_lock_ridge_${ri + 1}`, ridgeGeo, matHardware);
    ridge.position.set(0, 0.0115 * S, rz[0] * S);
    lockOffset.add(ridge);
  }
  ridgeGeo.dispose();

  const indGeo = new THREE.SphereGeometry(0.0045 * S, 8, 6);
  const indMesh = makeMesh('spork_lock_indicator', indGeo, matGlow, false);
  indMesh.position.set(0.016 * S, 0.0115 * S, 0);
  lockOffset.add(indMesh);
  indGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.hingeY, 0], {
    role: 'handle_fold_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 165] },
    defaultOpenRatio: foldAmount
  }));
  const handleOffset = makeOffsetGroup(leverPivot, 'handle_fold_offset', {
    rot: [foldAmount * 2.82, 0, 0]
  });

  for (const [sideTag, sgn] of [['l', 1], ['r', -1]]) {
    const railGeo = makeTaperedTube(
      [
        [sgn * L.railHalfW, 0, 0.004 * S],
        [sgn * (L.railHalfW + 0.004 * S), -0.004 * S, -L.handleLen * 0.48],
        [sgn * (L.railHalfW + 0.002 * S), -0.010 * S, -L.handleLen + 0.018 * S]
      ],
      [L.rRail, L.rRail * 1.08, L.rRail * 0.96],
      12, 8, { profile: 'round' }
    );
    handleOffset.add(makeMesh(`handle_rail_${sideTag}`, railGeo, matMetal));
    railGeo.dispose();
  }

  const tailLoopPts = [];
  for (let i = 0; i <= 10; i++) {
    const a = (i / 10) * Math.PI;
    const x = Math.cos(a) * (L.railHalfW + 0.002 * S);
    const z = -L.handleLen + 0.018 * S - Math.sin(a) * 0.022 * S;
    tailLoopPts.push([x, -0.010 * S, z]);
  }
  const tailLoopGeo = makeTaperedTube(tailLoopPts, L.rRail * 0.96, 12, 8, { profile: 'round' });
  handleOffset.add(markNamedPart(makeMesh('handle_tail_loop', tailLoopGeo, matMetal)));
  tailLoopGeo.dispose();

  const braceGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.railHalfW * 2 + 0.004 * S, 0.011 * S, 0.014 * S, 0.003 * S, 1, 2.5));
  for (const [bName, bz, by] of [
    ['handle_brace_front', -L.handleLen * 0.16, -0.001 * S],
    ['handle_brace_rear', -L.handleLen * 0.84, -0.009 * S]
  ]) {
    const brace = makeMesh(bName, braceGeo, matHardware);
    brace.position.set(0, by, bz);
    handleOffset.add(brace);
  }
  braceGeo.dispose();

  const gripLen = L.handleLen * 0.56;
  const gripZ = -L.handleLen * 0.50;
  const gripTopGeo = makeRoundedBox(L.railHalfW * 2 + 0.014 * S, 0.011 * S, gripLen, 0.0045 * S, 2, 2.35);
  const handleGripTop = markNamedPart(makeMesh('handle_grip_top', gripTopGeo, matGrip));
  handleGripTop.position.set(0, 0.0035 * S, gripZ);
  handleOffset.add(handleGripTop);
  gripTopGeo.dispose();

  const gripBotGeo = makeRoundedBox(L.railHalfW * 2 + 0.012 * S, 0.010 * S, gripLen - 0.008 * S, 0.004 * S, 2, 2.35);
  const handleGripBot = makeMesh('handle_grip_bot', gripBotGeo, matGrip);
  handleGripBot.position.set(0, -0.0125 * S, gripZ);
  handleOffset.add(handleGripBot);
  gripBotGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.0046 * S, 8, 6);
  for (const [ri, rx, rz] of [
    [1, -0.014, gripZ + gripLen * 0.34],
    [2, 0.014, gripZ + gripLen * 0.34],
    [3, -0.014, gripZ - gripLen * 0.34],
    [4, 0.014, gripZ - gripLen * 0.34]
  ]) {
    const riv = makeMesh(`handle_rivet_${ri}`, rivetGeo, matHardware);
    riv.position.set(rx * S, 0.0095 * S, rz);
    handleOffset.add(riv);
  }
  rivetGeo.dispose();

  const openerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.009 * S, 0.022 * S, 0.003 * S, 1, 2.5));
  const openerMesh = makeMesh('handle_opener_lug', openerGeo, matHardware);
  openerMesh.position.set(L.railHalfW + 0.008 * S, -0.003 * S, -L.handleLen * 0.24);
  handleOffset.add(openerMesh);
  openerGeo.dispose();

  const matBrandDecal = makeCanvasDecal('mat_spork_brand_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B241E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#E6B84C';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, 28);
    ctx2d.lineTo(w * 0.78, 86);
    ctx2d.lineTo(w * 0.22, 86);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('TI-CAMP', w * 0.5, h * 0.72, w - 36);
  }, { width: 256, height: 192, roughness: 0.42, metalness: 0.18 });
  mountSurfaceDecal('spork_brand_plate', handleGripTop, matBrandDecal, [0.034 * S, 0.068 * S], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    parent: handleOffset
  });

  if (hasCarabinerKit) {
    const tailZ = -L.handleLen - 0.004 * S;
    const tailY = -0.010 * S;

    const caraPts = [
      [0.015 * S, tailY, tailZ - 0.008 * S],
      [0.018 * S, tailY, tailZ + 0.006 * S],
      [0, tailY, tailZ + 0.012 * S],
      [-0.020 * S, tailY, tailZ + 0.002 * S],
      [-0.024 * S, tailY, tailZ - 0.032 * S],
      [-0.014 * S, tailY, tailZ - 0.064 * S],
      [0.006 * S, tailY, tailZ - 0.068 * S],
      [0.020 * S, tailY, tailZ - 0.052 * S]
    ];
    const caraGeo = makeTaperedTube(caraPts, L.rCarabiner, 16, 8, { profile: 'round' });
    handleOffset.add(markNamedPart(makeMesh('carabiner_body', caraGeo, matHardware)));
    caraGeo.dispose();

    const gateMesh = makeStrutBetween(
      'carabiner_gate',
      [0.015 * S, tailY, tailZ - 0.008 * S],
      [0.020 * S, tailY, tailZ - 0.052 * S],
      L.rCarabiner * 0.78,
      matMetal,
      { embed: 0.004 * S, radialSeg: 8, parent: handleOffset }
    );
    markNamedPart(gateMesh);

    const screwGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -0.010 * S], [L.rCarabiner * 1.38, -0.010 * S],
      [L.rCarabiner * 1.48, 0], [L.rCarabiner * 1.38, 0.010 * S], [0, 0.010 * S]
    ], 10));
    const screwMesh = makeMesh('carabiner_collar', screwGeo, matRubber);
    screwMesh.rotation.x = Math.PI * 0.5;
    screwMesh.position.set(0.0175 * S, tailY, tailZ - 0.030 * S);
    handleOffset.add(screwMesh);
    screwGeo.dispose();

    const cordPts = [
      [-0.006 * S, tailY, tailZ - 0.062 * S],
      [-0.012 * S, tailY - 0.004 * S, tailZ - 0.088 * S],
      [0, tailY - 0.006 * S, tailZ - 0.104 * S],
      [0.012 * S, tailY - 0.004 * S, tailZ - 0.088 * S],
      [0.004 * S, tailY, tailZ - 0.062 * S]
    ];
    const cordGeo = makeTaperedTube(cordPts, L.rCord, 14, 8, { profile: 'round' });
    handleOffset.add(markNamedPart(makeMesh('lanyard_cord', cordGeo, matCord)));
    cordGeo.dispose();

    const fobZ = tailZ - 0.124 * S;
    const fobY = tailY - 0.006 * S;
    const fobHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, 0.018 * S, 0.038 * S, 0.005 * S, 2, 2.4));
    const fobHousing = markNamedPart(makeMesh('tritium_housing', fobHousingGeo, matRubber));
    fobHousing.position.set(0, fobY, fobZ);
    handleOffset.add(fobHousing);
    fobHousingGeo.dispose();

    const vialGeo = makeLatheProfile([
      [0, -0.013 * S], [L.rVial, -0.013 * S],
      [L.rVial, 0.013 * S], [0, 0.013 * S]
    ], 10);
    const vialMesh = markNamedPart(makeMesh('tritium_vial_core', vialGeo, matGlow, false));
    vialMesh.rotation.x = Math.PI * 0.5;
    vialMesh.position.set(0, fobY + 0.006 * S, fobZ);
    handleOffset.add(vialMesh);
    vialGeo.dispose();

    const fobCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [0.0085 * S, 0], [0.0072 * S, 0.006 * S], [0, 0.007 * S]
    ], 10));
    for (const [cTag, cz, rx] of [['f', fobZ + 0.018 * S, Math.PI * 0.5], ['b', fobZ - 0.018 * S, -Math.PI * 0.5]]) {
      const fCap = makeMesh(`tritium_endcap_${cTag}`, fobCapGeo, matHardware);
      fCap.rotation.x = rx;
      fCap.position.set(0, fobY, cz);
      handleOffset.add(fCap);
    }
    fobCapGeo.dispose();
  }

  addSocket('top_stack', animGroup, [0, L.bowlRimY + 0.004 * S, L.bowlMidZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', handleOffset, [0, -0.010 * S, -L.handleLen - 0.015 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('grip', handleOffset, [0, -0.004 * S, -L.handleLen * 0.50], [0, 0, 0], {
    provides: 'tool'
  });

  addAutoCollider(animGroup, {
    name: 'col_spork_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(handleOffset, {
    name: 'col_spork_handle',
    type: 'capsule',
    axis: 'z',
    parentNode: handleOffset,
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