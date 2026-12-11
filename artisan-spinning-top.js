// Asset: artisan_spinning_top | Pack: boardgame_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup (#6) | Rig: handheld_showcase | Vinyl Chibi Artisan Top
export const meta = {
  id: 'artisan_spinning_top',
  name: 'Artisan Spinning Top',
  pack: 'boardgame_pack',
  archetype: 'loot_pickup',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.28,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['collectible_pickup', 'rotary_toy', 'customizable_colorway'],
  sceneTags: ['spinning_top', 'gasing', 'toy', 'boardgame', 'pickup', 'artisan', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center of gravity of the spinning top for pickup and hand-hold attachment',
    top_fx: 'Crown gem apex for glowing spin trails or status particle effects'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'royal_lacquer',
      options: ['royal_lacquer', 'jade_heirloom', 'celestial_brass']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bodyWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.34,
      min: 0.26,
      max: 0.44,
      step: 0.02
    },
    hasGyroRing: {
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
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Royal Lacquer Top',
      values: { colorway: 'royal_lacquer', accentColor: '', bodyWidth: 0.34, hasGyroRing: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Jade Classic',
      values: { colorway: 'jade_heirloom', accentColor: '', bodyWidth: 0.26, hasGyroRing: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Celestial Gyro',
      values: { colorway: 'celestial_brass', accentColor: '', bodyWidth: 0.44, hasGyroRing: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Luminous Starlight Top',
      values: { colorway: 'celestial_brass', accentColor: '#00E5FF', bodyWidth: 0.36, hasGyroRing: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Bare Wood Top',
      values: { colorway: 'jade_heirloom', accentColor: '#FF9E2C', bodyWidth: 0.40, hasGyroRing: false, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'wooden_dice_set',
    'brass_compass_token',
    'carved_chess_knight',
    'velvet_game_tray'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferPropVfxRoleProfile, mountPivotAtLocal,
    makeMat, makeMesh, makeLatheProfile, makeBeveledExtrude,
    makeFaceted, bakeConvexEdgeHighlight, wrapRibbonOnSurface,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['royal_lacquer', 'jade_heirloom', 'celestial_brass'], 'royal_lacquer');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bodyWidth = clamp(options.bodyWidth, 0.26, 0.44, 0.34);
  const hasGyroRing = options.hasGyroRing !== undefined ? Boolean(options.hasGyroRing) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({ colorway, accentColor, bodyWidth, hasGyroRing, nightMode, scale: S });

  inferPropVfxRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    rarity: 'epic'
  });

  const PALETTES = {
    royal_lacquer: {
      wood: '#9C6B3F',
      lacquer: '#C93B4B',
      trim: '#FFF6E5',
      brass: '#D4A24C',
      steel: '#B8C4D0',
      cord: '#6E4726',
      gem: '#FF9E2C'
    },
    jade_heirloom: {
      wood: '#7A502E',
      lacquer: '#3B8C5A',
      trim: '#E2C285',
      brass: '#C99A45',
      steel: '#A8B6C4',
      cord: '#5A3A22',
      gem: '#00E5FF'
    },
    celestial_brass: {
      wood: '#5A3A22',
      lacquer: '#2F6FD6',
      trim: '#D4A24C',
      brass: '#E2B454',
      steel: '#C4D0DC',
      cord: '#3A414A',
      gem: '#FF3B6B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.royal_lacquer;
  const gemHex = resolveHex(accentColor, pal.gem);

  const rBelly = bodyWidth * 0.5 * S;
  const rDeck = rBelly * 0.64;
  const rTip = 0.008 * S;
  const rFerrule = 0.022 * S;
  const rSpindle = 0.024 * S;
  const rGyroInner = rBelly + 0.014 * S;
  const rGyroOuter = rBelly + 0.036 * S;
  const tipH = 0.068 * S;
  const lowerConeH = 0.124 * S;
  const bellyY = tipH + lowerConeH;
  const shoulderH = 0.072 * S;
  const deckY = bellyY + shoulderH;
  const spindleH = 0.124 * S;
  const handleTopY = deckY + spindleH;
  const gemY = handleTopY + 0.024 * S;

  const L = strictLayout({
    S, rBelly, rDeck, rTip, rFerrule, rSpindle, rGyroInner, rGyroOuter,
    tipH, lowerConeH, bellyY, shoulderH, deckY, spindleH, handleTopY, gemY
  });

  const matWood = makeMat('mat_top_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.02, microKind: 'wood'
  });
  const matLacquer = makeMat('mat_top_lacquer', 'primary_surface', {
    color: pal.lacquer, roughness: 0.36, metalness: 0.04,
    clearcoat: 0.45, clearcoatRoughness: 0.22
  });
  const matTrim = makeMat('mat_top_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.44, metalness: 0.04
  });
  const matBrass = makeMat('mat_top_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matSteel = makeMat('mat_top_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92
  });
  const matCord = makeMat('mat_top_cord', 'cloth_accent', {
    color: pal.cord, roughness: 0.84, metalness: 0.0, microKind: 'woven_basket'
  });
  const matGem = makeMat('mat_top_gem', 'emissive_core', {
    color: gemHex, roughness: 0.12, metalness: 0.15,
    emissive: gemHex, emissiveIntensity: nightMode ? 1.35 : 0.22,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.22,
    nightEmissive: gemHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.royal_lacquer;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_top_wood) matByName.mat_top_wood.color.set(p.wood);
    if (matByName.mat_top_lacquer) matByName.mat_top_lacquer.color.set(p.lacquer);
    if (matByName.mat_top_trim) matByName.mat_top_trim.color.set(p.trim);
    if (matByName.mat_top_brass) matByName.mat_top_brass.color.set(p.brass);
    if (matByName.mat_top_steel) matByName.mat_top_steel.color.set(p.steel);
    if (matByName.mat_top_cord) matByName.mat_top_cord.color.set(p.cord);
    if (matByName.mat_top_gem) {
      matByName.mat_top_gem.color.set(gHex);
      setDayEmissive(matByName.mat_top_gem, gHex, 0.22);
      setNightEmissive(matByName.mat_top_gem, gHex, 1.35);
    }
  });

  const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, 0, 0], {
    role: 'top_spinner',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 120, spinAxis: 'y' }
  }));

  const segMain = lodSeg(24, 14);
  const segSmall = lodSeg(14, 10);

  const tipGeo = makeLatheProfile([
    [0, 0],
    [L.rTip * 0.65, 0.002 * S],
    [L.rTip, 0.008 * S],
    [L.rTip * 1.35, L.tipH * 0.42],
    [L.rFerrule * 0.78, L.tipH * 0.86],
    [L.rFerrule * 0.92, L.tipH],
    [L.rFerrule * 0.92, L.tipH + 0.016 * S],
    [0, L.tipH + 0.016 * S]
  ], segSmall);
  rotorPivot.add(markNamedPart(makeMesh('top_steel_tip', tipGeo, matSteel)));
  tipGeo.dispose();

  const ferruleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rFerrule * 0.86, L.tipH - 0.006 * S],
    [L.rFerrule * 1.24, L.tipH - 0.002 * S],
    [L.rFerrule * 1.34, L.tipH + 0.010 * S],
    [L.rFerrule * 1.24, L.tipH + 0.022 * S],
    [L.rFerrule * 0.86, L.tipH + 0.022 * S],
    [L.rFerrule * 0.86, L.tipH - 0.006 * S]
  ], segSmall));
  rotorPivot.add(markNamedPart(makeMesh('top_tip_ferrule', ferruleGeo, matBrass)));
  ferruleGeo.dispose();

  const bellyGeo = makeLatheProfile([
    [0, L.tipH + 0.004 * S],
    [L.rFerrule * 1.15, L.tipH + 0.008 * S],
    [L.rBelly * 0.36, L.tipH + L.lowerConeH * 0.24],
    [L.rBelly * 0.62, L.tipH + L.lowerConeH * 0.48],
    [L.rBelly * 0.66, L.tipH + L.lowerConeH * 0.56],
    [L.rBelly * 0.86, L.tipH + L.lowerConeH * 0.76],
    [L.rBelly * 0.98, L.bellyY - 0.010 * S],
    [L.rBelly, L.bellyY],
    [L.rBelly * 0.96, L.bellyY + 0.008 * S],
    [0, L.bellyY + 0.008 * S]
  ], segMain);
  rotorPivot.add(markNamedPart(makeMesh('top_wood_belly', bellyGeo, matWood)));
  bellyGeo.dispose();

  const stripeY0 = L.tipH + L.lowerConeH * 0.46;
  const stripeY1 = L.tipH + L.lowerConeH * 0.60;
  const stripeGeo = makeLatheProfile([
    [L.rBelly * 0.61, stripeY0],
    [L.rBelly * 0.67, stripeY0 + 0.003 * S],
    [L.rBelly * 0.74, stripeY1 - 0.003 * S],
    [L.rBelly * 0.68, stripeY1],
    [L.rBelly * 0.61, stripeY0]
  ], segMain);
  rotorPivot.add(markNamedPart(makeMesh('top_lower_stripe_ring', stripeGeo, matTrim)));
  stripeGeo.dispose();

  const shoulderGeo = makeLatheProfile([
    [0, L.bellyY - 0.004 * S],
    [L.rBelly * 0.99, L.bellyY - 0.002 * S],
    [L.rBelly * 0.96, L.bellyY + L.shoulderH * 0.28],
    [L.rBelly * 0.85, L.bellyY + L.shoulderH * 0.64],
    [L.rDeck * 1.06, L.deckY - 0.010 * S],
    [L.rDeck, L.deckY],
    [0, L.deckY]
  ], segMain);
  const shoulderMesh = markNamedPart(makeMesh('top_lacquer_shoulder', shoulderGeo, matLacquer));
  rotorPivot.add(shoulderMesh);
  shoulderGeo.dispose();

  const eqBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rBelly * 0.96, L.bellyY - 0.014 * S],
    [L.rBelly + 0.006 * S, L.bellyY - 0.009 * S],
    [L.rBelly + 0.008 * S, L.bellyY + 0.009 * S],
    [L.rBelly * 0.96, L.bellyY + 0.014 * S],
    [L.rBelly * 0.96, L.bellyY - 0.014 * S]
  ], segMain));
  rotorPivot.add(markNamedPart(makeMesh('top_equator_band', eqBandGeo, matBrass)));
  eqBandGeo.dispose();

  const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rDeck * 0.88, L.deckY - 0.004 * S],
    [L.rDeck * 1.02, L.deckY - 0.004 * S],
    [L.rDeck * 1.04, L.deckY + 0.006 * S],
    [L.rDeck * 0.95, L.deckY + 0.010 * S],
    [L.rDeck * 0.86, L.deckY + 0.006 * S],
    [L.rDeck * 0.88, L.deckY - 0.004 * S]
  ], segMain));
  rotorPivot.add(markNamedPart(makeMesh('top_deck_bezel', bezelGeo, matBrass)));
  bezelGeo.dispose();

  const matMedallion = makeCanvasDecal('mat_top_medallion_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.48;
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.88, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.fillStyle = pal.lacquer;
    for (let i = 0; i < 12; i++) {
      const a0 = (i / 12) * Math.PI * 2;
      const a1 = ((i + 0.45) / 12) * Math.PI * 2;
      ctx2d.beginPath();
      ctx2d.moveTo(cx, cy);
      ctx2d.arc(cx, cy, rad * 0.80, a0, a1);
      ctx2d.closePath();
      ctx2d.fill();
    }

    ctx2d.fillStyle = '#D4A24C';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.34, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = '#FFF6E5';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.58, 0, Math.PI * 2);
    ctx2d.stroke();
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.32, metalness: 0.18 });

  const decalDiam = L.rDeck * 1.66;
  mountSurfaceDecal('top_deck_medallion_decal', shoulderMesh, matMedallion, [decalDiam, decalDiam], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: rotorPivot
  });

  const spCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.deckY - 0.006 * S],
    [L.rSpindle * 1.72, L.deckY - 0.004 * S],
    [L.rSpindle * 1.62, L.deckY + 0.010 * S],
    [L.rSpindle * 1.24, L.deckY + 0.022 * S],
    [0, L.deckY + 0.022 * S]
  ], segSmall));
  rotorPivot.add(markNamedPart(makeMesh('top_spindle_base_collar', spCollarGeo, matBrass)));
  spCollarGeo.dispose();

  const spindleGeo = makeLatheProfile([
    [0, L.deckY - 0.008 * S],
    [L.rSpindle * 1.04, L.deckY + 0.012 * S],
    [L.rSpindle * 0.82, L.deckY + L.spindleH * 0.36],
    [L.rSpindle * 1.18, L.deckY + L.spindleH * 0.66],
    [L.rSpindle * 1.38, L.deckY + L.spindleH * 0.82],
    [L.rSpindle * 1.16, L.handleTopY - 0.006 * S],
    [L.rSpindle * 0.92, L.handleTopY],
    [0, L.handleTopY]
  ], segSmall);
  rotorPivot.add(markNamedPart(makeMesh('top_spindle_handle', spindleGeo, matWood)));
  spindleGeo.dispose();

  const cordGeo = wrapRibbonOnSurface(
    (y, t) => L.rSpindle * (1.02 - 0.18 * t),
    L.deckY + 0.018 * S,
    L.deckY + L.spindleH * 0.44,
    { turns: 3.5, samples: 40, thickness: 0.0045 * S, width: 0.0075 * S, embed: 0.001 * S, profile: 'round' }
  );
  rotorPivot.add(markNamedPart(makeMesh('top_cord_wrap', cordGeo, matCord)));
  cordGeo.dispose();

  for (const [gi, gyFrac, grScale] of [[1, 0.72, 1.32], [2, 0.84, 1.40]]) {
    const gy = L.deckY + L.spindleH * gyFrac;
    const gr = L.rSpindle * grScale;
    const gripRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [gr * 0.86, gy - 0.005 * S],
      [gr + 0.004 * S, gy - 0.003 * S],
      [gr + 0.004 * S, gy + 0.003 * S],
      [gr * 0.86, gy + 0.005 * S],
      [gr * 0.86, gy - 0.005 * S]
    ], segSmall));
    rotorPivot.add(makeMesh(`top_handle_grip_ring_${gi}`, gripRingGeo, matBrass));
    gripRingGeo.dispose();
  }

  const crownCupGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.handleTopY - 0.008 * S],
    [L.rSpindle * 1.24, L.handleTopY - 0.004 * S],
    [L.rSpindle * 1.32, L.handleTopY + 0.008 * S],
    [L.rSpindle * 0.95, L.handleTopY + 0.014 * S],
    [0, L.handleTopY + 0.010 * S]
  ], segSmall));
  rotorPivot.add(markNamedPart(makeMesh('top_crown_cup', crownCupGeo, matBrass)));
  crownCupGeo.dispose();

  const prongGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.005 * S, 0], [0.005 * S, 0], [0.0035 * S, 0.024 * S], [-0.0035 * S, 0.024 * S]],
    0.007 * S, 0.0015 * S, { axis: 'z', bevelSegments: 1 }
  ));
  for (let i = 0; i < 4; i++) {
    const ang = (i * 0.5 + 0.25) * Math.PI;
    const prong = makeMesh(`top_crown_prong_${i + 1}`, prongGeo, matBrass);
    prong.position.set(
      Math.cos(ang) * L.rSpindle * 0.96,
      L.handleTopY + 0.004 * S,
      Math.sin(ang) * L.rSpindle * 0.96
    );
    prong.rotation.y = -ang + Math.PI * 0.5;
    prong.rotation.x = 0.22;
    rotorPivot.add(prong);
  }
  prongGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', rotorPivot, [0, L.gemY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] }
  }));
  const crownGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0)));
  const crownGem = markNamedPart(makeMesh('top_crown_gem', crownGemGeo, matGem, false));
  crownGem.scale.set(1.0, 1.18, 1.0);
  corePivot.add(crownGem);
  crownGemGeo.dispose();

  const pipGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.012 * S, 0)));
  for (let i = 0; i < 4; i++) {
    const ang = (i * 0.5 + 0.25) * Math.PI;
    const pip = makeMesh(`top_equator_pip_${i + 1}`, pipGeo, matGem, false);
    pip.position.set(
      Math.cos(ang) * (L.rBelly + 0.006 * S),
      L.bellyY,
      Math.sin(ang) * (L.rBelly + 0.006 * S)
    );
    pip.rotation.y = -ang;
    rotorPivot.add(pip);
  }
  pipGeo.dispose();

  if (hasGyroRing) {
    const gyroRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [L.rGyroInner, L.bellyY - 0.011 * S],
      [L.rGyroOuter - 0.004 * S, L.bellyY - 0.014 * S],
      [L.rGyroOuter, L.bellyY - 0.006 * S],
      [L.rGyroOuter, L.bellyY + 0.006 * S],
      [L.rGyroOuter - 0.004 * S, L.bellyY + 0.014 * S],
      [L.rGyroInner, L.bellyY + 0.011 * S],
      [L.rGyroInner, L.bellyY - 0.011 * S]
    ], segMain));
    rotorPivot.add(markNamedPart(makeMesh('top_gyro_outer_ring', gyroRingGeo, matBrass)));
    gyroRingGeo.dispose();

    const finLen = L.rGyroOuter - L.rBelly + 0.024 * S;
    const finGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [
        [0, -0.013 * S],
        [finLen, -0.010 * S],
        [finLen + 0.008 * S, 0],
        [finLen, 0.010 * S],
        [0, 0.013 * S]
      ],
      0.014 * S, 0.003 * S, { axis: 'z', bevelSegments: 1 }
    ));
    for (let i = 0; i < 4; i++) {
      const ang = i * Math.PI * 0.5;
      const fin = makeMesh(`top_gyro_fin_${i + 1}`, finGeo, matBrass);
      const rStart = L.rBelly - 0.012 * S;
      fin.position.set(Math.cos(ang) * rStart, L.bellyY, Math.sin(ang) * rStart);
      fin.rotation.y = -ang;
      rotorPivot.add(fin);
    }
    finGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);
    for (let i = 0; i < 8; i++) {
      const ang = (i * 0.25 + 0.125) * Math.PI;
      const rivet = makeMesh(`top_gyro_rivet_${i + 1}`, rivetGeo, matSteel);
      rivet.position.set(
        Math.cos(ang) * (L.rGyroOuter + 0.002 * S),
        L.bellyY,
        Math.sin(ang) * (L.rGyroOuter + 0.002 * S)
      );
      rotorPivot.add(rivet);
    }
    rivetGeo.dispose();

    const weightGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-0.016 * S, -0.009 * S], [0.016 * S, -0.009 * S], [0.012 * S, 0.009 * S], [-0.012 * S, 0.009 * S]],
      0.016 * S, 0.003 * S, { axis: 'z', bevelSegments: 1 }
    ));
    for (let i = 0; i < 4; i++) {
      const ang = (i * 0.5 + 0.25) * Math.PI;
      const rMid = (L.rGyroInner + L.rGyroOuter) * 0.5;
      const weight = makeMesh(`top_gyro_weight_${i + 1}`, weightGeo, matLacquer);
      weight.position.set(Math.cos(ang) * rMid, L.bellyY + 0.013 * S, Math.sin(ang) * rMid);
      weight.rotation.y = -ang + Math.PI * 0.5;
      rotorPivot.add(weight);
    }
    weightGeo.dispose();
  }

  addSocket('pickup_center', animGroup, [0, L.bellyY, 0], [0, 0, 0], {
    provides: 'pickup'
  });
  addSocket('top_fx', rotorPivot, [0, L.gemY + 0.028 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_trail']
  });

  addAutoCollider(animGroup, {
    name: 'col_spinning_top',
    type: 'capsule',
    axis: 'y',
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