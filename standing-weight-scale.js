// Asset: standing_weight_scale | Pack: hospital_clinic | OpenPoly3D V1.0 Recipe
// Blueprint: Clinical Standing Weight Scale with articulated balance beam, sliding poise weight, 512px backlit readout, and optional telescoping stadiometer height rod.

export const meta = {
  id: 'standing_weight_scale',
  name: 'Standing Weight Scale',
  pack: 'hospital_clinic',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.55,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'clinical_measurement', 'interactive_slider', 'customizable_colorway'],
  sceneTags: ['hospital', 'clinic', 'medical', 'scale', 'weight', 'fitness', 'stadiometer', 'equipment'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Center of the non-slip weighing platform for small props or calibration weights',
    custom_weigh_platform: 'Standing foot placement anchor centered on the weighing platform mat'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'clinical_white',
      options: ['clinical_white', 'vintage_mint', 'gym_obsidian']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    columnHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.32,
      min: 1.12,
      max: 1.50,
      step: 0.06
    },
    hasHeightRod: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    weightLoad: {
      type: 'number',
      group: 'state',
      default: 0.35,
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
      max: 1.20,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Clinical Pro Scale',
      values: { colorway: 'clinical_white', accentColor: '', columnHeight: 1.32, hasHeightRod: true, weightLoad: 0.35, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Clinic Scale',
      values: { colorway: 'vintage_mint', accentColor: '', columnHeight: 1.12, hasHeightRod: false, weightLoad: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Tall Gym Stadiometer',
      values: { colorway: 'gym_obsidian', accentColor: '', columnHeight: 1.50, hasHeightRod: true, weightLoad: 0.85, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Night Ward Backlit',
      values: { colorway: 'gym_obsidian', accentColor: '#00E5FF', columnHeight: 1.38, hasHeightRod: true, weightLoad: 0.60, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Vintage Weigh-Only',
      values: { colorway: 'vintage_mint', accentColor: '#FF9E2C', columnHeight: 1.24, hasHeightRod: false, weightLoad: 0.50, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'hospital_examination_table',
    'medical_supply_cart',
    'clinic_iv_drip_stand',
    'blood_pressure_monitor'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeBeveledExtrude,
    makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['clinical_white', 'vintage_mint', 'gym_obsidian'], 'clinical_white');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const columnHeight = clamp(options.columnHeight, 1.12, 1.50, 1.32);
  const hasHeightRod = options.hasHeightRod !== undefined ? Boolean(options.hasHeightRod) : true;
  const weightLoad = clamp(options.weightLoad, 0.0, 1.0, 0.35);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.20, 1.0);

  setAppliedOptions({
    colorway, accentColor, columnHeight, hasHeightRod, weightLoad, nightMode, scale: S
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    clinical_white: { body: '#EBF0F5', rubber: '#333A42', chrome: '#C4CFD9', dark: '#3A424D', accent: '#2F6FD6', led: '#00E5FF', screenBg: '#122634' },
    vintage_mint:   { body: '#B8D8CE', rubber: '#3B4240', chrome: '#CFD6D2', dark: '#454C4A', accent: '#D4A24C', led: '#FF9E2C', screenBg: '#1D2B27' },
    gym_obsidian:   { body: '#363C46', rubber: '#22262C', chrome: '#B8C4D0', dark: '#272C34', accent: '#E04F5F', led: '#00E5FF', screenBg: '#141B24' }
  };
  const pal = PALETTES[colorway] || PALETTES.clinical_white;
  const ledHex = resolveHex(accentColor, pal.led);
  const accentHex = resolveHex(accentColor, pal.accent);

  const footH = 0.022 * S;
  const baseW = 0.42 * S;
  const baseD = 0.50 * S;
  const baseH = 0.068 * S;
  const baseBotY = footH - 0.006 * S;
  const baseTopY = baseBotY + baseH;

  const platformW = baseW * 0.82;
  const platformD = baseD * 0.68;
  const platformH = 0.024 * S;
  const platformZ = 0.048 * S;
  const platformTopY = baseTopY + platformH - 0.008 * S;

  const colZ = -baseD * 0.36;
  const colW = 0.088 * S;
  const colD = 0.070 * S;
  const colBotY = baseTopY + 0.036 * S;
  const colTopY = columnHeight * S;
  const colH = colTopY - colBotY;

  const headW = 0.34 * S;
  const headH = 0.132 * S;
  const headD = 0.128 * S;
  const headZ = colZ + 0.052 * S;
  const headY = colTopY + 0.092 * S;
  const headTopY = headY + headH * 0.5;

  const beamY = headTopY + 0.056 * S;
  const beamFulcrumX = -0.145 * S;
  const beamLen = 0.335 * S;
  const poiseTravel = 0.215 * S;
  const rodStroke = 0.46 * S;
  const innerRodH = 0.44 * S;

  const L = strictLayout({
    S, footH, baseW, baseD, baseH, baseBotY, baseTopY,
    platformW, platformD, platformH, platformZ, platformTopY,
    colZ, colW, colD, colBotY, colTopY, colH,
    headW, headH, headD, headZ, headY, headTopY,
    beamY, beamFulcrumX, beamLen, poiseTravel, rodStroke, innerRodH
  });

  const smooth = roleProfile.smoothness || 2.45;
  const matBody = makeMat('mat_scale_body', 'primary_surface', {
    color: pal.body, roughness: 0.40, metalness: 0.06,
    hdrClearcoat: 0.38, hdrClearcoatRoughness: 0.24, weathering: 'subtle'
  });
  const matRubber = makeMat('mat_scale_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matChrome = makeMat('mat_scale_chrome', 'metal_hardware', {
    color: pal.chrome, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90
  });
  const matDark = makeMat('mat_scale_dark', 'metal_hardware', {
    color: pal.dark, roughness: 0.38, metalness: 0.48, hdrMetalness: 0.82
  });
  const matAccent = makeMat('mat_scale_accent', 'metal_hardware', {
    color: accentHex, roughness: 0.26, metalness: 0.52, hdrMetalness: 0.86
  });
  const matGlass = makeMat('mat_scale_glass', 'glass_clear', {
    color: '#D8F2FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.30, depthWrite: false, side: THREE.FrontSide
  });
  const matLed = makeMat('mat_scale_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.08,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.22,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const kgVal = (42.0 + weightLoad * 78.0).toFixed(1);
  const lbVal = (parseFloat(kgVal) * 2.20462).toFixed(1);
  const matDisplayDecal = makeCanvasDecal('mat_scale_display_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.screenBg;
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.strokeStyle = '#3E5F73';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);

    ctx2d.fillStyle = '#7FB6CE';
    ctx2d.font = 'bold 24px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('CLINICAL DIGITAL / BEAM', 26, 44, w - 180);

    ctx2d.fillStyle = ledHex;
    ctx2d.font = 'bold 22px monospace';
    ctx2d.textAlign = 'right';
    ctx2d.fillText('ZERO OK', w - 26, 44, 130);

    ctx2d.fillStyle = '#F2FAFF';
    ctx2d.font = 'bold 92px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.fillText(`${kgVal}`, 26, 146, 300);

    ctx2d.fillStyle = ledHex;
    ctx2d.font = 'bold 38px monospace';
    ctx2d.textAlign = 'right';
    ctx2d.fillText('kg', w - 28, 120, 90);

    ctx2d.fillStyle = '#9BC2D6';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.fillText(`${lbVal} lb`, w - 28, 156, 150);

    const barX = 26, barY = 186, barW = w - 52, barH = 22;
    ctx2d.fillStyle = '#203847';
    ctx2d.fillRect(barX, barY, barW, barH);
    ctx2d.fillStyle = ledHex;
    ctx2d.fillRect(barX + 3, barY + 3, Math.max(12, (barW - 6) * (0.15 + weightLoad * 0.80)), barH - 6);

    ctx2d.strokeStyle = '#86AFC4';
    ctx2d.lineWidth = 2;
    for (let i = 0; i <= 20; i++) {
      const tx = barX + (barW * i) / 20;
      const th = i % 5 === 0 ? 14 : 7;
      ctx2d.beginPath();
      ctx2d.moveTo(tx, barY + barH + 4);
      ctx2d.lineTo(tx, barY + barH + 4 + th);
      ctx2d.stroke();
    }
  }, {
    width: 512, height: 256, transparent: false, roughness: 0.22, metalness: 0.05,
    emissive: ledHex, emissiveIntensity: nightMode ? 0.55 : 0.12,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.12,
    nightEmissive: ledHex, nightEmissiveIntensity: 0.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.clinical_white;
    const lHex = rHex(applied.accentColor, p.led);
    const aHex = rHex(applied.accentColor, p.accent);
    if (matByName.mat_scale_body) matByName.mat_scale_body.color.set(p.body);
    if (matByName.mat_scale_rubber) matByName.mat_scale_rubber.color.set(p.rubber);
    if (matByName.mat_scale_chrome) matByName.mat_scale_chrome.color.set(p.chrome);
    if (matByName.mat_scale_dark) matByName.mat_scale_dark.color.set(p.dark);
    if (matByName.mat_scale_accent) matByName.mat_scale_accent.color.set(aHex);
    if (matByName.mat_scale_led) {
      matByName.mat_scale_led.color.set(lHex);
      setDayEmissive(matByName.mat_scale_led, lHex, 0.22);
      setNightEmissive(matByName.mat_scale_led, lHex, 1.45);
    }
    if (matByName.mat_scale_display_decal) {
      setDayEmissive(matByName.mat_scale_display_decal, lHex, 0.12);
      setNightEmissive(matByName.mat_scale_display_decal, lHex, 0.55);
    }
  });

  // ---- 1. Base Shroud, Rubber Feet, Weighing Platform & Rear Casters ----
  const baseGroup = markNamedPart(makeMesh(
    'scale_base_shroud',
    bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.022 * S, 2, smooth, 0.94)),
    matBody
  ));
  baseGroup.position.set(0, L.baseBotY + L.baseH * 0.5, 0);
  animGroup.add(baseGroup);

  const footGeo = makeLatheProfile([
    [0, 0], [0.028 * S, 0], [0.032 * S, L.footH * 0.45],
    [0.024 * S, L.footH], [0, L.footH]
  ], 10);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`scale_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.baseW * 0.5 - 0.064 * S), 0, sz * (L.baseD * 0.5 - 0.064 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const platformGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.platformW, L.platformH, L.platformD, 0.012 * S, 2, smooth));
  const platformMesh = markNamedPart(makeMesh('scale_weigh_platform', platformGeo, matChrome));
  platformMesh.position.set(0, L.platformTopY - L.platformH * 0.5, L.platformZ);
  animGroup.add(platformMesh);
  platformGeo.dispose();

  const matPadH = 0.008 * S;
  const matPadGeo = makeRoundedBox(L.platformW - 0.032 * S, matPadH, L.platformD - 0.032 * S, 0.005 * S, 1, 2.6);
  const platformMat = markNamedPart(makeMesh('scale_rubber_mat', matPadGeo, matRubber));
  platformMat.position.set(0, L.platformTopY + matPadH * 0.5 - 0.002 * S, L.platformZ);
  animGroup.add(platformMat);
  matPadGeo.dispose();

  const ribGeo = makeRoundedBox(L.platformW - 0.072 * S, 0.005 * S, 0.014 * S, 0.002 * S, 1, 2.5);
  for (let i = 0; i < 5; i++) {
    const rz = L.platformZ - L.platformD * 0.30 + (L.platformD * 0.60 * i) / 4;
    const rib = makeMesh(`scale_mat_rib_${i + 1}`, ribGeo, matDark);
    rib.position.set(0, L.platformTopY + matPadH + 0.001 * S, rz);
    animGroup.add(rib);
  }
  ribGeo.dispose();

  const frontTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.022 * S, 0.016 * S, 0.005 * S, 1, 2.6));
  const frontTrim = makeMesh('scale_front_badge_plate', frontTrimGeo, matAccent);
  frontTrim.position.set(0, L.baseBotY + L.baseH * 0.52, L.baseD * 0.5 + 0.004 * S);
  animGroup.add(frontTrim);
  frontTrimGeo.dispose();

  const rWheel = 0.026 * S;
  const wheelGeo = makeLatheProfile([
    [0, -0.012 * S], [rWheel * 0.78, -0.012 * S], [rWheel, -0.006 * S],
    [rWheel, 0.006 * S], [rWheel * 0.78, 0.012 * S], [0, 0.012 * S]
  ], 12);
  const wheelY = rWheel + 0.005 * S;
  const wheelZ = -L.baseD * 0.5 - 0.016 * S;
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const wx = sx * (L.baseW * 0.5 - 0.082 * S);
    const wheel = makeMesh(`scale_transport_wheel_${tag}`, wheelGeo, matRubber);
    wheel.rotation.z = Math.PI * 0.5;
    wheel.position.set(wx, wheelY, wheelZ);
    animGroup.add(wheel);

    makeStrutBetween(
      `scale_wheel_bracket_${tag}`,
      [wx, L.baseBotY + L.baseH * 0.45, -L.baseD * 0.5 + 0.018 * S],
      [wx, wheelY, wheelZ],
      0.010 * S,
      matDark,
      { parent: animGroup, embed: 0.010 * S }
    );
  }
  wheelGeo.dispose();

  // ---- 2. Column Plinth Collar, Main Pillar & Rear Service Detail ----
  const collarH = 0.095 * S;
  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.colW + 0.056 * S, collarH, L.colD + 0.056 * S, 0.016 * S, 2, smooth, 0.84));
  const collarMesh = markNamedPart(makeMesh('scale_column_collar', collarGeo, matDark));
  collarMesh.position.set(0, L.baseTopY + collarH * 0.5 - 0.014 * S, L.colZ);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const boltGeo = makeLatheProfile([[0, 0], [0.009 * S, 0], [0.009 * S, 0.008 * S], [0, 0.011 * S]], 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bolt = makeMesh(`scale_collar_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matChrome);
      bolt.position.set(sx * (L.colW * 0.5 + 0.012 * S), L.baseTopY + 0.002 * S, L.colZ + sz * (L.colD * 0.5 + 0.012 * S));
      animGroup.add(bolt);
    }
  }
  boltGeo.dispose();

  const pillarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.colW, L.colH, L.colD, 0.016 * S, 2, smooth));
  const pillarMesh = markNamedPart(makeMesh('scale_column_pillar', pillarGeo, matBody));
  pillarMesh.position.set(0, L.colBotY + L.colH * 0.5, L.colZ);
  animGroup.add(pillarMesh);
  pillarGeo.dispose();

  const frontSpineGeo = makeRoundedBox(L.colW * 0.34, L.colH - 0.10 * S, 0.014 * S, 0.004 * S, 1, 2.5);
  const frontSpine = makeMesh('scale_column_front_spine', frontSpineGeo, matChrome);
  frontSpine.position.set(0, L.colBotY + L.colH * 0.5, L.colZ + L.colD * 0.5 + 0.004 * S);
  animGroup.add(frontSpine);
  frontSpineGeo.dispose();

  const rearPanelGeo = makeRecessedPanel(L.colW * 0.72, L.colH * 0.42, 0.018 * S, 0.010 * S, 0.008 * S, 0.003 * S, { upAxis: '-z' });
  const rearPanel = makeMesh('scale_column_rear_service', rearPanelGeo, matDark);
  rearPanel.position.set(0, L.colBotY + L.colH * 0.38, L.colZ - L.colD * 0.5 - 0.004 * S);
  animGroup.add(rearPanel);
  rearPanelGeo.dispose();

  // ---- 3. Upper Yoke, Weighing Head Housing, Recessed Display & LED ----
  const yokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.colW + 0.032 * S, 0.082 * S, L.colD + 0.056 * S, 0.014 * S, 2, smooth, 1.12));
  const yokeMesh = makeMesh('scale_head_yoke', yokeGeo, matDark);
  yokeMesh.position.set(0, L.colTopY + 0.016 * S, L.colZ + 0.022 * S);
  animGroup.add(yokeMesh);
  yokeGeo.dispose();

  const headGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headW, L.headH, L.headD, 0.020 * S, 2, smooth));
  const headMesh = markNamedPart(makeMesh('scale_head_housing', headGeo, matBody));
  headMesh.position.set(0, L.headY, L.headZ);
  animGroup.add(headMesh);
  headGeo.dispose();

  const bezelW = L.headW * 0.82;
  const bezelH = L.headH * 0.68;
  const bezelD = 0.022 * S;
  const bezelGeo = makeRecessedPanel(bezelW, bezelH, bezelD, 0.014 * S, 0.012 * S, 0.004 * S, { upAxis: '+z' });
  const bezelMesh = markNamedPart(makeMesh('scale_display_bezel', bezelGeo, matDark));
  bezelMesh.position.set(0, L.headY - 0.006 * S, L.headZ + L.headD * 0.5 + 0.004 * S);
  animGroup.add(bezelMesh);
  bezelGeo.dispose();

  const screenBackingGeo = makeRoundedBox(bezelW - 0.032 * S, bezelH - 0.030 * S, 0.008 * S, 0.002 * S, 1, 2.5);
  const screenBacking = makeMesh('scale_display_backing', screenBackingGeo, matDark);
  screenBacking.position.set(0, L.headY - 0.006 * S, L.headZ + L.headD * 0.5 + 0.005 * S);
  animGroup.add(screenBacking);
  screenBackingGeo.dispose();

  mountSurfaceDecal('scale_display_readout', screenBacking, matDisplayDecal, [bezelW - 0.036 * S, bezelH - 0.034 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const glassGeo = makeRoundedBox(bezelW - 0.030 * S, bezelH - 0.028 * S, 0.004 * S, 0.002 * S, 1, 2.4);
  const glassMesh = makeMesh('scale_display_glass', glassGeo, matGlass, false);
  glassMesh.position.set(0, L.headY - 0.006 * S, L.headZ + L.headD * 0.5 + 0.017 * S);
  animGroup.add(glassMesh);
  glassGeo.dispose();

  const ledStripGeo = makeRoundedBox(L.headW * 0.34, 0.010 * S, 0.012 * S, 0.003 * S, 1, 2.5);
  const ledStrip = markNamedPart(makeMesh('scale_status_led', ledStripGeo, matLed, false));
  ledStrip.position.set(0, L.headTopY - 0.016 * S, L.headZ + L.headD * 0.5 + 0.004 * S);
  animGroup.add(ledStrip);
  ledStripGeo.dispose();

  const headRearCapGeo = makeRecessedPanel(L.headW * 0.68, L.headH * 0.58, 0.018 * S, 0.014 * S, 0.008 * S, 0.004 * S, { upAxis: '-z' });
  const headRearCap = makeMesh('scale_head_rear_plate', headRearCapGeo, matDark);
  headRearCap.position.set(0, L.headY, L.headZ - L.headD * 0.5 - 0.004 * S);
  animGroup.add(headRearCap);
  headRearCapGeo.dispose();

  // ---- 4. Mechanical Balance Beam Frame, Hinged Beam & Sliding Poise Weights ----
  const fulcrumPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.030 * S, 0.095 * S, 0.032 * S, 0.006 * S, 1, 2.6));
  const fulcrumPost = makeMesh('scale_beam_fulcrum_post', fulcrumPostGeo, matChrome);
  fulcrumPost.position.set(L.beamFulcrumX, L.headTopY + 0.038 * S, L.headZ + 0.015 * S);
  animGroup.add(fulcrumPost);
  fulcrumPostGeo.dispose();

  const sightLoopX = L.beamFulcrumX + L.beamLen + 0.012 * S;
  const sightLoopGeo = makeRecessedPanel(0.044 * S, 0.088 * S, 0.030 * S, 0.009 * S, 0.022 * S, 0.004 * S, { upAxis: '+z', omitBack: true });
  const sightLoop = markNamedPart(makeMesh('scale_beam_sight_loop', sightLoopGeo, matChrome));
  sightLoop.position.set(sightLoopX, L.beamY, L.headZ + 0.015 * S);
  animGroup.add(sightLoop);
  sightLoopGeo.dispose();

  makeStrutBetween(
    'scale_sight_loop_stem',
    [sightLoopX - 0.038 * S, L.headTopY - 0.008 * S, L.headZ + 0.015 * S],
    [sightLoopX, L.beamY - 0.038 * S, L.headZ + 0.015 * S],
    0.011 * S,
    matDark,
    { parent: animGroup, embed: 0.010 * S }
  );

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.beamFulcrumX, L.beamY, L.headZ + 0.015 * S], {
    role: 'beam_balance',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-5, 5] }
  }));
  const beamTiltRad = (weightLoad - 0.5) * 0.045;
  const beamOff = makeOffsetGroup(leverPivot, 'beam_tilt_offset', { rot: [0, 0, beamTiltRad] });

  const upperBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.beamLen + 0.055 * S, 0.016 * S, 0.012 * S, 0.003 * S, 1, 2.5));
  const upperBar = markNamedPart(makeMesh('scale_beam_upper_bar', upperBarGeo, matChrome));
  upperBar.position.set((L.beamLen - 0.045 * S) * 0.5, 0.016 * S, 0);
  beamOff.add(upperBar);
  upperBarGeo.dispose();

  const lowerBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.beamLen + 0.025 * S, 0.012 * S, 0.010 * S, 0.003 * S, 1, 2.5));
  const lowerBar = makeMesh('scale_beam_lower_bar', lowerBarGeo, matChrome);
  lowerBar.position.set((L.beamLen - 0.020 * S) * 0.5, -0.014 * S, 0);
  beamOff.add(lowerBar);
  lowerBarGeo.dispose();

  const tipGeo = makeBeveledExtrude(
    [[0, 0.014 * S], [0.028 * S, 0], [0, -0.014 * S]],
    0.010 * S, 0.002 * S, { axis: 'z', bevelSegments: 1 }
  );
  const pointerTip = makeMesh('scale_beam_pointer', tipGeo, matAccent);
  pointerTip.position.set(L.beamLen - 0.012 * S, 0.002 * S, 0);
  beamOff.add(pointerTip);
  tipGeo.dispose();

  const zeroKnobGeo = makeLatheProfile([
    [0, -0.018 * S], [0.014 * S, -0.018 * S], [0.018 * S, -0.010 * S],
    [0.018 * S, 0.010 * S], [0.012 * S, 0.018 * S], [0, 0.018 * S]
  ], 10);
  const zeroKnob = makeMesh('scale_zero_adjust_knob', zeroKnobGeo, matAccent);
  zeroKnob.rotation.z = Math.PI * 0.5;
  zeroKnob.position.set(-0.056 * S, 0.016 * S, 0);
  beamOff.add(zeroKnob);
  zeroKnobGeo.dispose();

  const poisePivot = markNamedPart(mountPivotAtLocal('poise_slide_pivot', beamOff, [0.042 * S, 0.016 * S, 0], {
    role: 'poise_weight_slide',
    kind: 'prismatic_slide',
    axes: ['x'],
    limitsMeters: { x: [0, L.poiseTravel] },
    defaultOpenRatio: weightLoad
  }));
  const poiseOff = makeOffsetGroup(poisePivot, 'poise_slide_offset', { pos: [weightLoad * L.poiseTravel, 0, 0] });

  const poiseGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.022 * S, 0.024 * S], [0.022 * S, 0.024 * S], [0.026 * S, -0.018 * S], [-0.026 * S, -0.018 * S]],
    0.032 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }
  ));
  const poiseMesh = markNamedPart(makeMesh('scale_main_poise', poiseGeo, matDark));
  poiseMesh.position.set(0, 0.004 * S, 0);
  poiseOff.add(poiseMesh);
  poiseGeo.dispose();

  const poiseMarkerGeo = makeRoundedBox(0.008 * S, 0.018 * S, 0.036 * S, 0.002 * S, 1, 2.4);
  const poiseMarker = makeMesh('scale_poise_marker', poiseMarkerGeo, matAccent);
  poiseMarker.position.set(0, 0.014 * S, 0);
  poiseOff.add(poiseMarker);
  poiseMarkerGeo.dispose();

  const finePoiseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.022 * S, 0.022 * S, 0.004 * S, 1, 2.5));
  const finePoise = makeMesh('scale_fine_poise', finePoiseGeo, matAccent);
  finePoise.position.set(0.055 * S + ((weightLoad * 3.1) % 1.0) * 0.16 * S, -0.014 * S, 0);
  beamOff.add(finePoise);
  finePoiseGeo.dispose();

  // ---- 5. Optional Telescoping Stadiometer Height Rod (Structure Knob) ----
  if (hasHeightRod) {
    const rodZ = L.colZ - L.colD * 0.5 - 0.024 * S;
    const outerRailH = L.colH * 0.84;
    const outerRailY = L.colBotY + L.colH * 0.54;
    const outerRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, outerRailH, 0.020 * S, 0.004 * S, 1, 2.5));
    const outerRail = markNamedPart(makeMesh('stadiometer_outer_rail', outerRailGeo, matChrome));
    outerRail.position.set(0, outerRailY, rodZ);
    animGroup.add(outerRail);
    outerRailGeo.dispose();

    for (const [idx, by] of [L.colBotY + L.colH * 0.24, L.colBotY + L.colH * 0.82].entries()) {
      const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.colW + 0.018 * S, 0.026 * S, L.colD + 0.044 * S, 0.006 * S, 1, 2.5));
      const clampMesh = makeMesh(`stadiometer_bracket_${idx + 1}`, clampGeo, matDark);
      clampMesh.position.set(0, by, L.colZ - 0.014 * S);
      animGroup.add(clampMesh);
      clampGeo.dispose();
    }

    const rodPivot = markNamedPart(mountPivotAtLocal('height_rod_pivot', animGroup, [0, L.colTopY - 0.10 * S, rodZ], {
      role: 'stadiometer_slide',
      kind: 'prismatic_slide',
      axes: ['y'],
      limitsMeters: { y: [0, L.rodStroke] },
      defaultOpenRatio: weightLoad * 0.65
    }));
    const rodOff = makeOffsetGroup(rodPivot, 'height_rod_offset', { pos: [0, weightLoad * 0.65 * L.rodStroke, 0] });

    const innerRodGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, L.innerRodH, 0.014 * S, 0.003 * S, 1, 2.5));
    const innerRod = markNamedPart(makeMesh('stadiometer_inner_rod', innerRodGeo, matChrome));
    innerRod.position.set(0, L.innerRodH * 0.5, 0);
    rodOff.add(innerRod);
    innerRodGeo.dispose();

    const rodCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.032 * S, 0.034 * S, 0.007 * S, 1, 2.6));
    const rodCap = makeMesh('stadiometer_top_collar', rodCapGeo, matDark);
    rodCap.position.set(0, L.innerRodH, 0.004 * S);
    rodOff.add(rodCap);
    rodCapGeo.dispose();

    const armPivot = markNamedPart(mountPivotAtLocal('height_arm_pivot', rodOff, [0, L.innerRodH, 0.016 * S], {
      role: 'stadiometer_paddle_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-90, 0] }
    }));
    const armOff = makeOffsetGroup(armPivot, 'height_arm_offset', { rot: [0, 0, 0] });

    const paddleLen = 0.22 * S;
    const paddleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.014 * S, paddleLen, 0.004 * S, 1, 2.5));
    const paddleMesh = markNamedPart(makeMesh('stadiometer_paddle', paddleGeo, matBody));
    paddleMesh.position.set(0, 0, paddleLen * 0.5);
    armOff.add(paddleMesh);
    paddleGeo.dispose();

    const tipPadGeo = makeRoundedBox(0.044 * S, 0.018 * S, 0.026 * S, 0.006 * S, 1, 2.4);
    const tipPad = makeMesh('stadiometer_tip_pad', tipPadGeo, matAccent);
    tipPad.position.set(0, 0, paddleLen + 0.006 * S);
    armOff.add(tipPad);
    tipPadGeo.dispose();
  } else {
    const rearCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.064 * S, 0.022 * S, 0.006 * S, 1, 2.5));
    const rearCap = makeMesh('scale_rear_cable_cleat', rearCapGeo, matDark);
    rearCap.position.set(0, L.colTopY - 0.14 * S, L.colZ - L.colD * 0.5 - 0.008 * S);
    animGroup.add(rearCap);
    rearCapGeo.dispose();
  }

  // ---- 6. Sockets & Analytical Colliders ----
  addSocket('top_stack', animGroup, [0, L.platformTopY + matPadH, L.platformZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('custom_weigh_platform', animGroup, [0, L.platformTopY + matPadH, L.platformZ], [0, 0, 0], {
    accepts: ['character_foot_ik', 'prop_small']
  });

  addAutoCollider([baseGroup, platformMesh], {
    name: 'col_scale_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([pillarMesh, headMesh], {
    name: 'col_scale_column_head',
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