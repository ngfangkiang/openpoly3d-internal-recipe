// Asset: extinguisher_tank | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Pressurized stylized fire extinguisher tank with articulated squeeze lever, pressure gauge, hose horn & optional wall cradle.
// Rig: hinge_mechanism (lever_pivot) | Alignment: bottom-only | 4-view vinyl_chibi industrial hazard polish.

export const meta = {
  id: 'extinguisher_tank',
  name: 'Extinguisher Tank',
  pack: 'destructible_debris',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.34,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_trigger', 'hazard_prop', 'customizable_colorway'],
  sceneTags: ['industrial', 'hazard', 'extinguisher', 'tank', 'safety', 'fire', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    nozzle_muzzle: 'Discharge horn tip for foam, CO2 spray, or pressure burst VFX',
    top_stack: 'Carry handle crown anchor for status icons or inspection tags',
    wall_mount: 'Rear spine anchor for wall-hook or vehicle-rack mounting'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'crimson_safety',
      options: ['crimson_safety', 'cobalt_foam', 'hazard_amber']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    tankHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.78,
      min: 0.58,
      max: 1.02,
      step: 0.04
    },
    hasWallBracket: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    squeezeAmount: {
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
      label: 'Crimson ABC Extinguisher',
      values: { colorway: 'crimson_safety', accentColor: '', tankHeight: 0.78, hasWallBracket: true, squeezeAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Marine Foam Unit',
      values: { colorway: 'cobalt_foam', accentColor: '', tankHeight: 0.58, hasWallBracket: false, squeezeAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Heavy Industrial Tank',
      values: { colorway: 'hazard_amber', accentColor: '', tankHeight: 1.02, hasWallBracket: true, squeezeAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Emergency Night Discharge',
      values: { colorway: 'crimson_safety', accentColor: '#00E5FF', tankHeight: 0.82, hasWallBracket: true, squeezeAmount: 0.8, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Freestanding Foam Cylinder',
      values: { colorway: 'cobalt_foam', accentColor: '#FF9E2C', tankHeight: 0.90, hasWallBracket: false, squeezeAmount: 0.3, nightMode: false, scale: 1.10 }
    }
  },
  relatedAssets: [
    'emergency_alarm_box',
    'hazard_warning_cone',
    'pressurized_gas_cylinder',
    'fire_hose_cabinet'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile,
    makeBeveledExtrude, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['crimson_safety', 'cobalt_foam', 'hazard_amber'], 'crimson_safety');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const tankHeight = clamp(options.tankHeight, 0.58, 1.02, 0.78);
  const hasWallBracket = options.hasWallBracket !== undefined ? Boolean(options.hasWallBracket) : true;
  const squeezeAmount = clamp(options.squeezeAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, tankHeight, hasWallBracket, squeezeAmount, nightMode, scale: scaleVal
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
    crimson_safety: {
      paint: '#C93B4B',
      band: '#FFF6E5',
      brass: '#D4A24C',
      steel: '#B8C4D0',
      iron: '#3A414A',
      rubber: '#2B3038',
      glow: '#39FF88',
      labelBg: '#FFF6E5',
      labelStripe: '#C93B4B'
    },
    cobalt_foam: {
      paint: '#2F6FD6',
      band: '#E6F4FF',
      brass: '#D4A24C',
      steel: '#C4D0DC',
      iron: '#353D47',
      rubber: '#282E36',
      glow: '#00E5FF',
      labelBg: '#EEF5FB',
      labelStripe: '#2F6FD6'
    },
    hazard_amber: {
      paint: '#E09224',
      band: '#2B3038',
      brass: '#C9963E',
      steel: '#B0BCC8',
      iron: '#343A42',
      rubber: '#252930',
      glow: '#FF9E2C',
      labelBg: '#FFF4D6',
      labelStripe: '#2B3038'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.crimson_safety;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const bodyH = tankHeight * S;
  const rTank = (0.142 + (tankHeight - 0.58) * 0.048) * S;
  const rBoot = rTank + 0.013 * S;
  const bootH = 0.088 * S;
  const tankBotY = bootH * 0.52;
  const shoulderY = tankBotY + bodyH * 0.78;
  const crownY = tankBotY + bodyH;
  const rNeck = 0.044 * S;
  const neckTopY = crownY + 0.044 * S;
  const valveH = 0.072 * S;
  const valveW = 0.076 * S;
  const valveD = 0.088 * S;
  const valveCenterY = neckTopY + valveH * 0.48;
  const valveTopY = neckTopY + valveH;
  const rGauge = 0.036 * S;
  const rHose = 0.018 * S;
  const rPinRing = 0.024 * S;
  const beltY = tankBotY + bodyH * 0.34;
  const smooth = roleProfile.smoothness || 2.55;

  const L = strictLayout({
    S, bodyH, rTank, rBoot, bootH, tankBotY, shoulderY, crownY,
    rNeck, neckTopY, valveH, valveW, valveD, valveCenterY, valveTopY,
    rGauge, rHose, rPinRing, beltY, smooth, hasWallBracket
  });

  const matPaint = makeMat('mat_tank_paint', 'primary_surface', {
    color: pal.paint,
    roughness: 0.38,
    metalness: 0.16,
    hdrMetalness: 0.44,
    clearcoat: 0.35,
    clearcoatRoughness: 0.24,
    weathering: 'subtle'
  });
  const matRubber = makeMat('mat_tank_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.86,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matIron = makeMat('mat_tank_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.86,
    weathering: 'subtle'
  });
  const matBrass = makeMat('mat_tank_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matSteel = makeMat('mat_tank_steel', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matGlass = makeMat('mat_gauge_glass', 'glass_clear', {
    color: '#D8F1FF',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.36,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matStatusLed = makeMat('mat_valve_led', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matGlowBand = makeMat('mat_safety_glow_band', 'emissive_core', {
    color: pal.band,
    roughness: 0.42,
    metalness: 0.04,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 0.85 : 0.0,
    dayEmissive: '#000000',
    dayEmissiveIntensity: 0.0,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 0.85,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.crimson_safety;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_tank_paint) matByName.mat_tank_paint.color.set(p.paint);
    if (matByName.mat_tank_rubber) matByName.mat_tank_rubber.color.set(p.rubber);
    if (matByName.mat_tank_iron) matByName.mat_tank_iron.color.set(p.iron);
    if (matByName.mat_tank_brass) matByName.mat_tank_brass.color.set(p.brass);
    if (matByName.mat_tank_steel) matByName.mat_tank_steel.color.set(p.steel);
    if (matByName.mat_valve_led) {
      matByName.mat_valve_led.color.set(gHex);
      setDayEmissive(matByName.mat_valve_led, gHex, 0.22);
      setNightEmissive(matByName.mat_valve_led, gHex, 1.45);
    }
    if (matByName.mat_safety_glow_band) {
      matByName.mat_safety_glow_band.color.set(p.band);
      setDayEmissive(matByName.mat_safety_glow_band, '#000000', 0.0);
      setNightEmissive(matByName.mat_safety_glow_band, gHex, 0.85);
    }
  });

  const radialSeg = lodSeg(24, 14);

  // 1. Protective rubber base boot
  const bootProfile = [
    [0, 0],
    [L.rBoot * 0.88, 0],
    [L.rBoot * 1.03, 0.012 * S],
    [L.rBoot * 1.04, 0.032 * S],
    [L.rBoot * 0.99, 0.042 * S],
    [L.rBoot * 1.01, L.bootH * 0.84],
    [L.rBoot * 0.96, L.bootH],
    [L.rTank * 0.94, L.bootH],
    [0, L.bootH * 0.72]
  ];
  const bootGeo = makeLatheProfile(bootProfile, radialSeg);
  const bootMesh = markNamedPart(makeMesh('tank_base_boot', bootGeo, matRubber));
  animGroup.add(bootMesh);
  bootGeo.dispose();

  // 2. Main pressurized cylinder body
  const weldLowY = L.tankBotY + L.bodyH * 0.14;
  const weldHighY = L.shoulderY - 0.018 * S;
  const tankProfile = [
    [0, L.tankBotY],
    [L.rTank * 0.94, L.tankBotY],
    [L.rTank * 1.0, L.tankBotY + 0.032 * S],
    [L.rTank * 1.016, weldLowY],
    [L.rTank * 1.0, weldLowY + 0.012 * S],
    [L.rTank * 1.012, L.tankBotY + L.bodyH * 0.48],
    [L.rTank * 1.0, weldHighY - 0.012 * S],
    [L.rTank * 1.016, weldHighY],
    [L.rTank * 0.985, L.shoulderY + (L.crownY - L.shoulderY) * 0.20],
    [L.rTank * 0.86, L.shoulderY + (L.crownY - L.shoulderY) * 0.56],
    [L.rTank * 0.62, L.shoulderY + (L.crownY - L.shoulderY) * 0.84],
    [L.rNeck * 1.18, L.crownY - 0.008 * S],
    [L.rNeck * 1.06, L.crownY + 0.012 * S],
    [0, L.crownY + 0.012 * S]
  ];
  const tankGeo = makeLatheProfile(tankProfile, radialSeg);
  const tankBodyMesh = markNamedPart(makeMesh('tank_body', tankGeo, matPaint));
  animGroup.add(tankBodyMesh);
  tankGeo.dispose();

  // 3. Localized photoluminescent neck safety band + crown steel collar
  const bandY0 = L.shoulderY - 0.032 * S;
  const bandY1 = bandY0 + 0.022 * S;
  const glowBandGeo = makeLatheProfile([
    [0, bandY0],
    [L.rTank + 0.006 * S, bandY0],
    [L.rTank + 0.009 * S, bandY0 + 0.004 * S],
    [L.rTank + 0.009 * S, bandY1 - 0.004 * S],
    [L.rTank + 0.006 * S, bandY1],
    [0, bandY1]
  ], radialSeg);
  const glowBandMesh = markNamedPart(makeMesh('tank_glow_band', glowBandGeo, matGlowBand));
  animGroup.add(glowBandMesh);
  glowBandGeo.dispose();

  const collarGeo = makeLatheProfile([
    [0, L.crownY - 0.006 * S],
    [L.rNeck * 1.24, L.crownY - 0.006 * S],
    [L.rNeck * 1.28, L.crownY + 0.010 * S],
    [L.rNeck * 1.16, L.crownY + 0.024 * S],
    [0, L.crownY + 0.024 * S]
  ], lodSeg(16, 10));
  const collarMesh = markNamedPart(makeMesh('tank_crown_collar', collarGeo, matSteel));
  animGroup.add(collarMesh);
  collarGeo.dispose();

  // 4. Mid-tank hose retention belt collar
  const beltGeo = makeLatheProfile([
    [0, L.beltY - 0.015 * S],
    [L.rTank + 0.008 * S, L.beltY - 0.015 * S],
    [L.rTank + 0.014 * S, L.beltY - 0.010 * S],
    [L.rTank + 0.014 * S, L.beltY + 0.010 * S],
    [L.rTank + 0.008 * S, L.beltY + 0.015 * S],
    [0, L.beltY + 0.015 * S]
  ], radialSeg);
  const beltMesh = markNamedPart(makeMesh('tank_belt_band', beltGeo, matRubber));
  animGroup.add(beltMesh);
  beltGeo.dispose();

  // 5. Front instruction decal & back inspection plate decal
  const matFrontLabel = makeCanvasDecal('mat_tank_front_label', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.labelBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2B3038';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = pal.labelStripe;
    ctx2d.fillRect(16, 16, w - 32, 92);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 54px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('FIRE', w * 0.5, 64, w - 56);
    ctx2d.fillStyle = '#2B3038';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.fillText('ABC DRY CHEM', w * 0.5, 146, w - 56);
    const badgeColors = ['#3B8C5A', '#C93B4B', '#2F6FD6'];
    const badgeLetters = ['A', 'B', 'C'];
    for (let i = 0; i < 3; i++) {
      const bx = w * 0.24 + i * (w * 0.26);
      ctx2d.fillStyle = badgeColors[i];
      ctx2d.beginPath();
      ctx2d.arc(bx, 224, 34, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.font = 'bold 34px sans-serif';
      ctx2d.fillText(badgeLetters[i], bx, 226, 48);
    }
    ctx2d.fillStyle = '#3A414A';
    ctx2d.fillRect(36, 286, w - 72, 10);
    ctx2d.fillRect(36, 312, w * 0.62, 10);
    ctx2d.fillRect(36, 338, w * 0.74, 10);
    ctx2d.fillStyle = pal.labelStripe;
    ctx2d.fillRect(16, h - 54, w - 32, 38);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText('PULL PIN · AIM · SQUEEZE', w * 0.5, h - 35, w - 48);
  }, { width: 384, height: 420, roughness: 0.44, metalness: 0.04 });

  mountSurfaceDecal('tank_front_label', tankBodyMesh, matFrontLabel, [L.rTank * 1.48, L.bodyH * 0.42], {
    face: '+z',
    offsetUV: [0, 0.02 * S],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  const matBackPlate = makeCanvasDecal('mat_tank_back_plate', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#E6ECF2';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#3A414A';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#2B3038';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('INSPECTION', w * 0.5, 48, w - 36);
    ctx2d.fillStyle = '#3B8C5A';
    ctx2d.fillRect(28, 78, w - 56, 36);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText('195 PSI · PASS', w * 0.5, 96, w - 64);
    ctx2d.fillStyle = '#3A414A';
    for (let i = 0; i < 6; i++) {
      ctx2d.fillRect(32 + i * 32, 134, 18, 52);
    }
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('SN-0482-OP3D', w * 0.5, 212, w - 36);
  }, { width: 256, height: 240, roughness: 0.46, metalness: 0.14 });

  mountSurfaceDecal('tank_back_plate', tankBodyMesh, matBackPlate, [L.rTank * 0.86, L.bodyH * 0.22], {
    face: '-z',
    offsetUV: [0, L.hasWallBracket ? L.bodyH * 0.15 : 0.02 * S],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // 6. Valve neck hex nut & manifold block
  const hexPts = [];
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    hexPts.push([Math.cos(a) * L.rNeck * 1.12, Math.sin(a) * L.rNeck * 1.12]);
  }
  const hexNutGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hexPts, 0.032 * S, 0.005 * S, {
    axis: 'y', cornerRadius: 0.004 * S, bevelSegments: 1
  }));
  const hexNutMesh = markNamedPart(makeMesh('valve_hex_nut', hexNutGeo, matBrass));
  hexNutMesh.position.set(0, L.crownY + 0.030 * S, 0);
  animGroup.add(hexNutMesh);
  hexNutGeo.dispose();

  const valveGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.valveW, L.valveH, L.valveD, 0.012 * S, 2, L.smooth));
  const valveMesh = markNamedPart(makeMesh('valve_body', valveGeo, matBrass));
  valveMesh.position.set(0, L.valveCenterY, 0);
  animGroup.add(valveMesh);
  valveGeo.dispose();

  // Status beacon LED on top of valve manifold
  const ledGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.013 * S, 0)));
  const ledMesh = markNamedPart(makeMesh('valve_status_led', ledGeo, matStatusLed, false));
  ledMesh.position.set(0, L.valveTopY + 0.006 * S, L.valveD * 0.22);
  animGroup.add(ledMesh);
  ledGeo.dispose();

  // 7. Fixed lower carry handle (-Z sweep)
  const carryPts = [
    [-0.010 * S, -0.014 * S],
    [-0.148 * S, -0.032 * S],
    [-0.156 * S, -0.012 * S],
    [-0.024 * S, 0.014 * S]
  ];
  const carryGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(carryPts, 0.034 * S, 0.005 * S, {
    axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 1
  }));
  const carryMesh = markNamedPart(makeMesh('carry_handle', carryGeo, matIron));
  carryMesh.position.set(0, L.valveCenterY - 0.006 * S, -L.valveD * 0.34);
  animGroup.add(carryMesh);
  carryGeo.dispose();

  const carryGripGeo = makeRoundedBox(0.044 * S, 0.028 * S, 0.095 * S, 0.009 * S, 2, 2.4);
  const carryGrip = makeMesh('carry_grip', carryGripGeo, matRubber);
  carryGrip.position.set(0, L.valveCenterY - 0.025 * S, -L.valveD * 0.34 - 0.098 * S);
  carryGrip.rotation.x = -0.14;
  animGroup.add(carryGrip);
  carryGripGeo.dispose();

  // 8. Articulated upper squeeze lever (hinge_mechanism)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.valveTopY - 0.008 * S, L.valveD * 0.10], {
    role: 'trigger_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-24, 0] },
    defaultOpenRatio: squeezeAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_squeeze_offset', {
    rot: [-squeezeAmount * 0.36, 0, 0]
  });

  const hingePinGeo = new THREE.CylinderGeometry(0.009 * S, 0.009 * S, L.valveW + 0.018 * S, 8);
  hingePinGeo.rotateZ(Math.PI * 0.5);
  const hingePin = makeMesh('lever_hinge_pin', hingePinGeo, matSteel);
  animGroup.add(hingePin);
  hingePin.position.set(0, L.valveTopY - 0.008 * S, L.valveD * 0.10);
  hingePinGeo.dispose();

  const leverPts = [
    [0.016 * S, -0.006 * S],
    [-0.020 * S, 0.020 * S],
    [-0.168 * S, 0.068 * S],
    [-0.178 * S, 0.046 * S],
    [-0.032 * S, 0.002 * S],
    [0.010 * S, -0.016 * S]
  ];
  const leverGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(leverPts, 0.038 * S, 0.005 * S, {
    axis: 'x', cornerRadius: 0.007 * S, bevelSegments: 1
  }));
  const leverMesh = markNamedPart(makeMesh('squeeze_lever', leverGeo, matSteel));
  leverOffset.add(leverMesh);
  leverGeo.dispose();

  const leverPadGeo = makeRoundedBox(0.046 * S, 0.022 * S, 0.088 * S, 0.008 * S, 2, 2.3);
  const leverPad = makeMesh('lever_grip_pad', leverPadGeo, matRubber);
  leverPad.position.set(0, 0.048 * S, -0.125 * S);
  leverPad.rotation.x = 0.28;
  leverOffset.add(leverPad);
  leverPadGeo.dispose();

  // 9. Safety pull pin & ring (+X cheek)
  const pinPullX = squeezeAmount * 0.024 * S;
  const pinShaftGeo = new THREE.CylinderGeometry(0.005 * S, 0.005 * S, L.valveW + 0.038 * S, 8);
  pinShaftGeo.rotateZ(Math.PI * 0.5);
  const pinShaft = makeMesh('safety_pin_shaft', pinShaftGeo, matSteel);
  pinShaft.position.set(0.010 * S + pinPullX, L.valveCenterY + 0.014 * S, -L.valveD * 0.16);
  animGroup.add(pinShaft);
  pinShaftGeo.dispose();

  const pinRingGeo = new THREE.TorusGeometry(L.rPinRing, 0.0055 * S, 8, 16);
  const pinRing = markNamedPart(makeMesh('safety_pin_ring', pinRingGeo, matBrass));
  pinRing.position.set(L.valveW * 0.5 + 0.024 * S + L.rPinRing + pinPullX, L.valveCenterY + 0.014 * S, -L.valveD * 0.16);
  pinRing.rotation.y = 0.25;
  animGroup.add(pinRing);
  pinRingGeo.dispose();

  const sealTagGeo = makeRoundedBox(0.010 * S, 0.036 * S, 0.022 * S, 0.003 * S, 1, 2.6);
  const sealTag = makeMesh('safety_seal_tag', sealTagGeo, matGlowBand);
  sealTag.position.set(L.valveW * 0.5 + 0.016 * S + pinPullX, L.valveCenterY - 0.010 * S, -L.valveD * 0.16);
  animGroup.add(sealTag);
  sealTagGeo.dispose();

  // 10. Front pressure gauge (+Z)
  const gaugeZ = L.valveD * 0.5 + 0.016 * S;
  const gaugeBezelGeo = makeLatheProfile([
    [0, -0.024 * S],
    [L.rGauge * 0.52, -0.024 * S],
    [L.rGauge * 0.52, -0.006 * S],
    [L.rGauge, -0.004 * S],
    [L.rGauge * 1.04, 0.006 * S],
    [L.rGauge * 0.96, 0.016 * S],
    [0, 0.016 * S]
  ], lodSeg(18, 12));
  gaugeBezelGeo.rotateX(Math.PI * 0.5);
  const gaugeBezel = markNamedPart(makeMesh('gauge_bezel', gaugeBezelGeo, matSteel));
  gaugeBezel.position.set(0, L.valveCenterY + 0.002 * S, gaugeZ);
  animGroup.add(gaugeBezel);
  gaugeBezelGeo.dispose();

  const matGaugeDial = makeCanvasDecal('mat_gauge_dial', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.45;
    ctx2d.fillStyle = '#F7F9FC';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.lineWidth = 18;
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.78, Math.PI * 0.78, Math.PI * 1.25);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#3B8C5A';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.78, Math.PI * 1.25, Math.PI * 1.75);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.78, Math.PI * 1.75, Math.PI * 2.22);
    ctx2d.stroke();
    ctx2d.fillStyle = '#2B3038';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('PSI', cx, cy + rad * 0.46, w * 0.55);
    ctx2d.strokeStyle = '#1E2228';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx + rad * 0.12, cy - rad * 0.64);
    ctx2d.stroke();
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 14, 0, Math.PI * 2);
    ctx2d.fill();
  }, {
    size: 256,
    clipCircle: true,
    roughness: 0.32,
    metalness: 0.05,
    dayEmissive: '#000000',
    dayEmissiveIntensity: 0.0,
    nightEmissive: '#D8FFF0',
    nightEmissiveIntensity: 0.55
  });

  const gaugeDialDiam = L.rGauge * 1.74;
  mountSurfaceDecal('gauge_dial_decal', gaugeBezel, matGaugeDial, [gaugeDialDiam, gaugeDialDiam], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0035 * S,
    parent: animGroup
  });

  const gaugeGlassGeo = makeLatheProfile([
    [0, 0.019 * S],
    [L.rGauge * 0.90, 0.019 * S],
    [L.rGauge * 0.72, 0.025 * S],
    [0, 0.027 * S]
  ], lodSeg(16, 10));
  gaugeGlassGeo.rotateX(Math.PI * 0.5);
  const gaugeGlass = makeMesh('gauge_glass', gaugeGlassGeo, matGlass, false);
  gaugeGlass.position.set(0, L.valveCenterY + 0.002 * S, gaugeZ);
  animGroup.add(gaugeGlass);
  gaugeGlassGeo.dispose();

  // 11. Side hose coupling, swept flexible hose, retention clip & discharge horn (+X flank)
  const hoseBossX = L.valveW * 0.5 + 0.018 * S;
  const hoseBossGeo = makeLatheProfile([
    [0, -0.016 * S],
    [0.024 * S, -0.016 * S],
    [0.026 * S, 0.010 * S],
    [0.020 * S, 0.022 * S],
    [0, 0.022 * S]
  ], lodSeg(12, 8));
  hoseBossGeo.rotateZ(-Math.PI * 0.5);
  const hoseBoss = makeMesh('valve_hose_boss', hoseBossGeo, matBrass);
  hoseBoss.position.set(hoseBossX, L.valveCenterY - 0.004 * S, 0.006 * S);
  animGroup.add(hoseBoss);
  hoseBossGeo.dispose();

  const hoseStartX = hoseBossX + 0.012 * S;
  const hoseOutX = L.rTank + 0.044 * S;
  const hosePoints = [
    [hoseStartX, L.valveCenterY - 0.004 * S, 0.006 * S],
    [hoseOutX * 0.72, L.valveCenterY - 0.012 * S, 0.026 * S],
    [hoseOutX, L.shoulderY - 0.010 * S, 0.044 * S],
    [hoseOutX + 0.006 * S, L.beltY + 0.06 * S, 0.036 * S],
    [hoseOutX - 0.004 * S, L.beltY, 0.028 * S],
    [hoseOutX - 0.010 * S, L.beltY - 0.082 * S, 0.052 * S]
  ];
  const hoseGeo = makeTaperedTube(hosePoints, [L.rHose * 1.12, L.rHose, L.rHose, L.rHose, L.rHose, L.rHose * 1.05], lodSeg(22, 14), lodSeg(12, 8), {
    profile: 'round',
    capEnds: true
  });
  const hoseMesh = markNamedPart(makeMesh('discharge_hose', hoseGeo, matRubber));
  animGroup.add(hoseMesh);
  hoseGeo.dispose();

  const couplingGeo = new THREE.CylinderGeometry(L.rHose * 1.32, L.rHose * 1.32, 0.028 * S, 10);
  couplingGeo.rotateZ(Math.PI * 0.5);
  const couplingMesh = makeMesh('hose_coupling', couplingGeo, matBrass);
  couplingMesh.position.set(hoseStartX + 0.008 * S, L.valveCenterY - 0.004 * S, 0.008 * S);
  animGroup.add(couplingMesh);
  couplingGeo.dispose();

  // Hose clip bridging tank_belt_band to discharge_hose
  const clipBridgeW = (hoseOutX - L.rTank) + 0.032 * S;
  const clipGeo = bakeConvexEdgeHighlight(makeRoundedBox(clipBridgeW, 0.036 * S, 0.048 * S, 0.008 * S, 2, 2.4));
  const hoseClip = markNamedPart(makeMesh('hose_clip', clipGeo, matIron));
  hoseClip.position.set(L.rTank + clipBridgeW * 0.5 - 0.012 * S, L.beltY, 0.028 * S);
  animGroup.add(hoseClip);
  clipGeo.dispose();

  // Flared CO2 / foam discharge horn at hose end
  const hornBase = hosePoints[hosePoints.length - 1];
  const hornLen = 0.145 * S;
  const rHornTip = 0.044 * S;
  const hornGeo = makeLatheProfile([
    [0, 0],
    [L.rHose * 1.32, 0],
    [L.rHose * 1.38, -0.024 * S],
    [rHornTip * 0.68, -hornLen * 0.48],
    [rHornTip, -hornLen],
    [rHornTip * 0.84, -hornLen],
    [rHornTip * 0.52, -hornLen * 0.42],
    [0, -hornLen * 0.32]
  ], lodSeg(18, 12));
  const hornMesh = markNamedPart(makeMesh('discharge_horn', hornGeo, matIron));
  hornMesh.position.set(hornBase[0], hornBase[1] + 0.012 * S, hornBase[2]);
  hornMesh.rotation.x = 0.28;
  hornMesh.rotation.z = -0.10;
  animGroup.add(hornMesh);
  hornGeo.dispose();

  const hornRingGeo = new THREE.TorusGeometry(rHornTip * 0.96, 0.0065 * S, 8, 18);
  hornRingGeo.rotateX(Math.PI * 0.5);
  const hornRing = makeMesh('horn_lip_ring', hornRingGeo, matBrass);
  hornRing.position.set(0, -hornLen + 0.004 * S, 0);
  hornMesh.add(hornRing);
  hornRingGeo.dispose();

  // 12. Optional wall-mount steel cradle & retention strap (structure knob)
  if (L.hasWallBracket) {
    const spineZ = -(L.rTank + 0.024 * S);
    const spineH = L.bodyH * 0.72;
    const spineY = L.bootH * 0.35 + spineH * 0.5;
    const spineGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, spineH, 0.026 * S, 0.007 * S, 2, L.smooth));
    const spineMesh = markNamedPart(makeMesh('bracket_spine', spineGeo, matIron));
    spineMesh.position.set(0, spineY, spineZ);
    animGroup.add(spineMesh);
    spineGeo.dispose();

    // Lower cradle foot lip tucked cleanly into base boot rear
    const cradleLipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.112 * S, 0.024 * S, 0.072 * S, 0.006 * S, 1, 2.8));
    const cradleLip = makeMesh('bracket_foot_lip', cradleLipGeo, matIron);
    cradleLip.position.set(0, 0.016 * S, spineZ + 0.032 * S);
    animGroup.add(cradleLip);
    cradleLipGeo.dispose();

    // Twin mounting hex bolts on rear spine
    const boltGeo = new THREE.CylinderGeometry(0.012 * S, 0.012 * S, 0.018 * S, 6);
    boltGeo.rotateX(Math.PI * 0.5);
    for (const [bIdx, by] of [[1, spineY + spineH * 0.38], [2, spineY - spineH * 0.36]]) {
      const bolt = makeMesh(`bracket_bolt_${bIdx}`, boltGeo, matSteel);
      bolt.position.set(0, by, spineZ - 0.012 * S);
      animGroup.add(bolt);
    }
    boltGeo.dispose();

    // Wrap-around quick-release steel strap hugging mid-upper tank
    const strapY = L.tankBotY + L.bodyH * 0.58;
    const rStrap = L.rTank + 0.010 * S;
    const strapPts = [];
    const strapSegs = 18;
    for (let i = 0; i <= strapSegs; i++) {
      const a = -Math.PI * 0.92 + (i / strapSegs) * (Math.PI * 1.46);
      strapPts.push([Math.sin(a) * rStrap, strapY, Math.cos(a) * rStrap]);
    }
    const strapGeo = makeTaperedTube(strapPts, 0.012 * S, lodSeg(20, 12), 6, {
      profile: 'strap',
      aspect: 1.9,
      normalHint: [0, 1, 0],
      capEnds: true
    });
    const strapMesh = markNamedPart(makeMesh('bracket_retention_strap', strapGeo, matSteel));
    animGroup.add(strapMesh);
    strapGeo.dispose();

    // Side toggle clasp on -X flank
    const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.052 * S, 0.044 * S, 0.006 * S, 2, 2.5));
    const claspMesh = makeMesh('bracket_clasp', claspGeo, matBrass);
    claspMesh.position.set(-(L.rTank + 0.014 * S), strapY, 0.012 * S);
    animGroup.add(claspMesh);
    claspGeo.dispose();
  }

  // Sockets & Analytical Collider
  addSocket('nozzle_muzzle', hornMesh, [0, -hornLen - 0.008 * S, 0], [Math.PI * 0.5, 0, 0], {
    accepts: ['vfx_muzzle', 'pipe_port']
  });
  addSocket('top_stack', animGroup, [0, L.valveTopY + 0.075 * S, -0.055 * S], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });
  addSocket('wall_mount', animGroup, [0, L.tankBotY + L.bodyH * 0.50, -(L.rTank + (L.hasWallBracket ? 0.038 * S : 0.006 * S))], [0, Math.PI, 0], {
    accepts: ['prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_extinguisher_tank',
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