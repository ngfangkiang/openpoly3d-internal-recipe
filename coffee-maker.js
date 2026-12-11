// Asset: coffee_maker | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Sculpted retro-modern countertop espresso coffee maker with hinged water reservoir lid,
// pressure gauge dial, side steam wand, recessed drip tray, and toggleable glass carafe.

export const meta = {
  id: 'coffee_maker',
  name: 'Retro Espresso Coffee Maker',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.35,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_tabletop', 'openable_container', 'brew_appliance', 'customizable_colorway'],
  sceneTags: ['kitchen', 'cafe', 'coffee', 'espresso', 'appliance', 'retro', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the stainless drip tray bay for placing mugs or carafes',
    top_stack: 'Top cup-warmer deck on the hinged lid for stacking espresso cups'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cream_brass',
      options: ['cream_brass', 'crimson_chrome', 'mint_retro', 'obsidian_copper']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bodyWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.36,
      min: 0.28,
      max: 0.48,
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
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Cream & Brass Espresso',
      values: { colorway: 'cream_brass', accentColor: '', bodyWidth: 0.36, hasCarafe: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Mint Single-Cup',
      values: { colorway: 'mint_retro', accentColor: '', bodyWidth: 0.28, hasCarafe: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Crimson Barista',
      values: { colorway: 'crimson_chrome', accentColor: '', bodyWidth: 0.48, hasCarafe: true, openAmount: 0.5, nightMode: false, scale: 1.3 }
    },
    night_or_state: {
      label: 'Late-Night Obsidian Brew',
      values: { colorway: 'obsidian_copper', accentColor: '#FF9E2C', bodyWidth: 0.38, hasCarafe: true, openAmount: 0.4, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Mug-Ready Crimson',
      values: { colorway: 'crimson_chrome', accentColor: '#00E5FF', bodyWidth: 0.44, hasCarafe: false, openAmount: 0.3, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'ceramic_espresso_cup',
    'retro_coffee_grinder',
    'milk_frothing_pitcher',
    'cafe_pastry_display'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeTaperedTube, makeBeveledExtrude, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cream_brass', 'crimson_chrome', 'mint_retro', 'obsidian_copper'], 'cream_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bodyWidth = clamp(options.bodyWidth, 0.28, 0.48, 0.36);
  const hasCarafe = options.hasCarafe !== undefined ? Boolean(options.hasCarafe) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, bodyWidth, hasCarafe, openAmount, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    cream_brass:     { body: '#F4EAD5', steel: '#C2CCD6', accent: '#D4A24C', rubber: '#333840', led: '#FF9E2C' },
    crimson_chrome:  { body: '#B8323C', steel: '#CFD8E2', accent: '#E0C070', rubber: '#2B3038', led: '#FF5A36' },
    mint_retro:      { body: '#8AC9B8', steel: '#C8D2DC', accent: '#D4A24C', rubber: '#3A3E44', led: '#00E5FF' },
    obsidian_copper: { body: '#2E333C', steel: '#8E99A6', accent: '#C87846', rubber: '#1F2329', led: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.cream_brass;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const bodyW = bodyWidth * S;
  const bodyD = 0.34 * S;
  const footH = 0.018 * S;
  const baseH = 0.058 * S;
  const baseTopY = footH + baseH;
  const towerH = 0.34 * S;
  const towerD = 0.155 * S;
  const towerZ = -bodyD * 0.5 + towerD * 0.5;
  const headH = 0.112 * S;
  const headD = bodyD - towerD + 0.022 * S;
  const headZ = bodyD * 0.5 - headD * 0.5;
  const lidHingeY = baseTopY + towerH;
  const lidHingeZ = -bodyD * 0.5 + 0.008 * S;
  const headBotY = lidHingeY - headH;
  const bayFloorY = baseTopY + 0.008 * S;
  const bayCenterZ = (-bodyD * 0.5 + towerD + bodyD * 0.5) * 0.5;
  const lidH = 0.032 * S;
  const lidD = bodyD - 0.016 * S;
  const rFoot = 0.026 * S;
  const rGauge = Math.min(bodyW * 0.115, 0.036 * S);
  const rDial = Math.min(bodyW * 0.068, 0.022 * S);
  const rCarafe = Math.min(bodyW * 0.22, 0.068 * S);

  const L = strictLayout({
    S, bodyW, bodyD, footH, baseH, baseTopY, towerH, towerD, towerZ,
    headH, headD, headZ, lidHingeY, lidHingeZ, headBotY, bayFloorY, bayCenterZ,
    lidH, lidD, rFoot, rGauge, rDial, rCarafe, hasCarafe
  });

  const smoothVal = roleProfile.smoothness || 2.35;
  const matBody = makeMat('mat_coffee_body', 'primary_surface', {
    color: pal.body, roughness: 0.42, metalness: 0.06,
    hdrClearcoat: 0.65, hdrClearcoatRoughness: 0.18
  });
  const matSteel = makeMat('mat_coffee_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matAccent = makeMat('mat_coffee_accent', 'metal_hardware', {
    color: pal.accent, roughness: 0.26, metalness: 0.55, hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_coffee_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.84, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matGlass = makeMat('mat_coffee_glass', 'glass_clear', {
    color: '#CBEAF8', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
  });
  const matCoffee = makeMat('mat_coffee_liquid', 'primary_surface', {
    color: '#2B160C', roughness: 0.12, metalness: 0.04
  });
  const matWater = makeMat('mat_coffee_water', 'primary_surface', {
    color: '#6BB8D9', roughness: 0.14, metalness: 0.06
  });
  const matLed = makeMat('mat_coffee_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.22,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cream_brass;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_coffee_body) matByName.mat_coffee_body.color.set(p.body);
    if (matByName.mat_coffee_steel) matByName.mat_coffee_steel.color.set(p.steel);
    if (matByName.mat_coffee_accent) matByName.mat_coffee_accent.color.set(p.accent);
    if (matByName.mat_coffee_rubber) matByName.mat_coffee_rubber.color.set(p.rubber);
    if (matByName.mat_coffee_led) {
      matByName.mat_coffee_led.color.set(lHex);
      setDayEmissive(matByName.mat_coffee_led, lHex, 0.22);
      setNightEmissive(matByName.mat_coffee_led, lHex, 1.45);
    }
  });

  // 1. Primary Base Plinth & 4 Watertight Rubber Feet
  const footGeo = makeLatheProfile([
    [0, 0], [L.rFoot * 0.92, 0], [L.rFoot, L.footH * 0.35],
    [L.rFoot * 0.86, L.footH + 0.008 * S], [0, L.footH + 0.008 * S]
  ], 14);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`coffee_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.bodyW * 0.5 - 0.042 * S), 0, sz * (L.bodyD * 0.5 - 0.042 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const baseGeo = makeRoundedBox(L.bodyW, L.baseH, L.bodyD, 0.016 * S, 2, smoothVal, 0.98);
  const baseMesh = markNamedPart(makeMesh('coffee_base_plinth', baseGeo, matBody));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  // Recessed Stainless Drip Tray & Slotted Grate Bars
  const trayW = L.bodyW - 0.044 * S;
  const trayD = L.bodyD - L.towerD - 0.024 * S;
  const trayGeo = makeRecessedPanel(trayW, 0.022 * S, trayD, 0.014 * S, 0.014 * S, 0.004 * S, { upAxis: '+y' });
  const trayMesh = markNamedPart(makeMesh('coffee_drip_tray', trayGeo, matSteel));
  trayMesh.position.set(0, L.baseTopY - 0.002 * S, L.bayCenterZ);
  animGroup.add(trayMesh);
  trayGeo.dispose();

  const grateCount = 6;
  const grateBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(trayW - 0.032 * S, 0.005 * S, 0.008 * S, 0.002 * S, 1, 2.8));
  for (let i = 0; i < grateCount; i++) {
    const t = (i + 0.5) / grateCount - 0.5;
    const bar = makeMesh(`coffee_grate_bar_${i + 1}`, grateBarGeo, matSteel);
    bar.position.set(0, L.bayFloorY - 0.0025 * S, L.bayCenterZ + t * (trayD - 0.036 * S));
    animGroup.add(bar);
  }
  grateBarGeo.dispose();

  // 2. Rear Boiler Tower (Hollow Water Reservoir at Top) & Overhanging Brew Head
  const towerGeo = makeRecessedPanel(L.bodyW * 0.98, L.towerH + 0.012 * S, L.towerD, 0.022 * S, L.towerH * 0.34, 0.014 * S, { upAxis: '+y' });
  const towerMesh = markNamedPart(makeMesh('coffee_boiler_tower', towerGeo, matBody));
  towerMesh.position.set(0, L.baseTopY + L.towerH * 0.5 - 0.006 * S, L.towerZ);
  animGroup.add(towerMesh);
  towerGeo.dispose();

  const waterGeo = makeRoundedBox(L.bodyW * 0.98 - 0.048 * S, 0.018 * S, L.towerD - 0.048 * S, 0.005 * S, 1, 2.5);
  const waterMesh = makeMesh('coffee_reservoir_water', waterGeo, matWater);
  waterMesh.position.set(0, L.lidHingeY - L.towerH * 0.20, L.towerZ);
  animGroup.add(waterMesh);
  waterGeo.dispose();

  // Stainless Backsplash Panel inside Brew Bay
  const splashW = L.bodyW * 0.84;
  const splashH = L.towerH - L.headH - 0.012 * S;
  const splashGeo = bakeConvexEdgeHighlight(makeRoundedBox(splashW, splashH, 0.012 * S, 0.004 * S, 1, 2.8));
  const splashMesh = makeMesh('coffee_bay_backsplash', splashGeo, matSteel);
  splashMesh.position.set(0, L.baseTopY + splashH * 0.5 + 0.004 * S, -L.bodyD * 0.5 + L.towerD + 0.003 * S);
  animGroup.add(splashMesh);
  splashGeo.dispose();

  // Overhanging Brew Head Housing
  const headGeo = makeRoundedBox(L.bodyW, L.headH, L.headD, 0.016 * S, 2, smoothVal, 0.99);
  const headMesh = markNamedPart(makeMesh('coffee_brew_head', headGeo, matBody));
  headMesh.position.set(0, L.lidHingeY - L.headH * 0.5, L.headZ);
  animGroup.add(headMesh);
  headGeo.dispose();

  // Front Brushed Metal Control Faceplate
  const plateW = L.bodyW - 0.036 * S;
  const plateH = L.headH - 0.024 * S;
  const facePlateGeo = makeRecessedPanel(plateW, plateH, 0.014 * S, 0.010 * S, 0.005 * S, 0.004 * S, { upAxis: '+z' });
  const facePlate = markNamedPart(makeMesh('coffee_control_panel', facePlateGeo, matSteel));
  facePlate.position.set(0, L.lidHingeY - L.headH * 0.5, L.bodyD * 0.5 + 0.004 * S);
  animGroup.add(facePlate);
  facePlateGeo.dispose();

  // Circular Pressure Gauge Bezel & 256px Circular Dial Decal
  const gaugeZ = L.bodyD * 0.5 + 0.010 * S;
  const gaugeY = L.lidHingeY - L.headH * 0.5;
  const gaugeBezelGeo = makeLatheProfile([
    [0, 0], [L.rGauge * 1.12, 0], [L.rGauge * 1.15, 0.007 * S],
    [L.rGauge * 1.02, 0.012 * S], [L.rGauge * 0.90, 0.012 * S],
    [L.rGauge * 0.88, 0.004 * S], [0, 0.004 * S]
  ], 20);
  const gaugeBezel = markNamedPart(makeMesh('coffee_pressure_gauge_bezel', gaugeBezelGeo, matAccent));
  gaugeBezel.rotation.x = Math.PI * 0.5;
  gaugeBezel.position.set(0, gaugeY, gaugeZ - 0.002 * S);
  animGroup.add(gaugeBezel);
  gaugeBezelGeo.dispose();

  const dialPts = [];
  for (let i = 0; i < 20; i++) {
    const a = (i / 20) * Math.PI * 2;
    dialPts.push([Math.cos(a) * L.rGauge * 0.88, Math.sin(a) * L.rGauge * 0.88]);
  }
  const dialBackGeo = makeBeveledExtrude(dialPts, 0.006 * S, 0.001 * S, { axis: 'z', bevelSegments: 1 });
  const dialBack = makeMesh('coffee_pressure_gauge_backing', dialBackGeo, matSteel);
  dialBack.position.set(0, gaugeY, gaugeZ + 0.003 * S);
  animGroup.add(dialBack);
  dialBackGeo.dispose();

  const matGaugeDecal = makeCanvasDecal('mat_coffee_gauge_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.46;
    ctx2d.fillStyle = '#FAF3E0';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#3B342B';
    ctx2d.lineWidth = 6;
    ctx2d.stroke();
    // Green optimal espresso pressure zone (8-10 bar)
    ctx2d.strokeStyle = '#3B8C5A';
    ctx2d.lineWidth = 14;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.78, -Math.PI * 0.65, -Math.PI * 0.25);
    ctx2d.stroke();
    // Red over-pressure zone
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 14;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.78, -Math.PI * 0.25, Math.PI * 0.05);
    ctx2d.stroke();
    // Tick marks
    ctx2d.strokeStyle = '#2B2620';
    ctx2d.lineWidth = 4;
    for (let i = 0; i <= 10; i++) {
      const ang = -Math.PI * 1.15 + (i / 10) * Math.PI * 1.3;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(ang) * r * 0.64, cy + Math.sin(ang) * r * 0.64);
      ctx2d.lineTo(cx + Math.cos(ang) * r * 0.86, cy + Math.sin(ang) * r * 0.86);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#2B2620';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('BAR', cx, cy + r * 0.48, w * 0.55);
    // Needle
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 7;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx + Math.cos(-Math.PI * 0.42) * r * 0.68, cy + Math.sin(-Math.PI * 0.42) * r * 0.68);
    ctx2d.stroke();
    ctx2d.fillStyle = '#2B2620';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 12, 0, Math.PI * 2);
    ctx2d.fill();
  }, {
    size: 256, clipCircle: true, roughness: 0.22, metalness: 0.05,
    dayEmissive: '#FFF4DC', dayEmissiveIntensity: 0.05,
    nightEmissive: '#FFE4B5', nightEmissiveIntensity: 0.65
  });
  mountSurfaceDecal('coffee_pressure_gauge_face', dialBack, matGaugeDecal, [L.rGauge * 1.62, L.rGauge * 1.62], {
    face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // Left & Right Control Knobs + Brew Status Jewel LED
  const knobGeo = makeLatheProfile([
    [0, 0], [L.rDial, 0], [L.rDial, 0.012 * S],
    [L.rDial * 0.86, 0.018 * S], [0, 0.018 * S]
  ], 14);
  const knobX = plateW * 0.34;
  for (const [kTag, sx] of [['l', 1], ['r', -1]]) {
    const knob = makeMesh(`coffee_control_dial_${kTag}`, knobGeo, matRubber);
    knob.rotation.x = Math.PI * 0.5;
    knob.position.set(sx * knobX, gaugeY - 0.004 * S, gaugeZ - 0.001 * S);
    animGroup.add(knob);

    const cap = makeMesh(`coffee_dial_cap_${kTag}`, new THREE.CylinderGeometry(L.rDial * 0.52, L.rDial * 0.52, 0.004 * S, 12), matAccent);
    cap.rotation.x = Math.PI * 0.5;
    cap.position.set(sx * knobX, gaugeY - 0.004 * S, gaugeZ + 0.018 * S);
    animGroup.add(cap);
  }
  knobGeo.dispose();

  const ledGeo = new THREE.SphereGeometry(0.009 * S, 10, 8);
  const ledMesh = markNamedPart(makeMesh('coffee_status_led', ledGeo, matLed, false));
  ledMesh.position.set(-knobX, gaugeY + 0.026 * S, gaugeZ + 0.003 * S);
  animGroup.add(ledMesh);

  const bayLightGeo = makeRoundedBox(L.bodyW * 0.36, 0.007 * S, 0.014 * S, 0.002 * S, 1, 2.4);
  const bayLight = makeMesh('coffee_bay_glow_bar', bayLightGeo, matLed, false);
  bayLight.position.set(0, L.headBotY - 0.002 * S, -L.bodyD * 0.5 + L.towerD + 0.022 * S);
  animGroup.add(bayLight);
  ledGeo.dispose();
  bayLightGeo.dispose();

  // Brand Emblem Decal on Front Base Plinth
  const matBrandDecal = makeCanvasDecal('mat_coffee_brand_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B2620';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F7E7C4';
    ctx2d.font = 'bold 34px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CREMA 1968', w * 0.5, h * 0.52, w - 32);
  }, { width: 256, height: 64, roughness: 0.28, metalness: 0.35 });
  mountSurfaceDecal('coffee_brand_badge', baseMesh, matBrandDecal, [0.135 * S, 0.032 * S], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // 3. Group Head Dispersion Collar, Portafilter Basket & Angled Handle (Hero Asymmetry)
  const groupCollarGeo = makeLatheProfile([
    [0, 0], [0.044 * S, 0], [0.046 * S, 0.016 * S],
    [0.052 * S, 0.026 * S], [0.052 * S, 0.038 * S], [0, 0.038 * S]
  ], 18);
  const groupCollar = markNamedPart(makeMesh('coffee_group_head', groupCollarGeo, matSteel));
  groupCollar.position.set(0, L.headBotY - 0.026 * S, L.bayCenterZ);
  animGroup.add(groupCollar);
  groupCollarGeo.dispose();

  const pfBasketGeo = makeLatheProfile([
    [0, 0], [0.026 * S, 0], [0.039 * S, 0.014 * S],
    [0.041 * S, 0.036 * S], [0, 0.036 * S]
  ], 18);
  const pfBasket = markNamedPart(makeMesh('coffee_portafilter_basket', pfBasketGeo, matAccent));
  pfBasket.position.set(0, L.headBotY - 0.060 * S, L.bayCenterZ);
  animGroup.add(pfBasket);
  pfBasketGeo.dispose();

  for (const [sTag, sx] of [['l', 1], ['r', -1]]) {
    const spoutGeo = makeTaperedTube([
      [0, L.headBotY - 0.056 * S, L.bayCenterZ],
      [sx * 0.014 * S, L.headBotY - 0.066 * S, L.bayCenterZ],
      [sx * 0.018 * S, L.headBotY - 0.078 * S, L.bayCenterZ]
    ], [0.006 * S, 0.005 * S, 0.004 * S], 10, 8);
    animGroup.add(makeMesh(`coffee_spout_${sTag}`, spoutGeo, matSteel));
    spoutGeo.dispose();
  }

  const pfHandleGeo = makeTaperedTube([
    [0.034 * S, L.headBotY - 0.042 * S, L.bayCenterZ + 0.016 * S],
    [0.068 * S, L.headBotY - 0.044 * S, L.bayCenterZ + 0.078 * S],
    [0.095 * S, L.headBotY - 0.048 * S, L.bayCenterZ + 0.138 * S]
  ], [0.009 * S, 0.013 * S, 0.016 * S], 12, 10);
  const pfHandle = markNamedPart(makeMesh('coffee_portafilter_handle', pfHandleGeo, matRubber));
  animGroup.add(pfHandle);
  pfHandleGeo.dispose();

  // 4. Side Steam Wand (Asymmetric +X Side) & Water-Level Sight Tube (-X Side)
  const valveWheelGeo = makeLatheProfile([
    [0, 0], [0.014 * S, 0], [0.014 * S, 0.018 * S],
    [0.026 * S, 0.022 * S], [0.026 * S, 0.034 * S], [0, 0.034 * S]
  ], 16);
  const valveWheel = markNamedPart(makeMesh('coffee_steam_valve', valveWheelGeo, matRubber));
  valveWheel.rotation.z = -Math.PI * 0.5;
  valveWheel.position.set(L.bodyW * 0.5 - 0.006 * S, L.lidHingeY - L.headH * 0.45, L.headZ + 0.015 * S);
  animGroup.add(valveWheel);
  valveWheelGeo.dispose();

  const wandGeo = makeTaperedTube([
    [L.bodyW * 0.5 - 0.016 * S, L.headBotY + 0.014 * S, L.bayCenterZ - 0.010 * S],
    [L.bodyW * 0.5 + 0.024 * S, L.headBotY - 0.018 * S, L.bayCenterZ + 0.008 * S],
    [L.bodyW * 0.5 + 0.036 * S, L.headBotY - 0.092 * S, L.bayCenterZ + 0.026 * S],
    [L.bodyW * 0.5 + 0.042 * S, L.headBotY - 0.145 * S, L.bayCenterZ + 0.032 * S]
  ], [0.006 * S, 0.0055 * S, 0.005 * S, 0.007 * S], 16, 10);
  const wandMesh = markNamedPart(makeMesh('coffee_steam_wand', wandGeo, matSteel));
  animGroup.add(wandMesh);
  wandGeo.dispose();

  const wandGripGeo = makeTaperedTube([
    [L.bodyW * 0.5 + 0.027 * S, L.headBotY - 0.038 * S, L.bayCenterZ + 0.013 * S],
    [L.bodyW * 0.5 + 0.033 * S, L.headBotY - 0.072 * S, L.bayCenterZ + 0.021 * S]
  ], [0.009 * S, 0.009 * S], 8, 10);
  animGroup.add(makeMesh('coffee_steam_grip', wandGripGeo, matRubber));
  wandGripGeo.dispose();

  // Water-Level Sight Tube on -X Side of Rear Tower
  const sightX = -L.bodyW * 0.5 - 0.006 * S;
  const sightBotY = L.baseTopY + 0.055 * S;
  const sightTopY = L.baseTopY + L.towerH - 0.055 * S;
  const fitGeo = makeRoundedBox(0.028 * S, 0.020 * S, 0.022 * S, 0.005 * S, 1, 2.6);
  for (const [fTag, fy] of [['bot', sightBotY], ['top', sightTopY]]) {
    const fit = makeMesh(`coffee_sight_fitting_${fTag}`, fitGeo, matAccent);
    fit.position.set(sightX + 0.008 * S, fy, L.towerZ);
    animGroup.add(fit);
  }
  fitGeo.dispose();

  const sightTubeH = sightTopY - sightBotY;
  const sightTubeGeo = makeLatheProfile([
    [0, 0], [0.009 * S, 0], [0.009 * S, sightTubeH], [0, sightTubeH]
  ], 12);
  const sightTube = makeMesh('coffee_sight_tube', sightTubeGeo, matGlass, false);
  sightTube.position.set(sightX - 0.003 * S, sightBotY, L.towerZ);
  animGroup.add(sightTube);
  sightTubeGeo.dispose();

  const sightColGeo = makeLatheProfile([
    [0, 0], [0.0055 * S, 0], [0.0055 * S, sightTubeH * 0.72], [0, sightTubeH * 0.72]
  ], 10);
  const sightCol = makeMesh('coffee_sight_water_col', sightColGeo, matWater);
  sightCol.position.set(sightX - 0.003 * S, sightBotY + 0.006 * S, L.towerZ);
  animGroup.add(sightCol);
  sightColGeo.dispose();

  // 5. Rear Back-3/4 Detail: Recessed Exhaust Vent Grille & Power Cord Strain Relief
  const ventGeo = makeRecessedPanel(L.bodyW * 0.56, L.towerH * 0.38, 0.014 * S, 0.012 * S, 0.008 * S, 0.004 * S, { upAxis: '-z' });
  const ventMesh = markNamedPart(makeMesh('coffee_rear_vent', ventGeo, matSteel));
  ventMesh.position.set(0, L.baseTopY + L.towerH * 0.56, -L.bodyD * 0.5 - 0.002 * S);
  animGroup.add(ventMesh);
  ventGeo.dispose();

  const cordGeo = makeTaperedTube([
    [0, L.baseTopY + 0.045 * S, -L.bodyD * 0.5 + 0.012 * S],
    [0, L.baseTopY + 0.036 * S, -L.bodyD * 0.5 - 0.028 * S],
    [-0.032 * S, L.footH + 0.014 * S, -L.bodyD * 0.5 - 0.042 * S],
    [-0.072 * S, L.footH + 0.010 * S, -L.bodyD * 0.5 - 0.022 * S]
  ], [0.011 * S, 0.007 * S, 0.006 * S, 0.006 * S], 14, 8);
  animGroup.add(makeMesh('coffee_power_cord', cordGeo, matRubber));
  cordGeo.dispose();

  // 6. Toggleable Sculpted Glass Carafe + Dark Espresso Liquid + Collar + Handle
  if (L.hasCarafe) {
    const carafeH = 0.132 * S;
    const carafeGeo = makeLatheProfile([
      [0, 0], [L.rCarafe * 0.84, 0], [L.rCarafe, carafeH * 0.28],
      [L.rCarafe * 0.94, carafeH * 0.62], [L.rCarafe * 0.66, carafeH * 0.84],
      [L.rCarafe * 0.72, carafeH], [0, carafeH]
    ], 20);
    const carafeMesh = markNamedPart(makeMesh('coffee_glass_carafe', carafeGeo, matGlass, false));
    carafeMesh.position.set(0, L.bayFloorY, L.bayCenterZ);
    animGroup.add(carafeMesh);
    carafeGeo.dispose();

    const liqGeo = makeLatheProfile([
      [0, 0.006 * S], [L.rCarafe * 0.76, 0.006 * S], [L.rCarafe * 0.91, carafeH * 0.28],
      [L.rCarafe * 0.86, carafeH * 0.56], [0, carafeH * 0.56]
    ], 18);
    const liqMesh = markNamedPart(makeMesh('coffee_carafe_liquid', liqGeo, matCoffee));
    liqMesh.position.set(0, L.bayFloorY, L.bayCenterZ);
    animGroup.add(liqMesh);
    liqGeo.dispose();

    const collarGeo = makeLatheProfile([
      [0, 0], [L.rCarafe * 0.74, 0], [L.rCarafe * 0.76, 0.020 * S],
      [L.rCarafe * 0.68, 0.024 * S], [0, 0.024 * S]
    ], 18);
    const collarMesh = makeMesh('coffee_carafe_collar', collarGeo, matAccent);
    collarMesh.position.set(0, L.bayFloorY + carafeH * 0.78, L.bayCenterZ);
    animGroup.add(collarMesh);
    collarGeo.dispose();

    const carafeHandleGeo = makeTaperedTube([
      [-L.rCarafe * 0.66, L.bayFloorY + carafeH * 0.84, L.bayCenterZ],
      [-L.rCarafe * 1.38, L.bayFloorY + carafeH * 0.78, L.bayCenterZ],
      [-L.rCarafe * 1.44, L.bayFloorY + carafeH * 0.42, L.bayCenterZ],
      [-L.rCarafe * 0.88, L.bayFloorY + carafeH * 0.22, L.bayCenterZ]
    ], [0.008 * S, 0.010 * S, 0.010 * S, 0.008 * S], 14, 8, { profile: 'strap', aspect: 1.45 });
    const carafeHandle = markNamedPart(makeMesh('coffee_carafe_handle', carafeHandleGeo, matRubber));
    animGroup.add(carafeHandle);
    carafeHandleGeo.dispose();
  }

  // 7. Zeroed Hinged Top Reservoir Lid & Wrap-Around Brass Cup-Warmer Rail
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.35, 0, 0] });

  const lidCapGeo = makeRoundedBox(L.bodyW * 1.01, L.lidH, L.lidD, 0.010 * S, 2, smoothVal);
  const lidCap = markNamedPart(makeMesh('coffee_top_lid', lidCapGeo, matSteel));
  lidCap.position.set(0, L.lidH * 0.5, L.lidD * 0.5);
  lidOffset.add(lidCap);
  lidCapGeo.dispose();

  const liftTabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.010 * S, 0.022 * S, 0.004 * S, 1, 2.8));
  const liftTab = makeMesh('coffee_lid_lift_tab', liftTabGeo, matAccent);
  liftTab.position.set(0, L.lidH * 0.45, L.lidD + 0.006 * S);
  lidOffset.add(liftTab);
  liftTabGeo.dispose();

  // Wrap-Around Cup-Warmer Guard Rail on Top Deck
  const railHalfW = L.bodyW * 0.42;
  const railFrontZ = L.lidD - 0.032 * S;
  const railBackZ = 0.032 * S;
  const railY = L.lidH + 0.026 * S;
  const railGeo = makeTaperedTube([
    [-railHalfW, railY, railFrontZ],
    [-railHalfW, railY, railBackZ],
    [railHalfW, railY, railBackZ],
    [railHalfW, railY, railFrontZ]
  ], 0.005 * S, 20, 8);
  const railMesh = markNamedPart(makeMesh('coffee_cup_warmer_rail', railGeo, matAccent));
  lidOffset.add(railMesh);
  railGeo.dispose();

  const postGeo = new THREE.CylinderGeometry(0.0045 * S, 0.0055 * S, 0.032 * S, 8);
  for (const [pIdx, px, pz] of [
    [1, -railHalfW, railFrontZ], [2, -railHalfW, railBackZ],
    [3, railHalfW, railBackZ], [4, railHalfW, railFrontZ]
  ]) {
    const post = makeMesh(`coffee_rail_post_${pIdx}`, postGeo, matAccent);
    post.position.set(px, L.lidH + 0.011 * S, pz);
    lidOffset.add(post);
  }
  postGeo.dispose();

  // 8. Sockets & Analytical Physics Collider
  addSocket('interior_socket', animGroup, [0, L.bayFloorY, L.bayCenterZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH, L.lidD * 0.5], [0, 0, 0], {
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