// Asset: fire_hose_cabinet | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Blueprint: Wall-mounted emergency fire hose cabinet with recessed hollow bay,
// hinged break-glass door, coiled hose reel, brass angle valve, nozzle, and optional strobe beacon.

export const meta = {
  id: 'fire_hose_cabinet',
  name: 'Fire Hose Cabinet',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.62,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_wall', 'openable_container', 'emergency_equipment', 'customizable_colorway'],
  sceneTags: ['fire_safety', 'emergency', 'cabinet', 'hose_reel', 'industrial', 'prop', 'wall_mounted'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside lower cabinet bay for storing hydrant wrench, spare nozzle, or safety tool',
    slot_1: 'Right interior shelf bay for portable emergency kit or compact canister',
    top_stack: 'Top cornice surface of cabinet housing for beacon, warning sign, or small prop'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'signal_red',
      options: ['signal_red', 'industrial_steel', 'hazard_yellow']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    cabinetWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.78,
      min: 0.64,
      max: 1.02,
      step: 0.04
    },
    hasAlarmStrobe: {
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
      label: 'Signal Red Emergency Station',
      values: { colorway: 'signal_red', accentColor: '', cabinetWidth: 0.78, hasAlarmStrobe: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Steel Corridor Box',
      values: { colorway: 'industrial_steel', accentColor: '', cabinetWidth: 0.64, hasAlarmStrobe: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Wide Open Industrial Bay',
      values: { colorway: 'signal_red', accentColor: '', cabinetWidth: 1.0, hasAlarmStrobe: true, openAmount: 0.65, nightMode: false, scale: 1.2 }
    },
    night_or_state: {
      label: 'Night Active Alarm Station',
      values: { colorway: 'signal_red', accentColor: '#FF3B30', cabinetWidth: 0.82, hasAlarmStrobe: true, openAmount: 0.45, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Hazard Yellow Minimal Box',
      values: { colorway: 'hazard_yellow', accentColor: '#FF9E2C', cabinetWidth: 0.94, hasAlarmStrobe: false, openAmount: 0.35, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'wall_fire_extinguisher',
    'emergency_pull_alarm',
    'industrial_hydrant_valve',
    'illuminated_exit_sign'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    makeBeveledExtrude, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['signal_red', 'industrial_steel', 'hazard_yellow'], 'signal_red');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cabinetWidth = clamp(options.cabinetWidth, 0.64, 1.02, 0.78);
  const hasAlarmStrobe = options.hasAlarmStrobe !== undefined ? Boolean(options.hasAlarmStrobe) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, cabinetWidth, hasAlarmStrobe, openAmount, nightMode, scale: scaleVal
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
    signal_red:       { body: '#C93038', trim: '#2E343D', iron: '#3A414A', brass: '#D4A24C', hose: '#EAE2D0', strobe: '#FF3B30', reel: '#B3242C' },
    industrial_steel: { body: '#B8C4D0', trim: '#C93038', iron: '#38404A', brass: '#D4A24C', hose: '#E5DDD0', strobe: '#FF5A36', reel: '#C93038' },
    hazard_yellow:    { body: '#E5A924', trim: '#2B3038', iron: '#363C45', brass: '#CFA049', hose: '#ECE5D5', strobe: '#FF9E2C', reel: '#C93038' }
  };
  const pal = PALETTES[colorway] || PALETTES.signal_red;
  const strobeHex = resolveHex(accentColor, pal.strobe);

  const S = scaleVal;
  const cabW = cabinetWidth * S;
  const cabH = 0.94 * S;
  const cabD = 0.28 * S;
  const wallT = 0.032 * S;
  const recessD = cabD - wallT;
  const backPlateD = 0.022 * S;
  const cabCenterZ = backPlateD + cabD * 0.5;
  const cabFrontZ = backPlateD + cabD;
  const cabBackInnerZ = cabFrontZ - recessD;
  const innerW = cabW - wallT * 2;
  const innerH = cabH - wallT * 2;
  const doorThick = 0.028 * S;
  const doorRailH = 0.088 * S;
  const doorStileW = 0.056 * S;
  const rReel = Math.min(innerW * 0.34, innerH * 0.27);
  const reelY = cabH * 0.58;
  const reelZ = cabBackInnerZ + recessD * 0.50;
  const rPipe = 0.022 * S;
  const rGauge = 0.036 * S;

  const L = strictLayout({
    S, cabW, cabH, cabD, wallT, recessD, backPlateD,
    cabCenterZ, cabFrontZ, cabBackInnerZ, innerW, innerH,
    doorThick, doorRailH, doorStileW, rReel, reelY, reelZ, rPipe, rGauge,
    smooth: roleProfile.smoothness || 2.45
  });

  const matBody = makeMat('mat_cab_body', 'primary_surface', {
    color: pal.body,
    roughness: 0.38,
    metalness: 0.20,
    hdrMetalness: 0.36,
    clearcoat: 0.22,
    microTexture: true,
    microKind: 'panel_lines'
  });
  const matReel = makeMat('mat_hose_reel', 'primary_surface', {
    color: pal.reel,
    roughness: 0.36,
    metalness: 0.22,
    hdrMetalness: 0.38
  });
  const matTrim = makeMat('mat_cab_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.56,
    metalness: 0.14
  });
  const matIron = makeMat('mat_cab_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.32,
    metalness: 0.54,
    hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_cab_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matHose = makeMat('mat_fire_hose', 'cloth_accent', {
    color: pal.hose,
    roughness: 0.82,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matRubber = makeMat('mat_cab_rubber', 'secondary_trim', {
    color: '#262A30',
    roughness: 0.86,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matGlass = makeMat('mat_cab_glass', 'glass_clear', {
    color: '#D8F0FA',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.28,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matStrobe = makeMat('mat_alarm_strobe', 'emissive_core', {
    color: strobeHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: strobeHex,
    emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: strobeHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: strobeHex,
    nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.signal_red;
    const sHex = rHex(applied.accentColor, p.strobe);
    if (matByName.mat_cab_body) matByName.mat_cab_body.color.set(p.body);
    if (matByName.mat_hose_reel) matByName.mat_hose_reel.color.set(p.reel);
    if (matByName.mat_cab_trim) matByName.mat_cab_trim.color.set(p.trim);
    if (matByName.mat_cab_iron) matByName.mat_cab_iron.color.set(p.iron);
    if (matByName.mat_cab_brass) matByName.mat_cab_brass.color.set(p.brass);
    if (matByName.mat_fire_hose) matByName.mat_fire_hose.color.set(p.hose);
    if (matByName.mat_alarm_strobe) {
      matByName.mat_alarm_strobe.color.set(sHex);
      setDayEmissive(matByName.mat_alarm_strobe, sHex, 0.22);
      setNightEmissive(matByName.mat_alarm_strobe, sHex, 1.55);
    }
  });

  // 1. Rear wall-mount flange, anchor bolts & back-3/4 engineering details
  const flangeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.044 * S, L.cabH + 0.044 * S, L.backPlateD, 0.010 * S, 2, L.smooth));
  const flangeMesh = markNamedPart(makeMesh('cabinet_mount_flange', flangeGeo, matIron));
  flangeMesh.position.set(0, L.cabH * 0.5, L.backPlateD * 0.5);
  animGroup.add(flangeMesh);
  flangeGeo.dispose();

  const boltGeo = new THREE.CylinderGeometry(0.011 * S, 0.011 * S, 0.018 * S, 6);
  boltGeo.rotateX(Math.PI / 2);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const bolt = makeMesh(`mount_bolt_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, boltGeo, matBrass);
      bolt.position.set(sx * (L.cabW * 0.5 + 0.008 * S), L.cabH * 0.5 + sy * (L.cabH * 0.5 - 0.045 * S), L.backPlateD + 0.004 * S);
      animGroup.add(bolt);
    }
  }
  boltGeo.dispose();

  const rearRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW * 0.82, 0.036 * S, 0.016 * S, 0.006 * S, 1, 2.8));
  for (const [idx, ry] of [[1, L.cabH * 0.24], [2, L.cabH * 0.76]]) {
    const rib = makeMesh(`rear_stiffener_${idx}`, rearRibGeo, matTrim);
    rib.position.set(0, ry, 0.004 * S);
    animGroup.add(rib);
  }
  rearRibGeo.dispose();

  // 2. Main hollow recessed steel enclosure (true +Z cavity)
  const bodyGeo = makeRecessedPanel(L.cabW, L.cabH, L.cabD, L.wallT, L.recessD, 0.012 * S, { upAxis: '+z' });
  const bodyMesh = markNamedPart(makeMesh('cabinet_body', bodyGeo, matBody));
  bodyMesh.position.set(0, L.cabH * 0.5, L.cabCenterZ);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  // Top beveled cornice cap for crisp top_down readability
  const topCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.018 * S, 0.026 * S, L.cabD + 0.014 * S, 0.009 * S, 2, L.smooth));
  const topCapMesh = markNamedPart(makeMesh('cabinet_top_cap', topCapGeo, matTrim));
  topCapMesh.position.set(0, L.cabH + 0.011 * S, L.cabCenterZ + 0.002 * S);
  animGroup.add(topCapMesh);
  topCapGeo.dispose();

  // Side ventilation louver ribs on both flanks
  const louverGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.014 * S, L.cabD * 0.46, 0.004 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    for (let i = 0; i < 4; i++) {
      const louver = makeMesh(`side_louver_${sx > 0 ? 'l' : 'r'}_${i + 1}`, louverGeo, matTrim);
      louver.position.set(sx * (L.cabW * 0.5 + 0.004 * S), L.cabH * 0.70 + i * 0.032 * S, L.cabCenterZ);
      animGroup.add(louver);
    }
  }
  louverGeo.dispose();

  // Left-side external water-main standpipe riser & flanged grommet
  const riserGeo = makeLatheProfile([
    [0, 0], [L.rPipe * 1.45, 0], [L.rPipe * 1.45, 0.028 * S],
    [L.rPipe, 0.032 * S], [L.rPipe, 0.24 * S], [L.rPipe * 1.38, 0.244 * S],
    [L.rPipe * 1.38, 0.27 * S], [0, 0.27 * S]
  ], lodSeg(14, 10));
  const riserMesh = markNamedPart(makeMesh('water_standpipe_riser', riserGeo, matIron));
  riserMesh.position.set(-L.cabW * 0.5 - 0.044 * S, 0, L.cabBackInnerZ + 0.08 * S);
  animGroup.add(riserMesh);
  riserGeo.dispose();

  makeStrutBetween(
    'standpipe_entry_elbow',
    [-L.cabW * 0.5 - 0.044 * S, 0.17 * S, L.cabBackInnerZ + 0.08 * S],
    [-L.cabW * 0.5 + L.wallT + 0.04 * S, 0.17 * S, L.cabBackInnerZ + 0.08 * S],
    [L.rPipe * 0.92, L.rPipe * 0.92],
    matIron,
    { embed: 0.012 * S, radialSeg: lodSeg(12, 8), parent: animGroup }
  );

  // 3. Internal Hero Assembly: Fire Hose Reel + Coiled Hose + Brass Union Hub
  const reelDiscGeo = makeLatheProfile([
    [0, -0.009 * S], [L.rReel * 0.96, -0.009 * S], [L.rReel, -0.004 * S],
    [L.rReel, 0.004 * S], [L.rReel * 0.96, 0.009 * S], [0, 0.009 * S]
  ], lodSeg(22, 14));
  reelDiscGeo.rotateX(Math.PI / 2);

  const reelBack = markNamedPart(makeMesh('hose_reel_disc_back', reelDiscGeo, matReel));
  reelBack.position.set(0.01 * S, L.reelY, L.reelZ - 0.046 * S);
  animGroup.add(reelBack);

  const reelFront = markNamedPart(makeMesh('hose_reel_disc_front', reelDiscGeo, matReel));
  reelFront.position.set(0.01 * S, L.reelY, L.reelZ + 0.046 * S);
  animGroup.add(reelFront);
  reelDiscGeo.dispose();

  const hubGeo = makeLatheProfile([
    [0, -0.062 * S], [0.042 * S, -0.062 * S], [0.046 * S, -0.048 * S],
    [0.036 * S, -0.036 * S], [0.036 * S, 0.048 * S], [0.048 * S, 0.056 * S],
    [0.044 * S, 0.066 * S], [0, 0.066 * S]
  ], lodSeg(16, 10));
  hubGeo.rotateX(Math.PI / 2);
  const reelHub = markNamedPart(makeMesh('hose_reel_brass_hub', hubGeo, matBrass));
  reelHub.position.set(0.01 * S, L.reelY, L.reelZ);
  animGroup.add(reelHub);
  hubGeo.dispose();

  // Swing-arm bracket bridging left inner cabinet wall to reel hub
  makeStrutBetween(
    'reel_swing_bracket',
    [-L.innerW * 0.5 - 0.012 * S, L.reelY, L.reelZ - 0.056 * S],
    [0.01 * S, L.reelY, L.reelZ - 0.052 * S],
    [0.016 * S, 0.014 * S],
    matIron,
    { embed: 0.012 * S, radialSeg: 8, parent: animGroup }
  );

  // Concentric coiled canvas hose layers wound inside the reel discs
  const rTubeHose = 0.017 * S;
  const coilRadii = [L.rReel * 0.42, L.rReel * 0.58, L.rReel * 0.74, L.rReel * 0.88];
  for (const [ci, cr] of coilRadii.entries()) {
    for (const [zi, zOff] of [[1, -0.022 * S], [2, 0.022 * S]]) {
      const coilGeo = new THREE.TorusGeometry(cr, rTubeHose, lodSeg(10, 8), lodSeg(22, 14));
      const coilMesh = makeMesh(`hose_coil_${ci + 1}_${zi}`, coilGeo, matHose);
      coilMesh.position.set(0.01 * S, L.reelY, L.reelZ + zOff);
      animGroup.add(coilMesh);
      coilGeo.dispose();
    }
  }

  // 4. Lower-Left Brass Angle Shut-Off Valve, Red Handwheel & Pressure Gauge
  const valveX = -L.innerW * 0.30;
  const valveY = 0.17 * S;
  const valveZ = L.cabBackInnerZ + 0.08 * S;

  const valveBodyGeo = makeLatheProfile([
    [0, -0.036 * S], [0.026 * S, -0.036 * S], [0.032 * S, -0.012 * S],
    [0.032 * S, 0.018 * S], [0.022 * S, 0.036 * S], [0, 0.036 * S]
  ], lodSeg(12, 8));
  const valveBody = markNamedPart(makeMesh('shutoff_valve_body', valveBodyGeo, matBrass));
  valveBody.position.set(valveX, valveY, valveZ);
  animGroup.add(valveBody);
  valveBodyGeo.dispose();

  const wheelRimGeo = new THREE.TorusGeometry(0.056 * S, 0.010 * S, 8, lodSeg(16, 12));
  const valveWheel = markNamedPart(makeMesh('shutoff_valve_wheel', wheelRimGeo, matReel));
  valveWheel.position.set(valveX, valveY, valveZ + 0.048 * S);
  animGroup.add(valveWheel);
  wheelRimGeo.dispose();

  makeStrutBetween(
    'valve_stem',
    [valveX, valveY, valveZ],
    [valveX, valveY, valveZ + 0.050 * S],
    [0.009 * S, 0.009 * S],
    matBrass,
    { embed: 0.008 * S, radialSeg: 8, parent: animGroup }
  );
  for (const ang of [0, Math.PI * 0.5]) {
    const dx = Math.cos(ang) * 0.054 * S;
    const dy = Math.sin(ang) * 0.054 * S;
    makeStrutBetween(
      `valve_spoke_${ang === 0 ? 'h' : 'v'}`,
      [valveX - dx, valveY - dy, valveZ + 0.048 * S],
      [valveX + dx, valveY + dy, valveZ + 0.048 * S],
      [0.006 * S, 0.006 * S],
      matReel,
      { embed: 0.004 * S, radialSeg: 6, parent: animGroup }
    );
  }

  // Flexible supply hose connecting valve up to central reel hub
  const supplyCurveGeo = makeTaperedTube([
    [valveX, valveY + 0.028 * S, valveZ],
    [valveX - 0.02 * S, (valveY + L.reelY) * 0.52, L.reelZ - 0.03 * S],
    [0.01 * S, L.reelY, L.reelZ - 0.03 * S]
  ], [0.015 * S, 0.015 * S, 0.015 * S], lodSeg(14, 10), 8);
  const supplyHose = makeMesh('valve_supply_hose', supplyCurveGeo, matRubber);
  animGroup.add(supplyHose);
  supplyCurveGeo.dispose();

  // Pressure gauge mounted above valve with circular dial decal
  const gaugeBezelGeo = makeLatheProfile([
    [0, -0.014 * S], [L.rGauge, -0.014 * S], [L.rGauge * 1.04, 0.012 * S],
    [L.rGauge * 0.92, 0.014 * S], [0, 0.014 * S]
  ], lodSeg(16, 12));
  gaugeBezelGeo.rotateX(Math.PI / 2);
  const gaugeMesh = markNamedPart(makeMesh('pressure_gauge', gaugeBezelGeo, matBrass));
  gaugeMesh.position.set(valveX + 0.068 * S, valveY + 0.078 * S, valveZ + 0.012 * S);
  animGroup.add(gaugeMesh);
  gaugeBezelGeo.dispose();

  makeStrutBetween(
    'gauge_stem',
    [valveX + 0.012 * S, valveY + 0.020 * S, valveZ + 0.006 * S],
    [valveX + 0.068 * S, valveY + 0.078 * S, valveZ + 0.006 * S],
    [0.008 * S, 0.008 * S],
    matBrass,
    { embed: 0.008 * S, radialSeg: 8, parent: animGroup }
  );

  const matGaugeDecal = makeCanvasDecal('mat_pressure_gauge_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.46;
    ctx2d.fillStyle = '#F7F9FC';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#2E343D';
    ctx2d.lineWidth = 5;
    ctx2d.stroke();
    ctx2d.strokeStyle = '#2EA043';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.74, Math.PI * 0.85, Math.PI * 1.72);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#D9383A';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.74, Math.PI * 1.72, Math.PI * 2.15);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#1E232A';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx + r * 0.54, cy - r * 0.36);
    ctx2d.stroke();
    ctx2d.fillStyle = '#D9383A';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 7, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#2E343D';
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('BAR', cx, cy + r * 0.52, w * 0.55);
  }, { width: 128, height: 128, clipCircle: true, roughness: 0.22, metalness: 0.05 });

  mountSurfaceDecal('pressure_gauge_dial', gaugeMesh, matGaugeDecal, [L.rGauge * 1.72, L.rGauge * 1.72], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  // 5. Lower-Right Brass Jet Nozzle in Spring Cradle + Hose Tail
  const nozzleX = L.innerW * 0.32;
  const nozzleY = 0.23 * S;
  const nozzleZ = L.cabBackInnerZ + 0.105 * S;

  const nozzleGeo = makeLatheProfile([
    [0, -0.095 * S], [0.022 * S, -0.095 * S], [0.026 * S, -0.068 * S],
    [0.019 * S, -0.025 * S], [0.016 * S, 0.042 * S], [0.024 * S, 0.052 * S],
    [0.024 * S, 0.088 * S], [0.014 * S, 0.098 * S], [0, 0.098 * S]
  ], lodSeg(14, 10));
  const nozzleMesh = markNamedPart(makeMesh('brass_jet_nozzle', nozzleGeo, matBrass));
  nozzleMesh.position.set(nozzleX, nozzleY, nozzleZ);
  animGroup.add(nozzleMesh);
  nozzleGeo.dispose();

  const bumperGeo = new THREE.TorusGeometry(0.022 * S, 0.007 * S, 8, 12);
  bumperGeo.rotateX(Math.PI / 2);
  const nozzleBumper = makeMesh('nozzle_rubber_bumper', bumperGeo, matRubber);
  nozzleBumper.position.set(nozzleX, nozzleY + 0.072 * S, nozzleZ);
  animGroup.add(nozzleBumper);
  bumperGeo.dispose();

  makeStrutBetween(
    'nozzle_cradle_clip',
    [L.innerW * 0.5 + 0.012 * S, nozzleY, nozzleZ],
    [nozzleX + 0.012 * S, nozzleY, nozzleZ],
    [0.011 * S, 0.011 * S],
    matIron,
    { embed: 0.008 * S, radialSeg: 8, parent: animGroup }
  );

  const tailHoseGeo = makeTaperedTube([
    [nozzleX, nozzleY - 0.090 * S, nozzleZ],
    [nozzleX - 0.03 * S, nozzleY - 0.125 * S, L.reelZ + 0.02 * S],
    [0.01 * S + L.rReel * 0.72, L.reelY - L.rReel * 0.58, L.reelZ + 0.022 * S]
  ], [0.016 * S, 0.016 * S, 0.016 * S], lodSeg(14, 10), 8);
  const tailHose = makeMesh('nozzle_hose_tail', tailHoseGeo, matHose);
  animGroup.add(tailHose);
  tailHoseGeo.dispose();

  // 6. Articulated Hinged Break-Glass Door (Zeroed Rest Pose on door_l_pivot)
  const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [-L.cabW * 0.5, L.cabH * 0.5, L.cabFrontZ + 0.006 * S], {
    role: 'door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-110, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorOffset = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [0, -openAmount * 1.65, 0] });

  const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW, L.doorRailH, L.doorThick, 0.008 * S, 2, L.smooth));
  const topRail = markNamedPart(makeMesh('door_rail_top', railGeo, matBody));
  topRail.position.set(L.cabW * 0.5, L.cabH * 0.5 - L.doorRailH * 0.5, L.doorThick * 0.5);
  doorOffset.add(topRail);

  const botRail = markNamedPart(makeMesh('door_rail_bottom', railGeo, matBody));
  botRail.position.set(L.cabW * 0.5, -L.cabH * 0.5 + L.doorRailH * 0.5, L.doorThick * 0.5);
  doorOffset.add(botRail);
  railGeo.dispose();

  const stileH = L.cabH - L.doorRailH * 2 + 0.012 * S;
  const stileGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.doorStileW, stileH, L.doorThick - 0.004 * S, 0.007 * S, 2, L.smooth));
  const hingeStile = makeMesh('door_stile_hinge', stileGeo, matBody);
  hingeStile.position.set(L.doorStileW * 0.5, 0, L.doorThick * 0.5);
  doorOffset.add(hingeStile);

  const latchStile = makeMesh('door_stile_latch', stileGeo, matBody);
  latchStile.position.set(L.cabW - L.doorStileW * 0.5, 0, L.doorThick * 0.5);
  doorOffset.add(latchStile);
  stileGeo.dispose();

  // Clear tempered break-glass pane framed cleanly inside stiles & rails
  const glassW = L.cabW - L.doorStileW * 1.92;
  const glassH = L.cabH - L.doorRailH * 1.92;
  const glassGeo = new THREE.BoxGeometry(glassW, glassH, 0.006 * S);
  const glassPane = markNamedPart(makeMesh('door_break_glass', glassGeo, matGlass, false));
  glassPane.position.set(L.cabW * 0.5, 0, L.doorThick * 0.45);
  doorOffset.add(glassPane);
  glassGeo.dispose();

  // Twin barrel hinge knuckles bridging cabinet edge to door
  const hingeGeo = new THREE.CylinderGeometry(0.013 * S, 0.013 * S, 0.072 * S, 10);
  for (const [hi, hy] of [[1, L.cabH * 0.30], [2, -L.cabH * 0.30]]) {
    const knuckle = makeMesh(`door_hinge_knuckle_${hi}`, hingeGeo, matIron);
    knuckle.position.set(0, hy, 0.004 * S);
    doorOffset.add(knuckle);
  }
  hingeGeo.dispose();

  // Chrome cam latch & pull handle on right latch stile
  const latchPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.13 * S, 0.014 * S, 0.005 * S, 1, 2.8));
  const latchPlate = markNamedPart(makeMesh('door_latch_plate', latchPlateGeo, matIron));
  latchPlate.position.set(L.cabW - L.doorStileW * 0.5, -0.02 * S, L.doorThick + 0.005 * S);
  doorOffset.add(latchPlate);
  latchPlateGeo.dispose();

  const handlePts = [
    [L.cabW - L.doorStileW * 0.5, 0.026 * S, L.doorThick + 0.006 * S],
    [L.cabW - L.doorStileW * 0.5, 0.026 * S, L.doorThick + 0.036 * S],
    [L.cabW - L.doorStileW * 0.5, -0.066 * S, L.doorThick + 0.036 * S],
    [L.cabW - L.doorStileW * 0.5, -0.066 * S, L.doorThick + 0.006 * S]
  ];
  const handleGeo = makeTaperedTube(handlePts, 0.008 * S, 12, 8);
  const doorHandle = markNamedPart(makeMesh('door_pull_handle', handleGeo, matBrass));
  doorOffset.add(doorHandle);
  handleGeo.dispose();

  // Localized status LED dot on upper-right latch stile
  const ledGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
  const statusLed = makeMesh('door_status_led', ledGeo, matStrobe, false);
  statusLed.position.set(L.cabW - L.doorStileW * 0.5, L.cabH * 0.5 - L.doorRailH * 0.5, L.doorThick + 0.004 * S);
  doorOffset.add(statusLed);
  ledGeo.dispose();

  // High-contrast "FIRE HOSE" canvas stencil decal on opaque top door rail
  const matHeaderDecal = makeCanvasDecal('mat_fire_hose_header_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F7F9FC';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#B8232B';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(5, 5, w - 10, h - 10);
    ctx2d.fillStyle = '#B8232B';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('FIRE HOSE', w * 0.5, h * 0.52, w - 28);
  }, { width: 256, height: 64, roughness: 0.34, metalness: 0.05 });

  mountSurfaceDecal('door_header_sign', topRail, matHeaderDecal, [L.cabW * 0.62, L.doorRailH * 0.72], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: doorOffset
  });

  const matSubDecal = makeCanvasDecal('mat_break_glass_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1F242B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E5A924';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('EMERGENCY USE ONLY', w * 0.5, h * 0.52, w - 24);
  }, { width: 256, height: 48, roughness: 0.38, metalness: 0.05 });

  mountSurfaceDecal('door_footer_sign', botRail, matSubDecal, [L.cabW * 0.58, L.doorRailH * 0.56], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: doorOffset
  });

  // 7. Structure Knob: Top Emergency Alarm Strobe Beacon, Conduit & Side Break-Glass Hammer
  if (hasAlarmStrobe) {
    const strobeX = L.cabW * 0.24;
    const strobeY = L.cabH + 0.024 * S;
    const strobeZ = L.cabCenterZ + 0.01 * S;

    const strobeBaseGeo = makeLatheProfile([
      [0, 0], [0.054 * S, 0], [0.054 * S, 0.028 * S],
      [0.044 * S, 0.036 * S], [0, 0.036 * S]
    ], lodSeg(14, 10));
    const strobeBase = markNamedPart(makeMesh('alarm_strobe_base', strobeBaseGeo, matIron));
    strobeBase.position.set(strobeX, strobeY, strobeZ);
    animGroup.add(strobeBase);
    strobeBaseGeo.dispose();

    const domeGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
      [0, 0.032 * S], [0.040 * S, 0.032 * S], [0.038 * S, 0.088 * S],
      [0.024 * S, 0.112 * S], [0, 0.118 * S]
    ], 10)));
    const strobeDome = markNamedPart(makeMesh('alarm_strobe_dome', domeGeo, matStrobe, false));
    strobeDome.position.set(strobeX, strobeY, strobeZ);
    animGroup.add(strobeDome);
    domeGeo.dispose();

    const cageRingGeo = new THREE.TorusGeometry(0.046 * S, 0.0045 * S, 6, 14);
    cageRingGeo.rotateX(Math.PI / 2);
    const cageRing = makeMesh('alarm_strobe_cage', cageRingGeo, matBrass);
    cageRing.position.set(strobeX, strobeY + 0.072 * S, strobeZ);
    animGroup.add(cageRing);
    cageRingGeo.dispose();

    const conduitGeo = makeTaperedTube([
      [strobeX + 0.046 * S, strobeY + 0.018 * S, strobeZ],
      [L.cabW * 0.44, strobeY + 0.018 * S, strobeZ],
      [L.cabW * 0.44, L.cabH - 0.012 * S, strobeZ]
    ], 0.009 * S, 10, 8);
    const conduitMesh = makeMesh('alarm_conduit_pipe', conduitGeo, matIron);
    animGroup.add(conduitMesh);
    conduitGeo.dispose();

    // Right-side break-glass emergency hammer mounted in clip
    const hammerX = L.cabW * 0.5 + 0.024 * S;
    const hammerY = L.cabH * 0.48;
    const hammerZ = L.cabCenterZ + 0.02 * S;

    const hammerHeadGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-0.048 * S, 0.014 * S], [0.048 * S, 0.014 * S], [0.028 * S, -0.014 * S], [-0.028 * S, -0.014 * S]],
      0.022 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }
    ));
    const hammerHead = markNamedPart(makeMesh('break_glass_hammer_head', hammerHeadGeo, matReel));
    hammerHead.position.set(hammerX, hammerY + 0.056 * S, hammerZ);
    hammerHead.rotation.y = Math.PI / 2;
    animGroup.add(hammerHead);
    hammerHeadGeo.dispose();

    makeStrutBetween(
      'break_glass_hammer_handle',
      [hammerX, hammerY + 0.056 * S, hammerZ],
      [hammerX, hammerY - 0.092 * S, hammerZ],
      [0.008 * S, 0.010 * S],
      matRubber,
      { embed: 0.006 * S, radialSeg: 8, parent: animGroup }
    );

    makeStrutBetween(
      'hammer_wall_clip',
      [L.cabW * 0.5 - 0.010 * S, hammerY - 0.012 * S, hammerZ],
      [hammerX + 0.008 * S, hammerY - 0.012 * S, hammerZ],
      [0.010 * S, 0.010 * S],
      matIron,
      { embed: 0.006 * S, radialSeg: 8, parent: animGroup }
    );
  }

  // 8. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, 0.14 * S, L.cabBackInnerZ + L.recessD * 0.52], [0, 0, 0], {
    accepts: ['tool', 'pickup', 'prop_small']
  });
  addSocket('slot_1', animGroup, [L.innerW * 0.24, 0.06 * S, L.cabBackInnerZ + L.recessD * 0.50], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('top_stack', animGroup, [-L.cabW * 0.16, L.cabH + 0.026 * S, L.cabCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });

  addAutoCollider([bodyMesh, flangeMesh, topCapMesh], {
    name: 'col_cabinet_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([topRail, botRail, hingeStile, latchStile], {
    name: 'col_cabinet_door',
    type: 'box',
    parentNode: doorOffset,
    layer: 'mechanism'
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