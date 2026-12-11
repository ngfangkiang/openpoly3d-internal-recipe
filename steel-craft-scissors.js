// Asset: steel_craft_scissors | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'steel_craft_scissors',
  name: 'Steel Craft Scissors',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.34,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'articulated_hinge', 'crafting_tool', 'customizable_colorway'],
  sceneTags: ['craft', 'scissors', 'shears', 'steel', 'tailor', 'atelier', 'tool', 'workshop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 32, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top of the articulated pivot assembly for status tags or small studio accents',
    slot_1: 'Shear jaw engagement point between the upper and lower steel blades',
    slot_2: 'Rear handle eyelet anchor for pegboard hooks or hanging charms'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'brushed_steel',
      options: ['brushed_steel', 'tailor_brass', 'cobalt_atelier']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bladeLength: {
      type: 'number',
      group: 'proportion',
      default: 0.32,
      min: 0.24,
      max: 0.44,
      step: 0.02
    },
    hasSoftGrip: {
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Atelier Craft Shears',
      values: { colorway: 'brushed_steel', accentColor: '', bladeLength: 0.32, hasSoftGrip: true, openAmount: 0.35, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Forged Snips',
      values: { colorway: 'tailor_brass', accentColor: '', bladeLength: 0.24, hasSoftGrip: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Master Tailor Shears',
      values: { colorway: 'cobalt_atelier', accentColor: '', bladeLength: 0.44, hasSoftGrip: true, openAmount: 0.85, nightMode: false, scale: 1.3 }
    },
    night_or_state: {
      label: 'Precision Laser Shears',
      values: { colorway: 'cobalt_atelier', accentColor: '#00E5FF', bladeLength: 0.34, hasSoftGrip: true, openAmount: 0.55, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Heritage Brass Shears',
      values: { colorway: 'tailor_brass', accentColor: '#FF9E2C', bladeLength: 0.40, hasSoftGrip: false, openAmount: 0.65, nightMode: false, scale: 1.1 }
    }
  },
  relatedAssets: [
    'craft_cutting_mat',
    'wooden_thread_spool',
    'brass_sewing_thimble',
    'atelier_pincushion'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['brushed_steel', 'tailor_brass', 'cobalt_atelier'], 'brushed_steel');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bladeLength = clamp(options.bladeLength, 0.24, 0.44, 0.32);
  const hasSoftGrip = options.hasSoftGrip !== undefined ? Boolean(options.hasSoftGrip) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.35);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, bladeLength, hasSoftGrip, openAmount, nightMode, scale: scaleVal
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
    brushed_steel: {
      blade: '#C8D2DC',
      spine: '#525B68',
      hardware: '#D4A24C',
      handle: '#3A414A',
      grip: '#C93B4B',
      emissive: '#FF9E2C'
    },
    tailor_brass: {
      blade: '#BCC6D0',
      spine: '#4A433D',
      hardware: '#DFB054',
      handle: '#5A3A22',
      grip: '#3B8C5A',
      emissive: '#FF9E2C'
    },
    cobalt_atelier: {
      blade: '#D0DAE4',
      spine: '#3E4B5E',
      hardware: '#9AA8B8',
      handle: '#2F6FD6',
      grip: '#FF8A80',
      emissive: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.brushed_steel;
  const gripHex = resolveHex(accentColor, pal.grip);
  const glowHex = resolveHex(accentColor, pal.emissive);

  const S = scaleVal;
  const bladeLen = bladeLength * S;
  const bladeThick = 0.011 * S;
  const bladeGap = 0.005 * S;
  const rTubeHandle = 0.013 * S;
  const lowerHandleY = rTubeHandle;
  const lowerBladeY = 0.013 * S;
  const shearY = lowerBladeY + bladeThick * 0.5 + bladeGap * 0.5;
  const upperBladeY = lowerBladeY + bladeThick + bladeGap;
  const upperHandleY = 0.020 * S;
  const thumbCx = 0.070 * S;
  const thumbCz = 0.142 * S;
  const thumbRx = 0.044 * S;
  const thumbRz = 0.056 * S;
  const fingerCx = 0.076 * S;
  const fingerCz = 0.158 * S;
  const fingerRx = 0.048 * S;
  const fingerRz = 0.072 * S;
  const rPivotScrew = 0.018 * S;
  const rWasher = 0.023 * S;
  const openRad = openAmount * (42 * Math.PI / 180);

  const L = strictLayout({
    S, bladeLen, bladeThick, bladeGap, rTubeHandle,
    lowerHandleY, lowerBladeY, shearY, upperBladeY, upperHandleY,
    thumbCx, thumbCz, thumbRx, thumbRz,
    fingerCx, fingerCz, fingerRx, fingerRz,
    rPivotScrew, rWasher, openRad
  });

  const matBlade = makeMat('mat_scissors_blade', 'primary_surface', {
    color: pal.blade,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92,
    microTexture: true,
    microKind: 'metal',
    weathering: roleProfile.weatheringPreset
  });
  const matSpine = makeMat('mat_scissors_spine', 'secondary_trim', {
    color: pal.spine,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.86,
    microTexture: true,
    microKind: 'metal'
  });
  const matHardware = makeMat('mat_scissors_hardware', 'metal_hardware', {
    color: pal.hardware,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90,
    microTexture: true,
    microKind: 'metal'
  });
  const matHandle = makeMat('mat_scissors_handle', 'secondary_trim', {
    color: pal.handle,
    roughness: 0.46,
    metalness: 0.08,
    surfaceFinish: 'satin'
  });
  const matGrip = makeMat('mat_scissors_grip', 'cloth_accent', {
    color: gripHex,
    roughness: 0.82,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matBumper = makeMat('mat_scissors_bumper', 'cloth_accent', {
    color: '#2E333B',
    roughness: 0.86,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matEmissive = makeMat('mat_scissors_indicator', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.18,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.brushed_steel;
    const gHex = rHex(applied.accentColor, p.grip);
    const eHex = rHex(applied.accentColor, p.emissive);
    if (matByName.mat_scissors_blade) matByName.mat_scissors_blade.color.set(p.blade);
    if (matByName.mat_scissors_spine) matByName.mat_scissors_spine.color.set(p.spine);
    if (matByName.mat_scissors_hardware) matByName.mat_scissors_hardware.color.set(p.hardware);
    if (matByName.mat_scissors_handle) matByName.mat_scissors_handle.color.set(p.handle);
    if (matByName.mat_scissors_grip) matByName.mat_scissors_grip.color.set(gHex);
    if (matByName.mat_scissors_indicator) {
      matByName.mat_scissors_indicator.color.set(eHex);
      setDayEmissive(matByName.mat_scissors_indicator, eHex, 0.16);
      setNightEmissive(matByName.mat_scissors_indicator, eHex, 1.35);
    }
  });

  const makeOvalLoopPts = (cx, cy, cz, rx, rz, steps) => {
    const pts = [];
    for (let i = 0; i < steps; i++) {
      const a = (i / steps) * Math.PI * 2;
      pts.push([cx + Math.cos(a) * rx, cy, cz + Math.sin(a) * rz]);
    }
    return pts;
  };

  // ---- Lower Stationary Half (animGroup: -X thumb handle -> +Z lower blade) ----
  const lowerBladePts = [
    [-0.020 * S, -0.026 * S],
    [0.018 * S, -0.026 * S],
    [0.032 * S, 0.042 * S],
    [0.027 * S, L.bladeLen * 0.52],
    [0.015 * S, L.bladeLen * 0.84],
    [0.000 * S, L.bladeLen],
    [-0.005 * S, L.bladeLen * 0.82],
    [-0.008 * S, L.bladeLen * 0.34],
    [-0.016 * S, 0.018 * S]
  ];
  const lowerBladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    lowerBladePts, L.bladeThick, 0.0022 * S, { axis: 'z', cornerRadius: 0.003 * S, bevelSegments: 2 }
  ));
  const lowerBladeMesh = markNamedPart(makeMesh('blade_lower', lowerBladeGeo, matBlade));
  lowerBladeMesh.rotation.x = Math.PI / 2;
  lowerBladeMesh.position.set(0, L.lowerBladeY, 0);
  animGroup.add(lowerBladeMesh);
  lowerBladeGeo.dispose();

  const lowerSpineGeo = makeTaperedTube(
    [
      [0.016 * S, L.lowerBladeY - 0.002 * S, -0.018 * S],
      [0.028 * S, L.lowerBladeY - 0.002 * S, 0.045 * S],
      [0.024 * S, L.lowerBladeY - 0.002 * S, L.bladeLen * 0.52],
      [0.013 * S, L.lowerBladeY - 0.002 * S, L.bladeLen * 0.82]
    ],
    [0.0045 * S, 0.0052 * S, 0.0042 * S, 0.0026 * S],
    lodSeg(18, 10), lodSeg(8, 6), { profile: 'd_trim', normalHint: [0, -1, 0] }
  );
  const lowerSpineMesh = makeMesh('blade_spine_lower', lowerSpineGeo, matSpine);
  animGroup.add(lowerSpineMesh);
  lowerSpineGeo.dispose();

  const lowerShankGeo = makeTaperedTube(
    [
      [-0.006 * S, L.lowerBladeY, -0.012 * S],
      [-0.024 * S, L.lowerBladeY, -0.048 * S],
      [-0.052 * S, L.lowerHandleY, -0.078 * S],
      [-L.thumbCx + L.thumbRx * 0.32, L.lowerHandleY, -L.thumbCz + L.thumbRz * 0.88]
    ],
    [0.0105 * S, 0.0115 * S, 0.012 * S, 0.0125 * S],
    lodSeg(16, 10), lodSeg(10, 8), { profile: 'rect', aspect: 0.72, normalHint: [0, 1, 0] }
  );
  const lowerShankMesh = markNamedPart(makeMesh('shank_lower', lowerShankGeo, matSpine));
  animGroup.add(lowerShankMesh);
  lowerShankGeo.dispose();

  const lowerLoopPts = makeOvalLoopPts(-L.thumbCx, L.lowerHandleY, -L.thumbCz, L.thumbRx, L.thumbRz, 24);
  const lowerLoopGeo = makeTaperedTube(
    lowerLoopPts, L.rTubeHandle, lodSeg(32, 18), lodSeg(12, 8), { closed: true, profile: 'round' }
  );
  const lowerLoopMesh = markNamedPart(makeMesh('handle_loop_lower', lowerLoopGeo, matHandle));
  animGroup.add(lowerLoopMesh);
  lowerLoopGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.022 * S, 0.024 * S, 0.005 * S, 2, 2.4));
  const rivetGeo = new THREE.SphereGeometry(0.0042 * S, 8, 6);
  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.014 * S, 0.018 * S, 0.005 * S, 2, 2.2));

  const lowerCollar = makeMesh('shank_collar_lower', collarGeo, matHardware);
  lowerCollar.position.set(-0.042 * S, L.lowerHandleY + 0.001 * S, -0.072 * S);
  lowerCollar.rotation.y = 0.42;
  animGroup.add(lowerCollar);

  for (const [rIdx, rzOff] of [[1, -0.005 * S], [2, 0.005 * S]]) {
    const rv = makeMesh(`shank_rivet_lower_${rIdx}`, rivetGeo, matBlade);
    rv.position.set(-0.042 * S, L.lowerHandleY + 0.012 * S, -0.072 * S + rzOff);
    animGroup.add(rv);
  }

  const lowerBumper = makeMesh('handle_bumper_lower', bumperGeo, matBumper);
  lowerBumper.position.set(-0.023 * S, L.lowerHandleY + 0.002 * S, -0.108 * S);
  animGroup.add(lowerBumper);

  // ---- Central Pivot Hardware (Stationary Lower Nut, Core Pin & Brass Glide Washer) ----
  const bottomNutGeo = makeLatheProfile([
    [0, 0.001 * S],
    [0.015 * S, 0.001 * S],
    [0.017 * S, 0.004 * S],
    [0.015 * S, 0.008 * S],
    [0, 0.008 * S]
  ], lodSeg(12, 8));
  const bottomNut = makeMesh('pivot_bottom_nut', bottomNutGeo, matHardware);
  animGroup.add(bottomNut);
  bottomNutGeo.dispose();

  const pinCoreGeo = makeLatheProfile([
    [0, 0.004 * S],
    [0.0085 * S, 0.004 * S],
    [0.0085 * S, L.upperBladeY + 0.012 * S],
    [0, L.upperBladeY + 0.012 * S]
  ], lodSeg(12, 8));
  const pinCore = makeMesh('pivot_pin_core', pinCoreGeo, matSpine);
  animGroup.add(pinCore);
  pinCoreGeo.dispose();

  const washerGeo = makeLatheProfile([
    [0, L.lowerBladeY + L.bladeThick * 0.5 - 0.001 * S],
    [L.rWasher, L.lowerBladeY + L.bladeThick * 0.5 - 0.001 * S],
    [L.rWasher, L.upperBladeY - L.bladeThick * 0.5 + 0.001 * S],
    [0, L.upperBladeY - L.bladeThick * 0.5 + 0.001 * S]
  ], lodSeg(18, 12));
  const glideWasher = markNamedPart(makeMesh('pivot_glide_washer', washerGeo, matHardware));
  animGroup.add(glideWasher);
  washerGeo.dispose();

  // ---- Upper Articulated Half (lever_pivot -> lever_open_offset: +X finger handle -> +Z upper blade) ----
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, 0, 0], {
    role: 'scissor_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-46, 0] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_open_offset', { rot: [0, -L.openRad, 0] });

  const upperBladePts = lowerBladePts.map(([u, v]) => [-u, v]).reverse();
  const upperBladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    upperBladePts, L.bladeThick, 0.0022 * S, { axis: 'z', cornerRadius: 0.003 * S, bevelSegments: 2 }
  ));
  const upperBladeMesh = markNamedPart(makeMesh('blade_upper', upperBladeGeo, matBlade));
  upperBladeMesh.rotation.x = Math.PI / 2;
  upperBladeMesh.position.set(0, L.upperBladeY, 0);
  leverOffset.add(upperBladeMesh);
  upperBladeGeo.dispose();

  const upperSpineGeo = makeTaperedTube(
    [
      [-0.016 * S, L.upperBladeY + 0.003 * S, -0.018 * S],
      [-0.028 * S, L.upperBladeY + 0.003 * S, 0.045 * S],
      [-0.024 * S, L.upperBladeY + 0.003 * S, L.bladeLen * 0.52],
      [-0.013 * S, L.upperBladeY + 0.003 * S, L.bladeLen * 0.82]
    ],
    [0.0045 * S, 0.0052 * S, 0.0042 * S, 0.0026 * S],
    lodSeg(18, 10), lodSeg(8, 6), { profile: 'd_trim', normalHint: [0, 1, 0] }
  );
  const upperSpineMesh = makeMesh('blade_spine_upper', upperSpineGeo, matSpine);
  leverOffset.add(upperSpineMesh);
  upperSpineGeo.dispose();

  const upperShankGeo = makeTaperedTube(
    [
      [0.006 * S, L.upperBladeY, -0.012 * S],
      [0.026 * S, L.upperBladeY - 0.002 * S, -0.050 * S],
      [0.054 * S, L.upperHandleY, -0.082 * S],
      [L.fingerCx - L.fingerRx * 0.34, L.upperHandleY, -L.fingerCz + L.fingerRz * 0.88]
    ],
    [0.0105 * S, 0.0115 * S, 0.0125 * S, 0.013 * S],
    lodSeg(16, 10), lodSeg(10, 8), { profile: 'rect', aspect: 0.72, normalHint: [0, 1, 0] }
  );
  const upperShankMesh = markNamedPart(makeMesh('shank_upper', upperShankGeo, matSpine));
  leverOffset.add(upperShankMesh);
  upperShankGeo.dispose();

  const upperLoopPts = makeOvalLoopPts(L.fingerCx, L.upperHandleY, -L.fingerCz, L.fingerRx, L.fingerRz, 26);
  const upperLoopGeo = makeTaperedTube(
    upperLoopPts, L.rTubeHandle * 1.04, lodSeg(34, 18), lodSeg(12, 8), { closed: true, profile: 'round' }
  );
  const upperLoopMesh = markNamedPart(makeMesh('handle_loop_upper', upperLoopGeo, matHandle));
  leverOffset.add(upperLoopMesh);
  upperLoopGeo.dispose();

  const upperCollar = makeMesh('shank_collar_upper', collarGeo, matHardware);
  upperCollar.position.set(0.044 * S, L.upperHandleY + 0.002 * S, -0.074 * S);
  upperCollar.rotation.y = -0.42;
  leverOffset.add(upperCollar);

  for (const [rIdx, rzOff] of [[1, -0.005 * S], [2, 0.005 * S]]) {
    const rv = makeMesh(`shank_rivet_upper_${rIdx}`, rivetGeo, matBlade);
    rv.position.set(0.044 * S, L.upperHandleY + 0.013 * S, -0.074 * S + rzOff);
    leverOffset.add(rv);
  }

  const upperBumper = makeMesh('handle_bumper_upper', bumperGeo, matBumper);
  upperBumper.position.set(0.024 * S, L.upperHandleY, -0.110 * S);
  leverOffset.add(upperBumper);

  collarGeo.dispose();
  rivetGeo.dispose();
  bumperGeo.dispose();

  // ---- Top Tension Dial Screw Assembly (on leverOffset) ----
  const screwBaseY = L.upperBladeY + L.bladeThick * 0.5 - 0.001 * S;
  const tensionCollarGeo = makeLatheProfile([
    [0, screwBaseY],
    [L.rPivotScrew * 1.18, screwBaseY],
    [L.rPivotScrew * 1.18, screwBaseY + 0.005 * S],
    [L.rPivotScrew * 0.96, screwBaseY + 0.008 * S],
    [0, screwBaseY + 0.008 * S]
  ], lodSeg(18, 12));
  const tensionCollar = markNamedPart(makeMesh('pivot_tension_collar', tensionCollarGeo, matHardware));
  leverOffset.add(tensionCollar);
  tensionCollarGeo.dispose();

  const screwDomeGeo = makeLatheProfile([
    [0, screwBaseY + 0.007 * S],
    [L.rPivotScrew * 0.84, screwBaseY + 0.007 * S],
    [L.rPivotScrew * 0.80, screwBaseY + 0.012 * S],
    [L.rPivotScrew * 0.52, screwBaseY + 0.0155 * S],
    [0, screwBaseY + 0.0165 * S]
  ], lodSeg(18, 12));
  const screwDome = markNamedPart(makeMesh('pivot_screw_dome', screwDomeGeo, matBlade));
  leverOffset.add(screwDome);
  screwDomeGeo.dispose();

  const screwSlotGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.rPivotScrew * 1.35, 0.0038 * S, 0.0042 * S, 0.001 * S, 1, 2.4
  ));
  const screwSlot = makeMesh('pivot_screw_slot', screwSlotGeo, matSpine);
  screwSlot.position.set(0, screwBaseY + 0.0155 * S, 0);
  screwSlot.rotation.y = 0.45;
  leverOffset.add(screwSlot);
  screwSlotGeo.dispose();

  const emissiveRingGeo = new THREE.TorusGeometry(L.rPivotScrew * 0.94, 0.0026 * S, 8, lodSeg(22, 14));
  const emissiveRing = markNamedPart(makeMesh('pivot_emissive_ring', emissiveRingGeo, matEmissive, false));
  emissiveRing.rotation.x = Math.PI / 2;
  emissiveRing.position.set(0, screwBaseY + 0.0082 * S, 0);
  leverOffset.add(emissiveRing);
  emissiveRingGeo.dispose();

  // ---- Conditional Structure: Soft-Grip Inner Cushions, Pinky Spur & Lanyard Eyelet ----
  if (hasSoftGrip) {
    const lowerGripPts = makeOvalLoopPts(-L.thumbCx, L.lowerHandleY, -L.thumbCz, L.thumbRx - 0.009 * S, L.thumbRz - 0.009 * S, 24);
    const lowerGripGeo = makeTaperedTube(
      lowerGripPts, 0.0095 * S, lodSeg(28, 16), lodSeg(10, 8), { closed: true, profile: 'round' }
    );
    const lowerGripMesh = markNamedPart(makeMesh('soft_grip_lower', lowerGripGeo, matGrip));
    animGroup.add(lowerGripMesh);
    lowerGripGeo.dispose();

    const upperGripPts = makeOvalLoopPts(L.fingerCx, L.upperHandleY, -L.fingerCz, L.fingerRx - 0.009 * S, L.fingerRz - 0.009 * S, 26);
    const upperGripGeo = makeTaperedTube(
      upperGripPts, 0.010 * S, lodSeg(30, 16), lodSeg(10, 8), { closed: true, profile: 'round' }
    );
    const upperGripMesh = markNamedPart(makeMesh('soft_grip_upper', upperGripGeo, matGrip));
    leverOffset.add(upperGripMesh);
    upperGripGeo.dispose();

    const spurGeo = makeTaperedTube(
      [
        [L.fingerCx + L.fingerRx * 0.45, L.upperHandleY, -L.fingerCz - L.fingerRz * 0.84],
        [L.fingerCx + L.fingerRx * 0.92, L.upperHandleY + 0.001 * S, -L.fingerCz - L.fingerRz * 1.15],
        [L.fingerCx + L.fingerRx * 1.25, L.upperHandleY + 0.002 * S, -L.fingerCz - L.fingerRz * 1.05]
      ],
      [0.0105 * S, 0.0082 * S, 0.0052 * S],
      lodSeg(12, 8), lodSeg(10, 6), { profile: 'round' }
    );
    const pinkySpur = markNamedPart(makeMesh('handle_pinky_spur', spurGeo, matHandle));
    leverOffset.add(pinkySpur);
    spurGeo.dispose();

    const lanyardBossGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.018 * S, 0.020 * S, 0.005 * S, 1, 2.4));
    const lanyardBoss = makeMesh('handle_lanyard_boss', lanyardBossGeo, matHardware);
    lanyardBoss.position.set(-L.thumbCx - L.thumbRx * 0.12, L.lowerHandleY, -L.thumbCz - L.thumbRz - 0.008 * S);
    animGroup.add(lanyardBoss);
    lanyardBossGeo.dispose();

    const lanyardRingGeo = new THREE.TorusGeometry(0.014 * S, 0.0036 * S, 8, lodSeg(16, 10));
    const lanyardRing = markNamedPart(makeMesh('handle_lanyard_ring', lanyardRingGeo, matHardware));
    lanyardRing.rotation.x = Math.PI / 2;
    lanyardRing.position.set(-L.thumbCx - L.thumbRx * 0.12, L.lowerHandleY, -L.thumbCz - L.thumbRz - 0.022 * S);
    animGroup.add(lanyardRing);
    lanyardRingGeo.dispose();
  }

  // ---- Laser-Etched Ruler & Maker Stamp Decals ----
  const matRulerDecal = makeCanvasDecal('mat_blade_ruler_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = 'rgba(42, 48, 56, 0.85)';
    ctx2d.fillStyle = 'rgba(42, 48, 56, 0.90)';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.78, 12);
    ctx2d.lineTo(w * 0.78, h - 12);
    ctx2d.stroke();
    for (let i = 0; i <= 10; i++) {
      const y = 18 + (i / 10) * (h - 36);
      const isMajor = i % 2 === 0;
      const tickLen = isMajor ? w * 0.34 : w * 0.18;
      ctx2d.lineWidth = isMajor ? 4 : 2.5;
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.78, y);
      ctx2d.lineTo(w * 0.78 - tickLen, y);
      ctx2d.stroke();
    }
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('CM', w * 0.32, h * 0.54, w * 0.44);
  }, { width: 128, height: 256, roughness: 0.36, metalness: 0.35 });

  mountSurfaceDecal('blade_ruler_decal', upperBladeMesh, matRulerDecal, [0.017 * S, L.bladeLen * 0.42], {
    face: '+y',
    offsetUV: [-0.002 * S, 0.036 * S],
    surfaceOffset: 0.0045 * S,
    parent: leverOffset
  });

  const matMakerDecal = makeCanvasDecal('mat_blade_maker_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = 'rgba(48, 54, 62, 0.78)';
    ctx2d.fillStyle = 'rgba(48, 54, 62, 0.86)';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('420', w * 0.5, h * 0.46, w - 24);
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('STEEL', w * 0.5, h * 0.74, w - 24);
  }, { width: 128, height: 128, roughness: 0.34, metalness: 0.38 });

  mountSurfaceDecal('blade_maker_decal', lowerBladeMesh, matMakerDecal, [0.017 * S, 0.044 * S], {
    face: '+y',
    offsetUV: [0.003 * S, 0.052 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // ---- Sockets & Analytical Colliders ----
  addSocket('top_stack', leverOffset, [0, screwBaseY + 0.018 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, L.shearY, L.bladeLen * 0.45], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_2', animGroup, [-L.thumbCx - L.thumbRx * 0.12, L.lowerHandleY, -L.thumbCz - L.thumbRz - 0.022 * S], [0, Math.PI, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider([lowerBladeMesh, lowerShankMesh, lowerLoopMesh], {
    name: 'col_scissors_lower',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([upperBladeMesh, upperShankMesh, upperLoopMesh], {
    name: 'col_scissors_upper',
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