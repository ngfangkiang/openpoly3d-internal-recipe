// Asset: cable_protector_ramp | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Heavy-duty modular cable protector ramp with hinged safety lid, multi-channel tray, T-bone couplers, and night LED markers.

export const meta = {
  id: 'cable_protector_ramp',
  name: 'Heavy-Duty Cable Protector Ramp',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'cable_routing', 'traffic_safety', 'customizable_colorway'],
  sceneTags: ['cable', 'ramp', 'safety', 'hazard', 'industrial', 'stage', 'construction', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center cable channel bay inside the ramp for routing power cables or hoses',
    top_stack: 'Top center of the hinged safety lid for small warning cones or props',
    slot_1: 'Left T-bone interlocking connector socket for chaining adjacent cable ramps',
    slot_2: 'Right T-bone interlocking connector socket for chaining adjacent cable ramps'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'hazard_yellow',
      options: ['hazard_yellow', 'hi_vis_orange', 'stealth_stage']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    rampLength: {
      type: 'number',
      group: 'proportion',
      default: 1.00,
      min: 0.80,
      max: 1.30,
      step: 0.05
    },
    channelCount: {
      type: 'select',
      group: 'structure',
      default: '3_channel',
      options: ['2_channel', '3_channel', '5_channel']
    },
    hasPowerCables: {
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
    }
  },
  presets: {
    default_hero: {
      label: '3-Channel Hazard Yellow',
      values: { colorway: 'hazard_yellow', accentColor: '', rampLength: 1.00, channelCount: '3_channel', hasPowerCables: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact 2-Channel Stage',
      values: { colorway: 'stealth_stage', accentColor: '', rampLength: 0.80, channelCount: '2_channel', hasPowerCables: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Wide 5-Channel Open Bay',
      values: { colorway: 'hi_vis_orange', accentColor: '', rampLength: 1.30, channelCount: '5_channel', hasPowerCables: true, openAmount: 0.55, nightMode: false }
    },
    night_or_state: {
      label: 'Night LED Site Ramp',
      values: { colorway: 'hazard_yellow', accentColor: '#FF9E2C', rampLength: 1.05, channelCount: '3_channel', hasPowerCables: true, openAmount: 0.35, nightMode: true }
    },
    alt_silhouette: {
      label: 'Empty 5-Channel Hi-Vis',
      values: { colorway: 'hi_vis_orange', accentColor: '#00E5FF', rampLength: 1.15, channelCount: '5_channel', hasPowerCables: false, openAmount: 0.20, nightMode: false }
    }
  },
  relatedAssets: [
    'traffic_safety_cone',
    'retractable_belt_stanchion',
    'portable_site_floodlight',
    'industrial_cable_reel'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['hazard_yellow', 'hi_vis_orange', 'stealth_stage'], 'hazard_yellow');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const rampLength = clamp(options.rampLength, 0.80, 1.30, 1.00);
  const channelCount = pick(options.channelCount, ['2_channel', '3_channel', '5_channel'], '3_channel');
  const hasPowerCables = options.hasPowerCables !== undefined ? Boolean(options.hasPowerCables) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, rampLength, channelCount, hasPowerCables, openAmount, nightMode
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
    hazard_yellow: { rubber: '#262A30', lid: '#F2C230', hardware: '#9AA6B2', darkIron: '#3A414A', led: '#FF9E2C', cableA: '#C93B4B', cableB: '#2F6FD6' },
    hi_vis_orange: { rubber: '#2B2E34', lid: '#E86A24', hardware: '#B0BCC8', darkIron: '#3D444E', led: '#00E5FF', cableA: '#F2C230', cableB: '#3B8C5A' },
    stealth_stage: { rubber: '#1F2227', lid: '#3B424D', hardware: '#B8C4D0', darkIron: '#2C313A', led: '#FF9E2C', cableA: '#2F6FD6', cableB: '#C93B4B' }
  };
  const pal = PALETTES[colorway] || PALETTES.hazard_yellow;
  const ledHex = resolveHex(accentColor, pal.led);

  const chCount = channelCount === '2_channel' ? 2 : channelCount === '5_channel' ? 5 : 3;
  const rampW = rampLength;
  const chW = 0.052;
  const ribW = 0.022;
  const outerWallW = 0.028;
  const trayInnerD = chCount * chW + (chCount - 1) * ribW;
  const trayD = trayInnerD + outerWallW * 2;
  const halfTrayD = trayD * 0.5;
  const slopeD = 0.175;
  const totalD = trayD + slopeD * 2;
  const halfD = totalD * 0.5;
  const toeH = 0.015;
  const floorH = 0.018;
  const deckH = 0.072;
  const lidThick = 0.018;
  const lidD = trayD - 0.010;
  const lidHingeY = deckH;
  const lidHingeZ = -halfTrayD + outerWallW * 0.5;
  const slopeAngle = Math.atan2(deckH - toeH, slopeD);
  const slopeHyp = Math.hypot(slopeD, deckH - toeH);
  const rPin = 0.008;
  const rKnuckle = 0.014;
  const rCable = 0.015;

  const L = strictLayout({
    chCount, rampW, chW, ribW, outerWallW, trayInnerD, trayD, halfTrayD,
    slopeD, totalD, halfD, toeH, floorH, deckH, lidThick, lidD,
    lidHingeY, lidHingeZ, slopeAngle, slopeHyp, rPin, rKnuckle, rCable
  });

  const matRubber = makeMat('mat_ramp_rubber', 'primary_surface', {
    color: pal.rubber,
    roughness: 0.86,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber',
    weathering: roleProfile.weatheringPreset
  });
  const matLid = makeMat('mat_ramp_lid', 'secondary_trim', {
    color: pal.lid,
    roughness: 0.44,
    metalness: 0.05,
    microTexture: true,
    microKind: 'knurled_grip',
    weathering: 'subtle'
  });
  const matSteel = makeMat('mat_ramp_steel', 'metal_hardware', {
    color: pal.hardware,
    roughness: 0.28,
    metalness: 0.56,
    hdrMetalness: 0.88
  });
  const matIron = makeMat('mat_ramp_iron', 'metal_hardware', {
    color: pal.darkIron,
    roughness: 0.38,
    metalness: 0.52,
    hdrMetalness: 0.82
  });
  const matCableA = makeMat('mat_cable_a', 'cloth_accent', {
    color: pal.cableA,
    roughness: 0.56,
    metalness: 0.04,
    microTexture: true,
    microKind: 'rubber'
  });
  const matCableB = makeMat('mat_cable_b', 'cloth_accent', {
    color: pal.cableB,
    roughness: 0.58,
    metalness: 0.04,
    microTexture: true,
    microKind: 'rubber'
  });
  const matLed = makeMat('mat_ramp_led', 'emissive_core', {
    color: ledHex,
    roughness: 0.14,
    metalness: 0.15,
    emissive: ledHex,
    emissiveIntensity: nightMode ? 1.45 : 0.18,
    dayEmissive: ledHex,
    dayEmissiveIntensity: 0.18,
    nightEmissive: ledHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.hazard_yellow;
    const gHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_ramp_rubber) matByName.mat_ramp_rubber.color.set(p.rubber);
    if (matByName.mat_ramp_lid) matByName.mat_ramp_lid.color.set(p.lid);
    if (matByName.mat_ramp_steel) matByName.mat_ramp_steel.color.set(p.hardware);
    if (matByName.mat_ramp_iron) matByName.mat_ramp_iron.color.set(p.darkIron);
    if (matByName.mat_cable_a) matByName.mat_cable_a.color.set(p.cableA);
    if (matByName.mat_cable_b) matByName.mat_cable_b.color.set(p.cableB);
    if (matByName.mat_ramp_led) {
      matByName.mat_ramp_led.color.set(gHex);
      setDayEmissive(matByName.mat_ramp_led, gHex, 0.18);
      setNightEmissive(matByName.mat_ramp_led, gHex, 1.45);
    }
  });

  // 1. Monolithic sculpted vulcanized rubber base with hollow cable trough & dual approach slopes
  const baseProfile = [
    [-L.halfD, 0],
    [-L.halfD, L.toeH],
    [-L.halfTrayD, L.deckH],
    [-L.halfTrayD + L.outerWallW, L.deckH],
    [-L.halfTrayD + L.outerWallW, L.floorH],
    [L.halfTrayD - L.outerWallW, L.floorH],
    [L.halfTrayD - L.outerWallW, L.deckH],
    [L.halfTrayD, L.deckH],
    [L.halfD, L.toeH],
    [L.halfD, 0]
  ];
  const baseGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(baseProfile, L.rampW, 0.005, {
    axis: 'x',
    cornerRadius: 0.004,
    bevelSegments: 2
  }));
  const baseMesh = markNamedPart(makeMesh('ramp_base_body', baseGeo, matRubber));
  baseMesh.position.set(0, 0, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  // 2. Internal channel divider ribs
  const ribH = L.deckH - L.floorH - 0.005;
  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rampW - 0.012, ribH + 0.006, L.ribW, 0.004, 1, 2.5));
  for (let i = 1; i < L.chCount; i++) {
    const zRib = -L.trayInnerD * 0.5 + i * L.chW + (i - 0.5) * L.ribW;
    const rib = makeMesh(`channel_rib_${i}`, ribGeo, matRubber);
    rib.position.set(0, L.floorH + ribH * 0.5 - 0.003, zRib);
    animGroup.add(rib);
  }
  ribGeo.dispose();

  // 3. Anti-slip raised rubber tread cleats on front (+Z) and rear (-Z) slopes
  const treadW = L.rampW * 0.22;
  const treadGeo = bakeConvexEdgeHighlight(makeRoundedBox(treadW, 0.009, 0.022, 0.003, 1, 2.4));
  const treadCols = [-L.rampW * 0.30, 0, L.rampW * 0.30];
  for (const sz of [-1, 1]) {
    for (const [rIdx, frac] of [0.34, 0.68].entries()) {
      const zPos = sz * (L.halfTrayD + L.slopeD * frac);
      const yPos = L.deckH - (L.deckH - L.toeH) * frac;
      for (const [cIdx, tx] of treadCols.entries()) {
        const tread = makeMesh(`slope_tread_${sz > 0 ? 'f' : 'b'}_${rIdx}_${cIdx}`, treadGeo, matRubber);
        tread.position.set(tx, yPos + 0.001, zPos);
        tread.rotation.x = sz * L.slopeAngle;
        animGroup.add(tread);
      }
    }
  }
  treadGeo.dispose();

  // 4. T-bone interlocking connectors (+X male lugs, -X female pocket collars)
  const lugNeckGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036, 0.032, 0.026, 0.004, 1, 2.5));
  const lugHeadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024, 0.036, 0.068, 0.006, 2, 2.4));
  const pocketCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018, 0.040, 0.078, 0.005, 1, 2.5));
  const pocketCoreGeo = makeRoundedBox(0.012, 0.028, 0.056, 0.003, 1, 2.4);
  const connOffsetsZ = [-L.halfTrayD * 0.68, L.halfTrayD * 0.68];

  for (const [cIdx, cz] of connOffsetsZ.entries()) {
    const neck = makeMesh(`connector_lug_neck_${cIdx + 1}`, lugNeckGeo, matRubber);
    neck.position.set(L.rampW * 0.5 + 0.010, 0.022, cz);
    animGroup.add(neck);

    const head = markNamedPart(makeMesh(`connector_lug_head_${cIdx + 1}`, lugHeadGeo, matRubber));
    head.position.set(L.rampW * 0.5 + 0.034, 0.022, cz);
    animGroup.add(head);

    const collar = makeMesh(`connector_pocket_collar_${cIdx + 1}`, pocketCollarGeo, matIron);
    collar.position.set(-L.rampW * 0.5 - 0.004, 0.022, cz);
    animGroup.add(collar);

    const core = makeMesh(`connector_pocket_core_${cIdx + 1}`, pocketCoreGeo, matRubber);
    core.position.set(-L.rampW * 0.5 - 0.009, 0.022, cz);
    animGroup.add(core);
  }
  lugNeckGeo.dispose();
  lugHeadGeo.dispose();
  pocketCollarGeo.dispose();
  pocketCoreGeo.dispose();

  // 5. Recessed LED cat-eye safety marker pods on front & rear slopes (4 total)
  const podBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.074, 0.016, 0.034, 0.004, 1, 2.6));
  const podLensGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054, 0.012, 0.018, 0.004, 1, 2.2));
  const podFrac = 0.50;
  const podY = L.deckH - (L.deckH - L.toeH) * podFrac;
  const podZAbs = L.halfTrayD + L.slopeD * podFrac;

  for (const sz of [-1, 1]) {
    for (const sx of [-1, 1]) {
      const px = sx * (L.rampW * 0.5 - 0.095);
      const tag = `${sz > 0 ? 'f' : 'b'}_${sx > 0 ? 'l' : 'r'}`;
      const bezel = makeMesh(`led_bezel_${tag}`, podBezelGeo, matIron);
      bezel.position.set(px, podY + 0.002, sz * podZAbs);
      bezel.rotation.x = sz * L.slopeAngle;
      animGroup.add(bezel);

      const lens = makeMesh(`led_marker_${tag}`, podLensGeo, matLed, false);
      lens.position.set(px, podY + 0.007, sz * (podZAbs + 0.002));
      lens.rotation.x = sz * L.slopeAngle;
      animGroup.add(lens);
    }
  }
  podBezelGeo.dispose();
  podLensGeo.dispose();

  // 6. Heavy-duty hinge pin rod, base knuckles & front latch catch plates
  const hingeRodGeo = new THREE.CylinderGeometry(L.rPin, L.rPin, L.rampW - 0.024, 10);
  const hingeRod = markNamedPart(makeMesh('ramp_hinge_rod', hingeRodGeo, matSteel));
  hingeRod.rotation.z = Math.PI * 0.5;
  hingeRod.position.set(0, L.lidHingeY, L.lidHingeZ);
  animGroup.add(hingeRod);
  hingeRodGeo.dispose();

  const knuckleGeo = new THREE.CylinderGeometry(L.rKnuckle, L.rKnuckle, 0.058, 10);
  const knucklePositions = [-L.rampW * 0.36, 0, L.rampW * 0.36];
  for (const [kIdx, kx] of knucklePositions.entries()) {
    const kn = makeMesh(`base_hinge_knuckle_${kIdx + 1}`, knuckleGeo, matIron);
    kn.rotation.z = Math.PI * 0.5;
    kn.position.set(kx, L.lidHingeY - 0.002, L.lidHingeZ);
    animGroup.add(kn);
  }
  knuckleGeo.dispose();

  const catchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068, 0.016, 0.024, 0.004, 1, 2.6));
  for (const sx of [-1, 1]) {
    const catchPlate = makeMesh(`base_latch_catch_${sx > 0 ? 'l' : 'r'}`, catchGeo, matSteel);
    catchPlate.position.set(sx * (L.rampW * 0.28), L.deckH - 0.004, L.halfTrayD - L.outerWallW * 0.45);
    animGroup.add(catchPlate);
  }
  catchGeo.dispose();

  // 7. Optional industrial insulated power cables & molded end couplers running through channels
  if (hasPowerCables) {
    const plugBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064, 0.034, 0.036, 0.007, 2, 2.4));
    const plugCollarGeo = new THREE.CylinderGeometry(0.019, 0.021, 0.022, 10);

    for (let i = 0; i < L.chCount; i++) {
      const zCh = -L.trayInnerD * 0.5 + (i + 0.5) * L.chW + i * L.ribW;
      const cY = L.floorH + L.rCable + 0.002;
      const sway = (i % 2 === 0 ? 1 : -1) * 0.005;
      const ext = 0.068 + (i % 2) * 0.018;
      const pts = [
        [-L.rampW * 0.5 - ext, cY - 0.004, zCh + sway],
        [-L.rampW * 0.25, cY, zCh - sway * 0.6],
        [0, cY, zCh + sway * 0.5],
        [L.rampW * 0.25, cY, zCh - sway * 0.5],
        [L.rampW * 0.5 + ext, cY - 0.004, zCh - sway]
      ];
      const cableGeo = makeTaperedTube(pts, L.rCable, 18, 10, { profile: 'round', capEnds: true });
      const cableMat = i % 2 === 0 ? matCableA : matCableB;
      const cableMesh = markNamedPart(makeMesh(`power_cable_${i + 1}`, cableGeo, cableMat));
      animGroup.add(cableMesh);
      cableGeo.dispose();

      if (i === 0 || i === L.chCount - 1) {
        const sx = i === 0 ? 1 : -1;
        const px = sx * (L.rampW * 0.5 + ext + 0.016);
        const pz = zCh + (sx > 0 ? -sway : sway);
        const plug = makeMesh(`cable_coupler_${i + 1}`, plugBodyGeo, matIron);
        plug.position.set(px, cY - 0.002, pz);
        animGroup.add(plug);

        const collar = makeMesh(`cable_coupler_collar_${i + 1}`, plugCollarGeo, matSteel);
        collar.rotation.z = Math.PI * 0.5;
        collar.position.set(px - sx * 0.032, cY - 0.002, pz);
        animGroup.add(collar);
      }
    }
    plugBodyGeo.dispose();
    plugCollarGeo.dispose();
  }

  // 8. Articulated Flip-Top Safety Lid (Zeroed lid_pivot -> lid_open_offset)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.48, 0, 0] });

  const lidW = L.rampW - 0.016;
  const lidGeo = bakeConvexEdgeHighlight(makeRoundedBox(lidW, L.lidThick, L.lidD, 0.006, 2, 2.35));
  const lidMesh = markNamedPart(makeMesh('ramp_safety_lid', lidGeo, matLid));
  lidMesh.position.set(0, L.lidThick * 0.5, L.lidD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  // Lid-side hinge knuckles interleaving with base knuckles
  const lidKnuckleGeo = new THREE.CylinderGeometry(L.rKnuckle, L.rKnuckle, 0.056, 10);
  for (const [lkIdx, lkx] of [-L.rampW * 0.18, L.rampW * 0.18].entries()) {
    const lkn = makeMesh(`lid_hinge_knuckle_${lkIdx + 1}`, lidKnuckleGeo, matLid);
    lkn.rotation.z = Math.PI * 0.5;
    lkn.position.set(lkx, L.lidThick * 0.35, 0);
    lidOffset.add(lkn);
  }
  lidKnuckleGeo.dispose();

  // Raised anti-slip traction bars on left/right wings of lid top (keeping center clear for warning decal)
  const lidBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(lidW * 0.22, 0.006, 0.018, 0.002, 1, 2.4));
  for (const sx of [-1, 1]) {
    for (const [bIdx, bzFrac] of [0.26, 0.50, 0.74].entries()) {
      const bar = makeMesh(`lid_tread_bar_${sx > 0 ? 'l' : 'r'}_${bIdx + 1}`, lidBarGeo, matLid);
      bar.position.set(sx * (lidW * 0.34), L.lidThick + 0.002, L.lidD * bzFrac);
      lidOffset.add(bar);
    }
  }
  lidBarGeo.dispose();

  // Front snap-latch clasps & central finger-lift pull tab (high-contrast affordance)
  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058, 0.022, 0.022, 0.004, 1, 2.6));
  for (const sx of [-1, 1]) {
    const latch = makeMesh(`lid_front_latch_${sx > 0 ? 'l' : 'r'}`, latchGeo, matIron);
    latch.position.set(sx * (L.rampW * 0.28), L.lidThick * 0.25, L.lidD + 0.004);
    lidOffset.add(latch);
  }
  latchGeo.dispose();

  const pullGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.110, 0.014, 0.026, 0.005, 1, 2.5));
  const pullTab = markNamedPart(makeMesh('lid_finger_pull', pullGeo, matSteel));
  pullTab.position.set(0, L.lidThick * 0.55, L.lidD + 0.008);
  lidOffset.add(pullTab);
  pullGeo.dispose();

  // 9. Crisp 512x256 safety warning stencil decal mounted on top of the lid
  const matWarnDecal = makeCanvasDecal('mat_ramp_warn_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E2228';
    ctx2d.fillRect(0, 0, w, h);

    // Hazard chevron top & bottom border strips
    ctx2d.fillStyle = '#F2C230';
    const stripeH = 34;
    for (let x = -h; x < w + h; x += 48) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 0);
      ctx2d.lineTo(x + 24, 0);
      ctx2d.lineTo(x + 6, stripeH);
      ctx2d.lineTo(x - 18, stripeH);
      ctx2d.closePath();
      ctx2d.fill();

      ctx2d.beginPath();
      ctx2d.moveTo(x, h - stripeH);
      ctx2d.lineTo(x + 24, h - stripeH);
      ctx2d.lineTo(x + 6, h);
      ctx2d.lineTo(x - 18, h);
      ctx2d.closePath();
      ctx2d.fill();
    }

    // Center dark placard & warning triangle
    ctx2d.strokeStyle = '#F2C230';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(18, stripeH + 10, w - 36, h - stripeH * 2 - 20);

    const triX = 86;
    const triY = h * 0.5;
    ctx2d.fillStyle = '#F2C230';
    ctx2d.beginPath();
    ctx2d.moveTo(triX, triY - 40);
    ctx2d.lineTo(triX + 44, triY + 34);
    ctx2d.lineTo(triX - 44, triY + 34);
    ctx2d.closePath();
    ctx2d.fill();

    ctx2d.fillStyle = '#1E2228';
    ctx2d.font = 'bold 46px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('!', triX, triY + 8, 40);

    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('CAUTION · CABLES', 152, h * 0.43, w - 184);

    ctx2d.fillStyle = '#F2C230';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText('MAX 10T / AXLE · WATCH STEP', 152, h * 0.65, w - 184);
  }, { width: 512, height: 256, roughness: 0.42, metalness: 0.08 });

  mountSurfaceDecal('lid_warning_stencil', lidMesh, matWarnDecal, [lidW * 0.42, L.lidD * 0.72], {
    face: '+y',
    surfaceOffset: 0.0045,
    parent: lidOffset
  });

  // 10. Strongly-bound Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, L.floorH + 0.024, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidThick + 0.005, L.lidD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.rampW * 0.5 + 0.046, 0.022, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['prop_small', 'pipe_port']
  });
  addSocket('slot_2', animGroup, [-L.rampW * 0.5 - 0.046, 0.022, 0], [0, -Math.PI * 0.5, 0], {
    accepts: ['prop_small', 'pipe_port']
  });

  addAutoCollider(animGroup, {
    name: 'col_cable_ramp_body',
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