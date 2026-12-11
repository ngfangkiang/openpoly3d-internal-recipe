// Asset: airport_boarding_gate | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Automated airport e-gate with twin swinging glass barrier doors, overhead FIDS gantry, and asymmetric agent podium.
// Rig: hinge_mechanism (door_l_pivot, door_r_pivot) | PBR: 5-tier anodized aluminum, terrazzo, oak, glass, and day/night LEDs.

export const meta = {
  id: 'airport_boarding_gate',
  name: 'Airport Boarding Gate',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.65,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_gate', 'digital_signage', 'customizable_colorway'],
  sceneTags: ['airport', 'boarding_gate', 'terminal', 'egate', 'signage', 'aviation', 'modern'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the boarding passage between the automated e-gate pedestals',
    slot_1: 'Optical boarding-pass scanner deck on the right e-gate pedestal',
    slot_2: 'Agent podium counter surface for passport reader, handset, or tabletop prop',
    top_stack: 'Top center of the overhead gate gantry beam for sensor or status beacon'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'sky_terminal',
      options: ['sky_terminal', 'executive_slate', 'nordic_transit']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    gateWidth: {
      type: 'number',
      group: 'proportion',
      default: 2.60,
      min: 2.20,
      max: 3.10,
      step: 0.15
    },
    hasAgentPodium: {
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
      min: 0.80,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Sky Terminal Gate B12',
      values: { colorway: 'sky_terminal', accentColor: '', gateWidth: 2.60, hasAgentPodium: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Express E-Gate',
      values: { colorway: 'nordic_transit', accentColor: '', gateWidth: 2.20, hasAgentPodium: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'International Concourse Gate',
      values: { colorway: 'executive_slate', accentColor: '', gateWidth: 3.10, hasAgentPodium: true, openAmount: 0.8, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Red-Eye Night Boarding',
      values: { colorway: 'executive_slate', accentColor: '#00E5FF', gateWidth: 2.65, hasAgentPodium: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Nordic Self-Gate',
      values: { colorway: 'nordic_transit', accentColor: '#3FB950', gateWidth: 2.90, hasAgentPodium: false, openAmount: 1.0, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'airport_luggage_carousel',
    'terminal_departure_board',
    'airport_security_scanner',
    'retractable_queue_stanchion'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeLatheProfile, makeTaperedTube, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['sky_terminal', 'executive_slate', 'nordic_transit'], 'sky_terminal');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const gateWidth = clamp(options.gateWidth, 2.20, 3.10, 2.60);
  const hasAgentPodium = options.hasAgentPodium !== undefined ? Boolean(options.hasAgentPodium) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, gateWidth, hasAgentPodium, openAmount, nightMode, scale: scaleVal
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
    sky_terminal: {
      body: '#DCE4EE',
      trim: '#1E5BB8',
      steel: '#B8C4D0',
      dark: '#2B323C',
      floor: '#3A414A',
      wood: '#A6784B',
      belt: '#1B4A94',
      glass: '#8FD3F4',
      glow: '#00E5FF',
      amber: '#FF9E2C'
    },
    executive_slate: {
      body: '#3A4350',
      trim: '#D4A24C',
      steel: '#A8B4C2',
      dark: '#1F242D',
      floor: '#2C313A',
      wood: '#7A5230',
      belt: '#2A303C',
      glass: '#7CC6E8',
      glow: '#FFBE42',
      amber: '#FF9E2C'
    },
    nordic_transit: {
      body: '#EEF3F7',
      trim: '#2E7D5B',
      steel: '#C4CED8',
      dark: '#38414C',
      floor: '#48505A',
      wood: '#C29563',
      belt: '#246448',
      glass: '#A4DFEC',
      glow: '#3FB950',
      amber: '#FFB74D'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.sky_terminal;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const totalW = gateWidth * S;
  const baseH = 0.052 * S;
  const baseW = totalW + 0.24 * S;
  const baseD = 1.46 * S;
  const laneW = 0.96 * S;
  const pedW = 0.28 * S;
  const pedH = 1.04 * S;
  const pedD = 1.16 * S;
  const pedX = laneW * 0.5 + pedW * 0.5;
  const pillarW = 0.16 * S;
  const pillarD = 0.24 * S;
  const pillarX = totalW * 0.5 - pillarW * 0.5;
  const gantryH = 2.86 * S;
  const headerW = totalW + 0.14 * S;
  const headerH = 0.52 * S;
  const headerD = 0.28 * S;
  const headerY = gantryH - headerH * 0.5;
  const doorW = laneW * 0.5 - 0.026 * S;
  const doorH = 0.86 * S;
  const doorT = 0.022 * S;
  const hingeX = laneW * 0.5 + 0.012 * S;
  const hingeY = baseH + 0.54 * S;
  const hingeZ = -0.06 * S;
  const podiumW = 0.62 * S;
  const podiumH = 1.02 * S;
  const podiumD = 0.64 * S;
  const podiumX = -pillarX - pillarW * 0.5 - podiumW * 0.5 + 0.02 * S;
  const podiumZ = 0.16 * S;

  const L = strictLayout({
    S, totalW, baseH, baseW, baseD, laneW, pedW, pedH, pedD, pedX,
    pillarW, pillarD, pillarX, gantryH, headerW, headerH, headerD, headerY,
    doorW, doorH, doorT, hingeX, hingeY, hingeZ,
    podiumW, podiumH, podiumD, podiumX, podiumZ
  });

  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.4);

  const matFloor = makeMat('mat_gate_floor', 'stone_mineral', {
    color: pal.floor, roughness: 0.88, metalness: 0.04
  });
  const matBody = makeMat('mat_gate_body', 'primary_surface', {
    color: pal.body, roughness: 0.34, metalness: 0.38, hdrMetalness: 0.72, microKind: 'panel_lines'
  });
  const matTrim = makeMat('mat_gate_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.42, metalness: 0.12
  });
  const matSteel = makeMat('mat_gate_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matDark = makeMat('mat_gate_dark', 'metal_hardware', {
    color: pal.dark, roughness: 0.50, metalness: 0.32, hdrMetalness: 0.60
  });
  const matWood = makeMat('mat_gate_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.02
  });
  const matBelt = makeMat('mat_gate_belt', 'cloth_accent', {
    color: pal.belt, roughness: 0.82, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matGlass = makeMat('mat_gate_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.10, metalness: 0.14,
    transparent: true, opacity: 0.40, side: THREE.FrontSide, depthWrite: false
  });
  const matGlow = makeMat('mat_gate_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matGoLed = makeMat('mat_gate_go_led', 'emissive_core', {
    color: '#3FB950', roughness: 0.14, metalness: 0.08,
    emissive: '#3FB950', emissiveIntensity: nightMode ? 1.30 : 0.24,
    dayEmissive: '#3FB950', dayEmissiveIntensity: 0.24,
    nightEmissive: '#3FB950', nightEmissiveIntensity: 1.30
  });

  const matFidsFront = makeCanvasDecal('mat_gate_fids_front', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0F1724';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = pal.trim;
    ctx2d.fillRect(0, 0, 126, h);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('GATE', 22, 54, 86);
    ctx2d.font = 'bold 58px sans-serif';
    ctx2d.fillText('B12', 14, 128, 102);

    ctx2d.fillStyle = '#94A3B8';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('FLIGHT  DESTINATION', 146, 40, 220);
    ctx2d.fillText('STD', 418, 40, 76);

    ctx2d.fillStyle = '#F8FAFC';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.fillText('MY 808  TOKYO', 146, 90, 255);
    ctx2d.fillStyle = pal.amber;
    ctx2d.font = 'bold 32px sans-serif';
    ctx2d.fillText('15:40', 410, 90, 86);

    ctx2d.fillStyle = '#143326';
    ctx2d.fillRect(146, 118, 224, 46);
    ctx2d.strokeStyle = '#3FB950';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(146, 118, 224, 46);
    ctx2d.fillStyle = '#4ADE80';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('NOW BOARDING', 162, 150, 194);

    ctx2d.fillStyle = '#CBD5E1';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('GRP 1-2', 392, 148, 104);
  }, {
    width: 512, height: 192, transparent: false, roughness: 0.22, metalness: 0.08,
    emissive: '#DCEEFF', emissiveIntensity: nightMode ? 0.95 : 0.22,
    dayEmissive: '#DCEEFF', dayEmissiveIntensity: 0.22,
    nightEmissive: '#DCEEFF', nightEmissiveIntensity: 0.95
  });

  const matFidsBack = makeCanvasDecal('mat_gate_fids_back', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#151E2C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.trim;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#F8FAFC';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.fillText('ARRIVALS  |  B12', 42, 96, w - 84);
    ctx2d.fillStyle = '#94A3B8';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText('BAGGAGE CLAIM & TRANSFERS', 42, 142, w - 84);
  }, {
    width: 512, height: 192, transparent: false, roughness: 0.28, metalness: 0.08,
    emissive: '#C8DCF0', emissiveIntensity: nightMode ? 0.65 : 0.14,
    dayEmissive: '#C8DCF0', dayEmissiveIntensity: 0.14,
    nightEmissive: '#C8DCF0', nightEmissiveIntensity: 0.65
  });

  const matScannerDecal = makeCanvasDecal('mat_gate_scanner_ui', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#101822';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(18, 18, w - 36, h - 36);
    ctx2d.fillStyle = '#E2E8F0';
    for (let i = 0; i < 8; i++) {
      const bw = i % 2 === 0 ? 10 : 6;
      ctx2d.fillRect(58 + i * 18, 64, bw, 76);
    }
    ctx2d.fillStyle = '#4ADE80';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('SCAN PASS', 52, 206, 152);
  }, {
    width: 256, height: 256, transparent: false, roughness: 0.18, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 0.90 : 0.25,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.90,
    nightUseAccent: true
  });

  const matMonitorDecal = makeCanvasDecal('mat_gate_monitor_ui', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0D1520';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = pal.trim;
    ctx2d.fillRect(0, 0, w, 30);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.fillText('GATE B12  MANIFEST', 12, 21, w - 24);
    for (let r = 0; r < 4; r++) {
      for (let c = 0; c < 6; c++) {
        ctx2d.fillStyle = (r + c) % 3 === 0 ? '#3FB950' : '#38BDF8';
        ctx2d.fillRect(18 + c * 36, 46 + r * 24, 26, 15);
      }
    }
  }, {
    width: 256, height: 160, transparent: false, roughness: 0.18, metalness: 0.08,
    emissive: '#B8E4FF', emissiveIntensity: nightMode ? 0.85 : 0.22,
    dayEmissive: '#B8E4FF', dayEmissiveIntensity: 0.22,
    nightEmissive: '#B8E4FF', nightEmissiveIntensity: 0.85
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.sky_terminal;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_gate_body) matByName.mat_gate_body.color.set(p.body);
    if (matByName.mat_gate_trim) matByName.mat_gate_trim.color.set(p.trim);
    if (matByName.mat_gate_steel) matByName.mat_gate_steel.color.set(p.steel);
    if (matByName.mat_gate_dark) matByName.mat_gate_dark.color.set(p.dark);
    if (matByName.mat_gate_floor) matByName.mat_gate_floor.color.set(p.floor);
    if (matByName.mat_gate_wood) matByName.mat_gate_wood.color.set(p.wood);
    if (matByName.mat_gate_belt) matByName.mat_gate_belt.color.set(p.belt);
    if (matByName.mat_gate_glass) matByName.mat_gate_glass.color.set(p.glass);
    if (matByName.mat_gate_glow) {
      matByName.mat_gate_glow.color.set(g);
      setDayEmissive(matByName.mat_gate_glow, g, 0.28);
      setNightEmissive(matByName.mat_gate_glow, g, 1.45);
    }
    if (matByName.mat_gate_go_led) {
      setDayEmissive(matByName.mat_gate_go_led, '#3FB950', 0.24);
      setNightEmissive(matByName.mat_gate_go_led, '#3FB950', 1.30);
    }
    if (matByName.mat_gate_fids_front) {
      setDayEmissive(matByName.mat_gate_fids_front, '#DCEEFF', 0.22);
      setNightEmissive(matByName.mat_gate_fids_front, '#DCEEFF', 0.95);
    }
    if (matByName.mat_gate_fids_back) {
      setDayEmissive(matByName.mat_gate_fids_back, '#C8DCF0', 0.14);
      setNightEmissive(matByName.mat_gate_fids_back, '#C8DCF0', 0.65);
    }
    if (matByName.mat_gate_scanner_ui) {
      setDayEmissive(matByName.mat_gate_scanner_ui, g, 0.25);
      setNightEmissive(matByName.mat_gate_scanner_ui, g, 0.90);
    }
    if (matByName.mat_gate_monitor_ui) {
      setDayEmissive(matByName.mat_gate_monitor_ui, '#B8E4FF', 0.22);
      setNightEmissive(matByName.mat_gate_monitor_ui, '#B8E4FF', 0.85);
    }
  });

  // 1. Primary Floor Threshold & Tactile Lane Guide
  const baseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.016 * S, 2, smooth));
  const baseMesh = markNamedPart(makeMesh('gate_floor_threshold', baseGeo, matFloor));
  baseMesh.position.set(0, L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const laneMatGeo = makeRoundedBox(L.laneW - 0.06 * S, 0.012 * S, L.baseD - 0.12 * S, 0.004 * S, 1, 2.5);
  const laneMat = makeMesh('gate_lane_mat', laneMatGeo, matDark);
  laneMat.position.set(0, L.baseH + 0.004 * S, 0);
  animGroup.add(laneMat);
  laneMatGeo.dispose();

  const floorLedGeo = makeRoundedBox(0.024 * S, 0.010 * S, L.pedD * 0.92, 0.003 * S, 1, 2.5);
  for (const sgn of [-1, 1]) {
    const strip = makeMesh(`gate_floor_led_${sgn > 0 ? 'l' : 'r'}`, floorLedGeo, matGlow, false);
    strip.position.set(sgn * (L.laneW * 0.5 - 0.022 * S), L.baseH + 0.008 * S, 0);
    animGroup.add(strip);
  }
  floorLedGeo.dispose();

  const tactileGeo = makeRoundedBox(L.laneW * 0.62, 0.010 * S, 0.032 * S, 0.003 * S, 1, 2.6);
  for (let ti = 0; ti < 4; ti++) {
    const rib = makeMesh(`gate_tactile_rib_${ti + 1}`, tactileGeo, matSteel);
    rib.position.set(0, L.baseH + 0.010 * S, L.baseD * 0.36 - ti * 0.075 * S);
    animGroup.add(rib);
  }
  tactileGeo.dispose();

  // 2. Twin Automated E-Gate Pedestals (Left +X, Right -X)
  const pedGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pedW, L.pedH, L.pedD, 0.036 * S, 2, smooth, 0.96));
  const pedCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pedW + 0.024 * S, 0.042 * S, L.pedD + 0.024 * S, 0.014 * S, 2, 2.45));
  const pedSkirtGeo = makeRoundedBox(L.pedW + 0.030 * S, 0.08 * S, L.pedD + 0.030 * S, 0.014 * S, 1, 2.5);
  const frontBayGeo = makeRecessedPanel(L.pedW * 0.72, L.pedH * 0.56, 0.048 * S, 0.026 * S, 0.026 * S, 0.008 * S, { upAxis: '+z' });
  const rearHatchGeo = makeRecessedPanel(L.pedW * 0.68, L.pedH * 0.44, 0.042 * S, 0.024 * S, 0.022 * S, 0.008 * S, { upAxis: '-z' });
  const sideAccentGeo = makeRoundedBox(0.018 * S, L.pedH * 0.74, L.pedD * 0.74, 0.006 * S, 1, 2.5);
  const statusStripGeo = makeRoundedBox(L.pedW * 0.56, 0.030 * S, 0.018 * S, 0.006 * S, 1, 2.5);
  const sensorEyeGeo = new THREE.CylinderGeometry(0.016 * S, 0.016 * S, 0.018 * S, 10);
  sensorEyeGeo.rotateZ(Math.PI * 0.5);

  let pedLMesh = null;
  let pedRMesh = null;

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const px = sgn * L.pedX;

    const ped = markNamedPart(makeMesh(`gate_pedestal_${tag}`, pedGeo, matBody));
    ped.position.set(px, L.baseH + L.pedH * 0.5 - 0.01 * S, 0);
    animGroup.add(ped);
    if (sgn > 0) pedLMesh = ped; else pedRMesh = ped;

    const skirt = makeMesh(`gate_pedestal_skirt_${tag}`, pedSkirtGeo, matDark);
    skirt.position.set(px, L.baseH + 0.034 * S, 0);
    animGroup.add(skirt);

    const cap = makeMesh(`gate_pedestal_cap_${tag}`, pedCapGeo, matSteel);
    cap.position.set(px, L.baseH + L.pedH + 0.008 * S, 0);
    animGroup.add(cap);

    const frontBay = makeMesh(`gate_pedestal_front_bay_${tag}`, frontBayGeo, matDark);
    frontBay.position.set(px, L.baseH + L.pedH * 0.52, L.pedD * 0.5 + 0.006 * S);
    animGroup.add(frontBay);

    const rearHatch = makeMesh(`gate_pedestal_rear_hatch_${tag}`, rearHatchGeo, matDark);
    rearHatch.position.set(px, L.baseH + L.pedH * 0.48, -L.pedD * 0.5 - 0.004 * S);
    animGroup.add(rearHatch);

    const trimPanel = makeMesh(`gate_pedestal_trim_${tag}`, sideAccentGeo, matTrim);
    trimPanel.position.set(px + sgn * (L.pedW * 0.5 + 0.004 * S), L.baseH + L.pedH * 0.52, 0);
    animGroup.add(trimPanel);

    const frontLed = makeMesh(`gate_pedestal_led_front_${tag}`, statusStripGeo, matGoLed, false);
    frontLed.position.set(px, L.baseH + L.pedH * 0.88, L.pedD * 0.5 + 0.012 * S);
    animGroup.add(frontLed);

    const rearLed = makeMesh(`gate_pedestal_led_rear_${tag}`, statusStripGeo, matGlow, false);
    rearLed.position.set(px, L.baseH + L.pedH * 0.88, -L.pedD * 0.5 - 0.012 * S);
    animGroup.add(rearLed);

    for (const sz of [-0.32, 0.32]) {
      const eye = makeMesh(`gate_optical_sensor_${tag}_${sz > 0 ? 'f' : 'b'}`, sensorEyeGeo, matDark);
      eye.position.set(px - sgn * (L.pedW * 0.5 + 0.002 * S), L.baseH + L.pedH * 0.44, sz * S);
      animGroup.add(eye);
    }
  }
  pedGeo.dispose(); pedCapGeo.dispose(); pedSkirtGeo.dispose();
  frontBayGeo.dispose(); rearHatchGeo.dispose(); sideAccentGeo.dispose();
  statusStripGeo.dispose(); sensorEyeGeo.dispose();

  // Sloped Boarding-Pass Optical Scanner Deck on Right Pedestal (-X, +Z entry end)
  const scannerHoodGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pedW * 0.84, 0.075 * S, 0.26 * S, 0.014 * S, 2, 2.5));
  const scannerHood = markNamedPart(makeMesh('gate_pass_scanner', scannerHoodGeo, matDark));
  scannerHood.position.set(-L.pedX, L.baseH + L.pedH + 0.048 * S, L.pedD * 0.30);
  scannerHood.rotation.x = 0.24;
  animGroup.add(scannerHood);
  scannerHoodGeo.dispose();

  mountSurfaceDecal('gate_scanner_screen', scannerHood, matScannerDecal, [L.pedW * 0.68, 0.19 * S], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 3. Articulated Twin Glass Barrier Doors (door_l_pivot & door_r_pivot — Zeroed Rest Pose)
  const hingeBarrelGeo = makeLatheProfile([
    [0, -L.doorH * 0.42],
    [0.026 * S, -L.doorH * 0.42],
    [0.026 * S, L.doorH * 0.42],
    [0, L.doorH * 0.42]
  ], 12);
  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, 0.072 * S, L.doorT + 0.020 * S, 0.008 * S, 1, 2.6));
  const doorGlassGeo = makeRoundedBox(L.doorW, L.doorH, L.doorT, 0.010 * S, 2, 2.5);
  const doorEdgeGeo = makeRoundedBox(0.016 * S, L.doorH * 0.84, L.doorT + 0.006 * S, 0.004 * S, 1, 2.5);

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const pivot = markNamedPart(mountPivotAtLocal(`door_${tag}_pivot`, animGroup, [sgn * L.hingeX, L.hingeY, L.hingeZ], {
      role: 'gate_barrier_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: sgn > 0 ? { y: [-88, 0] } : { y: [0, 88] },
      defaultOpenRatio: openAmount
    }));
    const openAngle = sgn > 0 ? -openAmount * 1.42 : openAmount * 1.42;
    const offset = makeOffsetGroup(pivot, `door_${tag}_offset`, { rot: [0, openAngle, 0] });

    const barrel = makeMesh(`gate_hinge_barrel_${tag}`, hingeBarrelGeo, matSteel);
    offset.add(barrel);

    const glassWing = markNamedPart(makeMesh(`gate_barrier_glass_${tag}`, doorGlassGeo, matGlass, false));
    glassWing.position.set(-sgn * (L.doorW * 0.5 + 0.010 * S), 0, 0);
    offset.add(glassWing);

    const edgeLed = makeMesh(`gate_barrier_edge_led_${tag}`, doorEdgeGeo, matGlow, false);
    edgeLed.position.set(-sgn * (L.doorW + 0.004 * S), 0, 0);
    offset.add(edgeLed);

    for (const cy of [-L.doorH * 0.30, L.doorH * 0.30]) {
      const clampMesh = makeMesh(`gate_barrier_clamp_${tag}_${cy > 0 ? 't' : 'b'}`, clampGeo, matSteel);
      clampMesh.position.set(-sgn * 0.046 * S, cy, 0);
      offset.add(clampMesh);
    }
  }
  hingeBarrelGeo.dispose(); clampGeo.dispose(); doorGlassGeo.dispose(); doorEdgeGeo.dispose();

  // 4. Overhead Arch Gantry, Pillars, Cross-Braces & FIDS Display Board
  const pillarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pillarW, L.gantryH - L.baseH, L.pillarD, 0.024 * S, 2, smooth));
  const collarGeo = makeRoundedBox(L.pillarW + 0.05 * S, 0.12 * S, L.pillarD + 0.05 * S, 0.016 * S, 1, 2.5);
  const sideCubeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, L.headerH * 0.82, L.headerD + 0.04 * S, 0.020 * S, 2, 2.45));

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const colX = sgn * L.pillarX;

    const pillar = markNamedPart(makeMesh(`gate_gantry_pillar_${tag}`, pillarGeo, matBody));
    pillar.position.set(colX, L.baseH + (L.gantryH - L.baseH) * 0.5 - 0.01 * S, -0.06 * S);
    animGroup.add(pillar);

    const collar = makeMesh(`gate_pillar_collar_${tag}`, collarGeo, matDark);
    collar.position.set(colX, L.baseH + 0.055 * S, -0.06 * S);
    animGroup.add(collar);

    const tieBar = makeStrutBetween(
      `gate_pillar_tie_${tag}`,
      [colX, L.baseH + L.pedH * 0.72, -0.06 * S],
      [sgn * L.pedX, L.baseH + L.pedH * 0.72, -0.06 * S],
      0.024 * S,
      matSteel,
      { embed: 0.025 * S, parent: animGroup }
    );
    tieBar.castShadow = true;

    const lowerTie = makeStrutBetween(
      `gate_pillar_lower_tie_${tag}`,
      [colX, L.baseH + L.pedH * 0.24, -0.06 * S],
      [sgn * L.pedX, L.baseH + L.pedH * 0.24, -0.06 * S],
      0.020 * S,
      matDark,
      { embed: 0.025 * S, parent: animGroup }
    );
    lowerTie.castShadow = true;

    const sideCube = makeMesh(`gate_number_pod_${tag}`, sideCubeGeo, matTrim);
    sideCube.position.set(sgn * (L.headerW * 0.5 + 0.04 * S), L.headerY, -0.06 * S);
    animGroup.add(sideCube);
  }
  pillarGeo.dispose(); collarGeo.dispose(); sideCubeGeo.dispose();

  const headerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headerW, L.headerH, L.headerD, 0.032 * S, 2, smooth));
  const headerMesh = markNamedPart(makeMesh('gate_overhead_gantry', headerGeo, matDark));
  headerMesh.position.set(0, L.headerY, -0.06 * S);
  animGroup.add(headerMesh);
  headerGeo.dispose();

  const crownGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headerW - 0.08 * S, 0.056 * S, L.headerD - 0.06 * S, 0.014 * S, 2, 2.5));
  const crown = makeMesh('gate_gantry_crown', crownGeo, matSteel);
  crown.position.set(0, L.headerY + L.headerH * 0.5 + 0.022 * S, -0.06 * S);
  animGroup.add(crown);
  crownGeo.dispose();

  const fidsFrameGeo = makeRecessedPanel(L.headerW * 0.86, L.headerH * 0.78, 0.056 * S, 0.028 * S, 0.028 * S, 0.010 * S, { upAxis: '+z' });
  const fidsFrame = markNamedPart(makeMesh('gate_fids_bezel_front', fidsFrameGeo, matSteel));
  fidsFrame.position.set(0, L.headerY, -0.06 * S + L.headerD * 0.5 + 0.008 * S);
  animGroup.add(fidsFrame);
  fidsFrameGeo.dispose();

  mountSurfaceDecal('gate_fids_screen_front', fidsFrame, matFidsFront, [L.headerW * 0.80, L.headerH * 0.66], {
    face: '+z',
    insideRecess: true,
    recessDepth: 0.022 * S,
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const rearSignGeo = makeRecessedPanel(L.headerW * 0.76, L.headerH * 0.70, 0.048 * S, 0.026 * S, 0.022 * S, 0.008 * S, { upAxis: '-z' });
  const rearSign = markNamedPart(makeMesh('gate_fids_bezel_back', rearSignGeo, matSteel));
  rearSign.position.set(0, L.headerY, -0.06 * S - L.headerD * 0.5 - 0.006 * S);
  animGroup.add(rearSign);
  rearSignGeo.dispose();

  mountSurfaceDecal('gate_fids_screen_back', rearSign, matFidsBack, [L.headerW * 0.70, L.headerH * 0.58], {
    face: '-z',
    insideRecess: true,
    recessDepth: 0.018 * S,
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Top-Down Architectural Detail: Roof Louvers & Overhead CCTV Dome
  const louverGeo = makeRoundedBox(0.32 * S, 0.020 * S, L.headerD * 0.52, 0.005 * S, 1, 2.5);
  for (const lx of [-0.52, 0.52]) {
    const louver = makeMesh(`gate_roof_louver_${lx > 0 ? 'l' : 'r'}`, louverGeo, matDark);
    louver.position.set(lx * S, L.headerY + L.headerH * 0.5 + 0.052 * S, -0.06 * S);
    animGroup.add(louver);
  }
  louverGeo.dispose();

  const camBase = makeMesh('gate_cctv_mount', makeLatheProfile([[0, 0], [0.052 * S, 0], [0.046 * S, 0.032 * S], [0, 0.032 * S]], 12), matDark);
  camBase.position.set(0.36 * S, L.headerY - L.headerH * 0.5 - 0.026 * S, 0.02 * S);
  const camDome = makeMesh('gate_cctv_dome', new THREE.SphereGeometry(0.038 * S, 12, 8, 0, Math.PI * 2, Math.PI * 0.5, Math.PI * 0.5), matGlass, false);
  camDome.position.set(0.36 * S, L.headerY - L.headerH * 0.5 - 0.024 * S, 0.02 * S);
  animGroup.add(camBase, camDome);

  const overheadLedGeo = makeRoundedBox(L.laneW * 0.72, 0.018 * S, 0.036 * S, 0.005 * S, 1, 2.5);
  const overheadLed = makeMesh('gate_overhead_lane_led', overheadLedGeo, matGlow, false);
  overheadLed.position.set(0, L.headerY - L.headerH * 0.5 - 0.006 * S, -0.06 * S);
  animGroup.add(overheadLed);
  overheadLedGeo.dispose();

  // 5. Asymmetric Side Gate-Agent Podium & Front Queue Stanchions (hasAgentPodium)
  if (hasAgentPodium) {
    const podBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.podiumW, L.podiumH, L.podiumD, 0.032 * S, 2, smooth, 0.96));
    const podium = markNamedPart(makeMesh('gate_agent_podium', podBaseGeo, matBody));
    podium.position.set(L.podiumX, L.podiumH * 0.5, L.podiumZ);
    animGroup.add(podium);
    podBaseGeo.dispose();

    const podTopGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.podiumW + 0.05 * S, 0.048 * S, L.podiumD + 0.05 * S, 0.014 * S, 2, 2.45));
    const podTop = makeMesh('gate_podium_countertop', podTopGeo, matSteel);
    podTop.position.set(L.podiumX, L.podiumH + 0.016 * S, L.podiumZ);
    animGroup.add(podTop);
    podTopGeo.dispose();

    const podWoodGeo = makeRoundedBox(L.podiumW * 0.80, L.podiumH * 0.68, 0.024 * S, 0.008 * S, 1, 2.5);
    const podWood = makeMesh('gate_podium_wood_inlay', podWoodGeo, matWood);
    podWood.position.set(L.podiumX, L.podiumH * 0.50, L.podiumZ + L.podiumD * 0.5 + 0.006 * S);
    animGroup.add(podWood);
    podWoodGeo.dispose();

    const podRearGeo = makeRecessedPanel(L.podiumW * 0.72, L.podiumH * 0.52, 0.04 * S, 0.024 * S, 0.024 * S, 0.008 * S, { upAxis: '-z' });
    const podRear = makeMesh('gate_podium_rear_bay', podRearGeo, matDark);
    podRear.position.set(L.podiumX, L.podiumH * 0.44, L.podiumZ - L.podiumD * 0.5 - 0.004 * S);
    animGroup.add(podRear);
    podRearGeo.dispose();

    // Angled Agent Monitor + Stand
    const monStand = makeStrutBetween(
      'gate_monitor_stand',
      [L.podiumX - 0.08 * S, L.podiumH + 0.03 * S, L.podiumZ - 0.06 * S],
      [L.podiumX - 0.08 * S, L.podiumH + 0.24 * S, L.podiumZ - 0.10 * S],
      0.018 * S,
      matDark,
      { embed: 0.015 * S, parent: animGroup }
    );
    monStand.castShadow = true;

    const monGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.34 * S, 0.22 * S, 0.028 * S, 0.008 * S, 2, 2.5));
    const monitor = markNamedPart(makeMesh('gate_agent_monitor', monGeo, matDark));
    monitor.position.set(L.podiumX - 0.08 * S, L.podiumH + 0.27 * S, L.podiumZ - 0.08 * S);
    monitor.rotation.set(-0.22, 0.26, 0);
    animGroup.add(monitor);
    monGeo.dispose();

    mountSurfaceDecal('gate_monitor_screen', monitor, matMonitorDecal, [0.30 * S, 0.18 * S], {
      face: '-z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    // Gooseneck PA Announcement Microphone
    const micBase = makeMesh('gate_pa_mic_base', makeLatheProfile([[0, 0], [0.042 * S, 0], [0.034 * S, 0.022 * S], [0, 0.022 * S]], 10), matDark);
    micBase.position.set(L.podiumX + 0.16 * S, L.podiumH + 0.038 * S, L.podiumZ + 0.04 * S);
    animGroup.add(micBase);

    const micNeckGeo = makeTaperedTube([
      [L.podiumX + 0.16 * S, L.podiumH + 0.05 * S, L.podiumZ + 0.04 * S],
      [L.podiumX + 0.16 * S, L.podiumH + 0.22 * S, L.podiumZ + 0.01 * S],
      [L.podiumX + 0.12 * S, L.podiumH + 0.28 * S, L.podiumZ - 0.08 * S]
    ], [0.007 * S, 0.006 * S, 0.006 * S], 10, 8);
    animGroup.add(makeMesh('gate_pa_mic_neck', micNeckGeo, matDark));
    micNeckGeo.dispose();

    const micHead = makeMesh('gate_pa_mic_head', new THREE.SphereGeometry(0.018 * S, 10, 8), matSteel);
    micHead.position.set(L.podiumX + 0.12 * S, L.podiumH + 0.28 * S, L.podiumZ - 0.09 * S);
    animGroup.add(micHead);

    // Front Queue Stanchions + Retractable Divider Belts
    const stBaseGeo = makeLatheProfile([[0, 0], [0.14 * S, 0], [0.14 * S, 0.024 * S], [0.04 * S, 0.046 * S], [0, 0.046 * S]], 14);
    const stPostGeo = makeLatheProfile([[0, 0], [0.024 * S, 0], [0.024 * S, 0.86 * S], [0.032 * S, 0.88 * S], [0.032 * S, 0.94 * S], [0, 0.95 * S]], 12);
    const stZ = L.baseD * 0.5 + 0.48 * S;

    for (const sgn of [-1, 1]) {
      const tag = sgn > 0 ? 'l' : 'r';
      const sx = sgn * (L.laneW * 0.5 + 0.16 * S);

      const stBase = makeMesh(`gate_stanchion_base_${tag}`, stBaseGeo, matDark);
      stBase.position.set(sx, 0, stZ);
      const stPost = makeMesh(`gate_stanchion_post_${tag}`, stPostGeo, matSteel);
      stPost.position.set(sx, 0.032 * S, stZ);
      animGroup.add(stBase, stPost);

      const beltLen = Math.hypot(sx - sgn * L.pedX, stZ - L.pedD * 0.46);
      const beltGeo = makeRoundedBox(0.010 * S, 0.052 * S, beltLen, 0.003 * S, 1, 2.5);
      const belt = makeMesh(`gate_queue_belt_${tag}`, beltGeo, matBelt);
      belt.position.set((sx + sgn * L.pedX) * 0.5, 0.88 * S, (stZ + L.pedD * 0.46) * 0.5);
      belt.rotation.y = Math.atan2(sx - sgn * L.pedX, stZ - L.pedD * 0.46);
      animGroup.add(belt);
      beltGeo.dispose();
    }
    stBaseGeo.dispose(); stPostGeo.dispose();
  }

  // 6. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.baseH + 0.02 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [-L.pedX, L.baseH + L.pedH + 0.08 * S, L.pedD * 0.30], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('top_stack', animGroup, [0, L.headerY + L.headerH * 0.5 + 0.06 * S, -0.06 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  if (hasAgentPodium) {
    addSocket('slot_2', animGroup, [L.podiumX, L.podiumH + 0.04 * S, L.podiumZ + 0.14 * S], [0, 0, 0], {
      accepts: ['prop_small', 'pickup']
    });
  }

  addAutoCollider(baseMesh, { name: 'col_gate_threshold', type: 'box', parentNode: animGroup, layer: 'prop' });
  if (pedLMesh) addAutoCollider(pedLMesh, { name: 'col_gate_pedestal_l', type: 'box', parentNode: animGroup, layer: 'prop' });
  if (pedRMesh) addAutoCollider(pedRMesh, { name: 'col_gate_pedestal_r', type: 'box', parentNode: animGroup, layer: 'prop' });
  addAutoCollider(headerMesh, { name: 'col_gate_gantry', type: 'box', parentNode: animGroup, layer: 'architecture' });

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