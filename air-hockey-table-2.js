// Asset: air_hockey_table | Pack: casual_minigame_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'air_hockey_table',
  name: 'Arcade Air Hockey Table',
  pack: 'casual_minigame_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.35,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'minigame_station', 'night_emissive', 'customizable_colorway'],
  sceneTags: ['arcade', 'air_hockey', 'table', 'minigame', 'retro', 'neon', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Center ice face-off spot on the playfield surface',
    slot_1: 'Player 1 left defense zone on the playfield',
    slot_2: 'Player 2 right defense zone on the playfield',
    top_stack: 'Top crown of the overhead scoreboard or center rail for trophies and signage'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'arcade_neon',
      options: ['arcade_neon', 'classic_ice', 'retro_wood']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    tableLength: {
      type: 'number',
      group: 'proportion',
      default: 2.15,
      min: 1.70,
      max: 2.50,
      step: 0.10
    },
    hasOverheadGantry: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasMalletsAndPuck: {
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
      min: 0.70,
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Neon Arcade Pro',
      values: { colorway: 'arcade_neon', accentColor: '', tableLength: 2.15, hasOverheadGantry: true, hasMalletsAndPuck: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Home Ice',
      values: { colorway: 'classic_ice', accentColor: '', tableLength: 1.70, hasOverheadGantry: false, hasMalletsAndPuck: true, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Tournament Arena XL',
      values: { colorway: 'arcade_neon', accentColor: '#FF9E2C', tableLength: 2.50, hasOverheadGantry: true, hasMalletsAndPuck: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Midnight Glow Arcade',
      values: { colorway: 'arcade_neon', accentColor: '#00E5FF', tableLength: 2.15, hasOverheadGantry: true, hasMalletsAndPuck: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Retro Pub Wood Table',
      values: { colorway: 'retro_wood', accentColor: '#FF3B6B', tableLength: 1.95, hasOverheadGantry: false, hasMalletsAndPuck: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'arcade_claw_machine',
    'retro_pinball_table',
    'arcade_token_changer',
    'foosball_game_table'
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
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['arcade_neon', 'classic_ice', 'retro_wood'], 'arcade_neon');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const tableLength = clamp(options.tableLength, 1.70, 2.50, 2.15);
  const hasOverheadGantry = options.hasOverheadGantry !== undefined ? Boolean(options.hasOverheadGantry) : true;
  const hasMalletsAndPuck = options.hasMalletsAndPuck !== undefined ? Boolean(options.hasMalletsAndPuck) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.70, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, tableLength, hasOverheadGantry, hasMalletsAndPuck, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: 'interactive_prop',
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    arcade_neon: {
      body: '#262C38',
      leg: '#1E232E',
      trim: '#B8C4D0',
      rink: '#F2F7FC',
      ledA: '#00E5FF',
      ledB: '#FF3B6B',
      puck: '#FF9E2C',
      p1: '#2F6FD6',
      p2: '#C93B4B',
      rubber: '#2B3038'
    },
    classic_ice: {
      body: '#2C4A7A',
      leg: '#3A414A',
      trim: '#C6D1DC',
      rink: '#F5FAFF',
      ledA: '#38BDF8',
      ledB: '#EF4444',
      puck: '#E11D48',
      p1: '#2563EB',
      p2: '#DC2626',
      rubber: '#2E333B'
    },
    retro_wood: {
      body: '#7B4E2D',
      leg: '#4B3220',
      trim: '#D4A24C',
      rink: '#FBF6EA',
      ledA: '#FF9E2C',
      ledB: '#C93B4B',
      puck: '#2E333B',
      p1: '#2E6F40',
      p2: '#C93B4B',
      rubber: '#2B2520'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.arcade_neon;
  const ledAHex = resolveHex(accentColor, pal.ledA);
  const ledBHex = pal.ledB;
  const isWood = colorway === 'retro_wood';

  const S = scaleVal;
  const tableW = tableLength * S;
  const tableD = 1.12 * S;
  const apronH = 0.24 * S;
  const legH = 0.62 * S;
  const footH = 0.042 * S;
  const railW = 0.088 * S;
  const recessD = 0.052 * S;
  const apronBotY = footH + legH;
  const apronCenterY = apronBotY + apronH * 0.5;
  const railTopY = apronBotY + apronH;
  const recessFloorY = railTopY - recessD;
  const playSlabH = 0.016 * S;
  const playfieldTopY = recessFloorY + playSlabH;
  const playW = tableW - railW * 2 - 0.016 * S;
  const playD = tableD - railW * 2 - 0.016 * S;
  const legInsetX = tableW * 0.5 - 0.19 * S;
  const legInsetZ = tableD * 0.5 - 0.16 * S;
  const legW = 0.15 * S;
  const legD = 0.13 * S;
  const gantryH = 0.56 * S;
  const gantryTopY = railTopY + gantryH;
  const scoreW = 0.56 * S;
  const scoreH = 0.19 * S;
  const scoreD = 0.14 * S;
  const rFoot = 0.058 * S;
  const rPuck = 0.042 * S;
  const rMallet = 0.052 * S;
  const rRivet = 0.009 * S;

  const L = strictLayout({
    S, tableW, tableD, apronH, legH, footH, railW, recessD,
    apronBotY, apronCenterY, railTopY, recessFloorY, playSlabH, playfieldTopY,
    playW, playD, legInsetX, legInsetZ, legW, legD,
    gantryH, gantryTopY, scoreW, scoreH, scoreD,
    rFoot, rPuck, rMallet, rRivet
  });

  const smooth = roleProfile.smoothness || 2.35;

  const matBody = makeMat('mat_table_body', isWood ? 'wood_natural' : 'primary_surface', {
    color: pal.body,
    roughness: isWood ? 0.72 : 0.44,
    metalness: isWood ? 0.02 : 0.12,
    microTexture: true,
    microKind: isWood ? 'wood' : 'panel_lines',
    weathering: 'subtle'
  });
  const matLeg = makeMat('mat_table_leg', 'secondary_trim', {
    color: pal.leg,
    roughness: 0.68,
    metalness: 0.18,
    microTexture: true,
    microKind: 'panel_lines'
  });
  const matMetal = makeMat('mat_table_metal', 'metal_hardware', {
    color: pal.trim,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matDarkMetal = makeMat('mat_table_dark_metal', 'metal_hardware', {
    color: '#343B46',
    roughness: 0.34,
    metalness: 0.52,
    hdrMetalness: 0.84
  });
  const matRubber = makeMat('mat_table_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.86,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matRink = makeMat('mat_table_rink', 'primary_surface', {
    color: pal.rink,
    roughness: 0.16,
    metalness: 0.04,
    surfaceFinish: 'glossy'
  });
  const matP1 = makeMat('mat_mallet_p1', 'cloth_accent', {
    color: pal.p1,
    roughness: 0.22,
    metalness: 0.06,
    surfaceFinish: 'glossy'
  });
  const matP2 = makeMat('mat_mallet_p2', 'cloth_accent', {
    color: pal.p2,
    roughness: 0.22,
    metalness: 0.06,
    surfaceFinish: 'glossy'
  });
  const matPuck = makeMat('mat_puck', 'cloth_accent', {
    color: pal.puck,
    roughness: 0.20,
    metalness: 0.08,
    surfaceFinish: 'glossy'
  });
  const matLedA = makeMat('mat_led_a', 'emissive_core', {
    color: ledAHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: ledAHex,
    emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: ledAHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: ledAHex,
    nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matLedB = makeMat('mat_led_b', 'emissive_core', {
    color: ledBHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: ledBHex,
    emissiveIntensity: nightMode ? 1.45 : 0.20,
    dayEmissive: ledBHex,
    dayEmissiveIntensity: 0.20,
    nightEmissive: ledBHex,
    nightEmissiveIntensity: 1.45
  });

  const matRinkDecal = makeCanvasDecal('mat_rink_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = 'rgba(130, 155, 185, 0.22)';
    for (let x = 22; x < w - 16; x += 20) {
      for (let y = 18; y < h - 14; y += 20) {
        ctx2d.beginPath();
        ctx2d.arc(x, y, 1.5, 0, Math.PI * 2);
        ctx2d.fill();
      }
    }
    ctx2d.strokeStyle = '#E11D48';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, 10);
    ctx2d.lineTo(w * 0.5, h - 10);
    ctx2d.stroke();

    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, h * 0.23, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.fillStyle = 'rgba(0, 229, 255, 0.16)';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, h * 0.14, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = '#0284C7';
    ctx2d.lineWidth = 4;
    for (const frac of [0.28, 0.72]) {
      ctx2d.beginPath();
      ctx2d.moveTo(w * frac, 10);
      ctx2d.lineTo(w * frac, h - 10);
      ctx2d.stroke();
    }

    ctx2d.strokeStyle = '#E11D48';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.arc(10, h * 0.5, h * 0.24, -Math.PI * 0.5, Math.PI * 0.5);
    ctx2d.stroke();
    ctx2d.beginPath();
    ctx2d.arc(w - 10, h * 0.5, h * 0.24, Math.PI * 0.5, Math.PI * 1.5);
    ctx2d.stroke();

    ctx2d.strokeStyle = 'rgba(47, 111, 214, 0.45)';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
  }, { width: 512, height: 256, roughness: 0.16, metalness: 0.04 });

  const matApronDecal = makeCanvasDecal('mat_apron_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.fillRect(16, h * 0.16, w - 32, 8);
    ctx2d.fillStyle = '#FF3B6B';
    ctx2d.fillRect(16, h * 0.78, w - 32, 8);
    ctx2d.fillStyle = '#F8FAFC';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('HYPER GLIDE HOCKEY', w * 0.5, h * 0.50, w - 48);
  }, { width: 512, height: 128, roughness: 0.28, metalness: 0.12 });

  const matScoreDecal = makeCanvasDecal('mat_score_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0B111C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2B3A52';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);

    ctx2d.fillStyle = '#111B2E';
    ctx2d.fillRect(22, 26, 138, h - 52);
    ctx2d.fillRect(w - 160, 26, 138, h - 52);
    ctx2d.fillRect(176, 36, w - 352, h - 72);

    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.fillText('PLAYER 1', 91, 48, 126);
    ctx2d.fillStyle = '#FF3B6B';
    ctx2d.fillText('PLAYER 2', w - 91, 48, 126);

    ctx2d.font = 'bold 74px monospace';
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.fillText('04', 91, 126, 120);
    ctx2d.fillStyle = '#FF3B6B';
    ctx2d.fillText('03', w - 91, 126, 120);

    ctx2d.font = 'bold 34px monospace';
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.fillText('01:42', w * 0.5, 108, w - 370);
  }, {
    width: 512,
    height: 192,
    roughness: 0.14,
    metalness: 0.08,
    transparent: false,
    emissive: '#FFFFFF',
    emissiveIntensity: nightMode ? 1.15 : 0.32,
    dayEmissive: '#FFFFFF',
    dayEmissiveIntensity: 0.32,
    nightEmissive: '#FFFFFF',
    nightEmissiveIntensity: 1.15
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.arcade_neon;
    const la = rHex(applied.accentColor, p.ledA);
    if (matByName.mat_table_body) matByName.mat_table_body.color.set(p.body);
    if (matByName.mat_table_leg) matByName.mat_table_leg.color.set(p.leg);
    if (matByName.mat_table_metal) matByName.mat_table_metal.color.set(p.trim);
    if (matByName.mat_table_rink) matByName.mat_table_rink.color.set(p.rink);
    if (matByName.mat_table_rubber) matByName.mat_table_rubber.color.set(p.rubber);
    if (matByName.mat_mallet_p1) matByName.mat_mallet_p1.color.set(p.p1);
    if (matByName.mat_mallet_p2) matByName.mat_mallet_p2.color.set(p.p2);
    if (matByName.mat_puck) matByName.mat_puck.color.set(p.puck);
    if (matByName.mat_led_a) {
      matByName.mat_led_a.color.set(la);
      setDayEmissive(matByName.mat_led_a, la, 0.22);
      setNightEmissive(matByName.mat_led_a, la, 1.55);
    }
    if (matByName.mat_led_b) {
      matByName.mat_led_b.color.set(p.ledB);
      setDayEmissive(matByName.mat_led_b, p.ledB, 0.20);
      setNightEmissive(matByName.mat_led_b, p.ledB, 1.45);
    }
    if (matByName.mat_score_decal) {
      setDayEmissive(matByName.mat_score_decal, '#FFFFFF', 0.32);
      setNightEmissive(matByName.mat_score_decal, '#FFFFFF', 1.15);
    }
  });

  // 1. Primary Cabinet Apron & Recessed Playfield Deck
  const cabinetGeo = makeRecessedPanel(L.tableW, L.apronH, L.tableD, L.railW, L.recessD, 0.016 * S, { upAxis: '+y' });
  const cabinetMesh = markNamedPart(makeMesh('table_cabinet', cabinetGeo, matBody));
  cabinetMesh.position.set(0, L.apronCenterY, 0);
  animGroup.add(cabinetMesh);
  cabinetGeo.dispose();

  const playfieldGeo = makeRoundedBox(L.playW, L.playSlabH, L.playD, 0.004 * S, 1, 2.8);
  const playfieldMesh = markNamedPart(makeMesh('playfield_surface', playfieldGeo, matRink));
  playfieldMesh.position.set(0, L.recessFloorY + L.playSlabH * 0.5, 0);
  animGroup.add(playfieldMesh);
  playfieldGeo.dispose();

  mountSurfaceDecal('playfield_rink_decal', playfieldMesh, matRinkDecal, [L.playW * 0.96, L.playD * 0.96], {
    face: '+y',
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  // 2. Sculpted Corner Bumper Caps, Top Metal Rails & Side LED Accent Strips
  const cornerCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, L.apronH + 0.022 * S, 0.14 * S, 0.024 * S, 2, smooth));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const cap = makeMesh(`corner_bumper_${sx > 0 ? 'r' : 'l'}_${sz > 0 ? 'f' : 'b'}`, cornerCapGeo, matMetal);
      cap.position.set(sx * (L.tableW * 0.5 - 0.048 * S), L.apronCenterY + 0.004 * S, sz * (L.tableD * 0.5 - 0.048 * S));
      animGroup.add(cap);

      const riv = makeMesh(`corner_rivet_${sx > 0 ? 'r' : 'l'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matDarkMetal);
      riv.position.set(sx * (L.tableW * 0.5 - 0.048 * S), L.railTopY + 0.014 * S, sz * (L.tableD * 0.5 - 0.048 * S));
      animGroup.add(riv);
    }
  }
  cornerCapGeo.dispose();
  rivetGeo.dispose();

  const sideRailStripGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.tableW - 0.28 * S, 0.022 * S, L.railW * 0.72, 0.007 * S, 1, 2.8));
  const ledStripGeo = makeRoundedBox(L.tableW - 0.34 * S, 0.016 * S, 0.014 * S, 0.004 * S, 1, 2.6);
  for (const sz of [-1, 1]) {
    const tag = sz > 0 ? 'front' : 'back';
    const railStrip = makeMesh(`rail_top_trim_${tag}`, sideRailStripGeo, matMetal);
    railStrip.position.set(0, L.railTopY + 0.006 * S, sz * (L.tableD * 0.5 - L.railW * 0.48));
    animGroup.add(railStrip);

    const ledOuter = makeMesh(`rail_led_${tag}`, ledStripGeo, sz > 0 ? matLedA : matLedB, false);
    ledOuter.position.set(0, L.apronCenterY + L.apronH * 0.30, sz * (L.tableD * 0.5 + 0.006 * S));
    animGroup.add(ledOuter);
  }
  sideRailStripGeo.dispose();
  ledStripGeo.dispose();

  // 3. Tapered Pedestal Legs, Chrome Leveler Feet, Stretchers & Under-Table Air Blower Plenum
  const legGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.legW, L.legH + 0.025 * S, L.legD, 0.018 * S, 2, smooth, 1.08));
  const footPadGeo = makeLatheProfile([
    [0, 0],
    [L.rFoot, 0],
    [L.rFoot, L.footH * 0.42],
    [L.rFoot * 0.72, L.footH * 0.58],
    [L.rFoot * 0.46, L.footH * 0.62],
    [L.rFoot * 0.46, L.footH + 0.016 * S],
    [0, L.footH + 0.016 * S]
  ], 14);
  const footRubberGeo = makeLatheProfile([
    [0, 0],
    [L.rFoot * 1.06, 0],
    [L.rFoot * 1.06, L.footH * 0.26],
    [0, L.footH * 0.26]
  ], 14);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const sideTag = `${sx > 0 ? 'r' : 'l'}_${sz > 0 ? 'f' : 'b'}`;
      const lx = sx * L.legInsetX;
      const lz = sz * L.legInsetZ;

      const leg = markNamedPart(makeMesh(`table_leg_${sideTag}`, legGeo, matLeg));
      leg.position.set(lx, L.footH + L.legH * 0.5 + 0.006 * S, lz);
      animGroup.add(leg);

      const foot = makeMesh(`table_foot_chrome_${sideTag}`, footPadGeo, matMetal);
      foot.position.set(lx, 0, lz);
      animGroup.add(foot);

      const pad = makeMesh(`table_foot_rubber_${sideTag}`, footRubberGeo, matRubber);
      pad.position.set(lx, 0, lz);
      animGroup.add(pad);
    }
  }
  legGeo.dispose();
  footPadGeo.dispose();
  footRubberGeo.dispose();

  const endBraceGeo = makeRoundedBox(0.068 * S, 0.088 * S, L.legInsetZ * 2, 0.012 * S, 1, 2.8);
  const longBraceGeo = makeRoundedBox(L.legInsetX * 2, 0.072 * S, 0.064 * S, 0.012 * S, 1, 2.8);
  const braceY = L.footH + L.legH * 0.34;
  for (const sx of [-1, 1]) {
    const eb = makeMesh(`leg_end_brace_${sx > 0 ? 'r' : 'l'}`, endBraceGeo, matDarkMetal);
    eb.position.set(sx * L.legInsetX, braceY, 0);
    animGroup.add(eb);
  }
  for (const sz of [-1, 1]) {
    const lb = makeMesh(`leg_long_brace_${sz > 0 ? 'f' : 'b'}`, longBraceGeo, matDarkMetal);
    lb.position.set(0, braceY + 0.008 * S, sz * (L.legInsetZ - 0.012 * S));
    animGroup.add(lb);
  }
  endBraceGeo.dispose();
  longBraceGeo.dispose();

  const blowerW = 0.54 * S;
  const blowerH = 0.22 * S;
  const blowerD = 0.44 * S;
  const blowerY = L.apronBotY - blowerH * 0.5 + 0.016 * S;
  const blowerGeo = bakeConvexEdgeHighlight(makeRoundedBox(blowerW, blowerH, blowerD, 0.020 * S, 2, 2.6));
  const blowerMesh = markNamedPart(makeMesh('air_blower_plenum', blowerGeo, matDarkMetal));
  blowerMesh.position.set(0, blowerY, 0);
  animGroup.add(blowerMesh);
  blowerGeo.dispose();

  const ventGeo = makeRecessedPanel(0.28 * S, 0.12 * S, 0.032 * S, 0.018 * S, 0.016 * S, 0.005 * S, { upAxis: '+z' });
  for (const sz of [-1, 1]) {
    const vent = makeMesh(`blower_vent_${sz > 0 ? 'f' : 'b'}`, ventGeo, matMetal);
    vent.position.set(0, blowerY - 0.006 * S, sz * (blowerD * 0.5 + 0.008 * S));
    if (sz < 0) vent.rotation.y = Math.PI;
    animGroup.add(vent);
  }
  ventGeo.dispose();

  for (const sx of [-1, 1]) {
    makeStrutBetween(
      `blower_strut_${sx > 0 ? 'r' : 'l'}`,
      [sx * (L.legInsetX - 0.02 * S), braceY + 0.02 * S, 0],
      [sx * (blowerW * 0.42), blowerY - blowerH * 0.25, 0],
      0.018 * S,
      matDarkMetal,
      { embed: 0.018 * S, parent: animGroup }
    );
  }

  // 4. End Goal Pockets, Deflector Bridges & Puck Return Trays (-X and +X)
  const goalHoodGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.railW * 0.88, 0.048 * S, 0.36 * S, 0.012 * S, 1, 2.8));
  const goalLightGeo = makeRoundedBox(0.016 * S, 0.016 * S, 0.26 * S, 0.004 * S, 1, 2.6);
  const catchTrayGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.044 * S, 0.28 * S, 0.010 * S, 1, 2.8));

  for (const sx of [-1, 1]) {
    const tag = sx < 0 ? 'p1' : 'p2';
    const pocketGeo = makeRecessedPanel(0.052 * S, 0.125 * S, 0.32 * S, 0.022 * S, 0.030 * S, 0.007 * S, {
      upAxis: sx < 0 ? '-x' : '+x'
    });
    const pocket = markNamedPart(makeMesh(`goal_return_pocket_${tag}`, pocketGeo, matDarkMetal));
    pocket.position.set(sx * (L.tableW * 0.5 + 0.014 * S), L.apronCenterY - 0.016 * S, 0);
    animGroup.add(pocket);
    pocketGeo.dispose();

    const hood = markNamedPart(makeMesh(`goal_bridge_hood_${tag}`, goalHoodGeo, matMetal));
    hood.position.set(sx * (L.tableW * 0.5 - L.railW * 0.48), L.railTopY + 0.018 * S, 0);
    animGroup.add(hood);

    const gLight = makeMesh(`goal_led_${tag}`, goalLightGeo, sx < 0 ? matLedA : matLedB, false);
    gLight.position.set(sx * (L.tableW * 0.5 - L.railW * 0.94), L.railTopY + 0.004 * S, 0);
    animGroup.add(gLight);

    const tray = makeMesh(`goal_catch_tray_${tag}`, catchTrayGeo, matBody);
    tray.position.set(sx * (L.tableW * 0.5 + 0.022 * S), L.apronBotY + 0.036 * S, 0);
    animGroup.add(tray);
  }
  goalHoodGeo.dispose();
  goalLightGeo.dispose();
  catchTrayGeo.dispose();

  // 5. Asymmetric Front (+Z) Arcade Coin Box & Back (-Z) Service Access Panel + Side Decals
  const coinBoxX = -L.tableW * 0.24;
  const coinBoxGeo = makeRecessedPanel(0.28 * S, 0.17 * S, 0.044 * S, 0.022 * S, 0.022 * S, 0.007 * S, { upAxis: '+z' });
  const coinBox = markNamedPart(makeMesh('arcade_coin_door', coinBoxGeo, matDarkMetal));
  coinBox.position.set(coinBoxX, L.apronCenterY - 0.010 * S, L.tableD * 0.5 + 0.012 * S);
  animGroup.add(coinBox);
  coinBoxGeo.dispose();

  const coinBtnGeo = makeRoundedBox(0.036 * S, 0.044 * S, 0.016 * S, 0.005 * S, 1, 2.8);
  for (const [ci, cxOff] of [[-0.045, -1], [0.045, 1]].entries()) {
    const btn = makeMesh(`coin_slot_btn_${ci + 1}`, coinBtnGeo, matLedB, false);
    btn.position.set(coinBoxX + cxOff[0] * S, L.apronCenterY + 0.012 * S, L.tableD * 0.5 + 0.026 * S);
    animGroup.add(btn);
  }
  coinBtnGeo.dispose();

  const backHatchGeo = makeRecessedPanel(0.34 * S, 0.16 * S, 0.040 * S, 0.024 * S, 0.018 * S, 0.007 * S, { upAxis: '-z' });
  const backHatch = markNamedPart(makeMesh('rear_service_hatch', backHatchGeo, matDarkMetal));
  backHatch.position.set(L.tableW * 0.22, L.apronCenterY - 0.008 * S, -(L.tableD * 0.5 + 0.012 * S));
  animGroup.add(backHatch);
  backHatchGeo.dispose();

  const decalW = Math.min(L.tableW * 0.42, 0.88 * S);
  mountSurfaceDecal('apron_front_decal', cabinetMesh, matApronDecal, [decalW, 0.14 * S], {
    face: '+z',
    offsetUV: [L.tableW * 0.16, -0.014 * S],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });
  mountSurfaceDecal('apron_back_decal', cabinetMesh, matApronDecal, [decalW, 0.14 * S], {
    face: '-z',
    offsetUV: [L.tableW * 0.14, -0.014 * S],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  // 6. Optional Overhead Electronic Scoreboard Gantry (Structure Toggle)
  let gantryGroup = null;
  if (hasOverheadGantry) {
    gantryGroup = animGroup;
    const archBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.045 * S, 0.088 * S, 0.010 * S, 1, 2.8));
    const archZ = L.tableD * 0.5 - L.railW * 0.48;
    for (const sz of [-1, 1]) {
      const tag = sz > 0 ? 'front' : 'back';
      const mountCollar = makeMesh(`gantry_base_collar_${tag}`, archBaseGeo, matDarkMetal);
      mountCollar.position.set(0, L.railTopY + 0.018 * S, sz * archZ);
      animGroup.add(mountCollar);

      const archPts = [
        [0, L.railTopY + 0.006 * S, sz * archZ],
        [0, L.railTopY + L.gantryH * 0.42, sz * (archZ - 0.04 * S)],
        [0, L.railTopY + L.gantryH * 0.84, sz * (archZ * 0.52)],
        [0, L.gantryTopY - L.scoreH * 0.18, sz * (L.scoreD * 0.36)]
      ];
      const archGeo = makeTaperedTube(archPts, [0.032 * S, 0.028 * S, 0.025 * S, 0.024 * S], 18, 10, {
        profile: 'rect',
        normalHint: [1, 0, 0]
      });
      const archMesh = markNamedPart(makeMesh(`gantry_arch_${tag}`, archGeo, matMetal));
      animGroup.add(archMesh);
      archGeo.dispose();
    }
    archBaseGeo.dispose();

    const scoreBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.scoreW, L.scoreH, L.scoreD, 0.022 * S, 2, smooth));
    const scoreBox = markNamedPart(makeMesh('scoreboard_housing', scoreBoxGeo, matBody));
    scoreBox.position.set(0, L.gantryTopY, 0);
    animGroup.add(scoreBox);
    scoreBoxGeo.dispose();

    const scoreCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.scoreW * 0.88, 0.026 * S, L.scoreD * 0.86, 0.008 * S, 1, 2.8));
    const scoreCap = makeMesh('scoreboard_top_cap', scoreCapGeo, matMetal);
    scoreCap.position.set(0, L.gantryTopY + L.scoreH * 0.5 + 0.008 * S, 0);
    animGroup.add(scoreCap);
    scoreCapGeo.dispose();

    const downlightGeo = makeRoundedBox(L.scoreW * 0.72, 0.018 * S, 0.046 * S, 0.005 * S, 1, 2.6);
    const downlight = makeMesh('gantry_downlight_bar', downlightGeo, matLedA, false);
    downlight.position.set(0, L.gantryTopY - L.scoreH * 0.5 - 0.004 * S, 0);
    animGroup.add(downlight);
    downlightGeo.dispose();

    mountSurfaceDecal('scoreboard_screen_front', scoreBox, matScoreDecal, [L.scoreW * 0.88, L.scoreH * 0.78], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
    mountSurfaceDecal('scoreboard_screen_back', scoreBox, matScoreDecal, [L.scoreW * 0.88, L.scoreH * 0.78], {
      face: '-z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }

  // 7. Optional Sculpted Mallets & Hockey Puck on Playfield (Prismatic Slide Pivots)
  if (hasMalletsAndPuck) {
    const puckPivot = markNamedPart(mountPivotAtLocal('puck_pivot', animGroup, [0, L.playfieldTopY, 0], {
      role: 'puck_slide',
      kind: 'prismatic_slide',
      axes: ['x', 'z'],
      limitsMeters: { x: [-L.playW * 0.44, L.playW * 0.44], z: [-L.playD * 0.44, L.playD * 0.44] }
    }));
    const puckOffset = makeOffsetGroup(puckPivot, 'puck_pos_offset', { rot: [0, 0, 0], pos: [0.06 * S, 0, 0.04 * S] });

    const puckGeo = makeLatheProfile([
      [0, 0],
      [L.rPuck, 0],
      [L.rPuck, 0.009 * S],
      [L.rPuck * 0.90, 0.013 * S],
      [L.rPuck * 0.68, 0.013 * S],
      [L.rPuck * 0.64, 0.010 * S],
      [0, 0.010 * S]
    ], 18);
    const puckMesh = markNamedPart(makeMesh('hockey_puck', puckGeo, matPuck));
    puckOffset.add(puckMesh);
    puckGeo.dispose();

    const malletGeo = makeLatheProfile([
      [0, 0],
      [L.rMallet, 0],
      [L.rMallet, 0.012 * S],
      [L.rMallet * 0.84, 0.022 * S],
      [L.rMallet * 0.64, 0.018 * S],
      [L.rMallet * 0.34, 0.022 * S],
      [L.rMallet * 0.30, 0.056 * S],
      [L.rMallet * 0.42, 0.068 * S],
      [L.rMallet * 0.36, 0.078 * S],
      [0, 0.080 * S]
    ], 18);

    const malletSpecs = [
      { id: 'p1', x: -L.playW * 0.34, z: 0.08 * S, mat: matP1 },
      { id: 'p2', x: L.playW * 0.34, z: -0.09 * S, mat: matP2 }
    ];
    for (const ms of malletSpecs) {
      const mPivot = markNamedPart(mountPivotAtLocal(`mallet_${ms.id}_pivot`, animGroup, [ms.x, L.playfieldTopY, 0], {
        role: 'mallet_slide',
        kind: 'prismatic_slide',
        axes: ['x', 'z'],
        limitsMeters: { x: [-L.playW * 0.14, L.playW * 0.14], z: [-L.playD * 0.38, L.playD * 0.38] }
      }));
      const mOffset = makeOffsetGroup(mPivot, `mallet_${ms.id}_offset`, { rot: [0, 0, 0], pos: [0, 0, ms.z] });
      const mMesh = markNamedPart(makeMesh(`striker_mallet_${ms.id}`, malletGeo, ms.mat));
      mOffset.add(mMesh);
    }
    malletGeo.dispose();
  }

  // 8. Standard Sockets & Analytical Colliders
  addSocket('tabletop_center', animGroup, [0, L.playfieldTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [-L.playW * 0.34, L.playfieldTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_2', animGroup, [L.playW * 0.34, L.playfieldTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('top_stack', animGroup, [0, hasOverheadGantry ? L.gantryTopY + L.scoreH * 0.5 + 0.022 * S : L.railTopY + 0.016 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider([cabinetMesh, blowerMesh], {
    name: 'col_table_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (gantryGroup && hasOverheadGantry) {
    addAutoCollider(animGroup, {
      name: 'col_table_envelope',
      type: 'box',
      parentNode: animGroup,
      layer: 'prop'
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