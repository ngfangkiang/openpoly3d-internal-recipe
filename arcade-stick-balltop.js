// Asset: arcade_stick_balltop | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'arcade_stick_balltop',
  name: 'Arcade Stick Balltop',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.58,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_lever', 'retro_controller', 'customizable_colorway'],
  sceneTags: ['arcade', 'fightstick', 'joystick', 'balltop', 'retro_tech', 'gaming', 'controller'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Crown of the articulated balltop joystick for VFX sparks or mini topper props',
    interior_socket: 'Center of the recessed arcade control deck for status VFX or tabletop props',
    slot_1: 'Rear aviator cable bulkhead port for attaching power or data cables'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_astro',
      options: ['classic_astro', 'neo_obsidian', 'famicom_gold']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    deckWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.86,
      min: 0.68,
      max: 1.08,
      step: 0.04
    },
    buttonLayout: {
      type: 'select',
      group: 'structure',
      default: 'eight_vewlix',
      options: ['six_classic', 'eight_vewlix']
    },
    stickTilt: {
      type: 'number',
      group: 'state',
      default: 0.0,
      min: -1.0,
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
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Astro 8-Button',
      values: { colorway: 'classic_astro', accentColor: '', deckWidth: 0.86, buttonLayout: 'eight_vewlix', stickTilt: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Famicom 6-Button',
      values: { colorway: 'famicom_gold', accentColor: '', deckWidth: 0.68, buttonLayout: 'six_classic', stickTilt: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Tournament Obsidian Pro',
      values: { colorway: 'neo_obsidian', accentColor: '', deckWidth: 1.08, buttonLayout: 'eight_vewlix', stickTilt: 0.5, nightMode: false, scale: 1.2 }
    },
    night_or_state: {
      label: 'Neon Cyber Fightstick',
      values: { colorway: 'neo_obsidian', accentColor: '#00E5FF', deckWidth: 0.90, buttonLayout: 'eight_vewlix', stickTilt: -0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Retro Amber 6-Button Tilt',
      values: { colorway: 'classic_astro', accentColor: '#FF9E2C', deckWidth: 0.78, buttonLayout: 'six_classic', stickTilt: 0.7, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'crt_arcade_cabinet',
    'retro_game_cartridge',
    'coin_op_token_pile',
    'pixel_score_marquee'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_astro', 'neo_obsidian', 'famicom_gold'], 'classic_astro');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const deckWidth = clamp(options.deckWidth, 0.68, 1.08, 0.86);
  const buttonLayout = pick(options.buttonLayout, ['six_classic', 'eight_vewlix'], 'eight_vewlix');
  const stickTilt = clamp(options.stickTilt, -1.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, deckWidth, buttonLayout, stickTilt, nightMode, scale: scaleVal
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
    classic_astro: {
      body: '#ECE7DC',
      deck: '#2F3640',
      trim: '#3D4654',
      cheek: '#B8C4D0',
      wrist: '#463A34',
      ball: '#E03443',
      btnSec: '#2E9E9A',
      led: '#00E5FF',
      chrome: '#C8D3DE',
      rubber: '#262A30'
    },
    neo_obsidian: {
      body: '#2C313A',
      deck: '#1F232B',
      trim: '#464F5E',
      cheek: '#5A6577',
      wrist: '#252932',
      ball: '#E03B8B',
      btnSec: '#3B6FD6',
      led: '#00E5FF',
      chrome: '#BCC7D4',
      rubber: '#1C1F24'
    },
    famicom_gold: {
      body: '#7B242E',
      deck: '#3A2326',
      trim: '#D4A24C',
      cheek: '#C89B42',
      wrist: '#4A2B26',
      ball: '#F2B438',
      btnSec: '#ECE4D4',
      led: '#FF9E2C',
      chrome: '#D6B872',
      rubber: '#242022'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_astro;
  const ballHex = resolveHex(accentColor, pal.ball);
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const cabW = deckWidth * S;
  const cabD = 0.50 * S;
  const cabH = 0.145 * S;
  const footH = 0.022 * S;
  const deckY = footH + cabH;
  const bezelH = 0.032 * S;
  const bezelRecess = 0.012 * S;
  const panelY = deckY + bezelH - 0.008 * S - bezelRecess;
  const stickX = -cabW * 0.245;
  const stickZ = 0.018 * S;
  const pivotY = panelY - 0.014 * S;
  const rBall = 0.056 * S;
  const rShaft = 0.014 * S;
  const rDust = 0.068 * S;
  const shaftTopY = 0.142 * S;
  const rRim = 0.039 * S;
  const rCap = 0.031 * S;
  const rMini = 0.020 * S;
  const isEightBtn = buttonLayout === 'eight_vewlix';

  const L = strictLayout({
    S, cabW, cabD, cabH, footH, deckY, bezelH, bezelRecess, panelY,
    stickX, stickZ, pivotY, rBall, rShaft, rDust, shaftTopY,
    rRim, rCap, rMini, isEightBtn
  });

  const matBody = makeMat('mat_arcade_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.05,
    microTexture: true, microKind: 'panel_lines', normalScale: 0.35
  });
  const matDeck = makeMat('mat_arcade_deck', 'secondary_trim', {
    color: pal.deck, roughness: 0.38, metalness: 0.16
  });
  const matTrim = makeMat('mat_arcade_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.34, metalness: 0.28
  });
  const matCheek = makeMat('mat_arcade_cheek', 'metal_hardware', {
    color: pal.cheek, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
  });
  const matChrome = makeMat('mat_arcade_chrome', 'metal_hardware', {
    color: pal.chrome, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92
  });
  const matWrist = makeMat('mat_arcade_wrist', 'cloth_accent', {
    color: pal.wrist, roughness: 0.74, metalness: 0.03,
    microTexture: true, microKind: 'leather', normalScale: 0.55
  });
  const matRubber = makeMat('mat_arcade_rubber', 'stone_mineral', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'rubber', normalScale: 0.45
  });
  const matBalltop = makeMat('mat_arcade_balltop', 'glass_clear', {
    color: ballHex, roughness: 0.10, metalness: 0.12,
    clearcoat: 0.92, clearcoatRoughness: 0.08, hdrClearcoat: 0.95
  });
  const matBtnSec = makeMat('mat_arcade_btn_sec', 'primary_surface', {
    color: pal.btnSec, roughness: 0.14, metalness: 0.10,
    clearcoat: 0.78, clearcoatRoughness: 0.12
  });
  const matLed = makeMat('mat_arcade_led', 'emissive_core', {
    color: ledHex, roughness: 0.16, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.22,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_astro;
    const bHex = rHex(applied.accentColor, p.ball);
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_arcade_body) matByName.mat_arcade_body.color.set(p.body);
    if (matByName.mat_arcade_deck) matByName.mat_arcade_deck.color.set(p.deck);
    if (matByName.mat_arcade_trim) matByName.mat_arcade_trim.color.set(p.trim);
    if (matByName.mat_arcade_cheek) matByName.mat_arcade_cheek.color.set(p.cheek);
    if (matByName.mat_arcade_chrome) matByName.mat_arcade_chrome.color.set(p.chrome);
    if (matByName.mat_arcade_wrist) matByName.mat_arcade_wrist.color.set(p.wrist);
    if (matByName.mat_arcade_rubber) matByName.mat_arcade_rubber.color.set(p.rubber);
    if (matByName.mat_arcade_balltop) matByName.mat_arcade_balltop.color.set(bHex);
    if (matByName.mat_arcade_btn_sec) matByName.mat_arcade_btn_sec.color.set(p.btnSec);
    if (matByName.mat_arcade_led) {
      matByName.mat_arcade_led.color.set(lHex);
      setDayEmissive(matByName.mat_arcade_led, lHex, 0.22);
      setNightEmissive(matByName.mat_arcade_led, lHex, 1.45);
    }
  });

  // 1. Primary Chassis & Anti-Slip Rubber Feet
  const chassisGeo = makeRoundedBox(L.cabW, L.cabH, L.cabD, 0.028 * S, {
    segments: 3, smoothness: roleProfile.smoothness || 2.5, taper: 0.95, taperAnchor: 'bottom'
  });
  const chassisMesh = markNamedPart(makeMesh('arcade_chassis_base', chassisGeo, matBody));
  chassisMesh.position.set(0, L.footH + L.cabH * 0.5, 0);
  animGroup.add(chassisMesh);
  chassisGeo.dispose();

  const footGeo = makeLatheProfile([
    [0, 0], [0.044 * S, 0], [0.048 * S, 0.005 * S], [0.042 * S, L.footH + 0.008 * S], [0, L.footH + 0.008 * S]
  ], 14);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`arcade_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.cabW * 0.5 - 0.085 * S), 0, sz * (L.cabD * 0.5 - 0.080 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  // 2. Recessed Top Control Deck Bezel
  const bezelGeo = makeRecessedPanel(
    L.cabW * 0.92, L.bezelH, L.cabD * 0.85,
    0.032 * S, L.bezelRecess, 0.008 * S, { upAxis: '+y' }
  );
  const bezelMesh = markNamedPart(makeMesh('arcade_top_bezel', bezelGeo, matDeck));
  bezelMesh.position.set(0, L.deckY + L.bezelH * 0.5 - 0.008 * S, -0.006 * S);
  animGroup.add(bezelMesh);
  bezelGeo.dispose();

  // 3. Ergonomic Sloped Front Wrist Rest & Fastener Clips
  const wristW = L.cabW * 0.86;
  const wristProfile = [
    [0, 0],
    [0.068 * S, 0],
    [0.068 * S, 0.020 * S],
    [0.012 * S, 0.072 * S],
    [0, 0.072 * S]
  ];
  const wristGeo = makeBeveledExtrude(wristProfile, wristW, 0.008 * S, {
    axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2
  });
  const wristMesh = markNamedPart(makeMesh('arcade_wrist_rest', wristGeo, matWrist));
  wristMesh.position.set(0, L.footH + 0.022 * S, L.cabD * 0.5 - 0.012 * S);
  animGroup.add(wristMesh);
  wristGeo.dispose();

  const clipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.036 * S, 0.028 * S, 0.006 * S, 2, 2.5));
  for (const sx of [-1, 1]) {
    const clip = makeMesh(`arcade_wrist_clip_${sx > 0 ? 'l' : 'r'}`, clipGeo, matTrim);
    clip.position.set(sx * (wristW * 0.44), L.footH + 0.056 * S, L.cabD * 0.5 + 0.022 * S);
    clip.rotation.x = 0.58;
    animGroup.add(clip);
  }
  clipGeo.dispose();

  // 4. Side Bumper Cheek Rails & Hex Socket Bolts
  const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, L.cabH * 0.68, L.cabD * 0.76, 0.008 * S, 2, 2.5));
  const boltGeo = makeLatheProfile([
    [0, 0], [0.011 * S, 0], [0.011 * S, 0.007 * S], [0.007 * S, 0.010 * S], [0, 0.010 * S]
  ], 6);
  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    const cheek = markNamedPart(makeMesh(`arcade_side_cheek_${sideTag}`, cheekGeo, matCheek));
    cheek.position.set(sx * (L.cabW * 0.5 - 0.002 * S), L.footH + L.cabH * 0.50, 0);
    animGroup.add(cheek);

    for (const [bIdx, bz] of [[1, -0.30], [2, -0.10], [3, 0.10], [4, 0.30]]) {
      const bolt = makeMesh(`arcade_side_bolt_${sideTag}_${bIdx}`, boltGeo, matChrome);
      bolt.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
      bolt.position.set(sx * (L.cabW * 0.5 + 0.009 * S), L.footH + L.cabH * 0.50, bz * L.cabD);
      animGroup.add(bolt);
    }
  }
  cheekGeo.dispose();
  boltGeo.dispose();

  // 5. Front Chin LED Accent Bar & Marquee Nameplate
  const chinLedGeo = makeRoundedBox(L.cabW * 0.52, 0.012 * S, 0.014 * S, 0.004 * S, 1, 2.4);
  const chinLed = markNamedPart(makeMesh('arcade_front_led_bar', chinLedGeo, matLed, false));
  chinLed.position.set(0, L.footH + 0.014 * S, L.cabD * 0.5 + 0.048 * S);
  animGroup.add(chinLed);
  chinLedGeo.dispose();

  const badgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, 0.040 * S, 0.014 * S, 0.004 * S, 1, 2.6));
  const badgeMesh = markNamedPart(makeMesh('arcade_front_badge', badgeGeo, matTrim));
  badgeMesh.position.set(0, L.footH + 0.056 * S, L.cabD * 0.5 + 0.025 * S);
  badgeMesh.rotation.x = 0.58;
  animGroup.add(badgeMesh);
  badgeGeo.dispose();

  const matBadgeDecal = makeCanvasDecal('mat_arcade_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E232B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(5, 5, w - 10, h - 10);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ARCADE PRO', w * 0.5, h * 0.52, w - 26);
  }, { width: 256, height: 64, roughness: 0.30, metalness: 0.25 });
  mountSurfaceDecal('arcade_badge_label', badgeMesh, matBadgeDecal, [0.18 * S, 0.032 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 6. Top Deck Graphic Decal (Directional Arrows & Racing Stripes)
  const matDeckDecal = makeCanvasDecal('mat_arcade_deck_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = 'rgba(255,246,229,0.22)';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.fillStyle = 'rgba(224,52,67,0.75)';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.36, 18);
    ctx2d.lineTo(w * 0.42, 18);
    ctx2d.lineTo(w * 0.33, h - 18);
    ctx2d.lineTo(w * 0.27, h - 18);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = 'rgba(0,229,255,0.65)';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.43, 18);
    ctx2d.lineTo(w * 0.46, 18);
    ctx2d.lineTo(w * 0.37, h - 18);
    ctx2d.lineTo(w * 0.34, h - 18);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'right';
    ctx2d.textBaseline = 'bottom';
    ctx2d.fillText('8-WAY FIGHTSTICK', w - 26, h - 22, w * 0.45);
  }, { width: 512, height: 256, roughness: 0.36, metalness: 0.12 });
  mountSurfaceDecal('arcade_deck_art', bezelMesh, matDeckDecal, [L.cabW * 0.80, L.cabD * 0.68], {
    face: '+y',
    insideRecess: true,
    recessDepth: L.bezelRecess,
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 7. Hero Articulated Balltop Joystick Assembly (lever_pivot)
  const collarGeo = makeLatheProfile([
    [0, 0],
    [L.rDust * 1.12, 0],
    [L.rDust * 1.12, 0.011 * S],
    [L.rDust * 0.92, 0.016 * S],
    [L.rDust * 0.60, 0.016 * S],
    [L.rDust * 0.50, 0.008 * S],
    [0, 0.008 * S]
  ], 24);
  const collarMesh = markNamedPart(makeMesh('arcade_stick_collar', collarGeo, matTrim));
  collarMesh.position.set(L.stickX, L.panelY - 0.006 * S, L.stickZ);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const glowRingGeo = new THREE.TorusGeometry(L.rDust * 1.03, 0.0055 * S, 8, 24);
  glowRingGeo.rotateX(Math.PI * 0.5);
  const glowRing = markNamedPart(makeMesh('arcade_stick_led_ring', glowRingGeo, matLed, false));
  glowRing.position.set(L.stickX, L.panelY + 0.008 * S, L.stickZ);
  animGroup.add(glowRing);
  glowRingGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.stickX, L.pivotY, L.stickZ], {
    role: 'joystick_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x', 'z'],
    limitsDeg: { x: [-24, 24], z: [-24, 24] },
    defaultOpenRatio: Math.abs(stickTilt)
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_tilt_offset', {
    rot: [stickTilt * 0.34, 0, -stickTilt * 0.18]
  });

  const washerGeo = makeLatheProfile([
    [0, 0],
    [L.rDust, 0],
    [L.rDust, 0.005 * S],
    [L.rDust * 0.90, 0.008 * S],
    [L.rShaft * 1.35, 0.008 * S],
    [L.rShaft * 1.35, 0],
    [0, 0]
  ], 22);
  const dustWasher = markNamedPart(makeMesh('arcade_dust_washer', washerGeo, matRubber));
  dustWasher.position.set(0, 0.025 * S, 0);
  leverOffset.add(dustWasher);
  washerGeo.dispose();

  const shaftGeo = makeLatheProfile([
    [0, 0],
    [L.rShaft * 1.35, 0],
    [L.rShaft * 1.35, 0.022 * S],
    [L.rShaft, 0.028 * S],
    [L.rShaft, L.shaftTopY],
    [0, L.shaftTopY]
  ], 18);
  const shaftMesh = markNamedPart(makeMesh('arcade_stick_shaft', shaftGeo, matChrome));
  leverOffset.add(shaftMesh);
  shaftGeo.dispose();

  const sleeveGeo = makeLatheProfile([
    [0, 0],
    [L.rShaft * 1.24, 0],
    [L.rShaft * 1.24, 0.060 * S],
    [L.rShaft * 1.10, 0.066 * S],
    [0, 0.066 * S]
  ], 16);
  const sleeveMesh = makeMesh('arcade_shaft_sleeve', sleeveGeo, matTrim);
  sleeveMesh.position.set(0, 0.032 * S, 0);
  leverOffset.add(sleeveMesh);
  sleeveGeo.dispose();

  const ferruleGeo = makeLatheProfile([
    [0, 0],
    [L.rShaft * 1.48, 0],
    [L.rShaft * 1.56, 0.008 * S],
    [L.rShaft * 1.38, 0.018 * S],
    [0, 0.018 * S]
  ], 16);
  const ferruleMesh = makeMesh('arcade_balltop_ferrule', ferruleGeo, matChrome);
  ferruleMesh.position.set(0, L.shaftTopY - 0.014 * S, 0);
  leverOffset.add(ferruleMesh);
  ferruleGeo.dispose();

  const ballPts = [];
  const ballSegs = 16;
  for (let i = 0; i <= ballSegs; i++) {
    const theta = -Math.PI * 0.5 + (i / ballSegs) * Math.PI;
    const rx = Math.max(0, Math.cos(theta) * L.rBall);
    const ry = Math.sin(theta) * L.rBall;
    ballPts.push([rx, ry]);
  }
  const ballGeo = makeLatheProfile(ballPts, 24);
  const ballMesh = markNamedPart(makeMesh('arcade_stick_balltop', ballGeo, matBalltop));
  ballMesh.position.set(0, L.shaftTopY + L.rBall * 0.86, 0);
  leverOffset.add(ballMesh);
  ballGeo.dispose();

  // 8. Sanwa-Style Action Buttons (6 Classic or 8 Vewlix)
  const btnRimGeo = makeLatheProfile([
    [0, 0],
    [L.rRim, 0],
    [L.rRim, 0.011 * S],
    [L.rRim * 0.88, 0.016 * S],
    [L.rCap * 1.04, 0.016 * S],
    [L.rCap * 1.04, 0.008 * S],
    [0, 0.008 * S]
  ], 20);
  const btnCapGeo = makeLatheProfile([
    [0, 0],
    [L.rCap, 0],
    [L.rCap, 0.014 * S],
    [L.rCap * 0.90, 0.019 * S],
    [L.rCap * 0.50, 0.022 * S],
    [0, 0.023 * S]
  ], 20);

  const cols = L.isEightBtn ? 4 : 3;
  const colSpacing = L.isEightBtn
    ? Math.min(0.090 * S, (L.cabW * 0.36) / 3)
    : Math.min(0.098 * S, (L.cabW * 0.30) / 2);
  const firstColX = L.isEightBtn ? L.cabW * 0.055 : L.cabW * 0.085;
  const arcZ = [0.012, -0.022, -0.020, -0.002];

  for (let row = 0; row < 2; row++) {
    for (let col = 0; col < cols; col++) {
      const bx = firstColX + col * colSpacing + (row === 1 ? -0.010 * S : 0);
      const bz = (row === 0 ? -0.036 * S : 0.060 * S) + arcZ[col] * S;
      const idx = row * cols + col + 1;
      const rim = makeMesh(`arcade_btn_rim_${idx}`, btnRimGeo, matTrim);
      rim.position.set(bx, L.panelY - 0.006 * S, bz);
      animGroup.add(rim);

      const capMat = col < 2 ? matBalltop : matBtnSec;
      const cap = markNamedPart(makeMesh(`arcade_btn_cap_${idx}`, btnCapGeo, capMat));
      cap.position.set(bx, L.panelY + 0.006 * S, bz);
      animGroup.add(cap);
    }
  }
  btnRimGeo.dispose();
  btnCapGeo.dispose();

  // 9. Auxiliary Control Strip (Start / Select / Turbo Switch / 3x LEDs)
  const auxStripW = L.cabW * 0.32;
  const auxStripGeo = bakeConvexEdgeHighlight(makeRoundedBox(auxStripW, 0.018 * S, 0.068 * S, 0.006 * S, 2, 2.4));
  const auxStrip = markNamedPart(makeMesh('arcade_aux_strip', auxStripGeo, matTrim));
  auxStrip.position.set(-L.cabW * 0.16, L.panelY + 0.003 * S, -L.cabD * 0.30);
  animGroup.add(auxStrip);
  auxStripGeo.dispose();

  const miniRimGeo = makeLatheProfile([
    [0, 0], [L.rMini * 1.24, 0], [L.rMini * 1.24, 0.008 * S], [L.rMini * 1.05, 0.012 * S], [0, 0.012 * S]
  ], 14);
  const miniCapGeo = makeLatheProfile([
    [0, 0], [L.rMini, 0], [L.rMini, 0.010 * S], [L.rMini * 0.72, 0.014 * S], [0, 0.015 * S]
  ], 14);
  for (const [mIdx, mOff] of [[1, -0.32], [2, -0.08]]) {
    const mx = -L.cabW * 0.16 + mOff * auxStripW;
    const mz = -L.cabD * 0.30;
    const mRim = makeMesh(`arcade_aux_rim_${mIdx}`, miniRimGeo, matRubber);
    mRim.position.set(mx, L.panelY + 0.009 * S, mz);
    animGroup.add(mRim);

    const mCap = makeMesh(`arcade_aux_btn_${mIdx}`, miniCapGeo, mIdx === 1 ? matBalltop : matBtnSec);
    mCap.position.set(mx, L.panelY + 0.014 * S, mz);
    animGroup.add(mCap);
  }
  miniRimGeo.dispose();
  miniCapGeo.dispose();

  const toggleBaseGeo = makeLatheProfile([
    [0, 0], [0.012 * S, 0], [0.010 * S, 0.010 * S], [0, 0.010 * S]
  ], 8);
  const toggleNubGeo = makeLatheProfile([
    [0, 0], [0.005 * S, 0], [0.007 * S, 0.018 * S], [0, 0.021 * S]
  ], 10);
  const tx = -L.cabW * 0.16 + 0.16 * auxStripW;
  const tz = -L.cabD * 0.30;
  const toggleBase = makeMesh('arcade_turbo_base', toggleBaseGeo, matChrome);
  toggleBase.position.set(tx, L.panelY + 0.010 * S, tz);
  animGroup.add(toggleBase);
  const toggleNub = makeMesh('arcade_turbo_switch', toggleNubGeo, matChrome);
  toggleNub.position.set(tx, L.panelY + 0.018 * S, tz);
  toggleNub.rotation.z = -0.32;
  animGroup.add(toggleNub);
  toggleBaseGeo.dispose();
  toggleNubGeo.dispose();

  const ledGemGeo = new THREE.SphereGeometry(0.0075 * S, 10, 8);
  for (let i = 0; i < 3; i++) {
    const gx = -L.cabW * 0.16 + (0.31 + i * 0.075) * auxStripW;
    const gem = makeMesh(`arcade_status_led_${i + 1}`, ledGemGeo, matLed, false);
    gem.position.set(gx, L.panelY + 0.012 * S, tz);
    animGroup.add(gem);
  }
  ledGemGeo.dispose();

  // 10. Back-3/4 Polish: Rear Recessed I/O Bay, Aviator Cable Port, Cleats & Vent Louvers
  const ioBayGeo = makeRecessedPanel(0.24 * S, 0.076 * S, 0.028 * S, 0.014 * S, 0.014 * S, 0.004 * S, { face: '-z' });
  const ioBay = markNamedPart(makeMesh('arcade_rear_io_bay', ioBayGeo, matDeck));
  ioBay.position.set(0, L.footH + L.cabH * 0.50, -L.cabD * 0.5 - 0.004 * S);
  animGroup.add(ioBay);
  ioBayGeo.dispose();

  const plugGeo = makeLatheProfile([
    [0, 0], [0.020 * S, 0], [0.020 * S, 0.014 * S], [0.015 * S, 0.020 * S],
    [0.015 * S, 0.030 * S], [0.011 * S, 0.034 * S], [0, 0.034 * S]
  ], 14);
  const plugMesh = markNamedPart(makeMesh('arcade_aviator_port', plugGeo, matChrome));
  plugMesh.rotation.x = -Math.PI * 0.5;
  plugMesh.position.set(0, L.footH + L.cabH * 0.50, -L.cabD * 0.5 - 0.004 * S);
  animGroup.add(plugMesh);
  plugGeo.dispose();

  const bootGeo = makeLatheProfile([
    [0, 0], [0.012 * S, 0], [0.010 * S, 0.016 * S], [0.007 * S, 0.024 * S], [0, 0.024 * S]
  ], 12);
  const bootMesh = makeMesh('arcade_cable_boot', bootGeo, matRubber);
  bootMesh.rotation.x = -Math.PI * 0.5;
  bootMesh.position.set(0, L.footH + L.cabH * 0.50, -L.cabD * 0.5 - 0.036 * S);
  animGroup.add(bootMesh);
  bootGeo.dispose();

  const cleatProfile = [
    [-0.026 * S, -0.018 * S], [0.026 * S, -0.018 * S],
    [0.018 * S, 0.020 * S], [-0.018 * S, 0.020 * S]
  ];
  const cleatGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cleatProfile, 0.026 * S, 0.005 * S, {
    axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1
  }));
  for (const sx of [-1, 1]) {
    const cleat = makeMesh(`arcade_rear_cleat_${sx > 0 ? 'l' : 'r'}`, cleatGeo, matTrim);
    cleat.position.set(sx * (L.cabW * 0.30), L.footH + L.cabH * 0.50, -L.cabD * 0.5 - 0.012 * S);
    animGroup.add(cleat);
  }
  cleatGeo.dispose();

  const louverGeo = makeRoundedBox(0.068 * S, 0.009 * S, 0.012 * S, 0.003 * S, 1, 2.4);
  for (let i = 0; i < 3; i++) {
    const ly = L.footH + L.cabH * (0.34 + i * 0.16);
    for (const sx of [-1, 1]) {
      const louver = makeMesh(`arcade_rear_louver_${sx > 0 ? 'l' : 'r'}_${i + 1}`, louverGeo, matRubber);
      louver.position.set(sx * (L.cabW * 0.19), ly, -L.cabD * 0.5 - 0.003 * S);
      animGroup.add(louver);
    }
  }
  louverGeo.dispose();

  // 11. Sockets & Analytical Colliders
  addSocket('top_stack', leverOffset, [0, L.shaftTopY + L.rBall * 1.86, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });
  addSocket('interior_socket', animGroup, [0, L.panelY + 0.010 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, L.footH + L.cabH * 0.50, -L.cabD * 0.5 - 0.060 * S], [0, Math.PI, 0], {
    accepts: ['pipe_port', 'prop_small']
  });

  addAutoCollider(chassisMesh, {
    name: 'col_arcade_chassis',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(leverOffset, {
    name: 'col_arcade_lever',
    type: 'capsule',
    parentNode: leverOffset,
    axis: 'y',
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