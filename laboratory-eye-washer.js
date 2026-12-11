// Asset: laboratory_eye_washer | Pack: hospital_clinic | OpenPoly3D V1.0 Recipe
// Freestanding ANSI Emergency Laboratory Eye Washer & Optional Overhead Drench Shower
// Archetype: ergonomic_furniture (#10) | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'laboratory_eye_washer',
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
  affordances: ['placeable_floor', 'interactive_safety_fixture', 'hinged_lever', 'customizable_colorway'],
  sceneTags: ['laboratory', 'eyewash', 'safety', 'hospital', 'clinic', 'emergency', 'science'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the eyewash basin for water spray VFX or status indicators',
    slot_1: 'Side emergency caddy slot for spare saline bottles or inspection tags',
    pipe_port: 'Rear water supply intake coupling on the lower standpipe'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'safety_green',
      options: ['safety_green', 'clinical_stainless', 'hazard_yellow']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    basinHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.02,
      min: 0.88,
      max: 1.14,
      step: 0.04
    },
    hasOverheadShower: {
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
      step: 0.2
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
      min: 0.80,
      max: 1.20,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Safety Green Combo Station',
      values: { colorway: 'safety_green', accentColor: '', basinHeight: 1.02, hasOverheadShower: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Pedestal Eyewash',
      values: { colorway: 'clinical_stainless', accentColor: '', basinHeight: 0.88, hasOverheadShower: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Tall Active Hazard Station',
      values: { colorway: 'hazard_yellow', accentColor: '', basinHeight: 1.14, hasOverheadShower: true, openAmount: 0.8, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Night Emergency Beacon',
      values: { colorway: 'safety_green', accentColor: '#00E5FF', basinHeight: 1.02, hasOverheadShower: true, openAmount: 0.6, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Clinical Pedestal Active',
      values: { colorway: 'clinical_stainless', accentColor: '#3FB950', basinHeight: 1.06, hasOverheadShower: false, openAmount: 0.4, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'laboratory_fume_hood',
    'emergency_first_aid_cabinet',
    'biohazard_waste_bin',
    'stainless_lab_workbench'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeLatheProfile, makeTaperedTube, makeBeveledExtrude,
    makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['safety_green', 'clinical_stainless', 'hazard_yellow'], 'safety_green');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const basinHeight = clamp(options.basinHeight, 0.88, 1.14, 1.02);
  const hasOverheadShower = options.hasOverheadShower !== undefined ? Boolean(options.hasOverheadShower) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.20, 1.0);

  setAppliedOptions({
    colorway, accentColor, basinHeight, hasOverheadShower, openAmount, nightMode, scale: S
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
    safety_green:       { shell: '#1F8A4C', trim: '#F2C94C', steel: '#C2CDD8', brass: '#D4A24C', rubber: '#262C34', beacon: '#3FB950' },
    clinical_stainless: { shell: '#E6EEF5', trim: '#1F8A4C', steel: '#BCC8D4', brass: '#C9A255', rubber: '#2C333D', beacon: '#00E5FF' },
    hazard_yellow:      { shell: '#EAB308', trim: '#1F8A4C', steel: '#B4C0CC', brass: '#D49E3F', rubber: '#22262E', beacon: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.safety_green;
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const basinY = basinHeight * S;
  const showerTopY = (hasOverheadShower ? Math.max(basinHeight + 1.08, 2.10) : basinHeight + 0.50) * S;
  const L = strictLayout({
    S,
    baseH: 0.056 * S,
    rBase: 0.215 * S,
    rPipe: 0.036 * S,
    rCollar: 0.052 * S,
    basinY,
    basinZ: 0.165 * S,
    rBowl: 0.195 * S,
    bowlDepth: 0.092 * S,
    nozzleSepX: 0.086 * S,
    nozzleY: basinY + 0.056 * S,
    nozzleZ: 0.172 * S,
    signY: basinY + 0.34 * S,
    signW: 0.31 * S,
    signH: 0.18 * S,
    showerTopY,
    showerReachZ: 0.44 * S,
    rShowerHead: 0.135 * S,
    pullHandleY: Math.max(basinY + 0.56 * S, 1.56 * S),
    pedalY: 0.095 * S,
    caddyY: basinY - 0.26 * S
  });

  const matShell = makeMat('mat_eyewash_shell', 'primary_surface', {
    color: pal.shell, roughness: 0.42, metalness: 0.08, weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_eyewash_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.44, metalness: 0.06
  });
  const matSteel = makeMat('mat_eyewash_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_eyewash_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
  });
  const matRubber = makeMat('mat_eyewash_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matGlass = makeMat('mat_eyewash_glass', 'glass_clear', {
    color: '#A7E8FF', roughness: 0.10, metalness: 0.10,
    transparent: true, opacity: 0.44, depthWrite: false, side: THREE.FrontSide
  });
  const matBeacon = makeMat('mat_eyewash_beacon', 'emissive_core', {
    color: beaconHex, roughness: 0.12, metalness: 0.10,
    emissive: beaconHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: beaconHex, dayEmissiveIntensity: 0.22,
    nightEmissive: beaconHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.safety_green;
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_eyewash_shell) matByName.mat_eyewash_shell.color.set(p.shell);
    if (matByName.mat_eyewash_trim) matByName.mat_eyewash_trim.color.set(p.trim);
    if (matByName.mat_eyewash_steel) matByName.mat_eyewash_steel.color.set(p.steel);
    if (matByName.mat_eyewash_brass) matByName.mat_eyewash_brass.color.set(p.brass);
    if (matByName.mat_eyewash_rubber) matByName.mat_eyewash_rubber.color.set(p.rubber);
    if (matByName.mat_eyewash_beacon) {
      matByName.mat_eyewash_beacon.color.set(bHex);
      setDayEmissive(matByName.mat_eyewash_beacon, bHex, 0.22);
      setNightEmissive(matByName.mat_eyewash_beacon, bHex, 1.55);
    }
  });

  // 1. Floor Base Gasket & Cast Pedestal Flange
  const gasketGeo = makeLatheProfile([
    [0, 0], [L.rBase + 0.010 * S, 0], [L.rBase + 0.010 * S, 0.012 * S], [L.rBase - 0.004 * S, 0.014 * S], [0, 0.014 * S]
  ], 18);
  const gasketMesh = makeMesh('base_rubber_gasket', gasketGeo, matRubber);
  animGroup.add(gasketMesh);
  gasketGeo.dispose();

  const flangeGeo = makeLatheProfile([
    [0, 0.010 * S], [L.rBase, 0.010 * S], [L.rBase, 0.028 * S], [L.rBase * 0.86, 0.042 * S],
    [L.rCollar * 1.45, 0.048 * S], [L.rCollar * 1.25, L.baseH + 0.045 * S], [L.rCollar, L.baseH + 0.060 * S], [0, L.baseH + 0.060 * S]
  ], 18);
  const flangeMesh = markNamedPart(makeMesh('pedestal_base_flange', flangeGeo, matShell));
  animGroup.add(flangeMesh);
  flangeGeo.dispose();

  const boltGeo = makeLatheProfile([
    [0, 0], [0.018 * S, 0], [0.018 * S, 0.014 * S], [0.012 * S, 0.022 * S], [0, 0.024 * S]
  ], 6);
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
    const bolt = makeMesh(`base_anchor_bolt_${i + 1}`, boltGeo, matBrass);
    bolt.position.set(Math.cos(ang) * L.rBase * 0.78, 0.024 * S, Math.sin(ang) * L.rBase * 0.78);
    animGroup.add(bolt);
  }
  boltGeo.dispose();

  // 2. Main Vertical Standpipe Column & Couplings
  const pipeTopY = hasOverheadShower ? L.showerTopY - 0.14 * S : L.showerTopY;
  const columnGeo = makeLatheProfile([
    [0, L.baseH], [L.rPipe, L.baseH], [L.rPipe, pipeTopY], [0, pipeTopY]
  ], 16);
  const columnMesh = markNamedPart(makeMesh('standpipe_column', columnGeo, matShell));
  animGroup.add(columnMesh);
  columnGeo.dispose();

  const collarGeo = makeLatheProfile([
    [0, -0.024 * S], [L.rCollar, -0.024 * S], [L.rCollar * 1.06, -0.012 * S],
    [L.rCollar * 1.06, 0.012 * S], [L.rCollar, 0.024 * S], [0, 0.024 * S]
  ], 16);
  const collarYs = hasOverheadShower
    ? [L.basinY - 0.42 * S, L.basinY - 0.08 * S, L.signY + 0.18 * S, L.showerTopY - 0.28 * S]
    : [L.basinY - 0.42 * S, L.basinY - 0.08 * S, L.signY + 0.15 * S];
  for (const [idx, cy] of collarYs.entries()) {
    const collar = makeMesh(`pipe_coupling_${idx + 1}`, collarGeo, matSteel);
    collar.position.set(0, cy, 0);
    animGroup.add(collar);
  }
  collarGeo.dispose();

  // 3. Rear Plumbing Detail (Back 3/4 Polish: Supply Intake, Shut-off Valve, Wall Brace, Drain P-Trap)
  const intakeTubeGeo = makeTaperedTube([
    [0, 0.34 * S, 0], [0, 0.34 * S, -0.095 * S], [0, 0.34 * S, -0.155 * S]
  ], 0.022 * S, 10, 10);
  const intakeMesh = makeMesh('rear_supply_intake', intakeTubeGeo, matSteel);
  animGroup.add(intakeMesh);
  intakeTubeGeo.dispose();

  const intakeFlangeGeo = makeLatheProfile([
    [0, 0], [0.044 * S, 0], [0.044 * S, 0.016 * S], [0, 0.016 * S]
  ], 12);
  const intakeFlange = makeMesh('rear_intake_flange', intakeFlangeGeo, matBrass);
  intakeFlange.rotation.x = Math.PI * 0.5;
  intakeFlange.position.set(0, 0.34 * S, -0.145 * S);
  animGroup.add(intakeFlange);
  intakeFlangeGeo.dispose();

  const shutoffBody = makeMesh('rear_shutoff_valve', makeRoundedBox(0.052 * S, 0.052 * S, 0.062 * S, 0.010 * S, 2, 2.5), matBrass);
  shutoffBody.position.set(0, 0.34 * S, -0.088 * S);
  const shutoffHandle = makeMesh('rear_shutoff_handle', bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, 0.016 * S, 0.020 * S, 0.005 * S, 1, 2.5)), matTrim);
  shutoffHandle.position.set(0.042 * S, 0.372 * S, -0.088 * S);
  animGroup.add(shutoffBody, shutoffHandle);

  const wallBrace = makeMesh('rear_wall_brace', bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.055 * S, 0.085 * S, 0.010 * S, 2, 2.5)), matSteel);
  wallBrace.position.set(0, L.basinY - 0.12 * S, -0.052 * S);
  animGroup.add(wallBrace);

  const drainTrapGeo = makeTaperedTube([
    [0, L.basinY - L.bowlDepth + 0.01 * S, L.basinZ],
    [0, L.basinY - L.bowlDepth - 0.075 * S, L.basinZ],
    [0, L.basinY - L.bowlDepth - 0.125 * S, L.basinZ * 0.52],
    [0, L.basinY - L.bowlDepth - 0.095 * S, 0.01 * S]
  ], 0.020 * S, 16, 10);
  const drainTrap = markNamedPart(makeMesh('basin_drain_ptrap', drainTrapGeo, matSteel));
  animGroup.add(drainTrap);
  drainTrapGeo.dispose();

  // 4. Eyewash Basin Tee Support & Hollow Rounded Bowl
  const teeHousing = markNamedPart(makeMesh('basin_tee_manifold', bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.092 * S, 0.145 * S, 0.016 * S, 2, 2.5)), matSteel));
  teeHousing.position.set(0, L.basinY - 0.068 * S, L.basinZ * 0.42);
  animGroup.add(teeHousing);

  makeStrutBetween('basin_support_gusset',
    [0, L.basinY - 0.24 * S, 0.015 * S],
    [0, L.basinY - 0.085 * S, L.basinZ * 0.85],
    [0.018 * S, 0.015 * S], matShell, { parent: animGroup, embed: 0.016 * S });

  // Double-walled hollow basin profile (watertight closed lathe)
  const bowlGeo = makeLatheProfile([
    [0, -L.bowlDepth],
    [0.055 * S, -L.bowlDepth],
    [L.rBowl * 0.72, -L.bowlDepth * 0.76],
    [L.rBowl * 0.96, -L.bowlDepth * 0.25],
    [L.rBowl, 0],
    [L.rBowl * 0.99, 0.018 * S],
    [L.rBowl * 0.90, 0.022 * S],
    [L.rBowl * 0.84, 0.008 * S],
    [L.rBowl * 0.76, -L.bowlDepth * 0.38],
    [L.rBowl * 0.48, -L.bowlDepth * 0.74],
    [0.036 * S, -L.bowlDepth * 0.82],
    [0, -L.bowlDepth * 0.82]
  ], 24);
  const bowlMesh = markNamedPart(makeMesh('eyewash_basin_bowl', bowlGeo, matShell));
  bowlMesh.position.set(0, L.basinY, L.basinZ);
  animGroup.add(bowlMesh);
  bowlGeo.dispose();

  const rimBandGeo = new THREE.TorusGeometry(L.rBowl * 0.945, 0.011 * S, 8, 24);
  const rimBand = makeMesh('eyewash_basin_rim_trim', rimBandGeo, matSteel);
  rimBand.rotation.x = Math.PI * 0.5;
  rimBand.position.set(0, L.basinY + 0.016 * S, L.basinZ);
  animGroup.add(rimBand);
  rimBandGeo.dispose();

  const strainerGeo = makeLatheProfile([
    [0, 0], [0.038 * S, 0], [0.040 * S, 0.008 * S], [0.032 * S, 0.012 * S], [0, 0.012 * S]
  ], 14);
  const strainerMesh = makeMesh('basin_drain_strainer', strainerGeo, matSteel);
  strainerMesh.position.set(0, L.basinY - L.bowlDepth * 0.80, L.basinZ);
  animGroup.add(strainerMesh);
  strainerGeo.dispose();

  // 5. Twin Aerated Spray Nozzles & Articulated Flip-Off Dust Caps
  const manifoldHub = makeMesh('nozzle_y_manifold', bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.042 * S, 0.056 * S, 0.010 * S, 2, 2.5)), matBrass);
  manifoldHub.position.set(0, L.basinY - 0.032 * S, L.basinZ - 0.045 * S);
  animGroup.add(manifoldHub);

  const nozzleHeadGeo = makeLatheProfile([
    [0, 0], [0.022 * S, 0], [0.026 * S, 0.016 * S], [0.032 * S, 0.036 * S],
    [0.028 * S, 0.042 * S], [0.018 * S, 0.038 * S], [0, 0.038 * S]
  ], 14);
  const eyeCupGeo = makeLatheProfile([
    [0, 0], [0.030 * S, 0], [0.036 * S, 0.012 * S], [0.032 * S, 0.018 * S], [0.022 * S, 0.014 * S], [0, 0.014 * S]
  ], 14);
  const capGeo = makeLatheProfile([
    [0, 0], [0.034 * S, 0], [0.034 * S, 0.010 * S], [0.026 * S, 0.018 * S], [0, 0.020 * S]
  ], 14);

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const nx = sgn * L.nozzleSepX;
    const armGeo = makeTaperedTube([
      [sgn * 0.022 * S, L.basinY - 0.028 * S, L.basinZ - 0.042 * S],
      [nx * 0.72, L.basinY - 0.008 * S, L.basinZ - 0.020 * S],
      [nx, L.basinY + 0.018 * S, L.nozzleZ],
      [nx, L.nozzleY - 0.006 * S, L.nozzleZ]
    ], 0.012 * S, 14, 10);
    const armMesh = makeMesh(`nozzle_supply_pipe_${tag}`, armGeo, matSteel);
    animGroup.add(armMesh);
    armGeo.dispose();

    const headMesh = markNamedPart(makeMesh(`spray_nozzle_${tag}`, nozzleHeadGeo, matSteel));
    headMesh.position.set(nx, L.nozzleY - 0.018 * S, L.nozzleZ);
    headMesh.rotation.z = sgn * 0.16;
    animGroup.add(headMesh);

    const cupMesh = makeMesh(`nozzle_eyecup_${tag}`, eyeCupGeo, matRubber);
    cupMesh.position.set(nx - sgn * 0.005 * S, L.nozzleY + 0.018 * S, L.nozzleZ);
    cupMesh.rotation.z = sgn * 0.16;
    animGroup.add(cupMesh);

    // Hinged flip-off dust cap (zeroed pivot, preview openAngle sunk into offset group)
    const capPivot = markNamedPart(mountPivotAtLocal(`cap_${tag}_pivot`, animGroup, [nx - sgn * 0.006 * S, L.nozzleY + 0.034 * S, L.nozzleZ - 0.030 * S], {
      role: 'dust_cap_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-110, 0] },
      defaultOpenRatio: openAmount
    }));
    const capOff = makeOffsetGroup(capPivot, `cap_${tag}_open_offset`, { rot: [-openAmount * 1.72, 0, 0] });
    const capMesh = makeMesh(`dust_cap_${tag}`, capGeo, matTrim);
    capMesh.position.set(0, 0, 0.030 * S);
    const capTab = makeMesh(`dust_cap_tab_${tag}`, makeRoundedBox(0.018 * S, 0.008 * S, 0.018 * S, 0.003 * S, 1, 2.5), matTrim);
    capTab.position.set(0, 0.006 * S, 0.062 * S);
    capOff.add(capMesh, capTab);

    if (openAmount > 0.25) {
      const arcH = (0.14 + openAmount * 0.08) * S;
      const streamGeo = makeTaperedTube([
        [nx - sgn * 0.008 * S, L.nozzleY + 0.026 * S, L.nozzleZ],
        [nx * 0.62, L.nozzleY + arcH, L.nozzleZ + 0.022 * S],
        [nx * 0.14, L.nozzleY + arcH * 0.84, L.nozzleZ + 0.038 * S],
        [nx * 0.05, L.basinY - 0.028 * S, L.basinZ + 0.018 * S]
      ], [0.009 * S, 0.013 * S, 0.011 * S, 0.008 * S], 16, 8);
      const streamMesh = makeMesh(`water_arc_stream_${tag}`, streamGeo, matGlass, false);
      animGroup.add(streamMesh);
      streamGeo.dispose();
    }
  }
  nozzleHeadGeo.dispose();
  eyeCupGeo.dispose();
  capGeo.dispose();

  // 6. Articulated Hand Push-Paddle Lever (lever_pivot) + PUSH Decal
  const valveBlock = makeMesh('lever_valve_housing', bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, 0.054 * S, 0.062 * S, 0.010 * S, 2, 2.5)), matBrass);
  valveBlock.position.set(L.rBowl + 0.020 * S, L.basinY - 0.020 * S, L.basinZ - 0.035 * S);
  animGroup.add(valveBlock);

  makeStrutBetween('valve_bridge_pipe',
    [0.045 * S, L.basinY - 0.055 * S, L.basinZ * 0.48],
    [L.rBowl + 0.018 * S, L.basinY - 0.022 * S, L.basinZ - 0.035 * S],
    0.014 * S, matSteel, { parent: animGroup, embed: 0.015 * S });

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.rBowl + 0.050 * S, L.basinY - 0.016 * S, L.basinZ - 0.035 * S], {
    role: 'activation_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 55] },
    defaultOpenRatio: openAmount
  }));
  const leverOff = makeOffsetGroup(leverPivot, 'lever_open_offset', { rot: [openAmount * 0.78, 0, 0] });

  const leverStem = makeMesh('lever_stem', makeRoundedBox(0.018 * S, 0.145 * S, 0.018 * S, 0.005 * S, 1, 2.5), matSteel);
  leverStem.position.set(0.010 * S, 0.065 * S, 0);
  const paddleMesh = markNamedPart(makeMesh('push_paddle_flag', bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.115 * S, 0.022 * S, 0.012 * S, 2, 2.4)), matTrim));
  paddleMesh.position.set(0.010 * S, 0.145 * S, 0);
  leverOff.add(leverStem, paddleMesh);

  const matPushDecal = makeCanvasDecal('mat_push_paddle_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1F8A4C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#FFFFFF';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 54px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('PUSH', w * 0.5, h * 0.40, w - 44);
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.30, h * 0.64);
    ctx2d.lineTo(w * 0.70, h * 0.64);
    ctx2d.lineTo(w * 0.50, h * 0.84);
    ctx2d.closePath();
    ctx2d.fill();
  }, { width: 256, height: 256, roughness: 0.36, metalness: 0.04 });

  mountSurfaceDecal('push_paddle_decal', paddleMesh, matPushDecal, [0.096 * S, 0.096 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: leverOff
  });

  // 7. Articulated Foot Pedal (pedal_pivot) & Linkage Rod
  const pedalBracket = makeMesh('pedal_pivot_bracket', bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.056 * S, 0.072 * S, 0.010 * S, 2, 2.5)), matSteel);
  pedalBracket.position.set(0, L.pedalY, 0.042 * S);
  animGroup.add(pedalBracket);

  const pedalPivot = markNamedPart(mountPivotAtLocal('pedal_pivot', animGroup, [0, L.pedalY, 0.062 * S], {
    role: 'foot_pedal',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 22] },
    defaultOpenRatio: openAmount
  }));
  const pedalOff = makeOffsetGroup(pedalPivot, 'pedal_open_offset', { rot: [openAmount * 0.30, 0, 0] });

  const pedalArm = makeMesh('foot_pedal_arm', bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.022 * S, 0.22 * S, 0.006 * S, 2, 2.5)), matSteel);
  pedalArm.position.set(0, 0, 0.105 * S);
  const pedalPad = markNamedPart(makeMesh('foot_pedal_pad', makeRoundedBox(0.115 * S, 0.024 * S, 0.095 * S, 0.010 * S, 2, 2.4), matRubber));
  pedalPad.position.set(0, 0.012 * S, 0.205 * S);
  pedalOff.add(pedalArm, pedalPad);

  makeStrutBetween('pedal_linkage_rod',
    [0.036 * S, L.pedalY + 0.01 * S, 0.068 * S],
    [L.rBowl + 0.018 * S, L.basinY - 0.040 * S, L.basinZ - 0.035 * S],
    0.008 * S, matSteel, { parent: animGroup, embed: 0.014 * S });

  // 8. Asymmetric Side Emergency Caddy (Spare Saline Bottle + Inspection Tag)
  const caddyBracket = markNamedPart(makeMesh('side_caddy_bracket', bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.105 * S, 0.095 * S, 0.012 * S, 2, 2.5)), matSteel));
  caddyBracket.position.set(-0.088 * S, L.caddyY, 0.012 * S);
  animGroup.add(caddyBracket);

  const bottleGeo = makeLatheProfile([
    [0, 0], [0.034 * S, 0], [0.036 * S, 0.012 * S], [0.036 * S, 0.115 * S],
    [0.026 * S, 0.145 * S], [0.014 * S, 0.158 * S], [0.014 * S, 0.180 * S], [0, 0.180 * S]
  ], 14);
  const bottleMesh = makeMesh('saline_wash_bottle', bottleGeo, matTrim);
  bottleMesh.position.set(-0.098 * S, L.caddyY - 0.042 * S, 0.012 * S);
  bottleMesh.rotation.z = 0.04;
  animGroup.add(bottleMesh);
  bottleGeo.dispose();

  const inspectTag = makeMesh('inspection_tag_card', makeRoundedBox(0.056 * S, 0.088 * S, 0.008 * S, 0.003 * S, 1, 2.5), matTrim);
  inspectTag.position.set(-0.068 * S, L.basinY - 0.095 * S, 0.025 * S);
  inspectTag.rotation.set(0.06, -0.22, 0.12);
  animGroup.add(inspectTag);

  // 9. High-Visibility ANSI Emergency Eyewash Signboard
  const signClamp = makeMesh('sign_pipe_clamp', makeRoundedBox(0.095 * S, 0.085 * S, 0.085 * S, 0.012 * S, 2, 2.5), matSteel);
  signClamp.position.set(0, L.signY, 0);
  const signFrame = markNamedPart(makeMesh('emergency_sign_board', bakeConvexEdgeHighlight(makeRoundedBox(L.signW, L.signH, 0.022 * S, 0.010 * S, 2, 2.4)), matSteel));
  signFrame.position.set(0, L.signY, L.rPipe + 0.016 * S);
  animGroup.add(signClamp, signFrame);

  const matSignDecal = makeCanvasDecal('mat_eyewash_sign_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#147A40';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#FFFFFF';
    ctx2d.lineWidth = 14;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    // White header bar
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.fillRect(28, 28, w - 56, 66);
    ctx2d.fillStyle = '#147A40';
    ctx2d.font = 'bold 44px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('EMERGENCY', w * 0.5, 62, w - 80);
    // Stylized eye + droplet icon on left
    ctx2d.strokeStyle = '#FFFFFF';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.moveTo(64, 152);
    ctx2d.quadraticCurveTo(118, 112, 172, 152);
    ctx2d.quadraticCurveTo(118, 192, 64, 152);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.beginPath();
    ctx2d.arc(118, 152, 16, 0, Math.PI * 2);
    ctx2d.fill();
    // Water droplets below eye
    for (const dx of [-24, 0, 24]) {
      ctx2d.beginPath();
      ctx2d.arc(118 + dx, 196, 7, 0, Math.PI * 2);
      ctx2d.fill();
    }
    // Main label on right
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 52px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('EYE WASH', w * 0.65, 164, w * 0.54);
  }, { width: 512, height: 256, roughness: 0.34, metalness: 0.04 });

  mountSurfaceDecal('emergency_sign_decal', signFrame, matSignDecal, [L.signW * 0.90, L.signH * 0.88], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 10. Optional Overhead Drench Shower Assembly vs Compact Beacon Finial
  if (hasOverheadShower) {
    const gooseGeo = makeTaperedTube([
      [0, pipeTopY - 0.02 * S, 0],
      [0, L.showerTopY + 0.02 * S, 0.04 * S],
      [0, L.showerTopY + 0.055 * S, L.showerReachZ * 0.55],
      [0, L.showerTopY + 0.030 * S, L.showerReachZ],
      [0, L.showerTopY - 0.08 * S, L.showerReachZ]
    ], 0.028 * S, 18, 12);
    const gooseMesh = markNamedPart(makeMesh('shower_gooseneck_pipe', gooseGeo, matShell));
    animGroup.add(gooseMesh);
    gooseGeo.dispose();

    const showerValve = makeMesh('shower_top_valve', bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.068 * S, 0.074 * S, 0.012 * S, 2, 2.5)), matBrass);
    showerValve.position.set(0, L.showerTopY + 0.042 * S, L.showerReachZ * 0.42);
    animGroup.add(showerValve);

    const headGeo = makeLatheProfile([
      [0, 0.115 * S], [0.036 * S, 0.115 * S], [0.052 * S, 0.080 * S],
      [L.rShowerHead, 0.012 * S], [L.rShowerHead, 0], [L.rShowerHead * 0.90, 0],
      [L.rShowerHead * 0.84, 0.018 * S], [0, 0.018 * S]
    ], 22);
    const showerHead = markNamedPart(makeMesh('overhead_shower_head', headGeo, matShell));
    showerHead.position.set(0, L.showerTopY - 0.185 * S, L.showerReachZ);
    animGroup.add(showerHead);
    headGeo.dispose();

    const sprayDiscGeo = makeLatheProfile([
      [0, 0], [L.rShowerHead * 0.82, 0], [L.rShowerHead * 0.82, 0.010 * S], [0, 0.010 * S]
    ], 18);
    const sprayDisc = makeMesh('shower_spray_disc', sprayDiscGeo, matSteel);
    sprayDisc.position.set(0, L.showerTopY - 0.172 * S, L.showerReachZ);
    animGroup.add(sprayDisc);
    sprayDiscGeo.dispose();

    // Pull-rod & triangular drench activation grip
    const pullX = -0.14 * S;
    const pullZ = L.showerReachZ * 0.42;
    makeStrutBetween('shower_valve_lever_arm',
      [0, L.showerTopY + 0.042 * S, pullZ],
      [pullX, L.showerTopY + 0.042 * S, pullZ],
      0.010 * S, matSteel, { parent: animGroup, embed: 0.014 * S });
    makeStrutBetween('shower_pull_rod',
      [pullX, L.showerTopY + 0.042 * S, pullZ],
      [pullX, L.pullHandleY + 0.095 * S, pullZ],
      0.008 * S, matSteel, { parent: animGroup, embed: 0.012 * S });

    const triGripGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
      [0, 0.095 * S], [0.082 * S, -0.042 * S], [-0.082 * S, -0.042 * S]
    ], 0.018 * S, 0.005 * S, {
      axis: 'z',
      cornerRadius: 0.010 * S,
      holes: [[[0, 0.052 * S], [0.048 * S, -0.020 * S], [-0.048 * S, -0.020 * S]]]
    }));
    const triGrip = markNamedPart(makeMesh('shower_pull_handle', triGripGeo, matTrim));
    triGrip.position.set(pullX, L.pullHandleY, pullZ);
    animGroup.add(triGrip);
    triGripGeo.dispose();
  }

  // 11. Top Emergency LED Beacon (Localized Night Emissive <= 10%)
  const beaconBaseY = hasOverheadShower ? L.showerTopY + 0.068 * S : pipeTopY;
  const beaconZ = hasOverheadShower ? L.showerReachZ * 0.42 : 0;
  const beaconCapGeo = makeLatheProfile([
    [0, -0.012 * S], [0.044 * S, -0.012 * S], [0.044 * S, 0.022 * S], [0.036 * S, 0.028 * S], [0, 0.028 * S]
  ], 14);
  const beaconBase = makeMesh('beacon_housing_base', beaconCapGeo, matSteel);
  beaconBase.position.set(0, beaconBaseY, beaconZ);
  animGroup.add(beaconBase);
  beaconCapGeo.dispose();

  const beaconCoreGeo = makeLatheProfile([
    [0, 0], [0.022 * S, 0], [0.022 * S, 0.044 * S], [0.012 * S, 0.056 * S], [0, 0.058 * S]
  ], 12);
  const beaconCore = markNamedPart(makeMesh('emergency_beacon_core', beaconCoreGeo, matBeacon, false));
  beaconCore.position.set(0, beaconBaseY + 0.024 * S, beaconZ);
  animGroup.add(beaconCore);
  beaconCoreGeo.dispose();

  const beaconDomeGeo = makeLatheProfile([
    [0, 0], [0.034 * S, 0], [0.034 * S, 0.048 * S], [0.026 * S, 0.068 * S], [0.012 * S, 0.076 * S], [0, 0.078 * S]
  ], 16);
  const beaconDome = makeMesh('emergency_beacon_dome', beaconDomeGeo, matGlass, false);
  beaconDome.position.set(0, beaconBaseY + 0.022 * S, beaconZ);
  animGroup.add(beaconDome);
  beaconDomeGeo.dispose();

  // 12. Standard Hardware Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, L.basinY + 0.02 * S, L.basinZ], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup']
  });
  addSocket('slot_1', animGroup, [-0.098 * S, L.caddyY + 0.055 * S, 0.012 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('pipe_port', animGroup, [0, 0.34 * S, -0.155 * S], [0, Math.PI, 0], {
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