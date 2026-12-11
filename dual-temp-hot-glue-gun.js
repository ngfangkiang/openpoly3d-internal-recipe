// Asset: dual_temp_hot_glue_gun | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Dual-temperature hot glue gun with articulated trigger, HI/LO rocker switch, wire kickstand, glue stick feed, and optional silicone workstation dock.

export const meta = {
  id: 'dual_temp_hot_glue_gun',
  name: 'Dual-Temp Hot Glue Gun',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.34,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_tabletop', 'interactive_trigger', 'dual_temp_switch', 'customizable_colorway'],
  sceneTags: ['crafting', 'diy', 'workshop', 'tool', 'glue_gun', 'maker', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Rear breech feed port for loading standard cylindrical glue sticks',
    top_stack: 'Upper barrel spine anchor for status indicators or tool tags',
    slot_1: 'Brass nozzle tip emitter point for molten glue droplets or heat shimmer VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'maker_teal',
      options: ['maker_teal', 'workshop_orange', 'studio_slate']
    },
    barrelLength: {
      type: 'number',
      group: 'proportion',
      default: 0.34,
      min: 0.26,
      max: 0.42,
      step: 0.02
    },
    scale: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.75,
      max: 1.35,
      step: 0.05
    },
    hasWorkstationDock: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    tempMode: {
      type: 'select',
      group: 'state',
      default: 'high',
      options: ['low', 'high']
    },
    triggerPull: {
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
      label: 'Maker Teal Pro (Docked)',
      values: { colorway: 'maker_teal', barrelLength: 0.34, scale: 1.0, hasWorkstationDock: true, tempMode: 'high', triggerPull: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Mini Craft Gun',
      values: { colorway: 'studio_slate', barrelLength: 0.26, scale: 0.8, hasWorkstationDock: false, tempMode: 'low', triggerPull: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Heavy Workshop Pro Kit',
      values: { colorway: 'workshop_orange', barrelLength: 0.42, scale: 1.3, hasWorkstationDock: true, tempMode: 'high', triggerPull: 0.4, nightMode: false }
    },
    night_or_state: {
      label: 'Low-Temp Bench Night Mode',
      values: { colorway: 'maker_teal', barrelLength: 0.36, scale: 1.0, hasWorkstationDock: true, tempMode: 'low', triggerPull: 0.7, nightMode: true }
    },
    alt_silhouette: {
      label: 'Freestanding Orange Trigger',
      values: { colorway: 'workshop_orange', barrelLength: 0.38, scale: 1.05, hasWorkstationDock: false, tempMode: 'high', triggerPull: 0.2, nightMode: false }
    }
  },
  relatedAssets: [
    'silicone_craft_mat',
    'spare_glue_stick_pack',
    'precision_craft_knife',
    'workshop_cutting_board'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, lodSeg, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeLatheProfile, makeLoftSurface, makeTaperedTube,
    makeSmoothBlob, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['maker_teal', 'workshop_orange', 'studio_slate'], 'maker_teal');
  const barrelLength = clamp(options.barrelLength, 0.26, 0.42, 0.34);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);
  const hasWorkstationDock = options.hasWorkstationDock !== undefined ? Boolean(options.hasWorkstationDock) : true;
  const tempMode = pick(options.tempMode, ['low', 'high'], 'high');
  const triggerPull = clamp(options.triggerPull, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, barrelLength, scale: scaleVal, hasWorkstationDock, tempMode, triggerPull, nightMode
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: 'interactive_prop',
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    maker_teal:      { body: '#2A8C96', trim: '#1F5E66', grip: '#2F3540', accent: '#E86A33', dock: '#3B424D', brass: '#D4A24C', steel: '#B8C4D0' },
    workshop_orange: { body: '#D96B27', trim: '#A84A14', grip: '#282D35', accent: '#F2B83B', dock: '#353B45', brass: '#D4A24C', steel: '#B8C4D0' },
    studio_slate:    { body: '#4D5B6E', trim: '#E5DFD3', grip: '#252A32', accent: '#D9534F', dock: '#383F4A', brass: '#D4A24C', steel: '#C2CDD8' }
  };
  const pal = PALETTES[colorway] || PALETTES.maker_teal;
  const ledHex = tempMode === 'high' ? '#FF6B2B' : '#00E5FF';

  const S = scaleVal;
  const dockH = hasWorkstationDock ? 0.026 * S : 0.0;
  const dockW = 0.24 * S;
  const dockD = (barrelLength + 0.18) * S;
  const gunBaseY = hasWorkstationDock ? dockH - 0.003 * S : 0.0;
  const barrelLen = barrelLength * S;
  const barrelW = 0.082 * S;
  const barrelH = 0.104 * S;
  const barrelY = gunBaseY + 0.228 * S;
  const barrelRearZ = -barrelLen * 0.52;
  const barrelFrontZ = barrelLen * 0.48;
  const gripTopZ = -0.024 * S;
  const gripHeelZ = -0.098 * S;
  const gripTopY = barrelY - barrelH * 0.34;
  const triggerPivotY = barrelY - barrelH * 0.44;
  const triggerPivotZ = 0.028 * S;
  const standPivotY = barrelY - barrelH * 0.42;
  const standPivotZ = barrelFrontZ - 0.052 * S;
  const switchPivotY = barrelY + barrelH * 0.50;
  const switchPivotZ = barrelRearZ + 0.072 * S;
  const rNozzle = 0.014 * S;
  const rStick = 0.015 * S;
  const rWire = 0.0055 * S;
  const rCord = 0.0085 * S;
  const rLed = 0.009 * S;
  const rRivet = 0.0065 * S;

  const L = strictLayout({
    S, dockH, dockW, dockD, gunBaseY, barrelLen, barrelW, barrelH, barrelY,
    barrelRearZ, barrelFrontZ, gripTopZ, gripHeelZ, gripTopY,
    triggerPivotY, triggerPivotZ, standPivotY, standPivotZ,
    switchPivotY, switchPivotZ, rNozzle, rStick, rWire, rCord, rLed, rRivet
  });

  const matBody = makeMat('mat_gun_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.04, weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_gun_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.52, metalness: 0.06
  });
  const matGrip = makeMat('mat_gun_grip', 'secondary_trim', {
    color: pal.grip, roughness: 0.84, metalness: 0.02, microTexture: true, microKind: 'knurled_grip'
  });
  const matSilicone = makeMat('mat_silicone_guard', 'cloth_accent', {
    color: pal.accent, roughness: 0.62, metalness: 0.02, microTexture: true, microKind: 'rubber'
  });
  const matDock = makeMat('mat_dock_pad', 'stone_mineral', {
    color: pal.dock, roughness: 0.86, metalness: 0.02, microTexture: true, microKind: 'rubber'
  });
  const matBrass = makeMat('mat_brass_nozzle', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matSteel = makeMat('mat_steel_wire', 'metal_hardware', {
    color: pal.steel, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
  });
  const matGlueStick = makeMat('mat_glue_stick', 'glass_clear', {
    color: '#F4F7FA', roughness: 0.14, metalness: 0.04, transparent: true, opacity: 0.78, depthWrite: false
  });
  const matGlueBead = makeMat('mat_glue_bead', 'glass_clear', {
    color: '#FFF4D6', roughness: 0.10, metalness: 0.08
  });
  const matLed = makeMat('mat_status_led', 'emissive_core', {
    color: ledHex, roughness: 0.12, metalness: 0.12,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.35,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.55
  });
  const matHeatRing = makeMat('mat_heat_ring', 'emissive_core', {
    color: '#FF7A2F', roughness: 0.22, metalness: 0.25,
    emissive: '#FF6B2B', emissiveIntensity: nightMode ? 1.15 : 0.12,
    dayEmissive: '#FF6B2B', dayEmissiveIntensity: 0.12,
    nightEmissive: '#FF6B2B', nightEmissiveIntensity: 1.15
  });

  registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.maker_teal;
    const activeLed = applied.tempMode === 'low' ? '#00E5FF' : '#FF6B2B';
    if (matByName.mat_gun_body) matByName.mat_gun_body.color.set(p.body);
    if (matByName.mat_gun_trim) matByName.mat_gun_trim.color.set(p.trim);
    if (matByName.mat_gun_grip) matByName.mat_gun_grip.color.set(p.grip);
    if (matByName.mat_silicone_guard) matByName.mat_silicone_guard.color.set(p.accent);
    if (matByName.mat_dock_pad) matByName.mat_dock_pad.color.set(p.dock);
    if (matByName.mat_brass_nozzle) matByName.mat_brass_nozzle.color.set(p.brass);
    if (matByName.mat_steel_wire) matByName.mat_steel_wire.color.set(p.steel);
    if (matByName.mat_status_led) {
      matByName.mat_status_led.color.set(activeLed);
      setDayEmissive(matByName.mat_status_led, activeLed, 0.35);
      setNightEmissive(matByName.mat_status_led, activeLed, 1.55);
    }
    if (matByName.mat_heat_ring) {
      const heatHex = applied.tempMode === 'low' ? '#FF9E2C' : '#FF5A1F';
      matByName.mat_heat_ring.color.set(heatHex);
      setDayEmissive(matByName.mat_heat_ring, heatHex, 0.12);
      setNightEmissive(matByName.mat_heat_ring, heatHex, 1.15);
    }
  });

  // 1. Primary Clamshell Barrel Housing (Loft along +Z)
  const sRear = [[-0.50, -0.42], [0.50, -0.42], [0.56, 0.0], [0.46, 0.44], [-0.46, 0.44], [-0.56, 0.0]];
  const sMid  = [[-0.48, -0.48], [0.48, -0.48], [0.54, 0.04], [0.44, 0.50], [-0.44, 0.50], [-0.54, 0.04]];
  const sFront = [[-0.44, -0.44], [0.44, -0.44], [0.48, 0.0], [0.42, 0.44], [-0.42, 0.44], [-0.48, 0.0]];

  const barrelPath = [
    [0, L.barrelY, L.barrelRearZ],
    [0, L.barrelY + 0.004 * S, L.barrelRearZ + L.barrelLen * 0.25],
    [0, L.barrelY + 0.008 * S, 0],
    [0, L.barrelY + 0.002 * S, L.barrelFrontZ - L.barrelLen * 0.22],
    [0, L.barrelY - 0.004 * S, L.barrelFrontZ]
  ];
  const barrelGeo = makeLoftSurface(barrelPath, [
    { t: 0.00, profile: sRear,  scaleX: L.barrelW * 0.84, scaleY: L.barrelH * 0.82 },
    { t: 0.20, profile: sMid,   scaleX: L.barrelW * 1.02, scaleY: L.barrelH * 1.02 },
    { t: 0.56, profile: sMid,   scaleX: L.barrelW * 1.00, scaleY: L.barrelH * 1.00 },
    { t: 0.84, profile: sFront, scaleX: L.barrelW * 0.80, scaleY: L.barrelH * 0.80 },
    { t: 1.00, profile: sFront, scaleX: L.barrelW * 0.56, scaleY: L.barrelH * 0.56 }
  ], {
    tubularSeg: lodSeg(20, 12),
    radialSeg: lodSeg(16, 10),
    normalHint: [1, 0, 0],
    binormalHint: [0, 1, 0],
    smoothCapNormals: true
  });
  const barrelMesh = markNamedPart(makeMesh('gun_barrel_housing', barrelGeo, matBody));
  animGroup.add(barrelMesh);
  barrelGeo.dispose();

  // Top spine accent strip & flat control deck
  const spineGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.barrelW * 0.46, 0.018 * S, L.barrelLen * 0.72, 0.006 * S, 2, 2.4));
  const spineMesh = markNamedPart(makeMesh('gun_top_spine', spineGeo, matTrim));
  spineMesh.position.set(0, L.barrelY + L.barrelH * 0.49, -0.012 * S);
  animGroup.add(spineMesh);
  spineGeo.dispose();

  // Left & Right side cooling louver bays + brand plates
  const louverW = 0.014 * S;
  const louverH = L.barrelH * 0.42;
  const louverD = L.barrelLen * 0.24;
  const louverLGeo = makeRecessedPanel(louverW, louverH, louverD, 0.007 * S, 0.008 * S, 0.003 * S, { upAxis: '+x' });
  const louverL = markNamedPart(makeMesh('gun_vent_l', louverLGeo, matGrip));
  louverL.position.set(L.barrelW * 0.47, L.barrelY + 0.002 * S, L.barrelFrontZ - L.barrelLen * 0.28);
  animGroup.add(louverL);
  louverLGeo.dispose();

  const louverRGeo = makeRecessedPanel(louverW, louverH, louverD, 0.007 * S, 0.008 * S, 0.003 * S, { upAxis: '-x' });
  const louverR = markNamedPart(makeMesh('gun_vent_r', louverRGeo, matGrip));
  louverR.position.set(-L.barrelW * 0.47, L.barrelY + 0.002 * S, L.barrelFrontZ - L.barrelLen * 0.28);
  animGroup.add(louverR);
  louverRGeo.dispose();

  // Flat side badge plates (for crisp decals)
  const sidePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, L.barrelH * 0.40, L.barrelLen * 0.30, 0.004 * S, 1, 2.6));
  const sidePlateL = markNamedPart(makeMesh('gun_badge_plate_l', sidePlateGeo, matTrim));
  sidePlateL.position.set(L.barrelW * 0.50, L.barrelY + 0.004 * S, -0.048 * S);
  animGroup.add(sidePlateL);
  const sidePlateR = markNamedPart(makeMesh('gun_badge_plate_r', sidePlateGeo, matTrim));
  sidePlateR.position.set(-L.barrelW * 0.50, L.barrelY + 0.004 * S, -0.048 * S);
  animGroup.add(sidePlateR);
  sidePlateGeo.dispose();

  // Clamshell Torx hardware screws along sides
  const screwGeo = new THREE.CylinderGeometry(L.rRivet, L.rRivet, 0.008 * S, 8);
  screwGeo.rotateZ(Math.PI * 0.5);
  for (const sx of [-1, 1]) {
    for (const [si, sz, sy] of [
      [1, L.barrelRearZ + 0.036 * S, L.barrelY + 0.022 * S],
      [2, L.barrelRearZ + 0.036 * S, L.barrelY - 0.022 * S],
      [3, L.barrelFrontZ - 0.046 * S, L.barrelY - 0.018 * S]
    ]) {
      const screw = makeMesh(`gun_screw_${sx > 0 ? 'l' : 'r'}_${si}`, screwGeo, matSteel);
      screw.position.set(sx * (L.barrelW * 0.49), sy, sz);
      animGroup.add(screw);
    }
  }
  screwGeo.dispose();

  // 2. Front Heated Nozzle Assembly (+Z)
  const sleeveProfile = [
    [0, 0.0],
    [L.barrelW * 0.34, 0.0],
    [L.barrelW * 0.34, 0.014 * S],
    [L.barrelW * 0.28, 0.020 * S],
    [L.barrelW * 0.30, 0.030 * S],
    [L.barrelW * 0.24, 0.040 * S],
    [L.barrelW * 0.25, 0.048 * S],
    [L.rNozzle * 1.32, 0.058 * S],
    [0, 0.058 * S]
  ];
  const sleeveGeo = makeLatheProfile(sleeveProfile, lodSeg(16, 10));
  sleeveGeo.rotateX(Math.PI * 0.5);
  const sleeveMesh = markNamedPart(makeMesh('nozzle_silicone_guard', sleeveGeo, matSilicone));
  sleeveMesh.position.set(0, L.barrelY - 0.004 * S, L.barrelFrontZ - 0.010 * S);
  animGroup.add(sleeveMesh);
  sleeveGeo.dispose();

  // Thermal glow collar ring between silicone sleeve & brass tip
  const heatRingGeo = new THREE.TorusGeometry(L.rNozzle * 1.24, 0.0045 * S, 8, lodSeg(16, 10));
  const heatRingMesh = markNamedPart(makeMesh('nozzle_heat_ring', heatRingGeo, matHeatRing, false));
  heatRingMesh.position.set(0, L.barrelY - 0.004 * S, L.barrelFrontZ + 0.048 * S);
  animGroup.add(heatRingMesh);
  heatRingGeo.dispose();

  // Machined brass precision nozzle tip
  const nozzleProfile = [
    [0, 0.0],
    [L.rNozzle * 1.16, 0.0],
    [L.rNozzle * 1.16, 0.012 * S],
    [L.rNozzle * 0.88, 0.026 * S],
    [L.rNozzle * 0.54, 0.044 * S],
    [L.rNozzle * 0.34, 0.052 * S],
    [0, 0.052 * S]
  ];
  const nozzleGeo = bakeConvexEdgeHighlight(makeLatheProfile(nozzleProfile, lodSeg(16, 10)));
  nozzleGeo.rotateX(Math.PI * 0.5);
  const nozzleMesh = markNamedPart(makeMesh('brass_nozzle_tip', nozzleGeo, matBrass));
  nozzleMesh.position.set(0, L.barrelY - 0.004 * S, L.barrelFrontZ + 0.042 * S);
  animGroup.add(nozzleMesh);
  nozzleGeo.dispose();

  // Glossy molten glue droplet at nozzle tip
  const beadGeo = makeSmoothBlob(0.0072 * S, { wSeg: 10, hSeg: 8, amp: 0.06, freq: 2.2, scaleX: 0.85, scaleY: 1.25, scaleZ: 1.0, seed: 3 });
  const beadMesh = makeMesh('nozzle_glue_bead', beadGeo, matGlueBead, false);
  beadMesh.position.set(0, L.barrelY - 0.008 * S, L.barrelFrontZ + 0.095 * S);
  animGroup.add(beadMesh);
  beadGeo.dispose();

  // 3. Ergonomic Pistol Grip & Strain-Relief Power Cord
  const gripPath = [
    [0, L.gunBaseY + 0.018 * S, L.gripHeelZ],
    [0, L.gunBaseY + 0.088 * S, L.gripHeelZ + 0.026 * S],
    [0, L.gunBaseY + 0.156 * S, L.gripTopZ - 0.012 * S],
    [0, L.gripTopY + 0.018 * S, L.gripTopZ]
  ];
  const gripGeo = makeLoftSurface(gripPath, [
    { t: 0.00, profile: sMid, scaleX: L.barrelW * 0.72, scaleY: 0.072 * S },
    { t: 0.35, profile: sMid, scaleX: L.barrelW * 0.68, scaleY: 0.064 * S },
    { t: 0.72, profile: sMid, scaleX: L.barrelW * 0.64, scaleY: 0.062 * S },
    { t: 1.00, profile: sMid, scaleX: L.barrelW * 0.78, scaleY: 0.076 * S }
  ], {
    tubularSeg: lodSeg(14, 10),
    radialSeg: lodSeg(14, 10),
    normalHint: [1, 0, 0],
    binormalHint: [0, 0, 1],
    smoothCapNormals: true
  });
  const gripMesh = markNamedPart(makeMesh('gun_pistol_grip', gripGeo, matBody));
  animGroup.add(gripMesh);
  gripGeo.dispose();

  // Rubber overmold palm sleeve around mid-grip
  const sleeveGripGeo = makeLoftSurface(gripPath.slice(0, 3), [
    { t: 0.08, profile: sMid, scaleX: L.barrelW * 0.76, scaleY: 0.074 * S },
    { t: 0.55, profile: sMid, scaleX: L.barrelW * 0.73, scaleY: 0.068 * S },
    { t: 0.96, profile: sMid, scaleX: L.barrelW * 0.70, scaleY: 0.066 * S }
  ], {
    tubularSeg: lodSeg(10, 8),
    radialSeg: lodSeg(14, 10),
    normalHint: [1, 0, 0],
    binormalHint: [0, 0, 1],
    smoothCapNormals: true
  });
  const sleeveGripMesh = markNamedPart(makeMesh('grip_rubber_overmold', sleeveGripGeo, matGrip));
  animGroup.add(sleeveGripMesh);
  sleeveGripGeo.dispose();

  // Flat stable grip heel foot pad sitting cleanly on gunBaseY
  const heelGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.barrelW * 0.86, 0.024 * S, 0.088 * S, 0.008 * S, 2, 2.4));
  const heelMesh = markNamedPart(makeMesh('grip_heel_base', heelGeo, matGrip));
  heelMesh.position.set(0, L.gunBaseY + 0.012 * S, L.gripHeelZ);
  animGroup.add(heelMesh);
  heelGeo.dispose();

  // Strain-relief boot + curled power cord stub
  const strainProfile = [
    [0, 0.0],
    [0.016 * S, 0.0],
    [0.016 * S, 0.012 * S],
    [0.012 * S, 0.026 * S],
    [L.rCord * 1.15, 0.042 * S],
    [0, 0.042 * S]
  ];
  const strainGeo = makeLatheProfile(strainProfile, lodSeg(12, 8));
  strainGeo.rotateX(-Math.PI * 0.5);
  const strainMesh = markNamedPart(makeMesh('cord_strain_relief', strainGeo, matGrip));
  strainMesh.position.set(0, L.gunBaseY + 0.022 * S, L.gripHeelZ - 0.036 * S);
  animGroup.add(strainMesh);
  strainGeo.dispose();

  const cordPts = [
    [0, L.gunBaseY + 0.022 * S, L.gripHeelZ - 0.072 * S],
    [0.018 * S, L.gunBaseY + 0.014 * S, L.gripHeelZ - 0.118 * S],
    [0.064 * S, L.gunBaseY + 0.010 * S, L.gripHeelZ - 0.128 * S],
    [0.096 * S, L.gunBaseY + 0.010 * S, L.gripHeelZ - 0.092 * S],
    [0.092 * S, L.gunBaseY + 0.010 * S, L.gripHeelZ - 0.042 * S]
  ];
  const cordGeo = makeTaperedTube(cordPts, L.rCord, lodSeg(16, 10), lodSeg(8, 6), { capEnds: true });
  const cordMesh = markNamedPart(makeMesh('power_cord_stub', cordGeo, matGrip));
  animGroup.add(cordMesh);
  cordGeo.dispose();

  // 4. Articulated Squeeze Trigger (lever_pivot — Hinge Mechanism Baseline)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.triggerPivotY, L.triggerPivotZ], {
    role: 'trigger_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 28] },
    defaultOpenRatio: triggerPull
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_pull_offset', { rot: [triggerPull * 0.44, 0, 0] });

  const triggerProfile2D = [
    [-0.014 * S,  0.016 * S],
    [ 0.016 * S,  0.012 * S],
    [ 0.024 * S, -0.028 * S],
    [ 0.018 * S, -0.078 * S],
    [ 0.008 * S, -0.106 * S],
    [-0.010 * S, -0.102 * S],
    [-0.004 * S, -0.062 * S],
    [-0.008 * S, -0.022 * S]
  ];
  const triggerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(triggerProfile2D, 0.026 * S, 0.005 * S, {
    axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2
  }));
  const triggerMesh = markNamedPart(makeMesh('gun_squeeze_trigger', triggerGeo, matSilicone));
  leverOffset.add(triggerMesh);
  triggerGeo.dispose();

  // Trigger hinge knuckle pin
  const trigPinGeo = new THREE.CylinderGeometry(0.008 * S, 0.008 * S, L.barrelW * 0.62, 10);
  trigPinGeo.rotateZ(Math.PI * 0.5);
  const trigPin = makeMesh('trigger_hinge_pin', trigPinGeo, matSteel);
  leverPivot.add(trigPin);
  trigPinGeo.dispose();

  // 5. Articulated Dual-Temp HI/LO Rocker Switch (switch_pivot) + Status LED
  const switchBezelGeo = makeRecessedPanel(0.044 * S, 0.014 * S, 0.066 * S, 0.007 * S, 0.007 * S, 0.003 * S, { upAxis: '+y' });
  const switchBezel = markNamedPart(makeMesh('temp_switch_bezel', switchBezelGeo, matGrip));
  switchBezel.position.set(0, L.switchPivotY + 0.004 * S, L.switchPivotZ);
  animGroup.add(switchBezel);
  switchBezelGeo.dispose();

  const switchPivot = markNamedPart(mountPivotAtLocal('switch_pivot', animGroup, [0, L.switchPivotY + 0.007 * S, L.switchPivotZ], {
    role: 'temp_switch',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-18, 18] },
    defaultOpenRatio: tempMode === 'high' ? 1.0 : 0.0
  }));
  const switchOffset = makeOffsetGroup(switchPivot, 'switch_tilt_offset', {
    rot: [tempMode === 'high' ? 0.26 : -0.26, 0, 0]
  });

  const rockerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.016 * S, 0.042 * S, 0.004 * S, 1, 2.6));
  const rockerMesh = markNamedPart(makeMesh('dual_temp_rocker', rockerGeo, matSilicone));
  rockerMesh.position.set(0, 0.005 * S, 0);
  switchOffset.add(rockerMesh);
  rockerGeo.dispose();

  // Status LED dome lens + chrome bezel ring right in front of switch
  const ledBezelGeo = new THREE.TorusGeometry(L.rLed * 1.22, 0.003 * S, 8, 14);
  ledBezelGeo.rotateX(Math.PI * 0.5);
  const ledBezel = makeMesh('status_led_bezel', ledBezelGeo, matSteel);
  ledBezel.position.set(0, L.switchPivotY + 0.009 * S, L.switchPivotZ + 0.048 * S);
  animGroup.add(ledBezel);
  ledBezelGeo.dispose();

  const ledLensGeo = new THREE.SphereGeometry(L.rLed, 12, 10);
  const ledLens = markNamedPart(makeMesh('status_led_lens', ledLensGeo, matLed, false));
  ledLens.position.set(0, L.switchPivotY + 0.008 * S, L.switchPivotZ + 0.048 * S);
  animGroup.add(ledLens);
  ledLensGeo.dispose();

  // 6. Articulated Fold-Out Spring-Steel Wire Kickstand (stand_pivot)
  const standPivot = markNamedPart(mountPivotAtLocal('stand_pivot', animGroup, [0, L.standPivotY, L.standPivotZ], {
    role: 'kickstand_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-85, 0] },
    defaultOpenRatio: 0.0
  }));
  const standOffset = makeOffsetGroup(standPivot, 'stand_deploy_offset', { rot: [0, 0, 0] });

  const standDropY = L.gunBaseY + 0.008 * S - L.standPivotY;
  const standSpreadX = 0.058 * S;
  const standFwdZ = 0.036 * S;
  const wirePts = [
    [-L.barrelW * 0.36,  0.006 * S,  0.0],
    [-L.barrelW * 0.44, -0.022 * S,  0.008 * S],
    [-standSpreadX,      standDropY, standFwdZ],
    [-standSpreadX * 0.65, standDropY, standFwdZ + 0.008 * S],
    [ standSpreadX * 0.65, standDropY, standFwdZ + 0.008 * S],
    [ standSpreadX,      standDropY, standFwdZ],
    [ L.barrelW * 0.44, -0.022 * S,  0.008 * S],
    [ L.barrelW * 0.36,  0.006 * S,  0.0]
  ];
  const standWireGeo = makeTaperedTube(wirePts, L.rWire, lodSeg(22, 14), lodSeg(8, 6), { capEnds: true });
  const standWireMesh = markNamedPart(makeMesh('wire_kickstand', standWireGeo, matSteel));
  standOffset.add(standWireMesh);
  standWireGeo.dispose();

  // Rubberized anti-slip feet sleeves on kickstand
  const standFootGeo = makeRoundedBox(0.024 * S, 0.016 * S, 0.022 * S, 0.005 * S, 1, 2.4);
  for (const sx of [-1, 1]) {
    const sFoot = makeMesh(`kickstand_foot_${sx > 0 ? 'l' : 'r'}`, standFootGeo, matGrip);
    sFoot.position.set(sx * standSpreadX * 0.85, standDropY, standFwdZ + 0.004 * S);
    standOffset.add(sFoot);
  }
  standFootGeo.dispose();

  // 7. Rear Glue Stick Feed Breech & Prismatic Sliding Glue Stick (stick_slide_pivot)
  const breechGeo = new THREE.TorusGeometry(L.rStick * 1.42, 0.008 * S, 10, lodSeg(16, 10));
  const breechMesh = markNamedPart(makeMesh('rear_feed_breech', breechGeo, matGrip));
  breechMesh.position.set(0, L.barrelY, L.barrelRearZ - 0.004 * S);
  animGroup.add(breechMesh);
  breechGeo.dispose();

  const stickSlidePivot = markNamedPart(mountPivotAtLocal('stick_slide_pivot', animGroup, [0, L.barrelY, L.barrelRearZ], {
    role: 'glue_stick_feed',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, 0.042 * S] },
    defaultOpenRatio: triggerPull
  }));
  const stickOffset = makeOffsetGroup(stickSlidePivot, 'stick_feed_offset', {
    pos: [0, 0, triggerPull * 0.036 * S]
  });

  const stickLen = 0.165 * S;
  const stickProfile = [
    [0, 0.0],
    [L.rStick, 0.0],
    [L.rStick, stickLen - 0.006 * S],
    [L.rStick * 0.88, stickLen],
    [0, stickLen]
  ];
  const stickGeo = makeLatheProfile(stickProfile, lodSeg(16, 10));
  stickGeo.rotateX(-Math.PI * 0.5);
  const stickMesh = markNamedPart(makeMesh('loaded_glue_stick', stickGeo, matGlueStick));
  stickMesh.position.set(0, 0, 0.022 * S);
  stickOffset.add(stickMesh);
  stickGeo.dispose();

  // 8. Optional Weighted Silicone Workstation Dock + Drip Basin + Spare Glue Stick Caddy
  let dockMesh = null;
  if (hasWorkstationDock) {
    const dockGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.dockW, L.dockH, L.dockD, 0.010 * S, 2, 2.4));
    dockMesh = markNamedPart(makeMesh('workstation_dock_base', dockGeo, matDock));
    dockMesh.position.set(0, L.dockH * 0.5, 0.018 * S);
    animGroup.add(dockMesh);
    dockGeo.dispose();

    // Recessed silicone drip-catch tray under nozzle
    const dripTrayGeo = makeRecessedPanel(0.112 * S, 0.012 * S, 0.118 * S, 0.010 * S, 0.007 * S, 0.004 * S, { upAxis: '+y' });
    const dripTray = markNamedPart(makeMesh('dock_drip_tray', dripTrayGeo, matSilicone));
    dripTray.position.set(0, L.dockH + 0.004 * S, L.barrelFrontZ + 0.042 * S);
    animGroup.add(dripTray);
    dripTrayGeo.dispose();

    // Hardened translucent glue drip puddle inside tray
    const puddleGeo = makeSmoothBlob(0.022 * S, { wSeg: 10, hSeg: 6, amp: 0.14, freq: 3.4, scaleX: 1.25, scaleY: 0.18, scaleZ: 1.05, seed: 11 });
    const puddle = makeMesh('dock_drip_puddle', puddleGeo, matGlueBead, false);
    puddle.position.set(0.006 * S, L.dockH + 0.005 * S, L.barrelFrontZ + 0.050 * S);
    animGroup.add(puddle);
    puddleGeo.dispose();

    // Rear grip heel cradle bumper on dock
    const cradleGeo = makeRoundedBox(L.barrelW * 1.18, 0.014 * S, 0.024 * S, 0.005 * S, 1, 2.4);
    const cradle = makeMesh('dock_heel_stop', cradleGeo, matTrim);
    cradle.position.set(0, L.dockH + 0.005 * S, L.gripHeelZ - 0.056 * S);
    animGroup.add(cradle);
    cradleGeo.dispose();

    // Asymmetric spare glue stick rack on +X side of dock (2 spare sticks + clip)
    const clipGeo = makeRoundedBox(0.052 * S, 0.018 * S, 0.026 * S, 0.004 * S, 1, 2.4);
    const clip = markNamedPart(makeMesh('dock_spare_clip', clipGeo, matTrim));
    clip.position.set(L.dockW * 0.34, L.dockH + 0.007 * S, -0.025 * S);
    animGroup.add(clip);
    clipGeo.dispose();

    const spareStickGeo = makeLatheProfile([
      [0, 0.0],
      [L.rStick * 0.92, 0.0],
      [L.rStick * 0.92, 0.19 * S],
      [0, 0.19 * S]
    ], lodSeg(12, 8));
    spareStickGeo.rotateX(Math.PI * 0.5);
    for (const [si, sxOff] of [[1, -0.014 * S], [2, 0.014 * S]]) {
      const spare = makeMesh(`dock_spare_stick_${si}`, spareStickGeo, matGlueStick);
      spare.position.set(L.dockW * 0.34 + sxOff, L.dockH + L.rStick * 0.96, -0.115 * S);
      animGroup.add(spare);
    }
    spareStickGeo.dispose();
  }

  // 9. High-Contrast Crisp Decals (Side Spec Plate + Top HI/LO Temperature Legend)
  const matBrandDecal = makeCanvasDecal('mat_brand_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1D232B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('DUAL-TEMP', 22, h * 0.36, w - 88);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('60W / 100W PRO', 22, h * 0.72, w - 88);
    ctx2d.fillStyle = '#FF6B2B';
    ctx2d.beginPath();
    ctx2d.moveTo(w - 42, h * 0.24);
    ctx2d.lineTo(w - 18, h * 0.76);
    ctx2d.lineTo(w - 66, h * 0.76);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#1D232B';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('!', w - 42, h * 0.58, 22);
  }, { width: 256, height: 128, roughness: 0.34, metalness: 0.15 });

  mountSurfaceDecal('gun_side_decal_l', sidePlateL, matBrandDecal, [L.barrelLen * 0.27, L.barrelH * 0.34], {
    face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup
  });
  mountSurfaceDecal('gun_side_decal_r', sidePlateR, matBrandDecal, [L.barrelLen * 0.27, L.barrelH * 0.34], {
    face: '-x', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const matTempLegend = makeCanvasDecal('mat_temp_legend_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1B2028';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#6B7785';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#FF6B2B';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('HI 195C', w * 0.5, h * 0.30, w - 24);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.fillText('LO 130C', w * 0.5, h * 0.72, w - 24);
  }, { width: 128, height: 128, roughness: 0.32, metalness: 0.12 });

  mountSurfaceDecal('gun_temp_legend', spineMesh, matTempLegend, [L.barrelW * 0.38, 0.044 * S], {
    face: '+y', offsetUV: [0, -0.055 * S], surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // 10. Hardware Sockets & Analytical Colliders
  addSocket('interior_socket', stickOffset, [0, 0, -stickLen * 0.5], [0, Math.PI, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0, L.barrelY + L.barrelH * 0.58, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, L.barrelY - 0.004 * S, L.barrelFrontZ + 0.098 * S], [0, 0, 0], {
    accepts: ['vfx_muzzle', 'vfx_status']
  });

  addAutoCollider([barrelMesh, gripMesh, nozzleMesh], {
    name: 'col_glue_gun_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (dockMesh) {
    addAutoCollider(dockMesh, {
      name: 'col_workstation_dock',
      type: 'box',
      parentNode: animGroup,
      layer: 'prop'
    });
  }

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