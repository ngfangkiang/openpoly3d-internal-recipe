// Asset: digital_graffiti_wall | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
export const meta = {
  id: 'digital_graffiti_wall',
  name: 'Digital Graffiti Wall',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.45,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_display', 'openable_drawer', 'customizable_colorway'],
  sceneTags: ['signage', 'graffiti', 'digital', 'kiosk', 'urban', 'cyberpunk', 'interactive', 'screen'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside sliding spray-tool drawer for digital styluses or spare nozzles',
    slot_1: 'Front-left plinth deck mount for auxiliary paint caddy or beacon prop',
    top_stack: 'Top center of wall crown for signage toppers or status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cyber_slate',
      options: ['cyber_slate', 'street_concrete', 'arcade_ivory']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    wallWidth: {
      type: 'number',
      group: 'proportion',
      default: 2.30,
      min: 1.70,
      max: 3.00,
      step: 0.10
    },
    hasOverheadRig: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.35,
      min: 0.0,
      max: 1.0,
      step: 0.05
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
      label: 'Cyber Slate Street Wall',
      values: { colorway: 'cyber_slate', accentColor: '', wallWidth: 2.30, hasOverheadRig: true, openAmount: 0.35, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Concrete Kiosk',
      values: { colorway: 'street_concrete', accentColor: '', wallWidth: 1.70, hasOverheadRig: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Arcade Mural Wall',
      values: { colorway: 'arcade_ivory', accentColor: '', wallWidth: 3.00, hasOverheadRig: true, openAmount: 0.85, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Midnight Neon Jam Wall',
      values: { colorway: 'cyber_slate', accentColor: '#FF3B6B', wallWidth: 2.40, hasOverheadRig: true, openAmount: 0.60, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Gallery Edition',
      values: { colorway: 'arcade_ivory', accentColor: '#00E5FF', wallWidth: 2.60, hasOverheadRig: false, openAmount: 0.50, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'ir_spray_can_stylus',
    'neon_street_bollard',
    'portable_boombox_speaker',
    'urban_sticker_vending_kiosk'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cyber_slate', 'street_concrete', 'arcade_ivory'], 'cyber_slate');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const wallWidth = clamp(options.wallWidth, 1.70, 3.00, 2.30);
  const hasOverheadRig = options.hasOverheadRig !== undefined ? Boolean(options.hasOverheadRig) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.35);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, wallWidth, hasOverheadRig, openAmount, nightMode, scale: scaleVal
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
    cyber_slate:     { frame: '#363E4A', plinth: '#525964', metal: '#B8C4D0', dark: '#232830', accent: '#00E5FF', secondary: '#FF3B6B' },
    street_concrete: { frame: '#636B76', plinth: '#7A828E', metal: '#C4B59B', dark: '#2E333B', accent: '#FF9E2C', secondary: '#56A846' },
    arcade_ivory:    { frame: '#E8E3D9', plinth: '#5A6370', metal: '#D4A24C', dark: '#2B313B', accent: '#FF3B6B', secondary: '#2F6FD6' }
  };
  const pal = PALETTES[colorway] || PALETTES.cyber_slate;
  const neonHex = resolveHex(accentColor, pal.accent);

  const S = scaleVal;
  const wallW = wallWidth * S;
  const wallH = 1.66 * S;
  const wallD = 0.28 * S;
  const footH = 0.048 * S;
  const plinthH = 0.36 * S;
  const plinthW = wallW + 0.24 * S;
  const plinthD = 0.64 * S;
  const plinthBorder = 0.068 * S;
  const drawerRecess = 0.28 * S;
  const plinthTopY = footH + plinthH;
  const wallCenterY = plinthTopY + wallH * 0.5 + 0.02 * S;
  const wallTopY = plinthTopY + wallH + 0.02 * S;
  const bezelW = 0.115 * S;
  const screenRecess = 0.058 * S;
  const screenW = wallW - bezelW * 2 - 0.024 * S;
  const screenH = wallH - bezelW * 2 - 0.024 * S;
  const pillarW = 0.13 * S;
  const pillarD = wallD + 0.06 * S;
  const drawerW = plinthW - plinthBorder * 2 - 0.044 * S;
  const drawerH = plinthH - plinthBorder * 2 - 0.036 * S;
  const drawerD = drawerRecess - 0.024 * S;
  const drawerMaxSlide = 0.24 * S;
  const rBolt = 0.015 * S;
  const rCan = 0.026 * S;
  const rLens = 0.028 * S;
  const rKnob = 0.036 * S;
  const rSpeaker = 0.095 * S;
  const rCable = 0.018 * S;

  const L = strictLayout({
    S, wallW, wallH, wallD, footH, plinthH, plinthW, plinthD,
    plinthBorder, drawerRecess, plinthTopY, wallCenterY, wallTopY,
    bezelW, screenRecess, screenW, screenH, pillarW, pillarD,
    drawerW, drawerH, drawerD, drawerMaxSlide,
    rBolt, rCan, rLens, rKnob, rSpeaker, rCable, hasOverheadRig
  });

  const smooth = clamp(roleProfile.smoothness, 2.2, 2.55, 2.35);

  const matFrame = makeMat('mat_wall_frame', 'primary_surface', {
    color: pal.frame, roughness: 0.56, metalness: 0.14, microKind: 'panel_lines'
  });
  const matPlinth = makeMat('mat_wall_plinth', 'stone_mineral', {
    color: pal.plinth, roughness: 0.86, metalness: 0.02
  });
  const matMetal = makeMat('mat_wall_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matDark = makeMat('mat_wall_dark', 'secondary_trim', {
    color: pal.dark, roughness: 0.72, metalness: 0.08, microKind: 'rubber'
  });
  const matAccent = makeMat('mat_wall_accent', 'cloth_accent', {
    color: pal.secondary, roughness: 0.42, metalness: 0.06
  });
  const matGlass = makeMat('mat_wall_glass', 'glass_clear', {
    color: '#8FD3F4', roughness: 0.10, metalness: 0.20,
    transparent: true, opacity: 0.72, depthWrite: false
  });
  const matNeon = makeMat('mat_wall_neon', 'emissive_core', {
    color: neonHex, roughness: 0.16, metalness: 0.10,
    emissive: neonHex, emissiveIntensity: nightMode ? 1.45 : 0.24,
    dayEmissive: neonHex, dayEmissiveIntensity: 0.24,
    nightEmissive: neonHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matGraffitiScreen = makeCanvasDecal('mat_graffiti_screen', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#111622';
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.strokeStyle = 'rgba(255,255,255,0.05)';
    ctx2d.lineWidth = 1;
    for (let gx = 0; gx < w; gx += 16) {
      ctx2d.beginPath(); ctx2d.moveTo(gx, 0); ctx2d.lineTo(gx, h); ctx2d.stroke();
    }
    for (let gy = 0; gy < h; gy += 16) {
      ctx2d.beginPath(); ctx2d.moveTo(0, gy); ctx2d.lineTo(w, gy); ctx2d.stroke();
    }

    const spots = [
      [w * 0.22, h * 0.36, 95, 'rgba(0,229,255,0.34)'],
      [w * 0.74, h * 0.40, 105, 'rgba(255,59,107,0.34)'],
      [w * 0.48, h * 0.56, 85, 'rgba(255,158,44,0.28)']
    ];
    for (const [sx, sy, sr, col] of spots) {
      const grad = ctx2d.createRadialGradient(sx, sy, 6, sx, sy, sr);
      grad.addColorStop(0, col);
      grad.addColorStop(1, 'rgba(17,22,34,0)');
      ctx2d.fillStyle = grad;
      ctx2d.beginPath(); ctx2d.arc(sx, sy, sr, 0, Math.PI * 2); ctx2d.fill();
    }

    ctx2d.fillStyle = '#FF3B6B';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.08, h * 0.68);
    ctx2d.lineTo(w * 0.32, h * 0.18);
    ctx2d.lineTo(w * 0.39, h * 0.23);
    ctx2d.lineTo(w * 0.15, h * 0.72);
    ctx2d.closePath();
    ctx2d.fill();

    ctx2d.fillStyle = '#00E5FF';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.64, h * 0.16);
    ctx2d.lineTo(w * 0.90, h * 0.30);
    ctx2d.lineTo(w * 0.85, h * 0.42);
    ctx2d.lineTo(w * 0.60, h * 0.26);
    ctx2d.closePath();
    ctx2d.fill();

    const drips = [
      [w * 0.24, h * 0.60, 34, '#00E5FF'],
      [w * 0.38, h * 0.62, 42, '#FF9E2C'],
      [w * 0.61, h * 0.58, 38, '#FF3B6B'],
      [w * 0.78, h * 0.54, 46, '#56A846']
    ];
    for (const [dx, dy, dh, col] of drips) {
      ctx2d.fillStyle = col;
      ctx2d.fillRect(dx - 3, dy, 6, dh);
      ctx2d.beginPath(); ctx2d.arc(dx, dy + dh, 4, 0, Math.PI * 2); ctx2d.fill();
    }

    ctx2d.font = '900 76px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.lineJoin = 'round';
    ctx2d.lineWidth = 14;
    ctx2d.strokeStyle = '#0B0E17';
    ctx2d.strokeText('SPRAY X', w * 0.50, h * 0.46, w * 0.78);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.fillText('SPRAY X', w * 0.50, h * 0.46, w * 0.78);
    ctx2d.lineWidth = 4;
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.strokeText('SPRAY X', w * 0.495, h * 0.455, w * 0.78);

    ctx2d.fillStyle = 'rgba(14,18,28,0.88)';
    ctx2d.fillRect(14, h - 42, w - 28, 30);
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 2;
    ctx2d.strokeRect(14, h - 42, w - 28, 30);

    const swatches = ['#00E5FF', '#FF3B6B', '#FF9E2C', '#56A846', '#FFF6E5', '#A855F7'];
    for (const [si, scol] of swatches.entries()) {
      ctx2d.fillStyle = scol;
      ctx2d.beginPath();
      ctx2d.arc(42 + si * 28, h - 27, 8, 0, Math.PI * 2);
      ctx2d.fill();
    }
    ctx2d.font = 'bold 14px monospace';
    ctx2d.textAlign = 'right';
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.fillText('LIVE LED CANVAS // 4K', w - 28, h - 27, w * 0.40);

    ctx2d.fillStyle = 'rgba(255,255,255,0.06)';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.10, 0); ctx2d.lineTo(w * 0.24, 0);
    ctx2d.lineTo(w * 0.04, h); ctx2d.lineTo(0, h);
    ctx2d.closePath();
    ctx2d.fill();
  }, {
    width: 512,
    height: 256,
    transparent: false,
    roughness: 0.16,
    metalness: 0.08,
    emissive: '#FFFFFF',
    emissiveIntensity: nightMode ? 0.75 : 0.16,
    dayEmissive: '#FFFFFF',
    dayEmissiveIntensity: 0.16,
    nightEmissive: '#FFFFFF',
    nightEmissiveIntensity: 0.75
  });

  const matSpecPlate = makeCanvasDecal('mat_wall_spec_plate', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252B34';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.fillRect(16, 16, w - 32, 24);
    ctx2d.font = 'bold 15px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillStyle = '#181C22';
    ctx2d.fillText('HV LED ARRAY // SERVICE', w * 0.5, 28, w - 44);
    ctx2d.fillStyle = '#E8E3D9';
    ctx2d.font = 'bold 16px monospace';
    ctx2d.fillText('UNIT: DGW-01 // 240V', w * 0.5, h * 0.58, w - 40);
    ctx2d.fillStyle = '#9AA6B5';
    ctx2d.font = '12px monospace';
    ctx2d.fillText('IR OPTICAL TRACKING', w * 0.5, h * 0.78, w - 40);
  }, {
    width: 256,
    height: 128,
    transparent: false,
    roughness: 0.34,
    metalness: 0.32
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cyber_slate;
    const nHex = rHex(applied.accentColor, p.accent);
    if (matByName.mat_wall_frame) matByName.mat_wall_frame.color.set(p.frame);
    if (matByName.mat_wall_plinth) matByName.mat_wall_plinth.color.set(p.plinth);
    if (matByName.mat_wall_metal) matByName.mat_wall_metal.color.set(p.metal);
    if (matByName.mat_wall_dark) matByName.mat_wall_dark.color.set(p.dark);
    if (matByName.mat_wall_accent) matByName.mat_wall_accent.color.set(p.secondary);
    if (matByName.mat_wall_neon) {
      matByName.mat_wall_neon.color.set(nHex);
      setDayEmissive(matByName.mat_wall_neon, nHex, 0.24);
      setNightEmissive(matByName.mat_wall_neon, nHex, 1.45);
    }
    if (matByName.mat_graffiti_screen) {
      setDayEmissive(matByName.mat_graffiti_screen, '#FFFFFF', 0.16);
      setNightEmissive(matByName.mat_graffiti_screen, '#FFFFFF', 0.75);
    }
  });

  // 1. Base Plinth & Leveling Feet
  const plinthGeo = makeRecessedPanel(L.plinthW, L.plinthH, L.plinthD, L.plinthBorder, L.drawerRecess, 0.016 * S, { face: '+z' });
  const plinthMesh = markNamedPart(makeMesh('plinth_base', plinthGeo, matPlinth));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, L.footH, 0.18 * S, 0.014 * S, 1, smooth));
  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, L.plinthH * 0.86, 0.08 * S, 0.014 * S, 1, smooth));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matDark);
      foot.position.set(sx * (L.plinthW * 0.5 - 0.12 * S), L.footH * 0.5, sz * (L.plinthD * 0.5 - 0.11 * S));
      animGroup.add(foot);

      const bumper = makeMesh(`plinth_bumper_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bumperGeo, matDark);
      bumper.position.set(sx * (L.plinthW * 0.5 - 0.016 * S), L.footH + L.plinthH * 0.5, sz * (L.plinthD * 0.5 - 0.016 * S));
      animGroup.add(bumper);
    }
  }
  footGeo.dispose();
  bumperGeo.dispose();

  const plinthDeckGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW - 0.04 * S, 0.032 * S, L.plinthD - 0.04 * S, 0.008 * S, 1, smooth));
  const plinthDeck = makeMesh('plinth_top_deck', plinthDeckGeo, matMetal);
  plinthDeck.position.set(0, L.plinthTopY + 0.010 * S, 0);
  animGroup.add(plinthDeck);
  plinthDeckGeo.dispose();

  // 2. Main Recessed Display Monolith & LED Graffiti Canvas
  const wallGeo = makeRecessedPanel(L.wallW, L.wallH, L.wallD, L.bezelW, L.screenRecess, 0.018 * S, { face: '+z' });
  const wallHousing = markNamedPart(makeMesh('wall_display_housing', wallGeo, matFrame));
  wallHousing.position.set(0, L.wallCenterY, 0);
  animGroup.add(wallHousing);
  wallGeo.dispose();

  const backingThick = 0.018 * S;
  const backingGeo = makeRoundedBox(L.screenW, L.screenH, backingThick, 0.004 * S, 1, 2.4);
  const screenBacking = markNamedPart(makeMesh('screen_canvas_backing', backingGeo, matDark, false));
  screenBacking.position.set(0, L.wallCenterY, L.wallD * 0.5 - L.screenRecess + backingThick * 0.5 + 0.004 * S);
  animGroup.add(screenBacking);
  backingGeo.dispose();

  mountSurfaceDecal('graffiti_canvas_decal', screenBacking, matGraffitiScreen, [L.screenW * 0.985, L.screenH * 0.985], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Side Stanchion Pillars, Ventilation Louvers, Neon Strips & Rivets
  const pillarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pillarW, L.wallH + 0.08 * S, L.pillarD, 0.020 * S, 2, smooth));
  const neonBarGeo = makeRoundedBox(0.018 * S, L.screenH * 0.88, 0.016 * S, 0.005 * S, 1, 2.2);
  const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.018 * S, 6);
  boltGeo.rotateX(Math.PI / 2);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const px = sx * (L.wallW * 0.5 + L.pillarW * 0.36);

    const pillar = markNamedPart(makeMesh(`stanchion_pillar_${tag}`, pillarGeo, matFrame));
    pillar.position.set(px, L.wallCenterY + 0.02 * S, 0);
    animGroup.add(pillar);

    const louverGeo = makeRecessedPanel(0.042 * S, L.wallH * 0.42, L.pillarD * 0.62, 0.028 * S, 0.018 * S, 0.006 * S, { upAxis: sx > 0 ? '+x' : '-x' });
    const louver = makeMesh(`stanchion_vent_${tag}`, louverGeo, matDark);
    louver.position.set(px + sx * (L.pillarW * 0.5 - 0.010 * S), L.wallCenterY + 0.14 * S, 0);
    animGroup.add(louver);
    louverGeo.dispose();

    const neonBar = makeMesh(`bezel_neon_strip_${tag}`, neonBarGeo, matNeon, false);
    neonBar.position.set(sx * (L.wallW * 0.5 - L.bezelW * 0.48), L.wallCenterY, L.wallD * 0.5 + 0.004 * S);
    animGroup.add(neonBar);

    for (const [bi, by] of [[1, L.wallCenterY + L.wallH * 0.42], [2, L.wallCenterY - L.wallH * 0.42]]) {
      const bolt = makeMesh(`pillar_bolt_${tag}_${bi}`, boltGeo, matMetal);
      bolt.position.set(px, by, L.pillarD * 0.5 + 0.005 * S);
      animGroup.add(bolt);
    }

    makeStrutBetween(
      `rear_stabilizer_brace_${tag}`,
      [px, L.wallCenterY - L.wallH * 0.12, -L.wallD * 0.46],
      [sx * (L.plinthW * 0.44), L.plinthTopY - 0.01 * S, -L.plinthD * 0.42],
      [0.024 * S, 0.028 * S],
      matMetal,
      { embed: 0.024 * S, radialSeg: 8, parent: animGroup }
    );
  }
  pillarGeo.dispose();
  neonBarGeo.dispose();
  boltGeo.dispose();

  // Top Crown Cap & Status Indicator Bar
  const crownGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wallW + L.pillarW * 1.4, 0.095 * S, L.pillarD + 0.04 * S, 0.018 * S, 2, smooth));
  const crownCap = markNamedPart(makeMesh('wall_crown_cap', crownGeo, matMetal));
  crownCap.position.set(0, L.wallTopY + 0.042 * S, 0);
  animGroup.add(crownCap);
  crownGeo.dispose();

  const topLedGeo = makeRoundedBox(L.wallW * 0.46, 0.020 * S, 0.018 * S, 0.006 * S, 1, 2.2);
  const topLed = makeMesh('crown_status_bar', topLedGeo, matNeon, false);
  topLed.position.set(0, L.wallTopY + 0.042 * S, (L.pillarD + 0.04 * S) * 0.5 + 0.004 * S);
  animGroup.add(topLed);
  topLedGeo.dispose();

  // 3. Conditional Overhead Sensor Canopy & Stereo Boombox Rig (Structure Knob)
  if (L.hasOverheadRig) {
    const canopyW = L.wallW + 0.18 * S;
    const canopyPts = [
      [0, 0],
      [0.44 * S, -0.055 * S],
      [0.42 * S, -0.105 * S],
      [0, -0.065 * S]
    ];
    const canopyGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(canopyPts, canopyW, 0.012 * S, {
      axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2
    }));
    const canopyMesh = markNamedPart(makeMesh('overhead_canopy_visor', canopyGeo, matFrame));
    canopyMesh.position.set(0, L.wallTopY + 0.135 * S, L.wallD * 0.35);
    animGroup.add(canopyMesh);
    canopyGeo.dispose();

    const sensorBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.072 * S, 0.105 * S, 0.016 * S, 2, smooth));
    const sensorBar = markNamedPart(makeMesh('ir_tracker_camera_bar', sensorBarGeo, matDark));
    sensorBar.position.set(0, L.wallTopY + 0.052 * S, L.wallD * 0.5 + 0.24 * S);
    animGroup.add(sensorBar);
    sensorBarGeo.dispose();

    const lensRimGeo = new THREE.CylinderGeometry(L.rLens, L.rLens, 0.024 * S, 12);
    lensRimGeo.rotateX(Math.PI / 2);
    const lensGlassGeo = new THREE.SphereGeometry(L.rLens * 0.78, 10, 8);
    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const rim = makeMesh(`tracker_lens_rim_${tag}`, lensRimGeo, matMetal);
      rim.position.set(sx * 0.13 * S, L.wallTopY + 0.052 * S, L.wallD * 0.5 + 0.29 * S);
      animGroup.add(rim);

      const glass = makeMesh(`tracker_lens_glass_${tag}`, lensGlassGeo, matGlass, false);
      glass.position.set(sx * 0.13 * S, L.wallTopY + 0.052 * S, L.wallD * 0.5 + 0.296 * S);
      animGroup.add(glass);

      makeStrutBetween(
        `canopy_support_strut_${tag}`,
        [sx * (L.wallW * 0.36), L.wallTopY + 0.04 * S, L.wallD * 0.38],
        [sx * (L.wallW * 0.36), L.wallTopY + 0.08 * S, L.wallD * 0.5 + 0.26 * S],
        [0.018 * S, 0.016 * S],
        matMetal,
        { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
      );
    }
    lensRimGeo.dispose();
    lensGlassGeo.dispose();

    const spkBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.26 * S, 0.24 * S, 0.024 * S, 2, smooth));
    const wooferRingGeo = new THREE.TorusGeometry(L.rSpeaker, 0.014 * S, 8, 16);
    const wooferConeGeo = makeLatheProfile([[0, -0.02 * S], [L.rSpeaker * 0.85, 0.012 * S], [L.rSpeaker * 0.88, 0.018 * S], [0, 0.018 * S]], 14);
    wooferConeGeo.rotateX(Math.PI / 2);

    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const spkX = sx * (L.wallW * 0.5 + L.pillarW * 0.32);
      const spkY = L.wallTopY + 0.21 * S;

      const spkBox = markNamedPart(makeMesh(`speaker_pod_${tag}`, spkBoxGeo, matDark));
      spkBox.position.set(spkX, spkY, 0.02 * S);
      animGroup.add(spkBox);

      const ring = makeMesh(`speaker_ring_${tag}`, wooferRingGeo, matMetal);
      ring.position.set(spkX, spkY, 0.142 * S);
      animGroup.add(ring);

      const cone = makeMesh(`speaker_cone_${tag}`, wooferConeGeo, matAccent);
      cone.position.set(spkX, spkY, 0.132 * S);
      animGroup.add(cone);

      makeStrutBetween(
        `speaker_pedestal_${tag}`,
        [spkX, L.wallTopY + 0.06 * S, 0.02 * S],
        [spkX, spkY - 0.11 * S, 0.02 * S],
        [0.028 * S, 0.024 * S],
        matMetal,
        { embed: 0.025 * S, radialSeg: 8, parent: animGroup }
      );
    }
    spkBoxGeo.dispose();
    wooferRingGeo.dispose();
    wooferConeGeo.dispose();
  } else {
    const lugGeo = new THREE.TorusGeometry(0.036 * S, 0.010 * S, 8, 12);
    for (const sx of [-1, 1]) {
      const lug = makeMesh(`crown_lift_lug_${sx > 0 ? 'l' : 'r'}`, lugGeo, matMetal);
      lug.position.set(sx * (L.wallW * 0.38), L.wallTopY + 0.105 * S, 0);
      animGroup.add(lug);
    }
    lugGeo.dispose();
  }

  // 4. Sliding Spray-Tool Drawer (Prismatic Slide Joint) & Digital IR Spray Cans
  const drawerPivot = markNamedPart(mountPivotAtLocal(
    'drawer_tool_pivot',
    animGroup,
    [0, L.footH + L.plinthH * 0.5, L.plinthD * 0.5 - L.drawerRecess * 0.5],
    {
      role: 'drawer_slide',
      kind: 'prismatic_slide',
      axes: ['z'],
      limitsMeters: { z: [0, L.drawerMaxSlide] },
      defaultOpenRatio: openAmount
    }
  ));
  const drawerOffset = makeOffsetGroup(drawerPivot, 'drawer_open_offset', {
    rot: [0, 0, 0],
    pos: [0, 0, openAmount * L.drawerMaxSlide]
  });

  const trayGeo = makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.024 * S, L.drawerH * 0.68, 0.008 * S, { upAxis: '+y' });
  const trayMesh = markNamedPart(makeMesh('spray_tool_drawer_tray', trayGeo, matFrame));
  drawerOffset.add(trayMesh);
  trayGeo.dispose();

  const fasciaGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.036 * S, L.drawerH + 0.024 * S, 0.028 * S, 0.008 * S, 1, smooth));
  const fasciaMesh = makeMesh('drawer_front_fascia', fasciaGeo, matMetal);
  fasciaMesh.position.set(0, 0, L.drawerD * 0.5 + 0.010 * S);
  drawerOffset.add(fasciaMesh);
  fasciaGeo.dispose();

  const handleBarGeo = makeRoundedBox(0.28 * S, 0.020 * S, 0.020 * S, 0.006 * S, 1, 2.2);
  const handleBar = makeMesh('drawer_pull_bar', handleBarGeo, matDark);
  handleBar.position.set(0, 0, L.drawerD * 0.5 + 0.052 * S);
  drawerOffset.add(handleBar);
  handleBarGeo.dispose();

  for (const sx of [-1, 1]) {
    makeStrutBetween(
      `drawer_pull_post_${sx > 0 ? 'l' : 'r'}`,
      [sx * 0.11 * S, 0, L.drawerD * 0.5 + 0.018 * S],
      [sx * 0.11 * S, 0, L.drawerD * 0.5 + 0.052 * S],
      [0.010 * S, 0.010 * S],
      matMetal,
      { embed: 0.008 * S, radialSeg: 8, parent: drawerOffset }
    );
  }

  const canProfile = [
    [0, -0.075 * S], [L.rCan, -0.075 * S], [L.rCan, 0.038 * S],
    [L.rCan * 0.72, 0.056 * S], [L.rCan * 0.42, 0.056 * S],
    [L.rCan * 0.42, 0.078 * S], [0, 0.078 * S]
  ];
  const canGeo = makeLatheProfile(canProfile, 12);
  canGeo.rotateX(Math.PI / 2);
  const canNozzleGeo = new THREE.CylinderGeometry(L.rCan * 0.24, L.rCan * 0.28, 0.018 * S, 8);
  canNozzleGeo.rotateX(Math.PI / 2);

  const canFloorY = -L.drawerH * 0.5 + L.drawerH * 0.32 + L.rCan;
  const canMats = [matAccent, matMetal, matNeon];
  for (const [ci, cx] of [[-0.24 * S], [0], [0.24 * S]].map((arr, idx) => [idx + 1, arr[0]])) {
    const canMesh = makeMesh(`ir_spray_can_${ci}`, canGeo, canMats[(ci - 1) % canMats.length]);
    canMesh.position.set(cx, canFloorY, 0);
    drawerOffset.add(canMesh);

    const nozzle = makeMesh(`ir_spray_nozzle_${ci}`, canNozzleGeo, matNeon, false);
    nozzle.position.set(cx, canFloorY, 0.084 * S);
    drawerOffset.add(nozzle);
  }
  canGeo.dispose();
  canNozzleGeo.dispose();

  // 5. Side Interactive Canvas-Clear Lever (Revolute Hinge Joint)
  const leverBoxX = -(L.wallW * 0.5 + L.pillarW * 0.86);
  const leverBoxY = L.plinthTopY + 0.56 * S;
  const leverBoxGeo = makeRecessedPanel(0.085 * S, 0.24 * S, 0.14 * S, 0.024 * S, 0.032 * S, 0.010 * S, { upAxis: '-x' });
  const leverHousing = markNamedPart(makeMesh('reset_lever_housing', leverBoxGeo, matDark));
  leverHousing.position.set(leverBoxX, leverBoxY, 0.02 * S);
  animGroup.add(leverHousing);
  leverBoxGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [leverBoxX - 0.028 * S, leverBoxY, 0.02 * S], {
    role: 'control_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-40, 40] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_pull_offset', { rot: [openAmount * 0.55, 0, 0] });

  makeStrutBetween(
    'reset_lever_arm',
    [0.015 * S, 0, 0],
    [-0.075 * S, 0.095 * S, 0.055 * S],
    [0.012 * S, 0.010 * S],
    matMetal,
    { embed: 0.012 * S, radialSeg: 8, parent: leverOffset }
  );
  const knobGeo = new THREE.SphereGeometry(L.rKnob, 12, 10);
  const leverKnob = markNamedPart(makeMesh('reset_lever_knob', knobGeo, matAccent));
  leverKnob.position.set(-0.075 * S, 0.095 * S, 0.055 * S);
  leverOffset.add(leverKnob);
  knobGeo.dispose();

  // 6. Back-3/4 Service Panel, Heatsink Fins, Spec Plate & Asymmetric Power Conduit
  const rearBayW = L.wallW * 0.56;
  const rearBayH = L.wallH * 0.62;
  const rearBayD = 0.075 * S;
  const rearBayGeo = makeRecessedPanel(rearBayW, rearBayH, rearBayD, 0.055 * S, 0.026 * S, 0.012 * S, { face: '-z' });
  const rearBay = markNamedPart(makeMesh('rear_service_bay', rearBayGeo, matDark));
  rearBay.position.set(0, L.wallCenterY + 0.04 * S, -L.wallD * 0.5 - 0.032 * S);
  animGroup.add(rearBay);
  rearBayGeo.dispose();

  const finGeo = makeRoundedBox(0.016 * S, rearBayH * 0.66, 0.028 * S, 0.004 * S, 1, 2.2);
  for (const [fi, fx] of [-0.26, -0.17, -0.08, 0.08, 0.17, 0.26].entries()) {
    const fin = makeMesh(`rear_heatsink_fin_${fi + 1}`, finGeo, matMetal);
    fin.position.set(fx * rearBayW, L.wallCenterY + 0.04 * S, -L.wallD * 0.5 - 0.056 * S);
    animGroup.add(fin);
  }
  finGeo.dispose();

  const plateHostGeo = makeRoundedBox(0.38 * S, 0.19 * S, 0.018 * S, 0.005 * S, 1, 2.2);
  const plateHost = makeMesh('rear_spec_plate_host', plateHostGeo, matMetal);
  plateHost.position.set(0, L.wallCenterY - L.wallH * 0.36, -L.wallD * 0.5 - 0.012 * S);
  animGroup.add(plateHost);
  plateHostGeo.dispose();

  mountSurfaceDecal('rear_spec_plate_decal', plateHost, matSpecPlate, [0.35 * S, 0.165 * S], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Asymmetric Front-Left / Side Power Conduit Cable
  const juncX = L.wallW * 0.5 + L.pillarW * 0.42;
  const juncBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.22 * S, 0.16 * S, 0.016 * S, 1, smooth));
  const juncBox = makeMesh('power_junction_box', juncBoxGeo, matDark);
  juncBox.position.set(juncX, L.plinthTopY + 0.24 * S, -0.08 * S);
  animGroup.add(juncBox);
  juncBoxGeo.dispose();

  const cablePts = [
    [juncX, L.plinthTopY + 0.16 * S, -0.08 * S],
    [juncX + 0.08 * S, L.plinthTopY + 0.06 * S, -0.14 * S],
    [juncX + 0.04 * S, L.footH + 0.16 * S, -0.22 * S],
    [L.plinthW * 0.46, L.footH + 0.12 * S, -0.18 * S]
  ];
  const cableGeo = makeTaperedTube(cablePts, L.rCable, 14, 8, { profile: 'round' });
  const cableMesh = makeMesh('armored_power_conduit', cableGeo, matDark);
  animGroup.add(cableMesh);
  cableGeo.dispose();

  // 7. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', drawerOffset, [0, canFloorY + 0.02 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'tool']
  });
  addSocket('slot_1', animGroup, [L.plinthW * 0.36, L.plinthTopY + 0.026 * S, L.plinthD * 0.34], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('top_stack', animGroup, [0, L.wallTopY + (L.hasOverheadRig ? 0.145 * S : 0.090 * S), 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider([plinthMesh, wallHousing, crownCap], {
    name: 'col_graffiti_wall_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(trayMesh, {
    name: 'col_spray_tool_drawer',
    type: 'box',
    parentNode: drawerOffset,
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