// Asset: airport_barrier_gate | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Airport tarmac & checkpoint boom barrier gate with articulated counterweighted lever arm, RFID kiosk, and optional safety skirt & rest post.
// Rig: hinge_mechanism (lever_pivot +Z lift 0..82 deg) | Align: bottom-only | 4-View PBR & Night Emissive Ready

export const meta = {
  id: 'airport_barrier_gate',
  name: 'Airport Barrier Gate',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.85,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: [
    'placeable_floor',
    'interactive_trigger',
    'access_barrier',
    'night_illuminated',
    'customizable_colorway'
  ],
  sceneTags: ['airport', 'barrier', 'gate', 'security', 'checkpoint', 'trigger', 'traffic', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'RFID card reader pad on the side access pedestal for badge pickups or scan VFX',
    top_stack: 'Top housing deck beside the warning strobe for mounting a CCTV camera or sensor',
    slot_1: 'Boom arm tip anchor for attaching a clearance flag or status indicator'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'airport_amber',
      options: ['airport_amber', 'tarmac_red', 'customs_blue']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boomLength: {
      type: 'number',
      group: 'proportion',
      default: 2.4,
      min: 1.6,
      max: 3.2,
      step: 0.2
    },
    hasSkirtAndRest: {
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
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Tarmac Amber Checkpoint',
      values: {
        colorway: 'airport_amber',
        accentColor: '',
        boomLength: 2.4,
        hasSkirtAndRest: true,
        openAmount: 0.0,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Service Lane Gate',
      values: {
        colorway: 'tarmac_red',
        accentColor: '',
        boomLength: 1.6,
        hasSkirtAndRest: false,
        openAmount: 0.0,
        nightMode: false,
        scale: 0.85
      }
    },
    grand_max: {
      label: 'Wide Cargo Bay Barrier',
      values: {
        colorway: 'customs_blue',
        accentColor: '',
        boomLength: 3.2,
        hasSkirtAndRest: true,
        openAmount: 0.6,
        nightMode: false,
        scale: 1.15
      }
    },
    night_or_state: {
      label: 'Night Tarmac Open Gate',
      values: {
        colorway: 'airport_amber',
        accentColor: '#00E5FF',
        boomLength: 2.6,
        hasSkirtAndRest: true,
        openAmount: 0.8,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Express Red Boom Gate',
      values: {
        colorway: 'tarmac_red',
        accentColor: '#FF9E2C',
        boomLength: 2.2,
        hasSkirtAndRest: false,
        openAmount: 0.5,
        nightMode: false,
        scale: 1.05
      }
    }
  },
  relatedAssets: [
    'airport_security_booth',
    'tarmac_warning_beacon',
    'rfid_access_kiosk',
    'airport_wheel_chock'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['airport_amber', 'tarmac_red', 'customs_blue'], 'airport_amber');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boomLength = clamp(options.boomLength, 1.6, 3.2, 2.4);
  const hasSkirtAndRest = options.hasSkirtAndRest !== undefined ? Boolean(options.hasSkirtAndRest) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, boomLength, hasSkirtAndRest, openAmount, nightMode, scale: scaleVal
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
    airport_amber: {
      housing: '#E6A117',
      stripe: '#D9363E',
      trim: '#2E333B',
      steel: '#B8C4D0',
      concrete: '#7A828E',
      boomWhite: '#F2F5F8',
      glow: '#FF9E2C'
    },
    tarmac_red: {
      housing: '#C93B4B',
      stripe: '#E6A117',
      trim: '#2A2F38',
      steel: '#BCC7D4',
      concrete: '#767E8A',
      boomWhite: '#F4F6F9',
      glow: '#FF3B6B'
    },
    customs_blue: {
      housing: '#2F6FD6',
      stripe: '#D9363E',
      trim: '#2C323B',
      steel: '#C0CBD6',
      concrete: '#7C8490',
      boomWhite: '#F0F4F8',
      glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.airport_amber;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const boomLen = boomLength * S;
  const cabX = -boomLen * 0.34;
  const plinthH = 0.08 * S;
  const cabW = 0.44 * S;
  const cabH = 1.06 * S;
  const cabD = 0.44 * S;
  const plinthW = cabW + 0.16 * S;
  const plinthD = cabD + 0.16 * S;
  const capH = 0.075 * S;
  const capTopY = plinthH + cabH + capH;
  const pivotX = cabX + cabW * 0.14;
  const pivotY = plinthH + cabH * 0.74;
  const pivotZ = cabD * 0.5 + 0.068 * S;
  const boomH = 0.088 * S;
  const boomThick = 0.044 * S;
  const rHub = 0.092 * S;
  const rBeacon = 0.056 * S;
  const kioskX = cabX - cabW * 0.5 - 0.24 * S;
  const kioskZ = -0.02 * S;
  const kioskH = 1.12 * S;
  const restX = pivotX + boomLen * 0.88;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.45);

  const L = strictLayout({
    S, boomLen, cabX, plinthH, cabW, cabH, cabD, plinthW, plinthD,
    capH, capTopY, pivotX, pivotY, pivotZ, boomH, boomThick,
    rHub, rBeacon, kioskX, kioskZ, kioskH, restX, smooth, hasSkirtAndRest
  });

  const matHousing = makeMat('mat_gate_housing', 'primary_surface', {
    color: pal.housing,
    roughness: 0.42,
    metalness: 0.16,
    hdrMetalness: 0.34,
    microKind: 'panel_lines',
    weathering: 'subtle'
  });
  const matTrimDark = makeMat('mat_gate_trim_dark', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.82,
    metalness: 0.06,
    microKind: 'rubber',
    weathering: 'subtle'
  });
  const matConcrete = makeMat('mat_gate_concrete', 'stone_mineral', {
    color: pal.concrete,
    roughness: 0.90,
    metalness: 0.02,
    weathering: 'subtle'
  });
  const matSteel = makeMat('mat_gate_steel', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matBoomWhite = makeMat('mat_gate_boom_white', 'primary_surface', {
    color: pal.boomWhite,
    roughness: 0.36,
    metalness: 0.08
  });
  const matBoomStripe = makeMat('mat_gate_boom_stripe', 'secondary_trim', {
    color: pal.stripe,
    roughness: 0.34,
    metalness: 0.06
  });
  const matGlass = makeMat('mat_gate_glass', 'glass_clear', {
    color: '#D8F0FF',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.40,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matBeaconGlow = makeMat('mat_gate_beacon', 'emissive_core', {
    color: glowHex,
    roughness: 0.12,
    metalness: 0.08,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.55 : 0.28,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.airport_amber;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_gate_housing) matByName.mat_gate_housing.color.set(p.housing);
    if (matByName.mat_gate_trim_dark) matByName.mat_gate_trim_dark.color.set(p.trim);
    if (matByName.mat_gate_steel) matByName.mat_gate_steel.color.set(p.steel);
    if (matByName.mat_gate_concrete) matByName.mat_gate_concrete.color.set(p.concrete);
    if (matByName.mat_gate_boom_white) matByName.mat_gate_boom_white.color.set(p.boomWhite);
    if (matByName.mat_gate_boom_stripe) matByName.mat_gate_boom_stripe.color.set(p.stripe);
    if (matByName.mat_gate_beacon) {
      matByName.mat_gate_beacon.color.set(gHex);
      setDayEmissive(matByName.mat_gate_beacon, gHex, 0.28);
      setNightEmissive(matByName.mat_gate_beacon, gHex, 1.55);
    }
  });

  // 1. Concrete Anchor Plinth & Corner Bolts
  const plinthGeo = makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.022 * S, 2, L.smooth);
  const plinthMesh = markNamedPart(makeMesh('gate_concrete_plinth', plinthGeo, matConcrete));
  plinthMesh.position.set(L.cabX, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const boltGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.026 * S, 0.036 * S, 0.008 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bolt = makeMesh(`gate_plinth_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matSteel);
      bolt.position.set(L.cabX + sx * (L.plinthW * 0.42), L.plinthH + 0.010 * S, sz * (L.plinthD * 0.42));
      animGroup.add(bolt);
    }
  }
  boltGeo.dispose();

  // 2. Main Motorized Barrier Cabinet, Top Rain Hood & Collar
  const cabGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW, L.cabH, L.cabD, 0.036 * S, 2, L.smooth, 0.96));
  const cabMesh = markNamedPart(makeMesh('gate_motor_cabinet', cabGeo, matHousing));
  cabMesh.position.set(L.cabX, L.plinthH + L.cabH * 0.5 - 0.006 * S, 0);
  animGroup.add(cabMesh);
  cabGeo.dispose();

  const skirtCollarGeo = makeRoundedBox(L.cabW + 0.032 * S, 0.068 * S, L.cabD + 0.032 * S, 0.016 * S, 1, L.smooth);
  const skirtCollar = makeMesh('gate_cabinet_base_collar', skirtCollarGeo, matTrimDark);
  skirtCollar.position.set(L.cabX, L.plinthH + 0.030 * S, 0);
  animGroup.add(skirtCollar);
  skirtCollarGeo.dispose();

  const topCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.044 * S, L.capH, L.cabD + 0.044 * S, 0.024 * S, 2, L.smooth, 0.92));
  const topCap = markNamedPart(makeMesh('gate_cabinet_top_cap', topCapGeo, matTrimDark));
  topCap.position.set(L.cabX, L.plinthH + L.cabH + L.capH * 0.42, 0);
  animGroup.add(topCap);
  topCapGeo.dispose();

  // Front Recessed Access Door & Chrome Latch
  const frontDoorGeo = makeRecessedPanel(L.cabW * 0.74, L.cabH * 0.50, 0.032 * S, 0.028 * S, 0.018 * S, 0.008 * S, { upAxis: '+z' });
  const frontDoor = markNamedPart(makeMesh('gate_front_service_panel', frontDoorGeo, matTrimDark));
  frontDoor.position.set(L.cabX, L.plinthH + L.cabH * 0.34, L.cabD * 0.5 + 0.004 * S);
  animGroup.add(frontDoor);
  frontDoorGeo.dispose();

  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.095 * S, 0.022 * S, 0.006 * S, 1, 2.8));
  const latch = makeMesh('gate_service_latch', latchGeo, matSteel);
  latch.position.set(L.cabX - L.cabW * 0.24, L.plinthH + L.cabH * 0.36, L.cabD * 0.5 + 0.022 * S);
  animGroup.add(latch);
  latchGeo.dispose();

  // Rear 3/4 Polish: Recessed Cooling Louver Bay & Armored Conduit
  const rearBayGeo = makeRecessedPanel(L.cabW * 0.72, L.cabH * 0.44, 0.030 * S, 0.026 * S, 0.018 * S, 0.008 * S, { upAxis: '-z' });
  const rearBay = markNamedPart(makeMesh('gate_rear_vent_bay', rearBayGeo, matTrimDark));
  rearBay.position.set(L.cabX, L.plinthH + L.cabH * 0.56, -L.cabD * 0.5 - 0.004 * S);
  animGroup.add(rearBay);
  rearBayGeo.dispose();

  const louverGeo = makeRoundedBox(L.cabW * 0.56, 0.022 * S, 0.026 * S, 0.005 * S, 1, 2.6);
  for (let i = 0; i < 4; i++) {
    const louver = makeMesh(`gate_rear_louver_${i + 1}`, louverGeo, matSteel);
    louver.position.set(L.cabX, L.plinthH + L.cabH * (0.43 + i * 0.082), -L.cabD * 0.5 - 0.012 * S);
    louver.rotation.x = 0.28;
    animGroup.add(louver);
  }
  louverGeo.dispose();

  const rearPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW * 0.62, L.cabH * 0.18, 0.020 * S, 0.006 * S, 1, 2.6));
  const rearPlate = makeMesh('gate_rear_breaker_plate', rearPlateGeo, matSteel);
  rearPlate.position.set(L.cabX, L.plinthH + L.cabH * 0.20, -L.cabD * 0.5 - 0.006 * S);
  animGroup.add(rearPlate);
  rearPlateGeo.dispose();

  // 3. Top Warning Strobe Beacon & Asymmetric Comms Antenna
  const beaconPedGeo = makeLatheProfile([
    [0, 0],
    [L.rBeacon * 1.32, 0],
    [L.rBeacon * 1.32, 0.028 * S],
    [L.rBeacon * 1.08, 0.044 * S],
    [0, 0.044 * S]
  ], 14);
  const beaconPed = markNamedPart(makeMesh('gate_beacon_pedestal', beaconPedGeo, matSteel));
  beaconPed.position.set(L.cabX + L.cabW * 0.20, L.capTopY - 0.010 * S, 0);
  animGroup.add(beaconPed);
  beaconPedGeo.dispose();

  const beaconCoreGeo = makeLatheProfile([
    [0, 0],
    [L.rBeacon * 0.68, 0],
    [L.rBeacon * 0.72, 0.068 * S],
    [L.rBeacon * 0.42, 0.096 * S],
    [0, 0.104 * S]
  ], 12);
  const beaconCore = markNamedPart(makeMesh('gate_beacon_led_core', beaconCoreGeo, matBeaconGlow, false));
  beaconCore.position.set(L.cabX + L.cabW * 0.20, L.capTopY + 0.028 * S, 0);
  animGroup.add(beaconCore);
  beaconCoreGeo.dispose();

  const beaconDomeGeo = makeLatheProfile([
    [0, 0],
    [L.rBeacon * 1.04, 0],
    [L.rBeacon * 1.04, 0.082 * S],
    [L.rBeacon * 0.86, 0.122 * S],
    [L.rBeacon * 0.46, 0.142 * S],
    [0, 0.148 * S]
  ], 16);
  const beaconDome = makeMesh('gate_beacon_glass_dome', beaconDomeGeo, matGlass, false);
  beaconDome.position.set(L.cabX + L.cabW * 0.20, L.capTopY + 0.026 * S, 0);
  animGroup.add(beaconDome);
  beaconDomeGeo.dispose();

  const antennaBaseGeo = makeLatheProfile([
    [0, 0],
    [0.032 * S, 0],
    [0.032 * S, 0.024 * S],
    [0.018 * S, 0.042 * S],
    [0, 0.042 * S]
  ], 10);
  const antennaBase = makeMesh('gate_comms_antenna_base', antennaBaseGeo, matSteel);
  antennaBase.position.set(L.cabX - L.cabW * 0.30, L.capTopY - 0.008 * S, -L.cabD * 0.24);
  animGroup.add(antennaBase);
  antennaBaseGeo.dispose();

  const antennaMastGeo = makeTaperedTube([
    [L.cabX - L.cabW * 0.30, L.capTopY + 0.024 * S, -L.cabD * 0.24],
    [L.cabX - L.cabW * 0.31, L.capTopY + 0.22 * S, -L.cabD * 0.25],
    [L.cabX - L.cabW * 0.32, L.capTopY + 0.42 * S, -L.cabD * 0.26]
  ], [0.011 * S, 0.007 * S, 0.004 * S], 8, 8);
  const antennaMast = makeMesh('gate_comms_antenna_mast', antennaMastGeo, matTrimDark);
  animGroup.add(antennaMast);
  antennaMastGeo.dispose();

  // Front Cabinet Airport Access Signage Decal
  const matSignDecal = makeCanvasDecal('mat_gate_sign_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1C222B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#E6A117';
    ctx2d.fillRect(10, 10, w - 20, 44);
    ctx2d.fillStyle = '#1C222B';
    for (let x = -40; x < w; x += 48) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 10);
      ctx2d.lineTo(x + 22, 10);
      ctx2d.lineTo(x + 6, 54);
      ctx2d.lineTo(x - 16, 54);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.strokeStyle = '#DCE4EC';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('AIRPORT GATE', w * 0.5, 118, w - 48);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.fillText('AUTHORIZED ONLY', w * 0.5, 166, w - 48);
    ctx2d.fillStyle = '#94A3B8';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText('STOP & SCAN ID', w * 0.5, 212, w - 48);
  }, { width: 512, height: 256, roughness: 0.34, metalness: 0.10 });

  mountSurfaceDecal('gate_front_signage', frontDoor, matSignDecal, [L.cabW * 0.56, L.cabH * 0.24], {
    face: '+z',
    offsetUV: [0.02 * S, 0.0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 4. Side RFID Access & Intercom Pedestal (Asymmetric Secondary Focal)
  const kioskBaseGeo = makeRoundedBox(0.24 * S, 0.055 * S, 0.24 * S, 0.014 * S, 1, L.smooth);
  const kioskBase = makeMesh('gate_rfid_base', kioskBaseGeo, matConcrete);
  kioskBase.position.set(L.kioskX, 0.0275 * S, L.kioskZ);
  animGroup.add(kioskBase);
  kioskBaseGeo.dispose();

  const kioskPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, L.kioskH * 0.78, 0.11 * S, 0.018 * S, 1, L.smooth));
  const kioskPost = markNamedPart(makeMesh('gate_rfid_post', kioskPostGeo, matTrimDark));
  kioskPost.position.set(L.kioskX, 0.045 * S + L.kioskH * 0.39, L.kioskZ);
  animGroup.add(kioskPost);
  kioskPostGeo.dispose();

  const kioskHeadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, 0.28 * S, 0.16 * S, 0.022 * S, 2, L.smooth));
  const kioskHead = markNamedPart(makeMesh('gate_rfid_head', kioskHeadGeo, matHousing));
  kioskHead.position.set(L.kioskX, L.kioskH * 0.90, L.kioskZ + 0.02 * S);
  kioskHead.rotation.x = -0.22;
  animGroup.add(kioskHead);
  kioskHeadGeo.dispose();

  const kioskLedBar = makeMesh('gate_rfid_status_led', makeRoundedBox(0.13 * S, 0.018 * S, 0.016 * S, 0.005 * S, 1, 2.6), matBeaconGlow, false);
  kioskLedBar.position.set(L.kioskX, L.kioskH * 0.99, L.kioskZ + 0.104 * S);
  kioskLedBar.rotation.x = -0.22;
  animGroup.add(kioskLedBar);

  const matRfidScreen = makeCanvasDecal('mat_gate_rfid_screen', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0F172A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#38BDF8';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 10;
    for (const r of [24, 46, 68]) {
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.44, r, -Math.PI * 0.72, -Math.PI * 0.28);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#E2E8F0';
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('TAP BADGE', w * 0.5, h * 0.76, w - 36);
    ctx2d.fillStyle = '#3FB950';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText('RFID READY', w * 0.5, h * 0.90, w - 36);
  }, {
    width: 256,
    height: 256,
    transparent: false,
    roughness: 0.18,
    metalness: 0.08,
    dayEmissive: '#00E5FF',
    dayEmissiveIntensity: 0.18,
    nightEmissive: '#00E5FF',
    nightEmissiveIntensity: 0.95
  });
  mountSurfaceDecal('gate_rfid_screen_decal', kioskHead, matRfidScreen, [0.14 * S, 0.16 * S], {
    face: '+z',
    offsetUV: [0, -0.015 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Armored Power Conduit Bridging Cabinet and RFID Kiosk
  const conduitGeo = makeTaperedTube([
    [L.cabX - L.cabW * 0.44, L.plinthH + 0.14 * S, L.kioskZ],
    [L.cabX - L.cabW * 0.5 - 0.11 * S, L.plinthH + 0.09 * S, L.kioskZ],
    [L.kioskX + 0.04 * S, 0.12 * S, L.kioskZ]
  ], 0.022 * S, 10, 8);
  const conduitMesh = makeMesh('gate_rfid_conduit', conduitGeo, matTrimDark);
  animGroup.add(conduitMesh);
  conduitGeo.dispose();

  // 5. Mechanical Pivot Hub Housing & Articulated Boom Lever (`lever_pivot`)
  const mountFlangeGeo = makeLatheProfile([
    [0, 0],
    [L.rHub * 1.18, 0],
    [L.rHub * 1.18, 0.036 * S],
    [L.rHub * 0.88, 0.064 * S],
    [0, 0.064 * S]
  ], 16);
  mountFlangeGeo.rotateX(Math.PI * 0.5);
  const mountFlange = markNamedPart(makeMesh('gate_axle_housing', mountFlangeGeo, matSteel));
  mountFlange.position.set(L.pivotX, L.pivotY, L.cabD * 0.5 - 0.010 * S);
  animGroup.add(mountFlange);
  mountFlangeGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.pivotX, L.pivotY, L.pivotZ], {
    role: 'boom_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [0, 82] },
    defaultOpenRatio: openAmount
  }));
  const boomOffset = makeOffsetGroup(leverPivot, 'boom_open_offset', { rot: [0, 0, openAmount * 1.431] });

  // Hub Clamp Plate & Counterweight Arm
  const hubClampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.15 * S, 0.068 * S, 0.018 * S, 2, L.smooth));
  const hubClamp = markNamedPart(makeMesh('gate_boom_hub_clamp', hubClampGeo, matSteel));
  hubClamp.position.set(0.02 * S, 0, 0);
  boomOffset.add(hubClamp);
  hubClampGeo.dispose();

  const counterWeightGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.12 * S, 0.062 * S, 0.016 * S, 1, L.smooth));
  const counterWeight = markNamedPart(makeMesh('gate_boom_counterweight', counterWeightGeo, matTrimDark));
  counterWeight.position.set(-0.18 * S, 0, 0);
  boomOffset.add(counterWeight);
  counterWeightGeo.dispose();

  // Main Boom Arm Beam
  const boomGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boomLen, L.boomH, L.boomThick, 0.014 * S, 1, L.smooth));
  const boomMain = markNamedPart(makeMesh('gate_boom_arm', boomGeo, matBoomWhite));
  boomMain.position.set(L.boomLen * 0.5 + 0.06 * S, 0, 0);
  boomOffset.add(boomMain);
  boomGeo.dispose();

  // High-Visibility Safety Stripes (stepped proud by 0.008*S to prevent Z-fighting)
  const stripeW = 0.20 * S;
  const stripeStep = 0.42 * S;
  const stripeCount = Math.max(3, Math.floor((L.boomLen - 0.24 * S) / stripeStep));
  const stripeGeo = makeRoundedBox(stripeW, L.boomH + 0.012 * S, L.boomThick + 0.012 * S, 0.008 * S, 1, 2.6);
  for (let i = 0; i < stripeCount; i++) {
    const sx = 0.26 * S + i * stripeStep;
    if (sx + stripeW * 0.5 > L.boomLen + 0.02 * S) break;
    const stripe = makeMesh(`gate_boom_stripe_${i + 1}`, stripeGeo, matBoomStripe);
    stripe.position.set(sx, 0, 0);
    boomOffset.add(stripe);
  }
  stripeGeo.dispose();

  // Underside Rubber Safety Bumper & Top Localized LED Strip
  const bumperGeo = makeRoundedBox(L.boomLen * 0.96, 0.020 * S, L.boomThick * 0.78, 0.006 * S, 1, 2.6);
  const bumper = makeMesh('gate_boom_rubber_edge', bumperGeo, matTrimDark);
  bumper.position.set(L.boomLen * 0.5 + 0.06 * S, -L.boomH * 0.5 - 0.006 * S, 0);
  boomOffset.add(bumper);
  bumperGeo.dispose();

  const ledStripGeo = makeRoundedBox(L.boomLen * 0.84, 0.012 * S, 0.014 * S, 0.004 * S, 1, 2.6);
  const ledStrip = makeMesh('gate_boom_led_strip', ledStripGeo, matBeaconGlow, false);
  ledStrip.position.set(L.boomLen * 0.5 + 0.06 * S, L.boomH * 0.5 + 0.006 * S, 0);
  boomOffset.add(ledStrip);
  ledStripGeo.dispose();

  const tipCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, L.boomH + 0.014 * S, L.boomThick + 0.014 * S, 0.012 * S, 1, 2.6));
  const tipCap = makeMesh('gate_boom_tip_cap', tipCapGeo, matTrimDark);
  tipCap.position.set(L.boomLen + 0.075 * S, 0, 0);
  boomOffset.add(tipCap);
  tipCapGeo.dispose();

  // 6. Conditional Structure: Articulated Under-Boom Safety Skirt & Far-End Rest Catch Post
  if (L.hasSkirtAndRest) {
    const skirtDrop = 0.44 * S;
    const skirtStartX = 0.28 * S;
    const skirtEndX = L.boomLen * 0.76;
    const skirtSpan = Math.max(0.45 * S, skirtEndX - skirtStartX);
    const picketCount = Math.max(3, Math.floor(skirtSpan / (0.24 * S)) + 1);
    const picketGeo = makeRoundedBox(0.022 * S, skirtDrop, 0.016 * S, 0.005 * S, 1, 2.6);

    for (let p = 0; p < picketCount; p++) {
      const px = skirtStartX + (p / Math.max(1, picketCount - 1)) * skirtSpan;
      const picket = makeMesh(`gate_skirt_picket_${p + 1}`, picketGeo, matSteel);
      picket.position.set(px, -L.boomH * 0.5 - skirtDrop * 0.5 - 0.006 * S, 0);
      boomOffset.add(picket);
    }
    picketGeo.dispose();

    const bottomRailGeo = makeRoundedBox(skirtSpan + 0.06 * S, 0.026 * S, 0.024 * S, 0.006 * S, 1, 2.6);
    const bottomRail = markNamedPart(makeMesh('gate_skirt_bottom_rail', bottomRailGeo, matBoomStripe));
    bottomRail.position.set(skirtStartX + skirtSpan * 0.5, -L.boomH * 0.5 - skirtDrop - 0.008 * S, 0);
    boomOffset.add(bottomRail);
    bottomRailGeo.dispose();

    // Far-End Boom Rest Catch Post (seated cleanly at y = 0, U-cradle strictly under closed boom)
    const restBaseGeo = makeRoundedBox(0.22 * S, 0.045 * S, 0.22 * S, 0.012 * S, 1, L.smooth);
    const restBase = makeMesh('gate_rest_post_base', restBaseGeo, matConcrete);
    restBase.position.set(L.restX, 0.0225 * S, L.pivotZ);
    animGroup.add(restBase);
    restBaseGeo.dispose();

    const saddleFloorY = L.pivotY - L.boomH * 0.5 - 0.018 * S;
    const restPostH = Math.max(0.30 * S, saddleFloorY - 0.036 * S);
    const restPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, restPostH, 0.088 * S, 0.016 * S, 1, L.smooth));
    const restPost = markNamedPart(makeMesh('gate_rest_catch_post', restPostGeo, matHousing));
    restPost.position.set(L.restX, 0.036 * S + restPostH * 0.5, L.pivotZ);
    animGroup.add(restPost);
    restPostGeo.dispose();

    const saddleBaseGeo = makeRoundedBox(0.11 * S, 0.024 * S, 0.12 * S, 0.006 * S, 1, 2.6);
    const saddleBase = makeMesh('gate_rest_cradle_saddle', saddleBaseGeo, matTrimDark);
    saddleBase.position.set(L.restX, saddleFloorY - 0.010 * S, L.pivotZ);
    animGroup.add(saddleBase);
    saddleBaseGeo.dispose();

    const cheekGeo = makeRoundedBox(0.095 * S, 0.090 * S, 0.020 * S, 0.006 * S, 1, 2.6);
    for (const sz of [-1, 1]) {
      const cheek = makeMesh(`gate_rest_cradle_cheek_${sz > 0 ? 'f' : 'b'}`, cheekGeo, matTrimDark);
      cheek.position.set(L.restX, saddleFloorY + 0.032 * S, L.pivotZ + sz * (L.boomThick * 0.5 + 0.022 * S));
      animGroup.add(cheek);
    }
    cheekGeo.dispose();

    // Diagonal Ground Anchor Brace on Rest Post
    makeStrutBetween(
      'gate_rest_post_brace',
      [L.restX, 0.038 * S, L.pivotZ - 0.085 * S],
      [L.restX, 0.24 * S, L.pivotZ - 0.032 * S],
      0.014 * S,
      matSteel,
      { parent: animGroup }
    );
  }

  // 7. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [L.kioskX, L.kioskH * 0.90, L.kioskZ + 0.11 * S], [-0.22, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [L.cabX - L.cabW * 0.14, L.capTopY, 0.04 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', boomOffset, [L.boomLen + 0.08 * S, L.boomH * 0.5 + 0.01 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(cabMesh, {
    name: 'col_gate_cabinet',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(boomMain, {
    name: 'col_gate_boom',
    type: 'box',
    parentNode: boomOffset,
    layer: 'mechanism'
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