// Asset: figurehead_carved_dragon | Pack: pirate_cove | OpenPoly3D V1.0 Recipe
// Sculpted maritime carved dragon ship-prow figurehead on a harbor timber-and-stone plinth
// Hybrid vinyl_chibi proportions, 5-tier PBR roughness ladder, day/night beacon & 4-view polish

export const meta = {
  id: 'figurehead_carved_dragon',
  name: 'Carved Dragon Figurehead',
  pack: 'pirate_cove',
  archetype: 'nature_structure',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.25,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'ship_prow_ornament', 'night_beacon', 'customizable_colorway'],
  sceneTags: ['pirate', 'figurehead', 'dragon', 'carved', 'ship', 'prow', 'maritime', 'wood', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Forward bowsprit tip anchor for rigging pennants or ocean spray VFX',
    roof_mount: 'Upper dragon crown anchor for perched seabird, pennant, or status VFX',
    mouth_fx: 'Carved dragon maw emitter anchor for flame, mist, or arcane breath VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'gilded_galleon',
      options: ['gilded_galleon', 'nordic_oak', 'cursed_abyssal']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    neckReach: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.8,
      max: 1.25,
      step: 0.05
    },
    hasWingsAndLantern: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasCrownCrest: {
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
      label: 'Gilded Galleon Dragon',
      values: { colorway: 'gilded_galleon', accentColor: '', neckReach: 1.0, hasWingsAndLantern: true, hasCrownCrest: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Nordic Prow',
      values: { colorway: 'nordic_oak', accentColor: '', neckReach: 0.8, hasWingsAndLantern: false, hasCrownCrest: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Sovereign Flagship',
      values: { colorway: 'gilded_galleon', accentColor: '#FF9E2C', neckReach: 1.25, hasWingsAndLantern: true, hasCrownCrest: true, nightMode: false, scale: 1.3 }
    },
    night_or_state: {
      label: 'Cursed Abyssal Beacon',
      values: { colorway: 'cursed_abyssal', accentColor: '#00E5FF', neckReach: 1.05, hasWingsAndLantern: true, hasCrownCrest: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Crowned Wingless Drakkar',
      values: { colorway: 'nordic_oak', accentColor: '#FF3B6B', neckReach: 1.15, hasWingsAndLantern: false, hasCrownCrest: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'pirate_ship_helm_wheel',
    'harbor_iron_anchor',
    'galleon_deck_cannon',
    'wooden_rum_barrel_cluster'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferWorldTerrainRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeCreatureHeadLoft, evalCreatureHeadPoint,
    makeStrutBetween, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['gilded_galleon', 'nordic_oak', 'cursed_abyssal'], 'gilded_galleon');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const neckReach = clamp(options.neckReach, 0.8, 1.25, 1.0);
  const hasWingsAndLantern = options.hasWingsAndLantern !== undefined ? Boolean(options.hasWingsAndLantern) : true;
  const hasCrownCrest = options.hasCrownCrest !== undefined ? Boolean(options.hasCrownCrest) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, neckReach, hasWingsAndLantern, hasCrownCrest, nightMode, scale: S
  });

  const roleProfile = inferWorldTerrainRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    gilded_galleon: {
      wood: '#9A6338',
      darkWood: '#5D391F',
      scale: '#B6463B',
      brass: '#D8A84E',
      iron: '#39404A',
      ivory: '#EDE1C8',
      stone: '#737B86',
      rope: '#C4A26B',
      glow: '#FF9E2C'
    },
    nordic_oak: {
      wood: '#886544',
      darkWood: '#4B3624',
      scale: '#3E6557',
      brass: '#C99C4A',
      iron: '#343B44',
      ivory: '#E8DFCC',
      stone: '#6D7680',
      rope: '#B89B6E',
      glow: '#FF6B35'
    },
    cursed_abyssal: {
      wood: '#4B585B',
      darkWood: '#2A3338',
      scale: '#2B6E73',
      brass: '#A59867',
      iron: '#262C34',
      ivory: '#D6DFDB',
      stone: '#525C64',
      rope: '#7B7462',
      glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.gilded_galleon;
  const glowHex = resolveHex(accentColor, pal.glow);

  const reach = neckReach * S;
  const L = strictLayout({
    S,
    reach,
    plinthW: 1.18 * S,
    plinthH: 0.20 * S,
    plinthD: 1.56 * S,
    tierH: 0.10 * S,
    prowBaseY: 0.28 * S,
    prowTopY: 1.48 * S,
    prowThick: 0.34 * S,
    chestY: 1.38 * S,
    chestZ: 0.24 * S,
    headY: 1.94 * S + 0.14 * (neckReach - 1.0) * S,
    headZ: 0.62 * S + 0.38 * reach,
    headLen: 0.66 * S,
    craniumW: 0.40 * S,
    craniumH: 0.36 * S,
    snoutW: 0.25 * S,
    snoutH: 0.22 * S,
    rNeckBase: 0.22 * S,
    rNeckMid: 0.175 * S,
    rNeckTip: 0.145 * S,
    rEye: 0.044 * S,
    rRivet: 0.015 * S,
    rLantern: 0.115 * S,
    lanternY: 1.24 * S,
    lanternZ: 0.66 * S + 0.34 * reach,
    smoothness: roleProfile.smoothness || 2.4
  });

  const matWood = makeMat('mat_dragon_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.03, microKind: 'wood', weathering: 'subtle'
  });
  const matDarkWood = makeMat('mat_prow_timber', 'wood_natural', {
    color: pal.darkWood, roughness: 0.80, metalness: 0.02, microKind: 'wood', weathering: 'subtle'
  });
  const matScale = makeMat('mat_dragon_scale', 'secondary_trim', {
    color: pal.scale, roughness: 0.56, metalness: 0.06, microKind: 'scales'
  });
  const matBrass = makeMat('mat_dragon_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_prow_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matIvory = makeMat('mat_dragon_ivory', 'secondary_trim', {
    color: pal.ivory, roughness: 0.44, metalness: 0.04, microKind: 'horn_bone'
  });
  const matStone = makeMat('mat_harbor_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02
  });
  const matRope = makeMat('mat_mooring_rope', 'cloth_accent', {
    color: pal.rope, roughness: 0.84, metalness: 0.02, microKind: 'woven_basket'
  });
  const matEmber = makeMat('mat_dragon_ember', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.14,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#D8F2FF', roughness: 0.10, metalness: 0.10,
    transparent: true, opacity: 0.42, depthWrite: false
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.gilded_galleon;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_dragon_wood) matByName.mat_dragon_wood.color.set(p.wood);
    if (matByName.mat_prow_timber) matByName.mat_prow_timber.color.set(p.darkWood);
    if (matByName.mat_dragon_scale) matByName.mat_dragon_scale.color.set(p.scale);
    if (matByName.mat_dragon_brass) matByName.mat_dragon_brass.color.set(p.brass);
    if (matByName.mat_prow_iron) matByName.mat_prow_iron.color.set(p.iron);
    if (matByName.mat_dragon_ivory) matByName.mat_dragon_ivory.color.set(p.ivory);
    if (matByName.mat_harbor_stone) matByName.mat_harbor_stone.color.set(p.stone);
    if (matByName.mat_mooring_rope) matByName.mat_mooring_rope.color.set(p.rope);
    if (matByName.mat_dragon_ember) {
      matByName.mat_dragon_ember.color.set(g);
      setDayEmissive(matByName.mat_dragon_ember, g, 0.24);
      setNightEmissive(matByName.mat_dragon_ember, g, 1.55);
    }
  });

  // 1. Stepped Harbor Stone & Timber Plinth
  const plinthBase = markNamedPart(makeMesh(
    'harbor_stone_plinth',
    makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.055 * S, 2, L.smoothness, 0.93),
    matStone
  ));
  plinthBase.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthBase);

  const plinthTier = markNamedPart(makeMesh(
    'timber_plinth_deck',
    makeRoundedBox(L.plinthW - 0.14 * S, L.tierH, L.plinthD - 0.14 * S, 0.03 * S, 2, 2.45, 0.96),
    matDarkWood
  ));
  plinthTier.position.set(0, L.plinthH + L.tierH * 0.5 - 0.012 * S, 0);
  animGroup.add(plinthTier);

  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  const bollardGeo = makeLatheProfile([
    [0, 0], [0.068 * S, 0], [0.062 * S, 0.03 * S], [0.045 * S, 0.04 * S],
    [0.042 * S, 0.14 * S], [0.058 * S, 0.16 * S], [0.052 * S, 0.19 * S], [0, 0.195 * S]
  ], 10);
  const bollard = makeMesh('harbor_cleat_bollard', bollardGeo, matIron);
  bollard.position.set(-L.plinthW * 0.34, L.plinthH + L.tierH - 0.02 * S, L.plinthD * 0.30);
  animGroup.add(bollard);
  bollardGeo.dispose();

  const ropePts = [];
  for (let i = 0; i <= 20; i++) {
    const a = (i / 20) * Math.PI * 4.2;
    const rad = (0.095 + 0.032 * (i / 20)) * S;
    ropePts.push([
      L.plinthW * 0.30 + Math.cos(a) * rad,
      L.plinthH + L.tierH + 0.014 * S + (i / 20) * 0.036 * S,
      L.plinthD * 0.24 + Math.sin(a) * rad
    ]);
  }
  const ropeCoil = markNamedPart(makeMesh(
    'plinth_mooring_rope',
    makeTaperedTube(ropePts, 0.022 * S, 24, 7, { capEnds: true }),
    matRope
  ));
  animGroup.add(ropeCoil);

  // 2. Curved Ship Prow Stempost, Hull Cheek Planks & Rear Shipwright Brace
  const stemPts = [
    [-0.56 * S, 0.0],
    [0.24 * S, 0.0],
    [0.44 * S, 0.34 * S],
    [0.54 * S, 0.72 * S],
    [0.46 * S, 1.12 * S],
    [0.14 * S, 1.24 * S],
    [-0.36 * S, 1.16 * S],
    [-0.56 * S, 0.62 * S]
  ];
  const stemGeo = makeBeveledExtrude(stemPts, L.prowThick, 0.028 * S, {
    axis: 'x', cornerRadius: 0.04 * S, bevelSegments: 2
  });
  const prowStem = markNamedPart(makeMesh('ship_prow_stempost', stemGeo, matDarkWood));
  prowStem.position.set(0, L.prowBaseY, 0);
  animGroup.add(prowStem);
  stemGeo.dispose();

  const cheekPts = [
    [-0.48 * S, 0.06 * S],
    [0.22 * S, 0.08 * S],
    [0.36 * S, 0.44 * S],
    [0.34 * S, 0.96 * S],
    [-0.30 * S, 1.04 * S],
    [-0.48 * S, 0.56 * S]
  ];
  const cheekGeo = makeBeveledExtrude(cheekPts, 0.085 * S, 0.018 * S, {
    axis: 'x', cornerRadius: 0.03 * S, bevelSegments: 2
  });
  for (const sgn of [-1, 1]) {
    const cheek = makeMesh(`prow_hull_plank_${sgn > 0 ? 'l' : 'r'}`, cheekGeo, matWood);
    cheek.position.set(sgn * (L.prowThick * 0.5 + 0.024 * S), L.prowBaseY + 0.02 * S, -0.02 * S);
    cheek.rotation.z = -sgn * 0.04;
    animGroup.add(cheek);
  }
  cheekGeo.dispose();

  const keelPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.34 * S, 0.065 * S, 0.016 * S, 2, 2.5));
  const keelShield = markNamedPart(makeMesh('prow_heraldry_shield', keelPlateGeo, matBrass));
  keelShield.position.set(0, L.prowBaseY + 0.56 * S, 0.51 * S);
  keelShield.rotation.x = -0.24;
  animGroup.add(keelShield);
  keelPlateGeo.dispose();

  const matCompassDecal = makeCanvasDecal('mat_prow_maritime_crest', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'maritime_compass', {
      bgColor: pal.darkWood,
      primaryColor: pal.brass,
      accentColor: pal.scale
    });
  }, { width: 512, height: 512, roughness: 0.36, metalness: 0.24, clipCircle: true });
  mountSurfaceDecal('prow_compass_medallion', keelShield, matCompassDecal, [0.19 * S, 0.19 * S], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.prowThick + 0.22 * S, 0.075 * S, 0.12 * S, 0.014 * S, 1, 2.8));
  for (const [si, sy, sz] of [[1, 0.34 * S, 0.16 * S], [2, 0.78 * S, 0.22 * S]]) {
    const strap = makeMesh(`prow_iron_strap_${si}`, strapGeo, matIron);
    strap.position.set(0, L.prowBaseY + sy, sz);
    animGroup.add(strap);
    for (const sx of [-1, 1]) {
      const rv = makeMesh(`prow_strap_rivet_${si}_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
      rv.position.set(sx * (L.prowThick * 0.5 + 0.11 * S), L.prowBaseY + sy, sz + 0.018 * S);
      animGroup.add(rv);
    }
  }
  strapGeo.dispose();

  // Back-3/4 Shipwright Stern Mounting Brace & Diagonal Knees
  const rearBracePlate = markNamedPart(makeMesh(
    'prow_rear_mount_plate',
    bakeConvexEdgeHighlight(makeRoundedBox(L.prowThick + 0.14 * S, 0.88 * S, 0.075 * S, 0.018 * S, 2, 2.6)),
    matIron
  ));
  rearBracePlate.position.set(0, L.prowBaseY + 0.56 * S, -0.54 * S);
  animGroup.add(rearBracePlate);

  for (const sx of [-1, 1]) {
    makeStrutBetween(
      `prow_rear_knee_${sx > 0 ? 'l' : 'r'}`,
      [sx * 0.22 * S, L.prowBaseY + 0.02 * S, -0.64 * S],
      [sx * 0.14 * S, L.prowBaseY + 0.82 * S, -0.46 * S],
      [0.048 * S, 0.042 * S],
      matDarkWood,
      { parent: animGroup, embed: 0.03 * S }
    );
    for (const [bi, by] of [[1, 0.28 * S], [2, 0.82 * S]]) {
      const bolt = makeMesh(`prow_rear_bolt_${sx > 0 ? 'l' : 'r'}_${bi}`, rivetGeo, matBrass);
      bolt.position.set(sx * 0.14 * S, L.prowBaseY + by, -0.582 * S);
      animGroup.add(bolt);
    }
  }

  // 3. Sculpted S-Curved Carved Dragon Chest & Neck
  const neckPts = [
    [0, L.prowTopY - 0.34 * S, 0.08 * S],
    [0, L.chestY - 0.02 * S, L.chestZ + 0.14 * reach],
    [0, L.chestY + 0.28 * S, L.chestZ + 0.36 * reach],
    [0, L.headY - 0.18 * S, L.headZ - 0.24 * S],
    [0, L.headY - 0.02 * S, L.headZ - 0.06 * S]
  ];
  const neckGeo = makeTaperedTube(
    neckPts,
    [L.rNeckBase * 1.18, L.rNeckBase, L.rNeckMid, L.rNeckTip * 1.06, L.rNeckTip],
    22,
    14,
    { aspect: 1.18, normalHint: [0, 1, 0], capEnds: true }
  );
  const dragonNeck = markNamedPart(makeMesh('dragon_carved_neck', neckGeo, matWood));
  animGroup.add(dragonNeck);
  neckGeo.dispose();

  // Carved Chest Breastplate & Overlapping Ventral Scale Scutes
  const scuteGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.095 * S, 0.11 * S, 0.024 * S, 2, 2.35, 0.86));
  const scuteSamples = [
    [L.chestY - 0.18 * S, L.chestZ + 0.25 * reach, 0.42, 1.12],
    [L.chestY - 0.02 * S, L.chestZ + 0.35 * reach, 0.28, 1.04],
    [L.chestY + 0.15 * S, L.chestZ + 0.43 * reach, 0.14, 0.94],
    [L.chestY + 0.32 * S, L.chestZ + 0.46 * reach, -0.08, 0.84],
    [L.headY - 0.20 * S, L.headZ - 0.16 * S, -0.34, 0.74]
  ];
  for (let i = 0; i < scuteSamples.length; i++) {
    const [sy, sz, rx, sc] = scuteSamples[i];
    const scute = makeMesh(`dragon_chest_scute_${i + 1}`, scuteGeo, matScale);
    scute.position.set(0, sy, sz);
    scute.rotation.x = rx;
    scute.scale.set(sc, sc, sc);
    animGroup.add(scute);
  }
  scuteGeo.dispose();

  // Gilded Collar Ring around Dragon Neck Base
  const collarPts = [];
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    collarPts.push([
      Math.cos(a) * (L.rNeckBase * 1.12),
      L.chestY + 0.04 * S + Math.sin(a) * (L.rNeckBase * 0.44),
      L.chestZ + 0.16 * reach + Math.sin(a) * (L.rNeckBase * 1.18)
    ]);
  }
  const collarMesh = markNamedPart(makeMesh(
    'dragon_gilded_collar',
    makeTaperedTube(collarPts, 0.036 * S, 24, 8, { closed: true, profile: 'strap', aspect: 1.35 }),
    matBrass
  ));
  animGroup.add(collarMesh);

  // Dorsal Carved Spine Fins along the Neck
  const spineGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0], [0.11 * S, 0.02 * S], [-0.04 * S, 0.16 * S], [-0.11 * S, 0.03 * S]],
    0.046 * S, 0.010 * S, { axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 1 }
  ));
  const spinePositions = [
    [L.prowTopY - 0.14 * S, -0.02 * S, -0.35, 1.05],
    [L.chestY + 0.12 * S, L.chestZ + 0.04 * reach, -0.18, 1.12],
    [L.chestY + 0.34 * S, L.chestZ + 0.16 * reach, -0.05, 1.04],
    [L.headY - 0.24 * S, L.headZ - 0.34 * S, 0.14, 0.94],
    [L.headY - 0.04 * S, L.headZ - 0.22 * S, 0.32, 0.86]
  ];
  for (let i = 0; i < spinePositions.length; i++) {
    const [py, pz, rx, sc] = spinePositions[i];
    const sp = makeMesh(`dragon_dorsal_spine_${i + 1}`, spineGeo, i % 2 === 0 ? matScale : matBrass);
    sp.position.set(0, py, pz);
    sp.rotation.x = rx + (rand() - 0.5) * 0.04;
    sp.scale.set(sc, sc, sc);
    animGroup.add(sp);
  }
  spineGeo.dispose();

  // 4. Sculpted Carved Dragon Head, Open Roaring Maw, Fangs, Eyes & Swept Horns
  const headGroup = new THREE.Group();
  headGroup.name = 'dragon_head_assembly';
  headGroup.position.set(0, L.headY, L.headZ);
  headGroup.rotation.x = 0.08;
  animGroup.add(headGroup);

  const headSpec = {
    headProfile: 'draconic',
    headLen: L.headLen,
    craniumW: L.craniumW,
    craniumH: L.craniumH,
    snoutW: L.snoutW,
    snoutH: L.snoutH,
    snoutDrop: 0.035 * S,
    browRidge: 0.058 * S,
    orbitIndent: 0.028 * S,
    cheekboneFlare: 0.055 * S,
    tubularSeg: 18,
    radialSeg: 14
  };
  const headGeo = makeCreatureHeadLoft(headSpec);
  const dragonHead = markNamedPart(makeMesh('dragon_carved_head', headGeo, matWood));
  headGroup.add(dragonHead);
  headGeo.dispose();

  // Sculpted Snout Crest & Nostril Ridges
  const snoutCrestGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0.14 * S, 0], [0.54 * S, 0.01 * S], [0.48 * S, 0.095 * S], [0.22 * S, 0.11 * S]],
    0.052 * S, 0.012 * S, { axis: 'x', cornerRadius: 0.014 * S, bevelSegments: 1 }
  ));
  const snoutCrest = makeMesh('dragon_snout_bridge', snoutCrestGeo, matBrass);
  snoutCrest.position.set(0, L.snoutH * 0.34, 0.02 * S);
  headGroup.add(snoutCrest);
  snoutCrestGeo.dispose();

  // Open Carved Lower Jaw, Carved Fangs, Curling Tongue & Glowing Maw Core
  const jawGeo = makeRoundedBox(L.snoutW * 0.88, 0.088 * S, L.headLen * 0.62, 0.024 * S, 2, 2.35, 0.82);
  const lowerJaw = markNamedPart(makeMesh('dragon_lower_jaw', jawGeo, matDarkWood));
  lowerJaw.position.set(0, -L.craniumH * 0.36, L.headLen * 0.36);
  lowerJaw.rotation.x = 0.34;
  headGroup.add(lowerJaw);
  jawGeo.dispose();

  const chinBeardGeo = makeTaperedTube([
    [0, -L.craniumH * 0.42, L.headLen * 0.24],
    [0, -L.craniumH * 0.62, L.headLen * 0.18],
    [0, -L.craniumH * 0.72, L.headLen * 0.04]
  ], [0.055 * S, 0.036 * S, 0.012 * S], 10, 7, { capEnds: true });
  const chinBeard = makeMesh('dragon_chin_scroll', chinBeardGeo, matScale);
  headGroup.add(chinBeard);
  chinBeardGeo.dispose();

  const fangGeo = makeLatheProfile([
    [0, 0], [0.022 * S, 0], [0.016 * S, 0.045 * S], [0.006 * S, 0.088 * S], [0, 0.098 * S]
  ], 7);
  for (const sgn of [-1, 1]) {
    const upperFang = makeMesh(`dragon_upper_fang_${sgn > 0 ? 'l' : 'r'}`, fangGeo, matIvory);
    upperFang.position.set(sgn * L.snoutW * 0.34, -L.snoutH * 0.26, L.headLen * 0.64);
    upperFang.rotation.x = Math.PI + 0.12;
    headGroup.add(upperFang);

    const lowerFang = makeMesh(`dragon_lower_fang_${sgn > 0 ? 'l' : 'r'}`, fangGeo, matIvory);
    lowerFang.position.set(sgn * L.snoutW * 0.26, -L.craniumH * 0.34, L.headLen * 0.56);
    lowerFang.rotation.x = 0.24;
    lowerFang.scale.set(0.78, 0.78, 0.78);
    headGroup.add(lowerFang);
  }
  fangGeo.dispose();

  const tongueMesh = makeMesh(
    'dragon_carved_tongue',
    makeTaperedTube([
      [0, -L.craniumH * 0.22, L.headLen * 0.24],
      [0, -L.craniumH * 0.25, L.headLen * 0.44],
      [0, -L.craniumH * 0.19, L.headLen * 0.58]
    ], [0.042 * S, 0.034 * S, 0.014 * S], 10, 7, { aspect: 0.55, normalHint: [0, 1, 0], capEnds: true }),
    matScale
  );
  headGroup.add(tongueMesh);

  const mawCore = makeMesh(
    'dragon_maw_ember',
    bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.056 * S, 0))),
    matEmber,
    false
  );
  mawCore.position.set(0, -L.craniumH * 0.12, L.headLen * 0.32);
  headGroup.add(mawCore);

  // Inlaid Glowing Dragon Eyes, Brass Sockets & Fierce Brow Ridges
  const eyeSocketGeo = new THREE.TorusGeometry(L.rEye * 1.08, 0.014 * S, 7, 12);
  const eyeGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.IcosahedronGeometry(L.rEye, 0)));
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const eyePt = evalCreatureHeadPoint(headSpec, 0.44, sgn * 62, 0.004 * S);
    const socket = makeMesh(`dragon_eye_socket_${tag}`, eyeSocketGeo, matBrass);
    socket.position.set(eyePt[0], eyePt[1], eyePt[2]);
    socket.rotation.y = sgn * Math.PI * 0.38;
    headGroup.add(socket);

    const eyeGem = makeMesh(`dragon_eye_gem_${tag}`, eyeGemGeo, matEmber, false);
    eyeGem.position.set(eyePt[0] + sgn * 0.008 * S, eyePt[1], eyePt[2] + 0.006 * S);
    eyeGem.scale.set(0.85, 0.85, 1.12);
    headGroup.add(eyeGem);

    const browPts = [
      [sgn * L.snoutW * 0.44, L.snoutH * 0.34, L.headLen * 0.50],
      [sgn * L.craniumW * 0.48, L.craniumH * 0.42, L.headLen * 0.26],
      [sgn * L.craniumW * 0.54, L.craniumH * 0.48, -0.02 * S]
    ];
    const brow = makeMesh(
      `dragon_brow_crest_${tag}`,
      makeTaperedTube(browPts, [0.022 * S, 0.036 * S, 0.024 * S], 10, 7, { capEnds: true }),
      matBrass
    );
    headGroup.add(brow);
  }
  eyeSocketGeo.dispose();
  eyeGemGeo.dispose();

  // Primary Swept-Back Carved Dragon Horns
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const hornBase = evalCreatureHeadPoint(headSpec, 0.22, sgn * 36, -0.018 * S);
    const hornPts = [
      hornBase,
      [hornBase[0] + sgn * 0.14 * S, hornBase[1] + 0.16 * S, hornBase[2] - 0.18 * S],
      [hornBase[0] + sgn * 0.24 * S, hornBase[1] + 0.28 * S, hornBase[2] - 0.44 * S],
      [hornBase[0] + sgn * 0.20 * S, hornBase[1] + 0.42 * S, hornBase[2] - 0.62 * S]
    ];
    const hornMesh = markNamedPart(makeMesh(
      `dragon_horn_${tag}`,
      makeTaperedTube(hornPts, [0.056 * S, 0.044 * S, 0.028 * S, 0.011 * S], 14, 8, { capEnds: true }),
      matIvory
    ));
    headGroup.add(hornMesh);

    const hornBand = makeMesh(
      `dragon_horn_ring_${tag}`,
      new THREE.TorusGeometry(0.048 * S, 0.012 * S, 7, 12),
      matBrass
    );
    hornBand.position.set(hornBase[0] + sgn * 0.05 * S, hornBase[1] + 0.06 * S, hornBase[2] - 0.06 * S);
    hornBand.rotation.set(0.75, sgn * 0.45, 0);
    headGroup.add(hornBand);
  }

  // 5. Optional Ornate Crown Crest, Cheek Frills & Carved Sea-Dragon Whiskers
  if (hasCrownCrest) {
    const crownPts = [
      [-0.08 * S, 0],
      [0.14 * S, 0.02 * S],
      [0.06 * S, 0.22 * S],
      [-0.08 * S, 0.28 * S],
      [-0.24 * S, 0.18 * S],
      [-0.22 * S, 0.02 * S]
    ];
    const crownMesh = markNamedPart(makeMesh(
      'dragon_gilded_crown_crest',
      bakeConvexEdgeHighlight(makeBeveledExtrude(crownPts, 0.056 * S, 0.014 * S, { axis: 'x', cornerRadius: 0.014 * S, bevelSegments: 1 })),
      matBrass
    ));
    crownMesh.position.set(0, L.craniumH * 0.44, 0.04 * S);
    headGroup.add(crownMesh);

    const frillGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[0, 0], [0.16 * S, 0.06 * S], [0.12 * S, -0.04 * S], [0.20 * S, -0.10 * S], [0.02 * S, -0.14 * S]],
      0.032 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.01 * S, bevelSegments: 1 }
    ));
    for (const sgn of [-1, 1]) {
      const tag = sgn > 0 ? 'l' : 'r';
      const frill = makeMesh(`dragon_cheek_frill_${tag}`, frillGeo, matScale);
      frill.position.set(sgn * (L.craniumW * 0.42), -0.02 * S, 0.06 * S);
      frill.rotation.set(0.12, sgn * 0.58, sgn * 0.18);
      if (sgn < 0) frill.rotation.y = Math.PI - 0.58;
      headGroup.add(frill);

      const whiskerPts = [
        [sgn * L.snoutW * 0.42, -0.03 * S, L.headLen * 0.62],
        [sgn * (L.snoutW * 0.42 + 0.14 * S), -0.09 * S, L.headLen * 0.54],
        [sgn * (L.snoutW * 0.42 + 0.22 * S), 0.02 * S, L.headLen * 0.34],
        [sgn * (L.snoutW * 0.42 + 0.16 * S), 0.11 * S, L.headLen * 0.18]
      ];
      const whisker = makeMesh(
        `dragon_whisker_${tag}`,
        makeTaperedTube(whiskerPts, [0.022 * S, 0.017 * S, 0.013 * S, 0.007 * S], 12, 6, { capEnds: true }),
        matBrass
      );
      headGroup.add(whisker);
    }
    frillGeo.dispose();
  }

  // 6. Optional Carved Swept Wings & Asymmetric Harbor Bowsprit Lantern
  if (hasWingsAndLantern) {
    const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[0, 0], [-0.52 * S, 0.14 * S], [-0.74 * S, 0.04 * S], [-0.46 * S, -0.14 * S], [0, -0.08 * S]],
      0.044 * S, 0.011 * S, { axis: 'x', cornerRadius: 0.016 * S, bevelSegments: 1 }
    ));
    for (const sgn of [-1, 1]) {
      const tag = sgn > 0 ? 'l' : 'r';
      const wingRoot = [sgn * (L.prowThick * 0.42 + 0.04 * S), L.prowTopY - 0.16 * S, 0.12 * S];
      const sparPts = [
        wingRoot,
        [wingRoot[0] + sgn * 0.24 * S, wingRoot[1] + 0.16 * S, wingRoot[2] - 0.18 * S],
        [wingRoot[0] + sgn * 0.38 * S, wingRoot[1] + 0.26 * S, wingRoot[2] - 0.58 * S],
        [wingRoot[0] + sgn * 0.32 * S, wingRoot[1] + 0.12 * S, wingRoot[2] - 0.92 * S]
      ];
      const wingSpar = markNamedPart(makeMesh(
        `dragon_wing_spar_${tag}`,
        makeTaperedTube(sparPts, [0.052 * S, 0.044 * S, 0.032 * S, 0.014 * S], 14, 8, { capEnds: true }),
        matWood
      ));
      animGroup.add(wingSpar);

      const shoulderClamp = makeMesh(
        `dragon_wing_bracket_${tag}`,
        bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, 0.16 * S, 0.18 * S, 0.018 * S, 1, 2.6)),
        matBrass
      );
      shoulderClamp.position.set(wingRoot[0], wingRoot[1], wingRoot[2]);
      animGroup.add(shoulderClamp);

      for (let f = 0; f < 3; f++) {
        const feather = makeMesh(`dragon_wing_blade_${tag}_${f + 1}`, bladeGeo, f === 1 ? matScale : matWood);
        feather.position.set(
          wingRoot[0] + sgn * (0.14 + f * 0.08) * S,
          wingRoot[1] + (0.04 - f * 0.08) * S,
          wingRoot[2] - (0.06 + f * 0.12) * S
        );
        feather.rotation.set(0.16 - f * 0.14, -sgn * (0.34 - f * 0.06), sgn * (0.18 - f * 0.08));
        feather.scale.set(1.0, 1.0 - f * 0.12, 1.0 - f * 0.10);
        animGroup.add(feather);
      }
    }
    bladeGeo.dispose();

    // Asymmetric Starboard/Bowsprit Wrought-Iron Lantern Crane & Hanging Harbor Lantern
    const craneX = -0.18 * S;
    const craneTopY = L.lanternY + 0.30 * S;
    const craneArmPts = [
      [craneX * 0.4, L.prowBaseY + 0.88 * S, 0.34 * S],
      [craneX, L.prowBaseY + 0.98 * S, L.lanternZ - 0.18 * S],
      [craneX, craneTopY, L.lanternZ]
    ];
    const craneArm = markNamedPart(makeMesh(
      'prow_lantern_crane',
      makeTaperedTube(craneArmPts, [0.026 * S, 0.022 * S, 0.018 * S], 12, 7, { capEnds: true }),
      matIron
    ));
    animGroup.add(craneArm);

    makeStrutBetween(
      'prow_lantern_brace',
      [craneX * 0.45, L.prowBaseY + 0.56 * S, 0.44 * S],
      [craneX, craneTopY - 0.14 * S, L.lanternZ - 0.14 * S],
      0.016 * S,
      matIron,
      { parent: animGroup, embed: 0.02 * S }
    );

    // Twin Iron Hanging Chain Links Bridging Crane Tip to Lantern Cap
    makeStrutBetween(
      'lantern_chain_link',
      [craneX, craneTopY, L.lanternZ],
      [craneX, L.lanternY + 0.15 * S, L.lanternZ],
      0.012 * S,
      matIron,
      { parent: animGroup, embed: 0.015 * S }
    );

    const lanternCapGeo = makeLatheProfile([
      [0, 0], [L.rLantern * 1.18, 0], [L.rLantern * 0.92, 0.055 * S],
      [0.036 * S, 0.11 * S], [0.024 * S, 0.14 * S], [0, 0.15 * S]
    ], 8);
    const lanternCap = markNamedPart(makeMesh('harbor_lantern_cap', lanternCapGeo, matBrass));
    lanternCap.position.set(craneX, L.lanternY + 0.05 * S, L.lanternZ);
    animGroup.add(lanternCap);
    lanternCapGeo.dispose();

    const lanternBaseGeo = makeLatheProfile([
      [0, -0.07 * S], [0.025 * S, -0.05 * S], [L.rLantern * 0.92, 0],
      [L.rLantern * 1.08, 0.03 * S], [0, 0.03 * S]
    ], 8);
    const lanternBase = makeMesh('harbor_lantern_base', lanternBaseGeo, matBrass);
    lanternBase.position.set(craneX, L.lanternY - 0.12 * S, L.lanternZ);
    animGroup.add(lanternBase);
    lanternBaseGeo.dispose();

    const lanternGlass = makeMesh(
      'harbor_lantern_glass',
      makeRoundedBox(L.rLantern * 1.55, 0.18 * S, L.rLantern * 1.55, 0.024 * S, 1, 2.6),
      matGlass,
      false
    );
    lanternGlass.position.set(craneX, L.lanternY - 0.03 * S, L.lanternZ);
    animGroup.add(lanternGlass);

    const lanternFlame = makeMesh(
      'harbor_lantern_core',
      bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.052 * S, 0))),
      matEmber,
      false
    );
    lanternFlame.position.set(craneX, L.lanternY - 0.03 * S, L.lanternZ);
    animGroup.add(lanternFlame);

    for (let c = 0; c < 4; c++) {
      const ca = (c / 4) * Math.PI * 2 + Math.PI * 0.25;
      const cx = craneX + Math.cos(ca) * L.rLantern * 0.94;
      const cz = L.lanternZ + Math.sin(ca) * L.rLantern * 0.94;
      makeStrutBetween(
        `lantern_cage_bar_${c + 1}`,
        [cx, L.lanternY - 0.11 * S, cz],
        [cx, L.lanternY + 0.06 * S, cz],
        0.009 * S,
        matIron,
        { parent: animGroup, embed: 0.012 * S }
      );
    }
  }

  rivetGeo.dispose();

  // 7. Standard Sockets & Analytical Colliders
  addSocket('front_entry', animGroup, [0, L.prowBaseY + 0.56 * S, 0.62 * S + 0.18 * reach], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('roof_mount', animGroup, [0, L.headY + L.craniumH * 0.68, L.headZ - 0.04 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('mouth_fx', animGroup, [0, L.headY - L.craniumH * 0.14, L.headZ + L.headLen * 0.68], [0, 0, 0], {
    accepts: ['vfx_breath', 'vfx_status']
  });

  addAutoCollider([plinthBase, plinthTier, prowStem, rearBracePlate], {
    name: 'col_figurehead_prow_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'architecture'
  });
  addAutoCollider([dragonNeck, headGroup], {
    name: 'col_figurehead_dragon_bust',
    type: 'box',
    parentNode: animGroup,
    layer: 'architecture'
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