// Asset: train_station_turnstile | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Dual-cabinet motorized transit fare gate with zeroed swing-flap hinges, NFC tap pad, OLED fare screen, and optional overhead lane gantry.

export const meta = {
  id: 'train_station_turnstile',
  name: 'Train Station Turnstile',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.95,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_gate', 'access_trigger', 'customizable_colorway'],
  sceneTags: ['train', 'station', 'metro', 'turnstile', 'transit', 'gate', 'ticket', 'trigger'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of transit walkway aisle for pass-scan VFX or status hologram',
    top_stack: 'Top deck of left cabinet for placing a handheld scanner, pass card, or small prop',
    slot_1: 'Angled NFC contactless reader pad on right-hand entry cabinet'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'metro_blue',
      options: ['metro_blue', 'shinkansen_silver', 'industrial_amber']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    aisleWidth: {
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
      label: 'Metro Express Gate',
      values: { colorway: 'metro_blue', accentColor: '', aisleWidth: 0.62, hasOverheadArch: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Low-Profile Gate',
      values: { colorway: 'shinkansen_silver', accentColor: '', aisleWidth: 0.54, hasOverheadArch: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Wide Accessible Gate',
      values: { colorway: 'industrial_amber', accentColor: '', aisleWidth: 0.90, hasOverheadArch: true, openAmount: 0.85, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Night Commuter Pass',
      values: { colorway: 'metro_blue', accentColor: '#00E5FF', aisleWidth: 0.66, hasOverheadArch: true, openAmount: 0.6, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Concourse Barrier',
      values: { colorway: 'shinkansen_silver', accentColor: '#3FB950', aisleWidth: 0.78, hasOverheadArch: false, openAmount: 1.0, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'metro_ticket_kiosk',
    'station_platform_bench',
    'transit_departure_board',
    'retractable_queue_stanchion'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    inferSpatialPropRoleProfile, registerStyleUpdater,
    markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['metro_blue', 'shinkansen_silver', 'industrial_amber'], 'metro_blue');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const aisleWidth = clamp(options.aisleWidth, 0.54, 0.90, 0.62);
  const hasOverheadArch = options.hasOverheadArch !== undefined ? Boolean(options.hasOverheadArch) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, aisleWidth, hasOverheadArch, openAmount, nightMode, scale: scaleVal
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
    metro_blue: {
      steel: '#BCC6D1',
      paint: '#2B5EA8',
      dark: '#313842',
      rubber: '#282C33',
      flapTint: '#7DD3FC',
      bumper: '#D93B48',
      ledGo: '#22E58A',
      ledStop: '#FF6B4A'
    },
    shinkansen_silver: {
      steel: '#CFD8E3',
      paint: '#3B4859',
      dark: '#2A3038',
      rubber: '#252930',
      flapTint: '#93E2F7',
      bumper: '#E69F2C',
      ledGo: '#00E5FF',
      ledStop: '#FF5252'
    },
    industrial_amber: {
      steel: '#AEB8C4',
      paint: '#D68928',
      dark: '#2F343B',
      rubber: '#24272C',
      flapTint: '#8FE0F4',
      bumper: '#C93B4B',
      ledGo: '#3FB950',
      ledStop: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.metro_blue;
  const goHex = resolveHex(accentColor, pal.ledGo);

  const S = scaleVal;
  const aisleW = aisleWidth * S;
  const aisleHalfW = aisleW * 0.5;
  const cabW = 0.25 * S;
  const cabH = 0.88 * S;
  const cabD = 1.34 * S;
  const plinthH = 0.064 * S;
  const topCapH = 0.046 * S;
  const cabCenterX = aisleHalfW + cabW * 0.5;
  const cabBodyCenterY = plinthH + cabH * 0.5;
  const cabTopY = plinthH + cabH + topCapH;
  const flapZ = 0.04 * S;
  const flapH = 0.56 * S;
  const flapCenterY = plinthH + 0.16 * S + flapH * 0.5;
  const flapW = aisleHalfW - 0.012 * S;
  const flapThick = 0.022 * S;
  const archTopY = 2.08 * S;
  const archBeamH = 0.17 * S;
  const archBeamD = 0.18 * S;
  const archZ = -0.10 * S;
  const openAngleRad = openAmount * 1.44;
  const smoothG2 = clamp(roleProfile.smoothness, 2.2, 2.6, 2.38);

  const L = strictLayout({
    S, aisleW, aisleHalfW, cabW, cabH, cabD, plinthH, topCapH,
    cabCenterX, cabBodyCenterY, cabTopY,
    flapZ, flapH, flapCenterY, flapW, flapThick,
    archTopY, archBeamH, archBeamD, archZ,
    openAngleRad, smoothG2, hasOverheadArch
  });

  const matSteel = makeMat('mat_turnstile_steel', 'primary_surface', {
    color: pal.steel,
    roughness: 0.28,
    metalness: 0.56,
    hdrMetalness: 0.88,
    microTexture: true,
    microKind: 'panel_lines',
    normalScale: 0.28,
    weathering: 'subtle'
  });
  const matPaint = makeMat('mat_turnstile_paint', 'secondary_trim', {
    color: pal.paint,
    roughness: 0.44,
    metalness: 0.08,
    weathering: 'subtle'
  });
  const matDark = makeMat('mat_turnstile_dark', 'metal_hardware', {
    color: pal.dark,
    roughness: 0.36,
    metalness: 0.52,
    hdrMetalness: 0.82
  });
  const matRubber = makeMat('mat_turnstile_rubber', 'cloth_accent', {
    color: pal.rubber,
    roughness: 0.86,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber',
    normalScale: 0.35
  });
  const matBumper = makeMat('mat_turnstile_bumper', 'cloth_accent', {
    color: pal.bumper,
    roughness: 0.48,
    metalness: 0.04
  });
  const matFlapGlass = makeMat('mat_turnstile_flap_glass', 'glass_clear', {
    color: pal.flapTint,
    roughness: 0.10,
    metalness: 0.14,
    transparent: true,
    opacity: 0.48,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matLedGo = makeMat('mat_turnstile_led_go', 'emissive_core', {
    color: goHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: goHex,
    emissiveIntensity: nightMode ? 1.45 : 0.28,
    dayEmissive: goHex,
    dayEmissiveIntensity: 0.28,
    nightEmissive: goHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matLedStop = makeMat('mat_turnstile_led_stop', 'emissive_core', {
    color: pal.ledStop,
    roughness: 0.14,
    metalness: 0.10,
    emissive: pal.ledStop,
    emissiveIntensity: nightMode ? 1.15 : 0.22,
    dayEmissive: pal.ledStop,
    dayEmissiveIntensity: 0.22,
    nightEmissive: pal.ledStop,
    nightEmissiveIntensity: 1.15
  });

  const matNfcDecal = makeCanvasDecal('mat_turnstile_nfc_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#182230';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.strokeStyle = '#E6F7FF';
    ctx2d.lineWidth = 7;
    for (const r of [24, 44, 64]) {
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.44, r, -Math.PI * 0.36, Math.PI * 0.36);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#E6F7FF';
    ctx2d.fillRect(w * 0.24, h * 0.34, 42, 30);
    ctx2d.fillStyle = '#22E58A';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('TAP CARD', w * 0.5, h * 0.84, w - 36);
  }, {
    width: 256, height: 256, roughness: 0.22, metalness: 0.08, transparent: false,
    dayEmissive: '#103848', dayEmissiveIntensity: 0.18,
    nightEmissive: '#00E5FF', nightEmissiveIntensity: 0.85, nightUseAccent: true
  });

  const matScreenDecal = makeCanvasDecal('mat_turnstile_screen_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0F1722';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#22E58A';
    ctx2d.fillRect(10, 10, w - 20, 28);
    ctx2d.fillStyle = '#0F1722';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('PASS VALID', w * 0.5, 31, w - 28);
    ctx2d.fillStyle = '#E2EEF8';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('BAL $14.50', w * 0.5, 78, w - 28);
    ctx2d.fillStyle = '#7DD3FC';
    ctx2d.font = '18px sans-serif';
    ctx2d.fillText('LINE 01 · EXPRESS', w * 0.5, 108, w - 28);
  }, {
    width: 256, height: 128, roughness: 0.18, metalness: 0.05, transparent: false,
    dayEmissive: '#14322A', dayEmissiveIntensity: 0.22,
    nightEmissive: '#22E58A', nightEmissiveIntensity: 0.90, nightUseAccent: true
  });

  const matArrowGoDecal = makeCanvasDecal('mat_turnstile_arrow_go', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#141B24';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#22E58A';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#22E58A';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.80);
    ctx2d.lineTo(w * 0.20, h * 0.44);
    ctx2d.lineTo(w * 0.37, h * 0.44);
    ctx2d.lineTo(w * 0.37, h * 0.20);
    ctx2d.lineTo(w * 0.63, h * 0.20);
    ctx2d.lineTo(w * 0.63, h * 0.44);
    ctx2d.lineTo(w * 0.80, h * 0.44);
    ctx2d.closePath();
    ctx2d.fill();
  }, {
    width: 256, height: 256, roughness: 0.20, metalness: 0.05, transparent: false,
    dayEmissive: '#164532', dayEmissiveIntensity: 0.24,
    nightEmissive: '#22E58A', nightEmissiveIntensity: 1.05, nightUseAccent: true
  });

  const matArrowStopDecal = makeCanvasDecal('mat_turnstile_arrow_stop', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1B161C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#FF6B4A';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = '#FF6B4A';
    ctx2d.lineWidth = 24;
    ctx2d.lineCap = 'round';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.26, h * 0.26);
    ctx2d.lineTo(w * 0.74, h * 0.74);
    ctx2d.moveTo(w * 0.74, h * 0.26);
    ctx2d.lineTo(w * 0.26, h * 0.74);
    ctx2d.stroke();
  }, {
    width: 256, height: 256, roughness: 0.20, metalness: 0.05, transparent: false,
    dayEmissive: '#471B14', dayEmissiveIntensity: 0.20,
    nightEmissive: '#FF6B4A', nightEmissiveIntensity: 0.95
  });

  const matGantryDecal = makeCanvasDecal('mat_turnstile_gantry_sign', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#17202C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#22E58A';
    ctx2d.fillRect(14, 14, 72, h - 28);
    ctx2d.fillStyle = '#0F1722';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('01', 50, h * 0.65, 62);
    ctx2d.fillStyle = '#F0F6FC';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('EXPRESS ENTRY', 106, h * 0.48, w - 126);
    ctx2d.fillStyle = '#7DD3FC';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText('TAP SMARTCARD OR TICKET', 106, h * 0.80, w - 126);
  }, {
    width: 512, height: 128, roughness: 0.24, metalness: 0.06, transparent: false,
    dayEmissive: '#142636', dayEmissiveIntensity: 0.16,
    nightEmissive: '#38BDF8', nightEmissiveIntensity: 0.75, nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.metro_blue;
    const gHex = rHex(applied.accentColor, p.ledGo);
    if (matByName.mat_turnstile_steel) matByName.mat_turnstile_steel.color.set(p.steel);
    if (matByName.mat_turnstile_paint) matByName.mat_turnstile_paint.color.set(p.paint);
    if (matByName.mat_turnstile_dark) matByName.mat_turnstile_dark.color.set(p.dark);
    if (matByName.mat_turnstile_rubber) matByName.mat_turnstile_rubber.color.set(p.rubber);
    if (matByName.mat_turnstile_bumper) matByName.mat_turnstile_bumper.color.set(p.bumper);
    if (matByName.mat_turnstile_flap_glass) matByName.mat_turnstile_flap_glass.color.set(p.flapTint);
    if (matByName.mat_turnstile_led_go) {
      matByName.mat_turnstile_led_go.color.set(gHex);
      setDayEmissive(matByName.mat_turnstile_led_go, gHex, 0.28);
      setNightEmissive(matByName.mat_turnstile_led_go, gHex, 1.45);
    }
    if (matByName.mat_turnstile_led_stop) {
      matByName.mat_turnstile_led_stop.color.set(p.ledStop);
      setDayEmissive(matByName.mat_turnstile_led_stop, p.ledStop, 0.22);
      setNightEmissive(matByName.mat_turnstile_led_stop, p.ledStop, 1.15);
    }
    if (matByName.mat_turnstile_nfc_decal) {
      setDayEmissive(matByName.mat_turnstile_nfc_decal, '#103848', 0.18);
      setNightEmissive(matByName.mat_turnstile_nfc_decal, gHex, 0.85);
    }
    if (matByName.mat_turnstile_screen_decal) {
      setDayEmissive(matByName.mat_turnstile_screen_decal, '#14322A', 0.22);
      setNightEmissive(matByName.mat_turnstile_screen_decal, gHex, 0.90);
    }
    if (matByName.mat_turnstile_arrow_go) {
      setDayEmissive(matByName.mat_turnstile_arrow_go, '#164532', 0.24);
      setNightEmissive(matByName.mat_turnstile_arrow_go, gHex, 1.05);
    }
    if (matByName.mat_turnstile_arrow_stop) {
      setDayEmissive(matByName.mat_turnstile_arrow_stop, '#471B14', 0.20);
      setNightEmissive(matByName.mat_turnstile_arrow_stop, p.ledStop, 0.95);
    }
    if (matByName.mat_turnstile_gantry_sign) {
      setDayEmissive(matByName.mat_turnstile_gantry_sign, '#142636', 0.16);
      setNightEmissive(matByName.mat_turnstile_gantry_sign, gHex, 0.75);
    }
  });

  // Shared floor guide mat between the two cabinets (thin tactile lane strip)
  const floorStripGeo = makeRoundedBox(L.aisleW + L.cabW * 0.6, 0.012 * S, L.cabD * 0.96, 0.004 * S, 1, 2.5);
  const floorStrip = markNamedPart(makeMesh('aisle_floor_plate', floorStripGeo, matRubber));
  floorStrip.position.set(0, 0.006 * S, 0);
  animGroup.add(floorStrip);
  floorStripGeo.dispose();

  const laneGuideGeo = makeRoundedBox(0.036 * S, 0.006 * S, L.cabD * 0.84, 0.002 * S, 1, 2.5);
  const laneGuide = makeMesh('aisle_center_guide', laneGuideGeo, matPaint);
  laneGuide.position.set(0, 0.013 * S, 0);
  animGroup.add(laneGuide);
  laneGuideGeo.dispose();

  // Shared geometries for both left (+X) and right (-X) cabinets
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW - 0.016 * S, L.plinthH, L.cabD - 0.016 * S, 0.012 * S, 2, 2.4));
  const bodyGeo = makeRoundedBox(L.cabW, L.cabH, L.cabD, 0.032 * S, 2, L.smoothG2);
  const topCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.014 * S, L.topCapH, L.cabD + 0.014 * S, 0.016 * S, 2, L.smoothG2));
  const liveryBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.012 * S, 0.11 * S, L.cabD - 0.12 * S, 0.010 * S, 1, 2.5));
  const aisleBumperGeo = makeRoundedBox(0.016 * S, 0.052 * S, L.cabD - 0.22 * S, 0.006 * S, 1, 2.5);
  const noseBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW * 0.72, 0.22 * S, 0.032 * S, 0.008 * S, 1, 2.6));
  const sensorEyeGeo = new THREE.CylinderGeometry(0.014 * S, 0.014 * S, 0.016 * S, 10);
  const rBolt = 0.012 * S;
  const boltGeo = new THREE.CylinderGeometry(rBolt, rBolt, 0.016 * S, 6);
  const rHinge = 0.026 * S;
  const hingeCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -L.flapH * 0.42],
    [rHinge, -L.flapH * 0.42],
    [rHinge * 1.16, -L.flapH * 0.36],
    [rHinge * 1.16, L.flapH * 0.36],
    [rHinge, L.flapH * 0.42],
    [0, L.flapH * 0.42]
  ], 14));
  const ledStripTopGeo = makeRoundedBox(0.022 * S, 0.014 * S, L.cabD * 0.56, 0.004 * S, 1, 2.5);

  const cabGroups = { l: makeGroup('cabinet_l_group'), r: makeGroup('cabinet_r_group') };
  animGroup.add(cabGroups.l, cabGroups.r);

  for (const [side, sx] of [['l', 1], ['r', -1]]) {
    const cg = cabGroups[side];
    const cx = sx * L.cabCenterX;

    const plinth = makeMesh(`cabinet_plinth_${side}`, plinthGeo, matDark);
    plinth.position.set(cx, L.plinthH * 0.5, 0);
    cg.add(plinth);

    const body = markNamedPart(makeMesh(`cabinet_body_${side}`, bodyGeo, matSteel));
    body.position.set(cx, L.cabBodyCenterY, 0);
    cg.add(body);

    const topCap = markNamedPart(makeMesh(`cabinet_top_${side}`, topCapGeo, matDark));
    topCap.position.set(cx, L.plinthH + L.cabH + L.topCapH * 0.5, 0);
    cg.add(topCap);

    const liveryBand = makeMesh(`cabinet_livery_${side}`, liveryBandGeo, matPaint);
    liveryBand.position.set(cx, L.plinthH + L.cabH * 0.72, 0);
    cg.add(liveryBand);

    // Outer recessed maintenance access door for side and back-3/4 visual depth
    const servicePanelGeo = makeRecessedPanel(0.024 * S, L.cabH * 0.48, L.cabD * 0.46, 0.026 * S, 0.012 * S, 0.005 * S, {
      upAxis: sx > 0 ? '+x' : '-x'
    });
    const servicePanel = makeMesh(`cabinet_service_panel_${side}`, servicePanelGeo, matSteel);
    servicePanel.position.set(cx + sx * (L.cabW * 0.5 + 0.004 * S), L.plinthH + L.cabH * 0.36, -0.06 * S);
    cg.add(servicePanel);
    servicePanelGeo.dispose();

    // Inner aisle rubber scuff bumper + infrared passenger sensors
    const innerX = cx - sx * (L.cabW * 0.5 + 0.004 * S);
    const aisleBumper = makeMesh(`aisle_bumper_${side}`, aisleBumperGeo, matRubber);
    aisleBumper.position.set(innerX, L.plinthH + 0.22 * S, 0);
    cg.add(aisleBumper);

    for (const [si, sz] of [[1, 0.46 * S], [2, -0.46 * S]]) {
      const sensor = makeMesh(`ir_sensor_${side}_${si}`, sensorEyeGeo, matDark);
      sensor.rotation.z = Math.PI * 0.5;
      sensor.position.set(innerX - sx * 0.004 * S, L.plinthH + 0.46 * S, sz);
      cg.add(sensor);
    }

    // Top deck illuminated status accent strip
    const ledStripTop = makeMesh(`top_led_strip_${side}`, ledStripTopGeo, matLedGo, false);
    ledStripTop.position.set(cx - sx * (L.cabW * 0.28), L.cabTopY + 0.005 * S, -0.04 * S);
    cg.add(ledStripTop);

    // Front (+Z) entry indicator bezel + directional arrow decal
    const frontBezel = makeMesh(`front_indicator_${side}`, noseBezelGeo, matDark);
    frontBezel.position.set(cx, L.plinthH + L.cabH * 0.64, L.cabD * 0.5 + 0.008 * S);
    cg.add(frontBezel);
    mountSurfaceDecal(`front_arrow_decal_${side}`, frontBezel, matArrowGoDecal, [L.cabW * 0.58, 0.16 * S], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: cg
    });

    // Rear (-Z) status indicator bezel + exit/stop decal (back_34 detail)
    const rearBezel = makeMesh(`rear_indicator_${side}`, noseBezelGeo, matDark);
    rearBezel.position.set(cx, L.plinthH + L.cabH * 0.64, -L.cabD * 0.5 - 0.008 * S);
    cg.add(rearBezel);
    mountSurfaceDecal(`rear_status_decal_${side}`, rearBezel, matArrowStopDecal, [L.cabW * 0.58, 0.16 * S], {
      face: '-z',
      surfaceOffset: 0.0045 * S,
      parent: cg
    });

    // Chunky floor anchor bolts along outer plinth edge
    for (const [bi, bz] of [[1, -0.48 * S], [2, 0], [3, 0.48 * S]]) {
      const bolt = makeMesh(`plinth_bolt_${side}_${bi}`, boltGeo, matSteel);
      bolt.position.set(cx + sx * (L.cabW * 0.5 + 0.004 * S), 0.014 * S, bz);
      cg.add(bolt);
    }

    // Inner hinge housing knuckle mounted into the aisle wall
    const hingeHousing = makeMesh(`flap_hinge_housing_${side}`, hingeCollarGeo, matDark);
    hingeHousing.position.set(sx * (L.aisleHalfW + 0.004 * S), L.flapCenterY, L.flapZ);
    cg.add(hingeHousing);
  }

  plinthGeo.dispose(); bodyGeo.dispose(); topCapGeo.dispose();
  liveryBandGeo.dispose(); aisleBumperGeo.dispose(); noseBezelGeo.dispose();
  sensorEyeGeo.dispose(); boltGeo.dispose(); hingeCollarGeo.dispose(); ledStripTopGeo.dispose();

  // ---- Hero Asymmetry: Right-hand (-X) NFC Card Reader Pod, OLED Fare Display & Ticket Slot ----
  const rightCabX = -L.cabCenterX;
  const nfcPodGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW * 0.84, 0.056 * S, 0.24 * S, 0.012 * S, 2, 2.4));
  const nfcPod = markNamedPart(makeMesh('nfc_reader_pod', nfcPodGeo, matPaint));
  nfcPod.position.set(rightCabX, L.cabTopY + 0.022 * S, L.cabD * 0.28);
  nfcPod.rotation.x = 0.24;
  cabGroups.r.add(nfcPod);
  nfcPodGeo.dispose();

  mountSurfaceDecal('nfc_pad_decal', nfcPod, matNfcDecal, [L.cabW * 0.68, 0.18 * S], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    parent: cabGroups.r
  });

  // Angled OLED fare balance display behind the NFC pod on right cabinet
  const screenPodGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW * 0.82, 0.11 * S, 0.044 * S, 0.009 * S, 1, 2.5));
  const screenPod = markNamedPart(makeMesh('fare_display_pod', screenPodGeo, matDark));
  screenPod.position.set(rightCabX, L.cabTopY + 0.054 * S, L.cabD * 0.09);
  screenPod.rotation.x = -0.36;
  cabGroups.r.add(screenPod);
  screenPodGeo.dispose();

  mountSurfaceDecal('fare_screen_decal', screenPod, matScreenDecal, [L.cabW * 0.68, 0.078 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: cabGroups.r
  });

  // Magnetic paper ticket insertion slot on front nose of right cabinet
  const ticketBezelGeo = bakeConvexEdgeHighlight(makeRecessedPanel(L.cabW * 0.56, 0.082 * S, 0.036 * S, 0.018 * S, 0.018 * S, 0.005 * S, { upAxis: '+z' }));
  const ticketSlot = markNamedPart(makeMesh('ticket_slot_bezel', ticketBezelGeo, matSteel));
  ticketSlot.position.set(rightCabX, L.plinthH + L.cabH * 0.84, L.cabD * 0.5 + 0.010 * S);
  cabGroups.r.add(ticketSlot);
  ticketBezelGeo.dispose();

  // Left-hand (+X) Emergency Stop / Maintenance Key Console (asymmetric counterpart)
  const leftCabX = L.cabCenterX;
  const eStopBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.026 * S, 0.088 * S, 0.008 * S, 1, 2.5));
  const eStopBase = makeMesh('emergency_console_base', eStopBaseGeo, matDark);
  eStopBase.position.set(leftCabX, L.cabTopY + 0.010 * S, L.cabD * 0.30);
  cabGroups.l.add(eStopBase);
  eStopBaseGeo.dispose();

  const rStopBtn = 0.024 * S;
  const eStopBtnGeo = makeLatheProfile([
    [0, 0],
    [rStopBtn * 0.68, 0],
    [rStopBtn * 0.68, 0.014 * S],
    [rStopBtn, 0.018 * S],
    [rStopBtn, 0.030 * S],
    [rStopBtn * 0.82, 0.036 * S],
    [0, 0.036 * S]
  ], 14);
  const eStopBtn = makeMesh('emergency_stop_button', eStopBtnGeo, matLedStop, false);
  eStopBtn.position.set(leftCabX, L.cabTopY + 0.020 * S, L.cabD * 0.30);
  cabGroups.l.add(eStopBtn);
  eStopBtnGeo.dispose();

  // ---- Articulated Dual Swing-Flap Barriers (door_l_pivot & door_r_pivot) ----
  const doorLPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [L.aisleHalfW - 0.006 * S, L.flapCenterY, L.flapZ], {
    role: 'gate_flap_left',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-92, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorLOffset = makeOffsetGroup(doorLPivot, 'door_l_open_offset', { rot: [0, -L.openAngleRad, 0] });

  const doorRPivot = markNamedPart(mountPivotAtLocal('door_r_pivot', animGroup, [-L.aisleHalfW + 0.006 * S, L.flapCenterY, L.flapZ], {
    role: 'gate_flap_right',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [0, 92] },
    defaultOpenRatio: openAmount
  }));
  const doorROffset = makeOffsetGroup(doorRPivot, 'door_r_open_offset', { rot: [0, L.openAngleRad, 0] });

  const flapLGeo = makeBeveledExtrude([
    [-L.flapW, -L.flapH * 0.34],
    [0.012 * S, -L.flapH * 0.48],
    [0.012 * S, L.flapH * 0.48],
    [-L.flapW * 0.84, L.flapH * 0.48],
    [-L.flapW, L.flapH * 0.24]
  ], L.flapThick, 0.005 * S, { axis: 'z', cornerRadius: 0.016 * S, bevelSegments: 2 });

  const flapRGeo = makeBeveledExtrude([
    [-0.012 * S, -L.flapH * 0.48],
    [L.flapW, -L.flapH * 0.34],
    [L.flapW, L.flapH * 0.24],
    [L.flapW * 0.84, L.flapH * 0.48],
    [-0.012 * S, L.flapH * 0.48]
  ], L.flapThick, 0.005 * S, { axis: 'z', cornerRadius: 0.016 * S, bevelSegments: 2 });

  const flapClampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054 * S, L.flapH * 0.88, L.flapThick + 0.018 * S, 0.008 * S, 1, 2.5));
  const flapTipBumperGeo = makeRoundedBox(0.022 * S, L.flapH * 0.56, L.flapThick + 0.010 * S, 0.008 * S, 1, 2.4);
  const flapGlowBarGeo = makeRoundedBox(L.flapW * 0.68, 0.018 * S, L.flapThick + 0.006 * S, 0.004 * S, 1, 2.4);

  const flapL = markNamedPart(makeMesh('gate_flap_l', flapLGeo, matFlapGlass, false));
  doorLOffset.add(flapL);
  const clampL = makeMesh('gate_flap_clamp_l', flapClampGeo, matSteel);
  clampL.position.set(-0.016 * S, 0, 0);
  doorLOffset.add(clampL);
  const bumperL = makeMesh('gate_flap_bumper_l', flapTipBumperGeo, matBumper);
  bumperL.position.set(-L.flapW + 0.006 * S, -L.flapH * 0.05, 0);
  doorLOffset.add(bumperL);
  const glowBarL = makeMesh('gate_flap_led_l', flapGlowBarGeo, matLedGo, false);
  glowBarL.position.set(-L.flapW * 0.48, L.flapH * 0.26, 0);
  doorLOffset.add(glowBarL);

  const flapR = markNamedPart(makeMesh('gate_flap_r', flapRGeo, matFlapGlass, false));
  doorROffset.add(flapR);
  const clampR = makeMesh('gate_flap_clamp_r', flapClampGeo, matSteel);
  clampR.position.set(0.016 * S, 0, 0);
  doorROffset.add(clampR);
  const bumperR = makeMesh('gate_flap_bumper_r', flapTipBumperGeo, matBumper);
  bumperR.position.set(L.flapW - 0.006 * S, -L.flapH * 0.05, 0);
  doorROffset.add(bumperR);
  const glowBarR = makeMesh('gate_flap_led_r', flapGlowBarGeo, matLedGo, false);
  glowBarR.position.set(L.flapW * 0.48, L.flapH * 0.26, 0);
  doorROffset.add(glowBarR);

  flapLGeo.dispose(); flapRGeo.dispose();
  flapClampGeo.dispose(); flapTipBumperGeo.dispose(); flapGlowBarGeo.dispose();

  // ---- Optional Overhead Transit Status Arch (structure knob) ----
  let archGroup = null;
  if (L.hasOverheadArch) {
    archGroup = makeGroup('overhead_arch_group');
    animGroup.add(archGroup);

    const archSpanW = L.aisleW + L.cabW * 1.48;
    const beamCenterY = L.archTopY - L.archBeamH * 0.5;
    const rPost = 0.032 * S;
    const flangeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.026 * S, 0.11 * S, 0.008 * S, 1, 2.5));

    for (const [side, sx] of [['l', 1], ['r', -1]]) {
      const px = sx * L.cabCenterX;
      const flange = makeMesh(`arch_flange_${side}`, flangeGeo, matDark);
      flange.position.set(px, L.cabTopY + 0.008 * S, L.archZ);
      archGroup.add(flange);

      makeStrutBetween(
        `arch_post_${side}`,
        [px, L.cabTopY + 0.014 * S, L.archZ],
        [px, beamCenterY, L.archZ],
        [rPost, rPost * 0.92],
        matSteel,
        { embed: 0.022 * S, radialSeg: 14, parent: archGroup }
      );
    }
    flangeGeo.dispose();

    const headerGeo = bakeConvexEdgeHighlight(makeRoundedBox(archSpanW, L.archBeamH, L.archBeamD, 0.020 * S, 2, L.smoothG2));
    const headerMesh = markNamedPart(makeMesh('overhead_arch_beam', headerGeo, matDark));
    headerMesh.position.set(0, beamCenterY, L.archZ);
    archGroup.add(headerMesh);
    headerGeo.dispose();

    const headerCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(archSpanW + 0.02 * S, 0.028 * S, L.archBeamD + 0.02 * S, 0.008 * S, 1, 2.5));
    const headerCap = makeMesh('overhead_arch_cap', headerCapGeo, matPaint);
    headerCap.position.set(0, L.archTopY + 0.006 * S, L.archZ);
    archGroup.add(headerCap);
    headerCapGeo.dispose();

    const signW = archSpanW * 0.84;
    const signH = L.archBeamH * 0.72;
    mountSurfaceDecal('gantry_sign_front', headerMesh, matGantryDecal, [signW, signH], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: archGroup
    });
    mountSurfaceDecal('gantry_sign_rear', headerMesh, matGantryDecal, [signW, signH], {
      face: '-z',
      surfaceOffset: 0.0045 * S,
      parent: archGroup
    });

    const underLedGeo = makeRoundedBox(L.aisleW * 0.72, 0.014 * S, 0.044 * S, 0.004 * S, 1, 2.4);
    const underLed = makeMesh('overhead_aisle_light', underLedGeo, matLedGo, false);
    underLed.position.set(0, beamCenterY - L.archBeamH * 0.5 - 0.004 * S, L.archZ);
    archGroup.add(underLed);
    underLedGeo.dispose();
  }

  // ---- Sockets & Analytical Colliders ----
  addSocket('interior_socket', animGroup, [0, L.plinthH + 0.85 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup']
  });
  addSocket('top_stack', animGroup, [leftCabX, L.cabTopY, -0.08 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [rightCabX, L.cabTopY + 0.056 * S, L.cabD * 0.28], [0.24, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider(cabGroups.l, {
    name: 'col_cabinet_l',
    type: 'box',
    parentNode: animGroup,
    layer: 'mechanism'
  });
  addAutoCollider(cabGroups.r, {
    name: 'col_cabinet_r',
    type: 'box',
    parentNode: animGroup,
    layer: 'mechanism'
  });
  if (archGroup) {
    addAutoCollider(archGroup, {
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