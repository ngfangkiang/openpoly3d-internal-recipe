// Asset: folding_multi_tool | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Folding tactical/camping multi-tool with articulated Z-hinged blades, recessed steel chassis,
// ergonomic contoured scales, rear pocket clip, lanyard ring, and optional rescue LED module.

export const meta = {
  id: 'folding_multi_tool',
  name: 'Folding Camping Multi-Tool',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.36,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactable_mechanism', 'foldable_tools', 'customizable_colorway'],
  sceneTags: ['camping', 'outdoor', 'multitool', 'tool', 'survival', 'knife', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    grip: 'Center ergonomic handle grip for equipping as a handheld survival tool',
    slot_1: 'Lanyard carabiner ring at the rear bolster for attaching paracord or keychains',
    top_stack: 'Top spine anchor on the main housing for status markers or small attachments'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'alpine_red',
      options: ['alpine_red', 'ranger_olive', 'cobalt_rescue', 'titanium_slate']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bodyLength: {
      type: 'number',
      group: 'proportion',
      default: 0.46,
      min: 0.36,
      max: 0.58,
      step: 0.02
    },
    toolPack: {
      type: 'select',
      group: 'structure',
      default: 'full_survival',
      options: ['compact_edc', 'full_survival', 'rescue_led']
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.60,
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Alpine Survival Multi-Tool',
      values: { colorway: 'alpine_red', accentColor: '', bodyLength: 0.46, toolPack: 'full_survival', openAmount: 0.60, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Pocket EDC',
      values: { colorway: 'titanium_slate', accentColor: '', bodyLength: 0.36, toolPack: 'compact_edc', openAmount: 0.25, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Expedition Rescue Pro',
      values: { colorway: 'ranger_olive', accentColor: '', bodyLength: 0.58, toolPack: 'rescue_led', openAmount: 0.85, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Rescue Beacon',
      values: { colorway: 'cobalt_rescue', accentColor: '#00E5FF', bodyLength: 0.50, toolPack: 'rescue_led', openAmount: 0.70, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Full-Open Ranger EDC',
      values: { colorway: 'ranger_olive', accentColor: '#FF9E2C', bodyLength: 0.42, toolPack: 'compact_edc', openAmount: 1.0, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'camping_brass_lantern',
    'field_compass_pouch',
    'foldable_camp_hatchet',
    'insulated_trail_canteen'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['alpine_red', 'ranger_olive', 'cobalt_rescue', 'titanium_slate'], 'alpine_red');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bodyLength = clamp(options.bodyLength, 0.36, 0.58, 0.46);
  const toolPack = pick(options.toolPack, ['compact_edc', 'full_survival', 'rescue_led'], 'full_survival');
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.60);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({ colorway, accentColor, bodyLength, toolPack, openAmount, nightMode, scale: S });

  inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    alpine_red:     { scale: '#C93B4B', rubber: '#2D323B', steel: '#C2CDD8', dark: '#3A414A', brass: '#D4A24C', glow: '#FF9E2C', badgeBg: '#8F2432' },
    ranger_olive:   { scale: '#4B6B47', rubber: '#2B2E2A', steel: '#B8C4D0', dark: '#363C38', brass: '#CFA04A', glow: '#7EE787', badgeBg: '#32482F' },
    cobalt_rescue:  { scale: '#2F6FD6', rubber: '#262C36', steel: '#C8D3DF', dark: '#323A46', brass: '#E0B254', glow: '#00E5FF', badgeBg: '#1D4991' },
    titanium_slate: { scale: '#64707D', rubber: '#282C33', steel: '#CDD6E0', dark: '#363D47', brass: '#D4A24C', glow: '#FF5E3A', badgeBg: '#3F4852' }
  };
  const pal = PALETTES[colorway] || PALETTES.alpine_red;
  const glowHex = resolveHex(accentColor, pal.glow);

  const hasExtraTools = toolPack !== 'compact_edc';
  const hasRescueLed = toolPack === 'rescue_led';

  const bodyLen = bodyLength * S;
  const halfLen = bodyLen * 0.5;
  const bodyH = 0.125 * S;
  const footH = 0.016 * S;
  const chassisD = (hasExtraTools ? 0.104 : 0.080) * S;
  const scaleThick = 0.022 * S;
  const totalHalfD = chassisD * 0.5 + scaleThick;
  const bodyCenterY = footH + bodyH * 0.5;
  const pivotX = halfLen - 0.056 * S;
  const pivotY = bodyCenterY + 0.014 * S;
  const laneZOuter = (hasExtraTools ? 0.029 : 0.017) * S;
  const laneZInner = 0.010 * S;
  const bladeThick = 0.013 * S;
  const maxBladeLen = Math.max(0.24 * S, bodyLen * 0.78);
  const rPivot = 0.020 * S;
  const rStud = 0.012 * S;
  const rLed = 0.022 * S;
  const rRing = 0.032 * S;

  const L = strictLayout({
    S, hasExtraTools, hasRescueLed,
    bodyLen, halfLen, bodyH, footH, chassisD, scaleThick, totalHalfD,
    bodyCenterY, pivotX, pivotY, laneZOuter, laneZInner,
    bladeThick, maxBladeLen, rPivot, rStud, rLed, rRing
  });

  const matScale = makeMat('mat_tool_scale', 'primary_surface', {
    color: pal.scale, roughness: 0.42, metalness: 0.12, hdrMetalness: 0.30,
    aoMode: 'warm', weathering: 'subtle'
  });
  const matRubber = makeMat('mat_tool_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02,
    microKind: 'rubber', normalScale: 0.55
  });
  const matSteel = makeMat('mat_tool_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
  });
  const matDarkMetal = makeMat('mat_tool_dark_metal', 'metal_hardware', {
    color: pal.dark, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84
  });
  const matBrass = makeMat('mat_tool_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matGlow = makeMat('mat_tool_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matLens = makeMat('mat_tool_lens', 'glass_clear', {
    color: '#D8F2FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.alpine_red;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_tool_scale) matByName.mat_tool_scale.color.set(p.scale);
    if (matByName.mat_tool_rubber) matByName.mat_tool_rubber.color.set(p.rubber);
    if (matByName.mat_tool_steel) matByName.mat_tool_steel.color.set(p.steel);
    if (matByName.mat_tool_dark_metal) matByName.mat_tool_dark_metal.color.set(p.dark);
    if (matByName.mat_tool_brass) matByName.mat_tool_brass.color.set(p.brass);
    if (matByName.mat_tool_glow) {
      matByName.mat_tool_glow.color.set(gHex);
      setDayEmissive(matByName.mat_tool_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_tool_glow, gHex, 1.55);
    }
  });

  // 1. Primary Chassis Core & Lower Spine Rubber Feet
  const chassisGeo = makeRecessedPanel(L.bodyLen, L.bodyH, L.chassisD, 0.015 * S, L.bodyH * 0.56, 0.010 * S, { upAxis: '+y' });
  const chassisMesh = markNamedPart(makeMesh('handle_chassis_core', chassisGeo, matDarkMetal));
  chassisMesh.position.set(0, L.bodyCenterY, 0);
  animGroup.add(chassisMesh);
  chassisGeo.dispose();

  const footGeo = makeRoundedBox(L.bodyLen * 0.30, L.footH + 0.010 * S, L.chassisD * 0.92, 0.008 * S, 2, 2.4);
  for (const [fTag, fx] of [['l', -L.halfLen * 0.52], ['r', L.halfLen * 0.52]]) {
    const foot = makeMesh(`rubber_spine_foot_${fTag}`, footGeo, matRubber);
    foot.position.set(fx, (L.footH + 0.010 * S) * 0.5, 0);
    animGroup.add(foot);
  }
  footGeo.dispose();

  // Inner brushed steel liner plates flanking the chassis
  const linerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyLen * 0.96, L.bodyH * 0.92, 0.010 * S, 0.004 * S, 1, 2.5));
  for (const [lTag, sz] of [['f', 1], ['b', -1]]) {
    const liner = makeMesh(`handle_liner_${lTag}`, linerGeo, matSteel);
    liner.position.set(0, L.bodyCenterY, sz * (L.chassisD * 0.5 + 0.002 * S));
    animGroup.add(liner);
  }
  linerGeo.dispose();

  // 2. Sculpted Contoured Handle Scales (+Z Front & -Z Back)
  const shX = L.halfLen * 0.94;
  const shY = L.bodyH * 0.49;
  const scaleProfile = [
    [-shX, -shY * 0.80],
    [-shX * 0.55, -shY * 1.02],
    [0, -shY * 0.90],
    [shX * 0.55, -shY * 1.02],
    [shX, -shY * 0.80],
    [shX, shY * 0.82],
    [shX * 0.55, shY * 1.04],
    [0, shY * 0.98],
    [-shX * 0.55, shY * 1.04],
    [-shX, shY * 0.82]
  ];
  const scaleGeo = makeBeveledExtrude(scaleProfile, L.scaleThick, 0.007 * S, {
    axis: 'z', cornerRadius: 0.020 * S, bevelSegments: 2
  });
  const frontScale = markNamedPart(makeMesh('handle_scale_front', scaleGeo, matScale));
  frontScale.position.set(0, L.bodyCenterY, L.chassisD * 0.5 + L.scaleThick * 0.48);
  animGroup.add(frontScale);

  const backScale = markNamedPart(makeMesh('handle_scale_back', scaleGeo, matScale));
  backScale.position.set(0, L.bodyCenterY, -(L.chassisD * 0.5 + L.scaleThick * 0.48));
  animGroup.add(backScale);
  scaleGeo.dispose();

  // Tactile rubberized grip ribs on both scales
  const ribGeo = makeRoundedBox(0.022 * S, L.bodyH * 0.54, 0.012 * S, 0.005 * S, 2, 2.3);
  for (const sz of [-1, 1]) {
    const faceTag = sz > 0 ? 'f' : 'b';
    for (const [rIdx, rx] of [[1, -0.055 * S], [2, 0.0], [3, 0.055 * S]]) {
      const rib = makeMesh(`grip_rib_${faceTag}_${rIdx}`, ribGeo, matRubber);
      rib.position.set(rx + (sz > 0 ? 0.048 * S : -0.048 * S), L.bodyCenterY - 0.004 * S, sz * (L.totalHalfD + 0.002 * S));
      animGroup.add(rib);
    }
  }
  ribGeo.dispose();

  // 512px Front Scale Alpine Emblem Decal
  const matEmblemDecal = makeCanvasDecal('mat_tool_emblem_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = pal.badgeBg;
    ctx2d.beginPath();
    ctx2d.roundRect(14, 14, w - 28, h - 28, 22);
    ctx2d.fill();
    ctx2d.strokeStyle = '#E6EBF0';
    ctx2d.lineWidth = 10;
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.fillRect(w * 0.20, h * 0.38, w * 0.24, h * 0.24);
    ctx2d.fillRect(w * 0.27, h * 0.22, w * 0.10, h * 0.56);
    ctx2d.fillStyle = '#F5F7FA';
    ctx2d.font = 'bold 46px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('MT-10', w * 0.50, h * 0.52, w * 0.40);
  }, { width: 512, height: 256, roughness: 0.30, metalness: 0.20 });

  mountSurfaceDecal('tool_emblem_decal', frontScale, matEmblemDecal, [0.125 * S, 0.062 * S], {
    face: '+z',
    offsetUV: [-0.055 * S, 0.002 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Oversized brass pivot bosses + hex screw caps (Front & Back)
  const bossGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [L.rPivot, 0], [L.rPivot, 0.008 * S], [L.rPivot * 0.78, 0.013 * S], [0, 0.013 * S]
  ], 14));
  const screwGeo = makeFaceted(new THREE.CylinderGeometry(L.rPivot * 0.42, L.rPivot * 0.42, 0.008 * S, 6));
  for (const sz of [-1, 1]) {
    const fTag = sz > 0 ? 'f' : 'b';
    for (const [pTag, px] of [['l', -L.pivotX], ['r', L.pivotX]]) {
      const boss = makeMesh(`pivot_boss_${fTag}_${pTag}`, bossGeo, matBrass);
      boss.rotation.x = sz > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
      boss.position.set(px, L.pivotY, sz * (L.totalHalfD - 0.002 * S));
      animGroup.add(boss);

      const screw = makeMesh(`pivot_screw_${fTag}_${pTag}`, screwGeo, matDarkMetal);
      screw.rotation.x = Math.PI * 0.5;
      screw.position.set(px, L.pivotY, sz * (L.totalHalfD + 0.011 * S));
      animGroup.add(screw);
    }
  }
  bossGeo.dispose();
  screwGeo.dispose();

  // Safety Liner-Lock Slider + Localized Glowing Indicator Dot on Front Scale
  const lockSliderGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, 0.024 * S, 0.014 * S, 0.005 * S, 2, 2.4));
  const lockSlider = markNamedPart(makeMesh('safety_lock_slider', lockSliderGeo, matBrass));
  lockSlider.position.set(L.pivotX - 0.072 * S, L.bodyCenterY + L.bodyH * 0.24, L.totalHalfD + 0.003 * S);
  animGroup.add(lockSlider);
  lockSliderGeo.dispose();

  const lockLedGeo = new THREE.SphereGeometry(0.0075 * S, 10, 8);
  const lockLed = makeMesh('lock_indicator_led', lockLedGeo, matGlow, false);
  lockLed.position.set(L.pivotX - 0.072 * S, L.bodyCenterY + L.bodyH * 0.24, L.totalHalfD + 0.010 * S);
  animGroup.add(lockLed);
  lockLedGeo.dispose();

  // Sculpted Spring-Steel Pocket/Belt Clip on Back Scale (-Z)
  const clipMountGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.040 * S, 0.014 * S, 0.006 * S, 2, 2.5));
  const clipMount = markNamedPart(makeMesh('belt_clip_mount', clipMountGeo, matDarkMetal));
  clipMount.position.set(L.halfLen * 0.44, L.bodyCenterY, -(L.totalHalfD + 0.005 * S));
  animGroup.add(clipMount);
  clipMountGeo.dispose();

  const clipArmProfile = [
    [0.018 * S, -0.016 * S],
    [-L.bodyLen * 0.46, -0.011 * S],
    [-L.bodyLen * 0.52, -0.004 * S],
    [-L.bodyLen * 0.52, 0.010 * S],
    [-L.bodyLen * 0.46, 0.013 * S],
    [0.018 * S, 0.016 * S]
  ];
  const clipArmGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(clipArmProfile, 0.010 * S, 0.003 * S, {
    axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 2
  }));
  const clipArm = markNamedPart(makeMesh('belt_clip_arm', clipArmGeo, matSteel));
  clipArm.position.set(L.halfLen * 0.44, L.bodyCenterY, -(L.totalHalfD + 0.017 * S));
  animGroup.add(clipArm);
  clipArmGeo.dispose();

  // 3. End Bolsters, Lanyard Ring & Optional Rescue LED Module
  const bolsterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, L.bodyH * 0.96, L.chassisD + 0.022 * S, 0.014 * S, 2, 2.4));
  for (const [bTag, bx] of [['rear', -(L.halfLen - 0.010 * S)], ['front', L.halfLen - 0.010 * S]]) {
    const bolster = markNamedPart(makeMesh(`handle_bolster_${bTag}`, bolsterGeo, matSteel));
    bolster.position.set(bx, L.bodyCenterY, 0);
    animGroup.add(bolster);
  }
  bolsterGeo.dispose();

  const shackleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.034 * S, 0.026 * S, 0.007 * S, 2, 2.4));
  const shackle = makeMesh('lanyard_shackle', shackleGeo, matBrass);
  shackle.position.set(-(L.halfLen + 0.014 * S), L.bodyCenterY - 0.012 * S, 0);
  animGroup.add(shackle);
  shackleGeo.dispose();

  const ringGeo = new THREE.TorusGeometry(L.rRing, 0.0075 * S, 8, 18);
  const lanyardRing = markNamedPart(makeMesh('lanyard_ring', ringGeo, matSteel));
  lanyardRing.position.set(-(L.halfLen + 0.046 * S), L.bodyCenterY - 0.012 * S, 0);
  animGroup.add(lanyardRing);
  ringGeo.dispose();

  if (L.hasRescueLed) {
    const ledHousingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [L.rLed * 0.95, 0], [L.rLed * 1.05, 0.038 * S], [L.rLed * 1.12, 0.056 * S], [0, 0.056 * S]
    ], 16));
    const ledHousing = markNamedPart(makeMesh('rescue_led_housing', ledHousingGeo, matDarkMetal));
    ledHousing.rotation.z = -Math.PI * 0.5;
    ledHousing.position.set(L.halfLen - 0.002 * S, L.bodyCenterY - 0.008 * S, 0);
    animGroup.add(ledHousing);
    ledHousingGeo.dispose();

    const bezelGeo = new THREE.TorusGeometry(L.rLed * 1.02, 0.005 * S, 8, 16);
    const ledBezel = makeMesh('rescue_led_bezel', bezelGeo, matBrass);
    ledBezel.rotation.y = Math.PI * 0.5;
    ledBezel.position.set(L.halfLen + 0.054 * S, L.bodyCenterY - 0.008 * S, 0);
    animGroup.add(ledBezel);
    bezelGeo.dispose();

    const emitterGeo = new THREE.CylinderGeometry(L.rLed * 0.72, L.rLed * 0.72, 0.008 * S, 12);
    const ledEmitter = makeMesh('rescue_led_emitter', emitterGeo, matGlow, false);
    ledEmitter.rotation.z = -Math.PI * 0.5;
    ledEmitter.position.set(L.halfLen + 0.052 * S, L.bodyCenterY - 0.008 * S, 0);
    animGroup.add(ledEmitter);
    emitterGeo.dispose();

    const lensGeo = new THREE.SphereGeometry(L.rLed * 0.86, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.5);
    const ledLens = makeMesh('rescue_led_lens', lensGeo, matLens, false);
    ledLens.rotation.z = -Math.PI * 0.5;
    ledLens.position.set(L.halfLen + 0.052 * S, L.bodyCenterY - 0.008 * S, 0);
    animGroup.add(ledLens);
    lensGeo.dispose();

    const breakerGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(0.016 * S, 0.036 * S, 6)));
    const glassBreaker = markNamedPart(makeMesh('tungsten_glass_breaker', breakerGeo, matDarkMetal));
    glassBreaker.rotation.z = Math.PI * 0.5;
    glassBreaker.position.set(-(L.halfLen + 0.022 * S), L.bodyCenterY + 0.026 * S, 0);
    animGroup.add(glassBreaker);
    breakerGeo.dispose();
  }

  // Shared brass pivot washer helper
  const washerGeo = new THREE.CylinderGeometry(0.024 * S, 0.024 * S, L.bladeThick + 0.005 * S, 12);

  // 4. Primary Articulated Tool: Main Drop-Point Survival Blade (`lever_pivot`, +X hinge, swings -Z)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.pivotX, L.pivotY, L.laneZOuter], {
    role: 'tool_blade_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-155, 0] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_open_offset', {
    rot: [0, 0, -openAmount * (Math.PI * 0.80)]
  });

  const bLen = L.maxBladeLen;
  const bladeProfile = [
    [0.020 * S, -0.018 * S],
    [-0.040 * S, -0.022 * S],
    [-0.055 * S, -0.012 * S],
    [-bLen * 0.56, -0.026 * S],
    [-bLen * 0.84, -0.016 * S],
    [-bLen, 0.008 * S],
    [-bLen * 0.78, 0.028 * S],
    [-bLen * 0.24, 0.032 * S],
    [0.016 * S, 0.022 * S]
  ];
  const mainBladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bladeProfile, L.bladeThick, 0.004 * S, {
    axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 2
  }), 0.16);
  const mainBlade = markNamedPart(makeMesh('main_survival_blade', mainBladeGeo, matSteel));
  leverOffset.add(mainBlade);
  mainBladeGeo.dispose();

  const fullerGeo = makeRoundedBox(bLen * 0.42, 0.009 * S, L.bladeThick + 0.005 * S, 0.003 * S, 1, 2.4);
  const bladeFuller = makeMesh('blade_fuller_ridge', fullerGeo, matDarkMetal);
  bladeFuller.position.set(-bLen * 0.40, 0.013 * S, 0);
  leverOffset.add(bladeFuller);
  fullerGeo.dispose();

  const studGeo = bakeConvexEdgeHighlight(new THREE.CylinderGeometry(L.rStud, L.rStud, L.bladeThick + 0.024 * S, 10));
  const thumbStud = makeMesh('blade_thumb_stud', studGeo, matBrass);
  thumbStud.rotation.x = Math.PI * 0.5;
  thumbStud.position.set(-bLen * 0.26, 0.024 * S, 0);
  leverOffset.add(thumbStud);
  studGeo.dispose();

  const studGlowGeo = new THREE.TorusGeometry(L.rStud * 0.85, 0.0032 * S, 6, 12);
  const studGlow = makeMesh('blade_tritium_ring', studGlowGeo, matGlow, false);
  studGlow.position.set(-bLen * 0.26, 0.024 * S, L.bladeThick * 0.5 + 0.012 * S);
  leverOffset.add(studGlow);
  studGlowGeo.dispose();

  const bladeWasher = makeMesh('blade_pivot_washer', washerGeo, matBrass);
  bladeWasher.rotation.x = Math.PI * 0.5;
  leverOffset.add(bladeWasher);

  // 5. Secondary Articulated Tool: Bottle/Can Opener & Pry Flathead (`opener_pivot`, -X hinge, swings +Z)
  const openerPivot = markNamedPart(mountPivotAtLocal('opener_pivot', animGroup, [-L.pivotX, L.pivotY, -L.laneZOuter], {
    role: 'tool_opener_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [0, 150] },
    defaultOpenRatio: openAmount
  }));
  const openerOffset = makeOffsetGroup(openerPivot, 'opener_open_offset', {
    rot: [0, 0, openAmount * (Math.PI * 0.72)]
  });

  const oLen = L.maxBladeLen * 0.68;
  const openerProfile = [
    [-0.018 * S, -0.016 * S],
    [oLen * 0.45, -0.014 * S],
    [oLen * 0.55, -0.028 * S],
    [oLen * 0.70, -0.028 * S],
    [oLen * 0.64, -0.008 * S],
    [oLen * 0.88, -0.012 * S],
    [oLen, -0.004 * S],
    [oLen, 0.014 * S],
    [oLen * 0.74, 0.024 * S],
    [0.014 * S, 0.020 * S]
  ];
  const openerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(openerProfile, L.bladeThick, 0.003 * S, {
    axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 2
  }), 0.14);
  const openerMesh = markNamedPart(makeMesh('bottle_opener_tool', openerGeo, matSteel));
  openerOffset.add(openerMesh);
  openerGeo.dispose();

  const openerWasher = makeMesh('opener_pivot_washer', washerGeo, matBrass);
  openerWasher.rotation.x = Math.PI * 0.5;
  openerOffset.add(openerWasher);

  // 6. Conditional Extra Tools (`toolPack !== 'compact_edc'`): Serrated Wood Saw & Hex Bit Driver
  if (L.hasExtraTools) {
    // Serrated Wood Saw (`saw_pivot`, -X hinge, swings +Z)
    const sawPivot = markNamedPart(mountPivotAtLocal('saw_pivot', animGroup, [-L.pivotX, L.pivotY, L.laneZInner], {
      role: 'tool_saw_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['z'],
      limitsDeg: { z: [0, 135] },
      defaultOpenRatio: openAmount
    }));
    const sawOffset = makeOffsetGroup(sawPivot, 'saw_open_offset', {
      rot: [0, 0, openAmount * (Math.PI * 0.56)]
    });

    const sLen = L.maxBladeLen * 0.88;
    const sawPts = [[-0.018 * S, -0.015 * S], [0.042 * S, -0.014 * S]];
    const toothCount = 7;
    const toothSpan = (sLen - 0.064 * S) / toothCount;
    for (let i = 0; i < toothCount; i++) {
      const tx0 = 0.042 * S + i * toothSpan;
      sawPts.push([tx0 + toothSpan * 0.45, -0.026 * S]);
      sawPts.push([tx0 + toothSpan, -0.011 * S]);
    }
    sawPts.push([sLen, 0.004 * S], [sLen * 0.94, 0.022 * S], [-0.014 * S, 0.020 * S]);
    const sawGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(sawPts, L.bladeThick * 0.92, 0.0025 * S, {
      axis: 'z', cornerRadius: 0.002 * S, bevelSegments: 1
    }), 0.14);
    const sawMesh = markNamedPart(makeMesh('wood_saw_blade', sawGeo, matSteel));
    sawOffset.add(sawMesh);
    sawGeo.dispose();

    const sawWasher = makeMesh('saw_pivot_washer', washerGeo, matBrass);
    sawWasher.rotation.x = Math.PI * 0.5;
    sawOffset.add(sawWasher);

    // Hex Bit Driver (`driver_pivot`, +X hinge, swings -Z)
    const driverPivot = markNamedPart(mountPivotAtLocal('driver_pivot', animGroup, [L.pivotX, L.pivotY, -L.laneZInner], {
      role: 'tool_driver_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['z'],
      limitsDeg: { z: [-125, 0] },
      defaultOpenRatio: openAmount
    }));
    const driverOffset = makeOffsetGroup(driverPivot, 'driver_open_offset', {
      rot: [0, 0, -openAmount * (Math.PI * 0.52)]
    });

    const dLen = L.maxBladeLen * 0.72;
    const driverArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(dLen * 0.72, 0.028 * S, L.bladeThick, 0.004 * S, 2, 2.4));
    const driverArm = markNamedPart(makeMesh('hex_driver_arm', driverArmGeo, matSteel));
    driverArm.position.set(-dLen * 0.34, 0, 0);
    driverOffset.add(driverArm);
    driverArmGeo.dispose();

    const collarGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.CylinderGeometry(0.017 * S, 0.017 * S, 0.044 * S, 6)));
    const hexCollar = makeMesh('hex_driver_collar', collarGeo, matDarkMetal);
    hexCollar.rotation.z = Math.PI * 0.5;
    hexCollar.position.set(-dLen * 0.78, 0, 0);
    driverOffset.add(hexCollar);
    collarGeo.dispose();

    const bitTipGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [0.011 * S, 0], [0.011 * S, 0.026 * S], [0.004 * S, 0.044 * S], [0, 0.044 * S]
    ], 8));
    const bitTip = makeMesh('phillips_bit_tip', bitTipGeo, matBrass);
    bitTip.rotation.z = Math.PI * 0.5;
    bitTip.position.set(-dLen * 0.90, 0, 0);
    driverOffset.add(bitTip);
    bitTipGeo.dispose();

    const driverWasher = makeMesh('driver_pivot_washer', washerGeo, matBrass);
    driverWasher.rotation.x = Math.PI * 0.5;
    driverOffset.add(driverWasher);
  }
  washerGeo.dispose();

  // 7. Standard Sockets & Analytical Collider
  addSocket('grip', animGroup, [0, L.bodyCenterY, 0], [0, 0, 0], {
    provides: 'tool'
  });
  addSocket('slot_1', animGroup, [-(L.halfLen + 0.076 * S), L.bodyCenterY - 0.012 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('top_stack', animGroup, [0, L.footH + L.bodyH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider([chassisMesh, frontScale, backScale], {
    name: 'col_multitool_handle',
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