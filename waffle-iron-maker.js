// Asset: waffle_iron_maker | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Clamshell retro waffle iron with hinged lid, dual waffle grid plates, rotary dial, and optional Belgian waffle.
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'waffle_iron_maker',
  name: 'Retro Waffle Iron Maker',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.32,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_tabletop', 'openable_container', 'kitchen_appliance', 'customizable_colorway'],
  sceneTags: ['kitchen', 'waffle_iron', 'appliance', 'retro', 'breakfast', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside lower waffle grid cavity for placing cooked waffles or breakfast pickups',
    top_stack: 'Top center of closed lid for stacking small kitchen props or plates'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cherry_diner',
      options: ['cherry_diner', 'mint_retro', 'brushed_steel']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    plateStyle: {
      type: 'select',
      group: 'structure',
      default: 'belgian_square',
      options: ['belgian_square', 'round_classic']
    },
    hasWaffle: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.55,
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Cherry Diner Belgian Iron',
      values: { colorway: 'cherry_diner', accentColor: '', plateStyle: 'belgian_square', hasWaffle: true, openAmount: 0.55, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Closed Round Iron',
      values: { colorway: 'brushed_steel', accentColor: '', plateStyle: 'round_classic', hasWaffle: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Diner Open Iron',
      values: { colorway: 'cherry_diner', accentColor: '', plateStyle: 'belgian_square', hasWaffle: true, openAmount: 0.85, nightMode: false, scale: 1.3 }
    },
    night_or_state: {
      label: 'Night Ready-Glow Iron',
      values: { colorway: 'brushed_steel', accentColor: '#00E5FF', plateStyle: 'belgian_square', hasWaffle: false, openAmount: 0.45, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Mint Retro Round Waffle Maker',
      values: { colorway: 'mint_retro', accentColor: '#FF9E2C', plateStyle: 'round_classic', hasWaffle: true, openAmount: 0.65, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'retro_pop_up_toaster',
    'diner_coffee_carafe',
    'maple_syrup_dispenser',
    'cast_iron_skillet'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeLatheProfile, makeTaperedTube, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cherry_diner', 'mint_retro', 'brushed_steel'], 'cherry_diner');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const plateStyle = pick(options.plateStyle, ['belgian_square', 'round_classic'], 'belgian_square');
  const hasWaffle = options.hasWaffle !== undefined ? Boolean(options.hasWaffle) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.55);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, plateStyle, hasWaffle, openAmount, nightMode, scale: scaleVal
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
    cherry_diner:  { body: '#C93B4B', trim: '#D8E0E8', rubber: '#2D3138', iron: '#3A414A', ready: '#3FB950', power: '#FF6B35', metal: 0.14, rough: 0.30 },
    mint_retro:    { body: '#6DC4B0', trim: '#E5DEC9', rubber: '#333840', iron: '#3E454E', ready: '#FF9E2C', power: '#FF4B4B', metal: 0.12, rough: 0.32 },
    brushed_steel: { body: '#B8C4D0', trim: '#DCE4EC', rubber: '#262A30', iron: '#343A42', ready: '#00E5FF', power: '#FF9E2C', metal: 0.54, rough: 0.26 }
  };
  const pal = PALETTES[colorway] || PALETTES.cherry_diner;
  const readyHex = resolveHex(accentColor, pal.ready);
  const isRound = plateStyle === 'round_classic';

  const S = scaleVal;
  const bodyW = (isRound ? 0.33 : 0.35) * S;
  const bodyD = (isRound ? 0.33 : 0.32) * S;
  const footH = 0.018 * S;
  const baseH = 0.068 * S;
  const lidH = 0.056 * S;
  const plateThick = 0.016 * S;
  const lidHingeY = footH + baseH + 0.008 * S;
  const lidHingeZ = -bodyD * 0.5 - 0.010 * S;
  const lidCenterZ = bodyD * 0.5 + 0.010 * S;
  const plateBotY = footH + baseH - 0.018 * S;
  const waffleY = plateBotY + plateThick * 0.5 + 0.012 * S;
  const rBody = bodyW * 0.5;
  const rPlate = rBody - 0.028 * S;
  const rFoot = 0.022 * S;
  const rHinge = 0.014 * S;
  const rDial = 0.019 * S;
  const rLed = 0.009 * S;
  const rCord = 0.007 * S;

  const L = strictLayout({
    S, bodyW, bodyD, footH, baseH, lidH, plateThick,
    lidHingeY, lidHingeZ, lidCenterZ, plateBotY, waffleY,
    rBody, rPlate, rFoot, rHinge, rDial, rLed, rCord
  });

  const matBody = makeMat('mat_waffle_body', 'primary_surface', {
    color: pal.body,
    roughness: pal.rough,
    metalness: pal.metal,
    hdrMetalness: colorway === 'brushed_steel' ? 0.88 : 0.22,
    clearcoat: colorway === 'brushed_steel' ? 0.15 : 0.42,
    clearcoatRoughness: 0.18,
    weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_waffle_trim', 'metal_hardware', {
    color: pal.trim,
    roughness: 0.22,
    metalness: 0.56,
    hdrMetalness: 0.92
  });
  const matRubber = makeMat('mat_waffle_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.82,
    metalness: 0.04,
    microTexture: true,
    microKind: 'rubber'
  });
  const matIron = makeMat('mat_waffle_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.54,
    metalness: 0.44,
    hdrMetalness: 0.68,
    microTexture: true,
    microKind: 'panel_lines'
  });
  const matWaffle = makeMat('mat_waffle_batter', 'wood_natural', {
    color: '#D89238',
    roughness: 0.80,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cork'
  });
  const matWaffleCrust = makeMat('mat_waffle_crust', 'wood_natural', {
    color: '#B56E22',
    roughness: 0.74,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cork'
  });
  const matButter = makeMat('mat_waffle_butter', 'organic_skin', {
    color: '#FFE57F',
    roughness: 0.36,
    metalness: 0.02
  });
  const matSyrup = makeMat('mat_waffle_syrup', 'glass_clear', {
    color: '#A64D0D',
    roughness: 0.12,
    metalness: 0.06
  });
  const matLedPower = makeMat('mat_waffle_led_power', 'emissive_core', {
    color: pal.power,
    roughness: 0.12,
    metalness: 0.10,
    emissive: pal.power,
    emissiveIntensity: nightMode ? 1.55 : 0.30,
    dayEmissive: pal.power,
    dayEmissiveIntensity: 0.30,
    nightEmissive: pal.power,
    nightEmissiveIntensity: 1.55
  });
  const matLedReady = makeMat('mat_waffle_led_ready', 'emissive_core', {
    color: readyHex,
    roughness: 0.12,
    metalness: 0.10,
    emissive: readyHex,
    emissiveIntensity: nightMode ? 1.70 : 0.25,
    dayEmissive: readyHex,
    dayEmissiveIntensity: 0.25,
    nightEmissive: readyHex,
    nightEmissiveIntensity: 1.70,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cherry_diner;
    const rdyHex = rHex(applied.accentColor, p.ready);
    if (matByName.mat_waffle_body) {
      matByName.mat_waffle_body.color.set(p.body);
      setBasePbr(matByName.mat_waffle_body, {
        roughness: p.rough,
        metalness: p.metal,
        hdrMetalness: applied.colorway === 'brushed_steel' ? 0.88 : 0.22
      });
    }
    if (matByName.mat_waffle_trim) matByName.mat_waffle_trim.color.set(p.trim);
    if (matByName.mat_waffle_rubber) matByName.mat_waffle_rubber.color.set(p.rubber);
    if (matByName.mat_waffle_iron) matByName.mat_waffle_iron.color.set(p.iron);
    if (matByName.mat_waffle_led_power) {
      matByName.mat_waffle_led_power.color.set(p.power);
      setDayEmissive(matByName.mat_waffle_led_power, p.power, 0.30);
      setNightEmissive(matByName.mat_waffle_led_power, p.power, 1.55);
    }
    if (matByName.mat_waffle_led_ready) {
      matByName.mat_waffle_led_ready.color.set(rdyHex);
      setDayEmissive(matByName.mat_waffle_led_ready, rdyHex, 0.25);
      setNightEmissive(matByName.mat_waffle_led_ready, rdyHex, 1.70);
    }
  });

  // --- 1. Lower Base Housing & Rubber Feet ---
  const footGeo = makeLatheProfile([
    [0, 0],
    [L.rFoot * 0.88, 0],
    [L.rFoot, L.footH * 0.25],
    [L.rFoot * 0.92, L.footH],
    [0, L.footH]
  ], 14);
  const footOffsets = isRound
    ? [[0.62, 0.62], [-0.62, 0.62], [0.62, -0.62], [-0.62, -0.62]]
    : [[0.72, 0.72], [-0.72, 0.72], [0.72, -0.72], [-0.72, -0.72]];
  for (const [idx, [fx, fz]] of footOffsets.entries()) {
    const foot = makeMesh(`waffle_foot_${idx + 1}`, footGeo, matRubber);
    foot.position.set(fx * L.bodyW * 0.5, 0, fz * L.bodyD * 0.5);
    animGroup.add(foot);
  }
  footGeo.dispose();

  let baseMesh;
  if (isRound) {
    const roundBaseGeo = makeLatheProfile([
      [0, 0],
      [L.rBody * 0.86, 0],
      [L.rBody * 0.96, L.baseH * 0.18],
      [L.rBody, L.baseH * 0.55],
      [L.rBody * 0.99, L.baseH],
      [L.rPlate + 0.008 * S, L.baseH],
      [L.rPlate + 0.004 * S, L.baseH - 0.022 * S],
      [0, L.baseH - 0.022 * S]
    ], 32);
    baseMesh = markNamedPart(makeMesh('waffle_base_housing', roundBaseGeo, matBody));
    baseMesh.position.set(0, L.footH, 0);
    animGroup.add(baseMesh);
    roundBaseGeo.dispose();

    const waistRingGeo = new THREE.TorusGeometry(L.rBody + 0.002 * S, 0.0065 * S, 10, 32);
    const waistRing = makeMesh('waffle_waist_trim', waistRingGeo, matTrim);
    waistRing.rotation.x = Math.PI * 0.5;
    waistRing.position.set(0, L.footH + L.baseH * 0.42, 0);
    animGroup.add(waistRing);
    waistRingGeo.dispose();
  } else {
    const sqBaseGeo = makeRecessedPanel(
      L.bodyW, L.baseH, L.bodyD, 0.024 * S, 0.022 * S, 0.011 * S, { upAxis: '+y' }
    );
    baseMesh = markNamedPart(makeMesh('waffle_base_housing', sqBaseGeo, matBody));
    baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
    animGroup.add(baseMesh);
    sqBaseGeo.dispose();

    const waistBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(
      L.bodyW + 0.012 * S, 0.014 * S, L.bodyD + 0.012 * S, 0.006 * S, 2, 2.35
    ));
    const waistBand = makeMesh('waffle_waist_trim', waistBandGeo, matTrim);
    waistBand.position.set(0, L.footH + L.baseH * 0.42, 0);
    animGroup.add(waistBand);
    waistBandGeo.dispose();
  }

  // Side chrome rivets
  const rivetGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-0.28, 0.28]) {
      const rvt = makeMesh(`waffle_side_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matTrim);
      const xPos = isRound ? sx * Math.sqrt(Math.max(0.0001, L.rBody * L.rBody - (sz * L.bodyD) * (sz * L.bodyD))) : sx * (L.bodyW * 0.5 + 0.005 * S);
      rvt.position.set(xPos, L.footH + L.baseH * 0.42, sz * L.bodyD);
      animGroup.add(rvt);
    }
  }
  rivetGeo.dispose();

  // --- 2. Front Control Console, Rotary Dial & Indicator LEDs ---
  const consoleW = 0.165 * S;
  const consoleH = 0.046 * S;
  const consoleD = 0.036 * S;
  const consoleZ = L.bodyD * 0.5 + consoleD * 0.34;
  const consoleY = L.footH + L.baseH * 0.48;

  const consoleGeo = bakeConvexEdgeHighlight(makeRoundedBox(consoleW, consoleH, consoleD, 0.008 * S, 2, 2.3));
  const consoleMesh = markNamedPart(makeMesh('waffle_control_console', consoleGeo, matTrim));
  consoleMesh.position.set(0, consoleY, consoleZ);
  animGroup.add(consoleMesh);
  consoleGeo.dispose();

  const matConsoleDecal = makeCanvasDecal('mat_waffle_console_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#22262E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D8E0E8';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('PWR', 18, h * 0.34, 62);
    ctx2d.fillText('RDY', 18, h * 0.70, 62);
    ctx2d.textAlign = 'right';
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.fillText('1 · 3 · 5', w - 18, h * 0.76, 90);
  }, { width: 256, height: 96, roughness: 0.32, metalness: 0.20 });
  mountSurfaceDecal('waffle_console_faceplate', consoleMesh, matConsoleDecal, [consoleW * 0.88, consoleH * 0.76], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Rotary temperature dial joint
  const dialPivot = markNamedPart(mountPivotAtLocal('dial_pivot', animGroup, [0.038 * S, consoleY, consoleZ + consoleD * 0.5 + 0.002 * S], {
    role: 'temp_dial',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-135, 135] }
  }));
  const dialGeo = makeLatheProfile([
    [0, 0],
    [L.rDial, 0],
    [L.rDial, 0.010 * S],
    [L.rDial * 0.86, 0.018 * S],
    [0, 0.018 * S]
  ], 18);
  const dialMesh = makeMesh('waffle_temp_dial', dialGeo, matRubber);
  dialMesh.rotation.x = Math.PI * 0.5;
  dialPivot.add(dialMesh);
  dialGeo.dispose();

  const dialPointerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.005 * S, L.rDial * 0.85, 0.006 * S, 0.0015 * S, 1, 2.4));
  const dialPointer = makeMesh('waffle_dial_pointer', dialPointerGeo, matTrim);
  dialPointer.position.set(0, L.rDial * 0.32, 0.018 * S);
  dialPivot.add(dialPointer);
  dialPointerGeo.dispose();

  // Twin jewel indicator LEDs
  const ledBezelGeo = new THREE.TorusGeometry(L.rLed * 1.15, 0.0028 * S, 8, 16);
  const ledDomeGeo = new THREE.SphereGeometry(L.rLed, 12, 10);
  for (const [lName, lx, ly, lMat] of [
    ['power', -0.022 * S, consoleY + 0.008 * S, matLedPower],
    ['ready', -0.022 * S, consoleY - 0.009 * S, matLedReady]
  ]) {
    const bezel = makeMesh(`waffle_led_bezel_${lName}`, ledBezelGeo, matTrim);
    bezel.position.set(lx, ly, consoleZ + consoleD * 0.5 + 0.002 * S);
    animGroup.add(bezel);

    const dome = makeMesh(`waffle_led_${lName}`, ledDomeGeo, lMat, false);
    dome.scale.set(1, 1, 0.55);
    dome.position.set(lx, ly, consoleZ + consoleD * 0.5 + 0.003 * S);
    animGroup.add(dome);
  }
  ledBezelGeo.dispose();
  ledDomeGeo.dispose();

  // --- 3. Rear Hinge Knuckles, Louvers & Power Cord (Back-3/4 Polish) ---
  const hingeSpanX = L.bodyW * 0.24;
  const knuckleGeo = makeLatheProfile([
    [0, -0.024 * S],
    [L.rHinge, -0.024 * S],
    [L.rHinge, 0.024 * S],
    [0, 0.024 * S]
  ], 14);
  for (const sx of [-1, 1]) {
    const knuckle = makeMesh(`waffle_hinge_knuckle_${sx > 0 ? 'l' : 'r'}`, knuckleGeo, matTrim);
    knuckle.rotation.z = Math.PI * 0.5;
    knuckle.position.set(sx * hingeSpanX, L.lidHingeY, L.lidHingeZ);
    animGroup.add(knuckle);

    const baseMount = makeStrutBetween(
      `waffle_hinge_base_mount_${sx > 0 ? 'l' : 'r'}`,
      [sx * hingeSpanX, L.lidHingeY - 0.002 * S, L.lidHingeZ],
      [sx * hingeSpanX, L.footH + L.baseH * 0.45, -L.bodyD * 0.42],
      0.011 * S, matTrim, { embed: 0.010 * S, parent: animGroup }
    );
    baseMount.castShadow = true;
  }
  knuckleGeo.dispose();

  const hingeAxle = makeStrutBetween(
    'waffle_hinge_axle',
    [-hingeSpanX - 0.026 * S, L.lidHingeY, L.lidHingeZ],
    [hingeSpanX + 0.026 * S, L.lidHingeY, L.lidHingeZ],
    0.0065 * S, matIron, { embed: 0.004 * S, parent: animGroup }
  );
  hingeAxle.castShadow = true;

  // Rear cooling louvers
  const louverGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.0055 * S, 0.012 * S, 0.002 * S, 1, 2.4));
  for (let i = 0; i < 3; i++) {
    const lv = makeMesh(`waffle_rear_louver_${i + 1}`, louverGeo, matIron);
    lv.position.set(0, L.footH + L.baseH * (0.28 + i * 0.18), -L.bodyD * 0.5 - 0.005 * S);
    animGroup.add(lv);
  }
  louverGeo.dispose();

  // Rear power cord grommet & coiled cord tail
  const grommetGeo = makeLatheProfile([
    [0, 0], [0.014 * S, 0], [0.012 * S, 0.022 * S], [0, 0.022 * S]
  ], 12);
  const grommet = makeMesh('waffle_cord_grommet', grommetGeo, matRubber);
  grommet.rotation.x = -Math.PI * 0.5;
  grommet.position.set(L.bodyW * 0.28, L.footH + 0.024 * S, -L.bodyD * 0.5 + 0.004 * S);
  animGroup.add(grommet);
  grommetGeo.dispose();

  const cordGeo = makeTaperedTube([
    [L.bodyW * 0.28, L.footH + 0.024 * S, -L.bodyD * 0.5 - 0.014 * S],
    [L.bodyW * 0.34, L.footH + 0.010 * S, -L.bodyD * 0.5 - 0.055 * S],
    [L.bodyW * 0.44, L.rCord + 0.004 * S, -L.bodyD * 0.5 - 0.068 * S],
    [L.bodyW * 0.48, L.rCord + 0.004 * S, -L.bodyD * 0.5 - 0.020 * S]
  ], L.rCord, 14, 8, { profile: 'round', capEnds: true });
  const cordMesh = makeMesh('waffle_power_cord', cordGeo, matRubber);
  animGroup.add(cordMesh);
  cordGeo.dispose();

  // --- 4. Lower Cast-Iron Waffle Grid Plate ---
  let lowerPlateMesh;
  if (isRound) {
    const rPlateGeo = makeLatheProfile([
      [0, 0], [L.rPlate, 0], [L.rPlate, L.plateThick], [0, L.plateThick]
    ], 28);
    lowerPlateMesh = markNamedPart(makeMesh('waffle_plate_lower', rPlateGeo, matIron));
    lowerPlateMesh.position.set(0, L.plateBotY - L.plateThick * 0.5, 0);
    animGroup.add(lowerPlateMesh);
    rPlateGeo.dispose();
  } else {
    const sqPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(
      L.bodyW - 0.056 * S, L.plateThick, L.bodyD - 0.056 * S, 0.006 * S, 1, 2.4
    ));
    lowerPlateMesh = markNamedPart(makeMesh('waffle_plate_lower', sqPlateGeo, matIron));
    lowerPlateMesh.position.set(0, L.plateBotY, 0);
    animGroup.add(lowerPlateMesh);
    sqPlateGeo.dispose();
  }

  // Lower grid raised nubs (4x4 Belgian grid, clipped to circle for round_classic)
  const nubSize = 0.036 * S;
  const nubH = 0.012 * S;
  const nubPitch = 0.056 * S;
  const nubGeo = bakeConvexEdgeHighlight(makeRoundedBox(nubSize, nubH, nubSize, 0.004 * S, 1, 2.5, 0.76));
  const gridCoords = [-1.5, -0.5, 0.5, 1.5];
  for (const [ix, gx] of gridCoords.entries()) {
    for (const [iz, gz] of gridCoords.entries()) {
      const nx = gx * nubPitch;
      const nz = gz * nubPitch;
      if (isRound && Math.hypot(nx, nz) > L.rPlate - nubSize * 0.62) continue;
      const nub = makeMesh(`waffle_lower_nub_${ix}_${iz}`, nubGeo, matIron);
      nub.position.set(nx, L.plateBotY + L.plateThick * 0.5 + nubH * 0.42, nz);
      animGroup.add(nub);
    }
  }

  // --- 5. Optional Cooked Golden Belgian Waffle + Butter & Syrup ---
  if (hasWaffle) {
    const wThick = 0.019 * S;
    let waffleBaseMesh;
    if (isRound) {
      const rwGeo = makeLatheProfile([
        [0, 0],
        [L.rPlate * 0.88, 0],
        [L.rPlate * 0.92, wThick * 0.5],
        [L.rPlate * 0.86, wThick],
        [0, wThick]
      ], 28);
      waffleBaseMesh = markNamedPart(makeMesh('cooked_waffle_body', rwGeo, matWaffle));
      waffleBaseMesh.position.set(0, L.waffleY - wThick * 0.5, 0);
      animGroup.add(waffleBaseMesh);
      rwGeo.dispose();
    } else {
      const sqWaffleW = L.bodyW - 0.082 * S;
      const sqWaffleD = L.bodyD - 0.082 * S;
      const swGeo = makeRoundedBox(sqWaffleW, wThick, sqWaffleD, 0.008 * S, 2, 2.3);
      waffleBaseMesh = markNamedPart(makeMesh('cooked_waffle_body', swGeo, matWaffle));
      waffleBaseMesh.position.set(0, L.waffleY, 0);
      animGroup.add(waffleBaseMesh);
      swGeo.dispose();
    }

    // Criss-cross golden waffle ridges on top face
    const ridgeSpan = isRound ? L.rPlate * 1.58 : (L.bodyW - 0.098 * S);
    const ridgeD = isRound ? L.rPlate * 1.58 : (L.bodyD - 0.098 * S);
    const ridgeXGeo = makeRoundedBox(ridgeSpan, 0.006 * S, 0.011 * S, 0.002 * S, 1, 2.4);
    const ridgeZGeo = makeRoundedBox(0.011 * S, 0.0065 * S, ridgeD, 0.002 * S, 1, 2.4);
    for (const [ri, rOff] of [-1, 0, 1].entries()) {
      const rx = makeMesh(`waffle_ridge_x_${ri + 1}`, ridgeXGeo, matWaffleCrust);
      rx.position.set(0, L.waffleY + wThick * 0.5 + 0.0018 * S, rOff * nubPitch);
      animGroup.add(rx);

      const rz = makeMesh(`waffle_ridge_z_${ri + 1}`, ridgeZGeo, matWaffleCrust);
      rz.position.set(rOff * nubPitch, L.waffleY + wThick * 0.5 + 0.0022 * S, 0);
      animGroup.add(rz);
    }
    ridgeXGeo.dispose();
    ridgeZGeo.dispose();

    // Glossy maple syrup glaze & melting butter pat
    const syrupGeo = makeLatheProfile([
      [0, 0], [0.056 * S, 0], [0.054 * S, 0.004 * S], [0, 0.005 * S]
    ], 18);
    const syrupMesh = makeMesh('waffle_syrup_glaze', syrupGeo, matSyrup);
    syrupMesh.position.set(0.006 * S, L.waffleY + wThick * 0.5 + 0.003 * S, -0.004 * S);
    animGroup.add(syrupMesh);
    syrupGeo.dispose();

    const butterGeo = makeRoundedBox(0.044 * S, 0.016 * S, 0.044 * S, 0.0045 * S, 2, 2.35, 0.90);
    const butterMesh = markNamedPart(makeMesh('waffle_butter_pat', butterGeo, matButter));
    butterMesh.position.set(0.004 * S, L.waffleY + wThick * 0.5 + 0.012 * S, -0.002 * S);
    butterMesh.rotation.set((rand() - 0.5) * 0.08, 0.38, (rand() - 0.5) * 0.08);
    animGroup.add(butterMesh);
    butterGeo.dispose();
  }

  // --- 6. Hinged Clamshell Upper Lid (Zeroed Rest Pose) ---
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.52, 0, 0] });

  let lidMesh;
  if (isRound) {
    const rLidGeo = makeLatheProfile([
      [0, 0.004 * S],
      [L.rBody * 0.99, 0.004 * S],
      [L.rBody, L.lidH * 0.35],
      [L.rBody * 0.92, L.lidH * 0.82],
      [L.rBody * 0.72, L.lidH],
      [0, L.lidH]
    ], 32);
    lidMesh = markNamedPart(makeMesh('waffle_lid_shell', rLidGeo, matBody));
    lidMesh.position.set(0, 0, L.lidCenterZ);
    lidOffset.add(lidMesh);
    rLidGeo.dispose();
  } else {
    const sqLidGeo = makeRoundedBox(L.bodyW, L.lidH, L.bodyD, 0.016 * S, 2, 2.35, 0.90);
    lidMesh = markNamedPart(makeMesh('waffle_lid_shell', sqLidGeo, matBody));
    lidMesh.position.set(0, L.lidH * 0.5 + 0.004 * S, L.lidCenterZ);
    lidOffset.add(lidMesh);
    sqLidGeo.dispose();
  }

  // Chrome hinge arms bridging lid shell cleanly to hinge knuckles
  for (const sx of [-1, 1]) {
    const arm = makeStrutBetween(
      `waffle_lid_hinge_arm_${sx > 0 ? 'l' : 'r'}`,
      [sx * hingeSpanX, 0, 0],
      [sx * hingeSpanX, L.lidH * 0.45, L.lidCenterZ - L.bodyD * 0.34],
      0.010 * S, matTrim, { embed: 0.012 * S, parent: lidOffset }
    );
    arm.castShadow = true;
  }

  // Top chrome racing stripes (Top-down visual polish)
  const stripeLen = isRound ? L.rBody * 1.48 : L.bodyD * 0.80;
  const stripeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.008 * S, stripeLen, 0.003 * S, 1, 2.4));
  for (const sx of [-1, 1]) {
    const stripe = makeMesh(`waffle_lid_stripe_${sx > 0 ? 'l' : 'r'}`, stripeGeo, matTrim);
    stripe.position.set(sx * 0.058 * S, L.lidH + 0.004 * S, L.lidCenterZ);
    lidOffset.add(stripe);
  }
  stripeGeo.dispose();

  // Top retro circular thermometer medallion & gauge decal
  const rMedallion = 0.046 * S;
  const medallionGeo = makeLatheProfile([
    [0, 0],
    [rMedallion, 0],
    [rMedallion, 0.009 * S],
    [rMedallion * 0.90, 0.013 * S],
    [0, 0.013 * S]
  ], 24);
  const medallionMesh = markNamedPart(makeMesh('waffle_top_gauge_bezel', medallionGeo, matTrim));
  medallionMesh.position.set(0, L.lidH + 0.002 * S, L.lidCenterZ);
  lidOffset.add(medallionMesh);
  medallionGeo.dispose();

  const matGaugeDecal = makeCanvasDecal('mat_waffle_gauge_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#3A414A';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.43, Math.PI * 0.85, Math.PI * 2.15);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.43, Math.PI * 1.70, Math.PI * 2.15);
    ctx2d.stroke();
    ctx2d.fillStyle = '#2D3138';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('BAKE', cx, cy + 54, 140);
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx + 52, cy - 42);
    ctx2d.stroke();
    ctx2d.fillStyle = '#3A414A';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 14, 0, Math.PI * 2);
    ctx2d.fill();
  }, { size: 256, clipCircle: true, roughness: 0.24, metalness: 0.12 });
  mountSurfaceDecal('waffle_top_gauge_face', medallionMesh, matGaugeDecal, [rMedallion * 1.62, rMedallion * 1.62], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  // Upper cast-iron waffle plate & downward-facing grid nubs
  if (isRound) {
    const rUpPlateGeo = makeLatheProfile([
      [0, 0], [L.rPlate * 0.98, 0], [L.rPlate * 0.98, L.plateThick * 0.85], [0, L.plateThick * 0.85]
    ], 28);
    const upPlate = makeMesh('waffle_plate_upper', rUpPlateGeo, matIron);
    upPlate.position.set(0, -0.002 * S, L.lidCenterZ);
    lidOffset.add(upPlate);
    rUpPlateGeo.dispose();
  } else {
    const sqUpPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(
      L.bodyW - 0.062 * S, L.plateThick * 0.85, L.bodyD - 0.062 * S, 0.005 * S, 1, 2.4
    ));
    const upPlate = makeMesh('waffle_plate_upper', sqUpPlateGeo, matIron);
    upPlate.position.set(0, 0.004 * S, L.lidCenterZ);
    lidOffset.add(upPlate);
    sqUpPlateGeo.dispose();
  }

  for (const [ix, gx] of gridCoords.entries()) {
    for (const [iz, gz] of gridCoords.entries()) {
      const nx = gx * nubPitch;
      const nz = gz * nubPitch;
      if (isRound && Math.hypot(nx, nz) > L.rPlate - nubSize * 0.65) continue;
      const unub = makeMesh(`waffle_upper_nub_${ix}_${iz}`, nubGeo, matIron);
      unub.rotation.x = Math.PI;
      unub.position.set(nx, -0.005 * S, L.lidCenterZ + nz);
      lidOffset.add(unub);
    }
  }
  nubGeo.dispose();

  // Front cool-touch handle bar on upper lid
  const handleSpanX = 0.088 * S;
  const handleFrontZ = L.lidCenterZ + L.bodyD * 0.5 + 0.056 * S;
  for (const sx of [-1, 1]) {
    const stanchion = makeStrutBetween(
      `waffle_handle_arm_${sx > 0 ? 'l' : 'r'}`,
      [sx * handleSpanX, L.lidH * 0.42, L.lidCenterZ + L.bodyD * 0.42],
      [sx * handleSpanX, L.lidH * 0.34, handleFrontZ],
      0.009 * S, matTrim, { embed: 0.012 * S, parent: lidOffset }
    );
    stanchion.castShadow = true;
  }
  const handleGripGeo = bakeConvexEdgeHighlight(makeRoundedBox(handleSpanX * 2.25, 0.024 * S, 0.028 * S, 0.009 * S, 2, 2.35));
  const handleGrip = markNamedPart(makeMesh('waffle_lid_handle', handleGripGeo, matRubber));
  handleGrip.position.set(0, L.lidH * 0.34, handleFrontZ);
  lidOffset.add(handleGrip);
  handleGripGeo.dispose();

  // --- 7. Sockets & Colliders ---
  addSocket('interior_socket', animGroup, [0, L.plateBotY + 0.016 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + 0.018 * S, L.lidCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(baseMesh, {
    name: 'col_waffle_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(lidMesh, {
    name: 'col_waffle_lid',
    type: 'box',
    parentNode: lidOffset,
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