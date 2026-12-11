// Asset: radiant_warming_stone | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Role: Cozy camp hearthstone & radiant luminaire with forged iron cradle, brass cage & warming ledges
// Rig: static_diorama + core_pivot (energy_core) | 4-view polish & day/night emissive hot-reload

export const meta = {
  id: 'radiant_warming_stone',
  name: 'Radiant Warming Stone',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.56,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'light_source', 'warmth_emitter', 'customizable_colorway'],
  sceneTags: ['camping', 'hearth', 'warming_stone', 'lantern', 'runestone', 'cozy', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top crown of the brass diffuser cap or stone apex for stacking a small kettle or campfire mug',
    slot_1: 'Right-side grated warming ledge for resting a mug, ration tin, or small camp prop',
    vfx_emitter: 'Radiant stone core center for ember sparks, heat shimmer, or cozy aura particles'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'hearth_ember',
      options: ['hearth_ember', 'frost_hearth', 'sunstone_brass']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    stoneHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.78,
      min: 0.58,
      max: 1.05,
      step: 0.05
    },
    hasBrassCage: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasWarmingLedges: {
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
      label: 'Hearth Ember Warmer',
      values: { colorway: 'hearth_ember', accentColor: '', stoneHeight: 0.78, hasBrassCage: true, hasWarmingLedges: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Trail Cairn',
      values: { colorway: 'frost_hearth', accentColor: '', stoneHeight: 0.58, hasBrassCage: false, hasWarmingLedges: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Sunstone Hearth',
      values: { colorway: 'sunstone_brass', accentColor: '', stoneHeight: 1.05, hasBrassCage: true, hasWarmingLedges: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Midnight Ember Glow',
      values: { colorway: 'hearth_ember', accentColor: '#FF9E2C', stoneHeight: 0.82, hasBrassCage: true, hasWarmingLedges: false, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Frost Camp Stove',
      values: { colorway: 'frost_hearth', accentColor: '#00E5FF', stoneHeight: 0.90, hasBrassCage: false, hasWarmingLedges: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'camp_iron_kettle',
    'wooden_firewood_rack',
    'brass_camp_lantern',
    'cozy_log_bench'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    mountPivotAtLocal, makeStrutBetween,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeBeveledExtrude,
    makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['hearth_ember', 'frost_hearth', 'sunstone_brass'], 'hearth_ember');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const stoneHeight = clamp(options.stoneHeight, 0.58, 1.05, 0.78);
  const hasBrassCage = options.hasBrassCage !== undefined ? Boolean(options.hasBrassCage) : true;
  const hasWarmingLedges = options.hasWarmingLedges !== undefined ? Boolean(options.hasWarmingLedges) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, stoneHeight, hasBrassCage, hasWarmingLedges, nightMode, scale: scaleVal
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
    hearth_ember:   { stone: '#686E78', plinth: '#4B515B', iron: '#343B44', brass: '#D4A24C', wood: '#9C6B3F', leather: '#5A3A22', ember: '#FF8C24', glass: '#FFD39E' },
    frost_hearth:   { stone: '#768292', plinth: '#525C6A', iron: '#2F3845', brass: '#B8C4D0', wood: '#7D5C43', leather: '#47362A', ember: '#00E5FF', glass: '#AEEBFF' },
    sunstone_brass: { stone: '#8B7966', plinth: '#665748', iron: '#3E3732', brass: '#E3B04B', wood: '#A46F3B', leather: '#633B20', ember: '#FF6B2B', glass: '#FFE0A3' }
  };
  const pal = PALETTES[colorway] || PALETTES.hearth_ember;
  const emberHex = resolveHex(accentColor, pal.ember);

  const S = scaleVal;
  const footH = 0.055 * S;
  const plinthBaseH = 0.085 * S;
  const plinthTierH = 0.065 * S;
  const bowlH = 0.145 * S;
  const rPlinth = 0.31 * S;
  const rPlinthTier = 0.255 * S;
  const rBowl = 0.235 * S;
  const bowlBaseY = footH + plinthBaseH + plinthTierH - 0.015 * S;
  const bowlTopY = bowlBaseY + bowlH;
  const stoneH = Math.max(0.32 * S, (stoneHeight * S) - bowlTopY + 0.06 * S);
  const stoneW = 0.30 * S;
  const stoneD = 0.28 * S;
  const corePivotY = bowlTopY - 0.045 * S;
  const stoneTopY = corePivotY + stoneH;
  const rCrown = 0.145 * S;
  const cageTopY = stoneTopY + 0.115 * S;
  const topSocketY = hasBrassCage ? cageTopY + 0.042 * S : stoneTopY + 0.058 * S;
  const ledgeY = bowlBaseY + bowlH * 0.72;
  const ledgeW = 0.175 * S;
  const ledgeD = 0.21 * S;
  const ledgeX = rBowl + ledgeW * 0.5 - 0.012 * S;
  const rRivet = 0.011 * S;
  const rDial = 0.052 * S;

  const L = strictLayout({
    S, footH, plinthBaseH, plinthTierH, bowlH, rPlinth, rPlinthTier, rBowl,
    bowlBaseY, bowlTopY, stoneH, stoneW, stoneD, corePivotY, stoneTopY,
    rCrown, cageTopY, topSocketY, ledgeY, ledgeW, ledgeD, ledgeX,
    rRivet, rDial, hasBrassCage, hasWarmingLedges
  });

  const matStone = makeMat('mat_stone_body', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.88,
    metalness: 0.02,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset
  });
  const matPlinth = makeMat('mat_stone_plinth', 'stone_mineral', {
    color: pal.plinth,
    roughness: 0.90,
    metalness: 0.02,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset
  });
  const matIron = makeMat('mat_iron_frame', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.36,
    metalness: 0.54,
    hdrMetalness: 0.86,
    microKind: 'metal',
    weathering: 'subtle'
  });
  const matBrass = makeMat('mat_brass_trim', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.58,
    hdrMetalness: 0.92,
    microKind: 'metal'
  });
  const matWood = makeMat('mat_wood_grip', 'wood_natural', {
    color: pal.wood,
    roughness: 0.74,
    metalness: 0.02,
    microKind: 'wood'
  });
  const matLeather = makeMat('mat_leather_wrap', 'cloth_accent', {
    color: pal.leather,
    roughness: 0.70,
    metalness: 0.03,
    microKind: 'leather'
  });
  const matEmber = makeMat('mat_ember_core', 'emissive_core', {
    color: emberHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: emberHex,
    emissiveIntensity: nightMode ? 1.45 : 0.35,
    dayEmissive: emberHex,
    dayEmissiveIntensity: 0.35,
    nightEmissive: emberHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matGlass = makeMat('mat_glass_lens', 'glass_clear', {
    color: pal.glass,
    roughness: 0.10,
    metalness: 0.10,
    transparent: true,
    opacity: 0.42,
    depthWrite: false
  });

  const matRuneDecal = makeCanvasDecal('mat_rune_medallion', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rOuter = w * 0.44;
    ctx2d.fillStyle = '#2B2420';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#E3B04B';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter - 10, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#FF9E2C';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter * 0.56, 0, Math.PI * 2);
    ctx2d.stroke();
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * rOuter * 0.56, cy + Math.sin(a) * rOuter * 0.56);
      ctx2d.lineTo(cx + Math.cos(a) * (rOuter - 18), cy + Math.sin(a) * (rOuter - 18));
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#FFE2A8';
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy - rOuter * 0.34);
    ctx2d.lineTo(cx + rOuter * 0.22, cy);
    ctx2d.lineTo(cx, cy + rOuter * 0.34);
    ctx2d.lineTo(cx - rOuter * 0.22, cy);
    ctx2d.closePath();
    ctx2d.fill();
  }, {
    width: 256,
    height: 256,
    clipCircle: true,
    roughness: 0.28,
    metalness: 0.20,
    emissive: emberHex,
    emissiveIntensity: nightMode ? 1.15 : 0.22,
    dayEmissive: emberHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: emberHex,
    nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });

  const matDialDecal = makeCanvasDecal('mat_heat_dial_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rOut = w * 0.45;
    ctx2d.fillStyle = '#F5EAD6';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOut, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#3E3732';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOut - 6, 0, Math.PI * 2);
    ctx2d.stroke();
    for (let i = 0; i <= 6; i++) {
      const a = Math.PI * 0.78 + (i / 6) * Math.PI * 1.44;
      ctx2d.strokeStyle = i >= 5 ? '#C93B4B' : '#3E3732';
      ctx2d.lineWidth = i % 2 === 0 ? 7 : 4;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * (rOut - 34), cy + Math.sin(a) * (rOut - 34));
      ctx2d.lineTo(cx + Math.cos(a) * (rOut - 14), cy + Math.sin(a) * (rOut - 14));
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#3E3732';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('WARMTH', cx, cy + rOut * 0.48, w * 0.56);
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 9;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx + rOut * 0.46, cy - rOut * 0.34);
    ctx2d.stroke();
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 14, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.30, metalness: 0.12 });

  const matPlaqueDecal = makeCanvasDecal('mat_plinth_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3A2C1D';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFE8B8';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('HEARTH CORE', w * 0.5, h * 0.5, w - 36);
  }, { width: 256, height: 96, roughness: 0.34, metalness: 0.25 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.hearth_ember;
    const eHex = rHex(applied.accentColor, p.ember);
    if (matByName.mat_stone_body) matByName.mat_stone_body.color.set(p.stone);
    if (matByName.mat_stone_plinth) matByName.mat_stone_plinth.color.set(p.plinth);
    if (matByName.mat_iron_frame) matByName.mat_iron_frame.color.set(p.iron);
    if (matByName.mat_brass_trim) matByName.mat_brass_trim.color.set(p.brass);
    if (matByName.mat_wood_grip) matByName.mat_wood_grip.color.set(p.wood);
    if (matByName.mat_leather_wrap) matByName.mat_leather_wrap.color.set(p.leather);
    if (matByName.mat_glass_lens) matByName.mat_glass_lens.color.set(p.glass);
    if (matByName.mat_ember_core) {
      matByName.mat_ember_core.color.set(eHex);
      setDayEmissive(matByName.mat_ember_core, eHex, 0.35);
      setNightEmissive(matByName.mat_ember_core, eHex, 1.45);
    }
    if (matByName.mat_rune_medallion) {
      setDayEmissive(matByName.mat_rune_medallion, eHex, 0.22);
      setNightEmissive(matByName.mat_rune_medallion, eHex, 1.15);
    }
  });

  // 1. Stepped octagonal stone hearth plinth + 4 forged iron claw feet
  const plinthBaseGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, 0],
    [L.rPlinth, 0],
    [L.rPlinth * 1.02, L.plinthBaseH * 0.28],
    [L.rPlinth * 0.96, L.plinthBaseH * 0.85],
    [L.rPlinth * 0.88, L.plinthBaseH],
    [0, L.plinthBaseH]
  ], 8)));
  const plinthBase = markNamedPart(makeMesh('hearth_plinth_base', plinthBaseGeo, matPlinth));
  plinthBase.position.set(0, L.footH * 0.72, 0);
  plinthBase.rotation.y = Math.PI / 8;
  animGroup.add(plinthBase);
  plinthBaseGeo.dispose();

  const plinthTierGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, 0],
    [L.rPlinthTier, 0],
    [L.rPlinthTier * 0.96, L.plinthTierH * 0.78],
    [L.rPlinthTier * 0.86, L.plinthTierH],
    [0, L.plinthTierH]
  ], 8)));
  const plinthTier = markNamedPart(makeMesh('hearth_plinth_tier', plinthTierGeo, matStone));
  plinthTier.position.set(0, L.footH * 0.72 + L.plinthBaseH - 0.008 * S, 0);
  plinthTier.rotation.y = Math.PI / 8;
  animGroup.add(plinthTier);
  plinthTierGeo.dispose();

  const footPts = [
    [-0.048 * S, 0],
    [0.048 * S, 0],
    [0.036 * S, L.footH + 0.038 * S],
    [-0.036 * S, L.footH + 0.038 * S]
  ];
  const footGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(footPts, 0.072 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 2 }));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

  for (let i = 0; i < 4; i++) {
    const ang = Math.PI * 0.25 + i * Math.PI * 0.5;
    const fx = Math.cos(ang) * (L.rPlinth * 0.84);
    const fz = Math.sin(ang) * (L.rPlinth * 0.84);
    const foot = makeMesh(`iron_foot_${i}`, footGeo, matIron);
    foot.position.set(fx, 0, fz);
    foot.rotation.y = -ang + Math.PI * 0.5;
    animGroup.add(foot);

    const rivet = makeMesh(`foot_rivet_${i}`, rivetGeo, matBrass);
    rivet.position.set(Math.cos(ang) * (L.rPlinth * 0.96), L.footH + 0.015 * S, Math.sin(ang) * (L.rPlinth * 0.96));
    animGroup.add(rivet);
  }
  footGeo.dispose();

  // Front brass nameplate plaque on plinth apron
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.165 * S, 0.056 * S, 0.022 * S, 0.006 * S, 1, 2.6));
  const plaqueMesh = markNamedPart(makeMesh('plinth_plaque', plaqueGeo, matBrass));
  plaqueMesh.position.set(0, L.footH * 0.72 + L.plinthBaseH * 0.52, L.rPlinth * 0.90);
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  mountSurfaceDecal('plinth_plaque_text', plaqueMesh, matPlaqueDecal, [0.145 * S, 0.044 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 2. Iron-banded recessed ember cradle bowl + glowing ember bed
  const bowlGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rBowl * 0.72, 0],
    [L.rBowl * 0.94, L.bowlH * 0.36],
    [L.rBowl * 1.04, L.bowlH * 0.78],
    [L.rBowl * 1.02, L.bowlH],
    [L.rBowl * 0.82, L.bowlH],
    [L.rBowl * 0.74, L.bowlH * 0.42],
    [0, L.bowlH * 0.38]
  ], lodSeg(12, 8)));
  const bowlMesh = markNamedPart(makeMesh('hearth_cradle_bowl', bowlGeo, matIron));
  bowlMesh.position.set(0, L.bowlBaseY, 0);
  animGroup.add(bowlMesh);
  bowlGeo.dispose();

  const rimBandGeo = new THREE.TorusGeometry(L.rBowl * 1.02, 0.018 * S, 8, lodSeg(16, 10));
  const rimBand = markNamedPart(makeMesh('cradle_rim_band', rimBandGeo, matBrass));
  rimBand.rotation.x = Math.PI * 0.5;
  rimBand.position.set(0, L.bowlTopY - 0.014 * S, 0);
  animGroup.add(rimBand);
  rimBandGeo.dispose();

  const coalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(0.038 * S, 0)));
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2 + 0.25;
    const coal = makeMesh(`ember_coal_${i}`, coalGeo, i % 2 === 0 ? matEmber : matPlinth, i % 2 !== 0);
    coal.position.set(
      Math.cos(a) * (L.rBowl * 0.56),
      L.bowlBaseY + L.bowlH * 0.74 + (rand() - 0.5) * 0.012 * S,
      Math.sin(a) * (L.rBowl * 0.56)
    );
    coal.rotation.set(rand() * 1.5, rand() * 3.1, rand() * 1.5);
    coal.scale.set(1.15, 0.72, 0.95);
    animGroup.add(coal);
  }
  coalGeo.dispose();

  // 4 forged cradle struts linking plinth corners to rim band
  for (let i = 0; i < 4; i++) {
    const a = Math.PI * 0.25 + i * Math.PI * 0.5;
    const pBot = [Math.cos(a) * (L.rPlinth * 0.82), L.footH + L.plinthBaseH * 0.55, Math.sin(a) * (L.rPlinth * 0.82)];
    const pTop = [Math.cos(a) * (L.rBowl * 0.96), L.bowlTopY - 0.012 * S, Math.sin(a) * (L.rBowl * 0.96)];
    makeStrutBetween(`cradle_strut_${i}`, pBot, pTop, [0.018 * S, 0.014 * S], matIron, {
      embed: 0.022 * S,
      radialSeg: 6,
      parent: animGroup
    });
  }

  // 3. Hero Radiant Warming Stone under core_pivot (standard energy_core contract)
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.corePivotY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 0, spinAxis: 'y', bobAmpMeters: 0.008 * S, bobHz: 0.45 }
  }));

  const stoneGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.stoneW, L.stoneH, L.stoneD, 0.068 * S, {
    segments: 2,
    smoothness: 2.35,
    taper: 0.78,
    taperAnchor: 'bottom'
  }));
  const stoneMesh = markNamedPart(makeMesh('warming_stone_monolith', stoneGeo, matStone));
  stoneMesh.position.set(0, L.stoneH * 0.5, 0);
  corePivot.add(stoneMesh);
  stoneGeo.dispose();

  // Lower & upper brass stone-girdle bands with chunky rivets
  const lowerGirdleGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.stoneW * 1.03, 0.036 * S, L.stoneD * 1.03, 0.012 * S, 1, 2.6));
  const lowerGirdle = markNamedPart(makeMesh('stone_girdle_lower', lowerGirdleGeo, matIron));
  lowerGirdle.position.set(0, L.stoneH * 0.22, 0);
  corePivot.add(lowerGirdle);
  lowerGirdleGeo.dispose();

  const upperGirdleGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.stoneW * 0.88, 0.032 * S, L.stoneD * 0.88, 0.010 * S, 1, 2.6));
  const upperGirdle = markNamedPart(makeMesh('stone_girdle_upper', upperGirdleGeo, matBrass));
  upperGirdle.position.set(0, L.stoneH * 0.78, 0);
  corePivot.add(upperGirdle);
  upperGirdleGeo.dispose();

  for (let i = 0; i < 4; i++) {
    const a = Math.PI * 0.25 + i * Math.PI * 0.5;
    const rx = Math.cos(a) * (L.stoneW * 0.52);
    const rz = Math.sin(a) * (L.stoneD * 0.52);
    const rv = makeMesh(`girdle_rivet_${i}`, rivetGeo, matBrass);
    rv.position.set(rx, L.stoneH * 0.22, rz);
    corePivot.add(rv);
  }
  rivetGeo.dispose();

  // Glowing faceted ember crystals embedded on all 4 faces + crown apex
  const sideCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.044 * S, 0)));
  const crystalDirs = [
    ['front', 0, L.stoneD * 0.44, 0, 0],
    ['back', 0, -L.stoneD * 0.44, 0, Math.PI],
    ['left', L.stoneW * 0.44, 0, 0, Math.PI * 0.5],
    ['right', -L.stoneW * 0.44, 0, 0, -Math.PI * 0.5]
  ];
  for (const [tag, cx, cz, rx, ry] of crystalDirs) {
    const cMesh = makeMesh(`core_crystal_${tag}`, sideCrystalGeo, matEmber, false);
    cMesh.position.set(cx, L.stoneH * 0.54, cz);
    cMesh.rotation.set(rx, ry, 0.15);
    cMesh.scale.set(0.85, 1.55, 0.72);
    corePivot.add(cMesh);
  }
  sideCrystalGeo.dispose();

  const apexGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.058 * S, 0)));
  const apexGem = markNamedPart(makeMesh('core_apex_gem', apexGemGeo, matEmber, false));
  apexGem.position.set(0, L.stoneH + 0.018 * S, 0);
  apexGem.scale.set(1.05, 1.35, 1.05);
  corePivot.add(apexGem);
  apexGemGeo.dispose();

  const apexCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.092 * S, 0],
    [0.082 * S, 0.028 * S],
    [0.062 * S, 0.036 * S],
    [0, 0.036 * S]
  ], 8));
  const apexCollar = makeMesh('core_apex_collar', apexCollarGeo, matBrass);
  apexCollar.position.set(0, L.stoneH - 0.016 * S, 0);
  corePivot.add(apexCollar);
  apexCollarGeo.dispose();

  // Front runic medallion bezel + circular decal + clear quartz heat-lens
  const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.064 * S, 0],
    [0.064 * S, 0.016 * S],
    [0.056 * S, 0.022 * S],
    [0, 0.022 * S]
  ], lodSeg(16, 10)));
  const frontBezel = markNamedPart(makeMesh('front_rune_bezel', bezelGeo, matBrass));
  frontBezel.rotation.x = Math.PI * 0.5;
  frontBezel.position.set(0, L.stoneH * 0.44, L.stoneD * 0.44);
  corePivot.add(frontBezel);

  mountSurfaceDecal('front_rune_decal', frontBezel, matRuneDecal, [0.102 * S, 0.102 * S], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: corePivot
  });

  const lensGeo = new THREE.SphereGeometry(0.052 * S, lodSeg(14, 8), 8, 0, Math.PI * 2, 0, Math.PI * 0.45);
  const frontLens = makeMesh('front_quartz_lens', lensGeo, matGlass, false);
  frontLens.rotation.x = Math.PI * 0.5;
  frontLens.position.set(0, L.stoneH * 0.44, L.stoneD * 0.44 + 0.016 * S);
  corePivot.add(frontLens);
  lensGeo.dispose();

  // Rear brass heat-dial gauge for back_34 richness
  const backDialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rDial, 0],
    [L.rDial, 0.018 * S],
    [L.rDial * 0.88, 0.024 * S],
    [0, 0.024 * S]
  ], lodSeg(16, 10)));
  const backDial = markNamedPart(makeMesh('back_heat_gauge', backDialGeo, matBrass));
  backDial.rotation.x = -Math.PI * 0.5;
  backDial.position.set(0, L.stoneH * 0.44, -L.stoneD * 0.44);
  corePivot.add(backDial);
  backDialGeo.dispose();
  bezelGeo.dispose();

  mountSurfaceDecal('back_heat_gauge_face', backDial, matDialDecal, [L.rDial * 1.68, L.rDial * 1.68], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: corePivot
  });

  // 4. Optional Structure Knob #1: Curved brass heat-guard cage + chimney cap + carrying bail
  if (L.hasBrassCage) {
    for (let i = 0; i < 4; i++) {
      const a = Math.PI * 0.25 + i * Math.PI * 0.5;
      const ca = Math.cos(a);
      const sa = Math.sin(a);
      const ribPts = [
        [ca * (L.rBowl * 0.96), L.bowlTopY - 0.02 * S, sa * (L.rBowl * 0.96)],
        [ca * (L.rBowl * 1.10), L.bowlTopY + L.stoneH * 0.34, sa * (L.rBowl * 1.10)],
        [ca * (L.rBowl * 0.92), L.stoneTopY - 0.02 * S, sa * (L.rBowl * 0.92)],
        [ca * (L.rCrown * 0.94), L.cageTopY, sa * (L.rCrown * 0.94)]
      ];
      const ribGeo = makeTaperedTube(ribPts, [0.014 * S, 0.012 * S, 0.011 * S, 0.012 * S], lodSeg(14, 8), 6, {
        profile: 'd_trim',
        capEnds: true
      });
      const ribMesh = makeMesh(`cage_rib_${i}`, ribGeo, matBrass);
      animGroup.add(ribMesh);
      ribGeo.dispose();
    }

    const crownRingGeo = new THREE.TorusGeometry(L.rCrown, 0.016 * S, 8, lodSeg(16, 10));
    const crownRing = markNamedPart(makeMesh('cage_crown_ring', crownRingGeo, matBrass));
    crownRing.rotation.x = Math.PI * 0.5;
    crownRing.position.set(0, L.cageTopY, 0);
    animGroup.add(crownRing);
    crownRingGeo.dispose();

    const capDomeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [L.rCrown * 1.06, 0],
      [L.rCrown * 0.88, 0.028 * S],
      [L.rCrown * 0.45, 0.044 * S],
      [0, 0.046 * S]
    ], lodSeg(12, 8)));
    const capDome = markNamedPart(makeMesh('cage_cap_dome', capDomeGeo, matIron));
    capDome.position.set(0, L.cageTopY + 0.008 * S, 0);
    animGroup.add(capDome);
    capDomeGeo.dispose();

    // Carrying bail arch with leather-wrapped wooden grip
    const bailPts = [];
    const bailSegs = 12;
    const bailSpan = L.rBowl * 1.04;
    const bailBaseY = L.bowlTopY + L.stoneH * 0.62;
    const bailPeakY = L.cageTopY + 0.145 * S;
    for (let i = 0; i <= bailSegs; i++) {
      const t = i / bailSegs;
      const theta = Math.PI * t;
      bailPts.push([
        Math.cos(theta) * bailSpan,
        bailBaseY + Math.sin(theta) * (bailPeakY - bailBaseY),
        -0.025 * S * Math.sin(theta)
      ]);
    }
    const bailGeo = makeTaperedTube(bailPts, 0.011 * S, lodSeg(16, 10), 6, { capEnds: true });
    const bailMesh = markNamedPart(makeMesh('carry_bail_arch', bailGeo, matIron));
    animGroup.add(bailMesh);
    bailGeo.dispose();

    const gripGeo = makeRoundedBox(0.115 * S, 0.034 * S, 0.034 * S, 0.014 * S, 1, 2.4);
    const gripMesh = makeMesh('carry_bail_grip', gripGeo, matLeather);
    gripMesh.position.set(0, bailPeakY, -0.025 * S);
    animGroup.add(gripMesh);
    gripGeo.dispose();

    const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.042 * S, 0.042 * S, 0.008 * S, 1, 2.6));
    for (const sx of [-1, 1]) {
      const lug = makeMesh(`bail_lug_${sx > 0 ? 'l' : 'r'}`, lugGeo, matBrass);
      lug.position.set(sx * bailSpan, bailBaseY, 0);
      animGroup.add(lug);
    }
    lugGeo.dispose();
  }

  // 5. Optional Structure Knob #2: Flanking warming ledges, iron knee brackets, kettle grates & kindling bundle
  if (L.hasWarmingLedges) {
    const shelfGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.ledgeW, 0.032 * S, L.ledgeD, 0.008 * S, 1, 2.5));
    const grateBarGeo = makeRoundedBox(L.ledgeW * 0.84, 0.010 * S, 0.016 * S, 0.003 * S, 1, 2.6);

    for (const sx of [-1, 1]) {
      const sideTag = sx > 0 ? 'l' : 'r';
      const shelf = markNamedPart(makeMesh(`warming_ledge_${sideTag}`, shelfGeo, matWood));
      shelf.position.set(sx * L.ledgeX, L.ledgeY, 0);
      animGroup.add(shelf);

      // Angled iron support bracket from plinth to shelf underside
      makeStrutBetween(
        `ledge_bracket_${sideTag}`,
        [sx * (L.rPlinth * 0.78), L.footH + L.plinthBaseH * 0.75, 0],
        [sx * (L.ledgeX + L.ledgeW * 0.22), L.ledgeY - 0.012 * S, 0],
        [0.016 * S, 0.014 * S],
        matIron,
        { embed: 0.018 * S, radialSeg: 6, parent: animGroup }
      );

      // 3 raised brass grate bars cleanly stepped above wood shelf
      for (const [gi, gz] of [[-1, -0.056 * S], [0, 0], [1, 0.056 * S]]) {
        const bar = makeMesh(`grate_bar_${sideTag}_${gi + 1}`, grateBarGeo, matBrass);
        bar.position.set(sx * L.ledgeX, L.ledgeY + 0.022 * S, gz);
        animGroup.add(bar);
      }
    }
    shelfGeo.dispose();
    grateBarGeo.dispose();

    // Asymmetric hero accent on left ledge (+X): miniature bundled kindling sticks + leather strap
    const logGeo = makeLatheProfile([
      [0, -0.078 * S],
      [0.019 * S, -0.078 * S],
      [0.021 * S, 0],
      [0.018 * S, 0.078 * S],
      [0, 0.078 * S]
    ], 7);
    const logOffsets = [
      [-0.020 * S, 0.044 * S, 0.04],
      [0.020 * S, 0.044 * S, -0.05],
      [0.0, 0.076 * S, 0.03]
    ];
    for (const [li, [ox, oy, tilt]] of logOffsets.entries()) {
      const logMesh = makeMesh(`kindling_log_${li}`, logGeo, matWood);
      logMesh.rotation.set(Math.PI * 0.5, tilt, 0);
      logMesh.position.set(L.ledgeX + ox, L.ledgeY + oy, 0);
      animGroup.add(logMesh);
    }
    logGeo.dispose();

    const strapGeo = new THREE.TorusGeometry(0.044 * S, 0.008 * S, 6, 12);
    const strapMesh = makeMesh('kindling_strap', strapGeo, matLeather);
    strapMesh.position.set(L.ledgeX, L.ledgeY + 0.056 * S, 0);
    animGroup.add(strapMesh);
    strapGeo.dispose();
  }

  // 6. Standard Sockets & Analytical Collider
  addSocket('top_stack', animGroup, [0, L.topSocketY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [-L.ledgeX, L.ledgeY + 0.030 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('vfx_emitter', corePivot, [0, L.stoneH * 0.5, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_trail']
  });

  addAutoCollider(animGroup, {
    name: 'col_warming_stone_body',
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