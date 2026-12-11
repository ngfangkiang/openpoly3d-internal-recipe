// Asset: titanium_camping_spork | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Folding ultralight Ti-6Al-4V camping spork with concave bowl, 4 fork tines, sliding lock collar, and paracord lanyard kit.
export const meta = {
  id: 'titanium_camping_spork',
  name: 'Titanium Camping Spork',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.42,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'foldable_utensil', 'sliding_lock', 'customizable_colorway'],
  sceneTags: ['camping', 'outdoor', 'titanium', 'spork', 'utensil', 'ultralight', 'gear', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside the concave titanium spoon bowl for camp meal portions or small props',
    top_stack: 'Upper rim of the spork bowl for stacking small camp accessories',
    slot_1: 'Rear titanium handle eyelet for clipping carabiners, lanyards, or pack loops'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'raw_titanium',
      options: ['raw_titanium', 'heat_anodized', 'stealth_dlc']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    sporkLength: {
      type: 'number',
      group: 'proportion',
      default: 0.66,
      min: 0.54,
      max: 0.80,
      step: 0.02
    },
    hasLanyardKit: {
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Raw Titanium Ultralight',
      values: { colorway: 'raw_titanium', accentColor: '', sporkLength: 0.66, hasLanyardKit: true, foldAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Folded Stealth Pack Spork',
      values: { colorway: 'stealth_dlc', accentColor: '', sporkLength: 0.54, hasLanyardKit: false, foldAmount: 0.85, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Long-Reach Anodized Spork',
      values: { colorway: 'heat_anodized', accentColor: '', sporkLength: 0.80, hasLanyardKit: true, foldAmount: 0.0, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Camp Glow Spork',
      values: { colorway: 'stealth_dlc', accentColor: '#00E5FF', sporkLength: 0.68, hasLanyardKit: true, foldAmount: 0.35, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Half-Folded Flame-Blued Spork',
      values: { colorway: 'heat_anodized', accentColor: '#FF9E2C', sporkLength: 0.72, hasLanyardKit: false, foldAmount: 0.55, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'titanium_camp_mug',
    'ultralight_pocket_stove',
    'insulated_trail_canteen',
    'collapsible_camp_lantern'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween, makeRoundedBox, makeCurvedPatch,
    makeTaperedTube, makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['raw_titanium', 'heat_anodized', 'stealth_dlc'], 'raw_titanium');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const sporkLength = clamp(options.sporkLength, 0.54, 0.80, 0.66);
  const hasLanyardKit = options.hasLanyardKit !== undefined ? Boolean(options.hasLanyardKit) : true;
  const foldAmount = clamp(options.foldAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, sporkLength, hasLanyardKit, foldAmount, nightMode, scale: scaleVal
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
    raw_titanium:  { body: '#AEB8C4', trim: '#6B7D92', brass: '#D4A24C', grip: '#C95A3B', cord: '#3B5E4A', lume: '#66FFAA' },
    heat_anodized: { body: '#6688B8', trim: '#9B6CB8', brass: '#E2B44C', grip: '#3A4654', cord: '#C96838', lume: '#FF9E2C' },
    stealth_dlc:   { body: '#464E59', trim: '#748091', brass: '#B89448', grip: '#2C3138', cord: '#4C5644', lume: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.raw_titanium;
  const lumeHex = resolveHex(accentColor, pal.lume);

  const S = scaleVal;
  const totalLen = sporkLength * S;
  const deckY = 0.044 * S;
  const hingeZ = -0.025 * S;
  const hingeW = 0.064 * S;
  const hingeH = 0.032 * S;
  const hingeD = 0.044 * S;
  const shankW = 0.048 * S;
  const shankH = 0.014 * S;
  const shankLen = totalLen * 0.16;
  const bowlW = 0.146 * S;
  const bowlL = totalLen * 0.25;
  const bowlThick = 0.011 * S;
  const bowlRearZ = hingeZ + shankLen;
  const bowlCenterZ = bowlRearZ + bowlL * 0.44;
  const bowlFrontZ = bowlCenterZ + bowlL * 0.44;
  const bowlBotY = 0.018 * S;
  const bowlRimY = 0.056 * S;
  const tineLen = totalLen * 0.105;
  const handleLen = totalLen * 0.48;
  const rPin = 0.0085 * S;
  const rWire = 0.0082 * S;
  const rCord = 0.0068 * S;
  const rCarabiner = 0.0062 * S;
  const slideTravel = 0.066 * S;
  const slideOffsetZ = -Math.min(1.0, foldAmount * 2.4) * slideTravel;

  const L = strictLayout({
    S, totalLen, deckY, hingeZ, hingeW, hingeH, hingeD,
    shankW, shankH, shankLen, bowlW, bowlL, bowlThick,
    bowlRearZ, bowlCenterZ, bowlFrontZ, bowlBotY, bowlRimY,
    tineLen, handleLen, rPin, rWire, rCord, rCarabiner,
    slideTravel, slideOffsetZ, hasLanyardKit
  });

  const smoothVal = roleProfile ? clamp(roleProfile.smoothness, 2.2, 2.6, 2.35) : 2.35;
  const matTiBody = makeMat('mat_titanium_body', 'primary_surface', {
    color: pal.body, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88,
    microTexture: true, microKind: 'metal', normalScale: 0.35
  });
  const matTiTrim = makeMat('mat_titanium_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matBrass = makeMat('mat_hardware_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matGrip = makeMat('mat_grip_rubber', 'secondary_trim', {
    color: pal.grip, roughness: 0.84, metalness: 0.02,
    microTexture: true, microKind: 'rubber', normalScale: 0.55
  });
  const matCord = makeMat('mat_paracord', 'cloth_accent', {
    color: pal.cord, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold', normalScale: 0.65
  });
  const matLume = makeMat('mat_lume_core', 'emissive_core', {
    color: lumeHex, roughness: 0.14, metalness: 0.12,
    emissive: lumeHex, emissiveIntensity: nightMode ? 1.35 : 0.18,
    dayEmissive: lumeHex, dayEmissiveIntensity: 0.18,
    nightEmissive: lumeHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.raw_titanium;
    const lHex = rHex(applied.accentColor, p.lume);
    if (matByName.mat_titanium_body) matByName.mat_titanium_body.color.set(p.body);
    if (matByName.mat_titanium_trim) matByName.mat_titanium_trim.color.set(p.trim);
    if (matByName.mat_hardware_brass) matByName.mat_hardware_brass.color.set(p.brass);
    if (matByName.mat_grip_rubber) matByName.mat_grip_rubber.color.set(p.grip);
    if (matByName.mat_paracord) matByName.mat_paracord.color.set(p.cord);
    if (matByName.mat_lume_core) {
      matByName.mat_lume_core.color.set(lHex);
      setDayEmissive(matByName.mat_lume_core, lHex, 0.18);
      setNightEmissive(matByName.mat_lume_core, lHex, 1.35);
    }
  });

  // 1. Concave Titanium Spoon Bowl & Beveled Rim
  const bowlGeo = bakeConvexEdgeHighlight(makeCurvedPatch(
    L.bowlW, L.bowlL, L.bowlThick, 2.7 / S, 1.7 / S, { segX: 14, segY: 14, oval: 0.92 }
  ));
  const bowlMesh = markNamedPart(makeMesh('spork_bowl_shell', bowlGeo, matTiBody));
  bowlMesh.rotation.x = -Math.PI * 0.5;
  bowlMesh.position.set(0, L.bowlBotY, L.bowlCenterZ);
  animGroup.add(bowlMesh);
  bowlGeo.dispose();

  const rimPts = [];
  for (let i = 0; i <= 14; i++) {
    const a = -Math.PI * 0.78 + (i / 14) * Math.PI * 1.56;
    const rx = Math.sin(a) * (L.bowlW * 0.48);
    const rz = L.bowlCenterZ - Math.cos(a) * (L.bowlL * 0.46);
    const lift = 0.020 * S + 0.010 * S * Math.sin(a * 0.5 + Math.PI * 0.5);
    rimPts.push([rx, L.bowlBotY + lift, rz]);
  }
  const rimGeo = makeTaperedTube(rimPts, 0.0056 * S, 18, 8, { profile: 'round' });
  const rimMesh = makeMesh('spork_bowl_rim', rimGeo, matTiTrim);
  animGroup.add(rimMesh);
  rimGeo.dispose();

  // 2. Four Tapered Beveled Fork Tines + Outer Micro-Serrations
  const tineOffsets = [-0.044 * S, -0.015 * S, 0.015 * S, 0.044 * S];
  for (const [idx, tx] of tineOffsets.entries()) {
    const isOuter = idx === 0 || idx === 3;
    const lenScale = isOuter ? 0.94 : 1.04;
    const startZ = L.bowlFrontZ - 0.022 * S;
    const midZ = L.bowlFrontZ + L.tineLen * 0.48 * lenScale;
    const tipZ = L.bowlFrontZ + L.tineLen * lenScale;
    const baseY = L.bowlBotY + (isOuter ? 0.028 * S : 0.023 * S);
    const tineGeo = bakeConvexEdgeHighlight(makeTaperedTube(
      [
        [tx * 0.92, baseY, startZ],
        [tx, baseY + 0.006 * S, midZ],
        [tx * 1.02, baseY + 0.014 * S, tipZ]
      ],
      [0.0092 * S, 0.0072 * S, 0.0026 * S],
      10, 6,
      { profile: 'rect', aspect: 0.52, normalHint: [0, 1, 0] }
    ));
    const tineMesh = markNamedPart(makeMesh(`spork_tine_${idx + 1}`, tineGeo, matTiBody));
    animGroup.add(tineMesh);
    tineGeo.dispose();
  }

  const toothGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(0.0052 * S, 0.011 * S, 4)));
  for (let i = 0; i < 3; i++) {
    const tooth = makeMesh(`spork_serration_${i + 1}`, toothGeo, matTiTrim);
    tooth.rotation.z = -Math.PI * 0.5;
    tooth.position.set(0.050 * S, L.bowlBotY + 0.032 * S + i * 0.0022 * S, L.bowlFrontZ + (0.010 + i * 0.015) * S);
    animGroup.add(tooth);
  }
  toothGeo.dispose();

  // 3. Stamped Titanium Neck Shank, Structural Spine & Laser-Etched Spec Decal
  const shankTotalL = L.shankLen + 0.036 * S;
  const shankCenterZ = L.hingeZ + L.shankLen * 0.5 + 0.010 * S;
  const shankGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.shankW, L.shankH, shankTotalL, 0.005 * S, 2, smoothVal
  ));
  const shankMesh = markNamedPart(makeMesh('spork_neck_shank', shankGeo, matTiBody));
  shankMesh.position.set(0, L.deckY, shankCenterZ);
  animGroup.add(shankMesh);
  shankGeo.dispose();

  const neckBridgeGeo = makeTaperedTube(
    [
      [0, L.deckY - 0.003 * S, L.bowlRearZ - 0.014 * S],
      [0, L.bowlBotY + 0.016 * S, L.bowlRearZ + 0.020 * S],
      [0, L.bowlBotY + 0.007 * S, L.bowlRearZ + 0.056 * S]
    ],
    [0.016 * S, 0.014 * S, 0.010 * S],
    10, 8,
    { profile: 'rect', aspect: 0.45, normalHint: [0, 1, 0] }
  );
  const neckBridge = makeMesh('spork_neck_bridge', neckBridgeGeo, matTiBody);
  animGroup.add(neckBridge);
  neckBridgeGeo.dispose();

  const spineGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.010 * S, L.shankLen * 0.84, 0.003 * S, 1, 2.4));
  const spineMesh = makeMesh('spork_shank_spine', spineGeo, matTiTrim);
  spineMesh.position.set(0, L.deckY - L.shankH * 0.52, shankCenterZ - 0.004 * S);
  animGroup.add(spineMesh);
  spineGeo.dispose();

  const matSpecDecal = makeCanvasDecal('mat_spork_spec_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#1E252E';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#1E252E';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('Ti-6Al-4V', w * 0.5, h * 0.38, w - 28);
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('ULTRALIGHT · 16g', w * 0.5, h * 0.70, w - 28);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.20, transparent: true });
  mountSurfaceDecal('spork_spec_decal', shankMesh, matSpecDecal, [L.shankW * 0.80, L.shankLen * 0.68], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 4. Machined Hinge Clevis, Cheek Ears, Brass Axle Pin & Resting Pad
  const hingeBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.hingeW, L.hingeH, L.hingeD, 0.006 * S, 2, smoothVal));
  const hingeBase = markNamedPart(makeMesh('spork_hinge_base', hingeBaseGeo, matTiTrim));
  hingeBase.position.set(0, L.deckY, L.hingeZ);
  animGroup.add(hingeBase);
  hingeBaseGeo.dispose();

  const hingeFootGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.hingeW * 0.82, 0.022 * S, L.hingeD * 0.78, 0.005 * S, 1, 2.4));
  const hingeFoot = makeMesh('spork_hinge_foot', hingeFootGeo, matGrip);
  hingeFoot.position.set(0, L.deckY - L.hingeH * 0.5 - 0.007 * S, L.hingeZ);
  animGroup.add(hingeFoot);
  hingeFootGeo.dispose();

  const earGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, L.hingeH * 1.12, L.hingeD * 1.06, 0.004 * S, 1, 2.4));
  const capGeo = new THREE.SphereGeometry(L.rPin * 1.28, 10, 8);
  for (const [side, sx] of [['l', 1], ['r', -1]]) {
    const ear = makeMesh(`spork_hinge_ear_${side}`, earGeo, matTiBody);
    ear.position.set(sx * (L.hingeW * 0.5 + 0.002 * S), L.deckY + 0.002 * S, L.hingeZ);
    animGroup.add(ear);

    const cap = makeMesh(`spork_hinge_cap_${side}`, capGeo, matBrass);
    cap.scale.set(0.65, 1.0, 1.0);
    cap.position.set(sx * (L.hingeW * 0.5 + 0.009 * S), L.deckY + 0.002 * S, L.hingeZ);
    animGroup.add(cap);
  }
  earGeo.dispose();
  capGeo.dispose();

  const pinGeo = new THREE.CylinderGeometry(L.rPin, L.rPin, L.hingeW + 0.018 * S, 10);
  const hingePin = markNamedPart(makeMesh('spork_hinge_pin', pinGeo, matBrass));
  hingePin.rotation.z = Math.PI * 0.5;
  hingePin.position.set(0, L.deckY + 0.002 * S, L.hingeZ);
  animGroup.add(hingePin);
  pinGeo.dispose();

  // 5. Folding Handle Pivot (Zeroed Rest Pose + Offset Sink)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.deckY + 0.002 * S, L.hingeZ], {
    role: 'handle_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 168] },
    defaultOpenRatio: foldAmount
  }));
  const handleFoldOffset = makeOffsetGroup(leverPivot, 'handle_fold_offset', {
    rot: [foldAmount * Math.PI * 0.90, 0, 0]
  });

  const railPivotX = L.hingeW * 0.34;
  const railMidX = L.hingeW * 0.38;
  const railWideX = L.hingeW * 0.46;
  const railTailX = L.hingeW * 0.24;

  for (const [side, sx] of [['l', 1], ['r', -1]]) {
    const railPts = [
      [sx * railPivotX, 0, 0.008 * S],
      [sx * railMidX, -0.002 * S, -L.handleLen * 0.32],
      [sx * railWideX, -0.004 * S, -L.handleLen * 0.68],
      [sx * railTailX, -0.001 * S, -L.handleLen + 0.024 * S],
      [sx * 0.006 * S, 0, -L.handleLen]
    ];
    const railGeo = makeTaperedTube(railPts, L.rWire, 16, 8, { profile: 'round' });
    const railMesh = markNamedPart(makeMesh(`handle_rail_${side}`, railGeo, matTiBody));
    handleFoldOffset.add(railMesh);
    railGeo.dispose();

    const gripPts = [
      [sx * (railMidX + 0.002 * S), -0.0025 * S, -L.handleLen * 0.42],
      [sx * railWideX, -0.004 * S, -L.handleLen * 0.66],
      [sx * (railWideX * 0.80), -0.0025 * S, -L.handleLen * 0.84]
    ];
    const gripGeo = makeTaperedTube(gripPts, [L.rWire * 1.55, L.rWire * 1.72, L.rWire * 1.48], 10, 8, { profile: 'round' });
    const gripMesh = markNamedPart(makeMesh(`handle_grip_${side}`, gripGeo, matGrip));
    handleFoldOffset.add(gripMesh);
    gripGeo.dispose();
  }

  makeStrutBetween('handle_brace_front',
    [-railMidX, -0.002 * S, -L.handleLen * 0.36],
    [railMidX, -0.002 * S, -L.handleLen * 0.36],
    0.006 * S, matTiTrim, { embed: 0.008 * S, radialSeg: 8, parent: handleFoldOffset }
  );
  makeStrutBetween('handle_brace_rear',
    [-railTailX * 1.15, -0.001 * S, -L.handleLen * 0.88],
    [railTailX * 1.15, -0.001 * S, -L.handleLen * 0.88],
    0.006 * S, matTiTrim, { embed: 0.008 * S, radialSeg: 8, parent: handleFoldOffset }
  );

  const eyeletGeo = new THREE.TorusGeometry(0.017 * S, 0.0068 * S, 8, 16);
  const tailEyelet = markNamedPart(makeMesh('handle_tail_eyelet', eyeletGeo, matTiTrim));
  tailEyelet.rotation.x = Math.PI * 0.5;
  tailEyelet.position.set(0, 0, -L.handleLen - 0.008 * S);
  handleFoldOffset.add(tailEyelet);
  eyeletGeo.dispose();

  // 6. Sliding Titanium Lock Collar (Prismatic Slide Pivot)
  const lockSliderPivot = markNamedPart(mountPivotAtLocal('lock_slider_pivot', handleFoldOffset, [0, 0, -0.036 * S], {
    role: 'lock_slider',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [-L.slideTravel, 0] },
    defaultOpenRatio: Math.min(1.0, foldAmount * 2.4)
  }));
  const lockSlideOffset = makeOffsetGroup(lockSliderPivot, 'lock_slide_offset', {
    pos: [0, 0, L.slideOffsetZ]
  });

  const lockBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.hingeW * 0.98, 0.025 * S, 0.056 * S, 0.006 * S, 2, smoothVal));
  const lockBody = markNamedPart(makeMesh('lock_collar_body', lockBodyGeo, matTiTrim));
  lockSlideOffset.add(lockBody);
  lockBodyGeo.dispose();

  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.hingeW * 0.72, 0.006 * S, 0.007 * S, 0.002 * S, 1, 2.2));
  for (let i = 0; i < 3; i++) {
    const rib = makeMesh(`lock_grip_rib_${i + 1}`, ribGeo, matBrass);
    rib.position.set(0, 0.013 * S, (-0.014 + i * 0.014) * S);
    lockSlideOffset.add(rib);
  }
  ribGeo.dispose();

  const lockPipGeo = new THREE.SphereGeometry(0.0062 * S, 8, 6);
  const lockPip = makeMesh('lock_indicator_pip', lockPipGeo, matLume, false);
  lockPip.scale.set(1.0, 0.55, 1.0);
  lockPip.position.set(0, 0.0135 * S, 0.020 * S);
  lockSlideOffset.add(lockPip);
  lockPipGeo.dispose();

  // 7. Optional Paracord Lanyard, Glowing Camp Locator Vial & Micro-Carabiner
  if (L.hasLanyardKit) {
    const cordBaseZ = -L.handleLen - 0.016 * S;
    const cordPts = [
      [0.008 * S, 0, cordBaseZ + 0.008 * S],
      [0.016 * S, 0.004 * S, cordBaseZ - 0.045 * S],
      [0.012 * S, 0.002 * S, cordBaseZ - 0.095 * S],
      [0, 0, cordBaseZ - 0.116 * S],
      [-0.012 * S, 0.002 * S, cordBaseZ - 0.095 * S],
      [-0.016 * S, 0.004 * S, cordBaseZ - 0.045 * S],
      [-0.008 * S, 0, cordBaseZ + 0.008 * S]
    ];
    const cordGeo = makeTaperedTube(cordPts, L.rCord, 18, 8, { profile: 'round' });
    const cordMesh = markNamedPart(makeMesh('lanyard_cord_loop', cordGeo, matCord));
    handleFoldOffset.add(cordMesh);
    cordGeo.dispose();

    const knotGeo = makeLatheProfile([
      [0, -0.014 * S],
      [0.011 * S, -0.012 * S],
      [0.016 * S, 0],
      [0.011 * S, 0.012 * S],
      [0, 0.014 * S]
    ], 10);
    const knotMesh = makeMesh('lanyard_knot_barrel', knotGeo, matCord);
    knotMesh.rotation.x = Math.PI * 0.5;
    knotMesh.position.set(0, 0.002 * S, cordBaseZ - 0.036 * S);
    handleFoldOffset.add(knotMesh);
    knotGeo.dispose();

    const vialZ = cordBaseZ - 0.072 * S;
    const vialGeo = makeLatheProfile([
      [0, -0.018 * S],
      [0.011 * S, -0.016 * S],
      [0.012 * S, 0.016 * S],
      [0, 0.018 * S]
    ], 10);
    const vialMesh = markNamedPart(makeMesh('lanyard_lume_vial', vialGeo, matLume, false));
    vialMesh.rotation.x = Math.PI * 0.5;
    vialMesh.position.set(0, 0.002 * S, vialZ);
    handleFoldOffset.add(vialMesh);
    vialGeo.dispose();

    const capRingGeo = new THREE.CylinderGeometry(0.014 * S, 0.014 * S, 0.009 * S, 10);
    for (const [cTag, cz] of [['f', 0.016 * S], ['b', -0.016 * S]]) {
      const capRing = makeMesh(`lanyard_vial_cap_${cTag}`, capRingGeo, matTiTrim);
      capRing.rotation.x = Math.PI * 0.5;
      capRing.position.set(0, 0.002 * S, vialZ + cz);
      handleFoldOffset.add(capRing);
    }
    capRingGeo.dispose();

    const binerZ = cordBaseZ - 0.132 * S;
    const binerPts = [
      [0.016 * S, 0, binerZ + 0.022 * S],
      [0.004 * S, 0, binerZ + 0.032 * S],
      [-0.014 * S, 0, binerZ + 0.024 * S],
      [-0.022 * S, 0, binerZ],
      [-0.014 * S, 0, binerZ - 0.026 * S],
      [0.006 * S, 0, binerZ - 0.032 * S],
      [0.018 * S, 0, binerZ - 0.018 * S]
    ];
    const binerGeo = makeTaperedTube(binerPts, L.rCarabiner, 16, 8, { profile: 'round' });
    const binerMesh = markNamedPart(makeMesh('carabiner_body', binerGeo, matBrass));
    handleFoldOffset.add(binerMesh);
    binerGeo.dispose();

    makeStrutBetween('carabiner_gate',
      [0.016 * S, 0, binerZ + 0.022 * S],
      [0.018 * S, 0, binerZ - 0.018 * S],
      0.0042 * S, matTiBody, { embed: 0.005 * S, radialSeg: 8, parent: handleFoldOffset }
    );
  }

  // 8. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.bowlBotY + 0.018 * S, L.bowlCenterZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.bowlRimY, L.bowlCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', handleFoldOffset, [0, 0, -L.handleLen - 0.016 * S], [0, Math.PI, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider([bowlMesh, shankMesh, hingeBase], {
    name: 'col_spork_head',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(handleFoldOffset, {
    name: 'col_spork_handle',
    type: 'box',
    parentNode: handleFoldOffset,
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