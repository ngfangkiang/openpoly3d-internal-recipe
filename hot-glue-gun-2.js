// Asset: hot_glue_gun | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop (#11) | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'hot_glue_gun',
  name: 'Hot Glue Gun',
  pack: 'crafting_resource',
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
  affordances: ['placeable_floor', 'interactive_trigger', 'foldable_stand', 'customizable_colorway'],
  sceneTags: ['crafting', 'tool', 'glue_gun', 'workshop', 'maker', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    grip: 'Ergonomic pistol-grip handle center for handheld tool mounting',
    muzzle_fx: 'Heated brass nozzle orifice for molten glue or heat-shimmer VFX',
    slot_1: 'Rear breech feed port for loading cylindrical glue sticks'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'studio_teal',
      options: ['studio_teal', 'workshop_amber', 'crimson_pro']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    barrelLength: {
      type: 'number',
      group: 'proportion',
      default: 0.26,
      min: 0.20,
      max: 0.34,
      step: 0.02
    },
    hasGlueStick: {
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
      min: 0.80,
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Studio Teal Craft Gun',
      values: { colorway: 'studio_teal', accentColor: '', barrelLength: 0.26, hasGlueStick: true, triggerPull: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Mini Hobby Glue Gun',
      values: { colorway: 'workshop_amber', accentColor: '', barrelLength: 0.20, hasGlueStick: false, triggerPull: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Heavy Pro Glue Gun',
      values: { colorway: 'crimson_pro', accentColor: '', barrelLength: 0.34, hasGlueStick: true, triggerPull: 0.4, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Heated Workshop Ready',
      values: { colorway: 'studio_teal', accentColor: '#FF9E2C', barrelLength: 0.28, hasGlueStick: true, triggerPull: 0.6, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Compact Unloaded Crimson',
      values: { colorway: 'crimson_pro', accentColor: '#00E5FF', barrelLength: 0.24, hasGlueStick: false, triggerPull: 0.8, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'crafting_glue_stick_bundle',
    'precision_craft_knife',
    'self_healing_cutting_mat',
    'artisan_tool_organizer_caddy'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    makeOffsetGroup, mountPivotAtLocal,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
    makeLatheProfile, makeTaperedTube, makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['studio_teal', 'workshop_amber', 'crimson_pro'], 'studio_teal');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const barrelLength = clamp(options.barrelLength, 0.20, 0.34, 0.26);
  const hasGlueStick = options.hasGlueStick !== undefined ? Boolean(options.hasGlueStick) : true;
  const triggerPull = clamp(options.triggerPull, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.80, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, barrelLength, hasGlueStick, triggerPull, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    studio_teal:    { body: '#2B9EB3', trim: '#323944', rubber: '#222730', trigger: '#F29C2B', brass: '#D4A24C', chrome: '#C6D0DC', glow: '#FF9E2C', glue: '#EDF3F8' },
    workshop_amber: { body: '#E69F24', trim: '#2E343E', rubber: '#1F242B', trigger: '#C93B4B', brass: '#D4A24C', chrome: '#C4CED8', glow: '#00E5FF', glue: '#F2F5F8' },
    crimson_pro:    { body: '#C93B4B', trim: '#2C313A', rubber: '#1E2228', trigger: '#E8B84B', brass: '#D9A84E', chrome: '#CAD4E0', glow: '#FF5A36', glue: '#EFF4F9' }
  };
  const pal = PALETTES[colorway] || PALETTES.studio_teal;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const barrelLen = barrelLength * S;
  const barrelW = 0.076 * S;
  const barrelH = 0.086 * S;
  const barrelY = 0.218 * S;
  const barrelZRear = -barrelLen * 0.52;
  const barrelZFront = barrelLen * 0.48;
  const handleW = 0.058 * S;
  const footH = 0.024 * S;
  const footZ = -0.056 * S;
  const triggerY = barrelY - 0.030 * S;
  const triggerZ = 0.012 * S;
  const standHingeY = barrelY - 0.036 * S;
  const standHingeZ = barrelZFront - 0.038 * S;
  const rStick = 0.0145 * S;
  const rNozzleTip = 0.0055 * S;
  const rStandWire = 0.0068 * S;
  const rCord = 0.0085 * S;
  const nozzleLen = 0.068 * S;
  const stickLen = 0.132 * S;
  const L = strictLayout({
    S, barrelLen, barrelW, barrelH, barrelY, barrelZRear, barrelZFront,
    handleW, footH, footZ, triggerY, triggerZ, standHingeY, standHingeZ,
    rStick, rNozzleTip, rStandWire, rCord, nozzleLen, stickLen
  });

  const matBody = makeMat('mat_glue_body', 'primary_surface', {
    color: pal.body, roughness: 0.42, metalness: 0.04, weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_glue_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.62, metalness: 0.08, microKind: 'panel_lines'
  });
  const matRubber = makeMat('mat_glue_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'knurled_grip'
  });
  const matTrigger = makeMat('mat_glue_trigger', 'cloth_accent', {
    color: pal.trigger, roughness: 0.46, metalness: 0.04
  });
  const matBrass = makeMat('mat_glue_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matChrome = makeMat('mat_glue_chrome', 'metal_hardware', {
    color: pal.chrome, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matGlue = makeMat('mat_glue_stick', 'glass_clear', {
    color: pal.glue, roughness: 0.16, metalness: 0.04, clearcoat: 0.55, clearcoatRoughness: 0.18
  });
  const matLed = makeMat('mat_glue_led', 'emissive_core', {
    color: glowHex, roughness: 0.10, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.studio_teal;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_glue_body) matByName.mat_glue_body.color.set(p.body);
    if (matByName.mat_glue_trim) matByName.mat_glue_trim.color.set(p.trim);
    if (matByName.mat_glue_rubber) matByName.mat_glue_rubber.color.set(p.rubber);
    if (matByName.mat_glue_trigger) matByName.mat_glue_trigger.color.set(p.trigger);
    if (matByName.mat_glue_led) {
      matByName.mat_glue_led.color.set(gHex);
      setDayEmissive(matByName.mat_glue_led, gHex, 0.28);
      setNightEmissive(matByName.mat_glue_led, gHex, 1.55);
    }
  });

  // 1. Handle Foot Pad & Ergonomic Swept Grip
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.074 * S, L.footH, 0.106 * S, 0.009 * S, 2, 2.45));
  const footMesh = markNamedPart(makeMesh('handle_foot_pad', footGeo, matRubber));
  footMesh.position.set(0, L.footH * 0.5, L.footZ);
  animGroup.add(footMesh);
  footGeo.dispose();

  const handlePts = [
    [L.footZ - 0.040 * S, L.footH * 0.65],
    [L.footZ + 0.042 * S, L.footH * 0.65],
    [L.footZ + 0.058 * S, 0.095 * S],
    [L.footZ + 0.072 * S, L.barrelY - 0.012 * S],
    [L.footZ - 0.004 * S, L.barrelY - 0.006 * S],
    [L.footZ - 0.036 * S, 0.125 * S]
  ];
  const handleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(handlePts, L.handleW, 0.011 * S, {
    axis: 'x', cornerRadius: 0.014 * S, bevelSegments: 2
  }), 0.10);
  const handleMesh = markNamedPart(makeMesh('gun_handle_main', handleGeo, matBody));
  animGroup.add(handleMesh);
  handleGeo.dispose();

  const gripPadPts = [
    [L.footZ - 0.028 * S, 0.042 * S],
    [L.footZ + 0.034 * S, 0.042 * S],
    [L.footZ + 0.048 * S, 0.155 * S],
    [L.footZ - 0.014 * S, 0.155 * S]
  ];
  const gripPadGeo = makeBeveledExtrude(gripPadPts, L.handleW + 0.010 * S, 0.006 * S, {
    axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2
  });
  const gripPadMesh = markNamedPart(makeMesh('handle_rubber_grip', gripPadGeo, matRubber));
  animGroup.add(gripPadMesh);
  gripPadGeo.dispose();

  // Rear Handle Rocker Switch (Back 3/4 Detail)
  const swBezelGeo = makeRoundedBox(0.028 * S, 0.044 * S, 0.018 * S, 0.005 * S, 2, 2.5);
  const swBezel = markNamedPart(makeMesh('power_switch_bezel', swBezelGeo, matTrim));
  swBezel.position.set(0, 0.096 * S, L.footZ - 0.034 * S);
  swBezel.rotation.x = 0.16;
  animGroup.add(swBezel);
  swBezelGeo.dispose();

  const swRockerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.028 * S, 0.016 * S, 0.004 * S, 2, 2.5));
  const swRocker = makeMesh('power_switch_rocker', swRockerGeo, matTrigger);
  swRocker.position.set(0, 0.098 * S, L.footZ - 0.042 * S);
  swRocker.rotation.x = 0.36;
  animGroup.add(swRocker);
  swRockerGeo.dispose();

  // Rear Strain-Relief Boot & Coiled Power Cord Tail (Asymmetric Workbench Grounding)
  const bootGeo = makeLatheProfile([
    [0, 0], [0.016 * S, 0], [0.015 * S, 0.012 * S], [0.012 * S, 0.024 * S],
    [0.0135 * S, 0.028 * S], [0.011 * S, 0.040 * S], [0.009 * S, 0.048 * S], [0, 0.048 * S]
  ], 12);
  const cordBoot = markNamedPart(makeMesh('cord_strain_boot', bootGeo, matRubber));
  cordBoot.rotation.x = -Math.PI * 0.5;
  cordBoot.position.set(0, 0.016 * S, L.footZ - 0.045 * S);
  animGroup.add(cordBoot);
  bootGeo.dispose();

  const cordPts = [
    [0, 0.016 * S, L.footZ - 0.088 * S],
    [-0.024 * S, 0.011 * S, L.footZ - 0.125 * S],
    [-0.068 * S, L.rCord, L.footZ - 0.132 * S],
    [-0.098 * S, L.rCord, L.footZ - 0.096 * S],
    [-0.104 * S, L.rCord + 0.003 * S, L.footZ - 0.056 * S]
  ];
  const cordGeo = makeTaperedTube(cordPts, L.rCord, 18, 10, { capEnds: true });
  const cordMesh = markNamedPart(makeMesh('power_cord_tail', cordGeo, matRubber));
  animGroup.add(cordMesh);
  cordGeo.dispose();

  const plugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.022 * S, 0.036 * S, 0.006 * S, 2, 2.5));
  const plugMesh = markNamedPart(makeMesh('power_cord_plug', plugGeo, matTrim));
  plugMesh.position.set(-0.104 * S, 0.011 * S, L.footZ - 0.042 * S);
  animGroup.add(plugMesh);
  plugGeo.dispose();

  // 2. Sculpted Main Heating Barrel Housing
  const zR = L.barrelZRear;
  const zF = L.barrelZFront;
  const bH = L.barrelH * 0.5;
  const barrelPts = [
    [zR, -bH * 0.72],
    [zR + 0.028 * S, -bH * 0.94],
    [zF - 0.042 * S, -bH * 0.98],
    [zF, -bH * 0.62],
    [zF, bH * 0.56],
    [zF - 0.038 * S, bH * 0.94],
    [0.010 * S, bH * 1.06],
    [zR + 0.036 * S, bH * 0.88],
    [zR, bH * 0.64]
  ];
  const barrelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(barrelPts, L.barrelW, 0.014 * S, {
    axis: 'x', cornerRadius: 0.016 * S, bevelSegments: 2
  }), 0.12);
  const barrelMesh = markNamedPart(makeMesh('barrel_body_main', barrelGeo, matBody));
  barrelMesh.position.set(0, L.barrelY, 0);
  animGroup.add(barrelMesh);
  barrelGeo.dispose();

  // Dorsal Top Crest Spine (Top-Down Color Blocking)
  const ridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.barrelW * 0.44, 0.018 * S, L.barrelLen * 0.72, 0.007 * S, 2, 2.45));
  const ridgeMesh = markNamedPart(makeMesh('barrel_top_ridge', ridgeGeo, matTrim));
  ridgeMesh.position.set(0, L.barrelY + bH * 0.96, -0.004 * S);
  animGroup.add(ridgeMesh);
  ridgeGeo.dispose();

  // Top Status LED & Heat-Ready Bar
  const ledBezelGeo = makeRoundedBox(0.030 * S, 0.012 * S, 0.034 * S, 0.004 * S, 2, 2.5);
  const ledBezel = markNamedPart(makeMesh('status_led_bezel', ledBezelGeo, matRubber));
  ledBezel.position.set(0, L.barrelY + bH * 1.04, L.barrelZRear + 0.056 * S);
  ledBezel.rotation.x = -0.18;
  animGroup.add(ledBezel);
  ledBezelGeo.dispose();

  const ledLensGeo = makeRoundedBox(0.018 * S, 0.010 * S, 0.022 * S, 0.004 * S, 2, 2.5);
  const ledLens = markNamedPart(makeMesh('status_led_lens', ledLensGeo, matLed, false));
  ledLens.position.set(0, L.barrelY + bH * 1.09, L.barrelZRear + 0.056 * S);
  ledLens.rotation.x = -0.18;
  animGroup.add(ledLens);
  ledLensGeo.dispose();

  // Side Recessed Cooling Vents & Screws
  const ventW = 0.014 * S;
  const ventH = 0.036 * S;
  const ventD = 0.056 * S;
  const finGeo = makeRoundedBox(0.008 * S, 0.026 * S, 0.007 * S, 0.002 * S, 1, 2.5);
  const screwGeo = new THREE.CylinderGeometry(0.0055 * S, 0.0055 * S, 0.005 * S, 8);
  const screwZPos = [L.barrelZRear + 0.032 * S, -0.010 * S, L.barrelZFront - 0.030 * S];

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const ventGeo = makeRecessedPanel(ventW, ventH, ventD, 0.006 * S, 0.008 * S, 0.003 * S, {
      upAxis: sx > 0 ? '+x' : '-x'
    });
    const ventMesh = markNamedPart(makeMesh(`barrel_vent_${tag}`, ventGeo, matTrim));
    ventMesh.position.set(sx * (L.barrelW * 0.5 - 0.002 * S), L.barrelY + 0.006 * S, L.barrelZFront - 0.052 * S);
    animGroup.add(ventMesh);
    ventGeo.dispose();

    for (const [fi, dz] of [-0.015 * S, 0, 0.015 * S].entries()) {
      const fin = makeMesh(`vent_fin_${tag}_${fi + 1}`, finGeo, matRubber);
      fin.position.set(sx * (L.barrelW * 0.5 + 0.002 * S), L.barrelY + 0.006 * S, L.barrelZFront - 0.052 * S + dz);
      animGroup.add(fin);
    }

    for (const [si, sz] of screwZPos.entries()) {
      const scr = makeMesh(`body_screw_${tag}_${si + 1}`, screwGeo, matChrome);
      scr.rotation.z = Math.PI * 0.5;
      scr.position.set(sx * (L.barrelW * 0.5 + 0.001 * S), L.barrelY - 0.022 * S, sz);
      animGroup.add(scr);
    }
  }
  finGeo.dispose();
  screwGeo.dispose();

  // Side Spec Plate Decal (512px Canvas Decal on Unobstructed Mid-Rear Cheek)
  const matSpecDecal = makeCanvasDecal('mat_glue_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#242A33';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.fillRect(24, 24, 26, h - 48);
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('PRO-GLUE 60W', 68, h * 0.36, w - 96);
    ctx2d.fillStyle = '#B8C4D0';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.fillText('TEMP 190C · SAFE', 68, h * 0.70, w - 96);
  }, { width: 512, height: 192, roughness: 0.32, metalness: 0.18 });
  mountSurfaceDecal('barrel_spec_decal_r', barrelMesh, matSpecDecal, [0.088 * S, 0.032 * S], {
    face: '-x',
    offsetUV: [0.038 * S, 0.008 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 3. Front Silicone Heat Guard & Precision Brass Nozzle
  const bootFrontGeo = makeLatheProfile([
    [0, 0], [0.029 * S, 0], [0.029 * S, 0.012 * S], [0.025 * S, 0.016 * S],
    [0.027 * S, 0.022 * S], [0.021 * S, 0.030 * S], [0.017 * S, 0.038 * S], [0, 0.038 * S]
  ], 16);
  const siliconeBoot = markNamedPart(makeMesh('nozzle_silicone_boot', bootFrontGeo, matRubber));
  siliconeBoot.rotation.x = Math.PI * 0.5;
  siliconeBoot.position.set(0, L.barrelY, L.barrelZFront - 0.010 * S);
  animGroup.add(siliconeBoot);
  bootFrontGeo.dispose();

  const nozzleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.015 * S, 0], [0.015 * S, 0.014 * S], [0.0115 * S, 0.018 * S],
    [0.010 * S, 0.034 * S], [0.0072 * S, 0.054 * S], [L.rNozzleTip, L.nozzleLen], [0, L.nozzleLen]
  ], 14), 0.12);
  const brassNozzle = markNamedPart(makeMesh('brass_nozzle', nozzleGeo, matBrass));
  brassNozzle.rotation.x = Math.PI * 0.5;
  brassNozzle.position.set(0, L.barrelY, L.barrelZFront + 0.022 * S);
  animGroup.add(brassNozzle);
  nozzleGeo.dispose();

  const heatRingGeo = new THREE.TorusGeometry(0.0125 * S, 0.0032 * S, 8, 16);
  const heatRing = markNamedPart(makeMesh('nozzle_heat_ring', heatRingGeo, matLed, false));
  heatRing.position.set(0, L.barrelY, L.barrelZFront + 0.040 * S);
  animGroup.add(heatRing);
  heatRingGeo.dispose();

  const nozzleTipZ = L.barrelZFront + 0.022 * S + L.nozzleLen;

  // 4. Hinged 2-Finger Squeeze Trigger
  const triggerPivot = markNamedPart(mountPivotAtLocal('trigger_pivot', animGroup, [0, L.triggerY, L.triggerZ], {
    role: 'trigger_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 32] },
    defaultOpenRatio: triggerPull
  }));
  const triggerOffset = makeOffsetGroup(triggerPivot, 'trigger_offset', { rot: [triggerPull * 0.48, 0, 0] });

  const trigPts = [
    [-0.014 * S, 0.014 * S],
    [0.016 * S, 0.014 * S],
    [0.024 * S, -0.022 * S],
    [0.014 * S, -0.044 * S],
    [0.020 * S, -0.068 * S],
    [0.006 * S, -0.088 * S],
    [-0.014 * S, -0.082 * S],
    [-0.006 * S, -0.044 * S],
    [-0.014 * S, -0.016 * S]
  ];
  const trigGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(trigPts, 0.024 * S, 0.005 * S, {
    axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2
  }), 0.10);
  const trigMesh = markNamedPart(makeMesh('trigger_blade', trigGeo, matTrigger));
  triggerOffset.add(trigMesh);
  trigGeo.dispose();

  const trigPinGeo = new THREE.CylinderGeometry(0.007 * S, 0.007 * S, L.handleW + 0.006 * S, 10);
  const trigPin = makeMesh('trigger_pivot_pin', trigPinGeo, matChrome);
  trigPin.rotation.z = Math.PI * 0.5;
  triggerPivot.add(trigPin);
  trigPinGeo.dispose();

  // 5. Fold-Out Chrome Wire Bench Stand (Grounded Flush at y = 0)
  const standPivot = markNamedPart(mountPivotAtLocal('stand_pivot', animGroup, [0, L.standHingeY, L.standHingeZ], {
    role: 'fold_stand',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 75] },
    defaultOpenRatio: 0
  }));
  const standOffset = makeOffsetGroup(standPivot, 'stand_offset');

  const standBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.barrelW * 0.88, 0.022 * S, 0.028 * S, 0.005 * S, 2, 2.5));
  const standBracket = markNamedPart(makeMesh('stand_hinge_bracket', standBracketGeo, matTrim));
  standBracket.position.set(0, L.standHingeY + 0.006 * S, L.standHingeZ);
  animGroup.add(standBracket);
  standBracketGeo.dispose();

  const dropY = -(L.standHingeY - L.rStandWire);
  const wirePts = [
    [-0.026 * S, 0.006 * S, 0],
    [-0.036 * S, dropY * 0.45, 0.018 * S],
    [-0.044 * S, dropY, 0.030 * S],
    [0, dropY, 0.034 * S],
    [0.044 * S, dropY, 0.030 * S],
    [0.036 * S, dropY * 0.45, 0.018 * S],
    [0.026 * S, 0.006 * S, 0]
  ];
  const standWireGeo = makeTaperedTube(wirePts, L.rStandWire, 24, 10, { capEnds: true });
  const standWire = markNamedPart(makeMesh('stand_wire_loop', standWireGeo, matChrome));
  standOffset.add(standWire);
  standWireGeo.dispose();

  const footCapGeo = makeRoundedBox(0.020 * S, L.rStandWire * 2.0, 0.022 * S, 0.004 * S, 2, 2.5);
  for (const sx of [-1, 1]) {
    const cap = makeMesh(`stand_rubber_foot_${sx > 0 ? 'l' : 'r'}`, footCapGeo, matRubber);
    cap.position.set(sx * 0.040 * S, dropY, 0.030 * S);
    standOffset.add(cap);
  }
  footCapGeo.dispose();

  // 6. Rear Glue-Stick Breech Collar & Optional Loaded + Spare Glue Sticks
  const breechGeo = makeLatheProfile([
    [0, 0], [0.024 * S, 0], [0.024 * S, 0.014 * S], [0.020 * S, 0.022 * S],
    [0.0155 * S, 0.022 * S], [0.0155 * S, 0.006 * S], [0, 0.006 * S]
  ], 16);
  const breechMesh = markNamedPart(makeMesh('breech_feed_collar', breechGeo, matTrim));
  breechMesh.rotation.x = -Math.PI * 0.5;
  breechMesh.position.set(0, L.barrelY + 0.003 * S, L.barrelZRear + 0.006 * S);
  animGroup.add(breechMesh);
  breechGeo.dispose();

  if (hasGlueStick) {
    const stickPivot = markNamedPart(mountPivotAtLocal('glue_stick_pivot', animGroup, [0, L.barrelY + 0.003 * S, L.barrelZRear], {
      role: 'glue_stick_feed',
      kind: 'prismatic_slide',
      axes: ['z'],
      limitsMeters: { z: [0, 0.055 * S] },
      defaultOpenRatio: 0
    }));
    const stickOffset = makeOffsetGroup(stickPivot, 'glue_stick_offset', { pos: [0, 0, triggerPull * 0.018 * S] });

    const stickGeo = makeLatheProfile([
      [0, -0.018 * S], [L.rStick, -0.018 * S], [L.rStick, L.stickLen - 0.006 * S],
      [L.rStick * 0.86, L.stickLen], [0, L.stickLen]
    ], 14);
    const stickMesh = markNamedPart(makeMesh('glue_stick_loaded', stickGeo, matGlue));
    stickMesh.rotation.x = -Math.PI * 0.5;
    stickOffset.add(stickMesh);
    stickGeo.dispose();

    const beadGeo = makeSmoothBlob(0.0075 * S, {
      wSeg: 10, hSeg: 8, amp: 0.10, freq: 2.6, scaleX: 0.9, scaleY: 1.0, scaleZ: 1.35, seed: 11
    });
    const glueBead = markNamedPart(makeMesh('nozzle_glue_bead', beadGeo, matGlue));
    glueBead.position.set(0, L.barrelY - 0.001 * S, nozzleTipZ + 0.003 * S);
    animGroup.add(glueBead);
    beadGeo.dispose();

    // Asymmetric Left-Side (+X) Spare Glue Stick Clip & Spare Stick
    const clipX = L.barrelW * 0.5 + 0.014 * S;
    const clipY = L.barrelY + 0.002 * S;
    const clipGeo = new THREE.TorusGeometry(L.rStick * 0.86, 0.0042 * S, 8, 14, Math.PI * 1.45);
    for (const [ci, cz] of [L.barrelZRear + 0.044 * S, -0.014 * S].entries()) {
      const clip = makeMesh(`spare_stick_clip_${ci + 1}`, clipGeo, matTrim);
      clip.rotation.z = -Math.PI * 0.72;
      clip.position.set(clipX, clipY, cz);
      animGroup.add(clip);
    }
    clipGeo.dispose();

    const spareGeo = makeLatheProfile([
      [0, 0], [L.rStick * 0.78, 0], [L.rStick * 0.78, 0.118 * S],
      [L.rStick * 0.65, 0.122 * S], [0, 0.122 * S]
    ], 12);
    const spareStick = markNamedPart(makeMesh('spare_glue_stick', spareGeo, matGlue));
    spareStick.rotation.x = Math.PI * 0.5;
    spareStick.position.set(clipX, clipY, L.barrelZRear + 0.022 * S);
    animGroup.add(spareStick);
    spareGeo.dispose();
  }

  // 7. Standard Sockets & Analytical Colliders
  addSocket('grip', animGroup, [0, 0.105 * S, L.footZ + 0.012 * S], [0, 0, 0], {
    provides: 'tool'
  });
  addSocket('muzzle_fx', animGroup, [0, L.barrelY, nozzleTipZ + 0.004 * S], [0, 0, 0], {
    accepts: ['vfx_muzzle', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, L.barrelY + 0.003 * S, L.barrelZRear - 0.018 * S], [0, Math.PI, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider(barrelMesh, { name: 'col_glue_gun_barrel', type: 'box', parentNode: animGroup, layer: 'prop' });
  addAutoCollider(handleMesh, { name: 'col_glue_gun_handle', type: 'box', parentNode: animGroup, layer: 'prop' });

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