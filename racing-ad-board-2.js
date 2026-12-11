// Asset: racing_ad_board | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Trackside motorsport sponsor billboard with recessed display frame, A-frame truss,
// optional tire-barrier ballast base, overhead gooseneck floodlights, and night backlight.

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
    clearanceRadius: 1.75,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'trackside_signage', 'illuminated_billboard', 'customizable_colorway'],
  sceneTags: ['racing', 'motorsport', 'billboard', 'signage', 'sponsor', 'trackside', 'ad_board'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top gantry crown mount for trackside marshaling beacons, cameras, or flag poles',
    slot_1: 'Left side wing bracket for auxiliary sponsor flags or track telemetry sensors',
    slot_2: 'Right side wing bracket for auxiliary sponsor flags or track telemetry sensors'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'apex_red',
      options: ['apex_red', 'turbo_blue', 'gt_carbon']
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
      max: 4.4,
      step: 0.2
    },
    hasOverheadLights: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasTireBarrierBase: {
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
      label: 'Apex GP Trackside Board',
      values: { colorway: 'apex_red', accentColor: '', boardWidth: 3.2, hasOverheadLights: true, hasTireBarrierBase: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Pit Lane Sign',
      values: { colorway: 'gt_carbon', accentColor: '', boardWidth: 2.2, hasOverheadLights: false, hasTireBarrierBase: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Circuit Sponsor Wall',
      values: { colorway: 'turbo_blue', accentColor: '', boardWidth: 4.4, hasOverheadLights: true, hasTireBarrierBase: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Endurance Floodlit Board',
      values: { colorway: 'gt_carbon', accentColor: '#00E5FF', boardWidth: 3.4, hasOverheadLights: true, hasTireBarrierBase: false, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Chicane Tire-Guarded Board',
      values: { colorway: 'turbo_blue', accentColor: '#FF9E2C', boardWidth: 2.8, hasOverheadLights: false, hasTireBarrierBase: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'racing_start_gantry',
    'trackside_tire_barrier',
    'pit_lane_timing_tower',
    'checkered_flag_stand'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['apex_red', 'turbo_blue', 'gt_carbon'], 'apex_red');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boardWidth = clamp(options.boardWidth, 2.2, 4.4, 3.2);
  const hasOverheadLights = options.hasOverheadLights !== undefined ? Boolean(options.hasOverheadLights) : true;
  const hasTireBarrierBase = options.hasTireBarrierBase !== undefined ? Boolean(options.hasTireBarrierBase) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, boardWidth, hasOverheadLights, hasTireBarrierBase, nightMode, scale: scaleVal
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
      frame: '#C93B4B',
      steel: '#3A414A',
      chrome: '#B8C4D0',
      trim: '#FFF6E5',
      stone: '#7A828E',
      rubber: '#2E333B',
      accent: '#FF9E2C',
      adBg: '#1C222D',
      adStripe: '#E63946',
      adHeadline: 'APEX GP'
    },
    turbo_blue: {
      frame: '#2F6FD6',
      steel: '#363E4A',
      chrome: '#C4D0DC',
      trim: '#FFCA3A',
      stone: '#7E8691',
      rubber: '#2B3038',
      accent: '#00E5FF',
      adBg: '#14243D',
      adStripe: '#2F80ED',
      adHeadline: 'TURBO 99'
    },
    gt_carbon: {
      frame: '#434B57',
      steel: '#2C313A',
      chrome: '#D4A24C',
      trim: '#F2B83B',
      stone: '#6F7782',
      rubber: '#252930',
      accent: '#00E5FF',
      adBg: '#181B22',
      adStripe: '#F2B83B',
      adHeadline: 'GT PRO'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.apex_red;
  const ledHex = resolveHex(accentColor, pal.accent);

  const S = scaleVal;
  const boardW = boardWidth * S;
  const boardH = 1.48 * S;
  const boardD = 0.22 * S;
  const frameBorder = 0.095 * S;
  const recessDepth = 0.048 * S;
  const plinthW = 0.56 * S;
  const plinthH = 0.16 * S;
  const plinthD = 0.92 * S;
  const legW = 0.11 * S;
  const legD = 0.11 * S;
  const legH = 0.86 * S;
  const legSpanX = boardW * 0.34;
  const boardBotY = plinthH + legH;
  const boardCenterY = boardBotY + boardH * 0.5;
  const boardTopY = boardBotY + boardH;
  const rBolt = 0.016 * S;
  const rRivet = 0.014 * S;
  const rTire = 0.24 * S;
  const tireH = 0.18 * S;
  const rConduit = 0.018 * S;
  const rMast = 0.014 * S;
  const lightCount = boardWidth >= 3.8 ? 3 : 2;
  const smoothness = clamp(roleProfile.smoothness, 2.2, 2.55, 2.35);

  const L = strictLayout({
    S, boardW, boardH, boardD, frameBorder, recessDepth,
    plinthW, plinthH, plinthD, legW, legD, legH, legSpanX,
    boardBotY, boardCenterY, boardTopY,
    rBolt, rRivet, rTire, tireH, rConduit, rMast, lightCount, smoothness
  });

  const matFrame = makeMat('mat_board_frame', 'primary_surface', {
    color: pal.frame, roughness: 0.42, metalness: 0.12,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matSteel = makeMat('mat_steel_truss', 'metal_hardware', {
    color: pal.steel, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88,
    microTexture: true, microKind: 'metal', weathering: 'subtle'
  });
  const matChrome = makeMat('mat_chrome_bolts', 'metal_hardware', {
    color: pal.chrome, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matTrim = makeMat('mat_trim_stripe', 'cloth_accent', {
    color: pal.trim, roughness: 0.52, metalness: 0.04
  });
  const matStone = makeMat('mat_ballast_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'stone', weathering: 'subtle'
  });
  const matRubber = makeMat('mat_rubber_tire', 'secondary_trim', {
    color: pal.rubber, roughness: 0.84, metalness: 0.03,
    microTexture: true, microKind: 'rubber'
  });
  const matGlass = makeMat('mat_glass_lens', 'glass_clear', {
    color: '#8FD3F4', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.38, depthWrite: false
  });
  const matLed = makeMat('mat_led_accent', 'emissive_core', {
    color: ledHex, roughness: 0.12, metalness: 0.14,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.16,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matAdFrontDecal = makeCanvasDecal('mat_ad_front_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.adBg;
    ctx2d.fillRect(0, 0, w, h);

    // Dynamic diagonal racing speed stripes
    ctx2d.fillStyle = pal.adStripe;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.04, 0);
    ctx2d.lineTo(w * 0.24, 0);
    ctx2d.lineTo(w * 0.14, h);
    ctx2d.lineTo(0, h);
    ctx2d.closePath();
    ctx2d.fill();

    ctx2d.fillStyle = pal.trim;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.26, 0);
    ctx2d.lineTo(w * 0.30, 0);
    ctx2d.lineTo(w * 0.20, h);
    ctx2d.lineTo(w * 0.16, h);
    ctx2d.closePath();
    ctx2d.fill();

    // Top and bottom checkered racing borders
    const sq = 16;
    for (let x = 0; x < w; x += sq) {
      const idx = Math.floor(x / sq);
      ctx2d.fillStyle = idx % 2 === 0 ? '#FFF6E5' : '#1A1E26';
      ctx2d.fillRect(x, 0, sq, 18);
      ctx2d.fillStyle = idx % 2 === 1 ? '#FFF6E5' : '#1A1E26';
      ctx2d.fillRect(x, h - 18, sq, 18);
    }

    // Stylized circular sponsor emblem
    const badgeX = w * 0.84;
    const badgeY = h * 0.50;
    ctx2d.fillStyle = pal.adStripe;
    ctx2d.beginPath();
    ctx2d.arc(badgeX, badgeY, 44, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#FFF6E5';
    ctx2d.lineWidth = 6;
    ctx2d.stroke();

    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('01', badgeX, badgeY + 2, 68);

    // Hero sponsor typography (explicit maxWidth)
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'italic bold 74px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText(pal.adHeadline, w * 0.29, h * 0.43, w * 0.44);

    ctx2d.fillStyle = pal.trim;
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('MOTORSPORT CIRCUIT', w * 0.29, h * 0.72, w * 0.44);
  }, {
    width: 512, height: 256, roughness: 0.34, metalness: 0.08,
    transparent: false,
    emissive: '#FFFFFF', emissiveIntensity: nightMode ? 0.52 : 0.04,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.04,
    nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.52
  });

  const matBackStencil = makeCanvasDecal('mat_back_service_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B313B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#F2B83B';
    ctx2d.fillRect(0, 0, w, 20);
    ctx2d.fillRect(0, h - 20, w, 20);
    ctx2d.strokeStyle = '#B8C4D0';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(8, 26, w - 16, h - 52);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SECTOR 04 // AD UNIT', w * 0.5, h * 0.43, w - 32);
    ctx2d.fillStyle = '#F2B83B';
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.fillText('240V FLOODLIGHT CIRCUIT', w * 0.5, h * 0.67, w - 32);
  }, { width: 256, height: 128, roughness: 0.48, metalness: 0.16, transparent: false });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.apex_red;
    const gHex = rHex(applied.accentColor, p.accent);
    if (matByName.mat_board_frame) matByName.mat_board_frame.color.set(p.frame);
    if (matByName.mat_steel_truss) matByName.mat_steel_truss.color.set(p.steel);
    if (matByName.mat_chrome_bolts) matByName.mat_chrome_bolts.color.set(p.chrome);
    if (matByName.mat_trim_stripe) matByName.mat_trim_stripe.color.set(p.trim);
    if (matByName.mat_ballast_stone) matByName.mat_ballast_stone.color.set(p.stone);
    if (matByName.mat_rubber_tire) matByName.mat_rubber_tire.color.set(p.rubber);
    if (matByName.mat_led_accent) {
      matByName.mat_led_accent.color.set(gHex);
      setDayEmissive(matByName.mat_led_accent, gHex, 0.16);
      setNightEmissive(matByName.mat_led_accent, gHex, 1.45);
    }
    if (matByName.mat_ad_front_decal) {
      setDayEmissive(matByName.mat_ad_front_decal, '#FFFFFF', 0.04);
      setNightEmissive(matByName.mat_ad_front_decal, '#FFFFFF', 0.52);
    }
  });

  // ---- 1. Primary Billboard Housing & Front Graphic ----
  const boardGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
    L.boardW, L.boardH, L.boardD, L.frameBorder, L.recessDepth, 0.022 * S, { upAxis: '+z' }
  ));
  const boardHousing = markNamedPart(makeMesh('ad_board_housing', boardGeo, matFrame));
  boardHousing.position.set(0, L.boardCenterY, 0);
  animGroup.add(boardHousing);
  boardGeo.dispose();

  mountSurfaceDecal('ad_board_front_graphic', boardHousing, matAdFrontDecal,
    [L.boardW - L.frameBorder * 2.08, L.boardH - L.frameBorder * 2.08], {
      face: '+z',
      insideRecess: true,
      recessDepth: L.recessDepth,
      surfaceOffset: 0.005 * S,
      parent: animGroup
    }
  );

  // Top aerodynamic race visor cap
  const visorGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [
      [-L.boardW * 0.48, 0],
      [L.boardW * 0.48, 0],
      [L.boardW * 0.44, 0.068 * S],
      [-L.boardW * 0.44, 0.068 * S]
    ],
    L.boardD + 0.04 * S, 0.012 * S, { axis: 'z', cornerRadius: 0.014 * S, bevelSegments: 2 }
  ));
  const topVisor = markNamedPart(makeMesh('board_top_visor', visorGeo, matSteel));
  topVisor.position.set(0, L.boardTopY - 0.012 * S, 0.012 * S);
  animGroup.add(topVisor);
  visorGeo.dispose();

  // Corner armor gusset brackets + chunky rivets
  const cornerPts = [
    [-0.16 * S, 0.16 * S], [0.16 * S, 0.16 * S], [0.16 * S, 0.05 * S],
    [0.05 * S, 0.05 * S], [0.05 * S, -0.16 * S], [-0.16 * S, -0.16 * S]
  ];
  const cornerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    cornerPts, L.boardD + 0.032 * S, 0.010 * S, { axis: 'z', cornerRadius: 0.014 * S, bevelSegments: 1 }
  ));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`;
      const gusset = makeMesh(`corner_gusset_${tag}`, cornerGeo, matSteel);
      gusset.position.set(
        sx * (L.boardW * 0.5 - 0.14 * S),
        L.boardCenterY + sy * (L.boardH * 0.5 - 0.14 * S),
        0
      );
      gusset.rotation.z = sx > 0
        ? (sy > 0 ? -Math.PI * 0.5 : Math.PI)
        : (sy > 0 ? 0 : Math.PI * 0.5);
      animGroup.add(gusset);

      const rivetF = makeMesh(`corner_rivet_f_${tag}`, rivetGeo, matChrome);
      rivetF.position.set(
        sx * (L.boardW * 0.5 - 0.052 * S),
        L.boardCenterY + sy * (L.boardH * 0.5 - 0.052 * S),
        L.boardD * 0.5 + 0.020 * S
      );
      animGroup.add(rivetF);
    }

    // Slim recessed side LED accent strips
    const ledStripGeo = makeRoundedBox(0.024 * S, L.boardH * 0.56, 0.026 * S, 0.006 * S, 1, L.smoothness);
    const ledStrip = makeMesh(`side_led_strip_${sx > 0 ? 'l' : 'r'}`, ledStripGeo, matLed, false);
    ledStrip.position.set(sx * (L.boardW * 0.5 + 0.008 * S), L.boardCenterY, L.boardD * 0.24);
    animGroup.add(ledStrip);
    ledStripGeo.dispose();

    // Side wing mounting brackets (host for slot_1 / slot_2)
    const wingBrkGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.16 * S, 0.08 * S, 0.010 * S, 1, L.smoothness));
    const wingBrk = makeMesh(`side_wing_bracket_${sx > 0 ? 'l' : 'r'}`, wingBrkGeo, matChrome);
    wingBrk.position.set(sx * (L.boardW * 0.5 + 0.022 * S), L.boardCenterY, -0.02 * S);
    animGroup.add(wingBrk);
    wingBrkGeo.dispose();
  }
  cornerGeo.dispose();
  rivetGeo.dispose();

  // ---- 2. Ballast Plinths, Stanchions & Rear A-Frame Truss ----
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.plinthW, L.plinthH, L.plinthD, 0.026 * S, 2, L.smoothness, 0.90
  ));
  const basePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.plinthW * 0.68, 0.032 * S, L.plinthD * 0.72, 0.008 * S, 1, L.smoothness
  ));
  const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.026 * S, 6);
  const legGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.legW, L.legH + L.boardH * 0.72, L.legD, 0.016 * S, 1, L.smoothness
  ));

  const plinthMeshes = [];
  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    const px = sx * L.legSpanX;

    const plinth = markNamedPart(makeMesh(`ballast_plinth_${sideTag}`, plinthGeo, matStone));
    plinth.position.set(px, L.plinthH * 0.5, -0.08 * S);
    animGroup.add(plinth);
    plinthMeshes.push(plinth);

    const plate = makeMesh(`stanchion_plate_${sideTag}`, basePlateGeo, matSteel);
    plate.position.set(px, L.plinthH + 0.014 * S, -0.08 * S);
    animGroup.add(plate);

    for (const bx of [-1, 1]) {
      for (const bz of [-1, 1]) {
        const bolt = makeMesh(`base_bolt_${sideTag}_${bx > 0 ? 'i' : 'o'}_${bz > 0 ? 'f' : 'b'}`, boltGeo, matChrome);
        bolt.position.set(px + bx * L.plinthW * 0.24, L.plinthH + 0.034 * S, -0.08 * S + bz * L.plinthD * 0.26);
        animGroup.add(bolt);
      }
    }

    // Main vertical steel stanchion rising into the back of the billboard
    const leg = markNamedPart(makeMesh(`stanchion_post_${sideTag}`, legGeo, matSteel));
    leg.position.set(px, L.plinthH + (L.legH + L.boardH * 0.72) * 0.5 - 0.01 * S, -L.boardD * 0.5 - L.legD * 0.36);
    animGroup.add(leg);

    // Rear diagonal A-frame stabilizer strut
    makeStrutBetween(
      `rear_kick_strut_${sideTag}`,
      [px, L.plinthH + 0.02 * S, -L.plinthD * 0.44],
      [px, L.boardCenterY + L.boardH * 0.24, -L.boardD * 0.5 - L.legD * 0.36],
      [0.036 * S, 0.030 * S],
      matSteel,
      { embed: 0.025 * S, radialSeg: 8, parent: animGroup }
    );

    // Front short knee gusset strut
    makeStrutBetween(
      `front_knee_strut_${sideTag}`,
      [px, L.plinthH + 0.02 * S, L.plinthD * 0.24],
      [px, L.boardBotY + 0.04 * S, -L.boardD * 0.5 - L.legD * 0.36],
      [0.028 * S, 0.026 * S],
      matChrome,
      { embed: 0.022 * S, radialSeg: 8, parent: animGroup }
    );
  }
  plinthGeo.dispose();
  basePlateGeo.dispose();
  boltGeo.dispose();
  legGeo.dispose();

  // Horizontal lower cross-brace + rear billboard truss spine rails (Back-3/4 Polish)
  const crossBraceGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.legSpanX * 2.0 + 0.06 * S, 0.068 * S, 0.068 * S, 0.012 * S, 1, L.smoothness
  ));
  const lowerBrace = markNamedPart(makeMesh('lower_cross_brace', crossBraceGeo, matSteel));
  lowerBrace.position.set(0, L.plinthH + L.legH * 0.46, -L.boardD * 0.5 - L.legD * 0.36);
  animGroup.add(lowerBrace);
  crossBraceGeo.dispose();

  const rearSpineGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.boardW * 0.86, 0.078 * S, 0.072 * S, 0.012 * S, 1, L.smoothness
  ));
  for (const [rIdx, ry] of [[1, L.boardCenterY + L.boardH * 0.28], [2, L.boardCenterY - L.boardH * 0.28]]) {
    const rail = makeMesh(`rear_truss_rail_${rIdx}`, rearSpineGeo, matSteel);
    rail.position.set(0, ry, -L.boardD * 0.5 - 0.028 * S);
    animGroup.add(rail);
  }
  rearSpineGeo.dispose();

  // Rear diagonal X-bracing between stanchions
  makeStrutBetween(
    'rear_x_brace_a',
    [-L.legSpanX, L.boardCenterY - L.boardH * 0.28, -L.boardD * 0.5 - 0.045 * S],
    [L.legSpanX, L.boardCenterY + L.boardH * 0.28, -L.boardD * 0.5 - 0.045 * S],
    0.022 * S,
    matChrome,
    { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
  );
  makeStrutBetween(
    'rear_x_brace_b',
    [L.legSpanX, L.boardCenterY - L.boardH * 0.28, -L.boardD * 0.5 - 0.045 * S],
    [-L.legSpanX, L.boardCenterY + L.boardH * 0.28, -L.boardD * 0.5 - 0.045 * S],
    0.022 * S,
    matChrome,
    { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
  );

  // Rear service stencil decal on back face of billboard
  mountSurfaceDecal('ad_board_back_stencil', boardHousing, matBackStencil,
    [0.64 * S, 0.32 * S], {
      face: '-z',
      offsetUV: [0, 0],
      surfaceOffset: 0.005 * S,
      parent: animGroup
    }
  );

  // ---- 3. Hero Asymmetry: Rear Junction Box + Conduit (Right) & Telemetry Mast (Left) ----
  const jBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.26 * S, 0.30 * S, 0.12 * S, 0.016 * S, 1, L.smoothness));
  const jBox = markNamedPart(makeMesh('rear_power_box', jBoxGeo, matSteel));
  jBox.position.set(-L.legSpanX - 0.14 * S, L.boardCenterY - 0.08 * S, -L.boardD * 0.5 - 0.068 * S);
  animGroup.add(jBox);
  jBoxGeo.dispose();

  const jLed = makeMesh('power_box_status_led', new THREE.SphereGeometry(0.016 * S, 8, 6), matLed, false);
  jLed.position.set(-L.legSpanX - 0.14 * S, L.boardCenterY + 0.01 * S, -L.boardD * 0.5 - 0.130 * S);
  animGroup.add(jLed);

  const conduitGeo = makeTaperedTube(
    [
      [-L.legSpanX - 0.14 * S, L.boardCenterY - 0.20 * S, -L.boardD * 0.5 - 0.068 * S],
      [-L.legSpanX - 0.06 * S, L.boardBotY - 0.08 * S, -L.boardD * 0.5 - 0.055 * S],
      [-L.legSpanX - 0.06 * S, L.plinthH + 0.01 * S, -L.boardD * 0.5 - 0.055 * S]
    ],
    L.rConduit,
    { tubularSeg: lodSeg(14, 8), radialSeg: 8 }
  );
  const conduitMesh = makeMesh('power_conduit_pipe', conduitGeo, matChrome);
  animGroup.add(conduitMesh);
  conduitGeo.dispose();

  // Asymmetric left-crown motorsport telemetry antenna mast
  const mastBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.09 * S, 0.07 * S, 0.09 * S, 0.012 * S, 1, L.smoothness));
  const mastBase = makeMesh('telemetry_mast_base', mastBaseGeo, matSteel);
  mastBase.position.set(L.boardW * 0.42, L.boardTopY + 0.055 * S, 0.01 * S);
  animGroup.add(mastBase);
  mastBaseGeo.dispose();

  const mastRod = makeMesh('telemetry_mast_rod', new THREE.CylinderGeometry(L.rMast * 0.65, L.rMast, 0.42 * S, 8), matChrome);
  mastRod.position.set(L.boardW * 0.42, L.boardTopY + 0.28 * S, 0.01 * S);
  animGroup.add(mastRod);

  const mastBeacon = makeMesh('telemetry_mast_beacon', new THREE.SphereGeometry(0.032 * S, 10, 8), matLed, false);
  mastBeacon.position.set(L.boardW * 0.42, L.boardTopY + 0.49 * S, 0.01 * S);
  animGroup.add(mastBeacon);

  // ---- 4. Optional Overhead Gooseneck Floodlight Gantry (hasOverheadLights) ----
  if (hasOverheadLights) {
    const hoodGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.095 * S, 0.20 * S, 0.016 * S, 1, L.smoothness, 0.80));
    const emitterGeo = makeRoundedBox(0.24 * S, 0.022 * S, 0.13 * S, 0.005 * S, 1, 2.2);
    const lensGeo = makeRoundedBox(0.26 * S, 0.014 * S, 0.15 * S, 0.004 * S, 1, 2.2);

    const lightXs = L.lightCount === 3
      ? [-L.boardW * 0.32, 0, L.boardW * 0.32]
      : [-L.boardW * 0.25, L.boardW * 0.25];

    for (const [idx, lx] of lightXs.entries()) {
      const armGeo = makeTaperedTube(
        [
          [lx, L.boardTopY - 0.04 * S, -L.boardD * 0.46],
          [lx, L.boardTopY + 0.34 * S, -0.02 * S],
          [lx, L.boardTopY + 0.36 * S, 0.34 * S],
          [lx, L.boardTopY + 0.24 * S, 0.56 * S]
        ],
        [0.026 * S, 0.024 * S, 0.022 * S, 0.020 * S],
        { tubularSeg: lodSeg(16, 10), radialSeg: 8 }
      );
      const arm = markNamedPart(makeMesh(`floodlight_arm_${idx + 1}`, armGeo, matChrome));
      animGroup.add(arm);
      armGeo.dispose();

      const hood = markNamedPart(makeMesh(`floodlight_hood_${idx + 1}`, hoodGeo, matSteel));
      hood.position.set(lx, L.boardTopY + 0.22 * S, 0.58 * S);
      hood.rotation.x = 0.56;
      animGroup.add(hood);

      const emitter = makeMesh(`floodlight_emitter_${idx + 1}`, emitterGeo, matLed, false);
      emitter.position.set(lx, L.boardTopY + 0.185 * S, 0.555 * S);
      emitter.rotation.x = 0.56;
      animGroup.add(emitter);

      const lens = makeMesh(`floodlight_lens_${idx + 1}`, lensGeo, matGlass, false);
      lens.position.set(lx, L.boardTopY + 0.172 * S, 0.545 * S);
      lens.rotation.x = 0.56;
      animGroup.add(lens);
    }
    hoodGeo.dispose();
    emitterGeo.dispose();
    lensGeo.dispose();

    const gantryBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(
      L.boardW * 0.72, 0.042 * S, 0.042 * S, 0.008 * S, 1, L.smoothness
    ));
    const gantryBar = makeMesh('floodlight_conduit_bar', gantryBarGeo, matSteel);
    gantryBar.position.set(0, L.boardTopY + 0.06 * S, -L.boardD * 0.46);
    animGroup.add(gantryBar);
    gantryBarGeo.dispose();
  }

  // ---- 5. Optional Trackside Tire-Barrier Ballast Base (hasTireBarrierBase) ----
  if (hasTireBarrierBase) {
    const tireGeo = makeLatheProfile([
      [0, 0],
      [L.rTire * 0.88, 0],
      [L.rTire, L.tireH * 0.22],
      [L.rTire, L.tireH * 0.78],
      [L.rTire * 0.88, L.tireH],
      [0, L.tireH]
    ], lodSeg(18, 12));
    const rimCapGeo = new THREE.CylinderGeometry(L.rTire * 0.52, L.rTire * 0.54, 0.032 * S, lodSeg(14, 10));

    const tireZ = L.plinthD * 0.42 + L.rTire * 0.52;
    for (const sx of [-1, 1]) {
      const sideTag = sx > 0 ? 'l' : 'r';
      const tx = sx * (L.legSpanX + 0.08 * S);

      for (const tier of [0, 1]) {
        const tire = markNamedPart(makeMesh(`tire_stack_${sideTag}_${tier + 1}`, tireGeo, matRubber));
        tire.position.set(tx, tier * (L.tireH - 0.006 * S), tireZ);
        animGroup.add(tire);
      }

      const cap = makeMesh(`tire_cap_${sideTag}`, rimCapGeo, matFrame);
      cap.position.set(tx, L.tireH * 2.0 - 0.008 * S, tireZ);
      animGroup.add(cap);
    }
    tireGeo.dispose();
    rimCapGeo.dispose();

    // Striped red/white trackside curb beam bridging between the two tire stacks
    const curbSpanW = Math.max(0.4 * S, (L.legSpanX + 0.08 * S) * 2 - L.rTire * 1.6);
    const curbGeo = bakeConvexEdgeHighlight(makeRoundedBox(curbSpanW, 0.14 * S, 0.18 * S, 0.020 * S, 1, L.smoothness, 0.86));
    const curbMesh = markNamedPart(makeMesh('trackside_curb_beam', curbGeo, matTrim));
    curbMesh.position.set(0, 0.07 * S, tireZ);
    animGroup.add(curbMesh);
    curbGeo.dispose();

    const stripeCount = Math.max(3, Math.floor(curbSpanW / (0.34 * S)));
    const stripeW = (curbSpanW * 0.86) / (stripeCount * 2);
    const stripeGeo = makeRoundedBox(stripeW, 0.148 * S, 0.188 * S, 0.012 * S, 1, L.smoothness, 0.86);
    for (let i = 0; i < stripeCount; i++) {
      const tFrac = stripeCount === 1 ? 0 : (i / (stripeCount - 1)) - 0.5;
      const stripe = makeMesh(`curb_stripe_${i + 1}`, stripeGeo, matFrame);
      stripe.position.set(tFrac * curbSpanW * 0.72, 0.072 * S, tireZ);
      animGroup.add(stripe);
    }
    stripeGeo.dispose();
  }

  // ---- 6. Standard Sockets & Analytical Colliders ----
  addSocket('top_stack', animGroup, [0, L.boardTopY + 0.068 * S, 0.012 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [-L.boardW * 0.5 - 0.055 * S, L.boardCenterY, -0.02 * S], [0, -Math.PI * 0.5, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_2', animGroup, [L.boardW * 0.5 + 0.055 * S, L.boardCenterY, -0.02 * S], [0, Math.PI * 0.5, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(boardHousing, {
    name: 'col_ad_board_panel',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(plinthMeshes, {
    name: 'col_ad_board_base',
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