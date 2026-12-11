// Asset: led_sports_scoreboard | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Description: Stylized LED Sports Scoreboard featuring giant display screens, real-time lightup emissive scores, heavy-duty industrial support columns, and modular sponsor panels.
// License: MIT | Archetype: interactive_prop | rigClass: static_diorama | alignMode: bottom-only

export const meta = {
  id: 'led_sports_scoreboard',
  name: 'LED Sports Scoreboard',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.2,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'emissive_screen', 'customizable_colorway'],
  sceneTags: ['sports', 'stadium', 'scoreboard', 'led_display', 'prop', 'signage'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center mounting for sirens, cameras, or promotional banners',
    floor_base: 'Base socket for anchor ground rivets or cables'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'stadium_blue',
      options: ['stadium_blue', 'hazard_yellow', 'industrial_gray']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boardWidth: {
      type: 'number',
      group: 'proportion',
      default: 2.4,
      min: 1.8,
      max: 3.2,
      step: 0.1
    },
    showSponsors: {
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
      min: 0.8,
      max: 1.5,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Standard Stadium Blue',
      values: { colorway: 'stadium_blue', accentColor: '', boardWidth: 2.4, showSponsors: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Arena Board',
      values: { colorway: 'industrial_gray', accentColor: '', boardWidth: 1.8, showSponsors: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Championship Board',
      values: { colorway: 'stadium_blue', accentColor: '#FF9E2C', boardWidth: 3.2, showSponsors: true, nightMode: true, scale: 1.3 }
    },
    night_or_state: {
      label: 'Night Active Board',
      values: { colorway: 'hazard_yellow', accentColor: '#00E5FF', boardWidth: 2.6, showSponsors: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Hazard Strongboard',
      values: { colorway: 'hazard_yellow', accentColor: '#FF3B6B', boardWidth: 3.0, showSponsors: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'stadium_floodlight_pole',
    'stadium_bench_row',
    'metal_barrier_fence',
    'industrial_power_generator'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    makeOffsetGroup,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['stadium_blue', 'hazard_yellow', 'industrial_gray'], 'stadium_blue');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boardWidth = clamp(options.boardWidth, 1.8, 3.2, 2.4);
  const showSponsors = options.showSponsors !== undefined ? Boolean(options.showSponsors) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.8, 1.5, 1.0);

  setAppliedOptions({
    colorway, accentColor, boardWidth, showSponsors, nightMode, scale: scaleVal
  });

  const PALETTES = {
    stadium_blue:    { primary: '#1B365D', trim: '#E0E6ED', accent: '#FF3B6B', led_glow: '#00E5FF', text_base: '#FFF6E5' },
    hazard_yellow:   { primary: '#1A1C1E', trim: '#F2B83B', accent: '#D4A24C', led_glow: '#FF9E2C', text_base: '#111111' },
    industrial_gray: { primary: '#4A505A', trim: '#94A3B8', accent: '#EEF5FB', led_glow: '#FF3B6B', text_base: '#EEF5FB' }
  };
  const pal = PALETTES[colorway] || PALETTES.stadium_blue;
  const glowHex = resolveHex(accentColor, pal.led_glow);

  const S = scaleVal;
  const frameW = boardWidth * S;
  const frameH = 1.35 * S;
  const frameD = 0.18 * S;
  const poleH = 1.65 * S;
  const totalH = poleH + frameH;
  const baseDepth = 0.42 * S;
  const L = strictLayout({ S, frameW, frameH, frameD, poleH, totalH, baseDepth });

  // PBR Roughness & Metalness setup
  const matPrimary = makeMat('mat_board_primary', 'primary_surface', { color: pal.primary, roughness: 0.35, metalness: 0.12 });
  const matTrim = makeMat('mat_board_trim', 'secondary_trim', { color: pal.trim, roughness: 0.28, metalness: 0.42 });
  const matSteel = makeMat('mat_board_steel', 'metal_hardware', { color: '#7A828E', roughness: 0.32, metalness: 0.58, hdrMetalness: 0.88 });
  const matDarkScreen = makeMat('mat_board_screen', 'primary_surface', { color: '#0F1115', roughness: 0.15, metalness: 0.08 });
  
  const matGlow = makeMat('mat_board_glow', 'emissive_core', {
    color: glowHex, roughness: 0.10, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.42,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.42,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.stadium_blue;
    const gHex = rHex(applied.accentColor, p.led_glow);
    if (matByName.mat_board_primary) matByName.mat_board_primary.color.set(p.primary);
    if (matByName.mat_board_trim) matByName.mat_board_trim.color.set(p.trim);
    if (matByName.mat_board_glow) {
      matByName.mat_board_glow.color.set(gHex);
      setDayEmissive(matByName.mat_board_glow, gHex, 0.42);
      setNightEmissive(matByName.mat_board_glow, gHex, 1.65);
    }
  });

  // Base Support - Ground plates and dual vertical columns
  const basePlinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.frameW * 0.92, 0.06 * S, L.baseDepth, 0.016 * S, 1, 2.5));
  const basePlinth = makeMesh('board_plinth', basePlinthGeo, matSteel);
  basePlinth.position.set(0, 0.03 * S, 0);
  animGroup.add(basePlinth);
  basePlinthGeo.dispose();

  const columnGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.12 * S, L.poleH, 0.12 * S, 0.015 * S, 1, 2.5));
  const spacingX = L.frameW * 0.45;
  for (const sx of [-1, 1]) {
    const col = makeMesh(`board_column_${sx > 0 ? 'l' : 'r'}`, columnGeo, matSteel);
    col.position.set(sx * spacingX, L.poleH * 0.5 + 0.06 * S, 0);
    animGroup.add(col);

    // Cross-member reinforcement struts
    const strutGeo = new THREE.CylinderGeometry(0.024 * S, 0.024 * S, L.poleH * 0.45, 8);
    const strut = makeMesh(`board_diagonal_strut_${sx > 0 ? 'l' : 'r'}`, strutGeo, matSteel);
    strut.rotation.z = sx * 0.45;
    strut.position.set(sx * (spacingX - 0.28 * S), L.poleH * 0.35 + 0.06 * S, -0.04 * S);
    animGroup.add(strut);
  }
  columnGeo.dispose();

  // Main Display Frame
  const mainFrameGeo = makeRecessedPanel(L.frameW, L.frameH, L.frameD, 0.06 * S, L.frameD * 0.62, 0.02 * S, { upAxis: '+y' });
  const mainFrame = markNamedPart(makeMesh('board_main_frame', mainFrameGeo, matPrimary));
  mainFrame.position.set(0, L.poleH + L.frameH * 0.5, 0);
  animGroup.add(mainFrame);
  mainFrameGeo.dispose();

  // Frame Trim/Bezel accents
  const bezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.frameW + 0.02 * S, 0.05 * S, L.frameD + 0.01 * S, 0.01 * S, 1, 2.5));
  const bezelTop = makeMesh('board_bezel_top', bezelGeo, matTrim);
  bezelTop.position.set(0, L.totalH - 0.025 * S, 0);
  animGroup.add(bezelTop);
  bezelGeo.dispose();

  // Recessed active LED screens
  const screenLeftGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.frameW * 0.56, L.frameH * 0.76, 0.02 * S, 0.01 * S, 1, 2.2));
  const screenLeft = makeMesh('board_screen_left', screenLeftGeo, matDarkScreen);
  screenLeft.position.set(-L.frameW * 0.16, L.poleH + L.frameH * 0.5, L.frameD * 0.22);
  animGroup.add(screenLeft);
  screenLeftGeo.dispose();

  const screenRightGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.frameW * 0.24, L.frameH * 0.76, 0.02 * S, 0.01 * S, 1, 2.2));
  const screenRight = makeMesh('board_screen_right', screenRightGeo, matDarkScreen);
  screenRight.position.set(L.frameW * 0.30, L.poleH + L.frameH * 0.5, L.frameD * 0.22);
  animGroup.add(screenRight);
  screenRightGeo.dispose();

  // Opaque scoreboard display graphics (Decals on front screens)
  const scoreDecalLeft = makeCanvasDecal('mat_score_decal_left', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0F1115';
    ctx2d.fillRect(0, 0, w, h);
    
    // Draw scoreboard headers & structures
    ctx2d.fillStyle = pal.text_base;
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.fillText('HOME', 32, 54, 120);
    ctx2d.fillText('AWAY', w - 140, 54, 120);

    // Grid details
    ctx2d.strokeStyle = '#2F3540';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.moveTo(20, 72);
    ctx2d.lineTo(w - 20, 72);
    ctx2d.stroke();

    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.fillStyle = '#7A828E';
    ctx2d.fillText('PERIOD', w * 0.5 - 32, 38, 80);
  }, { width: 512, height: 256, roughness: 0.2, metalness: 0.1, transparent: false });

  mountSurfaceDecal('home_away_billboard', screenLeft, scoreDecalLeft, [L.frameW * 0.54, L.frameH * 0.72], {
    face: '+z',
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  const statsDecalRight = makeCanvasDecal('mat_stats_decal_right', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0F1115';
    ctx2d.fillRect(0, 0, w, h);

    // Right-panel telemetries
    ctx2d.fillStyle = pal.text_base;
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText('TIME', 24, 48, 80);
    ctx2d.fillText('SHOTS', 24, 130, 80);
    ctx2d.fillText('FOULS', 24, 210, 80);
  }, { width: 256, height: 256, roughness: 0.2, metalness: 0.1, transparent: false });

  mountSurfaceDecal('stats_billboard', screenRight, statsDecalRight, [L.frameW * 0.22, L.frameH * 0.72], {
    face: '+z',
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  // Emissive glowing 3D LED Digits / Status indicators (Tertiary geometries proudly protruding)
  const scoreNumGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.04 * S, 0.06 * S], [0.04 * S, 0.06 * S], [0.04 * S, -0.06 * S], [-0.04 * S, -0.06 * S]],
    0.016 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }
  ));

  // Home Score (9) and Away Score (7) glowing digital elements
  const scoreHome = makeMesh('led_home_digit', scoreNumGeo, matGlow, false);
  scoreHome.position.set(-L.frameW * 0.22, L.poleH + L.frameH * 0.38, L.frameD * 0.23);
  animGroup.add(scoreHome);

  const scoreAway = makeMesh('led_away_digit', scoreNumGeo, matGlow, false);
  scoreAway.position.set(-L.frameW * 0.10, L.poleH + L.frameH * 0.38, L.frameD * 0.23);
  animGroup.add(scoreAway);

  // Big center clock/time digit
  const clockDigit = makeMesh('led_clock_digit', scoreNumGeo, matGlow, false);
  clockDigit.position.set(L.frameW * 0.30, L.poleH + L.frameH * 0.38, L.frameD * 0.23);
  animGroup.add(clockDigit);
  scoreNumGeo.dispose();

  // Modular bottom sponsor banner panels
  if (showSponsors) {
    const bannerW = L.frameW * 0.28;
    const bannerH = 0.24 * S;
    const bannerGeo = bakeConvexEdgeHighlight(makeRoundedBox(bannerW, bannerH, 0.04 * S, 0.008 * S, 1, 2.0));
    
    const matSponsorDecal = makeCanvasDecal('mat_sponsor_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#D9A74A';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#FFFFFF';
      ctx2d.lineWidth = 4;
      ctx2d.strokeRect(6, 6, w - 12, h - 12);
      ctx2d.fillStyle = '#111111';
      ctx2d.font = 'bold 22px sans-serif';
      ctx2d.fillText('SPONSOR', w * 0.5 - 54, h * 0.5 + 8, w * 0.8);
    }, { width: 256, height: 128, roughness: 0.3, metalness: 0.1 });

    for (let i = 0; i < 3; i++) {
      const bx = (i - 1) * (bannerW + 0.08 * S);
      const sponsorPanel = makeMesh(`board_sponsor_${i}`, bannerGeo, matTrim);
      sponsorPanel.position.set(bx, L.poleH - 0.12 * S, L.frameD * 0.12);
      animGroup.add(sponsorPanel);

      mountSurfaceDecal(`sponsor_crest_${i}`, sponsorPanel, matSponsorDecal, [bannerW - 0.02 * S, bannerH - 0.02 * S], {
        face: '+z',
        surfaceOffset: 0.004 * S,
        parent: animGroup
      });
    }
    bannerGeo.dispose();
  }

  // Anchor and Utility Sockets
  addSocket('top_stack', animGroup, [0, L.totalH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  
  addSocket('floor_base', animGroup, [0, 0, 0], [0, 0, 0], {
    accepts: ['prop_small']
  });

  // Low-poly analytical physical collider (AABB)
  addAutoCollider(animGroup, {
    name: 'col_board_frame',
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