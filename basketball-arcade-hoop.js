// Asset: basketball_arcade_hoop | Pack: casual_minigame_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center
// Stylized arcade basketball shooter with hinged coin door, ball-release gate, spring rim & LED scoreboard

export const meta = {
  id: 'basketball_arcade_hoop',
  name: 'Basketball Arcade Hoop',
  pack: 'casual_minigame_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.15,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_minigame', 'openable_service_door', 'customizable_colorway'],
  sceneTags: ['arcade', 'basketball', 'hoop', 'minigame', 'sport', 'retro', 'game_center'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of front ball-return tray for spawning active arcade basketballs or prize pickups',
    slot_1: 'Left resting cradle on the ball-return tray for a queued basketball',
    slot_2: 'Right resting cradle on the ball-return tray for a queued basketball',
    top_stack: 'Top center of the overhead marquee header for mounting trophies, toppers, or status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_arcade',
      options: ['classic_arcade', 'cyber_neon', 'street_court']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    cabinetWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.04,
      min: 0.88,
      max: 1.24,
      step: 0.04
    },
    hasSideCage: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    ballCount: {
      type: 'number',
      group: 'structure',
      default: 2,
      min: 0,
      max: 3,
      step: 1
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
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Arcade Cabinet',
      values: { colorway: 'classic_arcade', accentColor: '', cabinetWidth: 1.04, hasSideCage: true, ballCount: 2, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Junior Hoop',
      values: { colorway: 'street_court', accentColor: '', cabinetWidth: 0.88, hasSideCage: false, ballCount: 1, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Pro Wide Tournament',
      values: { colorway: 'classic_arcade', accentColor: '#FF9E2C', cabinetWidth: 1.24, hasSideCage: true, ballCount: 3, openAmount: 0.3, nightMode: false }
    },
    night_or_state: {
      label: 'Cyber Neon Night Mode',
      values: { colorway: 'cyber_neon', accentColor: '#00E5FF', cabinetWidth: 1.08, hasSideCage: true, ballCount: 3, openAmount: 0.5, nightMode: true }
    },
    alt_silhouette: {
      label: 'Open Maintenance Bay',
      values: { colorway: 'street_court', accentColor: '#FF3B6B', cabinetWidth: 0.96, hasSideCage: false, ballCount: 0, openAmount: 0.8, nightMode: false }
    }
  },
  relatedAssets: [
    'arcade_claw_machine',
    'arcade_token_dispenser',
    'mini_arcade_basketball',
    'neon_prize_counter'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeTaperedTube, makeBeveledExtrude, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_arcade', 'cyber_neon', 'street_court'], 'classic_arcade');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cabinetWidth = clamp(options.cabinetWidth, 0.88, 1.24, 1.04);
  const hasSideCage = options.hasSideCage !== undefined ? Boolean(options.hasSideCage) : true;
  const ballCount = clampInt(options.ballCount, 0, 3, 2);
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, cabinetWidth, hasSideCage, ballCount, openAmount, nightMode
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    classic_arcade: {
      body: '#C93B4B', trim: '#252B36', steel: '#B8C4D0', wood: '#B9834E',
      rim: '#E85325', ball: '#D96426', led: '#FF9E2C', neon: '#00E5FF', glass: '#9AD8F5'
    },
    cyber_neon: {
      body: '#2A2F4F', trim: '#191C2B', steel: '#9AA8BA', wood: '#5E4B6E',
      rim: '#FF3B6B', ball: '#E66A2C', led: '#00E5FF', neon: '#FF3B6B', glass: '#8BE9FD'
    },
    street_court: {
      body: '#2F6FD6', trim: '#2E3440', steel: '#C2CBD6', wood: '#A87342',
      rim: '#E04F26', ball: '#D65F22', led: '#FFCA3A', neon: '#FF9E2C', glass: '#B0DCF4'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_arcade;
  const neonHex = resolveHex(accentColor, pal.neon);
  const ledHex = resolveHex(accentColor, pal.led);

  const cabW = cabinetWidth;
  const cabD = 1.72;
  const footH = 0.045;
  const cabH = 0.78;
  const cabTopY = footH + cabH;
  const cabFrontZ = cabD * 0.5;
  const cabRearZ = -cabD * 0.5;

  const rampTilt = 0.16;
  const rampThick = 0.044;
  const rampW = cabW - 0.08;
  const rampL = cabD - 0.14;
  const rampMidY = cabTopY + 0.11;
  const rampMidZ = 0.02;

  const towerZ = cabRearZ + 0.14;
  const boardW = Math.min(cabW * 0.94, 1.06);
  const boardH = 0.72;
  const boardD = 0.046;
  const boardCenterY = 1.76;
  const boardZ = towerZ + 0.10;

  const scoreW = boardW * 0.86;
  const scoreH = 0.24;
  const scoreD = 0.12;
  const scoreY = boardCenterY + boardH * 0.5 + scoreH * 0.5 + 0.025;
  const marqueeY = scoreY + scoreH * 0.5 + 0.12;

  const rRim = 0.195;
  const rRimTube = 0.015;
  const rimY = boardCenterY - 0.14;
  const rimBracketZ = boardZ + boardD * 0.5;
  const rimCenterZ = rimBracketZ + 0.095 + rRim;
  const netH = 0.34;
  const rNetBot = 0.115;

  const rBall = 0.105;
  const rPost = 0.026;
  const rFoot = 0.042;
  const alcoveW = Math.min(cabW * 0.52, 0.54);
  const alcoveH = 0.44;
  const alcoveD = 0.15;
  const alcoveY = footH + cabH * 0.44;

  const gateZ = 0.28;

  const L = strictLayout({
    cabW, cabD, footH, cabH, cabTopY, cabFrontZ, cabRearZ,
    rampTilt, rampThick, rampW, rampL, rampMidY, rampMidZ,
    towerZ, boardW, boardH, boardD, boardCenterY, boardZ,
    scoreW, scoreH, scoreD, scoreY, marqueeY,
    rRim, rRimTube, rimY, rimBracketZ, rimCenterZ, netH, rNetBot,
    rBall, rPost, rFoot, alcoveW, alcoveH, alcoveD, alcoveY, gateZ,
    hasSideCage, ballCount
  });

  const smoothVal = roleProfile.smoothness || 2.35;
  const matBody = makeMat('mat_arcade_body', 'primary_surface', { color: pal.body, roughness: 0.44, metalness: 0.06, microKind: 'panel_lines' });
  const matTrim = makeMat('mat_arcade_trim', 'secondary_trim', { color: pal.trim, roughness: 0.52, metalness: 0.12, microKind: 'rubber' });
  const matRubber = makeMat('mat_arcade_rubber', 'secondary_trim', { color: '#242830', roughness: 0.86, metalness: 0.02, microKind: 'rubber' });
  const matSteel = makeMat('mat_arcade_steel', 'metal_hardware', { color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
  const matWood = makeMat('mat_court_wood', 'wood_natural', { color: pal.wood, roughness: 0.68, metalness: 0.02 });
  const matRim = makeMat('mat_hoop_rim', 'metal_hardware', { color: pal.rim, roughness: 0.28, metalness: 0.52, hdrMetalness: 0.82 });
  const matNet = makeMat('mat_hoop_net', 'cloth_accent', { color: '#F2F4F8', roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
  const matBall = makeMat('mat_basketball_leather', 'primary_surface', { color: pal.ball, roughness: 0.78, metalness: 0.02, microKind: 'rubber' });
  const matGlass = makeMat('mat_backboard_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
  });
  const matNeon = makeMat('mat_arcade_neon', 'emissive_core', {
    color: neonHex, roughness: 0.16, metalness: 0.10,
    emissive: neonHex, emissiveIntensity: nightMode ? 1.55 : 0.26,
    dayEmissive: neonHex, dayEmissiveIntensity: 0.26,
    nightEmissive: neonHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matButtonStart = makeMat('mat_arcade_start_btn', 'emissive_core', {
    color: '#3FB950', roughness: 0.20, metalness: 0.08,
    emissive: '#3FB950', emissiveIntensity: nightMode ? 1.30 : 0.22,
    dayEmissive: '#3FB950', dayEmissiveIntensity: 0.22,
    nightEmissive: '#3FB950', nightEmissiveIntensity: 1.30
  });
  const matCageMesh = makeMat('mat_cage_netting', 'cloth_accent', {
    color: '#323A46', roughness: 0.76, metalness: 0.18,
    transparent: true, opacity: 0.42, depthWrite: false, side: THREE.DoubleSide
  });

  const matScoreDecal = makeCanvasDecal('mat_scoreboard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0D1117';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2B3442';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    const cols = [
      { label: 'TIME', val: '45', x: w * 0.19, col: '#FF5252' },
      { label: 'SCORE', val: '088', x: w * 0.50, col: '#FFCA3A' },
      { label: 'HIGH', val: '142', x: w * 0.81, col: '#00E5FF' }
    ];
    ctx2d.textAlign = 'center';
    for (const c of cols) {
      ctx2d.fillStyle = '#161D28';
      ctx2d.fillRect(c.x - 66, 22, 132, h - 44);
      ctx2d.fillStyle = '#AAB6C8';
      ctx2d.font = 'bold 20px monospace';
      ctx2d.fillText(c.label, c.x, 48, 120);
      ctx2d.fillStyle = c.col;
      ctx2d.font = 'bold 52px monospace';
      ctx2d.fillText(c.val, c.x, 108, 120);
    }
  }, {
    width: 512, height: 144, transparent: false, roughness: 0.22, metalness: 0.08,
    emissive: '#FFFFFF', emissiveIntensity: nightMode ? 1.15 : 0.32,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.32,
    nightEmissive: '#FFFFFF', nightEmissiveIntensity: 1.15
  });

  const matMarqueeDecal = makeCanvasDecal('mat_marquee_decal', (ctx2d, w, h) => {
    const grad = ctx2d.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, '#1B2234');
    grad.addColorStop(0.5, '#2A1E3D');
    grad.addColorStop(1, '#1B2234');
    ctx2d.fillStyle = grad;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#FF9E2C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.textAlign = 'center';
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 54px sans-serif';
    ctx2d.fillText('SUPER HOOPS', w * 0.5, h * 0.64, w - 56);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('ARCADE CHALLENGE', w * 0.5, h * 0.87, w - 80);
  }, {
    width: 512, height: 144, transparent: false, roughness: 0.26, metalness: 0.05,
    emissive: '#FFFFFF', emissiveIntensity: nightMode ? 0.95 : 0.24,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.24,
    nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.95
  });

  const matBackboardDecal = makeCanvasDecal('mat_backboard_lines', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E83F3F';
    ctx2d.lineWidth = 14;
    ctx2d.strokeRect(18, 18, w - 36, h - 36);
    ctx2d.strokeStyle = '#FFFFFF';
    ctx2d.lineWidth = 10;
    const sqW = w * 0.34;
    const sqH = h * 0.36;
    ctx2d.strokeRect((w - sqW) * 0.5, h * 0.44, sqW, sqH);
  }, { width: 512, height: 360, roughness: 0.24, metalness: 0.05, alphaTest: 0.2 });

  const matCourtDecal = makeCanvasDecal('mat_court_lines', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#FFF6E5';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(20, 20, w - 40, h - 40);
    ctx2d.fillStyle = 'rgba(201, 59, 75, 0.72)';
    ctx2d.fillRect(w * 0.28, 26, w * 0.44, h * 0.46);
    ctx2d.strokeRect(w * 0.28, 26, w * 0.44, h * 0.46);
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.52, w * 0.22, 0, Math.PI, false);
    ctx2d.stroke();
  }, { width: 256, height: 512, roughness: 0.58, metalness: 0.02, alphaTest: 0.15 });

  const matRearBadge = makeCanvasDecal('mat_rear_spec_badge', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E242E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFCA3A';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('MODEL OP-3D HOOP', w * 0.5, 48, w - 28);
    ctx2d.fillStyle = '#C8D3E0';
    ctx2d.font = 'bold 18px monospace';
    ctx2d.fillText('110-240V AC · 50/60HZ', w * 0.5, 84, w - 28);
  }, { width: 256, height: 112, transparent: false, roughness: 0.36, metalness: 0.22 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_arcade;
    const nHex = rHex(applied.accentColor, p.neon);
    if (matByName.mat_arcade_body) matByName.mat_arcade_body.color.set(p.body);
    if (matByName.mat_arcade_trim) matByName.mat_arcade_trim.color.set(p.trim);
    if (matByName.mat_arcade_steel) matByName.mat_arcade_steel.color.set(p.steel);
    if (matByName.mat_court_wood) matByName.mat_court_wood.color.set(p.wood);
    if (matByName.mat_hoop_rim) matByName.mat_hoop_rim.color.set(p.rim);
    if (matByName.mat_basketball_leather) matByName.mat_basketball_leather.color.set(p.ball);
    if (matByName.mat_backboard_glass) matByName.mat_backboard_glass.color.set(p.glass);
    if (matByName.mat_arcade_neon) {
      matByName.mat_arcade_neon.color.set(nHex);
      setDayEmissive(matByName.mat_arcade_neon, nHex, 0.26);
      setNightEmissive(matByName.mat_arcade_neon, nHex, 1.55);
    }
    if (matByName.mat_arcade_start_btn) {
      setDayEmissive(matByName.mat_arcade_start_btn, '#3FB950', 0.22);
      setNightEmissive(matByName.mat_arcade_start_btn, '#3FB950', 1.30);
    }
    if (matByName.mat_scoreboard_decal) {
      setDayEmissive(matByName.mat_scoreboard_decal, '#FFFFFF', 0.32);
      setNightEmissive(matByName.mat_scoreboard_decal, '#FFFFFF', 1.15);
    }
    if (matByName.mat_marquee_decal) {
      setDayEmissive(matByName.mat_marquee_decal, '#FFFFFF', 0.24);
      setNightEmissive(matByName.mat_marquee_decal, '#FFFFFF', 0.95);
    }
  });

  // 1. Primary Base Cabinet & Rubber Leveling Feet
  const baseGeo = makeRoundedBox(L.cabW, L.cabH, L.cabD, 0.032, 2, smoothVal, 0.97);
  const baseMesh = markNamedPart(makeMesh('cabinet_base', baseGeo, matBody));
  baseMesh.position.set(0, L.footH + L.cabH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const plinthGeo = makeRoundedBox(L.cabW + 0.024, 0.06, L.cabD + 0.024, 0.016, 1, 2.6);
  const plinthMesh = makeMesh('cabinet_kickplate', plinthGeo, matTrim);
  plinthMesh.position.set(0, L.footH + 0.03, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const footGeo = new THREE.CylinderGeometry(L.rFoot * 0.85, L.rFoot, L.footH + 0.01, 10);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const f = makeMesh(`cabinet_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      f.position.set(sx * (L.cabW * 0.5 - 0.11), L.footH * 0.5, sz * (L.cabD * 0.5 - 0.14));
      animGroup.add(f);
    }
    const sideStripeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018, L.cabH * 0.56, L.cabD * 0.78, 0.008, 1, 2.8));
    const sideStripe = makeMesh(`cabinet_side_panel_${sx > 0 ? 'l' : 'r'}`, sideStripeGeo, matTrim);
    sideStripe.position.set(sx * (L.cabW * 0.5 + 0.004), L.footH + L.cabH * 0.52, 0);
    animGroup.add(sideStripe);
    sideStripeGeo.dispose();
  }
  footGeo.dispose();

  // 2. Front Recessed Coin/Service Alcove + Articulated Service Door (door_l_pivot)
  const alcoveGeo = makeRecessedPanel(L.alcoveW, L.alcoveH, L.alcoveD, 0.036, L.alcoveD - 0.022, 0.012, { upAxis: '+z' });
  const alcoveMesh = markNamedPart(makeMesh('service_alcove', alcoveGeo, matTrim));
  alcoveMesh.position.set(0, L.alcoveY, L.cabFrontZ + L.alcoveD * 0.5 - 0.01);
  animGroup.add(alcoveMesh);
  alcoveGeo.dispose();

  const vaultGeo = makeRoundedBox(L.alcoveW * 0.62, L.alcoveH * 0.58, 0.075, 0.01, 1, 2.6);
  const vaultMesh = makeMesh('coin_vault_box', vaultGeo, matSteel);
  vaultMesh.position.set(0, L.alcoveY - 0.02, L.cabFrontZ + 0.042);
  animGroup.add(vaultMesh);
  vaultGeo.dispose();

  const doorInnerW = L.alcoveW - 0.076;
  const doorInnerH = L.alcoveH - 0.076;
  const doorZ = L.cabFrontZ + L.alcoveD - 0.018;
  const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [-doorInnerW * 0.5, L.alcoveY, doorZ], {
    role: 'service_door',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-110, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorOffset = makeOffsetGroup(doorPivot, 'door_l_offset', { rot: [0, -openAmount * 1.42, 0] });

  const doorGeo = bakeConvexEdgeHighlight(makeRoundedBox(doorInnerW, doorInnerH, 0.024, 0.008, 1, 2.8));
  const doorMesh = markNamedPart(makeMesh('service_door_panel', doorGeo, matTrim));
  doorMesh.position.set(doorInnerW * 0.5, 0, 0.006);
  doorOffset.add(doorMesh);
  doorGeo.dispose();

  const coinBezelGeo = makeRoundedBox(0.056, 0.088, 0.016, 0.006, 1, 2.8);
  for (const [ci, cx] of [[1, 0.34], [2, 0.62]]) {
    const bezel = makeMesh(`coin_slot_bezel_${ci}`, coinBezelGeo, matSteel);
    bezel.position.set(doorInnerW * cx, 0.04, 0.022);
    doorOffset.add(bezel);
  }
  coinBezelGeo.dispose();

  const coinReturnBtn = makeMesh('coin_return_glow', makeRoundedBox(0.046, 0.042, 0.016, 0.006, 1, 2.6), matNeon, false);
  coinReturnBtn.position.set(doorInnerW * 0.48, -0.068, 0.022);
  doorOffset.add(coinReturnBtn);

  const handleKnob = makeMesh('service_door_handle', makeRoundedBox(0.018, 0.072, 0.024, 0.006, 1, 2.6), matSteel);
  handleKnob.position.set(doorInnerW - 0.032, 0, 0.024);
  doorOffset.add(handleKnob);

  // 3. Sloped Ball-Return Ramp, Padded Side Rails & Front Control Deck
  const rampGeo = makeRoundedBox(L.rampW, L.rampThick, L.rampL, 0.012, 1, 2.6);
  const rampMesh = markNamedPart(makeMesh('ball_return_ramp', rampGeo, matWood));
  rampMesh.position.set(0, L.rampMidY, L.rampMidZ);
  rampMesh.rotation.x = L.rampTilt;
  animGroup.add(rampMesh);
  rampGeo.dispose();

  mountSurfaceDecal('court_lane_decal', rampMesh, matCourtDecal, [L.rampW * 0.84, L.rampL * 0.82], {
    face: '+y',
    surfaceOffset: 0.0045,
    parent: animGroup
  });

  const evalRampTopY = (zVal) => L.rampMidY + (L.rampThick * 0.5) / Math.cos(L.rampTilt) - (zVal - L.rampMidZ) * Math.tan(L.rampTilt);

  const sideRailGeo = makeRoundedBox(0.056, 0.14, L.cabD * 0.96, 0.016, 1, 2.5);
  for (const sx of [-1, 1]) {
    const rail = makeMesh(`ramp_rail_${sx > 0 ? 'l' : 'r'}`, sideRailGeo, matBody);
    rail.position.set(sx * (L.cabW * 0.5 - 0.026), L.rampMidY + 0.055, L.rampMidZ);
    rail.rotation.x = L.rampTilt;
    animGroup.add(rail);
  }
  sideRailGeo.dispose();

  const frontLipZ = L.cabFrontZ - 0.036;
  const frontLipY = evalRampTopY(frontLipZ) + 0.055;
  const frontLipGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.02, 0.14, 0.095, 0.022, 2, smoothVal));
  const frontLip = markNamedPart(makeMesh('front_tray_console', frontLipGeo, matTrim));
  frontLip.position.set(0, frontLipY, frontLipZ + 0.025);
  animGroup.add(frontLip);
  frontLipGeo.dispose();

  const startBtnGeo = new THREE.CylinderGeometry(0.032, 0.036, 0.026, 12);
  const startBtn = markNamedPart(makeMesh('console_start_button', startBtnGeo, matButtonStart, false));
  startBtn.position.set(-L.cabW * 0.24, frontLipY + 0.072, frontLipZ + 0.03);
  animGroup.add(startBtn);
  startBtnGeo.dispose();

  const modeBtnGeo = new THREE.CylinderGeometry(0.024, 0.028, 0.022, 12);
  const modeBtn = makeMesh('console_mode_button', modeBtnGeo, matNeon, false);
  modeBtn.position.set(L.cabW * 0.24, frontLipY + 0.070, frontLipZ + 0.03);
  animGroup.add(modeBtn);
  modeBtnGeo.dispose();

  // 4. Hinged Ball-Release Stopper Gate (ball_gate_pivot)
  const gateTopY = evalRampTopY(L.gateZ) + L.rBall * 1.48;
  const gatePivot = markNamedPart(mountPivotAtLocal('ball_gate_pivot', animGroup, [0, gateTopY, L.gateZ], {
    role: 'ball_release_gate',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-78, 0] },
    defaultOpenRatio: openAmount
  }));
  const gateOffset = makeOffsetGroup(gatePivot, 'ball_gate_offset', { rot: [-openAmount * 1.15, 0, 0] });

  const gateBarGeo = makeRoundedBox(L.rampW - 0.04, 0.038, 0.032, 0.01, 1, 2.6);
  const gateBar = markNamedPart(makeMesh('ball_gate_bar', gateBarGeo, matRim));
  gateBar.position.set(0, -L.rBall * 0.72, 0);
  gateOffset.add(gateBar);
  gateBarGeo.dispose();

  for (const sx of [-1, 1]) {
    const gateArm = makeMesh(`ball_gate_arm_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.024, L.rBall * 0.85, 0.024, 0.006, 1, 2.6), matSteel);
    gateArm.position.set(sx * (L.rampW * 0.5 - 0.038), -L.rBall * 0.36, 0);
    gateOffset.add(gateArm);
  }

  // 5. Arcade Basketballs Seated Analytically on Front Catch Tray
  if (L.ballCount > 0) {
    const ballGeo = new THREE.SphereGeometry(L.rBall, 16, 12);
    const seamGeo = new THREE.TorusGeometry(L.rBall + 0.0012, 0.0032, 6, 18);
    const ballTrayZ = L.cabFrontZ - 0.24;
    const ballSpacing = Math.min(L.rBall * 2.35, (L.rampW - L.rBall * 2.4) / Math.max(1, L.ballCount - 1));
    const startX = L.ballCount === 1 ? 0 : -ballSpacing * (L.ballCount - 1) * 0.5;

    for (let i = 0; i < L.ballCount; i++) {
      const bx = startX + i * ballSpacing;
      const bz = ballTrayZ - (i % 2) * 0.028;
      const by = evalRampTopY(bz) + L.rBall / Math.cos(L.rampTilt) - 0.005;
      const bGroup = new THREE.Group();
      bGroup.name = `arcade_basketball_${i + 1}`;
      bGroup.position.set(bx, by, bz);
      bGroup.rotation.set(0.35 * i, 0.8 * i, 0.22 * i);

      const sphere = makeMesh(`basketball_body_${i + 1}`, ballGeo, matBall);
      bGroup.add(sphere);
      const seamA = makeMesh(`basketball_seam_a_${i + 1}`, seamGeo, matRubber, false);
      bGroup.add(seamA);
      const seamB = makeMesh(`basketball_seam_b_${i + 1}`, seamGeo, matRubber, false);
      seamB.rotation.y = Math.PI * 0.5;
      bGroup.add(seamB);
      animGroup.add(bGroup);
    }
    ballGeo.dispose();
    seamGeo.dispose();
  }

  // 6. Rear Support Tower Posts, Back X-Bracing & Optional Side Containment Cage
  const postX = L.cabW * 0.5 - 0.055;
  const towerTopY = L.scoreY + L.scoreH * 0.35;
  for (const sx of [-1, 1]) {
    makeStrutBetween(
      `tower_post_${sx > 0 ? 'l' : 'r'}`,
      [sx * postX, L.cabTopY - 0.05, L.towerZ],
      [sx * postX, towerTopY, L.towerZ],
      L.rPost, matSteel, { embed: 0.02, radialSeg: 10, parent: animGroup }
    );

    makeStrutBetween(
      `tower_board_brace_${sx > 0 ? 'l' : 'r'}`,
      [sx * postX, L.boardCenterY + 0.16, L.towerZ],
      [sx * (L.boardW * 0.34), L.boardCenterY + 0.16, L.boardZ - L.boardD * 0.35],
      0.018, matSteel, { embed: 0.018, radialSeg: 8, parent: animGroup }
    );

    if (L.hasSideCage) {
      const cagePts = [
        [sx * postX, towerTopY - 0.06, L.towerZ],
        [sx * postX, L.boardCenterY + 0.18, L.cabRearZ + 0.58],
        [sx * postX, L.cabTopY + 0.56, L.cabFrontZ - 0.42],
        [sx * postX, L.cabTopY + 0.04, L.cabFrontZ - 0.12]
      ];
      const cageTubeGeo = makeTaperedTube(cagePts, 0.019, 14, 8);
      const cageTube = makeMesh(`side_cage_rail_${sx > 0 ? 'l' : 'r'}`, cageTubeGeo, matSteel);
      animGroup.add(cageTube);
      cageTubeGeo.dispose();

      const netPts2D = [
        [L.towerZ, towerTopY - 0.08],
        [L.cabRearZ + 0.58, L.boardCenterY + 0.16],
        [L.cabFrontZ - 0.42, L.cabTopY + 0.54],
        [L.cabFrontZ - 0.14, L.cabTopY + 0.06],
        [L.towerZ, L.cabTopY + 0.16]
      ];
      const netPanelGeo = makeBeveledExtrude(netPts2D, 0.008, 0.002, { axis: 'x', bevelSegments: 1 });
      const netPanel = makeMesh(`side_cage_net_${sx > 0 ? 'l' : 'r'}`, netPanelGeo, matCageMesh, false);
      netPanel.position.set(sx * postX, 0, 0);
      animGroup.add(netPanel);
      netPanelGeo.dispose();
    }
  }

  // Rear X-Bracing & Power Box (Back-3/4 Industrial Detail)
  makeStrutBetween('rear_brace_diag_1', [-postX, L.cabTopY + 0.12, L.towerZ], [postX, L.boardCenterY - 0.18, L.towerZ], 0.014, matTrim, { embed: 0.015, radialSeg: 8, parent: animGroup });
  makeStrutBetween('rear_brace_diag_2', [postX, L.cabTopY + 0.12, L.towerZ], [-postX, L.boardCenterY - 0.18, L.towerZ], 0.014, matTrim, { embed: 0.015, radialSeg: 8, parent: animGroup });

  const powerBoxGeo = makeRecessedPanel(0.28, 0.22, 0.06, 0.025, 0.02, 0.008, { upAxis: '-z' });
  const powerBox = makeMesh('rear_power_box', powerBoxGeo, matTrim);
  powerBox.position.set(-L.cabW * 0.22, L.footH + L.cabH * 0.45, L.cabRearZ - 0.022);
  animGroup.add(powerBox);
  powerBoxGeo.dispose();

  mountSurfaceDecal('rear_spec_badge_decal', baseMesh, matRearBadge, [0.28, 0.12], {
    face: '-z',
    offsetUV: [L.cabW * 0.18, 0.08],
    surfaceOffset: 0.0045,
    parent: animGroup
  });

  // 7. Backboard Frame, Acrylic Glass Shield & Shooter Square Decal
  const boardFrameGeo = makeRecessedPanel(L.boardW, L.boardH, L.boardD, 0.048, L.boardD - 0.012, 0.012, { upAxis: '+z' });
  const boardFrame = markNamedPart(makeMesh('backboard_frame', boardFrameGeo, matTrim));
  boardFrame.position.set(0, L.boardCenterY, L.boardZ);
  animGroup.add(boardFrame);
  boardFrameGeo.dispose();

  const boardGlassGeo = makeRoundedBox(L.boardW - 0.088, L.boardH - 0.088, 0.016, 0.006, 1, 2.6);
  const boardGlass = markNamedPart(makeMesh('backboard_glass', boardGlassGeo, matGlass, false));
  boardGlass.position.set(0, L.boardCenterY, L.boardZ + 0.008);
  animGroup.add(boardGlass);
  boardGlassGeo.dispose();

  mountSurfaceDecal('backboard_target_decal', boardGlass, matBackboardDecal, [L.boardW - 0.10, L.boardH - 0.10], {
    face: '+z',
    surfaceOffset: 0.0045,
    parent: animGroup
  });

  // 8. Spring-Loaded Breakaway Hoop Rim & Woven Net (rim_pivot)
  const rimPivot = markNamedPart(mountPivotAtLocal('rim_pivot', animGroup, [0, L.rimY, L.rimBracketZ], {
    role: 'breakaway_rim',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 22] }
  }));
  const rimOffset = makeOffsetGroup(rimPivot, 'rim_offset', { rot: [0, 0, 0] });

  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14, 0.11, 0.055, 0.01, 1, 2.8));
  const bracketMesh = markNamedPart(makeMesh('rim_mount_bracket', bracketGeo, matRim));
  bracketMesh.position.set(0, -0.02, 0.024);
  rimOffset.add(bracketMesh);
  bracketGeo.dispose();

  const neckArmGeo = makeRoundedBox(0.088, 0.032, 0.095, 0.008, 1, 2.6);
  const neckArm = makeMesh('rim_neck_arm', neckArmGeo, matRim);
  neckArm.position.set(0, 0, 0.068);
  rimOffset.add(neckArm);
  neckArmGeo.dispose();

  const rimLocalZ = L.rimCenterZ - L.rimBracketZ;
  const rimGeo = new THREE.TorusGeometry(L.rRim, L.rRimTube, 10, 24);
  const rimMesh = markNamedPart(makeMesh('hoop_rim_ring', rimGeo, matRim));
  rimMesh.rotation.x = Math.PI * 0.5;
  rimMesh.position.set(0, 0, rimLocalZ);
  rimOffset.add(rimMesh);
  rimGeo.dispose();

  const netCordCount = 10;
  for (let n = 0; n < netCordCount; n++) {
    const a0 = (n / netCordCount) * Math.PI * 2;
    const twist = (n % 2 === 0 ? 1 : -1) * 0.58;
    const a1 = a0 + twist * 0.5;
    const a2 = a0 + twist;
    const rMid = (L.rRim + L.rNetBot) * 0.46;
    const pts = [
      [Math.cos(a0) * (L.rRim - 0.008), -0.01, rimLocalZ + Math.sin(a0) * (L.rRim - 0.008)],
      [Math.cos(a1) * rMid, -L.netH * 0.52, rimLocalZ + Math.sin(a1) * rMid],
      [Math.cos(a2) * L.rNetBot, -L.netH, rimLocalZ + Math.sin(a2) * L.rNetBot]
    ];
    const cordGeo = makeTaperedTube(pts, 0.0055, 6, 5);
    const cord = makeMesh(`hoop_net_cord_${n + 1}`, cordGeo, matNet, false);
    rimOffset.add(cord);
    cordGeo.dispose();
  }
  const netBotRingGeo = new THREE.TorusGeometry(L.rNetBot, 0.006, 6, 18);
  const netBotRing = makeMesh('hoop_net_bottom_ring', netBotRingGeo, matNet, false);
  netBotRing.rotation.x = Math.PI * 0.5;
  netBotRing.position.set(0, -L.netH, rimLocalZ);
  rimOffset.add(netBotRing);
  netBotRingGeo.dispose();

  // 9. Digital LED Scoreboard & Arched Neon Marquee Header
  const scoreHousingGeo = makeRecessedPanel(L.scoreW, L.scoreH, L.scoreD, 0.026, 0.024, 0.01, { upAxis: '+z' });
  const scoreHousing = markNamedPart(makeMesh('scoreboard_housing', scoreHousingGeo, matTrim));
  scoreHousing.position.set(0, L.scoreY, L.boardZ + 0.022);
  animGroup.add(scoreHousing);
  scoreHousingGeo.dispose();

  const scoreScreenGeo = makeRoundedBox(L.scoreW - 0.06, L.scoreH - 0.056, 0.014, 0.004, 1, 2.6);
  const scoreScreen = markNamedPart(makeMesh('scoreboard_screen', scoreScreenGeo, matTrim, false));
  scoreScreen.position.set(0, L.scoreY, L.boardZ + 0.022 + L.scoreD * 0.5 - 0.022);
  animGroup.add(scoreScreen);
  scoreScreenGeo.dispose();

  mountSurfaceDecal('scoreboard_led_decal', scoreScreen, matScoreDecal, [L.scoreW - 0.068, L.scoreH - 0.064], {
    face: '+z',
    surfaceOffset: 0.0045,
    parent: animGroup
  });

  const marqueeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.scoreW * 1.06, 0.21, 0.10, 0.024, 2, smoothVal, 0.92));
  const marqueeMesh = markNamedPart(makeMesh('marquee_header', marqueeGeo, matBody));
  marqueeMesh.position.set(0, L.marqueeY, L.boardZ + 0.022);
  animGroup.add(marqueeMesh);
  marqueeGeo.dispose();

  mountSurfaceDecal('marquee_title_decal', marqueeMesh, matMarqueeDecal, [L.scoreW * 0.94, 0.16], {
    face: '+z',
    surfaceOffset: 0.0045,
    parent: animGroup
  });

  const neonBarGeo = makeRoundedBox(L.scoreW * 0.92, 0.018, 0.018, 0.007, 1, 2.4);
  const neonBarTop = markNamedPart(makeMesh('marquee_neon_strip', neonBarGeo, matNeon, false));
  neonBarTop.position.set(0, L.marqueeY + 0.112, L.boardZ + 0.052);
  animGroup.add(neonBarTop);
  neonBarGeo.dispose();

  // 10. Sockets & Analytical Colliders
  const traySocketY = evalRampTopY(L.cabFrontZ - 0.24) + 0.01;
  addSocket('interior_socket', animGroup, [0, traySocketY, L.cabFrontZ - 0.24], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [-L.cabW * 0.24, traySocketY, L.cabFrontZ - 0.24], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_2', animGroup, [L.cabW * 0.24, traySocketY, L.cabFrontZ - 0.24], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0, L.marqueeY + 0.125, L.boardZ + 0.022], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([baseMesh, rampMesh, frontLip], {
    name: 'col_arcade_cabinet_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([boardFrame, scoreHousing, marqueeMesh], {
    name: 'col_arcade_backboard_tower',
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