// Asset: tactical_pistol_case | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Hard-shell tactical pistol case with hollow recessed tub, hinged ribbed lid, biometric LED latch, and optional die-cut foam loadout.
// Rig: hinge_mechanism (lid_pivot -> lid_open_offset) | Align: bottom-only | Faces: +Z

export const meta = {
  id: 'tactical_pistol_case',
  name: 'Tactical Pistol Case',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.45,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'loot_source', 'customizable_colorway'],
  sceneTags: ['tactical', 'pistol', 'case', 'military', 'container', 'armory', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of foam cavity for sidearm or tactical pickup placement',
    slot_1: 'Upper-left accessory bay inside case for suppressor or optic module',
    slot_2: 'Lower-right magazine bay inside case for ammo or small gear',
    top_stack: 'Top center of closed lid for stacking small tactical props or crates'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'obsidian_ops',
      options: ['obsidian_ops', 'olive_drab', 'desert_tan']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    caseWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.58,
      min: 0.48,
      max: 0.72,
      step: 0.04
    },
    hasTacticalLoadout: {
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Obsidian Ops Case',
      values: { colorway: 'obsidian_ops', accentColor: '', caseWidth: 0.58, hasTacticalLoadout: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Case',
      values: { colorway: 'olive_drab', accentColor: '', caseWidth: 0.48, hasTacticalLoadout: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Desert Armory Case',
      values: { colorway: 'desert_tan', accentColor: '', caseWidth: 0.72, hasTacticalLoadout: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Biometric Ready',
      values: { colorway: 'obsidian_ops', accentColor: '#00E5FF', caseWidth: 0.62, hasTacticalLoadout: true, openAmount: 0.5, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Empty Field Case',
      values: { colorway: 'olive_drab', accentColor: '#FF9E2C', caseWidth: 0.66, hasTacticalLoadout: false, openAmount: 0.3, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'tactical_ammo_box',
    'weapon_workbench_rack',
    'field_radio_transceiver',
    'laser_tripwire_mine'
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

  const colorway = pick(options.colorway, ['obsidian_ops', 'olive_drab', 'desert_tan'], 'obsidian_ops');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const caseWidth = clamp(options.caseWidth, 0.48, 0.72, 0.58);
  const hasTacticalLoadout = options.hasTacticalLoadout !== undefined ? Boolean(options.hasTacticalLoadout) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, caseWidth, hasTacticalLoadout, openAmount, nightMode, scale: scaleVal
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
    obsidian_ops: { shell: '#343A44', trim: '#1F242B', foam: '#252930', metal: '#8894A4', brass: '#D4A24C', gun: '#49525E', led: '#00E5FF' },
    olive_drab:   { shell: '#4B5942', trim: '#2A3226', foam: '#242823', metal: '#9AA6B2', brass: '#D4A24C', gun: '#3E4650', led: '#FF9E2C' },
    desert_tan:   { shell: '#B69A72', trim: '#5B4935', foam: '#2C2824', metal: '#4B525C', brass: '#E2B452', gun: '#3A4049', led: '#3FB950' }
  };
  const pal = PALETTES[colorway] || PALETTES.obsidian_ops;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const baseW = caseWidth * S;
  const baseD = 0.42 * S;
  const baseH = 0.132 * S;
  const lidH = 0.068 * S;
  const footH = 0.016 * S;
  const wallT = 0.026 * S;
  const lidHingeY = footH + baseH;
  const lidHingeZ = -baseD * 0.5;
  const innerW = baseW - wallT * 2 - 0.008 * S;
  const innerD = baseD - wallT * 2 - 0.008 * S;
  const cavityFloorY = footH + baseH * 0.22;
  const foamH = baseH * 0.56;
  const foamTopY = cavityFloorY + foamH;
  const smoothness = roleProfile.smoothness || 2.45;
  const L = strictLayout({
    S, baseW, baseD, baseH, lidH, footH, wallT,
    lidHingeY, lidHingeZ, innerW, innerD, cavityFloorY, foamH, foamTopY, smoothness
  });

  const matShell = makeMat('mat_case_shell', 'primary_surface', {
    color: pal.shell, roughness: 0.72, metalness: 0.04,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matTrim = makeMat('mat_case_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.62, metalness: 0.08,
    microTexture: true, microKind: 'knurled_grip'
  });
  const matFoam = makeMat('mat_case_foam', 'cloth_accent', {
    color: pal.foam, roughness: 0.90, metalness: 0.0,
    microTexture: true, microKind: 'rubber'
  });
  const matMetal = makeMat('mat_case_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_case_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matGun = makeMat('mat_case_gun', 'metal_hardware', {
    color: pal.gun, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.86
  });
  const matLed = makeMat('mat_case_led', 'emissive_core', {
    color: ledHex, roughness: 0.12, metalness: 0.15,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.22,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.obsidian_ops;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_case_shell) matByName.mat_case_shell.color.set(p.shell);
    if (matByName.mat_case_trim) matByName.mat_case_trim.color.set(p.trim);
    if (matByName.mat_case_foam) matByName.mat_case_foam.color.set(p.foam);
    if (matByName.mat_case_metal) matByName.mat_case_metal.color.set(p.metal);
    if (matByName.mat_case_brass) matByName.mat_case_brass.color.set(p.brass);
    if (matByName.mat_case_gun) matByName.mat_case_gun.color.set(p.gun);
    if (matByName.mat_case_led) {
      matByName.mat_case_led.color.set(lHex);
      setDayEmissive(matByName.mat_case_led, lHex, 0.22);
      setNightEmissive(matByName.mat_case_led, lHex, 1.45);
    }
  });

  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.wallT, L.baseH * 0.78, 0.011 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('case_base', baseGeo, matShell));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const gasketHalfW = L.baseW * 0.5 - L.wallT * 0.52;
  const gasketHalfD = L.baseD * 0.5 - L.wallT * 0.52;
  const gasketGeo = makeTaperedTube([
    [-gasketHalfW, L.lidHingeY, -gasketHalfD],
    [gasketHalfW, L.lidHingeY, -gasketHalfD],
    [gasketHalfW, L.lidHingeY, gasketHalfD],
    [-gasketHalfW, L.lidHingeY, gasketHalfD]
  ], 0.0045 * S, 24, 6, { closed: true, profile: 'round' });
  const gasketMesh = makeMesh('case_weather_gasket', gasketGeo, matTrim);
  animGroup.add(gasketMesh);
  gasketGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, L.footH, 0.068 * S, 0.008 * S, 2, L.smoothness));
  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.baseH * 0.86, 0.056 * S, 0.012 * S, 2, L.smoothness));
  const rivetGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`case_foot_${tag}`, footGeo, matTrim);
      foot.position.set(sx * (L.baseW * 0.5 - 0.054 * S), L.footH * 0.5, sz * (L.baseD * 0.5 - 0.054 * S));
      animGroup.add(foot);

      const bumper = makeMesh(`case_bumper_${tag}`, bumperGeo, matTrim);
      bumper.position.set(sx * (L.baseW * 0.5 - 0.016 * S), L.footH + L.baseH * 0.48, sz * (L.baseD * 0.5 - 0.016 * S));
      animGroup.add(bumper);

      const rivet = makeMesh(`case_corner_rivet_${tag}`, rivetGeo, matMetal);
      rivet.position.set(sx * (L.baseW * 0.5 - 0.012 * S), L.footH + L.baseH * 0.78, sz * (L.baseD * 0.5 + 0.012 * S));
      animGroup.add(rivet);
    }

    const sideRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, L.baseH * 0.58, L.baseD * 0.54, 0.005 * S, 2, L.smoothness));
    const sideRib = makeMesh(`case_side_rib_${sx > 0 ? 'l' : 'r'}`, sideRibGeo, matTrim);
    sideRib.position.set(sx * (L.baseW * 0.5 + 0.005 * S), L.footH + L.baseH * 0.5, 0);
    animGroup.add(sideRib);
    sideRibGeo.dispose();

    const loopGeo = new THREE.TorusGeometry(0.018 * S, 0.0045 * S, 8, 12);
    const sideLoop = makeMesh(`case_tie_loop_${sx > 0 ? 'l' : 'r'}`, loopGeo, matMetal);
    sideLoop.rotation.y = Math.PI / 2;
    sideLoop.position.set(sx * (L.baseW * 0.5 + 0.014 * S), L.footH + L.baseH * 0.5, 0);
    animGroup.add(sideLoop);
    loopGeo.dispose();
  }
  footGeo.dispose();
  bumperGeo.dispose();
  rivetGeo.dispose();

  const handleSpan = Math.min(0.18 * S, L.baseW * 0.34);
  const handleBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.036 * S, 0.046 * S, 0.006 * S, 2, L.smoothness));
  for (const sx of [-1, 1]) {
    const hBrk = makeMesh(`case_handle_bracket_${sx > 0 ? 'l' : 'r'}`, handleBracketGeo, matTrim);
    hBrk.position.set(sx * (handleSpan * 0.5), L.footH + L.baseH * 0.44, L.baseD * 0.5 + 0.018 * S);
    animGroup.add(hBrk);
  }
  handleBracketGeo.dispose();

  const handleBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(handleSpan + 0.022 * S, 0.026 * S, 0.024 * S, 0.008 * S, 2, L.smoothness));
  const handleBar = markNamedPart(makeMesh('case_carry_handle', handleBarGeo, matTrim));
  handleBar.position.set(0, L.footH + L.baseH * 0.44, L.baseD * 0.5 + 0.044 * S);
  animGroup.add(handleBar);
  handleBarGeo.dispose();

  const handleCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(handleSpan * 0.58, 0.032 * S, 0.030 * S, 0.009 * S, 2, L.smoothness));
  const handleCollar = makeMesh('case_handle_grip', handleCollarGeo, matMetal);
  handleCollar.position.set(0, L.footH + L.baseH * 0.44, L.baseD * 0.5 + 0.044 * S);
  animGroup.add(handleCollar);
  handleCollarGeo.dispose();

  const rValve = 0.017 * S;
  const valveGeo = makeLatheProfile([
    [0, 0], [rValve, 0], [rValve, 0.010 * S], [rValve * 0.78, 0.014 * S], [rValve * 0.78, 0.020 * S], [0, 0.020 * S]
  ], 14);
  const valveMesh = markNamedPart(makeMesh('case_purge_valve', valveGeo, matBrass));
  valveMesh.rotation.x = Math.PI / 2;
  valveMesh.position.set(-L.baseW * 0.24, L.footH + L.baseH * 0.46, L.baseD * 0.5 - 0.002 * S);
  animGroup.add(valveMesh);
  valveGeo.dispose();

  const padlockTabGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.018 * S, 0.018 * S], [0.018 * S, 0.018 * S], [0.014 * S, -0.018 * S], [-0.014 * S, -0.018 * S]],
    0.012 * S, 0.003 * S, { axis: 'y', cornerRadius: 0.004 * S, bevelSegments: 1 }
  ));
  for (const sx of [-1, 1]) {
    const tab = makeMesh(`case_padlock_hasp_${sx > 0 ? 'l' : 'r'}`, padlockTabGeo, matMetal);
    tab.position.set(sx * (handleSpan * 0.5 + 0.044 * S), L.lidHingeY - 0.014 * S, L.baseD * 0.5 + 0.010 * S);
    animGroup.add(tab);
  }
  padlockTabGeo.dispose();

  const bioBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.086 * S, 0.036 * S, 0.018 * S, 0.006 * S, 2, L.smoothness));
  const bioBox = markNamedPart(makeMesh('case_biometric_lock', bioBoxGeo, matMetal));
  bioBox.position.set(0, L.lidHingeY - 0.026 * S, L.baseD * 0.5 + 0.008 * S);
  animGroup.add(bioBox);
  bioBoxGeo.dispose();

  const bioLedGeo = makeRoundedBox(0.052 * S, 0.010 * S, 0.008 * S, 0.003 * S, 1, 2.2);
  const bioLed = markNamedPart(makeMesh('case_biometric_led', bioLedGeo, matLed, false));
  bioLed.position.set(0, L.lidHingeY - 0.026 * S, L.baseD * 0.5 + 0.017 * S);
  animGroup.add(bioLed);
  bioLedGeo.dispose();

  const rearHingeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.038 * S, 0.024 * S, 0.006 * S, 2, L.smoothness));
  const rPin = 0.0055 * S;
  const hingePinGeo = new THREE.CylinderGeometry(rPin, rPin, 0.068 * S, 8);
  const rearHingeXs = [-L.baseW * 0.30, 0, L.baseW * 0.30];
  for (const [hIdx, hx] of rearHingeXs.entries()) {
    const knuckle = makeMesh(`case_rear_hinge_${hIdx + 1}`, rearHingeGeo, matTrim);
    knuckle.position.set(hx, L.lidHingeY, L.lidHingeZ - 0.006 * S);
    animGroup.add(knuckle);

    const pin = makeMesh(`case_hinge_pin_${hIdx + 1}`, hingePinGeo, matMetal);
    pin.rotation.z = Math.PI / 2;
    pin.position.set(hx, L.lidHingeY, L.lidHingeZ - 0.011 * S);
    animGroup.add(pin);
  }
  rearHingeGeo.dispose();
  hingePinGeo.dispose();

  const rearSkidGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, L.baseH * 0.68, 0.014 * S, 0.004 * S, 2, L.smoothness));
  for (const sx of [-1, 1]) {
    const skid = makeMesh(`case_rear_skid_${sx > 0 ? 'l' : 'r'}`, rearSkidGeo, matTrim);
    skid.position.set(sx * (L.baseW * 0.16), L.footH + L.baseH * 0.44, L.lidHingeZ - 0.005 * S);
    animGroup.add(skid);
  }
  rearSkidGeo.dispose();

  const foamBedGeo = makeRoundedBox(L.innerW, L.foamH, L.innerD, 0.008 * S, 2, 2.2);
  const foamBed = markNamedPart(makeMesh('case_foam_bed', foamBedGeo, matFoam));
  foamBed.position.set(0, L.cavityFloorY + L.foamH * 0.5, 0);
  animGroup.add(foamBed);
  foamBedGeo.dispose();

  if (hasTacticalLoadout) {
    const pistolGroup = new THREE.Group();
    pistolGroup.name = 'tactical_pistol_loadout';
    pistolGroup.position.set(-0.04 * S, L.foamTopY + 0.008 * S, 0.01 * S);
    pistolGroup.rotation.y = -0.14;
    animGroup.add(pistolGroup);

    const slideGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.21 * S, 0.028 * S, 0.034 * S, 0.005 * S, 2, 2.6));
    const slideMesh = markNamedPart(makeMesh('pistol_slide', slideGeo, matGun));
    slideMesh.position.set(0.01 * S, 0.008 * S, -0.038 * S);
    pistolGroup.add(slideMesh);
    slideGeo.dispose();

    const frameGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.195 * S, 0.024 * S, 0.022 * S, 0.004 * S, 2, 2.4));
    const frameMesh = makeMesh('pistol_frame', frameGeo, matTrim);
    frameMesh.position.set(0.004 * S, 0.006 * S, -0.016 * S);
    pistolGroup.add(frameMesh);
    frameGeo.dispose();

    const gripGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.024 * S, 0.102 * S, 0.006 * S, 2, 2.3));
    const gripMesh = makeMesh('pistol_grip', gripGeo, matTrim);
    gripMesh.position.set(-0.068 * S, 0.005 * S, 0.036 * S);
    gripMesh.rotation.y = 0.24;
    pistolGroup.add(gripMesh);
    gripGeo.dispose();

    const guardGeo = makeBeveledExtrude(
      [[-0.026 * S, -0.012 * S], [0.026 * S, -0.012 * S], [0.022 * S, 0.014 * S], [-0.022 * S, 0.014 * S]],
      0.014 * S, 0.0025 * S, { axis: 'y', cornerRadius: 0.004 * S, bevelSegments: 1 }
    );
    const guardMesh = makeMesh('pistol_trigger_guard', guardGeo, matTrim);
    guardMesh.position.set(-0.016 * S, 0.004 * S, 0.010 * S);
    pistolGroup.add(guardMesh);
    guardGeo.dispose();

    const rBarrel = 0.0075 * S;
    const barrelGeo = makeLatheProfile([
      [0, 0], [rBarrel, 0], [rBarrel, 0.032 * S], [rBarrel * 0.65, 0.032 * S], [0, 0.028 * S]
    ], 12);
    const barrelMesh = makeMesh('pistol_barrel_tip', barrelGeo, matBrass);
    barrelMesh.rotation.z = -Math.PI / 2;
    barrelMesh.position.set(0.106 * S, 0.008 * S, -0.038 * S);
    pistolGroup.add(barrelMesh);
    barrelGeo.dispose();

    const opticGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.022 * S, 0.026 * S, 0.004 * S, 2, 2.5));
    const opticMesh = makeMesh('pistol_red_dot', opticGeo, matMetal);
    opticMesh.position.set(-0.044 * S, 0.010 * S, -0.062 * S);
    pistolGroup.add(opticMesh);
    opticGeo.dispose();

    const rSupp = 0.016 * S;
    const suppGeo = makeLatheProfile([
      [0, 0], [rSupp * 0.85, 0], [rSupp, 0.012 * S], [rSupp, 0.148 * S], [rSupp * 0.88, 0.160 * S], [0, 0.160 * S]
    ], 14);
    const suppMesh = markNamedPart(makeMesh('tactical_suppressor', suppGeo, matGun));
    suppMesh.rotation.z = -Math.PI / 2;
    suppMesh.position.set(-L.innerW * 0.42, L.foamTopY + 0.009 * S, -L.innerD * 0.30);
    animGroup.add(suppMesh);
    suppGeo.dispose();

    const magGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.030 * S, 0.020 * S, 0.098 * S, 0.004 * S, 2, 2.5));
    const roundGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.012 * S, 0.022 * S, 0.004 * S, 1, 2.2));
    for (const [mIdx, mx] of [[1, L.innerW * 0.25], [2, L.innerW * 0.36]]) {
      const mag = markNamedPart(makeMesh(`spare_magazine_${mIdx}`, magGeo, matGun));
      mag.position.set(mx, L.foamTopY + 0.006 * S, L.innerD * 0.10);
      animGroup.add(mag);

      const round = makeMesh(`magazine_brass_tip_${mIdx}`, roundGeo, matBrass);
      round.position.set(mx, L.foamTopY + 0.009 * S, L.innerD * 0.10 - 0.046 * S);
      animGroup.add(round);
    }
    magGeo.dispose();
    roundGeo.dispose();
  }

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.52, 0, 0] });

  const lidGeo = makeRecessedPanel(L.baseW, L.lidH, L.baseD, L.wallT, L.lidH * 0.66, 0.011 * S, { upAxis: '-y' });
  const lidMesh = markNamedPart(makeMesh('case_lid', lidGeo, matShell));
  lidMesh.position.set(0, L.lidH * 0.5, L.baseD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const lidFoamGeo = makeRoundedBox(L.innerW * 0.96, L.lidH * 0.34, L.innerD * 0.96, 0.006 * S, 2, 2.2);
  const lidFoam = makeMesh('case_lid_foam', lidFoamGeo, matFoam);
  lidFoam.position.set(0, L.lidH * 0.54, L.baseD * 0.5);
  lidOffset.add(lidFoam);
  lidFoamGeo.dispose();

  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.014 * S, L.baseD * 0.80, 0.005 * S, 2, L.smoothness));
  const ribSpan = L.baseW * 0.72;
  for (let i = 0; i < 5; i++) {
    const rx = -ribSpan * 0.5 + (ribSpan / 4) * i;
    const rib = makeMesh(`case_top_rib_${i + 1}`, ribGeo, matTrim);
    rib.position.set(rx, L.lidH + 0.004 * S, L.baseD * 0.5);
    lidOffset.add(rib);
  }
  ribGeo.dispose();

  const plateW = Math.min(0.20 * S, L.baseW * 0.38);
  const plateD = 0.11 * S;
  const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(plateW, 0.012 * S, plateD, 0.004 * S, 2, L.smoothness));
  const plateMesh = markNamedPart(makeMesh('case_top_nameplate', plateGeo, matTrim));
  plateMesh.position.set(0, L.lidH + 0.007 * S, L.baseD * 0.5);
  lidOffset.add(plateMesh);
  plateGeo.dispose();

  const matStencil = makeCanvasDecal('mat_case_stencil_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E232A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.fillRect(18, 18, w - 36, 10);
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('TAC-9MM CASE', w * 0.5, h * 0.54, w - 40);
    ctx2d.fillStyle = '#9AA6B2';
    ctx2d.font = 'bold 16px monospace';
    ctx2d.fillText('SPEC // IP67 SEALED', w * 0.5, h * 0.80, w - 40);
  }, { width: 256, height: 128, roughness: 0.42, metalness: 0.18 });
  mountSurfaceDecal('case_top_stencil', plateMesh, matStencil, [plateW * 0.86, plateD * 0.80], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  const latchBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.072 * S, 0.022 * S, 0.006 * S, 2, L.smoothness));
  const latchClawGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.018 * S, 0.026 * S, 0.004 * S, 1, 2.4));
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const lx = sx * (L.baseW * 0.34);
    const latchBody = markNamedPart(makeMesh(`case_latch_${tag}`, latchBodyGeo, matMetal));
    latchBody.position.set(lx, 0.004 * S, L.baseD + 0.010 * S);
    lidOffset.add(latchBody);

    const latchClaw = makeMesh(`case_latch_claw_${tag}`, latchClawGeo, matTrim);
    latchClaw.position.set(lx, -0.026 * S, L.baseD + 0.013 * S);
    lidOffset.add(latchClaw);
  }
  latchBodyGeo.dispose();
  latchClawGeo.dispose();

  addSocket('interior_socket', animGroup, [0, L.foamTopY + 0.012 * S, 0], [0, 0, 0], {
    accepts: ['weapon_ranged', 'pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [-L.innerW * 0.28, L.foamTopY + 0.012 * S, -L.innerD * 0.26], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_2', animGroup, [L.innerW * 0.28, L.foamTopY + 0.012 * S, L.innerD * 0.12], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + 0.014 * S, L.baseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_case_body',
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