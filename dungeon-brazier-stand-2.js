// Asset: dungeon_brazier_stand | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Standing forged-iron dungeon brazier on a two-tier octagonal carved stone plinth with S-scroll legs, glowing coal bed, and optional sculpted flame crown.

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
    clearanceRadius: 0.52,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'light_source', 'dungeon_landmark', 'customizable_colorway'],
  sceneTags: ['dungeon', 'brazier', 'fire', 'lamp', 'prop', 'fantasy', 'torch'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    fire_vfx: 'Center of glowing coal bed for fire, smoke, or arcane flame VFX emitters',
    top_stack: 'Upper rim center for hanging cauldron or ritual relic placement'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'forged_iron',
      options: ['forged_iron', 'gilded_crypt', 'arcane_obsidian']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    standHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.35,
      min: 1.05,
      max: 1.75,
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
      label: 'Forged Iron Tripod Brazier',
      values: { colorway: 'forged_iron', accentColor: '', standHeight: 1.35, legCount: 3, hasFlameCrown: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Low Ember Tripod',
      values: { colorway: 'forged_iron', accentColor: '', standHeight: 1.05, legCount: 3, hasFlameCrown: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Gilded Crypt Brazier',
      values: { colorway: 'gilded_crypt', accentColor: '', standHeight: 1.70, legCount: 4, hasFlameCrown: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Arcane Obsidian Night Beacon',
      values: { colorway: 'arcane_obsidian', accentColor: '#00E5FF', standHeight: 1.40, legCount: 4, hasFlameCrown: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Quad-Leg Smoldering Basin',
      values: { colorway: 'gilded_crypt', accentColor: '#FF3B6B', standHeight: 1.25, legCount: 4, hasFlameCrown: false, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'wall_mounted_torch',
    'dungeon_iron_gate',
    'stone_dungeon_pillar',
    'stylized_treasure_chest'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeTaperedTube, makeSmoothBlob,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    inferSpatialPropRoleProfile,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['forged_iron', 'gilded_crypt', 'arcane_obsidian'], 'forged_iron');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const standHeight = clamp(options.standHeight, 1.05, 1.75, 1.35);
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
    forged_iron:     { stone: '#767E8A', iron: '#3A414A', brass: '#D4A24C', charcoal: '#2A2D33', ember: '#FF6B1A', flame: '#FF9E2C' },
    gilded_crypt:    { stone: '#8B857C', iron: '#3F3A36', brass: '#E2B454', charcoal: '#2B2725', ember: '#FF5E2B', flame: '#FFB43B' },
    arcane_obsidian: { stone: '#4D5263', iron: '#2A2F3D', brass: '#9AA8BF', charcoal: '#1E212B', ember: '#00C8FF', flame: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.forged_iron;
  const emberHex = resolveHex(accentColor, pal.ember);
  const flameHex = resolveHex(accentColor, pal.flame);

  const S = scaleVal;
  const totalH = standHeight * S;
  const plinthLowH = 0.095 * S;
  const plinthH = 0.165 * S;
  const rPlinthBot = 0.345 * S;
  const rPlinthTop = 0.275 * S;
  const bowlBotY = totalH - 0.34 * S;
  const bowlRimY = totalH - 0.06 * S;
  const rBowlBot = 0.13 * S;
  const rBowlMid = 0.285 * S;
  const rBowlRim = 0.34 * S;
  const rCollar = 0.115 * S;
  const collarY = plinthH + (bowlBotY - plinthH) * 0.46;
  const rLegFoot = 0.235 * S;
  const rLegWaist = 0.105 * S;
  const rLegTop = 0.295 * S;

  const L = strictLayout({
    S, totalH, plinthLowH, plinthH, rPlinthBot, rPlinthTop,
    bowlBotY, bowlRimY, rBowlBot, rBowlMid, rBowlRim,
    rCollar, collarY, rLegFoot, rLegWaist, rLegTop,
    legCount, hasFlameCrown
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
    roughness: 0.32,
    metalness: 0.56,
    hdrMetalness: 0.86,
    microTexture: true,
    microKind: 'metal'
  });
  const matBrass = makeMat('mat_brazier_brass', 'secondary_trim', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matChar = makeMat('mat_brazier_char', 'primary_surface', {
    color: pal.charcoal,
    roughness: 0.90,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone'
  });
  const matEmber = makeMat('mat_brazier_ember', 'emissive_core', {
    color: emberHex,
    roughness: 0.18,
    metalness: 0.06,
    emissive: emberHex,
    emissiveIntensity: nightMode ? 1.55 : 0.32,
    dayEmissive: emberHex,
    dayEmissiveIntensity: 0.32,
    nightEmissive: emberHex,
    nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matFlame = makeMat('mat_brazier_flame', 'emissive_core', {
    color: flameHex,
    roughness: 0.14,
    metalness: 0.04,
    emissive: flameHex,
    emissiveIntensity: nightMode ? 1.80 : 0.48,
    dayEmissive: flameHex,
    dayEmissiveIntensity: 0.48,
    nightEmissive: flameHex,
    nightEmissiveIntensity: 1.80,
    nightUseAccent: true
  });

  const matRuneDecal = makeCanvasDecal('mat_brazier_rune_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rOuter = w * 0.44;
    ctx2d.fillStyle = '#2B2F38';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = w * 0.045;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter * 0.86, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.strokeStyle = '#FF9E2C';
    ctx2d.lineWidth = w * 0.05;
    ctx2d.lineCap = 'round';
    ctx2d.lineJoin = 'round';
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy - rOuter * 0.54);
    ctx2d.lineTo(cx + rOuter * 0.34, cy + rOuter * 0.12);
    ctx2d.lineTo(cx, cy + rOuter * 0.50);
    ctx2d.lineTo(cx - rOuter * 0.34, cy + rOuter * 0.12);
    ctx2d.closePath();
    ctx2d.stroke();

    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter * 0.14, 0, Math.PI * 2);
    ctx2d.fill();
  }, {
    width: 256,
    height: 256,
    clipCircle: true,
    roughness: 0.30,
    metalness: 0.25,
    dayEmissive: emberHex,
    dayEmissiveIntensity: 0.12,
    nightEmissive: emberHex,
    nightEmissiveIntensity: 0.95,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.forged_iron;
    const eHex = rHex(applied.accentColor, p.ember);
    const fHex = rHex(applied.accentColor, p.flame);
    if (matByName.mat_brazier_stone) matByName.mat_brazier_stone.color.set(p.stone);
    if (matByName.mat_brazier_iron) matByName.mat_brazier_iron.color.set(p.iron);
    if (matByName.mat_brazier_brass) matByName.mat_brazier_brass.color.set(p.brass);
    if (matByName.mat_brazier_char) matByName.mat_brazier_char.color.set(p.charcoal);
    if (matByName.mat_brazier_ember) {
      matByName.mat_brazier_ember.color.set(eHex);
      setDayEmissive(matByName.mat_brazier_ember, eHex, 0.32);
      setNightEmissive(matByName.mat_brazier_ember, eHex, 1.55);
    }
    if (matByName.mat_brazier_flame) {
      matByName.mat_brazier_flame.color.set(fHex);
      setDayEmissive(matByName.mat_brazier_flame, fHex, 0.48);
      setNightEmissive(matByName.mat_brazier_flame, fHex, 1.80);
    }
    if (matByName.mat_brazier_rune_decal) {
      setDayEmissive(matByName.mat_brazier_rune_decal, eHex, 0.12);
      setNightEmissive(matByName.mat_brazier_rune_decal, eHex, 0.95);
    }
  });

  // 1. Two-Tier Faceted Octagonal Stone Plinth
  const plinthLowGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, 0],
    [L.rPlinthBot, 0],
    [L.rPlinthBot, L.plinthLowH * 0.72],
    [L.rPlinthBot - 0.025 * S, L.plinthLowH],
    [0, L.plinthLowH]
  ], 8)));
  const plinthLow = markNamedPart(makeMesh('brazier_plinth_lower', plinthLowGeo, matStone));
  plinthLow.rotation.y = Math.PI / 8;
  animGroup.add(plinthLow);
  plinthLowGeo.dispose();

  const plinthUpGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, L.plinthLowH - 0.012 * S],
    [L.rPlinthTop, L.plinthLowH - 0.012 * S],
    [L.rPlinthTop, L.plinthH - 0.020 * S],
    [L.rPlinthTop - 0.024 * S, L.plinthH],
    [0, L.plinthH]
  ], 8)));
  const plinthUp = markNamedPart(makeMesh('brazier_plinth_upper', plinthUpGeo, matStone));
  plinthUp.rotation.y = Math.PI / 8;
  animGroup.add(plinthUp);
  plinthUpGeo.dispose();

  // Front Plinth Brass Plaque + Rune Medallion Decal
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.095 * S, 0.028 * S, 0.010 * S, 2, 2.3));
  const plaqueMesh = markNamedPart(makeMesh('brazier_front_plaque', plaqueGeo, matBrass));
  plaqueMesh.position.set(0, L.plinthLowH * 0.56, L.rPlinthBot * Math.cos(Math.PI / 8) - 0.004 * S);
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  mountSurfaceDecal('brazier_front_rune', plaqueMesh, matRuneDecal, [0.078 * S, 0.078 * S], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 2. Central Forged Iron Pedestal Column & Waist Brass Collar
  const shaftGeo = makeLatheProfile([
    [0, L.plinthH - 0.022 * S],
    [0.125 * S, L.plinthH - 0.022 * S],
    [0.115 * S, L.plinthH + 0.032 * S],
    [0.068 * S, L.plinthH + 0.078 * S],
    [0.056 * S, L.collarY - 0.07 * S],
    [0.088 * S, L.collarY],
    [0.056 * S, L.collarY + 0.07 * S],
    [0.068 * S, L.bowlBotY - 0.06 * S],
    [0.118 * S, L.bowlBotY + 0.015 * S],
    [0.105 * S, L.bowlBotY + 0.055 * S],
    [0, L.bowlBotY + 0.055 * S]
  ], 16);
  const shaftMesh = markNamedPart(makeMesh('brazier_center_shaft', shaftGeo, matIron));
  animGroup.add(shaftMesh);
  shaftGeo.dispose();

  const collarGeo = makeLatheProfile([
    [0, L.collarY - 0.044 * S],
    [L.rCollar, L.collarY - 0.036 * S],
    [L.rCollar + 0.014 * S, L.collarY],
    [L.rCollar, L.collarY + 0.036 * S],
    [0, L.collarY + 0.044 * S]
  ], 16);
  const collarMesh = markNamedPart(makeMesh('brazier_waist_collar', collarGeo, matBrass));
  animGroup.add(collarMesh);
  collarGeo.dispose();

  // 3. Sculpted Deep Forged Iron Fire Bowl (Watertight Concave Cavity)
  const bowlH = L.bowlRimY - L.bowlBotY;
  const bowlGeo = makeLatheProfile([
    [0, L.bowlBotY],
    [L.rBowlBot, L.bowlBotY + bowlH * 0.04],
    [L.rBowlMid * 0.84, L.bowlBotY + bowlH * 0.24],
    [L.rBowlMid, L.bowlBotY + bowlH * 0.56],
    [L.rBowlRim * 0.94, L.bowlBotY + bowlH * 0.84],
    [L.rBowlRim, L.bowlRimY - 0.016 * S],
    [L.rBowlRim - 0.014 * S, L.bowlRimY],
    [L.rBowlRim - 0.046 * S, L.bowlRimY],
    [L.rBowlMid * 0.86, L.bowlBotY + bowlH * 0.62],
    [L.rBowlMid * 0.58, L.bowlBotY + bowlH * 0.30],
    [0, L.bowlBotY + bowlH * 0.22]
  ], 20);
  const bowlMesh = markNamedPart(makeMesh('brazier_fire_bowl', bowlGeo, matIron));
  animGroup.add(bowlMesh);
  bowlGeo.dispose();

  const hoopY = L.bowlBotY + bowlH * 0.62;
  const hoopGeo = new THREE.TorusGeometry(L.rBowlMid + 0.008 * S, 0.018 * S, 10, 24);
  const hoopMesh = markNamedPart(makeMesh('brazier_bowl_hoop', hoopGeo, matBrass));
  hoopMesh.rotation.x = Math.PI * 0.5;
  hoopMesh.position.set(0, hoopY, 0);
  animGroup.add(hoopMesh);
  hoopGeo.dispose();

  // 4. Forged S-Scroll Legs, Foot Shoes, Cross-Struts, Bosses, Rings & Rivets
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.048 * S, 0.115 * S, 0.012 * S, 2, 2.3));
  const rivetGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);
  const bossGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.016 * S], [0.032 * S, -0.016 * S], [0.026 * S, 0.016 * S], [0, 0.022 * S]
  ], 10));
  const ringGeo = new THREE.TorusGeometry(0.048 * S, 0.011 * S, 8, 16);
  const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.015 * S], [0.026 * S, 0], [0.032 * S, 0.028 * S], [0.016 * S, 0.068 * S], [0.020 * S, 0.095 * S], [0, 0.135 * S]
  ], 10));

  const angleOffset = L.legCount === 3 ? Math.PI / 3 : Math.PI / 4;
  for (let i = 0; i < L.legCount; i++) {
    const ang = angleOffset + (i / L.legCount) * Math.PI * 2;
    const ca = Math.cos(ang);
    const sa = Math.sin(ang);

    const legPts = [
      [ca * L.rLegFoot, L.plinthH - 0.012 * S, sa * L.rLegFoot],
      [ca * (L.rLegFoot * 0.78), L.plinthH + (L.collarY - L.plinthH) * 0.42, sa * (L.rLegFoot * 0.78)],
      [ca * L.rLegWaist, L.collarY, sa * L.rLegWaist],
      [ca * (L.rLegTop * 0.70), L.collarY + (L.bowlBotY - L.collarY) * 0.72, sa * (L.rLegTop * 0.70)],
      [ca * L.rLegTop, hoopY, sa * L.rLegTop],
      [ca * (L.rBowlRim - 0.008 * S), L.bowlRimY - 0.008 * S, sa * (L.rBowlRim - 0.008 * S)]
    ];
    const legGeo = makeTaperedTube(legPts, [0.026 * S, 0.022 * S, 0.020 * S, 0.022 * S, 0.024 * S, 0.020 * S], 18, 8, {
      profile: 'rect',
      squareness: 0.62,
      capEnds: true
    });
    const legMesh = markNamedPart(makeMesh(`brazier_leg_${i + 1}`, legGeo, matIron));
    animGroup.add(legMesh);
    legGeo.dispose();

    const foot = makeMesh(`brazier_foot_${i + 1}`, footGeo, matIron);
    foot.position.set(ca * L.rLegFoot, L.plinthH + 0.012 * S, sa * L.rLegFoot);
    foot.rotation.y = -ang + Math.PI * 0.5;
    animGroup.add(foot);

    const pShaft = [ca * 0.045 * S, L.bowlBotY - 0.08 * S, sa * 0.045 * S];
    const pLeg = [ca * (L.rLegTop * 0.74), L.collarY + (L.bowlBotY - L.collarY) * 0.76, sa * (L.rLegTop * 0.74)];
    makeStrutBetween(`brazier_strut_${i + 1}`, pShaft, pLeg, [0.014 * S, 0.012 * S], matIron, {
      embed: 0.018 * S,
      radialSeg: 8,
      parent: animGroup
    });

    const rivetCollar = makeMesh(`brazier_collar_rivet_${i + 1}`, rivetGeo, matBrass);
    rivetCollar.position.set(ca * (L.rCollar + 0.014 * S), L.collarY, sa * (L.rCollar + 0.014 * S));
    animGroup.add(rivetCollar);

    const rivetRim = makeMesh(`brazier_rim_rivet_${i + 1}`, rivetGeo, matBrass);
    rivetRim.position.set(ca * (L.rLegTop + 0.018 * S), hoopY, sa * (L.rLegTop + 0.018 * S));
    animGroup.add(rivetRim);

    if (L.hasFlameCrown) {
      const finial = makeMesh(`brazier_crown_finial_${i + 1}`, finialGeo, matBrass);
      finial.position.set(ca * (L.rBowlRim - 0.018 * S), L.bowlRimY - 0.008 * S, sa * (L.rBowlRim - 0.018 * S));
      animGroup.add(finial);
    }

    // Mid-angle boss + hanging forged ring on bowl belly
    const midAng = ang + Math.PI / L.legCount;
    const cm = Math.cos(midAng);
    const sm = Math.sin(midAng);
    const rBoss = L.rBowlMid + 0.010 * S;
    const boss = makeMesh(`brazier_boss_${i + 1}`, bossGeo, matBrass);
    boss.position.set(cm * rBoss, hoopY, sm * rBoss);
    boss.rotation.y = -midAng + Math.PI * 0.5;
    boss.rotation.x = Math.PI * 0.5;
    animGroup.add(boss);

    const ring = makeMesh(`brazier_ring_${i + 1}`, ringGeo, matIron);
    ring.position.set(cm * (rBoss + 0.022 * S), hoopY - 0.036 * S, sm * (rBoss + 0.022 * S));
    ring.rotation.y = -midAng + Math.PI * 0.5;
    animGroup.add(ring);
  }
  footGeo.dispose(); rivetGeo.dispose(); bossGeo.dispose(); ringGeo.dispose(); finialGeo.dispose();

  // 5. Glowing Coal Bed & Faceted Charcoal Chunks
  const coalBedY = L.bowlBotY + bowlH * 0.52;
  const coalBedGeo = makeSmoothBlob(L.rBowlMid * 0.72, {
    wSeg: 14, hSeg: 10, amp: 0.08, freq: 3.2, scaleX: 1.0, scaleY: 0.42, scaleZ: 1.0, seed: 19
  });
  const coalBedMesh = markNamedPart(makeMesh('brazier_coal_bed', coalBedGeo, matEmber, false));
  coalBedMesh.position.set(0, coalBedY, 0);
  animGroup.add(coalBedMesh);
  coalBedGeo.dispose();

  const charGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(0.056 * S, 0)));
  const emberChunkGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.042 * S, 0)));
  for (let c = 0; c < 6; c++) {
    const a = (c / 6) * Math.PI * 2 + 0.28;
    const rad = (0.115 + (c % 2) * 0.052) * S;
    const chunk = makeMesh(`brazier_char_${c + 1}`, charGeo, matChar);
    chunk.position.set(Math.cos(a) * rad, coalBedY + 0.035 * S + (c % 2) * 0.015 * S, Math.sin(a) * rad);
    chunk.rotation.set((rand() - 0.5) * 0.7, a, (rand() - 0.5) * 0.7);
    chunk.scale.set(1.15, 0.72, 0.95);
    animGroup.add(chunk);
  }
  for (let e = 0; e < 4; e++) {
    const a = (e / 4) * Math.PI * 2 + 0.75;
    const rad = 0.075 * S;
    const em = makeMesh(`brazier_ember_${e + 1}`, emberChunkGeo, matEmber, false);
    em.position.set(Math.cos(a) * rad, coalBedY + 0.058 * S, Math.sin(a) * rad);
    em.rotation.set(0.3 * e, a, 0.25 * e);
    animGroup.add(em);
  }
  charGeo.dispose(); emberChunkGeo.dispose();

  // 6. Standard Energy Core Pivot & Optional Sculpted Flame Crown
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, coalBedY + 0.045 * S, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 10, spinAxis: 'y', bobAmpMeters: 0.012 * S, bobHz: 1.2 }
  }));

  if (L.hasFlameCrown) {
    const flameCoreGeo = makeLatheProfile([
      [0, -0.02 * S],
      [0.082 * S, 0.02 * S],
      [0.095 * S, 0.08 * S],
      [0.068 * S, 0.16 * S],
      [0.032 * S, 0.24 * S],
      [0, 0.30 * S]
    ], 12);
    const flameCore = markNamedPart(makeMesh('brazier_flame_core', flameCoreGeo, matFlame, false));
    corePivot.add(flameCore);
    flameCoreGeo.dispose();

    const tongueAngles = [0.2, 2.3, 4.4];
    for (const [ti, ta] of tongueAngles.entries()) {
      const ct = Math.cos(ta);
      const st = Math.sin(ta);
      const tPts = [
        [ct * 0.055 * S, 0.0, st * 0.055 * S],
        [ct * 0.095 * S, 0.085 * S, st * 0.095 * S],
        [ct * 0.062 * S, 0.185 * S, st * 0.062 * S],
        [ct * 0.018 * S, 0.245 * S, st * 0.018 * S]
      ];
      const tGeo = makeTaperedTube(tPts, [0.032 * S, 0.036 * S, 0.020 * S, 0.005 * S], 10, 7, { capEnds: true });
      const tongue = makeMesh(`brazier_flame_tongue_${ti + 1}`, tGeo, matFlame, false);
      corePivot.add(tongue);
      tGeo.dispose();
    }

    const sparkGeo = makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 0));
    for (const [si, sx, sy, sz] of [[1, 0.065, 0.27, 0.04], [2, -0.055, 0.31, -0.045]]) {
      const spark = makeMesh(`brazier_spark_${si}`, sparkGeo, matEmber, false);
      spark.position.set(sx * S, sy * S, sz * S);
      spark.userData.allowFloat = true;
      corePivot.add(spark);
    }
    sparkGeo.dispose();
  }

  // 7. Sockets & Analytical Colliders
  addSocket('fire_vfx', corePivot, [0, 0.04 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_trail']
  });
  addSocket('top_stack', animGroup, [0, L.bowlRimY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([plinthLow, plinthUp, shaftMesh], {
    name: 'col_brazier_stand',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([bowlMesh, hoopMesh], {
    name: 'col_brazier_bowl',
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
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}