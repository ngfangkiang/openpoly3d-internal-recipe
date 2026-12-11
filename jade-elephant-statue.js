// Asset: jade_elephant_statue | Pack: southeast_asia | OpenPoly3D V1.0 Recipe
// Sculpted Southeast Asian carved jade elephant statue on a stepped rosewood-and-stone lotus plinth
// Supports plain carved, ceremonial gilded caparison, and royal lotus howdah + oil lamp tiers

export const meta = {
  id: 'jade_elephant_statue',
  name: 'Jade Elephant Statue',
  pack: 'southeast_asia',
  archetype: 'nature_structure',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'decorative_statue', 'shrine_focal', 'customizable_colorway'],
  sceneTags: ['southeast_asia', 'jade', 'elephant', 'statue', 'shrine', 'sculpture', 'temple', 'plinth'],
  region: ['southeast_asia'],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.74 },
  socketDescriptions: {
    top_stack: 'Top of elephant back or lotus howdah for relic orb, incense burner, or temple finial',
    slot_1: 'Front plinth offering ledge for candles, incense bowls, or small ceremonial offerings'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'imperial_emerald',
      options: ['imperial_emerald', 'celadon_mist', 'nephrite_obsidian']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    plinthHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.24,
      min: 0.14,
      max: 0.42,
      step: 0.02
    },
    ornamentTier: {
      type: 'select',
      group: 'structure',
      default: 'ceremonial_gilded',
      options: ['plain_carved', 'ceremonial_gilded', 'royal_howdah']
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
      min: 0.65,
      max: 1.5,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Imperial Emerald Shrine Statue',
      values: { colorway: 'imperial_emerald', accentColor: '', plinthHeight: 0.24, ornamentTier: 'ceremonial_gilded', nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Celadon Carved Figurine',
      values: { colorway: 'celadon_mist', accentColor: '', plinthHeight: 0.16, ornamentTier: 'plain_carved', nightMode: false, scale: 0.70 }
    },
    grand_max: {
      label: 'Grand Royal Howdah Monument',
      values: { colorway: 'imperial_emerald', accentColor: '#FF9E2C', plinthHeight: 0.38, ornamentTier: 'royal_howdah', nightMode: false, scale: 1.35 }
    },
    night_or_state: {
      label: 'Moonlit Nephrite Temple Shrine',
      values: { colorway: 'nephrite_obsidian', accentColor: '#00E5FF', plinthHeight: 0.28, ornamentTier: 'royal_howdah', nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Tall Celadon Court Elephant',
      values: { colorway: 'celadon_mist', accentColor: '#FF3B6B', plinthHeight: 0.34, ornamentTier: 'ceremonial_gilded', nightMode: false, scale: 0.90 }
    }
  },
  relatedAssets: [
    'lotus_stone_lantern',
    'carved_teak_incense_altar',
    'temple_guardian_naga',
    'gilded_offering_bowl'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
    makeSmoothBlob, makeImplicitBlob, makeTaperedTube, makeFaceted,
    bakeConvexEdgeHighlight, createCreatureTorsoSpec, makeConformedSaddlePad,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['imperial_emerald', 'celadon_mist', 'nephrite_obsidian'], 'imperial_emerald');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const plinthHeight = clamp(options.plinthHeight, 0.14, 0.42, 0.24);
  const ornamentTier = pick(options.ornamentTier, ['plain_carved', 'ceremonial_gilded', 'royal_howdah'], 'ceremonial_gilded');
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.65, 1.5, 1.0);

  setAppliedOptions({
    colorway, accentColor, plinthHeight, ornamentTier, nightMode, scale: scaleVal
  });

  const PALETTES = {
    imperial_emerald: {
      jade: '#2E8B57', jadeDark: '#1C5B3A', wood: '#5A3420', stone: '#8C8478',
      gold: '#D8A648', cloth: '#A62B38', ivory: '#F4EAD5', eye: '#1A1E24', gem: '#FF9E2C'
    },
    celadon_mist: {
      jade: '#7DB59A', jadeDark: '#4D7E68', wood: '#6E472B', stone: '#A6A298',
      gold: '#DFB660', cloth: '#2D588A', ivory: '#F8F1E1', eye: '#1E242B', gem: '#FF3B6B'
    },
    nephrite_obsidian: {
      jade: '#2A5B4C', jadeDark: '#17362D', wood: '#3A2820', stone: '#5C6168',
      gold: '#C9973E', cloth: '#6A2C5E', ivory: '#EDE2CC', eye: '#12161C', gem: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.imperial_emerald;
  const gemHex = resolveHex(accentColor, pal.gem);

  const S = scaleVal;
  const hasGilded = ornamentTier === 'ceremonial_gilded' || ornamentTier === 'royal_howdah';
  const hasHowdah = ornamentTier === 'royal_howdah';

  const plinthW = 0.86 * S;
  const plinthD = 1.08 * S;
  const plinthH = plinthHeight * S;
  const footH = Math.max(0.032 * S, plinthH * 0.18);
  const tier1H = plinthH * 0.42;
  const tier2H = plinthH * 0.22;
  const tier3H = plinthH * 0.26;
  const tier1Y = footH - 0.008 * S + tier1H * 0.5;
  const tier2Y = footH - 0.008 * S + tier1H + tier2H * 0.5 - 0.006 * S;
  const tier3Y = footH - 0.008 * S + tier1H + tier2H + tier3H * 0.5 - 0.010 * S;
  const plinthTopY = tier3Y + tier3H * 0.5;

  const legH = 0.34 * S;
  const bodyLen = 0.70 * S;
  const chestRx = 0.235 * S;
  const chestRy = 0.245 * S;
  const bodyCenterY = plinthTopY + legH + chestRy * 0.54;
  const headCenterY = bodyCenterY + 0.13 * S;
  const headCenterZ = bodyLen * 0.46;
  const topSocketY = hasHowdah ? bodyCenterY + chestRy + 0.34 * S : bodyCenterY + chestRy + 0.06 * S;

  const L = strictLayout({
    S, hasGilded, hasHowdah,
    plinthW, plinthD, plinthH, footH, tier1H, tier2H, tier3H,
    tier1Y, tier2Y, tier3Y, plinthTopY,
    legH, bodyLen, chestRx, chestRy, bodyCenterY,
    headCenterY, headCenterZ, topSocketY
  });

  const matJade = makeMat('mat_jade_body', 'primary_surface', {
    color: pal.jade, roughness: 0.22, metalness: 0.04,
    clearcoat: 0.65, clearcoatRoughness: 0.16,
    aoMode: 'cool', aoBottom: 0.62, aoTop: 1.06
  });
  const matJadeDark = makeMat('mat_jade_dark', 'secondary_trim', {
    color: pal.jadeDark, roughness: 0.32, metalness: 0.04,
    clearcoat: 0.42, clearcoatRoughness: 0.24,
    aoMode: 'cool', aoBottom: 0.58, aoTop: 1.04
  });
  const matWood = makeMat('mat_plinth_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.03,
    microTexture: true, microKind: 'wood', aoBottom: 0.55
  });
  const matStone = makeMat('mat_plinth_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'stone', aoBottom: 0.58
  });
  const matGold = makeMat('mat_gold_trim', 'metal_hardware', {
    color: pal.gold, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
  });
  const matCloth = makeMat('mat_cloth_caparison', 'cloth_accent', {
    color: pal.cloth, roughness: 0.82, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matIvory = makeMat('mat_ivory_tusk', 'organic_skin', {
    color: pal.ivory, roughness: 0.38, metalness: 0.02,
    microTexture: true, microKind: 'horn_bone'
  });
  const matEye = makeMat('mat_eye_gloss', 'glass_clear', {
    color: pal.eye, roughness: 0.10, metalness: 0.18
  });
  const matGem = makeMat('mat_core_gem', 'emissive_core', {
    color: gemHex, roughness: 0.12, metalness: 0.12,
    emissive: gemHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.18,
    nightEmissive: gemHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.imperial_emerald;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_jade_body) matByName.mat_jade_body.color.set(p.jade);
    if (matByName.mat_jade_dark) matByName.mat_jade_dark.color.set(p.jadeDark);
    if (matByName.mat_plinth_wood) matByName.mat_plinth_wood.color.set(p.wood);
    if (matByName.mat_plinth_stone) matByName.mat_plinth_stone.color.set(p.stone);
    if (matByName.mat_gold_trim) matByName.mat_gold_trim.color.set(p.gold);
    if (matByName.mat_cloth_caparison) matByName.mat_cloth_caparison.color.set(p.cloth);
    if (matByName.mat_ivory_tusk) matByName.mat_ivory_tusk.color.set(p.ivory);
    if (matByName.mat_eye_gloss) matByName.mat_eye_gloss.color.set(p.eye);
    if (matByName.mat_core_gem) {
      matByName.mat_core_gem.color.set(gHex);
      setDayEmissive(matByName.mat_core_gem, gHex, 0.18);
      setNightEmissive(matByName.mat_core_gem, gHex, 1.45);
    }
  });

  // ---- 1. Carved Stepped Rosewood & Stone Lotus Plinth ----
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, L.footH, 0.14 * S, 0.018 * S, 2, 2.4, 0.88));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matWood);
      foot.position.set(sx * (L.plinthW * 0.5 - 0.075 * S), L.footH * 0.5, sz * (L.plinthD * 0.5 - 0.075 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const tier1Geo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.tier1H, L.plinthD, 0.024 * S, 2, 2.5, 0.96));
  const plinthTier1 = markNamedPart(makeMesh('plinth_wood_base', tier1Geo, matWood));
  plinthTier1.position.set(0, L.tier1Y, 0);
  animGroup.add(plinthTier1);
  tier1Geo.dispose();

  const tier2W = L.plinthW - 0.072 * S;
  const tier2D = L.plinthD - 0.072 * S;
  const tier2Geo = makeRoundedBox(tier2W, L.tier2H, tier2D, 0.018 * S, 2, 2.4, 0.94);
  const plinthTier2 = makeMesh('plinth_waist_molding', tier2Geo, matWood);
  plinthTier2.position.set(0, L.tier2Y, 0);
  animGroup.add(plinthTier2);
  tier2Geo.dispose();

  const tier3W = L.plinthW - 0.036 * S;
  const tier3D = L.plinthD - 0.036 * S;
  const tier3Geo = bakeConvexEdgeHighlight(makeRoundedBox(tier3W, L.tier3H, tier3D, 0.022 * S, 2, 2.4, 0.97));
  const plinthTier3 = markNamedPart(makeMesh('plinth_lotus_deck', tier3Geo, matStone));
  plinthTier3.position.set(0, L.tier3Y, 0);
  animGroup.add(plinthTier3);
  tier3Geo.dispose();

  // Carved lotus petals around Tier 3 stone rim
  const petalPts = [
    [-0.044 * S, -0.024 * S], [0.044 * S, -0.024 * S],
    [0.052 * S, 0.008 * S], [0, 0.040 * S], [-0.052 * S, 0.008 * S]
  ];
  const petalGeo = makeBeveledExtrude(petalPts, 0.018 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 });
  const petalCountX = 5;
  const petalCountZ = 6;
  for (let i = 0; i < petalCountX; i++) {
    const px = (-0.5 + (i + 0.5) / petalCountX) * (tier3W - 0.08 * S);
    for (const sz of [-1, 1]) {
      const pMesh = makeMesh(`plinth_petal_fb_${sz > 0 ? 'f' : 'b'}_${i}`, petalGeo, matStone);
      pMesh.position.set(px, L.tier3Y - 0.004 * S, sz * (tier3D * 0.5 - 0.004 * S));
      pMesh.rotation.y = sz > 0 ? 0 : Math.PI;
      pMesh.rotation.x = sz > 0 ? -0.18 : 0.18;
      animGroup.add(pMesh);
    }
  }
  for (let i = 0; i < petalCountZ; i++) {
    const pz = (-0.5 + (i + 0.5) / petalCountZ) * (tier3D - 0.08 * S);
    for (const sx of [-1, 1]) {
      const pMesh = makeMesh(`plinth_petal_lr_${sx > 0 ? 'l' : 'r'}_${i}`, petalGeo, matStone);
      pMesh.position.set(sx * (tier3W * 0.5 - 0.004 * S), L.tier3Y - 0.004 * S, pz);
      pMesh.rotation.y = sx > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
      pMesh.rotation.z = sx > 0 ? 0.18 : -0.18;
      animGroup.add(pMesh);
    }
  }
  petalGeo.dispose();

  // Front & back civilization motif medallion decals on wood base
  const matPlaqueDecal = makeCanvasDecal('mat_plinth_motif_decal', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'east_asian_wadang', {
      bgColor: '#3A2212', primaryColor: '#D8A648', accentColor: '#2E8B57', transparentBg: false
    });
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.32 });
  const plaqueW = Math.min(0.28 * S, L.plinthW * 0.42);
  const plaqueH = Math.min(0.082 * S, L.tier1H * 0.72);
  mountSurfaceDecal('plinth_front_motif', plinthTier1, matPlaqueDecal, [plaqueW, plaqueH], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });
  mountSurfaceDecal('plinth_rear_motif', plinthTier1, matPlaqueDecal, [plaqueW, plaqueH], {
    face: '-z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // ---- 2. Sculpted Jade Elephant Torso & 4 Pillar Legs ----
  const torsoSpec = createCreatureTorsoSpec(L.bodyLen, L.chestRx, L.chestRy, 0.96, 0.90, 0.042 * S, {
    proportionMode: 'chibi_steed',
    dorsalRidge: 0.015 * S,
    bellyFlat: 0.022 * S
  });
  const torsoGeo = torsoSpec.makeTorsoGeo({ tubularSeg: 18, radialSeg: 16, smoothCapNormals: true });
  const bodyMesh = markNamedPart(makeMesh('elephant_torso', torsoGeo, matJade));
  bodyMesh.position.set(0, L.bodyCenterY, -0.02 * S);
  animGroup.add(bodyMesh);
  torsoGeo.dispose();

  // 4 watertight pillar legs with flared pads & 3 carved toenails each
  const legFullH = L.legH + 0.095 * S;
  const rLegTop = 0.088 * S;
  const rLegMid = 0.072 * S;
  const rFootPad = 0.084 * S;
  const legProfile = [
    [0, 0],
    [rFootPad * 0.94, 0],
    [rFootPad, 0.028 * S],
    [rLegMid * 1.04, 0.075 * S],
    [rLegMid, legFullH * 0.52],
    [rLegTop, legFullH * 0.88],
    [rLegTop * 0.85, legFullH],
    [0, legFullH]
  ];
  const legGeo = makeLatheProfile(legProfile, 14);
  const nailGeo = makeSmoothBlob(0.018 * S, { wSeg: 8, hSeg: 6, amp: 0.04, scaleX: 1.1, scaleY: 0.75, scaleZ: 0.9, seed: 11 });
  const bangleGeo = new THREE.TorusGeometry(rLegMid * 1.08, 0.012 * S, 8, 16);

  const legCoords = [
    ['fl', 1, 1, 0.135 * S, 0.215 * S],
    ['fr', -1, 1, -0.135 * S, 0.215 * S],
    ['rl', 1, -1, 0.130 * S, -0.225 * S],
    ['rr', -1, -1, -0.130 * S, -0.225 * S]
  ];
  for (const [tag, sx, sz, lx, lz] of legCoords) {
    const legMesh = markNamedPart(makeMesh(`elephant_leg_${tag}`, legGeo, matJade));
    legMesh.position.set(lx, L.plinthTopY - 0.008 * S, lz);
    animGroup.add(legMesh);

    // 3 carved jade toenails on front arc of each foot
    for (let ni = -1; ni <= 1; ni++) {
      const ang = ni * 0.48;
      const nail = makeMesh(`elephant_nail_${tag}_${ni + 1}`, nailGeo, matJadeDark);
      nail.position.set(
        lx + Math.sin(ang) * (rFootPad * 0.92),
        L.plinthTopY + 0.014 * S,
        lz + Math.cos(ang) * (rFootPad * 0.92)
      );
      animGroup.add(nail);
    }

    if (L.hasGilded) {
      const bangle = makeMesh(`elephant_bangle_${tag}`, bangleGeo, matGold);
      bangle.rotation.x = Math.PI * 0.5;
      bangle.position.set(lx, L.plinthTopY + 0.068 * S, lz);
      animGroup.add(bangle);
    }
  }
  legGeo.dispose();
  nailGeo.dispose();
  bangleGeo.dispose();

  // ---- 3. Sculpted Elephant Head (Implicit Organic Carved Jade) ----
  const headGeo = makeImplicitBlob([
    { op: 'add', pos: [0, 0, 0], r: [0.185 * S, 0.175 * S, 0.185 * S] },
    { op: 'add', pos: [-0.062 * S, 0.115 * S, 0.018 * S], r: [0.095 * S, 0.095 * S, 0.095 * S] },
    { op: 'add', pos: [0.062 * S, 0.115 * S, 0.018 * S], r: [0.095 * S, 0.095 * S, 0.095 * S] },
    { op: 'add', pos: [0, -0.055 * S, 0.125 * S], r: [0.105 * S, 0.105 * S, 0.115 * S] },
    { op: 'add', pos: [0, 0.02 * S, -0.12 * S], r: [0.155 * S, 0.150 * S, 0.145 * S] }
  ], { resolution: 22, blend: 0.048 * S, noiseAmp: 0.002 * S, creaseAO: 0.24, seed: 42 });
  const headMesh = markNamedPart(makeMesh('elephant_head', headGeo, matJade));
  headMesh.position.set(0, L.headCenterY, L.headCenterZ);
  animGroup.add(headMesh);
  headGeo.dispose();

  // ---- 4. Auspicious Uplifted Curled Trunk (Asymmetric Charm) ----
  const trunkPts = [
    [0, L.headCenterY - 0.055 * S, L.headCenterZ + 0.115 * S],
    [0, L.headCenterY - 0.145 * S, L.headCenterZ + 0.215 * S],
    [0.008 * S, L.headCenterY - 0.175 * S, L.headCenterZ + 0.305 * S],
    [0.018 * S, L.headCenterY - 0.115 * S, L.headCenterZ + 0.385 * S],
    [0.026 * S, L.headCenterY + 0.010 * S, L.headCenterZ + 0.410 * S],
    [0.032 * S, L.headCenterY + 0.120 * S, L.headCenterZ + 0.365 * S],
    [0.034 * S, L.headCenterY + 0.155 * S, L.headCenterZ + 0.295 * S]
  ];
  const trunkRadii = [0.092 * S, 0.074 * S, 0.060 * S, 0.050 * S, 0.042 * S, 0.036 * S, 0.028 * S];
  const trunkGeo = makeTaperedTube(trunkPts, trunkRadii, 24, 12, { capEnds: true });
  const trunkMesh = markNamedPart(makeMesh('elephant_trunk', trunkGeo, matJade));
  animGroup.add(trunkMesh);
  trunkGeo.dispose();

  const trunkTipGeo = makeSmoothBlob(0.032 * S, { wSeg: 10, hSeg: 8, amp: 0.05, scaleX: 1.05, scaleY: 0.85, scaleZ: 1.1, seed: 9 });
  const trunkTip = makeMesh('elephant_trunk_tip', trunkTipGeo, matJadeDark);
  trunkTip.position.set(0.034 * S, L.headCenterY + 0.152 * S, L.headCenterZ + 0.285 * S);
  animGroup.add(trunkTip);
  trunkTipGeo.dispose();

  // Subtle carved trunk wrinkle rings
  const ringGeo = new THREE.TorusGeometry(0.058 * S, 0.007 * S, 6, 14);
  for (const [ri, rp, rx] of [
    [1, [0.004 * S, L.headCenterY - 0.160 * S, L.headCenterZ + 0.260 * S], 0.45],
    [2, [0.014 * S, L.headCenterY - 0.145 * S, L.headCenterZ + 0.350 * S], -0.45]
  ]) {
    const rMesh = makeMesh(`elephant_trunk_ring_${ri}`, ringGeo, matJadeDark);
    rMesh.position.set(rp[0], rp[1], rp[2]);
    rMesh.rotation.x = rx;
    animGroup.add(rMesh);
  }
  ringGeo.dispose();

  // ---- 5. Carved Ivory Tusks & Gilded Tusk Collars ----
  const tuskCuffGeo = new THREE.TorusGeometry(0.034 * S, 0.010 * S, 8, 12);
  for (const sx of [-1, 1]) {
    const side = sx > 0 ? 'l' : 'r';
    const tuskPts = [
      [sx * 0.072 * S, L.headCenterY - 0.095 * S, L.headCenterZ + 0.095 * S],
      [sx * 0.105 * S, L.headCenterY - 0.135 * S, L.headCenterZ + 0.195 * S],
      [sx * 0.125 * S, L.headCenterY - 0.125 * S, L.headCenterZ + 0.290 * S],
      [sx * 0.118 * S, L.headCenterY - 0.055 * S, L.headCenterZ + 0.355 * S]
    ];
    const tuskGeo = makeTaperedTube(tuskPts, [0.034 * S, 0.028 * S, 0.020 * S, 0.006 * S], 14, 10, { capEnds: true });
    const tuskMesh = markNamedPart(makeMesh(`elephant_tusk_${side}`, tuskGeo, matIvory));
    animGroup.add(tuskMesh);
    tuskGeo.dispose();

    const cuff = makeMesh(`elephant_tusk_cuff_${side}`, tuskCuffGeo, matGold);
    cuff.position.set(sx * 0.088 * S, L.headCenterY - 0.115 * S, L.headCenterZ + 0.145 * S);
    cuff.rotation.set(0.35, sx * 0.30, 0);
    animGroup.add(cuff);
  }
  tuskCuffGeo.dispose();

  // ---- 6. Broad Sculpted Fan Ears & Expressive Eyes ----
  const earPts = [
    [0, 0.115 * S], [0.095 * S, 0.135 * S], [0.165 * S, 0.075 * S],
    [0.175 * S, -0.025 * S], [0.135 * S, -0.125 * S], [0.045 * S, -0.150 * S], [0, -0.085 * S]
  ];
  const earInnerPts = [
    [0.022 * S, 0.080 * S], [0.088 * S, 0.096 * S], [0.132 * S, 0.048 * S],
    [0.135 * S, -0.028 * S], [0.102 * S, -0.096 * S], [0.036 * S, -0.110 * S]
  ];
  const earGeoL = makeBeveledExtrude(earPts, 0.032 * S, 0.011 * S, { axis: 'z', cornerRadius: 0.028 * S, bevelSegments: 2 });
  const earInnerGeoL = makeBeveledExtrude(earInnerPts, 0.014 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.020 * S, bevelSegments: 1 });
  const eyeGeo = new THREE.SphereGeometry(0.024 * S, 10, 8);

  for (const sx of [-1, 1]) {
    const side = sx > 0 ? 'l' : 'r';
    const earGeo = sx > 0 ? earGeoL : makeBeveledExtrude(earPts.map(([x, y]) => [-x, y]), 0.032 * S, 0.011 * S, { axis: 'z', cornerRadius: 0.028 * S, bevelSegments: 2 });
    const earMesh = markNamedPart(makeMesh(`elephant_ear_${side}`, earGeo, matJade));
    earMesh.position.set(sx * 0.135 * S, L.headCenterY + 0.028 * S, L.headCenterZ - 0.038 * S);
    earMesh.rotation.set(0.08, sx * -0.44, sx * -0.10);
    animGroup.add(earMesh);
    if (sx < 0) earGeo.dispose();

    const innerGeo = sx > 0 ? earInnerGeoL : makeBeveledExtrude(earInnerPts.map(([x, y]) => [-x, y]), 0.014 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.020 * S, bevelSegments: 1 });
    const innerMesh = makeMesh(`elephant_ear_inner_${side}`, innerGeo, matJadeDark);
    innerMesh.position.set(sx * 0.140 * S, L.headCenterY + 0.026 * S, L.headCenterZ - 0.022 * S);
    innerMesh.rotation.set(0.08, sx * -0.44, sx * -0.10);
    animGroup.add(innerMesh);
    if (sx < 0) innerGeo.dispose();

    // Cabochon eye + brow ridge
    const eyeMesh = makeMesh(`elephant_eye_${side}`, eyeGeo, matEye);
    eyeMesh.position.set(sx * 0.136 * S, L.headCenterY + 0.018 * S, L.headCenterZ + 0.105 * S);
    animGroup.add(eyeMesh);

    const browGeo = makeTaperedTube([
      [sx * 0.105 * S, L.headCenterY + 0.056 * S, L.headCenterZ + 0.128 * S],
      [sx * 0.145 * S, L.headCenterY + 0.054 * S, L.headCenterZ + 0.108 * S],
      [sx * 0.162 * S, L.headCenterY + 0.034 * S, L.headCenterZ + 0.072 * S]
    ], [0.010 * S, 0.013 * S, 0.008 * S], 8, 6, { capEnds: true });
    animGroup.add(makeMesh(`elephant_brow_${side}`, browGeo, matJadeDark));
    browGeo.dispose();
  }
  earGeoL.dispose();
  earInnerGeoL.dispose();
  eyeGeo.dispose();

  // ---- 7. Forehead Lotus Gem (Always Present Focal Affordance) ----
  const bezelGeo = new THREE.TorusGeometry(0.032 * S, 0.009 * S, 8, 14);
  const foreheadBezel = makeMesh('elephant_forehead_bezel', bezelGeo, matGold);
  foreheadBezel.position.set(0, L.headCenterY + 0.068 * S, L.headCenterZ + 0.168 * S);
  foreheadBezel.rotation.x = -0.28;
  animGroup.add(foreheadBezel);
  bezelGeo.dispose();

  const foreheadGem = markNamedPart(makeMesh('elephant_forehead_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.026 * S, 0))), matGem, false));
  foreheadGem.position.set(0, L.headCenterY + 0.070 * S, L.headCenterZ + 0.175 * S);
  foreheadGem.scale.set(1.0, 1.15, 0.72);
  animGroup.add(foreheadGem);

  // ---- 8. Sculpted Rear Tail & Lotus Tuft (Back-3/4 Polish) ----
  const tailPts = [
    [0, L.bodyCenterY + 0.035 * S, -L.bodyLen * 0.45],
    [0.006 * S, L.bodyCenterY - 0.065 * S, -L.bodyLen * 0.54],
    [0.014 * S, L.bodyCenterY - 0.185 * S, -L.bodyLen * 0.56],
    [0.022 * S, L.bodyCenterY - 0.285 * S, -L.bodyLen * 0.52]
  ];
  const tailGeo = makeTaperedTube(tailPts, [0.028 * S, 0.022 * S, 0.017 * S, 0.014 * S], 14, 8, { capEnds: true });
  const tailMesh = markNamedPart(makeMesh('elephant_tail', tailGeo, matJade));
  animGroup.add(tailMesh);
  tailGeo.dispose();

  const tailTuftGeo = makeSmoothBlob(0.034 * S, { wSeg: 10, hSeg: 8, amp: 0.08, scaleX: 0.82, scaleY: 1.45, scaleZ: 0.82, seed: 23 });
  const tailTuft = makeMesh('elephant_tail_tuft', tailTuftGeo, matJadeDark);
  tailTuft.position.set(0.024 * S, L.bodyCenterY - 0.310 * S, -L.bodyLen * 0.51);
  animGroup.add(tailTuft);
  tailTuftGeo.dispose();

  // ---- 9. Ceremonial Gilded Caparison, Diadem & Chest Collar (Structure Knob Tier 2+) ----
  if (L.hasGilded) {
    const saddleGeo = makeConformedSaddlePad(torsoSpec, -0.22 * S, 0.20 * S, {
      segZ: 14, segA: 20, spanAngleDeg: 148, thickness: 0.018 * S, clearance: 0.008 * S
    });
    const saddleMesh = markNamedPart(makeMesh('ceremonial_caparison', saddleGeo, matCloth));
    saddleMesh.position.set(0, L.bodyCenterY, -0.02 * S);
    animGroup.add(saddleMesh);
    saddleGeo.dispose();

    // Stepped gilded trim border along caparison edges (offset proud by 0.008*S to prevent Z-fighting)
    const trimGeoF = makeConformedSaddlePad(torsoSpec, 0.16 * S, 0.215 * S, {
      segZ: 6, segA: 20, spanAngleDeg: 152, thickness: 0.014 * S, clearance: 0.020 * S
    });
    const trimF = makeMesh('caparison_trim_front', trimGeoF, matGold);
    trimF.position.set(0, L.bodyCenterY, -0.02 * S);
    animGroup.add(trimF);
    trimGeoF.dispose();

    const trimGeoB = makeConformedSaddlePad(torsoSpec, -0.235 * S, -0.18 * S, {
      segZ: 6, segA: 20, spanAngleDeg: 152, thickness: 0.014 * S, clearance: 0.020 * S
    });
    const trimB = makeMesh('caparison_trim_rear', trimGeoB, matGold);
    trimB.position.set(0, L.bodyCenterY, -0.02 * S);
    animGroup.add(trimB);
    trimGeoB.dispose();

    // Hanging gilded fringe beads along left/right caparison hem
    const beadGeo = new THREE.SphereGeometry(0.014 * S, 8, 6);
    for (const sx of [-1, 1]) {
      for (let bi = 0; bi < 6; bi++) {
        const bz = (-0.18 + bi * 0.072) * S;
        const p = torsoSpec.evalSurfaceAt(bz, sx * (74 * Math.PI / 180), 0.028 * S);
        const bead = makeMesh(`caparison_tassel_${sx > 0 ? 'l' : 'r'}_${bi}`, beadGeo, matGold);
        bead.position.set(p[0], L.bodyCenterY + p[1] - 0.012 * S, -0.02 * S + p[2]);
        animGroup.add(bead);
      }
    }
    beadGeo.dispose();

    // Gilded forehead crown / Thai chada-inspired diadem
    const crownPts = [
      [-0.085 * S, 0], [0.085 * S, 0], [0.068 * S, 0.055 * S],
      [0.032 * S, 0.095 * S], [0, 0.155 * S], [-0.032 * S, 0.095 * S], [-0.068 * S, 0.055 * S]
    ];
    const crownGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(crownPts, 0.024 * S, 0.007 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }));
    const crownMesh = markNamedPart(makeMesh('ceremonial_crown', crownGeo, matGold));
    crownMesh.position.set(0, L.headCenterY + 0.135 * S, L.headCenterZ + 0.105 * S);
    crownMesh.rotation.x = -0.32;
    animGroup.add(crownMesh);
    crownGeo.dispose();

    // Gilded ceremonial chest collar + asymmetric lucky bell on left flank
    const collarPts = [
      [-0.175 * S, L.bodyCenterY + 0.04 * S, L.bodyLen * 0.25],
      [-0.120 * S, L.bodyCenterY - 0.08 * S, L.bodyLen * 0.36],
      [0, L.bodyCenterY - 0.13 * S, L.bodyLen * 0.40],
      [0.120 * S, L.bodyCenterY - 0.08 * S, L.bodyLen * 0.36],
      [0.175 * S, L.bodyCenterY + 0.04 * S, L.bodyLen * 0.25]
    ];
    const collarGeo = makeTaperedTube(collarPts, 0.018 * S, 16, 8, { profile: 'strap', aspect: 1.6, capEnds: true });
    animGroup.add(makeMesh('ceremonial_chest_collar', collarGeo, matGold));
    collarGeo.dispose();

    // Hero asymmetric auspicious temple bell hanging on left chest collar
    const bellGeo = makeLatheProfile([
      [0, 0], [0.026 * S, 0.004 * S], [0.022 * S, 0.024 * S],
      [0.014 * S, 0.044 * S], [0.008 * S, 0.054 * S], [0, 0.056 * S]
    ], 12);
    const bellMesh = markNamedPart(makeMesh('auspicious_chest_bell', bellGeo, matGold));
    bellMesh.position.set(0.115 * S, L.bodyCenterY - 0.145 * S, L.bodyLen * 0.365);
    bellMesh.rotation.z = 0.14;
    animGroup.add(bellMesh);
    bellGeo.dispose();
  }

  // ---- 10. Royal Lotus Howdah & Corner Lotus Oil Lamps (Structure Knob Tier 3) ----
  if (L.hasHowdah) {
    const howdahBaseY = L.bodyCenterY + L.chestRy - 0.015 * S;
    const howdahGeo = makeLatheProfile([
      [0, 0], [0.135 * S, 0], [0.155 * S, 0.028 * S],
      [0.115 * S, 0.068 * S], [0.148 * S, 0.105 * S],
      [0.132 * S, 0.132 * S], [0, 0.132 * S]
    ], 16);
    const howdahMesh = markNamedPart(makeMesh('royal_lotus_howdah', howdahGeo, matGold));
    howdahMesh.position.set(0, howdahBaseY, -0.02 * S);
    animGroup.add(howdahMesh);
    howdahGeo.dispose();

    // Jade lotus cushion & luminous spirit orb seated inside howdah
    const cushionGeo = makeLatheProfile([
      [0, 0], [0.108 * S, 0], [0.118 * S, 0.025 * S],
      [0.095 * S, 0.055 * S], [0, 0.060 * S]
    ], 14);
    const cushionMesh = makeMesh('howdah_jade_cushion', cushionGeo, matJadeDark);
    cushionMesh.position.set(0, howdahBaseY + 0.124 * S, -0.02 * S);
    animGroup.add(cushionMesh);
    cushionGeo.dispose();

    const relicOrb = markNamedPart(makeMesh('howdah_relic_orb', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.062 * S, 1))), matGem, false));
    relicOrb.position.set(0, howdahBaseY + 0.235 * S, -0.02 * S);
    animGroup.add(relicOrb);

    const orbRingGeo = new THREE.TorusGeometry(0.088 * S, 0.010 * S, 8, 18);
    const orbRing = makeMesh('howdah_halo_ring', orbRingGeo, matGold);
    orbRing.position.set(0, howdahBaseY + 0.235 * S, -0.02 * S);
    animGroup.add(orbRing);
    orbRingGeo.dispose();

    // Twin corner lotus oil lamps clamped strictly inside Tier 3 plinth footprint
    const rLampMax = 0.068 * S;
    const lampX = Math.min(tier3W * 0.5 - rLampMax - 0.025 * S, 0.30 * S);
    const lampZ = Math.min(tier3D * 0.5 - rLampMax - 0.025 * S, 0.39 * S);
    const lampStandGeo = makeLatheProfile([
      [0, 0], [0.058 * S, 0], [0.048 * S, 0.022 * S],
      [0.024 * S, 0.065 * S], [0.064 * S, 0.115 * S],
      [0.052 * S, 0.128 * S], [0, 0.118 * S]
    ], 12);
    const flameGeo = makeSmoothBlob(0.028 * S, { wSeg: 8, hSeg: 8, amp: 0.06, scaleX: 0.85, scaleY: 1.55, scaleZ: 0.85, seed: 31 });

    for (const sx of [-1, 1]) {
      const side = sx > 0 ? 'l' : 'r';
      const lamp = markNamedPart(makeMesh(`plinth_lotus_lamp_${side}`, lampStandGeo, matGold));
      lamp.position.set(sx * lampX, L.plinthTopY - 0.006 * S, lampZ);
      lamp.rotation.y = (rand() - 0.5) * 0.12;
      animGroup.add(lamp);

      const flame = makeMesh(`plinth_lamp_flame_${side}`, flameGeo, matGem, false);
      flame.position.set(sx * lampX, L.plinthTopY + 0.145 * S, lampZ);
      animGroup.add(flame);
    }
    lampStandGeo.dispose();
    flameGeo.dispose();
  }

  // ---- 11. Sockets & Analytical Colliders ----
  addSocket('top_stack', animGroup, [0, L.topSocketY, -0.02 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, L.plinthTopY, L.plinthD * 0.34], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([plinthTier1, plinthTier3], {
    name: 'col_statue_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([bodyMesh, headMesh], {
    name: 'col_elephant_body',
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