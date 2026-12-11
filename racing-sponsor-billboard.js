// Asset: racing_sponsor_billboard | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Trackside motorsport sponsor billboard with recessed illuminated display, twin steel truss columns,
// concrete hazard plinths, overhead floodlight gantry, and rear maintenance catwalk with access ladder.

export const meta = {
  id: 'racing_sponsor_billboard',
  name: 'Racing Sponsor Billboard',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 2.6,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'illuminated_signage', 'trackside_sponsor', 'customizable_colorway'],
  sceneTags: ['racing', 'motorsport', 'billboard', 'sponsor', 'signage', 'trackside', 'floodlight'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Trackside front ground anchor for cones, cameras, or tire stacks',
    top_stack: 'Top center of billboard header frame for flags or telemetry beacons',
    slot_1: 'Left concrete plinth deck for small trackside equipment or sponsor props',
    slot_2: 'Right concrete plinth deck for small trackside equipment or sponsor props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'apex_red',
      options: ['apex_red', 'volt_cyan', 'gt_gold']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boardWidth: {
      type: 'number',
      group: 'proportion',
      default: 4.4,
      min: 3.2,
      max: 5.6,
      step: 0.2
    },
    hasFloodlightBar: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasRearCatwalk: {
      type: 'boolean',
      group: 'structure',
      default: true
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
      label: 'Apex GP Hero Billboard',
      values: { colorway: 'apex_red', accentColor: '', boardWidth: 4.4, hasFloodlightBar: true, hasRearCatwalk: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Trackside Sign',
      values: { colorway: 'gt_gold', accentColor: '', boardWidth: 3.2, hasFloodlightBar: false, hasRearCatwalk: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Endurance Gantry',
      values: { colorway: 'volt_cyan', accentColor: '', boardWidth: 5.6, hasFloodlightBar: true, hasRearCatwalk: true, nightMode: false, scale: 1.2 }
    },
    night_or_state: {
      label: 'Night Circuit Floodlit',
      values: { colorway: 'volt_cyan', accentColor: '#00E5FF', boardWidth: 4.6, hasFloodlightBar: true, hasRearCatwalk: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Low-Profile Pit Banner',
      values: { colorway: 'gt_gold', accentColor: '#FF9E2C', boardWidth: 4.8, hasFloodlightBar: true, hasRearCatwalk: false, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'racing_start_gantry',
    'trackside_tire_barrier',
    'pit_lane_timing_board',
    'checkered_flag_banner'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['apex_red', 'volt_cyan', 'gt_gold'], 'apex_red');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boardWidth = clamp(options.boardWidth, 3.2, 5.6, 4.4);
  const hasFloodlightBar = options.hasFloodlightBar !== undefined ? Boolean(options.hasFloodlightBar) : true;
  const hasRearCatwalk = options.hasRearCatwalk !== undefined ? Boolean(options.hasRearCatwalk) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, boardWidth, hasFloodlightBar, hasRearCatwalk, nightMode, scale: scaleVal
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
    apex_red:  { primary: '#C93B4B', truss: '#3A414A', trim: '#EEF5FB', accent: '#FF9E2C', concrete: '#7A828E', bannerBg: '#1C222D', bannerStripe: '#C93B4B', bannerTitle: 'APEX TURBO', bannerSub: 'GRAND PRIX SERIES' },
    volt_cyan: { primary: '#2F6FD6', truss: '#323A46', trim: '#DCE8F5', accent: '#00E5FF', concrete: '#747E8C', bannerBg: '#141B29', bannerStripe: '#2F6FD6', bannerTitle: 'VOLT GT-R', bannerSub: 'NIGHT CIRCUIT PRO' },
    gt_gold:   { primary: '#3A414A', truss: '#2E333B', trim: '#D4A24C', accent: '#FF9E2C', concrete: '#7E848C', bannerBg: '#1D1B1A', bannerStripe: '#D4A24C', bannerTitle: 'CHRONO GP', bannerSub: 'ENDURANCE CUP 24H' }
  };
  const pal = PALETTES[colorway] || PALETTES.apex_red;
  const accentHex = resolveHex(accentColor, pal.accent);

  const S = scaleVal;
  const boardW = boardWidth * S;
  const boardH = 1.82 * S;
  const boardD = 0.28 * S;
  const frameBorder = 0.14 * S;
  const recessDepth = 0.085 * S;
  const plinthH = 0.36 * S;
  const plinthW = 0.68 * S;
  const plinthD = 0.92 * S;
  const legClearH = 1.48 * S;
  const boardBotY = plinthH + legClearH;
  const boardCenterY = boardBotY + boardH * 0.5;
  const boardTopY = boardBotY + boardH;
  const colHalfSpan = boardW * 0.31;
  const colW = 0.18 * S;
  const colD = 0.18 * S;
  const rBolt = 0.018 * S;
  const rStrut = 0.032 * S;
  const rPipe = 0.022 * S;
  const rBeacon = 0.044 * S;
  const catwalkY = boardBotY - 0.10 * S;
  const catwalkD = 0.56 * S;
  const catwalkZ = -boardD * 0.5 - catwalkD * 0.5 - 0.03 * S;
  const lightCount = boardWidth >= 4.8 ? 4 : 3;

  const L = strictLayout({
    S, boardW, boardH, boardD, frameBorder, recessDepth,
    plinthH, plinthW, plinthD, legClearH,
    boardBotY, boardCenterY, boardTopY,
    colHalfSpan, colW, colD,
    rBolt, rStrut, rPipe, rBeacon,
    catwalkY, catwalkD, catwalkZ, lightCount,
    hasFloodlightBar, hasRearCatwalk
  });

  const smoothVal = clamp(roleProfile.smoothness, 2.25, 2.65, 2.45);
  const weatherMode = roleProfile.weatheringPreset === 'worn' ? 'subtle' : (roleProfile.weatheringPreset || 'subtle');

  const matConcrete = makeMat('mat_billboard_concrete', 'stone_mineral', {
    color: pal.concrete, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'stone', weathering: weatherMode
  });
  const matPrimary = makeMat('mat_billboard_primary', 'primary_surface', {
    color: pal.primary, roughness: 0.42, metalness: 0.14,
    microTexture: true, microKind: 'panel_lines', weathering: weatherMode
  });
  const matTruss = makeMat('mat_billboard_truss', 'metal_hardware', {
    color: pal.truss, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88,
    microTexture: true, microKind: 'metal', weathering: weatherMode
  });
  const matTrim = makeMat('mat_billboard_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.36, metalness: 0.28, hdrMetalness: 0.55
  });
  const matHardware = makeMat('mat_billboard_hardware', 'metal_hardware', {
    color: '#D4A24C', roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
  });
  const matFloodLens = makeMat('mat_floodlight_lens', 'emissive_core', {
    color: '#FFF6E5', roughness: 0.12, metalness: 0.10,
    emissive: '#FFF6E5', emissiveIntensity: nightMode ? 1.85 : 0.08,
    dayEmissive: '#FFF6E5', dayEmissiveIntensity: 0.08,
    nightEmissive: '#FFF6E5', nightEmissiveIntensity: 1.85,
    nightUseAccent: false
  });
  const matBeacon = makeMat('mat_beacon_led', 'emissive_core', {
    color: accentHex, roughness: 0.10, metalness: 0.12,
    emissive: accentHex, emissiveIntensity: nightMode ? 1.65 : 0.22,
    dayEmissive: accentHex, dayEmissiveIntensity: 0.22,
    nightEmissive: accentHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  const matBannerDecal = makeCanvasDecal('mat_sponsor_banner_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.bannerBg;
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.fillStyle = pal.bannerStripe;
    ctx2d.beginPath();
    ctx2d.moveTo(0, 0);
    ctx2d.lineTo(w * 0.28, 0);
    ctx2d.lineTo(w * 0.16, h);
    ctx2d.lineTo(0, h);
    ctx2d.closePath();
    ctx2d.fill();

    ctx2d.fillStyle = accentHex;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.29, 0);
    ctx2d.lineTo(w * 0.32, 0);
    ctx2d.lineTo(w * 0.20, h);
    ctx2d.lineTo(w * 0.17, h);
    ctx2d.closePath();
    ctx2d.fill();

    const sq = 16;
    for (let x = 0; x < w; x += sq) {
      const idx = Math.floor(x / sq);
      ctx2d.fillStyle = idx % 2 === 0 ? '#EEF5FB' : '#242A34';
      ctx2d.fillRect(x, 0, sq, sq);
      ctx2d.fillStyle = idx % 2 === 1 ? '#EEF5FB' : '#242A34';
      ctx2d.fillRect(x, h - sq, sq, sq);
    }

    ctx2d.strokeStyle = '#EEF5FB';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.06, h * 0.66);
    ctx2d.lineTo(w * 0.13, h * 0.30);
    ctx2d.lineTo(w * 0.19, h * 0.66);
    ctx2d.stroke();
    ctx2d.fillStyle = accentHex;
    ctx2d.fillRect(w * 0.09, h * 0.54, w * 0.08, 8);

    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = '900 62px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText(pal.bannerTitle, w * 0.33, h * 0.43, w * 0.58);

    ctx2d.fillStyle = accentHex;
    ctx2d.font = '700 26px sans-serif';
    ctx2d.fillText(pal.bannerSub, w * 0.335, h * 0.67, w * 0.56);

    ctx2d.fillStyle = pal.bannerStripe;
    ctx2d.fillRect(w * 0.87, h * 0.22, w * 0.09, h * 0.24);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = '900 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('01', w * 0.915, h * 0.35, w * 0.08);
  }, {
    width: 512, height: 256,
    transparent: false,
    roughness: 0.36, metalness: 0.04,
    emissive: '#FFF6E5', emissiveIntensity: nightMode ? 0.46 : 0.06,
    dayEmissive: '#FFF6E5', dayEmissiveIntensity: 0.06,
    nightEmissive: '#FFF6E5', nightEmissiveIntensity: 0.46,
    nightUseAccent: false
  });

  const matHazardDecal = makeCanvasDecal('mat_plinth_hazard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F2B83B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#232830';
    for (let i = -h; i < w + h; i += 36) {
      ctx2d.beginPath();
      ctx2d.moveTo(i, 0);
      ctx2d.lineTo(i + 18, 0);
      ctx2d.lineTo(i + 18 - h, h);
      ctx2d.lineTo(i - h, h);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.strokeStyle = '#232830';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(2, 2, w - 4, h - 4);
  }, { width: 256, height: 64, transparent: false, roughness: 0.62, metalness: 0.04 });

  const matRearStencil = makeCanvasDecal('mat_rear_service_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2A303B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#F2B83B';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#F2B83B';
    ctx2d.font = '800 22px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('TRACK CREW ONLY', w * 0.5, h * 0.36, w - 28);
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = '700 16px sans-serif';
    ctx2d.fillText('HIGH VOLTAGE 240V', w * 0.5, h * 0.68, w - 28);
  }, { width: 256, height: 96, transparent: false, roughness: 0.52, metalness: 0.12 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.apex_red;
    const aHex = rHex(applied.accentColor, p.accent);
    if (matByName.mat_billboard_concrete) matByName.mat_billboard_concrete.color.set(p.concrete);
    if (matByName.mat_billboard_primary) matByName.mat_billboard_primary.color.set(p.primary);
    if (matByName.mat_billboard_truss) matByName.mat_billboard_truss.color.set(p.truss);
    if (matByName.mat_billboard_trim) matByName.mat_billboard_trim.color.set(p.trim);
    if (matByName.mat_beacon_led) {
      matByName.mat_beacon_led.color.set(aHex);
      setDayEmissive(matByName.mat_beacon_led, aHex, 0.22);
      setNightEmissive(matByName.mat_beacon_led, aHex, 1.65);
    }
    if (matByName.mat_floodlight_lens) {
      setDayEmissive(matByName.mat_floodlight_lens, '#FFF6E5', 0.08);
      setNightEmissive(matByName.mat_floodlight_lens, '#FFF6E5', 1.85);
    }
    if (matByName.mat_sponsor_banner_decal) {
      setDayEmissive(matByName.mat_sponsor_banner_decal, '#FFF6E5', 0.06);
      setNightEmissive(matByName.mat_sponsor_banner_decal, '#FFF6E5', 0.46);
    }
  });

  // 1. Concrete Plinth Footings, Anchor Plates & Support Columns
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.035 * S, { segments: 2, smoothness: smoothVal, taper: 0.88 }));
  const basePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.colW * 1.95, 0.042 * S, L.colD * 1.95, 0.008 * S, { segments: 2, smoothness: 2.5 }));
  const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.036 * S, 6);
  const colTotalH = L.legClearH + 0.14 * S;
  const colGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.colW, colTotalH, L.colD, 0.022 * S, { segments: 2, smoothness: 2.45 }));
  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.colW * 1.42, 0.11 * S, L.colD * 1.42, 0.015 * S, { segments: 2, smoothness: 2.45 }));

  const plinthNodes = [];
  for (const [idx, sx] of [-1, 1].entries()) {
    const tag = sx > 0 ? 'l' : 'r';
    const cx = sx * L.colHalfSpan;

    const plinth = markNamedPart(makeMesh(`plinth_${tag}`, plinthGeo, matConcrete));
    plinth.position.set(cx, L.plinthH * 0.5, 0);
    animGroup.add(plinth);
    plinthNodes.push(plinth);

    mountSurfaceDecal(`plinth_hazard_${tag}`, plinth, matHazardDecal, [L.plinthW * 0.78, L.plinthH * 0.34], {
      face: '+z',
      offsetUV: [0, -0.02 * S],
      surfaceOffset: 0.006 * S,
      parent: animGroup
    });

    const plate = makeMesh(`anchor_plate_${tag}`, basePlateGeo, matTruss);
    plate.position.set(cx, L.plinthH + 0.014 * S, 0);
    animGroup.add(plate);

    for (const bx of [-1, 1]) {
      for (const bz of [-1, 1]) {
        const bolt = makeMesh(`anchor_bolt_${tag}_${bx > 0 ? 'a' : 'b'}_${bz > 0 ? 'f' : 'r'}`, boltGeo, matHardware);
        bolt.position.set(cx + bx * L.colW * 0.68, L.plinthH + 0.040 * S, bz * L.colD * 0.68);
        animGroup.add(bolt);
      }
    }

    const column = markNamedPart(makeMesh(`support_column_${tag}`, colGeo, matTruss));
    column.position.set(cx, L.plinthH + colTotalH * 0.5 - 0.02 * S, 0);
    animGroup.add(column);

    const upperCollar = makeMesh(`column_collar_${tag}`, collarGeo, matPrimary);
    upperCollar.position.set(cx, L.boardBotY - 0.035 * S, 0);
    animGroup.add(upperCollar);

    if (idx === 0) {
      const boxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.26 * S, 0.36 * S, 0.16 * S, 0.018 * S, { segments: 2, smoothness: 2.5 }));
      const jBox = markNamedPart(makeMesh('electrical_junction_box', boxGeo, matTrim));
      jBox.position.set(cx - L.colW * 0.5 - 0.10 * S, L.plinthH + L.legClearH * 0.46, 0);
      animGroup.add(jBox);
      boxGeo.dispose();

      const ledGeo = new THREE.SphereGeometry(0.018 * S, 8, 6);
      const jLed = makeMesh('junction_status_led', ledGeo, matBeacon, false);
      jLed.position.set(cx - L.colW * 0.5 - 0.10 * S, L.plinthH + L.legClearH * 0.54, 0.082 * S);
      animGroup.add(jLed);
      ledGeo.dispose();

      const conduitPts = [
        [cx - L.colW * 0.5 - 0.08 * S, L.plinthH + L.legClearH * 0.56, 0],
        [cx - L.colW * 0.5 - 0.08 * S, L.boardBotY - 0.16 * S, 0],
        [cx - L.colW * 0.25, L.boardBotY + 0.04 * S, 0]
      ];
      const conduitGeo = makeTaperedTube(conduitPts, L.rPipe, 12, 8);
      const conduit = makeMesh('power_conduit_pipe', conduitGeo, matHardware);
      animGroup.add(conduit);
      conduitGeo.dispose();
    }
  }
  plinthGeo.dispose(); basePlateGeo.dispose(); boltGeo.dispose(); colGeo.dispose(); collarGeo.dispose();

  // Lower X-Brace & Horizontal Tie Beam between twin columns
  const tieYBot = L.plinthH + 0.24 * S;
  const tieYTop = L.boardBotY - 0.18 * S;
  makeStrutBetween('lower_tie_beam', [-L.colHalfSpan, tieYBot, 0], [L.colHalfSpan, tieYBot, 0], L.rStrut * 1.15, matTruss, { embed: 0.03 * S, parent: animGroup });
  makeStrutBetween('upper_tie_beam', [-L.colHalfSpan, tieYTop, 0], [L.colHalfSpan, tieYTop, 0], L.rStrut * 1.15, matTruss, { embed: 0.03 * S, parent: animGroup });
  makeStrutBetween('x_brace_a', [-L.colHalfSpan, tieYBot, 0.022 * S], [L.colHalfSpan, tieYTop, 0.022 * S], L.rStrut * 0.78, matTruss, { embed: 0.03 * S, parent: animGroup });
  makeStrutBetween('x_brace_b', [L.colHalfSpan, tieYBot, -0.022 * S], [-L.colHalfSpan, tieYTop, -0.022 * S], L.rStrut * 0.78, matTruss, { embed: 0.03 * S, parent: animGroup });

  // 2. Main Recessed Billboard Housing & Sponsor Display Panel
  const housingGeo = makeRecessedPanel(L.boardW, L.boardH, L.boardD, L.frameBorder, L.recessDepth, 0.024 * S, { upAxis: '+z' });
  const housingMesh = markNamedPart(makeMesh('billboard_housing', housingGeo, matPrimary));
  housingMesh.position.set(0, L.boardCenterY, 0);
  animGroup.add(housingMesh);
  housingGeo.dispose();

  const innerW = L.boardW - L.frameBorder * 2 - 0.024 * S;
  const innerH = L.boardH - L.frameBorder * 2 - 0.024 * S;
  const panelD = 0.026 * S;
  const panelGeo = makeRoundedBox(innerW, innerH, panelD, 0.008 * S, { segments: 1, smoothness: 2.5 });
  const displayPanel = markNamedPart(makeMesh('billboard_display_panel', panelGeo, matTruss));
  const panelZ = L.boardD * 0.5 - L.recessDepth + panelD * 0.5 + 0.008 * S;
  displayPanel.position.set(0, L.boardCenterY, panelZ);
  animGroup.add(displayPanel);
  panelGeo.dispose();

  mountSurfaceDecal('sponsor_banner_face', displayPanel, matBannerDecal, [innerW * 0.985, innerH * 0.985], {
    face: '+z',
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  // Corner Bumper Caps & Bezel Hardware
  const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.24 * S, L.boardD + 0.032 * S, 0.024 * S, { segments: 2, smoothness: 2.45 }));
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const cap = makeMesh(`frame_corner_cap_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, capGeo, matTrim);
      cap.position.set(sx * (L.boardW * 0.5 - 0.06 * S), L.boardCenterY + sy * (L.boardH * 0.5 - 0.06 * S), 0);
      animGroup.add(cap);
    }
  }
  capGeo.dispose();

  // Top Asymmetric Racing Crest Fin (+X side) & Telemetry Beacon Mast (-X side)
  const finPts = [
    [-0.58 * S, 0],
    [0.58 * S, 0],
    [0.36 * S, 0.24 * S],
    [-0.44 * S, 0.24 * S]
  ];
  const finGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(finPts, 0.08 * S, 0.014 * S, { axis: 'z', cornerRadius: 0.018 * S, bevelSegments: 2 }));
  const crestFin = markNamedPart(makeMesh('top_racing_crest_fin', finGeo, matTrim));
  crestFin.position.set(L.boardW * 0.22, L.boardTopY - 0.02 * S, 0);
  animGroup.add(crestFin);
  finGeo.dispose();

  const mastBaseX = -L.boardW * 0.36;
  const mastTopY = L.boardTopY + 0.52 * S;
  makeStrutBetween('telemetry_antenna_mast', [mastBaseX, L.boardTopY - 0.03 * S, 0], [mastBaseX, mastTopY, 0], [0.026 * S, 0.014 * S], matTruss, { embed: 0.02 * S, parent: animGroup });
  const beaconGeo = new THREE.SphereGeometry(L.rBeacon, 12, 8);
  const beaconMesh = markNamedPart(makeMesh('telemetry_beacon_core', beaconGeo, matBeacon, false));
  beaconMesh.position.set(mastBaseX, mastTopY + L.rBeacon * 0.65, 0);
  animGroup.add(beaconMesh);
  beaconGeo.dispose();

  // Rear Structural Ribs & Service Stencil (4-View Polish for back_34)
  const ribW = L.boardW * 0.88;
  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(ribW, 0.095 * S, 0.085 * S, 0.012 * S, { segments: 1, smoothness: 2.5 }));
  for (const [rIdx, ry] of [-0.30, 0.0, 0.30].entries()) {
    const rib = makeMesh(`rear_spine_rib_${rIdx + 1}`, ribGeo, matTruss);
    rib.position.set(0, L.boardCenterY + ry * L.boardH, -L.boardD * 0.5 - 0.028 * S);
    animGroup.add(rib);
  }
  ribGeo.dispose();

  const rearPlateGeo = makeRoundedBox(0.72 * S, 0.28 * S, 0.028 * S, 0.008 * S, { segments: 1, smoothness: 2.5 });
  const rearPlate = makeMesh('rear_service_plate', rearPlateGeo, matTruss);
  rearPlate.position.set(0, L.boardCenterY, -L.boardD * 0.5 - 0.068 * S);
  animGroup.add(rearPlate);
  rearPlateGeo.dispose();

  mountSurfaceDecal('rear_service_stencil', rearPlate, matRearStencil, [0.66 * S, 0.24 * S], {
    face: '-z',
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  // 3. Optional Overhead Floodlight Gantry (Structure Knob 1)
  if (L.hasFloodlightBar) {
    const barZ = L.boardD * 0.5 + 0.68 * S;
    const barY = L.boardTopY + 0.16 * S;
    const spanX = L.boardW * 0.38;

    makeStrutBetween('floodlight_main_rail', [-spanX - 0.14 * S, barY, barZ], [spanX + 0.14 * S, barY, barZ], 0.028 * S, matTruss, { embed: 0.02 * S, parent: animGroup });

    const hoodGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.13 * S, 0.20 * S, 0.022 * S, { segments: 2, smoothness: 2.45, taper: 0.82 }));
    const lensGeo = makeRoundedBox(0.25 * S, 0.026 * S, 0.14 * S, 0.006 * S, { segments: 1, smoothness: 2.4 });

    for (let i = 0; i < L.lightCount; i++) {
      const t = L.lightCount === 1 ? 0.5 : i / (L.lightCount - 1);
      const lx = -spanX + t * spanX * 2;

      makeStrutBetween(`floodlight_boom_${i + 1}`, [lx, L.boardTopY - 0.03 * S, 0.02 * S], [lx, barY, barZ], 0.026 * S, matTruss, { embed: 0.025 * S, parent: animGroup });
      makeStrutBetween(`floodlight_brace_${i + 1}`, [lx, L.boardTopY - 0.14 * S, L.boardD * 0.5 - 0.02 * S], [lx, barY - 0.01 * S, barZ * 0.62], 0.018 * S, matTruss, { embed: 0.02 * S, parent: animGroup });

      const hood = markNamedPart(makeMesh(`floodlight_hood_${i + 1}`, hoodGeo, matTruss));
      hood.position.set(lx, barY - 0.045 * S, barZ + 0.03 * S);
      hood.rotation.x = 0.48;
      animGroup.add(hood);

      const lens = makeMesh(`floodlight_lens_${i + 1}`, lensGeo, matFloodLens, false);
      lens.position.set(lx, barY - 0.102 * S, barZ + 0.002 * S);
      lens.rotation.x = 0.48;
      animGroup.add(lens);
    }
    hoodGeo.dispose(); lensGeo.dispose();
  }

  // 4. Optional Rear Maintenance Catwalk & Access Ladder (Structure Knob 2)
  if (L.hasRearCatwalk) {
    const deckW = L.boardW * 0.84;
    const deckGeo = bakeConvexEdgeHighlight(makeRoundedBox(deckW, 0.068 * S, L.catwalkD, 0.012 * S, { segments: 2, smoothness: 2.5 }));
    const catwalkDeck = markNamedPart(makeMesh('rear_catwalk_deck', deckGeo, matTruss));
    catwalkDeck.position.set(0, L.catwalkY, L.catwalkZ);
    animGroup.add(catwalkDeck);
    deckGeo.dispose();

    const railH = 0.88 * S;
    const railBackZ = L.catwalkZ - L.catwalkD * 0.5 + 0.04 * S;
    const postCount = 4;
    const halfDeckW = deckW * 0.5 - 0.05 * S;

    for (let i = 0; i < postCount; i++) {
      const px = -halfDeckW + (i / (postCount - 1)) * (halfDeckW * 2);
      makeStrutBetween(`catwalk_rail_post_${i + 1}`, [px, L.catwalkY + 0.02 * S, railBackZ], [px, L.catwalkY + railH, railBackZ], 0.020 * S, matHardware, { embed: 0.02 * S, parent: animGroup });
    }
    makeStrutBetween('catwalk_handrail_top', [-halfDeckW, L.catwalkY + railH, railBackZ], [halfDeckW, L.catwalkY + railH, railBackZ], 0.022 * S, matHardware, { embed: 0.02 * S, parent: animGroup });
    makeStrutBetween('catwalk_handrail_mid', [-halfDeckW, L.catwalkY + railH * 0.52, railBackZ], [halfDeckW, L.catwalkY + railH * 0.52, railBackZ], 0.018 * S, matHardware, { embed: 0.02 * S, parent: animGroup });

    for (const sx of [-1, 1]) {
      const gx = sx * L.colHalfSpan;
      makeStrutBetween(`catwalk_gusset_${sx > 0 ? 'l' : 'r'}`, [gx, L.catwalkY - 0.42 * S, -L.colD * 0.35], [gx, L.catwalkY - 0.01 * S, railBackZ + 0.06 * S], 0.026 * S, matTruss, { embed: 0.025 * S, parent: animGroup });
      makeStrutBetween(`catwalk_end_rail_${sx > 0 ? 'l' : 'r'}`, [sx * halfDeckW, L.catwalkY + railH, railBackZ], [sx * halfDeckW, L.catwalkY + railH, -L.boardD * 0.5 + 0.02 * S], 0.020 * S, matHardware, { embed: 0.02 * S, parent: animGroup });
    }

    // Side Service Ladder on Right Column (-X)
    const ladderX = -L.colHalfSpan - L.colW * 0.5 - 0.14 * S;
    const ladderZ1 = -L.colD * 0.5 - 0.08 * S;
    const ladderZ2 = ladderZ1 - 0.34 * S;
    const ladderBotY = L.plinthH * 0.2;
    const ladderTopY = L.catwalkY + 0.04 * S;
    makeStrutBetween('service_ladder_rail_f', [ladderX, ladderBotY, ladderZ1], [ladderX, ladderTopY, ladderZ1], 0.018 * S, matHardware, { embed: 0.02 * S, parent: animGroup });
    makeStrutBetween('service_ladder_rail_b', [ladderX, ladderBotY, ladderZ2], [ladderX, ladderTopY, ladderZ2], 0.018 * S, matHardware, { embed: 0.02 * S, parent: animGroup });

    const rungCount = 5;
    for (let r = 0; r < rungCount; r++) {
      const ry = ladderBotY + ((r + 0.6) / rungCount) * (ladderTopY - ladderBotY - 0.12 * S);
      makeStrutBetween(`service_ladder_rung_${r + 1}`, [ladderX, ry, ladderZ1], [ladderX, ry, ladderZ2], 0.013 * S, matHardware, { embed: 0.015 * S, parent: animGroup });
    }
  }

  // 5. Sockets & Analytical Colliders
  addSocket('front_entry', animGroup, [0, 0, L.plinthD * 0.5 + 0.14 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.boardTopY + 0.02 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [-L.colHalfSpan, L.plinthH, L.plinthD * 0.25], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_2', animGroup, [L.colHalfSpan, L.plinthH, L.plinthD * 0.25], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([housingMesh, displayPanel], {
    name: 'col_billboard_panel',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(plinthNodes[0], {
    name: 'col_plinth_r',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(plinthNodes[1], {
    name: 'col_plinth_l',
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