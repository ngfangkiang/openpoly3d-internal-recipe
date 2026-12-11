// Asset: small_chess_pawn | Pack: boardgame_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Staunton vinyl-chibi chess pawn (felt pad -> weighted metal rim -> turned lathe body -> collar -> finial orb + optional coronet & board tile)

export const meta = {
  id: 'small_chess_pawn',
  name: 'Small Chess Pawn',
  pack: 'boardgame_pack',
  archetype: 'loot_pickup',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.16,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['collectible_pickup', 'boardgame_piece', 'customizable_colorway'],
  sceneTags: ['chess', 'pawn', 'boardgame', 'tabletop', 'strategy', 'pickup', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center grasp anchor for picking up or placing the chess pawn on a board square'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'ivory_brass',
      options: ['ivory_brass', 'obsidian_gold', 'walnut_copper']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bodyHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.34,
      min: 0.28,
      max: 0.46,
      step: 0.02
    },
    hasCrownRing: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasBoardTile: {
      type: 'boolean',
      group: 'structure',
      default: false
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
      max: 1.3,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Ivory Royal Pawn',
      values: { colorway: 'ivory_brass', accentColor: '', bodyHeight: 0.34, hasCrownRing: true, hasBoardTile: false, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Classic Minimal Pawn',
      values: { colorway: 'walnut_copper', accentColor: '', bodyHeight: 0.28, hasCrownRing: false, hasBoardTile: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Plinth Champion',
      values: { colorway: 'obsidian_gold', accentColor: '', bodyHeight: 0.44, hasCrownRing: true, hasBoardTile: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Arcane Twilight Pawn',
      values: { colorway: 'obsidian_gold', accentColor: '#00E5FF', bodyHeight: 0.36, hasCrownRing: true, hasBoardTile: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Tall Plinth Walnut Pawn',
      values: { colorway: 'walnut_copper', accentColor: '#FF9E2C', bodyHeight: 0.42, hasCrownRing: false, hasBoardTile: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'chess_knight_piece',
    'chess_king_piece',
    'checkered_chess_board',
    'tabletop_chess_clock'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, lodSeg, strictLayout, inferPropVfxRoleProfile,
    mountPivotAtLocal, makeMat, makeMesh,
    makeLatheProfile, makeRoundedBox, makeBeveledExtrude, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['ivory_brass', 'obsidian_gold', 'walnut_copper'], 'ivory_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bodyHeight = clamp(options.bodyHeight, 0.28, 0.46, 0.34);
  const hasCrownRing = options.hasCrownRing !== undefined ? Boolean(options.hasCrownRing) : true;
  const hasBoardTile = Boolean(options.hasBoardTile);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.8, 1.3, 1.0);

  setAppliedOptions({
    colorway, accentColor, bodyHeight, hasCrownRing, hasBoardTile, nightMode, scale: S
  });

  const roleProfile = inferPropVfxRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    rarity: colorway === 'obsidian_gold' ? 'epic' : 'rare'
  });

  const PALETTES = {
    ivory_brass:   { body: '#EFE5D1', trim: '#D4A24C', felt: '#2E6F40', tile: '#3A414A', gem: '#2F6FD6', decalBg: '#23324A' },
    obsidian_gold: { body: '#2E333B', trim: '#E6B84C', felt: '#8F2938', tile: '#DCD3C2', gem: '#00E5FF', decalBg: '#1D222B' },
    walnut_copper: { body: '#8B5A32', trim: '#C87D4B', felt: '#3B6E4C', tile: '#E6DCC8', gem: '#FF9E2C', decalBg: '#4A2E1A' }
  };
  const pal = PALETTES[colorway] || PALETTES.ivory_brass;
  const gemHex = resolveHex(accentColor, pal.gem);

  const tileH = 0.028 * S;
  const baseY = hasBoardTile ? tileH - 0.002 * S : 0;
  const feltH = 0.012 * S;
  const rimH = 0.018 * S;
  const rBase = 0.088 * S;
  const bodyH = bodyHeight * S;
  const rHead = 0.056 * S;
  const headCenterY = bodyH - rHead * 1.02;
  const neckY = headCenterY - rHead * 0.78;
  const collarY = neckY - 0.022 * S;
  const stemSpan = collarY - (feltH + rimH);
  const pedestalTopY = feltH + rimH + stemSpan * 0.24;
  const waistY = feltH + rimH + stemSpan * 0.56;
  const rCollar = 0.058 * S;
  const rNeck = 0.032 * S;
  const rWaist = 0.036 * S;
  const rMedallion = 0.024 * S;
  const tileW = rBase * 2.85;
  const crownTopY = headCenterY + rHead * 0.96;

  const L = strictLayout({
    S, tileH, tileW, baseY, feltH, rimH, rBase, bodyH, rHead,
    headCenterY, neckY, collarY, pedestalTopY, waistY,
    rCollar, rNeck, rWaist, rMedallion, crownTopY
  });

  const matBody = makeMat('mat_pawn_body', 'primary_surface', {
    color: pal.body,
    roughness: colorway === 'walnut_copper' ? 0.54 : 0.44,
    metalness: 0.04,
    microKind: colorway === 'walnut_copper' ? 'wood' : 'stone',
    weathering: roleProfile.weatheringPreset
  });
  const matFelt = makeMat('mat_pawn_felt', 'cloth_accent', {
    color: pal.felt,
    roughness: 0.88,
    metalness: 0.0,
    microKind: 'cloth_fold'
  });
  const matMetal = makeMat('mat_pawn_metal', 'metal_hardware', {
    color: pal.trim,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matTile = makeMat('mat_pawn_tile', 'stone_mineral', {
    color: pal.tile,
    roughness: 0.62,
    metalness: 0.04,
    microKind: 'stone'
  });
  const matGem = makeMat('mat_pawn_gem', 'emissive_core', {
    color: gemHex,
    roughness: 0.12,
    metalness: 0.16,
    emissive: gemHex,
    emissiveIntensity: nightMode ? 1.35 : 0.22,
    dayEmissive: gemHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: gemHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.ivory_brass;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_pawn_body) matByName.mat_pawn_body.color.set(p.body);
    if (matByName.mat_pawn_felt) matByName.mat_pawn_felt.color.set(p.felt);
    if (matByName.mat_pawn_metal) matByName.mat_pawn_metal.color.set(p.trim);
    if (matByName.mat_pawn_tile) matByName.mat_pawn_tile.color.set(p.tile);
    if (matByName.mat_pawn_gem) {
      matByName.mat_pawn_gem.color.set(gHex);
      setDayEmissive(matByName.mat_pawn_gem, gHex, 0.22);
      setNightEmissive(matByName.mat_pawn_gem, gHex, 1.35);
    }
  });

  const latheSegs = lodSeg(20, 12);
  const ringSegs = lodSeg(16, 10);

  let tileMesh = null;
  if (hasBoardTile) {
    const tileGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.tileW, L.tileH, L.tileW, 0.007 * S, 2, 2.5));
    tileMesh = markNamedPart(makeMesh('pawn_board_tile', tileGeo, matTile));
    tileMesh.position.set(0, L.tileH * 0.5, 0);
    animGroup.add(tileMesh);
    tileGeo.dispose();

    const tileTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.tileW + 0.014 * S, L.tileH * 0.52, L.tileW + 0.014 * S, 0.005 * S, 1, 2.8));
    const tileTrim = makeMesh('pawn_tile_border', tileTrimGeo, matMetal);
    tileTrim.position.set(0, L.tileH * 0.28, 0);
    animGroup.add(tileTrim);
    tileTrimGeo.dispose();

    const matTileCoord = makeCanvasDecal('mat_pawn_tile_coord', (ctx2d, w, h) => {
      ctx2d.clearRect(0, 0, w, h);
      ctx2d.strokeStyle = pal.trim;
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = pal.trim;
      ctx2d.font = 'bold 58px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('E2', w * 0.5, h * 0.54, w - 32);
    }, { width: 128, height: 128, roughness: 0.36, metalness: 0.28 });

    mountSurfaceDecal('pawn_tile_coord_decal', tileMesh, matTileCoord, [0.042 * S, 0.042 * S], {
      face: '+y',
      offsetUV: [L.rBase * 1.06, -L.rBase * 1.06],
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }

  const feltGeo = makeLatheProfile([
    [0, 0],
    [L.rBase * 0.94, 0],
    [L.rBase * 0.96, L.feltH * 0.5],
    [L.rBase * 0.92, L.feltH],
    [0, L.feltH]
  ], ringSegs);
  const feltMesh = markNamedPart(makeMesh('pawn_felt_pad', feltGeo, matFelt));
  feltMesh.position.y = L.baseY;
  animGroup.add(feltMesh);
  feltGeo.dispose();

  const rimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.feltH - 0.002 * S],
    [L.rBase * 0.98, L.feltH - 0.002 * S],
    [L.rBase * 1.03, L.feltH + L.rimH * 0.45],
    [L.rBase * 0.99, L.feltH + L.rimH],
    [0, L.feltH + L.rimH]
  ], latheSegs));
  const rimMesh = markNamedPart(makeMesh('pawn_base_rim', rimGeo, matMetal));
  rimMesh.position.y = L.baseY;
  animGroup.add(rimMesh);
  rimGeo.dispose();

  const bodyGeo = makeLatheProfile([
    [0, L.feltH + 0.004 * S],
    [L.rBase * 0.94, L.feltH + 0.004 * S],
    [L.rBase * 0.95, L.feltH + L.rimH],
    [L.rBase * 0.87, L.feltH + L.rimH + 0.014 * S],
    [L.rBase * 0.76, L.pedestalTopY],
    [L.rBase * 0.60, L.pedestalTopY + 0.016 * S],
    [L.rWaist * 1.18, L.waistY - 0.020 * S],
    [L.rWaist, L.waistY],
    [L.rWaist * 0.92, L.collarY - 0.018 * S],
    [L.rCollar * 0.92, L.collarY],
    [L.rNeck, L.neckY],
    [L.rNeck * 0.84, L.neckY + 0.016 * S],
    [0, L.neckY + 0.016 * S]
  ], latheSegs);
  const bodyMesh = markNamedPart(makeMesh('pawn_body_lathe', bodyGeo, matBody));
  bodyMesh.position.y = L.baseY;
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  const headPairs = [];
  const headSteps = 12;
  for (let i = 0; i <= headSteps; i++) {
    const phi = -Math.PI * 0.5 + (i / headSteps) * Math.PI;
    const r = i === 0 || i === headSteps ? 0 : Math.cos(phi) * L.rHead;
    const y = L.headCenterY + Math.sin(phi) * L.rHead * 0.97;
    headPairs.push([r, y]);
  }
  const headGeo = makeLatheProfile(headPairs, latheSegs);
  const headMesh = markNamedPart(makeMesh('pawn_head_orb', headGeo, matBody));
  headMesh.position.y = L.baseY;
  animGroup.add(headMesh);
  headGeo.dispose();

  const baseFilletGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rBase * 0.72, L.pedestalTopY - 0.006 * S],
    [L.rBase * 0.83, L.pedestalTopY - 0.001 * S],
    [L.rBase * 0.83, L.pedestalTopY + 0.008 * S],
    [L.rBase * 0.64, L.pedestalTopY + 0.013 * S]
  ], ringSegs));
  const baseFillet = makeMesh('pawn_base_fillet_ring', baseFilletGeo, matMetal);
  baseFillet.position.y = L.baseY;
  animGroup.add(baseFillet);
  baseFilletGeo.dispose();

  const waistBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rWaist * 0.96, L.waistY - 0.010 * S],
    [L.rWaist * 1.18, L.waistY - 0.005 * S],
    [L.rWaist * 1.18, L.waistY + 0.005 * S],
    [L.rWaist * 0.96, L.waistY + 0.010 * S]
  ], ringSegs));
  const waistBand = makeMesh('pawn_waist_band', waistBandGeo, matMetal);
  waistBand.position.y = L.baseY;
  animGroup.add(waistBand);
  waistBandGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rNeck * 0.90, L.collarY - 0.010 * S],
    [L.rCollar * 1.08, L.collarY - 0.004 * S],
    [L.rCollar * 1.10, L.collarY + 0.005 * S],
    [L.rNeck * 0.94, L.collarY + 0.012 * S]
  ], latheSegs));
  const collarMesh = markNamedPart(makeMesh('pawn_collar_ring', collarGeo, matMetal));
  collarMesh.position.y = L.baseY;
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const capGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.crownTopY - 0.006 * S],
    [L.rHead * 0.42, L.crownTopY - 0.006 * S],
    [L.rHead * 0.36, L.crownTopY + 0.006 * S],
    [0, L.crownTopY + 0.009 * S]
  ], ringSegs));
  const capMesh = makeMesh('pawn_head_crown_cap', capGeo, matMetal);
  capMesh.position.y = L.baseY;
  animGroup.add(capMesh);
  capGeo.dispose();

  const octPts = [];
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
    octPts.push([Math.cos(a) * L.rMedallion, Math.sin(a) * L.rMedallion]);
  }
  const frontBezelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(octPts, 0.014 * S, 0.003 * S, {
    axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1
  }));
  const frontBezel = markNamedPart(makeMesh('pawn_front_shield_bezel', frontBezelGeo, matMetal));
  frontBezel.position.set(0, L.baseY + L.feltH + L.rimH + 0.018 * S, L.rBase * 0.80);
  animGroup.add(frontBezel);

  const backBezel = makeMesh('pawn_back_mark_bezel', frontBezelGeo, matMetal);
  backBezel.scale.set(0.76, 0.76, 0.85);
  backBezel.position.set(0, L.baseY + L.feltH + L.rimH + 0.018 * S, -L.rBase * 0.80);
  animGroup.add(backBezel);
  frontBezelGeo.dispose();

  const matCrestDecal = makeCanvasDecal('mat_pawn_crest_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.decalBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.trim;
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = pal.trim;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.36, w * 0.13, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.34, h * 0.72);
    ctx2d.lineTo(w * 0.66, h * 0.72);
    ctx2d.lineTo(w * 0.57, h * 0.48);
    ctx2d.lineTo(w * 0.43, h * 0.48);
    ctx2d.closePath();
    ctx2d.fill();
  }, { width: 256, height: 256, roughness: 0.32, metalness: 0.24, clipCircle: true });

  mountSurfaceDecal('pawn_front_crest_decal', frontBezel, matCrestDecal, [L.rMedallion * 1.48, L.rMedallion * 1.48], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const backGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.010 * S, 0)));
  const backGem = makeMesh('pawn_back_gem', backGemGeo, matGem, false);
  backGem.position.set(0, L.baseY + L.feltH + L.rimH + 0.018 * S, -L.rBase * 0.80 - 0.008 * S);
  animGroup.add(backGem);
  backGemGeo.dispose();

  const studGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);
  for (let i = 0; i < 4; i++) {
    const a = (i * 0.5 + 0.25) * Math.PI;
    const stud = makeMesh(`pawn_base_stud_${i + 1}`, studGeo, matMetal);
    stud.position.set(Math.cos(a) * L.rBase * 1.00, L.baseY + L.feltH + L.rimH * 0.50, Math.sin(a) * L.rBase * 1.00);
    animGroup.add(stud);
  }
  studGeo.dispose();

  const beadGeo = new THREE.SphereGeometry(0.006 * S, 8, 6);
  for (let i = 0; i < 4; i++) {
    const a = i * Math.PI * 0.5;
    const bead = makeMesh(`pawn_collar_bead_${i + 1}`, beadGeo, matMetal);
    bead.position.set(Math.cos(a) * L.rCollar * 0.96, L.baseY + L.collarY - 0.008 * S, Math.sin(a) * L.rCollar * 0.96);
    animGroup.add(bead);
  }
  beadGeo.dispose();

  if (hasCrownRing) {
    const coronetY = L.baseY + L.headCenterY + L.rHead * 0.68;
    const rCoronet = L.rHead * 0.72;
    const coronetGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [rCoronet * 0.84, 0],
      [rCoronet * 1.04, 0.003 * S],
      [rCoronet * 1.08, 0.018 * S],
      [rCoronet * 0.88, 0.020 * S]
    ], ringSegs));
    const coronet = markNamedPart(makeMesh('pawn_coronet_band', coronetGeo, matMetal));
    coronet.position.y = coronetY;
    animGroup.add(coronet);
    coronetGeo.dispose();

    const pipGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.008 * S, 0)));
    for (let i = 0; i < 4; i++) {
      const a = (i * 0.5 + 0.25) * Math.PI;
      const pip = makeMesh(`pawn_coronet_pip_${i + 1}`, pipGeo, matMetal);
      pip.position.set(Math.cos(a) * rCoronet * 0.98, coronetY + 0.020 * S, Math.sin(a) * rCoronet * 0.98);
      animGroup.add(pip);
    }
    pipGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.baseY + L.crownTopY + 0.016 * S, 0], {
      role: 'energy_core',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [-360, 360] },
      idleMotion: { spinRpm: 16, spinAxis: 'y' }
    }));
    const crownGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 0)));
    const crownGem = markNamedPart(makeMesh('pawn_crown_gem', crownGemGeo, matGem, false));
    crownGem.scale.set(0.88, 1.22, 0.88);
    corePivot.add(crownGem);
    crownGemGeo.dispose();
  }

  addSocket('pickup_center', animGroup, [0, L.baseY + L.bodyH * 0.52, 0], [0, 0, 0], {
    provides: 'pickup'
  });

  addAutoCollider(animGroup, {
    name: 'col_pawn_body',
    type: 'capsule',
    axis: 'y',
    parentNode: animGroup,
    layer: 'pickup'
  });
  if (tileMesh) {
    addAutoCollider(tileMesh, {
      name: 'col_pawn_tile',
      type: 'box',
      parentNode: animGroup,
      layer: 'pickup'
    });
  }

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