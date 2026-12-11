// Asset: racing_ad_board | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Trackside motorsport sponsor billboard with concrete apex plinths, rear structural truss, recessed backlit ad screen, and modular floodlights/canopy.
export const meta = {
  id: 'racing_ad_board',
  name: 'Racing Ad Board',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.85,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'trackside_signage', 'illuminated_billboard', 'customizable_colorway'],
  sceneTags: ['racing', 'motorsport', 'billboard', 'signage', 'ad_board', 'trackside', 'circuit'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of billboard frame or canopy for trophies, antennas, or status beacons',
    slot_1: 'Left upper frame mount for marshal flag or trackside signal light',
    slot_2: 'Right upper frame mount for telemetry camera or signal beacon'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'apex_red',
      options: ['apex_red', 'volt_cyan', 'championship_gold']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boardWidth: {
      type: 'number',
      group: 'proportion',
      default: 3.2,
      min: 2.2,
      max: 4.2,
      step: 0.2
    },
    hasTopFloodlights: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasApexCanopy: {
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
      max: 1.3,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Apex Red Circuit Board',
      values: { colorway: 'apex_red', accentColor: '', boardWidth: 3.2, hasTopFloodlights: true, hasApexCanopy: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Barrier Sign',
      values: { colorway: 'volt_cyan', accentColor: '', boardWidth: 2.2, hasTopFloodlights: false, hasApexCanopy: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Championship Gantry',
      values: { colorway: 'championship_gold', accentColor: '', boardWidth: 4.2, hasTopFloodlights: true, hasApexCanopy: true, nightMode: false, scale: 1.2 }
    },
    night_or_state: {
      label: 'Night GP Floodlit Board',
      values: { colorway: 'volt_cyan', accentColor: '#00E5FF', boardWidth: 3.4, hasTopFloodlights: true, hasApexCanopy: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open-Top Floodlit Board',
      values: { colorway: 'championship_gold', accentColor: '#FF9E2C', boardWidth: 3.0, hasTopFloodlights: true, hasApexCanopy: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'racing_tire_barrier',
    'circuit_start_gantry',
    'pit_lane_timing_tower',
    'marshal_signal_lamp'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['apex_red', 'volt_cyan', 'championship_gold'], 'apex_red');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boardWidth = clamp(options.boardWidth, 2.2, 4.2, 3.2);
  const hasTopFloodlights = options.hasTopFloodlights !== undefined ? Boolean(options.hasTopFloodlights) : true;
  const hasApexCanopy = options.hasApexCanopy !== undefined ? Boolean(options.hasApexCanopy) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.3, 1.0);

  setAppliedOptions({
    colorway, accentColor, boardWidth, hasTopFloodlights, hasApexCanopy, nightMode, scale: scaleVal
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
    apex_red: {
      frame: '#2B313B',
      livery: '#D63848',
      trim: '#F2F4F8',
      steel: '#AEB8C4',
      concrete: '#7D848F',
      curbA: '#D63848',
      curbB: '#F2F4F8',
      accent: '#FF9E2C',
      lamp: '#FFF5E0',
      adBg: '#161B24',
      adTitle: 'APEX TURBO',
      adSub: 'GRAND PRIX SERIES'
    },
    volt_cyan: {
      frame: '#232A36',
      livery: '#1C7ED6',
      trim: '#E8F4FA',
      steel: '#B4C2CF',
      concrete: '#747D8A',
      curbA: '#1C7ED6',
      curbB: '#E8F4FA',
      accent: '#00E5FF',
      lamp: '#E6FCFF',
      adBg: '#0E1726',
      adTitle: 'VOLT RACING',
      adSub: 'ELECTRIC CIRCUIT'
    },
    championship_gold: {
      frame: '#28262B',
      livery: '#D4A24C',
      trim: '#FFF6E5',
      steel: '#BCC4CE',
      concrete: '#82858C',
      curbA: '#D4A24C',
      curbB: '#28262B',
      accent: '#FFB703',
      lamp: '#FFF2CC',
      adBg: '#1B1714',
      adTitle: 'NITRO GP',
      adSub: 'WORLD CHAMPIONSHIP'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.apex_red;
  const accentHex = resolveHex(accentColor, pal.accent);

  const S = scaleVal;
  const boardW = boardWidth * S;
  const boardH = 1.48 * S;
  const boardD = 0.22 * S;
  const frameBorder = 0.105 * S;
  const recessDepth = 0.085 * S;
  const plinthH = 0.24 * S;
  const plinthW = 0.56 * S;
  const plinthD = 0.96 * S;
  const plateH = 0.038 * S;
  const postOffsetX = Math.max(boardW * 0.34, 0.72 * S);
  const boardBottomY = 0.96 * S;
  const boardCenterY = boardBottomY + boardH * 0.5;
  const boardTopY = boardBottomY + boardH;
  const boardCenterZ = 0.06 * S;
  const postW = 0.135 * S;
  const postD = 0.145 * S;
  const postZ = boardCenterZ - boardD * 0.5 - postD * 0.38;
  const rBolt = 0.017 * S;
  const rRivet = 0.014 * S;
  const lampCount = boardWidth >= 3.6 ? 3 : 2;
  const canopyH = 0.18 * S;
  const topYFinal = hasApexCanopy ? (boardTopY + canopyH + 0.03 * S) : (boardTopY + 0.03 * S);

  const L = strictLayout({
    S, boardW, boardH, boardD, frameBorder, recessDepth,
    plinthH, plinthW, plinthD, plateH, postOffsetX,
    boardBottomY, boardCenterY, boardTopY, boardCenterZ,
    postW, postD, postZ, rBolt, rRivet, lampCount, canopyH, topYFinal
  });

  const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.6, 2.45);
  const weatherVal = roleProfile.weatheringPreset === 'worn' ? 'subtle' : roleProfile.weatheringPreset;

  const matFrame = makeMat('mat_board_frame', 'primary_surface', {
    color: pal.frame, roughness: 0.44, metalness: 0.18,
    microKind: 'panel_lines', weathering: weatherVal
  });
  const matLivery = makeMat('mat_board_livery', 'cloth_accent', {
    color: pal.livery, roughness: 0.40, metalness: 0.08,
    clearcoat: 0.25, clearcoatRoughness: 0.28
  });
  const matTrim = makeMat('mat_board_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.42, metalness: 0.06
  });
  const matSteel = makeMat('mat_board_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88,
    microKind: 'metal', weathering: weatherVal
  });
  const matDarkSteel = makeMat('mat_board_dark_steel', 'metal_hardware', {
    color: '#3A414A', roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84
  });
  const matConcrete = makeMat('mat_board_concrete', 'stone_mineral', {
    color: pal.concrete, roughness: 0.88, metalness: 0.02,
    microKind: 'stone', weathering: weatherVal
  });
  const matCurbA = makeMat('mat_curb_a', 'secondary_trim', {
    color: pal.curbA, roughness: 0.72, metalness: 0.02
  });
  const matCurbB = makeMat('mat_curb_b', 'secondary_trim', {
    color: pal.curbB, roughness: 0.74, metalness: 0.02
  });
  const matGlass = makeMat('mat_board_glass', 'glass_clear', {
    color: '#D8F2FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.20, depthWrite: false, side: THREE.FrontSide
  });
  const matLedAccent = makeMat('mat_led_accent', 'emissive_core', {
    color: accentHex, roughness: 0.14, metalness: 0.10,
    emissive: accentHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
    dayEmissive: accentHex, dayEmissiveIntensity: 0.18,
    nightEmissive: accentHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matLampLens = makeMat('mat_lamp_lens', 'emissive_core', {
    color: pal.lamp, roughness: 0.12, metalness: 0.08,
    emissive: pal.lamp, emissiveIntensity: nightMode ? 1.65 : 0.12,
    dayEmissive: pal.lamp, dayEmissiveIntensity: 0.12,
    nightEmissive: pal.lamp, nightEmissiveIntensity: 1.65
  });

  const matAdDecal = makeCanvasDecal('mat_racing_ad_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.adBg;
    ctx2d.fillRect(0, 0, w, h);

    // Diagonal speed stripes
    ctx2d.fillStyle = pal.livery;
    ctx2d.beginPath();
    ctx2d.moveTo(0, 0);
    ctx2d.lineTo(w * 0.26, 0);
    ctx2d.lineTo(w * 0.16, h);
    ctx2d.lineTo(0, h);
    ctx2d.closePath();
    ctx2d.fill();

    ctx2d.fillStyle = accentHex;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.28, 0);
    ctx2d.lineTo(w * 0.32, 0);
    ctx2d.lineTo(w * 0.22, h);
    ctx2d.lineTo(w * 0.18, h);
    ctx2d.closePath();
    ctx2d.fill();

    // Checkered right edge band
    const sq = 22;
    for (let row = 0; row < Math.ceil(h / sq); row++) {
      for (let col = 0; col < 3; col++) {
        ctx2d.fillStyle = (row + col) % 2 === 0 ? '#F2F4F8' : '#1E242E';
        ctx2d.fillRect(w - (3 - col) * sq - 14, row * sq, sq, sq);
      }
    }

    // Inner racing border
    ctx2d.strokeStyle = pal.trim;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);

    // Speed chevron emblem on left
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.beginPath();
    ctx2d.moveTo(46, h * 0.34);
    ctx2d.lineTo(96, h * 0.50);
    ctx2d.lineTo(46, h * 0.66);
    ctx2d.lineTo(62, h * 0.50);
    ctx2d.closePath();
    ctx2d.fill();

    // Typography with strict maxWidth
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 54px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText(pal.adTitle, w * 0.56, h * 0.43, w * 0.48);

    ctx2d.fillStyle = accentHex;
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText(pal.adSub, w * 0.56, h * 0.66, w * 0.46);

    // Bottom horizontal accent bar
    ctx2d.fillStyle = pal.livery;
    ctx2d.fillRect(w * 0.34, h * 0.77, w * 0.44, 8);
  }, {
    width: 512, height: 256, roughness: 0.32, metalness: 0.05,
    transparent: false,
    emissive: '#FFFFFF', emissiveIntensity: nightMode ? 0.55 : 0.04,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.04,
    nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.55
  });

  const matRearStencil = makeCanvasDecal('mat_rear_stencil_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252B34';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = accentHex;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = accentHex;
    ctx2d.fillRect(24, 24, w - 48, 28);
    ctx2d.fillStyle = '#14181F';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SECTOR 04 · 240V', w * 0.5, 38, w - 64);
    ctx2d.fillStyle = '#DCE3EC';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('CIRCUIT MEDIA UNIT', w * 0.5, h * 0.64, w - 48);
  }, { width: 256, height: 128, roughness: 0.50, metalness: 0.12 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.apex_red;
    const aHex = rHex(applied.accentColor, p.accent);
    if (matByName.mat_board_frame) matByName.mat_board_frame.color.set(p.frame);
    if (matByName.mat_board_livery) matByName.mat_board_livery.color.set(p.livery);
    if (matByName.mat_board_trim) matByName.mat_board_trim.color.set(p.trim);
    if (matByName.mat_board_steel) matByName.mat_board_steel.color.set(p.steel);
    if (matByName.mat_board_concrete) matByName.mat_board_concrete.color.set(p.concrete);
    if (matByName.mat_curb_a) matByName.mat_curb_a.color.set(p.curbA);
    if (matByName.mat_curb_b) matByName.mat_curb_b.color.set(p.curbB);
    if (matByName.mat_led_accent) {
      matByName.mat_led_accent.color.set(aHex);
      setDayEmissive(matByName.mat_led_accent, aHex, 0.18);
      setNightEmissive(matByName.mat_led_accent, aHex, 1.45);
    }
    if (matByName.mat_lamp_lens) {
      matByName.mat_lamp_lens.color.set(p.lamp);
      setDayEmissive(matByName.mat_lamp_lens, p.lamp, 0.12);
      setNightEmissive(matByName.mat_lamp_lens, p.lamp, 1.65);
    }
    if (matByName.mat_racing_ad_decal) {
      setDayEmissive(matByName.mat_racing_ad_decal, '#FFFFFF', 0.04);
      setNightEmissive(matByName.mat_racing_ad_decal, '#FFFFFF', 0.55);
    }
  });

  // ---- 1. Twin Concrete Plinths, Apex Curb Caps, Steel Baseplates & Columns ----
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.028 * S, 2, smoothVal, 0.88));
  const curbSegW = (L.plinthW - 0.08 * S) / 3;
  const curbCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(curbSegW - 0.008 * S, 0.048 * S, 0.12 * S, 0.010 * S, 1, 2.6));
  const basePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW * 0.72, L.plateH, L.plinthD * 0.58, 0.012 * S, 1, 2.8));
  const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.028 * S, 6);
  const postH = L.boardTopY - L.plinthH - 0.04 * S;
  const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, postH, L.postD, 0.018 * S, 2, 2.6));
  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.048 * S, 0.075 * S, L.postD + 0.048 * S, 0.014 * S, 1, 2.8));

  const baseNodes = [];
  for (const [sideIdx, sx] of [-1, 1].entries()) {
    const tag = sx > 0 ? 'l' : 'r';
    const px = sx * L.postOffsetX;

    const plinth = markNamedPart(makeMesh(`plinth_${tag}`, plinthGeo, matConcrete));
    plinth.position.set(px, L.plinthH * 0.5, -0.08 * S);
    animGroup.add(plinth);
    baseNodes.push(plinth);

    // Front apex curb bumper strips on each concrete plinth
    for (let c = 0; c < 3; c++) {
      const cx = px + (c - 1) * curbSegW;
      const curb = makeMesh(`plinth_curb_${tag}_${c + 1}`, curbCapGeo, (c + sideIdx) % 2 === 0 ? matCurbA : matCurbB);
      curb.position.set(cx, 0.052 * S, -0.08 * S + L.plinthD * 0.5 - 0.03 * S);
      animGroup.add(curb);
    }

    const plate = markNamedPart(makeMesh(`base_plate_${tag}`, basePlateGeo, matSteel));
    plate.position.set(px, L.plinthH + L.plateH * 0.5 - 0.008 * S, L.postZ);
    animGroup.add(plate);

    for (const bx of [-1, 1]) {
      for (const bz of [-1, 1]) {
        const bolt = makeMesh(`base_bolt_${tag}_${bx > 0 ? 'a' : 'b'}_${bz > 0 ? 'f' : 'r'}`, boltGeo, matDarkSteel);
        bolt.position.set(px + bx * (L.plinthW * 0.25), L.plinthH + L.plateH + 0.004 * S, L.postZ + bz * (L.plinthD * 0.20));
        animGroup.add(bolt);
      }
    }

    const post = markNamedPart(makeMesh(`support_post_${tag}`, postGeo, matFrame));
    post.position.set(px, L.plinthH + postH * 0.5, L.postZ);
    animGroup.add(post);

    const collar = makeMesh(`post_collar_${tag}`, collarGeo, matSteel);
    collar.position.set(px, L.plinthH + L.plateH + 0.032 * S, L.postZ);
    animGroup.add(collar);

    // Rear angled structural buttress strut from concrete rear heel up to mid-upper post
    makeStrutBetween(
      `rear_brace_${tag}`,
      [px, L.plinthH - 0.02 * S, -0.08 * S - L.plinthD * 0.36],
      [px, L.boardCenterY + L.boardH * 0.16, L.postZ - L.postD * 0.35],
      [0.036 * S, 0.030 * S],
      matSteel,
      { embed: 0.03 * S, radialSeg: lodSeg(8, 6), parent: animGroup }
    );
  }
  plinthGeo.dispose(); curbCapGeo.dispose(); basePlateGeo.dispose(); boltGeo.dispose(); postGeo.dispose(); collarGeo.dispose();

  // Horizontal lower tie-bar connecting the two columns for crisp silhouette stability
  makeStrutBetween(
    'lower_tie_bar',
    [-L.postOffsetX, L.boardBottomY - 0.26 * S, L.postZ],
    [L.postOffsetX, L.boardBottomY - 0.26 * S, L.postZ],
    0.032 * S,
    matDarkSteel,
    { embed: 0.025 * S, radialSeg: lodSeg(8, 6), parent: animGroup }
  );

  // ---- 2. Main Recessed Billboard Cabinet, Ad Screen & Protective Glazing ----
  const cabinetGeo = makeRecessedPanel(L.boardW, L.boardH, L.boardD, L.frameBorder, L.recessDepth, 0.020 * S, { face: '+z' });
  const cabinetMesh = markNamedPart(makeMesh('board_cabinet', cabinetGeo, matFrame));
  cabinetMesh.position.set(0, L.boardCenterY, L.boardCenterZ);
  animGroup.add(cabinetMesh);
  cabinetGeo.dispose();

  const innerW = L.boardW - L.frameBorder * 2 - 0.016 * S;
  const innerH = L.boardH - L.frameBorder * 2 - 0.016 * S;
  const recessFloorZ = L.boardCenterZ + L.boardD * 0.5 - L.recessDepth;

  const screenGeo = makeRoundedBox(innerW, innerH, 0.018 * S, 0.004 * S, 1, 2.2);
  const screenMesh = markNamedPart(makeMesh('board_screen_panel', screenGeo, matDarkSteel));
  screenMesh.position.set(0, L.boardCenterY, recessFloorZ + 0.014 * S);
  animGroup.add(screenMesh);
  screenGeo.dispose();

  mountSurfaceDecal('ad_decal_front', screenMesh, matAdDecal, [innerW * 0.985, innerH * 0.985], {
    face: '+z',
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  const glassGeo = makeRoundedBox(innerW + 0.006 * S, innerH + 0.006 * S, 0.008 * S, 0.003 * S, 1, 2.2);
  const glassMesh = markNamedPart(makeMesh('board_front_glass', glassGeo, matGlass, false));
  glassMesh.position.set(0, L.boardCenterY, recessFloorZ + 0.044 * S);
  animGroup.add(glassMesh);
  glassGeo.dispose();

  // Top & bottom bold livery trim rails + localized LED accent strips
  const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boardW + 0.036 * S, 0.068 * S, L.boardD + 0.028 * S, 0.016 * S, 2, smoothVal));
  const ledStripGeo = makeRoundedBox(L.boardW - 0.24 * S, 0.022 * S, 0.016 * S, 0.005 * S, 1, 2.2);
  for (const [rIdx, sy] of [-1, 1].entries()) {
    const rTag = sy > 0 ? 'top' : 'bot';
    const rail = markNamedPart(makeMesh(`frame_rail_${rTag}`, railGeo, matLivery));
    rail.position.set(0, L.boardCenterY + sy * (L.boardH * 0.5 + 0.014 * S), L.boardCenterZ);
    animGroup.add(rail);

    const led = markNamedPart(makeMesh(`led_strip_${rTag}`, ledStripGeo, matLedAccent, false));
    led.position.set(0, L.boardCenterY + sy * (L.boardH * 0.5 + 0.014 * S), L.boardCenterZ + L.boardD * 0.5 + 0.016 * S);
    animGroup.add(led);
  }
  railGeo.dispose(); ledStripGeo.dispose();

  // Corner steel gusset brackets + chunky 1.5x rivets
  const gussetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.14 * S, L.boardD + 0.036 * S, 0.016 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const cTag = `${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`;
      const gusset = makeMesh(`corner_gusset_${cTag}`, gussetGeo, matSteel);
      gusset.position.set(sx * (L.boardW * 0.5 - 0.03 * S), L.boardCenterY + sy * (L.boardH * 0.5 - 0.03 * S), L.boardCenterZ);
      animGroup.add(gusset);

      const riv = makeMesh(`corner_rivet_${cTag}`, rivetGeo, matTrim);
      riv.position.set(sx * (L.boardW * 0.5 - 0.03 * S), L.boardCenterY + sy * (L.boardH * 0.5 - 0.03 * S), L.boardCenterZ + L.boardD * 0.5 + 0.022 * S);
      animGroup.add(riv);
    }
  }
  gussetGeo.dispose(); rivetGeo.dispose();

  // ---- 3. Rear Structural Chassis, Service Hatch & Asymmetric Power Control Box ----
  const rearFaceZ = L.boardCenterZ - L.boardD * 0.5;
  const crossBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boardW * 0.88, 0.082 * S, 0.075 * S, 0.012 * S, 1, 2.6));
  for (const [bIdx, by] of [L.boardCenterY - L.boardH * 0.28, L.boardCenterY + L.boardH * 0.28].entries()) {
    const beam = markNamedPart(makeMesh(`rear_crossbeam_${bIdx + 1}`, crossBeamGeo, matSteel));
    beam.position.set(0, by, rearFaceZ - 0.028 * S);
    animGroup.add(beam);
  }
  crossBeamGeo.dispose();

  // Rear diagonal X-bracing between columns
  makeStrutBetween(
    'rear_diag_brace_1',
    [-L.postOffsetX + 0.05 * S, L.boardCenterY - L.boardH * 0.26, rearFaceZ - 0.035 * S],
    [L.postOffsetX - 0.05 * S, L.boardCenterY + L.boardH * 0.26, rearFaceZ - 0.035 * S],
    0.022 * S,
    matDarkSteel,
    { embed: 0.02 * S, radialSeg: 6, parent: animGroup }
  );
  makeStrutBetween(
    'rear_diag_brace_2',
    [L.postOffsetX - 0.05 * S, L.boardCenterY - L.boardH * 0.26, rearFaceZ - 0.035 * S],
    [-L.postOffsetX + 0.05 * S, L.boardCenterY + L.boardH * 0.26, rearFaceZ - 0.035 * S],
    0.022 * S,
    matDarkSteel,
    { embed: 0.02 * S, radialSeg: 6, parent: animGroup }
  );

  // Rear center service hatch with safety stencil decal (back_34 detail)
  const hatchW = Math.min(0.84 * S, L.boardW * 0.34);
  const hatchH = 0.44 * S;
  const hatchGeo = bakeConvexEdgeHighlight(makeRoundedBox(hatchW, hatchH, 0.048 * S, 0.012 * S, 1, 2.6));
  const hatchMesh = markNamedPart(makeMesh('rear_service_hatch', hatchGeo, matFrame));
  hatchMesh.position.set(0, L.boardCenterY, rearFaceZ - 0.020 * S);
  animGroup.add(hatchMesh);
  hatchGeo.dispose();

  mountSurfaceDecal('rear_stencil_decal', hatchMesh, matRearStencil, [hatchW * 0.84, hatchH * 0.78], {
    face: '-z',
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  // Asymmetric side power control box on right column (-X) + conduit + glowing status LED
  const ctrlBoxX = -L.postOffsetX - L.postW * 0.5 - 0.085 * S;
  const ctrlBoxY = L.plinthH + 0.44 * S;
  const ctrlGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.28 * S, 0.15 * S, 0.018 * S, 2, smoothVal));
  const ctrlBox = markNamedPart(makeMesh('power_control_box', ctrlGeo, matSteel));
  ctrlBox.position.set(ctrlBoxX, ctrlBoxY, L.postZ);
  animGroup.add(ctrlBox);
  ctrlGeo.dispose();

  const statusLedGeo = new THREE.SphereGeometry(0.018 * S, 8, 6);
  const statusLed = makeMesh('control_status_led', statusLedGeo, matLedAccent, false);
  statusLed.position.set(ctrlBoxX, ctrlBoxY + 0.075 * S, L.postZ + 0.074 * S);
  animGroup.add(statusLed);
  statusLedGeo.dispose();

  makeStrutBetween(
    'power_conduit',
    [ctrlBoxX + 0.02 * S, ctrlBoxY + 0.13 * S, L.postZ],
    [-L.postOffsetX, L.boardBottomY + 0.04 * S, L.postZ],
    0.018 * S,
    matDarkSteel,
    { embed: 0.02 * S, radialSeg: 6, parent: animGroup }
  );

  // ---- 4. Optional Structure Knob A: Apex Aerodynamic Canopy & Side Winglets ----
  if (hasApexCanopy) {
    const canopyW = L.boardW + 0.12 * S;
    const canopyGeo = bakeConvexEdgeHighlight(makeRoundedBox(canopyW, L.canopyH, L.boardD + 0.16 * S, 0.024 * S, 2, smoothVal, 0.92));
    const canopyMesh = markNamedPart(makeMesh('apex_canopy_wing', canopyGeo, matFrame));
    canopyMesh.position.set(0, L.boardTopY + L.canopyH * 0.5 + 0.026 * S, L.boardCenterZ + 0.04 * S);
    animGroup.add(canopyMesh);
    canopyGeo.dispose();

    // Checkered/striped racing crest bar along top canopy front
    const stripeCount = Math.max(6, Math.round(boardWidth * 2.5));
    const stripeW = (canopyW - 0.18 * S) / stripeCount;
    const stripeGeo = makeRoundedBox(stripeW - 0.008 * S, L.canopyH * 0.42, 0.022 * S, 0.004 * S, 1, 2.2);
    for (let i = 0; i < stripeCount; i++) {
      const sxPos = -((stripeCount - 1) * 0.5) * stripeW + i * stripeW;
      const st = makeMesh(`canopy_checker_${i + 1}`, stripeGeo, i % 2 === 0 ? matLivery : matTrim);
      st.position.set(sxPos, L.boardTopY + L.canopyH * 0.5 + 0.026 * S, L.boardCenterZ + (L.boardD + 0.16 * S) * 0.5 + 0.036 * S);
      animGroup.add(st);
    }
    stripeGeo.dispose();

    // Swept aerodynamic side winglet endplates on ±X
    const wingletPts = [
      [-0.14 * S, -0.44 * S],
      [0.24 * S, -0.36 * S],
      [0.32 * S, 0.36 * S],
      [0.14 * S, 0.56 * S],
      [-0.18 * S, 0.52 * S]
    ];
    const wingletGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(wingletPts, 0.042 * S, 0.010 * S, {
      axis: 'x', cornerRadius: 0.025 * S, bevelSegments: 1
    }));
    for (const sx of [-1, 1]) {
      const wTag = sx > 0 ? 'l' : 'r';
      const winglet = markNamedPart(makeMesh(`side_winglet_${wTag}`, wingletGeo, matLivery));
      winglet.position.set(sx * (L.boardW * 0.5 + 0.045 * S), L.boardCenterY + 0.18 * S, L.boardCenterZ);
      animGroup.add(winglet);
    }
    wingletGeo.dispose();
  }

  // ---- 5. Optional Structure Knob B: Overhead Motorsport Floodlights ----
  if (hasTopFloodlights) {
    const hoodGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.30 * S, 0.11 * S, 0.18 * S, 0.022 * S, 2, smoothVal, 0.86));
    const lensGeo = makeRoundedBox(0.24 * S, 0.024 * S, 0.12 * S, 0.006 * S, 1, 2.2);
    const finGeo = makeRoundedBox(0.22 * S, 0.026 * S, 0.018 * S, 0.004 * S, 1, 2.2);
    const bracketGeo = makeLatheProfile([[0, 0], [0.038 * S, 0], [0.038 * S, 0.045 * S], [0.028 * S, 0.055 * S], [0, 0.055 * S]], lodSeg(10, 8));

    const mountY = hasApexCanopy ? (L.boardTopY + L.canopyH + 0.02 * S) : (L.boardTopY + 0.035 * S);
    const spanW = L.boardW * 0.62;

    for (let i = 0; i < L.lampCount; i++) {
      const frac = L.lampCount === 1 ? 0.5 : i / (L.lampCount - 1);
      const lx = -spanW * 0.5 + frac * spanW;
      const lampY = mountY + 0.24 * S;
      const lampZ = L.boardCenterZ + 0.44 * S;

      const baseBrk = makeMesh(`floodlight_mount_${i + 1}`, bracketGeo, matSteel);
      baseBrk.position.set(lx, mountY - 0.01 * S, L.boardCenterZ);
      animGroup.add(baseBrk);

      makeStrutBetween(
        `floodlight_arm_v_${i + 1}`,
        [lx, mountY, L.boardCenterZ],
        [lx, lampY + 0.04 * S, L.boardCenterZ + 0.06 * S],
        0.024 * S,
        matSteel,
        { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
      );
      makeStrutBetween(
        `floodlight_arm_h_${i + 1}`,
        [lx, lampY + 0.04 * S, L.boardCenterZ + 0.05 * S],
        [lx, lampY + 0.02 * S, lampZ - 0.04 * S],
        0.022 * S,
        matSteel,
        { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
      );

      const hood = markNamedPart(makeMesh(`floodlight_hood_${i + 1}`, hoodGeo, matFrame));
      hood.position.set(lx, lampY, lampZ);
      hood.rotation.x = 0.42;
      animGroup.add(hood);

      const lens = markNamedPart(makeMesh(`floodlight_lens_${i + 1}`, lensGeo, matLampLens, false));
      lens.position.set(lx, lampY - 0.048 * S, lampZ - 0.020 * S);
      lens.rotation.x = 0.42;
      animGroup.add(lens);

      // Top cooling fin detail for top_down silhouette
      const fin = makeMesh(`floodlight_fin_${i + 1}`, finGeo, matSteel);
      fin.position.set(lx, lampY + 0.058 * S, lampZ + 0.015 * S);
      fin.rotation.x = 0.42;
      animGroup.add(fin);
    }
    hoodGeo.dispose(); lensGeo.dispose(); finGeo.dispose(); bracketGeo.dispose();
  }

  // ---- 6. Sockets & Analytical Colliders ----
  addSocket('top_stack', animGroup, [0, L.topYFinal, L.boardCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [L.boardW * 0.5 + 0.06 * S, L.boardTopY - 0.06 * S, L.boardCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_2', animGroup, [-L.boardW * 0.5 - 0.06 * S, L.boardTopY - 0.06 * S, L.boardCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(cabinetMesh, {
    name: 'col_ad_board_main',
    type: 'box',
    parentNode: animGroup,
    pad: 0.04 * S,
    layer: 'prop'
  });
  addAutoCollider(baseNodes, {
    name: 'col_ad_board_base',
    type: 'box',
    parentNode: animGroup,
    pad: 0.02 * S,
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