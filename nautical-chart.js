// Asset: nautical_chart | Pack: fishing_cozy | OpenPoly3D V1.0 Recipe
// Unfurled maritime navigation chart with turned brass scroll rods, chart board, pocket compass, dividers & night lantern.

export const meta = {
  id: 'nautical_chart',
  name: 'Nautical Chart',
  pack: 'fishing_cozy',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.62,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_surface', 'navigation_prop', 'readable_map', 'customizable_colorway'],
  sceneTags: ['nautical', 'chart', 'map', 'maritime', 'navigation', 'fishing', 'cozy', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Center of chart surface for miniature ship tokens, coins, or navigation markers',
    slot_1: 'Right-hand deck margin for spyglass, quill, or extra maritime instruments'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'aged_parchment',
      options: ['aged_parchment', 'admiralty_blue', 'crimson_corsair']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    chartWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.86,
      min: 0.68,
      max: 1.10,
      step: 0.06
    },
    hasNavTools: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasChartStand: {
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
      label: 'Harbor Master Chart',
      values: { colorway: 'aged_parchment', accentColor: '', chartWidth: 0.86, hasNavTools: true, hasChartStand: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Deck Scroll',
      values: { colorway: 'admiralty_blue', accentColor: '', chartWidth: 0.68, hasNavTools: false, hasChartStand: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Admiralty Table Chart',
      values: { colorway: 'crimson_corsair', accentColor: '', chartWidth: 1.10, hasNavTools: true, hasChartStand: true, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Lantern-Lit Night Watch',
      values: { colorway: 'admiralty_blue', accentColor: '#FF9E2C', chartWidth: 0.92, hasNavTools: true, hasChartStand: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Unmounted Field Scroll',
      values: { colorway: 'aged_parchment', accentColor: '#00E5FF', chartWidth: 0.98, hasNavTools: true, hasChartStand: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'brass_spyglass',
    'harbor_ship_lantern',
    'wooden_tackle_box',
    'captains_logbook'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['aged_parchment', 'admiralty_blue', 'crimson_corsair'], 'aged_parchment');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const chartWidth = clamp(options.chartWidth, 0.68, 1.10, 0.86);
  const hasNavTools = options.hasNavTools !== undefined ? Boolean(options.hasNavTools) : true;
  const hasChartStand = options.hasChartStand !== undefined ? Boolean(options.hasChartStand) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, chartWidth, hasNavTools, hasChartStand, nightMode, scale: scaleVal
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
    aged_parchment: {
      wood: '#8F5D34',
      woodDark: '#5D3B20',
      parchment: '#EAD9B7',
      leather: '#5A3820',
      brass: '#D4A24C',
      steel: '#B8C4D0',
      wax: '#B8333A',
      glow: '#FF9E2C',
      seaInk: '#3D5F72',
      landTint: '#CBB282',
      routeInk: '#B8333A',
      borderInk: '#4A3420'
    },
    admiralty_blue: {
      wood: '#6D4B30',
      woodDark: '#3F2D20',
      parchment: '#DCE6EC',
      leather: '#3A322C',
      brass: '#D9AE59',
      steel: '#C4D0DC',
      wax: '#2F6FD6',
      glow: '#00E5FF',
      seaInk: '#1F4B7A',
      landTint: '#A9C2D1',
      routeInk: '#D64545',
      borderInk: '#1E354D'
    },
    crimson_corsair: {
      wood: '#6B3624',
      woodDark: '#3E1F16',
      parchment: '#E5CFA3',
      leather: '#4A251B',
      brass: '#E2B44B',
      steel: '#AEB8C2',
      wax: '#C93B4B',
      glow: '#FF9E2C',
      seaInk: '#524034',
      landTint: '#C29D6B',
      routeInk: '#C93B4B',
      borderInk: '#3D2218'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.aged_parchment;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const mapW = chartWidth * S;
  const mapD = chartWidth * 0.68 * S;
  const boardPadX = 0.085 * S;
  const boardPadZ = 0.075 * S;
  const boardW = mapW + boardPadX * 2;
  const boardD = mapD + boardPadZ * 2;
  const footH = hasChartStand ? 0.032 * S : 0;
  const boardThick = hasChartStand ? 0.034 * S : 0;
  const deckY = footH + boardThick;
  const sheetThick = 0.012 * S;
  const sheetTopY = deckY + sheetThick;
  const rScroll = 0.034 * S;
  const rRod = 0.015 * S;
  const scrollX = mapW * 0.5 - rScroll * 0.35;
  const scrollY = Math.max(rScroll, deckY + rScroll * 0.88);
  const rCompass = 0.068 * S;
  const rLantern = 0.056 * S;
  const rBackup = 0.032 * S;
  const rWeight = 0.026 * S;

  const L = strictLayout({
    S, mapW, mapD, boardPadX, boardPadZ, boardW, boardD,
    footH, boardThick, deckY, sheetThick, sheetTopY,
    rScroll, rRod, scrollX, scrollY,
    rCompass, rLantern, rBackup, rWeight,
    smoothness: roleProfile.smoothness || 2.35
  });

  const matWood = makeMat('mat_chart_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.03,
    microTexture: true, microKind: 'wood', weathering: 'subtle'
  });
  const matWoodDark = makeMat('mat_chart_wood_dark', 'secondary_trim', {
    color: pal.woodDark, roughness: 0.78, metalness: 0.03,
    microTexture: true, microKind: 'wood', weathering: 'subtle'
  });
  const matParchment = makeMat('mat_chart_parchment', 'primary_surface', {
    color: pal.parchment, roughness: 0.86, metalness: 0.01,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matLeather = makeMat('mat_chart_leather', 'cloth_accent', {
    color: pal.leather, roughness: 0.70, metalness: 0.03,
    microTexture: true, microKind: 'leather'
  });
  const matBrass = makeMat('mat_chart_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matSteel = makeMat('mat_chart_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matWax = makeMat('mat_chart_wax', 'cloth_accent', {
    color: pal.wax, roughness: 0.44, metalness: 0.04
  });
  const matGlass = makeMat('mat_chart_glass', 'glass_clear', {
    color: '#D8F1FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.34, depthWrite: false
  });
  const matGlow = makeMat('mat_chart_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matMapDecal = makeCanvasDecal('mat_chart_map_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.parchment;
    ctx2d.fillRect(0, 0, w, h);

    // Subtle vintage paper vignette border
    ctx2d.strokeStyle = pal.borderInk;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.lineWidth = 2;
    ctx2d.strokeRect(22, 22, w - 44, h - 44);

    // Latitude / longitude ticks along border
    ctx2d.fillStyle = pal.borderInk;
    for (let x = 22; x < w - 22; x += 36) {
      ctx2d.fillRect(x, 12, 18, 10);
      ctx2d.fillRect(x, h - 22, 18, 10);
    }
    for (let y = 22; y < h - 22; y += 36) {
      ctx2d.fillRect(12, y, 10, 18);
      ctx2d.fillRect(w - 22, y, 10, 18);
    }

    // Fine sea grid & rhumb lines radiating from compass rose
    const roseX = w * 0.28;
    const roseY = h * 0.62;
    ctx2d.strokeStyle = pal.seaInk;
    ctx2d.globalAlpha = 0.26;
    ctx2d.lineWidth = 1.5;
    for (let i = 0; i < 16; i++) {
      const ang = (i * Math.PI) / 8;
      ctx2d.beginPath();
      ctx2d.moveTo(roseX, roseY);
      ctx2d.lineTo(roseX + Math.cos(ang) * w, roseY + Math.sin(ang) * w);
      ctx2d.stroke();
    }
    for (let gx = 80; gx < w - 40; gx += 76) {
      ctx2d.beginPath();
      ctx2d.moveTo(gx, 24);
      ctx2d.lineTo(gx, h - 24);
      ctx2d.stroke();
    }
    for (let gy = 70; gy < h - 40; gy += 68) {
      ctx2d.beginPath();
      ctx2d.moveTo(24, gy);
      ctx2d.lineTo(w - 24, gy);
      ctx2d.stroke();
    }
    ctx2d.globalAlpha = 1.0;

    // Stylized archipelago islands
    const drawIsland = (pts) => {
      ctx2d.beginPath();
      pts.forEach(([px, py], idx) => (idx === 0 ? ctx2d.moveTo(px, py) : ctx2d.lineTo(px, py)));
      ctx2d.closePath();
      ctx2d.fillStyle = pal.landTint;
      ctx2d.fill();
      ctx2d.strokeStyle = pal.borderInk;
      ctx2d.lineWidth = 3;
      ctx2d.stroke();
    };
    drawIsland([[70, 82], [135, 62], [198, 92], [176, 146], [116, 154], [64, 126]]);
    drawIsland([[312, 84], [386, 68], [438, 112], [412, 168], [344, 162], [296, 124]]);
    drawIsland([[252, 232], [318, 214], [362, 256], [332, 304], [268, 294]]);

    // Dotted voyage route & destination X
    ctx2d.save();
    ctx2d.strokeStyle = pal.routeInk;
    ctx2d.lineWidth = 4;
    ctx2d.setLineDash([10, 8]);
    ctx2d.beginPath();
    ctx2d.moveTo(146, 134);
    ctx2d.bezierCurveTo(212, 178, 260, 146, 332, 132);
    ctx2d.bezierCurveTo(372, 190, 344, 224, 308, 258);
    ctx2d.stroke();
    ctx2d.restore();

    ctx2d.strokeStyle = pal.routeInk;
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.moveTo(296, 246);
    ctx2d.lineTo(320, 270);
    ctx2d.moveTo(320, 246);
    ctx2d.lineTo(296, 270);
    ctx2d.stroke();

    // Ornate 8-point Compass Rose
    ctx2d.save();
    ctx2d.translate(roseX, roseY);
    ctx2d.strokeStyle = pal.borderInk;
    ctx2d.lineWidth = 2.5;
    ctx2d.beginPath();
    ctx2d.arc(0, 0, 42, 0, Math.PI * 2);
    ctx2d.stroke();
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4;
      const len = i % 2 === 0 ? 48 : 30;
      ctx2d.save();
      ctx2d.rotate(a);
      ctx2d.beginPath();
      ctx2d.moveTo(0, -len);
      ctx2d.lineTo(8, 0);
      ctx2d.lineTo(0, 10);
      ctx2d.closePath();
      ctx2d.fillStyle = i === 0 ? pal.routeInk : pal.borderInk;
      ctx2d.fill();
      ctx2d.beginPath();
      ctx2d.moveTo(0, -len);
      ctx2d.lineTo(-8, 0);
      ctx2d.lineTo(0, 10);
      ctx2d.closePath();
      ctx2d.fillStyle = pal.parchment;
      ctx2d.fill();
      ctx2d.stroke();
      ctx2d.restore();
    }
    ctx2d.restore();

    // Title cartouche
    ctx2d.fillStyle = pal.parchment;
    ctx2d.fillRect(w - 190, h - 78, 152, 42);
    ctx2d.strokeStyle = pal.borderInk;
    ctx2d.lineWidth = 2.5;
    ctx2d.strokeRect(w - 190, h - 78, 152, 42);
    ctx2d.fillStyle = pal.borderInk;
    ctx2d.font = 'bold 16px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('MARITIME CHART', w - 114, h - 57, 136);
  }, { width: 512, height: 384, roughness: 0.84, metalness: 0.02 });

  const matCompassDial = makeCanvasDecal('mat_chart_compass_dial', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.46;
    ctx2d.fillStyle = '#F7EED8';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = '#3A2A1A';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad - 4, 0, Math.PI * 2);
    ctx2d.stroke();

    for (let i = 0; i < 16; i++) {
      const a = (i * Math.PI) / 8;
      const r0 = i % 4 === 0 ? rad * 0.72 : rad * 0.82;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0);
      ctx2d.lineTo(cx + Math.cos(a) * (rad - 6), cy + Math.sin(a) * (rad - 6));
      ctx2d.lineWidth = i % 4 === 0 ? 4 : 2;
      ctx2d.stroke();
    }

    ctx2d.fillStyle = '#3A2A1A';
    ctx2d.font = 'bold 26px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('N', cx, cy - rad * 0.56, 36);
    ctx2d.fillText('S', cx, cy + rad * 0.56, 36);
    ctx2d.fillText('E', cx + rad * 0.56, cy, 36);
    ctx2d.fillText('W', cx - rad * 0.56, cy, 36);

    // Red north / dark south needle
    ctx2d.save();
    ctx2d.translate(cx, cy);
    ctx2d.rotate(-0.35);
    ctx2d.beginPath();
    ctx2d.moveTo(0, -rad * 0.54);
    ctx2d.lineTo(12, 0);
    ctx2d.lineTo(-12, 0);
    ctx2d.closePath();
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.fill();
    ctx2d.beginPath();
    ctx2d.moveTo(0, rad * 0.54);
    ctx2d.lineTo(12, 0);
    ctx2d.lineTo(-12, 0);
    ctx2d.closePath();
    ctx2d.fillStyle = '#2F3640';
    ctx2d.fill();
    ctx2d.beginPath();
    ctx2d.arc(0, 0, 10, 0, Math.PI * 2);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.fill();
    ctx2d.restore();
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.42, metalness: 0.08 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.aged_parchment;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_chart_wood) matByName.mat_chart_wood.color.set(p.wood);
    if (matByName.mat_chart_wood_dark) matByName.mat_chart_wood_dark.color.set(p.woodDark);
    if (matByName.mat_chart_parchment) matByName.mat_chart_parchment.color.set(p.parchment);
    if (matByName.mat_chart_leather) matByName.mat_chart_leather.color.set(p.leather);
    if (matByName.mat_chart_brass) matByName.mat_chart_brass.color.set(p.brass);
    if (matByName.mat_chart_steel) matByName.mat_chart_steel.color.set(p.steel);
    if (matByName.mat_chart_wax) matByName.mat_chart_wax.color.set(p.wax);
    if (matByName.mat_chart_glow) {
      matByName.mat_chart_glow.color.set(gHex);
      setDayEmissive(matByName.mat_chart_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_chart_glow, gHex, 1.45);
    }
  });

  // ---- 1. Optional Captain's Wooden Chart Board ----
  if (hasChartStand) {
    const boardGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boardW, L.boardThick, L.boardD, 0.014 * S, 2, L.smoothness));
    const boardMesh = markNamedPart(makeMesh('chart_wood_board', boardGeo, matWood));
    boardMesh.position.set(0, L.footH + L.boardThick * 0.5, 0);
    animGroup.add(boardMesh);
    boardGeo.dispose();

    const battenGeo = makeRoundedBox(0.055 * S, L.footH * 0.85, L.boardD * 0.84, 0.008 * S, 1, 2.6);
    for (const [idx, sx] of [-1, 1].entries()) {
      const batten = makeMesh(`board_batten_${idx === 0 ? 'r' : 'l'}`, battenGeo, matWoodDark);
      batten.position.set(sx * (L.boardW * 0.34), L.footH * 0.52, 0);
      animGroup.add(batten);
    }
    battenGeo.dispose();

    const footGeo = makeRoundedBox(0.072 * S, L.footH + 0.006 * S, 0.072 * S, 0.010 * S, 1, 2.8);
    const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, L.boardThick + 0.010 * S, 0.068 * S, 0.008 * S, 1, 3.0));
    const rivetGeo = new THREE.SphereGeometry(0.008 * S, 8, 6);

    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
        const foot = makeMesh(`board_foot_${tag}`, footGeo, matWoodDark);
        foot.position.set(sx * (L.boardW * 0.5 - 0.058 * S), L.footH * 0.5, sz * (L.boardD * 0.5 - 0.058 * S));
        animGroup.add(foot);

        const corner = makeMesh(`board_corner_${tag}`, cornerGeo, matBrass);
        corner.position.set(sx * (L.boardW * 0.5 - 0.022 * S), L.footH + L.boardThick * 0.5, sz * (L.boardD * 0.5 - 0.022 * S));
        animGroup.add(corner);

        const rivet = makeMesh(`board_rivet_${tag}`, rivetGeo, matBrass);
        rivet.position.set(sx * (L.boardW * 0.5 - 0.032 * S), L.deckY + 0.006 * S, sz * (L.boardD * 0.5 - 0.032 * S));
        animGroup.add(rivet);
      }
    }
    footGeo.dispose();
    cornerGeo.dispose();
    rivetGeo.dispose();
  } else {
    // Grounded octagonal brass map weights anchoring the unfurled parchment corners
    const weightGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [L.rWeight, 0], [L.rWeight * 0.94, 0.014 * S],
      [L.rWeight * 0.55, 0.020 * S], [L.rWeight * 0.36, 0.028 * S],
      [L.rWeight * 0.44, 0.036 * S], [0, 0.038 * S]
    ], 8));
    for (const [idx, wx, wz] of [[1, -L.mapW * 0.36, L.mapD * 0.38], [2, L.mapW * 0.36, -L.mapD * 0.38]]) {
      const wt = markNamedPart(makeMesh(`brass_map_weight_${idx}`, weightGeo, matBrass));
      wt.position.set(wx, L.sheetTopY - 0.003 * S, wz);
      animGroup.add(wt);
    }
    weightGeo.dispose();
  }

  // ---- 2. Unfurled Parchment Sheet + 512px Maritime Chart Decal ----
  const sheetGeo = makeRoundedBox(L.mapW * 0.96, L.sheetThick, L.mapD, 0.004 * S, 1, 2.2);
  const sheetMesh = markNamedPart(makeMesh('parchment_sheet', sheetGeo, matParchment));
  sheetMesh.position.set(0, L.deckY + L.sheetThick * 0.5, 0);
  animGroup.add(sheetMesh);
  sheetGeo.dispose();

  mountSurfaceDecal('chart_map_surface', sheetMesh, matMapDecal, [L.mapW * 0.88, L.mapD * 0.92], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // ---- 3. Left & Right Rolled Scroll Cylinders, Wooden Rods & Brass Finials ----
  const rollLen = L.mapD * 1.02;
  const rollGeo = makeLatheProfile([
    [0, -rollLen * 0.5],
    [L.rScroll * 0.94, -rollLen * 0.5],
    [L.rScroll, -rollLen * 0.44],
    [L.rScroll * 0.98, 0],
    [L.rScroll, rollLen * 0.44],
    [L.rScroll * 0.94, rollLen * 0.5],
    [0, rollLen * 0.5]
  ], 16);

  const rodLen = rollLen + 0.095 * S;
  const rodGeo = makeLatheProfile([
    [0, -rodLen * 0.5],
    [L.rRod, -rodLen * 0.5],
    [L.rRod, rodLen * 0.5],
    [0, rodLen * 0.5]
  ], 12);

  const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rRod * 1.35, 0],
    [L.rRod * 1.42, 0.010 * S],
    [L.rRod * 0.95, 0.018 * S],
    [L.rRod * 1.48, 0.032 * S],
    [L.rRod * 1.25, 0.046 * S],
    [L.rRod * 0.45, 0.056 * S],
    [0, 0.060 * S]
  ], 14));

  const collarGeo = makeLatheProfile([
    [0, -0.010 * S],
    [L.rScroll * 1.06, -0.010 * S],
    [L.rScroll * 1.10, 0],
    [L.rScroll * 1.06, 0.010 * S],
    [0, 0.010 * S]
  ], 14);

  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    const roll = markNamedPart(makeMesh(`scroll_roll_${sideTag}`, rollGeo, matParchment));
    roll.rotation.x = Math.PI * 0.5;
    roll.position.set(sx * L.scrollX, L.scrollY, 0);
    animGroup.add(roll);

    const rod = makeMesh(`scroll_rod_${sideTag}`, rodGeo, matWoodDark);
    rod.rotation.x = Math.PI * 0.5;
    rod.position.set(sx * L.scrollX, L.scrollY, 0);
    animGroup.add(rod);

    for (const sz of [-1, 1]) {
      const endTag = sz > 0 ? 'f' : 'b';
      const finial = makeMesh(`scroll_finial_${sideTag}_${endTag}`, finialGeo, matBrass);
      finial.rotation.x = sz > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
      finial.position.set(sx * L.scrollX, L.scrollY, sz * (rodLen * 0.5 - 0.008 * S));
      animGroup.add(finial);

      const collar = makeMesh(`scroll_collar_${sideTag}_${endTag}`, collarGeo, matBrass);
      collar.rotation.x = Math.PI * 0.5;
      collar.position.set(sx * L.scrollX, L.scrollY, sz * (rollLen * 0.36));
      animGroup.add(collar);
    }
  }
  rollGeo.dispose();
  rodGeo.dispose();
  finialGeo.dispose();
  collarGeo.dispose();

  // ---- 4. Asymmetric Backup Tied Scroll (Rear-Left) ----
  const backupLen = L.mapW * 0.36;
  const backupX = -L.mapW * 0.22;
  const backupZ = -L.mapD * 0.34;
  const backupY = L.sheetTopY + L.rBackup - 0.004 * S;
  const backupYaw = -0.14 + (rand() - 0.5) * 0.04;

  const backupGeo = makeLatheProfile([
    [0, -backupLen * 0.5],
    [L.rBackup * 0.92, -backupLen * 0.5],
    [L.rBackup, -backupLen * 0.42],
    [L.rBackup * 0.96, 0],
    [L.rBackup, backupLen * 0.42],
    [L.rBackup * 0.92, backupLen * 0.5],
    [0, backupLen * 0.5]
  ], 14);
  const backupMesh = markNamedPart(makeMesh('backup_rolled_scroll', backupGeo, matParchment));
  backupMesh.rotation.set(0, backupYaw, Math.PI * 0.5);
  backupMesh.position.set(backupX, backupY, backupZ);
  animGroup.add(backupMesh);
  backupGeo.dispose();

  const tieBandGeo = makeLatheProfile([
    [0, -0.012 * S],
    [L.rBackup * 1.12, -0.012 * S],
    [L.rBackup * 1.15, 0],
    [L.rBackup * 1.12, 0.012 * S],
    [0, 0.012 * S]
  ], 14);
  const tieBand = makeMesh('backup_leather_tie', tieBandGeo, matLeather);
  tieBand.rotation.set(0, backupYaw, Math.PI * 0.5);
  tieBand.position.set(backupX, backupY, backupZ);
  animGroup.add(tieBand);
  tieBandGeo.dispose();

  const sealGeo = makeLatheProfile([
    [0, 0], [0.020 * S, 0], [0.022 * S, 0.006 * S], [0.016 * S, 0.010 * S], [0, 0.010 * S]
  ], 12);
  const sealMesh = makeMesh('backup_wax_seal', sealGeo, matWax);
  sealMesh.position.set(backupX, backupY + L.rBackup * 1.02, backupZ + 0.006 * S);
  animGroup.add(sealMesh);
  sealGeo.dispose();

  // ---- 5. Miniature Brass Chart Lantern (Front-Right, Day/Night Focal Anchor) ----
  const lantX = L.mapW * 0.30;
  const lantZ = -L.mapD * 0.25;
  const lantBaseY = L.sheetTopY - 0.003 * S;
  const lantH = 0.145 * S;

  const lantBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rLantern, 0],
    [L.rLantern * 0.96, 0.018 * S],
    [L.rLantern * 0.78, 0.028 * S],
    [L.rLantern * 0.84, 0.036 * S],
    [0, 0.036 * S]
  ], 14));
  const lantBase = markNamedPart(makeMesh('chart_lantern_base', lantBaseGeo, matBrass));
  lantBase.position.set(lantX, lantBaseY, lantZ);
  animGroup.add(lantBase);
  lantBaseGeo.dispose();

  const lantGlassGeo = makeLatheProfile([
    [0, 0.032 * S],
    [L.rLantern * 0.64, 0.032 * S],
    [L.rLantern * 0.72, 0.070 * S],
    [L.rLantern * 0.62, 0.106 * S],
    [0, 0.106 * S]
  ], 14);
  const lantGlass = makeMesh('chart_lantern_glass', lantGlassGeo, matGlass, false);
  lantGlass.position.set(lantX, lantBaseY, lantZ);
  animGroup.add(lantGlass);
  lantGlassGeo.dispose();

  const lantFlameGeo = makeLatheProfile([
    [0, 0.040 * S],
    [0.015 * S, 0.048 * S],
    [0.018 * S, 0.064 * S],
    [0.010 * S, 0.084 * S],
    [0, 0.095 * S]
  ], 10);
  const lantFlame = markNamedPart(makeMesh('chart_lantern_flame', lantFlameGeo, matGlow, false));
  lantFlame.position.set(lantX, lantBaseY, lantZ);
  animGroup.add(lantFlame);
  lantFlameGeo.dispose();

  const lantCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0.102 * S],
    [L.rLantern * 0.88, 0.102 * S],
    [L.rLantern * 0.84, 0.114 * S],
    [L.rLantern * 0.50, 0.132 * S],
    [L.rLantern * 0.24, 0.144 * S],
    [0, lantH]
  ], 14));
  const lantCap = makeMesh('chart_lantern_cap', lantCapGeo, matBrass);
  lantCap.position.set(lantX, lantBaseY, lantZ);
  animGroup.add(lantCap);
  lantCapGeo.dispose();

  const postGeo = new THREE.CylinderGeometry(0.0045 * S, 0.0045 * S, 0.078 * S, 6);
  for (let i = 0; i < 3; i++) {
    const a = (i * Math.PI * 2) / 3 + 0.4;
    const post = makeMesh(`chart_lantern_guard_${i + 1}`, postGeo, matBrass);
    post.position.set(
      lantX + Math.cos(a) * L.rLantern * 0.74,
      lantBaseY + 0.068 * S,
      lantZ + Math.sin(a) * L.rLantern * 0.74
    );
    animGroup.add(post);
  }
  postGeo.dispose();

  const bailRing = makeMesh('chart_lantern_ring', new THREE.TorusGeometry(0.020 * S, 0.0042 * S, 8, 14), matBrass);
  bailRing.position.set(lantX, lantBaseY + lantH + 0.014 * S, lantZ);
  bailRing.rotation.y = 0.45;
  animGroup.add(bailRing);

  // ---- 6. Optional Navigation Instruments (Brass Compass, Dividers & Route Pins) ----
  if (hasNavTools) {
    // 6A. Pocket Brass Compass (Front-Left)
    const compX = -L.mapW * 0.27;
    const compZ = L.mapD * 0.24;
    const compY = L.sheetTopY - 0.002 * S;
    const compH = 0.026 * S;

    const compBodyGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [L.rCompass * 0.94, 0],
      [L.rCompass, 0.008 * S],
      [L.rCompass, compH - 0.004 * S],
      [L.rCompass * 0.90, compH],
      [0, compH]
    ], 18));
    const compBody = markNamedPart(makeMesh('brass_pocket_compass', compBodyGeo, matBrass));
    compBody.position.set(compX, compY, compZ);
    animGroup.add(compBody);
    compBodyGeo.dispose();

    const dialDiam = L.rCompass * 1.66;
    mountSurfaceDecal('compass_dial_face', compBody, matCompassDial, [dialDiam, dialDiam], {
      face: '+y',
      shape: 'circle',
      surfaceOffset: 0.0035 * S,
      parent: animGroup
    });

    const compLensGeo = makeLatheProfile([
      [0, compH],
      [L.rCompass * 0.84, compH],
      [L.rCompass * 0.78, compH + 0.006 * S],
      [0, compH + 0.009 * S]
    ], 16);
    const compLens = makeMesh('compass_glass_lens', compLensGeo, matGlass, false);
    compLens.position.set(compX, compY, compZ);
    animGroup.add(compLens);
    compLensGeo.dispose();

    const crownGeo = makeLatheProfile([
      [0, 0], [0.011 * S, 0], [0.013 * S, 0.010 * S], [0.009 * S, 0.016 * S], [0, 0.016 * S]
    ], 10);
    const crown = makeMesh('compass_crown', crownGeo, matBrass);
    crown.rotation.x = -Math.PI * 0.5;
    crown.position.set(compX, compY + compH * 0.5, compZ - L.rCompass + 0.003 * S);
    animGroup.add(crown);
    crownGeo.dispose();

    const bowRing = makeMesh('compass_bow_ring', new THREE.TorusGeometry(0.019 * S, 0.004 * S, 8, 14), matBrass);
    bowRing.rotation.x = Math.PI * 0.5;
    bowRing.position.set(compX, compY + compH * 0.5, compZ - L.rCompass - 0.022 * S);
    animGroup.add(bowRing);

    // 6B. Brass Navigation Dividers / Calipers (Front-Right)
    const divX = L.mapW * 0.22;
    const divZ = L.mapD * 0.20;
    const divY = L.sheetTopY + 0.008 * S;
    const divLen = 0.21 * S;
    const divSpread = 0.052 * S;

    const hingeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -0.009 * S], [0.018 * S, -0.009 * S], [0.020 * S, 0], [0.018 * S, 0.009 * S], [0, 0.009 * S]
    ], 12));
    const divHinge = markNamedPart(makeMesh('brass_dividers_hinge', hingeGeo, matBrass));
    divHinge.position.set(divX + 0.05 * S, divY + 0.004 * S, divZ - 0.04 * S);
    animGroup.add(divHinge);
    hingeGeo.dispose();

    for (const [idx, sgn] of [-1, 1].entries()) {
      const pStart = [divX + 0.05 * S, divY + 0.004 * S, divZ - 0.04 * S];
      const pMid = [
        divX - divLen * 0.32 + sgn * divSpread * 0.55,
        divY + 0.005 * S,
        divZ + divLen * 0.24 + sgn * divSpread * 0.45
      ];
      const pEnd = [
        divX - divLen * 0.68 + sgn * divSpread,
        divY - 0.002 * S,
        divZ + divLen * 0.56 + sgn * divSpread * 0.72
      ];
      const legGeo = makeTaperedTube([pStart, pMid], [0.010 * S, 0.0065 * S], 8, 6, {
        profile: 'rect', normalHint: [0, 1, 0], capEnds: true
      });
      const leg = makeMesh(`brass_divider_leg_${idx + 1}`, legGeo, matBrass);
      animGroup.add(leg);
      legGeo.dispose();

      const tipGeo = makeTaperedTube([pMid, pEnd], [0.006 * S, 0.0018 * S], 6, 6, {
        profile: 'round', capEnds: true
      });
      const tip = makeMesh(`steel_divider_tip_${idx + 1}`, tipGeo, matSteel);
      animGroup.add(tip);
      tipGeo.dispose();
    }

    // 6C. Wax & Glowing Route Marker Pins along the Voyage Course
    const pinShaftGeo = new THREE.CylinderGeometry(0.0025 * S, 0.0015 * S, 0.024 * S, 6);
    const pinHeadGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.011 * S, 0)));
    const pinCoords = [
      [-L.mapW * 0.16, -L.mapD * 0.12],
      [L.mapW * 0.06, -L.mapD * 0.08],
      [L.mapW * 0.04, L.mapD * 0.11]
    ];
    for (const [idx, [px, pz]] of pinCoords.entries()) {
      const shaft = makeMesh(`route_pin_shaft_${idx + 1}`, pinShaftGeo, matSteel);
      shaft.position.set(px, L.sheetTopY + 0.009 * S, pz);
      animGroup.add(shaft);

      const head = makeMesh(`route_pin_head_${idx + 1}`, pinHeadGeo, idx === 2 ? matGlow : matWax, false);
      head.position.set(px, L.sheetTopY + 0.024 * S, pz);
      animGroup.add(head);
    }
    pinShaftGeo.dispose();
    pinHeadGeo.dispose();
  }

  // ---- 7. Sockets & Analytical Physics Collider ----
  addSocket('top_stack', animGroup, [0, L.sheetTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [L.mapW * 0.26, L.sheetTopY, L.mapD * 0.06], [0, -0.35, 0], {
    accepts: ['prop_small', 'tool', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_nautical_chart',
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