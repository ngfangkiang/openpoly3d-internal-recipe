// Asset: classic_domino_tile | Pack: boardgame_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup (tray_kit_boardgame) | Rig: handheld_showcase | Pivot: bottom-center

export const meta = {
  id: 'classic_domino_tile',
  name: 'Classic Ivory Domino Tile',
  pack: 'boardgame_pack',
  archetype: 'loot_pickup',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.24,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['collectible_pickup', 'boardgame_piece', 'customizable_colorway'],
  sceneTags: ['domino', 'boardgame', 'tile', 'tabletop', 'pickup', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center of the domino tile for hand pickup or tabletop board snapping'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'ivory_ebony',
      options: ['ivory_ebony', 'obsidian_gold', 'jade_imperial']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    tileHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.44,
      min: 0.34,
      max: 0.56,
      step: 0.02
    },
    topPips: {
      type: 'integer',
      group: 'structure',
      default: 6,
      min: 1,
      max: 6,
      step: 1
    },
    bottomPips: {
      type: 'integer',
      group: 'structure',
      default: 5,
      min: 1,
      max: 6,
      step: 1
    },
    hasBrassTrim: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Six-Five Ivory',
      values: { colorway: 'ivory_ebony', accentColor: '', tileHeight: 0.44, topPips: 6, bottomPips: 5, hasBrassTrim: true, nightMode: false }
    },
    compact_min: {
      label: 'Pocket Double-One',
      values: { colorway: 'ivory_ebony', accentColor: '', tileHeight: 0.34, topPips: 1, bottomPips: 1, hasBrassTrim: false, nightMode: false }
    },
    grand_max: {
      label: 'Grand Double-Six Imperial',
      values: { colorway: 'jade_imperial', accentColor: '', tileHeight: 0.56, topPips: 6, bottomPips: 6, hasBrassTrim: true, nightMode: false }
    },
    night_or_state: {
      label: 'Obsidian Luminous Four-Three',
      values: { colorway: 'obsidian_gold', accentColor: '#00E5FF', tileHeight: 0.46, topPips: 4, bottomPips: 3, hasBrassTrim: true, nightMode: true }
    },
    alt_silhouette: {
      label: 'Minimalist Three-Two',
      values: { colorway: 'obsidian_gold', accentColor: '#FF9E2C', tileHeight: 0.42, topPips: 3, bottomPips: 2, hasBrassTrim: false, nightMode: false }
    }
  },
  relatedAssets: [
    'wooden_domino_rack',
    'polyhedral_game_dice',
    'chess_knight_piece',
    'velvet_boardgame_tray'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferPropVfxRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['ivory_ebony', 'obsidian_gold', 'jade_imperial'], 'ivory_ebony');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const tileHeight = clamp(options.tileHeight, 0.34, 0.56, 0.44);
  const topPips = clampInt(options.topPips, 1, 6, 6);
  const bottomPips = clampInt(options.bottomPips, 1, 6, 5);
  const hasBrassTrim = options.hasBrassTrim !== undefined ? Boolean(options.hasBrassTrim) : true;
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, tileHeight, topPips, bottomPips, hasBrassTrim, nightMode
  });

  inferPropVfxRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags
  });

  const PALETTES = {
    ivory_ebony:   { body: '#F7EFE0', trim: '#5A3A22', felt: '#2E5B44', brass: '#D4A24C', pip: '#2B303A', emblem: '#3B2818' },
    obsidian_gold: { body: '#2C323D', trim: '#4A5260', felt: '#5C2232', brass: '#E2B452', pip: '#FF9E2C', emblem: '#1F242D' },
    jade_imperial: { body: '#3F8E6E', trim: '#6E4726', felt: '#2B3A42', brass: '#E6B84C', pip: '#FFF4D6', emblem: '#214E3C' }
  };
  const pal = PALETTES[colorway] || PALETTES.ivory_ebony;
  const pipHex = resolveHex(accentColor, pal.pip);

  const S = tileHeight / 0.44;
  const tileH = tileHeight;
  const tileW = tileH * 0.54;
  const tileD = tileH * 0.24;
  const feltH = 0.014 * S;
  const bodyMidY = feltH - 0.004 * S + tileH * 0.5;
  const rBevel = 0.022 * S;
  const frameInset = 0.016 * S;
  const frameOuterW = tileW - frameInset * 2;
  const frameOuterH = tileH - frameInset * 2;
  const frameBorder = 0.018 * S;
  const innerW = frameOuterW - frameBorder * 2;
  const innerH = frameOuterH - frameBorder * 2;
  const dividerH = 0.016 * S;
  const halfSpan = (innerH - dividerH) * 0.5;
  const upperMidY = bodyMidY + dividerH * 0.5 + halfSpan * 0.5;
  const lowerMidY = bodyMidY - dividerH * 0.5 - halfSpan * 0.5;
  const stepX = innerW * 0.28;
  const stepY = halfSpan * 0.28;
  const rPipRing = Math.min(stepX, stepY) * 0.40;
  const rPipDot = rPipRing * 0.72;
  const rSpinner = 0.016 * S;
  const rMedallion = innerW * 0.34;
  const rCornerStud = 0.007 * S;

  const L = strictLayout({
    S, tileH, tileW, tileD, feltH, bodyMidY, rBevel,
    frameInset, frameOuterW, frameOuterH, frameBorder, innerW, innerH,
    dividerH, halfSpan, upperMidY, lowerMidY, stepX, stepY,
    rPipRing, rPipDot, rSpinner, rMedallion, rCornerStud
  });

  const matBody = makeMat('mat_domino_body', 'primary_surface', {
    color: pal.body, roughness: 0.42, metalness: 0.04, aoMode: 'warm'
  });
  const matTrim = makeMat('mat_domino_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.72, metalness: 0.03, microKind: 'wood'
  });
  const matFelt = makeMat('mat_domino_felt', 'cloth_accent', {
    color: pal.felt, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matBrass = makeMat('mat_domino_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matPip = makeMat('mat_domino_pip', 'emissive_core', {
    color: pipHex, roughness: 0.12, metalness: 0.18,
    emissive: pipHex, emissiveIntensity: nightMode ? 1.25 : 0.08,
    dayEmissive: pipHex, dayEmissiveIntensity: 0.08,
    nightEmissive: pipHex, nightEmissiveIntensity: 1.25,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.ivory_ebony;
    const gHex = rHex(applied.accentColor, p.pip);
    if (matByName.mat_domino_body) matByName.mat_domino_body.color.set(p.body);
    if (matByName.mat_domino_trim) matByName.mat_domino_trim.color.set(p.trim);
    if (matByName.mat_domino_felt) matByName.mat_domino_felt.color.set(p.felt);
    if (matByName.mat_domino_brass) matByName.mat_domino_brass.color.set(p.brass);
    if (matByName.mat_domino_pip) {
      matByName.mat_domino_pip.color.set(gHex);
      setDayEmissive(matByName.mat_domino_pip, gHex, 0.08);
      setNightEmissive(matByName.mat_domino_pip, gHex, 1.25);
    }
  });

  const makeRectPts = (w, h) => [
    [-w * 0.5, -h * 0.5],
    [w * 0.5, -h * 0.5],
    [w * 0.5, h * 0.5],
    [-w * 0.5, h * 0.5]
  ];

  const PIP_PATTERNS = {
    1: [[0, 0]],
    2: [[-1, 1], [1, -1]],
    3: [[-1, 1], [0, 0], [1, -1]],
    4: [[-1, 1], [1, 1], [-1, -1], [1, -1]],
    5: [[-1, 1], [1, 1], [0, 0], [-1, -1], [1, -1]],
    6: [[-1, 1], [1, 1], [-1, 0], [1, 0], [-1, -1], [1, -1]]
  };

  // Base non-slip felt plinth pad
  const feltGeo = makeRoundedBox(L.tileW * 0.88, L.feltH, L.tileD * 0.84, 0.004 * S, 1, 2.4);
  const feltMesh = markNamedPart(makeMesh('domino_base_felt', feltGeo, matFelt));
  feltMesh.position.set(0, L.feltH * 0.5, 0);
  animGroup.add(feltMesh);
  feltGeo.dispose();

  // Primary G2 rounded domino body
  const bodyGeo = makeRoundedBox(L.tileW, L.tileH, L.tileD, L.rBevel, 2, 2.35);
  const bodyMesh = markNamedPart(makeMesh('domino_body', bodyGeo, matBody));
  bodyMesh.position.set(0, L.bodyMidY, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  // Front and back beveled perimeter face frames
  const frameGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeRectPts(L.frameOuterW, L.frameOuterH),
    0.010 * S,
    0.003 * S,
    {
      axis: 'z',
      cornerRadius: 0.014 * S,
      bevelSegments: 2,
      holes: [makeRectPts(L.innerW, L.innerH)]
    }
  ));
  const frontFrame = markNamedPart(makeMesh('domino_front_frame', frameGeo, matTrim));
  frontFrame.position.set(0, L.bodyMidY, L.tileD * 0.5 + 0.002 * S);
  animGroup.add(frontFrame);

  const backFrame = markNamedPart(makeMesh('domino_back_frame', frameGeo, matTrim));
  backFrame.position.set(0, L.bodyMidY, -(L.tileD * 0.5 + 0.002 * S));
  animGroup.add(backFrame);
  frameGeo.dispose();

  // Front center divider bar
  const dividerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerW + 0.006 * S, L.dividerH, 0.012 * S, 0.004 * S, 1, 2.8));
  const dividerMesh = markNamedPart(makeMesh('domino_divider_bar', dividerGeo, hasBrassTrim ? matBrass : matTrim));
  dividerMesh.position.set(0, L.bodyMidY, L.tileD * 0.5 + 0.004 * S);
  animGroup.add(dividerMesh);
  dividerGeo.dispose();

  // Side grip inlay strips & top crown accent bar (4-view polish)
  const sideBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.010 * S, L.tileH * 0.62, L.tileD * 0.36, 0.003 * S, 1, 2.6));
  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const sideBar = makeMesh(`domino_side_inlay_${sideTag}`, sideBarGeo, matTrim);
    sideBar.position.set(sx * (L.tileW * 0.5 + 0.001 * S), L.bodyMidY, 0);
    animGroup.add(sideBar);
  }
  sideBarGeo.dispose();

  const topInlayGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.tileW * 0.58, 0.010 * S, L.tileD * 0.36, 0.003 * S, 1, 2.6));
  const topInlay = markNamedPart(makeMesh('domino_top_inlay', topInlayGeo, hasBrassTrim ? matBrass : matTrim));
  topInlay.position.set(0, L.bodyMidY + L.tileH * 0.5 + 0.001 * S, 0);
  animGroup.add(topInlay);
  topInlayGeo.dispose();

  // Four subtle corner inlay studs on the front frame
  const studGeo = new THREE.SphereGeometry(L.rCornerStud, 8, 6);
  const studX = L.frameOuterW * 0.5 - L.frameBorder * 0.5;
  const studY = L.frameOuterH * 0.5 - L.frameBorder * 0.5;
  let studIdx = 0;
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      studIdx += 1;
      const stud = makeMesh(`domino_front_stud_${studIdx}`, studGeo, hasBrassTrim ? matBrass : matTrim);
      stud.position.set(sx * studX, L.bodyMidY + sy * studY, L.tileD * 0.5 + 0.008 * S);
      animGroup.add(stud);
    }
  }
  studGeo.dispose();

  // Back-face octagonal medallion & crest decal (back_34 view detail)
  const medPts = [];
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
    medPts.push([Math.cos(a) * L.rMedallion, Math.sin(a) * L.rMedallion]);
  }
  const medGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(medPts, 0.012 * S, 0.003 * S, {
    axis: 'z',
    cornerRadius: 0.004 * S,
    bevelSegments: 2
  }));
  const backMedallion = markNamedPart(makeMesh('domino_back_medallion', medGeo, hasBrassTrim ? matBrass : matTrim));
  backMedallion.position.set(0, L.bodyMidY, -(L.tileD * 0.5 + 0.003 * S));
  animGroup.add(backMedallion);
  medGeo.dispose();

  const matBackCrest = makeCanvasDecal('mat_domino_back_crest', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = pal.emblem;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.41, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy - h * 0.30);
    ctx2d.lineTo(cx + w * 0.30, cy);
    ctx2d.lineTo(cx, cy + h * 0.30);
    ctx2d.lineTo(cx - w * 0.30, cy);
    ctx2d.closePath();
    ctx2d.stroke();

    ctx2d.fillStyle = pal.brass;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.09, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.32, metalness: 0.30 });

  const decalDiam = L.rMedallion * 1.56;
  mountSurfaceDecal('domino_back_crest_decal', backMedallion, matBackCrest, [decalDiam, decalDiam], {
    face: '-z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Sculpted 3D pips (bezel ring + glossy/emissive inner dome) for top and bottom halves
  const pipRingGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(L.rPipRing, 0.0032 * S, 8, 14));
  const pipDotGeo = new THREE.SphereGeometry(L.rPipDot, 12, 8);
  const pipMatRing = hasBrassTrim ? matBrass : matTrim;

  const topCoords = PIP_PATTERNS[topPips] || PIP_PATTERNS[6];
  topCoords.forEach(([gx, gy], idx) => {
    const px = gx * L.stepX;
    const py = L.upperMidY + gy * L.stepY;
    const ring = makeMesh(`domino_top_pip_ring_${idx + 1}`, pipRingGeo, pipMatRing);
    ring.position.set(px, py, L.tileD * 0.5 + 0.002 * S);
    animGroup.add(ring);

    const dot = makeMesh(`domino_top_pip_dot_${idx + 1}`, pipDotGeo, matPip, false);
    dot.scale.set(1, 1, 0.55);
    dot.position.set(px, py, L.tileD * 0.5 + 0.002 * S);
    animGroup.add(dot);
  });

  const botCoords = PIP_PATTERNS[bottomPips] || PIP_PATTERNS[5];
  botCoords.forEach(([gx, gy], idx) => {
    const px = gx * L.stepX;
    const py = L.lowerMidY + gy * L.stepY;
    const ring = makeMesh(`domino_bot_pip_ring_${idx + 1}`, pipRingGeo, pipMatRing);
    ring.position.set(px, py, L.tileD * 0.5 + 0.002 * S);
    animGroup.add(ring);

    const dot = makeMesh(`domino_bot_pip_dot_${idx + 1}`, pipDotGeo, matPip, false);
    dot.scale.set(1, 1, 0.55);
    dot.position.set(px, py, L.tileD * 0.5 + 0.002 * S);
    animGroup.add(dot);
  });
  pipRingGeo.dispose();
  pipDotGeo.dispose();

  // Optional luxury brass spinner pin, collar, waist clasps & back-frame corner pins
  if (hasBrassTrim) {
    const spinnerGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [L.rSpinner, 0],
      [L.rSpinner * 0.96, 0.007 * S],
      [L.rSpinner * 0.62, 0.013 * S],
      [0, 0.015 * S]
    ], 16));
    const spinnerMesh = markNamedPart(makeMesh('domino_brass_spinner', spinnerGeo, matBrass));
    spinnerMesh.rotation.x = Math.PI * 0.5;
    spinnerMesh.position.set(0, L.bodyMidY, L.tileD * 0.5 + 0.005 * S);
    animGroup.add(spinnerMesh);
    spinnerGeo.dispose();

    const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.030 * S, L.tileD * 0.62, 0.004 * S, 1, 2.8));
    for (const [cTag, sx] of [['l', 1], ['r', -1]]) {
      const clasp = makeMesh(`domino_waist_clasp_${cTag}`, claspGeo, matBrass);
      clasp.position.set(sx * (L.tileW * 0.5 + 0.003 * S), L.bodyMidY, 0);
      animGroup.add(clasp);
    }
    claspGeo.dispose();

    const backStudGeo = new THREE.SphereGeometry(L.rCornerStud, 8, 6);
    let bIdx = 0;
    for (const sx of [-1, 1]) {
      for (const sy of [-1, 1]) {
        bIdx += 1;
        const bStud = makeMesh(`domino_back_stud_${bIdx}`, backStudGeo, matBrass);
        bStud.position.set(sx * studX, L.bodyMidY + sy * studY, -(L.tileD * 0.5 + 0.008 * S));
        animGroup.add(bStud);
      }
    }
    backStudGeo.dispose();
  }

  addSocket('pickup_center', animGroup, [0, L.bodyMidY, 0], [0, 0, 0], {
    provides: 'pickup'
  });

  addAutoCollider(animGroup, {
    name: 'col_domino_tile',
    type: 'box',
    parentNode: animGroup,
    layer: 'pickup'
  });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}