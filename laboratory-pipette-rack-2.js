// Asset: laboratory_pipette_rack | Pack: science_edu | OpenPoly3D V1.0 Recipe
export const meta = {
  id: 'laboratory_pipette_rack',
  name: 'Laboratory Pipette Rack',
  pack: 'science_edu',
  archetype: 'web3d_showcase',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.68,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['web3d_showcase', 'placeable_floor', 'science_equipment', 'customizable_colorway'],
  sceneTags: ['science', 'lab', 'laboratory', 'pipette', 'rack', 'clinical', 'chemistry', 'biotech'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    label_anchor: 'Floating holographic label or telemetry tooltip anchor above the pipette rack',
    slot_1: 'Primary micropipette cradle slot for lab instruments or tool pickups'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'clinical_white',
      options: ['clinical_white', 'biotech_slate', 'sterile_mint']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    rackWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.08,
      min: 0.84,
      max: 1.32,
      step: 0.04
    },
    pipetteCount: {
      type: 'number',
      group: 'structure',
      default: 4,
      min: 2,
      max: 6,
      step: 1
    },
    hasTipBox: {
      type: 'boolean',
      group: 'structure',
      default: true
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
      min: 0.8,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Clinical 4-Channel Lab Rack',
      values: { colorway: 'clinical_white', accentColor: '', rackWidth: 1.08, pipetteCount: 4, hasTipBox: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact 2-Pipette Stand',
      values: { colorway: 'sterile_mint', accentColor: '', rackWidth: 0.84, pipetteCount: 2, hasTipBox: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand 6-Pipette Biotech Station',
      values: { colorway: 'biotech_slate', accentColor: '', rackWidth: 1.32, pipetteCount: 6, hasTipBox: true, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'UV-C Sterilization Night Mode',
      values: { colorway: 'biotech_slate', accentColor: '#00E5FF', rackWidth: 1.16, pipetteCount: 5, hasTipBox: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open 4-Pipette Bare Frame',
      values: { colorway: 'sterile_mint', accentColor: '#3FB950', rackWidth: 1.04, pipetteCount: 4, hasTipBox: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'laboratory_centrifuge_unit',
    'laboratory_microscope_pro',
    'laboratory_beaker_tray',
    'laboratory_reagent_bottle_set'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile, makeMat, makeMesh, makeStrutBetween,
    mountPivotAtLocal, mountOnBounds,
    makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
    makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['clinical_white', 'biotech_slate', 'sterile_mint'], 'clinical_white');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const rackWidth = clamp(options.rackWidth, 0.84, 1.32, 1.08);
  const pipetteCount = clampInt(options.pipetteCount, 2, 6, 4);
  const hasTipBox = options.hasTipBox !== undefined ? Boolean(options.hasTipBox) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({ colorway, accentColor, rackWidth, pipetteCount, hasTipBox, nightMode, scale: S });

  const PALETTES = {
    clinical_white: { enamel: '#EEF3F7', rubber: '#2D343E', steel: '#BCC8D4', accent: '#2F6FD6', capAlt: '#E05263', led: '#00E5FF', glass: '#B5E4FA' },
    biotech_slate:  { enamel: '#3C4654', rubber: '#222730', steel: '#C4D0DC', accent: '#00B8D9', capAlt: '#FF9E2C', led: '#00E5FF', glass: '#9CDCF8' },
    sterile_mint:   { enamel: '#DFF2EC', rubber: '#2C3A3B', steel: '#B4C4CE', accent: '#3B8C5A', capAlt: '#F2B83B', led: '#3FB950', glass: '#BDEEE6' }
  };
  const pal = PALETTES[colorway] || PALETTES.clinical_white;
  const ledHex = resolveHex(accentColor, pal.led);
  const accentHex = resolveHex(accentColor, pal.accent);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const frameW = rackWidth * S;
  const tipBoxW = hasTipBox ? 0.30 * S : 0;
  const tipBoxD = 0.24 * S;
  const tipBoxH = 0.20 * S;
  const dockGap = hasTipBox ? 0.06 * S : 0;
  const baseW = frameW + tipBoxW + dockGap + 0.10 * S;
  const baseH = 0.115 * S;
  const baseD = 0.52 * S;
  const footH = 0.026 * S;
  const baseTopY = footH + baseH;
  const frameCenterX = hasTipBox ? (-baseW * 0.5 + 0.05 * S + frameW * 0.5) : 0;
  const tipBoxX = hasTipBox ? (baseW * 0.5 - 0.05 * S - tipBoxW * 0.5) : 0;
  const pillarW = 0.068 * S;
  const pillarH = 0.86 * S;
  const topRailY = baseTopY + pillarH - 0.048 * S;
  const topRailZ = -0.02 * S;
  const bumperY = baseTopY + 0.30 * S;
  const bumperZ = -0.055 * S;
  const L = strictLayout({
    S, frameW, tipBoxW, tipBoxD, tipBoxH, dockGap,
    baseW, baseH, baseD, footH, baseTopY,
    frameCenterX, tipBoxX, pillarW, pillarH, topRailY, topRailZ, bumperY, bumperZ,
    pipetteCount, hasTipBox: hasTipBox ? 1 : 0
  });

  const matEnamel = makeMat('mat_rack_enamel', 'primary_surface', {
    color: pal.enamel, roughness: 0.36, metalness: 0.06, hdrClearcoat: 0.55, hdrClearcoatRoughness: 0.18
  });
  const matRubber = makeMat('mat_rack_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matSteel = makeMat('mat_rack_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92
  });
  const matAccent = makeMat('mat_rack_accent', 'cloth_accent', {
    color: accentHex, roughness: 0.34, metalness: 0.08, hdrClearcoat: 0.45
  });
  const matCapAlt = makeMat('mat_rack_cap_alt', 'secondary_trim', {
    color: pal.capAlt, roughness: 0.34, metalness: 0.08, hdrClearcoat: 0.45
  });
  const matGlass = makeMat('mat_rack_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.09, metalness: 0.12, transparent: true, opacity: 0.44, depthWrite: false
  });
  const matLed = makeMat('mat_rack_led', 'emissive_core', {
    color: ledHex, roughness: 0.12, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.55 : 0.26,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.26,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  const matConsoleDecal = makeCanvasDecal('mat_rack_console_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0F1722';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = ledHex;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = ledHex;
    ctx2d.beginPath();
    ctx2d.arc(48, h * 0.5, 16, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#E8F2FA';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.fillText('ISO-8655 PIPETTE RACK', 84, h * 0.46, w - 110);
    ctx2d.fillStyle = '#8FB9D8';
    ctx2d.font = 'bold 24px monospace';
    ctx2d.fillText(`CH:${pipetteCount}  10-1000 uL  UV-C`, 84, h * 0.78, w - 110);
  }, {
    width: 512, height: 144, roughness: 0.18, metalness: 0.08, transparent: false,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.22,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.25,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.clinical_white;
    const lHex = rHex(applied.accentColor, p.led);
    const aHex = rHex(applied.accentColor, p.accent);
    if (matByName.mat_rack_enamel) matByName.mat_rack_enamel.color.set(p.enamel);
    if (matByName.mat_rack_rubber) matByName.mat_rack_rubber.color.set(p.rubber);
    if (matByName.mat_rack_steel) matByName.mat_rack_steel.color.set(p.steel);
    if (matByName.mat_rack_accent) matByName.mat_rack_accent.color.set(aHex);
    if (matByName.mat_rack_cap_alt) matByName.mat_rack_cap_alt.color.set(p.capAlt);
    if (matByName.mat_rack_glass) matByName.mat_rack_glass.color.set(p.glass);
    if (matByName.mat_rack_led) {
      matByName.mat_rack_led.color.set(lHex);
      setDayEmissive(matByName.mat_rack_led, lHex, 0.26);
      setNightEmissive(matByName.mat_rack_led, lHex, 1.55);
    }
    if (matByName.mat_rack_console_decal) {
      setDayEmissive(matByName.mat_rack_console_decal, lHex, 0.22);
      setNightEmissive(matByName.mat_rack_console_decal, lHex, 1.25);
    }
  });

  const smooth = roleProfile.smoothness || 2.55;
  const plinthGeo = makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.032 * S, 3, smooth);
  const plinthMesh = markNamedPart(makeMesh('rack_base_plinth', plinthGeo, matEnamel));
  plinthMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const footGeo = makeRoundedBox(0.11 * S, L.footH + 0.010 * S, 0.11 * S, 0.010 * S, 2, smooth);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`rack_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.baseW * 0.5 - 0.095 * S), (L.footH + 0.010 * S) * 0.5, sz * (L.baseD * 0.5 - 0.085 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const dripW = L.frameW - 0.14 * S;
  const dripH = 0.042 * S;
  const dripD = L.baseD * 0.54;
  const dripGeo = makeRecessedPanel(dripW, dripH, dripD, 0.026 * S, 0.024 * S, 0.007 * S, { upAxis: '+y' });
  const dripMesh = markNamedPart(makeMesh('rack_drip_tray', dripGeo, matRubber));
  dripMesh.position.set(L.frameCenterX, L.baseTopY + dripH * 0.5 - 0.008 * S, 0.045 * S);
  animGroup.add(dripMesh);
  dripGeo.dispose();

  const consoleBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, 0.082 * S, 0.036 * S, 0.010 * S, 2, smooth));
  const consoleBezel = markNamedPart(makeMesh('rack_console_bezel', consoleBezelGeo, matRubber));
  mountOnBounds(consoleBezel, plinthMesh, '+z', 0.010 * S, [L.frameCenterX, 0, 0], animGroup);
  consoleBezelGeo.dispose();

  mountSurfaceDecal('rack_console_screen', consoleBezel, matConsoleDecal, [0.33 * S, 0.062 * S], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const pillarPts = [
    [-0.14 * S, 0],
    [0.14 * S, 0],
    [0.095 * S, L.pillarH * 0.34],
    [0.068 * S, L.pillarH],
    [-0.085 * S, L.pillarH],
    [-0.125 * S, L.pillarH * 0.45]
  ];
  const pillarGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(pillarPts, L.pillarW, 0.012 * S, {
    axis: 'x', cornerRadius: 0.022 * S, bevelSegments: 2
  }));
  const pillarOffsetX = L.frameW * 0.5 - L.pillarW * 0.5 - 0.012 * S;
  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const pillar = markNamedPart(makeMesh(`rack_pillar_${sideTag}`, pillarGeo, matEnamel));
    pillar.position.set(L.frameCenterX + sx * pillarOffsetX, L.baseTopY - 0.018 * S, -0.025 * S);
    animGroup.add(pillar);

    const capFoot = makeMesh(`rack_pillar_collar_${sideTag}`, makeRoundedBox(L.pillarW + 0.022 * S, 0.032 * S, 0.30 * S, 0.008 * S, 2, smooth), matSteel);
    capFoot.position.set(L.frameCenterX + sx * pillarOffsetX, L.baseTopY + 0.008 * S, -0.025 * S);
    animGroup.add(capFoot);
  }
  pillarGeo.dispose();

  const railSpan = L.frameW - L.pillarW * 0.6;
  const topRailGeo = makeRoundedBox(railSpan, 0.072 * S, 0.115 * S, 0.018 * S, 3, smooth);
  const topRail = markNamedPart(makeMesh('rack_top_rail', topRailGeo, matEnamel));
  topRail.position.set(L.frameCenterX, L.topRailY, L.topRailZ);
  animGroup.add(topRail);
  topRailGeo.dispose();

  const uvBarGeo = makeRoundedBox(railSpan * 0.80, 0.016 * S, 0.024 * S, 0.005 * S, 1, 2.4);
  const uvBar = makeMesh('rack_uv_led_bar', uvBarGeo, matLed, false);
  uvBar.position.set(L.frameCenterX, L.topRailY - 0.036 * S, L.topRailZ + 0.018 * S);
  animGroup.add(uvBar);
  uvBarGeo.dispose();

  const leftPillarX = L.frameCenterX - pillarOffsetX;
  const rightPillarX = L.frameCenterX + pillarOffsetX;
  makeStrutBetween('rack_upper_rod', [leftPillarX, L.topRailY - 0.005 * S, -0.088 * S], [rightPillarX, L.topRailY - 0.005 * S, -0.088 * S], 0.016 * S, matSteel, { embed: 0.022 * S, radialSeg: 10, parent: animGroup });
  makeStrutBetween('rack_mid_rod', [leftPillarX, L.bumperY, L.bumperZ - 0.035 * S], [rightPillarX, L.bumperY, L.bumperZ - 0.035 * S], 0.016 * S, matSteel, { embed: 0.022 * S, radialSeg: 10, parent: animGroup });

  const bumperGeo = makeRoundedBox(railSpan * 0.90, 0.044 * S, 0.046 * S, 0.012 * S, 2, smooth);
  const bumper = markNamedPart(makeMesh('rack_lower_bumper', bumperGeo, matEnamel));
  bumper.position.set(L.frameCenterX, L.bumperY, L.bumperZ);
  animGroup.add(bumper);
  bumperGeo.dispose();

  const bumperPadGeo = makeRoundedBox(railSpan * 0.84, 0.022 * S, 0.018 * S, 0.005 * S, 1, 2.4);
  const bumperPad = makeMesh('rack_bumper_pad', bumperPadGeo, matRubber);
  bumperPad.position.set(L.frameCenterX, L.bumperY, L.bumperZ + 0.022 * S);
  animGroup.add(bumperPad);
  bumperPadGeo.dispose();

  const rearSpineGeo = makeRoundedBox(railSpan * 0.56, 0.34 * S, 0.056 * S, 0.014 * S, 2, smooth);
  const rearSpine = markNamedPart(makeMesh('rack_rear_spine', rearSpineGeo, matEnamel));
  rearSpine.position.set(L.frameCenterX, L.baseTopY + 0.28 * S, -0.115 * S);
  animGroup.add(rearSpine);
  rearSpineGeo.dispose();

  const rearVentGeo = makeRecessedPanel(railSpan * 0.38, 0.16 * S, 0.032 * S, 0.020 * S, 0.018 * S, 0.006 * S);
  const rearVent = makeMesh('rack_rear_service_bay', rearVentGeo, matRubber);
  rearVent.rotation.y = Math.PI;
  rearVent.position.set(L.frameCenterX, L.baseTopY + 0.30 * S, -0.140 * S);
  animGroup.add(rearVent);
  rearVentGeo.dispose();

  const powerPortGeo = makeLatheProfile([[0, 0], [0.022 * S, 0], [0.022 * S, 0.024 * S], [0.014 * S, 0.024 * S], [0, 0.024 * S]], 10);
  const powerPort = makeMesh('rack_rear_power_port', powerPortGeo, matSteel);
  powerPort.rotation.x = -Math.PI * 0.5;
  powerPort.position.set(L.frameCenterX + railSpan * 0.14, L.baseTopY + 0.16 * S, -0.132 * S);
  animGroup.add(powerPort);
  powerPortGeo.dispose();

  const coreBaseGeo = makeLatheProfile([
    [0, 0], [0.062 * S, 0], [0.068 * S, 0.012 * S], [0.052 * S, 0.030 * S], [0, 0.030 * S]
  ], lodSeg(14, 10));
  const coreBase = makeMesh('rack_uv_emitter_base', coreBaseGeo, matSteel);
  coreBase.position.set(L.frameCenterX, L.topRailY + 0.030 * S, L.topRailZ);
  animGroup.add(coreBase);
  coreBaseGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [L.frameCenterX, L.topRailY + 0.088 * S, L.topRailZ], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.008 * S, bobHz: 0.7 }
  }));
  const coreGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0)));
  corePivot.add(makeMesh('rack_uv_core_crystal', coreGemGeo, matLed, false));
  coreGemGeo.dispose();

  const rLatheSeg = lodSeg(12, 8);
  const pipetteBodyGeo = makeLatheProfile([
    [0, 0], [0.017 * S, 0], [0.022 * S, 0.055 * S], [0.026 * S, 0.18 * S],
    [0.029 * S, 0.25 * S], [0.022 * S, 0.275 * S], [0, 0.275 * S]
  ], rLatheSeg);
  const pipetteGripGeo = makeLatheProfile([
    [0, 0], [0.025 * S, 0], [0.0295 * S, 0.045 * S], [0.0295 * S, 0.115 * S], [0.025 * S, 0.135 * S], [0, 0.135 * S]
  ], rLatheSeg);
  const pipettePlungerGeo = makeLatheProfile([
    [0, 0], [0.011 * S, 0], [0.011 * S, 0.034 * S], [0.021 * S, 0.042 * S], [0.021 * S, 0.056 * S], [0, 0.056 * S]
  ], rLatheSeg);
  const pipetteShaftGeo = makeLatheProfile([
    [0, 0], [0.0085 * S, 0], [0.011 * S, 0.11 * S], [0.0165 * S, 0.21 * S], [0.018 * S, 0.23 * S], [0, 0.23 * S]
  ], rLatheSeg);
  const pipetteTipGeo = makeLatheProfile([
    [0, 0], [0.0028 * S, 0], [0.0055 * S, 0.075 * S], [0.0105 * S, 0.145 * S], [0, 0.145 * S]
  ], rLatheSeg);
  const cradleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054 * S, 0.024 * S, 0.088 * S, 0.006 * S, 2, smooth));
  const hookGeo = makeRoundedBox(0.024 * S, 0.024 * S, 0.072 * S, 0.007 * S, 2, smooth);
  const ejectorGeo = makeRoundedBox(0.014 * S, 0.042 * S, 0.024 * S, 0.004 * S, 1, 2.4);

  const usableSpan = L.frameW - 0.24 * S;
  const pipetteZ = L.topRailZ + 0.072 * S;
  const hangY = L.topRailY - 0.022 * S;

  for (let i = 0; i < pipetteCount; i++) {
    const t = pipetteCount === 1 ? 0.5 : i / (pipetteCount - 1);
    const px = L.frameCenterX + (t - 0.5) * usableSpan;
    const idx = i + 1;
    const capMat = (i % 2 === 0) ? matAccent : matCapAlt;

    const cradle = makeMesh(`pipette_cradle_${idx}`, cradleGeo, matSteel);
    cradle.position.set(px, L.topRailY + 0.006 * S, L.topRailZ + 0.058 * S);
    animGroup.add(cradle);

    const body = makeMesh(`pipette_body_${idx}`, pipetteBodyGeo, matEnamel);
    body.position.set(px, hangY - 0.23 * S, pipetteZ);
    animGroup.add(body);

    const grip = makeMesh(`pipette_grip_${idx}`, pipetteGripGeo, matRubber);
    grip.position.set(px, hangY - 0.18 * S, pipetteZ);
    animGroup.add(grip);

    const hook = makeMesh(`pipette_hook_${idx}`, hookGeo, capMat);
    hook.position.set(px, L.topRailY + 0.022 * S, L.topRailZ + 0.052 * S);
    animGroup.add(hook);

    const plunger = makeMesh(`pipette_plunger_${idx}`, pipettePlungerGeo, capMat);
    plunger.position.set(px, hangY + 0.036 * S, pipetteZ);
    animGroup.add(plunger);

    const ejector = makeMesh(`pipette_ejector_${idx}`, ejectorGeo, matSteel);
    ejector.position.set(px, hangY + 0.024 * S, pipetteZ + 0.026 * S);
    animGroup.add(ejector);

    const shaft = makeMesh(`pipette_shaft_${idx}`, pipetteShaftGeo, matSteel);
    shaft.position.set(px, hangY - 0.445 * S, pipetteZ);
    animGroup.add(shaft);

    const tip = makeMesh(`pipette_tip_${idx}`, pipetteTipGeo, matGlass);
    tip.position.set(px, hangY - 0.575 * S, pipetteZ);
    animGroup.add(tip);

    addSocket(`slot_${idx}`, animGroup, [px, L.topRailY + 0.018 * S, pipetteZ], [0, 0, 0], {
      accepts: ['tool', 'prop_small']
    });
  }
  pipetteBodyGeo.dispose();
  pipetteGripGeo.dispose();
  pipettePlungerGeo.dispose();
  pipetteShaftGeo.dispose();
  pipetteTipGeo.dispose();
  cradleGeo.dispose();
  hookGeo.dispose();
  ejectorGeo.dispose();

  if (hasTipBox) {
    const tipBoxBaseGeo = makeRecessedPanel(L.tipBoxW, L.tipBoxH * 0.72, L.tipBoxD, 0.020 * S, L.tipBoxH * 0.44, 0.008 * S, { upAxis: '+y' });
    const tipBoxBase = markNamedPart(makeMesh('tip_box_base', tipBoxBaseGeo, matEnamel));
    tipBoxBase.position.set(L.tipBoxX, L.baseTopY + L.tipBoxH * 0.36 - 0.010 * S, 0.01 * S);
    animGroup.add(tipBoxBase);
    tipBoxBaseGeo.dispose();

    const waferGeo = makeRoundedBox(L.tipBoxW - 0.044 * S, 0.018 * S, L.tipBoxD - 0.044 * S, 0.005 * S, 1, 2.4);
    const wafer = makeMesh('tip_box_wafer_tray', waferGeo, matAccent);
    wafer.position.set(L.tipBoxX, L.baseTopY + L.tipBoxH * 0.54, 0.01 * S);
    animGroup.add(wafer);
    waferGeo.dispose();

    const miniTipGeo = makeLatheProfile([
      [0, 0], [0.007 * S, 0], [0.007 * S, 0.036 * S], [0.004 * S, 0.056 * S], [0, 0.056 * S]
    ], 8);
    for (let r = -1; r <= 1; r++) {
      for (let c = -1; c <= 1; c++) {
        const pin = makeMesh(`tip_box_pin_${r + 2}_${c + 2}`, miniTipGeo, matGlass);
        pin.position.set(L.tipBoxX + c * 0.062 * S, L.baseTopY + L.tipBoxH * 0.54, 0.01 * S + r * 0.052 * S);
        animGroup.add(pin);
      }
    }
    miniTipGeo.dispose();

    const lidGeo = makeRoundedBox(L.tipBoxW + 0.008 * S, L.tipBoxH * 0.34, L.tipBoxD + 0.008 * S, 0.012 * S, 2, smooth);
    const lid = markNamedPart(makeMesh('tip_box_lid', lidGeo, matGlass));
    lid.position.set(L.tipBoxX, L.baseTopY + L.tipBoxH * 0.84, 0.01 * S);
    animGroup.add(lid);
    lidGeo.dispose();

    const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.066 * S, 0.044 * S, 0.018 * S, 0.005 * S, 1, 2.4));
    const clasp = makeMesh('tip_box_clasp', claspGeo, matSteel);
    clasp.position.set(L.tipBoxX, L.baseTopY + L.tipBoxH * 0.68, 0.01 * S + L.tipBoxD * 0.5 + 0.006 * S);
    animGroup.add(clasp);
    claspGeo.dispose();
  }

  addSocket('label_anchor', animGroup, [L.frameCenterX, L.topRailY + 0.22 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addAutoCollider(animGroup, {
    name: 'col_pipette_rack',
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
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}