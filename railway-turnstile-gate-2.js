// Asset: railway_turnstile_gate | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Dual-console automated railway/metro flap turnstile gate with articulated glass barriers, RFID readers & optional overhead gantry.
// Rig: hinge_mechanism (door_l_pivot, door_r_pivot) | Align: bottom-only | Pivot: bottom-center

export const meta = {
  id: 'railway_turnstile_gate',
  name: 'Railway Turnstile Gate',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.85,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_barrier', 'access_trigger', 'customizable_colorway'],
  sceneTags: ['railway', 'metro', 'station', 'turnstile', 'gate', 'transit', 'security', 'trigger', 'modern'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Right console contactless RFID card reader surface for ticket cards or status VFX',
    top_stack: 'Left console top deck for tabletop signage, scanner accessories, or small props',
    interior_socket: 'Center floor of the walkthrough passage for trigger zones or status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'metro_silver',
      options: ['metro_silver', 'shinkansen_blue', 'midnight_carbon']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    laneWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.62,
      min: 0.54,
      max: 0.90,
      step: 0.04
    },
    hasOverheadArch: {
      type: 'boolean',
      group: 'structure',
      default: false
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
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Metro Silver Gate',
      values: { colorway: 'metro_silver', accentColor: '', laneWidth: 0.62, hasOverheadArch: false, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Commuter Lane',
      values: { colorway: 'shinkansen_blue', accentColor: '', laneWidth: 0.54, hasOverheadArch: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Wide Express Gantry',
      values: { colorway: 'shinkansen_blue', accentColor: '', laneWidth: 0.86, hasOverheadArch: true, openAmount: 0.8, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Night Terminal Active',
      values: { colorway: 'midnight_carbon', accentColor: '#00E5FF', laneWidth: 0.66, hasOverheadArch: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Accessible Arch Barrier',
      values: { colorway: 'metro_silver', accentColor: '#FF9E2C', laneWidth: 0.78, hasOverheadArch: true, openAmount: 0.2, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'station_ticket_kiosk',
    'platform_departure_board',
    'metro_safety_bollard',
    'transit_smartcard_pickup'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeTaperedTube, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['metro_silver', 'shinkansen_blue', 'midnight_carbon'], 'metro_silver');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const laneWidth = clamp(options.laneWidth, 0.54, 0.90, 0.62);
  const hasOverheadArch = Boolean(options.hasOverheadArch);
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, laneWidth, hasOverheadArch, openAmount, nightMode, scale: scaleVal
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
    metro_silver:    { body: '#BCC7D4', trim: '#2E3540', floor: '#464E59', hardware: '#D2DBE6', stripe: '#E8A838', glass: '#8FD3F4', glow: '#2EE67A', stop: '#FF4B5C' },
    shinkansen_blue: { body: '#DCE4EE', trim: '#253A5E', floor: '#3E4754', hardware: '#C4D0DE', stripe: '#2F6FD6', glass: '#7CCBF2', glow: '#00E5FF', stop: '#FF5252' },
    midnight_carbon: { body: '#3B424D', trim: '#1E232B', floor: '#2B3038', hardware: '#96A4B5', stripe: '#00C8D7', glass: '#68BBE8', glow: '#00E5FF', stop: '#FF3B6B' }
  };
  const pal = PALETTES[colorway] || PALETTES.metro_silver;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const laneW = laneWidth * S;
  const consoleW = 0.28 * S;
  const consoleH = 0.96 * S;
  const consoleD = 1.38 * S;
  const consoleX = (laneW + consoleW) * 0.5;
  const plinthH = 0.026 * S;
  const topCapH = 0.052 * S;
  const totalW = laneW + consoleW * 2 + 0.08 * S;
  const flapSpan = laneW * 0.5 - 0.010 * S;
  const flapH = 0.64 * S;
  const flapThick = 0.022 * S;
  const flapCenterY = plinthH + 0.54 * S;
  const flapZ = 0.04 * S;
  const archTopY = plinthH + consoleH + 1.18 * S;
  const archZ = -0.18 * S;
  const rArch = 0.032 * S;
  const rSensor = 0.018 * S;
  const rBolt = 0.011 * S;

  const L = strictLayout({
    S, laneW, consoleW, consoleH, consoleD, consoleX,
    plinthH, topCapH, totalW,
    flapSpan, flapH, flapThick, flapCenterY, flapZ,
    archTopY, archZ, rArch, rSensor, rBolt, hasOverheadArch
  });

  const smoothVal = clamp(roleProfile.smoothness, 2.20, 2.55, 2.38);

  const matBody = makeMat('mat_gate_body', 'primary_surface', {
    color: pal.body, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.88,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matTrim = makeMat('mat_gate_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.62, metalness: 0.14,
    microTexture: true, microKind: 'rubber'
  });
  const matFloor = makeMat('mat_gate_floor', 'stone_mineral', {
    color: pal.floor, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'stone'
  });
  const matHardware = makeMat('mat_gate_hardware', 'metal_hardware', {
    color: pal.hardware, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matStripe = makeMat('mat_gate_accent', 'cloth_accent', {
    color: pal.stripe, roughness: 0.44, metalness: 0.05
  });
  const matGlass = makeMat('mat_gate_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.52, side: THREE.FrontSide, depthWrite: false
  });
  const matGlow = makeMat('mat_gate_emissive', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.24,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matStopLed = makeMat('mat_gate_stop_led', 'emissive_core', {
    color: pal.stop, roughness: 0.16, metalness: 0.10,
    emissive: pal.stop, emissiveIntensity: nightMode ? 1.25 : 0.20,
    dayEmissive: pal.stop, dayEmissiveIntensity: 0.20,
    nightEmissive: pal.stop, nightEmissiveIntensity: 1.25
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.metro_silver;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_gate_body) matByName.mat_gate_body.color.set(p.body);
    if (matByName.mat_gate_trim) matByName.mat_gate_trim.color.set(p.trim);
    if (matByName.mat_gate_floor) matByName.mat_gate_floor.color.set(p.floor);
    if (matByName.mat_gate_hardware) matByName.mat_gate_hardware.color.set(p.hardware);
    if (matByName.mat_gate_accent) matByName.mat_gate_accent.color.set(p.stripe);
    if (matByName.mat_gate_glass) matByName.mat_gate_glass.color.set(p.glass);
    if (matByName.mat_gate_emissive) {
      matByName.mat_gate_emissive.color.set(gHex);
      setDayEmissive(matByName.mat_gate_emissive, gHex, 0.24);
      setNightEmissive(matByName.mat_gate_emissive, gHex, 1.45);
    }
    if (matByName.mat_gate_stop_led) {
      matByName.mat_gate_stop_led.color.set(p.stop);
      setDayEmissive(matByName.mat_gate_stop_led, p.stop, 0.20);
      setNightEmissive(matByName.mat_gate_stop_led, p.stop, 1.25);
    }
  });

  // Floor threshold plate uniting both consoles
  const floorPlateGeo = makeRoundedBox(L.totalW, L.plinthH, L.consoleD + 0.12 * S, 0.012 * S, 2, smoothVal);
  const floorPlate = markNamedPart(makeMesh('gate_floor_plate', floorPlateGeo, matFloor));
  floorPlate.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(floorPlate);
  floorPlateGeo.dispose();

  // Tactile floor passage guide strips (non-coplanar, proud of floor plate)
  const guideStripGeo = makeRoundedBox(0.036 * S, 0.008 * S, L.consoleD * 0.82, 0.003 * S, 1, 2.4);
  for (const [gi, gx] of [-L.laneW * 0.34, L.laneW * 0.34].entries()) {
    const strip = makeMesh(`floor_guide_strip_${gi + 1}`, guideStripGeo, matStripe);
    strip.position.set(gx, L.plinthH + 0.004 * S, 0);
    animGroup.add(strip);
  }
  guideStripGeo.dispose();

  // Decals: front status LED arrow, rear stop X, RFID tap pad, overhead arch signage
  const matFrontScreenDecal = makeCanvasDecal('mat_front_led_screen', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0D141C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#253545';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = glowHex;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.72);
    ctx2d.lineTo(w * 0.24, h * 0.36);
    ctx2d.lineTo(w * 0.39, h * 0.36);
    ctx2d.lineTo(w * 0.39, h * 0.16);
    ctx2d.lineTo(w * 0.61, h * 0.16);
    ctx2d.lineTo(w * 0.61, h * 0.36);
    ctx2d.lineTo(w * 0.76, h * 0.36);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#E6F4FF';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText(openAmount >= 0.35 ? 'GO' : 'PASS', w * 0.5, h * 0.90, w - 32);
  }, {
    width: 256, height: 256, transparent: false, roughness: 0.18, metalness: 0.08,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.15
  });

  const matRearScreenDecal = makeCanvasDecal('mat_rear_led_screen', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#120D14';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#3B232B';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.strokeStyle = pal.stop;
    ctx2d.lineWidth = 22;
    ctx2d.lineCap = 'round';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.28, h * 0.24);
    ctx2d.lineTo(w * 0.72, h * 0.68);
    ctx2d.moveTo(w * 0.72, h * 0.24);
    ctx2d.lineTo(w * 0.28, h * 0.68);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFD6DC';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('EXIT ONLY', w * 0.5, h * 0.89, w - 32);
  }, {
    width: 256, height: 256, transparent: false, roughness: 0.18, metalness: 0.08,
    dayEmissive: pal.stop, dayEmissiveIntensity: 0.24,
    nightEmissive: pal.stop, nightEmissiveIntensity: 0.95
  });

  const matRfidDecal = makeCanvasDecal('mat_rfid_pad_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#132030';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#36B5E8';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = '#FFFFFF';
    ctx2d.lineWidth = 7;
    for (const rad of [24, 44, 64]) {
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.56, rad, -Math.PI * 0.78, -Math.PI * 0.22);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = glowHex;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.56, 10, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#DCEEFF';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('TAP IC CARD', w * 0.5, h * 0.84, w - 32);
  }, {
    width: 256, height: 256, transparent: false, roughness: 0.22, metalness: 0.08,
    dayEmissive: '#36B5E8', dayEmissiveIntensity: 0.22,
    nightEmissive: '#36B5E8', nightEmissiveIntensity: 0.90
  });

  // Shared console geometries
  const bodyH = L.consoleH - L.topCapH;
  const bodyGeo = makeRoundedBox(L.consoleW, bodyH, L.consoleD - 0.12 * S, 0.024 * S, 2, smoothVal, 0.97);
  const noseGeo = makeRoundedBox(L.consoleW - 0.016 * S, bodyH - 0.020 * S, 0.12 * S, 0.032 * S, 2, 2.25);
  const topCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.consoleW + 0.018 * S, L.topCapH, L.consoleD + 0.018 * S, 0.018 * S, 2, smoothVal));
  const flangeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.consoleW + 0.036 * S, 0.024 * S, L.consoleD + 0.024 * S, 0.010 * S, 1, 2.6));
  const accentBandGeo = makeRoundedBox(L.consoleW + 0.014 * S, 0.038 * S, L.consoleD - 0.08 * S, 0.008 * S, 1, 2.4);
  const servicePanelGeo = makeRecessedPanel(0.026 * S, 0.42 * S, 0.48 * S, 0.028 * S, 0.012 * S, 0.006 * S, { upAxis: '+x' });
  const servicePanelNegGeo = makeRecessedPanel(0.026 * S, 0.42 * S, 0.48 * S, 0.028 * S, 0.012 * S, 0.006 * S, { upAxis: '-x' });
  const pocketPosGeo = makeRecessedPanel(0.048 * S, L.flapH + 0.08 * S, 0.12 * S, 0.022 * S, 0.034 * S, 0.006 * S, { upAxis: '+x' });
  const pocketNegGeo = makeRecessedPanel(0.048 * S, L.flapH + 0.08 * S, 0.12 * S, 0.022 * S, 0.034 * S, 0.006 * S, { upAxis: '-x' });
  const screenBezelGeo = makeRecessedPanel(0.16 * S, 0.16 * S, 0.032 * S, 0.018 * S, 0.014 * S, 0.006 * S, { upAxis: '+z' });
  const screenBackGeo = makeRoundedBox(0.128 * S, 0.128 * S, 0.014 * S, 0.004 * S, 1, 2.4);
  const rfidBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.028 * S, 0.19 * S, 0.010 * S, 1, 2.5));
  const lightBarGeo = makeRoundedBox(0.15 * S, 0.018 * S, 0.024 * S, 0.006 * S, 1, 2.2);
  const sensorRimGeo = new THREE.CylinderGeometry(L.rSensor, L.rSensor, 0.014 * S, 10);
  const sensorEyeGeo = new THREE.CylinderGeometry(L.rSensor * 0.62, L.rSensor * 0.62, 0.018 * S, 10);
  const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.014 * S, 6);

  const consoleGroups = [];

  for (const [sideIdx, sx] of [-1, 1].entries()) {
    const tag = sx < 0 ? 'l' : 'r';
    const cGroup = makeGroup(`turnstile_console_${tag}`);
    cGroup.position.set(sx * L.consoleX, L.plinthH, 0);
    animGroup.add(cGroup);
    consoleGroups.push(cGroup);

    const flange = makeMesh(`console_flange_${tag}`, flangeGeo, matTrim);
    flange.position.set(0, 0.012 * S, 0);
    cGroup.add(flange);

    for (const bx of [-1, 1]) {
      for (const bz of [-1, 1]) {
        const bolt = makeMesh(`console_bolt_${tag}_${bx > 0 ? 'a' : 'b'}_${bz > 0 ? 'f' : 'r'}`, boltGeo, matHardware);
        bolt.position.set(bx * (L.consoleW * 0.5 + 0.004 * S), 0.026 * S, bz * (L.consoleD * 0.44));
        cGroup.add(bolt);
      }
    }

    const body = markNamedPart(makeMesh(`console_body_${tag}`, bodyGeo, matBody));
    body.position.set(0, bodyH * 0.5 + 0.012 * S, 0);
    cGroup.add(body);

    const noseF = makeMesh(`console_nose_f_${tag}`, noseGeo, matBody);
    noseF.position.set(0, bodyH * 0.5 + 0.012 * S, L.consoleD * 0.5 - 0.055 * S);
    cGroup.add(noseF);

    const noseB = makeMesh(`console_nose_b_${tag}`, noseGeo, matBody);
    noseB.position.set(0, bodyH * 0.5 + 0.012 * S, -L.consoleD * 0.5 + 0.055 * S);
    cGroup.add(noseB);

    const topCap = markNamedPart(makeMesh(`console_top_cap_${tag}`, topCapGeo, matTrim));
    topCap.position.set(0, L.consoleH - L.topCapH * 0.5, 0);
    cGroup.add(topCap);

    const stripeBand = makeMesh(`console_stripe_${tag}`, accentBandGeo, matStripe);
    stripeBand.position.set(0, L.consoleH - L.topCapH - 0.042 * S, 0);
    cGroup.add(stripeBand);

    // Outer side service access panel
    const outerPanel = makeMesh(
      `console_service_panel_${tag}`,
      sx < 0 ? servicePanelNegGeo : servicePanelGeo,
      matHardware
    );
    outerPanel.position.set(sx * (L.consoleW * 0.5 + 0.004 * S), bodyH * 0.46, -0.08 * S);
    cGroup.add(outerPanel);

    // Inner lane recessed barrier flap pocket (BLIND_SEALED_DOOR compliant)
    const innerPocket = makeMesh(
      `console_flap_pocket_${tag}`,
      sx < 0 ? pocketPosGeo : pocketNegGeo,
      matTrim
    );
    innerPocket.position.set(-sx * (L.consoleW * 0.5 - 0.016 * S), L.flapCenterY - L.plinthH, L.flapZ);
    cGroup.add(innerPocket);

    // Infrared optical passage sensors along inner lane wall
    for (const [si, sz] of [-0.46 * S, -0.22 * S, 0.38 * S].entries()) {
      const sRim = makeMesh(`sensor_rim_${tag}_${si + 1}`, sensorRimGeo, matHardware);
      sRim.rotation.z = Math.PI * 0.5;
      sRim.position.set(-sx * (L.consoleW * 0.5 + 0.003 * S), 0.56 * S, sz);
      cGroup.add(sRim);

      const sEye = makeMesh(`sensor_eye_${tag}_${si + 1}`, sensorEyeGeo, matTrim);
      sEye.rotation.z = Math.PI * 0.5;
      sEye.position.set(-sx * (L.consoleW * 0.5 + 0.005 * S), 0.56 * S, sz);
      cGroup.add(sEye);
    }

    // Front (+Z) recessed LED status display & top status light bar
    const frontBezel = makeMesh(`front_display_bezel_${tag}`, screenBezelGeo, matTrim);
    frontBezel.position.set(0, 0.72 * S, L.consoleD * 0.5 + 0.004 * S);
    cGroup.add(frontBezel);

    const frontScreenBack = makeMesh(`front_display_back_${tag}`, screenBackGeo, matTrim);
    frontScreenBack.position.set(0, 0.72 * S, L.consoleD * 0.5 + 0.007 * S);
    cGroup.add(frontScreenBack);

    mountSurfaceDecal(`front_led_decal_${tag}`, frontScreenBack, matFrontScreenDecal, [0.118 * S, 0.118 * S], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: cGroup
    });

    const frontGlowBar = makeMesh(`front_status_led_${tag}`, lightBarGeo, matGlow, false);
    frontGlowBar.position.set(0, L.consoleH - L.topCapH * 0.5, L.consoleD * 0.5 + 0.014 * S);
    cGroup.add(frontGlowBar);

    // Rear (-Z) recessed exit indicator screen & red LED bar (back_34 detail)
    const rearBezel = makeMesh(`rear_display_bezel_${tag}`, screenBezelGeo, matTrim);
    rearBezel.rotation.y = Math.PI;
    rearBezel.position.set(0, 0.72 * S, -L.consoleD * 0.5 - 0.004 * S);
    cGroup.add(rearBezel);

    const rearScreenBack = makeMesh(`rear_display_back_${tag}`, screenBackGeo, matTrim);
    rearScreenBack.position.set(0, 0.72 * S, -L.consoleD * 0.5 - 0.007 * S);
    cGroup.add(rearScreenBack);

    mountSurfaceDecal(`rear_led_decal_${tag}`, rearScreenBack, matRearScreenDecal, [0.118 * S, 0.118 * S], {
      face: '-z',
      surfaceOffset: 0.0045 * S,
      parent: cGroup
    });

    const rearStopBar = makeMesh(`rear_status_led_${tag}`, lightBarGeo, matStopLed, false);
    rearStopBar.position.set(0, L.consoleH - L.topCapH * 0.5, -L.consoleD * 0.5 - 0.014 * S);
    cGroup.add(rearStopBar);

    // Top-front sloped contactless RFID card reader pad (top_down & front_34 focal)
    const rfidPad = markNamedPart(makeMesh(`rfid_reader_pad_${tag}`, rfidBaseGeo, matHardware));
    rfidPad.position.set(0, L.consoleH + 0.014 * S, L.consoleD * 0.30);
    rfidPad.rotation.x = 0.22;
    cGroup.add(rfidPad);

    mountSurfaceDecal(`rfid_icon_decal_${tag}`, rfidPad, matRfidDecal, [0.155 * S, 0.165 * S], {
      face: '+y',
      surfaceOffset: 0.0045 * S,
      parent: rfidPad
    });

    // Right-hand side passenger ticket insertion slot (asymmetric functional detail)
    if (sideIdx === 1) {
      const slotHousingGeo = makeRecessedPanel(0.11 * S, 0.055 * S, 0.028 * S, 0.012 * S, 0.014 * S, 0.004 * S, { upAxis: '+z' });
      const slotHousing = markNamedPart(makeMesh('ticket_slot_bezel', slotHousingGeo, matHardware));
      slotHousing.position.set(0, 0.54 * S, L.consoleD * 0.5 + 0.005 * S);
      cGroup.add(slotHousing);
      slotHousingGeo.dispose();

      const slotGlowGeo = makeRoundedBox(0.072 * S, 0.008 * S, 0.008 * S, 0.002 * S, 1, 2.2);
      const slotGlow = makeMesh('ticket_slot_led', slotGlowGeo, matGlow, false);
      slotGlow.position.set(0, 0.54 * S, L.consoleD * 0.5 + 0.011 * S);
      cGroup.add(slotGlow);
      slotGlowGeo.dispose();
    }
  }

  bodyGeo.dispose(); noseGeo.dispose(); topCapGeo.dispose(); flangeGeo.dispose();
  accentBandGeo.dispose(); servicePanelGeo.dispose(); servicePanelNegGeo.dispose();
  pocketPosGeo.dispose(); pocketNegGeo.dispose(); screenBezelGeo.dispose();
  screenBackGeo.dispose(); rfidBaseGeo.dispose(); lightBarGeo.dispose();
  sensorRimGeo.dispose(); sensorEyeGeo.dispose(); boltGeo.dispose();

  // Articulated twin barrier flaps (Zeroed Rest Pose pivots -> makeOffsetGroup for openAmount)
  const flapPts = [
    [0.008 * S, -L.flapH * 0.44],
    [L.flapSpan * 0.78, -L.flapH * 0.44],
    [L.flapSpan, -L.flapH * 0.24],
    [L.flapSpan, L.flapH * 0.28],
    [L.flapSpan * 0.76, L.flapH * 0.46],
    [0.008 * S, L.flapH * 0.46]
  ];
  const flapGeo = makeBeveledExtrude(flapPts, L.flapThick, 0.004 * S, {
    axis: 'z', cornerRadius: 0.018 * S, bevelSegments: 1
  });
  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, L.flapH * 0.78, L.flapThick + 0.018 * S, 0.008 * S, 1, 2.6));
  const shaftGeo = new THREE.CylinderGeometry(0.018 * S, 0.018 * S, L.flapH * 0.90, 10);
  const bumperGeo = makeRoundedBox(0.018 * S, L.flapH * 0.50, L.flapThick + 0.008 * S, 0.006 * S, 1, 2.4);
  const edgeLedGeo = makeRoundedBox(0.010 * S, L.flapH * 0.34, L.flapThick + 0.012 * S, 0.003 * S, 1, 2.2);

  for (const sx of [-1, 1]) {
    const tag = sx < 0 ? 'l' : 'r';
    const pivotName = `door_${tag}_pivot`;
    const pivotX = sx * (L.laneW * 0.5 - 0.006 * S);
    const doorPivot = markNamedPart(mountPivotAtLocal(pivotName, animGroup, [pivotX, L.flapCenterY, L.flapZ], {
      role: 'barrier_flap',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: sx < 0 ? { y: [0, 82] } : { y: [-82, 0] },
      defaultOpenRatio: openAmount
    }));

    const openRad = openAmount * 1.38;
    const doorOffset = makeOffsetGroup(doorPivot, `door_${tag}_open_offset`, {
      rot: [0, sx < 0 ? openRad : -openRad, 0]
    });

    const shaft = makeMesh(`flap_hinge_shaft_${tag}`, shaftGeo, matHardware);
    doorOffset.add(shaft);

    const clampMesh = makeMesh(`flap_clamp_${tag}`, clampGeo, matHardware);
    clampMesh.position.set(-sx * 0.022 * S, 0, 0);
    doorOffset.add(clampMesh);

    const flapMesh = markNamedPart(makeMesh(`barrier_flap_${tag}`, flapGeo, matGlass));
    if (sx > 0) flapMesh.rotation.y = Math.PI;
    doorOffset.add(flapMesh);

    const bumper = makeMesh(`flap_edge_bumper_${tag}`, bumperGeo, matStripe);
    bumper.position.set(-sx * (L.flapSpan - 0.004 * S), 0, 0);
    doorOffset.add(bumper);

    const edgeLed = makeMesh(`flap_edge_led_${tag}`, edgeLedGeo, matGlow, false);
    edgeLed.position.set(-sx * (L.flapSpan - 0.024 * S), 0, 0);
    doorOffset.add(edgeLed);
  }

  flapGeo.dispose(); clampGeo.dispose(); shaftGeo.dispose(); bumperGeo.dispose(); edgeLedGeo.dispose();

  // Optional Overhead Status Gantry Arch (structure knob adding/removing full upper assembly)
  let archSignBox = null;
  if (L.hasOverheadArch) {
    const archGroup = makeGroup('overhead_gantry_arch');
    animGroup.add(archGroup);

    const postBaseY = L.plinthH + L.consoleH - 0.020 * S;
    const collarGeo = bakeConvexEdgeHighlight(new THREE.CylinderGeometry(L.rArch * 1.65, L.rArch * 1.85, 0.045 * S, 12));

    for (const sx of [-1, 1]) {
      const tag = sx < 0 ? 'l' : 'r';
      const px = sx * L.consoleX;

      const collar = makeMesh(`arch_base_collar_${tag}`, collarGeo, matHardware);
      collar.position.set(px, postBaseY + 0.022 * S, L.archZ);
      archGroup.add(collar);

      const postTubePts = [
        [px, postBaseY, L.archZ],
        [px, L.archTopY - 0.14 * S, L.archZ],
        [px - sx * 0.12 * S, L.archTopY, L.archZ]
      ];
      const postGeo = makeTaperedTube(postTubePts, L.rArch, 12, 10, { capEnds: true });
      const postMesh = markNamedPart(makeMesh(`arch_post_${tag}`, postGeo, matHardware));
      archGroup.add(postMesh);
      postGeo.dispose();
    }
    collarGeo.dispose();

    const crossBeam = makeStrutBetween(
      'arch_cross_beam',
      [-L.consoleX + 0.10 * S, L.archTopY, L.archZ],
      [L.consoleX - 0.10 * S, L.archTopY, L.archZ],
      L.rArch * 0.92,
      matHardware,
      { embed: 0.025 * S, radialSeg: 10, parent: archGroup }
    );
    markNamedPart(crossBeam);

    const signW = Math.min(L.laneW + 0.24 * S, L.consoleX * 1.62);
    const signH = 0.22 * S;
    const signD = 0.11 * S;
    const signGeo = bakeConvexEdgeHighlight(makeRoundedBox(signW, signH, signD, 0.018 * S, 2, smoothVal));
    archSignBox = markNamedPart(makeMesh('overhead_sign_housing', signGeo, matTrim));
    archSignBox.position.set(0, L.archTopY - 0.02 * S, L.archZ);
    archGroup.add(archSignBox);
    signGeo.dispose();

    const archLedGeo = makeRoundedBox(signW - 0.08 * S, 0.018 * S, signD + 0.014 * S, 0.005 * S, 1, 2.2);
    const archLed = makeMesh('overhead_sign_led_strip', archLedGeo, matGlow, false);
    archLed.position.set(0, L.archTopY - signH * 0.5 - 0.014 * S, L.archZ);
    archGroup.add(archLed);
    archLedGeo.dispose();

    const matArchSignDecal = makeCanvasDecal('mat_overhead_arch_sign', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#0E1722';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.fillStyle = glowHex;
      ctx2d.fillRect(16, 16, 18, h - 32);
      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.font = 'bold 46px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('GATE 01', w * 0.54, h * 0.48, w - 76);
      ctx2d.fillStyle = '#9BD8FF';
      ctx2d.font = 'bold 26px sans-serif';
      ctx2d.fillText('METRO EXPRESS', w * 0.54, h * 0.80, w - 76);
    }, {
      width: 512, height: 160, transparent: false, roughness: 0.20, metalness: 0.08,
      dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
      nightEmissive: glowHex, nightEmissiveIntensity: 1.05
    });

    mountSurfaceDecal('overhead_sign_front_decal', archSignBox, matArchSignDecal, [signW * 0.86, signH * 0.76], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: archGroup
    });
    mountSurfaceDecal('overhead_sign_rear_decal', archSignBox, matArchSignDecal, [signW * 0.86, signH * 0.76], {
      face: '-z',
      surfaceOffset: 0.0045 * S,
      parent: archGroup
    });
  }

  // Standard Sockets
  addSocket('slot_1', animGroup, [L.consoleX, L.plinthH + L.consoleH + 0.032 * S, L.consoleD * 0.30], [0.22, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [-L.consoleX, L.plinthH + L.consoleH, -0.08 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [0, L.plinthH, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup']
  });

  // Analytical Colliders (left console, right console, optional overhead beam)
  addAutoCollider(consoleGroups[0], {
    name: 'col_console_l',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(consoleGroups[1], {
    name: 'col_console_r',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (archSignBox) {
    addAutoCollider(archSignBox, {
      name: 'col_overhead_arch',
      type: 'box',
      parentNode: animGroup,
      layer: 'architecture'
    });
  }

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