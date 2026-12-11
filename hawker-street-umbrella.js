// Asset: hawker_street_umbrella | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Iconic Southeast Asian pasar malam hawker street umbrella with articulated brass tilt mechanism,
// 8-gore striped vinyl canopy, scalloped valance, weighted concrete+sandbag base, menu board & night bulbs.

export const meta = {
  id: 'hawker_street_umbrella',
  name: 'Hawker Street Umbrella',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.35,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'articulated_tilt', 'night_illuminated', 'customizable_colorway'],
  sceneTags: ['hawker', 'street_market', 'umbrella', 'pasar_malam', 'outdoor', 'shade', 'stall', 'lamp'],
  region: ['southeast_asia'],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top finial mount for market pennants, flags, or wind vanes',
    interior_socket: 'Under-canopy center pole hook for hanging lanterns, fans, or food baskets',
    slot_1: 'Front-left rib hook for hanging market bulbs or drink bags',
    slot_2: 'Front-right rib hook for hanging price tags or small lanterns'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'pasar_rainbow',
      options: ['pasar_rainbow', 'kopitiam_red', 'night_market_teal']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    canopySpan: {
      type: 'number',
      group: 'proportion',
      default: 2.35,
      min: 1.85,
      max: 2.85,
      step: 0.10
    },
    hasMenuBoard: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    tiltAmount: {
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
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Pasar Malam Rainbow',
      values: {
        colorway: 'pasar_rainbow',
        accentColor: '',
        canopySpan: 2.35,
        hasMenuBoard: true,
        tiltAmount: 0.0,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Kopitiam Shade',
      values: {
        colorway: 'kopitiam_red',
        accentColor: '',
        canopySpan: 1.85,
        hasMenuBoard: false,
        tiltAmount: 0.0,
        nightMode: false,
        scale: 0.80
      }
    },
    grand_max: {
      label: 'Grand Night-Market Canopy',
      values: {
        colorway: 'night_market_teal',
        accentColor: '',
        canopySpan: 2.85,
        hasMenuBoard: true,
        tiltAmount: 0.5,
        nightMode: false,
        scale: 1.25
      }
    },
    night_or_state: {
      label: 'Pasar Malam Night Glow',
      values: {
        colorway: 'pasar_rainbow',
        accentColor: '#FF9E2C',
        canopySpan: 2.45,
        hasMenuBoard: true,
        tiltAmount: 0.2,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Tilted Sun-Shield Shade',
      values: {
        colorway: 'kopitiam_red',
        accentColor: '#FF3B6B',
        canopySpan: 2.55,
        hasMenuBoard: false,
        tiltAmount: 0.8,
        nightMode: false,
        scale: 1.05
      }
    }
  },
  relatedAssets: [
    'hawker_folding_table',
    'plastic_kopitiam_stool',
    'street_food_wok_cart',
    'pasar_malam_string_lantern'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
    makeLoftSurface, makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['pasar_rainbow', 'kopitiam_red', 'night_market_teal'], 'pasar_rainbow');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const canopySpan = clamp(options.canopySpan, 1.85, 2.85, 2.35);
  const hasMenuBoard = options.hasMenuBoard !== undefined ? Boolean(options.hasMenuBoard) : true;
  const tiltAmount = clamp(options.tiltAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, canopySpan, hasMenuBoard, tiltAmount, nightMode, scale: scaleVal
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
    pasar_rainbow: {
      canopyA: '#D9383A',
      canopyB: '#2B6CB0',
      canopyC: '#F2B830',
      trim: '#FFF6E5',
      concrete: '#7D848F',
      wood: '#8C5830',
      burlap: '#B89462',
      steel: '#B8C4D0',
      brass: '#D4A24C',
      iron: '#3A414A',
      bulb: '#FF9E2C'
    },
    kopitiam_red: {
      canopyA: '#C93B4B',
      canopyB: '#FFF4E0',
      canopyC: '#9E2A2B',
      trim: '#E8C478',
      concrete: '#787E88',
      wood: '#6E4726',
      burlap: '#A9875A',
      steel: '#BCC6D1',
      brass: '#DBA74C',
      iron: '#353C45',
      bulb: '#FFB347'
    },
    night_market_teal: {
      canopyA: '#2A8C82',
      canopyB: '#E8A838',
      canopyC: '#FFF6E5',
      trim: '#24585A',
      concrete: '#727A85',
      wood: '#7E4E2B',
      burlap: '#AE8E60',
      steel: '#B4C0CC',
      brass: '#D8A64A',
      iron: '#323942',
      bulb: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.pasar_rainbow;
  const bulbHex = resolveHex(accentColor, pal.bulb);

  const S = scaleVal;
  const footH = 0.026 * S;
  const baseH = 0.14 * S;
  const rBase = 0.30 * S;
  const collarH = 0.18 * S;
  const rPole = 0.026 * S;
  const tiltY = 1.62 * S;
  const upperPoleH = 0.92 * S;
  const rCanopy = canopySpan * 0.5 * S;
  const rRibTip = rCanopy / Math.cos(Math.PI / 8);
  const rHub = 0.056 * S;
  const canopyDrop = Math.min(0.46 * S, rCanopy * 0.34);
  const apexLocalY = upperPoleH - 0.035 * S;
  const eavesLocalY = apexLocalY - canopyDrop;
  const runnerY = upperPoleH - canopyDrop - 0.16 * S;
  const valanceH = 0.16 * S;
  const finialTopY = upperPoleH + 0.125 * S;
  const boardW = Math.min(0.68 * S, rCanopy * 0.62);
  const boardH = 0.25 * S;
  const boardD = 0.032 * S;
  const boardY = eavesLocalY - valanceH - boardH * 0.5 - 0.095 * S;
  const boardZ = rCanopy * 0.84;

  const L = strictLayout({
    S, footH, baseH, rBase, collarH, rPole, tiltY, upperPoleH,
    rCanopy, rRibTip, rHub, canopyDrop, apexLocalY, eavesLocalY,
    runnerY, valanceH, finialTopY, boardW, boardH, boardD, boardY, boardZ,
    hasMenuBoard
  });

  const smoothVal = roleProfile.smoothness || 2.35;
  const weatherMode = roleProfile.weatheringPreset || 'subtle';

  const matCanopyA = makeMat('mat_umbrella_canopy_a', 'primary_surface', {
    color: pal.canopyA, roughness: 0.62, metalness: 0.02, microKind: 'cloth_fold', weathering: weatherMode
  });
  const matCanopyB = makeMat('mat_umbrella_canopy_b', 'cloth_accent', {
    color: pal.canopyB, roughness: 0.64, metalness: 0.02, microKind: 'cloth_fold', weathering: weatherMode
  });
  const matCanopyC = makeMat('mat_umbrella_canopy_c', 'secondary_trim', {
    color: pal.canopyC, roughness: 0.62, metalness: 0.02, microKind: 'cloth_fold', weathering: weatherMode
  });
  const matValanceTrim = makeMat('mat_umbrella_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.68, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matConcrete = makeMat('mat_base_concrete', 'stone_mineral', {
    color: pal.concrete, roughness: 0.88, metalness: 0.02, weathering: weatherMode
  });
  const matBurlap = makeMat('mat_sandbag_burlap', 'cloth_accent', {
    color: pal.burlap, roughness: 0.84, metalness: 0.0, microKind: 'woven_basket', weathering: weatherMode
  });
  const matWood = makeMat('mat_sign_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, weathering: weatherMode
  });
  const matRubber = makeMat('mat_rubber_trim', 'secondary_trim', {
    color: '#2D333B', roughness: 0.78, metalness: 0.02, microKind: 'rubber'
  });
  const matSteel = makeMat('mat_pole_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_iron_dark', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84
  });
  const matBulb = makeMat('mat_bulb_glow', 'emissive_core', {
    color: bulbHex,
    roughness: 0.12,
    metalness: 0.10,
    emissive: bulbHex,
    emissiveIntensity: nightMode ? 1.45 : 0.14,
    dayEmissive: bulbHex,
    dayEmissiveIntensity: 0.14,
    nightEmissive: bulbHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.pasar_rainbow;
    const bHex = rHex(applied.accentColor, p.bulb);
    if (matByName.mat_umbrella_canopy_a) matByName.mat_umbrella_canopy_a.color.set(p.canopyA);
    if (matByName.mat_umbrella_canopy_b) matByName.mat_umbrella_canopy_b.color.set(p.canopyB);
    if (matByName.mat_umbrella_canopy_c) matByName.mat_umbrella_canopy_c.color.set(p.canopyC);
    if (matByName.mat_umbrella_trim) matByName.mat_umbrella_trim.color.set(p.trim);
    if (matByName.mat_base_concrete) matByName.mat_base_concrete.color.set(p.concrete);
    if (matByName.mat_sandbag_burlap) matByName.mat_sandbag_burlap.color.set(p.burlap);
    if (matByName.mat_sign_wood) matByName.mat_sign_wood.color.set(p.wood);
    if (matByName.mat_pole_steel) matByName.mat_pole_steel.color.set(p.steel);
    if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.brass);
    if (matByName.mat_iron_dark) matByName.mat_iron_dark.color.set(p.iron);
    if (matByName.mat_bulb_glow) {
      matByName.mat_bulb_glow.color.set(bHex);
      setDayEmissive(matByName.mat_bulb_glow, bHex, 0.14);
      setNightEmissive(matByName.mat_bulb_glow, bHex, 1.45);
    }
  });

  // 1. Base Plinth, Rubber Feet, Cast-Iron Collar & Asymmetric Ballast Sandbag
  const octPts = [];
  for (let i = 0; i < 8; i++) {
    const a = i * (Math.PI / 4) + Math.PI / 8;
    octPts.push([Math.cos(a) * L.rBase, Math.sin(a) * L.rBase]);
  }
  const baseGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(octPts, L.baseH, 0.018 * S, {
    axis: 'y', cornerRadius: 0.024 * S, bevelSegments: 2
  }));
  const baseMesh = markNamedPart(makeMesh('umbrella_concrete_base', baseGeo, matConcrete));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const footGeo = makeRoundedBox(0.085 * S, L.footH + 0.012 * S, 0.085 * S, 0.012 * S, 2, smoothVal);
  for (let i = 0; i < 4; i++) {
    const a = i * (Math.PI / 2) + Math.PI / 4;
    const fx = Math.cos(a) * (L.rBase * 0.68);
    const fz = Math.sin(a) * (L.rBase * 0.68);
    const foot = makeMesh(`base_rubber_foot_${i + 1}`, footGeo, matRubber);
    foot.position.set(fx, (L.footH + 0.012 * S) * 0.5, fz);
    foot.rotation.y = a;
    animGroup.add(foot);
  }
  footGeo.dispose();

  const collarGeo = makeLatheProfile([
    [0, 0],
    [0.105 * S, 0],
    [0.105 * S, 0.022 * S],
    [0.062 * S, 0.036 * S],
    [0.044 * S, 0.055 * S],
    [0.040 * S, L.collarH - 0.012 * S],
    [0.048 * S, L.collarH],
    [0, L.collarH]
  ], 16);
  const collarMesh = markNamedPart(makeMesh('base_pole_collar', collarGeo, matIron));
  collarMesh.position.set(0, L.footH + L.baseH - 0.010 * S, 0);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const boltGeo = new THREE.CylinderGeometry(0.012 * S, 0.012 * S, 0.016 * S, 6);
  for (let i = 0; i < 4; i++) {
    const a = i * (Math.PI / 2) + Math.PI / 4;
    const bolt = makeMesh(`base_collar_bolt_${i + 1}`, boltGeo, matBrass);
    bolt.position.set(Math.cos(a) * 0.082 * S, L.footH + L.baseH + 0.014 * S, Math.sin(a) * 0.082 * S);
    animGroup.add(bolt);
  }
  boltGeo.dispose();

  const clampStemGeo = makeRoundedBox(0.024 * S, 0.024 * S, 0.055 * S, 0.006 * S, 1, 2.5);
  const clampStem = makeMesh('base_clamp_stem', clampStemGeo, matBrass);
  clampStem.position.set(0, L.footH + L.baseH + L.collarH * 0.62, 0.056 * S);
  animGroup.add(clampStem);
  clampStemGeo.dispose();

  const clampKnobGeo = makeRoundedBox(0.072 * S, 0.022 * S, 0.020 * S, 0.007 * S, 2, 2.4);
  const clampKnob = makeMesh('base_clamp_wingnut', clampKnobGeo, matBrass);
  clampKnob.position.set(0, L.footH + L.baseH + L.collarH * 0.62, 0.084 * S);
  animGroup.add(clampKnob);
  clampKnobGeo.dispose();

  // Hero Asymmetric Ballast Sandbag resting on rear-left quadrant of base
  const bagGeo = makeSmoothBlob(0.115 * S, {
    wSeg: 14, hSeg: 10, amp: 0.09, freq: 2.6, scaleX: 1.15, scaleY: 0.56, scaleZ: 0.88, seed: 19
  });
  const bagMesh = markNamedPart(makeMesh('base_ballast_sandbag', bagGeo, matBurlap));
  bagMesh.position.set(-0.145 * S, L.footH + L.baseH + 0.046 * S, -0.115 * S);
  bagMesh.rotation.set(0.03, 0.48, -0.04);
  animGroup.add(bagMesh);
  bagGeo.dispose();

  const bagTieGeo = makeLatheProfile([
    [0, 0], [0.036 * S, 0.005 * S], [0.024 * S, 0.024 * S], [0.044 * S, 0.052 * S], [0, 0.056 * S]
  ], 10);
  const bagTie = makeMesh('base_sandbag_knot', bagTieGeo, matBurlap);
  bagTie.position.set(-0.22 * S, L.footH + L.baseH + 0.068 * S, -0.155 * S);
  bagTie.rotation.set(-0.45, 0.45, 0.62);
  animGroup.add(bagTie);
  bagTieGeo.dispose();

  // 2. Lower Telescoping Pole, Mid-Height Lock Collar & Articulated Tilt Yoke
  const lowerPoleStartY = L.footH + L.baseH + 0.02 * S;
  const lowerPoleLen = L.tiltY - lowerPoleStartY;
  const lowerPoleGeo = makeLatheProfile([
    [0, 0],
    [L.rPole * 1.06, 0],
    [L.rPole * 1.06, lowerPoleLen * 0.52],
    [L.rPole * 0.94, lowerPoleLen * 0.53],
    [L.rPole * 0.94, lowerPoleLen],
    [0, lowerPoleLen]
  ], 14);
  const lowerPoleMesh = markNamedPart(makeMesh('umbrella_lower_pole', lowerPoleGeo, matSteel));
  lowerPoleMesh.position.set(0, lowerPoleStartY, 0);
  animGroup.add(lowerPoleMesh);
  lowerPoleGeo.dispose();

  const midCollarGeo = makeLatheProfile([
    [0, 0], [L.rPole * 1.48, 0.008 * S], [L.rPole * 1.52, 0.042 * S],
    [L.rPole * 1.38, 0.072 * S], [0, 0.078 * S]
  ], 14);
  const midCollar = makeMesh('pole_height_collar', midCollarGeo, matIron);
  midCollar.position.set(0, lowerPoleStartY + lowerPoleLen * 0.50, 0);
  animGroup.add(midCollar);
  midCollarGeo.dispose();

  const pushPinGeo = makeRoundedBox(0.018 * S, 0.018 * S, 0.028 * S, 0.005 * S, 1, 2.4);
  const pushPin = makeMesh('pole_height_pin', pushPinGeo, matBrass);
  pushPin.position.set(0, lowerPoleStartY + lowerPoleLen * 0.50 + 0.038 * S, L.rPole * 1.45);
  animGroup.add(pushPin);
  pushPinGeo.dispose();

  const yokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.088 * S, 0.072 * S, 0.014 * S, 2, smoothVal));
  const yokeMesh = markNamedPart(makeMesh('tilt_knuckle_yoke', yokeGeo, matBrass));
  yokeMesh.position.set(0, L.tiltY - 0.018 * S, 0);
  animGroup.add(yokeMesh);
  yokeGeo.dispose();

  const hingePinGeo = makeLatheProfile([
    [0, -0.044 * S], [0.014 * S, -0.044 * S], [0.014 * S, 0.044 * S], [0, 0.044 * S]
  ], 10);
  const hingePin = makeMesh('tilt_hinge_pin', hingePinGeo, matIron);
  hingePin.rotation.z = -Math.PI * 0.5;
  hingePin.position.set(0, L.tiltY, 0);
  animGroup.add(hingePin);
  hingePinGeo.dispose();

  // Interactive Tilt Release Lever Pivot (Zeroed Rest Pose)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.tiltY - 0.022 * S, 0.034 * S], {
    role: 'tilt_release_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-40, 40] },
    defaultOpenRatio: tiltAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_pose_offset', { rot: [tiltAmount * 0.48, 0, 0] });
  const leverArmGeo = makeRoundedBox(0.016 * S, 0.018 * S, 0.068 * S, 0.005 * S, 1, 2.4);
  const leverArm = makeMesh('tilt_lever_arm', leverArmGeo, matSteel);
  leverArm.position.set(0, 0, 0.030 * S);
  leverOffset.add(leverArm);
  leverArmGeo.dispose();

  const leverGripGeo = makeRoundedBox(0.030 * S, 0.030 * S, 0.042 * S, 0.010 * S, 2, smoothVal);
  const leverGrip = makeMesh('tilt_lever_grip', leverGripGeo, matCanopyA);
  leverGrip.position.set(0, 0, 0.068 * S);
  leverOffset.add(leverGrip);
  leverGripGeo.dispose();

  // 3. Articulated Upper Canopy Pivot (Zeroed Rest Pose -> Offset sinks tiltAmount)
  const canopyTiltPivot = markNamedPart(mountPivotAtLocal('canopy_tilt_pivot', animGroup, [0, L.tiltY, 0], {
    role: 'canopy_tilt_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-32, 32] },
    defaultOpenRatio: tiltAmount
  }));
  const canopyTiltOffset = makeOffsetGroup(canopyTiltPivot, 'canopy_tilt_offset', {
    rot: [-tiltAmount * 0.45, 0, 0]
  });

  const upperPoleGeo = makeLatheProfile([
    [0, -0.025 * S],
    [L.rPole * 0.90, -0.025 * S],
    [L.rPole * 0.90, L.upperPoleH],
    [0, L.upperPoleH]
  ], 14);
  const upperPoleMesh = markNamedPart(makeMesh('umbrella_upper_pole', upperPoleGeo, matSteel));
  canopyTiltOffset.add(upperPoleMesh);
  upperPoleGeo.dispose();

  const runnerGeo = makeLatheProfile([
    [0, 0],
    [0.044 * S, 0.008 * S],
    [0.056 * S, 0.032 * S],
    [0.056 * S, 0.068 * S],
    [0.042 * S, 0.088 * S],
    [0, 0.094 * S]
  ], 16);
  const runnerMesh = markNamedPart(makeMesh('canopy_runner_hub', runnerGeo, matBrass));
  runnerMesh.position.set(0, L.runnerY, 0);
  canopyTiltOffset.add(runnerMesh);
  runnerGeo.dispose();

  const topNotchGeo = makeLatheProfile([
    [0, 0], [0.062 * S, 0.008 * S], [0.062 * S, 0.042 * S], [0.046 * S, 0.055 * S], [0, 0.058 * S]
  ], 16);
  const topNotchMesh = markNamedPart(makeMesh('canopy_top_notch', topNotchGeo, matIron));
  topNotchMesh.position.set(0, L.apexLocalY - 0.045 * S, 0);
  canopyTiltOffset.add(topNotchMesh);
  topNotchGeo.dispose();

  // Turned Acorn Finial & Elevated Wind-Vent Cap (Top-Down Detail)
  const finialGeo = makeLatheProfile([
    [0, 0],
    [0.046 * S, 0.006 * S],
    [0.026 * S, 0.026 * S],
    [0.044 * S, 0.062 * S],
    [0.038 * S, 0.092 * S],
    [0.014 * S, 0.118 * S],
    [0, 0.128 * S]
  ], 16);
  const finialMesh = markNamedPart(makeMesh('umbrella_top_finial', finialGeo, matBrass));
  finialMesh.position.set(0, L.upperPoleH - 0.006 * S, 0);
  canopyTiltOffset.add(finialMesh);
  finialGeo.dispose();

  const ventCapGeo = makeLatheProfile([
    [0, 0],
    [0.24 * S, 0],
    [0.245 * S, 0.016 * S],
    [0.16 * S, 0.058 * S],
    [0.052 * S, 0.088 * S],
    [0, 0.092 * S]
  ], 8);
  const ventCapMesh = markNamedPart(makeMesh('canopy_wind_vent_cap', ventCapGeo, matCanopyA));
  ventCapMesh.rotation.y = Math.PI / 8;
  ventCapMesh.position.set(0, L.apexLocalY - 0.012 * S, 0);
  canopyTiltOffset.add(ventCapMesh);
  ventCapGeo.dispose();

  for (let i = 0; i < 4; i++) {
    const a = i * (Math.PI / 2) + Math.PI / 4;
    const vx = Math.sin(a) * 0.14 * S;
    const vz = Math.cos(a) * 0.14 * S;
    makeStrutBetween(
      `vent_spacer_${i + 1}`,
      [vx, L.apexLocalY - 0.052 * S, vz],
      [vx, L.apexLocalY + 0.018 * S, vz],
      0.007 * S,
      matIron,
      { embed: 0.010 * S, radialSeg: 6, parent: canopyTiltOffset }
    );
  }

  // 4. Sculpted 8-Gore Striped Canopy Panels + Scalloped Valance + Ribs & Struts
  const gorePath = [];
  const goreStations = [];
  const goreSamples = 5;
  for (let s = 0; s <= goreSamples; s++) {
    const t = s / goreSamples;
    const r = L.rHub * 0.65 + t * (L.rCanopy - L.rHub * 0.65);
    const domeCurve = Math.pow(t, 1.38);
    const y = L.apexLocalY - L.canopyDrop * domeCurve;
    gorePath.push([0, y, r]);

    const halfW = r * Math.tan(Math.PI / 8) * 0.992;
    const halfTh = (0.012 - 0.003 * t) * S;
    goreStations.push({
      t,
      profile: [
        [halfTh, 0],
        [halfTh * 0.72, halfW * 0.66],
        [-halfTh * 0.52, halfW],
        [-halfTh * 0.85, 0],
        [-halfTh * 0.52, -halfW],
        [halfTh * 0.72, -halfW * 0.66]
      ],
      scale: 1.0
    });
  }
  const goreGeo = makeLoftSurface(gorePath, goreStations, {
    tubularSeg: 6,
    radialSeg: 6,
    normalHint: [0, 1, 0],
    binormalHint: [1, 0, 0],
    smoothCapNormals: false
  });

  // Scalloped valance flap shape (3 rounded scallops per edge)
  const valW = L.rCanopy * Math.tan(Math.PI / 8) * 1.98;
  const valPts = [[-valW * 0.5, L.valanceH * 0.5], [valW * 0.5, L.valanceH * 0.5]];
  const scallopSteps = 12;
  for (let k = 0; k <= scallopSteps; k++) {
    const u = k / scallopSteps;
    const vx = valW * 0.5 - u * valW;
    const wave = Math.abs(Math.sin(u * Math.PI * 3));
    const vy = -L.valanceH * 0.5 + (1 - wave) * (0.036 * S);
    valPts.push([vx, vy]);
  }
  const valanceGeo = makeBeveledExtrude(valPts, 0.014 * S, 0.004 * S, {
    axis: 'z', bevelSegments: 1
  });
  const valTrimGeo = makeRoundedBox(valW * 0.96, 0.018 * S, 0.018 * S, 0.005 * S, 1, 2.4);
  const ribCapGeo = makeLatheProfile([
    [0, 0], [0.013 * S, 0.005 * S], [0.011 * S, 0.028 * S], [0, 0.034 * S]
  ], 8);

  const canopyMats = [matCanopyA, matCanopyB, matCanopyC, matCanopyB, matCanopyA, matCanopyC, matCanopyB, matCanopyC];
  for (let i = 0; i < 8; i++) {
    const angGore = i * (Math.PI / 4);
    const panelMat = canopyMats[i];

    const goreMesh = makeMesh(`canopy_gore_${i + 1}`, goreGeo, panelMat);
    goreMesh.rotation.y = angGore;
    if (i === 0) markNamedPart(goreMesh);
    canopyTiltOffset.add(goreMesh);

    const valMesh = makeMesh(`canopy_valance_${i + 1}`, valanceGeo, panelMat);
    valMesh.rotation.y = angGore;
    valMesh.position.set(
      Math.sin(angGore) * (L.rCanopy - 0.006 * S),
      L.eavesLocalY - L.valanceH * 0.44,
      Math.cos(angGore) * (L.rCanopy - 0.006 * S)
    );
    canopyTiltOffset.add(valMesh);

    const trimMesh = makeMesh(`canopy_valance_trim_${i + 1}`, valTrimGeo, matValanceTrim);
    trimMesh.rotation.y = angGore;
    trimMesh.position.set(
      Math.sin(angGore) * (L.rCanopy - 0.003 * S),
      L.eavesLocalY - 0.014 * S,
      Math.cos(angGore) * (L.rCanopy - 0.003 * S)
    );
    canopyTiltOffset.add(trimMesh);

    // Radial structural rib & diagonal stretcher strut along sector boundary
    const angRib = angGore + Math.PI / 8;
    const sx = Math.sin(angRib);
    const sz = Math.cos(angRib);
    const ribStart = [sx * (L.rHub * 0.6), L.apexLocalY - 0.026 * S, sz * (L.rHub * 0.6)];
    const ribMid = [sx * (L.rRibTip * 0.52), L.apexLocalY - L.canopyDrop * 0.42 - 0.016 * S, sz * (L.rRibTip * 0.52)];
    const ribTip = [sx * L.rRibTip, L.eavesLocalY - 0.012 * S, sz * L.rRibTip];

    makeStrutBetween(`canopy_rib_${i + 1}`, ribStart, ribTip, [0.009 * S, 0.007 * S], matSteel, {
      embed: 0.014 * S, radialSeg: 6, parent: canopyTiltOffset
    });
    makeStrutBetween(
      `canopy_stretcher_${i + 1}`,
      [sx * 0.046 * S, L.runnerY + 0.052 * S, sz * 0.046 * S],
      ribMid,
      0.0075 * S,
      matIron,
      { embed: 0.014 * S, radialSeg: 6, parent: canopyTiltOffset }
    );

    const cap = makeMesh(`rib_tip_cap_${i + 1}`, ribCapGeo, matBrass);
    cap.position.set(ribTip[0], ribTip[1] - 0.006 * S, ribTip[2]);
    cap.rotation.set(Math.PI * 0.55 * sz, 0, -Math.PI * 0.55 * sx);
    canopyTiltOffset.add(cap);
  }
  goreGeo.dispose();
  valanceGeo.dispose();
  valTrimGeo.dispose();
  ribCapGeo.dispose();

  // 5. Central Under-Canopy Market Bulb (Always present for Night Mode round-trip)
  const bulbSocketGeo = makeLatheProfile([
    [0, 0], [0.020 * S, 0.004 * S], [0.022 * S, 0.032 * S], [0.012 * S, 0.042 * S], [0, 0.044 * S]
  ], 10);
  const bulbGlobeGeo = makeSmoothBlob(0.036 * S, {
    wSeg: 10, hSeg: 8, amp: 0.01, freq: 1.0, scaleX: 1.0, scaleY: 1.18, scaleZ: 1.0, seed: 3
  });

  makeStrutBetween(
    'center_lamp_cord',
    [0.038 * S, L.runnerY + 0.016 * S, 0.038 * S],
    [0.068 * S, L.runnerY - 0.095 * S, 0.068 * S],
    0.0045 * S,
    matIron,
    { embed: 0.010 * S, radialSeg: 6, parent: canopyTiltOffset }
  );
  const centerSock = makeMesh('center_lamp_socket', bulbSocketGeo, matBrass);
  centerSock.position.set(0.068 * S, L.runnerY - 0.132 * S, 0.068 * S);
  canopyTiltOffset.add(centerSock);

  const centerBulb = markNamedPart(makeMesh('center_market_bulb', bulbGlobeGeo, matBulb, false));
  centerBulb.position.set(0.068 * S, L.runnerY - 0.162 * S, 0.068 * S);
  canopyTiltOffset.add(centerBulb);

  // 6. Optional Hawker Menu Signboard + 4 Under-Canopy Festoon String Bulbs
  if (hasMenuBoard) {
    const boardGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boardW, L.boardH, L.boardD, 0.010 * S, 2, smoothVal));
    const boardMesh = markNamedPart(makeMesh('hawker_menu_board', boardGeo, matWood));
    boardMesh.position.set(0, L.boardY, L.boardZ);
    boardMesh.rotation.z = (rand() - 0.5) * 0.03;
    canopyTiltOffset.add(boardMesh);
    boardGeo.dispose();

    for (const sx of [-1, 1]) {
      const chainX = sx * L.boardW * 0.36;
      makeStrutBetween(
        `menu_chain_${sx > 0 ? 'l' : 'r'}`,
        [chainX, L.eavesLocalY - 0.010 * S, L.boardZ],
        [chainX, L.boardY + L.boardH * 0.48, L.boardZ],
        0.0055 * S,
        matBrass,
        { embed: 0.012 * S, radialSeg: 6, parent: canopyTiltOffset }
      );
    }

    const matMenuFront = makeCanvasDecal('mat_hawker_menu_front', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#FFF5E1';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#C93B4B';
      ctx2d.lineWidth = 14;
      ctx2d.strokeRect(12, 12, w - 24, h - 24);
      ctx2d.strokeStyle = '#D4A24C';
      ctx2d.lineWidth = 4;
      ctx2d.strokeRect(26, 26, w - 52, h - 52);

      // Stylized noodle bowl emblem on left
      ctx2d.fillStyle = '#C93B4B';
      ctx2d.beginPath();
      ctx2d.arc(96, h * 0.56, 44, 0, Math.PI, false);
      ctx2d.fill();
      ctx2d.strokeStyle = '#6E4726';
      ctx2d.lineWidth = 6;
      ctx2d.beginPath();
      ctx2d.moveTo(72, h * 0.34);
      ctx2d.lineTo(132, h * 0.48);
      ctx2d.moveTo(86, h * 0.28);
      ctx2d.lineTo(138, h * 0.44);
      ctx2d.stroke();

      ctx2d.fillStyle = '#B8292F';
      ctx2d.font = 'bold 54px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('PASAR MALAM', w * 0.62, h * 0.38, w * 0.58);

      ctx2d.fillStyle = '#3E2B14';
      ctx2d.font = 'bold 34px sans-serif';
      ctx2d.fillText('MEE · SATAY · KOPI', w * 0.62, h * 0.68, w * 0.58);
    }, { width: 512, height: 256, roughness: 0.46, metalness: 0.04 });

    mountSurfaceDecal('hawker_menu_front_decal', boardMesh, matMenuFront, [L.boardW * 0.88, L.boardH * 0.82], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: canopyTiltOffset
    });

    const matMenuBack = makeCanvasDecal('mat_hawker_menu_back', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#2B333B';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#D4A24C';
      ctx2d.lineWidth = 8;
      ctx2d.strokeRect(14, 14, w - 28, h - 28);
      ctx2d.fillStyle = '#FFF5E1';
      ctx2d.font = 'bold 42px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('OPEN DAILY', w * 0.5, h * 0.38, w * 0.78);
      ctx2d.fillStyle = '#F2B830';
      ctx2d.font = 'bold 32px sans-serif';
      ctx2d.fillText('5PM - 11PM', w * 0.5, h * 0.68, w * 0.78);
    }, { width: 512, height: 256, roughness: 0.72, metalness: 0.02 });

    mountSurfaceDecal('hawker_menu_back_decal', boardMesh, matMenuBack, [L.boardW * 0.88, L.boardH * 0.82], {
      face: '-z',
      surfaceOffset: 0.0045 * S,
      parent: canopyTiltOffset
    });

    // 4 Festoon String Bulbs suspended from alternate ribs
    for (let i = 0; i < 4; i++) {
      const a = i * (Math.PI / 2) + Math.PI / 8;
      const rBulbRing = L.rRibTip * 0.68;
      const bx = Math.sin(a) * rBulbRing;
      const bz = Math.cos(a) * rBulbRing;
      const ribY = L.apexLocalY - L.canopyDrop * 0.62 - 0.015 * S;
      const dropY = ribY - 0.11 * S;

      makeStrutBetween(`festoon_cord_${i + 1}`, [bx, ribY, bz], [bx, dropY, bz], 0.004 * S, matIron, {
        embed: 0.010 * S, radialSeg: 6, parent: canopyTiltOffset
      });
      const sock = makeMesh(`festoon_socket_${i + 1}`, bulbSocketGeo, matBrass);
      sock.position.set(bx, dropY - 0.036 * S, bz);
      canopyTiltOffset.add(sock);

      const bulb = makeMesh(`festoon_bulb_${i + 1}`, bulbGlobeGeo, matBulb, false);
      bulb.position.set(bx, dropY - 0.064 * S, bz);
      canopyTiltOffset.add(bulb);
    }
  }
  bulbSocketGeo.dispose();
  bulbGlobeGeo.dispose();

  // 7. Strongly-Bound Sockets & Analytical Colliders
  addSocket('top_stack', canopyTiltOffset, [0, L.finialTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('interior_socket', canopyTiltOffset, [0, L.runnerY - 0.12 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', canopyTiltOffset, [L.rCanopy * 0.56, L.eavesLocalY - 0.04 * S, L.rCanopy * 0.56], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_2', canopyTiltOffset, [-L.rCanopy * 0.56, L.eavesLocalY - 0.04 * S, L.rCanopy * 0.56], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([baseMesh, lowerPoleMesh, yokeMesh], {
    name: 'col_umbrella_stand',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(canopyTiltOffset, {
    name: 'col_umbrella_canopy',
    type: 'box',
    parentNode: canopyTiltOffset,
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