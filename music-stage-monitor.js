// Asset: music_stage_monitor | Pack: music_stage | OpenPoly3D V1.0 Recipe
// Active 12-inch live-stage floor wedge monitor with 43-degree acoustic baffle, coaxial/horn drivers,
// recessed side carry handles, removable perforated steel grille + boot rail, and outward-swinging rear amp door.

export const meta = {
  id: 'music_stage_monitor',
  name: 'Music Stage Monitor',
  pack: 'music_stage',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.55,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'audio_monitor', 'openable_service_bay', 'customizable_colorway'],
  sceneTags: ['music', 'stage', 'concert', 'speaker', 'monitor', 'audio', 'pro_equipment', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top flat crown of wedge cabinet for setlists, wireless receivers, or small stage props',
    interior_socket: 'Inside recessed rear amplifier bay for XLR/Speakon cable plug-ins or status VFX',
    wall_mount: 'Right-side 35mm pole-mount socket for tripod stand or stage truss mounting'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'tour_obsidian',
      options: ['tour_obsidian', 'studio_ivory', 'vintage_tweed']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    widthSpan: {
      type: 'number',
      group: 'proportion',
      default: 0.70,
      min: 0.58,
      max: 0.84,
      step: 0.04
    },
    hasProtectiveGrille: {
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
      step: 0.2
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
      min: 0.85,
      max: 1.15,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Tour Obsidian Wedge',
      values: { colorway: 'tour_obsidian', accentColor: '', widthSpan: 0.70, hasProtectiveGrille: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Studio Wedge',
      values: { colorway: 'studio_ivory', accentColor: '', widthSpan: 0.58, hasProtectiveGrille: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Open-Bay Monitor',
      values: { colorway: 'tour_obsidian', accentColor: '', widthSpan: 0.84, hasProtectiveGrille: true, openAmount: 0.8, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Concert Night Active',
      values: { colorway: 'tour_obsidian', accentColor: '#00E5FF', widthSpan: 0.74, hasProtectiveGrille: true, openAmount: 0.6, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Vintage Exposed Driver',
      values: { colorway: 'vintage_tweed', accentColor: '#FF9E2C', widthSpan: 0.78, hasProtectiveGrille: false, openAmount: 0.2, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'stage_mic_stand',
    'dj_mixing_console',
    'concert_truss_spotlight',
    'electric_guitar_amp'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['tour_obsidian', 'studio_ivory', 'vintage_tweed'], 'tour_obsidian');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const widthSpan = clamp(options.widthSpan, 0.58, 0.84, 0.70);
  const hasProtectiveGrille = options.hasProtectiveGrille !== undefined ? Boolean(options.hasProtectiveGrille) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({
    colorway, accentColor, widthSpan, hasProtectiveGrille, openAmount, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: 'ergonomic_furniture',
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    tour_obsidian: {
      cab: '#2B3038', rubber: '#1F232A', grille: '#3B424D', chrome: '#C0CCD8',
      cone: '#353C46', dustCap: '#505866', accent: '#00E5FF', badgeBg: '#1D222B'
    },
    studio_ivory: {
      cab: '#E4DFD5', rubber: '#3A404A', grille: '#4A5260', chrome: '#CFD8E2',
      cone: '#2E343E', dustCap: '#D4A24C', accent: '#2F6FD6', badgeBg: '#262C36'
    },
    vintage_tweed: {
      cab: '#9C6B3F', rubber: '#4E3422', grille: '#5A4A3A', chrome: '#D4A24C',
      cone: '#3A322C', dustCap: '#B8843B', accent: '#FF9E2C', badgeBg: '#3D2718'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.tour_obsidian;
  const glowHex = resolveHex(accentColor, pal.accent);

  const S = scaleVal;
  const cabW = widthSpan * S;
  const cabD = 0.44 * S;
  const halfD = cabD * 0.5;
  const footH = 0.024 * S;
  const cabH = 0.34 * S;
  const frontLipH = 0.076 * S;
  const rearWallH = cabH * 0.86;
  const topCrestZ = -halfD * 0.32;
  const bZ0 = halfD;
  const bY0 = footH + frontLipH;
  const bZ1 = topCrestZ;
  const bY1 = footH + cabH;
  const bDz = bZ1 - bZ0;
  const bDy = bY1 - bY0;
  const baffleLen = Math.hypot(bDz, bDy);
  const baffleNz = bDy / baffleLen;
  const baffleNy = -bDz / baffleLen;
  const baffleRotX = -Math.atan2(baffleNy, baffleNz);
  const baffleMidY = (bY0 + bY1) * 0.5;
  const baffleMidZ = (bZ0 + bZ1) * 0.5;
  const bayW = Math.min(cabW * 0.52, 0.34 * S);
  const bayH = rearWallH * 0.68;
  const bayD = 0.048 * S;
  const rearMidY = footH + rearWallH * 0.5;
  const rWoofer = Math.min(baffleLen * 0.34, cabW * 0.21);
  const rDustCap = rWoofer * 0.32;
  const rPort = 0.028 * S;
  const rFoot = 0.028 * S;
  const rKnob = 0.011 * S;
  const rJack = 0.014 * S;
  const rRail = 0.011 * S;

  const L = strictLayout({
    S, cabW, cabD, halfD, footH, cabH, frontLipH, rearWallH, topCrestZ,
    bZ0, bY0, bZ1, bY1, baffleLen, baffleNz, baffleNy, baffleRotX, baffleMidY, baffleMidZ,
    bayW, bayH, bayD, rearMidY, rWoofer, rDustCap, rPort, rFoot, rKnob, rJack, rRail
  });

  const smoothVal = roleProfile.smoothness || 2.45;
  const matCab = makeMat('mat_monitor_cab', 'primary_surface', {
    color: pal.cab, roughness: 0.82, metalness: 0.02, microKind: 'leather', weathering: 'subtle'
  });
  const matRubber = makeMat('mat_monitor_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matGrille = makeMat('mat_monitor_grille', 'metal_hardware', {
    color: pal.grille, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, microKind: 'panel_lines'
  });
  const matChrome = makeMat('mat_monitor_chrome', 'metal_hardware', {
    color: pal.chrome, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matCone = makeMat('mat_monitor_cone', 'secondary_trim', {
    color: pal.cone, roughness: 0.68, metalness: 0.04, microKind: 'carbon_weave'
  });
  const matDustCap = makeMat('mat_monitor_dustcap', 'primary_surface', {
    color: pal.dustCap, roughness: 0.30, metalness: 0.20
  });
  const matGlow = makeMat('mat_monitor_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.26,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.26,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.tour_obsidian;
    const gHex = rHex(applied.accentColor, p.accent);
    if (matByName.mat_monitor_cab) matByName.mat_monitor_cab.color.set(p.cab);
    if (matByName.mat_monitor_rubber) matByName.mat_monitor_rubber.color.set(p.rubber);
    if (matByName.mat_monitor_grille) matByName.mat_monitor_grille.color.set(p.grille);
    if (matByName.mat_monitor_chrome) matByName.mat_monitor_chrome.color.set(p.chrome);
    if (matByName.mat_monitor_cone) matByName.mat_monitor_cone.color.set(p.cone);
    if (matByName.mat_monitor_dustcap) matByName.mat_monitor_dustcap.color.set(p.dustCap);
    if (matByName.mat_monitor_glow) {
      matByName.mat_monitor_glow.color.set(gHex);
      setDayEmissive(matByName.mat_monitor_glow, gHex, 0.26);
      setNightEmissive(matByName.mat_monitor_glow, gHex, 1.45);
    }
  });

  // 1. Primary Wedge Cabinet Enclosure (extruded along X; 2D [u=Z, v=Y])
  const wedgePts = [
    [-L.halfD, L.footH],
    [L.halfD, L.footH],
    [L.halfD, L.footH + L.frontLipH],
    [L.topCrestZ, L.footH + L.cabH],
    [-L.halfD, L.footH + L.rearWallH]
  ];
  const wedgeGeo = makeBeveledExtrude(wedgePts, L.cabW - 0.032 * S, 0.016 * S, {
    axis: 'x',
    cornerRadius: 0.020 * S,
    cornerSegments: 3,
    bevelSegments: 2,
    smoothBevel: true
  });
  const cabMesh = markNamedPart(makeMesh('monitor_wedge_cabinet', wedgeGeo, matCab));
  animGroup.add(cabMesh);
  wedgeGeo.dispose();

  // 2. Heavy-Duty Rubber Isolation Feet & Corner Bumpers
  const footGeo = makeLatheProfile([
    [0, 0],
    [L.rFoot, 0],
    [L.rFoot * 0.96, L.footH * 0.65],
    [L.rFoot * 0.78, L.footH + 0.008 * S],
    [0, L.footH + 0.008 * S]
  ], 12);
  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.056 * S, 0.058 * S, 0.014 * S, 2, smoothVal));
  for (const sx of [-1, 1]) {
    const sTag = sx > 0 ? 'l' : 'r';
    for (const sz of [-1, 1]) {
      const zTag = sz > 0 ? 'f' : 'b';
      const foot = makeMesh(`monitor_foot_${sTag}_${zTag}`, footGeo, matRubber);
      foot.position.set(sx * (L.cabW * 0.5 - 0.075 * S), 0, sz * (L.halfD - 0.068 * S));
      animGroup.add(foot);

      const botBump = makeMesh(`monitor_bumper_bot_${sTag}_${zTag}`, bumperGeo, matRubber);
      botBump.position.set(sx * (L.cabW * 0.5 - 0.018 * S), L.footH + 0.028 * S, sz * (L.halfD - 0.018 * S));
      animGroup.add(botBump);
    }

    const topBumpRear = makeMesh(`monitor_bumper_top_${sTag}_b`, bumperGeo, matRubber);
    topBumpRear.position.set(sx * (L.cabW * 0.5 - 0.018 * S), L.footH + L.rearWallH - 0.020 * S, -L.halfD + 0.018 * S);
    const topBumpCrest = makeMesh(`monitor_bumper_top_${sTag}_f`, bumperGeo, matRubber);
    topBumpCrest.position.set(sx * (L.cabW * 0.5 - 0.018 * S), L.footH + L.cabH - 0.022 * S, L.topCrestZ + 0.010 * S);
    animGroup.add(topBumpRear, topBumpCrest);

    // Side Recessed Pocket Carry Handles
    const handleFace = sx > 0 ? '+x' : '-x';
    const handleCup = markNamedPart(makeMesh(
      `monitor_handle_cup_${sTag}`,
      makeRecessedPanel(0.044 * S, 0.11 * S, 0.15 * S, 0.016 * S, 0.032 * S, 0.005 * S, { face: handleFace }),
      matGrille
    ));
    handleCup.position.set(sx * (L.cabW * 0.5 - 0.010 * S), L.footH + L.rearWallH * 0.48, -0.045 * S);
    animGroup.add(handleCup);

    const gripX = sx * (L.cabW * 0.5 - 0.004 * S);
    makeStrutBetween(
      `monitor_handle_bar_${sTag}`,
      [gripX, L.footH + L.rearWallH * 0.48, -0.105 * S],
      [gripX, L.footH + L.rearWallH * 0.48, 0.015 * S],
      0.010 * S, matChrome, { parent: animGroup, embed: 0.012 * S }
    );
  }
  footGeo.dispose();
  bumperGeo.dispose();

  // Right-side 35mm Pole-Mount Cup (-X face, lower rear)
  const poleCupGeo = makeLatheProfile([
    [0, 0],
    [0.036 * S, 0],
    [0.036 * S, 0.012 * S],
    [0.022 * S, 0.014 * S],
    [0.020 * S, 0.003 * S],
    [0, 0.003 * S]
  ], 14);
  const poleCup = markNamedPart(makeMesh('monitor_pole_mount_cup', poleCupGeo, matGrille));
  poleCup.rotation.z = Math.PI * 0.5;
  poleCup.position.set(-L.cabW * 0.5 - 0.002 * S, L.footH + 0.095 * S, 0.055 * S);
  animGroup.add(poleCup);
  poleCupGeo.dispose();

  // 3. Angled 43-Degree Acoustic Baffle Assembly
  const baffleGroup = makeGroup('monitor_baffle_group');
  baffleGroup.position.set(0, L.baffleMidY, L.baffleMidZ);
  baffleGroup.rotation.set(L.baffleRotX, 0, 0);
  animGroup.add(baffleGroup);

  const baffleW = L.cabW - 0.088 * S;
  const baffleH = L.baffleLen - 0.042 * S;
  const baffleBezel = markNamedPart(makeMesh(
    'monitor_baffle_bezel',
    makeRecessedPanel(baffleW, baffleH, 0.036 * S, 0.024 * S, 0.022 * S, 0.006 * S, { face: '+z' }),
    matRubber
  ));
  baffleBezel.position.set(0, 0, -0.006 * S);
  baffleGroup.add(baffleBezel);

  // 12-inch Primary Woofer Driver (offset slightly left for pro asymmetrical 2-way layout)
  const wooferX = -baffleW * 0.17;
  const wooferY = 0.006 * S;
  const wooferGeo = makeLatheProfile([
    [0, 0.002 * S],
    [L.rDustCap * 0.85, 0.016 * S],
    [L.rDustCap, 0.004 * S],
    [L.rWoofer * 0.78, 0.026 * S],
    [L.rWoofer * 0.88, 0.034 * S],
    [L.rWoofer * 0.96, 0.026 * S],
    [L.rWoofer, 0.024 * S],
    [L.rWoofer, 0],
    [0, 0]
  ], 22);
  const wooferCone = markNamedPart(makeMesh('monitor_woofer_cone', wooferGeo, matCone));
  wooferCone.rotation.x = Math.PI * 0.5;
  wooferCone.position.set(wooferX, wooferY, -0.012 * S);
  baffleGroup.add(wooferCone);
  wooferGeo.dispose();

  const dustCapGeo = makeLatheProfile([
    [0, 0],
    [L.rDustCap, 0],
    [L.rDustCap * 0.88, 0.012 * S],
    [L.rDustCap * 0.45, 0.020 * S],
    [0, 0.022 * S]
  ], 16);
  const dustCap = markNamedPart(makeMesh('monitor_woofer_dustcap', dustCapGeo, matDustCap));
  dustCap.rotation.x = Math.PI * 0.5;
  dustCap.position.set(wooferX, wooferY, -0.008 * S);
  baffleGroup.add(dustCap);
  dustCapGeo.dispose();

  const rimGeo = new THREE.TorusGeometry(L.rWoofer * 0.98, 0.011 * S, 8, 22);
  const wooferRim = makeMesh('monitor_woofer_rim', rimGeo, matGrille);
  wooferRim.position.set(wooferX, wooferY, 0.010 * S);
  baffleGroup.add(wooferRim);
  rimGeo.dispose();

  const boltGeo = new THREE.CylinderGeometry(0.006 * S, 0.006 * S, 0.008 * S, 6);
  for (let i = 0; i < 6; i++) {
    const ang = (i / 6) * Math.PI * 2 + Math.PI / 6;
    const bolt = makeMesh(`monitor_woofer_bolt_${i + 1}`, boltGeo, matChrome);
    bolt.rotation.x = Math.PI * 0.5;
    bolt.position.set(wooferX + Math.cos(ang) * L.rWoofer * 0.98, wooferY + Math.sin(ang) * L.rWoofer * 0.98, 0.015 * S);
    baffleGroup.add(bolt);
  }
  boltGeo.dispose();

  // High-Frequency Compression Waveguide Horn (right side of baffle)
  const hornX = baffleW * 0.24;
  const hornY = baffleH * 0.14;
  const hornW = Math.min(baffleW * 0.30, 0.17 * S);
  const hornH = Math.min(baffleH * 0.38, 0.13 * S);
  const hornHousing = markNamedPart(makeMesh(
    'monitor_hf_horn',
    makeRecessedPanel(hornW, hornH, 0.032 * S, 0.018 * S, 0.022 * S, 0.005 * S, { face: '+z' }),
    matGrille
  ));
  hornHousing.position.set(hornX, hornY, 0.002 * S);
  baffleGroup.add(hornHousing);

  const phasePlugGeo = makeLatheProfile([
    [0, 0],
    [0.020 * S, 0],
    [0.016 * S, 0.012 * S],
    [0.006 * S, 0.022 * S],
    [0, 0.024 * S]
  ], 12);
  const phasePlug = makeMesh('monitor_hf_phase_plug', phasePlugGeo, matDustCap);
  phasePlug.rotation.x = Math.PI * 0.5;
  phasePlug.position.set(hornX, hornY, -0.004 * S);
  baffleGroup.add(phasePlug);
  phasePlugGeo.dispose();

  // Twin Bass Reflex Ports (lower right below horn)
  const portGeo = new THREE.TorusGeometry(L.rPort, 0.007 * S, 8, 14);
  const portWellGeo = new THREE.CylinderGeometry(L.rPort * 0.92, L.rPort * 0.85, 0.024 * S, 12);
  for (const [pIdx, px] of [[1, hornX - 0.042 * S], [2, hornX + 0.042 * S]]) {
    const portRing = makeMesh(`monitor_bass_port_ring_${pIdx}`, portGeo, matGrille);
    portRing.position.set(px, -baffleH * 0.22, 0.008 * S);
    const portWell = makeMesh(`monitor_bass_port_well_${pIdx}`, portWellGeo, matRubber);
    portWell.rotation.x = Math.PI * 0.5;
    portWell.position.set(px, -baffleH * 0.22, -0.004 * S);
    baffleGroup.add(portRing, portWell);
  }
  portGeo.dispose();
  portWellGeo.dispose();

  // Front Localized Status / Clip LED Strip (bottom baffle lip)
  const ledHousing = makeMesh('monitor_front_led_housing', makeRoundedBox(0.095 * S, 0.018 * S, 0.012 * S, 0.004 * S, 1, 2.5), matGrille);
  ledHousing.position.set(hornX, -baffleH * 0.40, 0.012 * S);
  const ledStrip = markNamedPart(makeMesh('monitor_front_led_strip', makeRoundedBox(0.068 * S, 0.008 * S, 0.008 * S, 0.003 * S, 1, 2.5), matGlow, false));
  ledStrip.position.set(hornX, -baffleH * 0.40, 0.016 * S);
  baffleGroup.add(ledHousing, ledStrip);

  // 4. Optional Protective Steel Acoustic Grille + Vocalist Boot Guard Rail (structure knob)
  const matBadgeDecal = makeCanvasDecal('mat_monitor_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.badgeBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.chrome;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = pal.accent;
    ctx2d.fillRect(20, h * 0.5 - 12, 16, 24);
    ctx2d.fillStyle = '#F2F6FA';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('STAGE 12A', 48, h * 0.5, w - 64);
  }, { width: 256, height: 96, roughness: 0.26, metalness: 0.35, transparent: false });

  if (hasProtectiveGrille) {
    const grilleFrame = markNamedPart(makeMesh(
      'monitor_grille_frame',
      makeRecessedPanel(baffleW - 0.012 * S, baffleH - 0.012 * S, 0.018 * S, 0.018 * S, 0.014 * S, 0.004 * S, { face: '+z', omitBack: true }),
      matGrille
    ));
    grilleFrame.position.set(0, 0, 0.022 * S);
    baffleGroup.add(grilleFrame);

    const slatCount = 7;
    const slatGeo = makeRoundedBox(baffleW - 0.044 * S, 0.011 * S, 0.006 * S, 0.0025 * S, 1, 2.4);
    for (let i = 0; i < slatCount; i++) {
      const frac = (i + 0.5) / slatCount - 0.5;
      const slat = makeMesh(`monitor_grille_slat_${i + 1}`, slatGeo, matGrille);
      slat.position.set(0, frac * (baffleH - 0.048 * S), 0.026 * S);
      baffleGroup.add(slat);
    }
    slatGeo.dispose();

    const ribGeo = makeRoundedBox(0.012 * S, baffleH - 0.044 * S, 0.008 * S, 0.003 * S, 1, 2.4);
    for (const [rIdx, rx] of [[1, -baffleW * 0.16], [2, baffleW * 0.16]]) {
      const rib = makeMesh(`monitor_grille_rib_${rIdx}`, ribGeo, matGrille);
      rib.position.set(rx, 0, 0.028 * S);
      baffleGroup.add(rib);
    }
    ribGeo.dispose();

    // Central Brand Emblem Badge mounted on Grille
    const badgePlate = markNamedPart(makeMesh('monitor_front_badge', bakeConvexEdgeHighlight(makeRoundedBox(0.135 * S, 0.048 * S, 0.012 * S, 0.004 * S, 1, 2.5)), matChrome));
    badgePlate.position.set(0, -baffleH * 0.34, 0.032 * S);
    baffleGroup.add(badgePlate);
    mountSurfaceDecal('monitor_front_badge_decal', badgePlate, matBadgeDecal, [0.122 * S, 0.040 * S], {
      face: '+z', surfaceOffset: 0.003 * S, parent: baffleGroup
    });

    // Iconic Tubular Chrome Vocalist Boot Guard Rail across Upper Crest
    const railHalfW = L.cabW * 0.36;
    const railY = L.footH + L.cabH + 0.026 * S;
    const railZ = L.topCrestZ - 0.036 * S;
    makeStrutBetween('monitor_boot_rail_top', [-railHalfW, railY, railZ], [railHalfW, railY, railZ], L.rRail, matChrome, { parent: animGroup, embed: 0.008 * S });
    for (const sx of [-1, 1]) {
      makeStrutBetween(
        `monitor_boot_rail_post_${sx > 0 ? 'l' : 'r'}`,
        [sx * railHalfW, L.footH + L.cabH - 0.022 * S, railZ],
        [sx * railHalfW, railY, railZ],
        L.rRail * 0.92, matChrome, { parent: animGroup, embed: 0.010 * S }
      );
    }
  } else {
    // Badge mounted directly on lower-left baffle bezel when grille is removed
    const badgePlate = markNamedPart(makeMesh('monitor_front_badge', bakeConvexEdgeHighlight(makeRoundedBox(0.125 * S, 0.042 * S, 0.010 * S, 0.004 * S, 1, 2.5)), matChrome));
    badgePlate.position.set(wooferX, -baffleH * 0.40, 0.012 * S);
    baffleGroup.add(badgePlate);
    mountSurfaceDecal('monitor_front_badge_decal', badgePlate, matBadgeDecal, [0.114 * S, 0.035 * S], {
      face: '+z', surfaceOffset: 0.003 * S, parent: baffleGroup
    });
  }

  // 5. Rear Active Amplifier & XLR/Speakon Recessed Service Bay (-Z Face)
  const rearBayZ = -L.halfD - 0.012 * S;
  const ampBay = markNamedPart(makeMesh(
    'monitor_rear_amp_bay',
    makeRecessedPanel(L.bayW, L.bayH, L.bayD, 0.016 * S, 0.030 * S, 0.005 * S, { face: '-z' }),
    matGrille
  ));
  ampBay.position.set(0, L.rearMidY, rearBayZ);
  animGroup.add(ampBay);

  const bayFloorZ = rearBayZ - L.bayD * 0.5 + 0.030 * S;
  const ampPlate = makeMesh('monitor_amp_backplate', makeRoundedBox(L.bayW - 0.036 * S, L.bayH - 0.036 * S, 0.008 * S, 0.002 * S, 1, 2.4), matRubber);
  ampPlate.position.set(0, L.rearMidY, bayFloorZ + 0.002 * S);
  animGroup.add(ampPlate);

  const matRearDecal = makeCanvasDecal('mat_monitor_amp_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1B2028';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#6E7A8A';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.fillRect(20, 20, w * 0.44, 34);
    ctx2d.fillStyle = '#10151C';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('DSP 800W CLASS-D', 28, 37, w * 0.40);
    ctx2d.fillStyle = '#D8E2EC';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('GAIN   LOW   HIGH', 24, 92, w * 0.44);
    ctx2d.fillText('XLR IN    LINK OUT', 24, 178, w * 0.46);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.fillRect(w * 0.56, 24, w * 0.38, 12);
    ctx2d.fillStyle = '#A8B6C6';
    ctx2d.font = '16px monospace';
    ctx2d.fillText('100-240V~ 50/60Hz', w * 0.56, 62, w * 0.38);
    ctx2d.fillText('45Hz - 20kHz +/-3dB', w * 0.56, 92, w * 0.38);
    ctx2d.fillText('MAX SPL: 132 dB', w * 0.56, 122, w * 0.38);
  }, { width: 512, height: 256, roughness: 0.32, metalness: 0.18, transparent: false });

  mountSurfaceDecal('monitor_rear_amp_decal', ampPlate, matRearDecal, [L.bayW - 0.044 * S, L.bayH - 0.044 * S], {
    face: '-z', surfaceOffset: 0.003 * S, parent: animGroup
  });

  // Vertical Aluminum Heatsink Fins (right side inside bay, -X in world)
  const finGeo = makeRoundedBox(0.006 * S, L.bayH * 0.54, 0.018 * S, 0.0015 * S, 1, 2.4);
  for (let i = 0; i < 6; i++) {
    const fin = makeMesh(`monitor_heatsink_fin_${i + 1}`, finGeo, matChrome);
    fin.position.set(-L.bayW * 0.10 - i * 0.018 * S, L.rearMidY - L.bayH * 0.06, bayFloorZ - 0.008 * S);
    animGroup.add(fin);
  }
  finGeo.dispose();

  // 3 Rotary Gain/EQ Knobs & Dual XLR Jacks (left side inside bay, +X in world)
  const knobGeo = makeLatheProfile([
    [0, 0],
    [L.rKnob, 0],
    [L.rKnob * 0.92, 0.014 * S],
    [L.rKnob * 0.78, 0.016 * S],
    [0, 0.016 * S]
  ], 12);
  for (let i = 0; i < 3; i++) {
    const knob = makeMesh(`monitor_eq_knob_${i + 1}`, knobGeo, matChrome);
    knob.rotation.x = -Math.PI * 0.5;
    knob.position.set(L.bayW * 0.08 + i * 0.036 * S, L.rearMidY + L.bayH * 0.14, bayFloorZ - 0.004 * S);
    animGroup.add(knob);
  }
  knobGeo.dispose();

  const jackGeo = makeLatheProfile([
    [0, 0],
    [L.rJack, 0],
    [L.rJack, 0.010 * S],
    [L.rJack * 0.65, 0.010 * S],
    [L.rJack * 0.65, 0.003 * S],
    [0, 0.003 * S]
  ], 12);
  for (const [jIdx, jx] of [[1, L.bayW * 0.12], [2, L.bayW * 0.28]]) {
    const jack = makeMesh(`monitor_xlr_jack_${jIdx}`, jackGeo, matChrome);
    jack.rotation.x = -Math.PI * 0.5;
    jack.position.set(jx, L.rearMidY - L.bayH * 0.22, bayFloorZ - 0.004 * S);
    animGroup.add(jack);
  }
  jackGeo.dispose();

  // Illuminated VU Meter / Power Rocker inside Rear Bay
  const rearLed = markNamedPart(makeMesh('monitor_rear_vu_led', makeRoundedBox(0.056 * S, 0.012 * S, 0.008 * S, 0.003 * S, 1, 2.4), matGlow, false));
  rearLed.position.set(-L.bayW * 0.20, L.rearMidY + L.bayH * 0.26, bayFloorZ - 0.006 * S);
  animGroup.add(rearLed);

  // 6. Articulated Weatherproof Rear Service Door (hinged at -X, swings OUTWARD toward -Z via +Y)
  const doorHingeX = -L.bayW * 0.5 + 0.006 * S;
  const doorHingeZ = rearBayZ - L.bayD * 0.5 - 0.004 * S;
  const doorPivot = markNamedPart(mountPivotAtLocal('door_r_pivot', animGroup, [doorHingeX, L.rearMidY, doorHingeZ], {
    role: 'service_door',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [0, 110] },
    defaultOpenRatio: openAmount
  }));
  const doorOff = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [0, openAmount * 1.65, 0] });

  const doorPanel = markNamedPart(makeMesh(
    'monitor_rear_service_door',
    bakeConvexEdgeHighlight(makeRoundedBox(L.bayW - 0.008 * S, L.bayH - 0.008 * S, 0.014 * S, 0.005 * S, 2, smoothVal)),
    matGrille
  ));
  doorPanel.position.set(L.bayW * 0.5 - 0.006 * S, 0, -0.007 * S);
  const doorLatch = makeMesh('monitor_rear_door_latch', bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.052 * S, 0.012 * S, 0.004 * S, 1, 2.5)), matChrome);
  doorLatch.position.set(L.bayW - 0.032 * S, 0, -0.016 * S);
  const doorHingeBarrel = makeMesh('monitor_rear_door_hinge', new THREE.CylinderGeometry(0.007 * S, 0.007 * S, L.bayH * 0.65, 8), matChrome);
  doorHingeBarrel.position.set(0, 0, -0.003 * S);
  doorOff.add(doorPanel, doorLatch, doorHingeBarrel);

  // 7. Standard Sockets & Analytical Collider
  addSocket('top_stack', animGroup, [0, L.footH + L.cabH * 0.94, (L.topCrestZ - L.halfD) * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [L.bayW * 0.16, L.rearMidY - L.bayH * 0.12, bayFloorZ - 0.012 * S], [0, Math.PI, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('wall_mount', animGroup, [-L.cabW * 0.5 - 0.012 * S, L.footH + 0.095 * S, 0.055 * S], [0, -Math.PI * 0.5, 0], {
    accepts: ['pipe_port', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_monitor_body',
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