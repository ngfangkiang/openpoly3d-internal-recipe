// Asset: prison_alarm_beacon | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Industrial floor-standing prison yard alarm beacon with rotating strobe reflector, Fresnel dome, cage, and twin siren horns.
// Archetype: interactive_prop | Rig: static_diorama (+ autonomous rotor_pivot, core_pivot, lever_pivot)

export const meta = {
  id: 'prison_alarm_beacon',
  name: 'Prison Alarm Beacon',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.45,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'light_source', 'alarm_trigger', 'customizable_colorway'],
  sceneTags: ['prison', 'alarm', 'beacon', 'security', 'industrial', 'siren', 'warning', 'lamp'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    vfx_emitter: 'Top center of beacon dome for volumetric alarm pulse or light-cone VFX',
    wall_mount: 'Front control box face for mounting external keypads or security tags',
    pipe_inlet: 'Lower rear conduit coupling for chaining armored power cables'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'penitentiary_red',
      options: ['penitentiary_red', 'lockdown_amber', 'highsec_cobalt']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    postHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.85,
      min: 1.10,
      max: 2.50,
      step: 0.05
    },
    hasSirenHorns: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasWireCage: {
      type: 'boolean',
      group: 'structure',
      default: true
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
      label: 'Penitentiary Red Beacon',
      values: { colorway: 'penitentiary_red', accentColor: '', postHeight: 1.85, hasSirenHorns: true, hasWireCage: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Yard Bollard',
      values: { colorway: 'lockdown_amber', accentColor: '', postHeight: 1.15, hasSirenHorns: false, hasWireCage: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Watchtower Lockdown Post',
      values: { colorway: 'penitentiary_red', accentColor: '', postHeight: 2.45, hasSirenHorns: true, hasWireCage: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Riot Alert',
      values: { colorway: 'penitentiary_red', accentColor: '#FF2A3C', postHeight: 1.90, hasSirenHorns: true, hasWireCage: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'High-Sec Cobalt Siren',
      values: { colorway: 'highsec_cobalt', accentColor: '#00E5FF', postHeight: 1.55, hasSirenHorns: true, hasWireCage: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'prison_cell_door',
    'security_wall_camera',
    'barbed_wire_fence_segment',
    'industrial_breaker_box'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, lodSeg, strictLayout,
    mountPivotAtLocal, makeOffsetGroup,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeCurvedPatch, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    inferSpatialPropRoleProfile, registerStyleUpdater,
    markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['penitentiary_red', 'lockdown_amber', 'highsec_cobalt'], 'penitentiary_red');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const postHeight = clamp(options.postHeight, 1.10, 2.50, 1.85);
  const hasSirenHorns = options.hasSirenHorns !== undefined ? Boolean(options.hasSirenHorns) : true;
  const hasWireCage = options.hasWireCage !== undefined ? Boolean(options.hasWireCage) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, postHeight, hasSirenHorns, hasWireCage, nightMode, scale: scaleVal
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
    penitentiary_red: { steel: '#3A414A', trim: '#B8383B', bright: '#B6C2CE', concrete: '#6E7580', rubber: '#262B31', accent: '#FF3B4E', glass: '#FF4F5E' },
    lockdown_amber:   { steel: '#3E4348', trim: '#C98524', bright: '#BCC4CC', concrete: '#727882', rubber: '#24292F', accent: '#FF9E2C', glass: '#FFB347' },
    highsec_cobalt:   { steel: '#313B47', trim: '#2E62A8', bright: '#C0CCD8', concrete: '#6A737F', rubber: '#222830', accent: '#00E5FF', glass: '#4DE8FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.penitentiary_red;
  const beaconHex = resolveHex(accentColor, pal.accent);
  const glassHex = resolveHex(accentColor, pal.glass);

  const S = scaleVal;
  const padH = 0.085 * S;
  const rPad = 0.30 * S;
  const flangeH = 0.14 * S;
  const rFlange = 0.21 * S;
  const rPostBot = 0.088 * S;
  const rPostTop = 0.068 * S;
  const domeH = 0.29 * S;
  const rDome = 0.132 * S;
  const cupH = 0.125 * S;
  const rCup = 0.158 * S;
  const capH = 0.048 * S;
  const totalH = postHeight * S;
  const headBaseY = Math.max(padH + flangeH + 0.42 * S, totalH - cupH - domeH - capH);
  const postBotY = padH + flangeH * 0.72;
  const postTopY = headBaseY + 0.025 * S;
  const boxW = 0.26 * S;
  const boxH = 0.34 * S;
  const boxD = 0.145 * S;
  const boxY = Math.min(headBaseY - 0.34 * S, Math.max(padH + flangeH + 0.24 * S, headBaseY * 0.54));
  const boxZ = rPostBot + boxD * 0.42;
  const yokeY = headBaseY - 0.13 * S;
  const domeBaseY = headBaseY + cupH;
  const rotorY = domeBaseY + 0.024 * S;
  const bulbY = domeBaseY + domeH * 0.44;
  const domeTopY = domeBaseY + domeH;
  const rCage = rDome + 0.032 * S;

  const L = strictLayout({
    S, padH, rPad, flangeH, rFlange, rPostBot, rPostTop,
    domeH, rDome, cupH, rCup, capH, totalH, headBaseY, postBotY, postTopY,
    boxW, boxH, boxD, boxY, boxZ, yokeY, domeBaseY, rotorY, bulbY, domeTopY, rCage,
    hasSirenHorns, hasWireCage
  });

  const matConcrete = makeMat('mat_beacon_concrete', 'stone_mineral', {
    color: pal.concrete, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
  });
  const matSteelDark = makeMat('mat_beacon_steel_dark', 'primary_surface', {
    color: pal.steel, roughness: 0.42, metalness: 0.50, hdrMetalness: 0.82,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matTrim = makeMat('mat_beacon_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.48, metalness: 0.16,
    weathering: 'subtle'
  });
  const matMetalBright = makeMat('mat_beacon_metal_bright', 'metal_hardware', {
    color: pal.bright, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90,
    microTexture: true, microKind: 'metal'
  });
  const matRubber = makeMat('mat_beacon_rubber', 'cloth_accent', {
    color: pal.rubber, roughness: 0.78, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matGlass = makeMat('mat_beacon_glass', 'glass_clear', {
    color: glassHex, roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.42, side: THREE.FrontSide,
    depthWrite: false, transparentLayer: 'outer', renderOrder: 6
  });
  const matEmissive = makeMat('mat_beacon_emissive', 'emissive_core', {
    color: beaconHex, roughness: 0.12, metalness: 0.10,
    emissive: beaconHex, emissiveIntensity: nightMode ? 1.85 : 0.35,
    dayEmissive: beaconHex, dayEmissiveIntensity: 0.35,
    nightEmissive: beaconHex, nightEmissiveIntensity: 1.85,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.penitentiary_red;
    const bHex = rHex(applied.accentColor, p.accent);
    const gHex = rHex(applied.accentColor, p.glass);
    if (matByName.mat_beacon_concrete) matByName.mat_beacon_concrete.color.set(p.concrete);
    if (matByName.mat_beacon_steel_dark) matByName.mat_beacon_steel_dark.color.set(p.steel);
    if (matByName.mat_beacon_trim) matByName.mat_beacon_trim.color.set(p.trim);
    if (matByName.mat_beacon_metal_bright) matByName.mat_beacon_metal_bright.color.set(p.bright);
    if (matByName.mat_beacon_rubber) matByName.mat_beacon_rubber.color.set(p.rubber);
    if (matByName.mat_beacon_glass) matByName.mat_beacon_glass.color.set(gHex);
    if (matByName.mat_beacon_emissive) {
      matByName.mat_beacon_emissive.color.set(bHex);
      setDayEmissive(matByName.mat_beacon_emissive, bHex, 0.35);
      setNightEmissive(matByName.mat_beacon_emissive, bHex, 1.85);
    }
  });

  // 1. Concrete octagonal anchor pad
  const octPts = [];
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
    octPts.push([Math.cos(a) * L.rPad, Math.sin(a) * L.rPad]);
  }
  const padGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(octPts, L.padH, 0.014 * S, {
    axis: 'y', cornerRadius: 0.022 * S, bevelSegments: 2
  }));
  const padMesh = markNamedPart(makeMesh('beacon_concrete_pad', padGeo, matConcrete));
  padMesh.position.set(0, L.padH * 0.5, 0);
  animGroup.add(padMesh);
  padGeo.dispose();

  // 2. Stepped cast-iron base flange, 4 gusset ribs, and anchor bolts
  const segRadial = lodSeg(16, 10);
  const flangeGeo = makeLatheProfile([
    [0, 0],
    [L.rFlange, 0],
    [L.rFlange, L.flangeH * 0.28],
    [L.rFlange * 0.84, L.flangeH * 0.36],
    [L.rPostBot * 1.38, L.flangeH * 0.78],
    [L.rPostBot * 1.18, L.flangeH],
    [0, L.flangeH]
  ], segRadial);
  const flangeMesh = markNamedPart(makeMesh('beacon_base_flange', flangeGeo, matSteelDark));
  flangeMesh.position.set(0, L.padH - 0.012 * S, 0);
  animGroup.add(flangeMesh);
  flangeGeo.dispose();

  const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [0, 0],
    [L.rFlange * 0.52, 0],
    [L.rFlange * 0.44, L.flangeH * 0.24],
    [0.012 * S, L.flangeH * 1.32],
    [0, L.flangeH * 1.32]
  ], 0.028 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1 }));
  const boltGeo = new THREE.CylinderGeometry(0.016 * S, 0.016 * S, 0.024 * S, 6);

  for (let i = 0; i < 4; i++) {
    const ang = (i / 4) * Math.PI * 2 + Math.PI / 4;
    const gusset = makeMesh(`beacon_base_gusset_${i + 1}`, gussetGeo, matTrim);
    gusset.position.set(Math.cos(ang) * (L.rPostBot * 0.82), L.padH + L.flangeH * 0.16, Math.sin(ang) * (L.rPostBot * 0.82));
    gusset.rotation.y = -ang;
    animGroup.add(gusset);

    const boltAng = (i / 4) * Math.PI * 2;
    const bolt = makeMesh(`beacon_anchor_bolt_${i + 1}`, boltGeo, matMetalBright);
    bolt.position.set(Math.cos(boltAng) * (L.rFlange * 0.82), L.padH + L.flangeH * 0.26, Math.sin(boltAng) * (L.rFlange * 0.82));
    animGroup.add(bolt);
  }
  gussetGeo.dispose();
  boltGeo.dispose();

  // 3. Tapered stanchion column + rubber collar rings
  const postLen = L.postTopY - L.postBotY;
  const postGeo = makeLatheProfile([
    [0, 0],
    [L.rPostBot, 0],
    [L.rPostBot, postLen * 0.22],
    [L.rPostBot * 1.14, postLen * 0.24],
    [L.rPostBot * 1.14, postLen * 0.28],
    [L.rPostBot * 0.94, postLen * 0.30],
    [L.rPostTop, postLen * 0.88],
    [L.rPostTop * 1.16, postLen * 0.91],
    [L.rPostTop * 1.16, postLen],
    [0, postLen]
  ], segRadial);
  const postMesh = markNamedPart(makeMesh('beacon_stanchion_post', postGeo, matSteelDark));
  postMesh.position.set(0, L.postBotY, 0);
  animGroup.add(postMesh);
  postGeo.dispose();

  const collarGeo = new THREE.TorusGeometry(L.rPostBot * 1.04, 0.014 * S, 8, segRadial);
  const midCollar = makeMesh('beacon_post_collar', collarGeo, matRubber);
  midCollar.rotation.x = Math.PI / 2;
  midCollar.position.set(0, L.postBotY + postLen * 0.26, 0);
  animGroup.add(midCollar);
  collarGeo.dispose();

  // 4. Recessed industrial control / breaker box (+Z front) with hazard decal & pull lever
  const boxGeo = makeRecessedPanel(L.boxW, L.boxH, L.boxD, 0.026 * S, 0.036 * S, 0.011 * S, { upAxis: '+z' });
  const boxMesh = markNamedPart(makeMesh('beacon_control_box', boxGeo, matSteelDark));
  boxMesh.position.set(0, L.boxY, L.boxZ);
  animGroup.add(boxMesh);
  boxGeo.dispose();

  const boxBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boxW * 0.72, L.boxH * 0.16, L.rPostBot * 1.4, 0.010 * S, 1, 2.5));
  for (const [idx, by] of [[1, L.boxY + L.boxH * 0.34], [2, L.boxY - L.boxH * 0.34]]) {
    const brk = makeMesh(`beacon_box_mount_${idx}`, boxBracketGeo, matTrim);
    brk.position.set(0, by, L.boxZ - L.boxD * 0.55);
    animGroup.add(brk);
  }
  boxBracketGeo.dispose();

  const hazardPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boxW * 0.80, L.boxH * 0.34, 0.020 * S, 0.006 * S, 1, 2.4));
  const hazardPlate = markNamedPart(makeMesh('beacon_hazard_plate', hazardPlateGeo, matTrim));
  hazardPlate.position.set(0, L.boxY - L.boxH * 0.24, L.boxZ + L.boxD * 0.42);
  animGroup.add(hazardPlate);
  hazardPlateGeo.dispose();

  const matHazardDecal = makeCanvasDecal('mat_beacon_hazard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#E8B828';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#1E2228';
    for (let x = -h; x < w + h; x += 36) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 0);
      ctx2d.lineTo(x + 18, 0);
      ctx2d.lineTo(x + 18 - h * 0.45, h);
      ctx2d.lineTo(x - h * 0.45, h);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#1A1E24';
    ctx2d.fillRect(18, h * 0.22, w - 36, h * 0.56);
    ctx2d.strokeStyle = '#E8B828';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(20, h * 0.24, w - 40, h * 0.52);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ALERT SEC-04', w * 0.5, h * 0.52, w - 52);
  }, { width: 256, height: 128, roughness: 0.42, metalness: 0.12 });

  mountSurfaceDecal('beacon_hazard_decal', hazardPlate, matHazardDecal, [L.boxW * 0.72, L.boxH * 0.28], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const matSpecDecal = makeCanvasDecal('mat_beacon_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B313A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#B4C0CC';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E6EDF3';
    ctx2d.font = 'bold 24px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('HV-440V CELLBLOCK', w * 0.5, h * 0.36, w - 32);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('LOCKDOWN UNIT 09', w * 0.5, h * 0.68, w - 32);
  }, { width: 256, height: 128, roughness: 0.38, metalness: 0.20 });

  mountSurfaceDecal('beacon_rear_spec_decal', boxMesh, matSpecDecal, [L.boxW * 0.74, L.boxH * 0.42], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Status pilot LED + hinged alarm pull lever inside upper box recess
  const ledBezelGeo = new THREE.CylinderGeometry(0.017 * S, 0.019 * S, 0.014 * S, 10);
  const ledBezel = makeMesh('beacon_status_bezel', ledBezelGeo, matMetalBright);
  ledBezel.rotation.x = Math.PI / 2;
  ledBezel.position.set(-L.boxW * 0.24, L.boxY + L.boxH * 0.24, L.boxZ + L.boxD * 0.26);
  animGroup.add(ledBezel);
  ledBezelGeo.dispose();

  const ledGeo = new THREE.SphereGeometry(0.012 * S, 10, 8);
  const statusLed = makeMesh('beacon_status_led', ledGeo, matEmissive, false);
  statusLed.position.set(-L.boxW * 0.24, L.boxY + L.boxH * 0.24, L.boxZ + L.boxD * 0.32);
  animGroup.add(statusLed);
  ledGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.boxW * 0.16, L.boxY + L.boxH * 0.20, L.boxZ + L.boxD * 0.22], {
    role: 'alarm_switch',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 55] }
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_rest_offset', { rot: [nightMode ? 0.68 : 0.12, 0, 0] });
  const leverArm = makeStrutBetween('beacon_lever_arm', [0, 0, 0], [0, 0.048 * S, 0.056 * S], 0.008 * S, matMetalBright, { parent: leverOffset });
  const leverKnobGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, 0.022 * S, 0.024 * S, 0.007 * S, 1, 2.5));
  const leverKnob = makeMesh('beacon_lever_grip', leverKnobGeo, matTrim);
  leverKnob.position.set(0, 0.048 * S, 0.058 * S);
  leverOffset.add(leverKnob);
  leverKnobGeo.dispose();
  void leverArm;

  // 5. Asymmetric armored conduit pipe (-X / -Z side) + clamps
  const conduitX = -(L.rPostBot + 0.036 * S);
  const conduitZ = -0.028 * S;
  const conduitPts = [
    [conduitX, L.padH * 0.62, conduitZ - 0.04 * S],
    [conduitX, L.padH + L.flangeH * 0.65, conduitZ],
    [conduitX, L.boxY - 0.04 * S, conduitZ],
    [conduitX * 0.92, L.headBaseY - 0.06 * S, conduitZ * 0.6],
    [-(L.rCup * 0.56), L.headBaseY + L.cupH * 0.36, 0]
  ];
  const conduitGeo = makeTaperedTube(conduitPts, 0.018 * S, 16, 8, { profile: 'round', capEnds: true });
  const conduitMesh = markNamedPart(makeMesh('beacon_power_conduit', conduitGeo, matMetalBright));
  animGroup.add(conduitMesh);
  conduitGeo.dispose();

  const couplerGeo = new THREE.CylinderGeometry(0.028 * S, 0.030 * S, 0.042 * S, 8);
  const couplerMesh = makeMesh('beacon_conduit_coupler', couplerGeo, matRubber);
  couplerMesh.position.set(conduitX, L.padH + 0.012 * S, conduitZ - 0.032 * S);
  animGroup.add(couplerMesh);
  couplerGeo.dispose();

  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.024 * S, 0.056 * S, 0.006 * S, 1, 2.4));
  for (const [ci, cy] of [[1, L.boxY + L.boxH * 0.58], [2, L.padH + L.flangeH + 0.16 * S]]) {
    const cl = makeMesh(`beacon_conduit_clamp_${ci}`, clampGeo, matTrim);
    cl.position.set(conduitX * 0.72, cy, conduitZ * 0.5);
    animGroup.add(cl);
  }
  clampGeo.dispose();

  // 6. Optional twin megaphone siren horns (structural knob)
  if (L.hasSirenHorns) {
    const yokeW = 0.44 * S;
    const yokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(yokeW, 0.044 * S, 0.058 * S, 0.010 * S, 1, 2.5));
    const yokeMesh = markNamedPart(makeMesh('beacon_siren_yoke', yokeGeo, matSteelDark));
    yokeMesh.position.set(0, L.yokeY, 0);
    animGroup.add(yokeMesh);
    yokeGeo.dispose();

    const hornGeo = makeLatheProfile([
      [0, -0.095 * S],
      [0.046 * S, -0.095 * S],
      [0.054 * S, -0.045 * S],
      [0.036 * S, -0.015 * S],
      [0.052 * S, 0.035 * S],
      [0.098 * S, 0.115 * S],
      [0.112 * S, 0.145 * S],
      [0.098 * S, 0.148 * S],
      [0.084 * S, 0.118 * S],
      [0.034 * S, 0.020 * S],
      [0, 0.020 * S]
    ], segRadial);
    const plugGeo = makeLatheProfile([
      [0, 0],
      [0.024 * S, 0],
      [0.016 * S, 0.055 * S],
      [0, 0.088 * S]
    ], 10);

    for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
      const hx = sx * (yokeW * 0.46);
      makeStrutBetween(`beacon_siren_brace_${sideTag}`, [sx * L.rPostTop * 0.65, L.yokeY - 0.11 * S, 0], [hx * 0.86, L.yokeY - 0.01 * S, 0], 0.012 * S, matMetalBright, { parent: animGroup });

      const hornGroup = new THREE.Group();
      hornGroup.name = `beacon_siren_horn_${sideTag}`;
      hornGroup.position.set(hx, L.yokeY + 0.052 * S, 0.028 * S);
      hornGroup.rotation.set(-0.14, sx * 0.52, 0);

      const hornMesh = markNamedPart(makeMesh(`beacon_horn_bell_${sideTag}`, hornGeo, matTrim));
      hornMesh.rotation.x = Math.PI / 2;
      hornGroup.add(hornMesh);

      const plugMesh = makeMesh(`beacon_horn_plug_${sideTag}`, plugGeo, matMetalBright);
      plugMesh.rotation.x = Math.PI / 2;
      plugMesh.position.set(0, 0, 0.015 * S);
      hornGroup.add(plugMesh);

      const neckPost = makeStrutBetween(`beacon_horn_stem_${sideTag}`, [0, -0.058 * S, -0.025 * S], [0, 0, -0.025 * S], 0.014 * S, matSteelDark, { parent: hornGroup });
      void neckPost;
      animGroup.add(hornGroup);
    }
    hornGeo.dispose();
    plugGeo.dispose();
  }

  // 7. Beacon crown base cup + cooling fins + rubber gasket
  const cupGeo = makeLatheProfile([
    [0, 0],
    [L.rPostTop * 1.15, 0],
    [L.rCup * 0.90, L.cupH * 0.25],
    [L.rCup, L.cupH * 0.62],
    [L.rCup, L.cupH],
    [L.rDome * 0.94, L.cupH],
    [0, L.cupH]
  ], segRadial);
  const cupMesh = markNamedPart(makeMesh('beacon_head_cup', cupGeo, matSteelDark));
  cupMesh.position.set(0, L.headBaseY, 0);
  animGroup.add(cupMesh);
  cupGeo.dispose();

  const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, L.cupH * 0.72, 0.044 * S, 0.005 * S, 1, 2.4));
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    const fin = makeMesh(`beacon_cooling_fin_${i + 1}`, finGeo, matTrim);
    fin.position.set(Math.sin(a) * (L.rCup * 0.92), L.headBaseY + L.cupH * 0.48, Math.cos(a) * (L.rCup * 0.92));
    fin.rotation.y = a;
    animGroup.add(fin);
  }
  finGeo.dispose();

  const gasketGeo = new THREE.TorusGeometry(L.rDome * 1.01, 0.014 * S, 8, segRadial);
  const gasketMesh = makeMesh('beacon_dome_gasket', gasketGeo, matRubber);
  gasketMesh.rotation.x = Math.PI / 2;
  gasketMesh.position.set(0, L.domeBaseY, 0);
  animGroup.add(gasketMesh);
  gasketGeo.dispose();

  // 8. Rotating parabolic strobe reflector (rotor_pivot) + central halogen core (core_pivot)
  const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.rotorY, 0], {
    role: 'beacon_rotor',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 72, spinAxis: 'y' }
  }));

  const rotorBaseGeo = makeLatheProfile([
    [0, -0.018 * S],
    [L.rDome * 0.62, -0.018 * S],
    [L.rDome * 0.62, 0.012 * S],
    [L.rDome * 0.34, 0.024 * S],
    [0, 0.024 * S]
  ], 14);
  const rotorBase = makeMesh('beacon_rotor_plate', rotorBaseGeo, matSteelDark);
  rotorPivot.add(rotorBase);
  rotorBaseGeo.dispose();

  const reflectorGeo = makeCurvedPatch(0.118 * S, 0.152 * S, 0.014 * S, 0.036 * S, 0.018 * S, { segX: 8, segY: 6, oval: 0.72 });
  const reflectorMesh = markNamedPart(makeMesh('beacon_parabolic_reflector', reflectorGeo, matMetalBright));
  reflectorMesh.position.set(0, L.bulbY - L.rotorY, -0.056 * S);
  rotorPivot.add(reflectorMesh);
  reflectorGeo.dispose();

  const counterweightGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.032 * S, 0.028 * S, 0.006 * S, 1, 2.4));
  const counterweight = makeMesh('beacon_rotor_counterweight', counterweightGeo, matTrim);
  counterweight.position.set(0, 0.018 * S, 0.054 * S);
  rotorPivot.add(counterweight);
  counterweightGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.bulbY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] }
  }));
  const bulbGeo = makeLatheProfile([
    [0, -0.055 * S],
    [0.026 * S, -0.055 * S],
    [0.036 * S, -0.018 * S],
    [0.038 * S, 0.030 * S],
    [0.026 * S, 0.058 * S],
    [0, 0.068 * S]
  ], 12);
  const bulbMesh = markNamedPart(makeMesh('beacon_strobe_bulb', bulbGeo, matEmissive, false));
  corePivot.add(bulbMesh);
  bulbGeo.dispose();

  // 9. Fluted Fresnel polycarbonate dome + top cast-iron rain cap
  const domeGeo = makeLatheProfile([
    [0, 0],
    [L.rDome, 0],
    [L.rDome, L.domeH * 0.24],
    [L.rDome * 1.03, L.domeH * 0.28],
    [L.rDome * 0.99, L.domeH * 0.34],
    [L.rDome * 1.02, L.domeH * 0.50],
    [L.rDome * 0.97, L.domeH * 0.56],
    [L.rDome * 0.92, L.domeH * 0.74],
    [L.rDome * 0.74, L.domeH * 0.90],
    [L.rDome * 0.44, L.domeH * 0.98],
    [0, L.domeH]
  ], lodSeg(20, 12));
  const domeMesh = markNamedPart(makeMesh('beacon_fresnel_dome', domeGeo, matGlass, false));
  domeMesh.position.set(0, L.domeBaseY, 0);
  animGroup.add(domeMesh);
  domeGeo.dispose();

  const capGeo = makeLatheProfile([
    [0, -0.012 * S],
    [L.rDome * 0.78, -0.012 * S],
    [L.rDome * 0.86, 0.008 * S],
    [L.rDome * 0.62, L.capH * 0.68],
    [L.rDome * 0.28, L.capH],
    [0, L.capH]
  ], segRadial);
  const capMesh = markNamedPart(makeMesh('beacon_rain_cap', capGeo, matSteelDark));
  capMesh.position.set(0, L.domeTopY - 0.018 * S, 0);
  animGroup.add(capMesh);
  capGeo.dispose();

  const finialRingGeo = new THREE.TorusGeometry(0.022 * S, 0.007 * S, 8, 12);
  const finialRing = makeMesh('beacon_top_lug', finialRingGeo, matMetalBright);
  finialRing.position.set(0, L.domeTopY + L.capH - 0.004 * S, 0);
  animGroup.add(finialRing);
  finialRingGeo.dispose();

  // 10. Optional protective steel wire cage (structural knob)
  if (L.hasWireCage) {
    const hoopGeo = new THREE.TorusGeometry(L.rCage, 0.0085 * S, 8, segRadial);
    for (const [hi, hy] of [[1, L.domeBaseY + L.domeH * 0.34], [2, L.domeBaseY + L.domeH * 0.68]]) {
      const hoop = makeMesh(`beacon_cage_hoop_${hi}`, hoopGeo, matMetalBright);
      hoop.rotation.x = Math.PI / 2;
      hoop.position.set(0, hy, 0);
      animGroup.add(hoop);
    }
    hoopGeo.dispose();

    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * Math.PI * 2 + Math.PI / 4;
      const ca = Math.cos(a);
      const sa = Math.sin(a);
      const ribPts = [
        [ca * (L.rCup * 0.92), L.domeBaseY - 0.025 * S, sa * (L.rCup * 0.92)],
        [ca * L.rCage, L.domeBaseY + L.domeH * 0.25, sa * L.rCage],
        [ca * L.rCage, L.domeBaseY + L.domeH * 0.66, sa * L.rCage],
        [ca * (L.rDome * 0.90), L.domeTopY - 0.018 * S, sa * (L.rDome * 0.90)],
        [ca * (L.rDome * 0.54), L.domeTopY + 0.004 * S, sa * (L.rDome * 0.54)]
      ];
      const ribGeo = makeTaperedTube(ribPts, 0.009 * S, 10, 6, { profile: 'round', capEnds: true });
      const rib = makeMesh(`beacon_cage_rib_${i + 1}`, ribGeo, matMetalBright);
      animGroup.add(rib);
      ribGeo.dispose();
    }
  }

  // Sockets & Analytical Collider
  addSocket('vfx_emitter', animGroup, [0, L.domeTopY + L.capH + 0.02 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_muzzle']
  });
  addSocket('wall_mount', animGroup, [0, L.boxY, L.boxZ + L.boxD * 0.52], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('pipe_inlet', animGroup, [conduitX, L.padH + 0.012 * S, conduitZ - 0.045 * S], [0, Math.PI, 0], {
    accepts: ['pipe_port']
  });

  addAutoCollider(animGroup, {
    name: 'col_prison_alarm_beacon',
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