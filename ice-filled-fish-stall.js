// Asset: ice_filled_fish_stall | Pack: fishing_cozy | OpenPoly3D V1.0 Recipe
// Cozy harbor fish market stall with stainless crushed-ice trough, stylized catch,
// scalloped striped awning, hanging brass lantern, and sliding vendor cash drawer.

export const meta = {
  id: 'ice_filled_fish_stall',
  name: 'Ice-Filled Fish Stall',
  pack: 'fishing_cozy',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.45,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_counter', 'market_stall', 'customizable_colorway'],
  sceneTags: ['fishing', 'fish_stall', 'ice', 'market', 'harbor', 'cozy', 'seafood', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the crushed-ice display bed for hero catch or seafood props',
    top_stack: 'Rear vendor prep shelf for scales, knives, or small market props',
    slot_1: 'Left ice-trough display zone for catch trays or price tags',
    slot_2: 'Right ice-trough display zone for shellfish baskets or ice scoops'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'harbor_navy',
      options: ['harbor_navy', 'sunset_pier', 'emerald_wharf']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    stallWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.85,
      min: 1.45,
      max: 2.30,
      step: 0.05
    },
    hasAwningCanopy: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    fishStockLevel: {
      type: 'select',
      group: 'structure',
      default: 'abundant',
      options: ['abundant', 'fresh_catch', 'ice_only']
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.0,
      min: 0.0,
      max: 1.0,
      step: 0.1
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Harbor Navy Fish Stall',
      values: { colorway: 'harbor_navy', accentColor: '', stallWidth: 1.85, hasAwningCanopy: true, fishStockLevel: 'abundant', openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Open Ice Counter',
      values: { colorway: 'emerald_wharf', accentColor: '', stallWidth: 1.45, hasAwningCanopy: false, fishStockLevel: 'ice_only', openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Sunset Pier Market',
      values: { colorway: 'sunset_pier', accentColor: '', stallWidth: 2.30, hasAwningCanopy: true, fishStockLevel: 'abundant', openAmount: 0.7, nightMode: false }
    },
    night_or_state: {
      label: 'Evening Lantern Wharf Stall',
      values: { colorway: 'harbor_navy', accentColor: '#FF9E2C', stallWidth: 1.95, hasAwningCanopy: true, fishStockLevel: 'fresh_catch', openAmount: 0.4, nightMode: true }
    },
    alt_silhouette: {
      label: 'Open-Air Catch Display',
      values: { colorway: 'emerald_wharf', accentColor: '#00E5FF', stallWidth: 1.70, hasAwningCanopy: false, fishStockLevel: 'abundant', openAmount: 0.8, nightMode: false }
    }
  },
  relatedAssets: [
    'wooden_fishing_crate',
    'harbor_brass_lantern',
    'bamboo_fishing_rod_rack',
    'cozy_dock_bait_bucket'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, lodSeg, strictLayout,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeSmoothBlob, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    inferSpatialPropRoleProfile,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['harbor_navy', 'sunset_pier', 'emerald_wharf'], 'harbor_navy');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const stallWidth = clamp(options.stallWidth, 1.45, 2.30, 1.85);
  const hasAwningCanopy = options.hasAwningCanopy !== undefined ? Boolean(options.hasAwningCanopy) : true;
  const fishStockLevel = pick(options.fishStockLevel, ['abundant', 'fresh_catch', 'ice_only'], 'abundant');
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, stallWidth, hasAwningCanopy, fishStockLevel, openAmount, nightMode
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
    harbor_navy: {
      wood: '#9C6B3F',
      woodDark: '#6B4526',
      plinth: '#7C6248',
      awningA: '#29578A',
      awningB: '#FFF5E1',
      steel: '#BCC8D4',
      brass: '#D6A44A',
      iron: '#39414C',
      glow: '#FF9E2C'
    },
    sunset_pier: {
      wood: '#A87042',
      woodDark: '#734427',
      plinth: '#8A6B4F',
      awningA: '#C9444B',
      awningB: '#FFF4DC',
      steel: '#C2CDD8',
      brass: '#E0AE52',
      iron: '#3E424B',
      glow: '#FFB13D'
    },
    emerald_wharf: {
      wood: '#8F6840',
      woodDark: '#5C4026',
      plinth: '#70604E',
      awningA: '#2E7D5B',
      awningB: '#F7F1E1',
      steel: '#B6C4CE',
      brass: '#CFA049',
      iron: '#374046',
      glow: '#FFE066'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.harbor_navy;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = 1.0;
  const counterW = stallWidth;
  const counterD = 0.84;
  const counterH = 0.74;
  const plinthH = 0.064;
  const plinthW = counterW + 0.78;
  const plinthD = 1.24;
  const counterTopY = plinthH + counterH;
  const troughW = counterW + 0.06;
  const troughD = counterD + 0.06;
  const troughH = 0.21;
  const troughTopY = counterTopY + troughH - 0.012;
  const postW = 0.074;
  const canopyPostW = 0.060;
  const postX = counterW * 0.5 - 0.032;
  const postZ = counterD * 0.5 - 0.032;
  const roofFrontY = 2.18;
  const roofRearY = 1.94;
  const drawerW = clamp(counterW * 0.34, 0.48, 0.72, 0.58);
  const drawerH = 0.20;
  const drawerD = 0.34;
  const drawerX = counterW * 0.22;
  const drawerY = plinthH + counterH * 0.64;

  const L = strictLayout({
    S, counterW, counterD, counterH, plinthH, plinthW, plinthD,
    counterTopY, troughW, troughD, troughH, troughTopY,
    postW, canopyPostW, postX, postZ, roofFrontY, roofRearY,
    drawerW, drawerH, drawerD, drawerX, drawerY,
    hasAwningCanopy: hasAwningCanopy ? 1 : 0
  });

  const smooth = clamp(roleProfile?.smoothness, 2.2, 2.6, 2.38);

  const matWood = makeMat('mat_stall_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, weathering: 'subtle'
  });
  const matWoodDark = makeMat('mat_stall_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.78, metalness: 0.02, weathering: 'subtle'
  });
  const matPlinth = makeMat('mat_dock_plinth', 'wood_natural', {
    color: pal.plinth, roughness: 0.84, metalness: 0.02, weathering: 'subtle'
  });
  const matAwningA = makeMat('mat_awning_primary', 'cloth_accent', {
    color: pal.awningA, roughness: 0.84, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matAwningB = makeMat('mat_awning_cream', 'cloth_accent', {
    color: pal.awningB, roughness: 0.86, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matSteel = makeMat('mat_trough_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_harbor_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matIron = makeMat('mat_harbor_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84
  });
  const matIceOpaque = makeMat('mat_crushed_ice', 'stone_mineral', {
    color: '#DCF2FC', roughness: 0.22, metalness: 0.05, aoMode: 'cool'
  });
  const matIceCrystal = makeMat('mat_ice_crystal', 'glass_clear', {
    color: '#9BE2FA', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.70, depthWrite: false, side: THREE.FrontSide
  });
  const matGlass = makeMat('mat_splash_glass', 'glass_clear', {
    color: '#C7EEFF', roughness: 0.08, metalness: 0.10,
    transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
  });
  const matFishBlue = makeMat('mat_fish_mackerel', 'organic_skin', {
    color: '#4E82B4', roughness: 0.26, metalness: 0.10, microKind: 'scales'
  });
  const matFishBelly = makeMat('mat_fish_belly', 'organic_skin', {
    color: '#E6EEF5', roughness: 0.30, metalness: 0.06
  });
  const matFishCoral = makeMat('mat_fish_snapper', 'organic_skin', {
    color: '#E06448', roughness: 0.28, metalness: 0.06, microKind: 'scales'
  });
  const matPrawn = makeMat('mat_seafood_prawn', 'organic_skin', {
    color: '#F27D52', roughness: 0.32, metalness: 0.04
  });
  const matLemon = makeMat('mat_garnish_lemon', 'organic_skin', {
    color: '#F5D042', roughness: 0.44, metalness: 0.02
  });
  const matEye = makeMat('mat_fish_eye', 'glass_clear', {
    color: '#1A2028', roughness: 0.09, metalness: 0.18
  });
  const matPaper = makeMat('mat_butcher_paper', 'cloth_accent', {
    color: '#F5EFE2', roughness: 0.88, metalness: 0.0
  });
  const matLanternCore = makeMat('mat_lantern_core', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.harbor_navy;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_stall_wood) matByName.mat_stall_wood.color.set(p.wood);
    if (matByName.mat_stall_wood_dark) matByName.mat_stall_wood_dark.color.set(p.woodDark);
    if (matByName.mat_dock_plinth) matByName.mat_dock_plinth.color.set(p.plinth);
    if (matByName.mat_awning_primary) matByName.mat_awning_primary.color.set(p.awningA);
    if (matByName.mat_awning_cream) matByName.mat_awning_cream.color.set(p.awningB);
    if (matByName.mat_trough_steel) matByName.mat_trough_steel.color.set(p.steel);
    if (matByName.mat_harbor_brass) matByName.mat_harbor_brass.color.set(p.brass);
    if (matByName.mat_harbor_iron) matByName.mat_harbor_iron.color.set(p.iron);
    if (matByName.mat_lantern_core) {
      matByName.mat_lantern_core.color.set(gHex);
      setDayEmissive(matByName.mat_lantern_core, gHex, 0.22);
      setNightEmissive(matByName.mat_lantern_core, gHex, 1.65);
    }
  });

  // 1. Dock Boardwalk Plinth (Grounded Miniature Diorama Base)
  const plinthGeo = makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.016, 2, smooth);
  const plinthMesh = markNamedPart(makeMesh('dock_plinth_base', plinthGeo, matPlinth));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const plankCount = 5;
  const plankD = (L.plinthD - 0.10) / plankCount;
  const plankGeo = makeRoundedBox(L.plinthW - 0.06, 0.016, plankD - 0.014, 0.005, 1, 2.5);
  for (let i = 0; i < plankCount; i++) {
    const pz = -L.plinthD * 0.5 + 0.05 + plankD * (i + 0.5);
    const plank = makeMesh(`dock_plank_${i + 1}`, plankGeo, matWoodDark);
    plank.position.set(0, L.plinthH + 0.004, pz);
    plank.rotation.y = (rand() - 0.5) * 0.008;
    animGroup.add(plank);
  }
  plankGeo.dispose();

  // 2. Main Timber Counter Base & Corner Pilasters
  const counterGeo = makeRoundedBox(L.counterW - 0.02, L.counterH, L.counterD - 0.02, 0.020, 2, smooth, 0.97);
  const counterMesh = markNamedPart(makeMesh('stall_counter_body', counterGeo, matWood));
  counterMesh.position.set(0, L.plinthH + L.counterH * 0.5 - 0.008, 0);
  animGroup.add(counterMesh);
  counterGeo.dispose();

  const kickGeo = makeRoundedBox(L.counterW + 0.01, 0.09, L.counterD + 0.01, 0.012, 1, 2.5);
  const kickMesh = makeMesh('stall_counter_kickplate', kickGeo, matWoodDark);
  kickMesh.position.set(0, L.plinthH + 0.042, 0);
  animGroup.add(kickMesh);
  kickGeo.dispose();

  const trimRailGeo = makeRoundedBox(L.counterW + 0.02, 0.045, L.counterD + 0.02, 0.010, 1, 2.5);
  const trimRail = makeMesh('stall_counter_collar', trimRailGeo, matWoodDark);
  trimRail.position.set(0, L.counterTopY - 0.032, 0);
  animGroup.add(trimRail);
  trimRailGeo.dispose();

  const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, L.counterH + 0.02, L.postW, 0.012, 1, 2.5));
  const rivetGeo = new THREE.SphereGeometry(0.010, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const pilaster = makeMesh(`counter_pilaster_${tag}`, pilasterGeo, matWoodDark);
      pilaster.position.set(sx * L.postX, L.plinthH + L.counterH * 0.5, sz * L.postZ);
      animGroup.add(pilaster);

      const bracket = makeMesh(`counter_rivet_${tag}`, rivetGeo, matBrass);
      bracket.position.set(sx * L.postX, L.counterTopY - 0.06, sz * (L.postZ + L.postW * 0.5 + 0.004));
      animGroup.add(bracket);
    }
  }
  pilasterGeo.dispose();
  rivetGeo.dispose();

  // Front decorative timber wainscot planks
  const slatCount = Math.max(5, Math.round(L.counterW * 4.5));
  const slatW = (L.counterW - 0.18) / slatCount - 0.012;
  const slatGeo = makeRoundedBox(slatW, L.counterH * 0.72, 0.016, 0.004, 1, 2.5);
  for (let i = 0; i < slatCount; i++) {
    const sx = -L.counterW * 0.5 + 0.09 + ((i + 0.5) / slatCount) * (L.counterW - 0.18);
    if (Math.abs(sx - L.drawerX) < L.drawerW * 0.5 + 0.025) continue;
    const slat = makeMesh(`front_slat_${i + 1}`, slatGeo, matWood);
    slat.position.set(sx, L.plinthH + L.counterH * 0.48, L.counterD * 0.5 - 0.004);
    animGroup.add(slat);
  }
  slatGeo.dispose();

  // 3. Recessed Vendor Cash Drawer Bay + Prismatic Slide Joint (Mandatory Rig Contract)
  const bayGeo = makeRecessedPanel(L.drawerW + 0.06, L.drawerH + 0.06, L.drawerD, 0.026, L.drawerD - 0.04, 0.008, { face: '+z' });
  const bayMesh = markNamedPart(makeMesh('vendor_drawer_bay', bayGeo, matWoodDark));
  bayMesh.position.set(L.drawerX, L.drawerY, L.counterD * 0.5 + 0.012 - L.drawerD * 0.5);
  animGroup.add(bayMesh);
  bayGeo.dispose();

  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_cash_pivot', animGroup, [L.drawerX, L.drawerY, L.counterD * 0.5 + 0.014], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, 0.24] },
    defaultOpenRatio: openAmount
  }));
  const drawerOffset = makeOffsetGroup(drawerPivot, 'drawer_cash_offset', { pos: [0, 0, openAmount * 0.22] });

  const drawerBoxGeo = makeRecessedPanel(L.drawerW - 0.01, L.drawerH - 0.01, L.drawerD - 0.04, 0.018, L.drawerH * 0.68, 0.006, { upAxis: '+y' });
  const drawerBox = makeMesh('vendor_drawer_tray', drawerBoxGeo, matWood);
  drawerBox.position.set(0, 0, -(L.drawerD - 0.04) * 0.5);
  drawerOffset.add(drawerBox);
  drawerBoxGeo.dispose();

  const drawerFaceGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.02, L.drawerH + 0.01, 0.024, 0.006, 1, 2.5));
  const drawerFace = makeMesh('vendor_drawer_face', drawerFaceGeo, matWoodDark);
  drawerFace.position.set(0, 0, 0.004);
  drawerOffset.add(drawerFace);
  drawerFaceGeo.dispose();

  const handleBarGeo = makeRoundedBox(0.11, 0.022, 0.026, 0.007, 1, 2.6);
  const handleBar = makeMesh('vendor_drawer_handle', handleBarGeo, matBrass);
  handleBar.position.set(0, 0.01, 0.026);
  drawerOffset.add(handleBar);
  handleBarGeo.dispose();

  const coinStackGeo = new THREE.CylinderGeometry(0.020, 0.020, 0.024, 10);
  for (let c = 0; c < 3; c++) {
    const coin = makeMesh(`drawer_coin_stack_${c + 1}`, coinStackGeo, matBrass);
    coin.position.set(-0.08 + c * 0.06, -0.04, -0.10 - (c % 2) * 0.05);
    drawerOffset.add(coin);
  }
  coinStackGeo.dispose();

  // 4. Front Chalkboard Price Sign (Left Front Counter Panel)
  const boardW = clamp(L.counterW * 0.36, 0.44, 0.68, 0.56);
  const boardH = 0.34;
  const boardX = -L.counterW * 0.22;
  const boardY = L.plinthH + L.counterH * 0.52;
  const boardFrameGeo = makeRecessedPanel(boardW, boardH, 0.032, 0.026, 0.014, 0.006, { face: '+z' });
  const boardFrame = markNamedPart(makeMesh('price_chalkboard_frame', boardFrameGeo, matWoodDark));
  boardFrame.position.set(boardX, boardY, L.counterD * 0.5 + 0.014);
  animGroup.add(boardFrame);
  boardFrameGeo.dispose();

  const matChalkDecal = makeCanvasDecal('mat_price_chalkboard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#23303B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E8DFC5';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.fillStyle = '#FFF5DC';
    ctx2d.font = 'bold 46px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('FRESH CATCH', w * 0.5, h * 0.30, w - 48);
    ctx2d.fillStyle = '#7FD8FF';
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.fillText('PACKED ON ICE DAILY', w * 0.5, h * 0.58, w - 56);
    ctx2d.fillStyle = '#FFCA57';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.fillText('TUNA  *  SNAPPER  *  PRAWNS', w * 0.5, h * 0.80, w - 56);
  }, { width: 512, height: 256, roughness: 0.82, metalness: 0.0, transparent: false });

  mountSurfaceDecal('price_chalkboard_text', boardFrame, matChalkDecal, [boardW - 0.06, boardH - 0.06], {
    face: '+z',
    insideRecess: true,
    recessDepth: 0.014,
    surfaceOffset: 0.004,
    parent: animGroup
  });

  // 5. Rear Vendor Work Shelf, Butcher Paper Stack & Cross Braces (Back-3/4 Polish)
  const rearShelfW = L.counterW * 0.68;
  const rearShelfD = 0.20;
  const rearShelfGeo = makeRoundedBox(rearShelfW, 0.032, rearShelfD, 0.008, 1, 2.5);
  const rearShelf = markNamedPart(makeMesh('vendor_rear_shelf', rearShelfGeo, matWood));
  rearShelf.position.set(0, L.counterTopY - 0.08, -(L.counterD * 0.5 + rearShelfD * 0.5 - 0.018));
  animGroup.add(rearShelf);
  rearShelfGeo.dispose();

  for (const sx of [-1, 1]) {
    makeStrutBetween(
      `rear_shelf_brace_${sx > 0 ? 'l' : 'r'}`,
      [sx * (rearShelfW * 0.36), L.counterTopY - 0.24, -L.counterD * 0.5 + 0.01],
      [sx * (rearShelfW * 0.36), L.counterTopY - 0.09, -(L.counterD * 0.5 + rearShelfD - 0.04)],
      0.016,
      matWoodDark,
      { embed: 0.015, radialSeg: 8, parent: animGroup }
    );
  }

  const paperGeo = makeRoundedBox(0.24, 0.036, 0.14, 0.006, 1, 2.4);
  const paperStack = makeMesh('vendor_wrapping_paper', paperGeo, matPaper);
  paperStack.position.set(-rearShelfW * 0.24, L.counterTopY - 0.046, -(L.counterD * 0.5 + rearShelfD * 0.45));
  paperStack.rotation.y = 0.08;
  animGroup.add(paperStack);
  paperGeo.dispose();

  const boardCutGeo = makeRoundedBox(0.26, 0.022, 0.15, 0.007, 1, 2.5);
  const cuttingBoard = makeMesh('vendor_cutting_board', boardCutGeo, matWoodDark);
  cuttingBoard.position.set(rearShelfW * 0.22, L.counterTopY - 0.053, -(L.counterD * 0.5 + rearShelfD * 0.46));
  cuttingBoard.rotation.y = -0.05;
  animGroup.add(cuttingBoard);
  boardCutGeo.dispose();

  // 6. Galvanized Stainless Ice Trough + Drain Spout + Wooden Drip Bucket + Splash Guard
  const troughGeo = bakeConvexEdgeHighlight(
    makeRecessedPanel(L.troughW, L.troughH, L.troughD, 0.056, L.troughH * 0.78, 0.014, { upAxis: '+y' })
  );
  const troughMesh = markNamedPart(makeMesh('stainless_ice_trough', troughGeo, matSteel));
  troughMesh.position.set(0, L.counterTopY + L.troughH * 0.5 - 0.012, 0);
  animGroup.add(troughMesh);
  troughGeo.dispose();

  // Brass corner rivets along trough rim
  const rimBoltGeo = new THREE.SphereGeometry(0.009, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bolt = makeMesh(`trough_rim_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rimBoltGeo, matBrass);
      bolt.position.set(sx * (L.troughW * 0.5 - 0.028), L.troughTopY + 0.002, sz * (L.troughD * 0.5 - 0.028));
      animGroup.add(bolt);
    }
  }
  rimBoltGeo.dispose();

  // Right-side brass meltwater drain pipe + drip bucket on boardwalk plinth
  const spoutGeo = makeLatheProfile([
    [0, 0], [0.024, 0], [0.024, 0.02], [0.016, 0.024], [0.016, 0.11], [0.020, 0.12], [0, 0.12]
  ], lodSeg(10, 8));
  const drainSpout = makeMesh('trough_drain_spout', spoutGeo, matBrass);
  drainSpout.rotation.z = -Math.PI * 0.5;
  drainSpout.position.set(L.troughW * 0.5 - 0.02, L.counterTopY + 0.045, 0.10);
  animGroup.add(drainSpout);
  spoutGeo.dispose();

  const bucketX = L.counterW * 0.5 + 0.17;
  const bucketZ = 0.10;
  const rBucketTop = 0.105;
  const bucketH = 0.22;
  const bucketGeo = makeLatheProfile([
    [0, 0], [0.082, 0], [0.088, 0.02], [rBucketTop, bucketH - 0.01], [rBucketTop - 0.012, bucketH],
    [rBucketTop - 0.016, bucketH - 0.08], [0, bucketH - 0.08]
  ], lodSeg(12, 8));
  const dripBucket = markNamedPart(makeMesh('meltwater_drip_bucket', bucketGeo, matWood));
  dripBucket.position.set(bucketX, L.plinthH + 0.004, bucketZ);
  animGroup.add(dripBucket);
  bucketGeo.dispose();

  const hoopGeo = new THREE.TorusGeometry(0.095, 0.007, 6, lodSeg(14, 10));
  for (const [hIdx, hy, hScale] of [[1, 0.06, 0.94], [2, 0.16, 1.05]]) {
    const hoop = makeMesh(`drip_bucket_hoop_${hIdx}`, hoopGeo, matIron);
    hoop.rotation.x = Math.PI * 0.5;
    hoop.scale.set(hScale, hScale, 1);
    hoop.position.set(bucketX, L.plinthH + 0.004 + hy, bucketZ);
    animGroup.add(hoop);
  }
  hoopGeo.dispose();

  const waterDiskGeo = new THREE.CylinderGeometry(rBucketTop - 0.016, rBucketTop - 0.016, 0.010, lodSeg(12, 8));
  const bucketWater = makeMesh('drip_bucket_water', waterDiskGeo, matIceCrystal, false);
  bucketWater.position.set(bucketX, L.plinthH + 0.004 + bucketH - 0.05, bucketZ);
  animGroup.add(bucketWater);
  waterDiskGeo.dispose();

  // Front crystal acrylic splash shield + 3 brushed steel clamp posts
  const guardW = L.troughW - 0.18;
  const guardH = 0.16;
  const guardGeo = makeRoundedBox(guardW, guardH, 0.010, 0.003, 1, 2.6);
  const splashGuard = markNamedPart(makeMesh('front_splash_shield', guardGeo, matGlass, false));
  splashGuard.position.set(0, L.troughTopY + guardH * 0.48, L.troughD * 0.5 - 0.032);
  splashGuard.rotation.x = -0.18;
  animGroup.add(splashGuard);
  guardGeo.dispose();

  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026, 0.048, 0.028, 0.006, 1, 2.6));
  for (const [cIdx, cx] of [[1, -guardW * 0.42], [2, 0], [3, guardW * 0.42]]) {
    const clampMesh = makeMesh(`splash_clamp_${cIdx}`, clampGeo, matSteel);
    clampMesh.position.set(cx, L.troughTopY + 0.016, L.troughD * 0.5 - 0.028);
    animGroup.add(clampMesh);
  }
  clampGeo.dispose();

  // 7. Crushed Ice Mound & Faceted Crystalline Ice Bed (Hero Feature)
  const innerW = L.troughW - 0.13;
  const innerD = L.troughD - 0.13;
  const iceBedY = L.counterTopY + L.troughH * 0.52;

  const iceMoundGeo = makeSmoothBlob(0.46, {
    wSeg: lodSeg(18, 12),
    hSeg: lodSeg(12, 8),
    amp: 0.065,
    freq: 3.4,
    scaleX: innerW / 0.90,
    scaleY: 0.24,
    scaleZ: innerD / 0.92,
    seed: 19
  });
  const iceMound = markNamedPart(makeMesh('crushed_ice_mound', iceMoundGeo, matIceOpaque));
  iceMound.position.set(0, iceBedY, 0);
  animGroup.add(iceMound);
  iceMoundGeo.dispose();

  const iceChunkGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.052, 0)));
  const iceCubeGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.062, 0.056, 0.062, 0.008, 1, 2.6)));
  const iceCount = Math.round(clamp(L.counterW * 12, 16, 26, 22));
  for (let i = 0; i < iceCount; i++) {
    const u = ((i + 0.5) / iceCount) * 2 - 1;
    const ix = u * (innerW * 0.45) + (rand() - 0.5) * 0.06;
    const iz = (rand() - 0.5) * (innerD * 0.80);
    const isCrystal = i % 3 === 0;
    const chunk = makeMesh(
      `ice_shard_${i + 1}`,
      isCrystal ? iceCubeGeo : iceChunkGeo,
      isCrystal ? matIceCrystal : matIceOpaque,
      !isCrystal
    );
    const s = 0.65 + rand() * 0.65;
    chunk.scale.set(s * (0.9 + rand() * 0.3), s * 0.72, s * (0.9 + rand() * 0.3));
    chunk.position.set(
      clamp(ix, -innerW * 0.45, innerW * 0.45, 0),
      iceBedY + 0.058 + (1 - Math.abs(iz) / (innerD * 0.5)) * 0.025 + rand() * 0.015,
      clamp(iz, -innerD * 0.42, innerD * 0.42, 0)
    );
    chunk.rotation.set(rand() * 1.4, rand() * Math.PI, rand() * 1.4);
    animGroup.add(chunk);
  }
  iceChunkGeo.dispose();
  iceCubeGeo.dispose();

  // 8. Plump Stylized Fish, Prawns & Lemon Wedges on the Ice Bed
  const fishBodyGeo = makeLatheProfile([
    [0, -0.155], [0.014, -0.145], [0.032, -0.10], [0.052, -0.02],
    [0.056, 0.05], [0.044, 0.11], [0.018, 0.145], [0, 0.155]
  ], lodSeg(12, 8), [0.56, 1.0, 1.0]);
  const fishTailGeo = makeBeveledExtrude(
    [[0, 0], [-0.055, 0.058], [-0.035, 0], [-0.055, -0.058]],
    0.012, 0.003, { axis: 'z', cornerRadius: 0.004, bevelSegments: 1 }
  );
  const fishFinGeo = makeBeveledExtrude(
    [[-0.035, 0], [0.035, 0], [0.010, 0.036], [-0.022, 0.028]],
    0.010, 0.002, { axis: 'z', cornerRadius: 0.003, bevelSegments: 1 }
  );
  const fishEyeGeo = new THREE.SphereGeometry(0.009, 8, 6);

  const buildStylizedFish = (namePrefix, species, posXYZ, rotXYZ, fishScale = 1.0) => {
    const fg = new THREE.Group();
    fg.name = namePrefix;
    const isSnapper = species === 'snapper';
    const bodyMat = isSnapper ? matFishCoral : matFishBlue;

    const body = makeMesh(`${namePrefix}_body`, fishBodyGeo, bodyMat);
    body.rotation.z = -Math.PI * 0.5;
    body.scale.set(isSnapper ? 1.15 : 0.92, isSnapper ? 0.88 : 1.08, isSnapper ? 1.18 : 0.96);
    fg.add(body);

    const belly = makeMesh(`${namePrefix}_belly`, fishBodyGeo, matFishBelly);
    belly.rotation.z = -Math.PI * 0.5;
    belly.scale.set(0.72, isSnapper ? 0.78 : 0.95, 0.80);
    belly.position.set(0.005, -0.014, 0);
    fg.add(belly);

    const tail = makeMesh(`${namePrefix}_tail`, fishTailGeo, bodyMat);
    tail.position.set(-0.135 * (isSnapper ? 0.88 : 1.08), 0, 0);
    fg.add(tail);

    const dorsal = makeMesh(`${namePrefix}_dorsal`, fishFinGeo, bodyMat);
    dorsal.position.set(-0.01, 0.044 * (isSnapper ? 1.15 : 0.95), 0);
    fg.add(dorsal);

    for (const sz of [-1, 1]) {
      const eye = makeMesh(`${namePrefix}_eye_${sz > 0 ? 'l' : 'r'}`, fishEyeGeo, matEye, false);
      eye.position.set(0.095 * (isSnapper ? 0.88 : 1.08), 0.014, sz * 0.022);
      fg.add(eye);
    }

    fg.scale.setScalar(fishScale);
    fg.position.set(posXYZ[0], posXYZ[1], posXYZ[2]);
    fg.rotation.set(rotXYZ[0], rotXYZ[1], rotXYZ[2]);
    animGroup.add(fg);
    return fg;
  };

  if (fishStockLevel !== 'ice_only') {
    const fishSlots = fishStockLevel === 'abundant'
      ? [
          ['mackerel', -0.38, 0.05, 0.25, 1.05],
          ['mackerel', -0.22, -0.06, 0.35, 1.00],
          ['mackerel', -0.06, 0.08, 0.18, 1.10],
          ['snapper', 0.12, -0.04, -0.24, 1.02],
          ['snapper', 0.28, 0.07, -0.32, 0.98],
          ['mackerel', 0.40, -0.08, -0.18, 0.94],
          ['snapper', -0.30, -0.24, 0.45, 0.88],
          ['mackerel', 0.06, -0.25, -0.10, 0.92]
        ]
      : [
          ['mackerel', -0.32, 0.04, 0.25, 1.05],
          ['mackerel', -0.10, -0.05, 0.18, 1.08],
          ['snapper', 0.14, 0.05, -0.25, 1.02],
          ['snapper', 0.34, -0.06, -0.30, 0.96]
        ];

    fishSlots.forEach(([sp, uX, uZ, yaw, sc], idx) => {
      const fx = uX * innerW;
      const fz = uZ * innerD;
      buildStylizedFish(
        `display_fish_${idx + 1}`,
        sp,
        [fx, iceBedY + 0.088, fz],
        [0.42 + (rand() - 0.5) * 0.12, yaw, (rand() - 0.5) * 0.14],
        sc
      );
    });

    // Coral prawns & bright lemon wedges for 10% color pop
    const prawnGeo = makeTaperedTube(
      [[0, 0, 0], [0.032, 0.012, 0.012], [0.048, 0.002, 0.038], [0.030, -0.008, 0.058]],
      [0.016, 0.014, 0.010, 0.004],
      10,
      8
    );
    const lemonGeo = new THREE.CylinderGeometry(0.032, 0.032, 0.012, 10, 1, false, 0, Math.PI);
    const garnishPositions = [
      [-0.36, 0.26], [-0.14, 0.28], [0.18, 0.26], [0.36, 0.24]
    ];
    garnishPositions.forEach(([uX, uZ], idx) => {
      const prawn = makeMesh(`display_prawn_${idx + 1}`, prawnGeo, matPrawn);
      prawn.position.set(uX * innerW, iceBedY + 0.086, uZ * innerD);
      prawn.rotation.set(0.15, idx * 1.15, 0.1);
      animGroup.add(prawn);

      const lemon = makeMesh(`display_lemon_${idx + 1}`, lemonGeo, matLemon);
      lemon.position.set((uX + 0.06) * innerW, iceBedY + 0.088, (uZ - 0.08) * innerD);
      lemon.rotation.set(0.4, idx * 0.9, 0.25);
      animGroup.add(lemon);
    });
    prawnGeo.dispose();
    lemonGeo.dispose();
  }

  // Optional Left-Side Wooden Catch Crate on Boardwalk Plinth (Hero Asymmetry in Abundant Mode)
  if (fishStockLevel === 'abundant') {
    const crateW = 0.30;
    const crateH = 0.22;
    const crateD = 0.28;
    const crateX = -(L.counterW * 0.5 + 0.20);
    const crateZ = 0.12;
    const crateGeo = makeRecessedPanel(crateW, crateH, crateD, 0.024, crateH * 0.72, 0.006, { upAxis: '+y' });
    const crateMesh = markNamedPart(makeMesh('side_catch_crate', crateGeo, matWood));
    crateMesh.position.set(crateX, L.plinthH + 0.004 + crateH * 0.5, crateZ);
    crateMesh.rotation.y = 0.14;
    animGroup.add(crateMesh);
    crateGeo.dispose();

    const crateIceGeo = makeSmoothBlob(0.11, {
      wSeg: 10, hSeg: 6, amp: 0.08, freq: 3.0, scaleX: 1.05, scaleY: 0.42, scaleZ: 0.95, seed: 31
    });
    const crateIce = makeMesh('side_crate_ice', crateIceGeo, matIceOpaque);
    crateIce.position.set(crateX, L.plinthH + 0.004 + crateH * 0.72, crateZ);
    animGroup.add(crateIce);
    crateIceGeo.dispose();

    buildStylizedFish('crate_fish_1', 'mackerel', [crateX - 0.02, L.plinthH + crateH + 0.015, crateZ + 0.02], [0.55, 0.45, 0.22], 0.84);
    buildStylizedFish('crate_fish_2', 'snapper', [crateX + 0.04, L.plinthH + crateH + 0.02, crateZ - 0.03], [0.48, -0.65, -0.18], 0.80);
  }

  fishBodyGeo.dispose();
  fishTailGeo.dispose();
  fishFinGeo.dispose();
  fishEyeGeo.dispose();

  // 9. Canopy Frame, Striped Scalloped Awning, Hanging Fish Sign & Harbor Lantern
  const buildHarborLantern = (parentNode, posXYZ, isHanging) => {
    const lg = new THREE.Group();
    lg.name = 'harbor_brass_lantern';
    lg.position.set(posXYZ[0], posXYZ[1], posXYZ[2]);

    const capGeo = makeLatheProfile([
      [0, 0], [0.068, 0.004], [0.056, 0.022], [0.032, 0.050], [0.018, 0.062], [0, 0.066]
    ], lodSeg(12, 8));
    const cap = makeMesh('lantern_cap', capGeo, matBrass);
    cap.position.set(0, 0.135, 0);
    lg.add(cap);
    capGeo.dispose();

    const baseGeo = makeLatheProfile([
      [0, 0], [0.058, 0], [0.064, 0.014], [0.054, 0.030], [0, 0.032]
    ], lodSeg(12, 8));
    const base = makeMesh('lantern_base', baseGeo, matBrass);
    base.position.set(0, 0, 0);
    lg.add(base);
    baseGeo.dispose();

    const globeGeo = makeLatheProfile([
      [0, 0.026], [0.044, 0.030], [0.054, 0.082], [0.044, 0.136], [0, 0.140]
    ], lodSeg(12, 8));
    const globe = makeMesh('lantern_glass_globe', globeGeo, matGlass, false);
    lg.add(globe);
    globeGeo.dispose();

    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.026, 0)));
    const core = markNamedPart(makeMesh('lantern_flame_core', coreGeo, matLanternCore, false));
    core.position.set(0, 0.084, 0);
    core.scale.set(0.85, 1.35, 0.85);
    lg.add(core);
    coreGeo.dispose();

    for (let i = 0; i < 4; i++) {
      const a = (i * Math.PI) * 0.5 + Math.PI * 0.25;
      const cx = Math.cos(a) * 0.055;
      const cz = Math.sin(a) * 0.055;
      makeStrutBetween(
        `lantern_cage_bar_${i + 1}`,
        [cx, 0.026, cz],
        [cx, 0.142, cz],
        0.005,
        matBrass,
        { embed: 0.006, radialSeg: 6, parent: lg }
      );
    }

    if (isHanging) {
      const ring = makeMesh('lantern_hang_ring', new THREE.TorusGeometry(0.018, 0.004, 6, 12), matIron);
      ring.position.set(0, 0.214, 0);
      lg.add(ring);
    }

    parentNode.add(lg);
    return lg;
  };

  let canopyGroup = null;
  if (hasAwningCanopy) {
    canopyGroup = new THREE.Group();
    canopyGroup.name = 'stall_canopy_assembly';
    animGroup.add(canopyGroup);

    // 4 Timber Canopy Posts (stepped inward vs pilasters to eliminate coplanar Z-fighting)
    const frontPostH = L.roofFrontY - L.counterTopY + 0.06;
    const rearPostH = L.roofRearY - L.counterTopY + 0.06;
    const frontPostGeo = makeRoundedBox(L.canopyPostW, frontPostH, L.canopyPostW, 0.010, 1, 2.5);
    const rearPostGeo = makeRoundedBox(L.canopyPostW, rearPostH, L.canopyPostW, 0.010, 1, 2.5);

    for (const sx of [-1, 1]) {
      const fPost = makeMesh(`canopy_post_front_${sx > 0 ? 'l' : 'r'}`, frontPostGeo, matWoodDark);
      fPost.position.set(sx * L.postX, L.counterTopY - 0.04 + frontPostH * 0.5, L.postZ);
      canopyGroup.add(fPost);

      const rPost = makeMesh(`canopy_post_rear_${sx > 0 ? 'l' : 'r'}`, rearPostGeo, matWoodDark);
      rPost.position.set(sx * L.postX, L.counterTopY - 0.04 + rearPostH * 0.5, -L.postZ);
      canopyGroup.add(rPost);

      // Sloped side rafters
      makeStrutBetween(
        `canopy_rafter_${sx > 0 ? 'l' : 'r'}`,
        [sx * L.postX, L.roofRearY, -L.postZ],
        [sx * L.postX, L.roofFrontY, L.postZ],
        0.028,
        matWoodDark,
        { embed: 0.025, radialSeg: 8, parent: canopyGroup }
      );

      // Front knee braces
      makeStrutBetween(
        `canopy_brace_${sx > 0 ? 'l' : 'r'}`,
        [sx * L.postX, L.roofFrontY - 0.28, L.postZ],
        [sx * (L.postX - 0.26), L.roofFrontY - 0.02, L.postZ],
        0.020,
        matWood,
        { embed: 0.018, radialSeg: 8, parent: canopyGroup }
      );
    }
    frontPostGeo.dispose();
    rearPostGeo.dispose();

    // Front & rear header beams
    const headerGeo = makeRoundedBox(L.counterW + 0.08, 0.058, 0.056, 0.010, 1, 2.5);
    const frontHeader = makeMesh('canopy_front_header', headerGeo, matWoodDark);
    frontHeader.position.set(0, L.roofFrontY - 0.01, L.postZ);
    canopyGroup.add(frontHeader);

    const rearHeader = makeMesh('canopy_rear_header', headerGeo, matWoodDark);
    rearHeader.position.set(0, L.roofRearY - 0.01, -L.postZ);
    canopyGroup.add(rearHeader);
    headerGeo.dispose();

    // Striped Scalloped Awning Roof
    const awningW = L.counterW + 0.34;
    const awningD = L.counterD + 0.44;
    const roofPitch = Math.atan2(L.roofFrontY - L.roofRearY, L.postZ * 2);
    const roofMidY = (L.roofFrontY + L.roofRearY) * 0.5 + 0.055;
    const stripeCount = Math.max(7, Math.round(awningW * 4.5) | 1);
    const stripeW = awningW / stripeCount;

    const awningGroup = new THREE.Group();
    awningGroup.name = 'striped_market_awning';
    awningGroup.position.set(0, roofMidY, 0.02);
    awningGroup.rotation.x = -roofPitch;
    canopyGroup.add(awningGroup);

    const stripeGeo = makeRoundedBox(stripeW - 0.004, 0.044, awningD, 0.012, 1, 2.4);
    const scallopGeo = new THREE.CylinderGeometry(stripeW * 0.48, stripeW * 0.48, 0.024, 10, 1, false, 0, Math.PI);
    for (let i = 0; i < stripeCount; i++) {
      const sx = -awningW * 0.5 + stripeW * (i + 0.5);
      const matS = i % 2 === 0 ? matAwningA : matAwningB;
      const strip = makeMesh(`awning_stripe_${i + 1}`, stripeGeo, matS);
      strip.position.set(sx, 0, 0);
      awningGroup.add(strip);

      const flap = makeMesh(`awning_scallop_${i + 1}`, scallopGeo, matS);
      flap.rotation.set(Math.PI * 0.5, 0, Math.PI);
      flap.position.set(sx, -0.024, awningD * 0.5 - 0.016);
      awningGroup.add(flap);
    }
    stripeGeo.dispose();
    scallopGeo.dispose();

    // Hanging Wooden Harbor Fish Signboard (Bridged with Twin Iron Chains)
    const signW = clamp(L.counterW * 0.52, 0.72, 1.05, 0.88);
    const signH = 0.22;
    const signY = L.roofFrontY - 0.24;
    const signZ = L.postZ + 0.04;
    const signGeo = bakeConvexEdgeHighlight(makeRoundedBox(signW, signH, 0.036, 0.010, 1, 2.5));
    const signMesh = markNamedPart(makeMesh('hanging_fish_signboard', signGeo, matWood));
    signMesh.position.set(0, signY, signZ);
    canopyGroup.add(signMesh);
    signGeo.dispose();

    for (const sx of [-1, 1]) {
      makeStrutBetween(
        `sign_chain_${sx > 0 ? 'l' : 'r'}`,
        [sx * (signW * 0.36), L.roofFrontY - 0.02, L.postZ],
        [sx * (signW * 0.36), signY + signH * 0.46, signZ],
        0.008,
        matIron,
        { embed: 0.012, radialSeg: 6, parent: canopyGroup }
      );
    }

    const matSignDecal = makeCanvasDecal('mat_harbor_sign_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#2B3E52';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#E0AE52';
      ctx2d.lineWidth = 8;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.font = 'bold 56px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('HARBOR FISH STALL', w * 0.5, h * 0.52, w - 56);
    }, { width: 512, height: 160, roughness: 0.55, metalness: 0.08, transparent: false });

    mountSurfaceDecal('hanging_sign_front_text', signMesh, matSignDecal, [signW - 0.05, signH - 0.04], {
      face: '+z',
      surfaceOffset: 0.0045,
      parent: canopyGroup
    });
    mountSurfaceDecal('hanging_sign_back_text', signMesh, matSignDecal, [signW - 0.05, signH - 0.04], {
      face: '-z',
      surfaceOffset: 0.0045,
      parent: canopyGroup
    });

    // Wrought-Iron Hook Arm + Hanging Brass Harbor Lantern (Right Front Canopy Post)
    const hookArmGeo = makeTaperedTube(
      [
        [L.postX, L.roofFrontY - 0.24, L.postZ],
        [L.postX + 0.14, L.roofFrontY - 0.20, L.postZ + 0.06],
        [L.postX + 0.22, L.roofFrontY - 0.24, L.postZ + 0.10]
      ],
      [0.012, 0.010, 0.008],
      10,
      8
    );
    const hookArm = makeMesh('lantern_hook_arm', hookArmGeo, matIron);
    canopyGroup.add(hookArm);
    hookArmGeo.dispose();

    buildHarborLantern(canopyGroup, [L.postX + 0.22, L.roofFrontY - 0.46, L.postZ + 0.10], true);
  } else {
    // Open-air tabletop brass harbor lantern on right trough rim so nightMode always glows
    buildHarborLantern(animGroup, [L.troughW * 0.5 - 0.08, L.troughTopY - 0.004, L.troughD * 0.5 - 0.08], false);
  }

  // 10. Strongly-Bound Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, iceBedY + 0.11, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.counterTopY - 0.06, -(L.counterD * 0.5 + 0.10)], [0, Math.PI, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [-innerW * 0.30, iceBedY + 0.10, 0.04], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_2', animGroup, [innerW * 0.30, iceBedY + 0.10, 0.04], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider([plinthMesh, counterMesh, troughMesh], {
    name: 'col_stall_counter',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (canopyGroup) {
    addAutoCollider(canopyGroup, {
      name: 'col_stall_canopy',
      type: 'box',
      parentNode: animGroup,
      layer: 'architecture'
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