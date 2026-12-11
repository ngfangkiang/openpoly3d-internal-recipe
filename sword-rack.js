// Asset: sword_rack | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
export const meta = {
  id: 'sword_rack',
  name: 'Armory Sword Rack',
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
  affordances: ['placeable_floor', 'weapon_storage', 'armory_display', 'customizable_colorway'],
  sceneTags: ['dungeon', 'armory', 'sword', 'rack', 'weapon', 'medieval', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Weapon cradle slot 1 for storing melee swords or polearms',
    slot_2: 'Weapon cradle slot 2 for storing melee swords or polearms',
    slot_3: 'Weapon cradle slot 3 for storing melee swords or polearms',
    slot_4: 'Weapon cradle slot 4 for storing melee swords or polearms',
    top_stack: 'Top center of crest header beam for small props or trophies',
    side_shield_mount: 'Left upright hook bracket for hanging a shield'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'royal_oak',
      options: ['royal_oak', 'ironbound_crypt', 'elven_gilded']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    rackWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.16,
      min: 0.90,
      max: 1.45,
      step: 0.05
    },
    swordCount: {
      type: 'number',
      group: 'structure',
      default: 3,
      min: 0,
      max: 4,
      step: 1
    },
    hasShieldAndLantern: {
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
      label: 'Royal Armory Rack',
      values: { colorway: 'royal_oak', accentColor: '', rackWidth: 1.16, swordCount: 3, hasShieldAndLantern: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Guard Stand',
      values: { colorway: 'ironbound_crypt', accentColor: '', rackWidth: 0.90, swordCount: 1, hasShieldAndLantern: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Elven Arsenal',
      values: { colorway: 'elven_gilded', accentColor: '', rackWidth: 1.45, swordCount: 4, hasShieldAndLantern: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Night Watch Crypt Rack',
      values: { colorway: 'ironbound_crypt', accentColor: '#00E5FF', rackWidth: 1.20, swordCount: 3, hasShieldAndLantern: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Sparse Display',
      values: { colorway: 'elven_gilded', accentColor: '#FF9E2C', rackWidth: 1.30, swordCount: 2, hasShieldAndLantern: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'armory_shield_stand',
    'blacksmith_anvil_station',
    'wall_mounted_torch',
    'medieval_training_dummy'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    buildHeroBlade, buildSculptedWeaponGrip,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['royal_oak', 'ironbound_crypt', 'elven_gilded'], 'royal_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const rackWidth = clamp(options.rackWidth, 0.90, 1.45, 1.16);
  const swordCount = clampInt(options.swordCount, 0, 4, 3);
  const hasShieldAndLantern = options.hasShieldAndLantern !== undefined ? Boolean(options.hasShieldAndLantern) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, rackWidth, swordCount, hasShieldAndLantern, nightMode, scale: scaleVal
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
    royal_oak:       { wood: '#8E5D34', woodDark: '#5C391E', iron: '#424A56', trim: '#D4A24C', steel: '#C4CFD9', leather: '#5A3A22', cloth: '#B83344', glow: '#FF9E2C' },
    ironbound_crypt: { wood: '#5B4638', woodDark: '#3A2C23', iron: '#333942', trim: '#98A4B3', steel: '#B4C1CD', leather: '#3C291C', cloth: '#4C3C82', glow: '#00E5FF' },
    elven_gilded:    { wood: '#A4784B', woodDark: '#734E2B', iron: '#66533D', trim: '#E5B74B', steel: '#D5E1EC', leather: '#78502E', cloth: '#2E7D5B', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.royal_oak;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const totalW = rackWidth * S;
  const postHalfSpan = totalW * 0.44;
  const postW = 0.088 * S;
  const postD = 0.092 * S;
  const footH = 0.078 * S;
  const footD = 0.48 * S;
  const footW = 0.112 * S;
  const rackH = 1.18 * S;
  const troughY = 0.165 * S;
  const troughH = 0.072 * S;
  const troughD = 0.16 * S;
  const troughZ = 0.068 * S;
  const troughFloorY = troughY - troughH * 0.18;
  const midRailY = 0.48 * S;
  const cradleY = 0.80 * S;
  const cradleBarH = 0.068 * S;
  const cradleBarD = 0.064 * S;
  const headerY = rackH - 0.065 * S;
  const headerH = 0.115 * S;
  const innerSpan = postHalfSpan * 2 - postW;
  const slotCount = 4;
  const L = strictLayout({
    S, totalW, postHalfSpan, postW, postD, footH, footD, footW,
    rackH, troughY, troughH, troughD, troughZ, troughFloorY,
    midRailY, cradleY, cradleBarH, cradleBarD, headerY, headerH,
    innerSpan, slotCount, swordCount, hasShieldAndLantern
  });

  const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.6, 2.35);

  const matWood = makeMat('mat_rack_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, microTexture: true, microKind: 'wood'
  });
  const matWoodDark = makeMat('mat_rack_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.78, metalness: 0.02, microTexture: true, microKind: 'wood'
  });
  const matIron = makeMat('mat_rack_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matTrim = makeMat('mat_rack_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matSteel = makeMat('mat_sword_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matLeather = makeMat('mat_rack_leather', 'cloth_accent', {
    color: pal.leather, roughness: 0.70, metalness: 0.03, microTexture: true, microKind: 'leather'
  });
  const matCloth = makeMat('mat_rack_cloth', 'cloth_accent', {
    color: pal.cloth, roughness: 0.84, metalness: 0.01, microTexture: true, microKind: 'cloth_fold'
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#DDF2FF', roughness: 0.12, metalness: 0.10, transparent: true, opacity: 0.36, depthWrite: false
  });
  const matGlow = makeMat('mat_rack_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.royal_oak;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_rack_wood) matByName.mat_rack_wood.color.set(p.wood);
    if (matByName.mat_rack_wood_dark) matByName.mat_rack_wood_dark.color.set(p.woodDark);
    if (matByName.mat_rack_iron) matByName.mat_rack_iron.color.set(p.iron);
    if (matByName.mat_rack_trim) matByName.mat_rack_trim.color.set(p.trim);
    if (matByName.mat_sword_steel) matByName.mat_sword_steel.color.set(p.steel);
    if (matByName.mat_rack_leather) matByName.mat_rack_leather.color.set(p.leather);
    if (matByName.mat_rack_cloth) matByName.mat_rack_cloth.color.set(p.cloth);
    if (matByName.mat_rack_glow) {
      matByName.mat_rack_glow.color.set(gHex);
      setDayEmissive(matByName.mat_rack_glow, gHex, 0.18);
      setNightEmissive(matByName.mat_rack_glow, gHex, 1.45);
    }
  });

  const sledPts = [
    [-L.footD * 0.50, 0.0],
    [-L.footD * 0.36, 0.0],
    [-L.footD * 0.28, L.footH * 0.24],
    [ L.footD * 0.28, L.footH * 0.24],
    [ L.footD * 0.36, 0.0],
    [ L.footD * 0.50, 0.0],
    [ L.footD * 0.46, L.footH * 0.72],
    [ L.footD * 0.24, L.footH],
    [-L.footD * 0.24, L.footH],
    [-L.footD * 0.46, L.footH * 0.72]
  ];
  const sledGeo = makeBeveledExtrude(sledPts, L.footW, 0.012 * S, {
    axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2
  });
  const shoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.footW + 0.014 * S, L.footH * 0.56, 0.068 * S, 0.010 * S, 2, smoothVal));
  const uprightGeo = makeRoundedBox(L.postW, L.rackH - L.footH * 0.45, L.postD, 0.014 * S, 2, smoothVal, 0.93);
  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.022 * S, 0.048 * S, L.postD + 0.022 * S, 0.008 * S, 2, smoothVal));
  const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.044 * S, 0],
    [0.046 * S, 0.018 * S],
    [0.030 * S, 0.032 * S],
    [0.038 * S, 0.058 * S],
    [0.022 * S, 0.088 * S],
    [0.008 * S, 0.112 * S],
    [0, 0.118 * S]
  ], 14));
  const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);

  for (const [sideIdx, sx] of [-1, 1].entries()) {
    const tag = sx > 0 ? 'l' : 'r';
    const px = sx * L.postHalfSpan;

    const foot = markNamedPart(makeMesh(`rack_foot_${tag}`, sledGeo, matWoodDark));
    foot.position.set(px, 0, 0);
    animGroup.add(foot);

    for (const sz of [-1, 1]) {
      const shoe = makeMesh(`rack_foot_shoe_${tag}_${sz > 0 ? 'f' : 'b'}`, shoeGeo, matIron);
      shoe.position.set(px, L.footH * 0.30, sz * (L.footD * 0.43));
      animGroup.add(shoe);

      const brace = makeStrutBetween(
        `rack_brace_${tag}_${sz > 0 ? 'f' : 'b'}`,
        [px, L.footH * 0.68, sz * (L.footD * 0.34)],
        [px, L.footH + 0.25 * S, sz * (L.postD * 0.32)],
        [0.024 * S, 0.021 * S],
        matWoodDark,
        { embed: 0.018 * S, radialSeg: 8, parent: animGroup }
      );
      brace.userData.isBrace = true;
    }

    const upright = markNamedPart(makeMesh(`rack_upright_${tag}`, uprightGeo, matWood));
    upright.position.set(px, L.footH * 0.65 + (L.rackH - L.footH * 0.45) * 0.5, 0);
    animGroup.add(upright);

    for (const [cIdx, cy] of [L.footH + 0.045 * S, L.cradleY, L.headerY].entries()) {
      const collar = makeMesh(`rack_collar_${tag}_${cIdx + 1}`, collarGeo, matIron);
      collar.position.set(px, cy, 0);
      animGroup.add(collar);

      for (const sz of [-1, 1]) {
        const riv = makeMesh(`rack_rivet_${tag}_${cIdx + 1}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matTrim);
        riv.position.set(px, cy, sz * (L.postD * 0.5 + 0.013 * S));
        animGroup.add(riv);
      }
    }

    const finial = markNamedPart(makeMesh(`rack_finial_${tag}`, finialGeo, matTrim));
    finial.position.set(px, L.rackH + 0.015 * S, 0);
    animGroup.add(finial);
  }
  sledGeo.dispose(); shoeGeo.dispose(); uprightGeo.dispose(); collarGeo.dispose(); finialGeo.dispose();

  const troughGeo = makeRecessedPanel(L.innerSpan + 0.036 * S, L.troughH, L.troughD, 0.022 * S, L.troughH * 0.58, 0.010 * S, { upAxis: '+y' });
  const troughMesh = markNamedPart(makeMesh('rack_blade_trough', troughGeo, matWoodDark));
  troughMesh.position.set(0, L.troughY, L.troughZ);
  animGroup.add(troughMesh);
  troughGeo.dispose();

  const troughPadGeo = makeRoundedBox(L.innerSpan - 0.03 * S, 0.014 * S, L.troughD - 0.056 * S, 0.004 * S, 1, smoothVal);
  const troughPad = makeMesh('rack_trough_wear_plate', troughPadGeo, matIron);
  troughPad.position.set(0, L.troughFloorY - 0.004 * S, L.troughZ);
  animGroup.add(troughPad);
  troughPadGeo.dispose();

  for (const sx of [-1, 1]) {
    makeStrutBetween(
      `rack_trough_bracket_${sx > 0 ? 'l' : 'r'}`,
      [sx * (L.postHalfSpan - L.postW * 0.35), L.troughY - 0.01 * S, 0],
      [sx * (L.postHalfSpan - L.postW * 0.35), L.troughY - 0.01 * S, L.troughZ],
      0.018 * S,
      matIron,
      { embed: 0.015 * S, radialSeg: 8, parent: animGroup }
    );
  }

  const midRailGeo = makeRoundedBox(L.innerSpan + 0.04 * S, 0.054 * S, 0.046 * S, 0.010 * S, 2, smoothVal);
  const midRail = markNamedPart(makeMesh('rack_mid_rail', midRailGeo, matWood));
  midRail.position.set(0, L.midRailY, -0.012 * S);
  animGroup.add(midRail);
  midRailGeo.dispose();

  makeStrutBetween(
    'rack_rear_x_brace_1',
    [-L.postHalfSpan + L.postW * 0.35, L.footH + 0.08 * S, -L.postD * 0.38],
    [ L.postHalfSpan - L.postW * 0.35, L.midRailY, -L.postD * 0.38],
    0.015 * S,
    matIron,
    { embed: 0.016 * S, radialSeg: 8, parent: animGroup }
  );
  makeStrutBetween(
    'rack_rear_x_brace_2',
    [ L.postHalfSpan - L.postW * 0.35, L.footH + 0.08 * S, -L.postD * 0.38],
    [-L.postHalfSpan + L.postW * 0.35, L.midRailY, -L.postD * 0.38],
    0.015 * S,
    matIron,
    { embed: 0.016 * S, radialSeg: 8, parent: animGroup }
  );

  const rearPouchGeo = makeRoundedBox(0.11 * S, 0.14 * S, 0.052 * S, 0.018 * S, 2, smoothVal, 0.92);
  const rearPouch = makeMesh('rack_rear_oil_pouch', rearPouchGeo, matLeather);
  rearPouch.position.set(L.postHalfSpan - L.postW * 1.15, L.midRailY - 0.02 * S, -L.postD * 0.56);
  rearPouch.rotation.z = 0.05;
  animGroup.add(rearPouch);
  rearPouchGeo.dispose();

  const pouchBuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.026 * S, 0.016 * S, 0.005 * S, 1, smoothVal));
  const pouchBuckle = makeMesh('rack_rear_pouch_buckle', pouchBuckleGeo, matTrim);
  pouchBuckle.position.set(L.postHalfSpan - L.postW * 1.15, L.midRailY - 0.01 * S, -L.postD * 0.56 - 0.028 * S);
  animGroup.add(pouchBuckle);
  pouchBuckleGeo.dispose();

  const cradleBarGeo = makeRoundedBox(L.innerSpan + 0.04 * S, L.cradleBarH, L.cradleBarD, 0.012 * S, 2, smoothVal);
  const cradleBar = markNamedPart(makeMesh('rack_cradle_bar', cradleBarGeo, matWood));
  cradleBar.position.set(0, L.cradleY, -0.008 * S);
  animGroup.add(cradleBar);
  cradleBarGeo.dispose();

  const headerPts = [
    [-L.innerSpan * 0.52, -L.headerH * 0.45],
    [ L.innerSpan * 0.52, -L.headerH * 0.45],
    [ L.innerSpan * 0.52,  L.headerH * 0.35],
    [ L.innerSpan * 0.24,  L.headerH * 0.62],
    [ 0,                   L.headerH * 0.72],
    [-L.innerSpan * 0.24,  L.headerH * 0.62],
    [-L.innerSpan * 0.52,  L.headerH * 0.35]
  ];
  const headerGeo = makeBeveledExtrude(headerPts, 0.072 * S, 0.012 * S, {
    axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2
  });
  const headerMesh = markNamedPart(makeMesh('rack_crest_header', headerGeo, matWoodDark));
  headerMesh.position.set(0, L.headerY, 0);
  animGroup.add(headerMesh);
  headerGeo.dispose();

  const plaquePts = [
    [-0.14 * S,  0.052 * S],
    [ 0.14 * S,  0.052 * S],
    [ 0.12 * S, -0.044 * S],
    [ 0,        -0.072 * S],
    [-0.12 * S, -0.044 * S]
  ];
  const plaqueGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(plaquePts, 0.022 * S, 0.006 * S, {
    axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1
  }));
  const frontPlaque = markNamedPart(makeMesh('rack_crest_plaque_f', plaqueGeo, matTrim));
  frontPlaque.position.set(0, L.headerY + 0.008 * S, 0.044 * S);
  animGroup.add(frontPlaque);

  const backPlaque = makeMesh('rack_crest_plaque_b', plaqueGeo, matIron);
  backPlaque.position.set(0, L.headerY + 0.008 * S, -0.044 * S);
  animGroup.add(backPlaque);
  plaqueGeo.dispose();

  const crestGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.021 * S, 0)));
  const crestGem = makeMesh('rack_crest_rune_gem', crestGemGeo, matGlow, false);
  crestGem.position.set(0, L.headerY + 0.024 * S, 0.060 * S);
  animGroup.add(crestGem);
  crestGemGeo.dispose();

  const matArmoryDecal = makeCanvasDecal('mat_armory_crest_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B1F16';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = '#E8EEF5';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.24, h * 0.72);
    ctx2d.lineTo(w * 0.76, h * 0.28);
    ctx2d.moveTo(w * 0.76, h * 0.72);
    ctx2d.lineTo(w * 0.24, h * 0.28);
    ctx2d.stroke();
    ctx2d.fillStyle = '#F2C14E';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ARMORY', w * 0.5, h * 0.5, w - 48);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.22 });

  mountSurfaceDecal('rack_header_decal', frontPlaque, matArmoryDecal, [0.19 * S, 0.062 * S], {
    face: '+z',
    offsetUV: [0, -0.016 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const uHookGeo = makeTaperedTube([
    [-0.036 * S, 0.020 * S,  0.048 * S],
    [-0.032 * S, 0.004 * S,  0.018 * S],
    [ 0,        -0.006 * S,  0.004 * S],
    [ 0.032 * S, 0.004 * S,  0.018 * S],
    [ 0.036 * S, 0.020 * S,  0.048 * S]
  ], 0.011 * S, 14, 8, { profile: 'strap', aspect: 1.3 });

  const slotXs = [];
  const usableSpan = L.innerSpan * 0.78;
  for (let i = 0; i < L.slotCount; i++) {
    const u = L.slotCount > 1 ? (i / (L.slotCount - 1)) - 0.5 : 0;
    const sx = u * usableSpan;
    slotXs.push(sx);

    const cradleHook = makeMesh(`rack_cradle_hook_${i + 1}`, uHookGeo, matLeather);
    cradleHook.position.set(sx, L.cradleY + 0.006 * S, 0.024 * S);
    animGroup.add(cradleHook);

    addSocket(`slot_${i + 1}`, animGroup, [sx, L.cradleY + 0.02 * S, 0.025 * S], [0, 0, 0], {
      accepts: ['weapon_melee']
    });
  }
  uHookGeo.dispose();

  const activeSlots = swordCount === 0 ? [] :
    swordCount === 1 ? [1] :
    swordCount === 2 ? [0, 3] :
    swordCount === 3 ? [0, 1, 3] : [0, 1, 2, 3];

  const wrapStyles = ['leather_spiral', 'ribbed_wood', 'knurled_tactical', 'leather_spiral'];
  const guardWidthScales = [1.05, 0.88, 1.15, 0.94];
  const bladeExtraLen = [0.068, 0.095, 0.052, 0.082];

  for (let idx = 0; idx < activeSlots.length; idx++) {
    const sIdx = activeSlots[idx];
    const sx = slotXs[sIdx];
    const leanAngle = -0.092;
    const baseBladeLen = (L.cradleY - L.troughFloorY) + bladeExtraLen[sIdx] * S;

    const slotAnchor = makeGroup(`sword_slot_${sIdx + 1}`);
    slotAnchor.position.set(sx, L.troughFloorY + 0.004 * S, L.troughZ);
    slotAnchor.rotation.set(leanAngle, (rand() - 0.5) * 0.06, (rand() - 0.5) * 0.035);
    animGroup.add(slotAnchor);

    const swordHolder = makeGroup(`sword_assembly_${sIdx + 1}`);
    swordHolder.position.set(0, baseBladeLen, 0);
    swordHolder.rotation.z = Math.PI;
    slotAnchor.add(swordHolder);

    const bladeRes = buildHeroBlade(
      { blade: matSteel, core: matIron, emissive: matGlow },
      {
        scale: S,
        length: baseBladeLen,
        widthBase: (0.054 + (sIdx % 2) * 0.008) * S,
        widthShoulder: (0.044 + (sIdx % 2) * 0.006) * S,
        thickX: 0.015 * S,
        hasFuller: true,
        hasRunes: sIdx === 1,
        name: `rack_sword_blade_${sIdx + 1}`
      }
    );
    swordHolder.add(bladeRes.group);

    const gHalfW = 0.095 * guardWidthScales[sIdx] * S;
    const guardPts = [
      [-gHalfW, -0.014 * S],
      [-gHalfW * 0.45, -0.022 * S],
      [ gHalfW * 0.45, -0.022 * S],
      [ gHalfW, -0.014 * S],
      [ gHalfW * 0.92,  0.018 * S],
      [ 0,              0.028 * S],
      [-gHalfW * 0.92,  0.018 * S]
    ];
    const guardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(guardPts, 0.034 * S, 0.006 * S, {
      axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1
    }));
    const guardMat = sIdx % 2 === 0 ? matTrim : matIron;
    const guardMesh = markNamedPart(makeMesh(`rack_sword_guard_${sIdx + 1}`, guardGeo, guardMat));
    guardMesh.position.set(0, 0.006 * S, 0);
    swordHolder.add(guardMesh);
    guardGeo.dispose();

    const gripRes = buildSculptedWeaponGrip(
      { grip: matLeather, metal: guardMat, gem: matGlow },
      {
        scale: S,
        length: (0.165 + (sIdx % 2) * 0.022) * S,
        radius: 0.017 * S,
        wrapStyle: wrapStyles[sIdx],
        name: `rack_sword_grip_${sIdx + 1}`
      }
    );
    gripRes.group.position.set(0, -gripRes.topY - 0.006 * S, 0);
    swordHolder.add(gripRes.group);
  }

  if (hasShieldAndLantern) {
    const shieldX = L.postHalfSpan + L.postW * 0.5 + 0.044 * S;
    const shieldY = L.cradleY - 0.10 * S;
    for (const sz of [-0.075 * S, 0.075 * S]) {
      makeStrutBetween(
        `rack_shield_hook_${sz > 0 ? 'f' : 'b'}`,
        [L.postHalfSpan + L.postW * 0.25, shieldY + 0.09 * S, sz * 0.45],
        [shieldX - 0.008 * S, shieldY + 0.09 * S, sz],
        0.011 * S,
        matIron,
        { embed: 0.014 * S, radialSeg: 8, parent: animGroup }
      );
    }

    const shieldPts = [
      [-0.17 * S,  0.22 * S],
      [ 0.17 * S,  0.22 * S],
      [ 0.16 * S, -0.02 * S],
      [ 0.10 * S, -0.17 * S],
      [ 0,        -0.24 * S],
      [-0.10 * S, -0.17 * S],
      [-0.16 * S, -0.02 * S]
    ];
    const shieldGeo = makeBeveledExtrude(shieldPts, 0.030 * S, 0.008 * S, {
      axis: 'x', cornerRadius: 0.014 * S, bevelSegments: 2
    });
    const shieldMesh = markNamedPart(makeMesh('rack_side_shield', shieldGeo, matCloth));
    shieldMesh.position.set(shieldX, shieldY, 0);
    shieldMesh.rotation.z = -0.06;
    animGroup.add(shieldMesh);
    shieldGeo.dispose();

    const bossGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [0.062 * S, 0],
      [0.056 * S, 0.014 * S],
      [0.036 * S, 0.034 * S],
      [0.012 * S, 0.046 * S],
      [0, 0.048 * S]
    ], 14));
    const bossMesh = makeMesh('rack_shield_boss', bossGeo, matTrim);
    bossMesh.rotation.z = -Math.PI * 0.5;
    bossMesh.position.set(0.016 * S, 0.01 * S, 0);
    shieldMesh.add(bossMesh);
    bossGeo.dispose();

    const matShieldDecal = makeCanvasDecal('mat_shield_heraldry_decal', (ctx2d, w, h) => {
      ctx2d.clearRect(0, 0, w, h);
      ctx2d.strokeStyle = '#D4A24C';
      ctx2d.lineWidth = 10;
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.5, h * 0.12);
      ctx2d.lineTo(w * 0.5, h * 0.88);
      ctx2d.moveTo(w * 0.18, h * 0.42);
      ctx2d.lineTo(w * 0.82, h * 0.42);
      ctx2d.stroke();
    }, { width: 128, height: 128, roughness: 0.34, metalness: 0.32 });
    mountSurfaceDecal('rack_shield_decal', shieldMesh, matShieldDecal, [0.22 * S, 0.28 * S], {
      face: '+x',
      surfaceOffset: 0.005 * S,
      parent: shieldMesh
    });

    const armOriginX = -L.postHalfSpan - L.postW * 0.35;
    const armY = L.headerY - 0.02 * S;
    const lanternX = -L.postHalfSpan - 0.21 * S;
    const armGeo = makeTaperedTube([
      [armOriginX, armY, 0],
      [armOriginX - 0.07 * S, armY + 0.055 * S, 0],
      [lanternX + 0.04 * S, armY + 0.068 * S, 0],
      [lanternX, armY + 0.025 * S, 0]
    ], [0.015 * S, 0.013 * S, 0.012 * S, 0.011 * S], 14, 8, { profile: 'round' });
    const armMesh = markNamedPart(makeMesh('rack_lantern_arm', armGeo, matIron));
    animGroup.add(armMesh);
    armGeo.dispose();

    makeStrutBetween(
      'rack_lantern_arm_brace',
      [armOriginX, armY - 0.12 * S, 0],
      [armOriginX - 0.08 * S, armY + 0.03 * S, 0],
      0.010 * S,
      matIron,
      { embed: 0.014 * S, radialSeg: 8, parent: animGroup }
    );

    const lanternTopY = armY - 0.018 * S;
    const lanternGroup = makeGroup('rack_armory_lantern');
    lanternGroup.position.set(lanternX, lanternTopY, 0);
    animGroup.add(lanternGroup);

    const capGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0.042 * S],
      [0.016 * S, 0.036 * S],
      [0.038 * S, 0.016 * S],
      [0.072 * S, 0],
      [0.072 * S, -0.014 * S],
      [0, -0.014 * S]
    ], 12));
    const capMesh = makeMesh('lantern_cap', capGeo, matIron);
    lanternGroup.add(capMesh);
    capGeo.dispose();

    const baseLatheGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -0.172 * S],
      [0.064 * S, -0.172 * S],
      [0.064 * S, -0.190 * S],
      [0.032 * S, -0.208 * S],
      [0, -0.224 * S]
    ], 12));
    const baseLathe = makeMesh('lantern_base', baseLatheGeo, matTrim);
    lanternGroup.add(baseLathe);
    baseLatheGeo.dispose();

    const glassGeo = new THREE.CylinderGeometry(0.052 * S, 0.046 * S, 0.162 * S, 10);
    const glassMesh = makeMesh('lantern_glass', glassGeo, matGlass, false);
    glassMesh.position.set(0, -0.092 * S, 0);
    lanternGroup.add(glassMesh);
    glassGeo.dispose();

    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.030 * S, 0)));
    const coreMesh = markNamedPart(makeMesh('lantern_flame_core', coreGeo, matGlow, false));
    coreMesh.position.set(0, -0.098 * S, 0);
    coreMesh.scale.set(0.85, 1.35, 0.85);
    lanternGroup.add(coreMesh);
    coreGeo.dispose();

    for (let c = 0; c < 4; c++) {
      const ang = (c * Math.PI) / 2 + Math.PI / 4;
      const cx = Math.cos(ang) * 0.058 * S;
      const cz = Math.sin(ang) * 0.058 * S;
      makeStrutBetween(
        `lantern_cage_bar_${c + 1}`,
        [cx, -0.010 * S, cz],
        [cx * 0.92, -0.176 * S, cz * 0.92],
        0.006 * S,
        matIron,
        { embed: 0.008 * S, radialSeg: 6, parent: lanternGroup }
      );
    }

    makeStrutBetween(
      'lantern_hang_link',
      [lanternX, armY + 0.030 * S, 0],
      [lanternX, lanternTopY + 0.034 * S, 0],
      0.007 * S,
      matTrim,
      { embed: 0.008 * S, radialSeg: 6, parent: animGroup }
    );
  }

  rivetGeo.dispose();

  addSocket('top_stack', animGroup, [0, L.headerY + L.headerH * 0.72, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('side_shield_mount', animGroup, [L.postHalfSpan + L.postW * 0.5 + 0.02 * S, L.cradleY - 0.10 * S, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['shield']
  });

  addAutoCollider(animGroup, {
    name: 'col_sword_rack',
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