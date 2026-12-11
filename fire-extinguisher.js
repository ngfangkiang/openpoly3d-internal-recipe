// Asset: fire_extinguisher | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Pressurized ABC Fire Extinguisher with articulated squeeze lever, pull pin, curved hose horn & optional wall bracket.

export const meta = {
  id: 'fire_extinguisher',
  name: 'Pressurized Fire Extinguisher',
  pack: 'destructible_debris',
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
  affordances: ['placeable_floor', 'interactive_trigger', 'hazard_prop', 'customizable_colorway'],
  sceneTags: ['fire', 'extinguisher', 'safety', 'industrial', 'emergency', 'hazard', 'prop', 'pressurized'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    nozzle_muzzle: 'Discharge horn tip for foam, CO2, or dry-chemical spray VFX',
    top_stack: 'Top of valve head for alert icons or status signifiers',
    wall_mount: 'Rear bracket anchor for mounting onto walls or pillars'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'signal_red',
      options: ['signal_red', 'co2_crimson', 'industrial_yellow']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    tankHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.62,
      min: 0.44,
      max: 0.86,
      step: 0.02
    },
    hasWallBracket: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    triggerSqueeze: {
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
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Signal Red ABC',
      values: { colorway: 'signal_red', accentColor: '', tankHeight: 0.62, hasWallBracket: true, triggerSqueeze: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact CO2 Unit',
      values: { colorway: 'co2_crimson', accentColor: '', tankHeight: 0.44, hasWallBracket: false, triggerSqueeze: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Heavy Industrial Foam',
      values: { colorway: 'industrial_yellow', accentColor: '', tankHeight: 0.86, hasWallBracket: true, triggerSqueeze: 0.8, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Emergency Night Glow',
      values: { colorway: 'signal_red', accentColor: '#00E5FF', tankHeight: 0.66, hasWallBracket: true, triggerSqueeze: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Freestanding Active CO2',
      values: { colorway: 'co2_crimson', accentColor: '#FF9E2C', tankHeight: 0.72, hasWallBracket: false, triggerSqueeze: 1.0, nightMode: false, scale: 1.1 }
    }
  },
  relatedAssets: [
    'emergency_fire_alarm_box',
    'wall_mounted_fire_hose_reel',
    'industrial_hazard_barrel',
    'first_aid_wall_cabinet'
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

  const colorway = pick(options.colorway, ['signal_red', 'co2_crimson', 'industrial_yellow'], 'signal_red');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const tankHeight = clamp(options.tankHeight, 0.44, 0.86, 0.62);
  const hasWallBracket = options.hasWallBracket !== undefined ? Boolean(options.hasWallBracket) : true;
  const triggerSqueeze = clamp(options.triggerSqueeze, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, tankHeight, hasWallBracket, triggerSqueeze, nightMode, scale: scaleVal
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
    signal_red:        { tank: '#C92A35', trim: '#2E343D', brass: '#D4A24C', rubber: '#262A30', tag: '#F5E6B8', glow: '#39FF88', stripe: '#F4C430' },
    co2_crimson:       { tank: '#9E1F2B', trim: '#252A32', brass: '#C8B89A', rubber: '#1F2328', tag: '#EFE9DC', glow: '#00E5FF', stripe: '#1E2228' },
    industrial_yellow: { tank: '#D99B1E', trim: '#2A2F38', brass: '#C9973E', rubber: '#23272D', tag: '#FFF6E5', glow: '#FF9E2C', stripe: '#1F242C' }
  };
  const pal = PALETTES[colorway] || PALETTES.signal_red;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const rTank = 0.104 * S;
  const rBoot = rTank + 0.008 * S;
  const bootH = 0.056 * S;
  const tankBaseY = bootH * 0.42;
  const tankCylH = tankHeight * S;
  const shoulderY = tankBaseY + tankCylH * 0.74;
  const tankTopY = tankBaseY + tankCylH;
  const rNeck = 0.032 * S;
  const neckH = 0.044 * S;
  const valveY = tankTopY + neckH * 0.85;
  const valveW = 0.058 * S;
  const valveH = 0.064 * S;
  const valveD = 0.066 * S;
  const leverPivotY = valveY + valveH * 0.42;
  const leverPivotZ = valveD * 0.18;
  const rGauge = 0.025 * S;
  const gaugeZ = valveD * 0.5 + 0.018 * S;
  const rHose = 0.015 * S;
  const rHornMouth = 0.040 * S;
  const hornLen = 0.125 * S;
  const rPinRing = 0.021 * S;
  const bracketZ = -(rTank + 0.024 * S);

  const L = strictLayout({
    S, rTank, rBoot, bootH, tankBaseY, tankCylH, shoulderY, tankTopY,
    rNeck, neckH, valveY, valveW, valveH, valveD, leverPivotY, leverPivotZ,
    rGauge, gaugeZ, rHose, rHornMouth, hornLen, rPinRing, bracketZ, hasWallBracket
  });

  const matTank = makeMat('mat_ext_tank', 'primary_surface', {
    color: pal.tank,
    roughness: 0.36,
    metalness: 0.14,
    clearcoat: 0.35,
    clearcoatRoughness: 0.24,
    hdrClearcoat: 0.58,
    weathering: roleProfile.weatheringPreset
  });
  const matDarkMetal = makeMat('mat_ext_dark_metal', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.52,
    metalness: 0.44,
    hdrMetalness: 0.78,
    microKind: 'panel_lines'
  });
  const matBrass = makeMat('mat_ext_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_ext_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.84,
    metalness: 0.02,
    microKind: 'rubber'
  });
  const matTag = makeMat('mat_ext_tag', 'cloth_accent', {
    color: pal.tag,
    roughness: 0.74,
    metalness: 0.02
  });
  const matGlass = makeMat('mat_ext_gauge_glass', 'glass_clear', {
    color: '#D8F2FF',
    roughness: 0.10,
    metalness: 0.15,
    transparent: true,
    opacity: 0.34,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matGlowBand = makeMat('mat_ext_glow_band', 'emissive_core', {
    color: glowHex,
    roughness: 0.28,
    metalness: 0.08,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.25 : 0.08,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.08,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.25,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.signal_red;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_ext_tank) matByName.mat_ext_tank.color.set(p.tank);
    if (matByName.mat_ext_dark_metal) matByName.mat_ext_dark_metal.color.set(p.trim);
    if (matByName.mat_ext_brass) matByName.mat_ext_brass.color.set(p.brass);
    if (matByName.mat_ext_rubber) matByName.mat_ext_rubber.color.set(p.rubber);
    if (matByName.mat_ext_tag) matByName.mat_ext_tag.color.set(p.tag);
    if (matByName.mat_ext_glow_band) {
      matByName.mat_ext_glow_band.color.set(gHex);
      setDayEmissive(matByName.mat_ext_glow_band, gHex, 0.08);
      setNightEmissive(matByName.mat_ext_glow_band, gHex, 1.25);
    }
  });

  // 1. Primary Rubber Base Boot & Pressure Cylinder Tank
  const bootGeo = makeLatheProfile([
    [0, 0],
    [L.rBoot * 0.94, 0],
    [L.rBoot * 1.03, L.bootH * 0.16],
    [L.rBoot * 1.02, L.bootH * 0.45],
    [L.rBoot * 0.96, L.bootH * 0.56],
    [L.rBoot * 1.00, L.bootH * 0.90],
    [L.rTank * 0.95, L.bootH],
    [0, L.bootH]
  ], 24, null, 38);
  const bootMesh = markNamedPart(makeMesh('ext_base_boot', bootGeo, matRubber));
  animGroup.add(bootMesh);
  bootGeo.dispose();

  const tankGeo = makeLatheProfile([
    [0, L.tankBaseY],
    [L.rTank * 0.92, L.tankBaseY],
    [L.rTank * 0.99, L.tankBaseY + 0.025 * S],
    [L.rTank * 1.02, L.tankBaseY + 0.042 * S],
    [L.rTank, L.tankBaseY + 0.058 * S],
    [L.rTank, L.shoulderY - 0.015 * S],
    [L.rTank * 1.018, L.shoulderY],
    [L.rTank * 0.96, L.shoulderY + (L.tankTopY - L.shoulderY) * 0.34],
    [L.rTank * 0.78, L.shoulderY + (L.tankTopY - L.shoulderY) * 0.68],
    [L.rTank * 0.48, L.shoulderY + (L.tankTopY - L.shoulderY) * 0.90],
    [L.rNeck * 1.08, L.tankTopY],
    [0, L.tankTopY]
  ], 24, null, 48);
  const tankMesh = markNamedPart(makeMesh('ext_cylinder_tank', tankGeo, matTank));
  animGroup.add(tankMesh);
  tankGeo.dispose();

  // Photoluminescent shoulder safety ring (localized <= 10% emissive accent)
  const glowRingGeo = new THREE.TorusGeometry(L.rTank * 0.975, 0.0065 * S, 8, 24);
  const glowRing = markNamedPart(makeMesh('ext_glow_collar', glowRingGeo, matGlowBand, false));
  glowRing.rotation.x = Math.PI / 2;
  glowRing.position.set(0, L.shoulderY + (L.tankTopY - L.shoulderY) * 0.24, 0);
  animGroup.add(glowRing);
  glowRingGeo.dispose();

  // Front Instruction & Class-ABC Label Decal
  const matLabelDecal = makeCanvasDecal('mat_ext_label_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F7F4EC';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#1E232A';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);

    ctx2d.fillStyle = '#1E232A';
    ctx2d.fillRect(18, 18, w - 36, 78);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('FIRE EXTINGUISHER', w * 0.5, 68, w - 60);

    ctx2d.fillStyle = '#C92A35';
    ctx2d.fillRect(18, 104, w - 36, 46);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('CLASS A · B · C  DRY POWDER', w * 0.5, 136, w - 60);

    const badges = [
      { ch: 'A', bg: '#2E8B57', x: 64 },
      { ch: 'B', bg: '#C92A35', x: 186 },
      { ch: 'C', bg: '#2F6FD6', x: 308 }
    ];
    for (const b of badges) {
      ctx2d.fillStyle = b.bg;
      ctx2d.fillRect(b.x, 168, 96, 86);
      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.font = 'bold 52px sans-serif';
      ctx2d.fillText(b.ch, b.x + 48, 228, 84);
    }

    ctx2d.fillStyle = '#1E232A';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('1. PULL SAFETY PIN', 34, 296, w - 68);
    ctx2d.fillText('2. AIM NOZZLE AT BASE', 34, 336, w - 68);
    ctx2d.fillText('3. SQUEEZE LEVER', 34, 376, w - 68);
    ctx2d.fillText('4. SWEEP SIDE TO SIDE', 34, 416, w - 68);

    ctx2d.fillStyle = '#F4C430';
    ctx2d.fillRect(18, 440, w - 36, 52);
    ctx2d.fillStyle = '#1E232A';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('PRESSURIZED · INSPECT MONTHLY', w * 0.5, 474, w - 60);
  }, { width: 468, height: 512, roughness: 0.42, metalness: 0.04 });

  const labelH = Math.min(L.tankCylH * 0.46, 0.24 * S);
  const labelW = L.rTank * 1.38;
  const labelOffsetY = (L.tankBaseY + L.tankCylH * 0.39) - (L.tankBaseY + L.tankCylH * 0.5);
  mountSurfaceDecal('ext_front_label', tankMesh, matLabelDecal, [labelW, labelH], {
    face: '+z',
    offsetUV: [0, labelOffsetY],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // 2. Threaded Brass Neck Collar & Forged Valve Head
  const neckCollarGeo = makeLatheProfile([
    [0, L.tankTopY - 0.012 * S],
    [L.rNeck * 1.24, L.tankTopY - 0.012 * S],
    [L.rNeck * 1.28, L.tankTopY + 0.016 * S],
    [L.rNeck * 1.02, L.tankTopY + 0.024 * S],
    [L.rNeck * 0.96, L.tankTopY + L.neckH],
    [0, L.tankTopY + L.neckH]
  ], 12, null, 30);
  const neckCollar = markNamedPart(makeMesh('ext_neck_collar', neckCollarGeo, matBrass));
  animGroup.add(neckCollar);
  neckCollarGeo.dispose();

  const hexPts = [];
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    hexPts.push([Math.cos(a) * L.rNeck * 1.34, Math.sin(a) * L.rNeck * 1.34]);
  }
  const hexNutGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hexPts, 0.022 * S, 0.003 * S, { axis: 'y', bevelSegments: 1 }));
  const hexNut = makeMesh('ext_neck_hex_nut', hexNutGeo, matBrass);
  hexNut.position.set(0, L.tankTopY + 0.014 * S, 0);
  animGroup.add(hexNut);
  hexNutGeo.dispose();

  const valveGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.valveW, L.valveH, L.valveD, 0.010 * S, 1, 2.5));
  const valveBody = markNamedPart(makeMesh('ext_valve_body', valveGeo, matBrass));
  valveBody.position.set(0, L.valveY, 0);
  animGroup.add(valveBody);
  valveGeo.dispose();

  // Fixed Lower Carry Handle extending toward -Z
  const carryPts = [
    [-0.010 * S, 0.014 * S],
    [-0.145 * S, -0.008 * S],
    [-0.155 * S, -0.028 * S],
    [-0.115 * S, -0.032 * S],
    [-0.010 * S, -0.012 * S]
  ];
  const carryGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(carryPts, 0.026 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 1 }));
  const carryHandle = markNamedPart(makeMesh('ext_carry_handle', carryGeo, matDarkMetal));
  carryHandle.position.set(0, L.valveY - 0.008 * S, -L.valveD * 0.25);
  animGroup.add(carryHandle);
  carryGeo.dispose();

  // 3. Articulated Upper Squeeze Lever (hinge_mechanism)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.leverPivotY, L.leverPivotZ], {
    role: 'trigger_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-22, 0] },
    defaultOpenRatio: triggerSqueeze
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_offset', { rot: [-triggerSqueeze * 0.36, 0, 0] });

  const leverPts = [
    [0.014 * S, 0.006 * S],
    [-0.018 * S, 0.026 * S],
    [-0.168 * S, 0.056 * S],
    [-0.178 * S, 0.042 * S],
    [-0.158 * S, 0.028 * S],
    [-0.022 * S, 0.002 * S],
    [0.010 * S, -0.012 * S]
  ];
  const leverGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(leverPts, 0.030 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 1 }));
  const leverMesh = markNamedPart(makeMesh('ext_squeeze_lever', leverGeo, matDarkMetal));
  leverOffset.add(leverMesh);
  leverGeo.dispose();

  const leverGripGeo = makeRoundedBox(0.034 * S, 0.014 * S, 0.068 * S, 0.005 * S, 1, 2.4);
  const leverGrip = makeMesh('ext_lever_grip_pad', leverGripGeo, matTank);
  leverGrip.position.set(0, 0.046 * S, -0.125 * S);
  leverGrip.rotation.x = 0.20;
  leverOffset.add(leverGrip);
  leverGripGeo.dispose();

  const fulcrumPinGeo = new THREE.CylinderGeometry(0.006 * S, 0.006 * S, L.valveW + 0.012 * S, 8);
  const fulcrumPin = makeMesh('ext_lever_fulcrum_pin', fulcrumPinGeo, matBrass);
  fulcrumPin.rotation.z = Math.PI / 2;
  fulcrumPin.position.set(0, L.leverPivotY, L.leverPivotZ);
  animGroup.add(fulcrumPin);
  fulcrumPinGeo.dispose();

  // 4. Articulated Safety Pull Pin (prismatic_slide along +X)
  const safetyPinPivot = markNamedPart(mountPivotAtLocal('safety_pin_pivot', animGroup, [0, L.valveY + 0.012 * S, -L.valveD * 0.12], {
    role: 'safety_pin',
    kind: 'prismatic_slide',
    axes: ['x'],
    limitsMeters: { x: [0, 0.055 * S] },
    defaultOpenRatio: triggerSqueeze
  }));
  const safetyPinOffset = makeOffsetGroup(safetyPinPivot, 'safety_pin_offset', { pos: [triggerSqueeze * 0.045 * S, 0, 0] });

  const pinShaftGeo = new THREE.CylinderGeometry(0.0038 * S, 0.0038 * S, L.valveW + 0.036 * S, 8);
  const pinShaft = makeMesh('ext_safety_pin_shaft', pinShaftGeo, matBrass);
  pinShaft.rotation.z = Math.PI / 2;
  pinShaft.position.set(0.012 * S, 0, 0);
  safetyPinOffset.add(pinShaft);
  pinShaftGeo.dispose();

  const pinRingGeo = new THREE.TorusGeometry(L.rPinRing, 0.0045 * S, 8, 16);
  const pinRing = markNamedPart(makeMesh('ext_safety_pin_ring', pinRingGeo, matBrass));
  pinRing.position.set(L.valveW * 0.5 + 0.022 * S + L.rPinRing * 0.85, 0, 0);
  safetyPinOffset.add(pinRing);
  pinRingGeo.dispose();

  const tamperSealGeo = makeRoundedBox(0.010 * S, 0.026 * S, 0.018 * S, 0.003 * S, 1, 2.4);
  const tamperSeal = makeMesh('ext_tamper_seal', tamperSealGeo, matGlowBand, false);
  tamperSeal.position.set(L.valveW * 0.5 + 0.012 * S, -0.014 * S, 0);
  safetyPinOffset.add(tamperSeal);
  tamperSealGeo.dispose();

  // 5. Front Pressure Gauge with Circular Dial Decal & Clear Glass
  const gaugeStemGeo = new THREE.CylinderGeometry(0.011 * S, 0.012 * S, 0.026 * S, 10);
  const gaugeStem = makeMesh('ext_gauge_stem', gaugeStemGeo, matBrass);
  gaugeStem.rotation.x = Math.PI / 2;
  gaugeStem.position.set(0, L.valveY + 0.002 * S, L.valveD * 0.5 + 0.004 * S);
  animGroup.add(gaugeStem);
  gaugeStemGeo.dispose();

  const gaugeDiscPts = [];
  for (let i = 0; i < 18; i++) {
    const a = (i / 18) * Math.PI * 2;
    gaugeDiscPts.push([Math.cos(a) * L.rGauge, Math.sin(a) * L.rGauge]);
  }
  const gaugeBodyGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(gaugeDiscPts, 0.016 * S, 0.003 * S, { axis: 'z', bevelSegments: 1 }));
  const gaugeBody = markNamedPart(makeMesh('ext_gauge_housing', gaugeBodyGeo, matBrass));
  gaugeBody.position.set(0, L.valveY + 0.002 * S, L.gaugeZ);
  animGroup.add(gaugeBody);
  gaugeBodyGeo.dispose();

  const matGaugeDecal = makeCanvasDecal('mat_ext_gauge_dial', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.44;
    ctx2d.fillStyle = '#FFFDF5';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.lineWidth = 22;
    ctx2d.strokeStyle = '#C92A35';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.78, Math.PI * 0.85, Math.PI * 1.32);
    ctx2d.stroke();

    ctx2d.strokeStyle = '#2EA043';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.78, Math.PI * 1.32, Math.PI * 1.68);
    ctx2d.stroke();

    ctx2d.strokeStyle = '#C92A35';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.78, Math.PI * 1.68, Math.PI * 2.15);
    ctx2d.stroke();

    ctx2d.strokeStyle = '#1E232A';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy + 16);
    ctx2d.lineTo(cx, cy - r * 0.72);
    ctx2d.stroke();

    ctx2d.fillStyle = '#1E232A';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy + 14, 14, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('BAR', cx, cy + 62, 110);
  }, {
    width: 256,
    height: 256,
    clipCircle: true,
    roughness: 0.25,
    metalness: 0.05,
    dayEmissive: '#FFFFFF',
    dayEmissiveIntensity: 0.04,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 0.55
  });
  mountSurfaceDecal('ext_gauge_dial', gaugeBody, matGaugeDecal, [L.rGauge * 1.72, L.rGauge * 1.72], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const gaugeGlassGeo = new THREE.SphereGeometry(L.rGauge * 0.88, 16, 10, 0, Math.PI * 2, 0, Math.PI * 0.42);
  const gaugeGlass = makeMesh('ext_gauge_glass', gaugeGlassGeo, matGlass, false);
  gaugeGlass.rotation.x = Math.PI / 2;
  gaugeGlass.position.set(0, L.valveY + 0.002 * S, L.gaugeZ + 0.005 * S);
  animGroup.add(gaugeGlass);
  gaugeGlassGeo.dispose();

  // 6. Discharge Swivel Coupler, Curved Rubber Hose, Side Holster Clip & Conical Blast Horn (-X Hero Asymmetry)
  const couplerGeo = makeLatheProfile([
    [0, 0],
    [0.018 * S, 0],
    [0.020 * S, 0.018 * S],
    [0.016 * S, 0.036 * S],
    [0, 0.036 * S]
  ], 12, null, 35);
  const coupler = markNamedPart(makeMesh('ext_hose_coupler', couplerGeo, matBrass));
  coupler.rotation.z = Math.PI / 2;
  coupler.position.set(-L.valveW * 0.42, L.valveY - 0.004 * S, 0.004 * S);
  animGroup.add(coupler);
  couplerGeo.dispose();

  const hoseClipY = L.tankBaseY + L.tankCylH * 0.46;
  const hoseX = -(L.rTank + L.rHose + 0.010 * S);
  const hosePoints = [
    [-L.valveW * 0.5 - 0.018 * S, L.valveY - 0.004 * S, 0.004 * S],
    [hoseX * 0.86, L.valveY - 0.016 * S, 0.010 * S],
    [hoseX - 0.010 * S, L.shoulderY + 0.020 * S, 0.016 * S],
    [hoseX - 0.004 * S, hoseClipY, 0.020 * S],
    [hoseX - 0.008 * S, L.tankBaseY + L.tankCylH * 0.20, 0.032 * S],
    [hoseX + 0.004 * S, L.tankBaseY + L.tankCylH * 0.16, 0.072 * S]
  ];
  const hoseGeo = makeTaperedTube(hosePoints, [L.rHose * 1.08, L.rHose, L.rHose, L.rHose, L.rHose, L.rHose * 1.05], 22, 10, {
    profile: 'round',
    capEnds: true
  });
  const hoseMesh = markNamedPart(makeMesh('ext_discharge_hose', hoseGeo, matRubber));
  animGroup.add(hoseMesh);
  hoseGeo.dispose();

  // Molded Side Holster Clip gripping the hose cleanly against the tank flank
  const clipStrapGeo = makeRoundedBox(0.036 * S, 0.030 * S, 0.044 * S, 0.006 * S, 1, 2.4);
  const clipStrap = markNamedPart(makeMesh('ext_hose_clip', clipStrapGeo, matDarkMetal));
  clipStrap.position.set(-L.rTank - 0.008 * S, hoseClipY, 0.018 * S);
  animGroup.add(clipStrap);
  clipStrapGeo.dispose();

  const clipBandGeo = new THREE.TorusGeometry(L.rTank + 0.003 * S, 0.0045 * S, 6, 24);
  const clipBand = makeMesh('ext_hose_retention_band', clipBandGeo, matDarkMetal);
  clipBand.rotation.x = Math.PI / 2;
  clipBand.position.set(0, hoseClipY, 0);
  animGroup.add(clipBand);
  clipBandGeo.dispose();

  // Flared Conical Blast Horn at end of hose pointing +Z
  const hornBase = hosePoints[hosePoints.length - 1];
  const hornGeo = makeLatheProfile([
    [0, 0],
    [L.rHose * 1.15, 0],
    [L.rHose * 1.25, L.hornLen * 0.22],
    [L.rHornMouth * 0.78, L.hornLen * 0.72],
    [L.rHornMouth, L.hornLen * 0.94],
    [L.rHornMouth * 0.94, L.hornLen],
    [L.rHornMouth * 0.78, L.hornLen],
    [L.rHornMouth * 0.72, L.hornLen * 0.88],
    [L.rHose * 0.65, L.hornLen * 0.25],
    [0, L.hornLen * 0.20]
  ], 20, null, 34);
  const hornMesh = markNamedPart(makeMesh('ext_blast_horn', hornGeo, matDarkMetal));
  hornMesh.rotation.x = Math.PI / 2;
  hornMesh.position.set(hornBase[0], hornBase[1], hornBase[2] - 0.010 * S);
  animGroup.add(hornMesh);
  hornGeo.dispose();

  const hornRingGeo = new THREE.TorusGeometry(L.rHose * 1.18, 0.0045 * S, 8, 14);
  const hornRing = makeMesh('ext_horn_ferrule', hornRingGeo, matBrass);
  hornRing.position.set(hornBase[0], hornBase[1], hornBase[2] + 0.006 * S);
  animGroup.add(hornRing);
  hornRingGeo.dispose();

  // 7. Hanging Inspection Tag on +X Neck Flank (Asymmetric Counter-Detail)
  const tagTopPos = [L.rNeck * 1.15, L.tankTopY + 0.010 * S, 0.010 * S];
  const tagPos = [L.rTank * 0.82, L.shoulderY + 0.018 * S, 0.022 * S];
  makeStrutBetween('ext_tag_wire', tagTopPos, [tagPos[0], tagPos[1] + 0.032 * S, tagPos[2]], 0.0022 * S, matBrass, {
    embed: 0.006 * S,
    radialSeg: 6,
    parent: animGroup
  });

  const tagPts = [
    [-0.022 * S, 0.036 * S],
    [0.022 * S, 0.036 * S],
    [0.026 * S, -0.036 * S],
    [-0.026 * S, -0.036 * S]
  ];
  const tagGeo = makeBeveledExtrude(tagPts, 0.005 * S, 0.0015 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 });
  const tagMesh = markNamedPart(makeMesh('ext_inspection_tag', tagGeo, matTag));
  tagMesh.position.set(tagPos[0], tagPos[1], tagPos[2]);
  tagMesh.rotation.set(-0.18, 0.55, 0.14);
  animGroup.add(tagMesh);
  tagGeo.dispose();

  // 8. Conditional Structure: Heavy Steel Wall-Mount Bracket & Clamp (hasWallBracket)
  if (L.hasWallBracket) {
    const plateH = L.tankCylH * 0.72;
    const plateW = L.rTank * 1.48;
    const plateCenterY = L.tankBaseY + L.tankCylH * 0.44;
    const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(plateW, plateH, 0.018 * S, 0.006 * S, 1, 2.5));
    const wallPlate = markNamedPart(makeMesh('ext_wall_bracket_plate', plateGeo, matDarkMetal));
    wallPlate.position.set(0, plateCenterY, L.bracketZ);
    animGroup.add(wallPlate);
    plateGeo.dispose();

    const trayGeo = bakeConvexEdgeHighlight(makeRoundedBox(plateW * 0.92, 0.018 * S, L.rTank * 1.15, 0.005 * S, 1, 2.4));
    const trayMesh = makeMesh('ext_wall_bracket_shelf', trayGeo, matDarkMetal);
    trayMesh.position.set(0, L.bootH * 0.16, L.bracketZ + L.rTank * 0.56);
    animGroup.add(trayMesh);
    trayGeo.dispose();

    const cradlePts = [
      [-L.rTank * 0.96, L.tankBaseY + L.tankCylH * 0.56, 0.018 * S],
      [-L.rTank * 1.05, L.tankBaseY + L.tankCylH * 0.56, -L.rTank * 0.52],
      [-L.rTank * 0.58, L.tankBaseY + L.tankCylH * 0.56, L.bracketZ + 0.006 * S],
      [0, L.tankBaseY + L.tankCylH * 0.56, L.bracketZ + 0.006 * S],
      [L.rTank * 0.58, L.tankBaseY + L.tankCylH * 0.56, L.bracketZ + 0.006 * S],
      [L.rTank * 1.05, L.tankBaseY + L.tankCylH * 0.56, -L.rTank * 0.52],
      [L.rTank * 0.96, L.tankBaseY + L.tankCylH * 0.56, 0.018 * S]
    ];
    const cradleGeo = makeTaperedTube(cradlePts, 0.009 * S, 18, 8, {
      profile: 'strap',
      aspect: 2.2,
      normalHint: [0, 1, 0],
      capEnds: true
    });
    const cradleMesh = markNamedPart(makeMesh('ext_wall_bracket_clamp', cradleGeo, matDarkMetal));
    animGroup.add(cradleMesh);
    cradleGeo.dispose();

    const boltGeo = new THREE.CylinderGeometry(0.008 * S, 0.008 * S, 0.014 * S, 6);
    for (const sx of [-1, 1]) {
      for (const sy of [-1, 1]) {
        const bolt = makeMesh(`ext_bracket_bolt_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, boltGeo, matBrass);
        bolt.rotation.x = Math.PI / 2;
        bolt.position.set(sx * (plateW * 0.36), plateCenterY + sy * (plateH * 0.38), L.bracketZ - 0.008 * S);
        animGroup.add(bolt);
      }
    }
    boltGeo.dispose();
  } else {
    // Freestanding rear weld seam rib + inspection stamp plate so back_34 stays rich
    const rearSeamGeo = makeRoundedBox(0.012 * S, L.tankCylH * 0.58, 0.010 * S, 0.003 * S, 1, 2.4);
    const rearSeam = markNamedPart(makeMesh('ext_rear_weld_rib', rearSeamGeo, matTank));
    rearSeam.position.set(0, L.tankBaseY + L.tankCylH * 0.42, -L.rTank + 0.002 * S);
    animGroup.add(rearSeam);
    rearSeamGeo.dispose();

    const rearPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.044 * S, 0.008 * S, 0.003 * S, 1, 2.4));
    const rearPlate = markNamedPart(makeMesh('ext_rear_spec_plate', rearPlateGeo, matBrass));
    rearPlate.position.set(0, L.tankBaseY + L.tankCylH * 0.24, -L.rTank - 0.001 * S);
    animGroup.add(rearPlate);
    rearPlateGeo.dispose();
  }

  // 9. Sockets & Analytical Colliders
  addSocket('nozzle_muzzle', animGroup, [hornBase[0], hornBase[1], hornBase[2] + L.hornLen - 0.010 * S], [0, 0, 0], {
    accepts: ['vfx_muzzle', 'vfx_trail']
  });
  addSocket('top_stack', animGroup, [0, L.leverPivotY + 0.055 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });
  addSocket('wall_mount', animGroup, [0, L.tankBaseY + L.tankCylH * 0.44, L.hasWallBracket ? L.bracketZ - 0.010 * S : -L.rTank], [0, Math.PI, 0], {
    accepts: ['prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_extinguisher_body',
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