// Asset: multi_tool_pliers | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'multi_tool_pliers',
  name: 'Multi-Tool Pliers',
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
  affordances: ['placeable_floor', 'interactive_mechanism', 'crafting_tool', 'customizable_colorway'],
  sceneTags: ['camping', 'outdoor', 'pliers', 'multitool', 'tool', 'edc', 'survival', 'workshop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside the pliers jaw throat for gripping wires, pins, or status VFX',
    top_stack: 'Top center of the box-joint pivot boss for stacking small props or status markers',
    slot_1: 'Rear handle lanyard anchor for attaching carabiners or charm pickups'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'brushed_steel',
      options: ['brushed_steel', 'ranger_olive', 'cobalt_tactical']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    hasSideBlades: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasBeltClip: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.45,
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
      label: 'Brushed Steel Field Tool',
      values: { colorway: 'brushed_steel', accentColor: '', hasSideBlades: true, hasBeltClip: true, openAmount: 0.45, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Folded Pocket Pliers',
      values: { colorway: 'cobalt_tactical', accentColor: '', hasSideBlades: false, hasBeltClip: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Full-Spread Camp Rig',
      values: { colorway: 'ranger_olive', accentColor: '', hasSideBlades: true, hasBeltClip: true, openAmount: 0.9, nightMode: false, scale: 1.3 }
    },
    night_or_state: {
      label: 'Night Ops Tritium Tool',
      values: { colorway: 'cobalt_tactical', accentColor: '#00E5FF', hasSideBlades: true, hasBeltClip: true, openAmount: 0.65, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Slick Ranger Multi-Tool',
      values: { colorway: 'ranger_olive', accentColor: '#FF9E2C', hasSideBlades: true, hasBeltClip: false, openAmount: 0.25, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'camp_lantern_brass',
    'folding_camp_knife',
    'tactical_canteen',
    'trail_brass_compass'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['brushed_steel', 'ranger_olive', 'cobalt_tactical'], 'brushed_steel');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const hasSideBlades = options.hasSideBlades !== undefined ? Boolean(options.hasSideBlades) : true;
  const hasBeltClip = options.hasBeltClip !== undefined ? Boolean(options.hasBeltClip) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.45);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, hasSideBlades, hasBeltClip, openAmount, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    brushed_steel:   { steel: '#B8C4D0', darkSteel: '#3A414A', scaleBody: '#4E5661', grip: '#2B3038', brass: '#D4A24C', glow: '#FF9E2C' },
    ranger_olive:    { steel: '#A8B3BE', darkSteel: '#333A3E', scaleBody: '#4A5D44', grip: '#2D342B', brass: '#D8A648', glow: '#FF9E2C' },
    cobalt_tactical: { steel: '#9BA8B8', darkSteel: '#2B323D', scaleBody: '#2F5DA8', grip: '#1F2530', brass: '#C9B26D', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.brushed_steel;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const handleH = 0.092 * S;
  const centerY = handleH * 0.5 + 0.008 * S;
  const pivotZ = 0.115 * S;
  const rBoss = 0.056 * S;
  const bossH = 0.088 * S;
  const bossTopY = centerY + bossH * 0.5 + 0.012 * S;
  const jawLen = 0.235 * S;
  const jawThick = 0.036 * S;
  const handleLen = 0.415 * S;
  const handleW = 0.084 * S;
  const tangOffsetX = 0.056 * S;
  const jawSpreadRad = 0.08 + openAmount * 0.44;
  const bladeOpenRad = openAmount * 1.38;
  const sawOpenRad = openAmount * 1.22;

  const L = strictLayout({
    S, handleH, centerY, pivotZ, rBoss, bossH, bossTopY,
    jawLen, jawThick, handleLen, handleW, tangOffsetX,
    jawSpreadRad, bladeOpenRad, sawOpenRad,
    hasSideBlades, hasBeltClip
  });

  const matSteel = makeMat('mat_pliers_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90,
    microTexture: true, microKind: 'metal', weathering: roleProfile.weatheringPreset
  });
  const matDarkSteel = makeMat('mat_pliers_dark_steel', 'metal_hardware', {
    color: pal.darkSteel, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86,
    microTexture: true, microKind: 'metal', weathering: roleProfile.weatheringPreset
  });
  const matScale = makeMat('mat_pliers_scale', 'primary_surface', {
    color: pal.scaleBody, roughness: 0.68, metalness: 0.08,
    microTexture: true, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
  });
  const matGrip = makeMat('mat_pliers_grip', 'secondary_trim', {
    color: pal.grip, roughness: 0.84, metalness: 0.02,
    microTexture: true, microKind: 'knurled_grip'
  });
  const matBrass = makeMat('mat_pliers_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matGlow = makeMat('mat_pliers_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.brushed_steel;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_pliers_steel) matByName.mat_pliers_steel.color.set(p.steel);
    if (matByName.mat_pliers_dark_steel) matByName.mat_pliers_dark_steel.color.set(p.darkSteel);
    if (matByName.mat_pliers_scale) matByName.mat_pliers_scale.color.set(p.scaleBody);
    if (matByName.mat_pliers_grip) matByName.mat_pliers_grip.color.set(p.grip);
    if (matByName.mat_pliers_brass) matByName.mat_pliers_brass.color.set(p.brass);
    if (matByName.mat_pliers_glow) {
      matByName.mat_pliers_glow.color.set(gHex);
      setDayEmissive(matByName.mat_pliers_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_pliers_glow, gHex, 1.45);
    }
  });

  const pinProfile = [
    [0, -L.bossH * 0.56],
    [L.rBoss * 0.62, -L.bossH * 0.56],
    [L.rBoss * 0.68, -L.bossH * 0.48],
    [L.rBoss * 0.68, L.bossH * 0.48],
    [L.rBoss * 0.62, L.bossH * 0.56],
    [0, L.bossH * 0.56]
  ];
  const pivotPinGeo = makeLatheProfile(pinProfile, 16);
  const pivotPin = markNamedPart(makeMesh('pliers_pivot_pin', pivotPinGeo, matDarkSteel));
  pivotPin.position.set(0, L.centerY, L.pivotZ);
  animGroup.add(pivotPin);
  pivotPinGeo.dispose();

  const washerGeo = makeLatheProfile([
    [0, -0.005 * S], [L.rBoss * 0.82, -0.005 * S], [L.rBoss * 0.82, 0.005 * S], [0, 0.005 * S]
  ], 16);
  const capGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [
      [0.022 * S, 0], [0.011 * S, 0.019 * S], [-0.011 * S, 0.019 * S],
      [-0.022 * S, 0], [-0.011 * S, -0.019 * S], [0.011 * S, -0.019 * S]
    ],
    0.012 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.003 * S, bevelSegments: 1 }
  ));
  for (const sy of [-1, 1]) {
    const washer = makeMesh(`pliers_pivot_washer_${sy > 0 ? 'top' : 'bot'}`, washerGeo, matBrass);
    washer.position.set(0, L.centerY + sy * (L.bossH * 0.46), L.pivotZ);
    animGroup.add(washer);

    const cap = makeMesh(`pliers_pivot_cap_${sy > 0 ? 'top' : 'bot'}`, capGeo, matBrass);
    cap.rotation.x = Math.PI * 0.5;
    cap.position.set(0, L.centerY + sy * (L.bossH * 0.57), L.pivotZ);
    animGroup.add(cap);
  }
  washerGeo.dispose();
  capGeo.dispose();

  const matRulerDecal = makeCanvasDecal('mat_pliers_ruler_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B3038';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);
    ctx2d.fillStyle = '#E8EEF5';
    for (let i = 0; i <= 16; i++) {
      const x = 20 + i * ((w - 40) / 16);
      const tickH = i % 4 === 0 ? 28 : (i % 2 === 0 ? 18 : 11);
      ctx2d.fillRect(x - 1.5, 8, 3, tickH);
    }
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.fillText('MULTI-PRO 18', w * 0.5, h * 0.68, w - 36);
  }, { width: 256, height: 96, roughness: 0.36, metalness: 0.25 });

  const matSpecDecal = makeCanvasDecal('mat_pliers_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#262C34';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#B8C4D0';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#E8EEF5';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CR-V FORGED', w * 0.5, h * 0.36, w - 32);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('LOCK SYSTEM', w * 0.5, h * 0.70, w - 32);
  }, { width: 256, height: 96, roughness: 0.36, metalness: 0.25 });

  const boltGeo = makeLatheProfile([
    [0, -0.006 * S], [0.015 * S, -0.006 * S], [0.016 * S, 0.004 * S], [0.011 * S, 0.007 * S], [0, 0.007 * S]
  ], 10);
  const studGeo = makeLatheProfile([
    [0, -0.006 * S], [0.014 * S, -0.006 * S], [0.014 * S, 0.008 * S], [0.010 * S, 0.011 * S], [0, 0.011 * S]
  ], 10);

  const buildHalfAssembly = (sideTag, sgn, lapSign, spreadSign) => {
    const pivotName = `jaw_${sideTag}_pivot`;
    const jawPivot = markNamedPart(mountPivotAtLocal(pivotName, animGroup, [0, L.centerY, L.pivotZ], {
      role: 'pliers_jaw_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: spreadSign > 0 ? [0, 32] : [-32, 0] },
      defaultOpenRatio: openAmount
    }));
    const jawOffset = makeOffsetGroup(jawPivot, `jaw_${sideTag}_offset`, { rot: [0, spreadSign * L.jawSpreadRad, 0] });

    const jawPts = [
      [sgn * 0.004 * S, 0.020 * S],
      [sgn * 0.008 * S, L.jawLen],
      [sgn * 0.026 * S, L.jawLen - 0.014 * S],
      [sgn * 0.062 * S, 0.090 * S],
      [sgn * 0.068 * S, 0.022 * S],
      [sgn * 0.050 * S, -0.044 * S],
      [-sgn * 0.046 * S, -0.054 * S],
      [-sgn * 0.062 * S, -0.010 * S],
      [-sgn * 0.028 * S, 0.028 * S]
    ];
    if (sgn < 0) jawPts.reverse();
    const jawGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      jawPts, L.jawThick, 0.006 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 2 }
    ));
    const jawMesh = markNamedPart(makeMesh(`pliers_jaw_${sideTag}`, jawGeo, matSteel));
    jawMesh.rotation.x = Math.PI * 0.5;
    jawMesh.position.set(0, lapSign * (L.jawThick * 0.5 + 0.003 * S), 0);
    jawOffset.add(jawMesh);
    jawGeo.dispose();

    const cutterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, L.jawThick * 0.86, 0.054 * S, 0.004 * S, 1, 2.8));
    const cutter = makeMesh(`pliers_cutter_${sideTag}`, cutterGeo, matDarkSteel);
    cutter.position.set(sgn * 0.015 * S, lapSign * (L.jawThick * 0.5 + 0.003 * S), 0.068 * S);
    jawOffset.add(cutter);
    cutterGeo.dispose();

    const gripTeethGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, L.jawThick * 0.82, 0.082 * S, 0.003 * S, 1, 2.6));
    const gripTeeth = makeMesh(`pliers_serration_${sideTag}`, gripTeethGeo, matDarkSteel);
    gripTeeth.position.set(sgn * 0.011 * S, lapSign * (L.jawThick * 0.5 + 0.003 * S), 0.165 * S);
    jawOffset.add(gripTeeth);
    gripTeethGeo.dispose();

    const handleSide = -sgn;
    const tangX = handleSide * L.tangOffsetX;
    const tangBridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, L.handleH * 0.72, 0.095 * S, 0.010 * S, 2, 2.4));
    const tangBridge = makeMesh(`pliers_tang_${sideTag}`, tangBridgeGeo, matDarkSteel);
    tangBridge.position.set(tangX * 0.78, 0, -0.055 * S);
    jawOffset.add(tangBridge);
    tangBridgeGeo.dispose();

    const handleZ = -0.075 * S - L.handleLen * 0.5;
    const handleGeo = makeRecessedPanel(
      L.handleW, L.handleH, L.handleLen,
      0.016 * S, 0.026 * S, 0.010 * S,
      { upAxis: handleSide > 0 ? '+x' : '-x' }
    );
    const handleMesh = markNamedPart(makeMesh(`pliers_handle_${sideTag}`, handleGeo, matScale));
    handleMesh.position.set(tangX, 0, handleZ);
    jawOffset.add(handleMesh);
    handleGeo.dispose();

    const gripPadGeo = makeRoundedBox(L.handleW * 0.66, 0.016 * S, L.handleLen * 0.68, 0.006 * S, 2, 2.3);
    for (const sy of [-1, 1]) {
      const pad = makeMesh(`pliers_grip_${sideTag}_${sy > 0 ? 'top' : 'bot'}`, gripPadGeo, matGrip);
      pad.position.set(tangX, sy * (L.handleH * 0.5 + 0.004 * S), handleZ - 0.018 * S);
      jawOffset.add(pad);
    }
    gripPadGeo.dispose();

    const tailCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.handleW * 0.94, L.handleH * 0.94, 0.044 * S, 0.012 * S, 2, 2.4));
    const tailCap = makeMesh(`pliers_tail_cap_${sideTag}`, tailCapGeo, matSteel);
    tailCap.position.set(tangX, 0, handleZ - L.handleLen * 0.5 - 0.008 * S);
    jawOffset.add(tailCap);
    tailCapGeo.dispose();

    for (const [bIdx, bz] of [[1, -0.095 * S], [2, handleZ - L.handleLen * 0.44]]) {
      for (const sy of [-1, 1]) {
        const bolt = makeMesh(`pliers_bolt_${sideTag}_${bIdx}_${sy > 0 ? 'top' : 'bot'}`, boltGeo, matBrass);
        bolt.position.set(tangX, sy * (L.handleH * 0.5 + 0.004 * S), bz);
        if (sy < 0) bolt.rotation.x = Math.PI;
        jawOffset.add(bolt);
      }
    }

    const lockStud = makeMesh(`pliers_lock_stud_${sideTag}`, studGeo, matBrass);
    lockStud.position.set(tangX - handleSide * (L.handleW * 0.30), L.handleH * 0.5 + 0.005 * S, handleZ + L.handleLen * 0.32);
    jawOffset.add(lockStud);

    mountSurfaceDecal(
      `pliers_handle_decal_${sideTag}`,
      handleMesh,
      sideTag === 'l' ? matRulerDecal : matSpecDecal,
      [L.handleW * 0.58, L.handleLen * 0.46],
      {
        face: '+y',
        offsetUV: [0, 0.012 * S],
        surfaceOffset: 0.014 * S,
        rollDeg: 90,
        parent: jawOffset
      }
    );

    return { jawPivot, jawOffset, handleMesh, tangX, handleZ, handleSide };
  };

  const leftHalf = buildHalfAssembly('l', 1, 1, 1);
  const rightHalf = buildHalfAssembly('r', -1, -1, -1);

  boltGeo.dispose();
  studGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal(
    'lever_pivot',
    rightHalf.jawOffset,
    [rightHalf.tangX + rightHalf.handleSide * (L.handleW * 0.16), 0, rightHalf.handleZ - L.handleLen * 0.42],
    {
      role: 'tool_blade_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [-145, 0] },
      defaultOpenRatio: openAmount
    }
  ));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_open_offset', { rot: [0, -L.bladeOpenRad, 0] });

  if (L.hasSideBlades) {
    const bladePts = [
      [0, -0.020 * S],
      [0.032 * S, -0.018 * S],
      [0.036 * S, 0.045 * S],
      [0.030 * S, 0.240 * S],
      [0.010 * S, 0.325 * S],
      [-0.004 * S, 0.305 * S],
      [-0.006 * S, 0.020 * S]
    ];
    const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      bladePts, 0.012 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }
    ));
    const knifeMesh = markNamedPart(makeMesh('pliers_knife_blade', bladeGeo, matSteel));
    knifeMesh.rotation.x = Math.PI * 0.5;
    knifeMesh.position.set(0, 0.014 * S, 0);
    leverOffset.add(knifeMesh);
    bladeGeo.dispose();

    const thumbPin = makeMesh('pliers_blade_thumbstud', new THREE.CylinderGeometry(0.008 * S, 0.008 * S, 0.024 * S, 8), matBrass);
    thumbPin.position.set(0.018 * S, 0.016 * S, 0.088 * S);
    leverOffset.add(thumbPin);

    const driverGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, 0.011 * S, 0.195 * S, 0.003 * S, 1, 2.8));
    const driverMesh = markNamedPart(makeMesh('pliers_flathead_driver', driverGeo, matDarkSteel));
    driverMesh.rotation.y = -0.34;
    driverMesh.position.set(-0.022 * S, -0.014 * S, 0.085 * S);
    leverOffset.add(driverMesh);
    driverGeo.dispose();

    const sawPivot = markNamedPart(mountPivotAtLocal(
      'saw_blade_pivot',
      leftHalf.jawOffset,
      [leftHalf.tangX + leftHalf.handleSide * (L.handleW * 0.16), 0, leftHalf.handleZ - L.handleLen * 0.42],
      {
        role: 'tool_saw_hinge',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [0, 145] },
        defaultOpenRatio: openAmount
      }
    ));
    const sawOffset = makeOffsetGroup(sawPivot, 'saw_open_offset', { rot: [0, L.sawOpenRad, 0] });

    const sawPts = [
      [0.006 * S, -0.020 * S],
      [-0.028 * S, -0.018 * S],
      [-0.030 * S, 0.050 * S],
      [-0.018 * S, 0.072 * S],
      [-0.032 * S, 0.095 * S],
      [-0.018 * S, 0.118 * S],
      [-0.032 * S, 0.141 * S],
      [-0.018 * S, 0.164 * S],
      [-0.032 * S, 0.187 * S],
      [-0.018 * S, 0.210 * S],
      [-0.030 * S, 0.236 * S],
      [-0.012 * S, 0.285 * S],
      [0.006 * S, 0.270 * S]
    ];
    sawPts.reverse();
    const sawGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      sawPts, 0.011 * S, 0.0025 * S, { axis: 'z', cornerRadius: 0.002 * S, bevelSegments: 1 }
    ));
    const sawMesh = markNamedPart(makeMesh('pliers_camp_saw', sawGeo, matSteel));
    sawMesh.rotation.x = Math.PI * 0.5;
    sawMesh.position.set(0, 0.012 * S, 0);
    sawOffset.add(sawMesh);
    sawGeo.dispose();

    const fileGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.010 * S, 0.175 * S, 0.003 * S, 1, 2.8));
    const fileMesh = markNamedPart(makeMesh('pliers_file_bit', fileGeo, matDarkSteel));
    fileMesh.rotation.y = 0.36;
    fileMesh.position.set(0.020 * S, -0.014 * S, 0.075 * S);
    sawOffset.add(fileMesh);
    fileGeo.dispose();
  }

  if (L.hasBeltClip) {
    const clipX = leftHalf.tangX - L.handleW * 0.5 - 0.006 * S;
    const clipPts = [
      [clipX + 0.014 * S, 0.010 * S, leftHalf.handleZ - L.handleLen * 0.34],
      [clipX - 0.014 * S, 0.010 * S, leftHalf.handleZ - L.handleLen * 0.30],
      [clipX - 0.016 * S, 0.010 * S, leftHalf.handleZ + L.handleLen * 0.12],
      [clipX - 0.006 * S, 0.010 * S, leftHalf.handleZ + L.handleLen * 0.22],
      [clipX - 0.020 * S, 0.010 * S, leftHalf.handleZ + L.handleLen * 0.28]
    ];
    const clipGeo = makeTaperedTube(clipPts, 0.012 * S, 14, 8, {
      profile: 'strap', aspect: 2.2, normalHint: [0, 1, 0], capEnds: true
    });
    const clipMesh = markNamedPart(makeMesh('pliers_belt_clip', clipGeo, matDarkSteel));
    leftHalf.jawOffset.add(clipMesh);
    clipGeo.dispose();

    const lanyardRing = markNamedPart(makeMesh(
      'pliers_lanyard_ring',
      new THREE.TorusGeometry(0.026 * S, 0.0065 * S, 8, 16),
      matBrass
    ));
    lanyardRing.rotation.x = Math.PI * 0.5;
    lanyardRing.position.set(rightHalf.tangX, 0, rightHalf.handleZ - L.handleLen * 0.5 - 0.036 * S);
    rightHalf.jawOffset.add(lanyardRing);

    const vialHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.018 * S, 0.072 * S, 0.005 * S, 1, 2.6));
    const vialHousing = makeMesh('pliers_tritium_bezel', vialHousingGeo, matDarkSteel);
    vialHousing.position.set(rightHalf.tangX, L.handleH * 0.5 + 0.008 * S, rightHalf.handleZ - L.handleLen * 0.26);
    rightHalf.jawOffset.add(vialHousing);
    vialHousingGeo.dispose();

    const vialGeo = makeRoundedBox(0.012 * S, 0.012 * S, 0.052 * S, 0.004 * S, 1, 2.2);
    const vialMesh = markNamedPart(makeMesh('pliers_tritium_vial', vialGeo, matGlow, false));
    vialMesh.position.set(rightHalf.tangX, L.handleH * 0.5 + 0.014 * S, rightHalf.handleZ - L.handleLen * 0.26);
    rightHalf.jawOffset.add(vialMesh);
    vialGeo.dispose();

    const ledLens = makeMesh('pliers_led_worklight', new THREE.SphereGeometry(0.013 * S, 10, 8), matGlow, false);
    ledLens.scale.set(1.0, 0.65, 1.0);
    ledLens.position.set(0, L.centerY + L.bossH * 0.60, L.pivotZ);
    animGroup.add(ledLens);
  } else {
    const dotGlow = makeMesh('pliers_pivot_indicator', new THREE.SphereGeometry(0.010 * S, 8, 6), matGlow, false);
    dotGlow.scale.set(1.0, 0.6, 1.0);
    dotGlow.position.set(0, L.centerY + L.bossH * 0.60, L.pivotZ);
    animGroup.add(dotGlow);
  }

  addSocket('interior_socket', animGroup, [0, L.centerY, L.pivotZ + 0.13 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.bossTopY, L.pivotZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', rightHalf.jawOffset, [rightHalf.tangX, 0, rightHalf.handleZ - L.handleLen * 0.5 - 0.048 * S], [0, Math.PI, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_pliers_body',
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