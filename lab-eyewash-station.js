// Asset: lab_eyewash_station | Pack: hospital_clinic | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture (campus_public_fixture / clinical_lab_pro) | Rig: hinge_mechanism
// Features: Hollow stainless bowl, dual aerated nozzles + flip-off dust caps, hinged push paddle, optional overhead drench shower & foot treadle

export const meta = {
  id: 'lab_eyewash_station',
  name: 'Laboratory Eye Washer',
  pack: 'hospital_clinic',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.55,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_safety_station', 'articulated_lever', 'customizable_colorway'],
  sceneTags: ['laboratory', 'eyewash', 'safety', 'clinical', 'hospital', 'emergency', 'fixture'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the stainless eyewash basin for water spray VFX or status indicators',
    top_stack: 'Top cap of the emergency signage header for optional warning strobes or sensors',
    slot_1: 'Rear water supply inlet flange for modular laboratory pipe hookups'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'safety_yellow',
      options: ['safety_yellow', 'clinical_steel', 'biohazard_green']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    stationHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.04,
      min: 0.90,
      max: 1.18,
      step: 0.04
    },
    hasOverheadShower: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasFootPedal: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    activateAmount: {
      type: 'number',
      group: 'state',
      default: 0.0,
      min: 0.0,
      max: 1.0,
      step: 0.2
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Full Safety Combo Station',
      values: { colorway: 'safety_yellow', accentColor: '', stationHeight: 1.04, hasOverheadShower: true, hasFootPedal: true, activateAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Pedestal Eyewash',
      values: { colorway: 'clinical_steel', accentColor: '', stationHeight: 0.90, hasOverheadShower: false, hasFootPedal: false, activateAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Active Tall Combo Station',
      values: { colorway: 'biohazard_green', accentColor: '', stationHeight: 1.18, hasOverheadShower: true, hasFootPedal: true, activateAmount: 0.8, nightMode: false }
    },
    night_or_state: {
      label: 'Night Emergency Beacon',
      values: { colorway: 'safety_yellow', accentColor: '#00E5FF', stationHeight: 1.04, hasOverheadShower: true, hasFootPedal: false, activateAmount: 0.6, nightMode: true }
    },
    alt_silhouette: {
      label: 'Foot-Treadle Pedestal Unit',
      values: { colorway: 'clinical_steel', accentColor: '#24D17E', stationHeight: 0.96, hasOverheadShower: false, hasFootPedal: true, activateAmount: 0.4, nightMode: false }
    }
  },
  relatedAssets: [
    'lab_fume_hood',
    'chemical_storage_cabinet',
    'biohazard_waste_bin',
    'lab_first_aid_kit'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeBeveledExtrude, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['safety_yellow', 'clinical_steel', 'biohazard_green'], 'safety_yellow');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const stationHeight = clamp(options.stationHeight, 0.90, 1.18, 1.04);
  const hasOverheadShower = options.hasOverheadShower !== undefined ? Boolean(options.hasOverheadShower) : true;
  const hasFootPedal = options.hasFootPedal !== undefined ? Boolean(options.hasFootPedal) : true;
  const activateAmount = clamp(options.activateAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, stationHeight, hasOverheadShower, hasFootPedal, activateAmount, nightMode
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
    safety_yellow:   { paint: '#F2B705', steel: '#C8D3DE', iron: '#353D47', brass: '#D4A24C', safety: '#1F8F5B', rubber: '#262B33', beacon: '#00E5FF', water: '#5FE3FF' },
    clinical_steel:  { paint: '#E8EFF5', steel: '#C2CDD8', iron: '#3A434E', brass: '#C9A45B', safety: '#249E63', rubber: '#2C323B', beacon: '#00E5FF', water: '#6BE8FF' },
    biohazard_green: { paint: '#228B59', steel: '#C5D0DB', iron: '#2F363F', brass: '#D9A74A', safety: '#F5C518', rubber: '#252A32', beacon: '#FF9E2C', water: '#62E6FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.safety_yellow;
  const beaconHex = resolveHex(accentColor, pal.beacon);
  const waterHex = resolveHex(accentColor, pal.water);

  const S = 1.0;
  const rBase = 0.165 * S;
  const baseH = 0.044 * S;
  const rPipe = 0.030 * S;
  const pipeZ = -0.095 * S;
  const bowlZ = 0.085 * S;
  const rBowl = 0.205 * S;
  const bowlH = 0.132 * S;
  const bowlRimY = stationHeight * S;
  const bowlBotY = bowlRimY - bowlH;
  const valveY = bowlBotY - 0.078 * S;
  const inletY = 0.48 * S;
  const signY = bowlRimY + 0.34 * S;
  const signW = 0.36 * S;
  const signH = 0.22 * S;
  const showerTopY = bowlRimY + 1.06 * S;
  const showerReachZ = 0.24 * S;
  const rShowerBell = 0.108 * S;
  const rNozzle = 0.024 * S;
  const nozzleSpanX = 0.086 * S;
  const nozzleY = bowlBotY + 0.105 * S;
  const rGauge = 0.042 * S;

  const L = strictLayout({
    S, rBase, baseH, rPipe, pipeZ, bowlZ, rBowl, bowlH, bowlRimY, bowlBotY,
    valveY, inletY, signY, signW, signH, showerTopY, showerReachZ,
    rShowerBell, rNozzle, nozzleSpanX, nozzleY, rGauge,
    hasOverheadShower: hasOverheadShower ? 1 : 0,
    hasFootPedal: hasFootPedal ? 1 : 0
  });

  const smooth = clamp(roleProfile.smoothness, 2.2, 2.65, 2.45);
  const weather = roleProfile.weatheringPreset || 'subtle';

  const matPaint = makeMat('mat_eyewash_paint', 'primary_surface', {
    color: pal.paint, roughness: 0.42, metalness: 0.08, weathering: weather
  });
  const matSafety = makeMat('mat_eyewash_safety', 'secondary_trim', {
    color: pal.safety, roughness: 0.44, metalness: 0.06, weathering: weather
  });
  const matSteel = makeMat('mat_eyewash_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, weathering: weather
  });
  const matIron = makeMat('mat_eyewash_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.38, metalness: 0.52, hdrMetalness: 0.84, weathering: weather
  });
  const matBrass = makeMat('mat_eyewash_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_eyewash_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matBeacon = makeMat('mat_eyewash_beacon', 'emissive_core', {
    color: beaconHex, roughness: 0.12, metalness: 0.10,
    emissive: beaconHex, emissiveIntensity: nightMode ? 1.65 : 0.22,
    dayEmissive: beaconHex, dayEmissiveIntensity: 0.22,
    nightEmissive: beaconHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });
  const matWater = makeMat('mat_eyewash_water', 'glass_clear', {
    color: waterHex, roughness: 0.10, metalness: 0.05,
    transparent: true, opacity: 0.72, depthWrite: false,
    emissive: waterHex, emissiveIntensity: nightMode ? 0.55 : 0.12,
    dayEmissive: waterHex, dayEmissiveIntensity: 0.12,
    nightEmissive: waterHex, nightEmissiveIntensity: 0.55
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.safety_yellow;
    const bHex = rHex(applied.accentColor, p.beacon);
    const wHex = rHex(applied.accentColor, p.water);
    if (matByName.mat_eyewash_paint) matByName.mat_eyewash_paint.color.set(p.paint);
    if (matByName.mat_eyewash_safety) matByName.mat_eyewash_safety.color.set(p.safety);
    if (matByName.mat_eyewash_steel) matByName.mat_eyewash_steel.color.set(p.steel);
    if (matByName.mat_eyewash_iron) matByName.mat_eyewash_iron.color.set(p.iron);
    if (matByName.mat_eyewash_brass) matByName.mat_eyewash_brass.color.set(p.brass);
    if (matByName.mat_eyewash_rubber) matByName.mat_eyewash_rubber.color.set(p.rubber);
    if (matByName.mat_eyewash_beacon) {
      matByName.mat_eyewash_beacon.color.set(bHex);
      setDayEmissive(matByName.mat_eyewash_beacon, bHex, 0.22);
      setNightEmissive(matByName.mat_eyewash_beacon, bHex, 1.65);
    }
    if (matByName.mat_eyewash_water) {
      matByName.mat_eyewash_water.color.set(wHex);
      setDayEmissive(matByName.mat_eyewash_water, wHex, 0.12);
      setNightEmissive(matByName.mat_eyewash_water, wHex, 0.55);
    }
  });

  // 1. Heavy Floor Flange Base + Anchor Bolts
  const baseGeo = makeLatheProfile([
    [0, 0], [L.rBase, 0], [L.rBase, 0.018 * S], [L.rBase * 0.86, 0.026 * S],
    [L.rBase * 0.42, L.baseH], [L.rPipe * 1.48, L.baseH + 0.036 * S], [0, L.baseH + 0.036 * S]
  ], 18);
  const baseFlange = markNamedPart(makeMesh('eyewash_base_flange', baseGeo, matIron));
  baseFlange.position.set(0, 0, L.pipeZ);
  animGroup.add(baseFlange);
  baseGeo.dispose();

  const boltGeo = new THREE.CylinderGeometry(0.012 * S, 0.012 * S, 0.020 * S, 6);
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
    const bolt = makeMesh(`eyewash_anchor_bolt_${i + 1}`, boltGeo, matSteel);
    bolt.position.set(Math.cos(ang) * L.rBase * 0.74, 0.024 * S, L.pipeZ + Math.sin(ang) * L.rBase * 0.74);
    animGroup.add(bolt);
  }
  boltGeo.dispose();

  // 2. Main Vertical Stanchion Pipe & Flanged Couplings
  const topColumnY = hasOverheadShower ? L.showerTopY : (L.signY + L.signH * 0.5 + 0.06 * S);
  const columnGeo = makeLatheProfile([
    [0, 0.02 * S], [L.rPipe, 0.02 * S], [L.rPipe, topColumnY], [0, topColumnY]
  ], 14);
  const columnMesh = markNamedPart(makeMesh('eyewash_stanchion_pipe', columnGeo, matPaint));
  columnMesh.position.set(0, 0, L.pipeZ);
  animGroup.add(columnMesh);
  columnGeo.dispose();

  const collarGeo = makeLatheProfile([
    [0, 0], [L.rPipe * 1.44, 0], [L.rPipe * 1.44, 0.042 * S], [0, 0.042 * S]
  ], 14);
  const collarYs = [L.inletY - 0.021 * S, L.valveY - 0.021 * S, L.signY - L.signH * 0.62];
  for (const [ci, cy] of collarYs.entries()) {
    const col = makeMesh(`eyewash_pipe_collar_${ci + 1}`, collarGeo, matIron);
    col.position.set(0, cy, L.pipeZ);
    animGroup.add(col);
  }
  if (!hasOverheadShower) {
    const capGeo = makeLatheProfile([
      [0, 0], [L.rPipe * 1.38, 0], [L.rPipe * 1.38, 0.022 * S], [L.rPipe * 1.15, 0.038 * S], [0, 0.044 * S]
    ], 14);
    const capMesh = makeMesh('eyewash_column_cap', capGeo, matIron);
    capMesh.position.set(0, topColumnY - 0.008 * S, L.pipeZ);
    animGroup.add(capMesh);
    capGeo.dispose();
  }
  collarGeo.dispose();

  // 3. Rear Water Supply Inlet Tee, Shut-Off Nut & Pressure Gauge (Back 3/4 Polish)
  makeStrutBetween('eyewash_rear_inlet_pipe', [0, L.inletY, L.pipeZ], [0, L.inletY, L.pipeZ - 0.115 * S], 0.022 * S, matIron, { parent: animGroup, embed: 0.015 * S });
  const inletFlangeGeo = makeLatheProfile([
    [0, 0], [0.056 * S, 0], [0.056 * S, 0.018 * S], [0.036 * S, 0.024 * S], [0, 0.024 * S]
  ], 12);
  const inletFlange = markNamedPart(makeMesh('eyewash_inlet_flange', inletFlangeGeo, matBrass));
  inletFlange.rotation.x = -Math.PI * 0.5;
  inletFlange.position.set(0, L.inletY, L.pipeZ - 0.115 * S);
  animGroup.add(inletFlange);
  inletFlangeGeo.dispose();

  makeStrutBetween('eyewash_gauge_stem', [0, L.inletY + 0.015 * S, L.pipeZ - 0.065 * S], [0, L.inletY + 0.088 * S, L.pipeZ - 0.065 * S], 0.010 * S, matBrass, { parent: animGroup, embed: 0.012 * S });
  const gaugeBodyGeo = makeLatheProfile([
    [0, 0], [L.rGauge, 0], [L.rGauge * 1.06, 0.016 * S], [L.rGauge * 1.06, 0.032 * S], [L.rGauge * 0.94, 0.036 * S], [0, 0.036 * S]
  ], 16);
  const gaugeMesh = markNamedPart(makeMesh('eyewash_pressure_gauge', gaugeBodyGeo, matSteel));
  gaugeMesh.rotation.x = -Math.PI * 0.5;
  gaugeMesh.position.set(0, L.inletY + 0.112 * S, L.pipeZ - 0.048 * S);
  animGroup.add(gaugeMesh);
  gaugeBodyGeo.dispose();

  const matGaugeDecal = makeCanvasDecal('mat_eyewash_gauge_decal', (ctx2d, w, h) => {
    const cx = w * 0.5, cy = h * 0.5, r = w * 0.45;
    ctx2d.fillStyle = '#F6F9FC';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#1E8E5A';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.78, Math.PI * 0.85, Math.PI * 1.85);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#D9383A';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.78, Math.PI * 1.85, Math.PI * 2.15);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#222831';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx + r * 0.48, cy - r * 0.46);
    ctx2d.stroke();
    ctx2d.fillStyle = '#222831';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 8, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('PSI', cx, cy + r * 0.56, w * 0.5);
  }, { width: 128, height: 128, roughness: 0.18, metalness: 0.05, clipCircle: true });
  mountSurfaceDecal('eyewash_gauge_face', gaugeMesh, matGaugeDecal, [L.rGauge * 1.72, L.rGauge * 1.72], {
    face: '-z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // 4. Cantilevered Valve Manifold, Stay-Open Ball Valve & P-Trap Drain
  makeStrutBetween('eyewash_supply_arm', [0, L.valveY, L.pipeZ], [0, L.valveY, L.bowlZ], 0.024 * S, matPaint, { parent: animGroup, embed: 0.018 * S });
  const manifoldBlock = markNamedPart(makeMesh('eyewash_valve_manifold', bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.074 * S, 0.095 * S, 0.014 * S, 2, smooth)), matBrass));
  manifoldBlock.position.set(0, L.valveY, L.bowlZ);
  animGroup.add(manifoldBlock);

  makeStrutBetween('eyewash_bowl_riser', [0, L.valveY + 0.02 * S, L.bowlZ], [0, L.bowlBotY + 0.03 * S, L.bowlZ], 0.026 * S, matSteel, { parent: animGroup, embed: 0.015 * S });

  const drainTrapGeo = makeTaperedTube([
    [0, L.bowlBotY + 0.01 * S, L.bowlZ - 0.02 * S],
    [0, L.valveY - 0.068 * S, L.bowlZ - 0.02 * S],
    [0, L.valveY - 0.095 * S, L.bowlZ - 0.075 * S],
    [0, L.valveY - 0.052 * S, L.pipeZ + 0.01 * S]
  ], 0.018 * S, 18, 10);
  const drainTrap = markNamedPart(makeMesh('eyewash_drain_ptrap', drainTrapGeo, matSteel));
  animGroup.add(drainTrap);
  drainTrapGeo.dispose();

  // 5. Hollow Double-Walled Stainless Eyewash Basin + Drain Strainer
  const bowlGeo = makeLatheProfile([
    [0, 0],
    [0.054 * S, 0],
    [0.095 * S, 0.018 * S],
    [L.rBowl * 0.84, 0.056 * S],
    [L.rBowl, L.bowlH - 0.016 * S],
    [L.rBowl + 0.008 * S, L.bowlH],
    [L.rBowl - 0.006 * S, L.bowlH + 0.008 * S],
    [L.rBowl - 0.020 * S, L.bowlH - 0.004 * S],
    [L.rBowl * 0.78, 0.064 * S],
    [0.068 * S, 0.034 * S],
    [0, 0.032 * S]
  ], 24);
  const bowlMesh = markNamedPart(makeMesh('eyewash_stainless_basin', bowlGeo, matSteel));
  bowlMesh.position.set(0, L.bowlBotY, L.bowlZ);
  animGroup.add(bowlMesh);
  bowlGeo.dispose();

  const strainerGeo = makeLatheProfile([
    [0, 0], [0.044 * S, 0], [0.044 * S, 0.009 * S], [0, 0.009 * S]
  ], 14);
  const strainerMesh = makeMesh('eyewash_drain_strainer', strainerGeo, matIron);
  strainerMesh.position.set(0, L.bowlBotY + 0.036 * S, L.bowlZ);
  animGroup.add(strainerMesh);
  strainerGeo.dispose();

  // 6. Dual Aerated Spray Heads + Hinged Flip-Off Dust Caps
  const hubStem = makeMesh('eyewash_nozzle_hub', makeRoundedBox(0.056 * S, 0.042 * S, 0.048 * S, 0.010 * S, 2, smooth), matBrass);
  hubStem.position.set(0, L.bowlBotY + 0.054 * S, L.bowlZ - 0.018 * S);
  animGroup.add(hubStem);

  const nozzleBodyGeo = makeLatheProfile([
    [0, 0], [0.014 * S, 0], [0.016 * S, 0.024 * S], [L.rNozzle, 0.034 * S], [L.rNozzle, 0.054 * S], [0, 0.054 * S]
  ], 14);
  const bumperGeo = makeLatheProfile([
    [0, 0], [L.rNozzle * 1.24, 0], [L.rNozzle * 1.28, 0.012 * S], [L.rNozzle * 1.18, 0.022 * S], [0, 0.022 * S]
  ], 14);
  const capDomeGeo = makeLatheProfile([
    [0, 0], [L.rNozzle * 1.18, 0], [L.rNozzle * 1.12, 0.016 * S], [L.rNozzle * 0.65, 0.024 * S], [0, 0.026 * S]
  ], 14);

  for (const sgn of [-1, 1]) {
    const side = sgn > 0 ? 'l' : 'r';
    const nx = sgn * L.nozzleSpanX;
    const nz = L.bowlZ - 0.014 * S;

    const branchGeo = makeTaperedTube([
      [0, L.bowlBotY + 0.056 * S, L.bowlZ - 0.018 * S],
      [sgn * L.nozzleSpanX * 0.62, L.bowlBotY + 0.062 * S, nz],
      [nx, L.nozzleY - 0.038 * S, nz]
    ], 0.011 * S, 12, 10);
    const branch = makeMesh(`eyewash_nozzle_branch_${side}`, branchGeo, matSteel);
    animGroup.add(branch);
    branchGeo.dispose();

    const nozzle = markNamedPart(makeMesh(`eyewash_spray_head_${side}`, nozzleBodyGeo, matSteel));
    nozzle.position.set(nx, L.nozzleY - 0.044 * S, nz);
    animGroup.add(nozzle);

    const bumper = makeMesh(`eyewash_eye_bumper_${side}`, bumperGeo, matSafety);
    bumper.position.set(nx, L.nozzleY - 0.008 * S, nz);
    animGroup.add(bumper);

    const capPivot = markNamedPart(mountPivotAtLocal(`cap_${side}_pivot`, animGroup, [nx, L.nozzleY + 0.014 * S, nz - L.rNozzle * 1.12], {
      role: 'dust_cap_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-110, 0] },
      defaultOpenRatio: activateAmount
    }));
    const capOff = makeOffsetGroup(capPivot, `cap_${side}_offset`, { rot: [-activateAmount * 1.65, 0, 0] });
    const capMesh = makeMesh(`eyewash_dust_cap_${side}`, capDomeGeo, matPaint);
    capMesh.position.set(0, 0, L.rNozzle * 1.12);
    const capTab = makeMesh(`eyewash_cap_tab_${side}`, makeRoundedBox(0.014 * S, 0.008 * S, 0.022 * S, 0.003 * S, 1, 2.5), matPaint);
    capTab.position.set(0, 0.004 * S, L.rNozzle * 2.18);
    capOff.add(capMesh, capTab);

    if (activateAmount > 0.15) {
      const arcH = (0.085 + activateAmount * 0.065) * S;
      const waterArcGeo = makeTaperedTube([
        [nx, L.nozzleY + 0.008 * S, nz],
        [nx * 0.68, L.nozzleY + arcH, nz + 0.032 * S],
        [nx * 0.34, L.nozzleY + arcH * 0.72, nz + 0.068 * S],
        [nx * 0.18, L.bowlBotY + 0.042 * S, L.bowlZ + 0.048 * S]
      ], [0.008 * S, 0.013 * S, 0.014 * S, 0.018 * S], 14, 8);
      const waterArc = makeMesh(`eyewash_water_stream_${side}`, waterArcGeo, matWater, false);
      waterArc.userData.allowFloat = true;
      animGroup.add(waterArc);
      waterArcGeo.dispose();
    }
  }
  nozzleBodyGeo.dispose();
  bumperGeo.dispose();
  capDomeGeo.dispose();

  // 7. Articulated Side Push Paddle (lever_pivot)
  const valveShaftX = -(L.rBowl + 0.032 * S);
  makeStrutBetween('eyewash_valve_shaft', [-0.04 * S, L.valveY, L.bowlZ], [valveShaftX, L.valveY, L.bowlZ], 0.015 * S, matBrass, { parent: animGroup, embed: 0.015 * S });
  const shaftBossGeo = makeLatheProfile([[0, 0], [0.026 * S, 0], [0.026 * S, 0.034 * S], [0, 0.034 * S]], 12);
  const shaftBoss = makeMesh('eyewash_valve_boss', shaftBossGeo, matIron);
  shaftBoss.rotation.z = Math.PI * 0.5;
  shaftBoss.position.set(valveShaftX + 0.028 * S, L.valveY, L.bowlZ);
  animGroup.add(shaftBoss);
  shaftBossGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [valveShaftX, L.valveY, L.bowlZ], {
    role: 'push_paddle',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-48, 0] },
    defaultOpenRatio: activateAmount
  }));
  const leverOff = makeOffsetGroup(leverPivot, 'lever_push_offset', { rot: [-activateAmount * 0.72, 0, 0] });

  const leverArmGeo = makeTaperedTube([
    [0, 0, 0],
    [-0.018 * S, 0.075 * S, 0.012 * S],
    [-0.022 * S, L.bowlRimY - L.valveY + 0.015 * S, 0.018 * S]
  ], 0.012 * S, 12, 10);
  const leverArm = makeMesh('eyewash_paddle_arm', leverArmGeo, matSteel);
  leverOff.add(leverArm);
  leverArmGeo.dispose();

  const paddleH = 0.145 * S;
  const paddleW = 0.125 * S;
  const paddlePts = [
    [-paddleW * 0.42, -paddleH * 0.5],
    [paddleW * 0.42, -paddleH * 0.5],
    [paddleW * 0.50, paddleH * 0.35],
    [paddleW * 0.38, paddleH * 0.5],
    [-paddleW * 0.38, paddleH * 0.5],
    [-paddleW * 0.50, paddleH * 0.35]
  ];
  const paddleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(paddlePts, 0.022 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2 }));
  const paddleMesh = markNamedPart(makeMesh('eyewash_push_paddle', paddleGeo, matPaint));
  paddleMesh.position.set(-0.022 * S, L.bowlRimY - L.valveY + 0.068 * S, 0.018 * S);
  leverOff.add(paddleMesh);
  paddleGeo.dispose();

  const matPushDecal = makeCanvasDecal('mat_eyewash_push_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1F8F5B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#FFFFFF';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 54px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('PUSH', w * 0.5, h * 0.52, w - 36);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.04, transparent: false });
  mountSurfaceDecal('eyewash_push_label', paddleMesh, matPushDecal, [paddleW * 0.78, paddleH * 0.42], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: leverOff
  });

  // 8. Emergency Safety Signboard + U-Bolt Clamps + Status Beacon
  const signFrameGeo = bakeConvexEdgeHighlight(makeRecessedPanel(L.signW, L.signH, 0.028 * S, 0.018 * S, 0.008 * S, 0.006 * S, { upAxis: '+z' }));
  const signFrame = markNamedPart(makeMesh('eyewash_safety_sign', signFrameGeo, matSafety));
  signFrame.position.set(0, L.signY, L.pipeZ + L.rPipe + 0.016 * S);
  animGroup.add(signFrame);
  signFrameGeo.dispose();

  const matSignDecal = makeCanvasDecal('mat_eyewash_sign_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F7FAF8';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#1B8A56';
    ctx2d.fillRect(0, 0, w, h * 0.34);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('EMERGENCY EYEWASH', w * 0.5, h * 0.18, w - 32);

    ctx2d.strokeStyle = '#1B8A56';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.ellipse(w * 0.30, h * 0.65, 58, 30, 0, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#1B8A56';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.30, h * 0.65, 16, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.fillStyle = '#0E9CE0';
    for (const dx of [-24, 0, 24]) {
      ctx2d.beginPath();
      ctx2d.arc(w * 0.68 + dx, h * 0.72, 10, 0, Math.PI * 2);
      ctx2d.fill();
    }
    ctx2d.strokeStyle = '#1B8A56';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.68, h * 0.44);
    ctx2d.lineTo(w * 0.68, h * 0.60);
    ctx2d.moveTo(w * 0.60, h * 0.52);
    ctx2d.lineTo(w * 0.76, h * 0.52);
    ctx2d.stroke();
  }, { width: 512, height: 256, roughness: 0.34, metalness: 0.04, transparent: false });
  mountSurfaceDecal('eyewash_sign_graphic', signFrame, matSignDecal, [L.signW - 0.044 * S, L.signH - 0.044 * S], {
    face: '+z', insideRecess: true, recessDepth: 0.008 * S, surfaceOffset: 0.003 * S, parent: animGroup
  });

  for (const [ci, cyOff] of [[1, -0.055 * S], [2, 0.055 * S]]) {
    const clampBracket = makeMesh(`eyewash_sign_clamp_${ci}`, makeRoundedBox(0.088 * S, 0.026 * S, 0.072 * S, 0.006 * S, 1, 2.6), matIron);
    clampBracket.position.set(0, L.signY + cyOff, L.pipeZ);
    animGroup.add(clampBracket);
  }

  const beaconBase = makeMesh('eyewash_beacon_collar', makeLatheProfile([[0, 0], [0.036 * S, 0], [0.032 * S, 0.024 * S], [0, 0.024 * S]], 14), matIron);
  beaconBase.position.set(0, L.signY + L.signH * 0.5, L.pipeZ + L.rPipe + 0.016 * S);
  const beaconDome = markNamedPart(makeMesh('eyewash_status_beacon', makeLatheProfile([
    [0, 0], [0.028 * S, 0], [0.029 * S, 0.028 * S], [0.020 * S, 0.046 * S], [0, 0.052 * S]
  ], 14), matBeacon, false));
  beaconDome.position.set(0, L.signY + L.signH * 0.5 + 0.020 * S, L.pipeZ + L.rPipe + 0.016 * S);
  animGroup.add(beaconBase, beaconDome);

  // 9. Optional Overhead Emergency Drench Shower + Articulated Pull-Rod
  if (hasOverheadShower) {
    const gooseneckGeo = makeTaperedTube([
      [0, L.showerTopY - 0.02 * S, L.pipeZ],
      [0, L.showerTopY + 0.085 * S, L.pipeZ + 0.02 * S],
      [0, L.showerTopY + 0.115 * S, L.pipeZ + 0.14 * S],
      [0, L.showerTopY + 0.105 * S, L.showerReachZ],
      [0, L.showerTopY - 0.03 * S, L.showerReachZ]
    ], 0.024 * S, 20, 12);
    const gooseneck = markNamedPart(makeMesh('eyewash_shower_arm', gooseneckGeo, matPaint));
    animGroup.add(gooseneck);
    gooseneckGeo.dispose();

    const showerBellGeo = makeLatheProfile([
      [0, 0],
      [L.rShowerBell, 0],
      [L.rShowerBell * 0.96, 0.026 * S],
      [L.rShowerBell * 0.42, 0.115 * S],
      [0.032 * S, 0.145 * S],
      [0, 0.145 * S]
    ], 18);
    const showerBell = markNamedPart(makeMesh('eyewash_drench_head', showerBellGeo, matPaint));
    showerBell.position.set(0, L.showerTopY - 0.155 * S, L.showerReachZ);
    animGroup.add(showerBell);
    showerBellGeo.dispose();

    const sprayDisc = makeMesh('eyewash_shower_spray_disc', makeLatheProfile([[0, 0], [L.rShowerBell * 0.88, 0], [L.rShowerBell * 0.88, 0.008 * S], [0, 0.008 * S]], 16), matSteel);
    sprayDisc.position.set(0, L.showerTopY - 0.160 * S, L.showerReachZ);
    animGroup.add(sprayDisc);

    const showerValveBody = makeMesh('eyewash_shower_valve', makeRoundedBox(0.072 * S, 0.064 * S, 0.078 * S, 0.012 * S, 2, smooth), matBrass);
    showerValveBody.position.set(0, L.showerTopY + 0.105 * S, L.pipeZ + 0.14 * S);
    animGroup.add(showerValveBody);

    const showerPivot = markNamedPart(mountPivotAtLocal('shower_lever_pivot', animGroup, [0.042 * S, L.showerTopY + 0.105 * S, L.pipeZ + 0.14 * S], {
      role: 'shower_pull_valve',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [0, 38] },
      defaultOpenRatio: activateAmount
    }));
    const showerOff = makeOffsetGroup(showerPivot, 'shower_lever_offset', { rot: [activateAmount * 0.48, 0, 0] });

    const leverBar = makeMesh('eyewash_shower_crank', makeRoundedBox(0.165 * S, 0.020 * S, 0.024 * S, 0.006 * S, 1, 2.5), matSteel);
    leverBar.position.set(0.078 * S, 0, 0);
    showerOff.add(leverBar);

    const rodDrop = 0.62 * S;
    makeStrutBetween('eyewash_pull_rod', [0.148 * S, 0, 0], [0.148 * S, -rodDrop, 0], 0.008 * S, matSteel, { parent: showerOff, embed: 0.010 * S });

    const triOuter = [[-0.085 * S, -0.095 * S], [0.085 * S, -0.095 * S], [0, 0.032 * S]];
    const triHole = [[0, -0.006 * S], [0.052 * S, -0.070 * S], [-0.052 * S, -0.070 * S]];
    const triGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(triOuter, 0.018 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 2, holes: [triHole] }));
    const pullHandle = markNamedPart(makeMesh('eyewash_pull_triangle', triGeo, matPaint));
    pullHandle.position.set(0.148 * S, -rodDrop - 0.016 * S, 0);
    showerOff.add(pullHandle);
    triGeo.dispose();
  }

  // 10. Optional Floor Foot Treadle Pedal + Linkage Rod
  if (hasFootPedal) {
    const pedalBracket = makeMesh('eyewash_pedal_bracket', makeRoundedBox(0.084 * S, 0.068 * S, 0.092 * S, 0.010 * S, 2, smooth), matIron);
    pedalBracket.position.set(0, 0.078 * S, L.pipeZ + 0.055 * S);
    animGroup.add(pedalBracket);

    const pedalPivot = markNamedPart(mountPivotAtLocal('pedal_pivot', animGroup, [0, 0.082 * S, L.pipeZ + 0.088 * S], {
      role: 'foot_pedal',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [0, 26] },
      defaultOpenRatio: activateAmount
    }));
    const pedalOff = makeOffsetGroup(pedalPivot, 'pedal_press_offset', { rot: [activateAmount * 0.34, 0, 0] });

    const pedalArm = makeMesh('eyewash_pedal_arm', makeRoundedBox(0.044 * S, 0.022 * S, 0.165 * S, 0.006 * S, 1, 2.5), matPaint);
    pedalArm.position.set(0, 0, 0.082 * S);
    const pedalPad = markNamedPart(makeMesh('eyewash_foot_treadle', bakeConvexEdgeHighlight(makeRoundedBox(0.155 * S, 0.026 * S, 0.115 * S, 0.008 * S, 2, smooth)), matRubber));
    pedalPad.position.set(0, 0.008 * S, 0.185 * S);
    pedalOff.add(pedalArm, pedalPad);

    for (const [ti, tzOff] of [[1, -0.032 * S], [2, 0], [3, 0.032 * S]]) {
      const rib = makeMesh(`eyewash_tread_rib_${ti}`, makeRoundedBox(0.125 * S, 0.008 * S, 0.012 * S, 0.003 * S, 1, 2.4), matPaint);
      rib.position.set(0, 0.024 * S, 0.185 * S + tzOff);
      pedalOff.add(rib);
    }

    makeStrutBetween('eyewash_pedal_linkage', [0.052 * S, 0.095 * S, L.pipeZ + 0.12 * S], [0.052 * S, L.valveY, L.bowlZ - 0.02 * S], 0.008 * S, matSteel, { parent: animGroup, embed: 0.012 * S });
  }

  // Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.bowlBotY + 0.075 * S, L.bowlZ], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0, L.signY + L.signH * 0.5 + 0.075 * S, L.pipeZ + L.rPipe + 0.016 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, L.inletY, L.pipeZ - 0.125 * S], [0, Math.PI, 0], {
    accepts: ['pipe_port']
  });

  addAutoCollider(animGroup, {
    name: 'col_eyewash_station',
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