// Asset: tactical_camp_stove | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Dual-jet folding tactical camp stove with hollow windscreen lid, brass valves & optional fuel canister.

export const meta = {
  id: 'tactical_camp_stove',
  name: 'Tactical Camp Stove',
  pack: 'camping_outdoor',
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
  affordances: ['placeable_floor', 'openable_container', 'cooking_station', 'customizable_colorway'],
  sceneTags: ['camping', 'tactical', 'stove', 'outdoor', 'survival', 'military', 'cooking', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Left primary burner grate center for placing mess tins, tactical kettles, or skillets',
    slot_1: 'Right auxiliary burner grate center for mugs, ration tins, or secondary pots',
    interior_socket: 'Inside recessed stainless burner deck for ignition kits or fuel accessories'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'olive_drab',
      options: ['olive_drab', 'coyote_tan', 'matte_black']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    stoveWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.56,
      min: 0.44,
      max: 0.72,
      step: 0.04
    },
    hasFuelCanister: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.85,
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
      label: 'Olive Drab Field Stove',
      values: { colorway: 'olive_drab', accentColor: '', stoveWidth: 0.56, hasFuelCanister: true, openAmount: 0.85, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Folded Recon Case',
      values: { colorway: 'matte_black', accentColor: '', stoveWidth: 0.44, hasFuelCanister: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Expedition Dual-Jet Rig',
      values: { colorway: 'coyote_tan', accentColor: '', stoveWidth: 0.72, hasFuelCanister: true, openAmount: 1.0, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Ops Active Burners',
      values: { colorway: 'matte_black', accentColor: '#00E5FF', stoveWidth: 0.60, hasFuelCanister: true, openAmount: 0.90, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Desert Compact Burner',
      values: { colorway: 'coyote_tan', accentColor: '#FF9E2C', stoveWidth: 0.64, hasFuelCanister: false, openAmount: 0.65, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'tactical_mess_tin',
    'field_water_canteen',
    'folding_camp_lantern',
    'military_ration_crate'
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

  const colorway = pick(options.colorway, ['olive_drab', 'coyote_tan', 'matte_black'], 'olive_drab');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const stoveWidth = clamp(options.stoveWidth, 0.44, 0.72, 0.56);
  const hasFuelCanister = options.hasFuelCanister !== undefined ? Boolean(options.hasFuelCanister) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.85);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, stoveWidth, hasFuelCanister, openAmount, nightMode, scale: scaleVal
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
    olive_drab:  { body: '#4B5842', canister: '#5A6B4C', rubber: '#282C30', steel: '#AEB8C2', brass: '#D4A24C', iron: '#353B42', flame: '#00D8FF', igniter: '#C93B4B' },
    coyote_tan:  { body: '#9B825E', canister: '#8A714E', rubber: '#332C25', steel: '#B4BCC4', brass: '#D9A84E', iron: '#3C3A38', flame: '#FF9E2C', igniter: '#C93B4B' },
    matte_black: { body: '#2F343C', canister: '#414852', rubber: '#1F2227', steel: '#A2ACB8', brass: '#CFA049', iron: '#2A2F36', flame: '#00E5FF', igniter: '#E04838' }
  };
  const pal = PALETTES[colorway] || PALETTES.olive_drab;
  const flameHex = resolveHex(accentColor, pal.flame);

  const S = scaleVal;
  const bodyW = stoveWidth * S;
  const bodyH = 0.148 * S;
  const bodyD = 0.36 * S;
  const footH = 0.032 * S;
  const lidH = 0.056 * S;
  const wallT = 0.024 * S;
  const recessDepth = 0.068 * S;
  const deckY = footH + bodyH - recessDepth;
  const trayTopY = deckY + 0.010 * S;
  const grateTopY = footH + bodyH - 0.008 * S;
  const lidHingeY = footH + bodyH;
  const lidHingeZ = -bodyD * 0.5;
  const burnerOffsetX = bodyW * 0.24;
  const rBurner = Math.min(0.064 * S, bodyW * 0.125);
  const rCanister = 0.068 * S;
  const canisterH = 0.195 * S;
  const canisterX = bodyW * 0.5 + rCanister + 0.068 * S;
  const canisterZ = -0.02 * S;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.65, 2.45);
  const weather = roleProfile.weatheringPreset || 'subtle';

  const L = strictLayout({
    S, bodyW, bodyH, bodyD, footH, lidH, wallT, recessDepth,
    deckY, trayTopY, grateTopY, lidHingeY, lidHingeZ,
    burnerOffsetX, rBurner, rCanister, canisterH, canisterX, canisterZ,
    smooth
  });

  const matBody = makeMat('mat_stove_body', 'primary_surface', {
    color: pal.body, roughness: 0.54, metalness: 0.22, hdrMetalness: 0.45,
    microTexture: true, microKind: 'panel_lines', weathering: weather
  });
  const matCanister = makeMat('mat_fuel_canister', 'secondary_trim', {
    color: pal.canister, roughness: 0.46, metalness: 0.30, hdrMetalness: 0.55,
    microTexture: true, microKind: 'metal', weathering: weather
  });
  const matRubber = makeMat('mat_stove_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matHose = makeMat('mat_fuel_hose', 'secondary_trim', {
    color: '#3A4048', roughness: 0.74, metalness: 0.12,
    microTexture: true, microKind: 'carbon_weave'
  });
  const matSteel = makeMat('mat_stove_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_stove_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matIron = makeMat('mat_stove_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.82
  });
  const matIgniter = makeMat('mat_stove_igniter', 'cloth_accent', {
    color: pal.igniter, roughness: 0.38, metalness: 0.08
  });
  const matFlame = makeMat('mat_burner_flame', 'emissive_core', {
    color: flameHex, roughness: 0.14, metalness: 0.06,
    emissive: flameHex, emissiveIntensity: nightMode ? 1.55 : 0.16,
    dayEmissive: flameHex, dayEmissiveIntensity: 0.16,
    nightEmissive: flameHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.olive_drab;
    const fHex = rHex(applied.accentColor, p.flame);
    if (matByName.mat_stove_body) matByName.mat_stove_body.color.set(p.body);
    if (matByName.mat_fuel_canister) matByName.mat_fuel_canister.color.set(p.canister);
    if (matByName.mat_stove_rubber) matByName.mat_stove_rubber.color.set(p.rubber);
    if (matByName.mat_stove_steel) matByName.mat_stove_steel.color.set(p.steel);
    if (matByName.mat_stove_brass) matByName.mat_stove_brass.color.set(p.brass);
    if (matByName.mat_stove_iron) matByName.mat_stove_iron.color.set(p.iron);
    if (matByName.mat_stove_igniter) matByName.mat_stove_igniter.color.set(p.igniter);
    if (matByName.mat_burner_flame) {
      matByName.mat_burner_flame.color.set(fHex);
      setDayEmissive(matByName.mat_burner_flame, fHex, 0.16);
      setNightEmissive(matByName.mat_burner_flame, fHex, 1.55);
    }
  });

  // 1. Hollow Recessed Base Chassis & Stainless Drip Tray
  const baseGeo = makeRecessedPanel(L.bodyW, L.bodyH, L.bodyD, L.wallT, L.recessDepth, 0.011 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('stove_base', baseGeo, matBody));
  baseMesh.position.set(0, L.footH + L.bodyH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const trayW = L.bodyW - L.wallT * 2 - 0.014 * S;
  const trayD = L.bodyD - L.wallT * 2 - 0.014 * S;
  const trayGeo = makeRoundedBox(trayW, 0.012 * S, trayD, 0.004 * S, 1, L.smooth);
  const trayMesh = markNamedPart(makeMesh('stove_drip_tray', trayGeo, matSteel));
  trayMesh.position.set(0, L.deckY + 0.004 * S, 0);
  animGroup.add(trayMesh);
  trayGeo.dispose();

  // 2. Rubberized Feet & Corner Bumpers
  const footGeo = makeLatheProfile([
    [0, 0],
    [0.028 * S, 0],
    [0.032 * S, 0.008 * S],
    [0.025 * S, L.footH],
    [0.022 * S, L.footH + 0.012 * S],
    [0, L.footH + 0.012 * S]
  ], 12);
  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, L.bodyH * 0.88, 0.044 * S, 0.010 * S, 2, L.smooth));
  const rivetGeo = new THREE.SphereGeometry(0.007 * S, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`stove_foot_${tag}`, footGeo, matRubber);
      foot.position.set(sx * (L.bodyW * 0.5 - 0.052 * S), 0, sz * (L.bodyD * 0.5 - 0.050 * S));
      animGroup.add(foot);

      const bumper = makeMesh(`stove_bumper_${tag}`, bumperGeo, matRubber);
      bumper.position.set(sx * (L.bodyW * 0.5 - 0.013 * S), L.footH + L.bodyH * 0.5, sz * (L.bodyD * 0.5 - 0.013 * S));
      animGroup.add(bumper);

      const rivet = makeMesh(`stove_corner_rivet_${tag}`, rivetGeo, matBrass);
      rivet.position.set(sx * (L.bodyW * 0.5 - 0.012 * S), L.footH + L.bodyH * 0.78, sz * (L.bodyD * 0.5 + 0.010 * S));
      animGroup.add(rivet);
    }
  }
  footGeo.dispose();
  bumperGeo.dispose();
  rivetGeo.dispose();

  // 3. Front Control Bay, Dual Knurled Brass Regulator Valves, Piezo Igniter & Carry Handle
  const panelW = L.bodyW * 0.68;
  const panelH = L.bodyH * 0.50;
  const panelD = 0.024 * S;
  const panelY = L.footH + L.bodyH * 0.60;
  const panelZ = L.bodyD * 0.5 + 0.009 * S;
  const panelGeo = makeRecessedPanel(panelW, panelH, panelD, 0.011 * S, 0.010 * S, 0.004 * S, { upAxis: '+z' });
  const panelMesh = markNamedPart(makeMesh('stove_control_panel', panelGeo, matIron));
  panelMesh.position.set(0, panelY, panelZ);
  animGroup.add(panelMesh);
  panelGeo.dispose();

  const knobGeo = makeLatheProfile([
    [0, -0.010 * S],
    [0.014 * S, -0.010 * S],
    [0.014 * S, 0.006 * S],
    [0.022 * S, 0.010 * S],
    [0.022 * S, 0.024 * S],
    [0.017 * S, 0.028 * S],
    [0, 0.028 * S]
  ], 14);
  knobGeo.rotateX(Math.PI * 0.5);
  const pointerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.007 * S, 0.036 * S, 0.010 * S, 0.002 * S, 1, 2.6));

  for (const [side, sx] of [['l', -1], ['r', 1]]) {
    const valvePivot = markNamedPart(mountPivotAtLocal(`valve_${side}_pivot`, animGroup, [sx * panelW * 0.30, panelY, panelZ + panelD * 0.5 - 0.006 * S], {
      role: 'control_dial',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['z'],
      limitsDeg: { z: [-180, 180] }
    }));
    const dialOff = makeOffsetGroup(valvePivot, `valve_${side}_offset`, { rot: [0, 0, nightMode ? sx * 0.65 : 0] });
    const knob = makeMesh(`stove_valve_knob_${side}`, knobGeo, matBrass);
    dialOff.add(knob);
    const ptr = makeMesh(`stove_valve_pointer_${side}`, pointerGeo, matRubber);
    ptr.position.set(0, 0.005 * S, 0.026 * S);
    dialOff.add(ptr);
  }
  knobGeo.dispose();
  pointerGeo.dispose();

  const shroudGeo = makeLatheProfile([
    [0, -0.008 * S],
    [0.017 * S, -0.008 * S],
    [0.017 * S, 0.014 * S],
    [0.013 * S, 0.014 * S],
    [0.013 * S, 0.004 * S],
    [0, 0.004 * S]
  ], 12);
  shroudGeo.rotateX(Math.PI * 0.5);
  const shroudMesh = makeMesh('stove_igniter_shroud', shroudGeo, matSteel);
  shroudMesh.position.set(-0.022 * S, panelY, panelZ + panelD * 0.5 - 0.006 * S);
  animGroup.add(shroudMesh);
  shroudGeo.dispose();

  const igniterGeo = makeLatheProfile([
    [0, -0.006 * S],
    [0.011 * S, -0.006 * S],
    [0.011 * S, 0.018 * S],
    [0.008 * S, 0.021 * S],
    [0, 0.021 * S]
  ], 12);
  igniterGeo.rotateX(Math.PI * 0.5);
  const igniterBtn = markNamedPart(makeMesh('stove_piezo_button', igniterGeo, matIgniter));
  igniterBtn.position.set(-0.022 * S, panelY, panelZ + panelD * 0.5 - 0.006 * S);
  animGroup.add(igniterBtn);
  igniterGeo.dispose();

  const ledBezelGeo = makeLatheProfile([
    [0, -0.006 * S],
    [0.010 * S, -0.006 * S],
    [0.010 * S, 0.008 * S],
    [0.007 * S, 0.008 * S],
    [0, 0.008 * S]
  ], 10);
  ledBezelGeo.rotateX(Math.PI * 0.5);
  const ledBezel = makeMesh('stove_led_bezel', ledBezelGeo, matSteel);
  ledBezel.position.set(0.026 * S, panelY, panelZ + panelD * 0.5 - 0.006 * S);
  animGroup.add(ledBezel);
  ledBezelGeo.dispose();

  const ledMesh = markNamedPart(makeMesh('stove_status_led', new THREE.SphereGeometry(0.007 * S, 10, 8), matFlame, false));
  ledMesh.position.set(0.026 * S, panelY, panelZ + panelD * 0.5 + 0.003 * S);
  animGroup.add(ledMesh);

  // Lower-front folding carry handle
  const handleY = L.footH + L.bodyH * 0.19;
  const handleHalfW = Math.min(0.11 * S, L.bodyW * 0.22);
  const handlePts = [
    [-handleHalfW, handleY, L.bodyD * 0.5 - 0.006 * S],
    [-handleHalfW, handleY, L.bodyD * 0.5 + 0.044 * S],
    [-handleHalfW * 0.80, handleY, L.bodyD * 0.5 + 0.052 * S],
    [handleHalfW * 0.80, handleY, L.bodyD * 0.5 + 0.052 * S],
    [handleHalfW, handleY, L.bodyD * 0.5 + 0.044 * S],
    [handleHalfW, handleY, L.bodyD * 0.5 - 0.006 * S]
  ];
  const handleGeo = makeTaperedTube(handlePts, 0.008 * S, 20, 8, { profile: 'round' });
  const handleBar = markNamedPart(makeMesh('stove_carry_handle', handleGeo, matSteel));
  animGroup.add(handleBar);
  handleGeo.dispose();

  const gripGeo = makeLatheProfile([
    [0, -handleHalfW * 0.56],
    [0.013 * S, -handleHalfW * 0.54],
    [0.0145 * S, 0],
    [0.013 * S, handleHalfW * 0.54],
    [0, handleHalfW * 0.56]
  ], 12);
  gripGeo.rotateZ(Math.PI * 0.5);
  const gripSleeve = makeMesh('stove_handle_grip', gripGeo, matRubber);
  gripSleeve.position.set(0, handleY, L.bodyD * 0.5 + 0.052 * S);
  animGroup.add(gripSleeve);
  gripGeo.dispose();

  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.026 * S, 0.020 * S, 0.004 * S, 1, 2.8));
  for (const [side, sx] of [['l', -1], ['r', 1]]) {
    const brk = makeMesh(`stove_handle_bracket_${side}`, bracketGeo, matIron);
    brk.position.set(sx * handleHalfW, handleY, L.bodyD * 0.5 + 0.004 * S);
    animGroup.add(brk);
  }
  bracketGeo.dispose();

  // 4. Back-3/4 Details (Twin Hinges, Rear Louvers) & Left Side MOLLE Lash Loops
  const hingeGeo = makeLatheProfile([
    [0, -0.030 * S],
    [0.011 * S, -0.030 * S],
    [0.011 * S, 0.030 * S],
    [0, 0.030 * S]
  ], 10);
  hingeGeo.rotateZ(Math.PI * 0.5);
  for (const [side, sx] of [['l', -1], ['r', 1]]) {
    const hinge = makeMesh(`stove_rear_hinge_${side}`, hingeGeo, matSteel);
    hinge.position.set(sx * L.bodyW * 0.30, L.lidHingeY, L.lidHingeZ - 0.005 * S);
    animGroup.add(hinge);
  }
  hingeGeo.dispose();

  const louverGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.58, 0.012 * S, 0.014 * S, 0.003 * S, 1, 2.6));
  for (let i = 0; i < 3; i++) {
    const louver = makeMesh(`stove_rear_louver_${i + 1}`, louverGeo, matIron);
    louver.position.set(0, L.footH + L.bodyH * (0.30 + i * 0.21), -L.bodyD * 0.5 - 0.004 * S);
    animGroup.add(louver);
  }
  louverGeo.dispose();

  const molleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.014 * S, 0.068 * S, 0.003 * S, 1, 2.6));
  for (const [i, mz] of [[1, -0.065 * S], [2, 0.065 * S]]) {
    const loop = makeMesh(`stove_side_lash_${i}`, molleGeo, matIron);
    loop.position.set(-L.bodyW * 0.5 - 0.004 * S, L.footH + L.bodyH * 0.52, mz);
    animGroup.add(loop);
  }
  molleGeo.dispose();

  // 5. Dual Jet Burners, Flame Rings & Cast-Iron Pot-Support Grates
  const bowlGeo = makeLatheProfile([
    [0, 0],
    [L.rBurner * 0.92, 0],
    [L.rBurner * 1.05, 0.012 * S],
    [L.rBurner * 0.82, 0.026 * S],
    [L.rBurner * 0.62, 0.036 * S],
    [0, 0.036 * S]
  ], 16);
  const crownGeo = makeLatheProfile([
    [0, 0.030 * S],
    [L.rBurner * 0.68, 0.030 * S],
    [L.rBurner * 0.72, 0.044 * S],
    [L.rBurner * 0.54, 0.048 * S],
    [0, 0.048 * S]
  ], 16);
  const flameRingGeo = new THREE.TorusGeometry(L.rBurner * 0.56, 0.0075 * S, 8, 18);
  flameRingGeo.rotateX(Math.PI * 0.5);

  const prongH = L.grateTopY - L.trayTopY;
  const prongReach = L.rBurner * 1.48;
  const prongGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [L.rBurner * 0.52, 0],
    [prongReach, 0],
    [prongReach, prongH * 0.88],
    [L.rBurner * 0.88, prongH],
    [L.rBurner * 0.52, prongH * 0.78],
    [L.rBurner * 0.52, prongH * 0.54],
    [prongReach * 0.76, prongH * 0.54],
    [prongReach * 0.76, prongH * 0.24],
    [L.rBurner * 0.52, prongH * 0.24]
  ], 0.011 * S, 0.002 * S, { axis: 'z', cornerRadius: 0.002 * S, bevelSegments: 1 }));

  for (const [side, sx] of [['l', -1], ['r', 1]]) {
    const bx = sx * L.burnerOffsetX;
    const bowl = markNamedPart(makeMesh(`stove_burner_bowl_${side}`, bowlGeo, matIron));
    bowl.position.set(bx, L.trayTopY - 0.004 * S, 0);
    animGroup.add(bowl);

    const crown = makeMesh(`stove_burner_crown_${side}`, crownGeo, matBrass);
    crown.position.set(bx, L.trayTopY - 0.004 * S, 0);
    animGroup.add(crown);

    const flame = markNamedPart(makeMesh(`stove_burner_flame_${side}`, flameRingGeo, matFlame, false));
    flame.position.set(bx, L.trayTopY + 0.045 * S, 0);
    animGroup.add(flame);

    for (let k = 0; k < 4; k++) {
      const ang = (k * Math.PI * 0.5) + Math.PI * 0.25;
      const prong = makeMesh(`stove_grate_${side}_${k + 1}`, prongGeo, matIron);
      prong.position.set(bx, L.trayTopY - 0.003 * S, 0);
      prong.rotation.y = ang;
      animGroup.add(prong);
    }
  }
  bowlGeo.dispose();
  crownGeo.dispose();
  flameRingGeo.dispose();
  prongGeo.dispose();

  // 6. Hinged Hollow Windscreen Lid (Zeroed Rest Pose -> lid_open_offset)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.72, 0, 0] });

  const lidGeo = makeRecessedPanel(L.bodyW, L.lidH, L.bodyD, L.wallT * 0.90, L.lidH * 0.68, 0.010 * S, { upAxis: '-y' });
  const lidMesh = markNamedPart(makeMesh('stove_lid', lidGeo, matBody));
  lidMesh.position.set(0, L.lidH * 0.5, L.bodyD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  // Exterior structural reinforcement ribs (framed cleanly around center decal)
  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.014 * S, L.bodyD * 0.78, 0.004 * S, 1, L.smooth));
  for (const [side, sx] of [['l', -1], ['r', 1]]) {
    const rib = makeMesh(`stove_lid_rib_${side}`, ribGeo, matRubber);
    rib.position.set(sx * L.bodyW * 0.37, L.lidH + 0.004 * S, L.bodyD * 0.5);
    lidOffset.add(rib);
  }
  ribGeo.dispose();

  // Inner fold-down windscreen side baffles tucked cleanly inside lid recess
  const baffleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.008 * S, L.lidH * 0.55, L.bodyD * 0.72, 0.002 * S, 1, 2.4));
  for (const [side, sx] of [['l', -1], ['r', 1]]) {
    const baffle = makeMesh(`stove_windscreen_baffle_${side}`, baffleGeo, matSteel);
    baffle.position.set(sx * (L.bodyW * 0.5 - L.wallT - 0.008 * S), L.lidH * 0.42, L.bodyD * 0.5);
    lidOffset.add(baffle);
  }
  baffleGeo.dispose();

  // Dual front tactical toggle latches & catch plates
  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.044 * S, 0.016 * S, 0.004 * S, 1, 2.8));
  const catchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.040 * S, 0.022 * S, 0.014 * S, 0.003 * S, 1, 2.8));
  for (const [side, sx] of [['l', -1], ['r', 1]]) {
    const lx = sx * L.bodyW * 0.34;
    const latch = makeMesh(`stove_lid_latch_${side}`, latchGeo, matSteel);
    latch.position.set(lx, L.lidH * 0.25, L.bodyD + 0.006 * S);
    lidOffset.add(latch);

    const catchPlate = makeMesh(`stove_base_catch_${side}`, catchGeo, matSteel);
    catchPlate.position.set(lx, L.lidHingeY - 0.022 * S, L.bodyD * 0.5 + 0.005 * S);
    animGroup.add(catchPlate);
  }
  latchGeo.dispose();
  catchGeo.dispose();

  // Tactical Lid Stencil Decal (unobstructed outer +Y face of lid)
  const matLidDecal = makeCanvasDecal('mat_stove_stencil_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = 'rgba(235, 224, 196, 0.85)';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.fillStyle = 'rgba(235, 224, 196, 0.92)';
    ctx2d.font = 'bold 44px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('TAC-STOVE MK.IV', w * 0.5, h * 0.42, w - 64);
    ctx2d.font = 'bold 24px monospace';
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.fillText('DUAL-JET // FIELD OPS', w * 0.5, h * 0.72, w - 64);
  }, { width: 512, height: 160, roughness: 0.48, metalness: 0.12 });
  mountSurfaceDecal('stove_lid_stencil', lidMesh, matLidDecal, [L.bodyW * 0.56, L.bodyD * 0.36], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  // 7. Optional Pressurized Iso-Butane Fuel Canister, Brass Regulator, Pressure Gauge & Braided Hose
  let canisterMesh = null;
  if (hasFuelCanister) {
    const canGeo = makeLatheProfile([
      [0, 0.005 * S],
      [L.rCanister * 0.88, 0.005 * S],
      [L.rCanister * 0.96, 0],
      [L.rCanister, 0.008 * S],
      [L.rCanister, L.canisterH * 0.74],
      [L.rCanister * 0.88, L.canisterH * 0.88],
      [L.rCanister * 0.48, L.canisterH * 0.96],
      [L.rCanister * 0.32, L.canisterH],
      [0, L.canisterH]
    ], 18);
    canisterMesh = markNamedPart(makeMesh('stove_fuel_canister', canGeo, matCanister));
    canisterMesh.position.set(L.canisterX, 0, L.canisterZ);
    animGroup.add(canisterMesh);
    canGeo.dispose();

    const bandGeo = makeLatheProfile([
      [L.rCanister - 0.001 * S, L.canisterH * 0.46],
      [L.rCanister + 0.0035 * S, L.canisterH * 0.47],
      [L.rCanister + 0.0035 * S, L.canisterH * 0.59],
      [L.rCanister - 0.001 * S, L.canisterH * 0.60]
    ], 18);
    const canBand = makeMesh('stove_canister_band', bandGeo, matBrass);
    canBand.position.set(L.canisterX, 0, L.canisterZ);
    animGroup.add(canBand);
    bandGeo.dispose();

    const regGeo = makeLatheProfile([
      [0, L.canisterH - 0.006 * S],
      [0.022 * S, L.canisterH - 0.006 * S],
      [0.024 * S, L.canisterH + 0.018 * S],
      [0.019 * S, L.canisterH + 0.032 * S],
      [0, L.canisterH + 0.032 * S]
    ], 12);
    const regMesh = markNamedPart(makeMesh('stove_fuel_regulator', regGeo, matBrass));
    regMesh.position.set(L.canisterX, 0, L.canisterZ);
    animGroup.add(regMesh);
    regGeo.dispose();

    // Circular pressure gauge mounted atop regulator
    const rGauge = 0.022 * S;
    const gaugeGeo = makeLatheProfile([
      [0, 0],
      [rGauge, 0],
      [rGauge, 0.014 * S],
      [rGauge * 0.90, 0.016 * S],
      [0, 0.016 * S]
    ], 16);
    const gaugeMesh = markNamedPart(makeMesh('stove_pressure_gauge', gaugeGeo, matSteel));
    gaugeMesh.position.set(L.canisterX, L.canisterH + 0.028 * S, L.canisterZ);
    animGroup.add(gaugeMesh);
    gaugeGeo.dispose();

    const matGaugeDecal = makeCanvasDecal('mat_pressure_gauge_decal', (ctx2d, w, h) => {
      const cx = w * 0.5;
      const cy = h * 0.5;
      const rad = w * 0.44;
      ctx2d.fillStyle = '#F2EFE6';
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.strokeStyle = '#2A2F36';
      ctx2d.lineWidth = 8;
      ctx2d.stroke();
      ctx2d.strokeStyle = '#3B8C5A';
      ctx2d.lineWidth = 10;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, rad * 0.76, Math.PI * 0.85, Math.PI * 1.75);
      ctx2d.stroke();
      ctx2d.strokeStyle = '#C93B4B';
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, rad * 0.76, Math.PI * 1.75, Math.PI * 2.15);
      ctx2d.stroke();
      ctx2d.strokeStyle = '#1E2226';
      ctx2d.lineWidth = 7;
      ctx2d.beginPath();
      ctx2d.moveTo(cx, cy);
      ctx2d.lineTo(cx + rad * 0.56, cy - rad * 0.28);
      ctx2d.stroke();
      ctx2d.fillStyle = '#2A2F36';
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, 10, 0, Math.PI * 2);
      ctx2d.fill();
    }, { width: 128, height: 128, clipCircle: true, roughness: 0.22, metalness: 0.05 });
    mountSurfaceDecal('stove_gauge_dial', gaugeMesh, matGaugeDecal, [rGauge * 1.75, rGauge * 1.75], {
      face: '+y',
      shape: 'circle',
      surfaceOffset: 0.003 * S,
      parent: animGroup
    });

    // Brass inlet coupler on right flank of stove base
    const inletY = L.footH + L.bodyH * 0.48;
    const inletGeo = makeLatheProfile([
      [0, -0.014 * S],
      [0.014 * S, -0.014 * S],
      [0.014 * S, 0.012 * S],
      [0.010 * S, 0.022 * S],
      [0, 0.022 * S]
    ], 10);
    inletGeo.rotateZ(-Math.PI * 0.5);
    const inletMesh = makeMesh('stove_fuel_inlet', inletGeo, matBrass);
    inletMesh.position.set(L.bodyW * 0.5, inletY, L.canisterZ);
    animGroup.add(inletMesh);
    inletGeo.dispose();

    // Braided flexible fuel hose connecting regulator to stove inlet (embedded >= 0.015m at both ends)
    const hosePts = [
      [L.canisterX - 0.006 * S, L.canisterH + 0.014 * S, L.canisterZ],
      [L.canisterX - L.rCanister * 0.72, L.canisterH + 0.008 * S, L.canisterZ + 0.022 * S],
      [(L.bodyW * 0.5 + L.canisterX) * 0.5, L.footH + L.bodyH * 0.78, L.canisterZ + 0.036 * S],
      [L.bodyW * 0.5 + 0.032 * S, inletY + 0.006 * S, L.canisterZ + 0.014 * S],
      [L.bodyW * 0.5 - 0.004 * S, inletY, L.canisterZ]
    ];
    const hoseGeo = makeTaperedTube(hosePts, 0.0075 * S, 20, 8, { profile: 'round' });
    const hoseMesh = markNamedPart(makeMesh('stove_fuel_hose', hoseGeo, matHose));
    animGroup.add(hoseMesh);
    hoseGeo.dispose();
  }

  // 8. Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [-L.burnerOffsetX, L.grateTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.burnerOffsetX, L.grateTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [0, L.trayTopY + 0.010 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });

  addAutoCollider(baseMesh, {
    name: 'col_stove_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(lidMesh, {
    name: 'col_stove_lid',
    type: 'box',
    parentNode: lidOffset,
    layer: 'prop'
  });
  if (canisterMesh) {
    addAutoCollider(canisterMesh, {
      name: 'col_fuel_canister',
      type: 'capsule',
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