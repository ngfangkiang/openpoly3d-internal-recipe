// Asset: zero_g_handrail | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Wall-mounted orbital crew translation handrail with knurled grip, EVA tether rings, and hinged quick-release latch.

export const meta = {
  id: 'zero_g_handrail',
  name: 'Zero-G Crew Handrail',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.55,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_wall', 'grab_traversal', 'tether_anchor', 'customizable_colorway'],
  sceneTags: ['scifi', 'space', 'handrail', 'zero_g', 'eva', 'trigger', 'industrial'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Center top of the zero-g grab bar for clip-on tools or worklights',
    interior_socket: 'Quick-release tether latch anchor moving with the safety lever',
    slot_1: 'Left bulkhead D-ring for EVA tethers or small hanging gear',
    slot_2: 'Right bulkhead D-ring for EVA tethers or small hanging gear'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'iss_cobalt',
      options: ['iss_cobalt', 'eva_gold', 'airlock_crimson']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    railWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.78,
      min: 0.52,
      max: 1.12,
      step: 0.06
    },
    hasTetherRings: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    latchOpen: {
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
      label: 'ISS Cobalt Handrail',
      values: { colorway: 'iss_cobalt', accentColor: '', railWidth: 0.78, hasTetherRings: true, latchOpen: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Hatch Grab Bar',
      values: { colorway: 'eva_gold', accentColor: '', railWidth: 0.52, hasTetherRings: false, latchOpen: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Airlock Wide Translation Rail',
      values: { colorway: 'airlock_crimson', accentColor: '', railWidth: 1.12, hasTetherRings: true, latchOpen: 0.7, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Guidance Handrail',
      values: { colorway: 'iss_cobalt', accentColor: '#00E5FF', railWidth: 0.84, hasTetherRings: true, latchOpen: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Long EVA Utility Rail',
      values: { colorway: 'eva_gold', accentColor: '#FF9E2C', railWidth: 1.00, hasTetherRings: false, latchOpen: 0.3, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'eva_tether_hook',
    'airlock_status_panel',
    'orbital_cargo_rack',
    'space_station_hatch'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['iss_cobalt', 'eva_gold', 'airlock_crimson'], 'iss_cobalt');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const railWidth = clamp(options.railWidth, 0.52, 1.12, 0.78);
  const hasTetherRings = options.hasTetherRings !== undefined ? Boolean(options.hasTetherRings) : true;
  const latchOpen = clamp(options.latchOpen, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, railWidth, hasTetherRings, latchOpen, nightMode, scale: scaleVal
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
    iss_cobalt:      { plate: '#D4DCE6', rail: '#2A75D3', grip: '#2B313B', metal: '#B8C4D0', trim: '#3D4652', latch: '#E85D2A', led: '#00E5FF' },
    eva_gold:        { plate: '#CED6DE', rail: '#E0AC2B', grip: '#292E36', metal: '#A8B5C4', trim: '#38404B', latch: '#D94336', led: '#3FB950' },
    airlock_crimson: { plate: '#525B66', rail: '#C93B4B', grip: '#252A32', metal: '#C0CCD8', trim: '#333A44', latch: '#F0B429', led: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.iss_cobalt;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const plateW = railWidth * S;
  const plateH = 0.168 * S;
  const plateD = 0.032 * S;
  const gasketD = 0.014 * S;
  const plateFrontZ = 0.010 * S + plateD;
  const bracketX = plateW * 0.38;
  const railZ = plateFrontZ + 0.118 * S;
  const rRail = 0.019 * S;
  const rGrip = 0.0235 * S;
  const gripHalfW = Math.max(0.08 * S, bracketX - 0.075 * S);
  const bayW = Math.max(0.18 * S, bracketX * 1.24);
  const bayH = plateH * 0.64;
  const bayD = 0.024 * S;
  const bayRecess = 0.010 * S;
  const leverX = bracketX;
  const leverY = 0.042 * S;
  const leverZ = plateFrontZ + 0.062 * S;
  const rRing = 0.022 * S;
  const smooth = roleProfile.smoothness || 2.45;

  const L = strictLayout({
    S, plateW, plateH, plateD, gasketD, plateFrontZ,
    bracketX, railZ, rRail, rGrip, gripHalfW,
    bayW, bayH, bayD, bayRecess,
    leverX, leverY, leverZ, rRing, smooth
  });

  const matPlate = makeMat('mat_rail_plate', 'primary_surface', {
    color: pal.plate, roughness: 0.62, metalness: 0.10,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matRail = makeMat('mat_rail_anodized', 'cloth_accent', {
    color: pal.rail, roughness: 0.36, metalness: 0.38, hdrMetalness: 0.72
  });
  const matGrip = makeMat('mat_rail_grip', 'secondary_trim', {
    color: pal.grip, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'knurled_grip'
  });
  const matMetal = makeMat('mat_rail_hardware', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matTrim = makeMat('mat_rail_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.42, metalness: 0.44, hdrMetalness: 0.76
  });
  const matLatch = makeMat('mat_rail_latch', 'cloth_accent', {
    color: pal.latch, roughness: 0.34, metalness: 0.30, hdrMetalness: 0.62
  });
  const matLed = makeMat('mat_rail_led', 'emissive_core', {
    color: ledHex, roughness: 0.12, metalness: 0.14,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.24,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.24,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matGlass = makeMat('mat_rail_lens', 'glass_clear', {
    color: '#AEE4FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.iss_cobalt;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_rail_plate) matByName.mat_rail_plate.color.set(p.plate);
    if (matByName.mat_rail_anodized) matByName.mat_rail_anodized.color.set(p.rail);
    if (matByName.mat_rail_grip) matByName.mat_rail_grip.color.set(p.grip);
    if (matByName.mat_rail_hardware) matByName.mat_rail_hardware.color.set(p.metal);
    if (matByName.mat_rail_trim) matByName.mat_rail_trim.color.set(p.trim);
    if (matByName.mat_rail_latch) matByName.mat_rail_latch.color.set(p.latch);
    if (matByName.mat_rail_led) {
      matByName.mat_rail_led.color.set(lHex);
      setDayEmissive(matByName.mat_rail_led, lHex, 0.24);
      setNightEmissive(matByName.mat_rail_led, lHex, 1.45);
    }
  });

  // Bulkhead isolator gasket flush at z = 0
  const gasketGeo = makeRoundedBox(L.plateW + 0.018 * S, L.plateH + 0.018 * S, L.gasketD, 0.014 * S, 2, L.smooth);
  const gasketMesh = markNamedPart(makeMesh('rail_bulkhead_gasket', gasketGeo, matGrip));
  gasketMesh.position.set(0, 0, L.gasketD * 0.5);
  animGroup.add(gasketMesh);
  gasketGeo.dispose();

  // Main bulkhead mounting plate embedded into gasket
  const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plateW, L.plateH, L.plateD, 0.012 * S, 2, L.smooth));
  const plateMesh = markNamedPart(makeMesh('rail_backplate', plateGeo, matPlate));
  plateMesh.position.set(0, 0, 0.010 * S + L.plateD * 0.5);
  animGroup.add(plateMesh);
  plateGeo.dispose();

  // Recessed central telemetry & stencil bay
  const bayGeo = makeRecessedPanel(L.bayW, L.bayH, L.bayD, 0.015 * S, L.bayRecess, 0.005 * S, { upAxis: '+z' });
  const bayMesh = markNamedPart(makeMesh('rail_recess_bay', bayGeo, matTrim));
  bayMesh.position.set(0, 0, L.plateFrontZ + 0.004 * S);
  animGroup.add(bayMesh);
  bayGeo.dispose();

  // High-resolution orbital safety stencil decal inside recess
  const matStencil = makeCanvasDecal('mat_rail_stencil', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252B33';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#E6B422';
    for (let i = -h; i < w + h; i += 32) {
      ctx2d.beginPath();
      ctx2d.moveTo(i, 0);
      ctx2d.lineTo(i + 16, 0);
      ctx2d.lineTo(i + 4, 20);
      ctx2d.lineTo(i - 12, 20);
      ctx2d.closePath();
      ctx2d.fill();
      ctx2d.beginPath();
      ctx2d.moveTo(i, h - 20);
      ctx2d.lineTo(i + 16, h - 20);
      ctx2d.lineTo(i + 4, h);
      ctx2d.lineTo(i - 12, h);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.strokeStyle = '#5B6778';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(10, 24, w - 20, h - 48);
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('0G-HR04 // EVA GRAB', w * 0.5, h * 0.44, w - 40);
    ctx2d.fillStyle = '#A8B8CC';
    ctx2d.font = 'bold 18px monospace';
    ctx2d.fillText('MAX LOAD 2200N', w * 0.5, h * 0.68, w - 40);
  }, { width: 512, height: 128, roughness: 0.42, metalness: 0.10, transparent: false });

  mountSurfaceDecal('rail_stencil_decal', bayMesh, matStencil, [L.bayW - 0.036 * S, L.bayH - 0.034 * S], {
    face: '+z',
    insideRecess: true,
    recessDepth: L.bayRecess,
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Top-mounted status indicator beacon housing + localized LED + protective lens
  const beaconW = 0.14 * S;
  const beaconH = 0.028 * S;
  const beaconD = 0.036 * S;
  const beaconGeo = bakeConvexEdgeHighlight(makeRoundedBox(beaconW, beaconH, beaconD, 0.006 * S, 2, 2.6));
  const beaconMesh = markNamedPart(makeMesh('rail_status_housing', beaconGeo, matTrim));
  beaconMesh.position.set(0, L.plateH * 0.5 + beaconH * 0.35, L.plateFrontZ - 0.004 * S);
  animGroup.add(beaconMesh);
  beaconGeo.dispose();

  const ledGeo = makeRoundedBox(beaconW * 0.72, beaconH * 0.38, 0.008 * S, 0.002 * S, 1, 2.2);
  const ledMesh = markNamedPart(makeMesh('rail_status_led', ledGeo, matLed, false));
  ledMesh.position.set(0, L.plateH * 0.5 + beaconH * 0.35, L.plateFrontZ + beaconD * 0.5 - 0.005 * S);
  animGroup.add(ledMesh);
  ledGeo.dispose();

  const lensGeo = makeRoundedBox(beaconW * 0.80, beaconH * 0.54, 0.006 * S, 0.002 * S, 1, 2.2);
  const lensMesh = makeMesh('rail_status_lens', lensGeo, matGlass, false);
  lensMesh.position.set(0, L.plateH * 0.5 + beaconH * 0.35, L.plateFrontZ + beaconD * 0.5 + 0.002 * S);
  animGroup.add(lensMesh);
  lensGeo.dispose();

  // Twin sculpted standoff brackets + flanged collars
  const bracketProfile = [
    [L.plateFrontZ - 0.012 * S, -0.056 * S],
    [L.plateFrontZ + 0.016 * S, -0.056 * S],
    [L.railZ - 0.008 * S, -0.026 * S],
    [L.railZ + 0.014 * S, -0.020 * S],
    [L.railZ + 0.014 * S,  0.020 * S],
    [L.railZ - 0.008 * S,  0.026 * S],
    [L.plateFrontZ + 0.016 * S,  0.056 * S],
    [L.plateFrontZ - 0.012 * S,  0.056 * S]
  ];
  const bracketGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bracketProfile, 0.036 * S, 0.005 * S, {
    axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2
  }));

  const flangeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.132 * S, 0.018 * S, 0.006 * S, 2, 2.6));
  const collarGeo = makeLatheProfile([
    [0, -0.016 * S],
    [L.rRail + 0.009 * S, -0.016 * S],
    [L.rRail + 0.011 * S, -0.010 * S],
    [L.rRail + 0.011 * S,  0.010 * S],
    [L.rRail + 0.009 * S,  0.016 * S],
    [0,  0.016 * S]
  ], 16);
  const boltGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.CylinderGeometry(0.009 * S, 0.009 * S, 0.012 * S, 6)));
  const conduitGeo = makeLatheProfile([
    [0, 0],
    [0.016 * S, 0],
    [0.016 * S, 0.012 * S],
    [0.012 * S, 0.018 * S],
    [0, 0.018 * S]
  ], 10);

  for (const sx of [-1, 1]) {
    const side = sx > 0 ? 'l' : 'r';
    const bx = sx * L.bracketX;

    const flange = markNamedPart(makeMesh(`rail_flange_${side}`, flangeGeo, matTrim));
    flange.position.set(bx, 0, L.plateFrontZ + 0.005 * S);
    animGroup.add(flange);

    const bracket = markNamedPart(makeMesh(`rail_bracket_${side}`, bracketGeo, matMetal));
    bracket.position.set(bx, 0, 0);
    animGroup.add(bracket);

    const collar = makeMesh(`rail_collar_${side}`, collarGeo, matTrim);
    collar.rotation.x = Math.PI * 0.5;
    collar.position.set(bx, 0, L.railZ - 0.022 * S);
    animGroup.add(collar);

    // Side conduit pass-through grommets for back_34 / top_down detail
    const conduit = makeMesh(`rail_conduit_${side}`, conduitGeo, matTrim);
    conduit.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    conduit.position.set(sx * (L.plateW * 0.5 - 0.004 * S), 0, 0.010 * S + L.plateD * 0.5);
    animGroup.add(conduit);

    for (const sy of [-1, 1]) {
      const cornerBolt = makeMesh(`rail_plate_bolt_${side}_${sy > 0 ? 't' : 'b'}`, boltGeo, matMetal);
      cornerBolt.rotation.x = Math.PI * 0.5;
      cornerBolt.position.set(sx * (L.plateW * 0.5 - 0.024 * S), sy * (L.plateH * 0.5 - 0.024 * S), L.plateFrontZ + 0.003 * S);
      animGroup.add(cornerBolt);

      const flangeBolt = makeMesh(`rail_flange_bolt_${side}_${sy > 0 ? 't' : 'b'}`, boltGeo, matMetal);
      flangeBolt.rotation.x = Math.PI * 0.5;
      flangeBolt.position.set(bx, sy * 0.048 * S, L.plateFrontZ + 0.014 * S);
      animGroup.add(flangeBolt);
    }
  }
  bracketGeo.dispose();
  flangeGeo.dispose();
  collarGeo.dispose();
  boltGeo.dispose();
  conduitGeo.dispose();

  // Continuous bent zero-g anodized grab bar spanning both standoff brackets
  const railPts = [
    [-L.bracketX, 0, L.railZ - 0.036 * S],
    [-L.bracketX, 0, L.railZ - 0.010 * S],
    [-L.bracketX + 0.024 * S, 0, L.railZ],
    [0, 0, L.railZ],
    [ L.bracketX - 0.024 * S, 0, L.railZ],
    [ L.bracketX, 0, L.railZ - 0.010 * S],
    [ L.bracketX, 0, L.railZ - 0.036 * S]
  ];
  const railGeo = makeTaperedTube(railPts, L.rRail, 32, 16, { capEnds: true });
  const railMesh = markNamedPart(makeMesh('handrail_bar', railGeo, matRail));
  animGroup.add(railMesh);
  railGeo.dispose();

  // Central knurled rubber grip sleeve + anodized lock rings
  const gripGeo = makeTaperedTube(
    [[-L.gripHalfW, 0, L.railZ], [L.gripHalfW, 0, L.railZ]],
    L.rGrip, 16, 16, { capEnds: true }
  );
  const gripMesh = markNamedPart(makeMesh('handrail_grip_sleeve', gripGeo, matGrip));
  animGroup.add(gripMesh);
  gripGeo.dispose();

  const gripRingGeo = makeLatheProfile([
    [0, -0.008 * S],
    [L.rGrip + 0.004 * S, -0.008 * S],
    [L.rGrip + 0.005 * S, 0],
    [L.rGrip + 0.004 * S,  0.008 * S],
    [0,  0.008 * S]
  ], 16);
  for (const sx of [-1, 1]) {
    const ring = makeMesh(`handrail_grip_ring_${sx > 0 ? 'l' : 'r'}`, gripRingGeo, matMetal);
    ring.rotation.z = -Math.PI * 0.5;
    ring.position.set(sx * (L.gripHalfW + 0.005 * S), 0, L.railZ);
    animGroup.add(ring);
  }
  gripRingGeo.dispose();

  // Optional EVA tether D-rings & clevis lugs (structure knob)
  if (hasTetherRings) {
    const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.034 * S, 0.028 * S, 0.004 * S, 1, 2.6));
    const ringGeo = new THREE.TorusGeometry(L.rRing, 0.0055 * S, 8, 16);
    const clipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.016 * S, 0.018 * S, 0.003 * S, 1, 2.4));

    for (const sx of [-1, 1]) {
      const side = sx > 0 ? 'l' : 'r';
      const bx = sx * L.bracketX;

      const lug = markNamedPart(makeMesh(`tether_lug_${side}`, lugGeo, matTrim));
      lug.position.set(bx, -0.044 * S, L.plateFrontZ + 0.046 * S);
      animGroup.add(lug);

      const dRing = markNamedPart(makeMesh(`tether_ring_${side}`, ringGeo, matMetal));
      dRing.position.set(bx, -0.068 * S, L.plateFrontZ + 0.046 * S);
      animGroup.add(dRing);

      const clip = makeMesh(`tether_bungee_clip_${side}`, clipGeo, matLatch);
      clip.position.set(bx, -0.056 * S, L.plateFrontZ + 0.056 * S);
      animGroup.add(clip);
    }
    lugGeo.dispose();
    ringGeo.dispose();
    clipGeo.dispose();
  }

  // Hinged quick-release EVA tether safety latch (hinge_mechanism contract)
  const leverHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.026 * S, 0.044 * S, 0.005 * S, 2, 2.6));
  const leverHousing = markNamedPart(makeMesh('lever_housing', leverHousingGeo, matTrim));
  leverHousing.position.set(L.leverX, L.leverY - 0.008 * S, L.leverZ);
  animGroup.add(leverHousing);
  leverHousingGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.leverX, L.leverY, L.leverZ], {
    role: 'lever_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-65, 0] },
    defaultOpenRatio: latchOpen
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_open_offset', { rot: [-latchOpen * 1.05, 0, 0] });

  const pinGeo = new THREE.CylinderGeometry(0.007 * S, 0.007 * S, 0.052 * S, 10);
  const leverPin = makeMesh('lever_hinge_pin', pinGeo, matMetal);
  leverPin.rotation.z = Math.PI * 0.5;
  leverOffset.add(leverPin);
  pinGeo.dispose();

  const leverArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.016 * S, 0.066 * S, 0.004 * S, 2, 2.5));
  const leverArm = markNamedPart(makeMesh('lever_arm', leverArmGeo, matLatch));
  leverArm.position.set(0, 0.006 * S, 0.026 * S);
  leverOffset.add(leverArm);
  leverArmGeo.dispose();

  const leverTabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.022 * S, 0.020 * S, 0.005 * S, 2, 2.4));
  const leverTab = markNamedPart(makeMesh('lever_thumb_tab', leverTabGeo, matGrip));
  leverTab.position.set(0, 0.012 * S, 0.058 * S);
  leverOffset.add(leverTab);
  leverTabGeo.dispose();

  // Strongly-bound sockets
  addSocket('top_stack', animGroup, [0, L.rGrip + 0.004 * S, L.railZ], [0, 0, 0], {
    accepts: ['prop_small', 'tool', 'vfx_status']
  });
  addSocket('interior_socket', leverOffset, [0, 0.016 * S, 0.042 * S], [0, 0, 0], {
    accepts: ['pickup', 'tool', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [L.bracketX, -0.072 * S, L.plateFrontZ + 0.046 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'tool']
  });
  addSocket('slot_2', animGroup, [-L.bracketX, -0.072 * S, L.plateFrontZ + 0.046 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'tool']
  });

  // Analytical colliders
  addAutoCollider([gasketMesh, plateMesh, bayMesh, beaconMesh], {
    name: 'col_handrail_plate',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([railMesh, gripMesh], {
    name: 'col_handrail_bar',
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
    alignMode: 'wall-back',
    rigMetrics: {}
  });
}