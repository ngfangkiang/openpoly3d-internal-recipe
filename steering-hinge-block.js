// Asset: steering_hinge_block | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Mechanical double-shear steering hinge block with zeroed Y-axis yoke, sector gear, and optional twin hydraulic dampers.
// 4-view hero polish: front clevis & torque stencil, rear cooling bay & mount plate, top protractor dial & status beacon.

export const meta = {
  id: 'steering_hinge_block',
  name: 'Steering Hinge Block',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.68,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'articulated_hinge', 'steering_actuator', 'modular_mount', 'customizable_colorway'],
  sceneTags: ['steering', 'hinge', 'block', 'mechanism', 'actuator', 'gameplay_trigger', 'industrial'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top mounting deck on the articulated steering yoke for stacking attachments or linkages',
    interior_socket: 'Front output clevis mount on the steering yoke for axles, wheels, or tie-rods',
    slot_1: 'Rear chassis mounting plate interface for bolting onto a frame or structure'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'industrial_amber',
      options: ['industrial_amber', 'cobalt_servo', 'forged_obsidian']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    blockWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.88,
      min: 0.68,
      max: 1.16,
      step: 0.04
    },
    hasHydraulicDamper: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    steerAngle: {
      type: 'number',
      group: 'state',
      default: 0.0,
      min: -1.0,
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Industrial Amber Hinge',
      values: { colorway: 'industrial_amber', accentColor: '', blockWidth: 0.88, hasHydraulicDamper: true, steerAngle: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Stripped Hinge',
      values: { colorway: 'forged_obsidian', accentColor: '', blockWidth: 0.68, hasHydraulicDamper: false, steerAngle: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Heavy Cobalt Actuator',
      values: { colorway: 'cobalt_servo', accentColor: '', blockWidth: 1.16, hasHydraulicDamper: true, steerAngle: 0.5, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Active Servo',
      values: { colorway: 'forged_obsidian', accentColor: '#00E5FF', blockWidth: 0.92, hasHydraulicDamper: true, steerAngle: -0.6, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Open-Frame Hinge',
      values: { colorway: 'cobalt_servo', accentColor: '#FF9E2C', blockWidth: 1.04, hasHydraulicDamper: false, steerAngle: 0.4, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'hydraulic_piston_block',
    'motorized_wheel_hub',
    'rotary_gear_turntable',
    'chassis_mounting_frame'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeCogPoints, makeLatheProfile, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    buildTelescopingPiston,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['industrial_amber', 'cobalt_servo', 'forged_obsidian'], 'industrial_amber');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const blockWidth = clamp(options.blockWidth, 0.68, 1.16, 0.88);
  const hasHydraulicDamper = options.hasHydraulicDamper !== undefined ? Boolean(options.hasHydraulicDamper) : true;
  const steerAngle = clamp(options.steerAngle, -1.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, blockWidth, hasHydraulicDamper, steerAngle, nightMode, scale: scaleVal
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
    industrial_amber: { casing: '#D98A2B', frame: '#3A414A', steel: '#B8C4D0', brass: '#D4A24C', led: '#00E5FF' },
    cobalt_servo:     { casing: '#2F6FD6', frame: '#323A46', steel: '#C2CDD8', brass: '#E0B153', led: '#FF9E2C' },
    forged_obsidian:  { casing: '#4B5360', frame: '#292E36', steel: '#9AA6B4', brass: '#C9963E', led: '#FF3B6B' }
  };
  const pal = PALETTES[colorway] || PALETTES.industrial_amber;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const blockW = blockWidth * S;
  const footH = 0.032 * S;
  const plinthH = 0.062 * S;
  const housingH = 0.36 * S;
  const housingD = 0.34 * S;
  const housingZ = -0.14 * S;
  const housingFrontZ = housingZ + housingD * 0.5;
  const housingBackZ = housingZ - housingD * 0.5;
  const housingBotY = footH + plinthH;
  const housingTopY = housingBotY + housingH;
  const hingeY = housingBotY + housingH * 0.5;
  const hingeZ = housingFrontZ + 0.115 * S;
  const earGapH = 0.21 * S;
  const earThick = 0.056 * S;
  const earTopY = hingeY + earGapH * 0.5 + earThick * 0.5;
  const earBotY = hingeY - earGapH * 0.5 - earThick * 0.5;
  const earW = Math.min(blockW * 0.54, 0.44 * S);
  const earD = 0.25 * S;
  const rKingpin = 0.044 * S;
  const rKnuckle = 0.088 * S;
  const rGearOuter = 0.106 * S;
  const rGearInner = 0.088 * S;
  const rWasher = 0.072 * S;
  const yokeW = Math.min(blockW * 0.54, 0.46 * S);
  const yokeH = earGapH - 0.024 * S;
  const yokeLen = 0.24 * S;
  const yokeCenterZ = rKnuckle + yokeLen * 0.42;
  const yokeFrontZ = yokeCenterZ + yokeLen * 0.5;
  const podW = 0.11 * S;
  const podH = 0.23 * S;
  const podD = 0.25 * S;
  const podX = blockW * 0.5 + podW * 0.38;

  const L = strictLayout({
    S, blockW, footH, plinthH, housingH, housingD, housingZ,
    housingFrontZ, housingBackZ, housingBotY, housingTopY,
    hingeY, hingeZ, earGapH, earThick, earTopY, earBotY, earW, earD,
    rKingpin, rKnuckle, rGearOuter, rGearInner, rWasher,
    yokeW, yokeH, yokeLen, yokeCenterZ, yokeFrontZ,
    podW, podH, podD, podX
  });

  const smooth = roleProfile.smoothness || 2.4;
  const matCasing = makeMat('mat_block_casing', 'primary_surface', {
    color: pal.casing,
    roughness: 0.46,
    metalness: 0.14,
    hdrMetalness: 0.28,
    microTexture: true,
    microKind: 'panel_lines',
    weathering: 'subtle'
  });
  const matFrame = makeMat('mat_block_frame', 'secondary_trim', {
    color: pal.frame,
    roughness: 0.78,
    metalness: 0.08,
    microTexture: true,
    microKind: 'rubber',
    weathering: 'subtle'
  });
  const matSteel = makeMat('mat_block_steel', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90,
    weathering: 'subtle'
  });
  const matBrass = makeMat('mat_block_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.22,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matLed = makeMat('mat_block_led', 'emissive_core', {
    color: ledHex,
    roughness: 0.12,
    metalness: 0.15,
    emissive: ledHex,
    emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: ledHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: ledHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matGlass = makeMat('mat_block_glass', 'glass_clear', {
    color: '#AEE3FA',
    roughness: 0.10,
    metalness: 0.14,
    transparent: true,
    opacity: 0.52,
    depthWrite: false
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.industrial_amber;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_block_casing) matByName.mat_block_casing.color.set(p.casing);
    if (matByName.mat_block_frame) matByName.mat_block_frame.color.set(p.frame);
    if (matByName.mat_block_steel) matByName.mat_block_steel.color.set(p.steel);
    if (matByName.mat_block_brass) matByName.mat_block_brass.color.set(p.brass);
    if (matByName.mat_block_led) {
      matByName.mat_block_led.color.set(lHex);
      setDayEmissive(matByName.mat_block_led, lHex, 0.22);
      setNightEmissive(matByName.mat_block_led, lHex, 1.45);
    }
  });

  // 1. Base Plinth & Leveling Feet
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.blockW + 0.06 * S, L.plinthH, L.housingD + 0.08 * S, 0.014 * S, 2, smooth, 0.97));
  const plinthMesh = markNamedPart(makeMesh('block_base_plinth', plinthGeo, matFrame));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, L.housingZ + 0.015 * S);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, L.footH, 0.11 * S, 0.010 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`block_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matFrame);
      foot.position.set(sx * (L.blockW * 0.5 - 0.045 * S), L.footH * 0.5, L.housingZ + 0.015 * S + sz * (L.housingD * 0.5 - 0.035 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  // 2. Main Rear Structural Housing & Back-3/4 Cooling / Mounting Bay
  const housingGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.blockW, L.housingH, L.housingD, 0.026 * S, 2, smooth, 0.95));
  const housingMesh = markNamedPart(makeMesh('block_rear_housing', housingGeo, matCasing));
  housingMesh.position.set(0, L.hingeY, L.housingZ);
  animGroup.add(housingMesh);
  housingGeo.dispose();

  const rearBayGeo = makeRecessedPanel(L.blockW * 0.66, L.housingH * 0.64, 0.042 * S, 0.034 * S, 0.024 * S, 0.008 * S, { upAxis: '-z' });
  const rearBay = markNamedPart(makeMesh('block_rear_mount_bay', rearBayGeo, matFrame));
  rearBay.position.set(0, L.hingeY, L.housingBackZ - 0.012 * S);
  animGroup.add(rearBay);
  rearBayGeo.dispose();

  const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, L.housingH * 0.54, 0.032 * S, 0.006 * S, 1, 2.6));
  for (const [fi, fx] of [[-0.22, -1], [-0.08, -1], [0.08, 1], [0.22, 1]].map((p, idx) => [idx + 1, p[0] * L.blockW])) {
    const fin = makeMesh(`block_rear_fin_${fi}`, finGeo, matSteel);
    fin.position.set(fx, L.hingeY, L.housingBackZ - 0.020 * S);
    animGroup.add(fin);
  }
  finGeo.dispose();

  const topDeckGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.blockW * 0.78, 0.026 * S, L.housingD * 0.72, 0.008 * S, 1, 2.6));
  const topDeck = makeMesh('block_top_service_hatch', topDeckGeo, matFrame);
  topDeck.position.set(0, L.housingTopY + 0.008 * S, L.housingZ);
  animGroup.add(topDeck);
  topDeckGeo.dispose();

  // 3. Side Servo Pods & Recessed Inspection Plates
  const podGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.podW, L.podH, L.podD, 0.018 * S, 2, smooth));
  const rivetGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
  const fittingGeo = makeLatheProfile([
    [0, 0], [0.018 * S, 0], [0.018 * S, 0.014 * S],
    [0.011 * S, 0.020 * S], [0.013 * S, 0.032 * S], [0, 0.036 * S]
  ], 10);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const pod = markNamedPart(makeMesh(`block_side_pod_${tag}`, podGeo, matFrame));
    pod.position.set(sx * L.podX, L.hingeY, L.housingZ + 0.02 * S);
    animGroup.add(pod);

    const sidePanelGeo = makeRecessedPanel(0.028 * S, L.podH * 0.62, L.podD * 0.64, 0.018 * S, 0.014 * S, 0.006 * S, {
      upAxis: sx > 0 ? '+x' : '-x'
    });
    const sidePanel = makeMesh(`block_side_plate_${tag}`, sidePanelGeo, matSteel);
    sidePanel.position.set(sx * (L.podX + L.podW * 0.5 + 0.004 * S), L.hingeY, L.housingZ + 0.02 * S);
    animGroup.add(sidePanel);
    sidePanelGeo.dispose();

    const fitting = makeMesh(`block_oil_fitting_${tag}`, fittingGeo, matBrass);
    fitting.position.set(sx * (L.podX), L.hingeY + L.podH * 0.5 - 0.006 * S, L.housingZ + 0.02 * S);
    animGroup.add(fitting);

    for (const sz of [-1, 1]) {
      const bolt = makeMesh(`block_hatch_bolt_${tag}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      bolt.position.set(sx * (L.blockW * 0.34), L.housingTopY + 0.020 * S, L.housingZ + sz * (L.housingD * 0.28));
      animGroup.add(bolt);
    }
  }
  podGeo.dispose();
  fittingGeo.dispose();

  // 4. Double-Shear Upper & Lower Clevis Ears
  const earPts = [
    [-L.earW * 0.5, -L.earD * 0.48],
    [L.earW * 0.5, -L.earD * 0.48],
    [L.earW * 0.44, L.earD * 0.22],
    [L.earW * 0.24, L.earD * 0.52],
    [-L.earW * 0.24, L.earD * 0.52],
    [-L.earW * 0.44, L.earD * 0.22]
  ];
  const earGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(earPts, L.earThick, 0.010 * S, {
    axis: 'y', cornerRadius: 0.028 * S, bevelSegments: 2
  }));
  const earTopMesh = markNamedPart(makeMesh('clevis_ear_top', earGeo, matCasing));
  earTopMesh.position.set(0, L.earTopY, L.hingeZ - 0.028 * S);
  animGroup.add(earTopMesh);

  const earBotMesh = markNamedPart(makeMesh('clevis_ear_bot', earGeo, matCasing));
  earBotMesh.position.set(0, L.earBotY, L.hingeZ - 0.028 * S);
  animGroup.add(earBotMesh);
  earGeo.dispose();

  // 5. Central Kingpin Shaft, Brass Bushings, Crown Cap & Status Beacon
  const kingpinH = L.earGapH + L.earThick * 2 + 0.056 * S;
  const kingpinGeo = makeLatheProfile([
    [0, -kingpinH * 0.5],
    [L.rKingpin * 1.15, -kingpinH * 0.5],
    [L.rKingpin * 1.25, -kingpinH * 0.5 + 0.022 * S],
    [L.rKingpin, -kingpinH * 0.5 + 0.032 * S],
    [L.rKingpin, kingpinH * 0.5 - 0.032 * S],
    [L.rKingpin * 1.32, kingpinH * 0.5 - 0.024 * S],
    [L.rKingpin * 1.18, kingpinH * 0.5],
    [0, kingpinH * 0.5]
  ], 18);
  const kingpinMesh = markNamedPart(makeMesh('kingpin_shaft', kingpinGeo, matSteel));
  kingpinMesh.position.set(0, L.hingeY, L.hingeZ);
  animGroup.add(kingpinMesh);
  kingpinGeo.dispose();

  const bushingGeo = makeLatheProfile([
    [0, 0],
    [L.rWasher, 0],
    [L.rWasher, 0.016 * S],
    [L.rWasher * 0.88, 0.022 * S],
    [0, 0.022 * S]
  ], 18);
  const bushTop = makeMesh('kingpin_bushing_top', bushingGeo, matBrass);
  bushTop.position.set(0, L.earTopY + L.earThick * 0.5 - 0.004 * S, L.hingeZ);
  animGroup.add(bushTop);

  const bushBot = makeMesh('kingpin_bushing_bot', bushingGeo, matBrass);
  bushBot.rotation.x = Math.PI;
  bushBot.position.set(0, L.earBotY - L.earThick * 0.5 + 0.004 * S, L.hingeZ);
  animGroup.add(bushBot);
  bushingGeo.dispose();

  const beaconCoreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.026 * S, 0)));
  const beaconCore = markNamedPart(makeMesh('kingpin_status_led', beaconCoreGeo, matLed, false));
  beaconCore.position.set(0, L.earTopY + L.earThick * 0.5 + 0.036 * S, L.hingeZ);
  animGroup.add(beaconCore);
  beaconCoreGeo.dispose();

  const lensGeo = makeLatheProfile([
    [0, 0], [0.038 * S, 0], [0.036 * S, 0.018 * S], [0.024 * S, 0.034 * S], [0, 0.040 * S]
  ], 14);
  const lensDome = makeMesh('kingpin_status_lens', lensGeo, matGlass, false);
  lensDome.position.set(0, L.earTopY + L.earThick * 0.5 + 0.018 * S, L.hingeZ);
  animGroup.add(lensDome);
  lensGeo.dispose();

  // 6. Top Protractor Dial & Rear Spec Stencil Decals
  const matDialDecal = makeCanvasDecal('mat_steer_dial_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#252B33';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.43, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#EEF5FB';
    ctx2d.lineWidth = 5;
    for (let deg = -45; deg <= 45; deg += 15) {
      const a = (deg - 90) * Math.PI / 180;
      const r0 = deg === 0 ? w * 0.25 : w * 0.30;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0);
      ctx2d.lineTo(cx + Math.cos(a) * w * 0.40, cy + Math.sin(a) * w * 0.40);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('±45°', cx, h * 0.78, w * 0.62);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.34, metalness: 0.15 });

  mountSurfaceDecal('steering_angle_dial', earTopMesh, matDialDecal, [L.earW * 0.42, L.earW * 0.42], {
    face: '+y',
    shape: 'circle',
    offsetUV: [0, 0.015 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const matRearDecal = makeCanvasDecal('mat_rear_stencil_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#262C35';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#E6A82E';
    for (let x = -h; x < w + h; x += 36) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 0);
      ctx2d.lineTo(x + 16, 0);
      ctx2d.lineTo(x - 10, 26);
      ctx2d.lineTo(x - 26, 26);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('STEER-H01', w * 0.5, h * 0.74, w - 32);
  }, { width: 256, height: 128, roughness: 0.38, metalness: 0.18 });

  mountSurfaceDecal('block_top_stencil', topDeck, matRearDecal, [L.blockW * 0.52, L.housingD * 0.42], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 7. Articulated Steering Yoke Pivot (Zeroed Rest Pose, preview steerAngle in offset)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.hingeY, L.hingeZ], {
    role: 'steering_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-45, 45] },
    defaultOpenRatio: (steerAngle + 1) * 0.5
  }));
  const yokeOffset = makeOffsetGroup(leverPivot, 'steer_yoke_offset', { rot: [0, steerAngle * 0.785, 0] });

  const knuckleH = L.earGapH - 0.020 * S;
  const knuckleGeo = makeLatheProfile([
    [0, -knuckleH * 0.5],
    [L.rWasher * 0.94, -knuckleH * 0.5],
    [L.rKnuckle, -knuckleH * 0.40],
    [L.rKnuckle * 1.03, 0],
    [L.rKnuckle, knuckleH * 0.40],
    [L.rWasher * 0.94, knuckleH * 0.5],
    [0, knuckleH * 0.5]
  ], 20);
  const knuckleMesh = markNamedPart(makeMesh('yoke_knuckle_barrel', knuckleGeo, matSteel));
  yokeOffset.add(knuckleMesh);
  knuckleGeo.dispose();

  const gearPts = makeCogPoints(14, L.rGearOuter, L.rGearInner, 0.48);
  const gearGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(gearPts, 0.044 * S, 0.005 * S, {
    axis: 'y', bevelSegments: 1
  }));
  const gearMesh = markNamedPart(makeMesh('yoke_sector_gear', gearGeo, matBrass));
  gearMesh.position.set(0, 0, 0);
  yokeOffset.add(gearMesh);
  gearGeo.dispose();

  const yokeBlockGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.yokeW, L.yokeH, L.yokeLen, 0.022 * S, 2, smooth, 0.96));
  const yokeBlock = markNamedPart(makeMesh('yoke_front_block', yokeBlockGeo, matCasing));
  yokeBlock.position.set(0, 0, L.yokeCenterZ);
  yokeOffset.add(yokeBlock);
  yokeBlockGeo.dispose();

  const frontPocketGeo = makeRecessedPanel(L.yokeW * 0.68, L.yokeH * 0.64, 0.036 * S, 0.024 * S, 0.018 * S, 0.006 * S, { upAxis: '+z' });
  const frontPocket = makeMesh('yoke_front_clevis_pocket', frontPocketGeo, matFrame);
  frontPocket.position.set(0, 0, L.yokeFrontZ + 0.006 * S);
  yokeOffset.add(frontPocket);
  frontPocketGeo.dispose();

  const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.072 * S, 0.088 * S, 0.012 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const lug = makeMesh(`yoke_tie_lug_${tag}`, lugGeo, matSteel);
    lug.position.set(sx * (L.yokeW * 0.5 + 0.018 * S), 0, L.yokeCenterZ - 0.01 * S);
    yokeOffset.add(lug);

    for (const sy of [-1, 1]) {
      const fBolt = makeMesh(`yoke_front_bolt_${tag}_${sy > 0 ? 't' : 'b'}`, rivetGeo, matBrass);
      fBolt.position.set(sx * (L.yokeW * 0.38), sy * (L.yokeH * 0.34), L.yokeFrontZ + 0.010 * S);
      yokeOffset.add(fBolt);
    }
  }
  lugGeo.dispose();
  rivetGeo.dispose();

  const pointerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.024 * S, 0], [0.024 * S, 0], [0.008 * S, -0.065 * S], [-0.008 * S, -0.065 * S]
  ], 0.018 * S, 0.004 * S, { axis: 'y', bevelSegments: 1 }));
  const pointer = makeMesh('yoke_alignment_pointer', pointerGeo, matBrass);
  pointer.position.set(0, L.yokeH * 0.5 + 0.008 * S, L.yokeCenterZ - 0.04 * S);
  yokeOffset.add(pointer);
  pointerGeo.dispose();

  const ledBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.yokeW * 0.42, 0.020 * S, 0.022 * S, 0.005 * S, 1, 2.4));
  const ledBar = makeMesh('yoke_status_bar', ledBarGeo, matLed, false);
  ledBar.position.set(0, L.yokeH * 0.5 - 0.018 * S, L.yokeFrontZ + 0.012 * S);
  yokeOffset.add(ledBar);
  ledBarGeo.dispose();

  const matFrontDecal = makeCanvasDecal('mat_yoke_front_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252B33';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#FF9E2C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('◄ STEER ►', w * 0.5, h * 0.64, w - 32);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.20 });

  mountSurfaceDecal('yoke_front_plate', frontPocket, matFrontDecal, [L.yokeW * 0.52, L.yokeH * 0.42], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    insideRecess: true,
    recessDepth: 0.018 * S,
    parent: yokeOffset
  });

  // 8. Structure Knob: Twin Hydraulic Steering Dampers & Rollover Guard Bar
  if (hasHydraulicDamper) {
    const mountGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, 0.068 * S, 0.072 * S, 0.010 * S, 1, 2.6));
    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const mount = makeMesh(`damper_anchor_${tag}`, mountGeo, matSteel);
      mount.position.set(sx * (L.podX + L.podW * 0.28), L.hingeY, L.housingFrontZ - 0.02 * S);
      animGroup.add(mount);

      buildTelescopingPiston(
        `steer_damper_${tag}`,
        animGroup,
        [sx * (L.podX + L.podW * 0.34), L.hingeY, L.housingFrontZ],
        yokeOffset,
        [sx * (L.yokeW * 0.5 + 0.036 * S), 0, L.yokeCenterZ - 0.01 * S],
        [0.030 * S, 0.016 * S],
        { cylinder: matCasing, rod: matSteel },
        { embed: 0.016 * S, maxStrokeRatio: 1.85 }
      );
    }
    mountGeo.dispose();

    const guardPts = [
      [-L.blockW * 0.44, L.housingTopY - 0.01 * S, L.housingZ - 0.06 * S],
      [-L.blockW * 0.42, L.housingTopY + 0.11 * S, L.housingZ - 0.06 * S],
      [0, L.housingTopY + 0.13 * S, L.housingZ - 0.06 * S],
      [L.blockW * 0.42, L.housingTopY + 0.11 * S, L.housingZ - 0.06 * S],
      [L.blockW * 0.44, L.housingTopY - 0.01 * S, L.housingZ - 0.06 * S]
    ];
    const guardGeo = makeTaperedTube(guardPts, 0.020 * S, 18, 10, { capEnds: true });
    const guardMesh = markNamedPart(makeMesh('damper_guard_bar', guardGeo, matFrame));
    animGroup.add(guardMesh);
    guardGeo.dispose();
  }

  // 9. Sockets & Analytical Colliders
  addSocket('top_stack', yokeOffset, [0, L.yokeH * 0.5 + 0.004 * S, L.yokeCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', yokeOffset, [0, 0, L.yokeFrontZ + 0.008 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, L.hingeY, L.housingBackZ - 0.010 * S], [0, Math.PI, 0], {
    accepts: ['prop_small', 'pipe_port']
  });

  addAutoCollider([plinthMesh, housingMesh, earTopMesh, earBotMesh], {
    name: 'col_hinge_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'mechanism'
  });
  addAutoCollider(yokeOffset, {
    name: 'col_steer_yoke',
    type: 'box',
    parentNode: yokeOffset,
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