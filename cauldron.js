// Asset: cauldron | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'cauldron',
  name: 'Alchemy Cauldron',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.65,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'crafting_station', 'emissive_brew', 'customizable_colorway'],
  sceneTags: ['cauldron', 'alchemy', 'crafting', 'potion', 'magic', 'dungeon', 'brew'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of bubbling brew surface for spell VFX, steam, or floating ingredients',
    top_stack: 'Top rim center for resting lids, alchemy grates, or small props',
    slot_1: 'Front-left hearthstone perch for potion vials or ingredient jars'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'emerald_witch',
      options: ['emerald_witch', 'crimson_alchemist', 'arcane_amethyst']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    cauldronWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.92,
      min: 0.72,
      max: 1.18,
      step: 0.04
    },
    hasHearthFire: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasStirringLadle: {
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
      label: 'Emerald Witch Cauldron',
      values: { colorway: 'emerald_witch', accentColor: '', cauldronWidth: 0.92, hasHearthFire: true, hasStirringLadle: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Tabletop Kettle',
      values: { colorway: 'crimson_alchemist', accentColor: '', cauldronWidth: 0.72, hasHearthFire: false, hasStirringLadle: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Arcane Vat',
      values: { colorway: 'arcane_amethyst', accentColor: '', cauldronWidth: 1.16, hasHearthFire: true, hasStirringLadle: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Midnight Brewing Cauldron',
      values: { colorway: 'emerald_witch', accentColor: '#00E5FF', cauldronWidth: 0.96, hasHearthFire: true, hasStirringLadle: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Alchemist Mixing Pot',
      values: { colorway: 'crimson_alchemist', accentColor: '#FF9E2C', cauldronWidth: 1.04, hasHearthFire: false, hasStirringLadle: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'alchemy_potion_rack',
    'mortar_and_pestle',
    'glowing_herb_bundle',
    'alchemist_brewing_table'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, lodSeg, strictLayout,
    mountPivotAtLocal, makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeSmoothBlob, makeLatheProfile,
    makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, inferSpatialPropRoleProfile,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['emerald_witch', 'crimson_alchemist', 'arcane_amethyst'], 'emerald_witch');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cauldronWidth = clamp(options.cauldronWidth, 0.72, 1.18, 0.92);
  const hasHearthFire = options.hasHearthFire !== undefined ? Boolean(options.hasHearthFire) : true;
  const hasStirringLadle = options.hasStirringLadle !== undefined ? Boolean(options.hasStirringLadle) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, cauldronWidth, hasHearthFire, hasStirringLadle, nightMode, scale: scaleVal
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
    emerald_witch:     { iron: '#363D47', trim: '#D4A24C', stone: '#6F7784', wood: '#8C5B34', leather: '#5A3A22', brew: '#2EE66B', ember: '#FF7A1A', glass: '#9CE3F8' },
    crimson_alchemist: { iron: '#3B353E', trim: '#E09F4B', stone: '#7C746E', wood: '#784828', leather: '#4E311E', brew: '#FF3B6B', ember: '#FF9E2C', glass: '#F6C2D0' },
    arcane_amethyst:   { iron: '#2F3545', trim: '#B8C4D0', stone: '#626A7A', wood: '#6A4A36', leather: '#3F2D4A', brew: '#9B5CFF', ember: '#00E5FF', glass: '#C7B8FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.emerald_witch;
  const brewHex = resolveHex(accentColor, pal.brew);
  const emberHex = resolveHex(accentColor, pal.ember);

  const S = scaleVal;
  const rBelly = cauldronWidth * 0.5 * S;
  const rRim = rBelly * 0.80;
  const rNeck = rBelly * 0.72;
  const rInner = rNeck * 0.85;
  const bellyY = (hasHearthFire ? 0.175 : 0.125) * S;
  const bowlH = 0.60 * S;
  const rimY = bellyY + bowlH;
  const brewY = rimY - 0.088 * S;
  const bandY = bellyY + bowlH * 0.44;
  const rHearth = rBelly * 1.14;
  const stoneH = 0.095 * S;
  const footH = 0.036 * S;
  const smoothness = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    S, rBelly, rRim, rNeck, rInner, bellyY, bowlH, rimY, brewY, bandY,
    rHearth, stoneH, footH, smoothness
  });

  const matIron = makeMat('mat_cauldron_iron', 'primary_surface', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86,
    weathering: 'subtle', aoMode: 'cool'
  });
  const matTrim = makeMat('mat_cauldron_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90,
    aoMode: 'warm'
  });
  const matStone = makeMat('mat_hearth_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'stone', weathering: 'subtle'
  });
  const matWood = makeMat('mat_cauldron_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.03,
    microTexture: true, microKind: 'wood', aoMode: 'warm'
  });
  const matLeather = makeMat('mat_cauldron_leather', 'cloth_accent', {
    color: pal.leather, roughness: 0.70, metalness: 0.03,
    microTexture: true, microKind: 'leather'
  });
  const matGlass = makeMat('mat_vial_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.46, depthWrite: false
  });
  const matBrew = makeMat('mat_cauldron_brew', 'emissive_core', {
    color: brewHex, roughness: 0.12, metalness: 0.12,
    emissive: brewHex, emissiveIntensity: nightMode ? 1.25 : 0.24,
    dayEmissive: brewHex, dayEmissiveIntensity: 0.24,
    nightEmissive: brewHex, nightEmissiveIntensity: 1.25,
    nightUseAccent: true
  });
  const matEmber = makeMat('mat_hearth_ember', 'emissive_core', {
    color: emberHex, roughness: 0.80, metalness: 0.02,
    emissive: emberHex, emissiveIntensity: nightMode ? 1.18 : 0.26,
    dayEmissive: emberHex, dayEmissiveIntensity: 0.26,
    nightEmissive: emberHex, nightEmissiveIntensity: 1.18,
    nightUseAccent: true
  });

  const matGlyphDecal = makeCanvasDecal('mat_cauldron_glyph_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B241B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#F2C96B';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.52, w * 0.18, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#2B241B';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.56, h * 0.47, w * 0.15, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#FFF2C6';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.62, h * 0.36, w * 0.045, 0, Math.PI * 2);
    ctx2d.fill();
  }, { size: 256, roughness: 0.30, metalness: 0.35, clipCircle: true });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.emerald_witch;
    const bHex = rHex(applied.accentColor, p.brew);
    const eHex = rHex(applied.accentColor, p.ember);
    if (matByName.mat_cauldron_iron) matByName.mat_cauldron_iron.color.set(p.iron);
    if (matByName.mat_cauldron_trim) matByName.mat_cauldron_trim.color.set(p.trim);
    if (matByName.mat_hearth_stone) matByName.mat_hearth_stone.color.set(p.stone);
    if (matByName.mat_cauldron_wood) matByName.mat_cauldron_wood.color.set(p.wood);
    if (matByName.mat_cauldron_leather) matByName.mat_cauldron_leather.color.set(p.leather);
    if (matByName.mat_vial_glass) matByName.mat_vial_glass.color.set(p.glass);
    if (matByName.mat_cauldron_brew) {
      matByName.mat_cauldron_brew.color.set(bHex);
      setDayEmissive(matByName.mat_cauldron_brew, bHex, 0.24);
      setNightEmissive(matByName.mat_cauldron_brew, bHex, 1.25);
    }
    if (matByName.mat_hearth_ember) {
      matByName.mat_hearth_ember.color.set(eHex);
      setDayEmissive(matByName.mat_hearth_ember, eHex, 0.26);
      setNightEmissive(matByName.mat_hearth_ember, eHex, 1.18);
    }
  });

  // 1. Primary Mass: Hollow Cast-Iron Cauldron Vessel (Watertight Lathe)
  const vesselPairs = [
    [0, L.bellyY],
    [L.rBelly * 0.42, L.bellyY + 0.012 * S],
    [L.rBelly * 0.78, L.bellyY + L.bowlH * 0.14],
    [L.rBelly * 0.97, L.bellyY + L.bowlH * 0.30],
    [L.rBelly, L.bandY],
    [L.rBelly * 0.94, L.bellyY + L.bowlH * 0.62],
    [L.rNeck, L.bellyY + L.bowlH * 0.82],
    [L.rRim * 1.07, L.rimY - 0.042 * S],
    [L.rRim * 1.10, L.rimY - 0.016 * S],
    [L.rRim * 1.04, L.rimY],
    [L.rInner * 1.04, L.rimY],
    [L.rInner, L.rimY - 0.028 * S],
    [L.rInner * 0.96, L.brewY - 0.075 * S],
    [0, L.brewY - 0.075 * S]
  ];
  const vesselGeo = makeLatheProfile(vesselPairs, lodSeg(28, 16), null, 40);
  const vesselMesh = markNamedPart(makeMesh('cauldron_body', vesselGeo, matIron));
  animGroup.add(vesselMesh);
  vesselGeo.dispose();

  // 2. Secondary Mass: Equatorial Brass Band & Chunky Domed Rivets
  const bandHalfH = 0.032 * S;
  const bandPairs = [
    [L.rBelly - 0.008 * S, L.bandY - bandHalfH],
    [L.rBelly + 0.014 * S, L.bandY - bandHalfH + 0.008 * S],
    [L.rBelly + 0.018 * S, L.bandY],
    [L.rBelly + 0.014 * S, L.bandY + bandHalfH - 0.008 * S],
    [L.rBelly - 0.008 * S, L.bandY + bandHalfH],
    [L.rBelly - 0.008 * S, L.bandY - bandHalfH]
  ];
  const bandGeo = bakeConvexEdgeHighlight(makeLatheProfile(bandPairs, lodSeg(28, 16), null, 35));
  const bandMesh = markNamedPart(makeMesh('cauldron_belly_band', bandGeo, matTrim));
  animGroup.add(bandMesh);
  bandGeo.dispose();

  const rimRingPairs = [
    [L.rNeck - 0.006 * S, L.bellyY + L.bowlH * 0.80],
    [L.rNeck + 0.016 * S, L.bellyY + L.bowlH * 0.82],
    [L.rNeck + 0.016 * S, L.bellyY + L.bowlH * 0.855],
    [L.rNeck - 0.006 * S, L.bellyY + L.bowlH * 0.87],
    [L.rNeck - 0.006 * S, L.bellyY + L.bowlH * 0.80]
  ];
  const rimCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile(rimRingPairs, lodSeg(24, 14), null, 35));
  const rimCollarMesh = makeMesh('cauldron_neck_collar', rimCollarGeo, matTrim);
  animGroup.add(rimCollarMesh);
  rimCollarGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.016 * S, 8, 6);
  for (let i = 0; i < 8; i++) {
    const ang = (i / 8) * Math.PI * 2 + Math.PI / 8;
    const rivet = makeMesh(`cauldron_rivet_${i + 1}`, rivetGeo, matTrim);
    rivet.position.set(
      Math.cos(ang) * (L.rBelly + 0.013 * S),
      L.bandY,
      Math.sin(ang) * (L.rBelly + 0.013 * S)
    );
    animGroup.add(rivet);
  }
  rivetGeo.dispose();

  // 3. Sculpted Curved Tripod Legs & Grounded Claw Feet (3 legs at 30, 150, 270 deg)
  const footPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.092 * S, L.footH, 0.105 * S, 0.014 * S, 2, L.smoothness, 0.86));
  const legAnglesDeg = [30, 150, 270];
  for (let li = 0; li < legAnglesDeg.length; li++) {
    const rad = (legAnglesDeg[li] * Math.PI) / 180;
    const cx = Math.cos(rad);
    const sz = Math.sin(rad);
    const legPts = [
      [cx * L.rBelly * 0.56, L.bellyY + 0.125 * S, sz * L.rBelly * 0.56],
      [cx * L.rBelly * 0.72, L.bellyY + 0.045 * S, sz * L.rBelly * 0.72],
      [cx * L.rBelly * 0.80, L.bellyY * 0.52, sz * L.rBelly * 0.80],
      [cx * L.rBelly * 0.77, L.footH * 0.65, sz * L.rBelly * 0.77]
    ];
    const legGeo = makeTaperedTube(legPts, [0.056 * S, 0.048 * S, 0.040 * S, 0.036 * S], lodSeg(12, 8), lodSeg(10, 6), { capEnds: true });
    const legMesh = markNamedPart(makeMesh(`cauldron_leg_${li + 1}`, legGeo, matIron));
    animGroup.add(legMesh);
    legGeo.dispose();

    const footPad = makeMesh(`cauldron_foot_${li + 1}`, footPadGeo, matIron);
    footPad.position.set(cx * L.rBelly * 0.77, L.footH * 0.5, sz * L.rBelly * 0.77);
    footPad.rotation.y = Math.atan2(cx, sz);
    animGroup.add(footPad);
  }
  footPadGeo.dispose();

  // 4. Twin Forged Side Carrying Lugs & Hanging Rings (+X / -X)
  const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.072 * S, 0.068 * S, 0.014 * S, 2, L.smoothness));
  const ringGeo = new THREE.TorusGeometry(0.078 * S, 0.017 * S, 8, lodSeg(18, 12));
  const lugY = L.bellyY + L.bowlH * 0.70;
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const lug = markNamedPart(makeMesh(`cauldron_lug_${tag}`, lugGeo, matTrim));
    lug.position.set(sx * (L.rBelly * 0.86), lugY, 0);
    animGroup.add(lug);

    const ring = markNamedPart(makeMesh(`cauldron_ring_${tag}`, ringGeo, matIron));
    ring.position.set(sx * (L.rBelly * 0.94), lugY - 0.064 * S, 0);
    ring.rotation.y = Math.PI * 0.5;
    ring.rotation.x = sx * 0.24;
    animGroup.add(ring);
  }
  lugGeo.dispose();
  ringGeo.dispose();

  // 5. Front Arcane Medallion Plate + Circular Glyph Decal & Rear Reinforcement Plate
  const medPts = [];
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
    medPts.push([Math.cos(a) * 0.078 * S, Math.sin(a) * 0.078 * S]);
  }
  const medGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(medPts, 0.026 * S, 0.008 * S, {
    axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2
  }));
  const frontMed = markNamedPart(makeMesh('cauldron_front_medallion', medGeo, matTrim));
  frontMed.position.set(0, L.bellyY + L.bowlH * 0.62, L.rBelly * 0.92);
  frontMed.rotation.x = -0.18;
  animGroup.add(frontMed);
  medGeo.dispose();

  mountSurfaceDecal('cauldron_front_glyph', frontMed, matGlyphDecal, [0.112 * S, 0.112 * S], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const rearPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.11 * S, 0.028 * S, 0.012 * S, 2, L.smoothness));
  const rearPlate = markNamedPart(makeMesh('cauldron_rear_plate', rearPlateGeo, matTrim));
  rearPlate.position.set(0, L.bellyY + L.bowlH * 0.60, -(L.rBelly * 0.92));
  rearPlate.rotation.x = 0.18;
  animGroup.add(rearPlate);
  rearPlateGeo.dispose();

  // 6. Bubbling Alchemy Brew Meniscus & Animated Core Pivot
  const brewPairs = [
    [0, L.brewY + 0.014 * S],
    [L.rInner * 0.45, L.brewY + 0.010 * S],
    [L.rInner * 0.85, L.brewY + 0.004 * S],
    [L.rInner * 1.03, L.brewY],
    [L.rInner * 1.03, L.brewY - 0.025 * S],
    [0, L.brewY - 0.025 * S]
  ];
  const brewGeo = makeLatheProfile(brewPairs, lodSeg(24, 14), null, 45);
  const brewMesh = markNamedPart(makeMesh('cauldron_brew_surface', brewGeo, matBrew, false));
  animGroup.add(brewMesh);
  brewGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.brewY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 6, spinAxis: 'y', bobAmpMeters: 0.010 * S, bobHz: 0.85 }
  }));

  const bubbleSpecs = [
    [0.055 * S,  0.11 * S,  0.012 * S,  0.08 * S, 11],
    [0.044 * S, -0.13 * S,  0.008 * S,  0.10 * S, 17],
    [0.036 * S,  0.02 * S,  0.016 * S, -0.14 * S, 23],
    [0.048 * S,  0.16 * S,  0.006 * S, -0.06 * S, 29],
    [0.030 * S, -0.06 * S,  0.014 * S, -0.02 * S, 37],
    [0.034 * S, -0.15 * S,  0.006 * S, -0.11 * S, 43]
  ];
  for (let bi = 0; bi < bubbleSpecs.length; bi++) {
    const [rBub, bx, by, bz, bSeed] = bubbleSpecs[bi];
    const bubGeo = makeSmoothBlob(rBub, { wSeg: 10, hSeg: 8, amp: 0.06, freq: 2.2, scaleY: 0.88, seed: bSeed });
    const bubMesh = makeMesh(`brew_bubble_${bi + 1}`, bubGeo, matBrew, false);
    bubMesh.position.set(bx * (cauldronWidth / 0.92), by, bz * (cauldronWidth / 0.92));
    corePivot.add(bubMesh);
    bubGeo.dispose();
  }

  // 7. Structure Knob 1: Cobblestone Hearth Ring, Firewood Logs & Glowing Embers
  let hearthColliderTarget = null;
  if (hasHearthFire) {
    const stoneCount = 10;
    const hearthGroup = [];
    for (let si = 0; si < stoneCount; si++) {
      const ang = (si / stoneCount) * Math.PI * 2 + (rand() - 0.5) * 0.08;
      const wStone = (0.165 + rand() * 0.045) * S;
      const hStone = L.stoneH * (0.85 + rand() * 0.28);
      const dStone = (0.125 + rand() * 0.032) * S;
      const sGeo = bakeConvexEdgeHighlight(makeRoundedBox(wStone, hStone, dStone, 0.022 * S, 2, 2.2, 0.88));
      const stoneMesh = makeMesh(`hearth_stone_${si + 1}`, sGeo, matStone);
      stoneMesh.position.set(
        Math.cos(ang) * L.rHearth,
        hStone * 0.5,
        Math.sin(ang) * L.rHearth
      );
      stoneMesh.rotation.y = -ang + Math.PI * 0.5 + (rand() - 0.5) * 0.16;
      animGroup.add(stoneMesh);
      hearthGroup.push(stoneMesh);
      sGeo.dispose();
    }
    hearthColliderTarget = hearthGroup;

    const rLog = 0.034 * S;
    const logLen = L.rHearth * 0.78;
    const logAngles = [0.28, 1.82, 3.45, 4.92];
    for (let wi = 0; wi < logAngles.length; wi++) {
      const la = logAngles[wi];
      const cx = Math.cos(la);
      const sz = Math.sin(la);
      const logPts = [
        [cx * 0.04 * S, rLog * 1.15, sz * 0.04 * S],
        [cx * logLen * 0.52, rLog * 1.05, sz * logLen * 0.52],
        [cx * logLen, rLog, sz * logLen]
      ];
      const logGeo = makeTaperedTube(logPts, [rLog * 0.85, rLog, rLog * 0.92], lodSeg(8, 6), lodSeg(8, 6), { capEnds: true });
      const logMesh = markNamedPart(makeMesh(`hearth_log_${wi + 1}`, logGeo, matWood));
      animGroup.add(logMesh);
      logGeo.dispose();
    }

    const emberBedGeo = makeSmoothBlob(L.rBelly * 0.52, {
      wSeg: 12, hSeg: 8, amp: 0.10, freq: 3.2, scaleY: 0.24, seed: 51
    });
    const emberBed = markNamedPart(makeMesh('hearth_ember_bed', emberBedGeo, matEmber, false));
    emberBed.position.set(0, 0.032 * S, 0);
    animGroup.add(emberBed);
    emberBedGeo.dispose();

    const coalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(0.038 * S, 0)));
    const coalCoords = [
      [-0.12, 0.048,  0.09],
      [ 0.13, 0.046,  0.07],
      [ 0.02, 0.058, -0.11],
      [-0.09, 0.044, -0.10],
      [ 0.05, 0.064,  0.02]
    ];
    for (let ci = 0; ci < coalCoords.length; ci++) {
      const [cx, cy, cz] = coalCoords[ci];
      const coal = makeMesh(`hearth_coal_${ci + 1}`, coalGeo, matEmber, false);
      coal.position.set(cx * S, cy * S, cz * S);
      coal.rotation.set(0.4 * ci, 0.9 * ci, 0.3 * ci);
      animGroup.add(coal);
    }
    coalGeo.dispose();
  }

  // 8. Structure Knob 2: Asymmetric Wooden Stirring Ladle & Side Hanging Potion Vial
  if (hasStirringLadle) {
    const ladlePts = [
      [0.03 * S, L.brewY - 0.05 * S, 0.02 * S],
      [-L.rInner * 0.44, L.brewY + 0.06 * S, -L.rInner * 0.14],
      [-L.rRim * 0.88, L.rimY + 0.12 * S, -L.rRim * 0.26],
      [-L.rRim * 1.12, L.rimY + 0.36 * S, -L.rRim * 0.34]
    ];
    const ladleGeo = makeTaperedTube(ladlePts, [0.022 * S, 0.019 * S, 0.021 * S, 0.026 * S], lodSeg(14, 10), lodSeg(10, 6), { capEnds: true });
    const ladleShaft = markNamedPart(makeMesh('cauldron_stirring_ladle', ladleGeo, matWood));
    animGroup.add(ladleShaft);
    ladleGeo.dispose();

    const gripPts = [ladlePts[2], ladlePts[3]];
    const gripGeo = makeTaperedTube(gripPts, [0.026 * S, 0.029 * S], 6, 10, { capEnds: true });
    const ladleGrip = makeMesh('ladle_leather_wrap', gripGeo, matLeather);
    animGroup.add(ladleGrip);
    gripGeo.dispose();

    const pommelRing = makeMesh('ladle_pommel_ring', new THREE.TorusGeometry(0.028 * S, 0.007 * S, 8, 12), matTrim);
    pommelRing.position.set(ladlePts[3][0] - 0.012 * S, ladlePts[3][1] + 0.014 * S, ladlePts[3][2] - 0.004 * S);
    pommelRing.rotation.set(0.2, 0.4, 0.6);
    animGroup.add(pommelRing);

    // Side hanging potion vial attached to left lug (+X)
    const vialX = L.rBelly * 0.96;
    const vialTopY = lugY - 0.145 * S;
    makeStrutBetween('side_vial_cord', [L.rBelly * 0.90, lugY - 0.02 * S, 0.03 * S], [vialX, vialTopY + 0.035 * S, 0.055 * S], 0.006 * S, matLeather, {
      embed: 0.008 * S, radialSeg: 6, parent: animGroup
    });
    const vialPairs = [
      [0, 0],
      [0.038 * S, 0.008 * S],
      [0.044 * S, 0.036 * S],
      [0.032 * S, 0.068 * S],
      [0.016 * S, 0.088 * S],
      [0.020 * S, 0.104 * S],
      [0, 0.104 * S]
    ];
    const vialGeo = makeLatheProfile(vialPairs, lodSeg(14, 10), null, 35);
    const vialMesh = markNamedPart(makeMesh('side_potion_vial', vialGeo, matGlass, false));
    vialMesh.position.set(vialX, vialTopY - 0.068 * S, 0.055 * S);
    animGroup.add(vialMesh);
    vialGeo.dispose();

    const vialLiquidGeo = makeSmoothBlob(0.032 * S, { wSeg: 10, hSeg: 8, amp: 0.03, scaleY: 0.85, seed: 61 });
    const vialLiquid = makeMesh('side_vial_liquid', vialLiquidGeo, matBrew, false);
    vialLiquid.position.set(vialX, vialTopY - 0.034 * S, 0.055 * S);
    animGroup.add(vialLiquid);
    vialLiquidGeo.dispose();

    const corkGeo = makeLatheProfile([[0, 0], [0.013 * S, 0], [0.016 * S, 0.026 * S], [0, 0.026 * S]], 10);
    const corkMesh = makeMesh('side_vial_cork', corkGeo, matWood);
    corkMesh.position.set(vialX, vialTopY + 0.028 * S, 0.055 * S);
    animGroup.add(corkMesh);
    corkGeo.dispose();
  }

  // 9. Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.brewY + 0.02 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup']
  });
  addSocket('top_stack', animGroup, [0, L.rimY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.rHearth * 0.72, hasHearthFire ? L.stoneH : 0, L.rHearth * 0.72], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider([vesselMesh, bandMesh], {
    name: 'col_cauldron_body',
    type: 'capsule',
    axis: 'y',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (hearthColliderTarget) {
    addAutoCollider(hearthColliderTarget, {
      name: 'col_hearth_ring',
      type: 'box',
      parentNode: animGroup,
      layer: 'prop'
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