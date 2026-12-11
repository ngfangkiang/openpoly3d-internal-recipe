// Asset: strobe_light_box | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Blueprint: Tilting U-yoke stage strobe box with recessed parabolic reflector, dual xenon flash tubes,
// hinged barn doors, rear DMX-512 OLED telemetry bay, and toggleable front safety grille + truss clamp.

export const meta = {
  id: 'strobe_light_box',
  name: 'Strobe Light Box',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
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
  affordances: ['placeable_floor', 'luminaire_strobe', 'hinged_barn_doors', 'tilting_yoke', 'customizable_colorway'],
  sceneTags: ['lighting', 'strobe', 'stage', 'concert', 'studio', 'lamp', 'prop', 'dmx'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside recessed reflector cavity for light core or optical filter attachments',
    top_stack: 'Top center of lamp housing for truss clamps or auxiliary status beacons',
    vfx_emitter: 'Front optical axis center for strobe flash bursts and volumetric beam VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'club_obsidian',
      options: ['club_obsidian', 'studio_silver', 'hazard_amber']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boxWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.62,
      min: 0.48,
      max: 0.80,
      step: 0.04
    },
    hasSafetyGrille: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.75,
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
      label: 'Club Obsidian Strobe',
      values: { colorway: 'club_obsidian', accentColor: '', boxWidth: 0.62, hasSafetyGrille: true, openAmount: 0.75, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Closed Studio Travel Box',
      values: { colorway: 'studio_silver', accentColor: '', boxWidth: 0.48, hasSafetyGrille: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Stadium Hazard Blinder',
      values: { colorway: 'hazard_amber', accentColor: '', boxWidth: 0.80, hasSafetyGrille: true, openAmount: 0.90, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Live Concert Flash',
      values: { colorway: 'club_obsidian', accentColor: '#00E5FF', boxWidth: 0.66, hasSafetyGrille: true, openAmount: 0.80, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Open Studio Soft-Strobe',
      values: { colorway: 'studio_silver', accentColor: '#FF3B6B', boxWidth: 0.72, hasSafetyGrille: false, openAmount: 0.55, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'stage_par_can_light',
    'dmx_lighting_console',
    'tripod_light_stand',
    'fog_machine_box'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['club_obsidian', 'studio_silver', 'hazard_amber'], 'club_obsidian');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boxWidth = clamp(options.boxWidth, 0.48, 0.80, 0.62);
  const hasSafetyGrille = options.hasSafetyGrille !== undefined ? Boolean(options.hasSafetyGrille) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.75);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, boxWidth, hasSafetyGrille, openAmount, nightMode, scale: scaleVal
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
    club_obsidian: { body: '#2B303A', trim: '#1D2129', steel: '#B4C0CE', brass: '#D4A24C', rubber: '#23262D', flash: '#E6F7FF', led: '#00E5FF' },
    studio_silver: { body: '#9AA6B4', trim: '#4A525E', steel: '#CCD6E0', brass: '#D9AE59', rubber: '#2C3138', flash: '#FFF6E5', led: '#3FB950' },
    hazard_amber:  { body: '#D98B26', trim: '#2A2E35', steel: '#A8B4C0', brass: '#E2B44B', rubber: '#22252A', flash: '#FFBE55', led: '#FF5238' }
  };
  const pal = PALETTES[colorway] || PALETTES.club_obsidian;
  const flashHex = resolveHex(accentColor, pal.flash);
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const boxW = boxWidth * S;
  const boxH = 0.34 * S;
  const boxD = 0.28 * S;
  const bezelW = 0.036 * S;
  const recessD = boxD * 0.56;
  const footH = 0.024 * S;
  const baseH = 0.038 * S;
  const baseW = boxW + 0.14 * S;
  const baseD = boxD * 0.96;
  const yokeGap = 0.034 * S;
  const yokeThick = 0.022 * S;
  const yokeArmX = boxW * 0.5 + yokeGap + yokeThick * 0.5;
  const pivotY = footH + baseH + boxH * 0.5 + 0.072 * S;
  const doorThick = 0.012 * S;
  const doorW = boxW * 0.5 - 0.005 * S;
  const doorH = boxH - 0.012 * S;
  const openRad = openAmount * 2.26;
  const L = strictLayout({
    S, boxW, boxH, boxD, bezelW, recessD, footH, baseH, baseW, baseD,
    yokeGap, yokeThick, yokeArmX, pivotY, doorThick, doorW, doorH, openRad
  });

  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.4);
  const matBody = makeMat('mat_strobe_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.14,
    microTexture: true, microKind: 'panel_lines', normalScale: 0.22
  });
  const matTrim = makeMat('mat_strobe_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.56, metalness: 0.18
  });
  const matRubber = makeMat('mat_strobe_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'rubber', normalScale: 0.32
  });
  const matSteel = makeMat('mat_strobe_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90,
    microTexture: true, microKind: 'metal', normalScale: 0.16
  });
  const matReflector = makeMat('mat_strobe_reflector', 'metal_hardware', {
    color: '#DDE6F0', roughness: 0.16, metalness: 0.58, hdrMetalness: 0.92
  });
  const matBrass = makeMat('mat_strobe_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92,
    microTexture: true, microKind: 'knurled_grip', normalScale: 0.28
  });
  const matGlass = makeMat('mat_strobe_glass', 'glass_clear', {
    color: '#CBE8F8', roughness: 0.10, metalness: 0.16,
    transparent: true, opacity: 0.28, depthWrite: false, side: THREE.FrontSide
  });
  const matStrobeCore = makeMat('mat_strobe_core', 'emissive_core', {
    color: flashHex, roughness: 0.14, metalness: 0.08,
    emissive: flashHex, emissiveIntensity: nightMode ? 1.85 : 0.24,
    dayEmissive: flashHex, dayEmissiveIntensity: 0.24,
    nightEmissive: flashHex, nightEmissiveIntensity: 1.85,
    nightUseAccent: true
  });
  const matLed = makeMat('mat_strobe_led', 'emissive_core', {
    color: ledHex, roughness: 0.16, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.30,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matSwitchRed = makeMat('mat_strobe_switch', 'cloth_accent', {
    color: '#D63844', roughness: 0.42, metalness: 0.06
  });

  const matDmxDecal = makeCanvasDecal('mat_strobe_dmx_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#141820';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#4B5768';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#0B1D26';
    ctx2d.fillRect(28, 28, w - 56, 96);
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(28, 28, w - 56, 96);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 34px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('DMX 512 · CH 014', w * 0.5, 72, w - 80);
    ctx2d.fillStyle = '#A8E8FF';
    ctx2d.font = 'bold 22px monospace';
    ctx2d.fillText('RATE 18.0Hz  SYNC OK', w * 0.5, 108, w - 80);
    ctx2d.fillStyle = '#B8C4D0';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('DIMMER', 36, 180, 140);
    ctx2d.fillText('SPEED', 36, 224, 140);
    ctx2d.textAlign = 'right';
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.fillText('XENON 3000W', w - 36, 180, 200);
    ctx2d.fillStyle = '#8FA0B5';
    ctx2d.fillText('IN / THRU', w - 36, 224, 200);
  }, {
    width: 512, height: 256, roughness: 0.34, metalness: 0.12,
    transparent: false,
    dayEmissive: '#0B3A4A', dayEmissiveIntensity: 0.25,
    nightEmissive: '#00C8E6', nightEmissiveIntensity: 0.85
  });

  const matWarnDecal = makeCanvasDecal('mat_strobe_warn_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#242932';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#E6A82E';
    ctx2d.fillRect(10, 10, w - 20, 18);
    ctx2d.fillRect(10, h - 28, w - 20, 18);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('CAUTION · HIGH INTENSITY STROBE', w * 0.5, h * 0.5 + 10, w - 44);
  }, { width: 512, height: 128, roughness: 0.42, metalness: 0.10 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.club_obsidian;
    const fHex = rHex(applied.accentColor, p.flash);
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_strobe_body) matByName.mat_strobe_body.color.set(p.body);
    if (matByName.mat_strobe_trim) matByName.mat_strobe_trim.color.set(p.trim);
    if (matByName.mat_strobe_steel) matByName.mat_strobe_steel.color.set(p.steel);
    if (matByName.mat_strobe_brass) matByName.mat_strobe_brass.color.set(p.brass);
    if (matByName.mat_strobe_rubber) matByName.mat_strobe_rubber.color.set(p.rubber);
    if (matByName.mat_strobe_core) {
      matByName.mat_strobe_core.color.set(fHex);
      setDayEmissive(matByName.mat_strobe_core, fHex, 0.24);
      setNightEmissive(matByName.mat_strobe_core, fHex, 1.85);
    }
    if (matByName.mat_strobe_led) {
      matByName.mat_strobe_led.color.set(lHex);
      setDayEmissive(matByName.mat_strobe_led, lHex, 0.30);
      setNightEmissive(matByName.mat_strobe_led, lHex, 1.55);
    }
  });

  // 1. Floor Base Plinth & Anti-Slip Feet
  const baseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.012 * S, 2, smooth));
  const baseMesh = markNamedPart(makeMesh('strobe_base_plate', baseGeo, matTrim));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const rFoot = 0.032 * S;
  const footGeo = makeLatheProfile([
    [0, 0], [rFoot * 0.92, 0], [rFoot, L.footH * 0.35],
    [rFoot * 0.86, L.footH + 0.008 * S], [0, L.footH + 0.008 * S]
  ], 12);
  const rBolt = 0.011 * S;
  const boltGeo = new THREE.CylinderGeometry(rBolt, rBolt, 0.012 * S, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const fx = sx * (L.baseW * 0.5 - 0.055 * S);
      const fz = sz * (L.baseD * 0.5 - 0.048 * S);
      const foot = makeMesh(`strobe_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(fx, 0, fz);
      animGroup.add(foot);

      const bolt = makeMesh(`strobe_base_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matSteel);
      bolt.position.set(fx, L.footH + L.baseH + 0.004 * S, fz);
      animGroup.add(bolt);
    }
  }
  footGeo.dispose();
  boltGeo.dispose();

  const centerSpudGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW * 0.42, 0.016 * S, L.baseD * 0.44, 0.005 * S, 1, 2.5));
  const centerSpud = makeMesh('strobe_base_spud', centerSpudGeo, matSteel);
  centerSpud.position.set(0, L.footH + L.baseH + 0.006 * S, 0);
  animGroup.add(centerSpud);
  centerSpudGeo.dispose();

  // 2. Heavy-Duty U-Yoke Bracket & Knurled Tension Knobs
  const yokeBaseY = L.footH + L.baseH - 0.010 * S;
  const yokeH = L.pivotY - yokeBaseY + 0.046 * S;
  const yokeProfile = [
    [-0.046 * S, 0],
    [0.046 * S, 0],
    [0.036 * S, yokeH - 0.038 * S],
    [0.024 * S, yokeH],
    [-0.024 * S, yokeH],
    [-0.036 * S, yokeH - 0.038 * S]
  ];
  const yokeArmGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(yokeProfile, L.yokeThick, 0.005 * S, {
    axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2
  }));

  const rKnob = 0.032 * S;
  const knobGeo = makeLatheProfile([
    [0, 0], [rKnob * 0.55, 0], [rKnob * 0.55, 0.014 * S],
    [rKnob, 0.018 * S], [rKnob, 0.044 * S],
    [rKnob * 0.72, 0.052 * S], [0, 0.052 * S]
  ], 14);
  const trunnionShaftGeo = new THREE.CylinderGeometry(0.016 * S, 0.016 * S, L.yokeGap + L.yokeThick + 0.032 * S, 10);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const arm = markNamedPart(makeMesh(`yoke_arm_${tag}`, yokeArmGeo, matSteel));
    arm.position.set(sx * L.yokeArmX, yokeBaseY, 0);
    animGroup.add(arm);

    const shaft = makeMesh(`yoke_trunnion_${tag}`, trunnionShaftGeo, matBrass);
    shaft.rotation.z = Math.PI * 0.5;
    shaft.position.set(sx * (L.boxW * 0.5 + L.yokeGap * 0.5), L.pivotY, 0);
    animGroup.add(shaft);

    const knob = markNamedPart(makeMesh(`yoke_lock_knob_${tag}`, knobGeo, matBrass));
    knob.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    knob.position.set(sx * (L.yokeArmX + L.yokeThick * 0.5 - 0.004 * S), L.pivotY, 0);
    animGroup.add(knob);
  }
  yokeArmGeo.dispose();
  knobGeo.dispose();
  trunnionShaftGeo.dispose();

  // Asymmetric focal accent: power cable strain-relief loop on left (+X) yoke & safety lanyard ring
  const cablePts = [
    [L.yokeArmX - 0.014 * S, L.footH + L.baseH + 0.006 * S, -0.055 * S],
    [L.yokeArmX + 0.034 * S, L.footH + L.baseH + 0.068 * S, -0.095 * S],
    [L.yokeArmX + 0.012 * S, L.pivotY - 0.035 * S, -0.115 * S],
    [L.boxW * 0.5 - 0.015 * S, L.pivotY - 0.055 * S, -L.boxD * 0.44]
  ];
  const cableGeo = makeTaperedTube(cablePts, 0.0095 * S, 14, 8);
  const cableMesh = markNamedPart(makeMesh('strobe_power_cable', cableGeo, matRubber));
  animGroup.add(cableMesh);
  cableGeo.dispose();

  // 3. Tilting Strobe Lamp Head Pivot (Zeroed Rest Pose)
  const lampHeadPivot = markNamedPart(mountPivotAtLocal('lamp_head_pivot', animGroup, [0, L.pivotY, 0], {
    role: 'head_tilt',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-45, 35] }
  }));
  const lampHeadOffset = makeOffsetGroup(lampHeadPivot, 'lamp_head_offset', { rot: [-0.08, 0, 0] });

  // Main Recessed Luminaire Housing
  const housingGeo = makeRecessedPanel(L.boxW, L.boxH, L.boxD, L.bezelW, L.recessD, 0.016 * S, { face: '+z' });
  const housingMesh = markNamedPart(makeMesh('strobe_housing', housingGeo, matBody));
  lampHeadOffset.add(housingMesh);
  housingGeo.dispose();

  // Interior Parabolic Reflector Panels & Optical Dividers
  const cavityW = L.boxW - L.bezelW * 2 - 0.012 * S;
  const cavityH = L.boxH - L.bezelW * 2 - 0.012 * S;
  const cavityBackZ = L.boxD * 0.5 - L.recessD;
  const backReflectGeo = makeRoundedBox(cavityW, cavityH, 0.012 * S, 0.004 * S, 1, 2.4);
  const backReflect = makeMesh('strobe_reflector_back', backReflectGeo, matReflector);
  backReflect.position.set(0, 0, cavityBackZ + 0.008 * S);
  lampHeadOffset.add(backReflect);
  backReflectGeo.dispose();

  const slopeReflectGeo = makeRoundedBox(cavityW, 0.010 * S, L.recessD * 0.72, 0.003 * S, 1, 2.2);
  for (const sy of [-1, 1]) {
    const slope = makeMesh(`strobe_reflector_slope_${sy > 0 ? 'top' : 'bot'}`, slopeReflectGeo, matReflector);
    slope.position.set(0, sy * (cavityH * 0.38), cavityBackZ + L.recessD * 0.42);
    slope.rotation.x = sy * 0.28;
    lampHeadOffset.add(slope);
  }
  slopeReflectGeo.dispose();

  const baffleGeo = makeRoundedBox(0.010 * S, cavityH * 0.92, L.recessD * 0.55, 0.003 * S, 1, 2.2);
  for (const [bi, bx] of [[-1, -cavityW * 0.24], [1, cavityW * 0.24]]) {
    const baffle = makeMesh(`strobe_reflector_baffle_${bi > 0 ? 'l' : 'r'}`, baffleGeo, matReflector);
    baffle.position.set(bx, 0, cavityBackZ + L.recessD * 0.34);
    lampHeadOffset.add(baffle);
  }
  baffleGeo.dispose();

  // 4. Energy Core Pivot (Dual High-Intensity Xenon Flash Tubes)
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', lampHeadOffset, [0, 0, cavityBackZ + L.recessD * 0.44], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-15, 15] }
  }));

  const rTube = 0.018 * S;
  const tubeLen = cavityW * 0.86;
  const tubeGeo = new THREE.CylinderGeometry(rTube, rTube, tubeLen, 14);
  const capGeo = new THREE.CylinderGeometry(rTube * 1.32, rTube * 1.32, 0.026 * S, 12);
  for (const [ti, ty] of [[1, 0.048 * S], [2, -0.048 * S]]) {
    const tube = markNamedPart(makeMesh(`xenon_flash_tube_${ti}`, tubeGeo, matStrobeCore, false));
    tube.rotation.z = Math.PI * 0.5;
    tube.position.set(0, ty, 0);
    corePivot.add(tube);

    for (const sx of [-1, 1]) {
      const cap = makeMesh(`xenon_tube_cap_${ti}_${sx > 0 ? 'l' : 'r'}`, capGeo, matBrass);
      cap.rotation.z = Math.PI * 0.5;
      cap.position.set(sx * (tubeLen * 0.5 - 0.004 * S), ty, 0);
      corePivot.add(cap);
    }
  }
  tubeGeo.dispose();
  capGeo.dispose();

  // Protective Front Lens Glass (Flush inside front recess)
  const glassGeo = makeRoundedBox(cavityW + 0.008 * S, cavityH + 0.008 * S, 0.008 * S, 0.002 * S, 1, 2.2);
  const glassMesh = markNamedPart(makeMesh('strobe_front_glass', glassGeo, matGlass, false));
  glassMesh.position.set(0, 0, L.boxD * 0.5 - 0.026 * S);
  lampHeadOffset.add(glassMesh);
  glassGeo.dispose();

  // 5. Side Cooling Heatsink Fins (Left & Right)
  const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.016 * S, L.boxD * 0.62, 0.004 * S, 1, 2.6));
  const finYs = [-0.105, -0.068, 0.068, 0.105];
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    for (const [fi, fy] of finYs.entries()) {
      const fin = makeMesh(`heatsink_fin_${tag}_${fi + 1}`, finGeo, matTrim);
      fin.position.set(sx * (L.boxW * 0.5 + 0.005 * S), fy * S, -0.015 * S);
      lampHeadOffset.add(fin);
    }
  }
  finGeo.dispose();

  // 6. Top Carry Handle Bail & Warning Decal (Top-Down Detail)
  const handlePts = [
    [-L.boxW * 0.24, L.boxH * 0.5 - 0.012 * S, -0.02 * S],
    [-L.boxW * 0.22, L.boxH * 0.5 + 0.058 * S, -0.02 * S],
    [0, L.boxH * 0.5 + 0.066 * S, -0.02 * S],
    [L.boxW * 0.22, L.boxH * 0.5 + 0.058 * S, -0.02 * S],
    [L.boxW * 0.24, L.boxH * 0.5 - 0.012 * S, -0.02 * S]
  ];
  const handleGeo = makeTaperedTube(handlePts, 0.012 * S, 16, 10);
  const handleMesh = markNamedPart(makeMesh('strobe_top_handle', handleGeo, matSteel));
  lampHeadOffset.add(handleMesh);
  handleGeo.dispose();

  const flangeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.018 * S, 0.044 * S, 0.005 * S, 1, 2.5));
  for (const sx of [-1, 1]) {
    const flange = makeMesh(`handle_flange_${sx > 0 ? 'l' : 'r'}`, flangeGeo, matTrim);
    flange.position.set(sx * L.boxW * 0.24, L.boxH * 0.5 + 0.004 * S, -0.02 * S);
    lampHeadOffset.add(flange);
  }
  flangeGeo.dispose();

  mountSurfaceDecal('strobe_top_warning', housingMesh, matWarnDecal, [L.boxW * 0.62, 0.055 * S], {
    face: '+y',
    offsetUV: [0, -0.068 * S],
    surfaceOffset: 0.0045 * S,
    parent: lampHeadOffset
  });

  // 7. Rear DMX-512 Control Bay (Back-3/4 Detail)
  const rearBayW = L.boxW * 0.78;
  const rearBayH = L.boxH * 0.74;
  const rearBayGeo = bakeConvexEdgeHighlight(makeRoundedBox(rearBayW, rearBayH, 0.018 * S, 0.008 * S, 1, 2.6));
  const rearBay = markNamedPart(makeMesh('strobe_rear_dmx_panel', rearBayGeo, matTrim));
  rearBay.position.set(0, 0, -L.boxD * 0.5 - 0.004 * S);
  lampHeadOffset.add(rearBay);
  rearBayGeo.dispose();

  mountSurfaceDecal('strobe_dmx_display', rearBay, matDmxDecal, [rearBayW * 0.86, rearBayH * 0.82], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: lampHeadOffset
  });

  const rDial = 0.019 * S;
  const dialGeo = makeLatheProfile([
    [0, 0], [rDial, 0], [rDial * 0.92, 0.020 * S], [0, 0.020 * S]
  ], 12);
  for (const [di, dy] of [[1, -0.032 * S], [2, -0.082 * S]]) {
    const dial = makeMesh(`dmx_control_knob_${di}`, dialGeo, matBrass);
    dial.rotation.x = -Math.PI * 0.5;
    dial.position.set(-rearBayW * 0.22, dy, -L.boxD * 0.5 - 0.011 * S);
    lampHeadOffset.add(dial);
  }
  dialGeo.dispose();

  const rXlr = 0.017 * S;
  const xlrGeo = new THREE.CylinderGeometry(rXlr, rXlr, 0.018 * S, 12);
  for (const [xi, xx] of [[1, rearBayW * 0.16], [2, rearBayW * 0.30]]) {
    const xlr = makeMesh(`dmx_xlr_port_${xi}`, xlrGeo, matSteel);
    xlr.rotation.x = Math.PI * 0.5;
    xlr.position.set(xx, -0.062 * S, -L.boxD * 0.5 - 0.012 * S);
    lampHeadOffset.add(xlr);
  }
  xlrGeo.dispose();

  const switchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.040 * S, 0.018 * S, 0.004 * S, 1, 2.4));
  const powerSwitch = makeMesh('strobe_power_switch', switchGeo, matSwitchRed);
  powerSwitch.position.set(rearBayW * 0.34, 0.052 * S, -L.boxD * 0.5 - 0.012 * S);
  lampHeadOffset.add(powerSwitch);
  switchGeo.dispose();

  const ledGeo = new THREE.SphereGeometry(0.010 * S, 10, 8);
  const statusLed = markNamedPart(makeMesh('strobe_status_led', ledGeo, matLed, false));
  statusLed.position.set(-rearBayW * 0.34, 0.052 * S, -L.boxD * 0.5 - 0.012 * S);
  lampHeadOffset.add(statusLed);
  ledGeo.dispose();

  // 8. Conditional Front Protective Safety Grille, Corner Bumpers & Top Truss Clamp
  if (hasSafetyGrille) {
    const grilleZ = L.boxD * 0.5 - 0.010 * S;
    const rRod = 0.0055 * S;
    for (const [gi, gy] of [[1, -cavityH * 0.28], [2, 0], [3, cavityH * 0.28]]) {
      const hBar = makeStrutBetween(
        `safety_grille_h_${gi}`,
        [-cavityW * 0.5 - 0.012 * S, gy, grilleZ],
        [cavityW * 0.5 + 0.012 * S, gy, grilleZ],
        rRod, matSteel, { parent: lampHeadOffset, embed: 0.008 * S, radialSeg: 8 }
      );
      if (gi === 2) markNamedPart(hBar);
    }
    for (const [vi, vx] of [[1, -cavityW * 0.22], [2, cavityW * 0.22]]) {
      makeStrutBetween(
        `safety_grille_v_${vi}`,
        [vx, -cavityH * 0.5 - 0.012 * S, grilleZ + 0.005 * S],
        [vx, cavityH * 0.5 + 0.012 * S, grilleZ + 0.005 * S],
        rRod * 0.9, matSteel, { parent: lampHeadOffset, embed: 0.008 * S, radialSeg: 8 }
      );
    }

    const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.048 * S, 0.052 * S, 0.012 * S, 1, 2.6));
    for (const sx of [-1, 1]) {
      for (const sy of [-1, 1]) {
        const bumper = makeMesh(`housing_bumper_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, bumperGeo, matRubber);
        bumper.position.set(sx * (L.boxW * 0.5 - 0.010 * S), sy * (L.boxH * 0.5 - 0.010 * S), -L.boxD * 0.5 + 0.016 * S);
        lampHeadOffset.add(bumper);
      }
    }
    bumperGeo.dispose();

    const clampPts = [
      [0, L.boxH * 0.5 - 0.008 * S, 0.058 * S],
      [0.032 * S, L.boxH * 0.5 + 0.036 * S, 0.058 * S],
      [0, L.boxH * 0.5 + 0.072 * S, 0.058 * S],
      [-0.032 * S, L.boxH * 0.5 + 0.036 * S, 0.058 * S]
    ];
    const clampGeo = makeTaperedTube(clampPts, 0.010 * S, 14, 8);
    const trussClamp = markNamedPart(makeMesh('strobe_truss_clamp', clampGeo, matBrass));
    lampHeadOffset.add(trussClamp);
    clampGeo.dispose();
  }

  // 9. Hinged Left & Right Barn Doors (hinge_mechanism Contract · Zeroed Rest Pose)
  const hingeBarrelGeo = new THREE.CylinderGeometry(0.009 * S, 0.009 * S, 0.052 * S, 10);
  const doorRibGeo = makeRoundedBox(L.doorW * 0.72, 0.016 * S, 0.008 * S, 0.003 * S, 1, 2.2);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const pivotName = `door_${tag}_pivot`;
    const doorPivot = markNamedPart(mountPivotAtLocal(pivotName, lampHeadOffset, [sx * L.boxW * 0.5, 0, L.boxD * 0.5 + 0.006 * S], {
      role: 'barn_door_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: sx > 0 ? { y: [0, 138] } : { y: [-138, 0] },
      defaultOpenRatio: openAmount
    }));
    const doorOffset = makeOffsetGroup(doorPivot, `door_${tag}_open_offset`, {
      rot: [0, sx > 0 ? L.openRad : -L.openRad, 0]
    });

    for (const sy of [-1, 1]) {
      const barrel = makeMesh(`door_${tag}_hinge_${sy > 0 ? 't' : 'b'}`, hingeBarrelGeo, matBrass);
      barrel.position.set(-sx * 0.004 * S, sy * L.doorH * 0.30, -0.004 * S);
      doorPivot.add(barrel);
    }

    const innerX = -sx * L.doorW;
    const doorPts = [
      [0, -L.doorH * 0.5],
      [innerX, -L.doorH * 0.44],
      [innerX, L.doorH * 0.44],
      [0, L.doorH * 0.5]
    ];
    if (sx < 0) doorPts.reverse();
    const doorGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(doorPts, L.doorThick, 0.003 * S, {
      axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1
    }));
    const doorMesh = markNamedPart(makeMesh(`barn_door_${tag}`, doorGeo, matTrim));
    doorMesh.position.set(0, 0, L.doorThick * 0.5);
    doorOffset.add(doorMesh);
    doorGeo.dispose();

    const rib = makeMesh(`barn_door_${tag}_rib`, doorRibGeo, matBody);
    rib.position.set(-sx * L.doorW * 0.5, 0, L.doorThick + 0.002 * S);
    doorOffset.add(rib);
  }
  hingeBarrelGeo.dispose();
  doorRibGeo.dispose();

  // 10. Sockets & Analytical Colliders
  addSocket('interior_socket', lampHeadOffset, [0, 0, cavityBackZ + L.recessD * 0.44], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup']
  });
  addSocket('top_stack', lampHeadOffset, [0, L.boxH * 0.5 + 0.068 * S, -0.02 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('vfx_emitter', corePivot, [0, 0, L.recessD * 0.58], [0, 0, 0], {
    accepts: ['vfx_muzzle', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_strobe_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(lampHeadOffset, {
    name: 'col_strobe_head',
    type: 'box',
    parentNode: lampHeadOffset,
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