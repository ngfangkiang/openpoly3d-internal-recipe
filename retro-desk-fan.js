// Asset: retro_desk_fan | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Mid-century oscillating tabletop desk fan with articulated yaw, tilt, and rotor pivots
// Vinyl-chibi commercial proportions, 3-5 pitched blades, removable wire safety cage, day/night LED

export const meta = {
  id: 'retro_desk_fan',
  name: 'Retro Oscillating Desk Fan',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'rotary_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.28,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_tabletop', 'rotary_blades', 'oscillating_head', 'customizable_colorway'],
  sceneTags: ['retro', 'desk_fan', 'appliance', 'office', 'vintage', 'prop', 'rotary'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    vfx_airflow: 'Front center of fan grille for breeze ribbon or dust-mote airflow VFX',
    port_a: 'Rear base cord grommet for power cable routing'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'mint_retro',
      options: ['mint_retro', 'cream_brass', 'cobalt_chrome']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    cageRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.175,
      min: 0.14,
      max: 0.22,
      step: 0.005
    },
    bladeCount: {
      type: 'number',
      group: 'structure',
      default: 4,
      min: 3,
      max: 5,
      step: 1
    },
    hasSafetyCage: {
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Seafoam Mint Classic',
      values: { colorway: 'mint_retro', accentColor: '', cageRadius: 0.175, bladeCount: 4, hasSafetyCage: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Cream Mini',
      values: { colorway: 'cream_brass', accentColor: '', cageRadius: 0.14, bladeCount: 3, hasSafetyCage: true, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Cobalt Studio Fan',
      values: { colorway: 'cobalt_chrome', accentColor: '', cageRadius: 0.215, bladeCount: 5, hasSafetyCage: true, nightMode: false, scale: 1.3 }
    },
    night_or_state: {
      label: 'Late-Night Desk Glow',
      values: { colorway: 'cobalt_chrome', accentColor: '#00E5FF', cageRadius: 0.185, bladeCount: 4, hasSafetyCage: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Open Brass Collector Fan',
      values: { colorway: 'cream_brass', accentColor: '#FF9E2C', cageRadius: 0.195, bladeCount: 5, hasSafetyCage: false, nightMode: false, scale: 1.1 }
    }
  },
  relatedAssets: [
    'vintage_desk_lamp',
    'retro_rotary_telephone',
    'mechanical_flip_clock',
    'cassette_tape_deck'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['mint_retro', 'cream_brass', 'cobalt_chrome'], 'mint_retro');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cageRadius = clamp(options.cageRadius, 0.14, 0.22, 0.175);
  const bladeCount = clampInt(options.bladeCount, 3, 5, 4);
  const hasSafetyCage = options.hasSafetyCage !== undefined ? Boolean(options.hasSafetyCage) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, cageRadius, bladeCount, hasSafetyCage, nightMode, scale: scaleVal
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
    mint_retro:    { body: '#6FB9A8', trim: '#EBF2EE', metal: '#C4CED6', blade: '#D8E3E8', accent: '#E85D4A', led: '#36E8A5', rubber: '#2D333B' },
    cream_brass:   { body: '#E8DEC8', trim: '#7A5438', metal: '#D4A24C', blade: '#D9A74A', accent: '#C94A38', led: '#FF9E2C', rubber: '#332C26' },
    cobalt_chrome: { body: '#2E5EA8', trim: '#D6E0EC', metal: '#B8C4D0', blade: '#8FA8C8', accent: '#F06449', led: '#00E5FF', rubber: '#262B33' }
  };
  const pal = PALETTES[colorway] || PALETTES.mint_retro;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const rCage = cageRadius * S;
  const footH = 0.012 * S;
  const baseW = 0.23 * S;
  const baseH = 0.056 * S;
  const baseD = 0.26 * S;
  const baseTopY = footH + baseH;
  const neckZ = -0.028 * S;
  const neckH = 0.135 * S;
  const neckTopY = baseTopY + neckH - 0.010 * S;
  const rNeckBot = 0.036 * S;
  const rNeckTop = 0.025 * S;
  const yokeH = 0.088 * S;
  const yokeHalfW = 0.068 * S;
  const rMotor = 0.056 * S;
  const motorBackLen = 0.095 * S;
  const motorFrontLen = 0.052 * S;
  const rotorZ = motorFrontLen + 0.032 * S;
  const rHub = 0.030 * S;
  const cageBackZ = motorFrontLen - 0.008 * S;
  const cageRimZ = rotorZ + 0.016 * S;
  const cageFrontZ = rotorZ + 0.048 * S;
  const rWire = 0.0032 * S;
  const rRim = 0.0056 * S;
  const switchBayW = 0.128 * S;
  const switchBayH = 0.028 * S;
  const switchBayD = 0.022 * S;
  const smoothness = clamp(roleProfile.smoothness, 2.2, 2.65, 2.45);

  const L = strictLayout({
    S, rCage, footH, baseW, baseH, baseD, baseTopY,
    neckZ, neckH, neckTopY, rNeckBot, rNeckTop,
    yokeH, yokeHalfW, rMotor, motorBackLen, motorFrontLen,
    rotorZ, rHub, cageBackZ, cageRimZ, cageFrontZ,
    rWire, rRim, switchBayW, switchBayH, switchBayD, smoothness
  });

  const matBody = makeMat('mat_fan_body', 'primary_surface', {
    color: pal.body, roughness: 0.42, metalness: 0.08, hdrClearcoat: 0.45, hdrClearcoatRoughness: 0.22,
    weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_fan_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.48, metalness: 0.04
  });
  const matMetal = makeMat('mat_fan_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBlade = makeMat('mat_fan_blade', 'metal_hardware', {
    color: pal.blade, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
  });
  const matAccent = makeMat('mat_fan_accent', 'cloth_accent', {
    color: pal.accent, roughness: 0.44, metalness: 0.04
  });
  const matRubber = makeMat('mat_fan_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microTexture: true, microKind: 'rubber'
  });
  const matLed = makeMat('mat_fan_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.12,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.22,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.mint_retro;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_fan_body) matByName.mat_fan_body.color.set(p.body);
    if (matByName.mat_fan_trim) matByName.mat_fan_trim.color.set(p.trim);
    if (matByName.mat_fan_metal) matByName.mat_fan_metal.color.set(p.metal);
    if (matByName.mat_fan_blade) matByName.mat_fan_blade.color.set(p.blade);
    if (matByName.mat_fan_accent) matByName.mat_fan_accent.color.set(p.accent);
    if (matByName.mat_fan_rubber) matByName.mat_fan_rubber.color.set(p.rubber);
    if (matByName.mat_fan_led) {
      matByName.mat_fan_led.color.set(lHex);
      setDayEmissive(matByName.mat_fan_led, lHex, 0.22);
      setNightEmissive(matByName.mat_fan_led, lHex, 1.45);
    }
  });

  // 1. Base Plinth, Rubber Feet, Control Switch Bay & Power Cord
  const baseGeo = makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.022 * S, {
    segments: 2, smoothness: L.smoothness, taper: 0.86, taperAnchor: 'bottom'
  });
  const baseMesh = markNamedPart(makeMesh('fan_base', baseGeo, matBody));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const baseCrownGeo = makeRoundedBox(L.baseW * 0.78, 0.016 * S, L.baseD * 0.78, 0.008 * S, {
    segments: 2, smoothness: L.smoothness, taper: 0.90, taperAnchor: 'bottom'
  });
  const baseCrown = makeMesh('fan_base_crown', baseCrownGeo, matBody);
  baseCrown.position.set(0, L.baseTopY + 0.004 * S, -0.006 * S);
  animGroup.add(baseCrown);
  baseCrownGeo.dispose();

  const footGeo = makeLatheProfile(
    [[0, 0], [0.020 * S, 0], [0.022 * S, 0.004 * S], [0.018 * S, L.footH + 0.006 * S], [0, L.footH + 0.006 * S]],
    lodSeg(12, 8)
  );
  for (const [fx, fz, tag] of [
    [-L.baseW * 0.34, L.baseD * 0.34, 'fl'],
    [L.baseW * 0.34, L.baseD * 0.34, 'fr'],
    [-L.baseW * 0.34, -L.baseD * 0.34, 'bl'],
    [L.baseW * 0.34, -L.baseD * 0.34, 'br']
  ]) {
    const foot = makeMesh(`fan_foot_${tag}`, footGeo, matRubber);
    foot.position.set(fx, 0, fz);
    animGroup.add(foot);
  }
  footGeo.dispose();

  const switchBayGeo = makeRecessedPanel(L.switchBayW, L.switchBayH, L.switchBayD, 0.007 * S, 0.009 * S, 0.004 * S, { upAxis: '+z' });
  const switchBay = markNamedPart(makeMesh('fan_switch_bay', switchBayGeo, matMetal));
  switchBay.position.set(0, L.footH + L.baseH * 0.44, L.baseD * 0.5 - 0.002 * S);
  animGroup.add(switchBay);
  switchBayGeo.dispose();

  const btnGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, 0.013 * S, 0.016 * S, 0.0035 * S, 1, 2.8));
  const btnOffsets = [-0.039 * S, -0.013 * S, 0.013 * S, 0.039 * S];
  for (const [bi, bx] of btnOffsets.entries()) {
    const isOff = bi === 0;
    const isPressed = bi === 2;
    const btn = makeMesh(`fan_speed_btn_${bi}`, btnGeo, isOff ? matAccent : matTrim);
    btn.position.set(bx, L.footH + L.baseH * 0.44, L.baseD * 0.5 + (isPressed ? 0.006 * S : 0.011 * S));
    animGroup.add(btn);
  }
  btnGeo.dispose();

  const ledBezelGeo = makeLatheProfile(
    [[0, 0], [0.009 * S, 0], [0.009 * S, 0.007 * S], [0.006 * S, 0.009 * S], [0, 0.009 * S]],
    lodSeg(12, 8)
  );
  const ledBezel = makeMesh('fan_led_bezel', ledBezelGeo, matMetal);
  ledBezel.rotation.x = Math.PI * 0.5;
  ledBezel.position.set(L.switchBayW * 0.5 + 0.018 * S, L.footH + L.baseH * 0.46, L.baseD * 0.5 - 0.006 * S);
  animGroup.add(ledBezel);
  ledBezelGeo.dispose();

  const ledLensGeo = new THREE.SphereGeometry(0.0055 * S, 10, 8);
  const ledLens = markNamedPart(makeMesh('fan_power_led', ledLensGeo, matLed, false));
  ledLens.position.set(L.switchBayW * 0.5 + 0.018 * S, L.footH + L.baseH * 0.46, L.baseD * 0.5 + 0.003 * S);
  animGroup.add(ledLens);
  ledLensGeo.dispose();

  const matBasePlate = makeCanvasDecal('mat_fan_base_plate', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252A30';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F2EFE9';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('0   1   2   3', w * 0.5, h * 0.5, w - 28);
  }, { width: 256, height: 64, roughness: 0.34, metalness: 0.25 });
  mountSurfaceDecal('fan_speed_legend', baseCrown, matBasePlate, [0.105 * S, 0.026 * S], {
    face: '+y',
    offsetUV: [0, -0.068 * S],
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  // Rear Power Grommet & Coiled Cord Tail (Back-3/4 Polish)
  const grommetGeo = makeLatheProfile(
    [[0, 0], [0.012 * S, 0], [0.012 * S, 0.012 * S], [0.008 * S, 0.022 * S], [0, 0.022 * S]],
    lodSeg(10, 8)
  );
  const grommet = makeMesh('fan_cord_grommet', grommetGeo, matRubber);
  grommet.rotation.x = -Math.PI * 0.5;
  grommet.position.set(0, L.footH + L.baseH * 0.34, -L.baseD * 0.5 + 0.006 * S);
  animGroup.add(grommet);
  grommetGeo.dispose();

  const cordGeo = makeTaperedTube([
    [0, L.footH + L.baseH * 0.34, -L.baseD * 0.5 - 0.008 * S],
    [0.016 * S, L.footH + 0.010 * S, -L.baseD * 0.5 - 0.045 * S],
    [0.048 * S, L.footH + 0.005 * S, -L.baseD * 0.5 - 0.036 * S],
    [0.068 * S, L.footH + 0.005 * S, -L.baseD * 0.5 - 0.062 * S]
  ], 0.0048 * S, lodSeg(14, 10), 6, { capEnds: true });
  const cordMesh = makeMesh('fan_power_cord', cordGeo, matRubber);
  animGroup.add(cordMesh);
  cordGeo.dispose();

  // 2. Tapered Pedestal Neck & Collar
  const neckGeo = makeLatheProfile([
    [0, 0],
    [L.rNeckBot * 1.18, 0],
    [L.rNeckBot * 1.12, 0.016 * S],
    [L.rNeckBot * 0.92, 0.042 * S],
    [L.rNeckTop * 1.04, L.neckH * 0.78],
    [L.rNeckTop * 1.16, L.neckH * 0.90],
    [L.rNeckTop, L.neckH],
    [0, L.neckH]
  ], lodSeg(18, 12));
  const neckMesh = markNamedPart(makeMesh('fan_neck_column', neckGeo, matBody));
  neckMesh.position.set(0, L.baseTopY - 0.008 * S, L.neckZ);
  animGroup.add(neckMesh);
  neckGeo.dispose();

  const collarGeo = makeLatheProfile([
    [0, 0], [L.rNeckTop * 1.24, 0], [L.rNeckTop * 1.28, 0.010 * S],
    [L.rNeckTop * 1.24, 0.020 * S], [0, 0.020 * S]
  ], lodSeg(16, 10));
  const neckCollar = makeMesh('fan_neck_collar', collarGeo, matMetal);
  neckCollar.position.set(0, L.neckTopY - 0.012 * S, L.neckZ);
  animGroup.add(neckCollar);
  collarGeo.dispose();

  // 3. Oscillating Yaw Pivot -> Yoke Fork -> Tilt Pivot
  const turretYawPivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.neckTopY, L.neckZ], {
    role: 'turret_yaw',
    kind: 'rigid_pivot',
    order: 'YXZ',
    axes: ['y'],
    limitsDeg: { y: [-45, 45] },
    idleMotion: { swayAmpDeg: 35, swayHz: 0.14 }
  }));

  const yokeBaseGeo = makeLatheProfile([
    [0, -0.006 * S], [L.rNeckTop * 1.05, -0.006 * S],
    [L.rNeckTop * 1.10, 0.014 * S], [L.rNeckTop * 0.85, 0.026 * S], [0, 0.026 * S]
  ], lodSeg(14, 10));
  const yokeBase = makeMesh('fan_yoke_hub', yokeBaseGeo, matMetal);
  turretYawPivot.add(yokeBase);
  yokeBaseGeo.dispose();

  const knobGeo = makeLatheProfile([
    [0, 0], [0.016 * S, 0], [0.018 * S, 0.008 * S], [0.015 * S, 0.016 * S], [0, 0.016 * S]
  ], lodSeg(12, 8));
  for (const sx of [-1, 1]) {
    const side = sx > 0 ? 'l' : 'r';
    const yokeArmGeo = makeTaperedTube([
      [sx * 0.010 * S, 0.010 * S, 0],
      [sx * L.yokeHalfW * 0.82, 0.024 * S, 0],
      [sx * L.yokeHalfW, L.yokeH * 0.56, 0],
      [sx * L.yokeHalfW, L.yokeH + 0.004 * S, 0]
    ], [0.012 * S, 0.010 * S, 0.009 * S, 0.010 * S], lodSeg(12, 8), 8, { capEnds: true });
    const yokeArm = makeMesh(`fan_yoke_arm_${side}`, yokeArmGeo, matMetal);
    turretYawPivot.add(yokeArm);
    yokeArmGeo.dispose();

    const tensionKnob = makeMesh(`fan_tilt_knob_${side}`, knobGeo, matMetal);
    tensionKnob.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    tensionKnob.position.set(sx * (L.yokeHalfW + 0.004 * S), L.yokeH, 0);
    turretYawPivot.add(tensionKnob);
  }
  knobGeo.dispose();

  const headTiltPivot = markNamedPart(mountPivotAtLocal('head_tilt_pivot', turretYawPivot, [0, L.yokeH, 0], {
    role: 'tilt_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-25, 20] }
  }));
  const tiltOffset = makeOffsetGroup(headTiltPivot, 'head_tilt_offset', { rot: [-0.14, 0, 0] });

  // 4. Bullet Motor Nacelle, Rear Vents, Clutch Pin & Carrying Handle
  const motorGeo = makeLatheProfile([
    [0, -L.motorBackLen],
    [L.rMotor * 0.36, -L.motorBackLen + 0.005 * S],
    [L.rMotor * 0.72, -L.motorBackLen * 0.72],
    [L.rMotor * 0.96, -L.motorBackLen * 0.32],
    [L.rMotor, 0],
    [L.rMotor * 0.94, L.motorFrontLen * 0.62],
    [L.rMotor * 0.68, L.motorFrontLen],
    [0, L.motorFrontLen]
  ], lodSeg(20, 14));
  const motorMesh = markNamedPart(makeMesh('fan_motor_housing', motorGeo, matBody));
  motorMesh.rotation.x = Math.PI * 0.5;
  tiltOffset.add(motorMesh);
  motorGeo.dispose();

  const motorBandGeo = new THREE.TorusGeometry(L.rMotor * 0.995, 0.0045 * S, 8, lodSeg(20, 14));
  const motorBand = makeMesh('fan_motor_trim_ring', motorBandGeo, matMetal);
  motorBand.position.set(0, 0, 0.006 * S);
  tiltOffset.add(motorBand);
  motorBandGeo.dispose();

  const ventCapGeo = makeLatheProfile([
    [0, 0], [L.rMotor * 0.52, 0], [L.rMotor * 0.46, 0.012 * S], [0, 0.014 * S]
  ], lodSeg(14, 10));
  const ventCap = makeMesh('fan_rear_vent_cap', ventCapGeo, matMetal);
  ventCap.rotation.x = -Math.PI * 0.5;
  ventCap.position.set(0, 0, -L.motorBackLen + 0.010 * S);
  tiltOffset.add(ventCap);
  ventCapGeo.dispose();

  const clutchStemGeo = new THREE.CylinderGeometry(0.0042 * S, 0.0042 * S, 0.026 * S, 8);
  const clutchStem = makeMesh('fan_oscillate_stem', clutchStemGeo, matMetal);
  clutchStem.position.set(0, L.rMotor + 0.008 * S, -0.018 * S);
  tiltOffset.add(clutchStem);
  clutchStemGeo.dispose();

  const clutchCapGeo = makeLatheProfile([
    [0, 0], [0.011 * S, 0], [0.013 * S, 0.006 * S], [0.011 * S, 0.014 * S], [0, 0.015 * S]
  ], lodSeg(12, 8));
  const clutchCap = markNamedPart(makeMesh('fan_oscillate_knob', clutchCapGeo, matAccent));
  clutchCap.position.set(0, L.rMotor + 0.018 * S, -0.018 * S);
  tiltOffset.add(clutchCap);
  clutchCapGeo.dispose();

  const handleGeo = makeTaperedTube([
    [-0.028 * S, L.rMotor * 0.55, -L.motorBackLen * 0.58],
    [-0.030 * S, L.rMotor * 0.72, -L.motorBackLen - 0.022 * S],
    [0, L.rMotor * 0.78, -L.motorBackLen - 0.032 * S],
    [0.030 * S, L.rMotor * 0.72, -L.motorBackLen - 0.022 * S],
    [0.028 * S, L.rMotor * 0.55, -L.motorBackLen * 0.58]
  ], 0.0048 * S, lodSeg(14, 10), 6, { capEnds: true });
  const carryHandle = markNamedPart(makeMesh('fan_carry_handle', handleGeo, matMetal));
  tiltOffset.add(carryHandle);
  handleGeo.dispose();

  const shaftGeo = new THREE.CylinderGeometry(0.008 * S, 0.008 * S, 0.044 * S, 10);
  const motorShaft = makeMesh('fan_motor_shaft', shaftGeo, matMetal);
  motorShaft.rotation.x = Math.PI * 0.5;
  motorShaft.position.set(0, 0, L.motorFrontLen + 0.014 * S);
  tiltOffset.add(motorShaft);
  shaftGeo.dispose();

  // 5. Spinning Rotor Pivot -> Spinner Hub & Sculpted Pitched Blades
  const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', tiltOffset, [0, 0, L.rotorZ], {
    role: 'rotor_spin',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-360, 360] },
    idleMotion: { spinRpm: 210, spinAxis: 'z' }
  }));

  const spinnerGeo = makeLatheProfile([
    [0, -0.014 * S],
    [L.rHub, -0.014 * S],
    [L.rHub * 1.02, 0.004 * S],
    [L.rHub * 0.80, 0.022 * S],
    [L.rHub * 0.36, 0.034 * S],
    [0, 0.038 * S]
  ], lodSeg(16, 12));
  const spinnerMesh = markNamedPart(makeMesh('fan_rotor_spinner', spinnerGeo, matMetal));
  spinnerMesh.rotation.x = Math.PI * 0.5;
  rotorPivot.add(spinnerMesh);
  spinnerGeo.dispose();

  const bladeLen = L.rCage - L.rHub - 0.022 * S;
  const bladeMaxW = clamp(bladeLen * (bladeCount === 3 ? 0.88 : bladeCount === 5 ? 0.62 : 0.74), 0.055 * S, 0.115 * S, 0.082 * S);
  const bladePts = [
    [-bladeMaxW * 0.16, 0.004 * S],
    [bladeMaxW * 0.16, 0.004 * S],
    [bladeMaxW * 0.48, bladeLen * 0.34],
    [bladeMaxW * 0.54, bladeLen * 0.72],
    [bladeMaxW * 0.32, bladeLen * 0.96],
    [0, bladeLen],
    [-bladeMaxW * 0.34, bladeLen * 0.92],
    [-bladeMaxW * 0.46, bladeLen * 0.64],
    [-bladeMaxW * 0.36, bladeLen * 0.28]
  ];
  const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bladePts, 0.0036 * S, 0.0014 * S, {
    axis: 'z', cornerRadius: 0.016 * S, bevelSegments: 1
  }));
  const shankGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.024 * S, 0.006 * S, 0.002 * S, 1, 2.6));

  for (let i = 0; i < bladeCount; i++) {
    const az = (i / bladeCount) * Math.PI * 2;
    const bladeHolder = makeGroup(`fan_blade_holder_${i + 1}`);
    bladeHolder.rotation.z = az;
    rotorPivot.add(bladeHolder);

    const shank = makeMesh(`fan_blade_shank_${i + 1}`, shankGeo, matMetal);
    shank.position.set(0, L.rHub * 0.85, 0);
    shank.rotation.y = 0.42;
    bladeHolder.add(shank);

    const blade = makeMesh(`fan_blade_${i + 1}`, bladeGeo, matBlade);
    blade.position.set(0, L.rHub * 0.82, 0);
    blade.rotation.y = 0.42;
    bladeHolder.add(blade);
  }
  bladeGeo.dispose();
  shankGeo.dispose();

  // 6. Optional Wire Safety Cage, Support Struts, Rim Clips & Front Medallion
  if (hasSafetyCage) {
    const cageGroup = makeGroup('fan_safety_cage');
    tiltOffset.add(cageGroup);

    const ringSpecs = [
      { name: 'fan_cage_rim', rad: L.rCage, tube: L.rRim, z: L.cageRimZ },
      { name: 'fan_cage_front_outer', rad: L.rCage * 0.82, tube: L.rWire, z: L.cageFrontZ - 0.006 * S },
      { name: 'fan_cage_front_mid', rad: L.rCage * 0.54, tube: L.rWire, z: L.cageFrontZ },
      { name: 'fan_cage_front_inner', rad: L.rCage * 0.28, tube: L.rWire, z: L.cageFrontZ + 0.002 * S },
      { name: 'fan_cage_rear_outer', rad: L.rCage * 0.90, tube: L.rWire, z: L.cageBackZ + 0.016 * S },
      { name: 'fan_cage_rear_inner', rad: L.rCage * 0.56, tube: L.rWire, z: L.cageBackZ }
    ];
    for (const rs of ringSpecs) {
      const rGeo = new THREE.TorusGeometry(rs.rad, rs.tube, 6, lodSeg(24, 16));
      const rMesh = makeMesh(rs.name, rGeo, matMetal);
      rMesh.position.set(0, 0, rs.z);
      cageGroup.add(rMesh);
      rGeo.dispose();
    }

    const spokeCount = 12;
    for (let si = 0; si < spokeCount; si++) {
      const a = (si / spokeCount) * Math.PI * 2;
      const ca = Math.cos(a);
      const sa = Math.sin(a);
      const pts = [
        [ca * L.rMotor * 0.72, sa * L.rMotor * 0.72, L.cageBackZ - 0.006 * S],
        [ca * L.rCage * 0.88, sa * L.rCage * 0.88, L.cageBackZ + 0.014 * S],
        [ca * L.rCage, sa * L.rCage, L.cageRimZ],
        [ca * L.rCage * 0.80, sa * L.rCage * 0.80, L.cageFrontZ - 0.006 * S],
        [ca * L.rCage * 0.24, sa * L.rCage * 0.24, L.cageFrontZ + 0.002 * S]
      ];
      const spokeGeo = makeTaperedTube(pts, L.rWire * 0.88, lodSeg(10, 8), 5, { capEnds: true });
      const spokeMesh = makeMesh(`fan_cage_spoke_${si + 1}`, spokeGeo, matMetal);
      cageGroup.add(spokeMesh);
      spokeGeo.dispose();
    }

    for (let bi = 0; bi < 4; bi++) {
      const a = (bi * 0.5 + 0.25) * Math.PI;
      const ca = Math.cos(a);
      const sa = Math.sin(a);
      makeStrutBetween(
        `fan_cage_strut_${bi + 1}`,
        [ca * L.rMotor * 0.72, sa * L.rMotor * 0.72, L.motorFrontLen - 0.018 * S],
        [ca * L.rCage * 0.88, sa * L.rCage * 0.88, L.cageBackZ + 0.014 * S],
        0.0045 * S, matMetal, { embed: 0.008 * S, radialSeg: 6, parent: cageGroup }
      );

      const clipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.012 * S, 0.018 * S, 0.0025 * S, 1, 2.8));
      const clip = makeMesh(`fan_cage_clip_${bi + 1}`, clipGeo, matBody);
      clip.position.set(ca * (L.rCage + 0.002 * S), sa * (L.rCage + 0.002 * S), L.cageRimZ);
      clip.rotation.z = a;
      cageGroup.add(clip);
      clipGeo.dispose();
    }

    const rBadge = clamp(L.rCage * 0.26, 0.036 * S, 0.056 * S, 0.044 * S);
    const badgeGeo = makeLatheProfile([
      [0, -0.006 * S],
      [rBadge * 0.92, -0.006 * S],
      [rBadge, 0],
      [rBadge, 0.008 * S],
      [rBadge * 0.86, 0.011 * S],
      [0, 0.011 * S]
    ], lodSeg(18, 12));
    const badgeMesh = markNamedPart(makeMesh('fan_front_medallion', badgeGeo, matBody));
    badgeMesh.rotation.x = Math.PI * 0.5;
    badgeMesh.position.set(0, 0, L.cageFrontZ + 0.001 * S);
    cageGroup.add(badgeMesh);
    badgeGeo.dispose();

    const matMedallionDecal = makeCanvasDecal('mat_fan_medallion_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#1F252C';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#D4A24C';
      ctx2d.lineWidth = 10;
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
      ctx2d.stroke();
      ctx2d.fillStyle = '#F5EFE2';
      ctx2d.font = 'bold 34px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('AERO', w * 0.5, h * 0.44, w * 0.72);
      ctx2d.fillStyle = '#D4A24C';
      ctx2d.font = 'bold 22px sans-serif';
      ctx2d.fillText('1956', w * 0.5, h * 0.68, w * 0.56);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.28, metalness: 0.32 });
    mountSurfaceDecal('fan_medallion_emblem', badgeMesh, matMedallionDecal, [rBadge * 1.62, rBadge * 1.62], {
      face: '+z',
      shape: 'circle',
      surfaceOffset: 0.0035 * S,
      parent: cageGroup
    });
  }

  // 7. Sockets & Analytical Colliders
  addSocket('vfx_airflow', tiltOffset, [0, 0, L.cageFrontZ + 0.025 * S], [0, 0, 0], {
    accepts: ['vfx_muzzle', 'vfx_status']
  });
  addSocket('port_a', animGroup, [0, L.footH + L.baseH * 0.34, -L.baseD * 0.5 - 0.020 * S], [0, Math.PI, 0], {
    accepts: ['pipe_port']
  });

  addAutoCollider([baseMesh, neckMesh], {
    name: 'col_fan_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(tiltOffset, {
    name: 'col_fan_head',
    type: 'sphere',
    parentNode: tiltOffset,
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