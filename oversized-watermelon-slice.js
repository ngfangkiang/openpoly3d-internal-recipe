// Asset: oversized_watermelon_slice | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Vinyl-chibi oversized watermelon wedge with tri-band rind/pith/flesh, sculpted seeds,
// glistening dew accents, and optional wooden picnic board with mint sprig & cocktail pick.

export const meta = {
  id: 'oversized_watermelon_slice',
  name: 'Oversized Watermelon Slice',
  pack: 'food_pack',
  archetype: 'loot_pickup',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.36,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['collectible_pickup', 'consumable_food', 'customizable_colorway'],
  sceneTags: ['watermelon', 'fruit', 'food', 'summer', 'picnic', 'pickup', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center of mass for player pickup, floating bob, or tabletop placement'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_crimson',
      options: ['classic_crimson', 'golden_honey', 'frost_melon']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    sliceThickness: {
      type: 'number',
      group: 'proportion',
      default: 0.16,
      min: 0.10,
      max: 0.24,
      step: 0.02
    },
    seedCount: {
      type: 'number',
      group: 'structure',
      default: 10,
      min: 4,
      max: 14,
      step: 2
    },
    hasGarnishTray: {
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
      label: 'Classic Picnic Slice',
      values: { colorway: 'classic_crimson', accentColor: '', sliceThickness: 0.16, seedCount: 10, hasGarnishTray: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Handheld Bare Wedge',
      values: { colorway: 'classic_crimson', accentColor: '', sliceThickness: 0.10, seedCount: 4, hasGarnishTray: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Giant Golden Melon Feast',
      values: { colorway: 'golden_honey', accentColor: '', sliceThickness: 0.24, seedCount: 14, hasGarnishTray: true, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Starlight Frost Melon',
      values: { colorway: 'frost_melon', accentColor: '#00E5FF', sliceThickness: 0.18, seedCount: 10, hasGarnishTray: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Honey Wedge Solo',
      values: { colorway: 'golden_honey', accentColor: '#FF9E2C', sliceThickness: 0.14, seedCount: 8, hasGarnishTray: false, nightMode: false, scale: 1.10 }
    }
  },
  relatedAssets: [
    'tropical_pineapple_drink',
    'layered_berry_shortcake',
    'woven_picnic_basket',
    'glazed_donut_stack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferPropVfxRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_crimson', 'golden_honey', 'frost_melon'], 'classic_crimson');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const sliceThickness = clamp(options.sliceThickness, 0.10, 0.24, 0.16);
  const seedCount = clampInt(options.seedCount, 4, 14, 10);
  const hasGarnishTray = options.hasGarnishTray !== undefined ? Boolean(options.hasGarnishTray) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, sliceThickness, seedCount, hasGarnishTray, nightMode, scale: scaleVal
  });

  inferPropVfxRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: 'loot_pickup',
    sceneTags: meta.sceneTags,
    rarity: 'rare'
  });

  const PALETTES = {
    classic_crimson: {
      flesh: '#E83B4A',
      pith: '#EEF5D8',
      rind: '#2F7D3B',
      stripe: '#1A4D24',
      seed: '#2B1D17',
      mint: '#42B35A',
      wood: '#9C6B3F',
      brass: '#D4A24C',
      dew: '#FF8A9E'
    },
    golden_honey: {
      flesh: '#F5BE32',
      pith: '#FFF6D8',
      rind: '#478E3B',
      stripe: '#265921',
      seed: '#3C271B',
      mint: '#52C264',
      wood: '#8E5F36',
      brass: '#E2B14C',
      dew: '#FFE066'
    },
    frost_melon: {
      flesh: '#FF5E8A',
      pith: '#E0FAF2',
      rind: '#227A6E',
      stripe: '#134A46',
      seed: '#202632',
      mint: '#4AE6B8',
      wood: '#7B6552',
      brass: '#B8C4D0',
      dew: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_crimson;
  const dewHex = resolveHex(accentColor, pal.dew);

  const S = scaleVal;
  const rOuter = 0.34 * S;
  const rindThick = 0.032 * S;
  const pithThick = 0.022 * S;
  const rPith = rOuter - rindThick;
  const rFlesh = rPith - pithThick;
  const sliceD = sliceThickness * S;
  const pithD = sliceD + 0.016 * S;
  const rindD = sliceD + 0.032 * S;
  const boardH = hasGarnishTray ? 0.048 * S : 0;
  const boardW = rOuter * 2.08;
  const boardD = rindD + 0.14 * S;
  const sliceBaseY = hasGarnishTray ? boardH - 0.006 * S : 0;
  const apexY = sliceBaseY + rOuter;
  const halfSpanRad = (68 * Math.PI) / 180;
  const L = strictLayout({
    S, rOuter, rindThick, pithThick, rPith, rFlesh,
    sliceD, pithD, rindD, boardH, boardW, boardD,
    sliceBaseY, apexY, halfSpanRad
  });

  const matFlesh = makeMat('mat_melon_flesh', 'organic_skin', {
    color: pal.flesh, roughness: 0.18, metalness: 0.03,
    clearcoat: 0.38, clearcoatRoughness: 0.16, aoMode: 'warm'
  });
  const matPith = makeMat('mat_melon_pith', 'secondary_trim', {
    color: pal.pith, roughness: 0.72, metalness: 0.0, aoMode: 'warm'
  });
  const matRind = makeMat('mat_melon_rind', 'primary_surface', {
    color: pal.rind, roughness: 0.44, metalness: 0.02, aoMode: 'warm'
  });
  const matStripe = makeMat('mat_melon_stripe', 'secondary_trim', {
    color: pal.stripe, roughness: 0.48, metalness: 0.02, aoMode: 'warm'
  });
  const matSeed = makeMat('mat_melon_seed', 'secondary_trim', {
    color: pal.seed, roughness: 0.12, metalness: 0.08
  });
  const matMint = makeMat('mat_melon_mint', 'cloth_accent', {
    color: pal.mint, roughness: 0.56, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matWood = makeMat('mat_picnic_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.02
  });
  const matBrass = makeMat('mat_picnic_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matDew = makeMat('mat_melon_dew', 'emissive_core', {
    color: dewHex, roughness: 0.08, metalness: 0.10,
    emissive: dewHex, emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: dewHex, dayEmissiveIntensity: 0.16,
    nightEmissive: dewHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_crimson;
    const dHex = rHex(applied.accentColor, p.dew);
    if (matByName.mat_melon_flesh) matByName.mat_melon_flesh.color.set(p.flesh);
    if (matByName.mat_melon_pith) matByName.mat_melon_pith.color.set(p.pith);
    if (matByName.mat_melon_rind) matByName.mat_melon_rind.color.set(p.rind);
    if (matByName.mat_melon_stripe) matByName.mat_melon_stripe.color.set(p.stripe);
    if (matByName.mat_melon_seed) matByName.mat_melon_seed.color.set(p.seed);
    if (matByName.mat_melon_mint) matByName.mat_melon_mint.color.set(p.mint);
    if (matByName.mat_picnic_wood) matByName.mat_picnic_wood.color.set(p.wood);
    if (matByName.mat_picnic_brass) matByName.mat_picnic_brass.color.set(p.brass);
    if (matByName.mat_melon_dew) {
      matByName.mat_melon_dew.color.set(dHex);
      setDayEmissive(matByName.mat_melon_dew, dHex, 0.16);
      setNightEmissive(matByName.mat_melon_dew, dHex, 1.35);
    }
  });

  const buildArcBandPoints = (rOut, rIn, steps) => {
    const pts = [];
    for (let i = 0; i <= steps; i++) {
      const a = -Math.PI * 0.5 - L.halfSpanRad + (i / steps) * (L.halfSpanRad * 2);
      pts.push([Math.cos(a) * rOut, L.rOuter + Math.sin(a) * rOut]);
    }
    for (let i = steps; i >= 0; i--) {
      const a = -Math.PI * 0.5 - L.halfSpanRad + (i / steps) * (L.halfSpanRad * 2);
      pts.push([Math.cos(a) * rIn, L.rOuter + Math.sin(a) * rIn]);
    }
    return pts;
  };

  const fleshPts = [[0, L.rOuter - 0.012 * S]];
  const arcSteps = 18;
  for (let i = 0; i <= arcSteps; i++) {
    const a = -Math.PI * 0.5 - L.halfSpanRad + (i / arcSteps) * (L.halfSpanRad * 2);
    fleshPts.push([Math.cos(a) * L.rFlesh, L.rOuter + Math.sin(a) * L.rFlesh]);
  }
  const fleshGeo = makeBeveledExtrude(fleshPts, L.sliceD, 0.014 * S, {
    axis: 'z', cornerRadius: 0.018 * S, cornerSegments: 3, bevelSegments: 2, smoothBevel: true
  });
  const fleshMesh = markNamedPart(makeMesh('watermelon_flesh_core', fleshGeo, matFlesh));
  fleshMesh.position.set(0, L.sliceBaseY, 0);
  animGroup.add(fleshMesh);
  fleshGeo.dispose();

  const pithPts = buildArcBandPoints(L.rPith, L.rFlesh - 0.006 * S, 18);
  const pithGeo = makeBeveledExtrude(pithPts, L.pithD, 0.010 * S, {
    axis: 'z', cornerRadius: 0.006 * S, cornerSegments: 2, bevelSegments: 2, smoothBevel: true
  });
  const pithMesh = markNamedPart(makeMesh('watermelon_pith_arc', pithGeo, matPith));
  pithMesh.position.set(0, L.sliceBaseY, 0);
  animGroup.add(pithMesh);
  pithGeo.dispose();

  const rindPts = buildArcBandPoints(L.rOuter, L.rPith - 0.006 * S, 20);
  const rindGeo = makeBeveledExtrude(rindPts, L.rindD, 0.012 * S, {
    axis: 'z', cornerRadius: 0.008 * S, cornerSegments: 2, bevelSegments: 2, smoothBevel: true
  });
  const rindMesh = markNamedPart(makeMesh('watermelon_rind_arc', rindGeo, matRind));
  rindMesh.position.set(0, L.sliceBaseY, 0);
  animGroup.add(rindMesh);
  rindGeo.dispose();

  const stripeCount = 7;
  for (let i = 0; i < stripeCount; i++) {
    const u = (i + 0.5) / stripeCount;
    const a = -Math.PI * 0.5 - L.halfSpanRad * 0.86 + u * (L.halfSpanRad * 1.72);
    const rx = Math.cos(a) * (L.rOuter + 0.002 * S);
    const ry = L.sliceBaseY + L.rOuter + Math.sin(a) * (L.rOuter + 0.002 * S);
    const zSpan = L.rindD * 0.44;
    const stripeGeo = makeTaperedTube(
      [[rx, ry, -zSpan], [rx, ry, 0], [rx, ry, zSpan]],
      [0.009 * S, 0.013 * S, 0.009 * S],
      8, 6, { profile: 'strap', aspect: 0.55, normalHint: [Math.cos(a), Math.sin(a), 0] }
    );
    animGroup.add(makeMesh(`watermelon_rind_stripe_${i + 1}`, stripeGeo, matStripe));
    stripeGeo.dispose();
  }

  const rSeed = 0.012 * S;
  const seedLen = 0.032 * S;
  const seedGeo = makeLatheProfile([
    [0, 0],
    [rSeed * 0.72, seedLen * 0.14],
    [rSeed, seedLen * 0.36],
    [rSeed * 0.76, seedLen * 0.68],
    [rSeed * 0.28, seedLen * 0.92],
    [0, seedLen]
  ], 10, [1.0, 1.0, 0.58]);

  const seedsPerSide = Math.max(2, Math.floor(seedCount / 2));
  const seedLayouts = [];
  for (let i = 0; i < seedsPerSide; i++) {
    const isInner = i % 2 === 1 && seedsPerSide >= 4;
    const frac = seedsPerSide === 1 ? 0.5 : i / (seedsPerSide - 1);
    const ang = -Math.PI * 0.5 - L.halfSpanRad * 0.66 + frac * (L.halfSpanRad * 1.32);
    const rad = isInner ? L.rFlesh * 0.44 : L.rFlesh * 0.72;
    seedLayouts.push({ ang, rad });
  }

  for (const [sideTag, sgnZ] of [['f', 1], ['b', -1]]) {
    for (let i = 0; i < seedLayouts.length; i++) {
      const { ang, rad } = seedLayouts[i];
      const sx = Math.cos(ang) * rad;
      const sy = L.apexY + Math.sin(ang) * rad;
      const seed = makeMesh(`watermelon_seed_${sideTag}_${i + 1}`, seedGeo, matSeed);
      seed.position.set(sx, sy, sgnZ * (L.sliceD * 0.5 + 0.002 * S));
      seed.rotation.set(0, 0, ang + Math.PI * 0.5 + (rand() - 0.5) * 0.14);
      animGroup.add(seed);
    }
  }
  seedGeo.dispose();

  const dewGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
  const dewAnchors = [
    [0.0, L.apexY - 0.012 * S, 0.0, 1.25],
    [0.055 * S, L.apexY - 0.058 * S, L.sliceD * 0.48, 0.95],
    [-0.072 * S, L.apexY - 0.088 * S, L.sliceD * 0.48, 0.85],
    [0.088 * S, L.apexY - 0.115 * S, -L.sliceD * 0.48, 0.90],
    [-0.048 * S, L.apexY - 0.065 * S, -L.sliceD * 0.48, 0.80],
    [0.125 * S, L.apexY - 0.052 * S, 0.014 * S, 0.78]
  ];
  for (let i = 0; i < dewAnchors.length; i++) {
    const [dx, dy, dz, dScale] = dewAnchors[i];
    const dew = makeMesh(`watermelon_dew_${i + 1}`, dewGeo, matDew, false);
    dew.position.set(dx, dy, dz);
    dew.scale.set(dScale, dScale * 1.18, dScale * 0.86);
    animGroup.add(dew);
  }
  dewGeo.dispose();

  if (hasGarnishTray) {
    const boardGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boardW, L.boardH, L.boardD, 0.012 * S, 2, 2.35));
    const boardMesh = markNamedPart(makeMesh('picnic_board_base', boardGeo, matWood));
    boardMesh.position.set(0, L.boardH * 0.5, 0);
    animGroup.add(boardMesh);
    boardGeo.dispose();

    const cradleGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rOuter * 0.76, 0.036 * S, 0.034 * S, 0.008 * S, 1, 2.5));
    for (const [cTag, sgnZ] of [['f', 1], ['b', -1]]) {
      const cradle = makeMesh(`board_cradle_${cTag}`, cradleGeo, matWood);
      cradle.position.set(0, L.boardH + 0.010 * S, sgnZ * (L.rindD * 0.5 + 0.016 * S));
      animGroup.add(cradle);
    }
    cradleGeo.dispose();

    const handleGeo = new THREE.TorusGeometry(0.032 * S, 0.008 * S, 8, 14, Math.PI);
    const rivetGeo = new THREE.SphereGeometry(0.008 * S, 8, 6);
    for (const [sTag, sgnX] of [['l', 1], ['r', -1]]) {
      const handle = makeMesh(`board_handle_${sTag}`, handleGeo, matBrass);
      handle.rotation.set(Math.PI * 0.5, 0, sgnX > 0 ? -Math.PI * 0.5 : Math.PI * 0.5);
      handle.position.set(sgnX * (L.boardW * 0.5 - 0.004 * S), L.boardH * 0.5, 0);
      animGroup.add(handle);

      for (const [zTag, sgnZ] of [['f', 1], ['b', -1]]) {
        const rivet = makeMesh(`board_rivet_${sTag}_${zTag}`, rivetGeo, matBrass);
        rivet.position.set(sgnX * (L.boardW * 0.5 - 0.036 * S), L.boardH + 0.001 * S, sgnZ * (L.boardD * 0.5 - 0.034 * S));
        animGroup.add(rivet);
      }
    }
    handleGeo.dispose();
    rivetGeo.dispose();

    const matPlaque = makeCanvasDecal('mat_picnic_plaque_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#3D2718';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#D4A24C';
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(6, 6, w - 12, h - 12);
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.font = 'bold 26px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('SUMMER SLICE', w * 0.5, h * 0.52, w - 28);
    }, { width: 256, height: 64, roughness: 0.34, metalness: 0.22 });
    mountSurfaceDecal('board_front_plaque', boardMesh, matPlaque, [0.18 * S, 0.032 * S], {
      face: '+z',
      offsetUV: [0, 0],
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    const mintT = 0.30;
    const mintX = Math.sin(L.halfSpanRad) * L.rFlesh * mintT;
    const mintY = L.apexY - Math.cos(L.halfSpanRad) * L.rFlesh * mintT;
    const stemGeo = makeTaperedTube(
      [[mintX - 0.012 * S, mintY - 0.016 * S, 0], [mintX + 0.010 * S, mintY + 0.018 * S, 0.004 * S]],
      [0.006 * S, 0.004 * S], 6, 6
    );
    animGroup.add(makeMesh('mint_sprig_stem', stemGeo, matMint));
    stemGeo.dispose();

    const leafPts = [
      [0, 0], [0.022 * S, 0.018 * S], [0.028 * S, 0.048 * S],
      [0.012 * S, 0.078 * S], [0, 0.092 * S], [-0.012 * S, 0.078 * S],
      [-0.028 * S, 0.048 * S], [-0.022 * S, 0.018 * S]
    ];
    const leafGeo = makeBeveledExtrude(leafPts, 0.008 * S, 0.003 * S, {
      axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1, smoothBevel: true
    });
    const leafConfigs = [
      { rot: [-0.32, 0.28, -0.45], scale: 1.0 },
      { rot: [0.35, -0.22, -0.82], scale: 0.88 },
      { rot: [-0.18, 0.42, 0.16], scale: 0.78 }
    ];
    for (let i = 0; i < leafConfigs.length; i++) {
      const cfg = leafConfigs[i];
      const leaf = makeMesh(`mint_leaf_${i + 1}`, leafGeo, matMint);
      leaf.position.set(mintX + 0.008 * S, mintY + 0.012 * S, (i - 1) * 0.006 * S);
      leaf.rotation.set(cfg.rot[0] + (rand() - 0.5) * 0.06, cfg.rot[1], cfg.rot[2]);
      leaf.scale.setScalar(cfg.scale);
      animGroup.add(leaf);
    }
    leafGeo.dispose();

    const pickT = 0.26;
    const pickAnchorX = -Math.sin(L.halfSpanRad) * L.rFlesh * pickT;
    const pickAnchorY = L.apexY - Math.cos(L.halfSpanRad) * L.rFlesh * pickT;
    const pickStart = [pickAnchorX + 0.032 * S, pickAnchorY - 0.045 * S, 0];
    const pickTip = [pickAnchorX - 0.048 * S, pickAnchorY + 0.095 * S, 0];
    const pickShaft = markNamedPart(makeStrutBetween('garnish_pick_shaft', pickStart, pickTip, [0.006 * S, 0.005 * S], matWood, {
      embedA: 0.010 * S, embedB: 0.006 * S, radialSeg: 8, parent: animGroup
    }));
    void pickShaft;

    const pickCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [0.013 * S, 0], [0.013 * S, 0.014 * S], [0, 0.014 * S]
    ], 10));
    const pickCollar = makeMesh('garnish_pick_collar', pickCollarGeo, matBrass);
    pickCollar.position.set(pickTip[0] + 0.009 * S, pickTip[1] - 0.016 * S, 0);
    pickCollar.rotation.set(0, 0, 0.52);
    animGroup.add(pickCollar);
    pickCollarGeo.dispose();

    const pickBeadGeo = new THREE.SphereGeometry(0.022 * S, 12, 10);
    const pickBead = markNamedPart(makeMesh('garnish_pick_bead', pickBeadGeo, matDew, false));
    pickBead.position.set(pickTip[0], pickTip[1], 0);
    animGroup.add(pickBead);
    pickBeadGeo.dispose();
  }

  addSocket('pickup_center', animGroup, [0, L.sliceBaseY + L.rOuter * 0.48, 0], [0, 0, 0], {
    provides: 'pickup'
  });
  addAutoCollider(animGroup, {
    name: 'col_watermelon_main',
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