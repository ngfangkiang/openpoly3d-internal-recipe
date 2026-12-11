// Asset: emergency_escape_hatch | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Industrial floor/deck emergency escape hatch with hollow shaft, articulated lid, rotary handwheel, release lever, and telescoping assist damper.
// Supports 3 colorways, variable hatch width, toggleable strobe beacon + interior escape ladder, open preview state, and night emissive mode.

export const meta = {
  id: 'emergency_escape_hatch',
  name: 'Emergency Escape Hatch',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.78,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'gameplay_trigger', 'escape_egress', 'customizable_colorway'],
  sceneTags: ['escape', 'hatch', 'emergency', 'industrial', 'scifi', 'trigger', 'egress', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside recessed escape shaft for descent triggers, smoke VFX, or emergency supplies',
    top_stack: 'Top center of hatch cover for stacking warning cones or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'safety_amber',
      options: ['safety_amber', 'submarine_steel', 'orbital_white']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    hatchWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.12,
      min: 0.88,
      max: 1.36,
      step: 0.06
    },
    hasBeaconAndLadder: {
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
      label: 'Safety Amber Escape Hatch',
      values: { colorway: 'safety_amber', accentColor: '', hatchWidth: 1.12, hasBeaconAndLadder: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Submarine Bulkhead Hatch',
      values: { colorway: 'submarine_steel', accentColor: '', hatchWidth: 0.88, hasBeaconAndLadder: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Orbital Egress Hatch',
      values: { colorway: 'orbital_white', accentColor: '', hatchWidth: 1.36, hasBeaconAndLadder: true, openAmount: 0.7, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Emergency Alert Open Hatch',
      values: { colorway: 'safety_amber', accentColor: '#FF3B30', hatchWidth: 1.18, hasBeaconAndLadder: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Flush Steel Service Hatch',
      values: { colorway: 'submarine_steel', accentColor: '#00E5FF', hatchWidth: 1.04, hasBeaconAndLadder: false, openAmount: 0.4, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'emergency_pull_station',
    'industrial_hazard_beacon',
    'wall_mounted_fire_extinguisher',
    'heavy_bulkhead_valve'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight, buildTelescopingPiston,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['safety_amber', 'submarine_steel', 'orbital_white'], 'safety_amber');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const hatchWidth = clamp(options.hatchWidth, 0.88, 1.36, 1.12);
  const hasBeaconAndLadder = options.hasBeaconAndLadder !== undefined ? Boolean(options.hasBeaconAndLadder) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, hatchWidth, hasBeaconAndLadder, openAmount, nightMode, scale: scaleVal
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
    safety_amber:    { cover: '#D98C2B', frame: '#464E59', dark: '#2E343D', rubber: '#23272E', steel: '#B8C4D0', beacon: '#FF3B30', status: '#00E5FF' },
    submarine_steel: { cover: '#5E6B78', frame: '#38414C', dark: '#242A32', rubber: '#1E2228', steel: '#C4CDD6', beacon: '#FF9E2C', status: '#3FB950' },
    orbital_white:   { cover: '#DCE3EC', frame: '#5A6472', dark: '#343B46', rubber: '#252A32', steel: '#CFD8E3', beacon: '#FF3B6B', status: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.safety_amber;
  const beaconHex = resolveHex(accentColor, pal.beacon);
  const statusHex = pal.status;

  const S = scaleVal;
  const coamW = hatchWidth * S;
  const coamD = hatchWidth * 0.94 * S;
  const flangeW = coamW + 0.14 * S;
  const flangeD = coamD + 0.14 * S;
  const flangeH = 0.048 * S;
  const coamH = 0.27 * S;
  const wallThick = 0.088 * S;
  const recessDepth = coamH * 0.84;
  const gasketH = 0.014 * S;
  const lidW = coamW + 0.024 * S;
  const lidD = coamD + 0.024 * S;
  const lidH = 0.092 * S;
  const lidHingeY = flangeH + coamH + gasketH;
  const lidHingeZ = -coamD * 0.5;
  const rBolt = 0.014 * S;
  const rWheel = Math.min(coamW, coamD) * 0.19;
  const rBeacon = 0.046 * S;
  const rRung = 0.014 * S;
  const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.6, 2.45);

  const L = strictLayout({
    S, coamW, coamD, flangeW, flangeD, flangeH, coamH, wallThick, recessDepth,
    gasketH, lidW, lidD, lidH, lidHingeY, lidHingeZ, rBolt, rWheel, rBeacon, rRung,
    smoothVal, hasBeaconAndLadder
  });

  const matCover = makeMat('mat_hatch_cover', 'primary_surface', {
    color: pal.cover, roughness: 0.44, metalness: 0.26, hdrMetalness: 0.52,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matFrame = makeMat('mat_hatch_frame', 'primary_surface', {
    color: pal.frame, roughness: 0.58, metalness: 0.20, hdrMetalness: 0.44,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matDark = makeMat('mat_hatch_dark', 'secondary_trim', {
    color: pal.dark, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.82,
    microTexture: true, microKind: 'metal'
  });
  const matRubber = makeMat('mat_hatch_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matSteel = makeMat('mat_hatch_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90,
    microTexture: true, microKind: 'metal'
  });
  const matBeacon = makeMat('mat_hatch_beacon', 'emissive_core', {
    color: beaconHex, roughness: 0.14, metalness: 0.12,
    emissive: beaconHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: beaconHex, dayEmissiveIntensity: 0.22,
    nightEmissive: beaconHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matStatus = makeMat('mat_hatch_status', 'emissive_core', {
    color: statusHex, roughness: 0.16, metalness: 0.10,
    emissive: statusHex, emissiveIntensity: nightMode ? 1.25 : 0.20,
    dayEmissive: statusHex, dayEmissiveIntensity: 0.20,
    nightEmissive: statusHex, nightEmissiveIntensity: 1.25
  });
  const matGlass = makeMat('mat_hatch_glass', 'glass_clear', {
    color: '#FFE4DF', roughness: 0.10, metalness: 0.08,
    transparent: true, opacity: 0.42, depthWrite: false
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.safety_amber;
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_hatch_cover) matByName.mat_hatch_cover.color.set(p.cover);
    if (matByName.mat_hatch_frame) matByName.mat_hatch_frame.color.set(p.frame);
    if (matByName.mat_hatch_dark) matByName.mat_hatch_dark.color.set(p.dark);
    if (matByName.mat_hatch_rubber) matByName.mat_hatch_rubber.color.set(p.rubber);
    if (matByName.mat_hatch_steel) matByName.mat_hatch_steel.color.set(p.steel);
    if (matByName.mat_hatch_beacon) {
      matByName.mat_hatch_beacon.color.set(bHex);
      setDayEmissive(matByName.mat_hatch_beacon, bHex, 0.22);
      setNightEmissive(matByName.mat_hatch_beacon, bHex, 1.45);
    }
    if (matByName.mat_hatch_status) {
      matByName.mat_hatch_status.color.set(p.status);
      setDayEmissive(matByName.mat_hatch_status, p.status, 0.20);
      setNightEmissive(matByName.mat_hatch_status, p.status, 1.25);
    }
  });

  const flangeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.flangeW, L.flangeH, L.flangeD, 0.018 * S, {
    segments: 2, smoothness: L.smoothVal, taper: 0.96
  }));
  const flangeMesh = markNamedPart(makeMesh('hatch_deck_flange', flangeGeo, matDark));
  flangeMesh.position.set(0, L.flangeH * 0.5, 0);
  animGroup.add(flangeMesh);
  flangeGeo.dispose();

  const coamGeo = makeRecessedPanel(L.coamW, L.coamH, L.coamD, L.wallThick, L.recessDepth, 0.016 * S, { upAxis: '+y' });
  const coamMesh = markNamedPart(makeMesh('hatch_coaming_body', coamGeo, matFrame));
  coamMesh.position.set(0, L.flangeH + L.coamH * 0.5 - 0.008 * S, 0);
  animGroup.add(coamMesh);
  coamGeo.dispose();

  const shaftFloorY = L.flangeH + L.coamH - L.recessDepth;
  const grateW = L.coamW - L.wallThick * 2 - 0.02 * S;
  const grateD = L.coamD - L.wallThick * 2 - 0.02 * S;
  const grateBarGeo = makeRoundedBox(grateW, 0.014 * S, 0.026 * S, 0.004 * S, 1, 2.4);
  for (let i = -2; i <= 2; i++) {
    const bar = makeMesh(`hatch_shaft_grate_${i + 3}`, grateBarGeo, matDark);
    bar.position.set(0, shaftFloorY + 0.006 * S, i * (grateD * 0.19));
    animGroup.add(bar);
  }
  grateBarGeo.dispose();

  const gasketFrontBackGeo = makeRoundedBox(L.coamW - 0.04 * S, L.gasketH + 0.008 * S, 0.036 * S, 0.006 * S, 1, 2.4);
  const gasketSideGeo = makeRoundedBox(0.036 * S, L.gasketH + 0.008 * S, L.coamD - 0.11 * S, 0.006 * S, 1, 2.4);
  for (const [idx, sz] of [[1, -1], [2, 1]]) {
    const gStrip = makeMesh(`hatch_gasket_fb_${idx}`, gasketFrontBackGeo, matRubber);
    gStrip.position.set(0, L.flangeH + L.coamH - 0.002 * S, sz * (L.coamD * 0.5 - L.wallThick * 0.5));
    animGroup.add(gStrip);
  }
  for (const [idx, sx] of [[1, -1], [2, 1]]) {
    const gStrip = makeMesh(`hatch_gasket_lr_${idx}`, gasketSideGeo, matRubber);
    gStrip.position.set(sx * (L.coamW * 0.5 - L.wallThick * 0.5), L.flangeH + L.coamH - 0.002 * S, 0);
    animGroup.add(gStrip);
  }
  gasketFrontBackGeo.dispose();
  gasketSideGeo.dispose();

  const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt * 1.08, 0.024 * S, 6);
  const boltOffsetsX = [-L.flangeW * 0.36, 0, L.flangeW * 0.36];
  const boltOffsetsZ = [-L.flangeD * 0.36, 0, L.flangeD * 0.36];
  let boltIdx = 1;
  for (const bx of boltOffsetsX) {
    for (const sz of [-1, 1]) {
      const bolt = makeMesh(`hatch_flange_bolt_${boltIdx++}`, boltGeo, matSteel);
      bolt.position.set(bx, L.flangeH + 0.006 * S, sz * (L.flangeD * 0.5 - 0.036 * S));
      animGroup.add(bolt);
    }
  }
  for (const bz of boltOffsetsZ) {
    if (Math.abs(bz) < 0.001) continue;
    for (const sx of [-1, 1]) {
      const bolt = makeMesh(`hatch_flange_bolt_${boltIdx++}`, boltGeo, matSteel);
      bolt.position.set(sx * (L.flangeW * 0.5 - 0.036 * S), L.flangeH + 0.006 * S, bz);
      animGroup.add(bolt);
    }
  }
  boltGeo.dispose();

  const cornerGuardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, L.coamH * 0.92, 0.068 * S, 0.012 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const cg = makeMesh(`hatch_corner_bumper_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerGuardGeo, matDark);
      cg.position.set(sx * (L.coamW * 0.5 - 0.014 * S), L.flangeH + L.coamH * 0.46, sz * (L.coamD * 0.5 - 0.014 * S));
      animGroup.add(cg);
    }
  }
  cornerGuardGeo.dispose();

  const hingeKnuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.072 * S, 0.082 * S, 0.014 * S, 1, 2.5));
  const hingePinGeo = new THREE.CylinderGeometry(0.016 * S, 0.016 * S, 0.118 * S, 10);
  for (const [hIdx, sx] of [[1, -1], [2, 1]]) {
    const hx = sx * L.coamW * 0.28;
    const knuckle = markNamedPart(makeMesh(`hatch_hinge_knuckle_${hIdx}`, hingeKnuckleGeo, matDark));
    knuckle.position.set(hx, L.lidHingeY - 0.022 * S, L.lidHingeZ - 0.012 * S);
    animGroup.add(knuckle);

    const pin = makeMesh(`hatch_hinge_pin_${hIdx}`, hingePinGeo, matSteel);
    pin.rotation.z = Math.PI * 0.5;
    pin.position.set(hx, L.lidHingeY, L.lidHingeZ);
    animGroup.add(pin);
  }
  hingeKnuckleGeo.dispose();
  hingePinGeo.dispose();

  const latchBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.14 * S, 0.062 * S, 0.012 * S, 1, 2.5));
  const latchBox = markNamedPart(makeMesh('hatch_latch_housing', latchBoxGeo, matDark));
  latchBox.position.set(0, L.flangeH + L.coamH * 0.58, L.coamD * 0.5 + 0.020 * S);
  animGroup.add(latchBox);
  latchBoxGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.flangeH + L.coamH * 0.62, L.coamD * 0.5 + 0.044 * S], {
    role: 'release_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-55, 0] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_open_offset', { rot: [-openAmount * 0.78, 0, 0] });
  const leverArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.095 * S, 0.024 * S, 0.006 * S, 1, 2.4));
  const leverArm = makeMesh('hatch_release_arm', leverArmGeo, matSteel);
  leverArm.position.set(0, -0.036 * S, 0.012 * S);
  leverOffset.add(leverArm);
  leverArmGeo.dispose();

  const leverHandleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.145 * S, 0.030 * S, 0.030 * S, 0.010 * S, 2, 2.3));
  const leverHandle = markNamedPart(makeMesh('hatch_release_handle', leverHandleGeo, matBeacon));
  leverHandle.position.set(0, -0.082 * S, 0.024 * S);
  leverOffset.add(leverHandle);
  leverHandleGeo.dispose();

  const statusBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.13 * S, 0.19 * S, 0.010 * S, 1, 2.5));
  const statusBox = markNamedPart(makeMesh('hatch_status_junction', statusBoxGeo, matDark));
  statusBox.position.set(L.coamW * 0.5 + 0.018 * S, L.flangeH + L.coamH * 0.52, 0.06 * S);
  animGroup.add(statusBox);
  statusBoxGeo.dispose();

  const statusLedGeo = makeRoundedBox(0.016 * S, 0.024 * S, 0.11 * S, 0.004 * S, 1, 2.2);
  const statusLed = makeMesh('hatch_status_led', statusLedGeo, matStatus, false);
  statusLed.position.set(L.coamW * 0.5 + 0.040 * S, L.flangeH + L.coamH * 0.56, 0.06 * S);
  animGroup.add(statusLed);
  statusLedGeo.dispose();

  const conduitPts = [
    [-L.coamW * 0.5 - 0.018 * S, L.flangeH + 0.03 * S, L.coamD * 0.30],
    [-L.coamW * 0.5 - 0.026 * S, L.flangeH + 0.11 * S, L.coamD * 0.24],
    [-L.coamW * 0.5 - 0.026 * S, L.flangeH + 0.11 * S, -L.coamD * 0.26],
    [-L.coamW * 0.5 - 0.018 * S, L.flangeH + 0.03 * S, -L.coamD * 0.32]
  ];
  const conduitGeo = makeTaperedTube(conduitPts, 0.014 * S, 16, 8, { capEnds: true });
  const conduitMesh = makeMesh('hatch_side_conduit', conduitGeo, matSteel);
  animGroup.add(conduitMesh);
  conduitGeo.dispose();

  const matHazardDecal = makeCanvasDecal('mat_hatch_hazard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E232A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.save();
    ctx2d.fillStyle = '#E6A82E';
    for (let x = -h; x < w + h; x += 28) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 0);
      ctx2d.lineTo(x + 14, 0);
      ctx2d.lineTo(x + 14 - h, h);
      ctx2d.lineTo(x - h, h);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.restore();
    ctx2d.fillStyle = '#1B2027';
    ctx2d.fillRect(14, 14, w - 28, h - 28);
    ctx2d.strokeStyle = '#E6A82E';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('EMERGENCY EXIT', w * 0.5, h * 0.5, w - 44);
  }, { width: 256, height: 96, roughness: 0.42, metalness: 0.12 });

  mountSurfaceDecal('hatch_front_hazard_sign', coamMesh, matHazardDecal, [L.coamW * 0.28, 0.095 * S], {
    face: '+z',
    offsetUV: [-L.coamW * 0.28, 0.01 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });
  mountSurfaceDecal('hatch_rear_hazard_sign', coamMesh, matHazardDecal, [L.coamW * 0.34, 0.105 * S], {
    face: '-z',
    offsetUV: [0, -0.02 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  if (L.hasBeaconAndLadder) {
    const beaconX = L.coamW * 0.5 + 0.068 * S;
    const beaconZ = -L.coamD * 0.30;
    const beaconArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.044 * S, 0.12 * S, 0.010 * S, 1, 2.5));
    const beaconArm = makeMesh('hatch_beacon_bracket', beaconArmGeo, matDark);
    beaconArm.position.set(L.coamW * 0.5 + 0.036 * S, L.flangeH + L.coamH * 0.72, beaconZ);
    animGroup.add(beaconArm);
    beaconArmGeo.dispose();

    const beaconBaseY = L.flangeH + L.coamH * 0.72 + 0.022 * S;
    const beaconCollarGeo = makeLatheProfile([
      [0, 0], [L.rBeacon * 1.18, 0], [L.rBeacon * 1.18, 0.024 * S],
      [L.rBeacon * 1.02, 0.034 * S], [0, 0.034 * S]
    ], 14);
    const beaconCollar = markNamedPart(makeMesh('hatch_beacon_base', beaconCollarGeo, matDark));
    beaconCollar.position.set(beaconX, beaconBaseY - 0.006 * S, beaconZ);
    animGroup.add(beaconCollar);
    beaconCollarGeo.dispose();

    const beaconCoreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rBeacon * 0.62, 0)));
    const beaconCore = markNamedPart(makeMesh('hatch_beacon_core', beaconCoreGeo, matBeacon, false));
    beaconCore.position.set(beaconX, beaconBaseY + 0.052 * S, beaconZ);
    animGroup.add(beaconCore);
    beaconCoreGeo.dispose();

    const beaconDomeGeo = makeLatheProfile([
      [0, 0], [L.rBeacon * 0.94, 0], [L.rBeacon * 0.92, 0.056 * S],
      [L.rBeacon * 0.72, 0.088 * S], [L.rBeacon * 0.36, 0.104 * S], [0, 0.108 * S]
    ], 16);
    const beaconDome = makeMesh('hatch_beacon_dome', beaconDomeGeo, matGlass, false);
    beaconDome.position.set(beaconX, beaconBaseY + 0.020 * S, beaconZ);
    animGroup.add(beaconDome);
    beaconDomeGeo.dispose();

    for (let r = 0; r < 4; r++) {
      const ang = r * (Math.PI * 0.5) + Math.PI * 0.25;
      const pBot = [beaconX + Math.cos(ang) * L.rBeacon * 1.05, beaconBaseY + 0.022 * S, beaconZ + Math.sin(ang) * L.rBeacon * 1.05];
      const pTop = [beaconX + Math.cos(ang) * L.rBeacon * 0.42, beaconBaseY + 0.128 * S, beaconZ + Math.sin(ang) * L.rBeacon * 0.42];
      makeStrutBetween(`hatch_beacon_cage_${r + 1}`, pBot, pTop, 0.006 * S, matSteel, { parent: animGroup, embed: 0.006 * S, radialSeg: 6 });
    }

    const railX = -L.coamW * 0.5 - 0.052 * S;
    const railPts = [
      [railX, L.flangeH - 0.006 * S, L.coamD * 0.34],
      [railX, L.flangeH + 0.22 * S, L.coamD * 0.34],
      [railX, L.flangeH + 0.25 * S, L.coamD * 0.28],
      [railX, L.flangeH + 0.25 * S, L.coamD * 0.02],
      [railX, L.flangeH + 0.22 * S, -L.coamD * 0.04],
      [railX, L.flangeH - 0.006 * S, -L.coamD * 0.04]
    ];
    const grabRailGeo = makeTaperedTube(railPts, 0.015 * S, 18, 8, { capEnds: true });
    const grabRail = markNamedPart(makeMesh('hatch_safety_grab_rail', grabRailGeo, matCover));
    animGroup.add(grabRail);
    grabRailGeo.dispose();

    const rungHalfW = Math.min(L.coamW * 0.26, 0.26 * S);
    const rungZ = L.coamD * 0.5 - L.wallThick - 0.026 * S;
    for (let ri = 0; ri < 2; ri++) {
      const ry = shaftFloorY + 0.072 * S + ri * 0.095 * S;
      makeStrutBetween(
        `hatch_ladder_rung_${ri + 1}`,
        [-rungHalfW, ry, rungZ],
        [rungHalfW, ry, rungZ],
        L.rRung, matSteel, { parent: animGroup, embed: 0.010 * S, radialSeg: 8 }
      );
      for (const sx of [-1, 1]) {
        makeStrutBetween(
          `hatch_ladder_standoff_${ri + 1}_${sx > 0 ? 'l' : 'r'}`,
          [sx * rungHalfW, ry, rungZ],
          [sx * rungHalfW, ry, L.coamD * 0.5 - L.wallThick + 0.016 * S],
          L.rRung * 0.85, matDark, { parent: animGroup, embed: 0.008 * S, radialSeg: 6 }
        );
      }
    }
  }

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-102, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.52, 0, 0] });

  const lidGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.lidW, L.lidH, L.lidD, 0.022 * S, {
    segments: 2, smoothness: L.smoothVal, taper: 0.90
  }));
  const lidMesh = markNamedPart(makeMesh('hatch_lid_plate', lidGeo, matCover));
  lidMesh.position.set(0, L.lidH * 0.5, L.coamD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const topRecessGeo = makeRecessedPanel(L.lidW * 0.66, 0.032 * S, L.lidD * 0.62, 0.044 * S, 0.020 * S, 0.008 * S, { upAxis: '+y' });
  const topRecess = makeMesh('hatch_lid_well', topRecessGeo, matFrame);
  topRecess.position.set(0, L.lidH + 0.004 * S, L.coamD * 0.5);
  lidOffset.add(topRecess);
  topRecessGeo.dispose();

  const innerSealGeo = makeRoundedBox(L.coamW - L.wallThick * 2 - 0.024 * S, 0.028 * S, L.coamD - L.wallThick * 2 - 0.024 * S, 0.010 * S, 1, 2.4);
  const innerSeal = makeMesh('hatch_lid_inner_bulkhead', innerSealGeo, matDark);
  innerSeal.position.set(0, -0.006 * S, L.coamD * 0.5);
  lidOffset.add(innerSeal);
  innerSealGeo.dispose();

  const camHubGeo = new THREE.CylinderGeometry(0.068 * S, 0.074 * S, 0.026 * S, 12);
  const camHub = makeMesh('hatch_lid_inner_cam', camHubGeo, matSteel);
  camHub.position.set(0, -0.018 * S, L.coamD * 0.5);
  lidOffset.add(camHub);
  camHubGeo.dispose();

  const dogBarLen = Math.min(L.coamW, L.coamD) * 0.34;
  for (let di = 0; di < 3; di++) {
    const a = di * ((Math.PI * 2) / 3) + Math.PI * 0.5;
    makeStrutBetween(
      `hatch_inner_dog_bar_${di + 1}`,
      [0, -0.020 * S, L.coamD * 0.5],
      [Math.cos(a) * dogBarLen, -0.020 * S, L.coamD * 0.5 + Math.sin(a) * dogBarLen],
      0.011 * S, matSteel, { parent: lidOffset, embed: 0.010 * S, radialSeg: 6 }
    );
  }

  const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.026 * S, L.coamD * 0.34, 0.008 * S, 1, 2.5));
  for (const [sIdx, sx] of [[1, -1], [2, 1]]) {
    const strap = makeMesh(`hatch_hinge_strap_${sIdx}`, strapGeo, matDark);
    strap.position.set(sx * L.coamW * 0.28, L.lidH + 0.002 * S, L.coamD * 0.16);
    lidOffset.add(strap);
  }
  strapGeo.dispose();

  const dogClampGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.028 * S, 0.024 * S], [0.028 * S, 0.024 * S], [0.036 * S, -0.028 * S], [-0.036 * S, -0.028 * S]],
    0.044 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  for (const [cIdx, cx] of [[1, -L.lidW * 0.26], [2, L.lidW * 0.26]]) {
    const clampMesh = makeMesh(`hatch_front_dog_${cIdx}`, dogClampGeo, matSteel);
    clampMesh.position.set(cx, L.lidH * 0.45, L.lidD - 0.008 * S);
    lidOffset.add(clampMesh);
  }
  dogClampGeo.dispose();

  const lidRivetGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const fz of [0.18, 0.50, 0.82]) {
      const rv = makeMesh(`hatch_lid_rivet_${sx > 0 ? 'l' : 'r'}_${Math.round(fz * 10)}`, lidRivetGeo, matSteel);
      rv.position.set(sx * (L.lidW * 0.42), L.lidH - 0.002 * S, L.coamD * fz);
      lidOffset.add(rv);
    }
  }
  lidRivetGeo.dispose();

  const wheelPivot = markNamedPart(mountPivotAtLocal('wheel_pivot', lidOffset, [0, L.lidH + 0.062 * S, L.coamD * 0.5], {
    role: 'handwheel_spin',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] }
  }));

  const wheelStemGeo = makeLatheProfile([
    [0, -0.056 * S], [0.046 * S, -0.056 * S], [0.042 * S, -0.020 * S],
    [0.034 * S, 0.004 * S], [0.044 * S, 0.018 * S], [0.038 * S, 0.026 * S], [0, 0.026 * S]
  ], 14);
  const wheelStem = markNamedPart(makeMesh('hatch_wheel_hub', wheelStemGeo, matSteel));
  wheelPivot.add(wheelStem);
  wheelStemGeo.dispose();

  const wheelRimGeo = new THREE.TorusGeometry(L.rWheel, 0.020 * S, 10, 24);
  const wheelRim = markNamedPart(makeMesh('hatch_wheel_rim', wheelRimGeo, matDark));
  wheelRim.rotation.x = Math.PI * 0.5;
  wheelRim.position.set(0, 0.012 * S, 0);
  wheelPivot.add(wheelRim);
  wheelRimGeo.dispose();

  for (let sp = 0; sp < 4; sp++) {
    const a = sp * (Math.PI * 0.5) + Math.PI * 0.25;
    makeStrutBetween(
      `hatch_wheel_spoke_${sp + 1}`,
      [0, -0.006 * S, 0],
      [Math.cos(a) * L.rWheel, 0.012 * S, Math.sin(a) * L.rWheel],
      0.012 * S, matSteel, { parent: wheelPivot, embed: 0.010 * S, radialSeg: 8 }
    );
  }

  const matHubDecal = makeCanvasDecal('mat_hatch_hub_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252B33';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#FF3B30';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.41, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('OPEN', w * 0.5, h * 0.5, w * 0.62);
  }, { width: 128, height: 128, clipCircle: true, roughness: 0.32, metalness: 0.15 });

  mountSurfaceDecal('hatch_wheel_cap_decal', wheelStem, matHubDecal, [0.068 * S, 0.068 * S], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.004 * S,
    parent: wheelPivot
  });

  const matTopStencil = makeCanvasDecal('mat_hatch_top_stencil', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E232A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#FFF6E5';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ESCAPE HATCH', w * 0.5, h * 0.5, w - 36);
  }, { width: 256, height: 72, roughness: 0.44, metalness: 0.10 });

  mountSurfaceDecal('hatch_lid_top_stencil', lidMesh, matTopStencil, [L.lidW * 0.44, 0.092 * S], {
    face: '+y',
    offsetUV: [0, -L.lidD * 0.36],
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  const pistonX = -L.coamW * 0.5 - 0.030 * S;
  const clevisGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.044 * S, 0.048 * S, 0.008 * S, 1, 2.4));
  const clevisBot = makeMesh('hatch_damper_clevis_base', clevisGeo, matDark);
  clevisBot.position.set(pistonX + 0.016 * S, L.flangeH + 0.06 * S, L.coamD * 0.24);
  animGroup.add(clevisBot);

  const clevisTop = makeMesh('hatch_damper_clevis_lid', clevisGeo, matDark);
  clevisTop.position.set(pistonX + 0.016 * S, L.lidH * 0.45, L.coamD * 0.24);
  lidOffset.add(clevisTop);
  clevisGeo.dispose();

  buildTelescopingPiston(
    'hatch_assist_damper',
    animGroup, [pistonX, L.flangeH + 0.06 * S, L.coamD * 0.24],
    lidOffset, [pistonX, L.lidH * 0.45, L.coamD * 0.24],
    [0.018 * S, 0.011 * S],
    { cylinder: matDark, rod: matSteel },
    { embed: 0.012 * S, maxStrokeRatio: 1.85 }
  );

  addSocket('interior_socket', animGroup, [0, L.flangeH + L.coamH * 0.46, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + 0.088 * S, L.coamD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([flangeMesh, coamMesh], {
    name: 'col_hatch_coaming',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(lidMesh, {
    name: 'col_hatch_lid',
    type: 'box',
    parentNode: lidOffset,
    layer: 'mechanism'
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