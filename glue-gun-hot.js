// Asset: glue_gun_hot | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Chunky vinyl-chibi tabletop hot glue gun with articulated trigger, fold-out wire kickstand, sliding EVA glue stick, and optional silicone drip pad.
export const meta = {
  id: 'glue_gun_hot',
  name: 'Hot Glue Gun',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.30,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_trigger', 'crafting_tool', 'customizable_colorway'],
  sceneTags: ['crafting', 'workshop', 'tool', 'glue_gun', 'diy', 'studio', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    nozzle_fx: 'Heated brass nozzle tip for molten glue drip or heat shimmer VFX',
    slot_1: 'Rear breech port for loading spare EVA glue sticks',
    top_stack: 'Upper barrel spine mount for status markers or small studio tags'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'workshop_teal',
      options: ['workshop_teal', 'artisan_amber', 'studio_crimson']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    barrelLength: {
      type: 'number',
      group: 'proportion',
      default: 0.28,
      min: 0.22,
      max: 0.34,
      step: 0.02
    },
    hasWorkPad: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    triggerPull: {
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Studio Teal Glue Gun',
      values: { colorway: 'workshop_teal', accentColor: '', barrelLength: 0.28, hasWorkPad: true, triggerPull: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Mini Craft Glue Gun',
      values: { colorway: 'studio_crimson', accentColor: '', barrelLength: 0.22, hasWorkPad: false, triggerPull: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Heavy Duty Pro Gun',
      values: { colorway: 'artisan_amber', accentColor: '', barrelLength: 0.34, hasWorkPad: true, triggerPull: 0.7, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Heated Workshop Mode',
      values: { colorway: 'workshop_teal', accentColor: '#FF9E2C', barrelLength: 0.30, hasWorkPad: true, triggerPull: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Standalone Long-Nose',
      values: { colorway: 'artisan_amber', accentColor: '#00E5FF', barrelLength: 0.32, hasWorkPad: false, triggerPull: 0.2, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'craft_glue_stick_pack',
    'precision_craft_knife',
    'self_healing_cutting_mat',
    'desktop_soldering_iron'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['workshop_teal', 'artisan_amber', 'studio_crimson'], 'workshop_teal');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const barrelLength = clamp(options.barrelLength, 0.22, 0.34, 0.28);
  const hasWorkPad = options.hasWorkPad !== undefined ? Boolean(options.hasWorkPad) : true;
  const triggerPull = clamp(options.triggerPull, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, barrelLength, hasWorkPad, triggerPull, nightMode, scale: scaleVal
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
    workshop_teal:  { body: '#2B8A9E', rubber: '#2F3640', silicone: '#FF7043', brass: '#D4A24C', chrome: '#C0CCD8', darkMetal: '#3A414A', glow: '#FF9E2C', switchCol: '#E64A3B' },
    artisan_amber:  { body: '#D98A2B', rubber: '#33302E', silicone: '#3B8C5A', brass: '#E2B454', chrome: '#C4CFD9', darkMetal: '#3D3B38', glow: '#FF6B2C', switchCol: '#C93B4B' },
    studio_crimson: { body: '#C93B4B', rubber: '#2C313A', silicone: '#2F6FD6', brass: '#D4A24C', chrome: '#C8D3DF', darkMetal: '#373E48', glow: '#00E5FF', switchCol: '#F2B83B' }
  };
  const pal = PALETTES[colorway] || PALETTES.workshop_teal;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const bodyW = 0.056 * S;
  const bodyBevel = 0.010 * S;
  const bodyHalfOuter = bodyW * 0.5 + bodyBevel;
  const barrelY = 0.215 * S;
  const barrelH = 0.082 * S;
  const barrelRearZ = -0.135 * S;
  const barrelFrontZ = barrelRearZ + barrelLength * S;
  const gripBaseZ = -0.075 * S;
  const gripBaseW = 0.072 * S;
  const gripBaseH = 0.024 * S;
  const gripBaseD = 0.088 * S;
  const triggerZ = gripBaseZ + 0.068 * S;
  const triggerHingeY = barrelY - barrelH * 0.36;
  const standZ = barrelFrontZ - 0.036 * S;
  const standHingeY = barrelY - barrelH * 0.42;
  const nozzleTipZ = barrelFrontZ + 0.092 * S;
  const rStick = 0.011 * S;
  const rWire = 0.0045 * S;
  const rCord = 0.0065 * S;
  const rScrew = 0.0055 * S;
  const smoothness = roleProfile.smoothness || 2.45;

  const L = strictLayout({
    S, bodyW, bodyBevel, bodyHalfOuter, barrelY, barrelH,
    barrelRearZ, barrelFrontZ, gripBaseZ, gripBaseW, gripBaseH, gripBaseD,
    triggerZ, triggerHingeY, standZ, standHingeY, nozzleTipZ,
    rStick, rWire, rCord, rScrew, smoothness
  });

  const matBody = makeMat('mat_gun_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.04,
    clearcoat: 0.16, clearcoatRoughness: 0.34, aoMode: 'warm'
  });
  const matRubber = makeMat('mat_gun_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'rubber', aoMode: 'warm'
  });
  const matSilicone = makeMat('mat_gun_silicone', 'cloth_accent', {
    color: pal.silicone, roughness: 0.62, metalness: 0.02,
    microTexture: true, microKind: 'rubber', aoMode: 'warm'
  });
  const matBrass = makeMat('mat_gun_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matChrome = makeMat('mat_gun_chrome', 'metal_hardware', {
    color: pal.chrome, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88
  });
  const matDarkMetal = makeMat('mat_gun_dark_metal', 'metal_hardware', {
    color: pal.darkMetal, roughness: 0.38, metalness: 0.48, hdrMetalness: 0.80
  });
  const matSwitch = makeMat('mat_gun_switch', 'secondary_trim', {
    color: pal.switchCol, roughness: 0.36, metalness: 0.04
  });
  const matGlueStick = makeMat('mat_glue_stick', 'glass_clear', {
    color: '#EEF5FB', roughness: 0.18, metalness: 0.04,
    transparent: true, opacity: 0.78, depthWrite: false
  });
  const matHeatGlow = makeMat('mat_heat_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.workshop_teal;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_gun_body) matByName.mat_gun_body.color.set(p.body);
    if (matByName.mat_gun_rubber) matByName.mat_gun_rubber.color.set(p.rubber);
    if (matByName.mat_gun_silicone) matByName.mat_gun_silicone.color.set(p.silicone);
    if (matByName.mat_gun_brass) matByName.mat_gun_brass.color.set(p.brass);
    if (matByName.mat_gun_chrome) matByName.mat_gun_chrome.color.set(p.chrome);
    if (matByName.mat_gun_dark_metal) matByName.mat_gun_dark_metal.color.set(p.darkMetal);
    if (matByName.mat_gun_switch) matByName.mat_gun_switch.color.set(p.switchCol);
    if (matByName.mat_heat_glow) {
      matByName.mat_heat_glow.color.set(gHex);
      setDayEmissive(matByName.mat_heat_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_heat_glow, gHex, 1.45);
    }
  });

  // 1. Primary Sculpted Body & Handle Base Foot
  const bodyPts = [
    [L.gripBaseZ - 0.032 * S, 0.016 * S],
    [L.gripBaseZ + 0.028 * S, 0.016 * S],
    [L.gripBaseZ + 0.052 * S, L.barrelY - L.barrelH * 0.46],
    [L.barrelFrontZ - 0.012 * S, L.barrelY - L.barrelH * 0.44],
    [L.barrelFrontZ, L.barrelY - L.barrelH * 0.24],
    [L.barrelFrontZ, L.barrelY + L.barrelH * 0.28],
    [L.barrelFrontZ - 0.024 * S, L.barrelY + L.barrelH * 0.50],
    [L.barrelRearZ + 0.024 * S, L.barrelY + L.barrelH * 0.52],
    [L.barrelRearZ, L.barrelY + L.barrelH * 0.26],
    [L.barrelRearZ, L.barrelY - L.barrelH * 0.28],
    [L.gripBaseZ - 0.018 * S, L.barrelY - L.barrelH * 0.48]
  ];
  const bodyGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bodyPts, L.bodyW, L.bodyBevel, {
    axis: 'x', cornerRadius: 0.014 * S, bevelSegments: 2
  }), 0.08);
  const bodyMesh = markNamedPart(makeMesh('gun_body', bodyGeo, matBody));
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  const gripBaseGeo = makeRoundedBox(L.gripBaseW, L.gripBaseH, L.gripBaseD, 0.007 * S, 2, L.smoothness, 0.94);
  const gripBase = markNamedPart(makeMesh('grip_base_foot', gripBaseGeo, matRubber));
  gripBase.position.set(0, L.gripBaseH * 0.5, L.gripBaseZ);
  animGroup.add(gripBase);
  gripBaseGeo.dispose();

  const spineLen = (L.barrelFrontZ - L.barrelRearZ) - 0.064 * S;
  const spineGeo = makeRoundedBox(0.034 * S, 0.018 * S, spineLen, 0.006 * S, 2, L.smoothness);
  const spineMesh = markNamedPart(makeMesh('barrel_top_spine', spineGeo, matRubber));
  spineMesh.position.set(0, L.barrelY + L.barrelH * 0.50, (L.barrelFrontZ + L.barrelRearZ) * 0.5);
  animGroup.add(spineMesh);
  spineGeo.dispose();

  // Ergonomic Rubberized Grip Pads (Left & Right)
  const gripPadGeo = makeRoundedBox(0.014 * S, 0.118 * S, 0.044 * S, 0.005 * S, 2, L.smoothness);
  for (const sx of [-1, 1]) {
    const pad = makeMesh(`grip_pad_${sx > 0 ? 'l' : 'r'}`, gripPadGeo, matRubber);
    pad.position.set(sx * (L.bodyHalfOuter - 0.002 * S), 0.095 * S, L.gripBaseZ + 0.012 * S);
    pad.rotation.x = 0.16;
    animGroup.add(pad);
  }
  gripPadGeo.dispose();

  // 2. Recessed Side Cooling Vents & Internal Heating Glow Bars
  const ventZ = L.barrelFrontZ - 0.056 * S;
  const louverGeo = makeRoundedBox(0.006 * S, 0.0045 * S, 0.056 * S, 0.0015 * S, 1, 2.6);
  const glowBarGeo = makeRoundedBox(0.004 * S, 0.020 * S, 0.052 * S, 0.001 * S, 1, 2.4);
  for (const sx of [-1, 1]) {
    const faceTag = sx > 0 ? '+x' : '-x';
    const ventGeo = makeRecessedPanel(0.014 * S, 0.040 * S, 0.072 * S, 0.006 * S, 0.008 * S, 0.0025 * S, { upAxis: faceTag });
    const ventMesh = makeMesh(`cooling_vent_${sx > 0 ? 'l' : 'r'}`, ventGeo, matDarkMetal);
    ventMesh.position.set(sx * (L.bodyHalfOuter + 0.002 * S), L.barrelY + 0.002 * S, ventZ);
    animGroup.add(ventMesh);
    ventGeo.dispose();

    const glowBar = makeMesh(`vent_heat_glow_${sx > 0 ? 'l' : 'r'}`, glowBarGeo, matHeatGlow, false);
    glowBar.position.set(sx * (L.bodyHalfOuter + 0.0025 * S), L.barrelY + 0.002 * S, ventZ);
    animGroup.add(glowBar);

    for (const [li, ly] of [[1, -0.010], [2, 0.0], [3, 0.010]]) {
      const louver = makeMesh(`vent_louver_${sx > 0 ? 'l' : 'r'}_${li}`, louverGeo, matDarkMetal);
      louver.position.set(sx * (L.bodyHalfOuter + 0.007 * S), L.barrelY + 0.002 * S + ly * S, ventZ);
      animGroup.add(louver);
    }
  }
  louverGeo.dispose();
  glowBarGeo.dispose();

  // 3. Heated Nose Collar, Silicone Anti-Burn Shroud, Brass Nozzle & Molten Bead
  const collarGeo = makeLatheProfile([
    [0, -0.014 * S], [0.030 * S, -0.014 * S], [0.032 * S, 0.004 * S],
    [0.028 * S, 0.016 * S], [0.024 * S, 0.026 * S], [0, 0.026 * S]
  ], 18);
  const collarMesh = markNamedPart(makeMesh('nozzle_collar', collarGeo, matDarkMetal));
  collarMesh.rotation.x = Math.PI / 2;
  collarMesh.position.set(0, L.barrelY, L.barrelFrontZ);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const siliconeGeo = makeLatheProfile([
    [0, 0.020 * S], [0.024 * S, 0.020 * S], [0.025 * S, 0.030 * S],
    [0.021 * S, 0.036 * S], [0.022 * S, 0.044 * S], [0.017 * S, 0.052 * S],
    [0.014 * S, 0.058 * S], [0, 0.058 * S]
  ], 18);
  const siliconeMesh = markNamedPart(makeMesh('nozzle_silicone_boot', siliconeGeo, matSilicone));
  siliconeMesh.rotation.x = Math.PI / 2;
  siliconeMesh.position.set(0, L.barrelY, L.barrelFrontZ);
  animGroup.add(siliconeMesh);
  siliconeGeo.dispose();

  const brassGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0.050 * S], [0.013 * S, 0.050 * S], [0.013 * S, 0.062 * S],
    [0.010 * S, 0.066 * S], [0.0065 * S, 0.086 * S], [0.0045 * S, 0.092 * S],
    [0, 0.092 * S]
  ], 16), 0.12);
  const brassMesh = markNamedPart(makeMesh('nozzle_brass_tip', brassGeo, matBrass));
  brassMesh.rotation.x = Math.PI / 2;
  brassMesh.position.set(0, L.barrelY, L.barrelFrontZ);
  animGroup.add(brassMesh);
  brassGeo.dispose();

  const beadScale = 1.0 + triggerPull * 0.35;
  const beadGeo = makeSmoothBlob(0.0055 * S * beadScale, {
    wSeg: 10, hSeg: 8, amp: 0.06, freq: 2.5, scaleX: 0.9, scaleY: 1.25, scaleZ: 1.15, seed: 3
  });
  const beadMesh = markNamedPart(makeMesh('molten_glue_bead', beadGeo, matHeatGlow, false));
  beadMesh.position.set(0, L.barrelY - 0.0025 * S - triggerPull * 0.003 * S, L.nozzleTipZ + 0.002 * S);
  animGroup.add(beadMesh);
  beadGeo.dispose();

  // 4. Articulated Trigger Mechanism (lever_pivot)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.triggerHingeY, L.triggerZ], {
    role: 'trigger_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 28] },
    defaultOpenRatio: triggerPull
  }));
  const triggerOffset = makeOffsetGroup(leverPivot, 'trigger_pull_offset', {
    rot: [triggerPull * 0.44, 0, 0]
  });

  const triggerPts = [
    [-0.012 * S, 0.016 * S],
    [0.014 * S, 0.016 * S],
    [0.032 * S, -0.024 * S],
    [0.022 * S, -0.044 * S],
    [0.030 * S, -0.066 * S],
    [0.014 * S, -0.092 * S],
    [-0.006 * S, -0.088 * S],
    [0.004 * S, -0.048 * S],
    [-0.010 * S, -0.014 * S]
  ];
  const triggerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(triggerPts, 0.018 * S, 0.004 * S, {
    axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 2
  }), 0.08);
  const triggerMesh = markNamedPart(makeMesh('trigger_blade', triggerGeo, matSwitch));
  triggerOffset.add(triggerMesh);
  triggerGeo.dispose();

  const pinGeo = new THREE.CylinderGeometry(0.006 * S, 0.006 * S, L.bodyHalfOuter * 2 + 0.006 * S, 10);
  const pinMesh = makeMesh('trigger_hinge_pin', pinGeo, matChrome);
  pinMesh.rotation.z = Math.PI / 2;
  pinMesh.position.set(0, L.triggerHingeY, L.triggerZ);
  animGroup.add(pinMesh);
  pinGeo.dispose();

  // 5. Fold-Out Chrome Wire Kickstand (stand_pivot)
  const standPivot = markNamedPart(mountPivotAtLocal('stand_pivot', animGroup, [0, L.standHingeY, L.standZ], {
    role: 'kickstand_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-80, 0] },
    defaultOpenRatio: 0
  }));
  const standOffset = makeOffsetGroup(standPivot, 'stand_offset', { rot: [0, 0, 0] });

  const standDropY = -L.standHingeY + 0.010 * S;
  const wirePts = [
    [-0.024 * S, 0.010 * S, 0],
    [-0.034 * S, -0.035 * S, 0.008 * S],
    [-0.052 * S, standDropY, 0.014 * S],
    [0.052 * S, standDropY, 0.014 * S],
    [0.034 * S, -0.035 * S, 0.008 * S],
    [0.024 * S, 0.010 * S, 0]
  ];
  const wireGeo = makeTaperedTube(wirePts, L.rWire, 28, 10, { profile: 'round' });
  const wireMesh = markNamedPart(makeMesh('kickstand_wire', wireGeo, matChrome));
  standOffset.add(wireMesh);
  wireGeo.dispose();

  const standFootGeo = makeRoundedBox(0.022 * S, 0.016 * S, 0.022 * S, 0.005 * S, 2, L.smoothness);
  for (const sx of [-1, 1]) {
    const sFoot = makeMesh(`kickstand_foot_${sx > 0 ? 'l' : 'r'}`, standFootGeo, matRubber);
    sFoot.position.set(sx * 0.048 * S, -L.standHingeY + 0.008 * S, 0.014 * S);
    standOffset.add(sFoot);
  }
  standFootGeo.dispose();

  // 6. Rear Glue Stick Breech & Sliding EVA Glue Stick (stick_pivot)
  const breechGeo = makeLatheProfile([
    [0, -0.012 * S], [0.022 * S, -0.012 * S], [0.022 * S, 0.008 * S],
    [0.018 * S, 0.016 * S], [0.013 * S, 0.018 * S], [0, 0.018 * S]
  ], 16);
  const breechMesh = markNamedPart(makeMesh('rear_breech_collar', breechGeo, matDarkMetal));
  breechMesh.rotation.x = -Math.PI / 2;
  breechMesh.position.set(0, L.barrelY, L.barrelRearZ);
  animGroup.add(breechMesh);
  breechGeo.dispose();

  const stickPivot = markNamedPart(mountPivotAtLocal('stick_pivot', animGroup, [0, L.barrelY, L.barrelRearZ], {
    role: 'glue_stick_feed',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [-0.06 * S, 0.04 * S] },
    defaultOpenRatio: triggerPull
  }));
  const stickOffset = makeOffsetGroup(stickPivot, 'stick_feed_offset', {
    rot: [0, 0, 0],
    pos: [0, 0, triggerPull * 0.028 * S]
  });

  const stickGeo = makeLatheProfile([
    [0, -0.022 * S], [L.rStick, -0.022 * S], [L.rStick, 0.112 * S],
    [L.rStick * 0.85, 0.118 * S], [0, 0.120 * S]
  ], 16);
  const stickMesh = markNamedPart(makeMesh('eva_glue_stick', stickGeo, matGlueStick));
  stickMesh.rotation.x = -Math.PI / 2;
  stickOffset.add(stickMesh);
  stickGeo.dispose();

  // 7. Status LED, Power Rocker Switch, Rear Temp Dial & Clamshell Screws (Hero Asymmetry)
  const ledZ = L.barrelRearZ + 0.042 * S;
  const ledY = L.barrelY + L.barrelH * 0.54;
  const ledBezelGeo = makeLatheProfile([
    [0, -0.004 * S], [0.011 * S, -0.004 * S], [0.011 * S, 0.005 * S], [0.008 * S, 0.007 * S], [0, 0.007 * S]
  ], 14);
  const ledBezel = markNamedPart(makeMesh('status_led_bezel', ledBezelGeo, matDarkMetal));
  ledBezel.position.set(0, ledY, ledZ);
  animGroup.add(ledBezel);
  ledBezelGeo.dispose();

  const ledDome = markNamedPart(makeMesh('status_led_dome', new THREE.SphereGeometry(0.0075 * S, 12, 8), matHeatGlow, false));
  ledDome.position.set(0, ledY + 0.006 * S, ledZ);
  animGroup.add(ledDome);

  const switchHousingGeo = makeRoundedBox(0.012 * S, 0.026 * S, 0.032 * S, 0.003 * S, 1, 2.6);
  const switchHousing = markNamedPart(makeMesh('power_switch_housing', switchHousingGeo, matDarkMetal));
  switchHousing.position.set(L.bodyHalfOuter + 0.002 * S, L.barrelY - 0.006 * S, L.barrelRearZ + 0.056 * S);
  animGroup.add(switchHousing);
  switchHousingGeo.dispose();

  const switchRockerGeo = makeRoundedBox(0.010 * S, 0.018 * S, 0.022 * S, 0.0025 * S, 1, 2.6);
  const switchRocker = makeMesh('power_switch_rocker', switchRockerGeo, matSwitch);
  switchRocker.position.set(L.bodyHalfOuter + 0.006 * S, L.barrelY - 0.006 * S, L.barrelRearZ + 0.056 * S);
  switchRocker.rotation.x = nightMode ? 0.22 : -0.18;
  animGroup.add(switchRocker);
  switchRockerGeo.dispose();

  const dialGeo = makeLatheProfile([
    [0, -0.004 * S], [0.014 * S, -0.004 * S], [0.014 * S, 0.008 * S],
    [0.012 * S, 0.011 * S], [0, 0.011 * S]
  ], 14);
  const tempDial = markNamedPart(makeMesh('temp_selector_dial', dialGeo, matBrass));
  tempDial.rotation.z = Math.PI / 2;
  tempDial.position.set(-(L.bodyHalfOuter + 0.001 * S), L.barrelY - 0.006 * S, L.barrelRearZ + 0.054 * S);
  animGroup.add(tempDial);
  dialGeo.dispose();

  const screwGeo = new THREE.CylinderGeometry(L.rScrew, L.rScrew, 0.006 * S, 8);
  const screwCoords = [
    [L.barrelY + 0.022 * S, L.barrelFrontZ - 0.026 * S],
    [L.barrelY - 0.020 * S, L.barrelFrontZ - 0.024 * S],
    [L.barrelY + 0.022 * S, L.barrelRearZ + 0.030 * S],
    [0.145 * S, L.gripBaseZ + 0.022 * S],
    [0.048 * S, L.gripBaseZ - 0.010 * S]
  ];
  for (const [si, [sy, sz]] of screwCoords.entries()) {
    const screw = makeMesh(`clamshell_screw_${si + 1}`, screwGeo, matChrome);
    screw.rotation.z = Math.PI / 2;
    screw.position.set(-(L.bodyHalfOuter + 0.001 * S), sy, sz);
    animGroup.add(screw);
  }
  screwGeo.dispose();

  // Crisp 256x128 Side Specification Badge Decal (Left +X Unobstructed Face)
  const matSpecDecal = makeCanvasDecal('mat_gun_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#242A32';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.fillRect(0, 0, w, 14);
    ctx2d.fillRect(0, h - 10, w, 10);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('60W PRO', w * 0.5, h * 0.45, w - 24);
    ctx2d.fillStyle = '#FFD54F';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('HOT 190C', w * 0.5, h * 0.76, w - 24);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.12 });
  mountSurfaceDecal('gun_spec_badge', bodyMesh, matSpecDecal, [0.068 * S, 0.032 * S], {
    face: '+x',
    offsetUV: [-(L.barrelFrontZ - 0.075 * S) * 0.25, 0.088 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 8. Rear Power Cord Strain-Relief Boot & Curled Cord Tail
  const cordStartZ = L.gripBaseZ - L.gripBaseD * 0.5;
  const bootGeo = makeLatheProfile([
    [0, -0.008 * S], [0.013 * S, -0.008 * S], [0.012 * S, 0.006 * S],
    [0.009 * S, 0.012 * S], [0.010 * S, 0.020 * S], [0.0075 * S, 0.034 * S], [0, 0.034 * S]
  ], 14);
  const bootMesh = markNamedPart(makeMesh('power_cord_boot', bootGeo, matRubber));
  bootMesh.rotation.x = -Math.PI / 2;
  bootMesh.position.set(0, 0.014 * S, cordStartZ);
  animGroup.add(bootMesh);
  bootGeo.dispose();

  const cordPts = [
    [0, 0.014 * S, cordStartZ - 0.028 * S],
    [0.008 * S, 0.010 * S, cordStartZ - 0.062 * S],
    [0.036 * S, 0.008 * S, cordStartZ - 0.086 * S],
    [0.064 * S, 0.008 * S, cordStartZ - 0.068 * S]
  ];
  const cordGeo = makeTaperedTube(cordPts, L.rCord, 20, 10, { profile: 'round' });
  const cordMesh = markNamedPart(makeMesh('power_cord_tail', cordGeo, matRubber));
  animGroup.add(cordMesh);
  cordGeo.dispose();

  // 9. Optional Silicone Drip Pad & Spare EVA Glue Sticks (Structure Knob)
  if (hasWorkPad) {
    const padCenterZ = L.nozzleTipZ + 0.004 * S;
    const padGeo = makeRoundedBox(0.135 * S, 0.010 * S, 0.096 * S, 0.004 * S, 2, L.smoothness);
    const padMesh = markNamedPart(makeMesh('silicone_drip_pad', padGeo, matSilicone));
    padMesh.position.set(0, 0.005 * S, padCenterZ);
    animGroup.add(padMesh);
    padGeo.dispose();

    const puddleGeo = makeSmoothBlob(0.020 * S, {
      wSeg: 12, hSeg: 8, amp: 0.12, freq: 3.2, scaleX: 1.25, scaleY: 0.24, scaleZ: 1.05, seed: 11
    });
    const puddleMesh = makeMesh('cooled_glue_puddle', puddleGeo, matGlueStick);
    puddleMesh.position.set(0.004 * S, 0.011 * S, L.nozzleTipZ);
    animGroup.add(puddleMesh);
    puddleGeo.dispose();

    const spareStickGeo = makeLatheProfile([
      [0, -0.075 * S], [L.rStick, -0.075 * S], [L.rStick, 0.075 * S], [0, 0.075 * S]
    ], 14);
    for (const [idx, sx, sz, yaw] of [[1, 0.108, -0.008, 0.05], [2, 0.135, 0.010, -0.04]]) {
      const spare = makeMesh(`spare_glue_stick_${idx}`, spareStickGeo, matGlueStick);
      spare.rotation.set(Math.PI / 2, 0, yaw);
      spare.position.set(sx * S, L.rStick, sz * S);
      animGroup.add(spare);
    }
    spareStickGeo.dispose();
  }

  // 10. Sockets & Analytical Physics Collider
  addSocket('nozzle_fx', animGroup, [0, L.barrelY, L.nozzleTipZ + 0.006 * S], [0, 0, 0], {
    accepts: ['vfx_muzzle', 'vfx_status']
  });
  addSocket('slot_1', stickOffset, [0, 0, -0.120 * S], [0, Math.PI, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0, L.barrelY + L.barrelH * 0.59, (L.barrelFrontZ + L.barrelRearZ) * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_glue_gun_body',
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