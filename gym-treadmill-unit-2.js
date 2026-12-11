// Asset: gym_treadmill_unit | Pack: gym_fitness | OpenPoly3D V1.0 Recipe
// Commercial motorized folding treadmill with articulated deck, telescoping hydraulic strut, sliding tray, and 512px telemetry UI.
// Rig: hinge_mechanism | Pivot: bottom-center | Align: bottom-only

export const meta = {
  id: 'gym_treadmill_unit',
  name: 'Gym Treadmill Unit',
  pack: 'gym_fitness',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.15,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['fitness_cardio', 'folding_deck', 'openable_drawer', 'telemetry_display', 'customizable_colorway'],
  sceneTags: ['gym', 'fitness', 'treadmill', 'cardio', 'equipment', 'workout', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Console media ledge center for tablets, phones, or workout timers',
    cup_slot: 'Right console cup holder recess for sports bottles or towels',
    interior_socket: 'Inside sliding under-console accessory tray for small gym items',
    top_stack: 'Running belt center surface for character placement or floor props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'carbon_volt',
      options: ['carbon_volt', 'titanium_crimson', 'arctic_cobalt']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    deckLength: {
      type: 'number',
      group: 'proportion',
      default: 1.46,
      min: 1.28,
      max: 1.66,
      step: 0.06
    },
    hasTabletRack: {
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
      min: 0.85,
      max: 1.15,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Carbon Volt Pro Treadmill',
      values: { colorway: 'carbon_volt', accentColor: '', deckLength: 1.46, hasTabletRack: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Folded Compact Home Unit',
      values: { colorway: 'arctic_cobalt', accentColor: '', deckLength: 1.28, hasTabletRack: false, openAmount: 0.75, nightMode: false, scale: 0.88 }
    },
    grand_max: {
      label: 'Grand Crimson Commercial Deck',
      values: { colorway: 'titanium_crimson', accentColor: '', deckLength: 1.66, hasTabletRack: true, openAmount: 0.0, nightMode: false, scale: 1.12 }
    },
    night_or_state: {
      label: 'Night Studio Neon Cardio',
      values: { colorway: 'carbon_volt', accentColor: '#00E5FF', deckLength: 1.52, hasTabletRack: true, openAmount: 0.25, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Stripped Sprint Trainer',
      values: { colorway: 'titanium_crimson', accentColor: '#FF9E2C', deckLength: 1.40, hasTabletRack: false, openAmount: 0.5, nightMode: false, scale: 1.04 }
    }
  },
  relatedAssets: [
    'gym_dumbbell_rack',
    'gym_adjustable_bench',
    'gym_stationary_bike',
    'gym_rowing_machine'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeStrutBetween, buildTelescopingPiston,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['carbon_volt', 'titanium_crimson', 'arctic_cobalt'], 'carbon_volt');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const deckLength = clamp(options.deckLength, 1.28, 1.66, 1.46);
  const hasTabletRack = options.hasTabletRack !== undefined ? Boolean(options.hasTabletRack) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({
    colorway, accentColor, deckLength, hasTabletRack, openAmount, nightMode, scale: S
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
    carbon_volt:      { chassis: '#343A44', cowl: '#242932', metal: '#B8C4D0', rubber: '#1F232A', belt: '#282D36', trim: '#C6E63A', glow: '#00E5FF', bottle: '#2F6FD6' },
    titanium_crimson: { chassis: '#59616E', cowl: '#2D323C', metal: '#CFD8E2', rubber: '#22262E', belt: '#2A2E36', trim: '#D93B4B', glow: '#FF9E2C', bottle: '#D93B4B' },
    arctic_cobalt:    { chassis: '#DCE4EE', cowl: '#424C5C', metal: '#B4C0CE', rubber: '#262B34', belt: '#303640', trim: '#2F6FD6', glow: '#00E5FF', bottle: '#3B8C5A' }
  };
  const pal = PALETTES[colorway] || PALETTES.carbon_volt;
  const glowHex = resolveHex(accentColor, pal.glow);

  const deckLen = deckLength * S;
  const deckW = 0.72 * S;
  const deckThick = 0.088 * S;
  const beltW = deckW - 0.17 * S;
  const footH = 0.036 * S;
  const baseRailH = 0.056 * S;
  const baseRailW = 0.058 * S;
  const baseHalfX = deckW * 0.5 + 0.068 * S;
  const hoodLen = 0.36 * S;
  const hoodH = 0.195 * S;
  const hoodZ = -deckLen * 0.5 - hoodLen * 0.22;
  const deckHingeZ = hoodZ + hoodLen * 0.44;
  const deckY = footH + 0.088 * S;
  const mastTopY = 1.18 * S;
  const mastTopZ = hoodZ + 0.08 * S;
  const consoleW = deckW + 0.12 * S;
  const consoleH = 0.34 * S;
  const consoleD = 0.24 * S;
  const consoleY = mastTopY + 0.06 * S;
  const consoleZ = mastTopZ + 0.02 * S;
  const trayW = 0.34 * S;
  const trayH = 0.062 * S;
  const trayD = 0.16 * S;
  const trayStroke = 0.13 * S;
  const rRoller = 0.032 * S;
  const rWheel = 0.038 * S;
  const rGrip = 0.024 * S;
  const rBottle = 0.036 * S;
  const rBolt = 0.009 * S;

  const L = strictLayout({
    S, deckLen, deckW, deckThick, beltW, footH, baseRailH, baseRailW, baseHalfX,
    hoodLen, hoodH, hoodZ, deckHingeZ, deckY, mastTopY, mastTopZ,
    consoleW, consoleH, consoleD, consoleY, consoleZ,
    trayW, trayH, trayD, trayStroke, rRoller, rWheel, rGrip, rBottle, rBolt,
    smooth: roleProfile.smoothness || 2.55
  });

  const matChassis = makeMat('mat_treadmill_chassis', 'primary_surface', {
    color: pal.chassis, roughness: 0.44, metalness: 0.16, hdrMetalness: 0.36, microKind: 'panel_lines'
  });
  const matCowl = makeMat('mat_treadmill_cowl', 'primary_surface', {
    color: pal.cowl, roughness: 0.52, metalness: 0.10, hdrMetalness: 0.24
  });
  const matMetal = makeMat('mat_treadmill_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, microKind: 'metal'
  });
  const matRubber = makeMat('mat_treadmill_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matBelt = makeMat('mat_treadmill_belt', 'secondary_trim', {
    color: pal.belt, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matTrim = makeMat('mat_treadmill_trim', 'cloth_accent', {
    color: pal.trim, roughness: 0.38, metalness: 0.12
  });
  const matSafetyRed = makeMat('mat_treadmill_safety', 'cloth_accent', {
    color: '#D9343B', roughness: 0.36, metalness: 0.08
  });
  const matBottle = makeMat('mat_treadmill_bottle', 'glass_clear', {
    color: pal.bottle, roughness: 0.16, metalness: 0.08, transparent: true, opacity: 0.72, depthWrite: false
  });
  const matGlass = makeMat('mat_treadmill_glass', 'glass_clear', {
    color: '#A6D8F0', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.26, depthWrite: false
  });
  const matGlow = makeMat('mat_treadmill_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  const matScreenDecal = makeCanvasDecal('mat_treadmill_screen', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0D131C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#24344A';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);

    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 58px sans-serif';
    ctx2d.fillText('12.4', 28, 86, 150);
    ctx2d.fillStyle = '#8FA6BF';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('KM/H PACE', 30, 114, 150);

    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.fillText('4.5%', 210, 78, 120);
    ctx2d.fillStyle = '#8FA6BF';
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.fillText('INCLINE', 212, 106, 120);

    ctx2d.fillStyle = '#FF4D6D';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.fillText('142', 360, 78, 120);
    ctx2d.fillStyle = '#8FA6BF';
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.fillText('BPM HEART', 360, 106, 120);

    const bars = [0.32, 0.48, 0.62, 0.78, 0.90, 0.84, 0.72, 0.95, 0.88, 0.64, 0.52, 0.40];
    for (let i = 0; i < bars.length; i++) {
      const bx = 30 + i * 38;
      const bh = Math.round(bars[i] * 86);
      ctx2d.fillStyle = i >= 6 && i <= 8 ? '#FF9E2C' : '#00E5FF';
      ctx2d.fillRect(bx, 224 - bh, 26, bh);
    }
    ctx2d.fillStyle = '#DCE8F5';
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.fillText('TIME 28:40   |   DIST 5.82 KM   |   KCAL 412', 30, 244, w - 60);
  }, {
    width: 512, height: 256, roughness: 0.22, metalness: 0.05, transparent: false,
    dayEmissive: '#3C7A99', dayEmissiveIntensity: 0.35,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.95
  });

  const matBeltDecal = makeCanvasDecal('mat_treadmill_belt_chevrons', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = 'rgba(210, 220, 232, 0.42)';
    ctx2d.lineWidth = 8;
    for (let i = 0; i < 6; i++) {
      const cy = 54 + i * 82;
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.26, cy + 18);
      ctx2d.lineTo(w * 0.50, cy - 12);
      ctx2d.lineTo(w * 0.74, cy + 18);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = 'rgba(255, 196, 48, 0.55)';
    ctx2d.fillRect(10, 14, 10, h - 28);
    ctx2d.fillRect(w - 20, 14, 10, h - 28);
  }, { width: 256, height: 512, roughness: 0.86, metalness: 0.02 });

  const matRearPlateDecal = makeCanvasDecal('mat_treadmill_rear_spec', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1C222B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#9BA8B8';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#E6EEF8';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('PRO-RUN X4000', 20, 42, w - 40);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.fillText('240V AC  |  3.5 HP BRUSHLESS', 20, 74, w - 40);
    ctx2d.fillStyle = '#9BA8B8';
    ctx2d.font = '14px sans-serif';
    ctx2d.fillText('DISCONNECT POWER BEFORE SERVICE', 20, 104, w - 40);
  }, { width: 256, height: 128, roughness: 0.42, metalness: 0.18, transparent: false });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.carbon_volt;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_treadmill_chassis) matByName.mat_treadmill_chassis.color.set(p.chassis);
    if (matByName.mat_treadmill_cowl) matByName.mat_treadmill_cowl.color.set(p.cowl);
    if (matByName.mat_treadmill_metal) matByName.mat_treadmill_metal.color.set(p.metal);
    if (matByName.mat_treadmill_rubber) matByName.mat_treadmill_rubber.color.set(p.rubber);
    if (matByName.mat_treadmill_belt) matByName.mat_treadmill_belt.color.set(p.belt);
    if (matByName.mat_treadmill_trim) matByName.mat_treadmill_trim.color.set(p.trim);
    if (matByName.mat_treadmill_bottle) matByName.mat_treadmill_bottle.color.set(p.bottle);
    if (matByName.mat_treadmill_glow) {
      matByName.mat_treadmill_glow.color.set(g);
      setDayEmissive(matByName.mat_treadmill_glow, g, 0.30);
      setNightEmissive(matByName.mat_treadmill_glow, g, 1.55);
    }
    if (matByName.mat_treadmill_screen) {
      setDayEmissive(matByName.mat_treadmill_screen, '#3C7A99', 0.35);
      setNightEmissive(matByName.mat_treadmill_screen, g, 0.95);
    }
  });

  // ---- 1. Stationary Base Frame, Stabilizer Feet & Motor Hood ----
  const baseLen = L.hoodLen + L.deckLen * 0.56;
  const baseCenterZ = L.hoodZ - L.hoodLen * 0.44 + baseLen * 0.5;
  const baseRailY = L.footH + L.baseRailH * 0.5;

  const baseRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseRailW, L.baseRailH, baseLen, 0.014 * S, 2, L.smooth));
  const footGeo = makeLatheProfile([
    [0, 0], [0.044 * S, 0], [0.046 * S, 0.014 * S], [0.032 * S, L.footH], [0, L.footH]
  ], 10);
  const wheelGeo = makeLatheProfile([
    [0, -0.016 * S], [L.rWheel * 0.85, -0.016 * S], [L.rWheel, -0.010 * S],
    [L.rWheel, 0.010 * S], [L.rWheel * 0.85, 0.016 * S], [0, 0.016 * S]
  ], 12);

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const rail = markNamedPart(makeMesh(`base_rail_${tag}`, baseRailGeo, matChassis));
    rail.position.set(sgn * L.baseHalfX, baseRailY, baseCenterZ);
    animGroup.add(rail);

    for (const [fTag, fz] of [['front', L.hoodZ - L.hoodLen * 0.34], ['mid', baseCenterZ + baseLen * 0.42]]) {
      const foot = makeMesh(`base_foot_${tag}_${fTag}`, footGeo, matRubber);
      foot.position.set(sgn * L.baseHalfX, 0, fz);
      animGroup.add(foot);
    }

    const wheel = makeMesh(`transport_wheel_${tag}`, wheelGeo, matRubber);
    wheel.rotation.z = Math.PI * 0.5;
    wheel.position.set(sgn * (L.baseHalfX - 0.042 * S), L.rWheel + 0.006 * S, L.hoodZ - L.hoodLen * 0.42);
    animGroup.add(wheel);
  }
  baseRailGeo.dispose(); footGeo.dispose(); wheelGeo.dispose();

  const crossSpan = L.baseHalfX * 2 - L.baseRailW * 0.6;
  const frontCross = markNamedPart(makeMesh('base_cross_front', bakeConvexEdgeHighlight(makeRoundedBox(crossSpan, L.baseRailH * 0.9, 0.078 * S, 0.012 * S, 2, L.smooth)), matCowl));
  frontCross.position.set(0, baseRailY, L.hoodZ);
  const midCross = makeMesh('base_cross_mid', bakeConvexEdgeHighlight(makeRoundedBox(crossSpan, L.baseRailH * 0.85, 0.068 * S, 0.012 * S, 2, L.smooth)), matCowl);
  midCross.position.set(0, baseRailY, L.deckHingeZ + 0.34 * S);
  animGroup.add(frontCross, midCross);

  const hoodProfile = [
    [-L.hoodLen * 0.50, 0],
    [L.hoodLen * 0.50, 0],
    [L.hoodLen * 0.46, L.hoodH * 0.68],
    [L.hoodLen * 0.14, L.hoodH],
    [-L.hoodLen * 0.34, L.hoodH * 0.94],
    [-L.hoodLen * 0.50, L.hoodH * 0.48]
  ];
  const hoodGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hoodProfile, L.deckW + 0.04 * S, 0.016 * S, {
    axis: 'x', cornerRadius: 0.022 * S, bevelSegments: 2
  }));
  const motorHood = markNamedPart(makeMesh('motor_hood', hoodGeo, matCowl));
  motorHood.position.set(0, L.footH + 0.026 * S, L.hoodZ);
  animGroup.add(motorHood);
  hoodGeo.dispose();

  const hoodAccent = makeMesh('motor_hood_accent', bakeConvexEdgeHighlight(makeRoundedBox(L.deckW * 0.76, 0.018 * S, 0.065 * S, 0.006 * S, 2, L.smooth)), matTrim);
  hoodAccent.position.set(0, L.footH + 0.026 * S + L.hoodH + 0.004 * S, L.hoodZ + 0.02 * S);
  animGroup.add(hoodAccent);

  const rearService = markNamedPart(makeMesh('motor_rear_service_panel', makeRecessedPanel(L.deckW * 0.72, L.hoodH * 0.58, 0.032 * S, 0.024 * S, 0.016 * S, 0.006 * S, { upAxis: '-z' }), matChassis));
  rearService.position.set(0, L.footH + 0.026 * S + L.hoodH * 0.48, L.hoodZ - L.hoodLen * 0.50 - 0.012 * S);
  animGroup.add(rearService);

  const louverGeo = makeRoundedBox(L.deckW * 0.28, 0.010 * S, 0.014 * S, 0.003 * S, 1, 2.4);
  for (let i = 0; i < 4; i++) {
    const lv = makeMesh(`motor_louver_${i + 1}`, louverGeo, matRubber);
    lv.position.set(-L.deckW * 0.16, L.footH + 0.068 * S + i * 0.022 * S, L.hoodZ - L.hoodLen * 0.50 - 0.022 * S);
    animGroup.add(lv);
  }
  louverGeo.dispose();

  const powerBox = makeMesh('rear_power_module', makeRoundedBox(0.088 * S, 0.056 * S, 0.024 * S, 0.006 * S, 1, 2.5), matRubber);
  powerBox.position.set(L.deckW * 0.22, L.footH + 0.095 * S, L.hoodZ - L.hoodLen * 0.50 - 0.024 * S);
  const powerLed = makeMesh('rear_power_led', makeRoundedBox(0.016 * S, 0.024 * S, 0.010 * S, 0.003 * S, 1, 2.2), matGlow, false);
  powerLed.position.set(L.deckW * 0.24, L.footH + 0.095 * S, L.hoodZ - L.hoodLen * 0.50 - 0.034 * S);
  animGroup.add(powerBox, powerLed);

  mountSurfaceDecal('motor_rear_spec_plate', rearService, matRearPlateDecal, [0.18 * S, 0.072 * S], {
    face: '-z', offsetUV: [0.02 * S, 0], surfaceOffset: 0.005 * S, parent: animGroup
  });

  // ---- 2. Articulated Folding Running Deck & Hydraulic Strut ----
  const deckPivot = markNamedPart(mountPivotAtLocal('deck_pivot', animGroup, [0, L.deckY, L.deckHingeZ], {
    role: 'deck_fold_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-70, 0] },
    defaultOpenRatio: openAmount
  }));
  const deckOffset = makeOffsetGroup(deckPivot, 'deck_fold_offset', { rot: [-openAmount * 1.12, 0, 0] });

  const deckChassis = markNamedPart(makeMesh('deck_chassis', bakeConvexEdgeHighlight(makeRoundedBox(L.deckW, L.deckThick, L.deckLen, 0.016 * S, 2, L.smooth)), matChassis));
  deckChassis.position.set(0, 0, L.deckLen * 0.5);
  deckOffset.add(deckChassis);

  const runningBelt = markNamedPart(makeMesh('running_belt', makeRoundedBox(L.beltW, 0.018 * S, L.deckLen - 0.055 * S, 0.006 * S, 2, 2.4), matBelt));
  runningBelt.position.set(0, L.deckThick * 0.5 + 0.006 * S, L.deckLen * 0.5 - 0.006 * S);
  deckOffset.add(runningBelt);

  mountSurfaceDecal('running_belt_chevrons', runningBelt, matBeltDecal, [L.beltW * 0.88, (L.deckLen - 0.14 * S) * 0.88], {
    face: '+y', surfaceOffset: 0.0045 * S, parent: deckOffset
  });

  const footrailW = (L.deckW - L.beltW) * 0.5 - 0.008 * S;
  const footrailGeo = bakeConvexEdgeHighlight(makeRoundedBox(footrailW, 0.024 * S, L.deckLen - 0.04 * S, 0.008 * S, 2, L.smooth));
  const stripeGeo = makeRoundedBox(0.014 * S, 0.022 * S, L.deckLen * 0.82, 0.004 * S, 1, 2.4);
  const paceLedGeo = makeRoundedBox(0.010 * S, 0.012 * S, L.deckLen * 0.44, 0.003 * S, 1, 2.2);
  const shockGeo = makeLatheProfile([
    [0, 0], [0.026 * S, 0], [0.032 * S, 0.022 * S], [0.026 * S, 0.044 * S], [0, 0.044 * S]
  ], 10);
  const rearFootGeo = makeLatheProfile([
    [0, 0], [0.038 * S, 0], [0.034 * S, L.deckY - L.deckThick * 0.5 + 0.008 * S], [0, L.deckY - L.deckThick * 0.5 + 0.008 * S]
  ], 10);

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const fx = sgn * (L.deckW * 0.5 - footrailW * 0.5 - 0.004 * S);
    const rail = makeMesh(`deck_footrail_${tag}`, footrailGeo, matRubber);
    rail.position.set(fx, L.deckThick * 0.5 + 0.009 * S, L.deckLen * 0.5);
    deckOffset.add(rail);

    const stripe = makeMesh(`deck_side_stripe_${tag}`, stripeGeo, matTrim);
    stripe.position.set(sgn * (L.deckW * 0.5 + 0.004 * S), 0.004 * S, L.deckLen * 0.5);
    deckOffset.add(stripe);

    const paceLed = makeMesh(`deck_pace_led_${tag}`, paceLedGeo, matGlow, false);
    paceLed.position.set(sgn * (L.deckW * 0.5 + 0.009 * S), -0.014 * S, L.deckLen * 0.52);
    deckOffset.add(paceLed);

    for (const [si, sz] of [[1, L.deckLen * 0.30], [2, L.deckLen * 0.66]]) {
      const shock = makeMesh(`deck_shock_${tag}_${si}`, shockGeo, matTrim);
      shock.position.set(sgn * (L.deckW * 0.5 - 0.065 * S), -L.deckThick * 0.5 - 0.038 * S, sz);
      deckOffset.add(shock);
    }

    const rearFoot = makeMesh(`deck_rear_foot_${tag}`, rearFootGeo, matRubber);
    rearFoot.position.set(sgn * (L.deckW * 0.5 - 0.062 * S), -L.deckY, L.deckLen - 0.095 * S);
    deckOffset.add(rearFoot);

    const endCap = makeMesh(`deck_endcap_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(footrailW + 0.012 * S, L.deckThick + 0.016 * S, 0.072 * S, 0.012 * S, 2, L.smooth)), matCowl);
    endCap.position.set(fx, 0.004 * S, L.deckLen - 0.018 * S);
    deckOffset.add(endCap);
  }
  footrailGeo.dispose(); stripeGeo.dispose(); paceLedGeo.dispose(); shockGeo.dispose(); rearFootGeo.dispose();

  const rollerPivot = markNamedPart(mountPivotAtLocal('roller_rear_pivot', deckOffset, [0, 0.004 * S, L.deckLen - 0.018 * S], {
    role: 'belt_roller',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-360, 360] }
  }));
  const rollerGeo = makeLatheProfile([
    [0, -L.beltW * 0.5], [L.rRoller, -L.beltW * 0.5], [L.rRoller, L.beltW * 0.5], [0, L.beltW * 0.5]
  ], 14);
  const rollerMesh = makeMesh('deck_rear_roller', rollerGeo, matMetal);
  rollerMesh.rotation.z = Math.PI * 0.5;
  rollerPivot.add(rollerMesh);
  rollerGeo.dispose();

  buildTelescopingPiston(
    'deck_hydraulic_strut',
    animGroup,
    [0, baseRailY + L.baseRailH * 0.4, L.deckHingeZ + 0.34 * S],
    deckOffset,
    [0, -L.deckThick * 0.5 + 0.008 * S, 0.54 * S],
    [0.022 * S, 0.013 * S],
    { cylinder: matCowl, rod: matMetal },
    { embed: 0.016 * S, maxExtensionMeters: 0.62 * S }
  );

  // ---- 3. Upright Masts, Handrails & Quick-Speed Paddle Lever ----
  const gussetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.16 * S, 0.14 * S, 0.014 * S, 2, L.smooth));
  const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.014 * S, 6);
  const gripY = L.mastTopY - 0.17 * S;
  const gripFrontZ = L.mastTopZ + 0.44 * S;

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const mx = sgn * L.baseHalfX;

    const mastPts = [
      [mx, baseRailY + 0.01 * S, L.hoodZ - 0.04 * S],
      [mx, L.mastTopY * 0.52, L.hoodZ + 0.02 * S],
      [mx, L.mastTopY + 0.02 * S, L.mastTopZ]
    ];
    const mastGeo = makeTaperedTube(mastPts, [0.036 * S, 0.032 * S, 0.028 * S], 14, 10, {
      profile: 'rect', aspect: 1.55, normalHint: [0, 0, 1]
    });
    const mast = markNamedPart(makeMesh(`upright_mast_${tag}`, mastGeo, matChassis));
    animGroup.add(mast);
    mastGeo.dispose();

    const gusset = makeMesh(`upright_gusset_${tag}`, gussetGeo, matMetal);
    gusset.position.set(mx, baseRailY + 0.08 * S, L.hoodZ - 0.04 * S);
    animGroup.add(gusset);

    for (const [bi, bz] of [[1, -0.042 * S], [2, 0.042 * S]]) {
      const bolt = makeMesh(`upright_bolt_${tag}_${bi}`, boltGeo, matCowl);
      bolt.rotation.z = Math.PI * 0.5;
      bolt.position.set(mx + sgn * 0.044 * S, baseRailY + 0.11 * S, L.hoodZ - 0.04 * S + bz);
      animGroup.add(bolt);
    }

    const railPts = [
      [mx, L.mastTopY - 0.05 * S, L.mastTopZ + 0.01 * S],
      [mx - sgn * 0.025 * S, gripY + 0.04 * S, L.mastTopZ + 0.18 * S],
      [mx - sgn * 0.035 * S, gripY, gripFrontZ],
      [mx - sgn * 0.035 * S, gripY - 0.04 * S, gripFrontZ + 0.06 * S]
    ];
    const railGeo = makeTaperedTube(railPts, [0.022 * S, L.rGrip, L.rGrip, 0.018 * S], 14, 10);
    const handrail = markNamedPart(makeMesh(`handrail_${tag}`, railGeo, matRubber));
    animGroup.add(handrail);
    railGeo.dispose();

    const pulsePlate = makeMesh(`handrail_pulse_${tag}`, makeRoundedBox(0.032 * S, 0.016 * S, 0.14 * S, 0.006 * S, 1, 2.5), matMetal);
    pulsePlate.position.set(mx - sgn * 0.035 * S, gripY + 0.018 * S, gripFrontZ - 0.09 * S);
    animGroup.add(pulsePlate);
  }
  gussetGeo.dispose(); boltGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [-(L.baseHalfX - 0.035 * S), gripY + 0.016 * S, gripFrontZ - 0.01 * S], {
    role: 'speed_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-28, 28] }
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_offset', { rot: [0.12, 0, 0] });
  const leverStem = makeMesh('speed_lever_stem', makeRoundedBox(0.026 * S, 0.048 * S, 0.018 * S, 0.005 * S, 1, 2.4), matMetal);
  leverStem.position.set(0, 0.020 * S, 0);
  const leverCap = makeMesh('speed_lever_cap', bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.022 * S, 0.036 * S, 0.007 * S, 2, 2.4)), matTrim);
  leverCap.position.set(0, 0.048 * S, 0.004 * S);
  leverOffset.add(leverStem, leverCap);

  // ---- 4. Console Head, 512px Telemetry Screen, Cup Holders & Sliding Tray ----
  const consoleBridge = makeMesh('console_mast_bridge', bakeConvexEdgeHighlight(makeRoundedBox(L.baseHalfX * 2 + 0.02 * S, 0.062 * S, 0.095 * S, 0.014 * S, 2, L.smooth)), matMetal);
  consoleBridge.position.set(0, L.mastTopY - 0.02 * S, L.mastTopZ);
  animGroup.add(consoleBridge);

  const consoleGroup = makeOffsetGroup(animGroup, 'console_tilt_frame', {
    rot: [-0.46, 0, 0],
    pos: [0, L.consoleY, L.consoleZ]
  });

  const consoleBody = markNamedPart(makeMesh('console_housing', bakeConvexEdgeHighlight(makeRoundedBox(L.consoleW, L.consoleH, L.consoleD * 0.48, 0.024 * S, 2, L.smooth)), matCowl));
  consoleGroup.add(consoleBody);

  const screenBezel = markNamedPart(makeMesh('console_screen_bezel', makeRecessedPanel(L.consoleW * 0.58, L.consoleH * 0.68, 0.034 * S, 0.022 * S, 0.016 * S, 0.008 * S, { upAxis: '+z' }), matChassis));
  screenBezel.position.set(0, 0.022 * S, L.consoleD * 0.24 + 0.008 * S);
  consoleGroup.add(screenBezel);

  const screenBack = makeMesh('console_screen_back', makeRoundedBox(L.consoleW * 0.50, L.consoleH * 0.56, 0.008 * S, 0.002 * S, 1, 2.2), matCowl);
  screenBack.position.set(0, 0.022 * S, L.consoleD * 0.24 + 0.012 * S);
  consoleGroup.add(screenBack);

  mountSurfaceDecal('console_telemetry_ui', screenBack, matScreenDecal, [L.consoleW * 0.48, L.consoleH * 0.53], {
    face: '+z', surfaceOffset: 0.004 * S, parent: consoleGroup
  });

  const screenGlass = makeMesh('console_screen_glass', makeRoundedBox(L.consoleW * 0.51, L.consoleH * 0.57, 0.006 * S, 0.003 * S, 1, 2.2), matGlass, false);
  screenGlass.position.set(0, 0.022 * S, L.consoleD * 0.24 + 0.023 * S);
  consoleGroup.add(screenGlass);

  const consoleLedBar = makeMesh('console_led_strip', makeRoundedBox(L.consoleW * 0.46, 0.010 * S, 0.010 * S, 0.003 * S, 1, 2.2), matGlow, false);
  consoleLedBar.position.set(0, L.consoleH * 0.5 - 0.014 * S, L.consoleD * 0.24 + 0.010 * S);
  consoleGroup.add(consoleLedBar);

  const keyBar = makeMesh('console_quick_keybar', makeRoundedBox(L.consoleW * 0.52, 0.044 * S, 0.026 * S, 0.008 * S, 1, 2.4), matRubber);
  keyBar.position.set(0, -L.consoleH * 0.36, L.consoleD * 0.24 + 0.014 * S);
  const safetyClip = makeMesh('console_safety_key', bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.036 * S, 0.022 * S, 0.006 * S, 1, 2.4)), matSafetyRed);
  safetyClip.position.set(0, -L.consoleH * 0.36, L.consoleD * 0.24 + 0.030 * S);
  consoleGroup.add(keyBar, safetyClip);

  const cupPocketGeo = makeRecessedPanel(0.11 * S, 0.11 * S, 0.095 * S, 0.016 * S, 0.078 * S, 0.008 * S, { upAxis: '+y' });
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const cup = makeMesh(`console_cup_holder_${tag}`, cupPocketGeo, matChassis);
    cup.position.set(sgn * (L.consoleW * 0.39), -0.02 * S, L.consoleD * 0.22 + 0.02 * S);
    cup.rotation.x = 0.46;
    consoleGroup.add(cup);
  }
  cupPocketGeo.dispose();

  const consoleRearVent = makeMesh('console_rear_vent', makeRecessedPanel(L.consoleW * 0.56, L.consoleH * 0.42, 0.024 * S, 0.020 * S, 0.012 * S, 0.006 * S, { upAxis: '-z' }), matChassis);
  consoleRearVent.position.set(0, 0.01 * S, -L.consoleD * 0.24 - 0.008 * S);
  consoleGroup.add(consoleRearVent);

  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_tray_pivot', animGroup, [0, L.mastTopY - 0.085 * S, L.mastTopZ + 0.03 * S], {
    role: 'accessory_tray_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.trayStroke] },
    defaultOpenRatio: openAmount
  }));
  const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_tray_offset', { pos: [0, 0, openAmount * L.trayStroke] });
  const trayBox = markNamedPart(makeMesh('console_accessory_tray', makeRecessedPanel(L.trayW, L.trayH, L.trayD, 0.016 * S, L.trayH * 0.72, 0.006 * S, { upAxis: '+y' }), matChassis));
  trayBox.position.set(0, 0, -L.trayD * 0.25);
  const trayPull = makeMesh('console_tray_pull', bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.016 * S, 0.018 * S, 0.005 * S, 1, 2.4)), matMetal);
  trayPull.position.set(0, -0.004 * S, L.trayD * 0.25 + 0.010 * S);
  drawerOff.add(trayBox, trayPull);

  // ---- 5. Optional Structure: Overhead Media Tablet Rack & Sports Bottle ----
  if (hasTabletRack) {
    const rackLedge = markNamedPart(makeMesh('tablet_rack_ledge', bakeConvexEdgeHighlight(makeRoundedBox(L.consoleW * 0.42, 0.018 * S, 0.068 * S, 0.006 * S, 2, L.smooth)), matMetal));
    rackLedge.position.set(0, L.consoleH * 0.5 + 0.022 * S, L.consoleD * 0.16);
    const rackLip = makeMesh('tablet_rack_lip', makeRoundedBox(L.consoleW * 0.42, 0.026 * S, 0.012 * S, 0.004 * S, 1, 2.4), matTrim);
    rackLip.position.set(0, L.consoleH * 0.5 + 0.036 * S, L.consoleD * 0.16 + 0.028 * S);
    const rackClamp = makeMesh('tablet_rack_clamp', makeRoundedBox(0.068 * S, 0.095 * S, 0.022 * S, 0.006 * S, 1, 2.4), matCowl);
    rackClamp.position.set(0, L.consoleH * 0.5 + 0.056 * S, L.consoleD * 0.16 - 0.026 * S);
    consoleGroup.add(rackLedge, rackLip, rackClamp);

    makeStrutBetween('tablet_rack_strut_l', [-0.11 * S, L.consoleH * 0.44, L.consoleD * 0.10], [-0.11 * S, L.consoleH * 0.5 + 0.02 * S, L.consoleD * 0.15], 0.009 * S, matMetal, { parent: consoleGroup });
    makeStrutBetween('tablet_rack_strut_r', [0.11 * S, L.consoleH * 0.44, L.consoleD * 0.10], [0.11 * S, L.consoleH * 0.5 + 0.02 * S, L.consoleD * 0.15], 0.009 * S, matMetal, { parent: consoleGroup });

    const bottleGeo = makeLatheProfile([
      [0, 0], [L.rBottle * 0.92, 0], [L.rBottle, 0.018 * S], [L.rBottle, 0.145 * S],
      [L.rBottle * 0.72, 0.175 * S], [L.rBottle * 0.68, 0.190 * S], [0, 0.190 * S]
    ], 12);
    const capGeo = makeLatheProfile([
      [0, 0], [L.rBottle * 0.74, 0], [L.rBottle * 0.74, 0.026 * S],
      [L.rBottle * 0.28, 0.030 * S], [L.rBottle * 0.26, 0.048 * S], [0, 0.048 * S]
    ], 10);
    const bottle = makeMesh('sports_bottle_body', bottleGeo, matBottle, false);
    bottle.position.set(L.consoleW * 0.39, -0.02 * S, L.consoleD * 0.22 + 0.02 * S);
    bottle.rotation.x = 0.46;
    const cap = makeMesh('sports_bottle_cap', capGeo, matRubber);
    cap.position.set(0, 0.186 * S, 0);
    bottle.add(cap);
    consoleGroup.add(bottle);
    bottleGeo.dispose(); capGeo.dispose();
  }

  // ---- 6. Sockets & Analytical Colliders ----
  addSocket('tabletop_center', consoleGroup, [0, L.consoleH * 0.5 + 0.032 * S, L.consoleD * 0.16], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('cup_slot', consoleGroup, [-L.consoleW * 0.39, 0.02 * S, L.consoleD * 0.22 + 0.02 * S], [0.46, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', drawerOff, [0, 0.010 * S, -0.04 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', deckOffset, [0, L.deckThick * 0.5 + 0.018 * S, L.deckLen * 0.48], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });

  addAutoCollider([frontCross, midCross, motorHood], {
    name: 'col_treadmill_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([consoleBody, consoleBridge], {
    name: 'col_treadmill_console',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([deckChassis, runningBelt], {
    name: 'col_treadmill_deck',
    type: 'box',
    parentNode: deckOffset,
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