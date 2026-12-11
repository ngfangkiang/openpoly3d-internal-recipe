// Asset: dungeon_brazier_stand | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Sculpted floor-standing dungeon brazier with stepped octagonal stone plinth, forged iron legs, hollow fire bowl, and glowing ember/flame core.

export const meta = {
  id: 'dungeon_brazier_stand',
  name: 'Dungeon Brazier Stand',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.48,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'light_source', 'ambient_hazard', 'customizable_colorway'],
  sceneTags: ['dungeon', 'brazier', 'fire', 'torch', 'lamp', 'prop', 'fantasy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the brazier ember bed for flame VFX emitters or ritual offerings',
    top_stack: 'Above the brazier rim for stacking magic flame cones, smoke emitters, or cauldron props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'forged_iron',
      options: ['forged_iron', 'gilded_temple', 'cursed_obsidian']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    standHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.25,
      min: 0.95,
      max: 1.65,
      step: 0.05
    },
    legCount: {
      type: 'number',
      group: 'structure',
      default: 3,
      min: 3,
      max: 4,
      step: 1
    },
    hasFlameCrown: {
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
      label: 'Forged Iron Brazier',
      values: { colorway: 'forged_iron', accentColor: '', standHeight: 1.25, legCount: 3, hasFlameCrown: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Low Extinguished Tripod',
      values: { colorway: 'forged_iron', accentColor: '', standHeight: 0.95, legCount: 3, hasFlameCrown: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Temple Quad-Brazier',
      values: { colorway: 'gilded_temple', accentColor: '', standHeight: 1.60, legCount: 4, hasFlameCrown: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Cursed Soulfire Brazier',
      values: { colorway: 'cursed_obsidian', accentColor: '#00E5FF', standHeight: 1.35, legCount: 4, hasFlameCrown: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Tall Unlit Sentinel',
      values: { colorway: 'gilded_temple', accentColor: '#FF3B6B', standHeight: 1.50, legCount: 4, hasFlameCrown: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'wall_mounted_torch',
    'dungeon_stone_pillar',
    'iron_fire_poker_rack',
    'stylized_treasure_chest'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeTaperedTube, makeSmoothBlob,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['forged_iron', 'gilded_temple', 'cursed_obsidian'], 'forged_iron');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const standHeight = clamp(options.standHeight, 0.95, 1.65, 1.25);
  const legCount = clampInt(options.legCount, 3, 4, 3);
  const hasFlameCrown = options.hasFlameCrown !== undefined ? Boolean(options.hasFlameCrown) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, standHeight, legCount, hasFlameCrown, nightMode, scale: scaleVal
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
    forged_iron: {
      stone: '#6D7480',
      iron: '#363D47',
      brass: '#C99642',
      charcoal: '#24272D',
      ember: '#FF6B1A',
      flame: '#FFAE34'
    },
    gilded_temple: {
      stone: '#9A9488',
      iron: '#4A433C',
      brass: '#E2B44F',
      charcoal: '#2B2622',
      ember: '#FF8424',
      flame: '#FFD04D'
    },
    cursed_obsidian: {
      stone: '#3D3B4A',
      iron: '#252834',
      brass: '#7F8AA8',
      charcoal: '#1A1C24',
      ember: '#00C8FF',
      flame: '#64F2FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.forged_iron;
  const emberHex = resolveHex(accentColor, pal.ember);
  const flameHex = resolveHex(accentColor, pal.flame);

  const S = scaleVal;
  const totalH = standHeight * S;
  const plinthH = 0.16 * S;
  const plinthLowerH = plinthH * 0.62;
  const rPlinth = 0.34 * S;
  const rPlinthTop = 0.27 * S;
  const bowlH = 0.28 * S;
  const bowlRimY = totalH;
  const bowlBotY = bowlRimY - bowlH;
  const bowlFloorY = bowlBotY + 0.08 * S;
  const rBowlBase = 0.14 * S;
  const rBowlOuter = 0.32 * S;
  const rBowlInner = rBowlOuter - 0.044 * S;
  const rColBase = 0.088 * S;
  const rColWaist = 0.062 * S;
  const midRingY = plinthH + (bowlBotY - plinthH) * 0.48;
  const rMidRing = 0.175 * S;
  const emberY = bowlFloorY + 0.075 * S;

  const L = strictLayout({
    S,
    totalH,
    plinthH,
    plinthLowerH,
    rPlinth,
    rPlinthTop,
    bowlH,
    bowlRimY,
    bowlBotY,
    bowlFloorY,
    rBowlBase,
    rBowlOuter,
    rBowlInner,
    rColBase,
    rColWaist,
    midRingY,
    rMidRing,
    emberY,
    legCount,
    hasFlameCrown
  });

  const matStone = makeMat('mat_brazier_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset
  });
  const matIron = makeMat('mat_brazier_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.56,
    hdrMetalness: 0.88,
    microTexture: true,
    microKind: 'metal',
    weathering: roleProfile.weatheringPreset
  });
  const matBrass = makeMat('mat_brazier_brass', 'secondary_trim', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matCharcoal = makeMat('mat_brazier_charcoal', 'primary_surface', {
    color: pal.charcoal,
    roughness: 0.90,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone'
  });
  const matEmber = makeMat('mat_brazier_ember', 'emissive_core', {
    color: emberHex,
    roughness: 0.22,
    metalness: 0.08,
    emissive: emberHex,
    emissiveIntensity: nightMode ? 1.65 : 0.45,
    dayEmissive: emberHex,
    dayEmissiveIntensity: 0.45,
    nightEmissive: emberHex,
    nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });
  const matFlame = makeMat('mat_brazier_flame', 'emissive_core', {
    color: flameHex,
    roughness: 0.16,
    metalness: 0.04,
    emissive: flameHex,
    emissiveIntensity: nightMode ? 1.95 : 0.65,
    dayEmissive: flameHex,
    dayEmissiveIntensity: 0.65,
    nightEmissive: flameHex,
    nightEmissiveIntensity: 1.95,
    nightUseAccent: true
  });

  const matRuneDecal = makeCanvasDecal('mat_brazier_rune_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#262A33';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#C99642';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.strokeStyle = '#FFAE34';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.18);
    ctx2d.lineTo(w * 0.68, h * 0.5);
    ctx2d.lineTo(w * 0.5, h * 0.82);
    ctx2d.lineTo(w * 0.32, h * 0.5);
    ctx2d.closePath();
    ctx2d.stroke();
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.28);
    ctx2d.lineTo(w * 0.5, h * 0.72);
    ctx2d.moveTo(w * 0.20, h * 0.5);
    ctx2d.lineTo(w * 0.80, h * 0.5);
    ctx2d.stroke();
  }, {
    width: 256,
    height: 128,
    roughness: 0.38,
    metalness: 0.25,
    emissive: emberHex,
    emissiveIntensity: nightMode ? 0.85 : 0.12,
    dayEmissive: emberHex,
    dayEmissiveIntensity: 0.12,
    nightEmissive: emberHex,
    nightEmissiveIntensity: 0.85,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.forged_iron;
    const eHex = rHex(applied.accentColor, p.ember);
    const fHex = rHex(applied.accentColor, p.flame);
    if (matByName.mat_brazier_stone) matByName.mat_brazier_stone.color.set(p.stone);
    if (matByName.mat_brazier_iron) matByName.mat_brazier_iron.color.set(p.iron);
    if (matByName.mat_brazier_brass) matByName.mat_brazier_brass.color.set(p.brass);
    if (matByName.mat_brazier_charcoal) matByName.mat_brazier_charcoal.color.set(p.charcoal);
    if (matByName.mat_brazier_ember) {
      matByName.mat_brazier_ember.color.set(eHex);
      setDayEmissive(matByName.mat_brazier_ember, eHex, 0.45);
      setNightEmissive(matByName.mat_brazier_ember, eHex, 1.65);
    }
    if (matByName.mat_brazier_flame) {
      matByName.mat_brazier_flame.color.set(fHex);
      setDayEmissive(matByName.mat_brazier_flame, fHex, 0.65);
      setNightEmissive(matByName.mat_brazier_flame, fHex, 1.95);
    }
    if (matByName.mat_brazier_rune_decal) {
      setDayEmissive(matByName.mat_brazier_rune_decal, eHex, 0.12);
      setNightEmissive(matByName.mat_brazier_rune_decal, eHex, 0.85);
    }
  });

  // 1. Stepped Octagonal Stone Plinth
  const plinthLowGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, 0],
    [L.rPlinth, 0],
    [L.rPlinth, L.plinthLowerH * 0.78],
    [L.rPlinth * 0.94, L.plinthLowerH],
    [0, L.plinthLowerH]
  ], 8)));
  const plinthLowMesh = markNamedPart(makeMesh('brazier_plinth_base', plinthLowGeo, matStone));
  plinthLowMesh.rotation.y = Math.PI / 8;
  animGroup.add(plinthLowMesh);
  plinthLowGeo.dispose();

  const plinthTopGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, L.plinthLowerH - 0.01 * S],
    [L.rPlinthTop, L.plinthLowerH - 0.01 * S],
    [L.rPlinthTop, L.plinthH * 0.90],
    [L.rPlinthTop * 0.90, L.plinthH],
    [0, L.plinthH]
  ], 8)));
  const plinthTopMesh = markNamedPart(makeMesh('brazier_plinth_cap', plinthTopGeo, matStone));
  plinthTopMesh.rotation.y = Math.PI / 8;
  animGroup.add(plinthTopMesh);
  plinthTopGeo.dispose();

  const plaqueW = 0.17 * S;
  const plaqueH = 0.072 * S;
  const plaqueD = 0.024 * S;
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, plaqueD, 0.006 * S, 1, 2.6));
  const plaqueMesh = markNamedPart(makeMesh('brazier_front_plaque', plaqueGeo, matBrass));
  plaqueMesh.position.set(0, L.plinthLowerH * 0.50, L.rPlinth * Math.cos(Math.PI / 8) - 0.004 * S);
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  mountSurfaceDecal('brazier_rune_crest', plaqueMesh, matRuneDecal, [plaqueW * 0.84, plaqueH * 0.76], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 2. Central Forged Iron Pedestal Column & Brass Collars
  const colY0 = L.plinthH - 0.02 * S;
  const colY1 = L.bowlBotY + 0.04 * S;
  const colSpan = colY1 - colY0;
  const colGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, colY0],
    [L.rColBase * 1.18, colY0],
    [L.rColBase, colY0 + colSpan * 0.14],
    [L.rColWaist * 1.15, colY0 + colSpan * 0.36],
    [L.rColWaist, colY0 + colSpan * 0.52],
    [L.rColWaist * 1.18, colY0 + colSpan * 0.74],
    [L.rBowlBase * 0.96, colY1],
    [0, colY1]
  ], 12));
  const colMesh = markNamedPart(makeMesh('brazier_center_column', colGeo, matIron));
  animGroup.add(colMesh);
  colGeo.dispose();

  const collarGeo = new THREE.TorusGeometry(L.rColBase * 0.96, 0.018 * S, 8, 16);
  for (const [idx, cy, sc] of [[1, colY0 + colSpan * 0.14, 1.05], [2, colY0 + colSpan * 0.76, 0.92]]) {
    const collar = makeMesh(`brazier_column_collar_${idx}`, collarGeo, matBrass);
    collar.rotation.x = Math.PI / 2;
    collar.scale.set(sc, sc, 1.0);
    collar.position.set(0, cy, 0);
    animGroup.add(collar);
  }
  collarGeo.dispose();

  const midRingGeo = new THREE.TorusGeometry(L.rMidRing, 0.016 * S, 8, 20);
  const midRing = markNamedPart(makeMesh('brazier_mid_ring', midRingGeo, matIron));
  midRing.rotation.x = Math.PI / 2;
  midRing.position.set(0, L.midRingY, 0);
  animGroup.add(midRing);
  midRingGeo.dispose();

  // 3. Swept Forged Legs, Claw Feet, Upper Clasps & Cross-Struts
  const clawFootGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.056 * S, 0.095 * S, 0.014 * S, 2, 2.4));
  const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, 0.078 * S, 0.036 * S, 0.009 * S, 1, 2.6));
  const legStartAng = L.legCount === 3 ? Math.PI / 6 : Math.PI / 4;

  for (let i = 0; i < L.legCount; i++) {
    const ang = legStartAng + (i * Math.PI * 2) / L.legCount;
    const ca = Math.cos(ang);
    const sa = Math.sin(ang);

    const rFoot = L.rPlinth * 0.76;
    const rKnee = L.rMidRing + 0.025 * S;
    const rGrip = L.rBowlOuter + 0.012 * S;
    const legPts = [
      [ca * rFoot, L.plinthLowerH + 0.01 * S, sa * rFoot],
      [ca * (rFoot * 0.88), L.plinthH + colSpan * 0.22, sa * (rFoot * 0.88)],
      [ca * rKnee, L.midRingY, sa * rKnee],
      [ca * (rGrip * 0.84), L.bowlBotY + 0.04 * S, sa * (rGrip * 0.84)],
      [ca * rGrip, L.bowlRimY - 0.035 * S, sa * rGrip]
    ];
    const legGeo = bakeConvexEdgeHighlight(makeTaperedTube(
      legPts,
      [0.026 * S, 0.022 * S, 0.020 * S, 0.022 * S, 0.024 * S],
      14,
      8,
      { profile: 'rect', squareness: 0.65, aspect: 1.25 }
    ));
    const legMesh = markNamedPart(makeMesh(`brazier_leg_${i + 1}`, legGeo, matIron));
    animGroup.add(legMesh);
    legGeo.dispose();

    const claw = makeMesh(`brazier_claw_foot_${i + 1}`, clawFootGeo, matBrass);
    claw.position.set(ca * rFoot, L.plinthLowerH + 0.018 * S, sa * rFoot);
    claw.rotation.y = -ang + Math.PI / 2;
    animGroup.add(claw);

    const clasp = makeMesh(`brazier_rim_clasp_${i + 1}`, claspGeo, matBrass);
    clasp.position.set(ca * (L.rBowlOuter + 0.010 * S), L.bowlRimY - 0.055 * S, sa * (L.rBowlOuter + 0.010 * S));
    clasp.rotation.y = -ang + Math.PI / 2;
    animGroup.add(clasp);

    makeStrutBetween(
      `brazier_leg_strut_${i + 1}`,
      [0, L.midRingY, 0],
      [ca * rKnee, L.midRingY, sa * rKnee],
      [0.014 * S, 0.014 * S],
      matIron,
      { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
    );
  }
  clawFootGeo.dispose();
  claspGeo.dispose();

  // 4. Watertight Hollow Forged Fire Bowl, Brass Rim Band, Rivets & Hanging Rings
  const bowlGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.bowlBotY],
    [L.rBowlBase, L.bowlBotY],
    [L.rBowlBase * 1.48, L.bowlBotY + L.bowlH * 0.24],
    [L.rBowlOuter * 0.90, L.bowlBotY + L.bowlH * 0.62],
    [L.rBowlOuter, L.bowlRimY - 0.036 * S],
    [L.rBowlOuter + 0.018 * S, L.bowlRimY - 0.012 * S],
    [L.rBowlOuter + 0.010 * S, L.bowlRimY],
    [L.rBowlInner, L.bowlRimY],
    [L.rBowlInner * 0.86, L.bowlBotY + L.bowlH * 0.56],
    [L.rBowlBase * 0.78, L.bowlFloorY],
    [0, L.bowlFloorY]
  ], 16));
  const bowlMesh = markNamedPart(makeMesh('brazier_fire_bowl', bowlGeo, matIron));
  animGroup.add(bowlMesh);
  bowlGeo.dispose();

  const rimBandGeo = new THREE.TorusGeometry(L.rBowlOuter * 0.995, 0.016 * S, 8, 24);
  const rimBand = markNamedPart(makeMesh('brazier_rim_band', rimBandGeo, matBrass));
  rimBand.rotation.x = Math.PI / 2;
  rimBand.position.set(0, L.bowlRimY - 0.055 * S, 0);
  animGroup.add(rimBand);
  rimBandGeo.dispose();

  const rivetCount = L.legCount * 2;
  const rivetGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);
  for (let r = 0; r < rivetCount; r++) {
    const rAng = legStartAng + (r * Math.PI * 2) / rivetCount;
    const rivet = makeMesh(`brazier_rim_rivet_${r + 1}`, rivetGeo, matBrass);
    rivet.position.set(
      Math.cos(rAng) * (L.rBowlOuter + 0.016 * S),
      L.bowlRimY - 0.055 * S,
      Math.sin(rAng) * (L.rBowlOuter + 0.016 * S)
    );
    animGroup.add(rivet);
  }
  rivetGeo.dispose();

  const mountLugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.044 * S, 0.042 * S, 0.008 * S, 1, 2.6));
  const hangRingGeo = new THREE.TorusGeometry(0.046 * S, 0.010 * S, 8, 16);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const lug = makeMesh(`brazier_ring_lug_${tag}`, mountLugGeo, matBrass);
    lug.position.set(sx * (L.rBowlOuter * 0.94), L.bowlBotY + L.bowlH * 0.56, 0);
    animGroup.add(lug);

    const ring = makeMesh(`brazier_hang_ring_${tag}`, hangRingGeo, matIron);
    ring.rotation.y = Math.PI / 2;
    ring.rotation.z = sx * 0.14;
    ring.position.set(sx * (L.rBowlOuter * 0.94 + 0.024 * S), L.bowlBotY + L.bowlH * 0.56 - 0.042 * S, 0);
    animGroup.add(ring);
  }
  mountLugGeo.dispose();
  hangRingGeo.dispose();

  // 5. Charcoal Bed & Glowing Ember/Flame Core (core_pivot)
  const charcoalGeo = makeSmoothBlob(L.rBowlInner * 0.86, {
    wSeg: 14, hSeg: 10, amp: 0.10, freq: 3.6, scaleX: 1.0, scaleY: 0.34, scaleZ: 1.0, seed: 19
  });
  const charcoalMesh = markNamedPart(makeMesh('brazier_charcoal_bed', charcoalGeo, matCharcoal));
  charcoalMesh.position.set(0, L.bowlFloorY + 0.055 * S, 0);
  animGroup.add(charcoalMesh);
  charcoalGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.emberY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { bobAmpMeters: 0.010 * S, bobHz: 1.4 }
  }));

  const emberChunkGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.042 * S, 0)));
  const emberOffsets = [
    [0.0, 0.025, 0.0, 1.15],
    [0.095, 0.008, 0.045, 0.85],
    [-0.085, 0.012, 0.062, 0.90],
    [0.035, 0.010, -0.092, 0.82],
    [-0.065, 0.006, -0.070, 0.78]
  ];
  for (let ei = 0; ei < emberOffsets.length; ei++) {
    const [ex, ey, ez, esc] = emberOffsets[ei];
    const ember = makeMesh(`brazier_ember_chunk_${ei + 1}`, emberChunkGeo, matEmber, false);
    ember.position.set(ex * S, ey * S, ez * S);
    ember.scale.set(esc, esc * 0.72, esc);
    ember.rotation.set((rand() - 0.5) * 0.5, rand() * Math.PI, (rand() - 0.5) * 0.5);
    corePivot.add(ember);
  }
  emberChunkGeo.dispose();

  if (L.hasFlameCrown) {
    for (let pi = 0; pi < L.legCount; pi++) {
      const pAng = legStartAng + (pi * Math.PI * 2) / L.legCount;
      const ca = Math.cos(pAng);
      const sa = Math.sin(pAng);
      const rProng = L.rBowlOuter - 0.008 * S;
      const prongPts = [
        [ca * rProng, L.bowlRimY - 0.025 * S, sa * rProng],
        [ca * (rProng + 0.024 * S), L.bowlRimY + 0.065 * S, sa * (rProng + 0.024 * S)],
        [ca * (rProng - 0.016 * S), L.bowlRimY + 0.155 * S, sa * (rProng - 0.016 * S)]
      ];
      const prongGeo = bakeConvexEdgeHighlight(makeTaperedTube(
        prongPts,
        [0.018 * S, 0.014 * S, 0.004 * S],
        10,
        6,
        { profile: 'blade_lock' }
      ));
      const prong = makeMesh(`brazier_crown_prong_${pi + 1}`, prongGeo, matIron);
      animGroup.add(prong);
      prongGeo.dispose();
    }

    const mainFlamePts = [
      [0, 0.01 * S, 0],
      [0.014 * S, 0.12 * S, -0.008 * S],
      [-0.012 * S, 0.25 * S, 0.010 * S],
      [0.006 * S, 0.36 * S, 0]
    ];
    const mainFlameGeo = makeTaperedTube(
      mainFlamePts,
      [0.072 * S, 0.082 * S, 0.044 * S, 0.004 * S],
      12,
      8
    );
    const mainFlame = markNamedPart(makeMesh('brazier_flame_core', mainFlameGeo, matFlame, false));
    corePivot.add(mainFlame);
    mainFlameGeo.dispose();

    const tongueSpecs = [
      { ang: 0.4, r: 0.085, h: 0.24, rad: 0.042 },
      { ang: 2.5, r: 0.080, h: 0.21, rad: 0.038 },
      { ang: 4.6, r: 0.088, h: 0.23, rad: 0.040 }
    ];
    for (let ti = 0; ti < tongueSpecs.length; ti++) {
      const ts = tongueSpecs[ti];
      const cx = Math.cos(ts.ang) * ts.r * S;
      const cz = Math.sin(ts.ang) * ts.r * S;
      const tPts = [
        [cx, 0.01 * S, cz],
        [cx * 1.12, ts.h * 0.45 * S, cz * 1.12],
        [cx * 0.65, ts.h * S, cz * 0.65]
      ];
      const tGeo = makeTaperedTube(tPts, [ts.rad * S, ts.rad * 0.72 * S, 0.004 * S], 10, 6);
      const tMesh = makeMesh(`brazier_flame_tongue_${ti + 1}`, tGeo, matEmber, false);
      corePivot.add(tMesh);
      tGeo.dispose();
    }

    const sparkGeo = makeFaceted(new THREE.OctahedronGeometry(0.015 * S, 0));
    for (const [si, sx, sy, sz] of [[1, 0.065, 0.35, 0.04], [2, -0.055, 0.41, -0.045]]) {
      const spark = makeMesh(`brazier_ember_spark_${si}`, sparkGeo, matFlame, false);
      spark.position.set(sx * S, sy * S, sz * S);
      spark.rotation.set(0.4 * si, 0.8 * si, 0.3 * si);
      spark.userData.allowFloat = true;
      corePivot.add(spark);
    }
    sparkGeo.dispose();
  }

  // 6. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', corePivot, [0, 0.04 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup']
  });
  addSocket('top_stack', animGroup, [0, L.bowlRimY + 0.02 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });

  addAutoCollider([plinthLowMesh, plinthTopMesh], {
    name: 'col_brazier_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([colMesh, bowlMesh], {
    name: 'col_brazier_body',
    type: 'capsule',
    axis: 'y',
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
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}