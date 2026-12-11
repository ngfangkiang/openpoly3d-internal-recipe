// Asset: gothic_blood_basin | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
export const meta = {
  id: 'gothic_blood_basin',
  name: 'Gothic Blood Basin',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'ritual_interactable', 'light_source', 'customizable_colorway'],
  sceneTags: ['dungeon', 'gothic', 'basin', 'blood', 'altar', 'ritual', 'dark_fantasy', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the ritual blood basin for floating relics, orbs, or liquid VFX',
    top_stack: 'Upper basin rim center for placing a chalice, tome, or ritual offering',
    slot_1: 'Front-left rim ledge mount for additional candle or ritual VFX',
    slot_2: 'Front-right rim ledge mount for additional candle or ritual VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'obsidian_crimson',
      options: ['obsidian_crimson', 'cathedral_ash', 'gilded_reliquary']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    basinHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.08,
      min: 0.85,
      max: 1.35,
      step: 0.05
    },
    hasRitualCandles: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasIronSpireCrown: {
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
      label: 'Obsidian Blood Font',
      values: { colorway: 'obsidian_crimson', accentColor: '', basinHeight: 1.08, hasRitualCandles: true, hasIronSpireCrown: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Crypt Stone Basin',
      values: { colorway: 'cathedral_ash', accentColor: '', basinHeight: 0.85, hasRitualCandles: false, hasIronSpireCrown: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Cathedral Reliquary',
      values: { colorway: 'gilded_reliquary', accentColor: '', basinHeight: 1.35, hasRitualCandles: true, hasIronSpireCrown: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Awakened Blood Altar',
      values: { colorway: 'obsidian_crimson', accentColor: '#FF2A55', basinHeight: 1.15, hasRitualCandles: true, hasIronSpireCrown: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Crowned Spire Font',
      values: { colorway: 'cathedral_ash', accentColor: '#00E5FF', basinHeight: 1.20, hasRitualCandles: false, hasIronSpireCrown: true, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'gothic_stone_altar',
    'wrought_iron_candelabra',
    'ritual_blood_chalice',
    'dungeon_stone_brazier'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile,
    makeBeveledExtrude, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['obsidian_crimson', 'cathedral_ash', 'gilded_reliquary'], 'obsidian_crimson');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const basinHeight = clamp(options.basinHeight, 0.85, 1.35, 1.08);
  const hasRitualCandles = options.hasRitualCandles !== undefined ? Boolean(options.hasRitualCandles) : true;
  const hasIronSpireCrown = options.hasIronSpireCrown !== undefined ? Boolean(options.hasIronSpireCrown) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, basinHeight, hasRitualCandles, hasIronSpireCrown, nightMode, scale: scaleVal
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
    obsidian_crimson: { stone: '#3E424C', trim: '#545A68', iron: '#2A2E36', brass: '#C89B4B', wax: '#EDE3CE', blood: '#8A0E22', glow: '#FF2A55' },
    cathedral_ash:    { stone: '#6E7480', trim: '#89909E', iron: '#353C46', brass: '#B89558', wax: '#F2E9D8', blood: '#7D1224', glow: '#FF5A36' },
    gilded_reliquary: { stone: '#4B464F', trim: '#6A6270', iron: '#3A3238', brass: '#DFB04C', wax: '#FFF4DE', blood: '#9E0B24', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.obsidian_crimson;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const totalH = basinHeight * S;
  const plinthTier1H = 0.095 * S;
  const plinthTier2H = 0.085 * S;
  const plinthH = plinthTier1H + plinthTier2H;
  const bowlH = 0.27 * S;
  const rimTopY = totalH;
  const bowlBotY = rimTopY - bowlH;
  const colBotY = plinthH - 0.015 * S;
  const colTopY = bowlBotY + 0.035 * S;
  const colMidY = (colBotY + colTopY) * 0.5;
  const rPlinth1 = 0.48 * S;
  const rPlinth2 = 0.37 * S;
  const rCol = 0.165 * S;
  const rBowlOuter = 0.44 * S;
  const rRimOuter = 0.485 * S;
  const rBowlInner = 0.365 * S;
  const rRimMid = (rRimOuter + rBowlInner) * 0.5;
  const innerFloorY = bowlBotY + 0.075 * S;
  const liquidY = rimTopY - 0.052 * S;
  const rLiquid = rBowlInner + 0.008 * S;
  const L = strictLayout({
    S, totalH, plinthTier1H, plinthTier2H, plinthH, bowlH, rimTopY, bowlBotY,
    colBotY, colTopY, colMidY, rPlinth1, rPlinth2, rCol, rBowlOuter,
    rRimOuter, rBowlInner, rRimMid, innerFloorY, liquidY, rLiquid
  });

  const matStone = makeMat('mat_basin_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.03,
    microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
  });
  const matStoneTrim = makeMat('mat_basin_stone_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.82, metalness: 0.04,
    microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
  });
  const matIron = makeMat('mat_basin_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_basin_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matWax = makeMat('mat_basin_wax', 'organic_skin', {
    color: pal.wax, roughness: 0.52, metalness: 0.02
  });
  const matBlood = makeMat('mat_basin_blood', 'emissive_core', {
    color: pal.blood, roughness: 0.10, metalness: 0.14,
    emissive: glowHex, emissiveIntensity: nightMode ? 0.72 : 0.14,
    dayEmissive: pal.blood, dayEmissiveIntensity: 0.14,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.72,
    nightUseAccent: true
  });
  const matFlame = makeMat('mat_basin_flame', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.06,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.45,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.45,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.obsidian_crimson;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_basin_stone) matByName.mat_basin_stone.color.set(p.stone);
    if (matByName.mat_basin_stone_trim) matByName.mat_basin_stone_trim.color.set(p.trim);
    if (matByName.mat_basin_iron) matByName.mat_basin_iron.color.set(p.iron);
    if (matByName.mat_basin_brass) matByName.mat_basin_brass.color.set(p.brass);
    if (matByName.mat_basin_wax) matByName.mat_basin_wax.color.set(p.wax);
    if (matByName.mat_basin_blood) {
      matByName.mat_basin_blood.color.set(p.blood);
      setDayEmissive(matByName.mat_basin_blood, p.blood, 0.14);
      setNightEmissive(matByName.mat_basin_blood, gHex, 0.72);
    }
    if (matByName.mat_basin_flame) {
      matByName.mat_basin_flame.color.set(gHex);
      setDayEmissive(matByName.mat_basin_flame, gHex, 0.45);
      setNightEmissive(matByName.mat_basin_flame, gHex, 1.55);
    }
  });

  const plinth1Geo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, 0],
    [L.rPlinth1, 0],
    [L.rPlinth1, L.plinthTier1H * 0.78],
    [L.rPlinth1 * 0.94, L.plinthTier1H],
    [0, L.plinthTier1H]
  ], 8)));
  const plinth1 = markNamedPart(makeMesh('basin_plinth_lower', plinth1Geo, matStone));
  plinth1.rotation.y = Math.PI / 8;
  animGroup.add(plinth1);
  plinth1Geo.dispose();

  const plinth2Geo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, L.plinthTier1H - 0.012 * S],
    [L.rPlinth2, L.plinthTier1H - 0.012 * S],
    [L.rPlinth2 * 0.97, L.plinthH - 0.018 * S],
    [L.rPlinth2 * 0.89, L.plinthH],
    [0, L.plinthH]
  ], 8)));
  const plinth2 = markNamedPart(makeMesh('basin_plinth_upper', plinth2Geo, matStoneTrim));
  plinth2.rotation.y = Math.PI / 8;
  animGroup.add(plinth2);
  plinth2Geo.dispose();

  const cornerBlockGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    0.115 * S, L.plinthH + 0.045 * S, 0.115 * S, 0.012 * S, 1, roleProfile.smoothness, 0.84
  ));
  const ironClampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.048 * S, 0.026 * S, 0.006 * S, 1, 2.6));
  const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);

  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) / 2 + Math.PI / 4;
    const rCorner = L.rPlinth1 * 0.86;
    const block = makeMesh(`plinth_corner_${i + 1}`, cornerBlockGeo, matStoneTrim);
    block.position.set(Math.sin(ang) * rCorner, (L.plinthH + 0.045 * S) * 0.5, Math.cos(ang) * rCorner);
    block.rotation.y = ang;
    animGroup.add(block);

    const clampMesh = makeMesh(`plinth_clamp_${i + 1}`, ironClampGeo, matIron);
    clampMesh.position.set(Math.sin(ang) * (rCorner + 0.048 * S), L.plinthTier1H * 0.65, Math.cos(ang) * (rCorner + 0.048 * S));
    clampMesh.rotation.y = ang;
    animGroup.add(clampMesh);

    const rivet = makeMesh(`plinth_rivet_${i + 1}`, rivetGeo, matBrass);
    rivet.position.set(Math.sin(ang) * (rCorner + 0.062 * S), L.plinthTier1H * 0.65, Math.cos(ang) * (rCorner + 0.062 * S));
    animGroup.add(rivet);
  }
  cornerBlockGeo.dispose();
  ironClampGeo.dispose();

  const colSegs = lodSeg(12, 8);
  const colH = L.colTopY - L.colBotY;
  const colGeo = makeLatheProfile([
    [0, L.colBotY],
    [L.rCol * 1.48, L.colBotY],
    [L.rCol * 1.38, L.colBotY + colH * 0.12],
    [L.rCol * 1.12, L.colBotY + colH * 0.24],
    [L.rCol * 0.96, L.colBotY + colH * 0.46],
    [L.rCol * 1.18, L.colBotY + colH * 0.52],
    [L.rCol * 0.95, L.colBotY + colH * 0.58],
    [L.rCol * 1.06, L.colBotY + colH * 0.78],
    [L.rCol * 1.46, L.colBotY + colH * 0.92],
    [L.rCol * 1.56, L.colTopY],
    [0, L.colTopY]
  ], colSegs);
  const colMesh = markNamedPart(makeMesh('basin_pedestal_column', colGeo, matStone));
  animGroup.add(colMesh);
  colGeo.dispose();

  const collarGeo = makeTaperedTube(
    Array.from({ length: 16 }, (_, idx) => {
      const a = (idx / 16) * Math.PI * 2;
      return [Math.sin(a) * (L.rCol * 1.16), L.colMidY, Math.cos(a) * (L.rCol * 1.16)];
    }),
    0.018 * S, lodSeg(24, 16), 8, { closed: true, profile: 'strap', aspect: 1.6 }
  );
  const colCollar = markNamedPart(makeMesh('pedestal_iron_collar', collarGeo, matIron));
  animGroup.add(colCollar);
  collarGeo.dispose();

  const ribPts = [
    [L.rCol * 0.65, L.colBotY],
    [L.rPlinth2 * 0.88, L.colBotY],
    [L.rPlinth2 * 0.82, L.colBotY + colH * 0.22],
    [L.rCol * 1.24, L.colMidY],
    [L.rBowlOuter * 0.74, L.colTopY - 0.02 * S],
    [L.rBowlOuter * 0.78, L.colTopY + 0.045 * S],
    [L.rCol * 0.65, L.colTopY + 0.045 * S]
  ];
  const buttressGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(ribPts, 0.054 * S, 0.008 * S, {
    axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2
  }));
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) / 2;
    const rib = markNamedPart(makeMesh(`pedestal_buttress_${i + 1}`, buttressGeo, matStoneTrim));
    rib.rotation.y = ang;
    animGroup.add(rib);
  }
  buttressGeo.dispose();

  const plaquePts = [
    [-0.095 * S, -0.125 * S],
    [0.095 * S, -0.125 * S],
    [0.095 * S, 0.045 * S],
    [0.055 * S, 0.110 * S],
    [0, 0.145 * S],
    [-0.055 * S, 0.110 * S],
    [-0.095 * S, 0.045 * S]
  ];
  const plaqueGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(plaquePts, 0.036 * S, 0.007 * S, {
    axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1
  }));
  const plaqueMesh = markNamedPart(makeMesh('pedestal_front_plaque', plaqueGeo, matStoneTrim));
  plaqueMesh.position.set(0, L.colMidY - 0.015 * S, L.rCol * 1.32 + 0.025 * S);
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const matSigilDecal = makeCanvasDecal('mat_gothic_sigil_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#C89B4B';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.16, h * 0.88);
    ctx2d.lineTo(w * 0.16, h * 0.36);
    ctx2d.quadraticCurveTo(w * 0.22, h * 0.14, w * 0.50, h * 0.08);
    ctx2d.quadraticCurveTo(w * 0.78, h * 0.14, w * 0.84, h * 0.36);
    ctx2d.lineTo(w * 0.84, h * 0.88);
    ctx2d.closePath();
    ctx2d.stroke();

    ctx2d.fillStyle = '#B8142E';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.50, h * 0.22);
    ctx2d.bezierCurveTo(w * 0.70, h * 0.52, w * 0.68, h * 0.74, w * 0.50, h * 0.74);
    ctx2d.bezierCurveTo(w * 0.32, h * 0.74, w * 0.30, h * 0.52, w * 0.50, h * 0.22);
    ctx2d.fill();

    ctx2d.strokeStyle = '#DFB04C';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.50, h * 0.56, w * 0.22, 0, Math.PI * 2);
    ctx2d.stroke();
  }, { width: 256, height: 256, roughness: 0.32, metalness: 0.28, nightEmissive: glowHex, nightEmissiveIntensity: 0.65, nightUseAccent: true });

  mountSurfaceDecal('basin_front_sigil', plaqueMesh, matSigilDecal, [0.15 * S, 0.21 * S], {
    face: '+z',
    offsetUV: [0, 0.005 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const backMedallionGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.012 * S],
    [0.062 * S, -0.012 * S],
    [0.056 * S, 0.014 * S],
    [0.032 * S, 0.022 * S],
    [0, 0.022 * S]
  ], 10));
  const backMedallion = markNamedPart(makeMesh('pedestal_back_medallion', backMedallionGeo, matIron));
  backMedallion.rotation.x = -Math.PI / 2;
  backMedallion.position.set(0, L.colMidY, -(L.rCol * 1.32 + 0.028 * S));
  animGroup.add(backMedallion);
  backMedallionGeo.dispose();

  const backRing = makeMesh('pedestal_back_ring', new THREE.TorusGeometry(0.044 * S, 0.010 * S, 8, 16), matBrass);
  backRing.position.set(0, L.colMidY - 0.038 * S, -(L.rCol * 1.32 + 0.044 * S));
  animGroup.add(backRing);

  const bowlSegs = lodSeg(16, 12);
  const bowlGeo = makeLatheProfile([
    [0, L.bowlBotY],
    [L.rCol * 1.45, L.bowlBotY],
    [L.rBowlOuter * 0.72, L.bowlBotY + L.bowlH * 0.20],
    [L.rBowlOuter * 0.96, L.bowlBotY + L.bowlH * 0.56],
    [L.rBowlOuter * 1.02, L.bowlBotY + L.bowlH * 0.78],
    [L.rRimOuter, L.bowlBotY + L.bowlH * 0.86],
    [L.rRimOuter, L.rimTopY - 0.014 * S],
    [L.rRimOuter - 0.018 * S, L.rimTopY],
    [L.rBowlInner + 0.014 * S, L.rimTopY],
    [L.rBowlInner, L.rimTopY - 0.016 * S],
    [L.rBowlInner * 0.92, L.liquidY - 0.03 * S],
    [L.rBowlInner * 0.66, L.innerFloorY],
    [0, L.innerFloorY]
  ], bowlSegs);
  const bowlMesh = markNamedPart(makeMesh('basin_stone_bowl', bowlGeo, matStone));
  bowlMesh.rotation.y = Math.PI / bowlSegs;
  animGroup.add(bowlMesh);
  bowlGeo.dispose();

  const gadroonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.bowlH * 0.56, 0.048 * S, 0.012 * S, 1, 2.6, 1.15));
  for (let i = 0; i < 8; i++) {
    const ang = (i * Math.PI) / 4 + Math.PI / 8;
    const rib = makeMesh(`bowl_gadroon_${i + 1}`, gadroonGeo, matStoneTrim);
    rib.position.set(
      Math.sin(ang) * (L.rBowlOuter * 0.92),
      L.bowlBotY + L.bowlH * 0.48,
      Math.cos(ang) * (L.rBowlOuter * 0.92)
    );
    rib.rotation.set(0, ang, 0);
    rib.rotateX(-0.34);
    animGroup.add(rib);
  }
  gadroonGeo.dispose();

  const rimBandPts = Array.from({ length: 24 }, (_, idx) => {
    const a = (idx / 24) * Math.PI * 2;
    return [Math.sin(a) * (L.rRimOuter + 0.004 * S), L.rimTopY - 0.032 * S, Math.cos(a) * (L.rRimOuter + 0.004 * S)];
  });
  const rimBandGeo = makeTaperedTube(rimBandPts, 0.019 * S, lodSeg(32, 20), 8, {
    closed: true, profile: 'strap', aspect: 1.85
  });
  const rimBand = markNamedPart(makeMesh('basin_rim_iron_band', rimBandGeo, matIron));
  animGroup.add(rimBand);
  rimBandGeo.dispose();

  for (let i = 0; i < 8; i++) {
    const ang = (i * Math.PI) / 4;
    const rimRivet = makeMesh(`basin_rim_rivet_${i + 1}`, rivetGeo, matBrass);
    rimRivet.position.set(
      Math.sin(ang) * (L.rRimOuter + 0.015 * S),
      L.rimTopY - 0.032 * S,
      Math.cos(ang) * (L.rRimOuter + 0.015 * S)
    );
    animGroup.add(rimRivet);
  }
  rivetGeo.dispose();

  const liquidGeo = makeLatheProfile([
    [0, L.liquidY - 0.018 * S],
    [L.rLiquid, L.liquidY - 0.018 * S],
    [L.rLiquid, L.liquidY + 0.004 * S],
    [L.rLiquid * 0.72, L.liquidY + 0.006 * S],
    [0, L.liquidY + 0.008 * S]
  ], lodSeg(24, 16));
  const liquidMesh = markNamedPart(makeMesh('basin_blood_pool', liquidGeo, matBlood, false));
  animGroup.add(liquidMesh);
  liquidGeo.dispose();

  for (const [rIdx, radFrac] of [[1, 0.34], [2, 0.64]]) {
    const ripple = makeMesh(`blood_ripple_${rIdx}`, new THREE.TorusGeometry(L.rBowlInner * radFrac, 0.007 * S, 6, lodSeg(24, 16)), matBlood, false);
    ripple.rotation.x = Math.PI / 2;
    ripple.scale.set(1, 1, 0.45);
    ripple.position.set(0, L.liquidY + 0.007 * S, 0);
    animGroup.add(ripple);
  }

  const centerBossGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, L.innerFloorY - 0.01 * S],
    [0.095 * S, L.innerFloorY - 0.01 * S],
    [0.072 * S, L.liquidY + 0.012 * S],
    [0.048 * S, L.liquidY + 0.022 * S],
    [0, L.liquidY + 0.022 * S]
  ], 6)));
  const centerBoss = markNamedPart(makeMesh('basin_center_rune_boss', centerBossGeo, matIron));
  animGroup.add(centerBoss);
  centerBossGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.liquidY + 0.022 * S, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 6, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0.5 }
  }));
  const coreCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, -0.012 * S],
    [0.036 * S, 0.018 * S],
    [0.026 * S, 0.068 * S],
    [0, 0.098 * S]
  ], 6)));
  const coreCrystal = markNamedPart(makeMesh('basin_blood_crystal', coreCrystalGeo, matFlame, false));
  corePivot.add(coreCrystal);
  coreCrystalGeo.dispose();

  const spoutGeo = makeTaperedTube([
    [0, L.rimTopY - 0.026 * S, L.rBowlInner - 0.02 * S],
    [0, L.rimTopY - 0.022 * S, L.rRimOuter + 0.03 * S],
    [0, L.rimTopY - 0.046 * S, L.rRimOuter + 0.095 * S],
    [0, L.rimTopY - 0.078 * S, L.rRimOuter + 0.125 * S]
  ], [0.032 * S, 0.030 * S, 0.024 * S, 0.016 * S], 12, 8, { profile: 'd_trim', normalHint: [0, 1, 0] });
  const spoutMesh = markNamedPart(makeMesh('basin_front_spout', spoutGeo, matIron));
  animGroup.add(spoutMesh);
  spoutGeo.dispose();

  const bloodDropGeo = makeLatheProfile([
    [0, -0.022 * S],
    [0.014 * S, -0.012 * S],
    [0.012 * S, 0.004 * S],
    [0.005 * S, 0.022 * S],
    [0, 0.028 * S]
  ], 10);
  const bloodDrop = makeMesh('spout_blood_drop', bloodDropGeo, matBlood, false);
  bloodDrop.position.set(0, L.rimTopY - 0.096 * S, L.rRimOuter + 0.122 * S);
  animGroup.add(bloodDrop);
  bloodDropGeo.dispose();

  const gobletGeo = makeLatheProfile([
    [0, 0],
    [0.034 * S, 0],
    [0.028 * S, 0.012 * S],
    [0.010 * S, 0.022 * S],
    [0.014 * S, 0.056 * S],
    [0.010 * S, 0.072 * S],
    [0.044 * S, 0.092 * S],
    [0.048 * S, 0.145 * S],
    [0.039 * S, 0.145 * S],
    [0.034 * S, 0.102 * S],
    [0, 0.096 * S]
  ], 12);
  const gobletAng = 0.32;
  const goblet = markNamedPart(makeMesh('ritual_rim_goblet', gobletGeo, matBrass));
  goblet.position.set(
    Math.sin(gobletAng) * L.rRimMid,
    L.rimTopY - 0.006 * S,
    Math.cos(gobletAng) * L.rRimMid
  );
  goblet.rotation.set((rand() - 0.5) * 0.06, gobletAng, (rand() - 0.5) * 0.06);
  animGroup.add(goblet);
  gobletGeo.dispose();

  if (hasIronSpireCrown) {
    const spirePts = [
      [-0.034 * S, -0.024 * S],
      [0.034 * S, -0.024 * S],
      [0.028 * S, 0.075 * S],
      [0.042 * S, 0.115 * S],
      [0.018 * S, 0.165 * S],
      [0, 0.255 * S],
      [-0.018 * S, 0.165 * S],
      [-0.042 * S, 0.115 * S],
      [-0.028 * S, 0.075 * S]
    ];
    const spireGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(spirePts, 0.022 * S, 0.005 * S, {
      axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1
    }));
    const spireAngles = [Math.PI * 0.25, Math.PI * 0.75, Math.PI * 1.25, Math.PI * 1.75];
    for (const [idx, ang] of spireAngles.entries()) {
      const spire = markNamedPart(makeMesh(`basin_iron_spire_${idx + 1}`, spireGeo, matIron));
      spire.position.set(
        Math.sin(ang) * (L.rRimOuter - 0.012 * S),
        L.rimTopY - 0.008 * S,
        Math.cos(ang) * (L.rRimOuter - 0.012 * S)
      );
      spire.rotation.y = ang;
      animGroup.add(spire);
    }
    spireGeo.dispose();

    for (let i = 0; i < 4; i++) {
      const a0 = spireAngles[i];
      const a1 = spireAngles[(i + 1) % 4];
      const dAng = ((a1 - a0 + Math.PI * 3) % (Math.PI * 2)) - Math.PI;
      const chainPts = [];
      for (let k = 0; k <= 8; k++) {
        const t = k / 8;
        const a = a0 + dAng * t;
        const sag = Math.sin(t * Math.PI) * 0.085 * S;
        const rChain = L.rRimOuter + 0.014 * S;
        chainPts.push([Math.sin(a) * rChain, L.rimTopY - 0.022 * S - sag, Math.cos(a) * rChain]);
      }
      const chainGeo = makeTaperedTube(chainPts, 0.010 * S, 12, 6, { profile: 'round' });
      const chainMesh = makeMesh(`basin_rim_chain_${i + 1}`, chainGeo, matIron);
      animGroup.add(chainMesh);
      chainGeo.dispose();
    }
  }

  if (hasRitualCandles) {
    const sconceTrayGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -0.026 * S],
      [0.018 * S, -0.026 * S],
      [0.024 * S, 0],
      [0.052 * S, 0.012 * S],
      [0.048 * S, 0.024 * S],
      [0.036 * S, 0.014 * S],
      [0, 0.014 * S]
    ], 10));
    const flameGeo = makeLatheProfile([
      [0, 0],
      [0.013 * S, 0.012 * S],
      [0.011 * S, 0.030 * S],
      [0.004 * S, 0.050 * S],
      [0, 0.062 * S]
    ], 8);
    const sconceAngles = [1.26, 1.88, 4.40, 5.02];
    const candleHeights = [0.115, 0.088, 0.105, 0.128];

    for (const [idx, ang] of sconceAngles.entries()) {
      const cx = Math.sin(ang) * L.rRimMid;
      const cz = Math.cos(ang) * L.rRimMid;
      const tray = markNamedPart(makeMesh(`basin_candle_sconce_${idx + 1}`, sconceTrayGeo, matIron));
      tray.position.set(cx, L.rimTopY + 0.004 * S, cz);
      animGroup.add(tray);

      const cH = candleHeights[idx] * S;
      const rCandle = 0.022 * S;
      const candleGeo = makeLatheProfile([
        [0, 0],
        [rCandle * 1.08, 0],
        [rCandle, cH * 0.72],
        [rCandle * 1.06, cH * 0.94],
        [rCandle * 0.84, cH],
        [0, cH - 0.006 * S]
      ], 10);
      const candle = makeMesh(`basin_ritual_candle_${idx + 1}`, candleGeo, matWax);
      candle.position.set(cx, L.rimTopY + 0.012 * S, cz);
      candle.rotation.set((rand() - 0.5) * 0.07, ang, (rand() - 0.5) * 0.07);
      animGroup.add(candle);
      candleGeo.dispose();

      const flame = makeMesh(`basin_candle_flame_${idx + 1}`, flameGeo, matFlame, false);
      flame.position.set(cx, L.rimTopY + 0.010 * S + cH, cz);
      animGroup.add(flame);
    }
    sconceTrayGeo.dispose();
    flameGeo.dispose();
  }

  addSocket('interior_socket', animGroup, [0, L.liquidY + 0.04 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.rimTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.rRimMid * Math.sin(-0.32), L.rimTopY, L.rRimMid * Math.cos(-0.32)], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_2', animGroup, [L.rRimMid * Math.sin(Math.PI - 0.32), L.rimTopY, L.rRimMid * Math.cos(Math.PI - 0.32)], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider([plinth1, plinth2, colMesh], {
    name: 'col_basin_pedestal',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([bowlMesh, rimBand], {
    name: 'col_basin_bowl',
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