// Asset: stacked_clay_bricks | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Blueprint: Heavy timber pallet + alternating cross-bonded clay brick courses + steel strapping + mason tools & kiln lantern
// Rig: static_diorama | Pivot: bottom-center | Align: bottom-only | PBR: vinyl_chibi matte terracotta vs brushed iron/brass

export const meta = {
  id: 'stacked_clay_bricks',
  name: 'Stacked Clay Bricks',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.62,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'stackable_surface', 'crafting_material', 'customizable_colorway'],
  sceneTags: ['bricks', 'clay', 'masonry', 'construction', 'pallet', 'crafting', 'resource', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of the brick stack for placing small tools, crates, or lanterns',
    front_entry: 'Front pallet fork access point for logistics alignment or status markers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'terracotta_kiln',
      options: ['terracotta_kiln', 'weathered_red', 'ochre_sandstone']
    },
    stackWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.80,
      min: 0.68,
      max: 0.96,
      step: 0.04
    },
    tierCount: {
      type: 'number',
      group: 'structure',
      default: 4,
      min: 3,
      max: 5,
      step: 1
    },
    hasSteelStraps: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasMasonTools: {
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
      label: 'Kiln Brick Pallet',
      values: { colorway: 'terracotta_kiln', stackWidth: 0.80, tierCount: 4, hasSteelStraps: true, hasMasonTools: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Small Loose Stack',
      values: { colorway: 'ochre_sandstone', stackWidth: 0.68, tierCount: 3, hasSteelStraps: false, hasMasonTools: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Heavy 5-Tier Bundle',
      values: { colorway: 'terracotta_kiln', stackWidth: 0.96, tierCount: 5, hasSteelStraps: true, hasMasonTools: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Yard Beacon',
      values: { colorway: 'weathered_red', stackWidth: 0.84, tierCount: 4, hasSteelStraps: true, hasMasonTools: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Strapped Low Pallet',
      values: { colorway: 'ochre_sandstone', stackWidth: 0.88, tierCount: 3, hasSteelStraps: true, hasMasonTools: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'wooden_shipping_pallet',
    'construction_mortar_mixer',
    'ceramic_roof_tiles_stack',
    'heavy_mason_wheelbarrow'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['terracotta_kiln', 'weathered_red', 'ochre_sandstone'], 'terracotta_kiln');
  const stackWidth = clamp(options.stackWidth, 0.68, 0.96, 0.80);
  const tierCount = clampInt(options.tierCount, 3, 5, 4);
  const hasSteelStraps = options.hasSteelStraps !== undefined ? Boolean(options.hasSteelStraps) : true;
  const hasMasonTools = options.hasMasonTools !== undefined ? Boolean(options.hasMasonTools) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, stackWidth, tierCount, hasSteelStraps, hasMasonTools, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    terracotta_kiln: {
      brickA: '#B8523A', brickB: '#9E422E', wood: '#9A6C42', woodDark: '#734D2C',
      iron: '#3B424C', brass: '#D4A24C', mortar: '#9EA3A8', guard: '#D99B26', glow: '#FF9E2C'
    },
    weathered_red: {
      brickA: '#943B32', brickB: '#7A302A', wood: '#7D5B3B', woodDark: '#593F28',
      iron: '#323842', brass: '#C89B4B', mortar: '#8C9196', guard: '#D67D29', glow: '#00E5FF'
    },
    ochre_sandstone: {
      brickA: '#C78A4E', brickB: '#AE743E', wood: '#8F6840', woodDark: '#69492A',
      iron: '#424852', brass: '#D9AE54', mortar: '#B5B0A4', guard: '#C96532', glow: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.terracotta_kiln;

  const S = scaleVal;
  const stackSpan = stackWidth * S;
  const palletPad = 0.065 * S;
  const palletW = stackSpan + palletPad * 2;
  const palletD = stackSpan + palletPad * 2;
  const skidH = 0.026 * S;
  const blockH = 0.072 * S;
  const slatH = 0.026 * S;
  const palletH = skidH + blockH + slatH;

  const brickGap = 0.010 * S;
  const brickL = (stackSpan - brickGap) * 0.5;
  const brickW = (stackSpan - brickGap * 3) * 0.25;
  const brickH = 0.104 * S;
  const tierStepY = brickH - 0.003 * S;
  const stackHalfW = stackSpan * 0.5;
  const stackHalfD = stackSpan * 0.5;
  const stackTopY = palletH + tierCount * tierStepY;

  const L = strictLayout({
    S, stackSpan, palletPad, palletW, palletD,
    skidH, blockH, slatH, palletH,
    brickGap, brickL, brickW, brickH, tierStepY,
    stackHalfW, stackHalfD, stackTopY,
    tierCount, hasSteelStraps, hasMasonTools
  });

  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.35);

  const matBrickA = makeMat('mat_clay_brick_primary', 'stone_mineral', {
    color: pal.brickA, roughness: 0.88, metalness: 0.02, weathering: 'subtle'
  });
  const matBrickB = makeMat('mat_clay_brick_shade', 'stone_mineral', {
    color: pal.brickB, roughness: 0.90, metalness: 0.02, weathering: 'subtle'
  });
  const matWood = makeMat('mat_pallet_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.02, weathering: 'subtle'
  });
  const matWoodDark = makeMat('mat_pallet_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.78, metalness: 0.02, weathering: 'subtle'
  });
  const matIron = makeMat('mat_hardware_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_hardware_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matMortar = makeMat('mat_mortar_mix', 'stone_mineral', {
    color: pal.mortar, roughness: 0.92, metalness: 0.0, weathering: 'subtle'
  });
  const matGuard = makeMat('mat_edge_guard', 'secondary_trim', {
    color: pal.guard, roughness: 0.52, metalness: 0.06, microKind: 'rubber'
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#DDF2FF', roughness: 0.12, metalness: 0.10,
    transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_beacon_glow', 'emissive_core', {
    color: pal.glow, roughness: 0.14, metalness: 0.12,
    emissive: pal.glow, emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: pal.glow, dayEmissiveIntensity: 0.16,
    nightEmissive: pal.glow, nightEmissiveIntensity: 1.45
  });

  registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.terracotta_kiln;
    if (matByName.mat_clay_brick_primary) matByName.mat_clay_brick_primary.color.set(p.brickA);
    if (matByName.mat_clay_brick_shade) matByName.mat_clay_brick_shade.color.set(p.brickB);
    if (matByName.mat_pallet_wood) matByName.mat_pallet_wood.color.set(p.wood);
    if (matByName.mat_pallet_wood_dark) matByName.mat_pallet_wood_dark.color.set(p.woodDark);
    if (matByName.mat_hardware_iron) matByName.mat_hardware_iron.color.set(p.iron);
    if (matByName.mat_hardware_brass) matByName.mat_hardware_brass.color.set(p.brass);
    if (matByName.mat_mortar_mix) matByName.mat_mortar_mix.color.set(p.mortar);
    if (matByName.mat_edge_guard) matByName.mat_edge_guard.color.set(p.guard);
    if (matByName.mat_beacon_glow) {
      matByName.mat_beacon_glow.color.set(p.glow);
      setDayEmissive(matByName.mat_beacon_glow, p.glow, 0.16);
      setNightEmissive(matByName.mat_beacon_glow, p.glow, 1.45);
    }
  });

  // ---- 1. Heavy Timber Pallet Base ----
  const skidW = 0.105 * S;
  const skidGeo = makeRoundedBox(skidW, L.skidH, L.palletD, 0.007 * S, 1, smooth);
  const blockGeo = makeRoundedBox(0.115 * S, L.blockH + 0.006 * S, 0.115 * S, 0.009 * S, 1, smooth);
  const skidXs = [-L.palletW * 0.5 + skidW * 0.5 + 0.012 * S, 0, L.palletW * 0.5 - skidW * 0.5 - 0.012 * S];
  const blockZs = [-L.palletD * 0.5 + 0.075 * S, 0, L.palletD * 0.5 - 0.075 * S];

  let frontCenterBlock = null;
  let backCenterBlock = null;
  for (const [si, sx] of skidXs.entries()) {
    const skid = makeMesh(`pallet_skid_${si + 1}`, skidGeo, matWoodDark);
    skid.position.set(sx, L.skidH * 0.5, 0);
    animGroup.add(skid);

    for (const [bi, bz] of blockZs.entries()) {
      const blk = makeMesh(`pallet_block_${si + 1}_${bi + 1}`, blockGeo, matWoodDark);
      blk.position.set(sx, L.skidH + L.blockH * 0.5 - 0.002 * S, bz);
      animGroup.add(blk);
      if (si === 1 && bi === 2) frontCenterBlock = blk;
      if (si === 1 && bi === 0) backCenterBlock = blk;
    }
  }
  skidGeo.dispose();
  blockGeo.dispose();

  const slatCount = 5;
  const slatD = (L.palletD - 0.018 * S * (slatCount - 1)) / slatCount;
  const slatGeo = makeRoundedBox(L.palletW, L.slatH + 0.004 * S, slatD, 0.007 * S, 1, smooth);
  let frontDeckSlat = null;
  let backDeckSlat = null;
  for (let i = 0; i < slatCount; i++) {
    const t = i / (slatCount - 1) - 0.5;
    const sz = t * (L.palletD - slatD);
    const slat = makeMesh(`pallet_deck_slat_${i + 1}`, slatGeo, i % 2 === 0 ? matWood : matWoodDark);
    slat.position.set(0, L.skidH + L.blockH + L.slatH * 0.5 - 0.002 * S, sz);
    slat.rotation.y = (rand() - 0.5) * 0.012;
    animGroup.add(slat);
    if (i === slatCount - 1) frontDeckSlat = markNamedPart(slat);
    if (i === 0) backDeckSlat = slat;
  }
  slatGeo.dispose();

  const cornerBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, L.blockH + L.slatH, 0.052 * S, 0.008 * S, 1, 2.8));
  const nailGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const brk = makeMesh(`pallet_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerBracketGeo, matIron);
      brk.position.set(
        sx * (L.palletW * 0.5 - 0.018 * S),
        L.skidH + (L.blockH + L.slatH) * 0.5,
        sz * (L.palletD * 0.5 - 0.018 * S)
      );
      animGroup.add(brk);

      const nail = makeMesh(`pallet_nail_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, nailGeo, matBrass);
      nail.position.set(
        sx * (L.palletW * 0.5 - 0.022 * S),
        L.palletH + 0.003 * S,
        sz * (L.palletD * 0.5 - 0.032 * S)
      );
      animGroup.add(nail);
    }
  }
  cornerBracketGeo.dispose();
  nailGeo.dispose();

  // Front & Back Pallet Shipping Stencils
  const matFrontStencil = makeCanvasDecal('mat_pallet_stencil_front', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#4B321C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E8C684';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#F6E5C0';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('KILN #04 · CLAY', w * 0.5, h * 0.52, w - 28);
  }, { width: 256, height: 64, roughness: 0.72, metalness: 0.02 });

  const matBackStencil = makeCanvasDecal('mat_pallet_stencil_back', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#4B321C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E8C684';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#F6E5C0';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('GRADE A · DRY', w * 0.5, h * 0.52, w - 28);
  }, { width: 256, height: 64, roughness: 0.72, metalness: 0.02 });

  if (frontDeckSlat && frontCenterBlock) {
    mountSurfaceDecal('pallet_front_stencil', frontCenterBlock, matFrontStencil, [0.10 * S, 0.036 * S], {
      face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });
  }
  if (backDeckSlat && backCenterBlock) {
    mountSurfaceDecal('pallet_back_stencil', backCenterBlock, matBackStencil, [0.10 * S, 0.036 * S], {
      face: '-z', surfaceOffset: 0.0045 * S, parent: animGroup
    });
  }

  // Always-present front-right pallet work reflector clip (guarantees clean nightMode glow)
  const clipBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.038 * S, 0.022 * S, 0.006 * S, 1, 2.8));
  const clipBase = markNamedPart(makeMesh('pallet_beacon_clip', clipBaseGeo, matIron));
  clipBase.position.set(L.palletW * 0.34, L.skidH + L.blockH * 0.65, L.palletD * 0.5 + 0.004 * S);
  animGroup.add(clipBase);
  clipBaseGeo.dispose();

  const clipLensGeo = makeRoundedBox(0.038 * S, 0.020 * S, 0.012 * S, 0.004 * S, 1, 2.4);
  const clipLens = makeMesh('pallet_beacon_lens', clipLensGeo, matGlow, false);
  clipLens.position.set(L.palletW * 0.34, L.skidH + L.blockH * 0.65, L.palletD * 0.5 + 0.013 * S);
  animGroup.add(clipLens);
  clipLensGeo.dispose();

  // ---- 2. Cross-Bonded Clay Brick Courses ----
  const brickGeoX = makeRoundedBox(L.brickL, L.brickH, L.brickW, 0.012 * S, 1, smooth);
  const brickGeoZ = makeRoundedBox(L.brickW, L.brickH, L.brickL, 0.012 * S, 1, smooth);
  const brickFrogGeo = makeRecessedPanel(L.brickL, L.brickH, L.brickW, 0.028 * S, 0.016 * S, 0.010 * S, { upAxis: '+y' });

  let brickIdx = 0;
  for (let tier = 0; tier < L.tierCount; tier++) {
    const cy = L.palletH + tier * L.tierStepY + L.brickH * 0.5 - 0.003 * S;
    const isEven = tier % 2 === 0;
    const cols = isEven ? 2 : 4;
    const rows = isEven ? 4 : 2;
    const cellX = isEven ? L.brickL : L.brickW;
    const cellZ = isEven ? L.brickW : L.brickL;

    for (let cx = 0; cx < cols; cx++) {
      for (let cz = 0; cz < rows; cz++) {
        brickIdx += 1;
        const px = -L.stackHalfW + cellX * 0.5 + cx * (cellX + L.brickGap);
        const pz = -L.stackHalfD + cellZ * 0.5 + cz * (cellZ + L.brickGap);
        const useShade = ((tier + cx + cz) % 3 === 0) || (rand() > 0.68);
        const mesh = makeMesh(
          `clay_brick_t${tier + 1}_${brickIdx}`,
          isEven ? brickGeoX : brickGeoZ,
          useShade ? matBrickB : matBrickA
        );
        mesh.position.set(
          px + (rand() - 0.5) * 0.003 * S,
          cy,
          pz + (rand() - 0.5) * 0.003 * S
        );
        mesh.rotation.y = (rand() - 0.5) * 0.028;
        if (tier === L.tierCount - 1 && cx === 0 && cz === 0) markNamedPart(mesh);
        animGroup.add(mesh);
      }
    }
  }
  brickGeoX.dispose();
  brickGeoZ.dispose();

  // Loose Hero Frog-Recessed Brick(s) on top course
  const strapClearY = L.hasSteelStraps ? 0.002 * S : 0;
  const looseBrick1 = markNamedPart(makeMesh('clay_brick_hero_1', brickFrogGeo, matBrickA));
  looseBrick1.position.set(
    -L.stackHalfW * 0.44,
    L.stackTopY + L.brickH * 0.5 - 0.003 * S + strapClearY,
    -L.stackHalfD * 0.52
  );
  looseBrick1.rotation.y = 0.14;
  animGroup.add(looseBrick1);

  if (!L.hasMasonTools) {
    const looseBrick2 = makeMesh('clay_brick_hero_2', brickFrogGeo, matBrickB);
    looseBrick2.position.set(
      L.stackHalfW * 0.42,
      L.stackTopY + L.brickH * 0.5 - 0.003 * S + strapClearY,
      L.stackHalfD * 0.48
    );
    looseBrick2.rotation.y = -0.22;
    animGroup.add(looseBrick2);
  }
  brickFrogGeo.dispose();

  // ---- 3. Steel Packing Straps, Buckles & Corner Edge Guards ----
  if (L.hasSteelStraps) {
    const yBot = L.palletH - L.slatH - 0.006 * S;
    const yTop = L.stackTopY + 0.007 * S;
    const zMin = -(L.stackHalfD + 0.008 * S);
    const zMax = L.stackHalfD + 0.008 * S;
    const c = 0.014 * S;

    const strapPts = [
      [0, yBot, zMin + c],
      [0, yBot, zMax - c],
      [0, yBot + c, zMax],
      [0, yTop - c, zMax],
      [0, yTop, zMax - c],
      [0, yTop, zMin + c],
      [0, yTop - c, zMin],
      [0, yBot + c, zMin]
    ];
    const strapGeo = makeTaperedTube(strapPts, 0.0042 * S, 28, 6, {
      closed: true, profile: 'strap', aspect: 4.4, normalHint: [1, 0, 0]
    });
    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.014 * S, 0.056 * S, 0.004 * S, 1, 2.8));
    const frontCrimpGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.048 * S, 0.014 * S, 0.004 * S, 1, 2.8));
    const guardGeo = makeBeveledExtrude(
      [[-0.032 * S, 0.006 * S], [0.006 * S, 0.006 * S], [0.006 * S, -0.032 * S], [-0.004 * S, -0.032 * S], [-0.004 * S, -0.004 * S], [-0.032 * S, -0.004 * S]],
      0.052 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.003 * S, bevelSegments: 1 }
    );

    for (const [idx, sx] of [-L.stackHalfW * 0.28, L.stackHalfW * 0.28].entries()) {
      const strap = makeMesh(`steel_strap_${idx + 1}`, strapGeo, matIron);
      strap.position.set(sx, 0, 0);
      if (idx === 0) markNamedPart(strap);
      animGroup.add(strap);

      const buckle = makeMesh(`strap_top_buckle_${idx + 1}`, buckleGeo, matBrass);
      buckle.position.set(sx, yTop + 0.004 * S, 0);
      animGroup.add(buckle);

      const crimp = makeMesh(`strap_front_crimp_${idx + 1}`, frontCrimpGeo, matBrass);
      crimp.position.set(sx, L.palletH + L.tierCount * L.tierStepY * 0.55, zMax + 0.003 * S);
      animGroup.add(crimp);

      for (const [gi, gz] of [[1, 1], [2, -1]]) {
        const guard = makeMesh(`strap_edge_guard_${idx + 1}_${gi}`, guardGeo, matGuard);
        guard.position.set(sx, L.stackTopY + 0.003 * S, gz * (L.stackHalfD + 0.003 * S));
        if (gz < 0) guard.rotation.y = Math.PI;
        animGroup.add(guard);
      }
    }
    strapGeo.dispose();
    buckleGeo.dispose();
    frontCrimpGeo.dispose();
    guardGeo.dispose();
  }

  // ---- 4. Hero Mason Tools Cluster (Trowel, Mortar Bucket, Kiln Lantern) ----
  if (L.hasMasonTools) {
    // 4A. Mortar Bucket (front-left top quadrant)
    const bucketX = -L.stackHalfW * 0.52;
    const bucketZ = L.stackHalfD * 0.46;
    const bucketBaseY = L.stackTopY - 0.003 * S;
    const rBucketBot = 0.078 * S;
    const rBucketTop = 0.104 * S;
    const bucketH = 0.165 * S;

    const bucketProfile = [
      [0, 0], [rBucketBot, 0], [rBucketTop, bucketH - 0.012 * S],
      [rBucketTop + 0.010 * S, bucketH - 0.008 * S], [rBucketTop + 0.010 * S, bucketH],
      [rBucketTop - 0.008 * S, bucketH], [rBucketTop - 0.012 * S, bucketH * 0.72], [0, bucketH * 0.72]
    ];
    const bucketGeo = makeLatheProfile(bucketProfile, 16, null, 35);
    const bucketMesh = markNamedPart(makeMesh('mortar_bucket_body', bucketGeo, matIron));
    bucketMesh.position.set(bucketX, bucketBaseY, bucketZ);
    animGroup.add(bucketMesh);
    bucketGeo.dispose();

    const mortarFillGeo = makeLatheProfile([
      [0, 0], [rBucketTop * 0.86, 0], [rBucketTop * 0.84, 0.022 * S], [rBucketTop * 0.42, 0.036 * S], [0, 0.040 * S]
    ], 14, null, 25);
    const mortarFill = makeMesh('mortar_bucket_fill', mortarFillGeo, matMortar);
    mortarFill.position.set(bucketX, bucketBaseY + bucketH * 0.70, bucketZ);
    animGroup.add(mortarFill);
    mortarFillGeo.dispose();

    const bailPts = [
      [-rBucketTop - 0.004 * S, bucketH * 0.88, 0],
      [-rBucketTop - 0.016 * S, bucketH * 0.45, 0.075 * S],
      [0, bucketH * 0.28, rBucketTop + 0.022 * S],
      [rBucketTop + 0.016 * S, bucketH * 0.45, 0.075 * S],
      [rBucketTop + 0.004 * S, bucketH * 0.88, 0]
    ];
    const bailGeo = makeTaperedTube(bailPts, 0.006 * S, 14, 6);
    const bailMesh = makeMesh('mortar_bucket_bail', bailGeo, matBrass);
    bailMesh.position.set(bucketX, bucketBaseY, bucketZ);
    animGroup.add(bailMesh);
    bailGeo.dispose();

    // 4B. Forged Masonry Trowel (rear-right top quadrant)
    const trowelX = L.stackHalfW * 0.48;
    const trowelZ = -L.stackHalfD * 0.46;
    const trowelY = L.stackTopY + 0.002 * S;
    const trowelGroup = new THREE.Group();
    trowelGroup.name = 'mason_trowel_group';
    trowelGroup.position.set(trowelX, trowelY, trowelZ);
    trowelGroup.rotation.y = -0.62;
    animGroup.add(trowelGroup);

    const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[0, 0.088 * S], [0.050 * S, -0.026 * S], [0.038 * S, -0.054 * S], [-0.038 * S, -0.054 * S], [-0.050 * S, -0.026 * S]],
      0.007 * S, 0.002 * S, { axis: 'y', cornerRadius: 0.006 * S, bevelSegments: 1 }
    ));
    const bladeMesh = markNamedPart(makeMesh('mason_trowel_blade', bladeGeo, matIron));
    bladeMesh.position.set(0, 0.004 * S, 0.028 * S);
    trowelGroup.add(bladeMesh);
    bladeGeo.dispose();

    makeStrutBetween('mason_trowel_neck', [0, 0.006 * S, -0.022 * S], [0, 0.036 * S, -0.052 * S], [0.007 * S, 0.006 * S], matIron, {
      embed: 0.006 * S, radialSeg: 8, parent: trowelGroup
    });

    const handleGeo = makeLatheProfile([
      [0, 0], [0.012 * S, 0], [0.015 * S, 0.022 * S], [0.018 * S, 0.068 * S], [0.014 * S, 0.105 * S], [0, 0.108 * S]
    ], 10, null, 25);
    const handleMesh = makeMesh('mason_trowel_handle', handleGeo, matWood);
    handleMesh.rotation.x = -Math.PI * 0.5;
    handleMesh.position.set(0, 0.036 * S, -0.048 * S);
    trowelGroup.add(handleMesh);
    handleGeo.dispose();

    const ferruleGeo = new THREE.CylinderGeometry(0.013 * S, 0.013 * S, 0.018 * S, 10);
    const ferrule = makeMesh('mason_trowel_ferrule', ferruleGeo, matBrass);
    ferrule.rotation.x = Math.PI * 0.5;
    ferrule.position.set(0, 0.036 * S, -0.054 * S);
    trowelGroup.add(ferrule);
    ferruleGeo.dispose();

    // 4C. Compact Mason Kiln Lantern (front-right top quadrant)
    const lanX = L.stackHalfW * 0.52;
    const lanZ = L.stackHalfD * 0.46;
    const lanBaseY = L.stackTopY - 0.003 * S;
    const rLan = 0.056 * S;
    const lanH = 0.155 * S;

    const lanBaseGeo = makeLatheProfile([
      [0, 0], [rLan * 1.12, 0], [rLan * 1.08, 0.026 * S], [rLan * 0.88, 0.040 * S], [0, 0.040 * S]
    ], 12, null, 35);
    const lanBase = markNamedPart(makeMesh('kiln_lantern_base', lanBaseGeo, matBrass));
    lanBase.position.set(lanX, lanBaseY, lanZ);
    animGroup.add(lanBase);
    lanBaseGeo.dispose();

    const lanCapGeo = makeLatheProfile([
      [0, 0], [rLan * 1.15, 0], [rLan * 0.96, 0.018 * S], [rLan * 0.46, 0.042 * S], [rLan * 0.34, 0.056 * S], [0, 0.058 * S]
    ], 12, null, 35);
    const lanCap = makeMesh('kiln_lantern_cap', lanCapGeo, matIron);
    lanCap.position.set(lanX, lanBaseY + lanH - 0.036 * S, lanZ);
    animGroup.add(lanCap);
    lanCapGeo.dispose();

    const lanGlassGeo = makeLatheProfile([
      [0, 0], [rLan * 0.78, 0], [rLan * 0.86, 0.046 * S], [rLan * 0.76, 0.086 * S], [0, 0.086 * S]
    ], 12, null, 25);
    const lanGlass = makeMesh('kiln_lantern_glass', lanGlassGeo, matGlass, false);
    lanGlass.position.set(lanX, lanBaseY + 0.036 * S, lanZ);
    animGroup.add(lanGlass);
    lanGlassGeo.dispose();

    const lanCoreGeo = new THREE.OctahedronGeometry(0.024 * S, 1);
    const lanCore = makeMesh('kiln_lantern_core', lanCoreGeo, matGlow, false);
    lanCore.position.set(lanX, lanBaseY + 0.078 * S, lanZ);
    animGroup.add(lanCore);
    lanCoreGeo.dispose();

    for (let pi = 0; pi < 3; pi++) {
      const ang = (pi / 3) * Math.PI * 2 + Math.PI / 6;
      const px = lanX + Math.cos(ang) * rLan * 0.96;
      const pz = lanZ + Math.sin(ang) * rLan * 0.96;
      makeStrutBetween(
        `kiln_lantern_guard_${pi + 1}`,
        [px, lanBaseY + 0.028 * S, pz],
        [px, lanBaseY + lanH - 0.026 * S, pz],
        0.0045 * S, matIron, { embed: 0.006 * S, radialSeg: 6, parent: animGroup }
      );
    }

    const lanRingGeo = new THREE.TorusGeometry(0.022 * S, 0.0045 * S, 6, 12);
    const lanRing = makeMesh('kiln_lantern_ring', lanRingGeo, matBrass);
    lanRing.position.set(lanX, lanBaseY + lanH + 0.036 * S, lanZ);
    animGroup.add(lanRing);
    lanRingGeo.dispose();
  }

  // ---- 5. Sockets & Analytical Colliders ----
  addSocket('top_stack', animGroup, [0, L.stackTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'tool']
  });
  addSocket('front_entry', animGroup, [0, L.skidH + L.blockH * 0.5, L.palletD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_stacked_clay_bricks',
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