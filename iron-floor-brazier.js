// Asset: iron_floor_brazier | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Octagonal stone plinth -> 3/4 S-curved forged iron legs + mid tension ring -> hollow flared fire bowl + carry handles + front crest decal -> glowing coal bed, charred logs, stylized flame core & optional fire-guard cage.

export const meta = {
  id: 'iron_floor_brazier',
  name: 'Iron Floor Brazier',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.52,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'light_source', 'dungeon_prop', 'customizable_colorway'],
  sceneTags: ['dungeon', 'brazier', 'fire', 'iron', 'lighting', 'medieval', 'fantasy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    vfx_fire_core: 'Center of the coal bed for attaching live fire, smoke, or arcane flame VFX',
    top_stack: 'Upper rim center above the fire bowl for hanging cauldrons or ritual props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'forged_iron',
      options: ['forged_iron', 'gilded_citadel', 'obsidian_crypt']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    brazierHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.15,
      min: 0.90,
      max: 1.50,
      step: 0.05
    },
    legCount: {
      type: 'number',
      group: 'structure',
      default: 4,
      min: 3,
      max: 4,
      step: 1
    },
    hasFireCage: {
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
      label: 'Forged Dungeon Brazier',
      values: { colorway: 'forged_iron', accentColor: '', brazierHeight: 1.15, legCount: 4, hasFireCage: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Low Tripod Crypt Brazier',
      values: { colorway: 'obsidian_crypt', accentColor: '', brazierHeight: 0.90, legCount: 3, hasFireCage: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Citadel Brazier',
      values: { colorway: 'gilded_citadel', accentColor: '', brazierHeight: 1.45, legCount: 4, hasFireCage: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Soulfire Night Brazier',
      values: { colorway: 'obsidian_crypt', accentColor: '#00E5FF', brazierHeight: 1.20, legCount: 4, hasFireCage: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Gilded Tripod Guard Brazier',
      values: { colorway: 'gilded_citadel', accentColor: '#FF5A1F', brazierHeight: 1.05, legCount: 3, hasFireCage: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'wall_mounted_iron_torch',
    'dungeon_stone_pillar',
    'iron_fire_poker_rack',
    'hanging_chain_censer'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, rand, strictLayout,
    inferSpatialPropRoleProfile, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween, makeRoundedBox, makeLatheProfile,
    makeTaperedTube, makeBeveledExtrude, makeSmoothBlob, makeFaceted,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['forged_iron', 'gilded_citadel', 'obsidian_crypt'], 'forged_iron');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const brazierHeight = clamp(options.brazierHeight, 0.90, 1.50, 1.15);
  const legCount = clampInt(options.legCount, 3, 4, 4);
  const hasFireCage = options.hasFireCage !== undefined ? Boolean(options.hasFireCage) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, brazierHeight, legCount, hasFireCage, nightMode, scale: scaleVal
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
    forged_iron:    { iron: '#3A414A', trim: '#C89B46', stone: '#6E7682', coal: '#3B2822', wood: '#4A362B', flameCore: '#FFE066', flameOuter: '#FF8C24' },
    gilded_citadel: { iron: '#434954', trim: '#E2B44B', stone: '#8B877E', coal: '#442A20', wood: '#573B2A', flameCore: '#FFF08A', flameOuter: '#FF9E2C' },
    obsidian_crypt: { iron: '#282D36', trim: '#8A96A6', stone: '#525864', coal: '#262C36', wood: '#352E32', flameCore: '#9BF6FF', flameOuter: '#00C8FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.forged_iron;
  const flameOuterHex = resolveHex(accentColor, pal.flameOuter);
  const flameCoreHex = accentColor ? resolveHex(accentColor, pal.flameCore) : pal.flameCore;

  const S = scaleVal;
  const totalH = brazierHeight * S;
  const plinthH = 0.11 * S;
  const rPlinth = 0.36 * S;
  const bowlBotY = totalH * 0.54;
  const bowlH = 0.28 * S;
  const bowlTopY = bowlBotY + bowlH;
  const rBowlTop = 0.34 * S;
  const rBowlMid = 0.28 * S;
  const rBowlBot = 0.16 * S;
  const rBowlInner = rBowlTop - 0.042 * S;
  const coalTopY = bowlTopY - 0.03 * S;
  const midRingY = plinthH + (bowlBotY - plinthH) * 0.48;
  const rMidRing = 0.19 * S;
  const rLegTube = 0.026 * S;
  const rCageTube = 0.014 * S;
  const cageH = 0.22 * S;
  const rRivet = 0.013 * S;
  const rHandle = 0.056 * S;

  const L = strictLayout({
    S, totalH, plinthH, rPlinth, bowlBotY, bowlH, bowlTopY,
    rBowlTop, rBowlMid, rBowlBot, rBowlInner, coalTopY,
    midRingY, rMidRing, rLegTube, rCageTube, cageH, rRivet, rHandle,
    legCount, hasFireCage
  });

  const matStone = makeMat('mat_brazier_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: Math.max(0.86, roleProfile.roughnessLadder?.primary ?? 0.88),
    metalness: 0.02,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matIron = makeMat('mat_brazier_iron', 'primary_surface', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.56,
    hdrMetalness: 0.86,
    microKind: 'metal',
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matTrim = makeMat('mat_brazier_trim', 'metal_hardware', {
    color: pal.trim,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matCharredWood = makeMat('mat_brazier_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.84,
    metalness: 0.02,
    microKind: 'bark'
  });
  const matCoal = makeMat('mat_brazier_coal', 'stone_mineral', {
    color: pal.coal,
    roughness: 0.86,
    metalness: 0.02,
    emissive: flameOuterHex,
    emissiveIntensity: nightMode ? 0.85 : 0.18,
    dayEmissive: flameOuterHex,
    dayEmissiveIntensity: 0.18,
    nightEmissive: flameOuterHex,
    nightEmissiveIntensity: 0.85,
    nightUseAccent: true
  });
  const matFlameCore = makeMat('mat_brazier_flame_core', 'emissive_core', {
    color: flameCoreHex,
    roughness: 0.14,
    metalness: 0.05,
    emissive: flameCoreHex,
    emissiveIntensity: nightMode ? 1.65 : 0.45,
    dayEmissive: flameCoreHex,
    dayEmissiveIntensity: 0.45,
    nightEmissive: flameCoreHex,
    nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });
  const matFlameOuter = makeMat('mat_brazier_flame_outer', 'emissive_core', {
    color: flameOuterHex,
    roughness: 0.18,
    metalness: 0.05,
    emissive: flameOuterHex,
    emissiveIntensity: nightMode ? 1.25 : 0.28,
    dayEmissive: flameOuterHex,
    dayEmissiveIntensity: 0.28,
    nightEmissive: flameOuterHex,
    nightEmissiveIntensity: 1.25,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.forged_iron;
    const hasCustom = typeof applied.accentColor === 'string' && applied.accentColor.trim().length > 0;
    const fOuter = rHex(applied.accentColor, p.flameOuter);
    const fCore = hasCustom ? rHex(applied.accentColor, p.flameCore) : p.flameCore;
    if (matByName.mat_brazier_stone) matByName.mat_brazier_stone.color.set(p.stone);
    if (matByName.mat_brazier_iron) matByName.mat_brazier_iron.color.set(p.iron);
    if (matByName.mat_brazier_trim) matByName.mat_brazier_trim.color.set(p.trim);
    if (matByName.mat_brazier_wood) matByName.mat_brazier_wood.color.set(p.wood);
    if (matByName.mat_brazier_coal) {
      matByName.mat_brazier_coal.color.set(p.coal);
      setDayEmissive(matByName.mat_brazier_coal, fOuter, 0.18);
      setNightEmissive(matByName.mat_brazier_coal, fOuter, 0.85);
    }
    if (matByName.mat_brazier_flame_core) {
      matByName.mat_brazier_flame_core.color.set(fCore);
      setDayEmissive(matByName.mat_brazier_flame_core, fCore, 0.45);
      setNightEmissive(matByName.mat_brazier_flame_core, fCore, 1.65);
    }
    if (matByName.mat_brazier_flame_outer) {
      matByName.mat_brazier_flame_outer.color.set(fOuter);
      setDayEmissive(matByName.mat_brazier_flame_outer, fOuter, 0.28);
      setNightEmissive(matByName.mat_brazier_flame_outer, fOuter, 1.25);
    }
  });

  const plinthGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, 0],
    [L.rPlinth, 0],
    [L.rPlinth, L.plinthH * 0.48],
    [L.rPlinth * 0.90, L.plinthH * 0.62],
    [L.rPlinth * 0.86, L.plinthH],
    [0, L.plinthH]
  ], 8)));
  const plinthMesh = markNamedPart(makeMesh('brazier_stone_plinth', plinthGeo, matStone));
  plinthMesh.rotation.y = Math.PI / 8;
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const plinthCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.plinthH - 0.008 * S],
    [L.rPlinth * 0.46, L.plinthH - 0.008 * S],
    [L.rPlinth * 0.44, L.plinthH + 0.022 * S],
    [L.rPlinth * 0.30, L.plinthH + 0.042 * S],
    [0, L.plinthH + 0.042 * S]
  ], 12));
  const plinthCap = markNamedPart(makeMesh('brazier_center_boss', plinthCapGeo, matIron));
  animGroup.add(plinthCap);
  plinthCapGeo.dispose();

  const colGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.plinthH + 0.02 * S],
    [0.068 * S, L.plinthH + 0.02 * S],
    [0.056 * S, L.plinthH + 0.08 * S],
    [0.044 * S, L.midRingY - 0.04 * S],
    [0.068 * S, L.midRingY],
    [0.042 * S, L.midRingY + 0.045 * S],
    [0.052 * S, L.bowlBotY - 0.03 * S],
    [0.088 * S, L.bowlBotY + 0.02 * S],
    [0, L.bowlBotY + 0.02 * S]
  ], 12));
  const centerCol = markNamedPart(makeMesh('brazier_center_column', colGeo, matIron));
  animGroup.add(centerCol);
  colGeo.dispose();

  const midRingGeo = new THREE.TorusGeometry(L.rMidRing, 0.020 * S, 8, 20);
  const midRing = markNamedPart(makeMesh('brazier_mid_ring', midRingGeo, matTrim));
  midRing.rotation.x = Math.PI / 2;
  midRing.position.set(0, L.midRingY, 0);
  animGroup.add(midRing);
  midRingGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.046 * S, 0.112 * S, 0.012 * S, 1, 2.5));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  const legAngleOffset = L.legCount === 4 ? Math.PI / 4 : Math.PI / 6;

  for (let i = 0; i < L.legCount; i++) {
    const ang = legAngleOffset + (i * Math.PI * 2) / L.legCount;
    const cosA = Math.cos(ang);
    const sinA = Math.sin(ang);
    const rFoot = L.rPlinth * 0.72;
    const rKnee = L.rMidRing + 0.012 * S;
    const rShoulder = L.rBowlMid + 0.016 * S;

    const legPts = [
      [cosA * rFoot, L.plinthH + 0.014 * S, sinA * rFoot],
      [cosA * (rFoot * 0.96), L.plinthH + (L.midRingY - L.plinthH) * 0.45, sinA * (rFoot * 0.96)],
      [cosA * rKnee, L.midRingY, sinA * rKnee],
      [cosA * (rShoulder * 0.88), L.bowlBotY + 0.02 * S, sinA * (rShoulder * 0.88)],
      [cosA * rShoulder, L.bowlBotY + L.bowlH * 0.62, sinA * rShoulder],
      [cosA * (L.rBowlTop - 0.012 * S), L.bowlTopY - 0.024 * S, sinA * (L.rBowlTop - 0.012 * S)]
    ];
    const legGeo = makeTaperedTube(
      legPts,
      [L.rLegTube * 1.15, L.rLegTube * 1.0, L.rLegTube * 0.95, L.rLegTube * 1.08, L.rLegTube * 1.0, L.rLegTube * 0.82],
      12, 6, { profile: 'rect', aspect: 1.35, capEnds: true }
    );
    const legMesh = markNamedPart(makeMesh(`brazier_leg_${i + 1}`, legGeo, matIron));
    animGroup.add(legMesh);
    legGeo.dispose();

    const foot = makeMesh(`brazier_claw_foot_${i + 1}`, footGeo, matIron);
    foot.position.set(cosA * rFoot, L.plinthH + 0.012 * S, sinA * rFoot);
    foot.rotation.y = Math.atan2(cosA, sinA);
    animGroup.add(foot);

    const footRivet = makeMesh(`brazier_foot_rivet_${i + 1}`, rivetGeo, matTrim);
    footRivet.position.set(cosA * (rFoot + 0.018 * S), L.plinthH + 0.036 * S, sinA * (rFoot + 0.018 * S));
    animGroup.add(footRivet);

    makeStrutBetween(
      `brazier_tie_strut_${i + 1}`,
      [0, L.midRingY, 0],
      [cosA * rKnee, L.midRingY, sinA * rKnee],
      0.014 * S,
      matIron,
      { embed: 0.018 * S, radialSeg: 6, parent: animGroup }
    );
  }
  footGeo.dispose();

  const bowlGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.bowlBotY - 0.022 * S],
    [L.rBowlBot * 0.72, L.bowlBotY - 0.018 * S],
    [L.rBowlBot, L.bowlBotY + 0.012 * S],
    [L.rBowlMid, L.bowlBotY + L.bowlH * 0.44],
    [L.rBowlTop, L.bowlTopY - 0.032 * S],
    [L.rBowlTop + 0.018 * S, L.bowlTopY],
    [L.rBowlInner + 0.012 * S, L.bowlTopY],
    [L.rBowlInner, L.bowlTopY - 0.036 * S],
    [L.rBowlInner * 0.68, L.bowlBotY + L.bowlH * 0.28],
    [0, L.bowlBotY + L.bowlH * 0.22]
  ], 18));
  const bowlMesh = markNamedPart(makeMesh('brazier_fire_bowl', bowlGeo, matIron));
  animGroup.add(bowlMesh);
  bowlGeo.dispose();

  const lipRingGeo = new THREE.TorusGeometry(L.rBowlTop + 0.012 * S, 0.022 * S, 8, 22);
  const lipRing = markNamedPart(makeMesh('brazier_rim_collar', lipRingGeo, matTrim));
  lipRing.rotation.x = Math.PI / 2;
  lipRing.position.set(0, L.bowlTopY - 0.008 * S, 0);
  animGroup.add(lipRing);
  lipRingGeo.dispose();

  const bandY = L.bowlBotY + L.bowlH * 0.56;
  const rBand = L.rBowlMid + (L.rBowlTop - L.rBowlMid) * 0.34 + 0.008 * S;
  const bandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [rBand - 0.014 * S, bandY - 0.026 * S],
    [rBand + 0.010 * S, bandY - 0.022 * S],
    [rBand + 0.012 * S, bandY + 0.022 * S],
    [rBand - 0.010 * S, bandY + 0.026 * S]
  ], 18));
  const bandMesh = markNamedPart(makeMesh('brazier_belly_band', bandGeo, matTrim));
  animGroup.add(bandMesh);
  bandGeo.dispose();

  const rivetCount = L.legCount * 2;
  for (let r = 0; r < rivetCount; r++) {
    const rAng = (r * Math.PI * 2) / rivetCount + Math.PI / rivetCount;
    const rv = makeMesh(`brazier_band_rivet_${r + 1}`, rivetGeo, matTrim);
    rv.position.set(Math.cos(rAng) * (rBand + 0.014 * S), bandY, Math.sin(rAng) * (rBand + 0.014 * S));
    animGroup.add(rv);
  }
  rivetGeo.dispose();

  const bossGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.068 * S, 0.068 * S, 0.008 * S, 1, 2.8));
  const handleGeo = new THREE.TorusGeometry(L.rHandle, 0.012 * S, 8, 16);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const boss = makeMesh(`brazier_handle_boss_${tag}`, bossGeo, matTrim);
    boss.position.set(sx * (rBand + 0.006 * S), bandY, 0);
    animGroup.add(boss);

    const ring = markNamedPart(makeMesh(`brazier_handle_ring_${tag}`, handleGeo, matIron));
    ring.rotation.y = Math.PI / 2;
    ring.rotation.z = sx * 0.24;
    ring.position.set(sx * (rBand + 0.032 * S), bandY - L.rHandle * 0.65, 0);
    animGroup.add(ring);
  }
  bossGeo.dispose();
  handleGeo.dispose();

  const shieldGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.062 * S, 0.056 * S], [0.062 * S, 0.056 * S], [0.052 * S, -0.032 * S], [0, -0.072 * S], [-0.052 * S, -0.032 * S]],
    0.022 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }
  ));
  const frontShield = markNamedPart(makeMesh('brazier_front_crest', shieldGeo, matTrim));
  frontShield.position.set(0, bandY, rBand + 0.008 * S);
  animGroup.add(frontShield);
  shieldGeo.dispose();

  const matCrestDecal = makeCanvasDecal('mat_brazier_crest_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#262B33';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.18);
    ctx2d.quadraticCurveTo(w * 0.78, h * 0.52, w * 0.5, h * 0.82);
    ctx2d.quadraticCurveTo(w * 0.22, h * 0.52, w * 0.5, h * 0.18);
    ctx2d.fill();
    ctx2d.fillStyle = '#FFE066';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.56, w * 0.11, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 128, height: 128, roughness: 0.36, metalness: 0.25, clipCircle: true });
  mountSurfaceDecal('brazier_crest_sigil', frontShield, matCrestDecal, [0.082 * S, 0.082 * S], {
    face: '+z',
    shape: 'circle',
    offsetUV: [0, 0.006 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const coalGeo = makeSmoothBlob(L.rBowlInner * 0.88, {
    wSeg: 12, hSeg: 8, amp: 0.11, freq: 3.4, scaleX: 1.0, scaleY: 0.36, scaleZ: 1.0, seed: 19
  });
  const coalMesh = markNamedPart(makeMesh('brazier_coal_bed', coalGeo, matCoal));
  coalMesh.position.set(0, L.bowlTopY - 0.055 * S, 0);
  animGroup.add(coalMesh);
  coalGeo.dispose();

  for (let k = 0; k < 3; k++) {
    const logAng = k * ((Math.PI * 2) / 3) + 0.35 + (rand() - 0.5) * 0.16;
    const cL = Math.cos(logAng);
    const sL = Math.sin(logAng);
    const logLen = L.rBowlInner * 0.86;
    const logPts = [
      [-cL * logLen * 0.45, L.coalTopY - 0.025 * S, -sL * logLen * 0.45],
      [0, L.coalTopY + 0.022 * S + k * 0.008 * S, 0],
      [cL * logLen * 0.72, L.coalTopY + 0.048 * S, sL * logLen * 0.72]
    ];
    const logGeo = makeTaperedTube(logPts, [0.032 * S, 0.028 * S, 0.022 * S], 6, 6, { capEnds: true });
    const logMesh = makeMesh(`brazier_charred_log_${k + 1}`, logGeo, matCharredWood);
    animGroup.add(logMesh);
    logGeo.dispose();
  }

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coalTopY + 0.01 * S, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.016 * S, bobHz: 1.4 }
  }));

  const mainFlameGeo = makeLatheProfile([
    [0, -0.02 * S],
    [0.092 * S, 0.01 * S],
    [0.102 * S, 0.075 * S],
    [0.068 * S, 0.175 * S],
    [0.028 * S, 0.265 * S],
    [0, 0.33 * S]
  ], 10);
  const mainFlame = markNamedPart(makeMesh('brazier_flame_core', mainFlameGeo, matFlameCore, false));
  corePivot.add(mainFlame);
  mainFlameGeo.dispose();

  const tongueGeo = makeLatheProfile([
    [0, -0.015 * S],
    [0.056 * S, 0.012 * S],
    [0.062 * S, 0.062 * S],
    [0.034 * S, 0.145 * S],
    [0, 0.215 * S]
  ], 8);
  for (let f = 0; f < 4; f++) {
    const fAng = (f * Math.PI) / 2 + 0.4;
    const fRad = 0.068 * S;
    const tongue = makeMesh(`brazier_flame_tongue_${f + 1}`, tongueGeo, matFlameOuter, false);
    tongue.position.set(Math.cos(fAng) * fRad, -0.005 * S, Math.sin(fAng) * fRad);
    tongue.rotation.set(Math.sin(fAng) * 0.22, fAng, -Math.cos(fAng) * 0.22);
    tongue.scale.set(1.0, 0.85 + (f % 2) * 0.24, 1.0);
    corePivot.add(tongue);
  }
  tongueGeo.dispose();

  const sparkGeo = makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 0));
  const sparkCoords = [
    [-0.06 * S, 0.31 * S, 0.04 * S],
    [0.07 * S, 0.36 * S, -0.03 * S],
    [-0.02 * S, 0.40 * S, -0.05 * S]
  ];
  for (let sp = 0; sp < sparkCoords.length; sp++) {
    const spark = makeMesh(`brazier_ember_spark_${sp + 1}`, sparkGeo, matFlameCore, false);
    spark.position.set(sparkCoords[sp][0], sparkCoords[sp][1], sparkCoords[sp][2]);
    spark.rotation.set(0.4 * sp, 0.8 * sp, 0.3 * sp);
    spark.userData.allowFloat = true;
    corePivot.add(spark);
  }
  sparkGeo.dispose();

  if (L.hasFireCage) {
    const ribCount = L.legCount * 2;
    const rCrown = L.rBowlTop + 0.042 * S;
    const crownY = L.bowlTopY + L.cageH;

    for (let c = 0; c < ribCount; c++) {
      const cAng = legAngleOffset + (c * Math.PI * 2) / ribCount;
      const cosC = Math.cos(cAng);
      const sinC = Math.sin(cAng);
      const ribPts = [
        [cosC * (L.rBowlTop + 0.004 * S), L.bowlTopY - 0.014 * S, sinC * (L.rBowlTop + 0.004 * S)],
        [cosC * (L.rBowlTop + 0.036 * S), L.bowlTopY + L.cageH * 0.48, sinC * (L.rBowlTop + 0.036 * S)],
        [cosC * rCrown, crownY, sinC * rCrown]
      ];
      const ribGeo = makeTaperedTube(ribPts, [L.rCageTube * 1.1, L.rCageTube, L.rCageTube * 0.92], 8, 6, { capEnds: true });
      const ribMesh = makeMesh(`brazier_cage_rib_${c + 1}`, ribGeo, matIron);
      animGroup.add(ribMesh);
      ribGeo.dispose();
    }

    const crownRingGeo = new THREE.TorusGeometry(rCrown, 0.015 * S, 8, 22);
    const crownRing = markNamedPart(makeMesh('brazier_cage_crown', crownRingGeo, matTrim));
    crownRing.rotation.x = Math.PI / 2;
    crownRing.position.set(0, crownY, 0);
    animGroup.add(crownRing);
    crownRingGeo.dispose();

    const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -0.010 * S],
      [0.022 * S, 0],
      [0.018 * S, 0.025 * S],
      [0.026 * S, 0.044 * S],
      [0, 0.095 * S]
    ], 8));
    for (let fn = 0; fn < L.legCount; fn++) {
      const fnAng = legAngleOffset + (fn * Math.PI * 2) / L.legCount;
      const finial = makeMesh(`brazier_crown_finial_${fn + 1}`, finialGeo, matTrim);
      finial.position.set(Math.cos(fnAng) * rCrown, crownY + 0.004 * S, Math.sin(fnAng) * rCrown);
      animGroup.add(finial);
    }
    finialGeo.dispose();
  }

  addSocket('vfx_fire_core', corePivot, [0, 0.06 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_trail']
  });
  addSocket('top_stack', animGroup, [0, L.bowlTopY + (L.hasFireCage ? L.cageH + 0.02 * S : 0.02 * S), 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_brazier_body',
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