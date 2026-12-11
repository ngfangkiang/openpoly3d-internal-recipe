// Asset: water_case | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Rugged insulated waterproof water-supply case with hinged hollow lid, compression latches, drain spigot, and interior bottled water pack.

export const meta = {
  id: 'water_case',
  name: 'Water Supply Case',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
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
  affordances: ['placeable_floor', 'openable_container', 'water_supply', 'customizable_colorway'],
  sceneTags: ['camping', 'outdoor', 'water', 'case', 'cooler', 'supply', 'expedition', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside insulated water case cavity for bottles, ice packs, or ration pickups',
    top_stack: 'Top center of closed lid for stacking cups, lanterns, or compact camp gear'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'glacier_blue',
      options: ['glacier_blue', 'rescue_orange', 'olive_expedition']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    caseWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.74,
      min: 0.58,
      max: 0.92,
      step: 0.04
    },
    hasWaterBottles: {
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
      label: 'Glacier Water Case',
      values: { colorway: 'glacier_blue', accentColor: '', caseWidth: 0.74, hasWaterBottles: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Case',
      values: { colorway: 'olive_expedition', accentColor: '', caseWidth: 0.58, hasWaterBottles: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Expedition Supply Chest',
      values: { colorway: 'rescue_orange', accentColor: '', caseWidth: 0.92, hasWaterBottles: true, openAmount: 0.65, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Camp Hydration Case',
      values: { colorway: 'glacier_blue', accentColor: '#00E5FF', caseWidth: 0.78, hasWaterBottles: true, openAmount: 0.55, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Empty Rescue Cooler',
      values: { colorway: 'rescue_orange', accentColor: '#FF9E2C', caseWidth: 0.84, hasWaterBottles: false, openAmount: 0.35, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'insulated_water_flask',
    'camping_folding_table',
    'portable_water_filter',
    'outdoor_camp_lantern'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['glacier_blue', 'rescue_orange', 'olive_expedition'], 'glacier_blue');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const caseWidth = clamp(options.caseWidth, 0.58, 0.92, 0.74);
  const hasWaterBottles = options.hasWaterBottles !== undefined ? Boolean(options.hasWaterBottles) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, caseWidth, hasWaterBottles, openAmount, nightMode, scale: scaleVal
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
    glacier_blue:     { shell: '#2F6FD6', rubber: '#323944', metal: '#B8C4D0', accent: '#FF9E2C', water: '#4FC3F7', cap: '#1D4FA0', led: '#00E5FF' },
    rescue_orange:    { shell: '#D9642A', rubber: '#2F343D', metal: '#BCC7D3', accent: '#F2C14E', water: '#58CCF8', cap: '#2F6FD6', led: '#FF9E2C' },
    olive_expedition: { shell: '#4A6B49', rubber: '#343835', metal: '#9EAAB5', accent: '#D4A24C', water: '#56C4E8', cap: '#2E6F40', led: '#3FB950' }
  };
  const pal = PALETTES[colorway] || PALETTES.glacier_blue;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const baseW = caseWidth * S;
  const baseH = 0.36 * S;
  const baseD = 0.48 * S;
  const footH = 0.032 * S;
  const wallT = 0.042 * S;
  const recessDepth = baseH * 0.78;
  const lidH = 0.105 * S;
  const lidHingeY = footH + baseH;
  const lidHingeZ = -baseD * 0.5;
  const innerFloorY = lidHingeY - recessDepth;
  const innerW = baseW - wallT * 2;
  const innerD = baseD - wallT * 2;
  const rBottle = Math.min(0.062 * S, innerW / 7.2, innerD / 4.8);
  const bottleH = recessDepth * 0.92;
  const smoothVal = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    S, baseW, baseH, baseD, footH, wallT, recessDepth,
    lidH, lidHingeY, lidHingeZ, innerFloorY, innerW, innerD,
    rBottle, bottleH, smoothVal
  });

  const matShell = makeMat('mat_case_shell', 'primary_surface', {
    color: pal.shell,
    roughness: 0.44,
    metalness: 0.04,
    microTexture: true,
    microKind: 'panel_lines',
    weathering: roleProfile.weatheringPreset
  });
  const matRubber = makeMat('mat_case_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.86,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matMetal = makeMat('mat_case_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matAccent = makeMat('mat_case_accent', 'cloth_accent', {
    color: pal.accent,
    roughness: 0.42,
    metalness: 0.06
  });
  const matBottleGlass = makeMat('mat_bottle_glass', 'glass_clear', {
    color: '#D8F3FF',
    roughness: 0.10,
    metalness: 0.08,
    transparent: true,
    opacity: 0.42,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matWaterCore = makeMat('mat_water_core', 'primary_surface', {
    color: pal.water,
    roughness: 0.12,
    metalness: 0.05
  });
  const matBottleCap = makeMat('mat_bottle_cap', 'secondary_trim', {
    color: pal.cap,
    roughness: 0.38,
    metalness: 0.04
  });
  const matLed = makeMat('mat_case_led', 'emissive_core', {
    color: ledHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: ledHex,
    emissiveIntensity: nightMode ? 1.35 : 0.22,
    dayEmissive: ledHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: ledHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.glacier_blue;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_case_shell) matByName.mat_case_shell.color.set(p.shell);
    if (matByName.mat_case_rubber) matByName.mat_case_rubber.color.set(p.rubber);
    if (matByName.mat_case_metal) matByName.mat_case_metal.color.set(p.metal);
    if (matByName.mat_case_accent) matByName.mat_case_accent.color.set(p.accent);
    if (matByName.mat_water_core) matByName.mat_water_core.color.set(p.water);
    if (matByName.mat_bottle_cap) matByName.mat_bottle_cap.color.set(p.cap);
    if (matByName.mat_case_led) {
      matByName.mat_case_led.color.set(lHex);
      setDayEmissive(matByName.mat_case_led, lHex, 0.22);
      setNightEmissive(matByName.mat_case_led, lHex, 1.35);
    }
  });

  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.wallT, L.recessDepth, 0.016 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('water_case_base', baseGeo, matShell));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const gasketGeo = makeRoundedBox(L.baseW + 0.014 * S, 0.016 * S, L.baseD + 0.014 * S, 0.006 * S, 1, L.smoothVal);
  const gasketMesh = markNamedPart(makeMesh('water_case_gasket', gasketGeo, matRubber));
  gasketMesh.position.set(0, L.lidHingeY - 0.004 * S, 0);
  animGroup.add(gasketMesh);
  gasketGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, L.footH + 0.008 * S, 0.11 * S, 0.014 * S, 1, L.smoothVal));
  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.baseH - 0.044 * S, 0.056 * S, 0.014 * S, 1, L.smoothVal));
  const rivetGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`case_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.baseW * 0.5 - 0.058 * S), (L.footH + 0.008 * S) * 0.5, sz * (L.baseD * 0.5 - 0.058 * S));
      animGroup.add(foot);

      const bumper = makeMesh(`case_bumper_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bumperGeo, matRubber);
      bumper.position.set(sx * (L.baseW * 0.5 - 0.014 * S), L.footH + L.baseH * 0.48, sz * (L.baseD * 0.5 - 0.014 * S));
      animGroup.add(bumper);

      const rivet = makeMesh(`case_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matMetal);
      rivet.position.set(sx * (L.baseW * 0.5 - 0.012 * S), L.footH + L.baseH * 0.78, sz * (L.baseD * 0.5 + 0.012 * S));
      animGroup.add(rivet);
    }

    const sideRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, L.baseH * 0.52, L.baseD * 0.58, 0.006 * S, 1, L.smoothVal));
    const sideRib = makeMesh(`case_side_rib_${sx > 0 ? 'l' : 'r'}`, sideRibGeo, matRubber);
    sideRib.position.set(sx * (L.baseW * 0.5 + 0.002 * S), L.footH + L.baseH * 0.46, 0);
    animGroup.add(sideRib);
    sideRibGeo.dispose();

    const mountGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.036 * S, 0.028 * S, 0.006 * S, 1, 2.4));
    for (const [mIdx, mz] of [[1, -0.095 * S], [2, 0.095 * S]]) {
      const mnt = makeMesh(`side_handle_mount_${sx > 0 ? 'l' : 'r'}_${mIdx}`, mountGeo, matMetal);
      mnt.position.set(sx * (L.baseW * 0.5 + 0.004 * S), L.footH + L.baseH * 0.68, mz);
      animGroup.add(mnt);
    }
    mountGeo.dispose();

    const handlePts = [
      [sx * (L.baseW * 0.5 + 0.004 * S), L.footH + L.baseH * 0.68, -0.095 * S],
      [sx * (L.baseW * 0.5 + 0.044 * S), L.footH + L.baseH * 0.62, -0.082 * S],
      [sx * (L.baseW * 0.5 + 0.048 * S), L.footH + L.baseH * 0.60, 0],
      [sx * (L.baseW * 0.5 + 0.044 * S), L.footH + L.baseH * 0.62, 0.082 * S],
      [sx * (L.baseW * 0.5 + 0.004 * S), L.footH + L.baseH * 0.68, 0.095 * S]
    ];
    const handleGeo = makeTaperedTube(handlePts, 0.013 * S, 14, lodSeg(8, 6), { profile: 'round' });
    const handleMesh = markNamedPart(makeMesh(`side_handle_${sx > 0 ? 'l' : 'r'}`, handleGeo, matRubber));
    animGroup.add(handleMesh);
    handleGeo.dispose();
  }
  footGeo.dispose();
  bumperGeo.dispose();
  rivetGeo.dispose();

  const catchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.072 * S, 0.026 * S, 0.008 * S, 1, 2.5));
  const hingeLeafGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.056 * S, 0.024 * S, 0.007 * S, 1, 2.5));
  for (const [idx, sx] of [[1, -1], [2, 1]]) {
    const catchMesh = makeMesh(`front_latch_catch_${idx}`, catchGeo, matMetal);
    catchMesh.position.set(sx * L.baseW * 0.28, L.lidHingeY - 0.052 * S, L.baseD * 0.5 + 0.008 * S);
    animGroup.add(catchMesh);

    const hingeBase = makeMesh(`rear_hinge_base_${idx}`, hingeLeafGeo, matMetal);
    hingeBase.position.set(sx * L.baseW * 0.28, L.lidHingeY - 0.028 * S, L.lidHingeZ - 0.008 * S);
    animGroup.add(hingeBase);
  }
  catchGeo.dispose();
  hingeLeafGeo.dispose();

  const ledBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.036 * S, 0.020 * S, 0.007 * S, 1, 2.5));
  const ledBezel = markNamedPart(makeMesh('status_led_bezel', ledBezelGeo, matRubber));
  ledBezel.position.set(0, L.lidHingeY - 0.048 * S, L.baseD * 0.5 + 0.006 * S);
  animGroup.add(ledBezel);
  ledBezelGeo.dispose();

  const ledBarGeo = makeRoundedBox(0.115 * S, 0.014 * S, 0.012 * S, 0.004 * S, 1, 2.2);
  const ledBar = markNamedPart(makeMesh('status_led_bar', ledBarGeo, matLed, false));
  ledBar.position.set(0, L.lidHingeY - 0.048 * S, L.baseD * 0.5 + 0.014 * S);
  animGroup.add(ledBar);
  ledBarGeo.dispose();

  const spigotX = L.baseW * 0.30;
  const spigotY = L.footH + 0.088 * S;
  const spigotZ = L.baseD * 0.5;
  const spigotFlangeGeo = new THREE.CylinderGeometry(0.032 * S, 0.036 * S, 0.028 * S, lodSeg(12, 8));
  const spigotFlange = markNamedPart(makeMesh('drain_spigot_flange', spigotFlangeGeo, matMetal));
  spigotFlange.rotation.x = Math.PI * 0.5;
  spigotFlange.position.set(spigotX, spigotY, spigotZ + 0.002 * S);
  animGroup.add(spigotFlange);
  spigotFlangeGeo.dispose();

  const spoutPts = [
    [spigotX, spigotY, spigotZ + 0.005 * S],
    [spigotX, spigotY, spigotZ + 0.044 * S],
    [spigotX, spigotY - 0.014 * S, spigotZ + 0.056 * S],
    [spigotX, spigotY - 0.042 * S, spigotZ + 0.058 * S]
  ];
  const spoutGeo = makeTaperedTube(spoutPts, [0.016 * S, 0.014 * S, 0.012 * S, 0.011 * S], 12, lodSeg(10, 6), { profile: 'round' });
  const spoutMesh = markNamedPart(makeMesh('drain_spigot_spout', spoutGeo, matMetal));
  animGroup.add(spoutMesh);
  spoutGeo.dispose();

  const tapStemGeo = new THREE.CylinderGeometry(0.009 * S, 0.010 * S, 0.028 * S, 8);
  const tapStem = makeMesh('drain_spigot_stem', tapStemGeo, matMetal);
  tapStem.position.set(spigotX, spigotY + 0.020 * S, spigotZ + 0.034 * S);
  animGroup.add(tapStem);
  tapStemGeo.dispose();

  const tapLeverGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.014 * S, 0.016 * S, 0.005 * S, 1, 2.2));
  const tapLever = markNamedPart(makeMesh('drain_spigot_lever', tapLeverGeo, matAccent));
  tapLever.position.set(spigotX + 0.014 * S, spigotY + 0.034 * S, spigotZ + 0.034 * S);
  animGroup.add(tapLever);
  tapLeverGeo.dispose();

  const matFrontDecal = makeCanvasDecal('mat_case_front_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E293B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#94A3B8';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#38BDF8';
    ctx2d.beginPath();
    ctx2d.moveTo(52, 26);
    ctx2d.quadraticCurveTo(76, 62, 76, 78);
    ctx2d.arc(52, 78, 24, 0, Math.PI, false);
    ctx2d.quadraticCurveTo(28, 62, 52, 26);
    ctx2d.fill();
    ctx2d.fillStyle = '#F8FAFC';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('H2O SUPPLY', 92, 48, w - 108);
    ctx2d.fillStyle = '#CBD5E1';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('IP67 WATERPROOF', 92, 84, w - 108);
  }, { width: 320, height: 128, roughness: 0.36, metalness: 0.18 });
  mountSurfaceDecal('case_front_badge', baseMesh, matFrontDecal, [0.23 * S, 0.092 * S], {
    face: '+z',
    offsetUV: [-0.035 * S, -0.045 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const matRearDecal = makeCanvasDecal('mat_case_rear_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#242B35';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#64748B';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E2E8F0';
    ctx2d.font = 'bold 22px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CAPACITY 18L // -10C TO 60C', w * 0.5, h * 0.38, w - 28);
    ctx2d.fillStyle = '#94A3B8';
    ctx2d.font = 'bold 18px monospace';
    ctx2d.fillText('LOT-OP3D-WC01', w * 0.5, h * 0.68, w - 28);
  }, { width: 320, height: 112, roughness: 0.42, metalness: 0.12 });
  mountSurfaceDecal('case_rear_spec', baseMesh, matRearDecal, [0.26 * S, 0.09 * S], {
    face: '-z',
    offsetUV: [0, -0.02 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  if (hasWaterBottles) {
    const trayGeo = makeRoundedBox(L.innerW - 0.012 * S, 0.016 * S, L.innerD - 0.012 * S, 0.005 * S, 1, 2.2);
    const trayMesh = markNamedPart(makeMesh('interior_bottle_tray', trayGeo, matRubber));
    trayMesh.position.set(0, L.innerFloorY + 0.004 * S, 0);
    animGroup.add(trayMesh);
    trayGeo.dispose();

    const divZGeo = makeRoundedBox(L.innerW - 0.016 * S, L.bottleH * 0.42, 0.010 * S, 0.003 * S, 1, 2.0);
    const divZMesh = makeMesh('interior_divider_z', divZGeo, matRubber);
    divZMesh.position.set(0, L.innerFloorY + L.bottleH * 0.22, 0);
    animGroup.add(divZMesh);
    divZGeo.dispose();

    const divXGeo = makeRoundedBox(0.010 * S, L.bottleH * 0.42, L.innerD - 0.016 * S, 0.003 * S, 1, 2.0);
    for (const [dIdx, dx] of [[1, -L.innerW / 6], [2, L.innerW / 6]]) {
      const divX = makeMesh(`interior_divider_x_${dIdx}`, divXGeo, matRubber);
      divX.position.set(dx, L.innerFloorY + L.bottleH * 0.22, 0);
      animGroup.add(divX);
    }
    divXGeo.dispose();

    const rB = L.rBottle;
    const hB = L.bottleH;
    const bottleProfile = [
      [0, 0],
      [rB * 0.88, 0],
      [rB, hB * 0.06],
      [rB, hB * 0.62],
      [rB * 0.92, hB * 0.70],
      [rB * 0.46, hB * 0.82],
      [rB * 0.44, hB * 0.92],
      [0, hB * 0.92]
    ];
    const bottleGeo = makeLatheProfile(bottleProfile, lodSeg(12, 8));
    const waterProfile = [
      [0, hB * 0.03],
      [rB * 0.84, hB * 0.03],
      [rB * 0.88, hB * 0.08],
      [rB * 0.88, hB * 0.60],
      [rB * 0.74, hB * 0.68],
      [0, hB * 0.68]
    ];
    const waterGeo = makeLatheProfile(waterProfile, lodSeg(10, 8));
    const capProfile = [
      [0, hB * 0.88],
      [rB * 0.52, hB * 0.88],
      [rB * 0.52, hB],
      [rB * 0.44, hB],
      [0, hB]
    ];
    const capGeo = makeLatheProfile(capProfile, lodSeg(10, 8));

    const colStepX = L.innerW / 3;
    const rowZ = L.innerD * 0.24;
    let bNum = 0;
    for (const bx of [-colStepX, 0, colStepX]) {
      for (const bz of [-rowZ, rowZ]) {
        bNum += 1;
        const by = L.innerFloorY + 0.008 * S;
        const bWater = makeMesh(`water_bottle_liquid_${bNum}`, waterGeo, matWaterCore, false);
        bWater.position.set(bx, by, bz);
        animGroup.add(bWater);

        const bShell = makeMesh(`water_bottle_shell_${bNum}`, bottleGeo, matBottleGlass, false);
        bShell.position.set(bx, by, bz);
        animGroup.add(bShell);

        const bCap = makeMesh(`water_bottle_cap_${bNum}`, capGeo, matBottleCap);
        bCap.position.set(bx, by, bz);
        animGroup.add(bCap);
      }
    }
    bottleGeo.dispose();
    waterGeo.dispose();
    capGeo.dispose();
  }

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.48, 0, 0] });

  const lidGeo = makeRecessedPanel(L.baseW, L.lidH, L.baseD, L.wallT, L.lidH * 0.52, 0.016 * S, { upAxis: '-y' });
  const lidMesh = markNamedPart(makeMesh('water_case_lid', lidGeo, matShell));
  lidMesh.position.set(0, L.lidH * 0.5, L.baseD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const lidBumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.lidH - 0.014 * S, 0.056 * S, 0.014 * S, 1, L.smoothVal));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const lb = makeMesh(`lid_bumper_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, lidBumperGeo, matRubber);
      lb.position.set(sx * (L.baseW * 0.5 - 0.014 * S), L.lidH * 0.5 + 0.004 * S, L.baseD * 0.5 + sz * (L.baseD * 0.5 - 0.014 * S));
      lidOffset.add(lb);
    }
  }
  lidBumperGeo.dispose();

  const topRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW * 0.68, 0.018 * S, 0.044 * S, 0.006 * S, 1, L.smoothVal));
  for (const [rIdx, rz] of [[1, L.baseD * 0.24], [2, L.baseD * 0.76]]) {
    const rib = makeMesh(`lid_top_rib_${rIdx}`, topRibGeo, matRubber);
    rib.position.set(0, L.lidH + 0.003 * S, rz);
    lidOffset.add(rib);
  }
  topRibGeo.dispose();

  const cupRingGeo = new THREE.TorusGeometry(0.046 * S, 0.009 * S, 8, lodSeg(16, 10));
  for (const [cIdx, cx] of [[1, -L.baseW * 0.30], [2, L.baseW * 0.30]]) {
    const ring = makeMesh(`lid_cup_ring_${cIdx}`, cupRingGeo, matRubber);
    ring.rotation.x = Math.PI * 0.5;
    ring.position.set(cx, L.lidH + 0.003 * S, L.baseD * 0.5);
    lidOffset.add(ring);
  }
  cupRingGeo.dispose();

  const topHandleMountGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.026 * S, 0.032 * S, 0.006 * S, 1, 2.4));
  for (const [mIdx, mx] of [[1, -0.095 * S], [2, 0.095 * S]]) {
    const tm = makeMesh(`top_handle_mount_${mIdx}`, topHandleMountGeo, matMetal);
    tm.position.set(mx, L.lidH + 0.005 * S, L.baseD * 0.88);
    lidOffset.add(tm);
  }
  topHandleMountGeo.dispose();

  const topHandlePts = [
    [-0.095 * S, L.lidH + 0.008 * S, L.baseD * 0.88],
    [-0.088 * S, L.lidH + 0.038 * S, L.baseD * 0.88],
    [0, L.lidH + 0.042 * S, L.baseD * 0.88],
    [0.088 * S, L.lidH + 0.038 * S, L.baseD * 0.88],
    [0.095 * S, L.lidH + 0.008 * S, L.baseD * 0.88]
  ];
  const topHandleGeo = makeTaperedTube(topHandlePts, 0.012 * S, 14, lodSeg(8, 6), { profile: 'round' });
  const topHandleMesh = markNamedPart(makeMesh('lid_top_handle', topHandleGeo, matRubber));
  lidOffset.add(topHandleMesh);
  topHandleGeo.dispose();

  const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.072 * S, 0.026 * S, 0.008 * S, 1, 2.4));
  const lidHingeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.052 * S, 0.026 * S, 0.007 * S, 1, 2.4));
  const pinGeo = new THREE.CylinderGeometry(0.011 * S, 0.011 * S, 0.076 * S, 8);
  for (const [idx, sx] of [[1, -1], [2, 1]]) {
    const clasp = makeMesh(`lid_front_clasp_${idx}`, claspGeo, matAccent);
    clasp.position.set(sx * L.baseW * 0.28, 0.018 * S, L.baseD + 0.012 * S);
    lidOffset.add(clasp);

    const lh = makeMesh(`lid_rear_hinge_${idx}`, lidHingeGeo, matMetal);
    lh.position.set(sx * L.baseW * 0.28, 0.022 * S, -0.008 * S);
    lidOffset.add(lh);

    const pin = makeMesh(`lid_hinge_pin_${idx}`, pinGeo, matRubber);
    pin.rotation.z = Math.PI * 0.5;
    pin.position.set(sx * L.baseW * 0.28, 0.0, -0.014 * S);
    lidOffset.add(pin);
  }
  claspGeo.dispose();
  lidHingeGeo.dispose();
  pinGeo.dispose();

  const matTopDecal = makeCanvasDecal('mat_case_top_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0F172A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#38BDF8';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F8FAFC';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('POTABLE WATER', w * 0.5, h * 0.40, w - 28);
    ctx2d.fillStyle = '#38BDF8';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('KEEP SEALED', w * 0.5, h * 0.70, w - 28);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.16 });
  mountSurfaceDecal('lid_top_badge', lidMesh, matTopDecal, [0.22 * S, 0.11 * S], {
    face: '+y',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  addSocket('interior_socket', animGroup, [0, L.innerFloorY + 0.04 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + 0.012 * S, L.baseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_water_case_body',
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