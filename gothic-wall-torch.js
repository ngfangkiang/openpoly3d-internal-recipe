// Asset: gothic_wall_torch | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Gothic wrought-iron wall sconce torch with lancet backplate, ribbed fire cage, and localized day/night flame

export const meta = {
  id: 'gothic_wall_torch',
  name: 'Gothic Wall Torch',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.42,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_wall', 'light_source', 'night_emissive', 'customizable_colorway'],
  sceneTags: ['gothic', 'torch', 'wall_sconce', 'dungeon', 'medieval', 'lighting', 'lamp', 'flame'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    wall_mount: 'Rear mounting anchor flush with wall surface (+Z outward normal, +Y up)',
    flame_fx: 'Above the ember bed for optional fire particles, smoke, or arcane flame VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'forged_iron',
      options: ['forged_iron', 'gilded_cathedral', 'crypt_arcane']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    armReach: {
      type: 'number',
      group: 'proportion',
      default: 0.36,
      min: 0.26,
      max: 0.48,
      step: 0.02
    },
    cageBarCount: {
      type: 'number',
      group: 'structure',
      default: 6,
      min: 4,
      max: 8,
      step: 2
    },
    hasScrollwork: {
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
      label: 'Forged Iron Sconce',
      values: { colorway: 'forged_iron', accentColor: '', armReach: 0.36, cageBarCount: 6, hasScrollwork: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Crypt Bracket',
      values: { colorway: 'forged_iron', accentColor: '', armReach: 0.26, cageBarCount: 4, hasScrollwork: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Cathedral Brazier',
      values: { colorway: 'gilded_cathedral', accentColor: '', armReach: 0.48, cageBarCount: 8, hasScrollwork: true, nightMode: false, scale: 1.3 }
    },
    night_or_state: {
      label: 'Arcane Night Torch',
      values: { colorway: 'crypt_arcane', accentColor: '#00E5FF', armReach: 0.38, cageBarCount: 6, hasScrollwork: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Crimson Keep Torch',
      values: { colorway: 'gilded_cathedral', accentColor: '#FF3B6B', armReach: 0.42, cageBarCount: 8, hasScrollwork: false, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'gothic_iron_chandelier',
    'dungeon_stone_brazier',
    'medieval_hanging_lantern',
    'ornate_candelabra_stand'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeStrutBetween, wrapRibbonOnSurface,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['forged_iron', 'gilded_cathedral', 'crypt_arcane'], 'forged_iron');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const armReach = clamp(options.armReach, 0.26, 0.48, 0.36);
  const cageBarCount = clampInt(options.cageBarCount, 4, 8, 6);
  const hasScrollwork = options.hasScrollwork !== undefined ? Boolean(options.hasScrollwork) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, armReach, cageBarCount, hasScrollwork, nightMode, scale: scaleVal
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
      iron: '#343A44',
      brass: '#C99642',
      stone: '#6D7480',
      wood: '#7A4E2B',
      leather: '#543520',
      flameOuter: '#FF7A1A',
      flameInner: '#FFE066',
      ember: '#E64A19'
    },
    gilded_cathedral: {
      iron: '#3F3A46',
      brass: '#E0B24C',
      stone: '#8B8782',
      wood: '#683E22',
      leather: '#6B2832',
      flameOuter: '#FF9E2C',
      flameInner: '#FFF1A8',
      ember: '#FF5722'
    },
    crypt_arcane: {
      iron: '#28303D',
      brass: '#95A3B8',
      stone: '#586270',
      wood: '#4B3A32',
      leather: '#383246',
      flameOuter: '#00C8FF',
      flameInner: '#C8F7FF',
      ember: '#0088CC'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.forged_iron;
  const flameOuterHex = resolveHex(accentColor, pal.flameOuter);
  const flameInnerHex = accentColor ? '#FFF5CC' : pal.flameInner;
  const emberHex = resolveHex(accentColor, pal.ember);

  const S = scaleVal;
  const reach = armReach * S;
  const plateW = 0.24 * S;
  const plateH = 0.68 * S;
  const plateD = 0.032 * S;
  const torchTilt = 0.28;
  const armPivotY = 0.02 * S;
  const rShaftBot = 0.024 * S;
  const rShaftTop = 0.044 * S;
  const rCupBot = 0.042 * S;
  const rCupTop = 0.068 * S;
  const rBrazierBot = 0.062 * S;
  const rBrazierTop = 0.118 * S;
  const rRingTube = 0.011 * S;
  const rRivet = 0.012 * S;
  const brazierLocalY = 0.23 * S;
  const brazierWorldY = armPivotY + brazierLocalY * Math.cos(torchTilt);
  const brazierWorldZ = reach + brazierLocalY * Math.sin(torchTilt);
  const flameH = 0.22 * S;

  const L = strictLayout({
    S,
    reach,
    plateW,
    plateH,
    plateD,
    torchTilt,
    armPivotY,
    rShaftBot,
    rShaftTop,
    rCupBot,
    rCupTop,
    rBrazierBot,
    rBrazierTop,
    rRingTube,
    rRivet,
    brazierLocalY,
    brazierWorldY,
    brazierWorldZ,
    flameH,
    cageBarCount,
    hasScrollwork
  });

  const matIron = makeMat('mat_torch_iron', 'primary_surface', {
    color: pal.iron,
    roughness: 0.36,
    metalness: 0.54,
    hdrMetalness: 0.86,
    microKind: 'metal',
    weathering: roleProfile.weatheringPreset
  });
  const matBrass = makeMat('mat_torch_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92,
    microKind: 'metal'
  });
  const matStone = makeMat('mat_torch_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.88,
    metalness: 0.02,
    microKind: 'stone'
  });
  const matWood = makeMat('mat_torch_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.74,
    metalness: 0.03,
    microKind: 'wood'
  });
  const matLeather = makeMat('mat_torch_leather', 'cloth_accent', {
    color: pal.leather,
    roughness: 0.70,
    metalness: 0.03,
    microKind: 'leather'
  });
  const matEmber = makeMat('mat_torch_ember', 'emissive_core', {
    color: emberHex,
    roughness: 0.32,
    metalness: 0.08,
    emissive: emberHex,
    emissiveIntensity: nightMode ? 1.55 : 0.35,
    dayEmissive: emberHex,
    dayEmissiveIntensity: 0.35,
    nightEmissive: emberHex,
    nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matFlameOuter = makeMat('mat_torch_flame_outer', 'emissive_core', {
    color: flameOuterHex,
    roughness: 0.18,
    metalness: 0.04,
    emissive: flameOuterHex,
    emissiveIntensity: nightMode ? 1.85 : 0.55,
    dayEmissive: flameOuterHex,
    dayEmissiveIntensity: 0.55,
    nightEmissive: flameOuterHex,
    nightEmissiveIntensity: 1.85,
    nightUseAccent: true
  });
  const matFlameInner = makeMat('mat_torch_flame_inner', 'emissive_core', {
    color: flameInnerHex,
    roughness: 0.12,
    metalness: 0.02,
    emissive: flameInnerHex,
    emissiveIntensity: nightMode ? 2.15 : 0.65,
    dayEmissive: flameInnerHex,
    dayEmissiveIntensity: 0.65,
    nightEmissive: flameInnerHex,
    nightEmissiveIntensity: 2.15,
    nightUseAccent: false
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.forged_iron;
    const fOuter = rHex(applied.accentColor, p.flameOuter);
    const fInner = applied.accentColor ? '#FFF5CC' : p.flameInner;
    const eHex = rHex(applied.accentColor, p.ember);
    if (matByName.mat_torch_iron) matByName.mat_torch_iron.color.set(p.iron);
    if (matByName.mat_torch_brass) matByName.mat_torch_brass.color.set(p.brass);
    if (matByName.mat_torch_stone) matByName.mat_torch_stone.color.set(p.stone);
    if (matByName.mat_torch_wood) matByName.mat_torch_wood.color.set(p.wood);
    if (matByName.mat_torch_leather) matByName.mat_torch_leather.color.set(p.leather);
    if (matByName.mat_torch_ember) {
      matByName.mat_torch_ember.color.set(eHex);
      setDayEmissive(matByName.mat_torch_ember, eHex, 0.35);
      setNightEmissive(matByName.mat_torch_ember, eHex, 1.55);
    }
    if (matByName.mat_torch_flame_outer) {
      matByName.mat_torch_flame_outer.color.set(fOuter);
      setDayEmissive(matByName.mat_torch_flame_outer, fOuter, 0.55);
      setNightEmissive(matByName.mat_torch_flame_outer, fOuter, 1.85);
    }
    if (matByName.mat_torch_flame_inner) {
      matByName.mat_torch_flame_inner.color.set(fInner);
      setDayEmissive(matByName.mat_torch_flame_inner, fInner, 0.65);
      setNightEmissive(matByName.mat_torch_flame_inner, fInner, 2.15);
    }
  });

  // 1. Stone Wall Backing Collar & Gothic Lancet Backplate
  const stonePlinthGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [0, 0.36 * S],
    [0.095 * S, 0.25 * S],
    [0.132 * S, 0.12 * S],
    [0.118 * S, -0.14 * S],
    [0.082 * S, -0.26 * S],
    [0, -0.35 * S],
    [-0.082 * S, -0.26 * S],
    [-0.118 * S, -0.14 * S],
    [-0.132 * S, 0.12 * S],
    [-0.095 * S, 0.25 * S]
  ], 0.018 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 2 }));
  const stonePlinth = markNamedPart(makeMesh('wall_stone_plinth', stonePlinthGeo, matStone));
  stonePlinth.position.set(0, 0, 0.009 * S);
  animGroup.add(stonePlinth);
  stonePlinthGeo.dispose();

  const backplateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [0, 0.34 * S],
    [0.078 * S, 0.23 * S],
    [0.112 * S, 0.11 * S],
    [0.098 * S, -0.13 * S],
    [0.066 * S, -0.24 * S],
    [0, -0.32 * S],
    [-0.066 * S, -0.24 * S],
    [-0.098 * S, -0.13 * S],
    [-0.112 * S, 0.11 * S],
    [-0.078 * S, 0.23 * S]
  ], L.plateD, 0.007 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 2 }));
  const backplateMesh = markNamedPart(makeMesh('gothic_backplate', backplateGeo, matIron));
  backplateMesh.position.set(0, 0, 0.016 * S + L.plateD * 0.5);
  animGroup.add(backplateMesh);
  backplateGeo.dispose();

  const innerReliefGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [0, 0.26 * S],
    [0.056 * S, 0.17 * S],
    [0.078 * S, 0.08 * S],
    [0.068 * S, -0.10 * S],
    [0.044 * S, -0.18 * S],
    [0, -0.24 * S],
    [-0.044 * S, -0.18 * S],
    [-0.068 * S, -0.10 * S],
    [-0.078 * S, 0.08 * S],
    [-0.056 * S, 0.17 * S]
  ], 0.014 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }));
  const innerReliefMesh = markNamedPart(makeMesh('backplate_inner_relief', innerReliefGeo, matBrass));
  innerReliefMesh.position.set(0, 0, 0.016 * S + L.plateD + 0.006 * S);
  animGroup.add(innerReliefMesh);
  innerReliefGeo.dispose();

  // Gothic Rose Medallion Decal on Upper Backplate
  const matRoseDecal = makeCanvasDecal('mat_gothic_rose_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.44;
    ctx2d.fillStyle = '#232830';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r - 6, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.lineWidth = 4;
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4;
      ctx2d.beginPath();
      ctx2d.moveTo(cx, cy);
      ctx2d.lineTo(cx + Math.cos(a) * (r - 12), cy + Math.sin(a) * (r - 12));
      ctx2d.stroke();
      ctx2d.beginPath();
      ctx2d.arc(cx + Math.cos(a) * (r * 0.56), cy + Math.sin(a) * (r * 0.56), r * 0.16, 0, Math.PI * 2);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#E6B84C';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.18, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 256, roughness: 0.30, metalness: 0.35, clipCircle: true });

  mountSurfaceDecal('backplate_rose_crest', innerReliefMesh, matRoseDecal, [0.105 * S, 0.105 * S], {
    face: '+z',
    shape: 'circle',
    offsetUV: [0, 0.095 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Backplate Finials, Mounting Bosses & 1.5x Chunky Rivets
  const finialGeo = makeLatheProfile([
    [0, 0],
    [0.022 * S, 0.008 * S],
    [0.028 * S, 0.028 * S],
    [0.015 * S, 0.052 * S],
    [0.024 * S, 0.072 * S],
    [0.008 * S, 0.102 * S],
    [0, 0.118 * S]
  ], 10);
  const topFinial = markNamedPart(makeMesh('backplate_finial_top', finialGeo, matBrass));
  topFinial.position.set(0, 0.32 * S, 0.032 * S);
  animGroup.add(topFinial);

  const botFinial = markNamedPart(makeMesh('backplate_finial_bot', finialGeo, matBrass));
  botFinial.rotation.z = Math.PI;
  botFinial.position.set(0, -0.30 * S, 0.032 * S);
  animGroup.add(botFinial);
  finialGeo.dispose();

  const bossGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.082 * S, 0.036 * S, 0.010 * S, 2, 2.35));
  const upperBoss = markNamedPart(makeMesh('sconce_mount_boss_upper', bossGeo, matIron));
  upperBoss.position.set(0, -0.02 * S, 0.054 * S);
  animGroup.add(upperBoss);

  const lowerBoss = markNamedPart(makeMesh('sconce_mount_boss_lower', bossGeo, matIron));
  lowerBoss.scale.set(0.84, 0.78, 0.85);
  lowerBoss.position.set(0, -0.195 * S, 0.050 * S);
  animGroup.add(lowerBoss);
  bossGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  const rivetCoords = [
    [-0.076 * S, 0.125 * S, 0.050 * S],
    [0.076 * S, 0.125 * S, 0.050 * S],
    [-0.068 * S, -0.115 * S, 0.050 * S],
    [0.068 * S, -0.115 * S, 0.050 * S],
    [0, 0.255 * S, 0.056 * S],
    [0, -0.245 * S, 0.056 * S]
  ];
  for (const [idx, [rx, ry, rz]] of rivetCoords.entries()) {
    const rv = makeMesh(`backplate_rivet_${idx + 1}`, rivetGeo, matBrass);
    rv.position.set(rx, ry, rz);
    animGroup.add(rv);
  }
  rivetGeo.dispose();

  // 2. Curved Wrought-Iron Sconce Arm & Lower Gothic Support Scroll
  const sconceArmGeo = makeTaperedTube([
    [0, -0.02 * S, 0.032 * S],
    [0, -0.045 * S, L.reach * 0.36],
    [0, -0.038 * S, L.reach * 0.70],
    [0, L.armPivotY, L.reach]
  ], [0.024 * S, 0.020 * S, 0.018 * S, 0.022 * S], 14, 8, { profile: 'rect', squareness: 0.72, capEnds: true });
  const sconceArm = markNamedPart(makeMesh('sconce_main_arm', sconceArmGeo, matIron));
  animGroup.add(sconceArm);
  sconceArmGeo.dispose();

  const sconceBraceGeo = makeTaperedTube([
    [0, -0.195 * S, 0.034 * S],
    [0, -0.185 * S, L.reach * 0.34],
    [0, -0.125 * S, L.reach * 0.64],
    [0, -0.048 * S, L.reach * 0.88],
    [0, -0.005 * S, L.reach * 0.96]
  ], [0.018 * S, 0.015 * S, 0.014 * S, 0.014 * S, 0.016 * S], 16, 8, { profile: 'rect', squareness: 0.68, capEnds: true });
  const sconceBrace = markNamedPart(makeMesh('sconce_lower_brace', sconceBraceGeo, matIron));
  animGroup.add(sconceBrace);
  sconceBraceGeo.dispose();

  const braceAccentRing = makeMesh('sconce_arm_collar', new THREE.TorusGeometry(0.024 * S, 0.0075 * S, 8, 12), matBrass);
  braceAccentRing.position.set(0, -0.042 * S, L.reach * 0.48);
  animGroup.add(braceAccentRing);

  // 3. Optional Wrought-Iron Side Scrollwork & Hanging Gothic Chains (Structure Knob)
  if (L.hasScrollwork) {
    const chainDropTopY = 0.065 * S;
    const chainDropBotY = -0.135 * S;
    const dropFinialGeo = makeLatheProfile([
      [0, -0.052 * S],
      [0.014 * S, -0.026 * S],
      [0.018 * S, -0.008 * S],
      [0.011 * S, 0.012 * S],
      [0, 0.022 * S]
    ], 8);
    const linkGeo = new THREE.TorusGeometry(0.013 * S, 0.0042 * S, 6, 10);

    for (const sx of [-1, 1]) {
      const sideTag = sx > 0 ? 'l' : 'r';
      const scrollGeo = makeTaperedTube([
        [sx * 0.065 * S, 0.055 * S, 0.036 * S],
        [sx * 0.132 * S, 0.095 * S, 0.072 * S],
        [sx * 0.125 * S, 0.048 * S, 0.115 * S],
        [sx * 0.072 * S, -0.018 * S, L.reach * 0.56],
        [sx * 0.032 * S, -0.012 * S, L.reach * 0.88]
      ], [0.012 * S, 0.010 * S, 0.009 * S, 0.009 * S, 0.011 * S], 16, 7, { profile: 'round', capEnds: true });
      const scrollMesh = markNamedPart(makeMesh(`sconce_scroll_${sideTag}`, scrollGeo, matIron));
      animGroup.add(scrollMesh);
      scrollGeo.dispose();

      const lugX = sx * 0.128 * S;
      const lugZ = 0.088 * S;
      const chainCore = makeStrutBetween(
        `scroll_chain_core_${sideTag}`,
        [lugX, chainDropTopY, lugZ],
        [lugX, chainDropBotY, lugZ],
        0.0045 * S,
        matIron,
        { embed: 0.008 * S, radialSeg: 6, parent: animGroup }
      );
      chainCore.visible = true;

      for (let li = 0; li < 5; li++) {
        const ly = chainDropTopY - 0.022 * S - li * 0.036 * S;
        const link = makeMesh(`scroll_chain_link_${sideTag}_${li + 1}`, linkGeo, matBrass);
        link.position.set(lugX, ly, lugZ);
        link.rotation.y = li % 2 === 0 ? 0 : Math.PI * 0.5;
        animGroup.add(link);
      }

      const pendant = makeMesh(`scroll_pendant_${sideTag}`, dropFinialGeo, matBrass);
      pendant.position.set(lugX, chainDropBotY - 0.014 * S, lugZ);
      animGroup.add(pendant);
    }
    dropFinialGeo.dispose();
    linkGeo.dispose();
  }

  // 4. Tilted Torch Holder Assembly (Socket Cup, Turned Wood Shaft, Leather Grip, Gothic Brazier Cage)
  const torchGroup = makeGroup('torch_assembly');
  torchGroup.position.set(0, L.armPivotY, L.reach);
  torchGroup.rotation.set(L.torchTilt, 0, 0);
  animGroup.add(torchGroup);

  const cupGeo = makeLatheProfile([
    [0, -0.068 * S],
    [L.rCupBot * 0.72, -0.062 * S],
    [L.rCupBot, -0.038 * S],
    [L.rCupTop * 0.88, 0.018 * S],
    [L.rCupTop, 0.056 * S],
    [L.rCupTop * 1.08, 0.072 * S],
    [L.rCupTop * 0.84, 0.076 * S],
    [0, 0.064 * S]
  ], 12);
  const cupMesh = markNamedPart(makeMesh('torch_socket_cup', cupGeo, matIron));
  torchGroup.add(cupMesh);
  cupGeo.dispose();

  const cupBand = makeMesh('torch_cup_brass_band', new THREE.TorusGeometry(L.rCupTop * 0.98, 0.010 * S, 8, 16), matBrass);
  cupBand.rotation.x = Math.PI * 0.5;
  cupBand.position.set(0, 0.058 * S, 0);
  torchGroup.add(cupBand);

  const shaftGeo = makeLatheProfile([
    [0, -0.245 * S],
    [0.018 * S, -0.230 * S],
    [0.032 * S, -0.205 * S],
    [L.rShaftBot, -0.178 * S],
    [L.rShaftBot * 1.12, -0.095 * S],
    [L.rShaftTop * 0.88, 0.045 * S],
    [L.rShaftTop, 0.148 * S],
    [0, 0.156 * S]
  ], 12);
  const shaftMesh = markNamedPart(makeMesh('torch_wood_shaft', shaftGeo, matWood));
  torchGroup.add(shaftMesh);
  shaftGeo.dispose();

  const wrapGeo = wrapRibbonOnSurface(
    (y) => {
      const t = (y + 0.165 * S) / (0.115 * S);
      return L.rShaftBot * (1.02 + 0.14 * t);
    },
    -0.165 * S,
    -0.055 * S,
    { turns: 4.0, samples: 28, thickness: 0.006 * S, width: 0.019 * S, embed: 0.002 * S, profile: 'strap' }
  );
  const wrapMesh = markNamedPart(makeMesh('torch_leather_grip', wrapGeo, matLeather));
  torchGroup.add(wrapMesh);
  wrapGeo.dispose();

  const pommelGeo = makeLatheProfile([
    [0, -0.285 * S],
    [0.016 * S, -0.262 * S],
    [0.034 * S, -0.228 * S],
    [0.026 * S, -0.204 * S],
    [0, -0.198 * S]
  ], 10);
  const pommelMesh = markNamedPart(makeMesh('torch_pommel_cap', pommelGeo, matBrass));
  torchGroup.add(pommelMesh);
  pommelGeo.dispose();

  // Iron Fire Brazier Bowl & Upper Crown Ring
  const brazierBowlGeo = makeLatheProfile([
    [0, 0.132 * S],
    [L.rBrazierBot * 0.72, 0.136 * S],
    [L.rBrazierBot, 0.165 * S],
    [L.rBrazierTop * 0.86, 0.215 * S],
    [L.rBrazierTop, 0.242 * S],
    [L.rBrazierTop * 0.86, 0.248 * S],
    [L.rBrazierBot * 0.66, 0.198 * S],
    [0, 0.194 * S]
  ], 14);
  const brazierBowl = markNamedPart(makeMesh('torch_brazier_bowl', brazierBowlGeo, matIron));
  torchGroup.add(brazierBowl);
  brazierBowlGeo.dispose();

  const crownRingUpper = markNamedPart(makeMesh(
    'brazier_crown_ring',
    new THREE.TorusGeometry(L.rBrazierTop * 0.96, L.rRingTube, 8, 18),
    matBrass
  ));
  crownRingUpper.rotation.x = Math.PI * 0.5;
  crownRingUpper.position.set(0, 0.295 * S, 0);
  torchGroup.add(crownRingUpper);

  const crownRingLower = makeMesh(
    'brazier_lower_ring',
    new THREE.TorusGeometry(L.rBrazierTop * 0.88, L.rRingTube * 0.82, 8, 16),
    matIron
  );
  crownRingLower.rotation.x = Math.PI * 0.5;
  crownRingLower.position.set(0, 0.236 * S, 0);
  torchGroup.add(crownRingLower);

  // Gothic Cage Ribs & Spear-Tip Finials (Structure Knob: cageBarCount)
  const spikeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(0.015 * S, 0.056 * S, 4)));
  for (let i = 0; i < L.cageBarCount; i++) {
    const ang = (i / L.cageBarCount) * Math.PI * 2;
    const ca = Math.cos(ang);
    const sa = Math.sin(ang);
    const barGeo = makeTaperedTube([
      [ca * L.rBrazierBot * 0.82, 0.158 * S, sa * L.rBrazierBot * 0.82],
      [ca * L.rBrazierTop * 1.06, 0.228 * S, sa * L.rBrazierTop * 1.06],
      [ca * L.rBrazierTop * 1.02, 0.285 * S, sa * L.rBrazierTop * 1.02],
      [ca * L.rBrazierTop * 1.12, 0.326 * S, sa * L.rBrazierTop * 1.12]
    ], [0.011 * S, 0.010 * S, 0.009 * S, 0.007 * S], 10, 6, { profile: 'rect', squareness: 0.7, capEnds: true });
    const barMesh = makeMesh(`brazier_cage_bar_${i + 1}`, barGeo, matIron);
    torchGroup.add(barMesh);
    barGeo.dispose();

    const spike = makeMesh(`brazier_crown_spike_${i + 1}`, spikeGeo, matBrass);
    spike.position.set(ca * L.rBrazierTop * 1.12, 0.348 * S, sa * L.rBrazierTop * 1.12);
    spike.rotation.set(sa * 0.18, 0, -ca * 0.18);
    torchGroup.add(spike);
  }
  spikeGeo.dispose();

  // 5. Core Pivot (World-Up Ember Bed & Multi-Tongue Stylized Gothic Flame)
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.brazierWorldY, L.brazierWorldZ], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 0, bobAmpMeters: 0.008 * S, bobHz: 1.6 }
  }));

  const emberBedGeo = makeFaceted(makeSmoothBlob(0.068 * S, {
    wSeg: 10, hSeg: 7, amp: 0.14, freq: 3.4, scaleX: 1.18, scaleY: 0.56, scaleZ: 1.18, seed: 19
  }));
  const emberBed = markNamedPart(makeMesh('torch_ember_bed', emberBedGeo, matEmber, false));
  emberBed.position.set(0, -0.006 * S, 0);
  corePivot.add(emberBed);
  emberBedGeo.dispose();

  const coalGeo = makeFaceted(new THREE.DodecahedronGeometry(0.024 * S, 0));
  const coalOffsets = [
    [-0.036 * S, 0.012 * S, 0.022 * S],
    [0.034 * S, 0.014 * S, 0.018 * S],
    [0.008 * S, 0.016 * S, -0.034 * S]
  ];
  for (const [ci, [cx, cy, cz]] of coalOffsets.entries()) {
    const coal = makeMesh(`torch_coal_${ci + 1}`, coalGeo, matIron, false);
    coal.position.set(cx, cy, cz);
    coal.rotation.set(0.4 * ci, 0.9 * ci, 0.25 * ci);
    corePivot.add(coal);
  }
  coalGeo.dispose();

  // Stylized Sculpted 3-Tongue Gothic Flame
  const mainFlameGeo = makeLatheProfile([
    [0, 0.002 * S],
    [0.056 * S, 0.026 * S],
    [0.064 * S, 0.068 * S],
    [0.044 * S, 0.128 * S],
    [0.020 * S, 0.184 * S],
    [0, L.flameH]
  ], 10, [1.0, 1.0, 0.92]);
  const mainFlame = markNamedPart(makeMesh('torch_flame_main', mainFlameGeo, matFlameOuter, false));
  mainFlame.position.set(0, 0.006 * S, 0);
  corePivot.add(mainFlame);
  mainFlameGeo.dispose();

  const innerFlameGeo = makeLatheProfile([
    [0, 0.008 * S],
    [0.034 * S, 0.032 * S],
    [0.036 * S, 0.066 * S],
    [0.018 * S, 0.118 * S],
    [0, 0.148 * S]
  ], 8);
  const innerFlame = markNamedPart(makeMesh('torch_flame_core', innerFlameGeo, matFlameInner, false));
  innerFlame.position.set(0, 0.008 * S, 0.006 * S);
  corePivot.add(innerFlame);
  innerFlameGeo.dispose();

  const sideLickGeo = makeTaperedTube([
    [0, 0.015 * S, 0],
    [0.038 * S, 0.058 * S, 0.012 * S],
    [0.028 * S, 0.118 * S, -0.006 * S],
    [0.008 * S, 0.158 * S, 0]
  ], [0.020 * S, 0.022 * S, 0.012 * S, 0.002 * S], 10, 6, { profile: 'round', capEnds: true });
  const lickL = makeMesh('torch_flame_lick_l', sideLickGeo, matFlameOuter, false);
  lickL.position.set(0.010 * S, 0.006 * S, 0);
  corePivot.add(lickL);

  const lickR = makeMesh('torch_flame_lick_r', sideLickGeo, matFlameOuter, false);
  lickR.rotation.y = Math.PI * 0.85;
  lickR.scale.set(0.86, 0.88, 0.86);
  lickR.position.set(-0.010 * S, 0.010 * S, -0.004 * S);
  corePivot.add(lickR);
  sideLickGeo.dispose();

  // 6. Standard Sockets & Colliders
  addSocket('wall_mount', animGroup, [0, 0, 0], [0, 0, 0], {
    provides: 'prop_small',
    accepts: ['vfx_status']
  });
  addSocket('flame_fx', corePivot, [0, L.flameH * 0.58, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_trail']
  });

  addAutoCollider([stonePlinth, backplateMesh], {
    name: 'col_torch_backplate',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([sconceArm, cupMesh, brazierBowl], {
    name: 'col_torch_sconce',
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
    alignMode: 'wall-back',
    rigMetrics: {}
  });
}