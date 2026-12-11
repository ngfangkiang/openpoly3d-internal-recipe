// Asset: drip_coffee_maker | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'drip_coffee_maker',
  name: 'Drip Coffee Maker',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.24,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_tabletop', 'openable_container', 'interactive_appliance', 'customizable_colorway'],
  sceneTags: ['kitchen', 'cafe', 'coffee', 'appliance', 'retro', 'prop', 'interior'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Brew basket chamber beneath hinged lid for coffee filter or grounds pod',
    slot_1: 'Heated warming plate center for glass carafe or ceramic travel mug',
    top_stack: 'Top deck of closed brew lid for warming a small espresso cup'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'retro_cream',
      options: ['retro_cream', 'matte_charcoal', 'crimson_diner']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bodyHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.36,
      min: 0.30,
      max: 0.44,
      step: 0.02
    },
    hasCarafe: {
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
      label: 'Retro Cream Brewer',
      values: { colorway: 'retro_cream', accentColor: '', bodyHeight: 0.36, hasCarafe: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Base Only',
      values: { colorway: 'matte_charcoal', accentColor: '', bodyHeight: 0.30, hasCarafe: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Diner 12-Cup',
      values: { colorway: 'crimson_diner', accentColor: '', bodyHeight: 0.44, hasCarafe: true, openAmount: 0.4, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Late-Night Brew Mode',
      values: { colorway: 'matte_charcoal', accentColor: '#00E5FF', bodyHeight: 0.38, hasCarafe: true, openAmount: 0.0, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Refill Service',
      values: { colorway: 'crimson_diner', accentColor: '#FF9E2C', bodyHeight: 0.40, hasCarafe: false, openAmount: 0.8, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'ceramic_coffee_mug',
    'retro_pop_up_toaster',
    'electric_gooseneck_kettle',
    'coffee_bean_canister'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeTaperedTube, makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['retro_cream', 'matte_charcoal', 'crimson_diner'], 'retro_cream');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bodyHeight = clamp(options.bodyHeight, 0.30, 0.44, 0.36);
  const hasCarafe = options.hasCarafe !== undefined ? Boolean(options.hasCarafe) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, bodyHeight, hasCarafe, openAmount, nightMode, scale: scaleVal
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
    retro_cream:    { body: '#F2E8D5', trimDark: '#363A40', chrome: '#C4CFD9', led: '#FF9E2C', warm: '#FF8C2B', glass: '#A7DDF5', coffee: '#2B150B' },
    matte_charcoal: { body: '#3C424C', trimDark: '#23272D', chrome: '#B8C4D0', led: '#00E5FF', warm: '#FF9E2C', glass: '#9CD4EC', coffee: '#261209' },
    crimson_diner:  { body: '#C6363D', trimDark: '#2E3136', chrome: '#CFD9E2', led: '#FFD166', warm: '#FF8C2B', glass: '#A7DDF5', coffee: '#2B150B' }
  };
  const pal = PALETTES[colorway] || PALETTES.retro_cream;
  const ledHex = resolveHex(accentColor, pal.led);
  const warmHex = resolveHex(accentColor, pal.warm);

  const S = scaleVal;
  const totalH = bodyHeight * S;
  const footH = 0.012 * S;
  const rFoot = 0.017 * S;
  const baseW = 0.236 * S;
  const baseD = 0.284 * S;
  const baseH = 0.056 * S;
  const plateH = 0.012 * S;
  const plateTopY = footH + baseH + plateH;
  const rPlate = 0.074 * S;
  const plateZ = 0.044 * S;

  const towerW = baseW * 0.88;
  const towerD = 0.094 * S;
  const towerZ = -baseD * 0.5 + towerD * 0.5 + 0.006 * S;

  const headH = 0.070 * S;
  const lidH = 0.022 * S;
  const headW = baseW * 0.92;
  const headD = baseD * 0.88;
  const headZ = -baseD * 0.5 + headD * 0.5 + 0.006 * S;
  const headBotY = totalH - lidH - headH;
  const headCenterY = headBotY + headH * 0.5;
  const towerH = Math.max(0.08 * S, headBotY - (footH + baseH) + 0.014 * S);
  const towerCenterY = footH + baseH + towerH * 0.5 - 0.007 * S;

  const lidHingeY = headBotY + headH;
  const lidHingeZ = headZ - headD * 0.5 + 0.012 * S;
  const bayH = headBotY - plateTopY;
  const carafeH = Math.max(0.102 * S, bayH - 0.020 * S);
  const rCarafeBase = 0.056 * S;
  const rCarafeBelly = 0.066 * S;
  const rCarafeNeck = 0.044 * S;
  const rNozzle = 0.018 * S;
  const rButton = 0.010 * S;
  const rLed = 0.0065 * S;
  const smoothness = clamp(roleProfile.smoothness, 2.2, 2.6, 2.35);

  const L = strictLayout({
    S, totalH, footH, rFoot, baseW, baseD, baseH, plateH, plateTopY, rPlate, plateZ,
    towerW, towerD, towerZ, towerH, towerCenterY,
    headH, lidH, headW, headD, headZ, headBotY, headCenterY,
    lidHingeY, lidHingeZ, bayH, carafeH,
    rCarafeBase, rCarafeBelly, rCarafeNeck, rNozzle, rButton, rLed, smoothness
  });

  const matBody = makeMat('mat_coffee_body', 'primary_surface', {
    color: pal.body, roughness: 0.42, metalness: 0.06,
    hdrClearcoat: 0.32, hdrClearcoatRoughness: 0.24,
    microTexture: true, microKind: 'panel_lines', normalScale: 0.16,
    weathering: roleProfile.weatheringPreset
  });
  const matTrimDark = makeMat('mat_coffee_trim_dark', 'secondary_trim', {
    color: pal.trimDark, roughness: 0.78, metalness: 0.02,
    microTexture: true, microKind: 'rubber', normalScale: 0.22
  });
  const matChrome = makeMat('mat_coffee_chrome', 'metal_hardware', {
    color: pal.chrome, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
  });
  const matHotplate = makeMat('mat_coffee_hotplate', 'metal_hardware', {
    color: '#2B2F36', roughness: 0.36, metalness: 0.46, hdrMetalness: 0.76
  });
  const matFilterPaper = makeMat('mat_coffee_filter', 'cloth_accent', {
    color: '#F3E7CE', roughness: 0.88, metalness: 0.0
  });
  const matGrounds = makeMat('mat_coffee_grounds', 'stone_mineral', {
    color: '#3D2417', roughness: 0.90, metalness: 0.0
  });
  const matCoffee = makeMat('mat_coffee_liquid', 'secondary_trim', {
    color: pal.coffee, roughness: 0.12, metalness: 0.08
  });
  const matGlass = makeMat('mat_coffee_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.09, metalness: 0.12,
    transparent: true, opacity: 0.36, side: THREE.FrontSide, depthWrite: false
  });
  const matLed = makeMat('mat_brew_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.28,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matWarmGlow = makeMat('mat_warming_glow', 'emissive_core', {
    color: warmHex, roughness: 0.20, metalness: 0.18,
    emissive: warmHex, emissiveIntensity: nightMode ? 1.15 : 0.08,
    dayEmissive: warmHex, dayEmissiveIntensity: 0.08,
    nightEmissive: warmHex, nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.retro_cream;
    const nextLed = rHex(applied.accentColor, p.led);
    const nextWarm = rHex(applied.accentColor, p.warm);
    if (matByName.mat_coffee_body) matByName.mat_coffee_body.color.set(p.body);
    if (matByName.mat_coffee_trim_dark) matByName.mat_coffee_trim_dark.color.set(p.trimDark);
    if (matByName.mat_coffee_chrome) matByName.mat_coffee_chrome.color.set(p.chrome);
    if (matByName.mat_coffee_glass) matByName.mat_coffee_glass.color.set(p.glass);
    if (matByName.mat_coffee_liquid) matByName.mat_coffee_liquid.color.set(p.coffee);
    if (matByName.mat_brew_led) {
      matByName.mat_brew_led.color.set(nextLed);
      setDayEmissive(matByName.mat_brew_led, nextLed, 0.28);
      setNightEmissive(matByName.mat_brew_led, nextLed, 1.55);
    }
    if (matByName.mat_warming_glow) {
      matByName.mat_warming_glow.color.set(nextWarm);
      setDayEmissive(matByName.mat_warming_glow, nextWarm, 0.08);
      setNightEmissive(matByName.mat_warming_glow, nextWarm, 1.15);
    }
  });

  // 1. Base Plinth & 4 Rubber Feet
  const baseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.016 * S, { segments: 2, smoothness: L.smoothness, taper: 0.97 }));
  const baseMesh = markNamedPart(makeMesh('coffee_base_plinth', baseGeo, matBody));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const footGeo = makeLatheProfile([[0, 0], [L.rFoot * 0.85, 0], [L.rFoot, L.footH * 0.45], [L.rFoot * 0.92, L.footH + 0.008 * S], [0, L.footH + 0.008 * S]], lodSeg(12, 8));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`coffee_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matTrimDark);
      foot.position.set(sx * (L.baseW * 0.5 - 0.032 * S), 0, sz * (L.baseD * 0.5 - 0.034 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  // Front recessed control bezel, LCD timer decal, buttons & LED
  const ctrlW = L.baseW * 0.72;
  const ctrlH = L.baseH * 0.64;
  const ctrlD = 0.018 * S;
  const ctrlGeo = makeRecessedPanel(ctrlW, ctrlH, ctrlD, 0.006 * S, 0.008 * S, 0.003 * S, { face: '+z' });
  const ctrlPanel = markNamedPart(makeMesh('coffee_control_bezel', ctrlGeo, matTrimDark));
  ctrlPanel.position.set(0, L.footH + L.baseH * 0.50, L.baseD * 0.5 - 0.001 * S);
  animGroup.add(ctrlPanel);
  ctrlGeo.dispose();

  const matLcdDecal = makeCanvasDecal('mat_coffee_lcd_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#111920';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2A3D4C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#4CE0F5';
    ctx2d.font = 'bold 64px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('07:30', w * 0.5, h * 0.44, w - 36);
    ctx2d.fillStyle = '#FFB347';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('BREW · WARM', w * 0.5, h * 0.80, w - 36);
  }, {
    width: 320, height: 140, transparent: false, roughness: 0.16, metalness: 0.08,
    dayEmissive: '#226677', dayEmissiveIntensity: 0.30,
    nightEmissive: '#4CE0F5', nightEmissiveIntensity: 1.05
  });
  mountSurfaceDecal('coffee_lcd_screen', ctrlPanel, matLcdDecal, [ctrlW * 0.44, ctrlH * 0.66], {
    face: '+z', insideRecess: true, recessDepth: 0.008 * S, surfaceOffset: 0.002 * S, parent: animGroup
  });

  const btnGeo = makeLatheProfile([[0, 0], [L.rButton, 0], [L.rButton, 0.009 * S], [L.rButton * 0.82, 0.012 * S], [0, 0.012 * S]], lodSeg(12, 8));
  btnGeo.rotateX(Math.PI * 0.5);
  for (const [bName, bx] of [['coffee_btn_brew', -ctrlW * 0.34], ['coffee_btn_timer', ctrlW * 0.34]]) {
    const btn = makeMesh(bName, btnGeo, matChrome);
    btn.position.set(bx, L.footH + L.baseH * 0.50, L.baseD * 0.5 + 0.002 * S);
    animGroup.add(btn);
  }
  btnGeo.dispose();

  const ledGeo = new THREE.SphereGeometry(L.rLed, lodSeg(10, 8), lodSeg(8, 6));
  const ledMesh = markNamedPart(makeMesh('coffee_brew_led', ledGeo, matLed, false));
  ledMesh.position.set(-ctrlW * 0.34, L.footH + L.baseH * 0.74, L.baseD * 0.5 + 0.007 * S);
  animGroup.add(ledMesh);
  ledGeo.dispose();

  // 2. Warming Plate Assembly
  const plateGeo = makeLatheProfile([
    [0, -0.004 * S], [L.rPlate, -0.004 * S], [L.rPlate, L.plateH * 0.72],
    [L.rPlate * 0.92, L.plateH], [0, L.plateH]
  ], lodSeg(24, 14));
  const plateMesh = markNamedPart(makeMesh('warming_plate_disc', plateGeo, matHotplate));
  plateMesh.position.set(0, L.footH + L.baseH, L.plateZ);
  animGroup.add(plateMesh);
  plateGeo.dispose();

  const plateRimGeo = new THREE.TorusGeometry(L.rPlate + 0.003 * S, 0.0045 * S, 8, lodSeg(24, 14));
  plateRimGeo.rotateX(Math.PI * 0.5);
  const plateRim = makeMesh('warming_plate_rim', plateRimGeo, matChrome);
  plateRim.position.set(0, L.footH + L.baseH + L.plateH * 0.55, L.plateZ);
  animGroup.add(plateRim);
  plateRimGeo.dispose();

  const glowRingGeo = new THREE.TorusGeometry(L.rPlate * 0.84, 0.0025 * S, 6, lodSeg(24, 14));
  glowRingGeo.rotateX(Math.PI * 0.5);
  const glowRing = makeMesh('warming_plate_glow_ring', glowRingGeo, matWarmGlow, false);
  glowRing.position.set(0, L.plateTopY + 0.001 * S, L.plateZ);
  animGroup.add(glowRing);
  glowRingGeo.dispose();

  // 3. Rear Water Reservoir Tower + Side Water Gauge + Rear Vents & Cord
  const towerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.towerW, L.towerH, L.towerD, 0.016 * S, { segments: 2, smoothness: L.smoothness, taper: 0.96 }));
  const towerMesh = markNamedPart(makeMesh('coffee_water_tower', towerGeo, matBody));
  towerMesh.position.set(0, L.towerCenterY, L.towerZ);
  animGroup.add(towerMesh);
  towerGeo.dispose();

  // Left-side (+X) water level sight gauge (hero asymmetry)
  const gaugeH = L.towerH * 0.68;
  const gaugeFrameGeo = makeRecessedPanel(0.014 * S, gaugeH, 0.032 * S, 0.005 * S, 0.008 * S, 0.003 * S, { face: '+x' });
  const gaugeFrame = markNamedPart(makeMesh('water_gauge_frame', gaugeFrameGeo, matChrome));
  gaugeFrame.position.set(L.towerW * 0.5 - 0.002 * S, L.towerCenterY, L.towerZ + 0.006 * S);
  animGroup.add(gaugeFrame);
  gaugeFrameGeo.dispose();

  const matGaugeDecal = makeCanvasDecal('mat_water_gauge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#E6F4FA';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#7EC8E8';
    ctx2d.fillRect(10, h * 0.34, w - 20, h * 0.62);
    ctx2d.strokeStyle = '#2C3A47';
    ctx2d.fillStyle = '#2C3A47';
    ctx2d.lineWidth = 4;
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'right';
    const marks = [['12', 0.16], ['10', 0.30], ['8', 0.44], ['6', 0.58], ['4', 0.72], ['2', 0.86]];
    for (const [label, frac] of marks) {
      const yy = h * frac;
      ctx2d.beginPath();
      ctx2d.moveTo(12, yy);
      ctx2d.lineTo(w * 0.48, yy);
      ctx2d.stroke();
      ctx2d.fillText(label, w - 12, yy + 8, w * 0.42);
    }
  }, { width: 128, height: 256, transparent: false, roughness: 0.14, metalness: 0.06 });
  mountSurfaceDecal('water_gauge_scale', gaugeFrame, matGaugeDecal, [0.020 * S, gaugeH - 0.012 * S], {
    face: '+x', insideRecess: true, recessDepth: 0.008 * S, surfaceOffset: 0.002 * S, parent: animGroup
  });

  // Right-side (-X) brushed chrome accent strip
  const sideTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.010 * S, L.towerH * 0.58, 0.022 * S, 0.003 * S, 1, 2.6));
  const sideTrim = makeMesh('tower_side_trim_r', sideTrimGeo, matChrome);
  sideTrim.position.set(-L.towerW * 0.5 - 0.002 * S, L.towerCenterY, L.towerZ + 0.006 * S);
  animGroup.add(sideTrim);
  sideTrimGeo.dispose();

  // Rear cooling vent louvers & power cord grommet (back_34 detail)
  const louverGeo = makeRoundedBox(L.towerW * 0.54, 0.007 * S, 0.010 * S, 0.002 * S, 1, 2.4);
  for (let i = 0; i < 4; i++) {
    const lv = makeMesh(`rear_vent_louver_${i + 1}`, louverGeo, matTrimDark);
    lv.position.set(0, L.footH + L.baseH + 0.038 * S + i * 0.016 * S, -L.baseD * 0.5 + 0.003 * S);
    animGroup.add(lv);
  }
  louverGeo.dispose();

  const grommetGeo = makeLatheProfile([[0, 0], [0.012 * S, 0], [0.010 * S, 0.014 * S], [0.006 * S, 0.020 * S], [0, 0.020 * S]], lodSeg(10, 8));
  grommetGeo.rotateX(-Math.PI * 0.5);
  const grommet = makeMesh('rear_power_grommet', grommetGeo, matTrimDark);
  grommet.position.set(-L.towerW * 0.24, L.footH + L.baseH * 0.45, -L.baseD * 0.5 + 0.002 * S);
  animGroup.add(grommet);
  grommetGeo.dispose();

  const cordGeo = makeTaperedTube([
    [-L.towerW * 0.24, L.footH + L.baseH * 0.45, -L.baseD * 0.5 - 0.010 * S],
    [-L.towerW * 0.28, L.footH + L.baseH * 0.30, -L.baseD * 0.5 - 0.028 * S],
    [-L.towerW * 0.14, L.footH + 0.010 * S, -L.baseD * 0.5 - 0.036 * S],
    [0.015 * S, L.footH + 0.008 * S, -L.baseD * 0.5 - 0.026 * S]
  ], 0.0042 * S, lodSeg(16, 10), 8);
  const cordMesh = makeMesh('rear_power_cord', cordGeo, matTrimDark);
  animGroup.add(cordMesh);
  cordGeo.dispose();

  // 4. Cantilevered Brew Head with True Hollow Filter Cavity
  const headGeo = makeRecessedPanel(L.headW, L.headH, L.headD, 0.022 * S, L.headH * 0.68, 0.012 * S, { upAxis: '+y' });
  const headMesh = markNamedPart(makeMesh('brew_head_housing', headGeo, matBody));
  headMesh.position.set(0, L.headCenterY, L.headZ);
  animGroup.add(headMesh);
  headGeo.dispose();

  // Front chrome trim collar + retro brand decal
  const headTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headW + 0.006 * S, 0.014 * S, L.headD + 0.006 * S, 0.004 * S, 1, 2.5));
  const headTrim = makeMesh('brew_head_chrome_band', headTrimGeo, matChrome);
  headTrim.position.set(0, L.headBotY + 0.012 * S, L.headZ);
  animGroup.add(headTrim);
  headTrimGeo.dispose();

  const matBrandDecal = makeCanvasDecal('mat_coffee_brand_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B3038';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 40px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('AROMA 88', w * 0.5, h * 0.52, w - 36);
  }, { width: 256, height: 96, transparent: false, roughness: 0.28, metalness: 0.30 });
  mountSurfaceDecal('brew_head_brand_badge', headMesh, matBrandDecal, [L.headW * 0.44, L.headH * 0.34], {
    face: '+z', offsetUV: [0, 0.008 * S], surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // Interior brew basket, paper filter & roasted grounds (visible when lid opens)
  const basketRimGeo = new THREE.TorusGeometry(0.056 * S, 0.006 * S, 8, lodSeg(20, 12));
  basketRimGeo.rotateX(Math.PI * 0.5);
  const basketRim = markNamedPart(makeMesh('filter_basket_rim', basketRimGeo, matTrimDark));
  basketRim.position.set(0, L.lidHingeY - 0.012 * S, L.plateZ);
  animGroup.add(basketRim);
  basketRimGeo.dispose();

  const filterGeo = makeLatheProfile([
    [0, 0], [0.034 * S, 0.002 * S], [0.052 * S, 0.032 * S], [0.048 * S, 0.032 * S], [0.030 * S, 0.006 * S], [0, 0.006 * S]
  ], lodSeg(18, 12));
  const filterMesh = makeMesh('coffee_filter_cone', filterGeo, matFilterPaper);
  filterMesh.position.set(0, L.lidHingeY - 0.044 * S, L.plateZ);
  animGroup.add(filterMesh);
  filterGeo.dispose();

  const groundsGeo = makeSmoothBlob(0.036 * S, {
    wSeg: 10, hSeg: 8, amp: 0.09, freq: 3.4, scaleX: 1.0, scaleY: 0.36, scaleZ: 1.0, seed: 19
  });
  const groundsMesh = makeMesh('coffee_grounds_mound', groundsGeo, matGrounds);
  groundsMesh.position.set(0, L.lidHingeY - 0.028 * S, L.plateZ);
  animGroup.add(groundsMesh);
  groundsGeo.dispose();

  // Under-head drip nozzle
  const nozzleGeo = makeLatheProfile([
    [0, -0.012 * S], [L.rNozzle * 0.38, -0.012 * S], [L.rNozzle * 0.65, -0.004 * S],
    [L.rNozzle, 0.006 * S], [0, 0.006 * S]
  ], lodSeg(14, 10));
  const nozzleMesh = markNamedPart(makeMesh('brew_drip_nozzle', nozzleGeo, matChrome));
  nozzleMesh.position.set(0, L.headBotY, L.plateZ);
  animGroup.add(nozzleMesh);
  nozzleGeo.dispose();

  // 5. Hinged Top Reservoir & Filter Lid (Zeroed Rest Pose)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.42, 0, 0] });

  const lidCenterZ = L.headZ - L.lidHingeZ;
  const lidGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headW * 0.98, L.lidH, L.headD * 0.98, 0.009 * S, { segments: 2, smoothness: L.smoothness, taper: 0.93 }));
  const lidMesh = markNamedPart(makeMesh('brew_top_lid', lidGeo, matBody));
  lidMesh.position.set(0, L.lidH * 0.5, lidCenterZ);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const liftTabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.008 * S, 0.018 * S, 0.003 * S, 1, 2.6));
  const liftTab = makeMesh('lid_lift_tab', liftTabGeo, matChrome);
  liftTab.position.set(0, L.lidH * 0.45, lidCenterZ + L.headD * 0.49 + 0.004 * S);
  lidOffset.add(liftTab);
  liftTabGeo.dispose();

  const hingeKnuckleGeo = makeRoundedBox(0.022 * S, 0.014 * S, 0.016 * S, 0.004 * S, 1, 2.5);
  for (const sx of [-1, 1]) {
    const knuckle = makeMesh(`lid_hinge_knuckle_${sx > 0 ? 'l' : 'r'}`, hingeKnuckleGeo, matChrome);
    knuckle.position.set(sx * L.headW * 0.30, 0.004 * S, -0.004 * S);
    lidOffset.add(knuckle);
  }
  hingeKnuckleGeo.dispose();

  // Top-down steam vent slots
  const ventGeo = makeRoundedBox(0.052 * S, 0.005 * S, 0.008 * S, 0.002 * S, 1, 2.2);
  for (let i = 0; i < 3; i++) {
    const vent = makeMesh(`lid_steam_vent_${i + 1}`, ventGeo, matTrimDark);
    vent.position.set(0, L.lidH + 0.001 * S, lidCenterZ - 0.026 * S + i * 0.018 * S);
    lidOffset.add(vent);
  }
  ventGeo.dispose();

  // 6. Removable Glass Carafe Assembly (Structure Knob)
  if (hasCarafe) {
    const carafeGeo = makeLatheProfile([
      [0, 0],
      [L.rCarafeBase, 0],
      [L.rCarafeBelly, L.carafeH * 0.32],
      [L.rCarafeBelly * 0.96, L.carafeH * 0.58],
      [L.rCarafeNeck, L.carafeH * 0.84],
      [L.rCarafeNeck * 1.06, L.carafeH * 0.94],
      [L.rCarafeNeck * 0.92, L.carafeH * 0.94],
      [0, L.carafeH * 0.94]
    ], lodSeg(24, 14));
    const carafeGlass = markNamedPart(makeMesh('carafe_glass_pot', carafeGeo, matGlass));
    carafeGlass.position.set(0, L.plateTopY, L.plateZ);
    animGroup.add(carafeGlass);
    carafeGeo.dispose();

    const coffeeFillH = L.carafeH * 0.56;
    const coffeeGeo = makeLatheProfile([
      [0, 0.005 * S],
      [L.rCarafeBase - 0.006 * S, 0.005 * S],
      [L.rCarafeBelly - 0.006 * S, L.carafeH * 0.32],
      [L.rCarafeBelly * 0.95 - 0.006 * S, coffeeFillH],
      [0, coffeeFillH]
    ], lodSeg(20, 12));
    const coffeeLiquid = markNamedPart(makeMesh('carafe_coffee_liquid', coffeeGeo, matCoffee));
    coffeeLiquid.position.set(0, L.plateTopY, L.plateZ);
    animGroup.add(coffeeLiquid);
    coffeeGeo.dispose();

    const collarGeo = new THREE.TorusGeometry(L.rCarafeNeck + 0.002 * S, 0.0055 * S, 8, lodSeg(20, 12));
    collarGeo.rotateX(Math.PI * 0.5);
    const collarMesh = makeMesh('carafe_neck_collar', collarGeo, matChrome);
    collarMesh.position.set(0, L.plateTopY + L.carafeH * 0.84, L.plateZ);
    animGroup.add(collarMesh);
    collarGeo.dispose();

    const carafeLidGeo = makeLatheProfile([
      [0, 0], [L.rCarafeNeck * 1.08, 0], [L.rCarafeNeck * 1.06, 0.014 * S],
      [L.rCarafeNeck * 0.86, 0.020 * S], [0, 0.020 * S]
    ], lodSeg(20, 12));
    const carafeLid = markNamedPart(makeMesh('carafe_top_lid', carafeLidGeo, matTrimDark));
    carafeLid.position.set(0, L.plateTopY + L.carafeH * 0.90, L.plateZ);
    animGroup.add(carafeLid);
    carafeLidGeo.dispose();

    const handleGeo = makeTaperedTube([
      [0, L.plateTopY + L.carafeH * 0.84, L.plateZ + L.rCarafeNeck - 0.004 * S],
      [0, L.plateTopY + L.carafeH * 0.82, L.plateZ + L.rCarafeBelly + 0.036 * S],
      [0, L.plateTopY + L.carafeH * 0.50, L.plateZ + L.rCarafeBelly + 0.042 * S],
      [0, L.plateTopY + L.carafeH * 0.22, L.plateZ + L.rCarafeBelly + 0.026 * S],
      [0, L.plateTopY + L.carafeH * 0.20, L.plateZ + L.rCarafeBase - 0.004 * S]
    ], 0.0085 * S, lodSeg(18, 12), 8, { profile: 'strap', aspect: 1.45 });
    const handleMesh = markNamedPart(makeMesh('carafe_handle', handleGeo, matTrimDark));
    animGroup.add(handleMesh);
    handleGeo.dispose();

    const dripGeo = new THREE.SphereGeometry(0.0045 * S, 8, 6);
    const dripMesh = makeMesh('coffee_drip_drop', dripGeo, matCoffee, false);
    dripMesh.position.set(0, L.headBotY - 0.015 * S, L.plateZ);
    dripMesh.userData.allowFloat = true;
    animGroup.add(dripMesh);
    dripGeo.dispose();
  }

  // 7. Standard Sockets & Collider
  addSocket('interior_socket', animGroup, [0, L.lidHingeY - 0.022 * S, L.plateZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, L.plateTopY, L.plateZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH, lidCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_coffee_maker_body',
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