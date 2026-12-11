// Asset: ornate_fireplace_mantel | Pack: interior | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism (twin brass spark-screen doors)
export const meta = {
  id: 'ornate_fireplace_mantel',
  name: 'Ornate Fireplace Mantel',
  pack: 'interior',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.05,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'surface_placement', 'openable_doors', 'ambient_hearth_light', 'customizable_colorway'],
  sceneTags: ['fireplace', 'mantel', 'hearth', 'interior', 'furniture', 'ornate', 'victorian', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Center of the mantel shelf for a clock, framed portrait, or centerpiece',
    slot_1: 'Left mantel shelf ledge for candlesticks, vases, or decorative books',
    slot_2: 'Right mantel shelf ledge for candlesticks, trophies, or small props',
    interior_socket: 'Inside the recessed firebox grate for dynamic fire VFX or embers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'carrara_marble',
      options: ['carrara_marble', 'victorian_walnut', 'obsidian_gilded']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    mantelWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.56,
      min: 1.24,
      max: 1.92,
      step: 0.08
    },
    hasOvermantelMirror: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.0,
      min: 0.0,
      max: 1.0,
      step: 0.2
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
      min: 0.85,
      max: 1.20,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Carrara Marble Grand Mantel',
      values: { colorway: 'carrara_marble', accentColor: '', mantelWidth: 1.56, hasOvermantelMirror: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Walnut Hearth',
      values: { colorway: 'victorian_walnut', accentColor: '', mantelWidth: 1.24, hasOvermantelMirror: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Gilded Obsidian Salon Hearth',
      values: { colorway: 'obsidian_gilded', accentColor: '', mantelWidth: 1.92, hasOvermantelMirror: true, openAmount: 0.8, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Cozy Evening Firelight',
      values: { colorway: 'victorian_walnut', accentColor: '#FF7B1A', mantelWidth: 1.64, hasOvermantelMirror: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Low-Profile Obsidian Mantel',
      values: { colorway: 'obsidian_gilded', accentColor: '#00E5FF', mantelWidth: 1.48, hasOvermantelMirror: false, openAmount: 0.6, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'tufted_velvet_armchair',
    'ornate_brass_floor_lamp',
    'carved_mahogany_bookshelf',
    'woven_persian_hearth_rug'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal, mountOnBounds,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['carrara_marble', 'victorian_walnut', 'obsidian_gilded'], 'carrara_marble');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const mantelWidth = clamp(options.mantelWidth, 1.24, 1.92, 1.56);
  const hasOvermantelMirror = options.hasOvermantelMirror !== undefined ? Boolean(options.hasOvermantelMirror) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.85, 1.20, 1.0);

  setAppliedOptions({
    colorway, accentColor, mantelWidth, hasOvermantelMirror, openAmount, nightMode, scale: scaleVal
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
    carrara_marble:   { surround: '#EAE6DF', trim: '#D6CEBF', hearth: '#C9C4BA', brass: '#D4A24C', iron: '#343A44', brick: '#5A463E', wood: '#6E4726', flame: '#FF9E2C', ember: '#E85A1C', book: '#8C2F39' },
    victorian_walnut: { surround: '#7A4F2B', trim: '#5B391E', hearth: '#646A73', brass: '#D9A94E', iron: '#2F343D', brick: '#5E4238', wood: '#5A3A22', flame: '#FF8C24', ember: '#D94B16', book: '#2F5E4E' },
    obsidian_gilded:  { surround: '#2D323B', trim: '#3D4450', hearth: '#22262E', brass: '#E6B84C', iron: '#232830', brick: '#443B3A', wood: '#4D331E', flame: '#FF9E2C', ember: '#E6531A', book: '#2F4D7A' }
  };
  const pal = PALETTES[colorway] || PALETTES.carrara_marble;
  const flameHex = resolveHex(accentColor, pal.flame);
  const emberHex = resolveHex(accentColor, pal.ember);

  const S = scaleVal;
  const mantelW = mantelWidth * S;
  const bodyD = 0.44 * S;
  const backZ = -bodyD * 0.5;
  const frontZ = bodyD * 0.5;
  const hearthW = mantelW + 0.24 * S;
  const hearthH = 0.092 * S;
  const hearthD = bodyD + 0.24 * S;
  const hearthCenterZ = backZ + hearthD * 0.5;
  const fireboxW = mantelW * 0.52;
  const fireboxH = 0.78 * S;
  const pierW = (mantelW - fireboxW) * 0.5;
  const friezeH = 0.26 * S;
  const surroundH = fireboxH + friezeH;
  const crownH = 0.048 * S;
  const shelfW = mantelW + 0.18 * S;
  const shelfH = 0.056 * S;
  const shelfD = bodyD + 0.12 * S;
  const shelfCenterZ = backZ + shelfD * 0.5;
  const shelfTopY = hearthH + surroundH + crownH + shelfH;
  const mirrorW = mantelW * 0.84;
  const mirrorH = 0.76 * S;
  const mirrorD = 0.085 * S;
  const doorW = fireboxW * 0.5 - 0.008 * S;
  const doorH = fireboxH - 0.024 * S;

  const L = strictLayout({
    S, mantelW, bodyD, backZ, frontZ,
    hearthW, hearthH, hearthD, hearthCenterZ,
    fireboxW, fireboxH, pierW, friezeH, surroundH,
    crownH, shelfW, shelfH, shelfD, shelfCenterZ, shelfTopY,
    mirrorW, mirrorH, mirrorD, doorW, doorH
  });

  const smoothVal = roleProfile.smoothness || 2.35;
  const matSurround = makeMat('mat_mantel_surround', 'stone_mineral', {
    color: pal.surround,
    roughness: colorway === 'victorian_walnut' ? 0.68 : 0.46,
    metalness: 0.04,
    microKind: colorway === 'victorian_walnut' ? 'wood' : 'stone',
    weathering: 'subtle'
  });
  const matTrim = makeMat('mat_mantel_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: colorway === 'victorian_walnut' ? 0.72 : 0.52,
    metalness: 0.04,
    microKind: colorway === 'victorian_walnut' ? 'wood' : 'stone'
  });
  const matHearth = makeMat('mat_mantel_hearth', 'stone_mineral', {
    color: pal.hearth,
    roughness: 0.62,
    metalness: 0.03,
    microKind: 'stone'
  });
  const matBrick = makeMat('mat_firebox_brick', 'stone_mineral', {
    color: pal.brick,
    roughness: 0.90,
    metalness: 0.02,
    microKind: 'stone',
    weathering: 'subtle'
  });
  const matBrass = makeMat('mat_mantel_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.92
  });
  const matIron = makeMat('mat_hearth_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.38,
    metalness: 0.52,
    hdrMetalness: 0.84
  });
  const matLog = makeMat('mat_firewood_log', 'wood_natural', {
    color: pal.wood,
    roughness: 0.84,
    metalness: 0.02,
    microKind: 'bark'
  });
  const matBook = makeMat('mat_decor_book', 'cloth_accent', {
    color: pal.book,
    roughness: 0.78,
    metalness: 0.02,
    microKind: 'leather'
  });
  const matWax = makeMat('mat_candle_wax', 'primary_surface', {
    color: '#FFF6E5',
    roughness: 0.44,
    metalness: 0.02
  });
  const matMirror = makeMat('mat_overmantel_mirror', 'glass_clear', {
    color: '#B8D4E3',
    roughness: 0.08,
    metalness: 0.45,
    hdrMetalness: 0.92
  });
  const matScreenMesh = makeMat('mat_spark_screen', 'glass_clear', {
    color: '#2B3038',
    roughness: 0.30,
    metalness: 0.36,
    transparent: true,
    opacity: 0.28,
    depthWrite: false
  });
  const matEmber = makeMat('mat_hearth_ember', 'emissive_core', {
    color: emberHex,
    roughness: 0.65,
    metalness: 0.04,
    emissive: emberHex,
    emissiveIntensity: nightMode ? 1.35 : 0.22,
    dayEmissive: emberHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: emberHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });
  const matFlame = makeMat('mat_hearth_flame', 'emissive_core', {
    color: flameHex,
    roughness: 0.14,
    metalness: 0.04,
    emissive: flameHex,
    emissiveIntensity: nightMode ? 1.65 : 0.30,
    dayEmissive: flameHex,
    dayEmissiveIntensity: 0.30,
    nightEmissive: flameHex,
    nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
    const p = PALETTES[applied.colorway] || PALETTES.carrara_marble;
    const fHex = rHex(applied.accentColor, p.flame);
    const eHex = rHex(applied.accentColor, p.ember);
    const isWood = applied.colorway === 'victorian_walnut';
    if (matByName.mat_mantel_surround) {
      matByName.mat_mantel_surround.color.set(p.surround);
      setBasePbr(matByName.mat_mantel_surround, { roughness: isWood ? 0.68 : 0.46 });
    }
    if (matByName.mat_mantel_trim) {
      matByName.mat_mantel_trim.color.set(p.trim);
      setBasePbr(matByName.mat_mantel_trim, { roughness: isWood ? 0.72 : 0.52 });
    }
    if (matByName.mat_mantel_hearth) matByName.mat_mantel_hearth.color.set(p.hearth);
    if (matByName.mat_mantel_brass) matByName.mat_mantel_brass.color.set(p.brass);
    if (matByName.mat_hearth_iron) matByName.mat_hearth_iron.color.set(p.iron);
    if (matByName.mat_firebox_brick) matByName.mat_firebox_brick.color.set(p.brick);
    if (matByName.mat_decor_book) matByName.mat_decor_book.color.set(p.book);
    if (matByName.mat_hearth_ember) {
      matByName.mat_hearth_ember.color.set(eHex);
      setDayEmissive(matByName.mat_hearth_ember, eHex, 0.22);
      setNightEmissive(matByName.mat_hearth_ember, eHex, 1.35);
    }
    if (matByName.mat_hearth_flame) {
      matByName.mat_hearth_flame.color.set(fHex);
      setDayEmissive(matByName.mat_hearth_flame, fHex, 0.30);
      setNightEmissive(matByName.mat_hearth_flame, fHex, 1.65);
    }
  });

  const baseGroup = makeGroup('mantel_base_group');
  animGroup.add(baseGroup);

  const hearthMesh = markNamedPart(makeMesh(
    'hearth_slab',
    bakeConvexEdgeHighlight(makeRoundedBox(L.hearthW, L.hearthH, L.hearthD, 0.018 * S, 2, smoothVal)),
    matHearth
  ));
  hearthMesh.position.set(0, L.hearthH * 0.5, L.hearthCenterZ);
  baseGroup.add(hearthMesh);

  const hearthBorder = makeMesh(
    'hearth_brass_fender',
    makeRecessedPanel(L.hearthW - 0.05 * S, 0.036 * S, L.hearthD - 0.05 * S, 0.024 * S, 0.028 * S, 0.006 * S, { upAxis: '+y' }),
    matBrass
  );
  hearthBorder.position.set(0, L.hearthH + 0.016 * S, L.hearthCenterZ);
  baseGroup.add(hearthBorder);

  const fireboxBackThick = 0.11 * S;
  const fireboxBack = markNamedPart(makeMesh(
    'firebox_back_wall',
    makeRecessedPanel(L.fireboxW + 0.04 * S, L.fireboxH + 0.02 * S, fireboxBackThick, 0.032 * S, 0.026 * S, 0.008 * S, { upAxis: '+z' }),
    matBrick
  ));
  fireboxBack.position.set(0, L.hearthH + L.fireboxH * 0.5, L.backZ + fireboxBackThick * 0.5 + 0.006 * S);
  baseGroup.add(fireboxBack);

  const firebackPts = [
    [-L.fireboxW * 0.34, 0],
    [L.fireboxW * 0.34, 0],
    [L.fireboxW * 0.34, L.fireboxH * 0.54],
    [L.fireboxW * 0.22, L.fireboxH * 0.72],
    [0, L.fireboxH * 0.78],
    [-L.fireboxW * 0.22, L.fireboxH * 0.72],
    [-L.fireboxW * 0.34, L.fireboxH * 0.54]
  ];
  const ironFireback = markNamedPart(makeMesh(
    'firebox_iron_fireback',
    bakeConvexEdgeHighlight(makeBeveledExtrude(firebackPts, 0.022 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 1 })),
    matIron
  ));
  ironFireback.position.set(0, L.hearthH + 0.012 * S, L.backZ + fireboxBackThick + 0.004 * S);
  baseGroup.add(ironFireback);

  const rearPanel = markNamedPart(makeMesh(
    'mantel_rear_chimney_panel',
    makeRecessedPanel(L.mantelW - 0.08 * S, L.surroundH - 0.06 * S, 0.032 * S, 0.055 * S, 0.018 * S, 0.008 * S, { upAxis: '+z' }),
    matTrim
  ));
  rearPanel.rotation.y = Math.PI;
  rearPanel.position.set(0, L.hearthH + L.surroundH * 0.5, L.backZ - 0.008 * S);
  baseGroup.add(rearPanel);

  const flueHatch = makeMesh(
    'mantel_rear_flue_hatch',
    bakeConvexEdgeHighlight(makeRoundedBox(0.26 * S, 0.20 * S, 0.024 * S, 0.008 * S, 2, 2.5)),
    matIron
  );
  flueHatch.position.set(0, L.hearthH + L.fireboxH * 0.52, L.backZ - 0.016 * S);
  baseGroup.add(flueHatch);

  const flueHandle = makeMesh('mantel_rear_flue_handle', makeRoundedBox(0.08 * S, 0.02 * S, 0.022 * S, 0.005 * S, 1, 2.5), matBrass);
  flueHandle.position.set(0, L.hearthH + L.fireboxH * 0.52, L.backZ - 0.034 * S);
  baseGroup.add(flueHandle);

  const rCol = Math.min(L.pierW * 0.24, 0.056 * S);
  const colH = L.fireboxH - 0.14 * S;
  const colGeo = makeLatheProfile([
    [0, 0],
    [rCol * 1.32, 0],
    [rCol * 1.32, 0.032 * S],
    [rCol * 1.08, 0.058 * S],
    [rCol * 0.96, 0.085 * S],
    [rCol * 0.88, colH * 0.55],
    [rCol * 0.82, colH - 0.068 * S],
    [rCol * 1.12, colH - 0.042 * S],
    [rCol * 1.30, colH - 0.014 * S],
    [rCol * 1.30, colH],
    [0, colH]
  ], 14);

  const corbelPts = [
    [0, 0],
    [0.085 * S, 0.02 * S],
    [0.105 * S, 0.095 * S],
    [0.072 * S, 0.165 * S],
    [0.112 * S, 0.22 * S],
    [0, 0.24 * S]
  ];
  const corbelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(corbelPts, L.pierW * 0.42, 0.009 * S, {
    axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2
  }));

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const px = sgn * (L.fireboxW * 0.5 + L.pierW * 0.5);

    const pierPlinth = makeMesh(
      `pier_plinth_${tag}`,
      bakeConvexEdgeHighlight(makeRoundedBox(L.pierW + 0.028 * S, 0.085 * S, L.bodyD + 0.028 * S, 0.012 * S, 2, smoothVal)),
      matTrim
    );
    pierPlinth.position.set(px, L.hearthH + 0.0425 * S - 0.004 * S, 0);
    baseGroup.add(pierPlinth);

    const pierBody = markNamedPart(makeMesh(
      `pier_column_body_${tag}`,
      makeRecessedPanel(L.pierW, L.fireboxH - 0.07 * S, L.bodyD, 0.036 * S, 0.022 * S, 0.010 * S, { upAxis: '+z' }),
      matSurround
    ));
    pierBody.position.set(px, L.hearthH + 0.07 * S + (L.fireboxH - 0.07 * S) * 0.5, 0);
    baseGroup.add(pierBody);

    const col = markNamedPart(makeMesh(`pier_engaged_col_${tag}`, colGeo, matTrim));
    col.position.set(px, L.hearthH + 0.082 * S, L.frontZ + rCol * 0.22);
    baseGroup.add(col);

    const corbel = markNamedPart(makeMesh(`mantel_corbel_${tag}`, corbelGeo, matTrim));
    corbel.position.set(px, L.hearthH + L.fireboxH - 0.01 * S, L.frontZ - 0.006 * S);
    baseGroup.add(corbel);

    const brickLiner = makeMesh(
      `firebox_side_liner_${tag}`,
      makeRoundedBox(0.024 * S, L.fireboxH - 0.016 * S, L.bodyD - fireboxBackThick - 0.03 * S, 0.006 * S, 1, 2.6),
      matBrick
    );
    brickLiner.position.set(sgn * (L.fireboxW * 0.5 - 0.010 * S), L.hearthH + L.fireboxH * 0.5, fireboxBackThick * 0.5 - 0.006 * S);
    baseGroup.add(brickLiner);
  }
  colGeo.dispose();
  corbelGeo.dispose();

  const friezeMesh = markNamedPart(makeMesh(
    'mantel_frieze',
    makeRecessedPanel(L.mantelW, L.friezeH, L.bodyD, 0.042 * S, 0.022 * S, 0.010 * S, { upAxis: '+z' }),
    matSurround
  ));
  friezeMesh.position.set(0, L.hearthH + L.fireboxH + L.friezeH * 0.5, 0);
  baseGroup.add(friezeMesh);

  const friezePlaque = markNamedPart(makeMesh(
    'frieze_center_plaque',
    bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, L.friezeH * 0.68, 0.028 * S, 0.010 * S, 2, 2.4)),
    matBrass
  ));
  mountOnBounds(friezePlaque, friezeMesh, '+z', 0.004 * S, [0, 0, 0], baseGroup);

  const matCrestDecal = makeCanvasDecal('mat_mantel_crest_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#5C3D18';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#F2C96B';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, h * 0.32, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFE49E';
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4;
      ctx2d.beginPath();
      ctx2d.ellipse(w * 0.5 + Math.cos(a) * h * 0.16, h * 0.5 + Math.sin(a) * h * 0.16, 12, 6, a, 0, Math.PI * 2);
      ctx2d.fill();
    }
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, 10, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 128, roughness: 0.30, metalness: 0.35 });

  mountSurfaceDecal('mantel_crest_decal', friezePlaque, matCrestDecal, [0.22 * S, L.friezeH * 0.52], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: baseGroup
  });

  const crownMesh = makeMesh(
    'mantel_crown_molding',
    bakeConvexEdgeHighlight(makeRoundedBox(L.mantelW + 0.09 * S, L.crownH, L.bodyD + 0.06 * S, 0.012 * S, { segments: 2, smoothness: smoothVal, taper: 1.07 })),
    matTrim
  );
  crownMesh.position.set(0, L.hearthH + L.surroundH + L.crownH * 0.5, L.backZ + (L.bodyD + 0.06 * S) * 0.5);
  baseGroup.add(crownMesh);

  const shelfMesh = markNamedPart(makeMesh(
    'mantel_shelf',
    bakeConvexEdgeHighlight(makeRoundedBox(L.shelfW, L.shelfH, L.shelfD, 0.016 * S, 2, smoothVal)),
    matSurround
  ));
  shelfMesh.position.set(0, L.shelfTopY - L.shelfH * 0.5, L.shelfCenterZ);
  baseGroup.add(shelfMesh);

  const grateY = L.hearthH + 0.068 * S;
  const grateW = L.fireboxW * 0.66;
  const grateD = L.bodyD * 0.42;
  const grateZ = 0.01 * S;

  const grateBase = markNamedPart(makeMesh(
    'hearth_grate_frame',
    makeRoundedBox(grateW, 0.022 * S, grateD, 0.006 * S, 1, 2.6),
    matIron
  ));
  grateBase.position.set(0, grateY, grateZ);
  baseGroup.add(grateBase);

  const andironGeo = makeLatheProfile([
    [0, 0],
    [0.032 * S, 0],
    [0.024 * S, 0.04 * S],
    [0.016 * S, 0.14 * S],
    [0.028 * S, 0.18 * S],
    [0.028 * S, 0.21 * S],
    [0.012 * S, 0.24 * S],
    [0, 0.25 * S]
  ], 10);
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const ax = sgn * (grateW * 0.48);
    const andiron = makeMesh(`hearth_andiron_${tag}`, andironGeo, matBrass);
    andiron.position.set(ax, L.hearthH - 0.004 * S, grateZ + grateD * 0.46);
    baseGroup.add(andiron);
    makeStrutBetween(`grate_leg_${tag}`, [ax, L.hearthH, grateZ - grateD * 0.36], [ax, grateY, grateZ - grateD * 0.36], 0.011 * S, matIron, { parent: baseGroup, embed: 0.008 * S });
  }
  andironGeo.dispose();

  for (let i = 0; i < 4; i++) {
    const bx = -grateW * 0.36 + (i / 3) * grateW * 0.72;
    makeStrutBetween(
      `grate_bar_${i + 1}`,
      [bx, grateY + 0.012 * S, grateZ - grateD * 0.42],
      [bx, grateY + 0.068 * S, grateZ + grateD * 0.44],
      0.008 * S,
      matIron,
      { parent: baseGroup, embed: 0.008 * S }
    );
  }

  const emberGeo = makeSmoothBlob(grateW * 0.28, {
    wSeg: 12, hSeg: 8, amp: 0.12, freq: 3.2, scaleX: 1.25, scaleY: 0.36, scaleZ: 0.72, seed: 11
  });
  const emberBed = markNamedPart(makeMesh('hearth_ember_bed', emberGeo, matEmber, false));
  emberBed.position.set(0, grateY + 0.032 * S, grateZ);
  baseGroup.add(emberBed);
  emberGeo.dispose();

  const logGeo = makeLatheProfile([
    [0, -0.15 * S],
    [0.034 * S, -0.145 * S],
    [0.038 * S, 0],
    [0.032 * S, 0.145 * S],
    [0, 0.15 * S]
  ], 10);
  const logSpecs = [
    { pos: [-0.04 * S, grateY + 0.062 * S, grateZ + 0.01 * S], rot: [0.06, 0.24, Math.PI * 0.47] },
    { pos: [0.05 * S, grateY + 0.068 * S, grateZ - 0.02 * S], rot: [-0.08, -0.32, Math.PI * 0.53] },
    { pos: [0.0, grateY + 0.112 * S, grateZ + 0.005 * S], rot: [0.12, 0.12, Math.PI * 0.44] }
  ];
  for (let i = 0; i < logSpecs.length; i++) {
    const lg = makeMesh(`firewood_log_${i + 1}`, logGeo, matLog);
    lg.position.set(...logSpecs[i].pos);
    lg.rotation.set(
      logSpecs[i].rot[0] + (rand() - 0.5) * 0.06,
      logSpecs[i].rot[1] + (rand() - 0.5) * 0.08,
      logSpecs[i].rot[2]
    );
    baseGroup.add(lg);
  }
  logGeo.dispose();

  const flameGeo = makeLatheProfile([
    [0, 0],
    [0.042 * S, 0.025 * S],
    [0.048 * S, 0.075 * S],
    [0.030 * S, 0.145 * S],
    [0.012 * S, 0.205 * S],
    [0, 0.235 * S]
  ], 10);
  const flameSpecs = [
    { pos: [0, grateY + 0.095 * S, grateZ], sc: [1.05, 1.15, 0.92], rot: [0, 0, 0.05] },
    { pos: [-0.075 * S, grateY + 0.085 * S, grateZ + 0.015 * S], sc: [0.76, 0.82, 0.76], rot: [0, 0, 0.16] },
    { pos: [0.078 * S, grateY + 0.082 * S, grateZ - 0.01 * S], sc: [0.72, 0.76, 0.72], rot: [0, 0, -0.14] }
  ];
  for (let i = 0; i < flameSpecs.length; i++) {
    const fl = makeMesh(`hearth_flame_${i + 1}`, flameGeo, matFlame, false);
    fl.position.set(...flameSpecs[i].pos);
    fl.scale.set(...flameSpecs[i].sc);
    fl.rotation.set(...flameSpecs[i].rot);
    baseGroup.add(fl);
  }
  flameGeo.dispose();

  const openAngleRad = openAmount * 1.65;
  const frameThick = 0.022 * S;
  const frameDepth = 0.020 * S;
  const knobGeo = new THREE.SphereGeometry(0.014 * S, 8, 6);

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const hingeX = sgn * (L.fireboxW * 0.5 - 0.006 * S);
    const hingeY = L.hearthH + L.fireboxH * 0.5;
    const hingeZ = L.frontZ - 0.022 * S;

    const doorPivot = markNamedPart(mountPivotAtLocal(`door_${tag}_pivot`, animGroup, [hingeX, hingeY, hingeZ], {
      role: 'spark_screen_door',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: sgn > 0 ? { y: [0, 115] } : { y: [-115, 0] },
      defaultOpenRatio: openAmount
    }));

    const doorOff = makeOffsetGroup(doorPivot, `door_${tag}_open_offset`, {
      rot: [0, sgn * openAngleRad, 0]
    });

    const panelCenterX = -sgn * (L.doorW * 0.5);

    const topRail = makeMesh(`screen_door_top_${tag}`, makeRoundedBox(L.doorW, frameThick, frameDepth, 0.005 * S, 1, 2.5), matBrass);
    topRail.position.set(panelCenterX, L.doorH * 0.5 - frameThick * 0.5, 0);
    const botRail = makeMesh(`screen_door_bot_${tag}`, makeRoundedBox(L.doorW, frameThick, frameDepth, 0.005 * S, 1, 2.5), matBrass);
    botRail.position.set(panelCenterX, -L.doorH * 0.5 + frameThick * 0.5, 0);
    const outerStile = makeMesh(`screen_door_outer_${tag}`, makeRoundedBox(frameThick, L.doorH - frameThick * 1.6, frameDepth, 0.005 * S, 1, 2.5), matBrass);
    outerStile.position.set(-sgn * (frameThick * 0.5), 0, 0);
    const innerStile = makeMesh(`screen_door_inner_${tag}`, makeRoundedBox(frameThick, L.doorH - frameThick * 1.6, frameDepth, 0.005 * S, 1, 2.5), matBrass);
    innerStile.position.set(-sgn * (L.doorW - frameThick * 0.5), 0, 0);
    doorOff.add(topRail, botRail, outerStile, innerStile);

    const meshPane = makeMesh(
      `screen_door_mesh_${tag}`,
      makeRoundedBox(L.doorW - frameThick * 1.8, L.doorH - frameThick * 1.8, 0.004 * S, 0.001 * S, 1, 2.5),
      matScreenMesh,
      false
    );
    meshPane.position.set(panelCenterX, 0, 0);
    doorOff.add(meshPane);

    for (let m = 1; m <= 2; m++) {
      const mx = -sgn * (L.doorW * (m / 3));
      makeStrutBetween(
        `screen_door_bar_${tag}_${m}`,
        [mx, -L.doorH * 0.5 + frameThick, 0],
        [mx, L.doorH * 0.5 - frameThick, 0],
        0.0045 * S,
        matIron,
        { parent: doorOff, embed: 0.006 * S }
      );
    }

    const knob = makeMesh(`screen_door_knob_${tag}`, knobGeo, matBrass);
    knob.position.set(-sgn * (L.doorW - frameThick * 0.6), 0, frameDepth * 0.5 + 0.014 * S);
    doorOff.add(knob);
  }
  knobGeo.dispose();

  const toolX = -L.hearthW * 0.41;
  const toolZ = L.frontZ + 0.11 * S;
  const toolStandBase = makeMesh(
    'fireside_tool_base',
    makeLatheProfile([[0, 0], [0.068 * S, 0], [0.064 * S, 0.018 * S], [0.022 * S, 0.036 * S], [0, 0.038 * S]], 12),
    matIron
  );
  toolStandBase.position.set(toolX, L.hearthH - 0.004 * S, toolZ);
  baseGroup.add(toolStandBase);
  makeStrutBetween('fireside_tool_post', [toolX, L.hearthH + 0.02 * S, toolZ], [toolX, L.hearthH + 0.52 * S, toolZ], 0.009 * S, matIron, { parent: baseGroup, embed: 0.008 * S });
  const toolFinial = makeMesh('fireside_tool_finial', new THREE.SphereGeometry(0.018 * S, 8, 6), matBrass);
  toolFinial.position.set(toolX, L.hearthH + 0.532 * S, toolZ);
  baseGroup.add(toolFinial);
  makeStrutBetween('fireside_poker', [toolX + 0.026 * S, L.hearthH + 0.06 * S, toolZ + 0.01 * S], [toolX + 0.012 * S, L.hearthH + 0.48 * S, toolZ + 0.006 * S], 0.006 * S, matBrass, { parent: baseGroup, embed: 0.006 * S });

  let overmantelGroup = null;
  if (hasOvermantelMirror) {
    overmantelGroup = makeGroup('overmantel_mirror_group');
    animGroup.add(overmantelGroup);

    const mirrorZ = L.backZ + L.mirrorD * 0.5 + 0.012 * S;
    const mirrorBaseY = L.shelfTopY - 0.006 * S;

    const mirrorFrame = markNamedPart(makeMesh(
      'overmantel_mirror_frame',
      makeRecessedPanel(L.mirrorW, L.mirrorH, L.mirrorD, 0.072 * S, 0.032 * S, 0.012 * S, { upAxis: '+z' }),
      matSurround
    ));
    mirrorFrame.position.set(0, mirrorBaseY + L.mirrorH * 0.5, mirrorZ);
    overmantelGroup.add(mirrorFrame);

    const gildedInnerRim = makeMesh(
      'overmantel_inner_gilding',
      makeRecessedPanel(L.mirrorW - 0.11 * S, L.mirrorH - 0.11 * S, 0.022 * S, 0.022 * S, 0.014 * S, 0.005 * S, { upAxis: '+z' }),
      matBrass
    );
    gildedInnerRim.position.set(0, mirrorBaseY + L.mirrorH * 0.5, mirrorZ + L.mirrorD * 0.5 - 0.026 * S);
    overmantelGroup.add(gildedInnerRim);

    const mirrorGlass = markNamedPart(makeMesh(
      'overmantel_mirror_glass',
      makeRoundedBox(L.mirrorW - 0.16 * S, L.mirrorH - 0.16 * S, 0.012 * S, 0.003 * S, 1, 2.5),
      matMirror,
      false
    ));
    mirrorGlass.position.set(0, mirrorBaseY + L.mirrorH * 0.5, mirrorZ + L.mirrorD * 0.5 - 0.032 * S);
    overmantelGroup.add(mirrorGlass);

    const crestPts = [
      [-L.mirrorW * 0.48, 0],
      [L.mirrorW * 0.48, 0],
      [L.mirrorW * 0.36, 0.08 * S],
      [L.mirrorW * 0.16, 0.14 * S],
      [0, 0.175 * S],
      [-L.mirrorW * 0.16, 0.14 * S],
      [-L.mirrorW * 0.36, 0.08 * S]
    ];
    const overmantelCrest = markNamedPart(makeMesh(
      'overmantel_crest',
      bakeConvexEdgeHighlight(makeBeveledExtrude(crestPts, L.mirrorD * 0.85, 0.010 * S, { axis: 'z', cornerRadius: 0.014 * S, bevelSegments: 2 })),
      matTrim
    ));
    overmantelCrest.position.set(0, mirrorBaseY + L.mirrorH - 0.008 * S, mirrorZ - L.mirrorD * 0.42);
    overmantelGroup.add(overmantelCrest);

    const crestFinial = makeMesh(
      'overmantel_crest_finial',
      makeLatheProfile([[0, 0], [0.034 * S, 0.01 * S], [0.026 * S, 0.055 * S], [0.038 * S, 0.092 * S], [0.014 * S, 0.135 * S], [0, 0.155 * S]], 12),
      matBrass
    );
    crestFinial.position.set(0, mirrorBaseY + L.mirrorH + 0.145 * S, mirrorZ);
    overmantelGroup.add(crestFinial);

    const clockX = L.mantelW * 0.08;
    const clockZ = L.shelfCenterZ + 0.095 * S;
    const clockBody = markNamedPart(makeMesh(
      'mantel_clock_body',
      bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, 0.22 * S, 0.11 * S, 0.024 * S, 2, 2.2)),
      matBrass
    ));
    clockBody.position.set(clockX, L.shelfTopY + 0.106 * S, clockZ);
    overmantelGroup.add(clockBody);

    const matClockDial = makeCanvasDecal('mat_clock_dial_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#FFF8E8';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#3E2B14';
      ctx2d.lineWidth = 10;
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
      ctx2d.stroke();
      for (let i = 0; i < 12; i++) {
        const a = (i * Math.PI) / 6;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5 + Math.cos(a) * w * 0.32, h * 0.5 + Math.sin(a) * h * 0.32);
        ctx2d.lineTo(w * 0.5 + Math.cos(a) * w * 0.40, h * 0.5 + Math.sin(a) * h * 0.40);
        ctx2d.lineWidth = i % 3 === 0 ? 7 : 4;
        ctx2d.stroke();
      }
      ctx2d.strokeStyle = '#1E1A16';
      ctx2d.lineWidth = 8;
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.5, h * 0.5);
      ctx2d.lineTo(w * 0.5 - w * 0.16, h * 0.5 - h * 0.14);
      ctx2d.stroke();
      ctx2d.lineWidth = 5;
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.5, h * 0.5);
      ctx2d.lineTo(w * 0.5 + w * 0.22, h * 0.5 - h * 0.18);
      ctx2d.stroke();
    }, { size: 256, clipCircle: true, roughness: 0.24, metalness: 0.05 });

    mountSurfaceDecal('mantel_clock_dial', clockBody, matClockDial, [0.135 * S, 0.135 * S], {
      face: '+z',
      shape: 'circle',
      surfaceOffset: 0.0045 * S,
      parent: overmantelGroup
    });

    const book1 = makeMesh('mantel_book_bottom', makeRoundedBox(0.18 * S, 0.032 * S, 0.13 * S, 0.006 * S, 1, 2.5), matBook);
    book1.position.set(L.mantelW * 0.36, L.shelfTopY + 0.015 * S, clockZ);
    book1.rotation.y = 0.14;
    const book2 = makeMesh('mantel_book_top', makeRoundedBox(0.155 * S, 0.028 * S, 0.115 * S, 0.005 * S, 1, 2.5), matTrim);
    book2.position.set(L.mantelW * 0.355, L.shelfTopY + 0.044 * S, clockZ - 0.005 * S);
    book2.rotation.y = -0.09;
    overmantelGroup.add(book1, book2);

    const candleStandGeo = makeLatheProfile([
      [0, 0], [0.044 * S, 0], [0.040 * S, 0.016 * S], [0.014 * S, 0.036 * S],
      [0.011 * S, 0.125 * S], [0.026 * S, 0.145 * S], [0.024 * S, 0.165 * S], [0, 0.165 * S]
    ], 12);
    const candleWaxGeo = makeLatheProfile([
      [0, 0], [0.016 * S, 0], [0.015 * S, 0.115 * S], [0, 0.120 * S]
    ], 10);
    const candleFlameGeo = makeLatheProfile([
      [0, 0], [0.010 * S, 0.012 * S], [0.006 * S, 0.034 * S], [0, 0.044 * S]
    ], 8);

    const candleSpots = [
      { x: -L.mantelW * 0.34, z: clockZ - 0.01 * S, yScale: 1.05 },
      { x: -L.mantelW * 0.43, z: clockZ + 0.025 * S, yScale: 0.82 }
    ];
    for (let ci = 0; ci < candleSpots.length; ci++) {
      const sp = candleSpots[ci];
      const stand = makeMesh(`mantel_candlestick_${ci + 1}`, candleStandGeo, matBrass);
      stand.position.set(sp.x, L.shelfTopY - 0.004 * S, sp.z);
      stand.scale.set(1, sp.yScale, 1);
      const wax = makeMesh(`mantel_candle_wax_${ci + 1}`, candleWaxGeo, matWax);
      wax.position.set(sp.x, L.shelfTopY + 0.158 * S * sp.yScale, sp.z);
      const cFlame = makeMesh(`mantel_candle_flame_${ci + 1}`, candleFlameGeo, matFlame, false);
      cFlame.position.set(sp.x, L.shelfTopY + 0.158 * S * sp.yScale + 0.118 * S, sp.z);
      overmantelGroup.add(stand, wax, cFlame);
    }
    candleStandGeo.dispose();
    candleWaxGeo.dispose();
    candleFlameGeo.dispose();
  }

  addSocket('tabletop_center', animGroup, [0, L.shelfTopY, L.shelfCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.mantelW * 0.34, L.shelfTopY, L.shelfCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_2', animGroup, [-L.mantelW * 0.34, L.shelfTopY, L.shelfCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [0, grateY + 0.08 * S, grateZ], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });

  addAutoCollider(baseGroup, {
    name: 'col_mantel_surround',
    type: 'box',
    parentNode: animGroup,
    layer: 'architecture'
  });
  if (overmantelGroup) {
    addAutoCollider(overmantelGroup, {
      name: 'col_overmantel_mirror',
      type: 'box',
      parentNode: animGroup,
      layer: 'architecture'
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