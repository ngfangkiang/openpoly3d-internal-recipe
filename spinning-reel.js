// Asset: spinning_reel | Pack: fishing_cozy | OpenPoly3D V1.0 Recipe
// Stylized cozy-artisan spinning fishing reel with articulated rotor, forward-flipping bail arm, oscillating spool, drag knob, anti-reverse lever, and swappable crank handle.

export const meta = {
  id: 'spinning_reel',
  name: 'Stylized Spinning Reel',
  pack: 'fishing_cozy',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.28,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_mechanism', 'customizable_colorway', 'fishing_gear'],
  sceneTags: ['fishing', 'reel', 'spinning_reel', 'cozy', 'outdoor', 'prop', 'tackle'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top of curved reel foot for mounting onto a fishing rod reel seat',
    slot_1: 'Front spool axis point for attaching fishing line or bite indicator VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'coastal_teal',
      options: ['coastal_teal', 'vintage_brass', 'carbon_stealth']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    spoolSize: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.80,
      max: 1.25,
      step: 0.05
    },
    handleStyle: {
      type: 'select',
      group: 'structure',
      default: 'single_cork',
      options: ['single_cork', 'power_round', 'double_balanced']
    },
    bailOpen: {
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
      label: 'Coastal 3000 Reel',
      values: { colorway: 'coastal_teal', accentColor: '', spoolSize: 1.0, handleStyle: 'single_cork', bailOpen: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Ultralight 1000 Finesse',
      values: { colorway: 'vintage_brass', accentColor: '', spoolSize: 0.80, handleStyle: 'single_cork', bailOpen: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Offshore 6000 Heavy',
      values: { colorway: 'carbon_stealth', accentColor: '', spoolSize: 1.25, handleStyle: 'power_round', bailOpen: 0.4, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Pier Cast-Ready',
      values: { colorway: 'carbon_stealth', accentColor: '#00E5FF', spoolSize: 1.05, handleStyle: 'power_round', bailOpen: 1.0, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Twin-Paddle Brass Classic',
      values: { colorway: 'vintage_brass', accentColor: '#FF9E2C', spoolSize: 0.95, handleStyle: 'double_balanced', bailOpen: 0.2, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'cozy_fishing_rod',
    'wooden_tackle_box',
    'woven_fish_creel',
    'brass_pier_lantern'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['coastal_teal', 'vintage_brass', 'carbon_stealth'], 'coastal_teal');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const spoolSize = clamp(options.spoolSize, 0.80, 1.25, 1.0);
  const handleStyle = pick(options.handleStyle, ['single_cork', 'power_round', 'double_balanced'], 'single_cork');
  const bailOpen = clamp(options.bailOpen, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, spoolSize, handleStyle, bailOpen, nightMode, scale: scaleVal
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
    coastal_teal:   { body: '#2B6E7F', trim: '#2E3742', metal: '#C4CFD9', brass: '#D8A648', cork: '#B88754', line: '#44B59E', glow: '#00E5FF' },
    vintage_brass:  { body: '#3B5C49', trim: '#3D2E22', metal: '#D0C8B8', brass: '#DFAA46', cork: '#9E6E42', line: '#E2C285', glow: '#FF9E2C' },
    carbon_stealth: { body: '#323842', trim: '#22262E', metal: '#A8B3BE', brass: '#C9424B', cork: '#363B44', line: '#56A846', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.coastal_teal;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const SP = spoolSize;
  const bodyW = 0.088 * S;
  const axisY = 0.168 * S;
  const rotorZ = 0.056 * S;
  const rSpool = 0.062 * S * SP;
  const rRotor = rSpool + 0.022 * S;
  const spoolLen = 0.082 * S * SP;
  const spoolZ = rotorZ + 0.036 * S * SP;
  const bailZ = 0.112 * S * SP;
  const bailHalfW = rRotor - 0.005 * S;
  const rBail = rRotor + 0.010 * S;
  const dragKnobZ = spoolLen + 0.012 * S;
  const crankX = bodyW * 0.5 + 0.016 * S;
  const crankY = 0.130 * S;
  const crankZ = -0.042 * S;
  const crankOutX = 0.052 * S;
  const crankArmLen = handleStyle === 'double_balanced' ? 0.082 * S : 0.104 * S;
  const stemZ = 0.020 * S;
  const footTopY = 0.344 * S;
  const rPlate = 0.054 * S;

  const L = strictLayout({
    S, SP, bodyW, axisY, rotorZ, rSpool, rRotor, spoolLen, spoolZ,
    bailZ, bailHalfW, rBail, dragKnobZ, crankX, crankY, crankZ,
    crankOutX, crankArmLen, stemZ, footTopY, rPlate
  });

  const matBody = makeMat('mat_reel_body', 'primary_surface', {
    color: pal.body, roughness: 0.36, metalness: 0.42, hdrMetalness: 0.72,
    microTexture: true, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_reel_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.48, metalness: 0.22, hdrMetalness: 0.45,
    microTexture: true, microKind: 'carbon_weave'
  });
  const matMetal = makeMat('mat_reel_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_reel_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matCork = makeMat('mat_reel_cork', 'wood_natural', {
    color: pal.cork, roughness: 0.80, metalness: 0.02,
    microTexture: true, microKind: 'cork'
  });
  const matLine = makeMat('mat_reel_line', 'cloth_accent', {
    color: pal.line, roughness: 0.74, metalness: 0.04,
    microTexture: true, microKind: 'woven_basket'
  });
  const matRubber = makeMat('mat_reel_rubber', 'secondary_trim', {
    color: '#2A2F36', roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matGlow = makeMat('mat_reel_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.40 : 0.15,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.15,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.coastal_teal;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_reel_body) matByName.mat_reel_body.color.set(p.body);
    if (matByName.mat_reel_trim) matByName.mat_reel_trim.color.set(p.trim);
    if (matByName.mat_reel_metal) matByName.mat_reel_metal.color.set(p.metal);
    if (matByName.mat_reel_brass) matByName.mat_reel_brass.color.set(p.brass);
    if (matByName.mat_reel_cork) matByName.mat_reel_cork.color.set(p.cork);
    if (matByName.mat_reel_line) matByName.mat_reel_line.color.set(p.line);
    if (matByName.mat_reel_glow) {
      matByName.mat_reel_glow.color.set(gHex);
      setDayEmissive(matByName.mat_reel_glow, gHex, 0.15);
      setNightEmissive(matByName.mat_reel_glow, gHex, 1.40);
    }
  });

  // 1. Main Gearbox Body, Heel Bumper, Tail Shield & Side Plates
  const bodyPts = [
    [0.030 * S, 0.204 * S],
    [-0.018 * S, 0.214 * S],
    [-0.096 * S, 0.194 * S],
    [-0.132 * S, 0.124 * S],
    [-0.106 * S, 0.030 * S],
    [-0.018 * S, 0.022 * S],
    [0.032 * S, 0.068 * S],
    [0.036 * S, 0.168 * S]
  ];
  const bodyGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bodyPts, L.bodyW, 0.012 * S, {
    axis: 'x', cornerRadius: 0.016 * S, bevelSegments: 2
  }));
  const bodyMesh = markNamedPart(makeMesh('reel_body', bodyGeo, matBody));
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.80, 0.034 * S, 0.118 * S, 0.010 * S, 2, 2.4));
  const bumperMesh = markNamedPart(makeMesh('body_bottom_bumper', bumperGeo, matMetal));
  bumperMesh.position.set(0, 0.017 * S, -0.062 * S);
  animGroup.add(bumperMesh);
  bumperGeo.dispose();

  const tailGuardPts = [
    [-0.100 * S, 0.184 * S],
    [-0.138 * S, 0.124 * S],
    [-0.114 * S, 0.034 * S],
    [-0.092 * S, 0.044 * S],
    [-0.114 * S, 0.122 * S],
    [-0.084 * S, 0.172 * S]
  ];
  const tailGuardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(tailGuardPts, L.bodyW * 0.72, 0.008 * S, {
    axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2
  }));
  const tailGuard = markNamedPart(makeMesh('body_tail_guard', tailGuardGeo, matBrass));
  animGroup.add(tailGuard);
  tailGuardGeo.dispose();

  const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, L.rPlate * 1.92, L.rPlate * 1.92, L.rPlate * 0.62, 2, 2.2));
  const screwGeo = new THREE.SphereGeometry(0.0055 * S, 8, 6);
  let sidePlateR = null;
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const plate = markNamedPart(makeMesh(`body_side_plate_${tag}`, plateGeo, matTrim));
    plate.position.set(sx * (L.bodyW * 0.5 + 0.004 * S), L.crankY, L.crankZ);
    animGroup.add(plate);
    if (sx < 0) sidePlateR = plate;

    for (const [idx, ang] of [0.78, 2.36, 3.93, 5.50].entries()) {
      const scr = makeMesh(`body_screw_${tag}_${idx + 1}`, screwGeo, matBrass);
      scr.position.set(
        sx * (L.bodyW * 0.5 + 0.012 * S),
        L.crankY + Math.sin(ang) * L.rPlate * 0.74,
        L.crankZ + Math.cos(ang) * L.rPlate * 0.74
      );
      animGroup.add(scr);
    }
  }
  plateGeo.dispose();
  screwGeo.dispose();

  const matSideDecal = makeCanvasDecal('mat_reel_medallion', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E252D';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D8A648';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.43, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#E8EEF4';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('5.2:1', w * 0.5, h * 0.42, w * 0.68);
    ctx2d.fillStyle = '#D8A648';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('COZY 3000', w * 0.5, h * 0.64, w * 0.66);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.30, metalness: 0.35 });

  if (sidePlateR) {
    mountSurfaceDecal('reel_side_medallion', sidePlateR, matSideDecal, [L.rPlate * 1.15, L.rPlate * 1.15], {
      face: '-x',
      shape: 'circle',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }

  // 2. Reel Stem, Collar & Curved Rod-Seat Foot
  const stemPts = [
    [0.008 * S, 0.194 * S],
    [-0.026 * S, 0.196 * S],
    [-0.012 * S, 0.270 * S],
    [0.004 * S, 0.332 * S],
    [0.036 * S, 0.332 * S],
    [0.022 * S, 0.264 * S]
  ];
  const stemGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(stemPts, 0.028 * S, 0.007 * S, {
    axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2
  }));
  const stemMesh = markNamedPart(makeMesh('reel_stem', stemGeo, matBody));
  animGroup.add(stemMesh);
  stemGeo.dispose();

  const stemCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.016 * S, 0.052 * S, 0.006 * S, 1, 2.4));
  const stemCollar = makeMesh('stem_collar', stemCollarGeo, matBrass);
  stemCollar.position.set(0, 0.212 * S, -0.008 * S);
  animGroup.add(stemCollar);
  stemCollarGeo.dispose();

  const footPts = [
    [-0.078 * S, 0.336 * S],
    [-0.030 * S, 0.344 * S],
    [0.070 * S, 0.344 * S],
    [0.118 * S, 0.336 * S],
    [0.114 * S, 0.328 * S],
    [0.058 * S, 0.326 * S],
    [-0.018 * S, 0.326 * S],
    [-0.074 * S, 0.328 * S]
  ];
  const footGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(footPts, 0.034 * S, 0.005 * S, {
    axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 2
  }));
  const footMesh = markNamedPart(makeMesh('reel_foot', footGeo, matBody));
  animGroup.add(footMesh);
  footGeo.dispose();

  const padGeo = makeRoundedBox(0.026 * S, 0.007 * S, 0.040 * S, 0.003 * S, 1, 2.2);
  for (const [pTag, pz] of [['f', 0.082 * S], ['b', -0.042 * S]]) {
    const pad = makeMesh(`foot_pad_${pTag}`, padGeo, matRubber);
    pad.position.set(0, 0.326 * S, pz);
    animGroup.add(pad);
  }
  padGeo.dispose();

  // 3. Anti-Reverse Lever (Mandatory hinge_mechanism lever_pivot)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, 0.052 * S, 0.020 * S], {
    role: 'anti_reverse_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-32, 32] }
  }));
  const leverGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.014 * S, 0.038 * S, 0.005 * S, 1, 2.4));
  const leverMesh = makeMesh('anti_reverse_lever', leverGeo, matBrass);
  leverMesh.position.set(0, -0.004 * S, 0.014 * S);
  leverPivot.add(leverMesh);
  leverGeo.dispose();

  // 4. Gearbox Nose Collar & Main Shaft
  const noseGeo = makeLatheProfile([
    [0, 0.016 * S], [0.034 * S, 0.016 * S], [0.032 * S, 0.038 * S],
    [0.025 * S, 0.056 * S], [0, 0.056 * S]
  ], 18);
  const noseMesh = markNamedPart(makeMesh('gearbox_nose_collar', noseGeo, matTrim));
  noseMesh.rotation.x = Math.PI / 2;
  noseMesh.position.set(0, L.axisY, 0);
  animGroup.add(noseMesh);
  noseGeo.dispose();

  const shaftLen = L.spoolZ + L.spoolLen * 0.65;
  const shaftGeo = new THREE.CylinderGeometry(0.0085 * S, 0.0085 * S, shaftLen, 10);
  const shaftMesh = makeMesh('main_shaft', shaftGeo, matMetal);
  shaftMesh.rotation.x = Math.PI / 2;
  shaftMesh.position.set(0, L.axisY, shaftLen * 0.5 + 0.012 * S);
  animGroup.add(shaftMesh);
  shaftGeo.dispose();

  // 5. Rotor Assembly & Forward-Flipping Bail Arm
  const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.axisY, L.rotorZ], {
    role: 'reel_rotor',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-360, 360] }
  }));

  const rotorCupGeo = makeLatheProfile([
    [0, -0.006 * S], [0.028 * S, -0.006 * S], [L.rRotor * 0.72, 0.006 * S],
    [L.rRotor, 0.022 * S], [L.rRotor, 0.038 * S], [L.rRotor * 0.88, 0.042 * S],
    [L.rRotor * 0.76, 0.018 * S], [0.024 * S, 0.018 * S], [0, 0.018 * S]
  ], 24);
  const rotorCup = markNamedPart(makeMesh('rotor_cup', rotorCupGeo, matTrim));
  rotorCup.rotation.x = Math.PI / 2;
  rotorPivot.add(rotorCup);
  rotorCupGeo.dispose();

  const armPts = [
    [0.016 * S, -0.022 * S],
    [0.016 * S, 0.022 * S],
    [L.bailZ + 0.014 * S, 0.015 * S],
    [L.bailZ + 0.014 * S, -0.015 * S]
  ];
  const rotorArmGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(armPts, 0.018 * S, 0.005 * S, {
    axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2
  }));
  const inlayGeo = makeRoundedBox(0.007 * S, 0.014 * S, L.bailZ * 0.56, 0.003 * S, 1, 2.2);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const rArm = markNamedPart(makeMesh(`rotor_arm_${tag}`, rotorArmGeo, matBody));
    rArm.position.set(sx * L.bailHalfW, 0, 0);
    rotorPivot.add(rArm);

    const inlay = makeMesh(`rotor_inlay_${tag}`, inlayGeo, matBrass);
    inlay.position.set(sx * (L.bailHalfW + 0.009 * S), 0, L.bailZ * 0.56);
    rotorPivot.add(inlay);
  }
  rotorArmGeo.dispose();
  inlayGeo.dispose();

  const bailPivot = markNamedPart(mountPivotAtLocal('bail_pivot', rotorPivot, [0, 0, L.bailZ], {
    role: 'bail_arm',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 108] },
    defaultOpenRatio: bailOpen
  }));
  const bailOffset = makeOffsetGroup(bailPivot, 'bail_open_offset', { rot: [bailOpen * 1.65, 0, 0] });

  const rollerHouseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.028 * S, 0.032 * S, 0.008 * S, 2, 2.3));
  const rollerHouse = markNamedPart(makeMesh('bail_roller_housing', rollerHouseGeo, matTrim));
  rollerHouse.position.set(L.bailHalfW + 0.004 * S, 0.006 * S, 0.006 * S);
  bailOffset.add(rollerHouse);
  rollerHouseGeo.dispose();

  const rollerGeo = makeLatheProfile([
    [0, -0.011 * S], [0.012 * S, -0.011 * S], [0.009 * S, 0],
    [0.012 * S, 0.011 * S], [0, 0.011 * S]
  ], 16);
  const lineRoller = markNamedPart(makeMesh('bail_line_roller', rollerGeo, matBrass));
  lineRoller.rotation.z = -Math.PI / 2;
  lineRoller.position.set(L.bailHalfW - 0.008 * S, 0.014 * S, 0.014 * S);
  bailOffset.add(lineRoller);
  rollerGeo.dispose();

  const glowRingGeo = new THREE.TorusGeometry(0.012 * S, 0.0028 * S, 8, 16);
  const glowRing = makeMesh('bail_glow_ring', glowRingGeo, matGlow, false);
  glowRing.rotation.y = Math.PI / 2;
  glowRing.position.set(L.bailHalfW + 0.016 * S, 0.006 * S, 0.006 * S);
  bailOffset.add(glowRing);
  glowRingGeo.dispose();

  const camHouseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, 0.024 * S, 0.026 * S, 0.007 * S, 2, 2.3));
  const camHouse = makeMesh('bail_cam_housing', camHouseGeo, matTrim);
  camHouse.position.set(-L.bailHalfW - 0.004 * S, 0.004 * S, 0.004 * S);
  bailOffset.add(camHouse);
  camHouseGeo.dispose();

  const bailWirePts = [];
  const wireSegs = 12;
  for (let i = 0; i <= wireSegs; i++) {
    const a = (i / wireSegs) * Math.PI;
    bailWirePts.push([
      Math.cos(a) * L.bailHalfW,
      0.014 * S + Math.sin(a) * L.rBail,
      0.014 * S + Math.sin(a) * 0.012 * S
    ]);
  }
  const bailWireGeo = makeTaperedTube(bailWirePts, 0.0048 * S, 20, 8);
  const bailWire = markNamedPart(makeMesh('bail_wire', bailWireGeo, matMetal));
  bailOffset.add(bailWire);
  bailWireGeo.dispose();

  // 6. Oscillating Spool, Braided Line & Front Drag Knob
  const spoolPivot = markNamedPart(mountPivotAtLocal('spool_pivot', animGroup, [0, L.axisY, L.spoolZ], {
    role: 'spool_oscillation',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [-0.016 * S, 0.016 * S] }
  }));

  const skirtGeo = makeLatheProfile([
    [0, 0], [L.rSpool * 0.94, 0], [L.rSpool, 0.006 * S],
    [L.rSpool, L.spoolLen * 0.44], [L.rSpool * 0.92, L.spoolLen * 0.48],
    [L.rSpool * 0.62, L.spoolLen * 0.48], [L.rSpool * 0.62, L.spoolLen * 0.92],
    [0, L.spoolLen * 0.92]
  ], 24);
  const spoolSkirt = markNamedPart(makeMesh('spool_skirt', skirtGeo, matMetal));
  spoolSkirt.rotation.x = Math.PI / 2;
  spoolPivot.add(spoolSkirt);
  skirtGeo.dispose();

  const ventGeo = makeRoundedBox(0.010 * S, 0.005 * S, L.spoolLen * 0.24, 0.002 * S, 1, 2.0);
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    const vent = makeMesh(`spool_vent_${i + 1}`, ventGeo, matTrim);
    vent.position.set(Math.cos(a) * (L.rSpool + 0.001 * S), Math.sin(a) * (L.rSpool + 0.001 * S), L.spoolLen * 0.23);
    vent.rotation.z = a + Math.PI / 2;
    spoolPivot.add(vent);
  }
  ventGeo.dispose();

  const clipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.006 * S, 0.016 * S, 0.002 * S, 1, 2.2));
  const lineClip = makeMesh('spool_line_clip', clipGeo, matBrass);
  lineClip.position.set(0, L.rSpool + 0.003 * S, L.spoolLen * 0.34);
  spoolPivot.add(lineClip);
  clipGeo.dispose();

  const lineGeo = makeLatheProfile([
    [0, L.spoolLen * 0.47], [L.rSpool * 0.88, L.spoolLen * 0.47],
    [L.rSpool * 0.93, L.spoolLen * 0.68], [L.rSpool * 0.88, L.spoolLen * 0.89],
    [0, L.spoolLen * 0.89]
  ], 24);
  const linePack = markNamedPart(makeMesh('spool_line_pack', lineGeo, matLine));
  linePack.rotation.x = Math.PI / 2;
  spoolPivot.add(linePack);
  lineGeo.dispose();

  const lipGeo = makeLatheProfile([
    [0, L.spoolLen * 0.87], [L.rSpool * 0.92, L.spoolLen * 0.87],
    [L.rSpool * 1.03, L.spoolLen * 0.96], [L.rSpool * 0.96, L.spoolLen * 1.03],
    [L.rSpool * 0.68, L.spoolLen * 1.01], [0, L.spoolLen * 0.96]
  ], 24);
  const spoolLip = markNamedPart(makeMesh('spool_casting_lip', lipGeo, matBrass));
  spoolLip.rotation.x = Math.PI / 2;
  spoolPivot.add(spoolLip);
  lipGeo.dispose();

  const dragPivot = markNamedPart(mountPivotAtLocal('drag_knob_pivot', spoolPivot, [0, 0, L.dragKnobZ], {
    role: 'drag_knob',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-360, 360] }
  }));

  const dragBaseGeo = makeLatheProfile([
    [0, -0.012 * S], [L.rSpool * 0.56, -0.012 * S],
    [L.rSpool * 0.52, 0.010 * S], [L.rSpool * 0.42, 0.018 * S], [0, 0.018 * S]
  ], 20);
  const dragBase = markNamedPart(makeMesh('drag_knob_base', dragBaseGeo, matTrim));
  dragBase.rotation.x = Math.PI / 2;
  dragPivot.add(dragBase);
  dragBaseGeo.dispose();

  const dragWingGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rSpool * 0.96, 0.018 * S, 0.018 * S, 0.006 * S, 2, 2.3));
  const dragWing = makeMesh('drag_knob_wing', dragWingGeo, matBrass);
  dragWing.position.set(0, 0, 0.014 * S);
  dragPivot.add(dragWing);
  dragWingGeo.dispose();

  const dragDotGeo = new THREE.SphereGeometry(0.005 * S, 8, 6);
  const dragDot = makeMesh('drag_glow_dot', dragDotGeo, matGlow, false);
  dragDot.position.set(L.rSpool * 0.36, 0, 0.023 * S);
  dragPivot.add(dragDot);
  dragDotGeo.dispose();

  const matDragDecal = makeCanvasDecal('mat_drag_dial', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#222830';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#DFAA46';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('DRAG', w * 0.5, h * 0.42, w * 0.62);
    ctx2d.fillStyle = '#DFAA46';
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.fillText('-  +', w * 0.5, h * 0.66, w * 0.58);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.28, metalness: 0.30 });

  mountSurfaceDecal('drag_dial_decal', dragWing, matDragDecal, [0.015 * S, 0.015 * S], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0035 * S,
    parent: dragPivot
  });

  // 7. Crank Handle Assembly (Single Cork / Power Round / Double Balanced)
  const oppCapGeo = makeLatheProfile([
    [0, -0.008 * S], [0.016 * S, -0.008 * S], [0.015 * S, 0.008 * S],
    [0.010 * S, 0.012 * S], [0, 0.012 * S]
  ], 16);
  const oppCap = makeMesh('crank_opposite_cap', oppCapGeo, matBrass);
  oppCap.rotation.z = Math.PI / 2;
  oppCap.position.set(-(L.bodyW * 0.5 + 0.010 * S), L.crankY, L.crankZ);
  animGroup.add(oppCap);
  oppCapGeo.dispose();

  const crankPivot = markNamedPart(mountPivotAtLocal('crank_pivot', animGroup, [L.crankX, L.crankY, L.crankZ], {
    role: 'crank_handle',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-360, 360] }
  }));

  const bossGeo = makeLatheProfile([
    [0, -0.016 * S], [0.018 * S, -0.016 * S], [0.016 * S, 0.008 * S],
    [0.012 * S, 0.018 * S], [0, 0.018 * S]
  ], 16);
  const crankBoss = makeMesh('crank_boss', bossGeo, matMetal);
  crankBoss.rotation.z = -Math.PI / 2;
  crankPivot.add(crankBoss);
  bossGeo.dispose();

  const armDirs = handleStyle === 'double_balanced' ? [1, -1] : [1];
  for (const [idx, dir] of armDirs.entries()) {
    const n = idx + 1;
    const armYEnd = dir * L.crankArmLen;
    const bridge = makeStrutBetween(
      `crank_bridge_${n}`,
      [0.006 * S, 0, 0],
      [L.crankOutX, dir * 0.022 * S, 0],
      [0.009 * S, 0.008 * S],
      matMetal,
      { embed: 0.006 * S, radialSeg: 10, parent: crankPivot }
    );
    markNamedPart(bridge);

    const armGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, L.crankArmLen, 0.020 * S, 0.004 * S, 2, 2.3));
    const armMesh = markNamedPart(makeMesh(`crank_arm_${n}`, armGeo, matMetal));
    armMesh.position.set(L.crankOutX, dir * (L.crankArmLen * 0.5 + 0.010 * S), 0);
    crankPivot.add(armMesh);
    armGeo.dispose();

    const knobShaft = makeStrutBetween(
      `crank_knob_shaft_${n}`,
      [L.crankOutX, armYEnd, 0],
      [L.crankOutX + 0.036 * S, armYEnd, 0],
      0.0055 * S,
      matBrass,
      { embed: 0.006 * S, radialSeg: 10, parent: crankPivot }
    );

    if (handleStyle === 'power_round') {
      const ballGeo = makeLatheProfile([
        [0, 0.004 * S], [0.014 * S, 0.006 * S], [0.024 * S, 0.018 * S],
        [0.025 * S, 0.032 * S], [0.018 * S, 0.044 * S], [0, 0.046 * S]
      ], 18);
      const ballKnob = markNamedPart(makeMesh(`crank_knob_${n}`, ballGeo, matRubber));
      ballKnob.rotation.z = -Math.PI / 2;
      ballKnob.position.set(L.crankOutX + 0.008 * S, armYEnd, 0);
      crankPivot.add(ballKnob);
      ballGeo.dispose();

      const bandGeo = new THREE.TorusGeometry(0.0245 * S, 0.003 * S, 8, 18);
      const band = makeMesh(`crank_knob_band_${n}`, bandGeo, matBrass);
      band.rotation.y = Math.PI / 2;
      band.position.set(L.crankOutX + 0.034 * S, armYEnd, 0);
      crankPivot.add(band);
      bandGeo.dispose();
    } else {
      const corkGeo = makeLatheProfile([
        [0, 0.006 * S], [0.011 * S, 0.008 * S], [0.016 * S, 0.020 * S],
        [0.017 * S, 0.038 * S], [0.013 * S, 0.052 * S], [0, 0.054 * S]
      ], 16);
      const corkKnob = markNamedPart(makeMesh(`crank_knob_${n}`, corkGeo, matCork));
      corkKnob.rotation.z = -Math.PI / 2;
      corkKnob.position.set(L.crankOutX + 0.006 * S, armYEnd, 0);
      crankPivot.add(corkKnob);
      corkGeo.dispose();

      const capGeo = makeLatheProfile([
        [0, 0], [0.012 * S, 0], [0.010 * S, 0.006 * S], [0, 0.007 * S]
      ], 14);
      const cap = makeMesh(`crank_knob_cap_${n}`, capGeo, matBrass);
      cap.rotation.z = -Math.PI / 2;
      cap.position.set(L.crankOutX + 0.057 * S, armYEnd, 0);
      crankPivot.add(cap);
      capGeo.dispose();
    }
    void knobShaft;
  }

  // 8. Sockets & Colliders
  addSocket('top_stack', animGroup, [0, L.footTopY, L.stemZ], [0, 0, 0], {
    accepts: ['tool', 'prop_small']
  });
  addSocket('slot_1', spoolPivot, [0, 0, L.dragKnobZ + 0.024 * S], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_reel_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(spoolPivot, {
    name: 'col_reel_spool',
    type: 'capsule',
    axis: 'z',
    parentNode: spoolPivot,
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