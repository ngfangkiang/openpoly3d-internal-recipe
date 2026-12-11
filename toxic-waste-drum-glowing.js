// Asset: toxic_waste_drum_glowing | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Spec: v1.0
// Hollow ribbed steel hazard drum with hinged bolted lid, glowing ooze core, sight glass, and optional spill/gauge manifold.

export const meta = {
  id: 'toxic_waste_drum_glowing',
  name: 'Glowing Toxic Waste Drum',
  pack: 'destructible_debris',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.48,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'destructible_hazard', 'emissive_light_source', 'customizable_colorway'],
  sceneTags: ['toxic', 'waste', 'drum', 'barrel', 'glowing', 'hazard', 'industrial', 'radioactive', 'debris'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside drum cavity above glowing toxic sludge for bubbling VFX or hazard pickups',
    top_stack: 'Top center of hinged lid for stacking smaller crates, cones, or canisters',
    slot_1: 'Side vent nozzle anchor for steam, toxic fume, or spark VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'hazard_yellow',
      options: ['hazard_yellow', 'bio_olive', 'reactor_slate']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    drumHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.92,
      min: 0.78,
      max: 1.10,
      step: 0.04
    },
    hasSpillAndGauges: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.25,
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
      label: 'Hazard Yellow Drum',
      values: { colorway: 'hazard_yellow', accentColor: '', drumHeight: 0.92, hasSpillAndGauges: true, openAmount: 0.25, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Sealed Canister',
      values: { colorway: 'bio_olive', accentColor: '', drumHeight: 0.78, hasSpillAndGauges: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Oversized Leaking Vat',
      values: { colorway: 'hazard_yellow', accentColor: '#76FF03', drumHeight: 1.10, hasSpillAndGauges: true, openAmount: 0.70, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Reactor Meltdown Night',
      values: { colorway: 'reactor_slate', accentColor: '#00E5FF', drumHeight: 0.96, hasSpillAndGauges: true, openAmount: 0.50, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Clean Open Bio-Barrel',
      values: { colorway: 'bio_olive', accentColor: '#FF9E2C', drumHeight: 0.86, hasSpillAndGauges: false, openAmount: 0.45, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'hazard_caution_cone',
    'industrial_chemical_crate',
    'radioactive_warning_sign',
    'biohazard_containment_pallet'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeBeveledExtrude, makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, registerMaterialEffect, markNamedPart,
    addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['hazard_yellow', 'bio_olive', 'reactor_slate'], 'hazard_yellow');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const drumHeight = clamp(options.drumHeight, 0.78, 1.10, 0.92);
  const hasSpillAndGauges = options.hasSpillAndGauges !== undefined ? Boolean(options.hasSpillAndGauges) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.25);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, drumHeight, hasSpillAndGauges, openAmount, nightMode, scale: scaleVal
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
    hazard_yellow: { body: '#E5A924', trim: '#2E343D', iron: '#4B5360', brass: '#D4A24C', valve: '#C93B4B', ooze: '#39FF14' },
    bio_olive:     { body: '#4D6B45', trim: '#2B312B', iron: '#525A55', brass: '#C99B48', valve: '#E07A2E', ooze: '#8CFF2E' },
    reactor_slate: { body: '#4A5564', trim: '#232830', iron: '#687382', brass: '#D0A656', valve: '#D94848', ooze: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.hazard_yellow;
  const oozeHex = resolveHex(accentColor, pal.ooze);

  const S = scaleVal;
  const drumH = drumHeight * S;
  const rOuter = 0.295 * S;
  const rInner = 0.262 * S;
  const rRib = 0.318 * S;
  const rLip = 0.312 * S;
  const lidH = 0.048 * S;
  const sludgeY = drumH * 0.80;
  const lidHingeY = drumH + 0.008 * S;
  const lidHingeZ = -(rLip + 0.006 * S);
  const rGauge = 0.056 * S;
  const rValve = 0.052 * S;
  const L = strictLayout({
    S, drumH, rOuter, rInner, rRib, rLip, lidH, sludgeY, lidHingeY, lidHingeZ, rGauge, rValve,
    hasSpillAndGauges, openAmount
  });

  const matBody = makeMat('mat_drum_body', 'primary_surface', {
    color: pal.body,
    roughness: 0.50,
    metalness: 0.24,
    hdrMetalness: 0.42,
    microTexture: true,
    microKind: 'panel_lines',
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matTrim = makeMat('mat_drum_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.38,
    metalness: 0.48,
    hdrMetalness: 0.80
  });
  const matIron = makeMat('mat_drum_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.28,
    metalness: 0.56,
    hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_drum_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matRubber = makeMat('mat_drum_rubber', 'secondary_trim', {
    color: '#252930',
    roughness: 0.86,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matValve = makeMat('mat_drum_valve', 'cloth_accent', {
    color: pal.valve,
    roughness: 0.44,
    metalness: 0.14
  });
  const matGlass = makeMat('mat_drum_glass', 'glass_clear', {
    color: '#C8F2FF',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.36,
    depthWrite: false
  });
  const matOoze = makeMat('mat_toxic_ooze', 'emissive_core', {
    color: oozeHex,
    roughness: 0.14,
    metalness: 0.05,
    emissive: oozeHex,
    emissiveIntensity: nightMode ? 1.45 : 0.45,
    dayEmissive: oozeHex,
    dayEmissiveIntensity: 0.45,
    nightEmissive: oozeHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  registerMaterialEffect(matOoze, { pulseHz: 0.65, pulseAmpRange: [0.84, 1.16] });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.hazard_yellow;
    const oHex = rHex(applied.accentColor, p.ooze);
    if (matByName.mat_drum_body) matByName.mat_drum_body.color.set(p.body);
    if (matByName.mat_drum_trim) matByName.mat_drum_trim.color.set(p.trim);
    if (matByName.mat_drum_iron) matByName.mat_drum_iron.color.set(p.iron);
    if (matByName.mat_drum_brass) matByName.mat_drum_brass.color.set(p.brass);
    if (matByName.mat_drum_valve) matByName.mat_drum_valve.color.set(p.valve);
    if (matByName.mat_toxic_ooze) {
      matByName.mat_toxic_ooze.color.set(oHex);
      setDayEmissive(matByName.mat_toxic_ooze, oHex, 0.45);
      setNightEmissive(matByName.mat_toxic_ooze, oHex, 1.45);
    }
  });

  const radSeg = lodSeg(24, 14);
  const drumProfile = [
    [0, 0],
    [L.rOuter * 0.94, 0],
    [L.rLip * 0.99, 0.016 * S],
    [L.rLip * 0.99, 0.044 * S],
    [L.rOuter, 0.058 * S],
    [L.rOuter, L.drumH * 0.30],
    [L.rRib, L.drumH * 0.33],
    [L.rRib, L.drumH * 0.36],
    [L.rOuter, L.drumH * 0.39],
    [L.rOuter, L.drumH * 0.61],
    [L.rRib, L.drumH * 0.64],
    [L.rRib, L.drumH * 0.67],
    [L.rOuter, L.drumH * 0.70],
    [L.rOuter, L.drumH - 0.048 * S],
    [L.rLip, L.drumH - 0.032 * S],
    [L.rLip, L.drumH],
    [L.rInner, L.drumH],
    [L.rInner, L.drumH * 0.14],
    [0, L.drumH * 0.14]
  ];
  const drumGeo = makeLatheProfile(drumProfile, radSeg, null, 34);
  const drumBody = markNamedPart(makeMesh('drum_body', drumGeo, matBody));
  drumBody.userData.aoOccluder = false;
  animGroup.add(drumBody);
  drumGeo.dispose();

  const bumperGeo = makeLatheProfile([
    [0, 0],
    [L.rLip * 1.01, 0],
    [L.rLip * 1.03, 0.012 * S],
    [L.rLip * 1.03, 0.034 * S],
    [L.rOuter * 0.98, 0.046 * S],
    [0, 0.046 * S]
  ], radSeg, null, 28);
  const bumperMesh = markNamedPart(makeMesh('drum_base_bumper', bumperGeo, matRubber));
  animGroup.add(bumperMesh);
  bumperGeo.dispose();

  const hoopGeo = new THREE.TorusGeometry(L.rRib + 0.004 * S, 0.014 * S, 8, radSeg);
  for (const [idx, yFrac] of [[1, 0.345], [2, 0.655]]) {
    const hoop = markNamedPart(makeMesh(`drum_hoop_${idx}`, hoopGeo, matTrim));
    hoop.rotation.x = Math.PI * 0.5;
    hoop.position.set(0, L.drumH * yFrac, 0);
    animGroup.add(hoop);
  }
  hoopGeo.dispose();

  const clampRingGeo = new THREE.TorusGeometry(L.rLip + 0.008 * S, 0.016 * S, 8, radSeg);
  const clampRing = markNamedPart(makeMesh('drum_clamp_ring', clampRingGeo, matIron));
  clampRing.rotation.x = Math.PI * 0.5;
  clampRing.position.set(0, L.drumH - 0.016 * S, 0);
  animGroup.add(clampRing);
  clampRingGeo.dispose();

  const latchBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.072 * S, 0.044 * S, 0.010 * S, 2, 2.5));
  const latchBox = markNamedPart(makeMesh('drum_front_latch', latchBoxGeo, matIron));
  latchBox.position.set(0, L.drumH - 0.022 * S, L.rLip + 0.014 * S);
  animGroup.add(latchBox);
  latchBoxGeo.dispose();

  const latchLeverGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.095 * S, 0.022 * S, 0.006 * S, 1, 2.6));
  const latchLever = makeMesh('drum_latch_lever', latchLeverGeo, matBrass);
  latchLever.position.set(0, L.drumH - 0.056 * S, L.rLip + 0.032 * S);
  latchLever.rotation.x = 0.14;
  animGroup.add(latchLever);
  latchLeverGeo.dispose();

  const rearHingeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.092 * S, 0.052 * S, 0.010 * S, 2, 2.5));
  const rearHinge = markNamedPart(makeMesh('drum_rear_hinge_block', rearHingeGeo, matTrim));
  rearHinge.position.set(0, L.drumH - 0.024 * S, -(L.rLip - 0.004 * S));
  animGroup.add(rearHinge);
  rearHingeGeo.dispose();

  const knuckleGeo = new THREE.CylinderGeometry(0.018 * S, 0.018 * S, 0.125 * S, 10);
  const knuckle = makeMesh('drum_hinge_pin', knuckleGeo, matBrass);
  knuckle.rotation.z = Math.PI * 0.5;
  knuckle.position.set(0, L.lidHingeY, L.lidHingeZ);
  animGroup.add(knuckle);
  knuckleGeo.dispose();

  const backPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.12 * S, 0.028 * S, 0.008 * S, 2, 2.5));
  const backPlate = markNamedPart(makeMesh('drum_rear_spec_plate', backPlateGeo, matTrim));
  backPlate.position.set(0, L.drumH * 0.50, -(L.rOuter - 0.004 * S));
  animGroup.add(backPlate);
  backPlateGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const rv = makeMesh(`drum_rear_rivet_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, rivetGeo, matBrass);
      rv.position.set(sx * 0.068 * S, L.drumH * 0.50 + sy * 0.040 * S, -(L.rOuter + 0.010 * S));
      animGroup.add(rv);
    }
  }
  rivetGeo.dispose();

  const backHandlePts = [
    [-0.085 * S, L.drumH * 0.21, -(L.rOuter - 0.018 * S)],
    [-0.085 * S, L.drumH * 0.21, -(L.rOuter + 0.036 * S)],
    [0,          L.drumH * 0.21, -(L.rOuter + 0.044 * S)],
    [0.085 * S,  L.drumH * 0.21, -(L.rOuter + 0.036 * S)],
    [0.085 * S,  L.drumH * 0.21, -(L.rOuter - 0.018 * S)]
  ];
  const backHandleGeo = makeTaperedTube(backHandlePts, 0.012 * S, 14, 8, { profile: 'round' });
  const backHandle = markNamedPart(makeMesh('drum_rear_handle', backHandleGeo, matIron));
  animGroup.add(backHandle);
  backHandleGeo.dispose();

  const sightAng = -0.58;
  const sightSin = Math.sin(sightAng);
  const sightCos = Math.cos(sightAng);
  const sightR = L.rOuter + 0.006 * S;
  const sightGroup = makeOffsetGroup(animGroup, 'drum_sight_assembly', {
    rot: [0, sightAng, 0],
    pos: [sightSin * sightR, L.drumH * 0.50, sightCos * sightR]
  });

  const sightFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.22 * S, 0.038 * S, 0.010 * S, 2, 2.4));
  const sightFrame = markNamedPart(makeMesh('drum_sight_frame', sightFrameGeo, matTrim));
  sightFrame.position.set(0, 0, -0.006 * S);
  sightGroup.add(sightFrame);
  sightFrameGeo.dispose();

  const sightCoreGeo = new THREE.CylinderGeometry(0.016 * S, 0.016 * S, 0.165 * S, 10);
  const sightCore = markNamedPart(makeMesh('drum_sight_ooze_col', sightCoreGeo, matOoze, false));
  sightCore.position.set(0, -0.006 * S, 0.014 * S);
  sightGroup.add(sightCore);
  sightCoreGeo.dispose();

  const sightGlassGeo = new THREE.CylinderGeometry(0.022 * S, 0.022 * S, 0.178 * S, 12);
  const sightGlass = makeMesh('drum_sight_glass', sightGlassGeo, matGlass, false);
  sightGlass.position.set(0, 0, 0.014 * S);
  sightGroup.add(sightGlass);
  sightGlassGeo.dispose();

  const sightCapGeo = new THREE.CylinderGeometry(0.026 * S, 0.026 * S, 0.018 * S, 10);
  for (const [ci, cy] of [[1, 0.094 * S], [2, -0.094 * S]]) {
    const cap = makeMesh(`drum_sight_cap_${ci}`, sightCapGeo, matBrass);
    cap.position.set(0, cy, 0.014 * S);
    sightGroup.add(cap);
  }
  sightCapGeo.dispose();

  const matHazardDecal = makeCanvasDecal('mat_drum_hazard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E2229';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#F2B824';
    for (let x = -h; x < w + h; x += 36) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 0);
      ctx2d.lineTo(x + 18, 0);
      ctx2d.lineTo(x + 18 - 28, 28);
      ctx2d.lineTo(x - 28, 28);
      ctx2d.closePath();
      ctx2d.fill();
      ctx2d.beginPath();
      ctx2d.moveTo(x, h - 28);
      ctx2d.lineTo(x + 18, h - 28);
      ctx2d.lineTo(x + 18 - 28, h);
      ctx2d.lineTo(x - 28, h);
      ctx2d.closePath();
      ctx2d.fill();
    }
    const cx = w * 0.30;
    const cy = h * 0.50;
    ctx2d.fillStyle = '#F2B824';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 56, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#1E2229';
    for (let k = 0; k < 3; k++) {
      const a0 = k * ((Math.PI * 2) / 3) - Math.PI * 0.5 - 0.52;
      const a1 = a0 + 1.04;
      ctx2d.beginPath();
      ctx2d.moveTo(cx, cy);
      ctx2d.arc(cx, cy, 46, a0, a1);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#F2B824';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 15, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#1E2229';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 9, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#F6F8FA';
    ctx2d.font = 'bold 54px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('TOXIC', w * 0.50, h * 0.42, w * 0.44);
    ctx2d.fillStyle = '#F2B824';
    ctx2d.font = 'bold 34px monospace';
    ctx2d.fillText('CLASS-7B', w * 0.50, h * 0.66, w * 0.44);
  }, { width: 512, height: 256, roughness: 0.42, metalness: 0.12 });

  mountSurfaceDecal('drum_hazard_stencil', drumBody, matHazardDecal, [0.27 * S, 0.14 * S], {
    face: '+z',
    offsetUV: [0.025 * S, 0.0],
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.sludgeY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 4, spinAxis: 'y', bobAmpMeters: 0.008 * S, bobHz: 0.7 }
  }));

  const sludgeGeo = makeLatheProfile([
    [0, -0.05 * S],
    [L.rInner - 0.004 * S, -0.05 * S],
    [L.rInner - 0.004 * S, 0.004 * S],
    [L.rInner * 0.65, 0.022 * S],
    [L.rInner * 0.25, 0.016 * S],
    [0, 0.028 * S]
  ], radSeg, null, 45);
  const sludgeMesh = markNamedPart(makeMesh('toxic_sludge_pool', sludgeGeo, matOoze, false));
  corePivot.add(sludgeMesh);
  sludgeGeo.dispose();

  const bubbleSpecs = [
    [-0.08 * S, 0.022 * S, 0.06 * S, 0.044 * S],
    [0.09 * S,  0.020 * S, -0.04 * S, 0.036 * S],
    [-0.02 * S, 0.024 * S, -0.10 * S, 0.030 * S],
    [0.04 * S,  0.026 * S, 0.09 * S, 0.026 * S]
  ];
  for (const [bi, [bx, by, bz, rBubble]] of bubbleSpecs.entries()) {
    const bGeo = makeSmoothBlob(rBubble, { wSeg: 10, hSeg: 8, amp: 0.06, freq: 2.5, scaleY: 0.85, seed: 11 + bi });
    const bubble = makeMesh(`toxic_core_bubble_${bi + 1}`, bGeo, matOoze, false);
    bubble.position.set(bx, by, bz);
    corePivot.add(bubble);
    bGeo.dispose();
  }

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.45, 0, 0] });
  const lidCenterZ = -L.lidHingeZ;

  const lidGeo = makeLatheProfile([
    [0, 0],
    [L.rInner * 0.96, 0],
    [L.rLip * 1.01, 0.008 * S],
    [L.rLip * 1.01, L.lidH * 0.82],
    [L.rLip * 0.92, L.lidH],
    [L.rInner * 0.88, L.lidH],
    [L.rInner * 0.82, L.lidH * 0.62],
    [0, L.lidH * 0.62]
  ], radSeg, null, 30);
  const lidMesh = markNamedPart(makeMesh('drum_lid', lidGeo, matBody));
  lidMesh.position.set(0, 0, lidCenterZ);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const lidHingeStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.024 * S, 0.11 * S, 0.006 * S, 1, 2.6));
  const lidHingeStrap = makeMesh('lid_hinge_strap', lidHingeStrapGeo, matTrim);
  lidHingeStrap.position.set(0, L.lidH * 0.72, 0.042 * S);
  lidOffset.add(lidHingeStrap);
  lidHingeStrapGeo.dispose();

  const bungLargeGeo = makeBeveledExtrude(
    [[-0.042 * S, -0.024 * S], [0, -0.048 * S], [0.042 * S, -0.024 * S], [0.042 * S, 0.024 * S], [0, 0.048 * S], [-0.042 * S, 0.024 * S]],
    0.032 * S, 0.006 * S, { axis: 'y', cornerRadius: 0.004 * S, bevelSegments: 1 }
  );
  const bungLarge = markNamedPart(makeMesh('lid_bung_large', bungLargeGeo, matBrass));
  bungLarge.position.set(0.115 * S, L.lidH * 0.78, lidCenterZ + 0.065 * S);
  lidOffset.add(bungLarge);
  bungLargeGeo.dispose();

  const bungSmallGeo = new THREE.CylinderGeometry(0.028 * S, 0.030 * S, 0.028 * S, 10);
  const bungSmall = markNamedPart(makeMesh('lid_bung_small', bungSmallGeo, matIron));
  bungSmall.position.set(-0.125 * S, L.lidH * 0.78, lidCenterZ - 0.055 * S);
  lidOffset.add(bungSmall);
  bungSmallGeo.dispose();

  const lidHandlePts = [
    [-0.065 * S, L.lidH * 0.62, lidCenterZ + 0.145 * S],
    [-0.065 * S, L.lidH + 0.034 * S, lidCenterZ + 0.145 * S],
    [0,          L.lidH + 0.042 * S, lidCenterZ + 0.145 * S],
    [0.065 * S,  L.lidH + 0.034 * S, lidCenterZ + 0.145 * S],
    [0.065 * S,  L.lidH * 0.62, lidCenterZ + 0.145 * S]
  ];
  const lidHandleGeo = makeTaperedTube(lidHandlePts, 0.011 * S, 14, 8, { profile: 'round' });
  const lidHandle = markNamedPart(makeMesh('lid_lift_handle', lidHandleGeo, matTrim));
  lidOffset.add(lidHandle);
  lidHandleGeo.dispose();

  const lidTongueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054 * S, 0.036 * S, 0.032 * S, 0.006 * S, 1, 2.5));
  const lidTongue = makeMesh('lid_latch_tongue', lidTongueGeo, matIron);
  lidTongue.position.set(0, L.lidH * 0.28, lidCenterZ + L.rLip + 0.008 * S);
  lidOffset.add(lidTongue);
  lidTongueGeo.dispose();

  if (L.hasSpillAndGauges) {
    const dripDefs = [
      { ang: 0.46, yTop: L.drumH - 0.01 * S, yBot: L.drumH * 0.56, rStart: 0.024 * S, rEnd: 0.015 * S },
      { ang: 0.64, yTop: L.drumH - 0.01 * S, yBot: L.drumH * 0.34, rStart: 0.028 * S, rEnd: 0.018 * S },
      { ang: 0.82, yTop: L.drumH - 0.01 * S, yBot: L.drumH * 0.70, rStart: 0.019 * S, rEnd: 0.012 * S }
    ];
    for (const [di, d] of dripDefs.entries()) {
      const sA = Math.sin(d.ang);
      const cA = Math.cos(d.ang);
      const rWall = L.rOuter + 0.006 * S;
      const rMid = L.rRib + 0.008 * S;
      const yMid = (d.yTop + d.yBot) * 0.5;
      const dripPts = [
        [sA * (L.rInner + 0.01 * S), d.yTop + 0.006 * S, cA * (L.rInner + 0.01 * S)],
        [sA * (L.rLip + 0.008 * S),  d.yTop - 0.012 * S, cA * (L.rLip + 0.008 * S)],
        [sA * rMid,                  yMid,              cA * rMid],
        [sA * rWall,                 d.yBot,            cA * rWall]
      ];
      const dripGeo = makeTaperedTube(dripPts, [d.rStart * 0.8, d.rStart, d.rEnd * 1.1, d.rEnd], 14, 8, { profile: 'round' });
      const dripMesh = markNamedPart(makeMesh(`toxic_ooze_drip_${di + 1}`, dripGeo, matOoze, false));
      animGroup.add(dripMesh);
      dripGeo.dispose();
    }

    const puddleGeo = makeSmoothBlob(0.18 * S, {
      wSeg: 14, hSeg: 8, amp: 0.14, freq: 2.6, scaleX: 1.25, scaleY: 0.09, scaleZ: 1.05, seed: 23
    });
    const puddleMesh = markNamedPart(makeMesh('toxic_floor_puddle', puddleGeo, matOoze, false));
    puddleMesh.position.set(0.22 * S, 0.016 * S, 0.24 * S);
    animGroup.add(puddleMesh);
    puddleGeo.dispose();

    const pBubbleGeo = makeSmoothBlob(0.026 * S, { wSeg: 8, hSeg: 6, amp: 0.06, freq: 2.0, seed: 31 });
    for (const [pi, px, pz, ps] of [[1, 0.29 * S, 0.28 * S, 1.0], [2, 0.16 * S, 0.34 * S, 0.72]]) {
      const pb = makeMesh(`puddle_bubble_${pi}`, pBubbleGeo, matOoze, false);
      pb.position.set(px, 0.024 * S, pz);
      pb.scale.setScalar(ps);
      animGroup.add(pb);
    }
    pBubbleGeo.dispose();

    const pipePts = [
      [L.rOuter - 0.022 * S, L.drumH * 0.72, 0],
      [L.rOuter + 0.048 * S, L.drumH * 0.72, 0],
      [L.rOuter + 0.058 * S, L.drumH * 0.79, 0]
    ];
    const pipeGeo = makeTaperedTube(pipePts, 0.017 * S, 12, 8, { profile: 'round' });
    const pipeMesh = markNamedPart(makeMesh('drum_manifold_pipe', pipeGeo, matIron));
    animGroup.add(pipeMesh);
    pipeGeo.dispose();

    const gaugeGeo = makeLatheProfile([
      [0, -0.020 * S],
      [L.rGauge * 0.96, -0.020 * S],
      [L.rGauge, -0.010 * S],
      [L.rGauge, 0.018 * S],
      [L.rGauge * 0.86, 0.022 * S],
      [0, 0.022 * S]
    ], 16, null, 28);
    const gaugeMesh = markNamedPart(makeMesh('drum_pressure_gauge', gaugeGeo, matBrass));
    gaugeMesh.rotation.x = Math.PI * 0.5;
    gaugeMesh.position.set(L.rOuter + 0.058 * S, L.drumH * 0.82, 0);
    animGroup.add(gaugeMesh);
    gaugeGeo.dispose();

    const matDialDecal = makeCanvasDecal('mat_pressure_dial_decal', (ctx2d, w, h) => {
      const cx = w * 0.5;
      const cy = h * 0.5;
      ctx2d.fillStyle = '#F6F2E6';
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, w * 0.46, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.strokeStyle = '#C93B4B';
      ctx2d.lineWidth = 14;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, w * 0.36, -0.4, 0.85);
      ctx2d.stroke();
      ctx2d.strokeStyle = '#1F242B';
      ctx2d.lineWidth = 8;
      ctx2d.beginPath();
      ctx2d.moveTo(cx, cy);
      ctx2d.lineTo(cx + w * 0.28, cy - h * 0.14);
      ctx2d.stroke();
      ctx2d.fillStyle = '#1F242B';
      ctx2d.font = 'bold 28px monospace';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('PSI', cx, cy + h * 0.24, w * 0.55);
    }, { size: 256, clipCircle: true, roughness: 0.28, metalness: 0.05 });

    mountSurfaceDecal('drum_pressure_dial_face', gaugeMesh, matDialDecal, [L.rGauge * 1.65, L.rGauge * 1.65], {
      face: '+z',
      shape: 'circle',
      surfaceOffset: 0.004 * S,
      parent: animGroup
    });

    const valveStemGeo = new THREE.CylinderGeometry(0.012 * S, 0.012 * S, 0.055 * S, 8);
    const valveStem = makeMesh('drum_valve_stem', valveStemGeo, matIron);
    valveStem.rotation.z = Math.PI * 0.5;
    valveStem.position.set(L.rOuter + 0.068 * S, L.drumH * 0.72, 0);
    animGroup.add(valveStem);
    valveStemGeo.dispose();

    const valveRingGeo = new THREE.TorusGeometry(L.rValve, 0.010 * S, 8, 16);
    const valveWheel = markNamedPart(makeMesh('drum_valve_wheel', valveRingGeo, matValve));
    valveWheel.rotation.y = Math.PI * 0.5;
    valveWheel.position.set(L.rOuter + 0.095 * S, L.drumH * 0.72, 0);
    animGroup.add(valveWheel);
    valveRingGeo.dispose();

    const spokeGeo = new THREE.CylinderGeometry(0.006 * S, 0.006 * S, L.rValve * 1.9, 6);
    for (const [si, rotX] of [[1, 0], [2, Math.PI * 0.5]]) {
      const sp = makeMesh(`drum_valve_spoke_${si}`, spokeGeo, matValve);
      sp.rotation.x = rotX;
      sp.position.set(L.rOuter + 0.095 * S, L.drumH * 0.72, 0);
      animGroup.add(sp);
    }
    spokeGeo.dispose();
  }

  addSocket('interior_socket', animGroup, [0, L.sludgeY + 0.03 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + 0.006 * S, lidCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.rOuter + 0.05 * S, L.drumH * 0.72, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['vfx_status', 'prop_small']
  });

  addAutoCollider(drumBody, {
    name: 'col_drum_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(lidMesh, {
    name: 'col_drum_lid',
    type: 'box',
    parentNode: lidOffset,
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