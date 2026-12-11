// Asset: stone_post | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Carved Stone Post (interactive_prop / static_diorama) with stepped plinth, tapered shaft, iron bands, recessed rune plaques, and 3 cap silhouettes.

export const meta = {
  id: 'stone_post',
  name: 'Carved Stone Post',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.42,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'landmark_marker', 'chain_anchor', 'customizable_colorway'],
  sceneTags: ['stone', 'post', 'bollard', 'pillar', 'dungeon', 'medieval', 'boundary', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top cap center for mounting lanterns, torches, or small props',
    chain_l: 'Left (+X) forged iron ring anchor for hanging chains, ropes, or banners',
    chain_r: 'Right (-X) forged iron ring anchor for hanging chains, ropes, or banners'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'granite_iron',
      options: ['granite_iron', 'mossy_sandstone', 'obsidian_runic']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    postHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.28,
      min: 0.85,
      max: 1.85,
      step: 0.05
    },
    capStyle: {
      type: 'select',
      group: 'structure',
      default: 'orb_finial',
      options: ['orb_finial', 'obelisk_spire', 'flat_brazier']
    },
    hasChainRings: {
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
      label: 'Granite Waymarker Post',
      values: { colorway: 'granite_iron', accentColor: '', postHeight: 1.28, capStyle: 'orb_finial', hasChainRings: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Short Sandstone Bollard',
      values: { colorway: 'mossy_sandstone', accentColor: '', postHeight: 0.85, capStyle: 'flat_brazier', hasChainRings: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Obelisk Gatepost',
      values: { colorway: 'granite_iron', accentColor: '#FF9E2C', postHeight: 1.85, capStyle: 'obelisk_spire', hasChainRings: true, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Runic Obsidian Beacon',
      values: { colorway: 'obsidian_runic', accentColor: '#00E5FF', postHeight: 1.40, capStyle: 'obelisk_spire', hasChainRings: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Courtyard Brazier Post',
      values: { colorway: 'mossy_sandstone', accentColor: '#3FB950', postHeight: 1.10, capStyle: 'flat_brazier', hasChainRings: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'iron_chain_segment',
    'stone_boundary_wall',
    'wrought_iron_lantern',
    'carved_milestone_sign'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['granite_iron', 'mossy_sandstone', 'obsidian_runic'], 'granite_iron');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const postHeight = clamp(options.postHeight, 0.85, 1.85, 1.28);
  const capStyle = pick(options.capStyle, ['orb_finial', 'obelisk_spire', 'flat_brazier'], 'orb_finial');
  const hasChainRings = options.hasChainRings !== undefined ? Boolean(options.hasChainRings) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, postHeight, capStyle, hasChainRings, nightMode, scale: scaleVal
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
    granite_iron:    { stone: '#7A828E', trim: '#5E6673', iron: '#3A414A', brass: '#D4A24C', moss: '#4C7C44', rune: '#FF9E2C' },
    mossy_sandstone: { stone: '#A99576', trim: '#877459', iron: '#443E37', brass: '#C89B4B', moss: '#568C45', rune: '#3FB950' },
    obsidian_runic:  { stone: '#464C58', trim: '#323742', iron: '#2A2F38', brass: '#9AA8B8', moss: '#3B6454', rune: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.granite_iron;
  const runeHex = resolveHex(accentColor, pal.rune);

  const S = scaleVal;
  const totalH = postHeight * S;
  const plinthBaseW = 0.46 * S;
  const plinthBaseH = 0.11 * S;
  const plinthTierW = 0.39 * S;
  const plinthTierH = 0.085 * S;
  const plinthTopY = plinthBaseH + plinthTierH - 0.008 * S;
  const capDeckH = 0.075 * S;
  const neckH = 0.055 * S;
  const finialReserveH = capStyle === 'obelisk_spire' ? 0.24 * S : (capStyle === 'orb_finial' ? 0.20 * S : 0.11 * S);
  const shaftBotY = plinthTopY - 0.015 * S;
  const shaftH = Math.max(0.38 * S, totalH - plinthTopY - neckH - capDeckH - finialReserveH + 0.015 * S);
  const shaftTopY = shaftBotY + shaftH;
  const shaftW = 0.29 * S;
  const shaftD = 0.29 * S;
  const shaftTaper = 0.88;
  const lowerBandY = shaftBotY + shaftH * 0.22;
  const upperBandY = shaftBotY + shaftH * 0.80;
  const plaqueY = shaftBotY + shaftH * 0.51;
  const neckCenterY = shaftTopY + neckH * 0.5 - 0.010 * S;
  const abacusCenterY = shaftTopY + neckH + capDeckH * 0.5 - 0.018 * S;
  const abacusTopY = abacusCenterY + capDeckH * 0.5;
  const abacusW = 0.38 * S;

  const L = strictLayout({
    S, totalH, plinthBaseW, plinthBaseH, plinthTierW, plinthTierH, plinthTopY,
    capDeckH, neckH, finialReserveH, shaftBotY, shaftH, shaftTopY,
    shaftW, shaftD, shaftTaper, lowerBandY, upperBandY, plaqueY,
    neckCenterY, abacusCenterY, abacusTopY, abacusW
  });

  const evalShaftW = (y) => {
    const u = Math.max(0, Math.min(1, (y - L.shaftBotY) / L.shaftH));
    return L.shaftW * (1 + (L.shaftTaper - 1) * u);
  };

  const smoothVal = Math.max(2.2, Math.min(2.6, roleProfile.smoothness || 2.35));

  const matStone = makeMat('mat_post_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone',
    weathering: 'subtle'
  });
  const matStoneTrim = makeMat('mat_post_stone_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.82,
    metalness: 0.03,
    microTexture: true,
    microKind: 'stone',
    weathering: 'subtle'
  });
  const matIron = makeMat('mat_post_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_post_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matMoss = makeMat('mat_post_moss', 'primary_surface', {
    color: pal.moss,
    roughness: 0.91,
    metalness: 0.0
  });
  const matRune = makeMat('mat_post_rune', 'emissive_core', {
    color: runeHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: runeHex,
    emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: runeHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: runeHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.granite_iron;
    const rColor = rHex(applied.accentColor, p.rune);
    if (matByName.mat_post_stone) matByName.mat_post_stone.color.set(p.stone);
    if (matByName.mat_post_stone_trim) matByName.mat_post_stone_trim.color.set(p.trim);
    if (matByName.mat_post_iron) matByName.mat_post_iron.color.set(p.iron);
    if (matByName.mat_post_brass) matByName.mat_post_brass.color.set(p.brass);
    if (matByName.mat_post_moss) matByName.mat_post_moss.color.set(p.moss);
    if (matByName.mat_post_rune) {
      matByName.mat_post_rune.color.set(rColor);
      setDayEmissive(matByName.mat_post_rune, rColor, 0.22);
      setNightEmissive(matByName.mat_post_rune, rColor, 1.45);
    }
  });

  // 1. Stepped Stone Plinth Base & Upper Tier
  const plinthBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.plinthBaseW, L.plinthBaseH, L.plinthBaseW, 0.018 * S, { segments: 2, smoothness: smoothVal, taper: 0.94 }
  ));
  const plinthBaseMesh = markNamedPart(makeMesh('post_plinth_base', plinthBaseGeo, matStoneTrim));
  plinthBaseMesh.position.set(0, L.plinthBaseH * 0.5, 0);
  animGroup.add(plinthBaseMesh);
  plinthBaseGeo.dispose();

  const plinthTierGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.plinthTierW, L.plinthTierH, L.plinthTierW, 0.016 * S, { segments: 2, smoothness: smoothVal, taper: 0.92 }
  ));
  const plinthTierMesh = markNamedPart(makeMesh('post_plinth_tier', plinthTierGeo, matStone));
  plinthTierMesh.position.set(0, L.plinthBaseH + L.plinthTierH * 0.5 - 0.008 * S, 0);
  animGroup.add(plinthTierMesh);
  plinthTierGeo.dispose();

  // 2. Main Tapered Carved Stone Shaft
  const shaftGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.shaftW, L.shaftH, L.shaftD, 0.022 * S, { segments: 2, smoothness: smoothVal, taper: L.shaftTaper }
  ));
  const shaftMesh = markNamedPart(makeMesh('post_shaft', shaftGeo, matStone));
  shaftMesh.position.set(0, L.shaftBotY + L.shaftH * 0.5, 0);
  animGroup.add(shaftMesh);
  shaftGeo.dispose();

  // 3. Four Corner Stone Buttresses
  const buttressH = Math.min(0.18 * S, L.shaftH * 0.26);
  const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    0.072 * S, buttressH, 0.072 * S, 0.012 * S, { segments: 2, smoothness: 2.3, taper: 0.68 }
  ));
  let bIdx = 0;
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      bIdx += 1;
      const bMesh = makeMesh(`post_buttress_${bIdx}`, buttressGeo, matStoneTrim);
      bMesh.position.set(sx * (L.shaftW * 0.44), L.plinthTopY + buttressH * 0.5 - 0.010 * S, sz * (L.shaftD * 0.44));
      bMesh.rotation.y = (rand() - 0.5) * 0.04;
      animGroup.add(bMesh);
    }
  }
  buttressGeo.dispose();

  // 4. Forged Iron Binding Bands & Domed Brass Rivets
  const bandH = 0.048 * S;
  const rRivet = 0.011 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);
  const bandSpecs = [
    { name: 'post_iron_band_bot', y: L.lowerBandY, w: evalShaftW(L.lowerBandY) + 0.028 * S },
    { name: 'post_iron_band_top', y: L.upperBandY, w: evalShaftW(L.upperBandY) + 0.028 * S }
  ];
  for (const [bi, bs] of bandSpecs.entries()) {
    const bandGeo = bakeConvexEdgeHighlight(makeRoundedBox(bs.w, bandH, bs.w, 0.010 * S, { segments: 2, smoothness: 2.5 }));
    const bandMesh = markNamedPart(makeMesh(bs.name, bandGeo, matIron));
    bandMesh.position.set(0, bs.y, 0);
    animGroup.add(bandMesh);
    bandGeo.dispose();

    for (const [si, sx] of [-1, 1].entries()) {
      const rF = makeMesh(`post_rivet_${bi}_f_${si}`, rivetGeo, matBrass);
      rF.position.set(sx * (bs.w * 0.30), bs.y, bs.w * 0.5 + rRivet * 0.35);
      animGroup.add(rF);

      const rB = makeMesh(`post_rivet_${bi}_b_${si}`, rivetGeo, matBrass);
      rB.position.set(sx * (bs.w * 0.30), bs.y, -(bs.w * 0.5 + rRivet * 0.35));
      animGroup.add(rB);
    }
  }
  rivetGeo.dispose();

  // 5. Dual-Sided Recessed Stone Rune Plaques (+Z Front & -Z Back)
  const plaqueW = Math.min(0.165 * S, evalShaftW(L.plaqueY) * 0.64);
  const plaqueH = Math.min(0.24 * S, L.shaftH * 0.34);
  const plaqueD = 0.032 * S;
  const shaftHalfDPlaque = evalShaftW(L.plaqueY) * 0.5;
  const runeGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.026 * S, 0)));

  for (const [sideTag, sz] of [['f', 1], ['b', -1]]) {
    const pGeo = makeRecessedPanel(plaqueW, plaqueH, plaqueD, 0.024 * S, plaqueD * 0.42, 0.008 * S, {
      upAxis: sz > 0 ? '+z' : '-z'
    });
    const pMesh = markNamedPart(makeMesh(`post_plaque_${sideTag}`, pGeo, matStoneTrim));
    pMesh.position.set(0, L.plaqueY, sz * (shaftHalfDPlaque + plaqueD * 0.5 - 0.010 * S));
    animGroup.add(pMesh);
    pGeo.dispose();

    const gMesh = makeMesh(`post_rune_gem_${sideTag}`, runeGemGeo, matRune, false);
    gMesh.scale.set(0.75, 1.45, 0.45);
    gMesh.position.set(0, L.plaqueY, sz * (shaftHalfDPlaque + plaqueD * 0.58 - 0.006 * S));
    animGroup.add(gMesh);
  }
  runeGemGeo.dispose();

  // 6. Carved Waymarker Crest Decal on Front & Back Plinth Tier
  const matWaymarkDecal = makeCanvasDecal('mat_post_waymark_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B404A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#C9B896';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#E6D6B8';
    ctx2d.font = 'bold 46px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('IV · GATE', w * 0.5, h * 0.52, w - 44);
  }, { width: 256, height: 96, roughness: 0.78, metalness: 0.06 });

  mountSurfaceDecal('post_plinth_crest_f', plinthTierMesh, matWaymarkDecal, [L.plinthTierW * 0.56, L.plinthTierH * 0.62], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });
  mountSurfaceDecal('post_plinth_crest_b', plinthTierMesh, matWaymarkDecal, [L.plinthTierW * 0.56, L.plinthTierH * 0.62], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // 7. Capital Neck Molding, Overhanging Abacus & Finial Structure Knob
  const neckW = evalShaftW(L.shaftTopY) + 0.022 * S;
  const neckGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    neckW, L.neckH, neckW, 0.012 * S, { segments: 2, smoothness: smoothVal, taper: 1.12 }
  ));
  const neckMesh = markNamedPart(makeMesh('post_capital_neck', neckGeo, matStoneTrim));
  neckMesh.position.set(0, L.neckCenterY, 0);
  animGroup.add(neckMesh);
  neckGeo.dispose();

  const abacusGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.abacusW, L.capDeckH, L.abacusW, 0.016 * S, { segments: 2, smoothness: smoothVal, taper: 1.04 }
  ));
  const abacusMesh = markNamedPart(makeMesh('post_capital_abacus', abacusGeo, matStone));
  abacusMesh.position.set(0, L.abacusCenterY, 0);
  animGroup.add(abacusMesh);
  abacusGeo.dispose();

  let topSocketY = L.abacusTopY;
  if (capStyle === 'orb_finial') {
    const collarGeo = makeLatheProfile([
      [0, 0],
      [0.105 * S, 0],
      [0.095 * S, 0.022 * S],
      [0.068 * S, 0.044 * S],
      [0.078 * S, 0.062 * S],
      [0, 0.062 * S]
    ], 16);
    const collarMesh = markNamedPart(makeMesh('post_finial_collar', collarGeo, matStoneTrim));
    collarMesh.position.set(0, L.abacusTopY - 0.008 * S, 0);
    animGroup.add(collarMesh);
    collarGeo.dispose();

    const rOrb = 0.088 * S;
    const orbGeo = makeSmoothBlob(rOrb, { wSeg: 14, hSeg: 10, amp: 0.025, freq: 2.5, scaleX: 1.0, scaleY: 1.06, scaleZ: 1.0, seed: 11 });
    const orbMesh = markNamedPart(makeMesh('post_finial_orb', orbGeo, matStone));
    orbMesh.position.set(0, L.abacusTopY + 0.046 * S + rOrb * 0.92, 0);
    animGroup.add(orbMesh);
    orbGeo.dispose();

    const crownPinGeo = makeLatheProfile([
      [0, 0], [0.026 * S, 0], [0.018 * S, 0.024 * S], [0.005 * S, 0.042 * S], [0, 0.045 * S]
    ], 10);
    const crownPin = makeMesh('post_finial_pin', crownPinGeo, matBrass);
    crownPin.position.set(0, L.abacusTopY + 0.046 * S + rOrb * 1.85, 0);
    animGroup.add(crownPin);
    crownPinGeo.dispose();
    topSocketY = L.abacusTopY + 0.046 * S + rOrb * 1.85 + 0.045 * S;
  } else if (capStyle === 'obelisk_spire') {
    const spireH = 0.20 * S;
    const spireGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(
      0.24 * S, spireH, 0.24 * S, 0.010 * S, { segments: 1, smoothness: 2.6, taper: 0.16 }
    )));
    const spireMesh = markNamedPart(makeMesh('post_obelisk_spire', spireGeo, matStoneTrim));
    spireMesh.position.set(0, L.abacusTopY + spireH * 0.5 - 0.010 * S, 0);
    animGroup.add(spireMesh);
    spireGeo.dispose();

    const apexCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, 0.026 * S, 0.085 * S, 0.006 * S, { segments: 1, smoothness: 2.5 }));
    const apexCollar = makeMesh('post_spire_collar', apexCollarGeo, matIron);
    apexCollar.position.set(0, L.abacusTopY + spireH - 0.018 * S, 0);
    animGroup.add(apexCollar);
    apexCollarGeo.dispose();

    const apexGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0)));
    const apexGem = markNamedPart(makeMesh('post_spire_gem', apexGemGeo, matRune, false));
    apexGem.scale.set(0.85, 1.35, 0.85);
    apexGem.position.set(0, L.abacusTopY + spireH + 0.024 * S, 0);
    animGroup.add(apexGem);
    apexGemGeo.dispose();
    topSocketY = L.abacusTopY + spireH + 0.065 * S;
  } else {
    const bowlH = 0.085 * S;
    const bowlGeo = makeRecessedPanel(0.28 * S, bowlH, 0.28 * S, 0.036 * S, bowlH * 0.58, 0.012 * S, { upAxis: '+y' });
    const bowlMesh = markNamedPart(makeMesh('post_brazier_bowl', bowlGeo, matStoneTrim));
    bowlMesh.position.set(0, L.abacusTopY + bowlH * 0.5 - 0.010 * S, 0);
    animGroup.add(bowlMesh);
    bowlGeo.dispose();

    const emberGeo = makeSmoothBlob(0.068 * S, { wSeg: 10, hSeg: 8, amp: 0.14, freq: 3.4, scaleX: 1.15, scaleY: 0.45, scaleZ: 1.15, seed: 19 });
    const emberMesh = markNamedPart(makeMesh('post_brazier_ember', emberGeo, matRune, false));
    emberMesh.position.set(0, L.abacusTopY + bowlH * 0.56, 0);
    animGroup.add(emberMesh);
    emberGeo.dispose();

    const prongGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.065 * S, 0.026 * S, 0.005 * S, { segments: 1, smoothness: 2.4, taper: 0.65 }));
    let pIdx = 0;
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        pIdx += 1;
        const prong = makeMesh(`post_brazier_prong_${pIdx}`, prongGeo, matIron);
        prong.position.set(sx * 0.125 * S, L.abacusTopY + bowlH * 0.85, sz * 0.125 * S);
        animGroup.add(prong);
      }
    }
    prongGeo.dispose();
    topSocketY = L.abacusTopY + bowlH;
  }

  // 8. Optional Side Forged Iron Chain Rings (Structure Knob)
  const upperBandHalfW = (evalShaftW(L.upperBandY) + 0.028 * S) * 0.5;
  if (hasChainRings) {
    const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.062 * S, 0.062 * S, 0.007 * S, { segments: 1, smoothness: 2.5 }));
    const rEye = 0.018 * S;
    const eyeGeo = new THREE.TorusGeometry(rEye, 0.007 * S, 8, 12);
    const rRing = 0.044 * S;
    const ringGeo = new THREE.TorusGeometry(rRing, 0.011 * S, 8, 16);

    for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
      const bracket = markNamedPart(makeMesh(`post_chain_bracket_${sideTag}`, bracketGeo, matIron));
      bracket.position.set(sx * (upperBandHalfW + 0.006 * S), L.upperBandY, 0);
      animGroup.add(bracket);

      const eyeBolt = makeMesh(`post_chain_eye_${sideTag}`, eyeGeo, matBrass);
      eyeBolt.position.set(sx * (upperBandHalfW + 0.022 * S), L.upperBandY, 0);
      animGroup.add(eyeBolt);

      const ring = markNamedPart(makeMesh(`post_chain_ring_${sideTag}`, ringGeo, matIron));
      ring.rotation.y = Math.PI * 0.5;
      ring.rotation.z = sx * 0.12;
      ring.position.set(sx * (upperBandHalfW + 0.032 * S), L.upperBandY - rRing * 0.82, 0);
      animGroup.add(ring);

      addSocket(`chain_${sideTag}`, animGroup, [sx * (upperBandHalfW + 0.036 * S), L.upperBandY - rRing * 1.65, 0], [0, sx > 0 ? Math.PI * 0.5 : -Math.PI * 0.5, 0], {
        accepts: ['pipe_port', 'prop_small']
      });
    }
    bracketGeo.dispose();
    eyeGeo.dispose();
    ringGeo.dispose();
  }

  // 9. Asymmetric Base Moss & Weathered Cobble Accents
  const mossGeo = makeSmoothBlob(0.078 * S, { wSeg: 10, hSeg: 8, amp: 0.14, freq: 2.8, scaleX: 1.25, scaleY: 0.55, scaleZ: 0.95, seed: 23 });
  const mossMesh = makeMesh('post_base_moss', mossGeo, matMoss);
  mossMesh.position.set(-L.plinthTierW * 0.42, L.plinthBaseH + 0.014 * S, L.plinthTierW * 0.36);
  mossMesh.rotation.set(0.08, 0.45, -0.10);
  animGroup.add(mossMesh);
  mossGeo.dispose();

  const pebbleSpecs = [
    { name: 'post_pebble_1', r: 0.042 * S, x: L.plinthBaseW * 0.52, z: L.plinthBaseW * 0.30, sy: 0.62, ry: 0.4 },
    { name: 'post_pebble_2', r: 0.030 * S, x: L.plinthBaseW * 0.46, z: L.plinthBaseW * 0.44, sy: 0.58, ry: 1.3 },
    { name: 'post_pebble_3', r: 0.034 * S, x: -L.plinthBaseW * 0.50, z: -L.plinthBaseW * 0.36, sy: 0.60, ry: 2.1 }
  ];
  for (const pb of pebbleSpecs) {
    const pGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(pb.r, 0)));
    const pMesh = makeMesh(pb.name, pGeo, matStoneTrim);
    pMesh.scale.set(1.12, pb.sy, 0.94);
    pMesh.position.set(pb.x, pb.r * pb.sy * 0.82, pb.z);
    pMesh.rotation.set(0.06, pb.ry, -0.05);
    animGroup.add(pMesh);
    pGeo.dispose();
  }

  // 10. Sockets & Analytical Collider
  addSocket('top_stack', animGroup, [0, topSocketY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_stone_post',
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