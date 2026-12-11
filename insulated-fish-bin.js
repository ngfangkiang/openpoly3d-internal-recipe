// Asset: insulated_fish_bin | Pack: fishing_cozy | OpenPoly3D V1.0 Recipe
// Commercial insulated marine fish bin with forklift skid base, hinged gasketed lid, latches, drain plug & ice catch.

export const meta = {
  id: 'insulated_fish_bin',
  name: 'Insulated Fish Bin',
  pack: 'fishing_cozy',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'storage_container', 'customizable_colorway'],
  sceneTags: ['fishing', 'harbor', 'marine', 'cooler', 'fish_bin', 'insulated', 'prop', 'dock'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside insulated bin cavity for fish catch, ice packs, or marine pickups',
    top_stack: 'Top center of closed insulated lid for stacking crates, buckets, or tackle boxes'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'harbor_blue',
      options: ['harbor_blue', 'arctic_white', 'coast_orange']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    binWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.02,
      min: 0.78,
      max: 1.32,
      step: 0.06
    },
    hasIceAndCatch: {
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
      label: 'Harbor Blue Fish Bin',
      values: { colorway: 'harbor_blue', accentColor: '', binWidth: 1.02, hasIceAndCatch: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Marine Cooler',
      values: { colorway: 'arctic_white', accentColor: '', binWidth: 0.78, hasIceAndCatch: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Coast Orange Catch Tote',
      values: { colorway: 'coast_orange', accentColor: '', binWidth: 1.32, hasIceAndCatch: true, openAmount: 0.65, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Wharf Cold-Chain Bin',
      values: { colorway: 'harbor_blue', accentColor: '#00E5FF', binWidth: 1.08, hasIceAndCatch: true, openAmount: 0.50, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Empty Arctic Tote',
      values: { colorway: 'arctic_white', accentColor: '#FF9E2C', binWidth: 1.20, hasIceAndCatch: false, openAmount: 0.35, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'dockside_tackle_box',
    'harbor_wooden_crate',
    'brass_wharf_lantern',
    'fishing_rod_rack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeFaceted,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['harbor_blue', 'arctic_white', 'coast_orange'], 'harbor_blue');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const binWidth = clamp(options.binWidth, 0.78, 1.32, 1.02);
  const hasIceAndCatch = options.hasIceAndCatch !== undefined ? Boolean(options.hasIceAndCatch) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, binWidth, hasIceAndCatch, openAmount, nightMode, scale: scaleVal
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
    harbor_blue:  { shell: '#2E72B8', lid: '#DDE8F2', trim: '#1E4C7D', rubber: '#2B323C', steel: '#B8C4D0', brass: '#D4A24C', led: '#00E5FF', fish: '#5886A8', fin: '#32506B' },
    arctic_white: { shell: '#E6EEF5', lid: '#F4F8FC', trim: '#537A9E', rubber: '#323A45', steel: '#BCC8D4', brass: '#D6A64F', led: '#2EE6A6', fish: '#4F7FA3', fin: '#2C4963' },
    coast_orange: { shell: '#D96B27', lid: '#F2EBE1', trim: '#8F3F14', rubber: '#2B3038', steel: '#B5C1CD', brass: '#D8A84E', led: '#FF9E2C', fish: '#5C89A6', fin: '#36556E' }
  };
  const pal = PALETTES[colorway] || PALETTES.harbor_blue;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const baseW = binWidth * S;
  const baseD = 0.64 * S;
  const skidH = 0.082 * S;
  const baseH = 0.48 * S;
  const wallT = 0.064 * S;
  const cavityDepth = baseH * 0.78;
  const tubBotY = skidH - 0.010 * S;
  const tubTopY = tubBotY + baseH;
  const cavityFloorY = tubTopY - cavityDepth;
  const innerW = baseW - wallT * 2;
  const innerD = baseD - wallT * 2;
  const lidW = baseW + 0.032 * S;
  const lidD = baseD + 0.032 * S;
  const lidH = 0.088 * S;
  const lidHingeY = tubTopY + 0.008 * S;
  const lidHingeZ = -baseD * 0.5;
  const smoothK = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    S, baseW, baseD, skidH, baseH, wallT, cavityDepth,
    tubBotY, tubTopY, cavityFloorY, innerW, innerD,
    lidW, lidD, lidH, lidHingeY, lidHingeZ, smoothK
  });

  const matShell = makeMat('mat_bin_shell', 'primary_surface', {
    color: pal.shell, roughness: 0.44, metalness: 0.04,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matLid = makeMat('mat_bin_lid', 'primary_surface', {
    color: pal.lid, roughness: 0.42, metalness: 0.04,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matTrim = makeMat('mat_bin_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.54, metalness: 0.04, weathering: 'subtle'
  });
  const matRubber = makeMat('mat_bin_rubber', 'cloth_accent', {
    color: pal.rubber, roughness: 0.84, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matSteel = makeMat('mat_bin_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_bin_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIce = makeMat('mat_bin_ice', 'glass_clear', {
    color: '#D6F1FF', roughness: 0.14, metalness: 0.08,
    clearcoat: 0.55, clearcoatRoughness: 0.12
  });
  const matFishBody = makeMat('mat_fish_body', 'organic_skin', {
    color: pal.fish, roughness: 0.24, metalness: 0.16,
    microTexture: true, microKind: 'scales'
  });
  const matFishFin = makeMat('mat_fish_fin', 'secondary_trim', {
    color: pal.fin, roughness: 0.48, metalness: 0.06
  });
  const matFishEye = makeMat('mat_fish_eye', 'glass_clear', {
    color: '#161E26', roughness: 0.08, metalness: 0.14
  });
  const matLed = makeMat('mat_bin_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.22,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matStencilDecal = makeCanvasDecal('mat_bin_stencil_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#152A40';
    ctx2d.fillRect(4, 4, w - 8, h - 8);
    ctx2d.strokeStyle = '#E8F2FA';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#E8F2FA';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('FRESH CATCH', w * 0.5, 52, w - 36);
    ctx2d.fillStyle = '#7CE0FF';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('INSULATED // -2°C', w * 0.5, 86, w - 36);
    ctx2d.fillStyle = '#E8F2FA';
    ctx2d.fillRect(36, 98, w - 72, 6);
  }, { width: 256, height: 128, roughness: 0.46, metalness: 0.06 });

  const matTempDecal = makeCanvasDecal('mat_bin_temp_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0D1E2B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#3A6A8A';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);
    ctx2d.fillStyle = '#7CE8FF';
    ctx2d.font = 'bold 30px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('-2.4C', w * 0.5, 44, w - 18);
  }, {
    width: 128, height: 64, roughness: 0.18, metalness: 0.10, transparent: false,
    dayEmissive: '#103040', dayEmissiveIntensity: 0.25,
    nightEmissive: ledHex, nightEmissiveIntensity: 0.90,
    nightUseAccent: true
  });

  const matRulerDecal = makeCanvasDecal('mat_bin_ruler_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = 'rgba(22, 42, 64, 0.88)';
    ctx2d.fillRect(4, 6, w - 8, h - 12);
    ctx2d.strokeStyle = '#E6F1FA';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(8, 10, w - 16, h - 20);
    ctx2d.fillStyle = '#E6F1FA';
    for (let i = 0; i <= 10; i++) {
      const tx = 28 + (w - 56) * (i / 10);
      const tickH = i % 2 === 0 ? 18 : 10;
      ctx2d.fillRect(tx - 1.5, 12, 3, tickH);
    }
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('0   10   20   30   40   50 CM', w * 0.5, 50, w - 28);
  }, { width: 256, height: 64, roughness: 0.44, metalness: 0.05 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.harbor_blue;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_bin_shell) matByName.mat_bin_shell.color.set(p.shell);
    if (matByName.mat_bin_lid) matByName.mat_bin_lid.color.set(p.lid);
    if (matByName.mat_bin_trim) matByName.mat_bin_trim.color.set(p.trim);
    if (matByName.mat_bin_rubber) matByName.mat_bin_rubber.color.set(p.rubber);
    if (matByName.mat_bin_steel) matByName.mat_bin_steel.color.set(p.steel);
    if (matByName.mat_bin_brass) matByName.mat_bin_brass.color.set(p.brass);
    if (matByName.mat_fish_body) matByName.mat_fish_body.color.set(p.fish);
    if (matByName.mat_fish_fin) matByName.mat_fish_fin.color.set(p.fin);
    if (matByName.mat_bin_led) {
      matByName.mat_bin_led.color.set(lHex);
      setDayEmissive(matByName.mat_bin_led, lHex, 0.22);
      setNightEmissive(matByName.mat_bin_led, lHex, 1.45);
    }
    if (matByName.mat_bin_temp_decal) {
      setDayEmissive(matByName.mat_bin_temp_decal, '#103040', 0.25);
      setNightEmissive(matByName.mat_bin_temp_decal, lHex, 0.90);
    }
  });

  // 1. Forklift pallet skid base (3 runners + 2 raised cross ties)
  const skidRunnerW = 0.115 * S;
  const skidRunnerGeo = bakeConvexEdgeHighlight(makeRoundedBox(skidRunnerW, L.skidH, L.baseD - 0.024 * S, 0.014 * S, 2, L.smoothK));
  for (const [tag, rx] of [['l', L.baseW * 0.5 - skidRunnerW * 0.5 - 0.014 * S], ['c', 0], ['r', -(L.baseW * 0.5 - skidRunnerW * 0.5 - 0.014 * S)]]) {
    const runner = markNamedPart(makeMesh(`bin_skid_${tag}`, skidRunnerGeo, matTrim));
    runner.position.set(rx, L.skidH * 0.5, 0);
    animGroup.add(runner);
  }
  skidRunnerGeo.dispose();

  const tieBeamW = L.baseW - skidRunnerW * 2 - 0.020 * S;
  const tieBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(tieBeamW, L.skidH * 0.44, 0.056 * S, 0.010 * S, 1, L.smoothK));
  for (const [tag, tz] of [['f', L.baseD * 0.5 - 0.068 * S], ['b', -(L.baseD * 0.5 - 0.068 * S)]]) {
    const tie = makeMesh(`bin_skid_tie_${tag}`, tieBeamGeo, matTrim);
    tie.position.set(0, L.skidH * 0.78, tz);
    animGroup.add(tie);
  }
  tieBeamGeo.dispose();

  // 2. Main insulated hollow tub (upward-opening recessed panel)
  const tubGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.wallT, L.cavityDepth, 0.020 * S, { upAxis: '+y' });
  const tubMesh = markNamedPart(makeMesh('bin_tub', tubGeo, matShell));
  tubMesh.position.set(0, L.tubBotY + L.baseH * 0.5, 0);
  animGroup.add(tubMesh);
  tubGeo.dispose();

  // Upper molded rim flange (non-overlapping 4-rail collar)
  const rimH = 0.034 * S;
  const rimOver = 0.014 * S;
  const rimFrontGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW + rimOver * 2, rimH, 0.036 * S, 0.008 * S, 1, L.smoothK));
  const rimSideGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, rimH, L.baseD - 0.024 * S, 0.008 * S, 1, L.smoothK));
  for (const [tag, sz] of [['f', 1], ['b', -1]]) {
    const rail = makeMesh(`bin_rim_${tag}`, rimFrontGeo, matTrim);
    rail.position.set(0, L.tubTopY - rimH * 0.5 + 0.004 * S, sz * (L.baseD * 0.5 - 0.004 * S));
    animGroup.add(rail);
  }
  for (const [tag, sx] of [['l', 1], ['r', -1]]) {
    const rail = makeMesh(`bin_rim_${tag}`, rimSideGeo, matTrim);
    rail.position.set(sx * (L.baseW * 0.5 - 0.004 * S), L.tubTopY - rimH * 0.5 + 0.004 * S, 0);
    animGroup.add(rail);
  }
  rimFrontGeo.dispose();
  rimSideGeo.dispose();

  // 4 chunky vertical corner rubber bumpers + molded reinforcement ribs
  const bumperH = L.baseH - rimH - 0.026 * S;
  const bumperGeo = makeRoundedBox(0.044 * S, bumperH, 0.044 * S, 0.012 * S, 1, 2.2);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bumper = makeMesh(`bin_bumper_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bumperGeo, matRubber);
      bumper.position.set(sx * (L.baseW * 0.5 - 0.008 * S), L.tubBotY + bumperH * 0.5 + 0.014 * S, sz * (L.baseD * 0.5 - 0.008 * S));
      animGroup.add(bumper);
    }
  }
  bumperGeo.dispose();

  const ribH = L.baseH - rimH - 0.055 * S;
  const ribFrontBackGeo = makeRoundedBox(0.032 * S, ribH, 0.020 * S, 0.008 * S, 1, 2.3);
  for (const [tag, rx] of [['fl', L.baseW * 0.39], ['fr', -L.baseW * 0.39]]) {
    const rib = makeMesh(`bin_rib_${tag}`, ribFrontBackGeo, matTrim);
    rib.position.set(rx, L.tubBotY + ribH * 0.5 + 0.026 * S, L.baseD * 0.5 + 0.004 * S);
    animGroup.add(rib);
  }
  for (const [idx, rx] of [[-L.baseW * 0.30], [0], [L.baseW * 0.30]].map((v, i) => [i + 1, v[0]])) {
    const rib = makeMesh(`bin_rib_back_${idx}`, ribFrontBackGeo, matTrim);
    rib.position.set(rx, L.tubBotY + ribH * 0.5 + 0.026 * S, -(L.baseD * 0.5 + 0.004 * S));
    animGroup.add(rib);
  }
  ribFrontBackGeo.dispose();

  const ribSideGeo = makeRoundedBox(0.020 * S, ribH, 0.032 * S, 0.008 * S, 1, 2.3);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const rib = makeMesh(`bin_rib_side_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, ribSideGeo, matTrim);
      rib.position.set(sx * (L.baseW * 0.5 + 0.004 * S), L.tubBotY + ribH * 0.5 + 0.026 * S, sz * (L.baseD * 0.28));
      animGroup.add(rib);
    }
  }
  ribSideGeo.dispose();

  // 3. Side marine stainless bail handles with rubber grips
  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.042 * S, 0.034 * S, 0.006 * S, 1, 2.5));
  const gripSleeveGeo = makeLatheProfile([
    [0, -0.052 * S], [0.015 * S, -0.052 * S], [0.018 * S, -0.040 * S],
    [0.018 * S, 0.040 * S], [0.015 * S, 0.052 * S], [0, 0.052 * S]
  ], 10);
  const handleY = L.tubBotY + L.baseH * 0.64;
  const rBail = 0.008 * S;
  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    for (const sz of [-1, 1]) {
      const br = makeMesh(`bin_handle_bracket_${sideTag}_${sz > 0 ? 'f' : 'b'}`, bracketGeo, matSteel);
      br.position.set(sx * (L.baseW * 0.5 + 0.006 * S), handleY, sz * 0.095 * S);
      animGroup.add(br);
    }
    const bailPts = [
      [sx * (L.baseW * 0.5 + 0.006 * S), handleY, -0.095 * S],
      [sx * (L.baseW * 0.5 + 0.054 * S), handleY - 0.056 * S, -0.088 * S],
      [sx * (L.baseW * 0.5 + 0.054 * S), handleY - 0.062 * S, 0.088 * S],
      [sx * (L.baseW * 0.5 + 0.006 * S), handleY, 0.095 * S]
    ];
    const bailGeo = makeTaperedTube(bailPts, rBail, 14, 8, { capEnds: true });
    const bail = markNamedPart(makeMesh(`bin_handle_${sideTag}`, bailGeo, matSteel));
    animGroup.add(bail);
    bailGeo.dispose();

    const sleeve = makeMesh(`bin_handle_grip_${sideTag}`, gripSleeveGeo, matRubber);
    sleeve.rotation.x = Math.PI * 0.5;
    sleeve.position.set(sx * (L.baseW * 0.5 + 0.054 * S), handleY - 0.060 * S, 0);
    animGroup.add(sleeve);
  }
  bracketGeo.dispose();
  gripSleeveGeo.dispose();

  // 4. Asymmetric hardware: lower-right brass drain plug + front-left cold-chain temp module
  const drainX = -L.baseW * 0.29;
  const drainY = L.tubBotY + 0.082 * S;
  const drainZ = L.baseD * 0.5;
  const rPlug = 0.024 * S;
  const drainCollarGeo = makeLatheProfile([
    [0, 0], [rPlug * 1.45, 0], [rPlug * 1.45, 0.016 * S], [rPlug * 1.15, 0.022 * S], [0, 0.022 * S]
  ], 12);
  const drainCollar = markNamedPart(makeMesh('bin_drain_collar', drainCollarGeo, matSteel));
  drainCollar.rotation.x = Math.PI * 0.5;
  drainCollar.position.set(drainX, drainY, drainZ - 0.006 * S);
  animGroup.add(drainCollar);
  drainCollarGeo.dispose();

  const drainPlugGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [rPlug * 0.92, 0], [rPlug * 0.92, 0.024 * S], [rPlug * 0.72, 0.032 * S], [0, 0.032 * S]
  ], 6));
  const drainPlug = markNamedPart(makeMesh('bin_drain_plug', drainPlugGeo, matBrass));
  drainPlug.rotation.x = Math.PI * 0.5;
  drainPlug.position.set(drainX, drainY, drainZ + 0.008 * S);
  animGroup.add(drainPlug);
  drainPlugGeo.dispose();

  const tempX = L.baseW * 0.27;
  const tempY = L.tubBotY + L.baseH * 0.34;
  const tempW = 0.135 * S;
  const tempH = 0.072 * S;
  const tempBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(tempW, tempH, 0.024 * S, 0.008 * S, 1, 2.5));
  const tempBezel = markNamedPart(makeMesh('bin_temp_module', tempBezelGeo, matRubber));
  tempBezel.position.set(tempX, tempY, L.baseD * 0.5 + 0.006 * S);
  animGroup.add(tempBezel);
  tempBezelGeo.dispose();

  mountSurfaceDecal('bin_temp_screen', tempBezel, matTempDecal, [tempW * 0.76, tempH * 0.66], {
    face: '+z',
    offsetUV: [-tempW * 0.06, 0],
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  const ledGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
  const ledMesh = markNamedPart(makeMesh('bin_cold_led', ledGeo, matLed, false));
  ledMesh.position.set(tempX + tempW * 0.36, tempY + tempH * 0.14, L.baseD * 0.5 + 0.019 * S);
  animGroup.add(ledMesh);
  ledGeo.dispose();

  // Front stencil decal on unobstructed center front face
  mountSurfaceDecal('bin_front_stencil', tubMesh, matStencilDecal, [Math.min(0.36 * S, L.baseW * 0.36), 0.15 * S], {
    face: '+z',
    offsetUV: [0, 0.01 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 5. Front rubber T-latches (base mount) + rear hinge lower plates
  const latchX = L.baseW * 0.27;
  const latchBaseGeo = makeRoundedBox(0.044 * S, 0.095 * S, 0.024 * S, 0.008 * S, 1, 2.3);
  const latchPullGeo = makeRoundedBox(0.064 * S, 0.024 * S, 0.028 * S, 0.008 * S, 1, 2.3);
  const hingePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.064 * S, 0.018 * S, 0.006 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const lBase = markNamedPart(makeMesh(`bin_latch_${tag}`, latchBaseGeo, matRubber));
    lBase.position.set(sx * latchX, L.tubTopY - 0.056 * S, L.baseD * 0.5 + 0.014 * S);
    animGroup.add(lBase);

    const lPull = makeMesh(`bin_latch_pull_${tag}`, latchPullGeo, matRubber);
    lPull.position.set(sx * latchX, L.tubTopY - 0.096 * S, L.baseD * 0.5 + 0.020 * S);
    animGroup.add(lPull);

    const hPlate = makeMesh(`bin_hinge_base_${tag}`, hingePlateGeo, matSteel);
    hPlate.position.set(sx * latchX, L.tubTopY - 0.032 * S, L.lidHingeZ - 0.008 * S);
    animGroup.add(hPlate);
  }
  latchBaseGeo.dispose();
  latchPullGeo.dispose();
  hingePlateGeo.dispose();

  // 6. Optional interior crushed ice bed & stylized fish catch (structure knob)
  if (hasIceAndCatch) {
    const iceBedGeo = makeSmoothBlob(L.innerW * 0.34, {
      wSeg: 14, hSeg: 9, amp: 0.07, freq: 3.2,
      scaleX: 1.32, scaleY: 0.32, scaleZ: (L.innerD / L.innerW) * 1.24, seed: 19
    });
    const iceBed = markNamedPart(makeMesh('bin_ice_bed', iceBedGeo, matIce));
    iceBed.position.set(0, L.cavityFloorY + L.cavityDepth * 0.44, 0);
    animGroup.add(iceBed);
    iceBedGeo.dispose();

    const cubeGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.052 * S, 0.042 * S, 0.052 * S, 0.009 * S, 1, 2.4)));
    const iceY = L.cavityFloorY + L.cavityDepth * 0.62;
    const cubeOffsets = [
      [-0.24, -0.14], [0.22, -0.12], [-0.12, 0.16], [0.18, 0.14], [0.02, -0.18], [-0.26, 0.06]
    ];
    for (const [idx, [fx, fz]] of cubeOffsets.entries()) {
      const cube = makeMesh(`bin_ice_chunk_${idx + 1}`, cubeGeo, matIce);
      cube.position.set(fx * L.innerW, iceY + (rand() - 0.5) * 0.016 * S, fz * L.innerD);
      cube.rotation.set((rand() - 0.5) * 0.55, rand() * Math.PI, (rand() - 0.5) * 0.55);
      animGroup.add(cube);
    }
    cubeGeo.dispose();

    // Sculpted stylized fish resting on the ice bed
    const fishLen = Math.min(0.36 * S, L.innerW * 0.44);
    const rFish = 0.044 * S;
    const fishBodyGeo = makeLatheProfile([
      [0, -fishLen * 0.5],
      [rFish * 0.24, -fishLen * 0.38],
      [rFish * 0.72, -fishLen * 0.14],
      [rFish * 1.0, fishLen * 0.08],
      [rFish * 0.84, fishLen * 0.30],
      [rFish * 0.38, fishLen * 0.44],
      [0, fishLen * 0.5]
    ], 12, [0.58, 1.0, 1.0]);
    const tailFinGeo = makeBeveledExtrude(
      [[0, 0], [-0.052 * S, -0.056 * S], [-0.022 * S, -0.012 * S], [-0.052 * S, 0.056 * S]],
      0.010 * S, 0.002 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }
    );
    const dorsalFinGeo = makeBeveledExtrude(
      [[-0.045 * S, 0], [0.032 * S, 0], [-0.018 * S, 0.034 * S]],
      0.010 * S, 0.002 * S, { axis: 'z', cornerRadius: 0.003 * S, bevelSegments: 1 }
    );
    const rFishEye = 0.0085 * S;
    const fishEyeGeo = new THREE.SphereGeometry(rFishEye, 8, 6);

    const fishSpecs = [
      { id: 1, x: -L.innerW * 0.16, z: -L.innerD * 0.08, yaw: 0.28, roll: 0.12 },
      { id: 2, x: L.innerW * 0.14, z: L.innerD * 0.09, yaw: -2.72, roll: -0.10 },
      { id: 3, x: 0.02 * S, z: -L.innerD * 0.16, yaw: 0.65, roll: 0.16 }
    ];
    const fishY = L.cavityFloorY + L.cavityDepth * 0.68;
    for (const fs of fishSpecs) {
      const fishGrp = new THREE.Group();
      fishGrp.name = `bin_fish_${fs.id}`;
      fishGrp.position.set(fs.x, fishY, fs.z);
      fishGrp.rotation.set(0.08 * (rand() - 0.5), fs.yaw, fs.roll);

      const body = markNamedPart(makeMesh(`bin_fish_body_${fs.id}`, fishBodyGeo, matFishBody));
      body.rotation.z = -Math.PI * 0.5;
      fishGrp.add(body);

      const tail = makeMesh(`bin_fish_tail_${fs.id}`, tailFinGeo, matFishFin);
      tail.position.set(-fishLen * 0.46, 0, 0);
      fishGrp.add(tail);

      const dorsal = makeMesh(`bin_fish_dorsal_${fs.id}`, dorsalFinGeo, matFishFin);
      dorsal.position.set(0.01 * S, rFish * 0.48, 0);
      fishGrp.add(dorsal);

      for (const ez of [-1, 1]) {
        const eye = makeMesh(`bin_fish_eye_${fs.id}_${ez > 0 ? 'l' : 'r'}`, fishEyeGeo, matFishEye, false);
        eye.position.set(fishLen * 0.30, rFish * 0.14, ez * rFish * 0.52);
        fishGrp.add(eye);
      }
      animGroup.add(fishGrp);
    }
    fishBodyGeo.dispose();
    tailFinGeo.dispose();
    dorsalFinGeo.dispose();
    fishEyeGeo.dispose();
  }

  // 7. Hinged Insulated Lid (Zeroed Rest Pose pivot at upper-rear rim)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-102, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.52, 0, 0] });

  const lidGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.lidW, L.lidH, L.lidD, 0.022 * S, 2, L.smoothK));
  const lidMesh = markNamedPart(makeMesh('bin_lid', lidGeo, matLid));
  lidMesh.position.set(0, L.lidH * 0.5, L.baseD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  // Top molded stacking ribs & traction bars for top-down polish
  const stackRailGeo = makeRoundedBox(0.044 * S, 0.016 * S, L.lidD - 0.095 * S, 0.006 * S, 1, L.smoothK);
  for (const sx of [-1, 1]) {
    const sRail = makeMesh(`bin_lid_stack_rail_${sx > 0 ? 'l' : 'r'}`, stackRailGeo, matTrim);
    sRail.position.set(sx * (L.lidW * 0.5 - 0.056 * S), L.lidH + 0.004 * S, L.baseD * 0.5);
    lidOffset.add(sRail);
  }
  stackRailGeo.dispose();

  const treadGeo = makeRoundedBox(L.lidW - 0.24 * S, 0.012 * S, 0.026 * S, 0.005 * S, 1, L.smoothK);
  for (const [idx, tz] of [-0.14 * S, 0, 0.14 * S].entries()) {
    const tread = makeMesh(`bin_lid_tread_${idx + 1}`, treadGeo, matShell);
    tread.position.set(0, L.lidH + 0.003 * S, L.baseD * 0.5 + tz);
    lidOffset.add(tread);
  }
  treadGeo.dispose();

  // Molded fish-measure ruler decal along front top edge of lid
  mountSurfaceDecal('bin_lid_ruler', lidMesh, matRulerDecal, [Math.min(0.46 * S, L.lidW * 0.52), 0.078 * S], {
    face: '+y',
    offsetUV: [0, -(L.lidD * 0.34)],
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  // Underside dark rubber thermal gasket seal (visible when lid opens)
  const gasketFBGeo = makeRoundedBox(L.innerW + 0.05 * S, 0.014 * S, 0.022 * S, 0.005 * S, 1, 2.2);
  const gasketSideGeo = makeRoundedBox(0.022 * S, 0.014 * S, L.innerD + 0.01 * S, 0.005 * S, 1, 2.2);
  for (const [tag, sz] of [['f', 1], ['b', -1]]) {
    const g = makeMesh(`bin_gasket_${tag}`, gasketFBGeo, matRubber);
    g.position.set(0, -0.002 * S, L.baseD * 0.5 + sz * (L.innerD * 0.5 + 0.018 * S));
    lidOffset.add(g);
  }
  for (const [tag, sx] of [['l', 1], ['r', -1]]) {
    const g = makeMesh(`bin_gasket_${tag}`, gasketSideGeo, matRubber);
    g.position.set(sx * (L.innerW * 0.5 + 0.018 * S), -0.002 * S, L.baseD * 0.5);
    lidOffset.add(g);
  }
  gasketFBGeo.dispose();
  gasketSideGeo.dispose();

  // Rear stainless hinge barrels & front latch keepers on lid
  const rHinge = 0.016 * S;
  const hingeBarrelGeo = makeLatheProfile([
    [0, -0.042 * S], [rHinge, -0.042 * S], [rHinge, 0.042 * S], [0, 0.042 * S]
  ], 10);
  const keeperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.036 * S, 0.024 * S, 0.006 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const barrel = makeMesh(`bin_hinge_barrel_${tag}`, hingeBarrelGeo, matSteel);
    barrel.rotation.z = Math.PI * 0.5;
    barrel.position.set(sx * latchX, 0, -0.010 * S);
    lidOffset.add(barrel);

    const keeper = makeMesh(`bin_lid_keeper_${tag}`, keeperGeo, matSteel);
    keeper.position.set(sx * latchX, L.lidH * 0.34, L.baseD + 0.014 * S);
    lidOffset.add(keeper);
  }
  hingeBarrelGeo.dispose();
  keeperGeo.dispose();

  // 8. Sockets & Colliders
  addSocket('interior_socket', animGroup, [0, L.cavityFloorY + L.cavityDepth * 0.55, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + 0.014 * S, L.baseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_bin_body',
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