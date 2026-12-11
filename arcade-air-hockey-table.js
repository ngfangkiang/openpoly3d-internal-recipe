// Asset: arcade_air_hockey_table | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'arcade_air_hockey_table',
  name: 'Arcade Air Hockey Table',
  pack: 'retro_tech',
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
  affordances: ['placeable_floor', 'interactive_minigame', 'arcade_fixture', 'customizable_colorway'],
  sceneTags: ['arcade', 'air_hockey', 'retro_tech', 'game_table', 'neon', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Center face-off spot on the air hockey playfield',
    slot_1: 'Player 1 striker zone on the -X end of the rink',
    slot_2: 'Player 2 striker zone on the +X end of the rink',
    top_stack: 'Top center mount on the overhead scoreboard bridge or rail'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'neon_arcade',
      options: ['neon_arcade', 'classic_ice', 'cyber_midnight']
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
      step: 0.05
    },
    hasOverheadScoreboard: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasPlaySet: {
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
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Neon Arcade Pro Table',
      values: {
        colorway: 'neon_arcade',
        accentColor: '',
        tableLength: 2.15,
        hasOverheadScoreboard: true,
        hasPlaySet: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Home Table',
      values: {
        colorway: 'classic_ice',
        accentColor: '',
        tableLength: 1.70,
        hasOverheadScoreboard: false,
        hasPlaySet: false,
        nightMode: false,
        scale: 0.80
      }
    },
    grand_max: {
      label: 'Tournament Championship Table',
      values: {
        colorway: 'cyber_midnight',
        accentColor: '',
        tableLength: 2.50,
        hasOverheadScoreboard: true,
        hasPlaySet: true,
        nightMode: false,
        scale: 1.25
      }
    },
    night_or_state: {
      label: 'After-Hours Neon Rink',
      values: {
        colorway: 'neon_arcade',
        accentColor: '#00E5FF',
        tableLength: 2.25,
        hasOverheadScoreboard: true,
        hasPlaySet: true,
        nightMode: true,
        scale: 1.05
      }
    },
    alt_silhouette: {
      label: 'Open-Top Classic Rink',
      values: {
        colorway: 'classic_ice',
        accentColor: '#FF9E2C',
        tableLength: 1.95,
        hasOverheadScoreboard: false,
        hasPlaySet: true,
        nightMode: false,
        scale: 0.95
      }
    }
  },
  relatedAssets: [
    'retro_arcade_cabinet',
    'neon_pinball_machine',
    'arcade_token_changer',
    'chrome_bar_stool'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeLatheProfile, makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['neon_arcade', 'classic_ice', 'cyber_midnight'], 'neon_arcade');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const tableLength = clamp(options.tableLength, 1.70, 2.50, 2.15);
  const hasOverheadScoreboard = options.hasOverheadScoreboard !== undefined ? Boolean(options.hasOverheadScoreboard) : true;
  const hasPlaySet = options.hasPlaySet !== undefined ? Boolean(options.hasPlaySet) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway,
    accentColor,
    tableLength,
    hasOverheadScoreboard,
    hasPlaySet,
    nightMode,
    scale: scaleVal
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
    neon_arcade: {
      body: '#262C3A',
      trim: '#D9385A',
      metal: '#B8C4D0',
      rubber: '#242830',
      rink: '#EDF4FA',
      neon: '#00E5FF',
      p1: '#E63946',
      p2: '#2F6FD6',
      puck: '#FFB703'
    },
    classic_ice: {
      body: '#2C4A73',
      trim: '#E04F3E',
      metal: '#C4CDD6',
      rubber: '#2A2E35',
      rink: '#F4F8FC',
      neon: '#FF9E2C',
      p1: '#D62828',
      p2: '#1D63B8',
      puck: '#F77F00'
    },
    cyber_midnight: {
      body: '#1B1F2B',
      trim: '#7B2CBF',
      metal: '#9BA8B8',
      rubber: '#1A1D24',
      rink: '#DCEAF5',
      neon: '#FF3B6B',
      p1: '#FF3B6B',
      p2: '#00D2FF',
      puck: '#C8FF2E'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.neon_arcade;
  const neonHex = resolveHex(accentColor, pal.neon);

  const S = scaleVal;
  const lenX = tableLength * S;
  const widZ = 1.12 * S;
  const footH = 0.045 * S;
  const legH = 0.56 * S;
  const apronBotY = footH + legH;
  const apronH = 0.22 * S;
  const tableTopY = apronBotY + apronH;
  const railBorder = 0.078 * S;
  const recessD = 0.036 * S;
  const rinkTopY = tableTopY - recessD + 0.014 * S;
  const innerLenX = lenX - railBorder * 2;
  const innerWidZ = widZ - railBorder * 2;
  const goalW = 0.26 * S;
  const gantryH = 0.68 * S;
  const gantryTopY = tableTopY + gantryH;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.4);

  const L = strictLayout({
    S, lenX, widZ, footH, legH, apronBotY, apronH, tableTopY,
    railBorder, recessD, rinkTopY, innerLenX, innerWidZ, goalW,
    gantryH, gantryTopY, smooth, hasOverheadScoreboard, hasPlaySet
  });

  const matBody = makeMat('mat_table_body', 'primary_surface', {
    color: pal.body,
    roughness: 0.44,
    metalness: 0.06,
    microTexture: true,
    microKind: 'panel_lines'
  });
  const matTrim = makeMat('mat_table_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.34,
    metalness: 0.08
  });
  const matMetal = makeMat('mat_table_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.25,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_table_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matRink = makeMat('mat_table_rink', 'primary_surface', {
    color: pal.rink,
    roughness: 0.16,
    metalness: 0.04
  });
  const matNeon = makeMat('mat_table_neon', 'emissive_core', {
    color: neonHex,
    roughness: 0.16,
    metalness: 0.10,
    emissive: neonHex,
    emissiveIntensity: nightMode ? 1.40 : 0.24,
    dayEmissive: neonHex,
    dayEmissiveIntensity: 0.24,
    nightEmissive: neonHex,
    nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });
  const matP1 = makeMat('mat_mallet_p1', 'cloth_accent', {
    color: pal.p1,
    roughness: 0.24,
    metalness: 0.05
  });
  const matP2 = makeMat('mat_mallet_p2', 'cloth_accent', {
    color: pal.p2,
    roughness: 0.24,
    metalness: 0.05
  });
  const matPuck = makeMat('mat_hockey_puck', 'secondary_trim', {
    color: pal.puck,
    roughness: 0.20,
    metalness: 0.06
  });
  const matGlass = makeMat('mat_scoreboard_glass', 'glass_clear', {
    color: '#AEE8FF',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.26,
    depthWrite: false,
    side: THREE.FrontSide
  });

  const matRinkDecal = makeCanvasDecal('mat_rink_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F2F7FC';
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.fillStyle = 'rgba(130, 155, 180, 0.28)';
    for (let gx = 18; gx < w - 12; gx += 16) {
      for (let gy = 14; gy < h - 10; gy += 16) {
        ctx2d.beginPath();
        ctx2d.arc(gx, gy, 1.4, 0, Math.PI * 2);
        ctx2d.fill();
      }
    }

    ctx2d.strokeStyle = '#2F6FD6';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);

    ctx2d.strokeStyle = '#E63946';
    ctx2d.lineWidth = 7;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, 10);
    ctx2d.lineTo(w * 0.5, h - 10);
    ctx2d.stroke();

    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, h * 0.22, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.fillStyle = '#E63946';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, 7, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = '#2F6FD6';
    ctx2d.lineWidth = 5;
    for (const gx of [w * 0.25, w * 0.75]) {
      ctx2d.beginPath();
      ctx2d.moveTo(gx, 10);
      ctx2d.lineTo(gx, h - 10);
      ctx2d.stroke();
    }

    ctx2d.strokeStyle = '#E63946';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.arc(10, h * 0.5, h * 0.24, -Math.PI * 0.5, Math.PI * 0.5);
    ctx2d.stroke();
    ctx2d.beginPath();
    ctx2d.arc(w - 10, h * 0.5, h * 0.24, Math.PI * 0.5, Math.PI * 1.5);
    ctx2d.stroke();

    for (const [fx, fy] of [[0.22, 0.28], [0.22, 0.72], [0.78, 0.28], [0.78, 0.72]]) {
      ctx2d.strokeStyle = '#2F6FD6';
      ctx2d.lineWidth = 3;
      ctx2d.beginPath();
      ctx2d.arc(w * fx, h * fy, 16, 0, Math.PI * 2);
      ctx2d.stroke();
    }
  }, { width: 512, height: 256, roughness: 0.18, metalness: 0.04 });

  const matSideDecal = makeCanvasDecal('mat_side_banner_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#181E2B';
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.fillStyle = '#D9385A';
    ctx2d.beginPath();
    ctx2d.moveTo(0, h * 0.74);
    ctx2d.lineTo(w, h * 0.58);
    ctx2d.lineTo(w, h * 0.78);
    ctx2d.lineTo(0, h * 0.94);
    ctx2d.closePath();
    ctx2d.fill();

    ctx2d.fillStyle = '#00E5FF';
    ctx2d.fillRect(14, 14, w - 28, 5);
    ctx2d.fillRect(14, h - 19, w - 28, 5);

    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 46px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('HYPER GLIDE PRO', w * 0.5, h * 0.44, w - 56);

    ctx2d.fillStyle = '#FFB703';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('ARCADE AIR HOCKEY', w * 0.5, h * 0.76, w - 80);
  }, { width: 512, height: 128, roughness: 0.30, metalness: 0.12 });

  const matScoreDecal = makeCanvasDecal('mat_score_led_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0A0F18';
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);

    ctx2d.fillStyle = '#FF3B6B';
    ctx2d.font = 'bold 18px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('HOME', w * 0.24, 28, w * 0.36);

    ctx2d.fillStyle = '#00E5FF';
    ctx2d.fillText('GUEST', w * 0.76, 28, w * 0.36);

    ctx2d.fillStyle = '#FFB703';
    ctx2d.font = 'bold 15px monospace';
    ctx2d.fillText('01:45', w * 0.5, 28, w * 0.24);

    ctx2d.fillStyle = '#FF5277';
    ctx2d.font = 'bold 54px monospace';
    ctx2d.fillText('04', w * 0.24, 92, w * 0.36);

    ctx2d.fillStyle = '#40ECFF';
    ctx2d.fillText('03', w * 0.76, 92, w * 0.36);

    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 42px monospace';
    ctx2d.fillText(':', w * 0.5, 88, w * 0.12);
  }, {
    width: 256,
    height: 128,
    roughness: 0.20,
    metalness: 0.05,
    transparent: false,
    emissive: '#FFFFFF',
    emissiveIntensity: nightMode ? 1.15 : 0.38,
    dayEmissive: '#FFFFFF',
    dayEmissiveIntensity: 0.38,
    nightEmissive: '#FFFFFF',
    nightEmissiveIntensity: 1.15
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.neon_arcade;
    const nHex = rHex(applied.accentColor, p.neon);
    if (matByName.mat_table_body) matByName.mat_table_body.color.set(p.body);
    if (matByName.mat_table_trim) matByName.mat_table_trim.color.set(p.trim);
    if (matByName.mat_table_metal) matByName.mat_table_metal.color.set(p.metal);
    if (matByName.mat_table_rubber) matByName.mat_table_rubber.color.set(p.rubber);
    if (matByName.mat_table_rink) matByName.mat_table_rink.color.set(p.rink);
    if (matByName.mat_mallet_p1) matByName.mat_mallet_p1.color.set(p.p1);
    if (matByName.mat_mallet_p2) matByName.mat_mallet_p2.color.set(p.p2);
    if (matByName.mat_hockey_puck) matByName.mat_hockey_puck.color.set(p.puck);
    if (matByName.mat_table_neon) {
      matByName.mat_table_neon.color.set(nHex);
      setDayEmissive(matByName.mat_table_neon, nHex, 0.24);
      setNightEmissive(matByName.mat_table_neon, nHex, 1.40);
    }
    if (matByName.mat_score_led_decal) {
      setDayEmissive(matByName.mat_score_led_decal, '#FFFFFF', 0.38);
      setNightEmissive(matByName.mat_score_led_decal, '#FFFFFF', 1.15);
    }
  });

  const tableBodyGroup = makeGroup('air_hockey_table_body');
  animGroup.add(tableBodyGroup);

  const cabinetGeo = makeRecessedPanel(
    L.lenX,
    L.apronH,
    L.widZ,
    L.railBorder,
    L.recessD,
    0.016 * S,
    { upAxis: '+y' }
  );
  const cabinetMesh = markNamedPart(makeMesh('table_cabinet_apron', cabinetGeo, matBody));
  cabinetMesh.position.set(0, L.apronBotY + L.apronH * 0.5, 0);
  tableBodyGroup.add(cabinetMesh);
  cabinetGeo.dispose();

  const rinkSlabGeo = makeRoundedBox(
    L.innerLenX - 0.008 * S,
    0.014 * S,
    L.innerWidZ - 0.008 * S,
    0.004 * S,
    1,
    L.smooth
  );
  const rinkMesh = markNamedPart(makeMesh('rink_playfield_deck', rinkSlabGeo, matRink));
  rinkMesh.position.set(0, L.rinkTopY - 0.007 * S, 0);
  tableBodyGroup.add(rinkMesh);
  rinkSlabGeo.dispose();

  mountSurfaceDecal('rink_graphics_decal', rinkMesh, matRinkDecal, [L.innerLenX - 0.024 * S, L.innerWidZ - 0.024 * S], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    parent: tableBodyGroup
  });

  const sideRailGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.lenX - 0.16 * S, 0.024 * S, L.railBorder * 0.72, 0.008 * S, 2, L.smooth)
  );
  for (const sz of [-1, 1]) {
    const rail = makeMesh(`table_side_rail_${sz > 0 ? 'f' : 'b'}`, sideRailGeo, matMetal);
    rail.position.set(0, L.tableTopY + 0.010 * S, sz * (L.widZ * 0.5 - L.railBorder * 0.48));
    tableBodyGroup.add(rail);
  }
  sideRailGeo.dispose();

  const endRailHalfSpan = (L.widZ - 0.16 * S - L.goalW) * 0.5;
  const endRailSegGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.railBorder * 0.72, 0.024 * S, endRailHalfSpan, 0.008 * S, 2, L.smooth)
  );
  const goalBridgeGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.railBorder * 0.86, 0.032 * S, L.goalW + 0.04 * S, 0.009 * S, 2, L.smooth)
  );
  const goalLedGeo = makeRoundedBox(0.014 * S, 0.010 * S, L.goalW - 0.02 * S, 0.003 * S, 1, 2.2);
  const puckReturnGeo = makeRecessedPanel(
    0.044 * S,
    0.095 * S,
    0.22 * S,
    0.018 * S,
    0.030 * S,
    0.007 * S,
    { upAxis: '+x' }
  );

  for (const sx of [-1, 1]) {
    const endTag = sx < 0 ? 'p1' : 'p2';
    for (const sz of [-1, 1]) {
      const seg = makeMesh(`table_end_rail_${endTag}_${sz > 0 ? 'f' : 'b'}`, endRailSegGeo, matMetal);
      seg.position.set(
        sx * (L.lenX * 0.5 - L.railBorder * 0.48),
        L.tableTopY + 0.010 * S,
        sz * (L.goalW * 0.5 + endRailHalfSpan * 0.5)
      );
      tableBodyGroup.add(seg);
    }

    const goalCap = markNamedPart(makeMesh(`goal_frame_${endTag}`, goalBridgeGeo, matTrim));
    goalCap.position.set(sx * (L.lenX * 0.5 - L.railBorder * 0.44), L.tableTopY + 0.016 * S, 0);
    tableBodyGroup.add(goalCap);

    const goalLed = makeMesh(`goal_led_bar_${endTag}`, goalLedGeo, matNeon, false);
    goalLed.position.set(sx * (L.lenX * 0.5 - L.railBorder * 0.88), L.tableTopY + 0.028 * S, 0);
    tableBodyGroup.add(goalLed);

    const returnChute = markNamedPart(makeMesh(`puck_return_chute_${endTag}`, puckReturnGeo, matRubber));
    returnChute.position.set(sx * (L.lenX * 0.5 + 0.010 * S), L.apronBotY + L.apronH * 0.42, 0);
    if (sx < 0) returnChute.rotation.y = Math.PI;
    tableBodyGroup.add(returnChute);
  }
  endRailSegGeo.dispose();
  goalBridgeGeo.dispose();
  goalLedGeo.dispose();
  puckReturnGeo.dispose();

  const cornerCapGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(0.115 * S, 0.044 * S, 0.115 * S, 0.018 * S, 2, L.smooth)
  );
  const cornerGuardGeo = makeRoundedBox(0.095 * S, L.apronH + 0.012 * S, 0.095 * S, 0.016 * S, 2, L.smooth);
  const rivetGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const cTag = `${sx < 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const cap = makeMesh(`corner_cap_${cTag}`, cornerCapGeo, matTrim);
      cap.position.set(
        sx * (L.lenX * 0.5 - 0.042 * S),
        L.tableTopY + 0.014 * S,
        sz * (L.widZ * 0.5 - 0.042 * S)
      );
      tableBodyGroup.add(cap);

      const guard = makeMesh(`corner_bumper_${cTag}`, cornerGuardGeo, matRubber);
      guard.position.set(
        sx * (L.lenX * 0.5 - 0.036 * S),
        L.apronBotY + L.apronH * 0.5,
        sz * (L.widZ * 0.5 - 0.036 * S)
      );
      tableBodyGroup.add(guard);

      const rivet = makeMesh(`corner_rivet_${cTag}`, rivetGeo, matMetal);
      rivet.position.set(
        sx * (L.lenX * 0.5 - 0.022 * S),
        L.tableTopY + 0.036 * S,
        sz * (L.widZ * 0.5 - 0.022 * S)
      );
      tableBodyGroup.add(rivet);
    }
  }
  cornerCapGeo.dispose();
  cornerGuardGeo.dispose();
  rivetGeo.dispose();

  const neonTrimGeo = makeRoundedBox(L.lenX - 0.24 * S, 0.014 * S, 0.016 * S, 0.004 * S, 1, 2.2);
  for (const sz of [-1, 1]) {
    const strip = makeMesh(`apron_neon_strip_${sz > 0 ? 'f' : 'b'}`, neonTrimGeo, matNeon, false);
    strip.position.set(0, L.apronBotY + 0.028 * S, sz * (L.widZ * 0.5 + 0.004 * S));
    tableBodyGroup.add(strip);
  }
  neonTrimGeo.dispose();

  const bannerW = Math.min(L.lenX * 0.58, 1.18 * S);
  const bannerH = L.apronH * 0.62;
  mountSurfaceDecal('side_banner_front', cabinetMesh, matSideDecal, [bannerW, bannerH], {
    face: '+z',
    offsetUV: [-0.22 * S, 0.014 * S],
    surfaceOffset: 0.005 * S,
    parent: tableBodyGroup
  });
  mountSurfaceDecal('side_banner_back', cabinetMesh, matSideDecal, [bannerW, bannerH], {
    face: '-z',
    offsetUV: [0, 0.014 * S],
    surfaceOffset: 0.005 * S,
    parent: tableBodyGroup
  });

  const coinBoxGeo = makeRecessedPanel(0.24 * S, 0.145 * S, 0.036 * S, 0.018 * S, 0.020 * S, 0.006 * S, { upAxis: '+z' });
  const coinDoor = markNamedPart(makeMesh('arcade_coin_acceptor', coinBoxGeo, matMetal));
  coinDoor.position.set(L.lenX * 0.28, L.apronBotY + L.apronH * 0.52, L.widZ * 0.5 + 0.010 * S);
  tableBodyGroup.add(coinDoor);
  coinBoxGeo.dispose();

  const coinBtnGeo = makeRoundedBox(0.032 * S, 0.036 * S, 0.016 * S, 0.004 * S, 1, 2.2);
  for (const [bi, bx] of [[1, -0.045 * S], [2, 0.045 * S]]) {
    const btn = makeMesh(`coin_return_btn_${bi}`, coinBtnGeo, matTrim);
    btn.position.set(L.lenX * 0.28 + bx, L.apronBotY + L.apronH * 0.52, L.widZ * 0.5 + 0.022 * S);
    tableBodyGroup.add(btn);
  }
  coinBtnGeo.dispose();

  const rearServiceGeo = makeRecessedPanel(0.26 * S, 0.12 * S, 0.026 * S, 0.016 * S, 0.014 * S, 0.005 * S, { upAxis: '-z' });
  const rearService = makeMesh('rear_service_hatch', rearServiceGeo, matRubber);
  rearService.position.set(-L.lenX * 0.34, L.apronBotY + L.apronH * 0.52, -(L.widZ * 0.5 + 0.006 * S));
  tableBodyGroup.add(rearService);
  rearServiceGeo.dispose();

  const legGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(0.11 * S, L.legH + 0.03 * S, 0.13 * S, 0.018 * S, {
      segments: 2,
      smoothness: L.smooth,
      taper: 1.24,
      taperAnchor: 'bottom'
    })
  );
  const footProfile = [
    [0, 0],
    [0.068 * S, 0],
    [0.072 * S, 0.014 * S],
    [0.056 * S, 0.032 * S],
    [0.038 * S, L.footH + 0.012 * S],
    [0, L.footH + 0.012 * S]
  ];
  const footGeo = makeLatheProfile(footProfile, 14);
  const collarProfile = [
    [0, 0],
    [0.046 * S, 0],
    [0.048 * S, 0.024 * S],
    [0, 0.024 * S]
  ];
  const collarGeo = makeLatheProfile(collarProfile, 12);

  const legOffX = L.lenX * 0.5 - 0.22 * S;
  const legOffZ = L.widZ * 0.5 - 0.16 * S;
  const braceY = L.footH + L.legH * 0.34;

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const lTag = `${sx < 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const lx = sx * legOffX;
      const lz = sz * legOffZ;

      const foot = makeMesh(`table_leveling_foot_${lTag}`, footGeo, matRubber);
      foot.position.set(lx, 0, lz);
      tableBodyGroup.add(foot);

      const collar = makeMesh(`table_foot_collar_${lTag}`, collarGeo, matMetal);
      collar.position.set(lx, L.footH - 0.006 * S, lz);
      tableBodyGroup.add(collar);

      const leg = markNamedPart(makeMesh(`table_pedestal_leg_${lTag}`, legGeo, matBody));
      leg.position.set(lx, L.footH + L.legH * 0.5 + 0.010 * S, lz);
      tableBodyGroup.add(leg);
    }

    makeStrutBetween(
      `leg_end_brace_${sx < 0 ? 'p1' : 'p2'}`,
      [sx * legOffX, braceY, -legOffZ],
      [sx * legOffX, braceY, legOffZ],
      0.026 * S,
      matMetal,
      { embed: 0.025 * S, radialSeg: 10, parent: tableBodyGroup }
    );
  }
  legGeo.dispose();
  footGeo.dispose();
  collarGeo.dispose();

  makeStrutBetween(
    'leg_center_spine_beam',
    [-legOffX, braceY, 0],
    [legOffX, braceY, 0],
    0.030 * S,
    matRubber,
    { embed: 0.025 * S, radialSeg: 10, parent: tableBodyGroup }
  );

  const blowerGeo = makeRoundedBox(0.46 * S, 0.14 * S, 0.38 * S, 0.022 * S, 2, L.smooth);
  const blowerBox = markNamedPart(makeMesh('under_table_air_blower', blowerGeo, matRubber));
  blowerBox.position.set(0, L.apronBotY - 0.062 * S, 0);
  tableBodyGroup.add(blowerBox);
  blowerGeo.dispose();

  makeStrutBetween(
    'blower_mount_strut_l',
    [-0.18 * S, braceY, 0],
    [-0.18 * S, L.apronBotY - 0.05 * S, 0],
    0.018 * S,
    matMetal,
    { embed: 0.02 * S, radialSeg: 8, parent: tableBodyGroup }
  );
  makeStrutBetween(
    'blower_mount_strut_r',
    [0.18 * S, braceY, 0],
    [0.18 * S, L.apronBotY - 0.05 * S, 0],
    0.018 * S,
    matMetal,
    { embed: 0.02 * S, radialSeg: 8, parent: tableBodyGroup }
  );

  let topStackY = L.tableTopY + 0.026 * S;
  if (L.hasOverheadScoreboard) {
    const gantryGroup = makeGroup('overhead_scoreboard_gantry');
    animGroup.add(gantryGroup);

    const pylonBaseGeo = bakeConvexEdgeHighlight(
      makeRoundedBox(0.11 * S, 0.048 * S, 0.072 * S, 0.010 * S, 1, 2.4)
    );
    const rPylon = 0.024 * S;

    for (const sz of [-1, 1]) {
      const pTag = sz > 0 ? 'f' : 'b';
      const baseZ = sz * (L.widZ * 0.5 - L.railBorder * 0.48);

      const pylonBase = makeMesh(`gantry_mount_collar_${pTag}`, pylonBaseGeo, matTrim);
      pylonBase.position.set(0, L.tableTopY + 0.024 * S, baseZ);
      gantryGroup.add(pylonBase);

      const archPts = [
        [0, L.tableTopY + 0.015 * S, baseZ],
        [0, L.tableTopY + L.gantryH * 0.42, baseZ + sz * 0.035 * S],
        [0, L.tableTopY + L.gantryH * 0.78, baseZ - sz * 0.035 * S],
        [0, L.gantryTopY - 0.055 * S, sz * 0.14 * S]
      ];
      const pylonGeo = makeTaperedTube(archPts, [rPylon * 1.15, rPylon, rPylon * 0.92, rPylon * 0.88], 14, 10, {
        capEnds: true
      });
      const pylonMesh = markNamedPart(makeMesh(`gantry_pylon_${pTag}`, pylonGeo, matMetal));
      gantryGroup.add(pylonMesh);
      pylonGeo.dispose();
    }
    pylonBaseGeo.dispose();

    const scoreBoxW = 0.58 * S;
    const scoreBoxH = 0.21 * S;
    const scoreBoxD = 0.16 * S;
    const scoreCenterY = L.gantryTopY - scoreBoxH * 0.46;

    const scoreHousingGeo = bakeConvexEdgeHighlight(
      makeRoundedBox(scoreBoxW, scoreBoxH, scoreBoxD, 0.022 * S, 2, L.smooth)
    );
    const scoreHousing = markNamedPart(makeMesh('scoreboard_housing', scoreHousingGeo, matBody));
    scoreHousing.position.set(0, scoreCenterY, 0);
    gantryGroup.add(scoreHousing);
    scoreHousingGeo.dispose();

    const scoreTrimGeo = makeRoundedBox(scoreBoxW + 0.020 * S, 0.024 * S, scoreBoxD + 0.016 * S, 0.008 * S, 1, 2.4);
    const scoreTopCap = makeMesh('scoreboard_top_crest', scoreTrimGeo, matTrim);
    scoreTopCap.position.set(0, scoreCenterY + scoreBoxH * 0.5 + 0.006 * S, 0);
    gantryGroup.add(scoreTopCap);
    scoreTrimGeo.dispose();

    const downLightGeo = makeRoundedBox(scoreBoxW * 0.72, 0.012 * S, 0.044 * S, 0.004 * S, 1, 2.2);
    const downLight = makeMesh('scoreboard_downlight_bar', downLightGeo, matNeon, false);
    downLight.position.set(0, scoreCenterY - scoreBoxH * 0.5 - 0.004 * S, 0);
    gantryGroup.add(downLight);
    downLightGeo.dispose();

    const lensGeo = makeRoundedBox(scoreBoxW - 0.075 * S, scoreBoxH - 0.055 * S, 0.008 * S, 0.003 * S, 1, 2.2);
    for (const sz of [-1, 1]) {
      const fTag = sz > 0 ? 'front' : 'back';
      mountSurfaceDecal(`scoreboard_display_${fTag}`, scoreHousing, matScoreDecal, [scoreBoxW - 0.095 * S, scoreBoxH - 0.072 * S], {
        face: sz > 0 ? '+z' : '-z',
        surfaceOffset: 0.0045 * S,
        parent: gantryGroup
      });

      const lens = makeMesh(`scoreboard_lens_${fTag}`, lensGeo, matGlass, false);
      lens.position.set(0, scoreCenterY, sz * (scoreBoxD * 0.5 + 0.011 * S));
      gantryGroup.add(lens);
    }
    lensGeo.dispose();

    topStackY = scoreCenterY + scoreBoxH * 0.5 + 0.018 * S;
    addAutoCollider(gantryGroup, {
      name: 'col_scoreboard_gantry',
      type: 'box',
      parentNode: animGroup,
      layer: 'prop'
    });
  }

  if (L.hasPlaySet) {
    const rMallet = 0.048 * S;
    const malletProfile = [
      [0, 0],
      [rMallet, 0],
      [rMallet * 1.02, 0.011 * S],
      [rMallet * 0.84, 0.018 * S],
      [rMallet * 0.36, 0.022 * S],
      [rMallet * 0.32, 0.042 * S],
      [rMallet * 0.44, 0.054 * S],
      [rMallet * 0.34, 0.064 * S],
      [0, 0.066 * S]
    ];
    const malletGeo = makeLatheProfile(malletProfile, 16);
    const feltPadGeo = makeLatheProfile([
      [0, 0],
      [rMallet * 0.94, 0],
      [rMallet * 0.94, 0.004 * S],
      [0, 0.004 * S]
    ], 14);

    const malletDefs = [
      { id: 'p1', mat: matP1, x: -L.innerLenX * 0.33, z: 0.07 * S },
      { id: 'p2', mat: matP2, x: L.innerLenX * 0.31, z: -0.09 * S }
    ];
    for (const mDef of malletDefs) {
      const pad = makeMesh(`mallet_pad_${mDef.id}`, feltPadGeo, matRubber);
      pad.position.set(mDef.x, L.rinkTopY + 0.0045 * S, mDef.z);
      tableBodyGroup.add(pad);

      const mallet = markNamedPart(makeMesh(`striker_mallet_${mDef.id}`, malletGeo, mDef.mat));
      mallet.position.set(mDef.x, L.rinkTopY + 0.0075 * S, mDef.z);
      tableBodyGroup.add(mallet);
    }
    malletGeo.dispose();
    feltPadGeo.dispose();

    const rPuck = 0.034 * S;
    const puckGeo = makeLatheProfile([
      [0, 0],
      [rPuck * 0.95, 0],
      [rPuck, 0.003 * S],
      [rPuck, 0.009 * S],
      [rPuck * 0.92, 0.012 * S],
      [0, 0.012 * S]
    ], 16);
    const puck = markNamedPart(makeMesh('air_hockey_puck', puckGeo, matPuck));
    puck.position.set(-0.14 * S, L.rinkTopY + 0.0048 * S, 0.08 * S);
    tableBodyGroup.add(puck);
    puckGeo.dispose();
  }

  addSocket('tabletop_center', animGroup, [0, L.rinkTopY + 0.006 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [-L.innerLenX * 0.33, L.rinkTopY + 0.006 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_2', animGroup, [L.innerLenX * 0.33, L.rinkTopY + 0.006 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('top_stack', animGroup, [0, topStackY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(tableBodyGroup, {
    name: 'col_air_hockey_table',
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