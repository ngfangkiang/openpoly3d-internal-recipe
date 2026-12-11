// Asset: miniature_army_map_tokens | Pack: boardgame_pack | OpenPoly3D V1.0 Recipe
// Tabletop war-room tray with miniature artillery, cavalry, infantry, bastion, and command banner tokens.
export const meta = {
  id: 'miniature_army_map_tokens',
  name: 'Miniature Army Map Tokens',
  pack: 'boardgame_pack',
  archetype: 'loot_pickup',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.34,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['collectible_pickup', 'boardgame_piece', 'tactical_token_set', 'customizable_colorway'],
  sceneTags: ['boardgame', 'miniature', 'army', 'tokens', 'map', 'tactics', 'strategy', 'tabletop', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center pickup anchor for carrying or placing the miniature army map token tray'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'imperial_crimson',
      options: ['imperial_crimson', 'royal_azure', 'jade_vanguard']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    trayWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.56,
      min: 0.46,
      max: 0.68,
      step: 0.02
    },
    hasCommandBanner: {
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
      label: 'Imperial War-Room Set',
      values: { colorway: 'imperial_crimson', accentColor: '', trayWidth: 0.56, hasCommandBanner: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Skirmish Tray',
      values: { colorway: 'royal_azure', accentColor: '', trayWidth: 0.46, hasCommandBanner: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Campaign Command',
      values: { colorway: 'jade_vanguard', accentColor: '', trayWidth: 0.68, hasCommandBanner: true, nightMode: false, scale: 1.22 }
    },
    night_or_state: {
      label: 'Luminous Night Tactics',
      values: { colorway: 'royal_azure', accentColor: '#00E5FF', trayWidth: 0.58, hasCommandBanner: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Field Token Set',
      values: { colorway: 'imperial_crimson', accentColor: '#FF9E2C', trayWidth: 0.62, hasCommandBanner: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'war_table_map_scroll',
    'wooden_strategy_dice_cup',
    'brass_tactical_compass',
    'miniature_castle_keep_token'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    inferPropVfxRoleProfile, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeBeveledExtrude, makeSubdividedSheet, makeTaperedTube, makeFaceted,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['imperial_crimson', 'royal_azure', 'jade_vanguard'], 'imperial_crimson');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const trayWidth = clamp(options.trayWidth, 0.46, 0.68, 0.56);
  const hasCommandBanner = options.hasCommandBanner !== undefined ? Boolean(options.hasCommandBanner) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, trayWidth, hasCommandBanner, nightMode, scale: scaleVal
  });

  const roleProfile = inferPropVfxRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: 'loot_pickup', sceneTags: meta.sceneTags
  });

  const PALETTES = {
    imperial_crimson: { wood: '#7E4F2C', darkWood: '#52321C', faction: '#C93B4B', felt: '#D9C398', stone: '#7C8591', brass: '#D8A64A', iron: '#3A414A', gem: '#FF9E2C' },
    royal_azure:      { wood: '#6E4A2E', darkWood: '#462D1A', faction: '#2F6FD6', felt: '#D2C8AE', stone: '#838C98', brass: '#C9CDD6', iron: '#343B46', gem: '#00E5FF' },
    jade_vanguard:    { wood: '#875A34', darkWood: '#55371E', faction: '#3B8C5A', felt: '#DCCAA0', stone: '#78827E', brass: '#E0B252', iron: '#3B423F', gem: '#56E39F' }
  };
  const pal = PALETTES[colorway] || PALETTES.imperial_crimson;
  const gemHex = resolveHex(accentColor, pal.gem);

  const S = scaleVal;
  const trayW = trayWidth * S;
  const trayD = 0.40 * S;
  const trayH = 0.052 * S;
  const wallT = 0.032 * S;
  const recessD = 0.026 * S;
  const innerW = trayW - wallT * 2;
  const innerD = trayD - wallT * 2;
  const halfIW = innerW * 0.5;
  const halfID = innerD * 0.5;
  const cavityFloorY = trayH - recessD;
  const matThick = 0.008 * S;
  const matTopY = cavityFloorY + matThick;
  const tokenBaseY = matTopY - 0.003 * S;
  const rCannon = 0.054 * S;
  const rKnight = 0.052 * S;
  const rTower = 0.045 * S;
  const rInf = 0.043 * S;
  const rBanner = 0.042 * S;
  const rObj = 0.029 * S;
  const cannonX = -halfIW * 0.54;
  const cannonZ = halfID * 0.46;
  const knightX = halfIW * 0.54;
  const knightZ = halfID * 0.46;
  const towerX = halfIW * 0.60;
  const towerZ = -halfID * 0.48;
  const infX = -halfIW * 0.60;
  const infZ = -halfID * 0.48;
  const bannerZ = -halfID * 0.52;
  const objZ = halfID * 0.14;
  const dieZ = halfID * 0.68;

  const L = strictLayout({
    S, trayW, trayD, trayH, wallT, recessD, innerW, innerD, halfIW, halfID,
    cavityFloorY, matThick, matTopY, tokenBaseY,
    rCannon, rKnight, rTower, rInf, rBanner, rObj,
    cannonX, cannonZ, knightX, knightZ, towerX, towerZ, infX, infZ, bannerZ, objZ, dieZ,
    hasCommandBanner
  });

  const matWood = makeMat('mat_tray_wood', 'wood_natural', { color: pal.wood, roughness: 0.74, metalness: 0.02, weathering: roleProfile.weatheringPreset });
  const matDarkWood = makeMat('mat_token_wood', 'wood_natural', { color: pal.darkWood, roughness: 0.70, metalness: 0.03 });
  const matMapFelt = makeMat('mat_map_felt', 'cloth_accent', { color: pal.felt, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold' });
  const matFaction = makeMat('mat_faction_vinyl', 'primary_surface', { color: pal.faction, roughness: 0.44, metalness: 0.06 });
  const matCream = makeMat('mat_token_cream', 'secondary_trim', { color: '#F3E8D2', roughness: 0.48, metalness: 0.04 });
  const matStone = makeMat('mat_bastion_stone', 'stone_mineral', { color: pal.stone, roughness: 0.84, metalness: 0.02 });
  const matBrass = makeMat('mat_token_brass', 'metal_hardware', { color: pal.brass, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90 });
  const matIron = makeMat('mat_token_iron', 'metal_hardware', { color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86 });
  const matGem = makeMat('mat_tactical_gem', 'emissive_core', {
    color: gemHex, roughness: 0.12, metalness: 0.16,
    emissive: gemHex, emissiveIntensity: nightMode ? 1.38 : 0.24,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.24,
    nightEmissive: gemHex, nightEmissiveIntensity: 1.38,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.imperial_crimson;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_tray_wood) matByName.mat_tray_wood.color.set(p.wood);
    if (matByName.mat_token_wood) matByName.mat_token_wood.color.set(p.darkWood);
    if (matByName.mat_map_felt) matByName.mat_map_felt.color.set(p.felt);
    if (matByName.mat_faction_vinyl) matByName.mat_faction_vinyl.color.set(p.faction);
    if (matByName.mat_bastion_stone) matByName.mat_bastion_stone.color.set(p.stone);
    if (matByName.mat_token_brass) matByName.mat_token_brass.color.set(p.brass);
    if (matByName.mat_token_iron) matByName.mat_token_iron.color.set(p.iron);
    if (matByName.mat_tactical_gem) {
      matByName.mat_tactical_gem.color.set(gHex);
      setDayEmissive(matByName.mat_tactical_gem, gHex, 0.24);
      setNightEmissive(matByName.mat_tactical_gem, gHex, 1.38);
    }
  });

  // 1. Primary Tray & Recessed Map Floor
  const trayGeo = makeRecessedPanel(L.trayW, L.trayH, L.trayD, L.wallT, L.recessD, 0.009 * S, { upAxis: '+y' });
  const trayMesh = markNamedPart(makeMesh('token_tray_base', trayGeo, matWood));
  trayMesh.position.set(0, L.trayH * 0.5, 0);
  animGroup.add(trayMesh);
  trayGeo.dispose();

  const mapMatGeo = makeRoundedBox(L.innerW - 0.008 * S, L.matThick, L.innerD - 0.008 * S, 0.002 * S, 1, 2.5);
  const mapMatMesh = markNamedPart(makeMesh('tray_map_liner', mapMatGeo, matMapFelt));
  mapMatMesh.position.set(0, L.cavityFloorY + L.matThick * 0.5, 0);
  animGroup.add(mapMatMesh);
  mapMatGeo.dispose();

  const matMapDecal = makeCanvasDecal('mat_tactical_map_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#DFCBA2';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = 'rgba(110, 74, 42, 0.28)';
    ctx2d.lineWidth = 2;
    for (let x = 32; x < w; x += 48) {
      ctx2d.beginPath(); ctx2d.moveTo(x, 14); ctx2d.lineTo(x, h - 14); ctx2d.stroke();
    }
    for (let y = 32; y < h; y += 48) {
      ctx2d.beginPath(); ctx2d.moveTo(14, y); ctx2d.lineTo(w - 14, y); ctx2d.stroke();
    }
    ctx2d.strokeStyle = '#5D92A8';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.moveTo(20, h * 0.65);
    ctx2d.bezierCurveTo(w * 0.32, h * 0.52, w * 0.58, h * 0.78, w - 20, h * 0.34);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#9E3434';
    ctx2d.lineWidth = 4;
    ctx2d.setLineDash([12, 8]);
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.22, h * 0.72);
    ctx2d.quadraticCurveTo(w * 0.48, h * 0.42, w * 0.76, h * 0.28);
    ctx2d.stroke();
    ctx2d.setLineDash([]);
    ctx2d.strokeStyle = '#6E4726';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#52321C';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('SECTOR IV', w * 0.5, 38, w - 64);
  }, { width: 512, height: 384, roughness: 0.82, metalness: 0.02 });
  mountSurfaceDecal('tray_tactical_map', mapMatMesh, matMapDecal, [L.innerW * 0.92, L.innerD * 0.92], {
    face: '+y', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // Tray corner brass brackets, rivets, handles, front plaque & rear clasps
  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.trayH - 0.008 * S, 0.036 * S, 0.005 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.0055 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const br = makeMesh(`tray_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bracketGeo, matBrass);
      br.position.set(sx * (L.trayW * 0.5 - 0.013 * S), L.trayH * 0.5, sz * (L.trayD * 0.5 - 0.013 * S));
      animGroup.add(br);

      const rv = makeMesh(`tray_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      rv.position.set(sx * (L.trayW * 0.5 - 0.014 * S), L.trayH + 0.002 * S, sz * (L.trayD * 0.5 - 0.014 * S));
      animGroup.add(rv);
    }

    const handlePts = [
      [sx * (L.trayW * 0.5 - 0.004 * S), L.trayH * 0.52, -0.055 * S],
      [sx * (L.trayW * 0.5 + 0.018 * S), L.trayH * 0.52, -0.042 * S],
      [sx * (L.trayW * 0.5 + 0.018 * S), L.trayH * 0.52, 0.042 * S],
      [sx * (L.trayW * 0.5 - 0.004 * S), L.trayH * 0.52, 0.055 * S]
    ];
    const hGeo = makeTaperedTube(handlePts, 0.0055 * S, 12, 8);
    animGroup.add(makeMesh(`tray_handle_${sx > 0 ? 'l' : 'r'}`, hGeo, matBrass));
    hGeo.dispose();

    const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.028 * S, 0.012 * S, 0.003 * S, 1, 2.8));
    const clasp = makeMesh(`tray_rear_clasp_${sx > 0 ? 'l' : 'r'}`, claspGeo, matBrass);
    clasp.position.set(sx * L.trayW * 0.26, L.trayH * 0.52, -L.trayD * 0.5 - 0.003 * S);
    animGroup.add(clasp);
    claspGeo.dispose();
  }
  bracketGeo.dispose();
  rivetGeo.dispose();

  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.028 * S, 0.010 * S, 0.003 * S, 1, 2.8));
  const plaqueMesh = markNamedPart(makeMesh('tray_front_plaque', plaqueGeo, matBrass));
  plaqueMesh.position.set(0, L.trayH * 0.50, L.trayD * 0.5 + 0.003 * S);
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2814';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6BA5C';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);
    ctx2d.fillStyle = '#F6DF9E';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ARMY COMMAND', w * 0.5, h * 0.52, w - 24);
  }, { width: 256, height: 64, roughness: 0.30, metalness: 0.35 });
  mountSurfaceDecal('tray_plaque_label', plaqueMesh, matPlaqueDecal, [0.125 * S, 0.022 * S], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // Helper to build turned tabletop token pedestal with faction rim band
  const addTokenPlinth = (tag, cx, cz, rBase, plinthH) => {
    const pGeo = makeLatheProfile([
      [0, 0], [rBase, 0], [rBase, plinthH * 0.38], [rBase * 0.88, plinthH * 0.65],
      [rBase * 0.82, plinthH], [0, plinthH]
    ], 16);
    const pMesh = markNamedPart(makeMesh(`${tag}_plinth`, pGeo, matDarkWood));
    pMesh.position.set(cx, L.tokenBaseY, cz);
    animGroup.add(pMesh);
    pGeo.dispose();

    const bandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [rBase * 0.84, plinthH * 0.58], [rBase * 0.95, plinthH * 0.64],
      [rBase * 0.95, plinthH * 0.90], [rBase * 0.82, plinthH * 0.94]
    ], 16));
    const bandMesh = makeMesh(`${tag}_faction_band`, bandGeo, matFaction);
    bandMesh.position.set(cx, L.tokenBaseY, cz);
    animGroup.add(bandMesh);
    bandGeo.dispose();

    return L.tokenBaseY + plinthH;
  };

  // 2. Token 1: Field Artillery Cannon (Front-Left)
  const cannonTopY = addTokenPlinth('token_cannon', L.cannonX, L.cannonZ, L.rCannon, 0.018 * S);
  const cannonGroup = new THREE.Group();
  cannonGroup.name = 'token_cannon_group';
  cannonGroup.position.set(L.cannonX, cannonTopY, L.cannonZ);
  cannonGroup.rotation.y = 0.22 + (rand() - 0.5) * 0.08;
  animGroup.add(cannonGroup);

  const carriageGeo = makeRoundedBox(0.036 * S, 0.020 * S, 0.056 * S, 0.004 * S, 1, 2.4);
  const carriage = makeMesh('cannon_carriage', carriageGeo, matWood);
  carriage.position.set(0, 0.012 * S, -0.006 * S);
  cannonGroup.add(carriage);
  carriageGeo.dispose();

  const barrelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.042 * S], [0.008 * S, -0.042 * S], [0.006 * S, -0.036 * S],
    [0.015 * S, -0.030 * S], [0.013 * S, 0.018 * S], [0.016 * S, 0.034 * S],
    [0.011 * S, 0.038 * S], [0.007 * S, 0.036 * S], [0, 0.032 * S]
  ], 14));
  const barrel = markNamedPart(makeMesh('cannon_barrel', barrelGeo, matBrass));
  barrel.rotation.x = Math.PI * 0.5 - 0.24;
  barrel.position.set(0, 0.028 * S, 0.004 * S);
  cannonGroup.add(barrel);
  barrelGeo.dispose();

  const wheelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.005 * S], [0.018 * S, -0.005 * S], [0.018 * S, 0.005 * S], [0, 0.005 * S]
  ], 14));
  const hubGeo = new THREE.CylinderGeometry(0.006 * S, 0.006 * S, 0.014 * S, 8);
  for (const sx of [-1, 1]) {
    const wh = makeMesh(`cannon_wheel_${sx > 0 ? 'l' : 'r'}`, wheelGeo, matIron);
    wh.rotation.z = Math.PI * 0.5;
    wh.position.set(sx * 0.022 * S, 0.016 * S, 0.004 * S);
    cannonGroup.add(wh);

    const hb = makeMesh(`cannon_hub_${sx > 0 ? 'l' : 'r'}`, hubGeo, matBrass);
    hb.rotation.z = Math.PI * 0.5;
    hb.position.set(sx * 0.023 * S, 0.016 * S, 0.004 * S);
    cannonGroup.add(hb);
  }
  wheelGeo.dispose();
  hubGeo.dispose();

  // 3. Token 2: Cavalry Knight Bust (Front-Right)
  const knightTopY = addTokenPlinth('token_knight', L.knightX, L.knightZ, L.rKnight, 0.018 * S);
  const knightGroup = new THREE.Group();
  knightGroup.name = 'token_knight_group';
  knightGroup.position.set(L.knightX, knightTopY, L.knightZ);
  knightGroup.rotation.y = -0.34 + (rand() - 0.5) * 0.08;
  animGroup.add(knightGroup);

  const horseProfile = [
    [-0.022 * S, 0.0],
    [0.024 * S, 0.0],
    [0.020 * S, 0.028 * S],
    [0.032 * S, 0.056 * S],
    [0.018 * S, 0.072 * S],
    [0.006 * S, 0.084 * S],
    [-0.004 * S, 0.094 * S],
    [-0.014 * S, 0.080 * S],
    [-0.026 * S, 0.054 * S],
    [-0.028 * S, 0.024 * S]
  ];
  const horseGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(horseProfile, 0.026 * S, 0.005 * S, {
    axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 2
  }));
  const horseMesh = markNamedPart(makeMesh('knight_horse_bust', horseGeo, matCream));
  horseMesh.position.set(0, -0.002 * S, 0);
  knightGroup.add(horseMesh);
  horseGeo.dispose();

  const manePts = [
    [0, 0.084 * S, -0.006 * S],
    [0, 0.068 * S, -0.020 * S],
    [0, 0.044 * S, -0.028 * S],
    [0, 0.018 * S, -0.025 * S]
  ];
  const maneGeo = makeTaperedTube(manePts, [0.007 * S, 0.009 * S, 0.008 * S, 0.005 * S], 10, 6, { profile: 'ribbon', aspect: 1.5 });
  knightGroup.add(makeMesh('knight_mane_crest', maneGeo, matFaction));
  maneGeo.dispose();

  const collarRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0.018 * S, 0.004 * S], [0.027 * S, 0.006 * S], [0.027 * S, 0.015 * S], [0.018 * S, 0.017 * S]
  ], 14));
  knightGroup.add(makeMesh('knight_barding_collar', collarRingGeo, matBrass));
  collarRingGeo.dispose();

  // 4. Token 3: Bastion Watchtower Rook (Rear-Right)
  const towerTopY = addTokenPlinth('token_tower', L.towerX, L.towerZ, L.rTower, 0.018 * S);
  const towerGroup = new THREE.Group();
  towerGroup.name = 'token_tower_group';
  towerGroup.position.set(L.towerX, towerTopY, L.towerZ);
  animGroup.add(towerGroup);

  const keepGeo = makeLatheProfile([
    [0, 0], [0.032 * S, 0], [0.026 * S, 0.048 * S], [0.032 * S, 0.064 * S],
    [0.032 * S, 0.078 * S], [0.024 * S, 0.078 * S], [0, 0.074 * S]
  ], 14);
  towerGroup.add(markNamedPart(makeMesh('bastion_tower_body', keepGeo, matStone)));
  keepGeo.dispose();

  const merlonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.013 * S, 0.014 * S, 0.013 * S, 0.0025 * S, 1, 2.6));
  for (let i = 0; i < 4; i++) {
    const a = (i * Math.PI * 0.5) + Math.PI * 0.25;
    const m = makeMesh(`bastion_merlon_${i + 1}`, merlonGeo, matStone);
    m.position.set(Math.cos(a) * 0.023 * S, 0.082 * S, Math.sin(a) * 0.023 * S);
    m.rotation.y = -a;
    towerGroup.add(m);
  }
  merlonGeo.dispose();

  const towerTrimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0.025 * S, 0.056 * S], [0.033 * S, 0.058 * S], [0.033 * S, 0.065 * S], [0.025 * S, 0.067 * S]
  ], 14));
  towerGroup.add(makeMesh('bastion_brass_ring', towerTrimGeo, matBrass));
  towerTrimGeo.dispose();

  const beaconGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.012 * S, 0)));
  const beaconMesh = makeMesh('bastion_beacon_gem', beaconGeo, matGem, false);
  beaconMesh.position.set(0, 0.086 * S, 0);
  towerGroup.add(beaconMesh);
  beaconGeo.dispose();

  // 5. Token 4: Infantry Shield-Bearer Pawn (Rear-Left)
  const infTopY = addTokenPlinth('token_infantry', L.infX, L.infZ, L.rInf, 0.018 * S);
  const infGroup = new THREE.Group();
  infGroup.name = 'token_infantry_group';
  infGroup.position.set(L.infX, infTopY, L.infZ);
  infGroup.rotation.y = 0.28 + (rand() - 0.5) * 0.08;
  animGroup.add(infGroup);

  const pawnGeo = makeLatheProfile([
    [0, 0], [0.025 * S, 0], [0.022 * S, 0.016 * S], [0.015 * S, 0.044 * S],
    [0.020 * S, 0.050 * S], [0.011 * S, 0.056 * S], [0.019 * S, 0.070 * S],
    [0.017 * S, 0.084 * S], [0.008 * S, 0.092 * S], [0, 0.094 * S]
  ], 14);
  infGroup.add(markNamedPart(makeMesh('infantry_pawn_body', pawnGeo, matFaction)));
  pawnGeo.dispose();

  const helmGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0.016 * S, 0.072 * S], [0.023 * S, 0.074 * S], [0.021 * S, 0.084 * S], [0.012 * S, 0.094 * S], [0, 0.098 * S]
  ], 12));
  infGroup.add(makeMesh('infantry_helm_dome', helmGeo, matIron));
  helmGeo.dispose();

  const shieldPts = [
    [-0.016 * S, 0.022 * S], [0.016 * S, 0.022 * S], [0.015 * S, -0.006 * S], [0, -0.022 * S], [-0.015 * S, -0.006 * S]
  ];
  const shieldGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(shieldPts, 0.007 * S, 0.002 * S, {
    axis: 'z', cornerRadius: 0.003 * S, bevelSegments: 1
  }));
  const shield = makeMesh('infantry_kite_shield', shieldGeo, matCream);
  shield.position.set(-0.008 * S, 0.036 * S, 0.018 * S);
  shield.rotation.y = -0.18;
  infGroup.add(shield);
  shieldGeo.dispose();

  const bossGeo = new THREE.SphereGeometry(0.006 * S, 8, 6);
  const boss = makeMesh('infantry_shield_boss', bossGeo, matBrass);
  boss.position.set(-0.009 * S, 0.038 * S, 0.024 * S);
  infGroup.add(boss);
  bossGeo.dispose();

  const spearGeo = makeLatheProfile([
    [0, 0.006 * S], [0.003 * S, 0.006 * S], [0.003 * S, 0.108 * S],
    [0.007 * S, 0.114 * S], [0, 0.132 * S]
  ], 8);
  const spear = makeMesh('infantry_spear', spearGeo, matBrass);
  spear.position.set(0.018 * S, 0, 0.004 * S);
  infGroup.add(spear);
  spearGeo.dispose();

  // 6. Center Objective Crystal Marker (Animated core_pivot)
  const objTopY = addTokenPlinth('token_objective', 0, L.objZ, L.rObj, 0.014 * S);
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, objTopY + 0.024 * S, L.objZ], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.004 * S, bobHz: 0.85 }
  }));

  const objGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.017 * S, 0)));
  const objGem = makeMesh('objective_core_crystal', objGemGeo, matGem, false);
  objGem.scale.set(0.92, 1.38, 0.92);
  corePivot.add(objGem);
  objGemGeo.dispose();

  const objRingGeo = new THREE.TorusGeometry(0.022 * S, 0.0032 * S, 8, 16);
  const objRing = makeMesh('objective_brass_halo', objRingGeo, matBrass);
  objRing.rotation.x = Math.PI * 0.5;
  objRing.position.set(0, -0.012 * S, 0);
  corePivot.add(objRing);
  objRingGeo.dispose();

  // 7. Structure Toggle: Tall Command Banner Standard + Tactical War Die
  if (L.hasCommandBanner) {
    const bannerTopY = addTokenPlinth('token_banner', 0, L.bannerZ, L.rBanner, 0.020 * S);
    const bannerGroup = new THREE.Group();
    bannerGroup.name = 'token_banner_group';
    bannerGroup.position.set(0, bannerTopY, L.bannerZ);
    animGroup.add(bannerGroup);

    const poleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [0.012 * S, 0], [0.006 * S, 0.018 * S], [0.0045 * S, 0.215 * S],
      [0.010 * S, 0.222 * S], [0.005 * S, 0.232 * S], [0, 0.236 * S]
    ], 10));
    bannerGroup.add(markNamedPart(makeMesh('command_banner_pole', poleGeo, matBrass)));
    poleGeo.dispose();

    const barGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -0.056 * S], [0.006 * S, -0.052 * S], [0.004 * S, -0.044 * S],
      [0.004 * S, 0.044 * S], [0.006 * S, 0.052 * S], [0, 0.056 * S]
    ], 8));
    const crossbar = makeMesh('command_banner_crossbar', barGeo, matBrass);
    crossbar.rotation.z = Math.PI * 0.5;
    crossbar.position.set(0, 0.195 * S, 0.004 * S);
    bannerGroup.add(crossbar);
    barGeo.dispose();

    const flagGeo = makeSubdividedSheet(0.088 * S, 0.118 * S, 0.005 * S, {
      segX: 8, segY: 8, topWidthRatio: 1.0, bottomWidthRatio: 0.72, curveZ: 0.012 * S, pleatAmp: 0.003 * S, pleatCount: 2, centered: false
    });
    const flagMesh = markNamedPart(makeMesh('command_banner_cloth', flagGeo, matFaction));
    flagMesh.position.set(0, 0.193 * S, 0.006 * S);
    bannerGroup.add(flagMesh);
    flagGeo.dispose();

    const flagTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.086 * S, 0.010 * S, 0.009 * S, 0.002 * S, 1, 2.5));
    const flagTrim = makeMesh('command_banner_trim', flagTrimGeo, matBrass);
    flagTrim.position.set(0, 0.190 * S, 0.006 * S);
    bannerGroup.add(flagTrim);
    flagTrimGeo.dispose();

    const finialGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.013 * S, 0)));
    const finial = makeMesh('command_banner_finial', finialGeo, matGem, false);
    finial.position.set(0, 0.244 * S, 0);
    bannerGroup.add(finial);
    finialGeo.dispose();

    const dieSize = 0.026 * S;
    const dieGeo = bakeConvexEdgeHighlight(makeRoundedBox(dieSize, dieSize, dieSize, 0.004 * S, 2, 2.4));
    const dieMesh = markNamedPart(makeMesh('tactical_war_die', dieGeo, matCream));
    dieMesh.position.set(0, L.tokenBaseY + dieSize * 0.5, L.dieZ);
    dieMesh.rotation.y = 0.42;
    animGroup.add(dieMesh);
    dieGeo.dispose();

    const pipGeo = new THREE.SphereGeometry(0.0026 * S, 6, 6);
    for (const [pi, px, pz] of [[1, -0.006, -0.006], [2, 0.006, 0.006], [3, -0.006, 0.006], [4, 0.006, -0.006], [5, 0, 0]]) {
      const pip = makeMesh(`war_die_pip_${pi}`, pipGeo, matFaction);
      pip.position.set(px * S, dieSize * 0.5 + 0.0005 * S, pz * S);
      dieMesh.add(pip);
    }
    pipGeo.dispose();
  }

  addSocket('pickup_center', animGroup, [0, L.trayH * 0.65, 0], [0, 0, 0], {
    provides: 'pickup'
  });

  addAutoCollider(animGroup, {
    name: 'col_miniature_army_tray',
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