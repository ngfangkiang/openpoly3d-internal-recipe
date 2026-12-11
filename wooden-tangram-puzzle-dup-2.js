// Asset: wooden_tangram_puzzle | Pack: boardgame_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup (tray_kit_boardgame) | Rig: handheld_showcase | Pivot: bottom-center

export const meta = {
  id: 'wooden_tangram_puzzle',
  name: 'Wooden Tangram Puzzle',
  pack: 'boardgame_pack',
  archetype: 'loot_pickup',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.32,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['collectible_pickup', 'tabletop_boardgame', 'puzzle_tray', 'customizable_colorway'],
  sceneTags: ['boardgame', 'tangram', 'puzzle', 'wooden', 'toy', 'pickup', 'tray', 'educational', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center grab anchor for picking up or placing the wooden tangram puzzle tray'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_rainbow',
      options: ['classic_rainbow', 'artisan_walnut', 'pastel_montessori']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boardSize: {
      type: 'number',
      group: 'proportion',
      default: 0.44,
      min: 0.36,
      max: 0.56,
      step: 0.04
    },
    hasChallengeCards: {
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
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Rainbow Tangram',
      values: { colorway: 'classic_rainbow', accentColor: '', boardSize: 0.44, hasChallengeCards: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Travel Walnut Set',
      values: { colorway: 'artisan_walnut', accentColor: '', boardSize: 0.36, hasChallengeCards: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Master Edition',
      values: { colorway: 'classic_rainbow', accentColor: '', boardSize: 0.56, hasChallengeCards: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Luminous Study Set',
      values: { colorway: 'artisan_walnut', accentColor: '#00E5FF', boardSize: 0.48, hasChallengeCards: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Pastel Montessori Tray',
      values: { colorway: 'pastel_montessori', accentColor: '#FF9E2C', boardSize: 0.44, hasChallengeCards: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'wooden_chess_box',
    'polyhedral_dice_tray',
    'domino_tile_case',
    'wooden_abacus_frame'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_rainbow', 'artisan_walnut', 'pastel_montessori'], 'classic_rainbow');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boardSize = clamp(options.boardSize, 0.36, 0.56, 0.44);
  const hasChallengeCards = options.hasChallengeCards !== undefined ? Boolean(options.hasChallengeCards) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, boardSize, hasChallengeCards, nightMode, scale: scaleVal
  });

  const roleProfile = inferPropVfxRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags
  });

  const PALETTES = {
    classic_rainbow: {
      wood: '#9C6B3F',
      woodDark: '#6E4726',
      felt: '#274C3E',
      brass: '#D4A24C',
      gem: '#FF9E2C',
      cardPaper: '#FFF6E5',
      tiles: ['#D9414B', '#2F6FD6', '#E8A838', '#3B8C5A', '#8C52C9', '#E66C2C', '#2A9D8F']
    },
    artisan_walnut: {
      wood: '#5E3C24',
      woodDark: '#3E2514',
      felt: '#5A242D',
      brass: '#E2B455',
      gem: '#00E5FF',
      cardPaper: '#F5E8CE',
      tiles: ['#B57644', '#D9A76A', '#8C4E27', '#C9904C', '#6E3B1E', '#E3C391', '#9E5E36']
    },
    pastel_montessori: {
      wood: '#C9A276',
      woodDark: '#9A744B',
      felt: '#4A5D6E',
      brass: '#C9A86A',
      gem: '#FF9E2C',
      cardPaper: '#FFFDF7',
      tiles: ['#E88A8A', '#7FB3D5', '#F2C97D', '#82C09A', '#B89AD9', '#F0A27A', '#7CC4BE']
    }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_rainbow;
  const gemHex = resolveHex(accentColor, pal.gem);

  const S = scaleVal;
  const trayW = boardSize * S;
  const trayD = boardSize * S;
  const footH = 0.012 * S;
  const trayH = 0.046 * S;
  const frameBorder = 0.036 * S;
  const recessDepth = 0.024 * S;
  const innerSpan = trayW - frameBorder * 2;
  const feltH = 0.004 * S;
  const tileH = 0.022 * S;
  const cavityFloorY = footH + trayH - recessDepth;
  const tileCenterY = cavityFloorY + feltH + tileH * 0.5 + 0.001 * S;
  const trayTopY = footH + trayH;
  const cardW = Math.min(innerSpan * 0.40, 0.13 * S);
  const cardH = cardW * 1.28;
  const cardT = 0.005 * S;
  const rRivet = 0.0055 * S;
  const L = strictLayout({
    S, trayW, trayD, footH, trayH, frameBorder, recessDepth,
    innerSpan, feltH, tileH, cavityFloorY, tileCenterY, trayTopY,
    cardW, cardH, cardT, rRivet, hasChallengeCards
  });

  const matWood = makeMat('mat_tangram_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, weathering: roleProfile.weatheringPreset
  });
  const matWoodDark = makeMat('mat_tangram_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.78, metalness: 0.02
  });
  const matFelt = makeMat('mat_tangram_felt', 'cloth_accent', {
    color: pal.felt, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matBrass = makeMat('mat_tangram_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matGem = makeMat('mat_tangram_gem', 'emissive_core', {
    color: gemHex, roughness: 0.12, metalness: 0.14,
    emissive: gemHex, emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.16,
    nightEmissive: gemHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });
  const matCardBase = makeMat('mat_tangram_card_base', 'secondary_trim', {
    color: pal.cardPaper, roughness: 0.68, metalness: 0.0
  });

  const tileMats = pal.tiles.map((hex, idx) => makeMat(
    `mat_tangram_tile_${idx + 1}`,
    idx < 4 ? 'primary_surface' : 'secondary_trim',
    { color: hex, roughness: 0.38, metalness: 0.04, surfaceFinish: 'satin' }
  ));

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_rainbow;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_tangram_wood) matByName.mat_tangram_wood.color.set(p.wood);
    if (matByName.mat_tangram_wood_dark) matByName.mat_tangram_wood_dark.color.set(p.woodDark);
    if (matByName.mat_tangram_felt) matByName.mat_tangram_felt.color.set(p.felt);
    if (matByName.mat_tangram_brass) matByName.mat_tangram_brass.color.set(p.brass);
    if (matByName.mat_tangram_card_base) matByName.mat_tangram_card_base.color.set(p.cardPaper);
    p.tiles.forEach((hex, idx) => {
      const m = matByName[`mat_tangram_tile_${idx + 1}`];
      if (m) m.color.set(hex);
    });
    if (matByName.mat_tangram_gem) {
      matByName.mat_tangram_gem.color.set(gHex);
      setDayEmissive(matByName.mat_tangram_gem, gHex, 0.16);
      setNightEmissive(matByName.mat_tangram_gem, gHex, 1.35);
    }
  });

  const trayGeo = makeRecessedPanel(L.trayW, L.trayH, L.trayD, L.frameBorder, L.recessDepth, 0.007 * S, { upAxis: '+y' });
  const trayMesh = markNamedPart(makeMesh('tangram_tray_base', trayGeo, matWood));
  trayMesh.position.set(0, L.footH + L.trayH * 0.5, 0);
  animGroup.add(trayMesh);
  trayGeo.dispose();

  const feltGeo = makeRoundedBox(L.innerSpan - 0.004 * S, L.feltH, L.innerSpan - 0.004 * S, 0.0015 * S, 1, 2.4);
  const feltMesh = markNamedPart(makeMesh('tray_felt_liner', feltGeo, matFelt));
  feltMesh.position.set(0, L.cavityFloorY + L.feltH * 0.5 + 0.0005 * S, 0);
  animGroup.add(feltMesh);
  feltGeo.dispose();

  const footGeo = makeRoundedBox(0.052 * S, L.footH + 0.006 * S, 0.052 * S, 0.005 * S, 1, 2.4);
  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.trayH + 0.006 * S, 0.036 * S, 0.005 * S, 1, 2.6));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`tray_foot_${tag}`, footGeo, matWoodDark);
      foot.position.set(sx * (L.trayW * 0.5 - 0.038 * S), (L.footH + 0.006 * S) * 0.5, sz * (L.trayD * 0.5 - 0.038 * S));
      animGroup.add(foot);

      const corner = makeMesh(`tray_corner_${tag}`, cornerGeo, matBrass);
      corner.position.set(sx * (L.trayW * 0.5 - 0.011 * S), L.footH + L.trayH * 0.5, sz * (L.trayD * 0.5 - 0.011 * S));
      animGroup.add(corner);

      const rivet = makeMesh(`tray_rivet_${tag}`, rivetGeo, matBrass);
      rivet.position.set(sx * (L.trayW * 0.5 - 0.013 * S), L.trayTopY + 0.003 * S, sz * (L.trayD * 0.5 - 0.013 * S));
      animGroup.add(rivet);
    }

    const gripGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.016 * S, 0.11 * S, 0.004 * S, 1, 2.4));
    const grip = makeMesh(`tray_side_handle_${sx > 0 ? 'l' : 'r'}`, gripGeo, matBrass);
    grip.position.set(sx * (L.trayW * 0.5 + 0.004 * S), L.footH + L.trayH * 0.5, 0);
    animGroup.add(grip);
    gripGeo.dispose();
  }
  footGeo.dispose();
  cornerGeo.dispose();
  rivetGeo.dispose();

  const frontPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.024 * S, 0.010 * S, 0.003 * S, 1, 2.5));
  const frontPlate = markNamedPart(makeMesh('tray_front_plate', frontPlateGeo, matBrass));
  frontPlate.position.set(0, L.footH + L.trayH * 0.5, L.trayD * 0.5 + 0.003 * S);
  animGroup.add(frontPlate);
  frontPlateGeo.dispose();

  const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.010 * S, 0)));
  const frontGem = markNamedPart(makeMesh('tray_emblem_gem', gemGeo, matGem, false));
  frontGem.position.set(0, L.trayTopY + 0.003 * S, L.trayD * 0.5 - L.frameBorder * 0.5);
  frontGem.rotation.set(0, Math.PI * 0.25, 0);
  animGroup.add(frontGem);
  gemGeo.dispose();

  const rearBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.trayW * 0.42, 0.018 * S, 0.010 * S, 0.003 * S, 1, 2.4));
  const rearBar = makeMesh('tray_rear_bar', rearBarGeo, matBrass);
  rearBar.position.set(0, L.footH + L.trayH * 0.5, -L.trayD * 0.5 - 0.003 * S);
  animGroup.add(rearBar);
  rearBarGeo.dispose();

  const matNameDecal = makeCanvasDecal('mat_tangram_name_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B1B10';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('TANGRAM 7', w * 0.5, h * 0.52, w - 36);
  }, { width: 256, height: 80, roughness: 0.30, metalness: 0.22 });
  mountSurfaceDecal('tray_front_nameplate_decal', frontPlate, matNameDecal, [0.118 * S, 0.017 * S], {
    face: '+z',
    surfaceOffset: 0.0025 * S,
    parent: animGroup
  });

  const insetConvexPoly = (pts, margin) => {
    const n = pts.length;
    const lines = [];
    for (let i = 0; i < n; i++) {
      const a = pts[i];
      const b = pts[(i + 1) % n];
      const dx = b[0] - a[0];
      const dy = b[1] - a[1];
      const len = Math.hypot(dx, dy) || 1;
      const nx = -dy / len;
      const ny = dx / len;
      const c = nx * (a[0] + nx * margin) + ny * (a[1] + ny * margin);
      lines.push({ nx, ny, c });
    }
    const out = [];
    for (let i = 0; i < n; i++) {
      const l1 = lines[(i + n - 1) % n];
      const l2 = lines[i];
      const det = l1.nx * l2.ny - l1.ny * l2.nx;
      if (Math.abs(det) < 1e-6) {
        out.push([pts[i][0], pts[i][1]]);
      } else {
        out.push([
          (l1.c * l2.ny - l1.ny * l2.c) / det,
          (l1.nx * l2.c - l1.c * l2.nx) / det
        ]);
      }
    }
    return out;
  };

  const puzzleSpan = L.innerSpan - 0.012 * S;
  const tileGap = 0.0042 * S;
  const TAN_SHAPES = [
    { name: 'tan_large_triangle_1', pts: [[-0.5, -0.5], [0.5, -0.5], [0, 0]] },
    { name: 'tan_large_triangle_2', pts: [[-0.5, -0.5], [0, 0], [-0.5, 0.5]] },
    { name: 'tan_medium_triangle', pts: [[0, 0.5], [0.5, 0], [0.5, 0.5]] },
    { name: 'tan_square', pts: [[0, 0], [0.25, -0.25], [0.5, 0], [0.25, 0.25]] },
    { name: 'tan_small_triangle_1', pts: [[0.25, -0.25], [0.5, -0.5], [0.5, 0]] },
    { name: 'tan_small_triangle_2', pts: [[-0.25, 0.25], [0, 0], [0.25, 0.25]] },
    { name: 'tan_parallelogram', pts: [[-0.5, 0.5], [-0.25, 0.25], [0.25, 0.25], [0, 0.5]] }
  ];

  TAN_SHAPES.forEach((shape, idx) => {
    const scaled = shape.pts.map(([u, v]) => [u * puzzleSpan, v * puzzleSpan]);
    const inset = insetConvexPoly(scaled, tileGap);
    const tileGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(inset, L.tileH, 0.0028 * S, {
      axis: 'y',
      cornerRadius: 0.003 * S,
      bevelSegments: 2
    }));
    const tileMesh = markNamedPart(makeMesh(shape.name, tileGeo, tileMats[idx]));
    tileMesh.position.set(0, L.tileCenterY, 0);
    animGroup.add(tileMesh);
    tileGeo.dispose();
  });

  if (L.hasChallengeCards) {
    const rackW = L.trayW * 0.78;
    const rackH = 0.026 * S;
    const rackD = L.frameBorder * 0.86;
    const rackZ = -L.trayD * 0.5 + L.frameBorder * 0.5;
    const rackGeo = bakeConvexEdgeHighlight(makeRoundedBox(rackW, rackH, rackD, 0.004 * S, 1, 2.4));
    const rackMesh = markNamedPart(makeMesh('tangram_card_rack', rackGeo, matWoodDark));
    rackMesh.position.set(0, L.trayTopY + rackH * 0.5 - 0.006 * S, rackZ);
    animGroup.add(rackMesh);
    rackGeo.dispose();

    const pegGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.032 * S, 0.012 * S, 0.003 * S, 1, 2.4));
    for (const sx of [-1, 1]) {
      const peg = makeMesh(`card_rack_clip_${sx > 0 ? 'l' : 'r'}`, pegGeo, matBrass);
      peg.position.set(sx * (rackW * 0.42), L.trayTopY + rackH * 0.72, rackZ + 0.004 * S);
      animGroup.add(peg);
    }
    pegGeo.dispose();

    const makePatternDecal = (decalName, title, polyList) => makeCanvasDecal(decalName, (ctx2d, w, h) => {
      ctx2d.fillStyle = pal.cardPaper;
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#6E4726';
      ctx2d.lineWidth = 8;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = '#3A414A';
      polyList.forEach((poly) => {
        ctx2d.beginPath();
        poly.forEach(([px, py], i) => {
          if (i === 0) ctx2d.moveTo(px * w, py * h);
          else ctx2d.lineTo(px * w, py * h);
        });
        ctx2d.closePath();
        ctx2d.fill();
      });
      ctx2d.fillStyle = '#5A3A22';
      ctx2d.font = 'bold 26px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText(title, w * 0.5, h * 0.87, w - 44);
    }, { width: 256, height: 320, roughness: 0.62, metalness: 0.0 });

    const cardSpecs = [
      {
        id: 'card_cat',
        xOff: -L.cardW * 0.60,
        title: 'CAT PUZZLE',
        polys: [
          [[0.36, 0.20], [0.46, 0.34], [0.32, 0.34]],
          [[0.64, 0.20], [0.68, 0.34], [0.54, 0.34]],
          [[0.34, 0.34], [0.66, 0.34], [0.50, 0.50]],
          [[0.32, 0.52], [0.68, 0.52], [0.50, 0.74]],
          [[0.64, 0.66], [0.80, 0.56], [0.84, 0.64], [0.68, 0.74]]
        ]
      },
      {
        id: 'card_swan',
        xOff: L.cardW * 0.60,
        title: 'SWAN PUZZLE',
        polys: [
          [[0.56, 0.18], [0.70, 0.24], [0.58, 0.30]],
          [[0.52, 0.24], [0.60, 0.28], [0.54, 0.52], [0.46, 0.48]],
          [[0.22, 0.52], [0.68, 0.52], [0.56, 0.74], [0.30, 0.74]],
          [[0.26, 0.34], [0.48, 0.52], [0.22, 0.52]]
        ]
      }
    ];

    const cardGeo = makeRoundedBox(L.cardW, L.cardH, L.cardT, 0.002 * S, 1, 2.2);
    cardSpecs.forEach((spec) => {
      const cardMesh = markNamedPart(makeMesh(`tangram_${spec.id}`, cardGeo, matCardBase));
      cardMesh.position.set(spec.xOff, L.trayTopY + rackH * 0.35 + L.cardH * 0.46, rackZ);
      cardMesh.rotation.x = -0.18;
      animGroup.add(cardMesh);

      const decMat = makePatternDecal(`mat_${spec.id}_decal`, spec.title, spec.polys);
      mountSurfaceDecal(`${spec.id}_front_art`, cardMesh, decMat, [L.cardW * 0.90, L.cardH * 0.90], {
        face: '+z',
        surfaceOffset: 0.0018 * S,
        parent: cardMesh
      });
    });
    cardGeo.dispose();
  }

  addSocket('pickup_center', animGroup, [0, L.trayTopY * 0.5, 0], [0, 0, 0], {
    provides: 'pickup'
  });

  addAutoCollider(animGroup, {
    name: 'col_tangram_tray',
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