// Asset: dumbbell | Pack: gym_fitness | OpenPoly3D V1.0 Recipe
// Pro Hex Dumbbell with contoured knurled grip, modular weight tiers, LED telemetry rings, and optional floor cradle.
// Rig: static_diorama | Pivot: bottom-center | Align: auto-bottom

export const meta = {
  id: 'dumbbell',
  name: 'Pro Hex Dumbbell',
  pack: 'gym_fitness',
  archetype: 'ergonomic_furniture',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.36,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'fitness_equipment', 'customizable_colorway'],
  sceneTags: ['gym', 'fitness', 'dumbbell', 'weights', 'training', 'rubber', 'steel'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    grip: 'Center knurled handle grip anchor for character lifting or rack mounting',
    top_stack: 'Top center clearance anchor above the dumbbell handle'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'obsidian_amber',
      options: ['obsidian_amber', 'titanium_cyan', 'crimson_iron']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    weightTier: {
      type: 'select',
      group: 'structure',
      default: 'medium',
      options: ['light', 'medium', 'heavy']
    },
    hasFloorCradle: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    handleLength: {
      type: 'number',
      group: 'proportion',
      default: 0.16,
      min: 0.13,
      max: 0.20,
      step: 0.01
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
      label: 'Pro 20KG Hex Dumbbell',
      values: { colorway: 'obsidian_amber', accentColor: '', weightTier: 'medium', hasFloorCradle: true, handleLength: 0.16, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact 10KG Studio Dumbbell',
      values: { colorway: 'titanium_cyan', accentColor: '', weightTier: 'light', hasFloorCradle: false, handleLength: 0.13, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Heavy 30KG Power Dumbbell',
      values: { colorway: 'crimson_iron', accentColor: '', weightTier: 'heavy', hasFloorCradle: true, handleLength: 0.20, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Smart Telemetry Night Mode',
      values: { colorway: 'titanium_cyan', accentColor: '#00E5FF', weightTier: 'medium', hasFloorCradle: true, handleLength: 0.17, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Standalone 30KG Floor Dumbbell',
      values: { colorway: 'obsidian_amber', accentColor: '#FF9E2C', weightTier: 'heavy', hasFloorCradle: false, handleLength: 0.18, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'gym_weight_bench',
    'kettlebell_set',
    'dumbbell_storage_rack',
    'olympic_barbell_stand'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
    makeCogPoints, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['obsidian_amber', 'titanium_cyan', 'crimson_iron'], 'obsidian_amber');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const weightTier = pick(options.weightTier, ['light', 'medium', 'heavy'], 'medium');
  const hasFloorCradle = options.hasFloorCradle !== undefined ? Boolean(options.hasFloorCradle) : true;
  const handleLength = clamp(options.handleLength, 0.13, 0.20, 0.16);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, weightTier, hasFloorCradle, handleLength, nightMode, scale: scaleVal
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
    obsidian_amber: { rubber: '#2C313A', frame: '#3D4450', trim: '#D4A24C', steel: '#BCC6D2', pad: '#23272F', glow: '#FF9E2C' },
    titanium_cyan:  { rubber: '#333A46', frame: '#4C5666', trim: '#2F8AD6', steel: '#CAD4DF', pad: '#262C36', glow: '#00E5FF' },
    crimson_iron:   { rubber: '#292D34', frame: '#3A3E47', trim: '#C93B4B', steel: '#B4BFC9', pad: '#202329', glow: '#FF3B6B' }
  };
  const pal = PALETTES[colorway] || PALETTES.obsidian_amber;
  const glowHex = resolveHex(accentColor, pal.glow);

  const TIER_SPEC = {
    light:  { label: '10 KG', rHeadBase: 0.088, headThickBase: 0.068 },
    medium: { label: '20 KG', rHeadBase: 0.104, headThickBase: 0.078 },
    heavy:  { label: '30 KG', rHeadBase: 0.118, headThickBase: 0.086 }
  };
  const tier = TIER_SPEC[weightTier] || TIER_SPEC.medium;

  const S = scaleVal;
  const handleLen = handleLength * S;
  const handleHalf = handleLen * 0.5;
  const rGrip = 0.022 * S;
  const rNeck = 0.0175 * S;
  const rCollar = 0.032 * S;
  const collarThick = 0.024 * S;
  const rHead = tier.rHeadBase * S;
  const rFlat = rHead * 0.8660254;
  const headThick = tier.headThickBase * S;
  const headCenterX = handleHalf + collarThick * 0.65 + headThick * 0.5;
  const outerPlateThick = 0.028 * S;
  const microPlateThick = 0.020 * S;
  const rOuter = rHead * 0.85;
  const rMicro = rHead * 0.70;
  const cradleBaseH = 0.024 * S;
  const cradleFootH = 0.014 * S;
  const cradleLift = hasFloorCradle ? (cradleFootH + cradleBaseH + 0.016 * S) : 0;
  const centerY = rFlat + cradleLift;

  const hasOuterPlates = weightTier === 'medium' || weightTier === 'heavy';
  const hasMicroPlates = weightTier === 'heavy';
  const outerFaceX = headCenterX + headThick * 0.5
    + (hasOuterPlates ? (outerPlateThick - 0.006 * S) : 0)
    + (hasMicroPlates ? (microPlateThick - 0.005 * S) : 0);

  const L = strictLayout({
    S, handleLen, handleHalf, rGrip, rNeck, rCollar, collarThick,
    rHead, rFlat, headThick, headCenterX,
    outerPlateThick, microPlateThick, rOuter, rMicro,
    cradleBaseH, cradleFootH, cradleLift, centerY, outerFaceX
  });

  const matRubber = makeMat('mat_dumbbell_rubber', 'primary_surface', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'rubber', weathering: roleProfile.weatheringPreset
  });
  const matPad = makeMat('mat_dumbbell_pad', 'secondary_trim', {
    color: pal.pad, roughness: 0.82, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matFrame = makeMat('mat_dumbbell_frame', 'secondary_trim', {
    color: pal.frame, roughness: 0.44, metalness: 0.48, hdrMetalness: 0.78,
    microTexture: true, microKind: 'metal'
  });
  const matTrim = makeMat('mat_dumbbell_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.34, metalness: 0.24, hdrMetalness: 0.45
  });
  const matGrip = makeMat('mat_dumbbell_grip', 'metal_hardware', {
    color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90,
    microTexture: true, microKind: 'knurled_grip'
  });
  const matSteel = makeMat('mat_dumbbell_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92,
    microTexture: true, microKind: 'metal'
  });
  const matGlow = makeMat('mat_dumbbell_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.20,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.obsidian_amber;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_dumbbell_rubber) matByName.mat_dumbbell_rubber.color.set(p.rubber);
    if (matByName.mat_dumbbell_pad) matByName.mat_dumbbell_pad.color.set(p.pad);
    if (matByName.mat_dumbbell_frame) matByName.mat_dumbbell_frame.color.set(p.frame);
    if (matByName.mat_dumbbell_trim) matByName.mat_dumbbell_trim.color.set(p.trim);
    if (matByName.mat_dumbbell_grip) matByName.mat_dumbbell_grip.color.set(p.steel);
    if (matByName.mat_dumbbell_steel) matByName.mat_dumbbell_steel.color.set(p.steel);
    if (matByName.mat_dumbbell_glow) {
      matByName.mat_dumbbell_glow.color.set(gHex);
      setDayEmissive(matByName.mat_dumbbell_glow, gHex, 0.20);
      setNightEmissive(matByName.mat_dumbbell_glow, gHex, 1.45);
    }
  });

  const makeHexPts = (r) => {
    const pts = [];
    for (let i = 0; i < 6; i++) {
      const a = (i * Math.PI) / 3;
      pts.push([Math.cos(a) * r, Math.sin(a) * r]);
    }
    return pts;
  };

  // 1. Contoured Ergonomic Handle & Inner Locking Collars
  const halfShaft = L.handleHalf + L.collarThick * 0.9;
  const handleGeo = makeLatheProfile([
    [0, -halfShaft],
    [L.rNeck * 0.92, -halfShaft],
    [L.rNeck, -L.handleHalf],
    [L.rNeck * 1.04, -L.handleHalf * 0.62],
    [L.rGrip, -L.handleHalf * 0.22],
    [L.rGrip * 1.04, 0],
    [L.rGrip, L.handleHalf * 0.22],
    [L.rNeck * 1.04, L.handleHalf * 0.62],
    [L.rNeck, L.handleHalf],
    [L.rNeck * 0.92, halfShaft],
    [0, halfShaft]
  ], 18);
  const handleMesh = markNamedPart(makeMesh('dumbbell_handle_core', handleGeo, matGrip));
  handleMesh.rotation.z = -Math.PI * 0.5;
  handleMesh.position.set(0, L.centerY, 0);
  animGroup.add(handleMesh);
  handleGeo.dispose();

  const gripBandGeo = makeLatheProfile([
    [0, -0.008 * S],
    [L.rNeck * 1.18, -0.008 * S],
    [L.rNeck * 1.28, -0.004 * S],
    [L.rNeck * 1.28, 0.004 * S],
    [L.rNeck * 1.18, 0.008 * S],
    [0, 0.008 * S]
  ], 16);
  const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -L.collarThick * 0.5],
    [L.rCollar * 0.84, -L.collarThick * 0.5],
    [L.rCollar, -L.collarThick * 0.28],
    [L.rCollar, L.collarThick * 0.28],
    [L.rCollar * 0.92, L.collarThick * 0.5],
    [0, L.collarThick * 0.5]
  ], 16));
  const ledRingGeo = makeLatheProfile([
    [0, -0.005 * S],
    [L.rCollar * 1.14, -0.005 * S],
    [L.rCollar * 1.18, 0],
    [L.rCollar * 1.14, 0.005 * S],
    [0, 0.005 * S]
  ], 16);
  const collarBoltGeo = new THREE.CylinderGeometry(0.0055 * S, 0.0055 * S, 0.012 * S, 6);

  // 2. Primary Hex Weight Heads, Trim Bands, Modular Plates & End-Caps
  const headGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeHexPts(L.rHead), L.headThick, 0.011 * S,
    { axis: 'x', cornerRadius: 0.014 * S, cornerSegments: 3, bevelSegments: 2 }
  ));
  const trimBandGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeHexPts(L.rHead + 0.0045 * S), 0.018 * S, 0.0035 * S,
    { axis: 'x', cornerRadius: 0.014 * S, cornerSegments: 3, bevelSegments: 2 }
  ));
  const outerPlateGeo = hasOuterPlates ? bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeHexPts(L.rOuter), L.outerPlateThick, 0.008 * S,
    { axis: 'x', cornerRadius: 0.011 * S, cornerSegments: 3, bevelSegments: 2 }
  )) : null;
  const microPlateGeo = hasMicroPlates ? bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeHexPts(L.rMicro), L.microPlateThick, 0.006 * S,
    { axis: 'x', cornerRadius: 0.009 * S, cornerSegments: 2, bevelSegments: 2 }
  )) : null;
  const latchGeo = hasOuterPlates ? bakeConvexEdgeHighlight(
    makeRoundedBox(L.outerPlateThick + 0.016 * S, 0.022 * S, 0.018 * S, 0.004 * S, 1, 2.6)
  ) : null;
  const spinlockGeo = hasMicroPlates ? bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeCogPoints(6, 0.036 * S, 0.026 * S, 0.45), 0.014 * S, 0.003 * S,
    { axis: 'x', bevelSegments: 1 }
  )) : null;

  const rCap = L.rHead * (hasMicroPlates ? 0.42 : hasOuterPlates ? 0.50 : 0.56);
  const capThick = 0.012 * S;
  const endCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [rCap, 0],
    [rCap * 0.96, capThick * 0.72],
    [rCap * 0.86, capThick],
    [0, capThick]
  ], 18));
  const endBoltGeo = new THREE.CylinderGeometry(0.005 * S, 0.005 * S, 0.009 * S, 6);

  const matWeightDecal = makeCanvasDecal('mat_dumbbell_weight_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#20242C';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = pal.trim;
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 58px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText(tier.label, cx, cy - 10, w * 0.66);
    ctx2d.fillStyle = pal.trim;
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('PRO HEX', cx, cy + 44, w * 0.56);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.30, metalness: 0.25 });

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'r' : 'l';

    const gripBand = makeMesh(`dumbbell_grip_band_${tag}`, gripBandGeo, matTrim);
    gripBand.rotation.z = -Math.PI * 0.5;
    gripBand.position.set(sgn * (L.handleHalf * 0.74), L.centerY, 0);
    animGroup.add(gripBand);

    const collarX = sgn * (L.handleHalf + L.collarThick * 0.32);
    const collar = markNamedPart(makeMesh(`dumbbell_collar_${tag}`, collarGeo, matSteel));
    collar.rotation.z = -Math.PI * 0.5;
    collar.position.set(collarX, L.centerY, 0);
    animGroup.add(collar);

    for (const [bi, bz] of [[1, 1], [2, -1]]) {
      const bolt = makeMesh(`dumbbell_collar_bolt_${tag}_${bi}`, collarBoltGeo, matFrame);
      bolt.rotation.x = Math.PI * 0.5;
      bolt.position.set(collarX, L.centerY, bz * (L.rCollar - 0.002 * S));
      animGroup.add(bolt);
    }

    const ledX = sgn * (L.headCenterX - L.headThick * 0.5 - 0.002 * S);
    const ledRing = markNamedPart(makeMesh(`dumbbell_led_ring_${tag}`, ledRingGeo, matGlow, false));
    ledRing.rotation.z = -Math.PI * 0.5;
    ledRing.position.set(ledX, L.centerY, 0);
    animGroup.add(ledRing);

    const head = markNamedPart(makeMesh(`dumbbell_head_${tag}`, headGeo, matRubber));
    head.position.set(sgn * L.headCenterX, L.centerY, 0);
    animGroup.add(head);

    const trimBand = makeMesh(`dumbbell_trim_ring_${tag}`, trimBandGeo, matTrim);
    trimBand.position.set(sgn * L.headCenterX, L.centerY, 0);
    animGroup.add(trimBand);

    if (hasOuterPlates && outerPlateGeo && latchGeo) {
      const outerX = sgn * (L.headCenterX + L.headThick * 0.5 + L.outerPlateThick * 0.5 - 0.006 * S);
      const outerPlate = markNamedPart(makeMesh(`dumbbell_outer_plate_${tag}`, outerPlateGeo, matFrame));
      outerPlate.position.set(outerX, L.centerY, 0);
      animGroup.add(outerPlate);

      for (const [li, lz] of [[1, 1], [2, -1]]) {
        const latch = makeMesh(`dumbbell_plate_latch_${tag}_${li}`, latchGeo, matSteel);
        latch.position.set(outerX - sgn * 0.006 * S, L.centerY, lz * (L.rOuter * 0.96));
        animGroup.add(latch);
      }
    }

    if (hasMicroPlates && microPlateGeo && spinlockGeo) {
      const microX = sgn * (L.headCenterX + L.headThick * 0.5 + L.outerPlateThick - 0.006 * S + L.microPlateThick * 0.5 - 0.005 * S);
      const microPlate = markNamedPart(makeMesh(`dumbbell_micro_plate_${tag}`, microPlateGeo, matTrim));
      microPlate.position.set(microX, L.centerY, 0);
      animGroup.add(microPlate);

      const spinlock = makeMesh(`dumbbell_spinlock_${tag}`, spinlockGeo, matSteel);
      spinlock.position.set(sgn * (L.outerFaceX + 0.004 * S), L.centerY, 0);
      animGroup.add(spinlock);
    }

    const capBaseX = L.outerFaceX + (hasMicroPlates ? 0.009 * S : -0.002 * S);
    const endCap = markNamedPart(makeMesh(`dumbbell_endcap_${tag}`, endCapGeo, matSteel));
    endCap.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    endCap.position.set(sgn * capBaseX, L.centerY, 0);
    animGroup.add(endCap);

    const rBoltRing = rCap * 0.80;
    for (let k = 0; k < 3; k++) {
      const ang = (k * Math.PI * 2) / 3 + Math.PI / 6;
      const eBolt = makeMesh(`dumbbell_end_bolt_${tag}_${k + 1}`, endBoltGeo, matFrame);
      eBolt.rotation.z = Math.PI * 0.5;
      eBolt.position.set(
        sgn * (capBaseX + capThick * 0.65),
        L.centerY + Math.sin(ang) * rBoltRing,
        Math.cos(ang) * rBoltRing
      );
      animGroup.add(eBolt);
    }

    const decalDiam = rCap * 1.62;
    mountSurfaceDecal(`dumbbell_weight_decal_${tag}`, endCap, matWeightDecal, [decalDiam, decalDiam], {
      face: sgn > 0 ? '+x' : '-x',
      shape: 'circle',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }

  gripBandGeo.dispose(); collarGeo.dispose(); ledRingGeo.dispose(); collarBoltGeo.dispose();
  headGeo.dispose(); trimBandGeo.dispose(); endCapGeo.dispose(); endBoltGeo.dispose();
  if (outerPlateGeo) outerPlateGeo.dispose();
  if (microPlateGeo) microPlateGeo.dispose();
  if (latchGeo) latchGeo.dispose();
  if (spinlockGeo) spinlockGeo.dispose();

  // 3. Optional Floor Storage Cradle Dock
  if (hasFloorCradle) {
    const dockW = (L.headCenterX + L.headThick * 0.5) * 2 + 0.028 * S;
    const dockD = L.rHead * 1.92;
    const dockY = L.cradleFootH + L.cradleBaseH * 0.5;

    const basePlate = markNamedPart(makeMesh(
      'cradle_base_plate',
      bakeConvexEdgeHighlight(makeRoundedBox(dockW, L.cradleBaseH, dockD, 0.008 * S, 2, 2.6)),
      matFrame
    ));
    basePlate.position.set(0, dockY, 0);
    animGroup.add(basePlate);

    const footGeo = makeRoundedBox(0.056 * S, L.cradleFootH, 0.056 * S, 0.005 * S, 1, 2.6);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const foot = makeMesh(`cradle_foot_${sx > 0 ? 'r' : 'l'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matPad);
        foot.position.set(sx * (dockW * 0.5 - 0.044 * S), L.cradleFootH * 0.5, sz * (dockD * 0.5 - 0.044 * S));
        animGroup.add(foot);
      }
    }
    footGeo.dispose();

    const cradleHalfZ = L.rHead * 0.90;
    const flatHalfZ = L.rHead * 0.52;
    const saddleH = 0.046 * S;
    const saddlePts = [
      [-cradleHalfZ, 0],
      [cradleHalfZ, 0],
      [cradleHalfZ, saddleH],
      [flatHalfZ + 0.014 * S, saddleH],
      [flatHalfZ, 0.018 * S],
      [-flatHalfZ, 0.018 * S],
      [-flatHalfZ - 0.014 * S, saddleH],
      [-cradleHalfZ, saddleH]
    ];
    const saddleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      saddlePts, L.headThick * 0.78, 0.004 * S,
      { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 1 }
    ));

    for (const sgn of [-1, 1]) {
      const saddle = markNamedPart(makeMesh(`cradle_saddle_${sgn > 0 ? 'r' : 'l'}`, saddleGeo, matPad));
      saddle.position.set(sgn * L.headCenterX, L.cradleFootH + L.cradleBaseH - 0.004 * S, 0);
      animGroup.add(saddle);
    }
    saddleGeo.dispose();

    const barY = L.cradleFootH + L.cradleBaseH + 0.022 * S;
    for (const [ci, cz] of [['f', cradleHalfZ * 0.84], ['b', -cradleHalfZ * 0.84]]) {
      makeStrutBetween(
        `cradle_crossbar_${ci}`,
        [-L.headCenterX, barY, cz],
        [L.headCenterX, barY, cz],
        0.0085 * S,
        matSteel,
        { parent: animGroup, embed: 0.012 * S }
      );
    }

    const plaqueW = Math.min(L.handleLen * 0.92, 0.145 * S);
    const plaqueH = 0.024 * S;
    const plaque = markNamedPart(makeMesh(
      'cradle_front_plaque',
      bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, 0.014 * S, 0.003 * S, 1, 2.6)),
      matSteel
    ));
    plaque.position.set(0, dockY + 0.004 * S, dockD * 0.5 + 0.005 * S);
    animGroup.add(plaque);

    const matPlaqueDecal = makeCanvasDecal('mat_cradle_plaque_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#1E222A';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = pal.trim;
      ctx2d.lineWidth = 4;
      ctx2d.strokeRect(4, 4, w - 8, h - 8);
      ctx2d.fillStyle = '#EEF5FB';
      ctx2d.font = 'bold 28px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText(`HEX · ${tier.label}`, w * 0.5, h * 0.5, w - 24);
    }, { width: 256, height: 64, roughness: 0.32, metalness: 0.25 });

    mountSurfaceDecal('cradle_plaque_decal', plaque, matPlaqueDecal, [plaqueW * 0.88, plaqueH * 0.78], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }

  addSocket('grip', animGroup, [0, L.centerY, 0], [0, 0, Math.PI * 0.5], {
    provides: 'tool',
    accepts: []
  });
  addSocket('top_stack', animGroup, [0, L.centerY + L.rFlat, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_dumbbell_main',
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
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}