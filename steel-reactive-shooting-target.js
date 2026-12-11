// Asset: steel_reactive_shooting_target | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Reactive AR500 steel knockdown shooting target with spring-loaded hinge, blast deflector, optional side paddles, and LED hit beacon.
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'steel_reactive_shooting_target',
  name: 'Steel Reactive Shooting Target',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'reactive_target', 'hit_trigger', 'customizable_colorway'],
  sceneTags: ['shooting_range', 'target', 'steel', 'reactive', 'trigger', 'tactical', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Center-mass front impact anchor on the reactive steel plate for hit sparks or status VFX',
    top_stack: 'Top mount on the side telemetry beacon housing for small range sensors or status indicators'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'tactical_range',
      options: ['tactical_range', 'hazard_yellow', 'steel_factory']
    },
    targetHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.15,
      min: 0.85,
      max: 1.45,
      step: 0.05
    },
    targetShape: {
      type: 'select',
      group: 'structure',
      default: 'ipsc_torso',
      options: ['ipsc_torso', 'pepper_popper', 'bullseye_gong']
    },
    hasSidePaddles: {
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
      label: 'Tactical IPSC Target',
      values: { colorway: 'tactical_range', targetHeight: 1.15, targetShape: 'ipsc_torso', hasSidePaddles: true, knockdownAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Range Gong',
      values: { colorway: 'steel_factory', targetHeight: 0.85, targetShape: 'bullseye_gong', hasSidePaddles: false, knockdownAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Heavy Pro Stage Target',
      values: { colorway: 'hazard_yellow', targetHeight: 1.45, targetShape: 'ipsc_torso', hasSidePaddles: true, knockdownAmount: 0.2, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Range Knockdown',
      values: { colorway: 'tactical_range', targetHeight: 1.15, targetShape: 'pepper_popper', hasSidePaddles: true, knockdownAmount: 0.7, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Hazard Pepper Popper',
      values: { colorway: 'hazard_yellow', targetHeight: 1.05, targetShape: 'pepper_popper', hasSidePaddles: false, knockdownAmount: 0.0, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'range_ammo_crate',
    'tactical_shooting_barricade',
    'digital_shot_timer_post',
    'steel_dueling_tree'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeTaperedTube, makeLatheProfile,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['tactical_range', 'hazard_yellow', 'steel_factory'], 'tactical_range');
  const targetHeight = clamp(options.targetHeight, 0.85, 1.45, 1.15);
  const targetShape = pick(options.targetShape, ['ipsc_torso', 'pepper_popper', 'bullseye_gong'], 'ipsc_torso');
  const hasSidePaddles = options.hasSidePaddles !== undefined ? Boolean(options.hasSidePaddles) : true;
  const knockdownAmount = clamp(options.knockdownAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, targetHeight, targetShape, hasSidePaddles, knockdownAmount, nightMode, scale: scaleVal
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
    tactical_range: { plate: '#F2EFE9', frame: '#3A414A', steel: '#B4C0CC', accent: '#E85D2A', rubber: '#272B31', glow: '#00E5FF' },
    hazard_yellow:  { plate: '#F2B830', frame: '#323840', steel: '#A8B4C0', accent: '#D63838', rubber: '#252930', glow: '#FF9E2C' },
    steel_factory:  { plate: '#C5CFD8', frame: '#48525E', steel: '#9AA6B4', accent: '#2F6FD6', rubber: '#2A2F36', glow: '#3FB950' }
  };
  const pal = PALETTES[colorway] || PALETTES.tactical_range;

  const S = scaleVal;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.65, 2.5);
  const skidW = 0.082 * S;
  const skidH = 0.044 * S;
  const skidL = 0.78 * S;
  const baseHalfW = 0.34 * S;
  const crossH = 0.056 * S;
  const crossD = 0.092 * S;
  const hingeY = skidH + 0.095 * S;
  const hingeZ = 0.04 * S;
  const stalkH = (targetHeight * 0.42) * S;
  const plateH = (targetShape === 'bullseye_gong' ? 0.44 : targetShape === 'pepper_popper' ? 0.56 : 0.60) * S;
  const plateW = (targetShape === 'bullseye_gong' ? 0.44 : targetShape === 'pepper_popper' ? 0.34 : 0.46) * S;
  const plateT = 0.028 * S;
  const plateCenterLocalY = stalkH + plateH * 0.46;
  const restCantRad = 0.07;
  const maxKnockdownRad = 1.24;
  const paddlePivotX = baseHalfW + 0.055 * S;
  const paddleY = skidH + 0.46 * S;
  const paddleZ = 0.02 * S;
  const rPaddle = 0.095 * S;
  const beaconX = -baseHalfW + 0.02 * S;
  const beaconZ = -skidL * 0.34;
  const beaconBaseY = skidH;
  const beaconH = 0.145 * S;
  const beaconTopY = beaconBaseY + beaconH + 0.075 * S;
  const rAxle = 0.022 * S;
  const rBolt = 0.013 * S;
  const rSpring = 0.036 * S;

  const L = strictLayout({
    S, smooth, skidW, skidH, skidL, baseHalfW, crossH, crossD,
    hingeY, hingeZ, stalkH, plateH, plateW, plateT, plateCenterLocalY,
    restCantRad, maxKnockdownRad,
    paddlePivotX, paddleY, paddleZ, rPaddle,
    beaconX, beaconZ, beaconBaseY, beaconH, beaconTopY,
    rAxle, rBolt, rSpring
  });

  const matPlate = makeMat('mat_target_plate', 'primary_surface', {
    color: pal.plate, roughness: 0.54, metalness: 0.20, hdrMetalness: 0.36,
    microKind: 'metal', weathering: 'subtle'
  });
  const matFrame = makeMat('mat_target_frame', 'secondary_trim', {
    color: pal.frame, roughness: 0.46, metalness: 0.38, hdrMetalness: 0.68,
    microKind: 'panel_lines', weathering: 'subtle'
  });
  const matSteel = makeMat('mat_target_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90,
    microKind: 'metal'
  });
  const matAccent = makeMat('mat_target_accent', 'cloth_accent', {
    color: pal.accent, roughness: 0.36, metalness: 0.24, hdrMetalness: 0.45
  });
  const matRubber = makeMat('mat_target_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matBeaconGlass = makeMat('mat_target_beacon_glass', 'glass_clear', {
    color: '#D8F2FF', roughness: 0.12, metalness: 0.10,
    transparent: true, opacity: 0.40, depthWrite: false
  });
  const matBeaconCore = makeMat('mat_target_beacon_core', 'emissive_core', {
    color: pal.glow, roughness: 0.14, metalness: 0.12,
    emissive: pal.glow, emissiveIntensity: nightMode ? 1.40 : 0.22,
    dayEmissive: pal.glow, dayEmissiveIntensity: 0.22,
    nightEmissive: pal.glow, nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.tactical_range;
    if (matByName.mat_target_plate) matByName.mat_target_plate.color.set(p.plate);
    if (matByName.mat_target_frame) matByName.mat_target_frame.color.set(p.frame);
    if (matByName.mat_target_steel) matByName.mat_target_steel.color.set(p.steel);
    if (matByName.mat_target_accent) matByName.mat_target_accent.color.set(p.accent);
    if (matByName.mat_target_rubber) matByName.mat_target_rubber.color.set(p.rubber);
    if (matByName.mat_target_beacon_core) {
      matByName.mat_target_beacon_core.color.set(p.glow);
      setDayEmissive(matByName.mat_target_beacon_core, p.glow, 0.22);
      setNightEmissive(matByName.mat_target_beacon_core, p.glow, 1.40);
    }
  });

  // ---- 1. Grounded Heavy Steel H-Frame Sled Base ----
  const baseGroup = animGroup;
  const skidGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.skidW, L.skidH, L.skidL, 0.010 * S, 2, L.smooth));
  const footPadGeo = makeRoundedBox(L.skidW * 1.24, 0.016 * S, 0.12 * S, 0.005 * S, 1, 2.8);
  const boltGeo = bakeConvexEdgeHighlight(new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.022 * S, 6));

  for (const sx of [-1, 1]) {
    const tagX = sx > 0 ? 'l' : 'r';
    const skid = markNamedPart(makeMesh(`base_skid_${tagX}`, skidGeo, matFrame));
    skid.position.set(sx * L.baseHalfW, L.skidH * 0.5, 0);
    baseGroup.add(skid);

    for (const sz of [-1, 1]) {
      const tagZ = sz > 0 ? 'f' : 'b';
      const pad = makeMesh(`base_pad_${tagX}_${tagZ}`, footPadGeo, matRubber);
      pad.position.set(sx * L.baseHalfW, 0.008 * S, sz * (L.skidL * 0.5 - 0.075 * S));
      baseGroup.add(pad);

      const bolt = makeMesh(`base_stake_${tagX}_${tagZ}`, boltGeo, matSteel);
      bolt.position.set(sx * L.baseHalfW, L.skidH + 0.007 * S, sz * (L.skidL * 0.5 - 0.075 * S));
      baseGroup.add(bolt);
    }
  }
  skidGeo.dispose();
  footPadGeo.dispose();

  const spanW = L.baseHalfW * 2 - L.skidW * 0.4;
  const frontCrossGeo = bakeConvexEdgeHighlight(makeRoundedBox(spanW, L.crossH, L.crossD, 0.010 * S, 2, L.smooth));
  const frontCross = markNamedPart(makeMesh('base_crossbeam_front', frontCrossGeo, matFrame));
  frontCross.position.set(0, L.skidH * 0.5 + 0.008 * S, L.skidL * 0.34);
  baseGroup.add(frontCross);
  frontCrossGeo.dispose();

  const midCrossGeo = bakeConvexEdgeHighlight(makeRoundedBox(spanW, L.crossH * 0.92, L.crossD * 1.15, 0.009 * S, 2, L.smooth));
  const midCross = makeMesh('base_crossbeam_mid', midCrossGeo, matFrame);
  midCross.position.set(0, L.skidH * 0.5 + 0.006 * S, L.hingeZ);
  baseGroup.add(midCross);
  midCrossGeo.dispose();

  const rearCrossGeo = bakeConvexEdgeHighlight(makeRoundedBox(spanW, L.crossH * 0.88, L.crossD * 0.92, 0.009 * S, 2, L.smooth));
  const rearCross = makeMesh('base_crossbeam_rear', rearCrossGeo, matFrame);
  rearCross.position.set(0, L.skidH * 0.5 + 0.005 * S, -L.skidL * 0.35);
  baseGroup.add(rearCross);
  rearCrossGeo.dispose();

  // Hazard stripe stencil decal on front crossbeam
  const matHazardDecal = makeCanvasDecal('mat_base_hazard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#E8B228';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#22262C';
    const stripeW = 22;
    for (let x = -h; x < w + h; x += stripeW * 2) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, h);
      ctx2d.lineTo(x + stripeW, h);
      ctx2d.lineTo(x + stripeW + h * 0.65, 0);
      ctx2d.lineTo(x + h * 0.65, 0);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#22262C';
    ctx2d.fillRect(w * 0.28, h * 0.16, w * 0.44, h * 0.68);
    ctx2d.strokeStyle = '#E8B228';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(w * 0.28 + 3, h * 0.16 + 3, w * 0.44 - 6, h * 0.68 - 6);
    ctx2d.fillStyle = '#F2EFE9';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('AR500', w * 0.5, h * 0.52, w * 0.38);
  }, { width: 256, height: 64, roughness: 0.48, metalness: 0.12 });

  mountSurfaceDecal('base_hazard_stencil', frontCross, matHazardDecal, [spanW * 0.72, L.crossH * 0.76], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: baseGroup
  });

  // ---- 2. Armored Front Blast Deflector Hood (Protects Hinge & Springs) ----
  const deflectorPts = [
    [-0.08 * S, 0.0],
    [0.08 * S, 0.0],
    [0.04 * S, 0.145 * S],
    [-0.055 * S, 0.165 * S],
    [-0.08 * S, 0.12 * S]
  ];
  const deflectorGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(deflectorPts, spanW * 0.78, 0.008 * S, {
    axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2
  }));
  const deflectorShield = markNamedPart(makeMesh('base_deflector_shield', deflectorGeo, matFrame));
  deflectorShield.position.set(0, L.skidH * 0.65, L.hingeZ + 0.18 * S);
  baseGroup.add(deflectorShield);
  deflectorGeo.dispose();

  for (const sx of [-1, 1]) {
    const defBolt = makeMesh(`deflector_bolt_${sx > 0 ? 'l' : 'r'}`, boltGeo, matSteel);
    defBolt.rotation.x = Math.PI * 0.32;
    defBolt.position.set(sx * spanW * 0.28, L.skidH * 0.65 + 0.115 * S, L.hingeZ + 0.235 * S);
    baseGroup.add(defBolt);
  }

  // ---- 3. Twin Trunnion Gussets, Hinge Axle & Torsion Reset Springs ----
  const trunnionPts = [
    [-0.085 * S, 0.0],
    [0.075 * S, 0.0],
    [0.052 * S, 0.135 * S],
    [-0.052 * S, 0.135 * S]
  ];
  const trunnionGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(trunnionPts, 0.032 * S, 0.006 * S, {
    axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2
  }));
  const trunnionX = 0.145 * S;
  for (const sx of [-1, 1]) {
    const trunnion = markNamedPart(makeMesh(`hinge_trunnion_${sx > 0 ? 'l' : 'r'}`, trunnionGeo, matFrame));
    trunnion.position.set(sx * trunnionX, L.skidH * 0.7, L.hingeZ);
    baseGroup.add(trunnion);
  }
  trunnionGeo.dispose();

  const axleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -trunnionX - 0.042 * S],
    [L.rAxle * 1.35, -trunnionX - 0.042 * S],
    [L.rAxle * 1.35, -trunnionX - 0.022 * S],
    [L.rAxle, -trunnionX - 0.018 * S],
    [L.rAxle, trunnionX + 0.018 * S],
    [L.rAxle * 1.35, trunnionX + 0.022 * S],
    [L.rAxle * 1.35, trunnionX + 0.042 * S],
    [0, trunnionX + 0.042 * S]
  ], 14));
  const hingeAxle = markNamedPart(makeMesh('hinge_axle_pin', axleGeo, matSteel));
  hingeAxle.rotation.z = -Math.PI * 0.5;
  hingeAxle.position.set(0, L.hingeY, L.hingeZ);
  baseGroup.add(hingeAxle);
  axleGeo.dispose();

  for (const sx of [-1, 1]) {
    const springPts = [];
    const turns = 4;
    const steps = 28;
    const xStart = sx * 0.052 * S;
    const xEnd = sx * (trunnionX - 0.024 * S);
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const ang = t * turns * Math.PI * 2;
      const x = xStart + (xEnd - xStart) * t;
      const y = L.hingeY + Math.cos(ang) * L.rSpring;
      const z = L.hingeZ + Math.sin(ang) * L.rSpring;
      springPts.push([x, y, z]);
    }
    const springGeo = makeTaperedTube(springPts, 0.0085 * S, 24, 6);
    const springMesh = makeMesh(`reset_spring_${sx > 0 ? 'l' : 'r'}`, springGeo, matSteel);
    baseGroup.add(springMesh);
    springGeo.dispose();
  }

  // ---- 4. Rear Rubber Knockdown Stopper & Bracing Struts (Back-3/4 Detail) ----
  const bumperCradleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, 0.055 * S, 0.095 * S, 0.008 * S, 2, L.smooth));
  const bumperCradle = makeMesh('rear_bumper_cradle', bumperCradleGeo, matFrame);
  bumperCradle.position.set(0, L.skidH + 0.028 * S, -L.skidL * 0.35);
  baseGroup.add(bumperCradle);
  bumperCradleGeo.dispose();

  const bumperPadGeo = makeRoundedBox(0.175 * S, 0.042 * S, 0.072 * S, 0.012 * S, 2, 2.3);
  const bumperPad = markNamedPart(makeMesh('rear_rubber_bumper', bumperPadGeo, matRubber));
  bumperPad.position.set(0, L.skidH + 0.068 * S, -L.skidL * 0.35);
  baseGroup.add(bumperPad);
  bumperPadGeo.dispose();

  for (const sx of [-1, 1]) {
    makeStrutBetween(
      `rear_brace_${sx > 0 ? 'l' : 'r'}`,
      [sx * trunnionX, L.hingeY - 0.015 * S, L.hingeZ - 0.025 * S],
      [sx * (L.baseHalfW * 0.72), L.skidH * 0.8, -L.skidL * 0.34],
      0.015 * S, matFrame, { embed: 0.018 * S, radialSeg: 8, parent: baseGroup }
    );
  }

  // ---- 5. Asymmetric Side Hit-Indicator Telemetry Beacon (Right Rear Outrigger) ----
  const beaconBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, L.beaconH, 0.135 * S, 0.012 * S, 2, L.smooth));
  const beaconBox = markNamedPart(makeMesh('telemetry_beacon_box', beaconBoxGeo, matFrame));
  beaconBox.position.set(L.beaconX, L.beaconBaseY + L.beaconH * 0.5 - 0.008 * S, L.beaconZ);
  baseGroup.add(beaconBox);
  beaconBoxGeo.dispose();

  const beaconCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.046 * S, 0], [0.046 * S, 0.018 * S], [0.038 * S, 0.024 * S], [0, 0.024 * S]
  ], 14));
  const beaconCollar = makeMesh('beacon_collar', beaconCollarGeo, matAccent);
  beaconCollar.position.set(L.beaconX, L.beaconBaseY + L.beaconH - 0.010 * S, L.beaconZ);
  baseGroup.add(beaconCollar);
  beaconCollarGeo.dispose();

  const beaconCoreGeo = makeLatheProfile([
    [0, 0], [0.024 * S, 0], [0.024 * S, 0.042 * S], [0.016 * S, 0.056 * S], [0, 0.060 * S]
  ], 12);
  const beaconCore = markNamedPart(makeMesh('beacon_led_core', beaconCoreGeo, matBeaconCore, false));
  beaconCore.position.set(L.beaconX, L.beaconBaseY + L.beaconH + 0.008 * S, L.beaconZ);
  baseGroup.add(beaconCore);
  beaconCoreGeo.dispose();

  const beaconDomeGeo = makeLatheProfile([
    [0, 0], [0.036 * S, 0], [0.036 * S, 0.048 * S], [0.028 * S, 0.066 * S], [0, 0.074 * S]
  ], 14);
  const beaconDome = makeMesh('beacon_glass_dome', beaconDomeGeo, matBeaconGlass, false);
  beaconDome.position.set(L.beaconX, L.beaconBaseY + L.beaconH + 0.008 * S, L.beaconZ);
  baseGroup.add(beaconDome);
  beaconDomeGeo.dispose();

  makeStrutBetween(
    'beacon_antenna',
    [L.beaconX - 0.036 * S, L.beaconBaseY + L.beaconH - 0.01 * S, L.beaconZ - 0.038 * S],
    [L.beaconX - 0.044 * S, L.beaconTopY + 0.11 * S, L.beaconZ - 0.046 * S],
    [0.008 * S, 0.004 * S], matSteel, { embed: 0.012 * S, radialSeg: 6, parent: baseGroup }
  );

  // ---- 6. Reactive Steel Target Assembly (Zeroed Hinge Pivot -> Preview Offset) ----
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.hingeY, L.hingeZ], {
    role: 'target_knockdown_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-78, 0] },
    defaultOpenRatio: knockdownAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_knockdown_offset', {
    rot: [L.restCantRad - knockdownAmount * L.maxKnockdownRad, 0, 0]
  });

  const collarGeo = bakeConvexEdgeHighlight(new THREE.CylinderGeometry(L.rAxle * 1.55, L.rAxle * 1.55, 0.088 * S, 14));
  const hingeCollar = makeMesh('target_hinge_collar', collarGeo, matSteel);
  hingeCollar.rotation.z = -Math.PI * 0.5;
  leverOffset.add(hingeCollar);
  collarGeo.dispose();

  const stalkGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, L.stalkH + 0.06 * S, 0.026 * S, 0.006 * S, 2, L.smooth));
  const stalkMesh = markNamedPart(makeMesh('target_stalk', stalkGeo, matSteel));
  stalkMesh.position.set(0, L.stalkH * 0.5 + 0.015 * S, 0);
  leverOffset.add(stalkMesh);
  stalkGeo.dispose();

  for (const sx of [-1, 1]) {
    makeStrutBetween(
      `stalk_gusset_${sx > 0 ? 'l' : 'r'}`,
      [sx * 0.036 * S, 0.01 * S, -0.012 * S],
      [sx * 0.022 * S, L.stalkH * 0.55, -0.010 * S],
      0.010 * S, matFrame, { embed: 0.012 * S, radialSeg: 6, parent: leverOffset }
    );
  }

  // Rear mounting spine behind the target plate (back-3/4 mechanical detail)
  const spineGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, L.plateH * 0.72, 0.024 * S, 0.006 * S, 2, L.smooth));
  const rearSpine = makeMesh('target_rear_spine', spineGeo, matFrame);
  rearSpine.position.set(0, L.plateCenterLocalY - 0.02 * S, -L.plateT * 0.5 - 0.008 * S);
  leverOffset.add(rearSpine);
  spineGeo.dispose();

  // Build hero reactive steel plate by selected targetShape
  let platePts = [];
  if (targetShape === 'bullseye_gong') {
    const rGong = L.plateW * 0.5;
    const segs = 24;
    for (let i = 0; i < segs; i++) {
      const a = (i / segs) * Math.PI * 2;
      platePts.push([Math.cos(a) * rGong, Math.sin(a) * rGong]);
    }
  } else if (targetShape === 'pepper_popper') {
    const hw = L.plateW * 0.5;
    const hh = L.plateH * 0.5;
    platePts = [
      [-hw * 0.42, -hh],
      [hw * 0.42, -hh],
      [hw * 0.62, hh * 0.12],
      [hw, hh * 0.38],
      [hw * 0.96, hh * 0.74],
      [hw * 0.56, hh],
      [-hw * 0.56, hh],
      [-hw * 0.96, hh * 0.74],
      [-hw, hh * 0.38],
      [-hw * 0.62, hh * 0.12]
    ];
  } else {
    const hw = L.plateW * 0.5;
    const hh = L.plateH * 0.5;
    platePts = [
      [-hw * 0.86, -hh],
      [hw * 0.86, -hh],
      [hw, -hh * 0.65],
      [hw, hh * 0.42],
      [hw * 0.62, hh * 0.64],
      [hw * 0.44, hh * 0.68],
      [hw * 0.42, hh],
      [-hw * 0.42, hh],
      [-hw * 0.44, hh * 0.68],
      [-hw * 0.62, hh * 0.64],
      [-hw, hh * 0.42],
      [-hw, -hh * 0.65]
    ];
  }

  const plateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(platePts, L.plateT, 0.006 * S, {
    axis: 'z', cornerRadius: targetShape === 'bullseye_gong' ? 0.002 * S : 0.016 * S, bevelSegments: 2
  }));
  const plateMesh = markNamedPart(makeMesh('target_steel_plate', plateGeo, matPlate));
  plateMesh.position.set(0, L.plateCenterLocalY, 0.008 * S);
  leverOffset.add(plateMesh);
  plateGeo.dispose();

  // Rear carriage bolts securing plate to spine
  for (const [bi, by] of [[1, -L.plateH * 0.24], [2, 0.0], [3, L.plateH * 0.22]]) {
    const pBolt = makeMesh(`plate_rear_bolt_${bi}`, boltGeo, matSteel);
    pBolt.rotation.x = Math.PI * 0.5;
    pBolt.position.set(0, L.plateCenterLocalY + by, -L.plateT * 0.5 - 0.018 * S);
    leverOffset.add(pBolt);
  }

  // Painted tactical bullseye / A-zone face decal on front of steel plate
  const isRoundFace = targetShape === 'bullseye_gong';
  const matTargetFace = makeCanvasDecal('mat_target_face_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    const cx = w * 0.5;
    const cy = h * 0.5;

    if (isRoundFace) {
      const maxR = Math.min(w, h) * 0.46;
      const rings = [
        [maxR, '#2B313A'],
        [maxR * 0.78, '#F2EFE9'],
        [maxR * 0.56, '#E85D2A'],
        [maxR * 0.34, '#F2EFE9'],
        [maxR * 0.16, '#E85D2A']
      ];
      for (const [r, col] of rings) {
        ctx2d.fillStyle = col;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
        ctx2d.fill();
      }
    } else {
      ctx2d.strokeStyle = '#2B313A';
      ctx2d.lineWidth = 10;
      ctx2d.strokeRect(w * 0.14, h * 0.12, w * 0.72, h * 0.76);
      ctx2d.strokeStyle = '#E85D2A';
      ctx2d.lineWidth = 8;
      ctx2d.strokeRect(w * 0.28, h * 0.24, w * 0.44, h * 0.46);
      ctx2d.fillStyle = '#E85D2A';
      ctx2d.beginPath();
      ctx2d.arc(cx, cy - h * 0.02, w * 0.11, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.fillStyle = '#F2EFE9';
      ctx2d.beginPath();
      ctx2d.arc(cx, cy - h * 0.02, w * 0.045, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.fillStyle = '#2B313A';
      ctx2d.font = 'bold 28px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('A-ZONE', cx, h * 0.80, w * 0.60);
    }

    // Subtle range impact paint-chip speckles near center mass
    ctx2d.fillStyle = 'rgba(42, 48, 56, 0.72)';
    const chips = [[0.46, 0.44, 7], [0.55, 0.49, 6], [0.49, 0.54, 5], [0.53, 0.41, 4], [0.43, 0.51, 5]];
    for (const [ux, uy, r] of chips) {
      ctx2d.beginPath();
      ctx2d.arc(w * ux, h * uy, r, 0, Math.PI * 2);
      ctx2d.fill();
    }
  }, {
    width: 512, height: 512, roughness: 0.58, metalness: 0.08,
    clipCircle: isRoundFace
  });

  const decalW = isRoundFace ? L.plateW * 0.86 : L.plateW * 0.72;
  const decalH = isRoundFace ? L.plateH * 0.86 : L.plateH * 0.68;
  mountSurfaceDecal('target_face_decal', plateMesh, matTargetFace, [decalW, decalH], {
    face: '+z',
    shape: isRoundFace ? 'circle' : 'rect',
    offsetUV: [0, targetShape === 'pepper_popper' ? 0.05 * S : -0.02 * S],
    surfaceOffset: 0.0045 * S,
    parent: leverOffset
  });

  // ---- 7. Optional Flanking Reactive Side Flipper Paddles ----
  if (hasSidePaddles) {
    const postH = L.paddleY - L.skidH + 0.07 * S;
    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, postH, 0.044 * S, 0.008 * S, 2, L.smooth));
    const paddleDiscGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -0.011 * S],
      [L.rPaddle, -0.011 * S],
      [L.rPaddle * 0.96, 0.011 * S],
      [0, 0.011 * S]
    ], 18));
    const hubGeo = bakeConvexEdgeHighlight(new THREE.CylinderGeometry(0.018 * S, 0.018 * S, 0.068 * S, 10));

    for (const sx of [-1, 1]) {
      const sideTag = sx > 0 ? 'l' : 'r';
      const postX = sx * L.baseHalfW;

      const sidePost = markNamedPart(makeMesh(`paddle_post_${sideTag}`, postGeo, matFrame));
      sidePost.position.set(postX, L.skidH + postH * 0.5 - 0.01 * S, L.paddleZ);
      baseGroup.add(sidePost);

      makeStrutBetween(
        `paddle_brace_${sideTag}`,
        [postX, L.skidH + 0.01 * S, L.paddleZ - 0.16 * S],
        [postX, L.paddleY - 0.06 * S, L.paddleZ],
        0.013 * S, matFrame, { embed: 0.014 * S, radialSeg: 8, parent: baseGroup }
      );

      const pPivot = markNamedPart(mountPivotAtLocal(`paddle_${sideTag}_pivot`, animGroup, [sx * L.paddlePivotX, L.paddleY, L.paddleZ], {
        role: 'side_paddle_hinge',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: sx > 0 ? { y: [-80, 0] } : { y: [0, 80] },
        defaultOpenRatio: knockdownAmount * 0.5
      }));

      makeStrutBetween(
        `paddle_arm_${sideTag}`,
        [postX, L.paddleY, L.paddleZ],
        [sx * L.paddlePivotX, L.paddleY, L.paddleZ],
        0.014 * S, matSteel, { embed: 0.012 * S, radialSeg: 8, parent: baseGroup }
      );

      const pOffset = makeOffsetGroup(pPivot, `paddle_${sideTag}_offset`, {
        rot: [0, sx > 0 ? -knockdownAmount * 0.55 : knockdownAmount * 0.55, 0]
      });

      const hub = makeMesh(`paddle_hub_${sideTag}`, hubGeo, matSteel);
      pOffset.add(hub);

      const disc = markNamedPart(makeMesh(`paddle_plate_${sideTag}`, paddleDiscGeo, matAccent));
      disc.rotation.x = Math.PI * 0.5;
      disc.position.set(sx * (L.rPaddle + 0.018 * S), 0, 0);
      pOffset.add(disc);
    }
    postGeo.dispose();
    paddleDiscGeo.dispose();
    hubGeo.dispose();
  }

  boltGeo.dispose();

  // ---- 8. Sockets & Analytical Colliders ----
  addSocket('slot_1', leverOffset, [0, L.plateCenterLocalY, L.plateT * 0.5 + 0.014 * S], [0, 0, 0], {
    accepts: ['vfx_impact', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [L.beaconX, L.beaconTopY, L.beaconZ], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider([frontCross, midCross, rearCross, deflectorShield, bumperPad], {
    name: 'col_target_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([stalkMesh, plateMesh], {
    name: 'col_target_plate',
    type: 'box',
    parentNode: leverOffset,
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