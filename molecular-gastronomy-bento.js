// Asset: molecular_gastronomy_bento | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Multi-tiered lacquer bento on a hinoki plinth with molecular gastronomy dishes, brass clasps & borosilicate cloche.
// Rig: handheld_showcase (anim_root + core_pivot energy orb) | Socket: pickup_center.

export const meta = {
  id: 'molecular_gastronomy_bento',
  name: 'Multi-Tiered Molecular Gastronomy Bento',
  pack: 'food_pack',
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
  affordances: ['collectible_pickup', 'consumable_food', 'customizable_colorway'],
  sceneTags: ['food', 'bento', 'molecular', 'gastronomy', 'culinary', 'luxury', 'vinyl_chibi'],
  region: ['east_asia'],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center grab anchor for carrying or equipping the multi-tiered molecular bento'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'obsidian_gold',
      options: ['obsidian_gold', 'vermilion_lacquer', 'alabaster_jade']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boxWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.33,
      min: 0.28,
      max: 0.38,
      step: 0.02
    },
    tierCount: {
      type: 'integer',
      group: 'structure',
      default: 3,
      min: 2,
      max: 3,
      step: 1
    },
    hasGlassCloche: {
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
      label: 'Obsidian 3-Tier Tasting',
      values: { colorway: 'obsidian_gold', accentColor: '', boxWidth: 0.33, tierCount: 3, hasGlassCloche: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Alabaster 2-Tier Open',
      values: { colorway: 'alabaster_jade', accentColor: '', boxWidth: 0.28, tierCount: 2, hasGlassCloche: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Vermilion Banquet',
      values: { colorway: 'vermilion_lacquer', accentColor: '', boxWidth: 0.38, tierCount: 3, hasGlassCloche: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Bioluminescent Cryo Service',
      values: { colorway: 'obsidian_gold', accentColor: '#00E5FF', boxWidth: 0.34, tierCount: 3, hasGlassCloche: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide 2-Tier Cloche Box',
      values: { colorway: 'vermilion_lacquer', accentColor: '#FF3B6B', boxWidth: 0.36, tierCount: 2, hasGlassCloche: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'cryo_nitrogen_carafe',
    'deconstructed_ramen_bowl',
    'gold_leaf_matcha_set',
    'molecular_caviar_spoon_tray'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferPropVfxRoleProfile, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeBeveledExtrude, makeTaperedTube, makeSmoothBlob, makeFaceted,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['obsidian_gold', 'vermilion_lacquer', 'alabaster_jade'], 'obsidian_gold');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boxWidth = clamp(options.boxWidth, 0.28, 0.38, 0.33);
  const tierCount = clampInt(options.tierCount, 2, 3, 3);
  const hasGlassCloche = options.hasGlassCloche !== undefined ? Boolean(options.hasGlassCloche) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, boxWidth, tierCount, hasGlassCloche, nightMode, scale: scaleVal
  });

  const roleProfile = inferPropVfxRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    rarity: tierCount === 3 ? 'epic' : 'rare'
  });

  const PALETTES = {
    obsidian_gold:     { lacquer: '#242933', trim: '#3A414E', brass: '#D4A24C', plinth: '#7C5333', core: '#FF9E2C', wagyu: '#8F322E', matcha: '#4E8C4A', foam: '#FFF6E5' },
    vermilion_lacquer: { lacquer: '#A8262A', trim: '#2E2326', brass: '#E2B452', plinth: '#633F24', core: '#FF3B6B', wagyu: '#7A2825', matcha: '#3F7D43', foam: '#FFF4E0' },
    alabaster_jade:    { lacquer: '#EAE6DC', trim: '#4F665D', brass: '#C9A86A', plinth: '#9C734B', core: '#00E5FF', wagyu: '#963A34', matcha: '#458F66', foam: '#FAF8F2' }
  };
  const pal = PALETTES[colorway] || PALETTES.obsidian_gold;
  const coreHex = resolveHex(accentColor, pal.core);

  const S = scaleVal;
  const boxW = boxWidth * S;
  const boxD = boxWidth * 0.82 * S;
  const footH = 0.012 * S;
  const plinthH = 0.024 * S;
  const plinthW = boxW + 0.135 * S;
  const plinthD = boxD + 0.064 * S;
  const plinthTopY = footH + plinthH;

  const tier1H = 0.090 * S;
  const tier1TopY = plinthTopY + tier1H - 0.004 * S;

  const tier2W = boxW * 0.94;
  const tier2D = boxD * 0.94;
  const tier2H = 0.080 * S;
  const tier2BotY = tier1TopY + 0.010 * S;
  const tier2TopY = tier2BotY + tier2H;

  const topW = tierCount === 3 ? boxW * 0.88 : boxW * 0.94;
  const topD = tierCount === 3 ? boxD * 0.88 : boxD * 0.94;
  const topH = 0.072 * S;
  const topBotY = (tierCount === 3 ? tier2TopY : tier1TopY) + 0.010 * S;
  const topTopY = topBotY + topH;
  const wallT = 0.018 * S;
  const recessD = topH * 0.72;
  const cavityFloorY = topTopY - recessD;
  const innerW = topW - wallT * 2;
  const innerD = topD - wallT * 2;
  const clocheH = 0.128 * S;

  const L = strictLayout({
    S, boxW, boxD, footH, plinthH, plinthW, plinthD, plinthTopY,
    tier1H, tier1TopY, tier2W, tier2D, tier2H, tier2BotY, tier2TopY,
    topW, topD, topH, topBotY, topTopY, wallT, recessD, cavityFloorY,
    innerW, innerD, clocheH, tierCount, hasGlassCloche
  });

  const matPlinth = makeMat('mat_bento_plinth', 'wood_natural', {
    color: pal.plinth, roughness: 0.78, metalness: 0.02, weathering: roleProfile.weatheringPreset
  });
  const matLacquer = makeMat('mat_bento_lacquer', 'primary_surface', {
    color: pal.lacquer, roughness: 0.28, metalness: 0.06,
    clearcoat: 0.55, clearcoatRoughness: 0.14
  });
  const matTrim = makeMat('mat_bento_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.42, metalness: 0.48, hdrMetalness: 0.80
  });
  const matBrass = makeMat('mat_bento_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matFoam = makeMat('mat_culinary_foam', 'organic_skin', {
    color: pal.foam, roughness: 0.84, metalness: 0.0
  });
  const matWagyu = makeMat('mat_culinary_wagyu', 'organic_skin', {
    color: pal.wagyu, roughness: 0.34, metalness: 0.04
  });
  const matMatcha = makeMat('mat_culinary_matcha', 'organic_skin', {
    color: pal.matcha, roughness: 0.82, metalness: 0.0
  });
  const matCore = makeMat('mat_molecular_core', 'emissive_core', {
    color: coreHex, roughness: 0.10, metalness: 0.12,
    emissive: coreHex, emissiveIntensity: nightMode ? 1.38 : 0.24,
    dayEmissive: coreHex, dayEmissiveIntensity: 0.24,
    nightEmissive: coreHex, nightEmissiveIntensity: 1.38,
    nightUseAccent: true
  });
  const matGlass = makeMat('mat_cloche_glass', 'glass_clear', {
    color: '#DFF6FF', roughness: 0.08, metalness: 0.10,
    transparent: true, opacity: 0.34, side: THREE.FrontSide, depthWrite: false
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.obsidian_gold;
    const cHex = rHex(applied.accentColor, p.core);
    if (matByName.mat_bento_plinth) matByName.mat_bento_plinth.color.set(p.plinth);
    if (matByName.mat_bento_lacquer) matByName.mat_bento_lacquer.color.set(p.lacquer);
    if (matByName.mat_bento_trim) matByName.mat_bento_trim.color.set(p.trim);
    if (matByName.mat_bento_brass) matByName.mat_bento_brass.color.set(p.brass);
    if (matByName.mat_culinary_foam) matByName.mat_culinary_foam.color.set(p.foam);
    if (matByName.mat_culinary_wagyu) matByName.mat_culinary_wagyu.color.set(p.wagyu);
    if (matByName.mat_culinary_matcha) matByName.mat_culinary_matcha.color.set(p.matcha);
    if (matByName.mat_molecular_core) {
      matByName.mat_molecular_core.color.set(cHex);
      setDayEmissive(matByName.mat_molecular_core, cHex, 0.24);
      setNightEmissive(matByName.mat_molecular_core, cHex, 1.38);
    }
  });

  // 1. Plinth Board & Feet
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.008 * S, 2, 2.4));
  const plinthMesh = markNamedPart(makeMesh('bento_hinoki_plinth', plinthGeo, matPlinth));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5 - 0.002 * S, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const footGeo = makeRoundedBox(0.042 * S, L.footH, 0.042 * S, 0.005 * S, 1, 2.6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matTrim);
      foot.position.set(sx * (L.plinthW * 0.5 - 0.036 * S), L.footH * 0.5, sz * (L.plinthD * 0.5 - 0.034 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  // 2. Tier 1 (Bottom Cryo-Foundation Lacquer Box)
  const tier1Geo = makeRoundedBox(L.boxW, L.tier1H, L.boxD, 0.018 * S, 2, 2.35);
  const tier1Mesh = markNamedPart(makeMesh('bento_tier1_base', tier1Geo, matLacquer));
  tier1Mesh.position.set(0, L.plinthTopY + L.tier1H * 0.5 - 0.004 * S, 0);
  animGroup.add(tier1Mesh);
  tier1Geo.dispose();

  const gasket1Geo = bakeConvexEdgeHighlight(makeRoundedBox(L.boxW - 0.014 * S, 0.016 * S, L.boxD - 0.014 * S, 0.006 * S, 1, 2.8));
  const gasket1 = markNamedPart(makeMesh('bento_brass_collar_1', gasket1Geo, matBrass));
  gasket1.position.set(0, L.tier1TopY + 0.004 * S, 0);
  animGroup.add(gasket1);
  gasket1Geo.dispose();

  // Front Crest Decal & Rear Cryo Telemetry Dial
  const matFrontBadge = makeCanvasDecal('mat_bento_front_badge', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1B1F27';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F2C96B';
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('KAISEKI LAB', w * 0.5, h * 0.44, w - 40);
    ctx2d.fillStyle = '#8FD3F4';
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.fillText('NO.09 MOLECULAR', w * 0.5, h * 0.76, w - 44);
  }, { width: 256, height: 128, roughness: 0.30, metalness: 0.25 });
  mountSurfaceDecal('bento_front_plaque', tier1Mesh, matFrontBadge, [L.boxW * 0.42, L.tier1H * 0.52], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const rearVentGeo = makeRecessedPanel(L.boxW * 0.44, L.tier1H * 0.48, 0.014 * S, 0.007 * S, 0.007 * S, 0.003 * S, { upAxis: '-z' });
  const rearVent = markNamedPart(makeMesh('bento_rear_cryo_vent', rearVentGeo, matTrim));
  rearVent.position.set(-L.boxW * 0.14, L.plinthTopY + L.tier1H * 0.48, -L.boxD * 0.5 - 0.004 * S);
  animGroup.add(rearVent);
  rearVentGeo.dispose();

  const dialBezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.022 * S, 0], [0.024 * S, 0.009 * S], [0.018 * S, 0.012 * S], [0, 0.012 * S]
  ], 14));
  const dialBezel = makeMesh('bento_rear_temp_bezel', dialBezelGeo, matBrass);
  dialBezel.rotation.x = -Math.PI * 0.5;
  dialBezel.position.set(L.boxW * 0.24, L.plinthTopY + L.tier1H * 0.48, -L.boxD * 0.5 + 0.002 * S);
  animGroup.add(dialBezel);
  dialBezelGeo.dispose();

  const matTempDial = makeCanvasDecal('mat_bento_temp_dial', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#18222C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.36, Math.PI * 0.75, Math.PI * 2.15);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('-196C', w * 0.5, h * 0.54, w * 0.68);
  }, { width: 128, height: 128, clipCircle: true, roughness: 0.22, metalness: 0.10 });
  mountSurfaceDecal('bento_rear_temp_gauge', dialBezel, matTempDial, [0.032 * S, 0.032 * S], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.004 * S,
    parent: dialBezel
  });

  // 3. Tier 2 (Optional Middle Cryo-Chamber Tier when tierCount === 3)
  if (L.tierCount === 3) {
    const tier2Geo = makeRoundedBox(L.tier2W, L.tier2H, L.tier2D, 0.016 * S, 2, 2.35);
    const tier2Mesh = markNamedPart(makeMesh('bento_tier2_chamber', tier2Geo, matLacquer));
    tier2Mesh.position.set(0, L.tier2BotY + L.tier2H * 0.5, 0);
    animGroup.add(tier2Mesh);
    tier2Geo.dispose();

    const cryoBarGeo = makeRecessedPanel(L.tier2W * 0.56, L.tier2H * 0.34, 0.014 * S, 0.006 * S, 0.006 * S, 0.003 * S, { upAxis: '+z' });
    const cryoBar = markNamedPart(makeMesh('bento_tier2_cryo_panel', cryoBarGeo, matTrim));
    cryoBar.position.set(0, L.tier2BotY + L.tier2H * 0.5, L.tier2D * 0.5 + 0.003 * S);
    animGroup.add(cryoBar);
    cryoBarGeo.dispose();

    const ledGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);
    for (const [li, lx] of [[-0.032, 1], [0, 2], [0.032, 3]]) {
      const led = makeMesh(`bento_tier2_led_${lx}`, ledGeo, matCore, false);
      led.position.set(li * S, L.tier2BotY + L.tier2H * 0.5, L.tier2D * 0.5 + 0.008 * S);
      animGroup.add(led);
    }
    ledGeo.dispose();

    const gasket2Geo = bakeConvexEdgeHighlight(makeRoundedBox(L.tier2W - 0.014 * S, 0.016 * S, L.tier2D - 0.014 * S, 0.006 * S, 1, 2.8));
    const gasket2 = markNamedPart(makeMesh('bento_brass_collar_2', gasket2Geo, matBrass));
    gasket2.position.set(0, L.tier2TopY + 0.004 * S, 0);
    animGroup.add(gasket2);
    gasket2Geo.dispose();
  }

  // 4. Top Open Showcase Bento Tier (True Hollow Cavity + Compartments)
  const topBoxGeo = makeRecessedPanel(L.topW, L.topH, L.topD, L.wallT, L.recessD, 0.008 * S, { upAxis: '+y' });
  const topBoxMesh = markNamedPart(makeMesh('bento_top_showcase_tray', topBoxGeo, matLacquer));
  topBoxMesh.position.set(0, L.topBotY + L.topH * 0.5, 0);
  animGroup.add(topBoxMesh);
  topBoxGeo.dispose();

  const divXGeo = makeRoundedBox(L.innerW - 0.004 * S, L.recessD * 0.74, 0.007 * S, 0.002 * S, 1, 2.4);
  const divX = makeMesh('bento_divider_x', divXGeo, matTrim);
  divX.position.set(0, L.cavityFloorY + L.recessD * 0.36, 0);
  animGroup.add(divX);
  divXGeo.dispose();

  const divZHalfLen = L.innerD * 0.5 - 0.006 * S;
  const divZGeo = makeRoundedBox(0.007 * S, L.recessD * 0.68, divZHalfLen, 0.002 * S, 1, 2.4);
  for (const [tag, sz] of [['f', 1], ['b', -1]]) {
    const divZ = makeMesh(`bento_divider_z_${tag}`, divZGeo, matTrim);
    divZ.position.set(0, L.cavityFloorY + L.recessD * 0.33, sz * (divZHalfLen * 0.5 + 0.004 * S));
    animGroup.add(divZ);
  }
  divZGeo.dispose();

  // 5. Four Molecular Gastronomy Compartments (Non-Overlapping, Embedded in Cavity Floor)
  const qX = L.innerW * 0.24;
  const qZ = L.innerD * 0.24;

  // 5A. Front-Left (+X, +Z): Spherified Yuzu Foam Cloud + Glowing Caviar Pearls + Shiso Leaf
  const foamGeo = makeSmoothBlob(0.036 * S, {
    wSeg: 12, hSeg: 9, amp: 0.14, freq: 3.4, scaleX: 1.15, scaleY: 0.68, scaleZ: 0.98, seed: 11
  });
  const foamMesh = markNamedPart(makeMesh('dish_yuzu_foam_cloud', foamGeo, matFoam));
  foamMesh.position.set(qX, L.cavityFloorY + 0.018 * S, qZ);
  foamMesh.rotation.set((rand() - 0.5) * 0.08, rand() * 0.5, (rand() - 0.5) * 0.08);
  animGroup.add(foamMesh);
  foamGeo.dispose();

  const rPearl = 0.0085 * S;
  const pearlGeo = new THREE.SphereGeometry(rPearl, 10, 8);
  for (const [pi, px, py, pz] of [
    [1, -0.012, 0.038, 0.008],
    [2, 0.010, 0.041, 0.004],
    [3, -0.002, 0.043, -0.011],
    [4, 0.016, 0.034, -0.009]
  ]) {
    const pearl = makeMesh(`dish_yuzu_pearl_${pi}`, pearlGeo, matCore, false);
    pearl.position.set(qX + px * S, L.cavityFloorY + py * S, qZ + pz * S);
    animGroup.add(pearl);
  }
  pearlGeo.dispose();

  const leafGeo = makeBeveledExtrude(
    [[0, 0], [0.014 * S, 0.012 * S], [0.011 * S, 0.030 * S], [0, 0.040 * S], [-0.011 * S, 0.030 * S], [-0.014 * S, 0.012 * S]],
    0.004 * S, 0.0015 * S, { axis: 'z', cornerRadius: 0.003 * S, bevelSegments: 1 }
  );
  const shisoLeaf = makeMesh('dish_micro_shiso_leaf', leafGeo, matMatcha);
  shisoLeaf.position.set(qX - 0.018 * S, L.cavityFloorY + 0.034 * S, qZ - 0.012 * S);
  shisoLeaf.rotation.set(-0.55, 0.45, 0.28);
  animGroup.add(shisoLeaf);
  leafGeo.dispose();

  // 5B. Front-Right (-X, +Z): Seared Wagyu Nigiri Cube + Gold Foil + Wasabi Drop
  const riceGeo = makeRoundedBox(0.064 * S, 0.026 * S, 0.046 * S, 0.009 * S, 2, 2.25);
  const riceMesh = markNamedPart(makeMesh('dish_nigiri_rice_bed', riceGeo, matFoam));
  riceMesh.position.set(-qX, L.cavityFloorY + 0.012 * S, qZ);
  riceMesh.rotation.y = 0.14;
  animGroup.add(riceMesh);
  riceGeo.dispose();

  const wagyuGeo = makeRoundedBox(0.068 * S, 0.014 * S, 0.050 * S, 0.005 * S, 2, 2.3);
  const wagyuMesh = markNamedPart(makeMesh('dish_seared_wagyu_slice', wagyuGeo, matWagyu));
  wagyuMesh.position.set(-qX, L.cavityFloorY + 0.029 * S, qZ);
  wagyuMesh.rotation.set(0.03, 0.14, -0.02);
  animGroup.add(wagyuMesh);
  wagyuGeo.dispose();

  const goldFoilGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.004 * S, 0.018 * S, 0.0015 * S, 1, 2.6));
  const goldFoil = makeMesh('dish_wagyu_gold_leaf', goldFoilGeo, matBrass);
  goldFoil.position.set(-qX + 0.006 * S, L.cavityFloorY + 0.037 * S, qZ - 0.003 * S);
  goldFoil.rotation.set(0.06, 0.42, -0.04);
  animGroup.add(goldFoil);
  goldFoilGeo.dispose();

  const wasabiGeo = makeSmoothBlob(0.010 * S, { wSeg: 8, hSeg: 6, amp: 0.12, freq: 3.0, scaleY: 1.15, seed: 23 });
  const wasabi = makeMesh('dish_wasabi_dollop', wasabiGeo, matMatcha);
  wasabi.position.set(-qX - 0.016 * S, L.cavityFloorY + 0.038 * S, qZ + 0.008 * S);
  animGroup.add(wasabi);
  wasabiGeo.dispose();

  // 5C. Rear-Left (+X, -Z): Matcha Nitro-Sponge + Edible Coral Tuile
  const spongeGeo = makeSmoothBlob(0.032 * S, {
    wSeg: 12, hSeg: 9, amp: 0.18, freq: 4.0, scaleX: 1.12, scaleY: 0.84, scaleZ: 0.96, seed: 31
  });
  const spongeMesh = markNamedPart(makeMesh('dish_matcha_nitro_sponge', spongeGeo, matMatcha));
  spongeMesh.position.set(qX, L.cavityFloorY + 0.022 * S, -qZ);
  animGroup.add(spongeMesh);
  spongeGeo.dispose();

  const tuileGeo = makeBeveledExtrude(
    [[-0.024 * S, 0], [0.024 * S, 0], [0.018 * S, 0.034 * S], [0.004 * S, 0.026 * S], [-0.006 * S, 0.038 * S], [-0.020 * S, 0.024 * S]],
    0.005 * S, 0.0018 * S, { axis: 'z', cornerRadius: 0.003 * S, bevelSegments: 1 }
  );
  const tuileMesh = markNamedPart(makeMesh('dish_coral_tuile_crisp', tuileGeo, matBrass));
  tuileMesh.position.set(qX + 0.004 * S, L.cavityFloorY + 0.028 * S, -qZ - 0.004 * S);
  tuileMesh.rotation.set(-0.22, -0.35, 0.12);
  animGroup.add(tuileMesh);
  tuileGeo.dispose();

  // 5D. Rear-Right (-X, -Z): Cryo-Gel Pedestal + Energy-Core Molecular Infusion Orb
  const cradleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.026 * S, 0], [0.028 * S, 0.012 * S], [0.018 * S, 0.022 * S], [0.012 * S, 0.018 * S], [0, 0.016 * S]
  ], 14));
  const cradleMesh = markNamedPart(makeMesh('dish_infusion_cradle', cradleGeo, matBrass));
  cradleMesh.position.set(-qX, L.cavityFloorY - 0.002 * S, -qZ);
  animGroup.add(cradleMesh);
  cradleGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [-qX, L.cavityFloorY + 0.038 * S, -qZ], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.004 * S, bobHz: 0.8 }
  }));

  const rOrb = 0.020 * S;
  const orbGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.IcosahedronGeometry(rOrb, 1)));
  const orbMesh = markNamedPart(makeMesh('dish_molecular_essence_orb', orbGeo, matCore, false));
  corePivot.add(orbMesh);
  orbGeo.dispose();

  const orbitRingGeo = new THREE.TorusGeometry(0.028 * S, 0.0032 * S, 8, 18);
  const orbitRing = makeMesh('dish_essence_ring', orbitRingGeo, matBrass, false);
  orbitRing.rotation.set(Math.PI * 0.38, 0.25, 0);
  corePivot.add(orbitRing);
  orbitRingGeo.dispose();

  // 6. Side Brass Stepped Clasp Straps & Latch Buckles (Left & Right)
  const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.028 * S, 0.038 * S, 0.004 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.0055 * S, 8, 6);
  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const strapPts = [
      [sx * (L.boxW * 0.5 + 0.006 * S), L.plinthTopY + 0.014 * S, 0],
      [sx * (L.boxW * 0.5 + 0.006 * S), L.tier1TopY, 0],
      ...(L.tierCount === 3 ? [
        [sx * (L.tier2W * 0.5 + 0.006 * S), L.tier2BotY + 0.006 * S, 0],
        [sx * (L.tier2W * 0.5 + 0.006 * S), L.tier2TopY, 0]
      ] : []),
      [sx * (L.topW * 0.5 + 0.006 * S), L.topBotY + 0.006 * S, 0],
      [sx * (L.topW * 0.5 + 0.006 * S), L.topTopY - 0.010 * S, 0]
    ];
    const strapGeo = makeTaperedTube(strapPts, 0.010 * S, 14, 6, {
      profile: 'strap', aspect: 2.2, normalHint: [0, 0, 1]
    });
    animGroup.add(markNamedPart(makeMesh(`bento_clasp_strap_${sideTag}`, strapGeo, matBrass)));
    strapGeo.dispose();

    const buckle1 = makeMesh(`bento_clasp_buckle_low_${sideTag}`, buckleGeo, matTrim);
    buckle1.position.set(sx * (L.boxW * 0.5 + 0.008 * S), L.tier1TopY + 0.004 * S, 0);
    animGroup.add(buckle1);

    const rivetTop = makeMesh(`bento_clasp_rivet_${sideTag}`, rivetGeo, matBrass);
    rivetTop.position.set(sx * (L.topW * 0.5 + 0.011 * S), L.topTopY - 0.014 * S, 0);
    animGroup.add(rivetTop);
  }
  buckleGeo.dispose();
  rivetGeo.dispose();

  // 7. Side Plinth Accompaniments: Lacquered Chopsticks (+X) & Molecular Pipette Dropper (-X)
  const stickZoneX = L.boxW * 0.5 + 0.036 * S;
  const restGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.012 * S, 0.018 * S, 0.004 * S, 1, 2.6));
  const chopstickRest = markNamedPart(makeMesh('plinth_chopstick_rest', restGeo, matTrim));
  chopstickRest.position.set(stickZoneX, L.plinthTopY + 0.005 * S, L.boxD * 0.22);
  animGroup.add(chopstickRest);
  restGeo.dispose();

  for (const [ci, dx] of [[1, -0.008], [2, 0.008]]) {
    const stickPts = [
      [stickZoneX + dx * S, L.plinthTopY + 0.006 * S, -L.boxD * 0.44],
      [stickZoneX + dx * S, L.plinthTopY + 0.013 * S, L.boxD * 0.22],
      [stickZoneX + dx * S, L.plinthTopY + 0.015 * S, L.boxD * 0.44]
    ];
    const stickGeo = makeTaperedTube(stickPts, [0.0046 * S, 0.0034 * S, 0.0022 * S], 10, 6);
    animGroup.add(makeMesh(`plinth_chopstick_${ci}`, stickGeo, matLacquer));
    stickGeo.dispose();

    const tipPts = [
      [stickZoneX + dx * S, L.plinthTopY + 0.0145 * S, L.boxD * 0.36],
      [stickZoneX + dx * S, L.plinthTopY + 0.0155 * S, L.boxD * 0.46]
    ];
    const tipGeo = makeTaperedTube(tipPts, [0.0026 * S, 0.0018 * S], 4, 6);
    animGroup.add(makeMesh(`plinth_chopstick_tip_${ci}`, tipGeo, matBrass));
    tipGeo.dispose();
  }

  // Miniature Upright Molecular Flavour Pipette on -X Plinth Margin
  const pipX = -L.boxW * 0.5 - 0.035 * S;
  const pipZ = L.boxD * 0.14;
  const pipStandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.020 * S, 0], [0.022 * S, 0.010 * S], [0.014 * S, 0.016 * S], [0, 0.014 * S]
  ], 12));
  const pipStand = markNamedPart(makeMesh('plinth_pipette_stand', pipStandGeo, matBrass));
  pipStand.position.set(pipX, L.plinthTopY - 0.002 * S, pipZ);
  animGroup.add(pipStand);
  pipStandGeo.dispose();

  const pipBulbGeo = makeLatheProfile([
    [0, 0.012 * S], [0.011 * S, 0.016 * S], [0.013 * S, 0.036 * S], [0.006 * S, 0.056 * S], [0.005 * S, 0.088 * S], [0, 0.092 * S]
  ], 12);
  const pipBulb = markNamedPart(makeMesh('plinth_molecular_pipette', pipBulbGeo, matCore, false));
  pipBulb.position.set(pipX, L.plinthTopY, pipZ);
  animGroup.add(pipBulb);
  pipBulbGeo.dispose();

  // 8. Optional Elliptical Borosilicate Aroma Cloche & Brass Crown Finial
  if (L.hasGlassCloche) {
    const rClocheX = L.topW * 0.46;
    const zScale = L.topD / L.topW;

    const rimFlangeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [rClocheX * 0.90, 0], [rClocheX * 1.03, 0], [rClocheX * 1.03, 0.014 * S], [rClocheX * 0.90, 0.014 * S]
    ], 24, [1.0, 1.0, zScale]));
    const rimFlange = markNamedPart(makeMesh('cloche_brass_rim', rimFlangeGeo, matBrass));
    rimFlange.position.set(0, L.topTopY - 0.003 * S, 0);
    animGroup.add(rimFlange);
    rimFlangeGeo.dispose();

    const domeGeo = makeLatheProfile([
      [rClocheX * 0.96, 0.010 * S],
      [rClocheX * 0.96, L.clocheH * 0.44],
      [rClocheX * 0.84, L.clocheH * 0.72],
      [rClocheX * 0.56, L.clocheH * 0.90],
      [rClocheX * 0.22, L.clocheH * 0.99],
      [0, L.clocheH]
    ], 24, [1.0, 1.0, zScale]);
    const domeMesh = markNamedPart(makeMesh('cloche_borosilicate_dome', domeGeo, matGlass, false));
    domeMesh.position.set(0, L.topTopY - 0.002 * S, 0);
    animGroup.add(domeMesh);
    domeGeo.dispose();

    const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [0.022 * S, 0], [0.016 * S, 0.010 * S], [0.009 * S, 0.014 * S],
      [0.018 * S, 0.024 * S], [0.014 * S, 0.032 * S], [0, 0.034 * S]
    ], 14));
    const finialMesh = markNamedPart(makeMesh('cloche_crown_finial', finialGeo, matBrass));
    finialMesh.position.set(0, L.topTopY + L.clocheH - 0.005 * S, 0);
    animGroup.add(finialMesh);
    finialGeo.dispose();
  }

  // 9. Standard Pickup Socket & Analytical Collider
  const totalCenterY = L.topBotY * 0.65;
  addSocket('pickup_center', animGroup, [0, totalCenterY, 0], [0, 0, 0], {
    provides: 'pickup'
  });
  addAutoCollider(animGroup, {
    name: 'col_bento_main',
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