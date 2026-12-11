// Asset: pump_espresso_machine | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'pump_espresso_machine',
  name: 'Pump Espresso Machine',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.34,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_countertop', 'openable_container', 'interactive_appliance', 'customizable_colorway'],
  sceneTags: ['espresso', 'coffee', 'kitchen', 'cafe', 'appliance', 'retro_tech', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Drip tray cup bay beneath portafilter spouts for espresso cups or mugs',
    top_stack: 'Heated upper cup-warmer tray for stacking spare demitasse cups',
    steam_fx: 'Tip of articulated steam wand for frothing steam jet VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'italian_crimson',
      options: ['italian_crimson', 'brushed_inox', 'cream_vintage']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bodyWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.38,
      min: 0.32,
      max: 0.48,
      step: 0.02
    },
    hasCupAndRail: {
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
      min: 0.8,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Italian Crimson Barista',
      values: { colorway: 'italian_crimson', accentColor: '', bodyWidth: 0.38, hasCupAndRail: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Inox Express',
      values: { colorway: 'brushed_inox', accentColor: '', bodyWidth: 0.32, hasCupAndRail: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Vintage Cafe Unit',
      values: { colorway: 'cream_vintage', accentColor: '', bodyWidth: 0.48, hasCupAndRail: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Brew Ready',
      values: { colorway: 'italian_crimson', accentColor: '#FF9E2C', bodyWidth: 0.40, hasCupAndRail: true, openAmount: 0.4, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Open-Top Cream',
      values: { colorway: 'cream_vintage', accentColor: '#00E5FF', bodyWidth: 0.44, hasCupAndRail: false, openAmount: 0.3, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'burr_coffee_grinder',
    'espresso_tamper_station',
    'ceramic_espresso_cup_set',
    'milk_frothing_pitcher'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['italian_crimson', 'brushed_inox', 'cream_vintage'], 'italian_crimson');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bodyWidth = clamp(options.bodyWidth, 0.32, 0.48, 0.38);
  const hasCupAndRail = options.hasCupAndRail !== undefined ? Boolean(options.hasCupAndRail) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.8, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, bodyWidth, hasCupAndRail, openAmount, nightMode, scale: S
  });

  const PALETTES = {
    italian_crimson: { body: '#C93B4B', trim: '#D6DFE8', brass: '#D4A24C', rubber: '#2B3038', wood: '#7A4E2D', led: '#FF9E2C' },
    brushed_inox:    { body: '#B8C4D0', trim: '#DCE4EC', brass: '#B08D57', rubber: '#252A32', wood: '#5A3A22', led: '#00E5FF' },
    cream_vintage:   { body: '#EFE5D2', trim: '#D8E0E8', brass: '#D8A84E', rubber: '#36322E', wood: '#8B5A32', led: '#3FB950' }
  };
  const pal = PALETTES[colorway] || PALETTES.italian_crimson;
  const ledHex = resolveHex(accentColor, pal.led);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });
  const sm = clamp(roleProfile.smoothness, 2.2, 2.65, 2.45);

  const bodyW = bodyWidth * S;
  const bodyD = 0.34 * S;
  const footH = 0.022 * S;
  const plinthH = 0.052 * S;
  const rearColD = 0.165 * S;
  const rearColH = 0.345 * S;
  const headD = 0.155 * S;
  const headH = 0.125 * S;
  const plinthTopY = footH + plinthH;
  const topY = plinthTopY + rearColH;
  const headBotY = topY - headH;
  const rearColZ = -bodyD * 0.5 + rearColD * 0.5;
  const headZ = rearColZ + rearColD * 0.5 + headD * 0.5 - 0.016 * S;
  const headFrontZ = headZ + headD * 0.5;
  const trayW = bodyW * 0.88;
  const trayH = 0.044 * S;
  const trayD = 0.155 * S;
  const trayZ = rearColZ + rearColD * 0.5 + trayD * 0.5 - 0.008 * S;
  const groupZ = headZ + 0.008 * S;
  const groupBotY = headBotY - 0.036 * S;
  const lidD = 0.105 * S;
  const lidW = bodyW * 0.80;
  const lidHingeZ = -bodyD * 0.5 + 0.012 * S;
  const lidFrontZ = lidHingeZ + lidD;
  const steamX = -(bodyW * 0.5 - 0.038 * S);
  const steamY = headBotY + 0.012 * S;
  const steamZ = headZ - 0.010 * S;

  const L = strictLayout({
    S, bodyW, bodyD, footH, plinthH, rearColD, rearColH, headD, headH,
    plinthTopY, topY, headBotY, rearColZ, headZ, headFrontZ,
    trayW, trayH, trayD, trayZ, groupZ, groupBotY,
    lidD, lidW, lidHingeZ, lidFrontZ, steamX, steamY, steamZ, hasCupAndRail
  });

  const matBody = makeMat('mat_espresso_body', 'primary_surface', {
    color: pal.body, roughness: colorway === 'brushed_inox' ? 0.28 : 0.34,
    metalness: colorway === 'brushed_inox' ? 0.52 : 0.08,
    hdrMetalness: colorway === 'brushed_inox' ? 0.86 : 0.12,
    hdrClearcoat: colorway === 'brushed_inox' ? 0.25 : 0.82,
    hdrClearcoatRoughness: 0.14
  });
  const matChrome = makeMat('mat_espresso_chrome', 'metal_hardware', {
    color: pal.trim, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matBrass = makeMat('mat_espresso_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_espresso_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matWood = makeMat('mat_espresso_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.02, microKind: 'wood'
  });
  const matGlass = makeMat('mat_espresso_tank_glass', 'glass_clear', {
    color: '#8FD3F4', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.44, depthWrite: false
  });
  const matWater = makeMat('mat_espresso_water', 'secondary_trim', {
    color: '#58B4E0', roughness: 0.12, metalness: 0.06
  });
  const matCeramic = makeMat('mat_espresso_cup', 'primary_surface', {
    color: '#FFF6E5', roughness: 0.36, metalness: 0.02, hdrClearcoat: 0.55
  });
  const matCrema = makeMat('mat_espresso_crema', 'secondary_trim', {
    color: '#8E4B22', roughness: 0.46, metalness: 0.02
  });
  const matLed = makeMat('mat_espresso_led', 'emissive_core', {
    color: ledHex, roughness: 0.12, metalness: 0.08,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.24,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.24,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matGaugeDecal = makeCanvasDecal('mat_espresso_gauge_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.46;
    ctx2d.fillStyle = '#FAF3E4';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#2B3038';
    ctx2d.lineWidth = 10;
    ctx2d.stroke();

    ctx2d.strokeStyle = '#3B8C5A';
    ctx2d.lineWidth = 22;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.72, -Math.PI * 0.75, -Math.PI * 0.25);
    ctx2d.stroke();

    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 22;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.72, -Math.PI * 0.25, Math.PI * 0.15);
    ctx2d.stroke();

    for (let i = 0; i <= 16; i++) {
      const a = Math.PI * 0.75 + (i / 16) * Math.PI * 1.5;
      const r0 = i % 4 === 0 ? rad * 0.62 : rad * 0.72;
      const r1 = rad * 0.85;
      ctx2d.strokeStyle = '#232830';
      ctx2d.lineWidth = i % 4 === 0 ? 7 : 3;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0);
      ctx2d.lineTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1);
      ctx2d.stroke();
    }

    ctx2d.fillStyle = '#232830';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('15 BAR', cx, cy + rad * 0.42, rad * 1.1);
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('PRESSURE', cx, cy - rad * 0.30, rad * 1.1);

    const needleA = -Math.PI * 0.45;
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.moveTo(cx - Math.cos(needleA) * 26, cy - Math.sin(needleA) * 26);
    ctx2d.lineTo(cx + Math.cos(needleA) * rad * 0.74, cy + Math.sin(needleA) * rad * 0.74);
    ctx2d.stroke();

    ctx2d.fillStyle = '#D4A24C';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 20, 0, Math.PI * 2);
    ctx2d.fill();
  }, {
    width: 512, height: 512, clipCircle: true, roughness: 0.22, metalness: 0.08,
    dayEmissive: '#FFF4DC', dayEmissiveIntensity: 0.08,
    nightEmissive: ledHex, nightEmissiveIntensity: 0.65,
    nightUseAccent: true
  });

  const matBadgeDecal = makeCanvasDecal('mat_espresso_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#22262E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#FAF3E4';
    ctx2d.font = 'bold 44px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CREMA 15', w * 0.5, h * 0.52, w - 48);
  }, { width: 256, height: 80, roughness: 0.28, metalness: 0.35 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
    const p = PALETTES[applied.colorway] || PALETTES.italian_crimson;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_espresso_body) {
      matByName.mat_espresso_body.color.set(p.body);
      const isInox = applied.colorway === 'brushed_inox';
      setBasePbr(matByName.mat_espresso_body, {
        roughness: isInox ? 0.28 : 0.34,
        metalness: isInox ? 0.52 : 0.08,
        hdrMetalness: isInox ? 0.86 : 0.12
      });
    }
    if (matByName.mat_espresso_chrome) matByName.mat_espresso_chrome.color.set(p.trim);
    if (matByName.mat_espresso_brass) matByName.mat_espresso_brass.color.set(p.brass);
    if (matByName.mat_espresso_rubber) matByName.mat_espresso_rubber.color.set(p.rubber);
    if (matByName.mat_espresso_wood) matByName.mat_espresso_wood.color.set(p.wood);
    if (matByName.mat_espresso_led) {
      matByName.mat_espresso_led.color.set(lHex);
      setDayEmissive(matByName.mat_espresso_led, lHex, 0.24);
      setNightEmissive(matByName.mat_espresso_led, lHex, 1.45);
    }
    if (matByName.mat_espresso_gauge_decal) {
      setDayEmissive(matByName.mat_espresso_gauge_decal, '#FFF4DC', 0.08);
      setNightEmissive(matByName.mat_espresso_gauge_decal, lHex, 0.65);
    }
  });

  // 1. Primary Chassis: 4 Rubber Feet + Stepped Base Plinth + Rear Boiler Tower + Overhanging Brew Head
  const footGeo = makeLatheProfile([
    [0, 0], [0.026 * S, 0], [0.028 * S, 0.008 * S], [0.024 * S, L.footH], [0, L.footH]
  ], 14);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`espresso_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.bodyW * 0.40), 0, sz * (L.bodyD * 0.39));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const plinthGeo = makeRoundedBox(L.bodyW, L.plinthH, L.bodyD, 0.016 * S, 2, sm);
  const plinthMesh = markNamedPart(makeMesh('espresso_base_plinth', plinthGeo, matRubber));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const plinthTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW + 0.008 * S, 0.012 * S, L.bodyD + 0.008 * S, 0.005 * S, 2, sm));
  const plinthTrim = makeMesh('espresso_plinth_trim', plinthTrimGeo, matChrome);
  plinthTrim.position.set(0, L.plinthTopY - 0.004 * S, 0);
  animGroup.add(plinthTrim);
  plinthTrimGeo.dispose();

  const rearColGeo = makeRoundedBox(L.bodyW, L.rearColH, L.rearColD, 0.024 * S, 3, sm);
  const rearColMesh = markNamedPart(makeMesh('espresso_boiler_column', rearColGeo, matBody));
  rearColMesh.position.set(0, L.plinthTopY + L.rearColH * 0.5, L.rearColZ);
  animGroup.add(rearColMesh);
  rearColGeo.dispose();

  // Stainless backsplash shield facing the cup bay (+Z of rear column)
  const splashGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.84, L.rearColH * 0.62, 0.016 * S, 0.006 * S, 2, sm));
  const splashMesh = markNamedPart(makeMesh('espresso_backsplash', splashGeo, matChrome));
  splashMesh.position.set(0, L.plinthTopY + L.rearColH * 0.32, L.rearColZ + L.rearColD * 0.5 + 0.002 * S);
  animGroup.add(splashMesh);
  splashGeo.dispose();

  // Overhanging front brew head
  const headGeo = makeRoundedBox(L.bodyW * 0.96, L.headH, L.headD, 0.022 * S, 3, sm);
  const headMesh = markNamedPart(makeMesh('espresso_brew_head', headGeo, matBody));
  headMesh.position.set(0, L.headBotY + L.headH * 0.5, L.headZ);
  animGroup.add(headMesh);
  headGeo.dispose();

  // Recessed front control panel + circular pressure gauge + 3 toggle switches + brand badge
  const ctrlPanelGeo = makeRecessedPanel(L.bodyW * 0.84, L.headH * 0.64, 0.022 * S, 0.014 * S, 0.012 * S, 0.004 * S, { face: '+z' });
  const ctrlPanel = markNamedPart(makeMesh('espresso_control_bezel', ctrlPanelGeo, matChrome));
  ctrlPanel.position.set(0, L.headBotY + L.headH * 0.44, L.headFrontZ + 0.004 * S);
  animGroup.add(ctrlPanel);
  ctrlPanelGeo.dispose();

  const rGauge = 0.036 * S;
  const gaugeBezelGeo = makeLatheProfile([
    [0, 0], [rGauge + 0.006 * S, 0], [rGauge + 0.006 * S, 0.012 * S],
    [rGauge + 0.001 * S, 0.018 * S], [rGauge - 0.002 * S, 0.018 * S],
    [rGauge - 0.002 * S, 0.014 * S], [0, 0.014 * S]
  ], 22);
  const gaugeBezel = markNamedPart(makeMesh('espresso_pressure_gauge', gaugeBezelGeo, matBrass));
  gaugeBezel.rotation.x = Math.PI * 0.5;
  gaugeBezel.position.set(0, L.headBotY + L.headH * 0.44, L.headFrontZ + 0.008 * S);
  animGroup.add(gaugeBezel);
  gaugeBezelGeo.dispose();

  const gaugeFaceDia = (rGauge - 0.002 * S) * 2 * 0.90;
  mountSurfaceDecal('espresso_gauge_dial', gaugeBezel, matGaugeDecal, [gaugeFaceDia, gaugeFaceDia], {
    face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  mountSurfaceDecal('espresso_brand_badge', headMesh, matBadgeDecal, [0.11 * S, 0.028 * S], {
    face: '+z', offsetUV: [0, L.headH * 0.36], surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // 3 Chrome Toggle Switches + Glowing Indicator LEDs
  const swPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.036 * S, 0.010 * S, 0.004 * S, 1, 2.8));
  const swToggleGeo = makeLatheProfile([
    [0, 0], [0.005 * S, 0], [0.004 * S, 0.014 * S], [0.0065 * S, 0.022 * S], [0, 0.025 * S]
  ], 10);
  const ledGeo = new THREE.SphereGeometry(0.0065 * S, 10, 8);
  const swOffsets = [-L.bodyW * 0.31, -L.bodyW * 0.21, L.bodyW * 0.28];
  for (const [si, sx] of swOffsets.entries()) {
    const swY = L.headBotY + L.headH * 0.40;
    const plate = makeMesh(`espresso_switch_plate_${si + 1}`, swPlateGeo, matBrass);
    plate.position.set(sx, swY, L.headFrontZ + 0.011 * S);
    animGroup.add(plate);

    const toggle = makeMesh(`espresso_switch_lever_${si + 1}`, swToggleGeo, matChrome);
    toggle.rotation.x = Math.PI * 0.5 + (si === 0 ? -0.35 : 0.28);
    toggle.position.set(sx, swY, L.headFrontZ + 0.013 * S);
    animGroup.add(toggle);

    const led = makeMesh(`espresso_led_${si + 1}`, ledGeo, matLed, false);
    led.position.set(sx, swY + 0.024 * S, L.headFrontZ + 0.013 * S);
    animGroup.add(led);
  }
  swPlateGeo.dispose(); swToggleGeo.dispose(); ledGeo.dispose();

  // Warm under-head brew light bar
  const brewLightGeo = makeRoundedBox(0.095 * S, 0.008 * S, 0.014 * S, 0.003 * S, 1, 2.5);
  const brewLight = makeMesh('espresso_underhead_light', brewLightGeo, matLed, false);
  brewLight.position.set(0, L.headBotY - 0.002 * S, L.groupZ - 0.045 * S);
  animGroup.add(brewLight);
  brewLightGeo.dispose();

  // 2. Group Head Collar + Articulated Portafilter (portafilter_pivot)
  const rGroup = 0.044 * S;
  const groupCollarGeo = makeLatheProfile([
    [0, 0], [rGroup * 0.88, 0], [rGroup * 0.94, 0.012 * S],
    [rGroup, 0.024 * S], [rGroup * 1.06, 0.042 * S], [0, 0.042 * S]
  ], 20);
  const groupCollar = markNamedPart(makeMesh('espresso_group_head', groupCollarGeo, matChrome));
  groupCollar.position.set(0, L.groupBotY, L.groupZ);
  animGroup.add(groupCollar);
  groupCollarGeo.dispose();

  const portafilterPivot = markNamedPart(mountPivotAtLocal('portafilter_pivot', animGroup, [0, L.groupBotY, L.groupZ], {
    role: 'portafilter_lock',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-35, 35] },
    defaultOpenRatio: openAmount
  }));
  const portafilterOffset = makeOffsetGroup(portafilterPivot, 'portafilter_offset', { rot: [0, -openAmount * 0.48, 0] });

  const rBasket = 0.039 * S;
  const basketGeo = makeLatheProfile([
    [0, -0.046 * S], [0.018 * S, -0.046 * S], [0.024 * S, -0.034 * S],
    [rBasket * 0.92, -0.028 * S], [rBasket, -0.004 * S], [rBasket * 1.06, 0.006 * S],
    [0, 0.006 * S]
  ], 20);
  const basketMesh = markNamedPart(makeMesh('espresso_portafilter_basket', basketGeo, matChrome));
  portafilterOffset.add(basketMesh);
  basketGeo.dispose();

  // Twin curved espresso spouts beneath portafilter basket
  const spoutPtsL = [[0, -0.042 * S, 0], [0.016 * S, -0.048 * S, 0], [0.020 * S, -0.064 * S, 0]];
  const spoutPtsR = [[0, -0.042 * S, 0], [-0.016 * S, -0.048 * S, 0], [-0.020 * S, -0.064 * S, 0]];
  const spoutLGeo = makeTaperedTube(spoutPtsL, [0.0065 * S, 0.0055 * S, 0.0048 * S], 8, 10, { capEnds: true });
  const spoutRGeo = makeTaperedTube(spoutPtsR, [0.0065 * S, 0.0055 * S, 0.0048 * S], 8, 10, { capEnds: true });
  portafilterOffset.add(
    makeMesh('espresso_spout_l', spoutLGeo, matBrass),
    makeMesh('espresso_spout_r', spoutRGeo, matBrass)
  );
  spoutLGeo.dispose(); spoutRGeo.dispose();

  // Portafilter chrome shank + sculpted walnut handle extending +Z
  const handleLen = 0.145 * S;
  const shankGeo = makeLatheProfile([
    [0, 0], [0.011 * S, 0], [0.010 * S, 0.036 * S], [0.013 * S, 0.042 * S], [0, 0.042 * S]
  ], 12);
  const shankMesh = makeMesh('espresso_portafilter_shank', shankGeo, matChrome);
  shankMesh.rotation.x = Math.PI * 0.5 + 0.14;
  shankMesh.position.set(0, -0.016 * S, rBasket * 0.84);
  portafilterOffset.add(shankMesh);
  shankGeo.dispose();

  const gripGeo = makeLatheProfile([
    [0, 0], [0.013 * S, 0], [0.016 * S, handleLen * 0.35],
    [0.019 * S, handleLen * 0.80], [0.016 * S, handleLen * 0.96],
    [0.011 * S, handleLen], [0, handleLen]
  ], 16);
  const gripMesh = markNamedPart(makeMesh('espresso_portafilter_handle', gripGeo, matWood));
  gripMesh.rotation.x = Math.PI * 0.5 + 0.14;
  gripMesh.position.set(0, -0.021 * S, rBasket * 0.84 + 0.036 * S);
  portafilterOffset.add(gripMesh);
  gripGeo.dispose();

  const pommelGeo = makeLatheProfile([
    [0, 0], [0.014 * S, 0], [0.015 * S, 0.010 * S], [0.010 * S, 0.016 * S], [0, 0.016 * S]
  ], 14);
  const pommelMesh = makeMesh('espresso_portafilter_pommel', pommelGeo, matBrass);
  pommelMesh.rotation.x = Math.PI * 0.5 + 0.14;
  pommelMesh.position.set(0, -0.021 * S - Math.sin(0.14) * handleLen, rBasket * 0.84 + 0.036 * S + Math.cos(0.14) * handleLen);
  portafilterOffset.add(pommelMesh);
  pommelGeo.dispose();

  // 3. Articulated Side Steam Wand (steam_wand_pivot) + Rotary Steam Knob (Hero Asymmetry on -X)
  const rKnob = 0.028 * S;
  const steamKnobGeo = makeLatheProfile([
    [0, 0], [rKnob * 0.72, 0], [rKnob * 0.72, 0.012 * S],
    [rKnob, 0.016 * S], [rKnob, 0.034 * S], [rKnob * 0.86, 0.042 * S], [0, 0.042 * S]
  ], 18);
  const steamKnob = markNamedPart(makeMesh('espresso_steam_dial', steamKnobGeo, matRubber));
  steamKnob.rotation.z = Math.PI * 0.5;
  steamKnob.position.set(-L.bodyW * 0.48 - 0.004 * S, L.headBotY + L.headH * 0.56, L.headZ);
  animGroup.add(steamKnob);
  steamKnobGeo.dispose();

  const knobCapGeo = makeLatheProfile([
    [0, 0], [rKnob * 0.62, 0], [rKnob * 0.58, 0.008 * S], [0, 0.008 * S]
  ], 14);
  const knobCap = makeMesh('espresso_steam_dial_cap', knobCapGeo, matBrass);
  knobCap.rotation.z = Math.PI * 0.5;
  knobCap.position.set(-L.bodyW * 0.48 - 0.044 * S, L.headBotY + L.headH * 0.56, L.headZ);
  animGroup.add(knobCap);
  knobCapGeo.dispose();

  const steamPivot = markNamedPart(mountPivotAtLocal('steam_wand_pivot', animGroup, [L.steamX, L.steamY, L.steamZ], {
    role: 'steam_wand',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x', 'z'],
    limitsDeg: { x: [-25, 20], z: [-45, 5] },
    defaultOpenRatio: openAmount
  }));
  const steamOffset = makeOffsetGroup(steamPivot, 'steam_wand_offset', { rot: [0, 0, -openAmount * 0.55] });

  const wandBallGeo = new THREE.SphereGeometry(0.014 * S, 12, 10);
  steamOffset.add(makeMesh('espresso_steam_joint', wandBallGeo, matBrass));
  wandBallGeo.dispose();

  const wandPts = [
    [0, 0, 0],
    [-0.012 * S, -0.045 * S, 0.008 * S],
    [-0.022 * S, -0.105 * S, 0.018 * S],
    [-0.028 * S, -0.148 * S, 0.028 * S]
  ];
  const wandGeo = makeTaperedTube(wandPts, [0.006 * S, 0.0055 * S, 0.0055 * S, 0.005 * S], 12, 10, { capEnds: true });
  steamOffset.add(markNamedPart(makeMesh('espresso_steam_tube', wandGeo, matChrome)));
  wandGeo.dispose();

  const wandGripGeo = makeTaperedTube([wandPts[0], wandPts[1]], [0.010 * S, 0.010 * S], 6, 10, { capEnds: true });
  steamOffset.add(makeMesh('espresso_steam_grip', wandGripGeo, matRubber));
  wandGripGeo.dispose();

  const wandTipGeo = makeLatheProfile([
    [0, 0], [0.008 * S, 0], [0.010 * S, 0.010 * S], [0.007 * S, 0.024 * S], [0, 0.024 * S]
  ], 12);
  const wandTip = makeMesh('espresso_steam_nozzle', wandTipGeo, matBrass);
  wandTip.position.set(-0.028 * S, -0.162 * S, 0.028 * S);
  steamOffset.add(wandTip);
  wandTipGeo.dispose();

  // 4. Prismatic Slide Drip Tray (drip_tray_pivot) + Stainless Grate + Optional Espresso Cup
  const dripTrayPivot = markNamedPart(mountPivotAtLocal('drip_tray_pivot', animGroup, [0, L.plinthTopY, L.trayZ], {
    role: 'drip_tray_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, 0.08 * S] },
    defaultOpenRatio: openAmount * 0.4
  }));
  const dripTrayOffset = makeOffsetGroup(dripTrayPivot, 'drip_tray_offset', {
    rot: [0, 0, 0],
    pos: [0, 0, openAmount * 0.042 * S]
  });

  const trayBasinGeo = makeRecessedPanel(L.trayW, L.trayH, L.trayD, 0.016 * S, L.trayH * 0.65, 0.006 * S, { upAxis: '+y' });
  const trayBasin = markNamedPart(makeMesh('espresso_drip_tray', trayBasinGeo, matChrome));
  trayBasin.position.set(0, L.trayH * 0.5, 0);
  dripTrayOffset.add(trayBasin);
  trayBasinGeo.dispose();

  // Slotted stainless drip grate ribs (inset inside basin top with clean clearance)
  const grateBarGeo = makeRoundedBox(L.trayW - 0.036 * S, 0.006 * S, 0.010 * S, 0.002 * S, 1, 2.5);
  const grateCount = 6;
  for (let i = 0; i < grateCount; i++) {
    const f = grateCount > 1 ? i / (grateCount - 1) - 0.5 : 0;
    const bar = makeMesh(`espresso_grate_bar_${i + 1}`, grateBarGeo, matRubber);
    bar.position.set(0, L.trayH - 0.004 * S, f * (L.trayD - 0.048 * S));
    dripTrayOffset.add(bar);
  }
  grateBarGeo.dispose();

  const trayPullGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.010 * S, 0.012 * S, 0.004 * S, 1, 2.8));
  const trayPull = makeMesh('espresso_tray_pull', trayPullGeo, matBrass);
  trayPull.position.set(0, L.trayH * 0.52, L.trayD * 0.5 + 0.004 * S);
  dripTrayOffset.add(trayPull);
  trayPullGeo.dispose();

  if (hasCupAndRail) {
    // Ceramic espresso demitasse cup + saucer + crema sitting flush on the drip tray grate
    const cupBaseY = L.trayH;
    const saucerGeo = makeLatheProfile([
      [0, 0], [0.034 * S, 0], [0.056 * S, 0.010 * S],
      [0.058 * S, 0.014 * S], [0.048 * S, 0.014 * S], [0.028 * S, 0.006 * S], [0, 0.006 * S]
    ], 18);
    const saucer = makeMesh('espresso_saucer', saucerGeo, matCeramic);
    saucer.position.set(0, cupBaseY, 0);
    dripTrayOffset.add(saucer);
    saucerGeo.dispose();

    const cupGeo = makeLatheProfile([
      [0, 0.005 * S], [0.022 * S, 0.005 * S], [0.032 * S, 0.026 * S],
      [0.036 * S, 0.068 * S], [0.032 * S, 0.068 * S], [0.026 * S, 0.056 * S], [0, 0.056 * S]
    ], 18);
    const cup = markNamedPart(makeMesh('espresso_demitasse_cup', cupGeo, matCeramic));
    cup.position.set(0, cupBaseY, 0);
    dripTrayOffset.add(cup);
    cupGeo.dispose();

    const cremaGeo = makeLatheProfile([
      [0, 0.054 * S], [0.029 * S, 0.054 * S], [0.029 * S, 0.060 * S], [0, 0.060 * S]
    ], 16);
    const crema = makeMesh('espresso_crema_surface', cremaGeo, matCrema);
    crema.position.set(0, cupBaseY, 0);
    dripTrayOffset.add(crema);
    cremaGeo.dispose();

    const cupHandlePts = [
      [0.031 * S, cupBaseY + 0.054 * S, 0],
      [0.050 * S, cupBaseY + 0.050 * S, 0],
      [0.050 * S, cupBaseY + 0.026 * S, 0],
      [0.028 * S, cupBaseY + 0.022 * S, 0]
    ];
    const cupHandleGeo = makeTaperedTube(cupHandlePts, 0.0045 * S, 10, 8, { capEnds: true });
    dripTrayOffset.add(makeMesh('espresso_cup_handle', cupHandleGeo, matCeramic));
    cupHandleGeo.dispose();
  }

  // 5. Top Cup-Warmer Deck + Optional Gallery Rail (strictly forward of lidFrontZ for 100% hinge clearance)
  const warmerD = L.headFrontZ - L.lidFrontZ - 0.028 * S;
  const warmerZ = L.lidFrontZ + 0.018 * S + warmerD * 0.5;
  const warmerPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.84, 0.012 * S, warmerD, 0.005 * S, 2, sm));
  const warmerPlate = markNamedPart(makeMesh('espresso_cup_warmer_deck', warmerPlateGeo, matChrome));
  warmerPlate.position.set(0, L.topY + 0.004 * S, warmerZ);
  animGroup.add(warmerPlate);
  warmerPlateGeo.dispose();

  if (hasCupAndRail) {
    const railH = 0.032 * S;
    const railHalfW = L.bodyW * 0.39;
    const railFrontZ = warmerZ + warmerD * 0.42;
    const railBackZ = warmerZ - warmerD * 0.40;
    const railY = L.topY + railH;

    const postPts = [
      [-railHalfW, railFrontZ], [railHalfW, railFrontZ],
      [-railHalfW, railBackZ], [railHalfW, railBackZ]
    ];
    for (const [pi, [px, pz]] of postPts.entries()) {
      makeStrutBetween(`espresso_rail_post_${pi + 1}`, [px, L.topY - 0.006 * S, pz], [px, railY, pz], 0.0045 * S, matBrass, { parent: animGroup });
    }
    const railCurve = [
      [-railHalfW, railY, railFrontZ],
      [-railHalfW, railY, railBackZ],
      [railHalfW, railY, railBackZ],
      [railHalfW, railY, railFrontZ]
    ];
    const railGeo = makeTaperedTube(railCurve, 0.0048 * S, 18, 10, { capEnds: true });
    animGroup.add(markNamedPart(makeMesh('espresso_cup_warmer_rail', railGeo, matChrome)));
    railGeo.dispose();
  }

  // 6. Hinged Rear Water-Tank Lid (lid_pivot at upper-rear rim Z <= baseCenter.z)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.topY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.25, 0, 0] });

  const lidGeo = makeRoundedBox(L.lidW, 0.018 * S, L.lidD, 0.007 * S, 2, sm);
  const lidMesh = markNamedPart(makeMesh('espresso_tank_lid', lidGeo, matBody));
  lidMesh.position.set(0, 0.009 * S, L.lidD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const lidTabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.012 * S, 0.018 * S, 0.004 * S, 1, 2.6));
  const lidTab = makeMesh('espresso_tank_lid_tab', lidTabGeo, matBrass);
  lidTab.position.set(0, 0.018 * S, L.lidD - 0.014 * S);
  lidOffset.add(lidTab);
  lidTabGeo.dispose();

  // 7. Back-3/4 Polish: Translucent Rear Water Tank + Opaque Inner Water + Rear Vent Bay + Power Grommet
  const tankW = L.bodyW * 0.74;
  const tankH = L.rearColH * 0.56;
  const tankD = 0.068 * S;
  const tankY = L.plinthTopY + L.rearColH * 0.64;
  const tankZ = -L.bodyD * 0.5 - 0.004 * S;

  const tankGeo = makeRoundedBox(tankW, tankH, tankD, 0.014 * S, 2, sm);
  const tankMesh = markNamedPart(makeMesh('espresso_water_tank', tankGeo, matGlass, false));
  tankMesh.position.set(0, tankY, tankZ);
  animGroup.add(tankMesh);
  tankGeo.dispose();

  const waterGeo = makeRoundedBox(tankW - 0.020 * S, tankH * 0.68, tankD - 0.020 * S, 0.008 * S, 2, sm);
  const waterMesh = makeMesh('espresso_tank_water', waterGeo, matWater, false);
  waterMesh.position.set(0, tankY - tankH * 0.12, tankZ);
  animGroup.add(waterMesh);
  waterGeo.dispose();

  const rearVentGeo = makeRecessedPanel(L.bodyW * 0.62, 0.064 * S, 0.018 * S, 0.010 * S, 0.010 * S, 0.004 * S, { face: '-z' });
  const rearVent = makeMesh('espresso_rear_vent', rearVentGeo, matRubber);
  rearVent.position.set(0, L.plinthTopY + 0.052 * S, -L.bodyD * 0.5 - 0.002 * S);
  animGroup.add(rearVent);
  rearVentGeo.dispose();

  const grommetGeo = makeLatheProfile([
    [0, 0], [0.014 * S, 0], [0.014 * S, 0.010 * S], [0.009 * S, 0.024 * S], [0, 0.024 * S]
  ], 12);
  const grommet = makeMesh('espresso_power_grommet', grommetGeo, matRubber);
  grommet.rotation.x = -Math.PI * 0.5;
  grommet.position.set(L.bodyW * 0.34, L.plinthTopY + 0.032 * S, -L.bodyD * 0.5);
  animGroup.add(grommet);
  grommetGeo.dispose();

  // 8. Standard Sockets & Analytical Collider
  addSocket('interior_socket', dripTrayOffset, [0, L.trayH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.topY + 0.012 * S, warmerZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('steam_fx', steamOffset, [-0.028 * S, -0.164 * S, 0.028 * S], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_trail']
  });

  addAutoCollider(animGroup, {
    name: 'col_espresso_body',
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