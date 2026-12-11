// Asset: tactical_steel_target | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Spring-Loaded AR500 Reactive Silhouette Target
// Features: Bolted H-frame base, AR500 ricochet skirt, knockdown lever_pivot, optional hostage paddle_pivot, hit-sensor telemetry pod

export const meta = {
  id: 'tactical_steel_target',
  name: 'Tactical Steel Target',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.58,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'reactive_target', 'hinge_knockdown', 'customizable_colorway'],
  sceneTags: ['tactical', 'target', 'steel', 'range', 'training', 'trigger', 'industrial'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Front base deck mount for range timer, sensor puck, or sandbag weight',
    slot_2: 'Moving center-of-mass bullseye anchor on target plate for spark or impact VFX',
    top_stack: 'Top crown of silhouette head for status beacons or small indicator flags'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'range_cobalt',
      options: ['range_cobalt', 'desert_ops', 'hazard_amber']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    targetHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.55,
      min: 1.20,
      max: 1.85,
      step: 0.05
    },
    hasHostagePaddle: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    knockdownAmount: {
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
      label: 'Cobalt AR500 Range Target',
      values: { colorway: 'range_cobalt', accentColor: '', targetHeight: 1.55, hasHostagePaddle: true, knockdownAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Desert Popper',
      values: { colorway: 'desert_ops', accentColor: '', targetHeight: 1.25, hasHostagePaddle: false, knockdownAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Heavy Hazard Range Rig',
      values: { colorway: 'hazard_amber', accentColor: '', targetHeight: 1.85, hasHostagePaddle: true, knockdownAmount: 0.2, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Night Ops Hit-Triggered',
      values: { colorway: 'range_cobalt', accentColor: '#00E5FF', targetHeight: 1.60, hasHostagePaddle: true, knockdownAmount: 0.7, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Mid-Tilt Solo Silhouette',
      values: { colorway: 'desert_ops', accentColor: '#FF9E2C', targetHeight: 1.45, hasHostagePaddle: false, knockdownAmount: 0.4, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'tactical_ammo_crate',
    'ballistic_sandbag_wall',
    'range_shot_timer',
    'dueling_tree_target'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['range_cobalt', 'desert_ops', 'hazard_amber'], 'range_cobalt');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const targetHeight = clamp(options.targetHeight, 1.20, 1.85, 1.55);
  const hasHostagePaddle = options.hasHostagePaddle !== undefined ? Boolean(options.hasHostagePaddle) : true;
  const knockdownAmount = clamp(options.knockdownAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, targetHeight, hasHostagePaddle, knockdownAmount, nightMode, scale: scaleVal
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
    range_cobalt: { frame: '#343B46', plate: '#E4EAF2', accent: '#2F6FD6', steel: '#B8C4D0', rubber: '#272B32', led: '#00E5FF' },
    desert_ops:   { frame: '#5A5143', plate: '#E8DFCA', accent: '#C86D2D', steel: '#AEB5BC', rubber: '#2D2924', led: '#FF9E2C' },
    hazard_amber: { frame: '#2E333B', plate: '#F0B63A', accent: '#D13B3B', steel: '#BCC6D1', rubber: '#22252A', led: '#FF3B6B' }
  };
  const pal = PALETTES[colorway] || PALETTES.range_cobalt;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const totalH = targetHeight * S;
  const padH = 0.022 * S;
  const skidW = 0.088 * S;
  const skidH = 0.056 * S;
  const skidD = 0.76 * S;
  const skidHalfX = 0.30 * S;
  const skidCenterY = padH + skidH * 0.5;
  const crossW = skidHalfX * 2 - skidW * 0.4;
  const hingeY = padH + skidH + 0.135 * S;
  const hingeZ = -0.02 * S;
  const clevisHalfX = 0.105 * S;

  const spineLen = Math.max(0.32 * S, totalH * 0.30);
  const plateW = 0.46 * S;
  const plateH = Math.max(0.56 * S, totalH - hingeY - spineLen * 0.65);
  const plateThick = 0.032 * S;
  const plateCenterY = spineLen * 0.62 + plateH * 0.48;
  const topStackY = spineLen * 0.62 + plateH + 0.028 * S;
  const rPaddle = 0.098 * S;
  const rPin = 0.020 * S;
  const rBolt = 0.013 * S;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.7, 2.45);

  const L = strictLayout({
    S, totalH, padH, skidW, skidH, skidD, skidHalfX, skidCenterY, crossW,
    hingeY, hingeZ, clevisHalfX, spineLen, plateW, plateH, plateThick,
    plateCenterY, topStackY, rPaddle, rPin, rBolt, smooth
  });

  const matFrame = makeMat('mat_target_frame', 'primary_surface', {
    color: pal.frame, roughness: 0.56, metalness: 0.32, hdrMetalness: 0.58,
    microKind: 'panel_lines', weathering: 'subtle'
  });
  const matPlate = makeMat('mat_target_plate', 'primary_surface', {
    color: pal.plate, roughness: 0.44, metalness: 0.24, hdrMetalness: 0.45,
    microKind: 'metal', weathering: 'subtle'
  });
  const matAccent = makeMat('mat_target_accent', 'secondary_trim', {
    color: pal.accent, roughness: 0.38, metalness: 0.18, hdrMetalness: 0.36,
    weathering: 'subtle'
  });
  const matSteel = makeMat('mat_target_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90,
    microKind: 'metal'
  });
  const matRubber = makeMat('mat_target_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02,
    microKind: 'rubber'
  });
  const matLed = makeMat('mat_target_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.12,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.20,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.20,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.range_cobalt;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_target_frame) matByName.mat_target_frame.color.set(p.frame);
    if (matByName.mat_target_plate) matByName.mat_target_plate.color.set(p.plate);
    if (matByName.mat_target_accent) matByName.mat_target_accent.color.set(p.accent);
    if (matByName.mat_target_steel) matByName.mat_target_steel.color.set(p.steel);
    if (matByName.mat_target_rubber) matByName.mat_target_rubber.color.set(p.rubber);
    if (matByName.mat_target_led) {
      matByName.mat_target_led.color.set(lHex);
      setDayEmissive(matByName.mat_target_led, lHex, 0.20);
      setNightEmissive(matByName.mat_target_led, lHex, 1.45);
    }
  });

  // ---- 1. Heavy Bolted H-Frame Base & Ricochet Deflector ----
  const baseNodes = [];
  const skidGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.skidW, L.skidH, L.skidD, 0.012 * S, 2, L.smooth));
  const padGeo = makeRoundedBox(L.skidW * 1.12, L.padH, 0.14 * S, 0.008 * S, 1, 2.4);
  const boltGeo = makeLatheProfile([
    [0, 0], [L.rBolt, 0], [L.rBolt, 0.010 * S], [L.rBolt * 0.72, 0.014 * S], [0, 0.014 * S]
  ], 6);

  for (const sx of [-1, 1]) {
    const side = sx > 0 ? 'l' : 'r';
    const skid = markNamedPart(makeMesh(`base_skid_${side}`, skidGeo, matFrame));
    skid.position.set(sx * L.skidHalfX, L.skidCenterY, 0);
    animGroup.add(skid);
    baseNodes.push(skid);

    for (const sz of [-1, 1]) {
      const endTag = sz > 0 ? 'f' : 'b';
      const pad = makeMesh(`rubber_pad_${side}_${endTag}`, padGeo, matRubber);
      pad.position.set(sx * L.skidHalfX, L.padH * 0.5, sz * (L.skidD * 0.5 - 0.075 * S));
      animGroup.add(pad);
      baseNodes.push(pad);

      const stakeBolt = makeMesh(`skid_bolt_${side}_${endTag}`, boltGeo, matSteel);
      stakeBolt.position.set(sx * L.skidHalfX, L.padH + L.skidH - 0.002 * S, sz * (L.skidD * 0.5 - 0.075 * S));
      animGroup.add(stakeBolt);
    }
  }
  skidGeo.dispose();
  padGeo.dispose();

  const crossGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.crossW, L.skidH * 0.96, 0.22 * S, 0.012 * S, 2, L.smooth));
  const crossMesh = markNamedPart(makeMesh('base_crossbeam', crossGeo, matFrame));
  crossMesh.position.set(0, L.skidCenterY, L.hingeZ);
  animGroup.add(crossMesh);
  baseNodes.push(crossMesh);
  crossGeo.dispose();

  const frontTieGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.crossW * 0.94, L.skidH * 0.68, 0.085 * S, 0.010 * S, 1, 2.5));
  const frontTie = makeMesh('base_front_tie', frontTieGeo, matFrame);
  frontTie.position.set(0, L.padH + L.skidH * 0.36, L.skidD * 0.32);
  animGroup.add(frontTie);
  baseNodes.push(frontTie);
  frontTieGeo.dispose();

  // Angled AR500 ricochet deflector skirt protecting hinge mechanism
  const skirtProfile = [
    [-0.14 * S, 0],
    [0.14 * S, 0],
    [0.09 * S, 0.165 * S],
    [-0.08 * S, 0.195 * S]
  ];
  const skirtGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(skirtProfile, 0.30 * S, 0.008 * S, {
    axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2
  }));
  const skirtMesh = markNamedPart(makeMesh('ricochet_skirt', skirtGeo, matAccent));
  skirtMesh.position.set(0, L.padH + L.skidH * 0.48, L.hingeZ + 0.175 * S);
  animGroup.add(skirtMesh);
  baseNodes.push(skirtMesh);
  skirtGeo.dispose();

  for (const sx of [-1, 1]) {
    const sBolt = makeMesh(`skirt_bolt_${sx > 0 ? 'l' : 'r'}`, boltGeo, matSteel);
    sBolt.rotation.x = 0.62;
    sBolt.position.set(sx * 0.095 * S, L.padH + L.skidH * 0.48 + 0.13 * S, L.hingeZ + 0.255 * S);
    animGroup.add(sBolt);
  }

  // Twin clevis upright brackets + horizontal stainless hinge axle
  const clevisPts = [
    [-0.11 * S, 0],
    [0.095 * S, 0],
    [0.068 * S, 0.165 * S],
    [0.032 * S, 0.195 * S],
    [-0.032 * S, 0.195 * S],
    [-0.075 * S, 0.160 * S]
  ];
  const clevisGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(clevisPts, 0.034 * S, 0.006 * S, {
    axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2
  }));
  for (const sx of [-1, 1]) {
    const clevis = markNamedPart(makeMesh(`hinge_clevis_${sx > 0 ? 'l' : 'r'}`, clevisGeo, matFrame));
    clevis.position.set(sx * L.clevisHalfX, L.padH + L.skidH * 0.85, L.hingeZ);
    animGroup.add(clevis);
    baseNodes.push(clevis);
  }
  clevisGeo.dispose();

  const axleHalfLen = L.clevisHalfX + 0.046 * S;
  const axleGeo = makeLatheProfile([
    [0, -axleHalfLen],
    [L.rPin * 1.28, -axleHalfLen],
    [L.rPin * 1.28, -axleHalfLen + 0.016 * S],
    [L.rPin, -axleHalfLen + 0.016 * S],
    [L.rPin, axleHalfLen - 0.016 * S],
    [L.rPin * 1.28, axleHalfLen - 0.016 * S],
    [L.rPin * 1.28, axleHalfLen],
    [0, axleHalfLen]
  ], 14);
  const axleMesh = markNamedPart(makeMesh('hinge_axle_pin', axleGeo, matSteel));
  axleMesh.rotation.z = -Math.PI * 0.5;
  axleMesh.position.set(0, L.hingeY, L.hingeZ);
  animGroup.add(axleMesh);
  axleGeo.dispose();

  // Rear helical recoil springs + rubber knockdown stop bumper (back-3/4 richness)
  for (const sx of [-1, 1]) {
    const side = sx > 0 ? 'l' : 'r';
    const coilPts = [];
    const turns = 4;
    const steps = 28;
    const rCoil = 0.028 * S;
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const ang = t * turns * Math.PI * 2;
      coilPts.push([
        sx * (L.clevisHalfX * 0.52) + Math.cos(ang) * rCoil * 0.45,
        L.hingeY - 0.04 * S - t * 0.08 * S + Math.sin(ang) * rCoil * 0.75,
        L.hingeZ - 0.045 * S - t * 0.14 * S
      ]);
    }
    const springGeo = makeTaperedTube(coilPts, 0.0085 * S, 24, 6);
    const springMesh = makeMesh(`recoil_spring_${side}`, springGeo, matSteel);
    animGroup.add(springMesh);
    springGeo.dispose();

    const rearBrace = makeStrutBetween(
      `rear_gusset_${side}`,
      [sx * L.clevisHalfX, L.hingeY - 0.05 * S, L.hingeZ - 0.04 * S],
      [sx * (L.skidHalfX - 0.01 * S), L.skidCenterY + 0.01 * S, -L.skidD * 0.34],
      [0.014 * S, 0.016 * S],
      matFrame,
      { embed: 0.018 * S, parent: animGroup }
    );
    baseNodes.push(rearBrace);
  }

  const rearBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.crossW * 0.96, 0.048 * S, 0.068 * S, 0.009 * S, 1, 2.5));
  const rearBar = makeMesh('rear_stop_bar', rearBarGeo, matFrame);
  rearBar.position.set(0, L.padH + L.skidH * 0.62, -L.skidD * 0.36);
  animGroup.add(rearBar);
  baseNodes.push(rearBar);
  rearBarGeo.dispose();

  const bumperGeo = makeRoundedBox(0.14 * S, 0.052 * S, 0.072 * S, 0.014 * S, 2, 2.4);
  const bumperMesh = markNamedPart(makeMesh('rear_rubber_bumper', bumperGeo, matRubber));
  bumperMesh.position.set(0, L.padH + L.skidH * 0.62 + 0.044 * S, -L.skidD * 0.36);
  animGroup.add(bumperMesh);
  bumperGeo.dispose();

  // Asymmetric focal accent: Side-mounted ballistic hit-sensor telemetry pod on right skid
  const podW = 0.115 * S;
  const podH = 0.135 * S;
  const podD = 0.145 * S;
  const podGeo = makeRecessedPanel(podW, podH, podD, 0.016 * S, 0.018 * S, 0.008 * S, { upAxis: '+z' });
  const podMesh = markNamedPart(makeMesh('hit_sensor_pod', podGeo, matFrame));
  podMesh.position.set(-L.skidHalfX, L.padH + L.skidH + podH * 0.46, 0.10 * S);
  animGroup.add(podMesh);
  baseNodes.push(podMesh);
  podGeo.dispose();

  const matTelemetry = makeCanvasDecal('mat_sensor_screen', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#111822';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('HIT-LINK', w * 0.5, h * 0.36, w - 28);
    ctx2d.fillStyle = '#F2B83B';
    ctx2d.font = 'bold 34px monospace';
    ctx2d.fillText('AR-500', w * 0.5, h * 0.72, w - 28);
  }, {
    width: 256, height: 256, roughness: 0.22, metalness: 0.10, transparent: false,
    dayEmissive: '#00E5FF', dayEmissiveIntensity: 0.14,
    nightEmissive: '#00E5FF', nightEmissiveIntensity: 0.85, nightUseAccent: true
  });
  mountSurfaceDecal('sensor_screen_decal', podMesh, matTelemetry, [podW * 0.66, podH * 0.64], {
    face: '+z',
    insideRecess: true,
    recessDepth: 0.014 * S,
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  const beaconGeo = makeLatheProfile([
    [0, 0], [0.022 * S, 0], [0.022 * S, 0.014 * S], [0.018 * S, 0.032 * S], [0.009 * S, 0.042 * S], [0, 0.044 * S]
  ], 12);
  const beaconMesh = markNamedPart(makeMesh('sensor_led_beacon', beaconGeo, matLed, false));
  beaconMesh.position.set(-L.skidHalfX, L.padH + L.skidH + podH * 0.94, 0.10 * S);
  animGroup.add(beaconMesh);
  beaconGeo.dispose();

  const antGeo = makeTaperedTube([
    [-L.skidHalfX - 0.035 * S, L.padH + L.skidH + podH * 0.88, 0.06 * S],
    [-L.skidHalfX - 0.045 * S, L.padH + L.skidH + podH + 0.16 * S, 0.04 * S]
  ], [0.007 * S, 0.0035 * S], 6, 6);
  const antMesh = makeMesh('sensor_antenna', antGeo, matRubber);
  animGroup.add(antMesh);
  antGeo.dispose();

  // ---- 2. Articulated Knockdown Lever Pivot & AR500 Silhouette Plate ----
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.hingeY, L.hingeZ], {
    role: 'target_knockdown',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-84, 4] },
    defaultOpenRatio: knockdownAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_knockdown_offset', {
    rot: [-knockdownAmount * 1.28, 0, 0]
  });

  // Heavy cylindrical hinge knuckle + vertical steel spine mast
  const knuckleGeo = makeLatheProfile([
    [0, -0.072 * S],
    [0.042 * S, -0.072 * S],
    [0.046 * S, -0.056 * S],
    [0.046 * S, 0.056 * S],
    [0.042 * S, 0.072 * S],
    [0, 0.072 * S]
  ], 14);
  const knuckleMesh = markNamedPart(makeMesh('target_hinge_knuckle', knuckleGeo, matFrame));
  knuckleMesh.rotation.z = -Math.PI * 0.5;
  leverOffset.add(knuckleMesh);
  knuckleGeo.dispose();

  const spineH = L.spineLen * 0.68 + L.plateH * 0.72;
  const spineGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, spineH, 0.046 * S, 0.009 * S, 2, L.smooth));
  const spineMesh = markNamedPart(makeMesh('target_spine_mast', spineGeo, matFrame));
  spineMesh.position.set(0, spineH * 0.5, -0.026 * S);
  leverOffset.add(spineMesh);
  spineGeo.dispose();

  // Rear structural mounting brackets clamping spine to target plate
  const clampBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.048 * S, 0.032 * S, 0.007 * S, 1, 2.5));
  for (const [idx, yFrac] of [[1, 0.24], [2, 0.62]]) {
    const cBar = makeMesh(`plate_rear_clamp_${idx}`, clampBarGeo, matFrame);
    cBar.position.set(0, L.spineLen * 0.62 + L.plateH * yFrac, -0.034 * S);
    leverOffset.add(cBar);

    for (const sx of [-1, 1]) {
      const rBoltMesh = makeMesh(`rear_clamp_bolt_${idx}_${sx > 0 ? 'l' : 'r'}`, boltGeo, matSteel);
      rBoltMesh.rotation.x = -Math.PI * 0.5;
      rBoltMesh.position.set(sx * 0.088 * S, L.spineLen * 0.62 + L.plateH * yFrac, -0.048 * S);
      leverOffset.add(rBoltMesh);
    }
  }
  clampBarGeo.dispose();

  // Iconic tactical IPSC silhouette AR500 steel plate
  const hw = L.plateW * 0.5;
  const hTorsoBot = L.spineLen * 0.62;
  const hTorsoShoulder = hTorsoBot + L.plateH * 0.64;
  const hNeckBot = hTorsoBot + L.plateH * 0.76;
  const hHeadTop = hTorsoBot + L.plateH;
  const neckHW = hw * 0.34;
  const headHW = hw * 0.42;

  const silhouettePts = [
    [-hw * 0.84, hTorsoBot],
    [hw * 0.84, hTorsoBot],
    [hw, hTorsoBot + L.plateH * 0.14],
    [hw, hTorsoShoulder],
    [neckHW, hNeckBot],
    [headHW, hNeckBot + L.plateH * 0.04],
    [headHW, hHeadTop - L.plateH * 0.04],
    [headHW * 0.78, hHeadTop],
    [-headHW * 0.78, hHeadTop],
    [-headHW, hHeadTop - L.plateH * 0.04],
    [-headHW, hNeckBot + L.plateH * 0.04],
    [-neckHW, hNeckBot],
    [-hw, hTorsoShoulder],
    [-hw, hTorsoBot + L.plateH * 0.14]
  ];
  const plateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(silhouettePts, L.plateThick, 0.006 * S, {
    axis: 'z', cornerRadius: 0.014 * S, bevelSegments: 2
  }));
  const plateMesh = markNamedPart(makeMesh('ar500_silhouette_plate', plateGeo, matPlate));
  plateMesh.position.set(0, 0, 0.006 * S);
  leverOffset.add(plateMesh);
  plateGeo.dispose();

  // Front armored brow hood + localized LED hit-indicator strip on head crown
  const browGeo = bakeConvexEdgeHighlight(makeRoundedBox(headHW * 1.65, 0.026 * S, 0.048 * S, 0.006 * S, 1, 2.6));
  const browMesh = makeMesh('head_led_hood', browGeo, matFrame);
  browMesh.position.set(0, hHeadTop + 0.010 * S, 0.008 * S);
  leverOffset.add(browMesh);
  browGeo.dispose();

  const ledStripGeo = makeRoundedBox(headHW * 1.25, 0.012 * S, 0.016 * S, 0.004 * S, 1, 2.2);
  const ledStripMesh = markNamedPart(makeMesh('head_hit_led_strip', ledStripGeo, matLed, false));
  ledStripMesh.position.set(0, hHeadTop + 0.002 * S, 0.028 * S);
  leverOffset.add(ledStripMesh);
  ledStripGeo.dispose();

  // Front carriage bolts securing target plate to rear spine
  for (const [bIdx, yFrac] of [[1, 0.16], [2, 0.70]]) {
    const fBolt = makeMesh(`plate_front_bolt_${bIdx}`, boltGeo, matSteel);
    fBolt.rotation.x = Math.PI * 0.5;
    fBolt.position.set(0, hTorsoBot + L.plateH * yFrac, 0.006 * S + L.plateThick * 0.5 - 0.001 * S);
    leverOffset.add(fBolt);
  }

  // Crisp 512px front tactical scoring zone decal
  const matTargetFront = makeCanvasDecal('mat_target_scoring_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#1E2530';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(42, 34, w - 84, h - 68);

    // Inner A-zone rectangle
    ctx2d.strokeStyle = '#D13B3B';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(118, 92, w - 236, h - 184);

    // Center bullseye rings
    const cx = w * 0.5;
    const cy = h * 0.48;
    ctx2d.fillStyle = '#D13B3B';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 56, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = '#FFFFFF';
    ctx2d.lineWidth = 7;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 34, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.fillStyle = '#1E2530';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 12, 0, Math.PI * 2);
    ctx2d.fill();

    // Crosshair ticks
    ctx2d.strokeStyle = '#1E2530';
    ctx2d.lineWidth = 5;
    for (const [dx1, dy1, dx2, dy2] of [[-82, 0, -60, 0], [60, 0, 82, 0], [0, -82, 0, -60], [0, 60, 0, 82]]) {
      ctx2d.beginPath();
      ctx2d.moveTo(cx + dx1, cy + dy1);
      ctx2d.lineTo(cx + dx2, cy + dy2);
      ctx2d.stroke();
    }

    ctx2d.fillStyle = '#1E2530';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('A-ZONE', cx, h - 46, w - 120);
  }, { width: 512, height: 512, roughness: 0.46, metalness: 0.08 });

  const bullseyeLocalY = hTorsoBot + L.plateH * 0.40;
  mountSurfaceDecal('target_front_bullseye', plateMesh, matTargetFront, [L.plateW * 0.76, L.plateH * 0.54], {
    face: '+z',
    offsetUV: [0, bullseyeLocalY - (hTorsoBot + L.plateH * 0.5)],
    surfaceOffset: 0.0045 * S,
    parent: leverOffset
  });

  // Rear AR500 armor rating stencil decal for back-3/4 view polish
  const matRearStencil = makeCanvasDecal('mat_rear_stencil', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = 'rgba(26, 32, 42, 0.86)';
    ctx2d.fillRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = '#F2B83B';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(18, 18, w - 36, h - 36);
    ctx2d.fillStyle = '#F2B83B';
    ctx2d.font = 'bold 30px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('AR500 // 12MM', w * 0.5, h * 0.58, w - 52);
  }, { width: 256, height: 128, roughness: 0.55, metalness: 0.12 });
  mountSurfaceDecal('target_rear_stencil', plateMesh, matRearStencil, [L.plateW * 0.58, 0.10 * S], {
    face: '-z',
    offsetUV: [0, -L.plateH * 0.06],
    surfaceOffset: 0.0045 * S,
    parent: leverOffset
  });

  // ---- 3. Optional Articulated Swing-Out Bonus / Hostage Paddle ----
  if (hasHostagePaddle) {
    const paddlePivotY = hTorsoBot + L.plateH * 0.54;
    const paddlePivotX = hw + 0.014 * S;
    const paddlePivot = markNamedPart(mountPivotAtLocal('paddle_pivot', leverOffset, [paddlePivotX, paddlePivotY, -0.018 * S], {
      role: 'bonus_paddle_swing',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [-110, 110] },
      defaultOpenRatio: 0.0
    }));
    const paddleOffset = makeOffsetGroup(paddlePivot, 'paddle_swing_offset', { rot: [0, 0.14, 0] });

    const pCollarGeo = makeLatheProfile([
      [0, -0.036 * S], [0.022 * S, -0.036 * S], [0.022 * S, 0.036 * S], [0, 0.036 * S]
    ], 10);
    const pCollar = makeMesh('paddle_hinge_collar', pCollarGeo, matSteel);
    paddleOffset.add(pCollar);
    pCollarGeo.dispose();

    const pArmLen = L.rPaddle * 1.15;
    const pArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(pArmLen, 0.032 * S, 0.020 * S, 0.005 * S, 1, 2.5));
    const pArm = makeMesh('paddle_swing_arm', pArmGeo, matFrame);
    pArm.position.set(pArmLen * 0.5, 0, 0.006 * S);
    paddleOffset.add(pArm);
    pArmGeo.dispose();

    const pDiscGeo = makeLatheProfile([
      [0, -0.012 * S],
      [L.rPaddle * 0.94, -0.012 * S],
      [L.rPaddle, -0.007 * S],
      [L.rPaddle, 0.007 * S],
      [L.rPaddle * 0.94, 0.012 * S],
      [0, 0.012 * S]
    ], 20);
    const pDisc = markNamedPart(makeMesh('hostage_bonus_paddle', pDiscGeo, matAccent));
    pDisc.rotation.x = Math.PI * 0.5;
    pDisc.position.set(pArmLen + L.rPaddle * 0.72, 0, 0.016 * S);
    paddleOffset.add(pDisc);
    pDiscGeo.dispose();

    const matPaddleDecal = makeCanvasDecal('mat_paddle_ring_decal', (ctx2d, w, h) => {
      const cx = w * 0.5;
      const cy = h * 0.5;
      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, w * 0.44, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.fillStyle = '#1E2530';
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, w * 0.24, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.fillStyle = '#F2B83B';
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, w * 0.10, 0, Math.PI * 2);
      ctx2d.fill();
    }, { width: 256, height: 256, roughness: 0.42, metalness: 0.08, clipCircle: true });

    mountSurfaceDecal('paddle_front_ring', pDisc, matPaddleDecal, [L.rPaddle * 1.56, L.rPaddle * 1.56], {
      face: '+z',
      shape: 'circle',
      surfaceOffset: 0.0045 * S,
      parent: paddleOffset
    });

    const mountBracket = makeStrutBetween(
      'paddle_mount_lug',
      [hw - 0.04 * S, paddlePivotY, -0.018 * S],
      [paddlePivotX, paddlePivotY, -0.018 * S],
      [0.016 * S, 0.016 * S],
      matFrame,
      { embed: 0.014 * S, parent: leverOffset }
    );
    void mountBracket;
  }

  boltGeo.dispose();

  // ---- 4. Strongly-Bound Sockets & Analytical Colliders ----
  addSocket('slot_1', animGroup, [0, L.padH + L.skidH * 0.72, L.skidD * 0.32], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_2', leverOffset, [0, bullseyeLocalY, 0.006 * S + L.plateThick * 0.5 + 0.012 * S], [0, 0, 0], {
    accepts: ['vfx_impact', 'vfx_status']
  });
  addSocket('top_stack', leverOffset, [0, L.topStackY, 0.008 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });

  addCollider({
    name: 'col_target_base',
    type: 'box',
    parentNode: animGroup,
    center: [0, (L.padH + L.skidH + 0.16 * S) * 0.5, 0],
    halfExtents: [L.skidHalfX + L.skidW * 0.55, (L.padH + L.skidH + 0.16 * S) * 0.5, L.skidD * 0.52],
    layer: 'prop'
  });
  addAutoCollider(leverOffset, {
    name: 'col_target_plate',
    type: 'box',
    parentNode: leverOffset,
    pad: 0.01 * S,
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