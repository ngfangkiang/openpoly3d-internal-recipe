// Asset: secret_shop_lantern | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Cantilevered secret-shop lantern post with swaying glass luminaire, arcane crystal flame, and hanging curio shingle.

export const meta = {
  id: 'secret_shop_lantern',
  name: 'Secret Shop Lantern',
  pack: 'lighting_lamps',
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
  affordances: ['placeable_floor', 'light_source', 'shop_signifier', 'customizable_colorway'],
  sceneTags: ['lantern', 'lamp', 'secret_shop', 'fantasy', 'signage', 'lighting', 'prop', 'arcane'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the lantern glass chamber for custom flame or arcane status VFX',
    top_stack: 'Front ledge of the stone plinth for placing small potions, chalk notes, or offerings',
    slot_1: 'Bottom suspension loop under the lantern bowl for hanging charms or talismans'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'alchemist_brass',
      options: ['alchemist_brass', 'shadow_wrought', 'gilded_curio']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    postHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.65,
      min: 2.40,
      max: 3.20,
      step: 0.10
    },
    hasSecretSign: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasRunicCage: {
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
      min: 0.85,
      max: 1.20,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Alchemist Brass Lantern',
      values: { colorway: 'alchemist_brass', accentColor: '', postHeight: 2.65, hasSecretSign: true, hasRunicCage: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Minimal Alley Post',
      values: { colorway: 'shadow_wrought', accentColor: '', postHeight: 2.40, hasSecretSign: false, hasRunicCage: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Curio Beacon',
      values: { colorway: 'gilded_curio', accentColor: '', postHeight: 3.20, hasSecretSign: true, hasRunicCage: true, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Midnight Arcane Beacon',
      values: { colorway: 'shadow_wrought', accentColor: '#00E5FF', postHeight: 2.75, hasSecretSign: true, hasRunicCage: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Caged Rose Curio Lamp',
      values: { colorway: 'gilded_curio', accentColor: '#FF3B6B', postHeight: 2.90, hasSecretSign: false, hasRunicCage: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'curio_potion_shelf',
    'wrought_iron_wall_sconce',
    'secret_shop_counter',
    'mystic_hanging_signboard'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['alchemist_brass', 'shadow_wrought', 'gilded_curio'], 'alchemist_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const postHeight = clamp(options.postHeight, 2.40, 3.20, 2.65);
  const hasSecretSign = options.hasSecretSign !== undefined ? Boolean(options.hasSecretSign) : true;
  const hasRunicCage = options.hasRunicCage !== undefined ? Boolean(options.hasRunicCage) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.85, 1.20, 1.0);

  setAppliedOptions({
    colorway, accentColor, postHeight, hasSecretSign, hasRunicCage, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: 'interactive_prop',
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    alchemist_brass: { stone: '#6E7580', wood: '#7C4E2C', iron: '#353C46', brass: '#D4A24C', glass: '#FFE3B0', flame: '#FF9E2C', cloth: '#9E3245' },
    shadow_wrought:  { stone: '#58606B', wood: '#4D3B32', iron: '#2A3038', brass: '#9AA6B5', glass: '#B5EEFF', flame: '#00E5FF', cloth: '#3B4D7A' },
    gilded_curio:    { stone: '#7C7870', wood: '#8E5834', iron: '#3F3733', brass: '#E8B84E', glass: '#FFD8E2', flame: '#FF3B6B', cloth: '#3B7A57' }
  };
  const pal = PALETTES[colorway] || PALETTES.alchemist_brass;
  const flameHex = resolveHex(accentColor, pal.flame);

  const S = scaleVal;
  const H = postHeight * S;
  const zPost = -0.06 * S;
  const rPlinth = 0.29 * S;
  const plinthH = 0.28 * S;
  const rPostBot = 0.088 * S;
  const rPostTop = 0.062 * S;
  const armY = H - 0.24 * S;
  const armLen = 0.56 * S;
  const lanternHookZ = zPost + armLen - 0.06 * S;
  const lanternHookY = armY - 0.048 * S;
  const chainDrop = 0.14 * S;
  const rLantern = 0.165 * S;
  const lanternGlassH = 0.28 * S;
  const lanternRoofH = 0.14 * S;
  const lanternCupH = 0.095 * S;
  const signArmY = H - 0.62 * S;
  const signArmLen = 0.54 * S;
  const signCenterX = 0.33 * S;
  const signW = 0.38 * S;
  const signH = 0.24 * S;
  const signD = 0.036 * S;

  const L = strictLayout({
    S, H, zPost, rPlinth, plinthH, rPostBot, rPostTop,
    armY, armLen, lanternHookZ, lanternHookY, chainDrop,
    rLantern, lanternGlassH, lanternRoofH, lanternCupH,
    signArmY, signArmLen, signCenterX, signW, signH, signD,
    hasSecretSign: hasSecretSign ? 1 : 0,
    hasRunicCage: hasRunicCage ? 1 : 0
  });

  const smooth = clamp(roleProfile.smoothness, 2.2, 2.55, 2.35);
  const matStone = makeMat('mat_lantern_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: 'subtle'
  });
  const matWood = makeMat('mat_lantern_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.03, weathering: 'subtle'
  });
  const matIron = makeMat('mat_lantern_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, weathering: 'subtle'
  });
  const matBrass = makeMat('mat_lantern_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matCloth = makeMat('mat_lantern_cloth', 'cloth_accent', {
    color: pal.cloth, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
  });
  const matFlame = makeMat('mat_lantern_flame', 'emissive_core', {
    color: flameHex, roughness: 0.12, metalness: 0.15,
    emissive: flameHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
    dayEmissive: flameHex, dayEmissiveIntensity: 0.24,
    nightEmissive: flameHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.alchemist_brass;
    const fHex = rHex(applied.accentColor, p.flame);
    if (matByName.mat_lantern_stone) matByName.mat_lantern_stone.color.set(p.stone);
    if (matByName.mat_lantern_wood) matByName.mat_lantern_wood.color.set(p.wood);
    if (matByName.mat_lantern_iron) matByName.mat_lantern_iron.color.set(p.iron);
    if (matByName.mat_lantern_brass) matByName.mat_lantern_brass.color.set(p.brass);
    if (matByName.mat_lantern_cloth) matByName.mat_lantern_cloth.color.set(p.cloth);
    if (matByName.mat_lantern_glass) matByName.mat_lantern_glass.color.set(p.glass);
    if (matByName.mat_lantern_flame) {
      matByName.mat_lantern_flame.color.set(fHex);
      setDayEmissive(matByName.mat_lantern_flame, fHex, 0.24);
      setNightEmissive(matByName.mat_lantern_flame, fHex, 1.55);
    }
  });

  // 1. Stepped Stone Plinth & Iron Anchor Collar
  const plinthGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, 0],
    [L.rPlinth, 0],
    [L.rPlinth, 0.045 * S],
    [L.rPlinth * 0.88, 0.08 * S],
    [L.rPlinth * 0.82, 0.17 * S],
    [L.rPlinth * 0.68, 0.20 * S],
    [L.rPlinth * 0.62, L.plinthH],
    [0, L.plinthH]
  ], 8)));
  const plinthMesh = markNamedPart(makeMesh('plinth_base', plinthGeo, matStone));
  plinthMesh.position.set(0, 0, L.zPost);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rPostBot * 1.62, 0],
    [L.rPostBot * 1.52, 0.055 * S],
    [L.rPostBot * 1.24, 0.14 * S],
    [L.rPostBot * 1.18, 0.21 * S],
    [0, 0.21 * S]
  ], 8));
  const collarMesh = markNamedPart(makeMesh('base_iron_collar', collarGeo, matIron));
  collarMesh.position.set(0, L.plinthH - 0.018 * S, L.zPost);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.075 * S, 0.082 * S, 0.012 * S, 1, smooth));
  const rivetGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
    const cx = Math.sin(ang) * (L.rPlinth * 0.60);
    const cz = L.zPost + Math.cos(ang) * (L.rPlinth * 0.60);
    const clampMesh = makeMesh(`plinth_clamp_${i + 1}`, clampGeo, matIron);
    clampMesh.position.set(cx, L.plinthH - 0.012 * S, cz);
    clampMesh.rotation.y = ang;
    animGroup.add(clampMesh);

    const stud = makeMesh(`plinth_stud_${i + 1}`, rivetGeo, matBrass);
    stud.position.set(Math.sin(ang) * (L.rPlinth * 0.64), L.plinthH + 0.024 * S, L.zPost + Math.cos(ang) * (L.rPlinth * 0.64));
    animGroup.add(stud);
  }
  clampGeo.dispose();

  // 2. Tapered Timber Lamp Post, Iron Bands, Rune Medallion & Crescent Finial
  const postBotY = L.plinthH + 0.14 * S;
  const postTopY = L.H - 0.18 * S;
  const postLen = postTopY - postBotY;
  const postGeo = makeLatheProfile([
    [0, 0],
    [L.rPostBot, 0],
    [L.rPostBot * 0.96, postLen * 0.25],
    [L.rPostBot * 0.84, postLen * 0.58],
    [L.rPostTop * 1.12, postLen * 0.86],
    [L.rPostTop, postLen],
    [0, postLen]
  ], 8);
  const postMesh = markNamedPart(makeMesh('post_shaft', postGeo, matWood));
  postMesh.position.set(0, postBotY, L.zPost);
  animGroup.add(postMesh);
  postGeo.dispose();

  const bandFracs = [0.22, 0.56, 0.88];
  for (const [idx, frac] of bandFracs.entries()) {
    const by = postBotY + postLen * frac;
    const rAtY = L.rPostBot + (L.rPostTop - L.rPostBot) * frac;
    const bGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -0.028 * S],
      [rAtY + 0.014 * S, -0.028 * S],
      [rAtY + 0.018 * S, 0],
      [rAtY + 0.014 * S, 0.028 * S],
      [0, 0.028 * S]
    ], 8));
    const band = makeMesh(`post_band_${idx + 1}`, bGeo, matIron);
    band.position.set(0, by, L.zPost);
    animGroup.add(band);
    bGeo.dispose();

    for (let r = 0; r < 4; r++) {
      const ra = r * Math.PI * 0.5;
      const rv = makeMesh(`post_band_rivet_${idx + 1}_${r + 1}`, rivetGeo, matBrass);
      rv.position.set(Math.sin(ra) * (rAtY + 0.019 * S), by, L.zPost + Math.cos(ra) * (rAtY + 0.019 * S));
      animGroup.add(rv);
    }
  }

  // Front Post Rune Medallion & Rear Key Hook (Front + Back 3/4 Polish)
  const medY = postBotY + postLen * 0.42;
  const rAtMed = L.rPostBot + (L.rPostTop - L.rPostBot) * 0.42;
  const medGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.048 * S, 0.068 * S], [0.048 * S, 0.068 * S], [0.062 * S, 0], [0, -0.088 * S], [-0.062 * S, 0]],
    0.024 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 2 }
  ));
  const medMesh = markNamedPart(makeMesh('post_rune_medallion', medGeo, matBrass));
  medMesh.position.set(0, medY, L.zPost + rAtMed + 0.006 * S);
  animGroup.add(medMesh);
  medGeo.dispose();

  const medGem = makeMesh('post_rune_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0))), matFlame, false);
  medGem.position.set(0, medY + 0.004 * S, L.zPost + rAtMed + 0.024 * S);
  animGroup.add(medGem);

  const rearHookGeo = makeTaperedTube([
    [0, medY + 0.02 * S, L.zPost - rAtMed + 0.01 * S],
    [0, medY + 0.01 * S, L.zPost - rAtMed - 0.055 * S],
    [0, medY - 0.04 * S, L.zPost - rAtMed - 0.065 * S],
    [0, medY - 0.015 * S, L.zPost - rAtMed - 0.095 * S]
  ], [0.012 * S, 0.011 * S, 0.010 * S, 0.008 * S], 10, 6);
  const rearHook = makeMesh('post_rear_key_hook', rearHookGeo, matIron);
  animGroup.add(rearHook);
  rearHookGeo.dispose();

  const keyBowGeo = new THREE.TorusGeometry(0.022 * S, 0.006 * S, 6, 12);
  const keyBow = makeMesh('rear_charm_key_bow', keyBowGeo, matBrass);
  keyBow.position.set(0, medY - 0.058 * S, L.zPost - rAtMed - 0.072 * S);
  keyBow.rotation.y = 0.25;
  animGroup.add(keyBow);
  keyBowGeo.dispose();

  const keyBladeGeo = makeRoundedBox(0.014 * S, 0.068 * S, 0.008 * S, 0.003 * S, 1, 2.3);
  const keyBlade = makeMesh('rear_charm_key_blade', keyBladeGeo, matBrass);
  keyBlade.position.set(0, medY - 0.105 * S, L.zPost - rAtMed - 0.072 * S);
  keyBlade.rotation.y = 0.25;
  animGroup.add(keyBlade);
  keyBladeGeo.dispose();

  // Top Spire Finial + Secret Shop Crescent Moon Crest
  const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rPostTop * 1.38, 0],
    [L.rPostTop * 1.48, 0.032 * S],
    [L.rPostTop * 0.92, 0.075 * S],
    [L.rPostTop * 1.05, 0.115 * S],
    [L.rPostTop * 0.36, 0.18 * S],
    [0, 0.20 * S]
  ], 10));
  const finialMesh = markNamedPart(makeMesh('post_finial', finialGeo, matBrass));
  finialMesh.position.set(0, postTopY - 0.018 * S, L.zPost);
  animGroup.add(finialMesh);
  finialGeo.dispose();

  const crescentPts = [
    [-0.012 * S, -0.055 * S],
    [0.038 * S, -0.042 * S],
    [0.062 * S, 0.008 * S],
    [0.034 * S, 0.058 * S],
    [-0.018 * S, 0.068 * S],
    [0.018 * S, 0.035 * S],
    [0.024 * S, 0.002 * S],
    [0.012 * S, -0.032 * S]
  ];
  const crescentGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    crescentPts, 0.018 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1 }
  ));
  const crescentMesh = markNamedPart(makeMesh('post_crescent_crest', crescentGeo, matBrass));
  crescentMesh.position.set(0, postTopY + 0.215 * S, L.zPost);
  animGroup.add(crescentMesh);
  crescentGeo.dispose();

  // 3. Main Cantilevered Wrought-Iron Arm & Scroll Brace (+Z)
  const armBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, 0.062 * S, L.armLen, 0.012 * S, 2, smooth));
  const armBeam = markNamedPart(makeMesh('main_arm_beam', armBeamGeo, matIron));
  armBeam.position.set(0, L.armY, L.zPost + L.armLen * 0.5 - 0.035 * S);
  animGroup.add(armBeam);
  armBeamGeo.dispose();

  const armTipGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.034 * S, 0],
    [0.042 * S, 0.026 * S],
    [0.022 * S, 0.065 * S],
    [0, 0.082 * S]
  ], 10));
  const armTip = makeMesh('main_arm_finial', armTipGeo, matBrass);
  armTip.rotation.x = Math.PI * 0.5;
  armTip.position.set(0, L.armY, L.zPost + L.armLen - 0.042 * S);
  animGroup.add(armTip);
  armTipGeo.dispose();

  const scrollBraceGeo = makeTaperedTube([
    [0, L.armY - 0.44 * S, L.zPost + 0.02 * S],
    [0, L.armY - 0.34 * S, L.zPost + 0.16 * S],
    [0, L.armY - 0.14 * S, L.zPost + 0.22 * S],
    [0, L.armY - 0.015 * S, L.zPost + L.armLen * 0.72]
  ], [0.018 * S, 0.016 * S, 0.015 * S, 0.016 * S], 14, 8, { profile: 'rect', aspect: 1.3 });
  const scrollBrace = markNamedPart(makeMesh('main_arm_scroll_brace', scrollBraceGeo, matIron));
  animGroup.add(scrollBrace);
  scrollBraceGeo.dispose();

  const upperStrut = makeStrutBetween(
    'main_arm_upper_strut',
    [0, postTopY - 0.04 * S, L.zPost + 0.02 * S],
    [0, L.armY + 0.015 * S, L.zPost + L.armLen * 0.62],
    [0.014 * S, 0.012 * S],
    matIron,
    { embed: 0.022 * S, radialSeg: 8, parent: animGroup }
  );
  markNamedPart(upperStrut);

  const hookRingGeo = new THREE.TorusGeometry(0.026 * S, 0.008 * S, 8, 14);
  const hookRing = makeMesh('main_arm_hook_ring', hookRingGeo, matBrass);
  hookRing.rotation.y = Math.PI * 0.5;
  hookRing.position.set(0, L.lanternHookY, L.lanternHookZ);
  animGroup.add(hookRing);

  // 4. Articulated Hanging Secret Shop Lantern (Zeroed Rest Pose)
  const lanternPivot = markNamedPart(mountPivotAtLocal('lantern_swing_pivot', animGroup, [0, L.lanternHookY, L.lanternHookZ], {
    role: 'lantern_pendulum',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x', 'z'],
    limitsDeg: { x: [-18, 18], z: [-18, 18] },
    idleMotion: { swayAmpDeg: 3.5, swayHz: 0.45 }
  }));
  const lanternOffset = makeOffsetGroup(lanternPivot, 'lantern_swing_offset', { rot: [0.02, 0, -0.015] });

  const linkGeo = new THREE.TorusGeometry(0.022 * S, 0.0065 * S, 6, 12);
  for (let c = 0; c < 3; c++) {
    const link = makeMesh(`lantern_chain_${c + 1}`, linkGeo, matIron);
    link.position.set(0, -(0.028 + c * 0.032) * S, 0);
    link.rotation.y = (c % 2 === 0) ? 0 : Math.PI * 0.5;
    lanternOffset.add(link);
  }
  linkGeo.dispose();

  const crownTopY = -L.chainDrop;
  const bailRing = makeMesh('lantern_bail_ring', hookRingGeo, matBrass);
  bailRing.position.set(0, crownTopY + 0.018 * S, 0);
  lanternOffset.add(bailRing);
  hookRingGeo.dispose();

  const roofBotY = crownTopY - L.lanternRoofH;
  const roofGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rLantern * 1.24, 0],
    [L.rLantern * 1.18, 0.022 * S],
    [L.rLantern * 0.86, 0.058 * S],
    [L.rLantern * 0.44, 0.095 * S],
    [L.rLantern * 0.34, 0.125 * S],
    [L.rLantern * 0.24, L.lanternRoofH],
    [0, L.lanternRoofH]
  ], 6));
  const roofMesh = markNamedPart(makeMesh('lantern_crown_cap', roofGeo, matIron));
  roofMesh.position.set(0, roofBotY, 0);
  lanternOffset.add(roofMesh);
  roofGeo.dispose();

  const roofRimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rLantern * 1.06, 0],
    [L.rLantern * 1.08, 0.024 * S],
    [0, 0.024 * S]
  ], 6));
  const roofRim = makeMesh('lantern_roof_brass_rim', roofRimGeo, matBrass);
  roofRim.position.set(0, roofBotY - 0.016 * S, 0);
  lanternOffset.add(roofRim);
  roofRimGeo.dispose();

  const glassBotY = roofBotY - L.lanternGlassH;
  const glassGeo = makeLatheProfile([
    [0, 0],
    [L.rLantern * 0.74, 0],
    [L.rLantern * 0.96, L.lanternGlassH * 0.56],
    [L.rLantern * 0.88, L.lanternGlassH],
    [0, L.lanternGlassH]
  ], 6);
  const glassMesh = markNamedPart(makeMesh('lantern_glass_housing', glassGeo, matGlass, false));
  glassMesh.position.set(0, glassBotY, 0);
  lanternOffset.add(glassMesh);
  glassGeo.dispose();

  // Inner Candle Cup + Standard Energy Core Node (`core_pivot`)
  const candleCupGeo = makeLatheProfile([
    [0, 0],
    [0.058 * S, 0],
    [0.066 * S, 0.028 * S],
    [0.042 * S, 0.042 * S],
    [0, 0.042 * S]
  ], 8);
  const candleCup = makeMesh('lantern_inner_cup', candleCupGeo, matBrass);
  candleCup.position.set(0, glassBotY + 0.008 * S, 0);
  lanternOffset.add(candleCup);
  candleCupGeo.dispose();

  const coreCenterY = glassBotY + L.lanternGlassH * 0.48;
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', lanternOffset, [0, coreCenterY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.012, bobHz: 0.9 }
  }));

  const flameGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.058 * S, 0)));
  flameGeo.scale(0.82, 1.55, 0.82);
  const flameMesh = markNamedPart(makeMesh('lantern_arcane_flame', flameGeo, matFlame, false));
  corePivot.add(flameMesh);
  flameGeo.dispose();

  const astrolabeGeo = new THREE.TorusGeometry(0.082 * S, 0.0065 * S, 6, 18);
  const astrolabe = makeMesh('lantern_core_astrolabe', astrolabeGeo, matBrass);
  astrolabe.rotation.set(0.48, 0.32, 0.25);
  corePivot.add(astrolabe);
  astrolabeGeo.dispose();

  // Heavy Stepped Lantern Base Bowl
  const cupBotY = glassBotY - L.lanternCupH;
  const baseCupGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rLantern * 0.28, 0],
    [L.rLantern * 0.62, L.lanternCupH * 0.45],
    [L.rLantern * 0.94, L.lanternCupH * 0.82],
    [L.rLantern * 0.96, L.lanternCupH + 0.012 * S],
    [0, L.lanternCupH + 0.012 * S]
  ], 6));
  const baseCup = markNamedPart(makeMesh('lantern_base_cup', baseCupGeo, matIron));
  baseCup.position.set(0, cupBotY, 0);
  lanternOffset.add(baseCup);
  baseCupGeo.dispose();

  // Optional Runic Protective Cage & Hanging Plumb Tassel (`hasRunicCage` structure knob)
  if (hasRunicCage) {
    for (let k = 0; k < 6; k++) {
      const ang = (k / 6) * Math.PI * 2;
      const sx = Math.sin(ang);
      const cz = Math.cos(ang);
      const ribGeo = makeTaperedTube([
        [sx * L.rLantern * 0.80, glassBotY - 0.012 * S, cz * L.rLantern * 0.80],
        [sx * L.rLantern * 1.07, glassBotY + L.lanternGlassH * 0.52, cz * L.rLantern * 1.07],
        [sx * L.rLantern * 0.98, roofBotY + 0.012 * S, cz * L.rLantern * 0.98]
      ], [0.011 * S, 0.013 * S, 0.011 * S], 10, 6);
      const rib = makeMesh(`lantern_cage_rib_${k + 1}`, ribGeo, matIron);
      lanternOffset.add(rib);
      ribGeo.dispose();
    }

    const eqRingGeo = new THREE.TorusGeometry(L.rLantern * 1.05, 0.010 * S, 8, 20);
    const eqRing = markNamedPart(makeMesh('lantern_cage_band', eqRingGeo, matBrass));
    eqRing.rotation.x = Math.PI * 0.5;
    eqRing.position.set(0, glassBotY + L.lanternGlassH * 0.52, 0);
    lanternOffset.add(eqRing);
    eqRingGeo.dispose();

    const plumbGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -0.095 * S],
      [0.018 * S, -0.065 * S],
      [0.036 * S, -0.025 * S],
      [0.024 * S, 0.015 * S],
      [0, 0.015 * S]
    ], 8));
    const plumb = makeMesh('lantern_bottom_plumb', plumbGeo, matBrass);
    plumb.position.set(0, cupBotY, 0);
    lanternOffset.add(plumb);
    plumbGeo.dispose();

    const tasselGeo = makeSmoothBlob(0.032 * S, {
      wSeg: 10, hSeg: 8, amp: 0.06, freq: 3.5, scaleX: 0.85, scaleY: 1.55, scaleZ: 0.85, seed: 19
    });
    const tassel = makeMesh('lantern_velvet_tassel', tasselGeo, matCloth);
    tassel.position.set(0, cupBotY - 0.115 * S, 0);
    lanternOffset.add(tassel);
    tasselGeo.dispose();
  }

  // 5. Optional Hanging Secret Shop Signboard (`hasSecretSign` structure knob)
  let signOffset = null;
  if (hasSecretSign) {
    const signArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.signArmLen, 0.044 * S, 0.044 * S, 0.010 * S, 1, smooth));
    const signArm = markNamedPart(makeMesh('sign_arm_beam', signArmGeo, matIron));
    signArm.position.set(L.signArmLen * 0.5 - 0.02 * S, L.signArmY, L.zPost);
    animGroup.add(signArm);
    signArmGeo.dispose();

    const signBraceGeo = makeTaperedTube([
      [0.02 * S, L.signArmY - 0.28 * S, L.zPost],
      [0.14 * S, L.signArmY - 0.18 * S, L.zPost],
      [L.signArmLen * 0.65, L.signArmY - 0.012 * S, L.zPost]
    ], [0.014 * S, 0.012 * S, 0.013 * S], 10, 6, { profile: 'rect', aspect: 1.25 });
    const signBrace = makeMesh('sign_arm_brace', signBraceGeo, matIron);
    animGroup.add(signBrace);
    signBraceGeo.dispose();

    const signPivot = markNamedPart(mountPivotAtLocal('sign_swing_pivot', animGroup, [L.signCenterX, L.signArmY - 0.02 * S, L.zPost], {
      role: 'sign_pendulum',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-15, 15] },
      idleMotion: { swayAmpDeg: 2.5, swayHz: 0.55 }
    }));
    signOffset = makeOffsetGroup(signPivot, 'sign_swing_offset', { rot: [(rand() - 0.5) * 0.04, 0, 0] });

    const boardCenterY = -0.22 * S;
    const boardTopY = boardCenterY + L.signH * 0.5;
    const chainSpanX = L.signW * 0.34;
    for (const [ci, sx] of [[1, -1], [2, 1]]) {
      makeStrutBetween(
        `sign_chain_${ci}`,
        [sx * chainSpanX, 0.008 * S, 0],
        [sx * chainSpanX, boardTopY - 0.012 * S, 0],
        [0.009 * S, 0.009 * S],
        matIron,
        { embed: 0.016 * S, radialSeg: 6, parent: signOffset }
      );
    }

    const boardGeo = makeRoundedBox(L.signW, L.signH, L.signD, 0.010 * S, 2, smooth);
    const boardMesh = markNamedPart(makeMesh('secret_sign_board', boardGeo, matWood));
    boardMesh.position.set(0, boardCenterY, 0);
    signOffset.add(boardMesh);
    boardGeo.dispose();

    const brkGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.052 * S, L.signD + 0.014 * S, 0.008 * S, 1, 2.8));
    for (const sx of [-1, 1]) {
      for (const sy of [-1, 1]) {
        const brk = makeMesh(`sign_corner_${sx > 0 ? 'r' : 'l'}_${sy > 0 ? 't' : 'b'}`, brkGeo, matBrass);
        brk.position.set(sx * (L.signW * 0.5 - 0.018 * S), boardCenterY + sy * (L.signH * 0.5 - 0.018 * S), 0);
        signOffset.add(brk);
      }
    }
    brkGeo.dispose();

    const matSignDecal = makeCanvasDecal('mat_secret_sign_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#2B1D14';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#E8B84E';
      ctx2d.lineWidth = 8;
      ctx2d.strokeRect(12, 12, w - 24, h - 24);
      ctx2d.strokeStyle = '#A87C32';
      ctx2d.lineWidth = 3;
      ctx2d.strokeRect(24, 24, w - 48, h - 48);

      // Golden Crescent + Arcane Keyhole Emblem
      ctx2d.fillStyle = '#F5C95B';
      ctx2d.beginPath();
      ctx2d.arc(w * 0.25, h * 0.48, 38, 0.35 * Math.PI, 1.65 * Math.PI, false);
      ctx2d.arc(w * 0.29, h * 0.48, 30, 1.55 * Math.PI, 0.45 * Math.PI, true);
      ctx2d.closePath();
      ctx2d.fill();

      ctx2d.fillStyle = '#FFDF85';
      ctx2d.beginPath();
      ctx2d.arc(w * 0.28, h * 0.48, 8, 0, Math.PI * 2);
      ctx2d.fill();

      ctx2d.fillStyle = '#FFF4D4';
      ctx2d.font = 'bold 54px Georgia, serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('CURIOS', w * 0.63, h * 0.42, w * 0.52);

      ctx2d.fillStyle = '#D4A24C';
      ctx2d.font = 'bold 26px Georgia, serif';
      ctx2d.fillText('SECRET SHOP', w * 0.63, h * 0.69, w * 0.52);
    }, { width: 512, height: 256, roughness: 0.42, metalness: 0.18 });

    mountSurfaceDecal('sign_decal_front', boardMesh, matSignDecal, [L.signW * 0.84, L.signH * 0.80], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: signOffset
    });
    mountSurfaceDecal('sign_decal_back', boardMesh, matSignDecal, [L.signW * 0.84, L.signH * 0.80], {
      face: '-z',
      surfaceOffset: 0.0045 * S,
      parent: signOffset
    });
  }

  rivetGeo.dispose();

  // 6. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', corePivot, [0, 0, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup']
  });
  addSocket('top_stack', animGroup, [0, L.plinthH, L.zPost + L.rPlinth * 0.42], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', lanternOffset, [0, cupBotY - (hasRunicCage ? 0.16 * S : 0.02 * S), 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider([plinthMesh, postMesh, armBeam, finialMesh], {
    name: 'col_lantern_post',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(lanternOffset, {
    name: 'col_lantern_head',
    type: 'box',
    parentNode: lanternOffset,
    layer: 'prop'
  });
  if (signOffset) {
    addAutoCollider(signOffset, {
      name: 'col_signboard',
      type: 'box',
      parentNode: signOffset,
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