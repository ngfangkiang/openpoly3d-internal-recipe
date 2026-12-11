// Asset: gym_scale | Pack: gym_fitness | OpenPoly3D V1.0 Recipe
// Upright pro-gym balance & digital hybrid scale with sliding poise weight, recessed LED readout, rear transport wheels, and optional telescoping height rod.

export const meta = {
  id: 'gym_scale',
  name: 'Gym Balance Scale',
  pack: 'gym_fitness',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.45,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'gym_equipment', 'interactive_mechanism', 'customizable_colorway'],
  sceneTags: ['gym', 'fitness', 'scale', 'weighing', 'health', 'equipment', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Center of rubber weighing platform for standing characters, kettlebells, or gym gear',
    tabletop_center: 'Upper console housing top for small accessories or calibration weights'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'pro_slate',
      options: ['pro_slate', 'clinic_white', 'iron_gold']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    columnHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.28,
      min: 1.05,
      max: 1.50,
      step: 0.05
    },
    hasHeightRod: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.0,
      min: 0.0,
      max: 1.0,
      step: 0.2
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
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Pro Slate Gym Scale',
      values: { colorway: 'pro_slate', accentColor: '', columnHeight: 1.28, hasHeightRod: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Clinic Floor Scale',
      values: { colorway: 'clinic_white', accentColor: '', columnHeight: 1.05, hasHeightRod: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Tall Iron-Gold Stadiometer',
      values: { colorway: 'iron_gold', accentColor: '', columnHeight: 1.50, hasHeightRod: true, openAmount: 0.8, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Night Gym Backlit Scale',
      values: { colorway: 'pro_slate', accentColor: '#00E5FF', columnHeight: 1.30, hasHeightRod: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Clean Beam-Only Scale',
      values: { colorway: 'clinic_white', accentColor: '#FF9E2C', columnHeight: 1.20, hasHeightRod: false, openAmount: 0.6, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'gym_dumbbell_rack',
    'gym_weight_bench',
    'gym_kettlebell_set',
    'gym_locker_unit'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['pro_slate', 'clinic_white', 'iron_gold'], 'pro_slate');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const columnHeight = clamp(options.columnHeight, 1.05, 1.50, 1.28);
  const hasHeightRod = options.hasHeightRod !== undefined ? Boolean(options.hasHeightRod) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, columnHeight, hasHeightRod, openAmount, nightMode, scale: S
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
    pro_slate:    { body: '#3C4450', rubber: '#23272E', chrome: '#C4CED8', dark: '#2A3038', brass: '#D4A24C', glow: '#00E5FF' },
    clinic_white: { body: '#E8EDF2', rubber: '#333A44', chrome: '#BCC6D2', dark: '#4A5462', brass: '#2F6FD6', glow: '#3FB950' },
    iron_gold:    { body: '#2E323A', rubber: '#1F2228', chrome: '#D4A24C', dark: '#22262D', brass: '#E6B84C', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.pro_slate;
  const glowHex = resolveHex(accentColor, pal.glow);

  const footH = 0.024 * S;
  const baseW = 0.44 * S;
  const baseD = 0.56 * S;
  const baseH = 0.082 * S;
  const deckW = 0.39 * S;
  const deckD = 0.42 * S;
  const deckH = 0.028 * S;
  const deckZ = 0.055 * S;
  const deckTopY = footH + baseH + deckH;
  const colZ = -baseD * 0.36;
  const colW = 0.115 * S;
  const colD = 0.095 * S;
  const colH = (columnHeight - footH - baseH - 0.14) * S;
  const colBotY = footH + baseH - 0.012 * S;
  const colTopY = colBotY + colH;
  const headW = 0.34 * S;
  const headH = 0.165 * S;
  const headD = 0.16 * S;
  const headCenterY = colTopY + headH * 0.46;
  const headZ = colZ + 0.032 * S;
  const beamW = 0.36 * S;
  const beamHalfSpan = 0.135 * S;
  const beamY = colTopY - 0.065 * S;
  const beamZ = colZ + colD * 0.5 + 0.048 * S;
  const rodStroke = 0.36 * S;
  const rFoot = 0.026 * S;
  const rWheel = 0.036 * S;
  const rKnob = 0.019 * S;
  const rRivet = 0.0085 * S;

  const L = strictLayout({
    S, footH, baseW, baseD, baseH, deckW, deckD, deckH, deckZ, deckTopY,
    colZ, colW, colD, colH, colBotY, colTopY,
    headW, headH, headD, headCenterY, headZ,
    beamW, beamHalfSpan, beamY, beamZ, rodStroke,
    rFoot, rWheel, rKnob, rRivet, hasHeightRod
  });

  const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.65, 2.5);
  const matBody = makeMat('mat_scale_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.14, weathering: 'subtle'
  });
  const matRubber = makeMat('mat_scale_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matChrome = makeMat('mat_scale_chrome', 'metal_hardware', {
    color: pal.chrome, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matDark = makeMat('mat_scale_dark', 'metal_hardware', {
    color: pal.dark, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.82
  });
  const matBrass = makeMat('mat_scale_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
  });
  const matGlass = makeMat('mat_scale_glass', 'glass_clear', {
    color: '#A8DCF0', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.28, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_scale_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.25,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matScreenDecal = makeCanvasDecal('mat_scale_screen_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0D1722';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#1E3A52';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);

    ctx2d.fillStyle = '#7BD8F8';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('PRO-GYM DIGITAL', 28, 48, 260);

    ctx2d.fillStyle = '#3FB950';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'right';
    ctx2d.fillText('BMI 22.1', w - 28, 48, 160);

    ctx2d.fillStyle = '#E6F9FF';
    ctx2d.font = 'bold 104px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('72.4 kg', w * 0.5, 166, w - 56);

    const segCount = 12;
    const barW = (w - 80) / segCount;
    for (let i = 0; i < segCount; i++) {
      ctx2d.fillStyle = i < 8 ? '#00E5FF' : (i < 10 ? '#FF9E2C' : '#243447');
      ctx2d.fillRect(40 + i * barW + 4, 198, barW - 8, 24);
    }
  }, {
    width: 512, height: 256, roughness: 0.22, metalness: 0.05,
    transparent: false,
    dayEmissive: '#1A5A70', dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.85,
    nightUseAccent: true
  });

  const matBeamDecal = makeCanvasDecal('mat_scale_beam_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#20262E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4DCE4';
    ctx2d.lineWidth = 2;
    for (let i = 0; i <= 20; i++) {
      const tx = 14 + (i / 20) * (w - 28);
      const tickH = i % 5 === 0 ? 22 : 12;
      ctx2d.beginPath();
      ctx2d.moveTo(tx, 8);
      ctx2d.lineTo(tx, 8 + tickH);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 18px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('0   50  100  150 kg', w * 0.5, 52, w - 24);
  }, { width: 256, height: 64, roughness: 0.35, metalness: 0.15, transparent: false });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.pro_slate;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_scale_body) matByName.mat_scale_body.color.set(p.body);
    if (matByName.mat_scale_rubber) matByName.mat_scale_rubber.color.set(p.rubber);
    if (matByName.mat_scale_chrome) matByName.mat_scale_chrome.color.set(p.chrome);
    if (matByName.mat_scale_dark) matByName.mat_scale_dark.color.set(p.dark);
    if (matByName.mat_scale_brass) matByName.mat_scale_brass.color.set(p.brass);
    if (matByName.mat_scale_glow) {
      matByName.mat_scale_glow.color.set(gHex);
      setDayEmissive(matByName.mat_scale_glow, gHex, 0.25);
      setNightEmissive(matByName.mat_scale_glow, gHex, 1.45);
    }
    if (matByName.mat_scale_screen_decal) {
      setDayEmissive(matByName.mat_scale_screen_decal, '#1A5A70', 0.22);
      setNightEmissive(matByName.mat_scale_screen_decal, gHex, 0.85);
    }
  });

  // 1. Leveling Feet & Cast Base Skirt
  const footGeo = makeLatheProfile([
    [0, 0], [L.rFoot, 0], [L.rFoot * 1.04, L.footH * 0.55],
    [L.rFoot * 0.78, L.footH], [L.rFoot * 0.55, L.footH + 0.012 * S], [0, L.footH + 0.012 * S]
  ], 12);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const fTag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`scale_foot_${fTag}`, footGeo, matRubber);
      foot.position.set(sx * (L.baseW * 0.5 - 0.055 * S), 0, sz * (L.baseD * 0.5 - 0.065 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const baseSkirtGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.018 * S, { segments: 2, smoothness: smoothVal, taper: 0.96 }));
  const baseSkirt = markNamedPart(makeMesh('scale_base_skirt', baseSkirtGeo, matBody));
  baseSkirt.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseSkirt);
  baseSkirtGeo.dispose();

  const baseTrimGeo = makeRoundedBox(L.baseW - 0.022 * S, 0.016 * S, L.baseD - 0.022 * S, 0.006 * S, 2, smoothVal);
  const baseTrim = makeMesh('scale_base_rim_trim', baseTrimGeo, matDark);
  baseTrim.position.set(0, L.footH + L.baseH + 0.002 * S, 0);
  animGroup.add(baseTrim);
  baseTrimGeo.dispose();

  // 2. Weighing Platform & Ribbed Rubber Footpad
  const deckGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.deckW, L.deckH, L.deckD, 0.012 * S, 2, smoothVal));
  const deckMesh = markNamedPart(makeMesh('scale_platform_deck', deckGeo, matChrome));
  deckMesh.position.set(0, L.footH + L.baseH + L.deckH * 0.5 + 0.004 * S, L.deckZ);
  animGroup.add(deckMesh);
  deckGeo.dispose();

  const matPadGeo = makeRoundedBox(L.deckW - 0.044 * S, 0.012 * S, L.deckD - 0.044 * S, 0.008 * S, 2, smoothVal);
  const matPad = markNamedPart(makeMesh('scale_rubber_mat', matPadGeo, matRubber));
  matPad.position.set(0, L.deckTopY + 0.006 * S, L.deckZ);
  animGroup.add(matPad);
  matPadGeo.dispose();

  const ribGeo = makeRoundedBox(0.085 * S, 0.006 * S, L.deckD - 0.12 * S, 0.003 * S, 1, 2.4);
  for (const sx of [-1, 1]) {
    const rib = makeMesh(`scale_foot_grip_${sx > 0 ? 'l' : 'r'}`, ribGeo, matDark);
    rib.position.set(sx * 0.088 * S, L.deckTopY + 0.013 * S, L.deckZ);
    animGroup.add(rib);
  }
  ribGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bolt = makeMesh(`scale_deck_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      bolt.position.set(sx * (L.deckW * 0.5 - 0.016 * S), L.deckTopY + 0.006 * S, L.deckZ + sz * (L.deckD * 0.5 - 0.016 * S));
      animGroup.add(bolt);
    }
  }
  rivetGeo.dispose();

  // 3. Rear Transport Wheels & Axle (BACK 3/4 Detail)
  const wheelGeo = makeLatheProfile([
    [0, -0.014 * S], [L.rWheel * 0.88, -0.014 * S], [L.rWheel, -0.008 * S],
    [L.rWheel, 0.008 * S], [L.rWheel * 0.88, 0.014 * S], [0, 0.014 * S]
  ], 14);
  const wheelY = L.rWheel + 0.008 * S;
  const wheelZ = -L.baseD * 0.5 - 0.014 * S;
  for (const sx of [-1, 1]) {
    const wh = markNamedPart(makeMesh(`scale_rear_wheel_${sx > 0 ? 'l' : 'r'}`, wheelGeo, matRubber));
    wh.rotation.z = Math.PI * 0.5;
    wh.position.set(sx * (L.baseW * 0.34), wheelY, wheelZ);
    animGroup.add(wh);
  }
  wheelGeo.dispose();
  makeStrutBetween('scale_rear_axle', [-L.baseW * 0.37, wheelY, wheelZ], [L.baseW * 0.37, wheelY, wheelZ], 0.009 * S, matChrome, { parent: animGroup, embed: 0.01 * S });
  for (const sx of [-1, 1]) {
    makeStrutBetween(`scale_wheel_bracket_${sx > 0 ? 'l' : 'r'}`, [sx * L.baseW * 0.28, L.footH + L.baseH * 0.45, -L.baseD * 0.46], [sx * L.baseW * 0.31, wheelY, wheelZ], 0.012 * S, matDark, { parent: animGroup, embed: 0.012 * S });
  }

  // 4. Upright Column, Collar Plinth & Rear Service Bay
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.colW + 0.055 * S, 0.075 * S, L.colD + 0.055 * S, 0.014 * S, { segments: 2, smoothness: smoothVal, taper: 0.86 }));
  const plinth = markNamedPart(makeMesh('scale_column_plinth', plinthGeo, matDark));
  plinth.position.set(0, L.footH + L.baseH + 0.028 * S, L.colZ);
  animGroup.add(plinth);
  plinthGeo.dispose();

  const colGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.colW, L.colH, L.colD, 0.016 * S, { segments: 2, smoothness: smoothVal, taper: 0.86 }));
  const colMesh = markNamedPart(makeMesh('scale_main_column', colGeo, matBody));
  colMesh.position.set(0, L.colBotY + L.colH * 0.5, L.colZ);
  animGroup.add(colMesh);
  colGeo.dispose();

  for (const sx of [-1, 1]) {
    makeStrutBetween(
      `scale_column_rail_${sx > 0 ? 'l' : 'r'}`,
      [sx * (L.colW * 0.52), L.colBotY + 0.06 * S, L.colZ],
      [sx * (L.colW * 0.45), L.colTopY - 0.02 * S, L.colZ],
      0.010 * S, matChrome, { parent: animGroup, embed: 0.012 * S }
    );
  }

  const rearPanelGeo = makeRecessedPanel(L.colW * 0.72, 0.16 * S, 0.024 * S, 0.012 * S, 0.012 * S, 0.005 * S);
  const rearPanel = markNamedPart(makeMesh('scale_rear_service_panel', rearPanelGeo, matDark));
  rearPanel.rotation.y = Math.PI;
  rearPanel.position.set(0, L.colBotY + L.colH * 0.24, L.colZ - L.colD * 0.5 - 0.006 * S);
  animGroup.add(rearPanel);
  rearPanelGeo.dispose();

  const portGeo = makeLatheProfile([[0, 0], [0.016 * S, 0], [0.016 * S, 0.018 * S], [0, 0.018 * S]], 10);
  const powerPort = makeMesh('scale_rear_power_port', portGeo, matBrass);
  powerPort.rotation.x = -Math.PI * 0.5;
  powerPort.position.set(0, L.colBotY + L.colH * 0.22, L.colZ - L.colD * 0.5 - 0.010 * S);
  animGroup.add(powerPort);
  portGeo.dispose();

  // 5. Console Head, Recessed Digital Display, Buttons & Rear Vents
  const neckGeo = makeRoundedBox(L.colW * 0.96, 0.055 * S, L.colD * 0.96, 0.010 * S, 2, smoothVal);
  const neck = makeMesh('scale_head_collar', neckGeo, matDark);
  neck.position.set(0, L.colTopY + 0.012 * S, L.colZ);
  animGroup.add(neck);
  neckGeo.dispose();

  const headGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headW, L.headH, L.headD, 0.020 * S, { segments: 2, smoothness: smoothVal, taper: 0.94 }));
  const headMesh = markNamedPart(makeMesh('scale_console_head', headGeo, matBody));
  headMesh.position.set(0, L.headCenterY, L.headZ);
  animGroup.add(headMesh);
  headGeo.dispose();

  const bezelGeo = makeRecessedPanel(L.headW * 0.86, L.headH * 0.62, 0.028 * S, 0.016 * S, 0.016 * S, 0.006 * S);
  const bezelMesh = markNamedPart(makeMesh('scale_display_bezel', bezelGeo, matDark));
  bezelMesh.position.set(0, L.headCenterY + 0.014 * S, L.headZ + L.headD * 0.5 + 0.008 * S);
  animGroup.add(bezelMesh);
  bezelGeo.dispose();

  const screenW = L.headW * 0.72;
  const screenH = L.headH * 0.44;
  mountSurfaceDecal('scale_digital_screen', bezelMesh, matScreenDecal, [screenW, screenH], {
    face: '+z',
    insideRecess: true,
    recessDepth: 0.012 * S,
    surfaceOffset: 0.003 * S,
    parent: animGroup
  });

  const glassGeo = makeRoundedBox(screenW + 0.008 * S, screenH + 0.008 * S, 0.004 * S, 0.002 * S, 1, 2.2);
  const glassMesh = makeMesh('scale_display_glass', glassGeo, matGlass, false);
  glassMesh.position.set(0, L.headCenterY + 0.014 * S, L.headZ + L.headD * 0.5 + 0.018 * S);
  animGroup.add(glassMesh);
  glassGeo.dispose();

  const btnGeo = makeRoundedBox(0.036 * S, 0.018 * S, 0.014 * S, 0.004 * S, 1, 2.4);
  for (const [bi, bx] of [[-0.085, 0], [0, 1], [0.085, 2]].map(([x, i]) => [i, x])) {
    const btn = makeMesh(`scale_button_${bi + 1}`, btnGeo, bi === 1 ? matBrass : matChrome);
    btn.position.set(bx * S, L.headCenterY - L.headH * 0.34, L.headZ + L.headD * 0.5 + 0.006 * S);
    animGroup.add(btn);
  }
  btnGeo.dispose();

  const ledGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
  const statusLed = markNamedPart(makeMesh('scale_status_led', ledGeo, matGlow, false));
  statusLed.position.set(L.headW * 0.38, L.headCenterY - L.headH * 0.34, L.headZ + L.headD * 0.5 + 0.008 * S);
  animGroup.add(statusLed);
  ledGeo.dispose();

  const louverGeo = makeRoundedBox(L.headW * 0.58, 0.010 * S, 0.012 * S, 0.003 * S, 1, 2.2);
  for (let li = 0; li < 3; li++) {
    const louver = makeMesh(`scale_rear_vent_${li + 1}`, louverGeo, matDark);
    louver.position.set(0, L.headCenterY + (0.032 - li * 0.026) * S, L.headZ - L.headD * 0.5 - 0.005 * S);
    animGroup.add(louver);
  }
  louverGeo.dispose();

  // 6. Articulated Zero-Lock Lever & Balance Beam + Sliding Poise Weight
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [-L.headW * 0.5 - 0.006 * S, L.headCenterY - 0.015 * S, L.headZ], {
    role: 'lock_lever', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
    limitsDeg: { x: [-45, 45] }, defaultOpenRatio: openAmount
  }));
  const leverOff = makeOffsetGroup(leverPivot, 'lever_offset', { rot: [(openAmount - 0.5) * 0.65, 0, 0] });
  const leverHubGeo = makeLatheProfile([[0, 0], [L.rKnob, 0], [L.rKnob, 0.024 * S], [0, 0.024 * S]], 10);
  const leverHub = makeMesh('scale_lock_hub', leverHubGeo, matDark);
  leverHub.rotation.z = Math.PI * 0.5;
  const leverTip = makeMesh('scale_lock_knob', new THREE.SphereGeometry(0.015 * S, 8, 6), matBrass);
  leverTip.position.set(-0.024 * S, 0.048 * S, 0);
  leverOff.add(leverHub, leverTip);
  makeStrutBetween('scale_lock_stem', [-0.018 * S, 0, 0], [-0.024 * S, 0.046 * S, 0], 0.006 * S, matChrome, { parent: leverOff, embed: 0.006 * S });
  leverHubGeo.dispose();

  const beamMountGeo = makeRoundedBox(0.056 * S, 0.052 * S, 0.058 * S, 0.008 * S, 2, smoothVal);
  const beamMount = makeMesh('scale_beam_fulcrum_block', beamMountGeo, matDark);
  beamMount.position.set(0, L.beamY, L.colZ + L.colD * 0.5 + 0.018 * S);
  animGroup.add(beamMount);
  beamMountGeo.dispose();

  const beamPivot = markNamedPart(mountPivotAtLocal('beam_pivot', animGroup, [0, L.beamY, L.beamZ], {
    role: 'balance_beam', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
    limitsDeg: { z: [-6, 6] }, defaultOpenRatio: openAmount
  }));
  const beamOff = makeOffsetGroup(beamPivot, 'beam_tilt_offset', { rot: [0, 0, (openAmount - 0.5) * 0.06] });
  const beamBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.beamW, 0.032 * S, 0.018 * S, 0.005 * S, 2, smoothVal));
  const beamBar = markNamedPart(makeMesh('scale_balance_beam', beamBarGeo, matChrome));
  beamOff.add(beamBar);
  beamBarGeo.dispose();

  mountSurfaceDecal('scale_beam_graduations', beamBar, matBeamDecal, [L.beamW * 0.84, 0.024 * S], {
    face: '+z',
    surfaceOffset: 0.003 * S,
    parent: beamOff
  });

  const counterGeo = makeLatheProfile([[0, 0], [0.020 * S, 0], [0.022 * S, 0.026 * S], [0.016 * S, 0.032 * S], [0, 0.032 * S]], 12);
  const counterWeight = makeMesh('scale_zero_counterweight', counterGeo, matBrass);
  counterWeight.rotation.z = Math.PI * 0.5;
  counterWeight.position.set(-L.beamW * 0.5 - 0.004 * S, 0, 0);
  beamOff.add(counterWeight);
  counterGeo.dispose();

  const poisePivot = markNamedPart(mountPivotAtLocal('poise_slide_pivot', beamOff, [0, 0, 0], {
    role: 'poise_slide', kind: 'prismatic_slide', axes: ['x'],
    limitsMeters: { x: [-L.beamHalfSpan, L.beamHalfSpan] }, defaultOpenRatio: openAmount
  }));
  const poiseOff = makeOffsetGroup(poisePivot, 'poise_slide_offset', { pos: [(openAmount - 0.5) * L.beamHalfSpan * 1.4, 0, 0] });
  const poiseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.056 * S, 0.036 * S, 0.007 * S, 2, smoothVal));
  const poiseMesh = markNamedPart(makeMesh('scale_poise_weight', poiseGeo, matBrass));
  poiseMesh.position.set(0, -0.006 * S, 0);
  poiseOff.add(poiseMesh);
  poiseGeo.dispose();

  const guardLoopGeo = makeTaperedTube([
    [L.beamW * 0.44, L.beamY + 0.052 * S, L.colZ + L.colD * 0.5],
    [L.beamW * 0.48, L.beamY + 0.046 * S, L.beamZ + 0.022 * S],
    [L.beamW * 0.48, L.beamY - 0.046 * S, L.beamZ + 0.022 * S],
    [L.beamW * 0.44, L.beamY - 0.052 * S, L.colZ + L.colD * 0.5]
  ], 0.0065 * S, 16, 8);
  const guardLoop = makeMesh('scale_beam_guard_loop', guardLoopGeo, matChrome);
  animGroup.add(guardLoop);
  guardLoopGeo.dispose();

  // 7. Optional Telescoping Height Stadiometer Rod & Folding Head Paddle
  if (L.hasHeightRod) {
    const trackZ = L.colZ - L.colD * 0.5 - 0.024 * S;
    const trackH = L.colH * 0.88;
    const trackGeo = makeRoundedBox(0.034 * S, trackH, 0.024 * S, 0.005 * S, 2, smoothVal);
    const trackMesh = markNamedPart(makeMesh('scale_stadiometer_track', trackGeo, matDark));
    trackMesh.position.set(0, L.colBotY + trackH * 0.5 + 0.08 * S, trackZ);
    animGroup.add(trackMesh);
    trackGeo.dispose();

    const clampGeo = makeRoundedBox(L.colW + 0.018 * S, 0.030 * S, L.colD + 0.056 * S, 0.006 * S, 1, 2.4);
    for (const [ci, cy] of [[1, L.colBotY + L.colH * 0.42], [2, L.colBotY + L.colH * 0.82]]) {
      const cl = makeMesh(`scale_rod_clamp_${ci}`, clampGeo, matChrome);
      cl.position.set(0, cy, L.colZ - 0.014 * S);
      animGroup.add(cl);
    }
    clampGeo.dispose();

    const rodBaseY = L.colTopY - 0.14 * S;
    const rodPivot = markNamedPart(mountPivotAtLocal('height_rod_pivot', animGroup, [0, rodBaseY, trackZ], {
      role: 'stadiometer_slide', kind: 'prismatic_slide', axes: ['y'],
      limitsMeters: { y: [0, L.rodStroke] }, defaultOpenRatio: openAmount
    }));
    const rodOff = makeOffsetGroup(rodPivot, 'height_rod_offset', { pos: [0, openAmount * L.rodStroke, 0] });
    const innerRodH = 0.44 * S;
    const innerRodGeo = makeRoundedBox(0.022 * S, innerRodH, 0.014 * S, 0.004 * S, 2, smoothVal);
    const innerRod = markNamedPart(makeMesh('scale_stadiometer_rod', innerRodGeo, matChrome));
    innerRod.position.set(0, innerRodH * 0.5 - 0.12 * S, 0);
    const rodCapGeo = makeRoundedBox(0.036 * S, 0.030 * S, 0.030 * S, 0.006 * S, 2, smoothVal);
    const rodCap = makeMesh('scale_stadiometer_cap', rodCapGeo, matDark);
    rodCap.position.set(0, innerRodH - 0.12 * S, 0);
    rodOff.add(innerRod, rodCap);
    innerRodGeo.dispose();
    rodCapGeo.dispose();

    const paddlePivot = markNamedPart(mountPivotAtLocal('lid_pivot', rodOff, [0, innerRodH - 0.115 * S, 0.014 * S], {
      role: 'stadiometer_paddle', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
      limitsDeg: { x: [0, 95] }, defaultOpenRatio: openAmount
    }));
    const paddleOff = makeOffsetGroup(paddlePivot, 'paddle_fold_offset', { rot: [openAmount * Math.PI * 0.5, 0, 0] });
    const paddleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.19 * S, 0.014 * S, 0.005 * S, 2, smoothVal));
    const paddleMesh = markNamedPart(makeMesh('scale_height_paddle', paddleGeo, matBrass));
    paddleMesh.position.set(0, 0.095 * S, 0);
    const paddleTipGeo = makeRoundedBox(0.056 * S, 0.024 * S, 0.018 * S, 0.005 * S, 1, 2.4);
    const paddleTip = makeMesh('scale_height_paddle_tip', paddleTipGeo, matRubber);
    paddleTip.position.set(0, 0.185 * S, 0);
    paddleOff.add(paddleMesh, paddleTip);
    paddleGeo.dispose();
    paddleTipGeo.dispose();
  }

  // 8. Standard Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0, L.deckTopY + 0.014 * S, L.deckZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('tabletop_center', animGroup, [0, L.headCenterY + L.headH * 0.5, L.headZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([baseSkirt, deckMesh], {
    name: 'col_scale_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([colMesh, headMesh], {
    name: 'col_scale_column',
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