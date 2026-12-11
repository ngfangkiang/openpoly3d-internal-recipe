// Asset: electrical_wall_outlet | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Surface-mount stylized electrical wall outlet with dual 3-prong receptacles, rocker switch, pilot LED & optional hinged splash cover.
export const meta = {
  id: 'electrical_wall_outlet',
  name: 'Electrical Wall Outlet',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.28,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_wall', 'power_source', 'toggle_switch', 'customizable_colorway'],
  sceneTags: ['electrical', 'outlet', 'socket', 'wall', 'power', 'retro_tech', 'switch', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Upper 3-prong electrical receptacle port for power plugs or status indicators',
    slot_2: 'Lower 3-prong electrical receptacle port for power plugs or power cables',
    top_stack: 'Top conduit entry port for vertical electrical pipe or cable routing'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'ivory_classic',
      options: ['ivory_classic', 'industrial_slate', 'safety_amber']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boxWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.26,
      min: 0.20,
      max: 0.34,
      step: 0.02
    },
    hasSplashCover: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.25,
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
      min: 0.7,
      max: 1.5,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Ivory Weatherproof',
      values: { colorway: 'ivory_classic', accentColor: '', boxWidth: 0.26, hasSplashCover: true, openAmount: 0.25, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Flush Outlet',
      values: { colorway: 'ivory_classic', accentColor: '', boxWidth: 0.20, hasSplashCover: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Heavy Industrial Dual Box',
      values: { colorway: 'industrial_slate', accentColor: '', boxWidth: 0.34, hasSplashCover: true, openAmount: 0.8, nightMode: false, scale: 1.35 }
    },
    night_or_state: {
      label: 'Live Night Status Outlet',
      values: { colorway: 'industrial_slate', accentColor: '#00E5FF', boxWidth: 0.28, hasSplashCover: true, openAmount: 0.6, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Workshop Safety Outlet',
      values: { colorway: 'safety_amber', accentColor: '#FF9E2C', boxWidth: 0.30, hasSplashCover: false, openAmount: 1.0, nightMode: false, scale: 1.1 }
    }
  },
  relatedAssets: [
    'heavy_duty_power_strip',
    'industrial_circuit_breaker_box',
    'coiled_extension_cord',
    'wall_mounted_thermostat'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['ivory_classic', 'industrial_slate', 'safety_amber'], 'ivory_classic');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boxWidth = clamp(options.boxWidth, 0.20, 0.34, 0.26);
  const hasSplashCover = options.hasSplashCover !== undefined ? Boolean(options.hasSplashCover) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.25);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.5, 1.0);

  setAppliedOptions({
    colorway, accentColor, boxWidth, hasSplashCover, openAmount, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    ivory_classic:    { body: '#E8E1D3', plate: '#F5EFE2', gasket: '#3A414A', brass: '#D4A24C', steel: '#B4C0CC', switchBody: '#C93B4B', led: '#3FB950', glass: '#B8D8EA' },
    industrial_slate: { body: '#525964', plate: '#7A828E', gasket: '#2B3038', brass: '#D4A24C', steel: '#B8C4D0', switchBody: '#E05A47', led: '#00E5FF', glass: '#9BC8E0' },
    safety_amber:     { body: '#D98A2B', plate: '#E8B038', gasket: '#2E333B', brass: '#E2B44F', steel: '#A8B5C2', switchBody: '#3A414A', led: '#FF9E2C', glass: '#C7DCE8' }
  };
  const pal = PALETTES[colorway] || PALETTES.ivory_classic;
  const ledHex = resolveHex(accentColor, pal.led);
  const smooth = clamp(roleProfile.smoothness, 2.25, 2.60, 2.45);

  const S = scaleVal;
  const boxW = boxWidth * S;
  const boxH = 0.28 * S;
  const boxD = 0.084 * S;
  const gasketD = 0.012 * S;
  const plateW = boxW + 0.032 * S;
  const plateH = boxH + 0.032 * S;
  const plateD = 0.022 * S;
  const plateRecess = 0.009 * S;
  const boxCenterZ = gasketD + boxD * 0.5 - 0.004 * S;
  const plateCenterZ = gasketD + boxD - 0.008 * S + plateD * 0.5;
  const plateFrontZ = plateCenterZ + plateD * 0.5;
  const wellZ = plateFrontZ - plateRecess;

  const recX = -boxW * 0.17;
  const recTopY = 0.056 * S;
  const recBotY = -0.044 * S;
  const recW = Math.min(0.084 * S, boxW * 0.38);
  const recH = 0.072 * S;
  const recD = 0.016 * S;
  const recFrontZ = wellZ + recD - 0.006 * S;

  const switchX = boxW * 0.25;
  const switchY = 0.046 * S;
  const switchBezelW = Math.min(0.062 * S, boxW * 0.28);
  const switchBezelH = 0.088 * S;
  const switchBezelD = 0.016 * S;

  const hingeY = plateH * 0.5 - 0.014 * S;
  const hingeZ = plateFrontZ + 0.010 * S;
  const coverW = plateW - 0.016 * S;
  const coverH = plateH - 0.018 * S;
  const coverD = 0.044 * S;

  const rConduit = 0.022 * S;
  const conduitH = 0.036 * S;
  const rScrew = 0.009 * S;
  const rLed = 0.010 * S;
  const rGround = 0.009 * S;
  const rHinge = 0.007 * S;

  const L = strictLayout({
    S, boxW, boxH, boxD, gasketD, plateW, plateH, plateD, plateRecess,
    boxCenterZ, plateCenterZ, plateFrontZ, wellZ,
    recX, recTopY, recBotY, recW, recH, recD, recFrontZ,
    switchX, switchY, switchBezelW, switchBezelH, switchBezelD,
    hingeY, hingeZ, coverW, coverH, coverD,
    rConduit, conduitH, rScrew, rLed, rGround, rHinge,
    hasSplashCover
  });

  const matBody = makeMat('mat_outlet_body', 'primary_surface', {
    color: pal.body, roughness: 0.46, metalness: 0.06, microTexture: true, microKind: 'panel_lines'
  });
  const matPlate = makeMat('mat_outlet_plate', 'secondary_trim', {
    color: pal.plate, roughness: 0.38, metalness: 0.08
  });
  const matGasket = makeMat('mat_outlet_gasket', 'stone_mineral', {
    color: pal.gasket, roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'rubber'
  });
  const matCavity = makeMat('mat_outlet_cavity', 'secondary_trim', {
    color: '#1E232A', roughness: 0.84, metalness: 0.04
  });
  const matBrass = makeMat('mat_outlet_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matSteel = makeMat('mat_outlet_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
  });
  const matSwitch = makeMat('mat_outlet_switch', 'cloth_accent', {
    color: pal.switchBody, roughness: 0.42, metalness: 0.04
  });
  const matLed = makeMat('mat_outlet_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.12,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.22,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matGlass = makeMat('mat_outlet_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.10, metalness: 0.14,
    transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.ivory_classic;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_outlet_body) matByName.mat_outlet_body.color.set(p.body);
    if (matByName.mat_outlet_plate) matByName.mat_outlet_plate.color.set(p.plate);
    if (matByName.mat_outlet_gasket) matByName.mat_outlet_gasket.color.set(p.gasket);
    if (matByName.mat_outlet_brass) matByName.mat_outlet_brass.color.set(p.brass);
    if (matByName.mat_outlet_steel) matByName.mat_outlet_steel.color.set(p.steel);
    if (matByName.mat_outlet_switch) matByName.mat_outlet_switch.color.set(p.switchBody);
    if (matByName.mat_outlet_glass) matByName.mat_outlet_glass.color.set(p.glass);
    if (matByName.mat_outlet_led) {
      matByName.mat_outlet_led.color.set(lHex);
      setDayEmissive(matByName.mat_outlet_led, lHex, 0.22);
      setNightEmissive(matByName.mat_outlet_led, lHex, 1.55);
    }
  });

  const gasketGeo = makeRoundedBox(L.boxW + 0.016 * S, L.boxH + 0.016 * S, L.gasketD, 0.014 * S, 2, smooth);
  const gasketMesh = markNamedPart(makeMesh('outlet_rear_gasket', gasketGeo, matGasket));
  gasketMesh.position.set(0, 0, L.gasketD * 0.5);
  animGroup.add(gasketMesh);
  gasketGeo.dispose();

  const bodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boxW, L.boxH, L.boxD, 0.018 * S, 2, smooth));
  const bodyMesh = markNamedPart(makeMesh('outlet_housing_body', bodyGeo, matBody));
  bodyMesh.position.set(0, 0, L.boxCenterZ);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  const earGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.044 * S, 0.014 * S, 0.005 * S, 1, 2.8));
  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const ear = makeMesh(`outlet_mount_ear_${sideTag}`, earGeo, matSteel);
    ear.position.set(sx * (L.boxW * 0.5 + 0.009 * S), 0, L.gasketD + 0.011 * S);
    animGroup.add(ear);
  }
  earGeo.dispose();

  const plateGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
    L.plateW, L.plateH, L.plateD, 0.018 * S, L.plateRecess, 0.006 * S, { upAxis: '+z' }
  ));
  const plateMesh = markNamedPart(makeMesh('outlet_faceplate', plateGeo, matPlate));
  plateMesh.position.set(0, 0, L.plateCenterZ);
  animGroup.add(plateMesh);
  plateGeo.dispose();

  const hw = L.recW * 0.5;
  const hh = L.recH * 0.5;
  const ch = 0.012 * S;
  const recPts = [
    [-hw + ch, hh], [hw - ch, hh], [hw, hh - ch], [hw, -hh + ch],
    [hw - ch, -hh], [-hw + ch, -hh], [-hw, -hh + ch], [-hw, hh - ch]
  ];
  const recGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(recPts, L.recD, 0.004 * S, {
    axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1
  }));
  const slotHotGeo = makeRoundedBox(0.007 * S, 0.022 * S, 0.011 * S, 0.0015 * S, 1, 2.8);
  const slotNeutralGeo = makeRoundedBox(0.007 * S, 0.026 * S, 0.011 * S, 0.0015 * S, 1, 2.8);
  const groundCollarGeo = makeLatheProfile([
    [0, 0], [L.rGround, 0], [L.rGround, 0.009 * S], [L.rGround * 0.62, 0.011 * S], [0, 0.011 * S]
  ], 10);
  const groundHoleGeo = makeRoundedBox(0.008 * S, 0.009 * S, 0.009 * S, 0.002 * S, 1, 2.8);

  for (const [rTag, ry] of [['top', L.recTopY], ['bot', L.recBotY]]) {
    const recBoss = markNamedPart(makeMesh(`receptacle_boss_${rTag}`, recGeo, matBody));
    recBoss.position.set(L.recX, ry, L.wellZ + L.recD * 0.5 - 0.006 * S);
    animGroup.add(recBoss);

    const slotNeutral = makeMesh(`receptacle_slot_n_${rTag}`, slotNeutralGeo, matCavity);
    slotNeutral.position.set(L.recX - L.recW * 0.21, ry + 0.008 * S, L.recFrontZ);
    animGroup.add(slotNeutral);

    const slotHot = makeMesh(`receptacle_slot_h_${rTag}`, slotHotGeo, matCavity);
    slotHot.position.set(L.recX + L.recW * 0.21, ry + 0.008 * S, L.recFrontZ);
    animGroup.add(slotHot);

    const groundCollar = makeMesh(`receptacle_ground_collar_${rTag}`, groundCollarGeo, matBrass);
    groundCollar.rotation.x = Math.PI * 0.5;
    groundCollar.position.set(L.recX, ry - 0.016 * S, L.recFrontZ - 0.005 * S);
    animGroup.add(groundCollar);

    const groundHole = makeMesh(`receptacle_slot_g_${rTag}`, groundHoleGeo, matCavity);
    groundHole.position.set(L.recX, ry - 0.016 * S, L.recFrontZ + 0.006 * S);
    animGroup.add(groundHole);
  }
  recGeo.dispose(); slotHotGeo.dispose(); slotNeutralGeo.dispose(); groundCollarGeo.dispose(); groundHoleGeo.dispose();

  const swBezelGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
    L.switchBezelW, L.switchBezelH, L.switchBezelD, 0.008 * S, 0.008 * S, 0.003 * S, { upAxis: '+z' }
  ));
  const swBezel = markNamedPart(makeMesh('outlet_switch_bezel', swBezelGeo, matGasket));
  swBezel.position.set(L.switchX, L.switchY, L.wellZ + L.switchBezelD * 0.5 - 0.004 * S);
  animGroup.add(swBezel);
  swBezelGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.switchX, L.switchY, L.wellZ + 0.008 * S], {
    role: 'lever_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-24, 24] },
    defaultOpenRatio: openAmount
  }));
  const leverTilt = openAmount >= 0.45 ? -0.28 : 0.28;
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_toggle_offset', { rot: [leverTilt, 0, 0] });

  const paddleW = L.switchBezelW - 0.022 * S;
  const paddleH = L.switchBezelH - 0.022 * S;
  const paddlePts = [
    [-0.006 * S, -paddleH * 0.5], [0.016 * S, -paddleH * 0.46],
    [0.010 * S, 0], [0.016 * S, paddleH * 0.46], [-0.006 * S, paddleH * 0.5]
  ];
  const paddleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(paddlePts, paddleW, 0.0025 * S, {
    axis: 'x', cornerRadius: 0.003 * S, bevelSegments: 1
  }));
  const paddleMesh = markNamedPart(makeMesh('outlet_rocker_paddle', paddleGeo, matSwitch));
  leverOffset.add(paddleMesh);
  paddleGeo.dispose();

  const barGeo = makeRoundedBox(paddleW * 0.56, 0.008 * S, 0.007 * S, 0.002 * S, 1, 2.8);
  const barMesh = makeMesh('outlet_rocker_accent', barGeo, matLed, false);
  barMesh.position.set(0, paddleH * 0.28, 0.016 * S);
  leverOffset.add(barMesh);
  barGeo.dispose();

  const btnGeo = makeRoundedBox(0.022 * S, 0.014 * S, 0.014 * S, 0.003 * S, 1, 2.6);
  const btnTest = makeMesh('outlet_btn_test', btnGeo, matGasket);
  btnTest.position.set(L.switchX - 0.014 * S, -0.024 * S, L.wellZ + 0.006 * S);
  animGroup.add(btnTest);

  const btnReset = makeMesh('outlet_btn_reset', btnGeo, matSwitch);
  btnReset.position.set(L.switchX + 0.014 * S, -0.024 * S, L.wellZ + 0.006 * S);
  animGroup.add(btnReset);
  btnGeo.dispose();

  const ledCollarGeo = makeLatheProfile([
    [0, 0], [L.rLed * 1.35, 0], [L.rLed * 1.35, 0.010 * S], [L.rLed * 0.95, 0.012 * S], [0, 0.012 * S]
  ], 12);
  const ledCollar = markNamedPart(makeMesh('outlet_led_collar', ledCollarGeo, matBrass));
  ledCollar.rotation.x = Math.PI * 0.5;
  ledCollar.position.set(L.switchX, -0.062 * S, L.wellZ - 0.002 * S);
  animGroup.add(ledCollar);
  ledCollarGeo.dispose();

  const ledLensGeo = new THREE.SphereGeometry(L.rLed * 0.86, 12, 8);
  const ledLens = markNamedPart(makeMesh('outlet_led_lens', ledLensGeo, matLed, false));
  ledLens.position.set(L.switchX, -0.062 * S, L.wellZ + 0.011 * S);
  animGroup.add(ledLens);
  ledLensGeo.dispose();

  const screwGeo = makeLatheProfile([
    [0, 0], [L.rScrew, 0], [L.rScrew, 0.006 * S], [L.rScrew * 0.65, 0.009 * S], [0, 0.009 * S]
  ], 10);
  const screwOffsetX = L.plateW * 0.5 - 0.010 * S;
  const screwOffsetY = L.plateH * 0.5 - 0.010 * S;
  for (const [sIdx, sx, sy] of [[1, 1, 1], [2, -1, 1], [3, 1, -1], [4, -1, -1]]) {
    const screw = makeMesh(`outlet_corner_screw_${sIdx}`, screwGeo, matBrass);
    screw.rotation.x = Math.PI * 0.5;
    screw.position.set(sx * screwOffsetX, sy * screwOffsetY, L.plateFrontZ - 0.002 * S);
    animGroup.add(screw);
  }
  screwGeo.dispose();

  const ratingW = L.boxW * 0.72;
  const ratingH = 0.030 * S;
  const ratingD = 0.011 * S;
  const ratingGeo = bakeConvexEdgeHighlight(makeRoundedBox(ratingW, ratingH, ratingD, 0.003 * S, 1, 2.8));
  const ratingPlate = markNamedPart(makeMesh('outlet_rating_plate', ratingGeo, matSteel));
  ratingPlate.position.set(0, -L.boxH * 0.37, L.wellZ + ratingD * 0.5 - 0.003 * S);
  animGroup.add(ratingPlate);
  ratingGeo.dispose();

  const matRatingDecal = makeCanvasDecal('mat_outlet_rating_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#262C34';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#F5EFE2';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('15A  125V AC  GFCI', w * 0.5, h * 0.52, w - 28);
  }, { width: 256, height: 64, roughness: 0.34, metalness: 0.20, transparent: false });
  mountSurfaceDecal('outlet_rating_decal', ratingPlate, matRatingDecal, [ratingW * 0.90, ratingH * 0.84], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const conduitGeo = makeLatheProfile([
    [0, 0], [L.rConduit * 1.18, 0], [L.rConduit * 1.18, 0.010 * S],
    [L.rConduit * 0.92, 0.014 * S], [L.rConduit * 0.92, L.conduitH],
    [L.rConduit * 0.62, L.conduitH], [L.rConduit * 0.62, L.conduitH - 0.006 * S], [0, L.conduitH - 0.006 * S]
  ], 14);
  const conduitMesh = markNamedPart(makeMesh('outlet_top_conduit', conduitGeo, matSteel));
  conduitMesh.position.set(0, L.boxH * 0.5 - 0.008 * S, L.boxCenterZ);
  animGroup.add(conduitMesh);
  conduitGeo.dispose();

  const hexPts = [];
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    hexPts.push([Math.cos(a) * L.rConduit * 1.38, Math.sin(a) * L.rConduit * 1.38]);
  }
  const hexNutGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hexPts, 0.012 * S, 0.002 * S, {
    axis: 'y', cornerRadius: 0.002 * S, bevelSegments: 1
  }));
  const hexNut = makeMesh('outlet_conduit_nut', hexNutGeo, matBrass);
  hexNut.position.set(0, L.boxH * 0.5 + 0.010 * S, L.boxCenterZ);
  animGroup.add(hexNut);
  hexNutGeo.dispose();

  const botPlugGeo = makeLatheProfile([
    [0, 0], [L.rConduit * 0.85, 0], [L.rConduit * 0.85, 0.012 * S], [L.rConduit * 0.65, 0.016 * S], [0, 0.016 * S]
  ], 12);
  const botPlug = makeMesh('outlet_bottom_knockout', botPlugGeo, matGasket);
  botPlug.rotation.x = Math.PI;
  botPlug.position.set(0, -L.boxH * 0.5 + 0.006 * S, L.boxCenterZ);
  animGroup.add(botPlug);
  botPlugGeo.dispose();

  const backBossGeo = makeRoundedBox(L.boxW * 0.52, L.boxH * 0.44, 0.010 * S, 0.004 * S, 1, 2.8);
  const backBoss = makeMesh('outlet_back_wiring_boss', backBossGeo, matSteel);
  backBoss.position.set(0, 0, 0.005 * S);
  animGroup.add(backBoss);
  backBossGeo.dispose();

  const groundLugGeo = makeRoundedBox(0.022 * S, 0.022 * S, 0.010 * S, 0.004 * S, 1, 2.8);
  const groundLug = makeMesh('outlet_back_ground_lug', groundLugGeo, matBrass);
  groundLug.position.set(L.boxW * 0.28, -L.boxH * 0.26, 0.005 * S);
  animGroup.add(groundLug);
  groundLugGeo.dispose();

  if (L.hasSplashCover) {
    const knuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.020 * S, 0.020 * S, 0.005 * S, 1, 2.8));
    for (const [kTag, sx] of [['l', 1], ['r', -1]]) {
      const knuckle = makeMesh(`outlet_hinge_knuckle_${kTag}`, knuckleGeo, matSteel);
      knuckle.position.set(sx * (L.coverW * 0.30), L.hingeY, L.hingeZ - 0.004 * S);
      animGroup.add(knuckle);
    }
    knuckleGeo.dispose();

    const hingePin = makeStrutBetween(
      'outlet_hinge_pin',
      [-L.coverW * 0.36, L.hingeY, L.hingeZ],
      [L.coverW * 0.36, L.hingeY, L.hingeZ],
      L.rHinge, matBrass, { embed: 0.006 * S, radialSeg: 10, parent: animGroup }
    );
    markNamedPart(hingePin);

    const coverPivot = markNamedPart(mountPivotAtLocal('cover_pivot', animGroup, [0, L.hingeY, L.hingeZ], {
      role: 'lid_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-105, 0] },
      defaultOpenRatio: openAmount
    }));
    const coverOffset = makeOffsetGroup(coverPivot, 'cover_open_offset', { rot: [-openAmount * 1.55, 0, 0] });

    const hoodGeo = makeRecessedPanel(L.coverW, L.coverH, L.coverD, 0.016 * S, L.coverD * 0.68, 0.010 * S, { upAxis: '-z' });
    const hoodMesh = markNamedPart(makeMesh('outlet_splash_cover', hoodGeo, matGlass, false));
    hoodMesh.position.set(0, -L.coverH * 0.5, L.coverD * 0.5 - 0.006 * S);
    coverOffset.add(hoodMesh);
    hoodGeo.dispose();

    const sealRimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.coverW * 0.84, 0.016 * S, 0.014 * S, 0.004 * S, 1, 2.8));
    const sealTop = makeMesh('outlet_cover_top_bar', sealRimGeo, matSteel);
    sealTop.position.set(0, -0.006 * S, 0.006 * S);
    coverOffset.add(sealTop);
    sealRimGeo.dispose();

    const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.022 * S, 0.020 * S, 0.005 * S, 1, 2.8));
    const latchMesh = markNamedPart(makeMesh('outlet_cover_latch', latchGeo, matGasket));
    latchMesh.position.set(0, -L.coverH - 0.004 * S, L.coverD * 0.58);
    coverOffset.add(latchMesh);
    latchGeo.dispose();
  }

  addSocket('slot_1', animGroup, [L.recX, L.recTopY, L.recFrontZ + 0.004 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_2', animGroup, [L.recX, L.recBotY, L.recFrontZ + 0.004 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.boxH * 0.5 + L.conduitH - 0.008 * S, L.boxCenterZ], [0, 0, 0], {
    accepts: ['pipe_port', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_outlet_body',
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
    alignMode: 'wall-back',
    rigMetrics: {}
  });
}