// Asset: arena_war_banner | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Stepped octagonal stone arena plinth + forged iron buttresses + turned war pole + crossbar + skinned flowing banner + optional flanking flame braziers.

export const meta = {
  id: 'arena_war_banner',
  name: 'Arena War Banner',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.95,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'landmark_signifier', 'customizable_colorway', 'night_illuminated'],
  sceneTags: ['arena', 'banner', 'war', 'standard', 'dungeon', 'gladiator', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Apex spearhead finial tip for status aura or victory pennant VFX',
    slot_1: 'Front stone plinth ledge for small offerings, helmets, or trophies',
    slot_2: 'Left brazier fire bowl center for flame or ember VFX',
    slot_3: 'Right brazier fire bowl center for flame or ember VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'crimson_legion',
      options: ['crimson_legion', 'cobalt_vanguard', 'obsidian_champion']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bannerHeight: {
      type: 'number',
      group: 'proportion',
      default: 3.0,
      min: 2.4,
      max: 3.8,
      step: 0.2
    },
    bannerStyle: {
      type: 'select',
      group: 'structure',
      default: 'swallowtail',
      options: ['swallowtail', 'pointed_shield', 'twin_pennant']
    },
    hasBraziers: {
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
      label: 'Crimson Legion Standard',
      values: { colorway: 'crimson_legion', accentColor: '', bannerHeight: 3.0, bannerStyle: 'swallowtail', hasBraziers: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Vanguard Shield Banner',
      values: { colorway: 'cobalt_vanguard', accentColor: '', bannerHeight: 2.4, bannerStyle: 'pointed_shield', hasBraziers: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Champion Twin-Pennant',
      values: { colorway: 'obsidian_champion', accentColor: '#FF9E2C', bannerHeight: 3.8, bannerStyle: 'twin_pennant', hasBraziers: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Arena Brazier Standard',
      values: { colorway: 'crimson_legion', accentColor: '#00E5FF', bannerHeight: 3.2, bannerStyle: 'swallowtail', hasBraziers: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Cobalt Twin-Pennant Post',
      values: { colorway: 'cobalt_vanguard', accentColor: '#FF3B6B', bannerHeight: 3.4, bannerStyle: 'twin_pennant', hasBraziers: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'arena_iron_brazier',
    'gladiator_weapon_rack',
    'colosseum_stone_pillar',
    'arena_wooden_barricade'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    mountPivotAtLocal, makeBonePivot,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeSubdividedSheet, makeDiamondBlade, makeSmoothBlob, makeFaceted,
    bakeConvexEdgeHighlight, wrapRibbonOnSurface,
    makeCanvasDecal, mountSurfaceDecal, bindAutoSkinByAxis,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['crimson_legion', 'cobalt_vanguard', 'obsidian_champion'], 'crimson_legion');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bannerHeight = clamp(options.bannerHeight, 2.4, 3.8, 3.0);
  const bannerStyle = pick(options.bannerStyle, ['swallowtail', 'pointed_shield', 'twin_pennant'], 'swallowtail');
  const hasBraziers = options.hasBraziers !== undefined ? Boolean(options.hasBraziers) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, bannerHeight, bannerStyle, hasBraziers, nightMode, scale: scaleVal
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
    crimson_legion: {
      stone: '#7A808A',
      wood: '#7A4E2D',
      cloth: '#B82E3D',
      clothTrim: '#D9A74A',
      iron: '#383F49',
      brass: '#D4A24C',
      ember: '#FF8C24',
      plaqueBg: '#464C56'
    },
    cobalt_vanguard: {
      stone: '#848C96',
      wood: '#6E492B',
      cloth: '#285BB8',
      clothTrim: '#D8DEE6',
      iron: '#3E4754',
      brass: '#C9A86A',
      ember: '#00E5FF',
      plaqueBg: '#3A4556'
    },
    obsidian_champion: {
      stone: '#525864',
      wood: '#4E3422',
      cloth: '#2E2A38',
      clothTrim: '#E2A93B',
      iron: '#2A3038',
      brass: '#E0AE48',
      ember: '#FF3B6B',
      plaqueBg: '#2C303A'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.crimson_legion;
  const emberHex = resolveHex(accentColor, pal.ember);

  const S = scaleVal;
  const totalH = bannerHeight * S;
  const plinthBotH = 0.14 * S;
  const plinthBotR = 0.48 * S;
  const plinthTopW = 0.62 * S;
  const plinthTopH = 0.34 * S;
  const plinthTopD = 0.56 * S;
  const plinthTopY = plinthBotH + plinthTopH;
  const collarH = 0.18 * S;
  const rPoleBase = 0.056 * S;
  const rPoleTop = 0.036 * S;
  const poleTopY = totalH - 0.38 * S;
  const crossbarY = poleTopY - 0.24 * S;
  const crossbarHalfW = (bannerStyle === 'twin_pennant' ? 0.78 : 0.60) * S;
  const crossbarZ = 0.088 * S;
  const rCrossbar = 0.028 * S;
  const bannerW = (bannerStyle === 'pointed_shield' ? 0.88 : 0.96) * S;
  const bannerH = Math.min(totalH * 0.54, (crossbarY - plinthTopY - 0.28 * S));
  const bannerTopY = crossbarY - rCrossbar * 1.4;
  const finialBaseY = poleTopY;
  const finialGemY = poleTopY + 0.12 * S;
  const finialTipY = poleTopY + 0.38 * S;
  const brazierX = plinthBotR + 0.26 * S;
  const brazierH = 0.68 * S;
  const rBrazierBowl = 0.16 * S;

  const L = strictLayout({
    S, totalH, plinthBotH, plinthBotR, plinthTopW, plinthTopH, plinthTopD, plinthTopY,
    collarH, rPoleBase, rPoleTop, poleTopY, crossbarY, crossbarHalfW, crossbarZ, rCrossbar,
    bannerW, bannerH, bannerTopY, finialBaseY, finialGemY, finialTipY,
    brazierX, brazierH, rBrazierBowl
  });

  const matStone = makeMat('mat_arena_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matWood = makeMat('mat_banner_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.74,
    metalness: 0.03,
    microTexture: true,
    microKind: 'wood',
    weathering: 'subtle'
  });
  const matCloth = makeMat('mat_banner_cloth', 'cloth_accent', {
    color: pal.cloth,
    roughness: 0.84,
    metalness: 0.0,
    microTexture: true,
    microKind: 'cloth_fold',
    side: THREE.DoubleSide
  });
  const matClothTrim = makeMat('mat_banner_trim', 'secondary_trim', {
    color: pal.clothTrim,
    roughness: 0.60,
    metalness: 0.14,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matIron = makeMat('mat_arena_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.88,
    weathering: 'subtle'
  });
  const matBrass = makeMat('mat_arena_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matEmber = makeMat('mat_arena_ember', 'emissive_core', {
    color: emberHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: emberHex,
    emissiveIntensity: nightMode ? 1.45 : 0.24,
    dayEmissive: emberHex,
    dayEmissiveIntensity: 0.24,
    nightEmissive: emberHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.crimson_legion;
    const eHex = rHex(applied.accentColor, p.ember);
    if (matByName.mat_arena_stone) matByName.mat_arena_stone.color.set(p.stone);
    if (matByName.mat_banner_wood) matByName.mat_banner_wood.color.set(p.wood);
    if (matByName.mat_banner_cloth) matByName.mat_banner_cloth.color.set(p.cloth);
    if (matByName.mat_banner_trim) matByName.mat_banner_trim.color.set(p.clothTrim);
    if (matByName.mat_arena_iron) matByName.mat_arena_iron.color.set(p.iron);
    if (matByName.mat_arena_brass) matByName.mat_arena_brass.color.set(p.brass);
    if (matByName.mat_arena_ember) {
      matByName.mat_arena_ember.color.set(eHex);
      setDayEmissive(matByName.mat_arena_ember, eHex, 0.24);
      setNightEmissive(matByName.mat_arena_ember, eHex, 1.45);
    }
  });

  // 1. Stepped Octagonal Stone Plinth & Iron Reinforcement
  const plinthBotGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, 0],
    [L.plinthBotR, 0],
    [L.plinthBotR, L.plinthBotH * 0.68],
    [L.plinthBotR * 0.90, L.plinthBotH],
    [0, L.plinthBotH]
  ], 8)));
  const plinthBotMesh = markNamedPart(makeMesh('plinth_step_base', plinthBotGeo, matStone));
  plinthBotMesh.rotation.y = Math.PI / 8;
  animGroup.add(plinthBotMesh);
  plinthBotGeo.dispose();

  const plinthUpperGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.plinthTopW, L.plinthTopH, L.plinthTopD, 0.028 * S, 2, 2.4, 0.88
  ));
  const plinthUpperMesh = markNamedPart(makeMesh('plinth_stone_block', plinthUpperGeo, matStone));
  plinthUpperMesh.position.set(0, L.plinthBotH + L.plinthTopH * 0.5 - 0.012 * S, 0);
  animGroup.add(plinthUpperMesh);
  plinthUpperGeo.dispose();

  const capSlabGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.plinthTopW * 0.96, 0.048 * S, L.plinthTopD * 0.96, 0.014 * S, 2, 2.5
  ));
  const capSlab = makeMesh('plinth_cap_slab', capSlabGeo, matStone);
  capSlab.position.set(0, L.plinthTopY - 0.008 * S, 0);
  animGroup.add(capSlab);
  capSlabGeo.dispose();

  const bracketGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.045 * S, 0], [0.045 * S, 0], [0.036 * S, L.plinthTopH * 0.82],
    [0, L.plinthTopH * 0.94], [-0.036 * S, L.plinthTopH * 0.82]
  ], 0.055 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }));
  const rivetGeo = new THREE.SphereGeometry(0.014 * S, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bkt = makeMesh(`plinth_bracket_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bracketGeo, matIron);
      bkt.position.set(sx * (L.plinthTopW * 0.45), L.plinthBotH - 0.01 * S, sz * (L.plinthTopD * 0.44));
      bkt.rotation.y = Math.atan2(sx, sz);
      animGroup.add(bkt);

      const rv = makeMesh(`plinth_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      rv.position.set(sx * (L.plinthTopW * 0.48), L.plinthBotH + L.plinthTopH * 0.56, sz * (L.plinthTopD * 0.48));
      animGroup.add(rv);
    }
  }
  bracketGeo.dispose();

  // Front & rear recessed arena relief panels (4-view back_34 polish)
  const plaqueFrameGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
    L.plinthTopW * 0.58, L.plinthTopH * 0.56, 0.044 * S, 0.032 * S, 0.022 * S, 0.008 * S, { upAxis: '+z' }
  ));
  const frontPlaque = markNamedPart(makeMesh('plinth_front_plaque', plaqueFrameGeo, matIron));
  frontPlaque.position.set(0, L.plinthBotH + L.plinthTopH * 0.46, L.plinthTopD * 0.46);
  animGroup.add(frontPlaque);

  const rearPlaque = makeMesh('plinth_rear_plaque', plaqueFrameGeo, matIron);
  rearPlaque.position.set(0, L.plinthBotH + L.plinthTopH * 0.46, -L.plinthTopD * 0.46);
  rearPlaque.rotation.y = Math.PI;
  animGroup.add(rearPlaque);
  plaqueFrameGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_arena_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.plaqueBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = pal.brass;
    ctx2d.font = 'bold 42px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ARENA IV', w * 0.5, h * 0.52, w - 44);
  }, { width: 256, height: 128, roughness: 0.42, metalness: 0.28 });

  mountSurfaceDecal('plinth_front_decal', frontPlaque, matPlaqueDecal, [L.plinthTopW * 0.44, L.plinthTopH * 0.36], {
    face: '+z',
    insideRecess: true,
    recessDepth: 0.018 * S,
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 2. Iron Pole Socket Collar, Buttress Struts & Turned War Pole
  const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rPoleBase * 2.15, 0],
    [L.rPoleBase * 1.95, L.collarH * 0.32],
    [L.rPoleBase * 1.48, L.collarH * 0.85],
    [L.rPoleBase * 1.62, L.collarH],
    [0, L.collarH]
  ], 10));
  const collarMesh = markNamedPart(makeMesh('pole_socket_collar', collarGeo, matIron));
  collarMesh.position.set(0, L.plinthTopY - 0.015 * S, 0);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  for (const [bIdx, sx, sz] of [[1, 1, 1], [2, -1, 1], [3, 1, -1], [4, -1, -1]]) {
    makeStrutBetween(
      `pole_buttress_${bIdx}`,
      [sx * L.plinthTopW * 0.34, L.plinthTopY, sz * L.plinthTopD * 0.32],
      [sx * L.rPoleBase * 0.9, L.plinthTopY + L.collarH * 1.75, sz * L.rPoleBase * 0.9],
      [0.018 * S, 0.015 * S],
      matIron,
      { embed: 0.022 * S, radialSeg: 8, parent: animGroup }
    );
  }

  const poleGeo = makeLatheProfile([
    [0, L.plinthTopY - 0.04 * S],
    [L.rPoleBase, L.plinthTopY - 0.04 * S],
    [L.rPoleBase * 0.94, L.plinthTopY + L.totalH * 0.35],
    [L.rPoleTop * 1.12, L.crossbarY],
    [L.rPoleTop, L.poleTopY + 0.03 * S],
    [0, L.poleTopY + 0.03 * S]
  ], 12);
  const poleMesh = markNamedPart(makeMesh('banner_main_pole', poleGeo, matWood));
  animGroup.add(poleMesh);
  poleGeo.dispose();

  // Leather/cloth spiral grip wrap on lower shaft
  const wrapGeo = wrapRibbonOnSurface(
    (y) => {
      const t = (y - L.plinthTopY) / Math.max(0.1, L.poleTopY - L.plinthTopY);
      return L.rPoleBase * (1 - t) + L.rPoleTop * t;
    },
    L.plinthTopY + L.collarH + 0.14 * S,
    L.plinthTopY + L.collarH + 0.56 * S,
    { turns: 5, samples: 40, thickness: 0.012 * S, width: 0.034 * S, embed: 0.004 * S, profile: 'strap' }
  );
  const wrapMesh = makeMesh('pole_grip_wrap', wrapGeo, matClothTrim);
  animGroup.add(wrapMesh);
  wrapGeo.dispose();

  // Forged iron reinforcement bands along pole
  const poleBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.028 * S],
    [L.rPoleBase * 1.16, -0.028 * S],
    [L.rPoleBase * 1.24, 0],
    [L.rPoleBase * 1.16, 0.028 * S],
    [0, 0.028 * S]
  ], 10));
  for (const [idx, frac] of [[1, 0.34], [2, 0.62], [3, 0.86]]) {
    const band = makeMesh(`pole_iron_band_${idx}`, poleBandGeo, matIron);
    band.position.set(0, L.plinthTopY + (L.poleTopY - L.plinthTopY) * frac, 0);
    animGroup.add(band);
  }
  poleBandGeo.dispose();

  // Asymmetric hero accent: slung battle-worn brass war horn on +X side of pole
  const hornHook = makeStrutBetween(
    'pole_horn_hook',
    [L.rPoleBase * 0.7, L.plinthTopY + 0.74 * S, 0.01 * S],
    [L.rPoleBase + 0.08 * S, L.plinthTopY + 0.70 * S, 0.02 * S],
    0.010 * S,
    matIron,
    { embed: 0.015 * S, radialSeg: 6, parent: animGroup }
  );
  const hornGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.014 * S, 0],
    [0.026 * S, 0.11 * S],
    [0.052 * S, 0.21 * S],
    [0.072 * S, 0.26 * S],
    [0.062 * S, 0.26 * S],
    [0, 0.21 * S]
  ], 10));
  const warHorn = markNamedPart(makeMesh('trophy_war_horn', hornGeo, matBrass));
  warHorn.position.set(L.rPoleBase + 0.075 * S, L.plinthTopY + 0.68 * S, 0.025 * S);
  warHorn.rotation.set(0.18 + (rand() - 0.5) * 0.04, 0.25, -2.55);
  animGroup.add(warHorn);
  hornGeo.dispose();

  // 3. Spearhead Apex Finial & Core Energy Gem
  const finialGuardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.12 * S, 0.02 * S], [-0.04 * S, -0.04 * S], [0.04 * S, -0.04 * S],
    [0.12 * S, 0.02 * S], [0.05 * S, 0.05 * S], [-0.05 * S, 0.05 * S]
  ], 0.046 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }));
  const finialGuard = markNamedPart(makeMesh('finial_cross_guard', finialGuardGeo, matBrass));
  finialGuard.position.set(0, L.finialBaseY + 0.03 * S, 0);
  animGroup.add(finialGuard);
  finialGuardGeo.dispose();

  const spearGeo = bakeConvexEdgeHighlight(makeDiamondBlade(
    0.34 * S, 0.064 * S, 0.088 * S, 0.032 * S, 0.28
  ));
  const spearMesh = markNamedPart(makeMesh('finial_spearhead', spearGeo, matIron));
  spearMesh.position.set(0, L.finialBaseY + 0.04 * S, 0);
  animGroup.add(spearMesh);
  spearGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.finialGemY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
  }));
  const finialGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0)));
  const finialGem = makeMesh('finial_core_gem', finialGemGeo, matEmber, false);
  finialGem.scale.set(0.85, 1.25, 0.85);
  corePivot.add(finialGem);
  finialGemGeo.dispose();

  // 4. Forged Crossbar, Yoke Braces, End Finials & Suspension Rings
  const crossbarGeo = makeLatheProfile([
    [0, -L.crossbarHalfW],
    [L.rCrossbar * 0.85, -L.crossbarHalfW],
    [L.rCrossbar, -L.crossbarHalfW * 0.82],
    [L.rCrossbar * 1.12, 0],
    [L.rCrossbar, L.crossbarHalfW * 0.82],
    [L.rCrossbar * 0.85, L.crossbarHalfW],
    [0, L.crossbarHalfW]
  ], 10);
  const crossbarMesh = markNamedPart(makeMesh('banner_crossbar', crossbarGeo, matWood));
  crossbarMesh.rotation.z = -Math.PI * 0.5;
  crossbarMesh.position.set(0, L.crossbarY, L.crossbarZ);
  animGroup.add(crossbarMesh);
  crossbarGeo.dispose();

  const yokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.13 * S, 0.14 * S, 0.016 * S, 1, 2.8));
  const yokeMesh = markNamedPart(makeMesh('crossbar_iron_yoke', yokeGeo, matIron));
  yokeMesh.position.set(0, L.crossbarY, L.crossbarZ * 0.45);
  animGroup.add(yokeMesh);
  yokeGeo.dispose();

  const endCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rCrossbar * 1.45, 0],
    [L.rCrossbar * 1.75, 0.045 * S],
    [L.rCrossbar * 1.15, 0.095 * S],
    [0, 0.16 * S]
  ], 10));
  for (const sx of [-1, 1]) {
    const cap = makeMesh(`crossbar_finial_${sx > 0 ? 'l' : 'r'}`, endCapGeo, matBrass);
    cap.position.set(sx * L.crossbarHalfW, L.crossbarY, L.crossbarZ);
    cap.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    animGroup.add(cap);

    makeStrutBetween(
      `crossbar_brace_${sx > 0 ? 'l' : 'r'}`,
      [0, L.crossbarY - 0.26 * S, 0],
      [sx * L.crossbarHalfW * 0.48, L.crossbarY - 0.01 * S, L.crossbarZ],
      0.014 * S,
      matIron,
      { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
    );
  }
  endCapGeo.dispose();

  const ringGeo = new THREE.TorusGeometry(L.rCrossbar * 1.38, 0.009 * S, 8, 12);
  const ringCount = 5;
  for (let i = 0; i < ringCount; i++) {
    const u = (i / (ringCount - 1)) - 0.5;
    const rx = u * (L.bannerW * 0.88);
    const ring = makeMesh(`banner_ring_${i + 1}`, ringGeo, matBrass);
    ring.position.set(rx, L.crossbarY - 0.008 * S, L.crossbarZ);
    ring.rotation.y = Math.PI * 0.5;
    animGroup.add(ring);
  }
  ringGeo.dispose();

  // 5. Skinned Flowing War Banner Cloth (flag_main_pivot -> flag_1..4_bone)
  const flagPivot = markNamedPart(makeBonePivot('flag_main_pivot', animGroup, [0, L.bannerTopY, L.crossbarZ], {
    role: 'cloth_chain',
    kind: 'skinned_bone',
    order: 'XYZ',
    axes: ['x', 'z'],
    limitsDeg: { x: [-18, 28], z: [-14, 14] }
  }));

  const botWidthRatio = bannerStyle === 'pointed_shield' ? 0.64 : 0.94;
  const flagGeo = makeSubdividedSheet(L.bannerW, L.bannerH, 0.016 * S, {
    segX: 8,
    segY: 12,
    topWidthRatio: 1.0,
    bottomWidthRatio: botWidthRatio,
    curveZ: 0.042 * S,
    slopeZ: 0.025 * S,
    wrapCurvX: 0.32,
    pleatAmp: 0.018 * S,
    pleatCount: 3,
    centered: false
  });
  const flagRig = bindAutoSkinByAxis('flag_main', flagGeo, matCloth, {
    boneCount: 4,
    bonePrefix: 'flag',
    axis: 'y',
    invert: true,
    pinRoot: true,
    parent: flagPivot,
    ignoreGroundAlign: true,
    shadow: true
  });
  flagRig.mesh.receiveShadow = false;
  flagGeo.dispose();

  // Heraldic crest medallion & top border bar riding on banner bones
  const topTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bannerW * 1.01, 0.052 * S, 0.032 * S, 0.008 * S, 1, 2.8));
  const topTrim = makeMesh('banner_top_border', topTrimGeo, matClothTrim);
  topTrim.position.set(0, -0.026 * S, 0);
  flagRig.bones[0].add(topTrim);
  topTrimGeo.dispose();

  const crestOuterGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.17 * S, 0.18 * S], [0.17 * S, 0.18 * S], [0.15 * S, -0.06 * S],
    [0, -0.22 * S], [-0.15 * S, -0.06 * S]
  ], 0.024 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 1 }));
  const crestHostBone = flagRig.bones[1] || flagRig.bones[0];
  const crestShield = markNamedPart(makeMesh('banner_heraldic_crest', crestOuterGeo, matBrass));
  crestShield.position.set(0, -L.bannerH * 0.06, 0.045 * S);
  crestHostBone.add(crestShield);
  crestOuterGeo.dispose();

  const crestSwordGeo = bakeConvexEdgeHighlight(makeDiamondBlade(0.26 * S, 0.026 * S, 0.036 * S, 0.016 * S, 0.25));
  const crestSword = makeMesh('banner_crest_sword', crestSwordGeo, matIron);
  crestSword.position.set(0, -L.bannerH * 0.16, 0.062 * S);
  crestHostBone.add(crestSword);
  crestSwordGeo.dispose();

  // Rear heraldic boss so back_34 view also reads richly
  const rearBossGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.11 * S, 0], [0.095 * S, 0.018 * S], [0, 0.026 * S]
  ], 10));
  const rearBoss = makeMesh('banner_rear_medallion', rearBossGeo, matBrass);
  rearBoss.rotation.x = -Math.PI * 0.5;
  rearBoss.position.set(0, -L.bannerH * 0.06, -0.018 * S);
  crestHostBone.add(rearBoss);
  rearBossGeo.dispose();

  // Style-specific banner bottom silhouette & flanking pennants
  if (bannerStyle === 'swallowtail') {
    const tailTabGeo = makeBeveledExtrude([
      [-0.18 * S, 0.04 * S], [0.18 * S, 0.04 * S], [0.12 * S, -0.22 * S], [-0.12 * S, -0.22 * S]
    ], 0.020 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 });
    for (const sx of [-1, 1]) {
      const tab = makeMesh(`banner_swallowtail_${sx > 0 ? 'l' : 'r'}`, tailTabGeo, matClothTrim);
      tab.position.set(sx * L.bannerW * 0.24, -0.02 * S, 0.02 * S);
      flagRig.tipBone.add(tab);
    }
    tailTabGeo.dispose();

    const tasselGeo = makeLatheProfile([
      [0, -0.20 * S], [0.032 * S, -0.20 * S], [0.020 * S, -0.06 * S], [0.028 * S, 0], [0, 0]
    ], 8);
    for (const sx of [-1, 1]) {
      makeStrutBetween(
        `crossbar_cord_${sx > 0 ? 'l' : 'r'}`,
        [sx * (L.crossbarHalfW - 0.04 * S), L.crossbarY, L.crossbarZ],
        [sx * (L.crossbarHalfW - 0.04 * S), L.crossbarY - 0.34 * S, L.crossbarZ + 0.01 * S],
        0.008 * S,
        matClothTrim,
        { embed: 0.012 * S, radialSeg: 6, parent: animGroup }
      );
      const tassel = makeMesh(`crossbar_tassel_${sx > 0 ? 'l' : 'r'}`, tasselGeo, matBrass);
      tassel.position.set(sx * (L.crossbarHalfW - 0.04 * S), L.crossbarY - 0.33 * S, L.crossbarZ + 0.01 * S);
      animGroup.add(tassel);
    }
    tasselGeo.dispose();
  } else if (bannerStyle === 'pointed_shield') {
    const pointTipGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
      [-L.bannerW * 0.32, 0.03 * S], [L.bannerW * 0.32, 0.03 * S], [0, -0.24 * S]
    ], 0.024 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }));
    const pointTip = makeMesh('banner_shield_tip', pointTipGeo, matClothTrim);
    pointTip.position.set(0, -0.01 * S, 0.015 * S);
    flagRig.tipBone.add(pointTip);
    pointTipGeo.dispose();
  } else if (bannerStyle === 'twin_pennant') {
    const penGeo = makeSubdividedSheet(0.19 * S, L.bannerH * 0.78, 0.014 * S, {
      segX: 4,
      segY: 8,
      topWidthRatio: 1.0,
      bottomWidthRatio: 0.25,
      curveZ: 0.03 * S,
      slopeZ: 0.02 * S,
      pleatAmp: 0.010 * S,
      pleatCount: 2,
      centered: false
    });
    for (const sx of [-1, 1]) {
      const sideTag = sx > 0 ? 'l' : 'r';
      const penPivot = makeBonePivot(`flag_pennant_${sideTag}_pivot`, animGroup, [sx * (L.crossbarHalfW - 0.14 * S), L.bannerTopY, L.crossbarZ], {
        role: 'cloth_chain',
        kind: 'skinned_bone',
        order: 'XYZ',
        axes: ['x', 'z'],
        limitsDeg: { x: [-22, 32], z: [-18, 18] }
      });
      const penRig = bindAutoSkinByAxis(`flag_pennant_${sideTag}`, penGeo, matClothTrim, {
        boneCount: 3,
        bonePrefix: `pennant_${sideTag}`,
        axis: 'y',
        invert: true,
        pinRoot: true,
        parent: penPivot,
        ignoreGroundAlign: true,
        shadow: true
      });
      penRig.mesh.receiveShadow = false;
    }
    penGeo.dispose();
  }

  // 6. Optional Flanking Arena Flame Braziers (Structure Knob)
  if (hasBraziers) {
    const brazierFootGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [L.rBrazierBowl * 1.08, 0],
      [L.rBrazierBowl * 0.92, 0.08 * S],
      [L.rBrazierBowl * 0.42, 0.16 * S],
      [L.rBrazierBowl * 0.34, L.brazierH * 0.72],
      [L.rBrazierBowl * 0.65, L.brazierH * 0.78],
      [0, L.brazierH * 0.78]
    ], 8));
    const brazierBowlGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, L.brazierH * 0.74],
      [L.rBrazierBowl * 0.56, L.brazierH * 0.74],
      [L.rBrazierBowl * 1.12, L.brazierH * 0.94],
      [L.rBrazierBowl * 1.18, L.brazierH],
      [L.rBrazierBowl * 0.92, L.brazierH],
      [L.rBrazierBowl * 0.66, L.brazierH * 0.85],
      [0, L.brazierH * 0.84]
    ], 10));
    const emberMoundGeo = makeSmoothBlob(L.rBrazierBowl * 0.62, {
      wSeg: 10, hSeg: 8, amp: 0.14, freq: 3.4, scaleX: 1.0, scaleY: 0.65, scaleZ: 1.0, seed: 19
    });
    const flameTipGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.055 * S, 0)));

    for (const sx of [-1, 1]) {
      const sideTag = sx > 0 ? 'l' : 'r';
      const bx = sx * L.brazierX;

      const stand = markNamedPart(makeMesh(`brazier_stand_${sideTag}`, brazierFootGeo, matIron));
      stand.position.set(bx, 0, 0);
      animGroup.add(stand);

      const bowl = makeMesh(`brazier_bowl_${sideTag}`, brazierBowlGeo, matBrass);
      bowl.position.set(bx, 0, 0);
      animGroup.add(bowl);

      const embers = makeMesh(`brazier_embers_${sideTag}`, emberMoundGeo, matEmber, false);
      embers.position.set(bx, L.brazierH * 0.92, 0);
      animGroup.add(embers);

      const flame = makeMesh(`brazier_flame_${sideTag}`, flameTipGeo, matEmber, false);
      flame.position.set(bx, L.brazierH + 0.05 * S, 0);
      flame.scale.set(0.75, 1.45, 0.75);
      flame.rotation.y = sx * 0.6;
      animGroup.add(flame);

      // Forged iron bridge chain/strut anchoring brazier to stone plinth
      makeStrutBetween(
        `brazier_bridge_${sideTag}`,
        [sx * (L.plinthTopW * 0.44), L.plinthBotH + L.plinthTopH * 0.55, 0],
        [bx - sx * (L.rBrazierBowl * 0.35), L.brazierH * 0.48, 0],
        0.015 * S,
        matIron,
        { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
      );
    }
    brazierFootGeo.dispose();
    brazierBowlGeo.dispose();
    emberMoundGeo.dispose();
    flameTipGeo.dispose();
  }
  rivetGeo.dispose();

  // 7. Sockets & Colliders
  addSocket('top_stack', animGroup, [0, L.finialTipY, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_trail']
  });
  addSocket('slot_1', animGroup, [0, L.plinthTopY, L.plinthTopD * 0.42], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  if (hasBraziers) {
    addSocket('slot_2', animGroup, [L.brazierX, L.brazierH + 0.04 * S, 0], [0, 0, 0], {
      accepts: ['vfx_status']
    });
    addSocket('slot_3', animGroup, [-L.brazierX, L.brazierH + 0.04 * S, 0], [0, 0, 0], {
      accepts: ['vfx_status']
    });
  }

  addAutoCollider([plinthBotMesh, plinthUpperMesh], {
    name: 'col_banner_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([poleMesh, crossbarMesh, spearMesh], {
    name: 'col_banner_pole',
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
    alignMode: 'bottom-only',
    rigMetrics: {}
  });
}