// Asset: pier_tackle_bait_station | Pack: fishing_cozy | OpenPoly3D V1.0 Recipe
// Articulated wooden pier tackle & bait station with hinged bait-well lid, sliding tackle drawer, fold-down prep leaf, and swinging brass pier lantern.
export const meta = {
  id: 'pier_tackle_bait_station',
  name: 'Articulated Wooden Pier Tackle & Bait Station',
  pack: 'fishing_cozy',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.92,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'crafting_station', 'customizable_colorway'],
  sceneTags: ['pier', 'fishing', 'tackle', 'bait', 'harbor', 'cozy', 'workbench', 'wood'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside hollow insulated bait well for chilled bait, fish catches, or ice packs',
    top_stack: 'Top center of hinged bait-well lid for tackle boxes or small coastal props',
    slot_1: 'Right countertop fillet and bait prep area for tools, buckets, or catches',
    slot_2: 'Inside sliding tackle drawer for lures, bobbers, or small pickups'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'weathered_cedar',
      options: ['weathered_cedar', 'harbor_pine', 'navy_wharf']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    stationWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.28,
      min: 1.05,
      max: 1.55,
      step: 0.05
    },
    hasOverheadRack: {
      type: 'boolean',
      group: 'structure',
      default: true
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
      label: 'Weathered Cedar Pier Station',
      values: { colorway: 'weathered_cedar', accentColor: '', stationWidth: 1.28, hasOverheadRack: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Open-Top Bait Bench',
      values: { colorway: 'harbor_pine', accentColor: '', stationWidth: 1.05, hasOverheadRack: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Navy Wharf Station',
      values: { colorway: 'navy_wharf', accentColor: '', stationWidth: 1.55, hasOverheadRack: true, openAmount: 0.7, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Lantern-Lit Night Pier',
      values: { colorway: 'navy_wharf', accentColor: '#FF9E2C', stationWidth: 1.35, hasOverheadRack: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Deployed Harbor Prep Bench',
      values: { colorway: 'harbor_pine', accentColor: '#00E5FF', stationWidth: 1.20, hasOverheadRack: false, openAmount: 0.8, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'wooden_pier_mooring_bollard',
    'cozy_wicker_fishing_creel',
    'harbor_wooden_rowboat',
    'pier_fish_weighing_scale'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeFlaredRoof, makeTaperedTube, makeSmoothBlob,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['weathered_cedar', 'harbor_pine', 'navy_wharf'], 'weathered_cedar');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const stationWidth = clamp(options.stationWidth, 1.05, 1.55, 1.28);
  const hasOverheadRack = options.hasOverheadRack !== undefined ? Boolean(options.hasOverheadRack) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, stationWidth, hasOverheadRack, openAmount, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    weathered_cedar: {
      wood: '#9A6B43', woodDark: '#6A4629', board: '#C99B66',
      paint: '#3B6E7A', awning: '#B9473A', brass: '#D6A44B',
      iron: '#39404A', tin: '#A8B6C2', rope: '#C9B182',
      glow: '#FF9E2C', floatRed: '#D43F3A', floatCream: '#F7EEDB', lureAlt: '#2F9AD6'
    },
    harbor_pine: {
      wood: '#B48452', woodDark: '#7C5633', board: '#D8B480',
      paint: '#3D7A57', awning: '#D47B34', brass: '#DDA94E',
      iron: '#3E454E', tin: '#B3C0CB', rope: '#D5BE90',
      glow: '#FFB347', floatRed: '#E04B44', floatCream: '#FFF6E5', lureAlt: '#38B2AC'
    },
    navy_wharf: {
      wood: '#7E5A3E', woodDark: '#4E3726', board: '#BA9468',
      paint: '#2C4D72', awning: '#274464', brass: '#E2B354',
      iron: '#2E343D', tin: '#9EAEC0', rope: '#C5AF84',
      glow: '#FF9E2C', floatRed: '#CF3A4A', floatCream: '#F2ECE1', lureAlt: '#00C4D4'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.weathered_cedar;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const baseW = stationWidth * S;
  const baseD = 0.62 * S;
  const footH = 0.036 * S;
  const postW = 0.076 * S;
  const counterY = 0.84 * S;
  const counterThick = 0.044 * S;
  const counterTopY = counterY + counterThick * 0.5;
  const shelfY = 0.24 * S;
  const cabH = 0.30 * S;
  const cabY = counterY - counterThick * 0.5 - cabH * 0.5;
  const wellW = baseW * 0.39;
  const wellD = baseD * 0.72;
  const wellH = cabH - 0.02 * S;
  const wellX = -baseW * 0.19;
  const wellZ = 0.03 * S;
  const lidThick = 0.030 * S;
  const lidHingeY = counterTopY + 0.008 * S;
  const lidHingeZ = wellZ - wellD * 0.5;
  const drawerW = baseW * 0.38;
  const drawerH = cabH * 0.64;
  const drawerD = baseD * 0.74;
  const drawerX = baseW * 0.21;
  const drawerY = cabY;
  const drawerSlideMax = 0.26 * S;
  const leafW = 0.32 * S;
  const leafD = baseD * 0.82;
  const leafThick = 0.032 * S;
  const gantryH = 0.96 * S;
  const gantryTopY = counterTopY + gantryH;
  const gantryPostX = baseW * 0.5 - postW * 0.56;
  const gantryPostZ = -baseD * 0.5 + postW * 0.56;
  const sm = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    S, baseW, baseD, footH, postW, counterY, counterThick, counterTopY,
    shelfY, cabH, cabY, wellW, wellD, wellH, wellX, wellZ,
    lidThick, lidHingeY, lidHingeZ,
    drawerW, drawerH, drawerD, drawerX, drawerY, drawerSlideMax,
    leafW, leafD, leafThick, gantryH, gantryTopY, gantryPostX, gantryPostZ, sm,
    hasOverheadRack: hasOverheadRack ? 1 : 0
  });

  const matWood = makeMat('mat_pier_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.02, weathering: 'subtle'
  });
  const matWoodDark = makeMat('mat_pier_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.80, metalness: 0.02, weathering: 'subtle'
  });
  const matBoard = makeMat('mat_cutting_board', 'wood_natural', {
    color: pal.board, roughness: 0.68, metalness: 0.02
  });
  const matPaint = makeMat('mat_harbor_paint', 'secondary_trim', {
    color: pal.paint, roughness: 0.62, metalness: 0.04, weathering: 'subtle'
  });
  const matAwning = makeMat('mat_awning_cloth', 'cloth_accent', {
    color: pal.awning, roughness: 0.84, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matRope = makeMat('mat_hemp_rope', 'cloth_accent', {
    color: pal.rope, roughness: 0.88, metalness: 0.0, microKind: 'woven_basket'
  });
  const matBrass = makeMat('mat_pier_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.92
  });
  const matIron = makeMat('mat_pier_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.36, metalness: 0.54, hdrMetalness: 0.86
  });
  const matTin = makeMat('mat_galv_tin', 'metal_hardware', {
    color: pal.tin, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
  });
  const matIce = makeMat('mat_bait_ice', 'glass_clear', {
    color: '#D8F3FF', roughness: 0.14, metalness: 0.08, transparent: true, opacity: 0.72, depthWrite: false, side: THREE.FrontSide
  });
  const matFloatRed = makeMat('mat_float_red', 'primary_surface', {
    color: pal.floatRed, roughness: 0.26, metalness: 0.08
  });
  const matFloatCream = makeMat('mat_float_cream', 'primary_surface', {
    color: pal.floatCream, roughness: 0.30, metalness: 0.05
  });
  const matLureAlt = makeMat('mat_lure_alt', 'primary_surface', {
    color: pal.lureAlt, roughness: 0.22, metalness: 0.18
  });
  const matLanternGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#FFF4DC', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.38, depthWrite: false, side: THREE.FrontSide
  });
  const matLanternCore = makeMat('mat_lantern_core', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.weathered_cedar;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_pier_wood) matByName.mat_pier_wood.color.set(p.wood);
    if (matByName.mat_pier_wood_dark) matByName.mat_pier_wood_dark.color.set(p.woodDark);
    if (matByName.mat_cutting_board) matByName.mat_cutting_board.color.set(p.board);
    if (matByName.mat_harbor_paint) matByName.mat_harbor_paint.color.set(p.paint);
    if (matByName.mat_awning_cloth) matByName.mat_awning_cloth.color.set(p.awning);
    if (matByName.mat_hemp_rope) matByName.mat_hemp_rope.color.set(p.rope);
    if (matByName.mat_pier_brass) matByName.mat_pier_brass.color.set(p.brass);
    if (matByName.mat_pier_iron) matByName.mat_pier_iron.color.set(p.iron);
    if (matByName.mat_galv_tin) matByName.mat_galv_tin.color.set(p.tin);
    if (matByName.mat_float_red) matByName.mat_float_red.color.set(p.floatRed);
    if (matByName.mat_float_cream) matByName.mat_float_cream.color.set(p.floatCream);
    if (matByName.mat_lure_alt) matByName.mat_lure_alt.color.set(p.lureAlt);
    if (matByName.mat_lantern_core) {
      matByName.mat_lantern_core.color.set(gHex);
      setDayEmissive(matByName.mat_lantern_core, gHex, 0.22);
      setNightEmissive(matByName.mat_lantern_core, gHex, 1.55);
    }
    if (matByName.mat_harbor_sign_decal) {
      setDayEmissive(matByName.mat_harbor_sign_decal, '#000000', 0.0);
      setNightEmissive(matByName.mat_harbor_sign_decal, gHex, 0.28);
    }
  });

  // 1. Primary Timber Frame, Iron Foot-Shoes, Lower Slatted Shelf & Back Cross-Bracing
  const legH = L.counterY - L.counterThick * 0.5 - L.footH;
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW * 1.24, L.footH, L.postW * 1.24, 0.008 * S, 1, 2.8));
  const legGeo = makeRoundedBox(L.postW, legH + 0.016 * S, L.postW, 0.010 * S, 2, L.sm);
  const boltGeo = new THREE.SphereGeometry(0.009 * S, 7, 5);

  const postPosX = L.baseW * 0.5 - L.postW * 0.56;
  const postPosZ = L.baseD * 0.5 - L.postW * 0.56;

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`pier_foot_${tag}`, footGeo, matIron);
      foot.position.set(sx * postPosX, L.footH * 0.5, sz * postPosZ);
      animGroup.add(foot);

      const leg = makeMesh(`pier_leg_${tag}`, legGeo, matWoodDark);
      leg.position.set(sx * postPosX, L.footH + legH * 0.5, sz * postPosZ);
      animGroup.add(leg);

      const bolt = makeMesh(`pier_foot_bolt_${tag}`, boltGeo, matBrass);
      bolt.position.set(sx * postPosX, L.footH * 0.65, sz * (postPosZ + L.postW * 0.58));
      animGroup.add(bolt);
    }
  }
  footGeo.dispose();
  legGeo.dispose();
  boltGeo.dispose();

  const railFrontGeo = makeRoundedBox(L.baseW - L.postW * 1.4, 0.048 * S, 0.036 * S, 0.007 * S, 1, L.sm);
  const railSideGeo = makeRoundedBox(0.036 * S, 0.048 * S, L.baseD - L.postW * 1.4, 0.007 * S, 1, L.sm);
  for (const sz of [-1, 1]) {
    const rF = makeMesh(`shelf_rail_${sz > 0 ? 'f' : 'b'}`, railFrontGeo, matWoodDark);
    rF.position.set(0, L.shelfY - 0.022 * S, sz * (postPosZ - 0.008 * S));
    animGroup.add(rF);
  }
  for (const sx of [-1, 1]) {
    const rS = makeMesh(`shelf_rail_${sx > 0 ? 'l' : 'r'}`, railSideGeo, matWoodDark);
    rS.position.set(sx * (postPosX - 0.008 * S), L.shelfY - 0.022 * S, 0);
    animGroup.add(rS);
  }
  railFrontGeo.dispose();
  railSideGeo.dispose();

  const slatCount = 5;
  const slatSpanD = L.baseD - L.postW * 1.45;
  const slatD = (slatSpanD / slatCount) * 0.84;
  const slatGeo = makeRoundedBox(L.baseW - L.postW * 1.55, 0.022 * S, slatD, 0.005 * S, 1, L.sm);
  for (let i = 0; i < slatCount; i++) {
    const frac = (i + 0.5) / slatCount - 0.5;
    const slat = makeMesh(`shelf_slat_${i + 1}`, slatGeo, matWood);
    slat.position.set(0, L.shelfY + 0.008 * S, frac * slatSpanD);
    slat.rotation.set((rand() - 0.5) * 0.022, 0, (rand() - 0.5) * 0.014);
    animGroup.add(slat);
  }
  slatGeo.dispose();

  // Back & side structural X-bracing for rich back_34 silhouette
  const braceY0 = L.shelfY + 0.02 * S;
  const braceY1 = L.cabY - L.cabH * 0.44;
  animGroup.add(makeStrutBetween('back_brace_1', [-postPosX, braceY0, -postPosZ], [postPosX, braceY1, -postPosZ], 0.018 * S, matWoodDark, { embed: 0.02 * S, radialSeg: 6 }));
  animGroup.add(makeStrutBetween('back_brace_2', [postPosX, braceY0, -postPosZ], [-postPosX, braceY1, -postPosZ], 0.018 * S, matWoodDark, { embed: 0.02 * S, radialSeg: 6 }));
  for (const sx of [-1, 1]) {
    animGroup.add(makeStrutBetween(`side_brace_${sx > 0 ? 'l' : 'r'}`, [sx * postPosX, braceY0, -postPosZ], [sx * postPosX, braceY1, postPosZ], 0.016 * S, matWoodDark, { embed: 0.02 * S, radialSeg: 6 }));
  }

  // 2. Under-Counter Cabinet Shell, Hollow Bait-Well Cavity & Countertop Frame
  const cabBodyW = L.baseW - L.postW * 1.15;
  const cabBodyD = L.baseD - L.postW * 1.15;
  const leftTubOuterGeo = makeRecessedPanel(L.wellW + 0.06 * S, L.cabH, cabBodyD, 0.036 * S, L.cabH * 0.78, 0.010 * S, { upAxis: '+y' });
  const leftTubMesh = markNamedPart(makeMesh('bait_well_housing', leftTubOuterGeo, matPaint));
  leftTubMesh.position.set(L.wellX, L.cabY, 0);
  animGroup.add(leftTubMesh);
  leftTubOuterGeo.dispose();

  const tinLinerGeo = makeRecessedPanel(L.wellW, L.wellH, L.wellD, 0.022 * S, L.wellH * 0.76, 0.006 * S, { upAxis: '+y' });
  const tinLiner = markNamedPart(makeMesh('bait_well_liner', tinLinerGeo, matTin));
  tinLiner.position.set(L.wellX, L.cabY + 0.016 * S, L.wellZ);
  animGroup.add(tinLiner);
  tinLinerGeo.dispose();

  const rightBayW = L.drawerW + 0.072 * S;
  const rightBayGeo = makeRecessedPanel(rightBayW, L.cabH, cabBodyD, 0.032 * S, cabBodyD * 0.78, 0.010 * S, { face: '+z' });
  const rightBayMesh = markNamedPart(makeMesh('drawer_cabinet_bay', rightBayGeo, matPaint));
  rightBayMesh.position.set(L.drawerX, L.cabY, 0);
  animGroup.add(rightBayMesh);
  rightBayGeo.dispose();

  // Countertop planks around the left hollow bait-well opening (zero Z-fighting over the cavity)
  const counterRightW = L.baseW * 0.5 - (L.wellX + L.wellW * 0.5);
  const counterRightGeo = makeRoundedBox(counterRightW + 0.02 * S, L.counterThick, L.baseD + 0.02 * S, 0.010 * S, 2, L.sm);
  const counterRight = markNamedPart(makeMesh('countertop_right_deck', counterRightGeo, matWood));
  counterRight.position.set(L.baseW * 0.5 - counterRightW * 0.5 + 0.01 * S, L.counterY, 0);
  animGroup.add(counterRight);
  counterRightGeo.dispose();

  const leftEdgeW = (L.wellX - L.wellW * 0.5) - (-L.baseW * 0.5);
  const counterLeftRimGeo = makeRoundedBox(Math.max(0.06 * S, leftEdgeW + 0.01 * S), L.counterThick, L.baseD + 0.02 * S, 0.009 * S, 2, L.sm);
  const counterLeftRim = makeMesh('countertop_left_rim', counterLeftRimGeo, matWood);
  counterLeftRim.position.set(-L.baseW * 0.5 + Math.max(0.06 * S, leftEdgeW + 0.01 * S) * 0.5 - 0.01 * S, L.counterY, 0);
  animGroup.add(counterLeftRim);
  counterLeftRimGeo.dispose();

  const frontRimD = (L.baseD * 0.5 + 0.01 * S) - (L.wellZ + L.wellD * 0.5);
  const rearRimD = (L.wellZ - L.wellD * 0.5) - (-L.baseD * 0.5 - 0.01 * S);
  const frontRimGeo = makeRoundedBox(L.wellW + 0.02 * S, L.counterThick, Math.max(0.05 * S, frontRimD), 0.008 * S, 1, L.sm);
  const frontRim = makeMesh('countertop_well_front_rim', frontRimGeo, matWood);
  frontRim.position.set(L.wellX, L.counterY, L.wellZ + L.wellD * 0.5 + Math.max(0.05 * S, frontRimD) * 0.5);
  animGroup.add(frontRim);
  frontRimGeo.dispose();

  const rearRimGeo = makeRoundedBox(L.wellW + 0.02 * S, L.counterThick, Math.max(0.05 * S, rearRimD), 0.008 * S, 1, L.sm);
  const rearRim = makeMesh('countertop_well_rear_rim', rearRimGeo, matWood);
  rearRim.position.set(L.wellX, L.counterY, L.wellZ - L.wellD * 0.5 - Math.max(0.05 * S, rearRimD) * 0.5);
  animGroup.add(rearRim);
  rearRimGeo.dispose();

  // Interior Bait-Well Contents: crushed ice bed + stylized chilled bait fish
  const iceBedGeo = makeSmoothBlob(L.wellW * 0.36, {
    wSeg: 10, hSeg: 7, amp: 0.12, freq: 3.6, scaleX: 1.15, scaleY: 0.28, scaleZ: 0.85, seed: 19
  });
  const iceBed = makeMesh('bait_well_ice_bed', iceBedGeo, matIce, false);
  iceBed.position.set(L.wellX, L.cabY - L.wellH * 0.14, L.wellZ);
  animGroup.add(iceBed);
  iceBedGeo.dispose();

  const fishBodyGeo = makeLatheProfile([
    [0, -0.08 * S], [0.022 * S, -0.055 * S], [0.028 * S, 0.0], [0.018 * S, 0.055 * S], [0.008 * S, 0.075 * S], [0, 0.085 * S]
  ], lodSeg(10, 8), [0.65, 1.0, 1.0]);
  const fishTailGeo = makeBeveledExtrude(
    [[0, 0], [0.024 * S, 0.032 * S], [0.006 * S, 0.014 * S], [-0.024 * S, 0.032 * S]],
    0.008 * S, 0.002 * S, { axis: 'z' }
  );
  for (const [fi, fx, fz, fyaw] of [[1, -0.06, 0.04, 0.55], [2, 0.05, -0.03, -0.72]]) {
    const fGrp = K.makeGroup(`bait_fish_${fi}`);
    fGrp.position.set(L.wellX + fx * S, L.cabY - L.wellH * 0.02, L.wellZ + fz * S);
    fGrp.rotation.set(0, fyaw, Math.PI * 0.5);
    const fb = makeMesh(`bait_fish_body_${fi}`, fishBodyGeo, matTin);
    const ft = makeMesh(`bait_fish_tail_${fi}`, fishTailGeo, matLureAlt);
    ft.position.set(0, 0.072 * S, 0);
    fGrp.add(fb, ft);
    animGroup.add(fGrp);
  }
  fishBodyGeo.dispose();
  fishTailGeo.dispose();

  // 3. Articulated Hinged Bait-Well Lid (Zeroed lid_pivot at rear rim, full-arc clearance)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [L.wellX, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-75, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.18, 0, 0] });

  const lidSlabGeo = makeRoundedBox(L.wellW + 0.048 * S, L.lidThick, L.wellD + 0.044 * S, 0.008 * S, 2, L.sm);
  const lidSlab = markNamedPart(makeMesh('bait_well_lid', lidSlabGeo, matBoard));
  lidSlab.position.set(0, L.lidThick * 0.5, (L.wellD + 0.044 * S) * 0.5 - 0.012 * S);
  lidOffset.add(lidSlab);
  lidSlabGeo.dispose();

  const hingeStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.014 * S, 0.078 * S, 0.004 * S, 1, 2.8));
  const hingePinGeo = new THREE.CylinderGeometry(0.009 * S, 0.009 * S, 0.042 * S, 8);
  for (const [hi, hx] of [[1, -L.wellW * 0.32], [2, L.wellW * 0.32]]) {
    const strap = makeMesh(`lid_hinge_strap_${hi}`, hingeStrapGeo, matBrass);
    strap.position.set(hx, L.lidThick + 0.005 * S, 0.034 * S);
    lidOffset.add(strap);

    const pin = makeMesh(`lid_hinge_pin_${hi}`, hingePinGeo, matIron);
    pin.rotation.z = Math.PI * 0.5;
    pin.position.set(hx, 0.004 * S, 0);
    lidPivot.add(pin);
  }
  hingeStrapGeo.dispose();
  hingePinGeo.dispose();

  const lidHandleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.018 * S, 0.024 * S, 0.006 * S, 1, 2.6));
  const lidHandle = makeMesh('lid_front_handle', lidHandleGeo, matBrass);
  lidHandle.position.set(0, L.lidThick + 0.012 * S, L.wellD + 0.004 * S);
  lidOffset.add(lidHandle);
  lidHandleGeo.dispose();

  // Top-down detail: engraved fish-measuring ruler decal on bait-well lid
  const matRulerDecal = makeCanvasDecal('mat_fish_ruler_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#B88954';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#3B2512';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);
    ctx2d.fillStyle = '#2C1B0C';
    for (let t = 0; t <= 12; t++) {
      const x = 18 + (t / 12) * (w - 36);
      const tickH = t % 2 === 0 ? 22 : 12;
      ctx2d.fillRect(x - 1.5, 6, 3, tickH);
    }
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('10    20    30    40 CM', w * 0.5, h - 14, w - 24);
  }, { width: 256, height: 64, roughness: 0.66, metalness: 0.02 });
  mountSurfaceDecal('lid_fish_ruler_decal', lidSlab, matRulerDecal, [L.wellW * 0.84, 0.064 * S], {
    face: '+y',
    offsetUV: [0, -0.055 * S],
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  // 4. Articulated Sliding Tackle Drawer (prismatic_slide along +Z)
  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_tackle_pivot', animGroup, [L.drawerX, L.drawerY, 0], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    order: 'XYZ',
    axes: ['z'],
    limitsMeters: { z: [0, L.drawerSlideMax] },
    defaultOpenRatio: openAmount
  }));
  const drawerOffset = makeOffsetGroup(drawerPivot, 'drawer_tackle_offset', { rot: [0, 0, 0], pos: [0, 0, openAmount * L.drawerSlideMax] });

  const drawerBoxGeo = makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.018 * S, L.drawerH * 0.78, 0.006 * S, { upAxis: '+y' });
  const drawerBox = markNamedPart(makeMesh('tackle_drawer_box', drawerBoxGeo, matWood));
  drawerBox.position.set(0, 0, 0);
  drawerOffset.add(drawerBox);
  drawerBoxGeo.dispose();

  const drawerFaceGeo = makeRoundedBox(L.drawerW + 0.028 * S, L.drawerH + 0.024 * S, 0.024 * S, 0.007 * S, 2, L.sm);
  const drawerFace = makeMesh('tackle_drawer_face', drawerFaceGeo, matWoodDark);
  drawerFace.position.set(0, 0, L.drawerD * 0.5 + 0.008 * S);
  drawerOffset.add(drawerFace);
  drawerFaceGeo.dispose();

  const drawerPullGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.044 * S, 0.012 * S], [0.044 * S, 0.012 * S], [0.036 * S, -0.020 * S], [-0.036 * S, -0.020 * S]],
    0.022 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.006 * S }
  ));
  const drawerPull = makeMesh('tackle_drawer_pull', drawerPullGeo, matBrass);
  drawerPull.position.set(0, 0.006 * S, L.drawerD * 0.5 + 0.026 * S);
  drawerOffset.add(drawerPull);
  drawerPullGeo.dispose();

  // Drawer interior dividers + colorful bobbers & lures
  const divGeo = makeRoundedBox(0.012 * S, L.drawerH * 0.68, L.drawerD - 0.044 * S, 0.003 * S, 1, 2.6);
  const divMesh = makeMesh('tackle_drawer_divider', divGeo, matBoard);
  divMesh.position.set(0, -0.006 * S, 0);
  drawerOffset.add(divMesh);
  divGeo.dispose();

  const rBobber = 0.022 * S;
  const bobberTopGeo = new THREE.SphereGeometry(rBobber, lodSeg(10, 8), lodSeg(8, 6), 0, Math.PI * 2, 0, Math.PI * 0.52);
  const bobberBotGeo = new THREE.SphereGeometry(rBobber, lodSeg(10, 8), lodSeg(8, 6), 0, Math.PI * 2, Math.PI * 0.48, Math.PI * 0.52);
  for (const [bi, bx, bz] of [[1, -L.drawerW * 0.25, 0.06 * S], [2, -L.drawerW * 0.22, -0.04 * S], [3, L.drawerW * 0.22, 0.05 * S]]) {
    const bTop = makeMesh(`drawer_bobber_top_${bi}`, bobberTopGeo, matFloatRed);
    const bBot = makeMesh(`drawer_bobber_bot_${bi}`, bobberBotGeo, matFloatCream);
    const by = -L.drawerH * 0.14;
    bTop.position.set(bx, by, bz);
    bBot.position.set(bx, by, bz);
    drawerOffset.add(bTop, bBot);
  }
  bobberTopGeo.dispose();
  bobberBotGeo.dispose();

  // 5. Articulated Fold-Down Right Prep Leaf (side_leaf_pivot, flush top strap hinges — zero under-bracket clip!)
  const leafPivot = markNamedPart(mountPivotAtLocal('side_leaf_pivot', animGroup, [L.baseW * 0.5 + 0.012 * S, L.counterTopY - L.leafThick * 0.5, 0], {
    role: 'side_leaf_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-86, 0] },
    defaultOpenRatio: openAmount
  }));
  const leafFoldRad = -(1.0 - openAmount) * 1.44;
  const leafOffset = makeOffsetGroup(leafPivot, 'side_leaf_offset', { rot: [0, 0, leafFoldRad] });

  const leafGeo = makeRoundedBox(L.leafW, L.leafThick, L.leafD, 0.008 * S, 2, L.sm);
  const leafMesh = markNamedPart(makeMesh('fold_prep_leaf', leafGeo, matWood));
  leafMesh.position.set(L.leafW * 0.5 + 0.006 * S, 0, 0);
  leafOffset.add(leafMesh);
  leafGeo.dispose();

  const leafStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.010 * S, 0.026 * S, 0.003 * S, 1, 2.8));
  for (const [si, sz] of [[1, -L.leafD * 0.30], [2, L.leafD * 0.30]]) {
    const lStrap = makeMesh(`leaf_hinge_strap_${si}`, leafStrapGeo, matBrass);
    lStrap.position.set(0.036 * S, L.leafThick * 0.5 + 0.004 * S, sz);
    leafOffset.add(lStrap);
  }
  leafStrapGeo.dispose();

  // 6. Right Countertop Fillet Cutting Board, Fillet Knife & Bait Tin
  const boardW = Math.min(0.32 * S, counterRightW * 0.72);
  const boardD = 0.24 * S;
  const boardH = 0.022 * S;
  const boardX = L.drawerX - 0.02 * S;
  const boardZ = 0.04 * S;
  const boardGeo = makeRoundedBox(boardW, boardH, boardD, 0.007 * S, 2, L.sm);
  const cutBoard = markNamedPart(makeMesh('fillet_cutting_board', boardGeo, matBoard));
  cutBoard.position.set(boardX, L.counterTopY + boardH * 0.5 - 0.004 * S, boardZ);
  cutBoard.rotation.y = -0.06;
  animGroup.add(cutBoard);
  boardGeo.dispose();

  const knifeGripGeo = makeRoundedBox(0.095 * S, 0.018 * S, 0.022 * S, 0.006 * S, 1, 2.4);
  const knifeBladeGeo = makeBeveledExtrude(
    [[0, -0.011 * S], [0.125 * S, -0.008 * S], [0.145 * S, 0.006 * S], [0, 0.011 * S]],
    0.004 * S, 0.001 * S, { axis: 'y' }
  );
  const knifeGrp = K.makeGroup('fillet_knife');
  knifeGrp.position.set(boardX - 0.04 * S, L.counterTopY + boardH + 0.004 * S, boardZ + 0.045 * S);
  knifeGrp.rotation.y = 0.24;
  const kGrip = makeMesh('fillet_knife_grip', knifeGripGeo, matWoodDark);
  const kBlade = makeMesh('fillet_knife_blade', knifeBladeGeo, matTin);
  kBlade.position.set(0.045 * S, 0, 0);
  knifeGrp.add(kGrip, kBlade);
  animGroup.add(knifeGrp);
  knifeGripGeo.dispose();
  knifeBladeGeo.dispose();

  // Small brass-rimmed line spool on right rear corner of countertop
  const spoolGeo = makeLatheProfile([
    [0, 0], [0.036 * S, 0], [0.036 * S, 0.009 * S], [0.022 * S, 0.011 * S],
    [0.022 * S, 0.042 * S], [0.036 * S, 0.044 * S], [0.036 * S, 0.053 * S], [0, 0.053 * S]
  ], lodSeg(14, 10));
  const lineSpool = makeMesh('fishing_line_spool', spoolGeo, matRope);
  lineSpool.position.set(L.baseW * 0.5 - 0.095 * S, L.counterTopY - 0.003 * S, -L.baseD * 0.28);
  animGroup.add(lineSpool);
  spoolGeo.dispose();

  // 7. Lower Deck Props (Sum-of-Radii Spaced on Shelf): Live-Bait Bucket, Coiled Rope & Small Tackle Crate
  const rBucketBot = 0.105 * S;
  const rBucketTop = 0.132 * S;
  const bucketH = 0.23 * S;
  const bucketX = -L.baseW * 0.25;
  const bucketZ = 0.02 * S;
  const bucketGeo = makeLatheProfile([
    [0, 0], [rBucketBot, 0], [rBucketTop, bucketH], [rBucketTop - 0.012 * S, bucketH],
    [rBucketBot - 0.010 * S, 0.024 * S], [0, 0.024 * S]
  ], lodSeg(16, 12));
  const bucketMesh = markNamedPart(makeMesh('live_bait_bucket', bucketGeo, matTin));
  bucketMesh.position.set(bucketX, L.shelfY + 0.014 * S, bucketZ);
  animGroup.add(bucketMesh);
  bucketGeo.dispose();

  const hoopGeo = new THREE.TorusGeometry(rBucketTop * 0.94, 0.007 * S, 6, lodSeg(16, 12));
  const bucketHoop = makeMesh('live_bait_bucket_hoop', hoopGeo, matBrass);
  bucketHoop.rotation.x = Math.PI * 0.5;
  bucketHoop.position.set(bucketX, L.shelfY + 0.014 * S + bucketH * 0.78, bucketZ);
  animGroup.add(bucketHoop);
  hoopGeo.dispose();

  const bailPts = [
    [-rBucketTop, 0, 0], [-rBucketTop * 0.85, 0.09 * S, 0],
    [0, 0.135 * S, 0], [rBucketTop * 0.85, 0.09 * S, 0], [rBucketTop, 0, 0]
  ];
  const bailGeo = makeTaperedTube(bailPts, 0.006 * S, { tubularSeg: 12, radialSeg: 6 });
  const bucketBail = makeMesh('live_bait_bucket_bail', bailGeo, matIron);
  bucketBail.position.set(bucketX, L.shelfY + 0.014 * S + bucketH * 0.86, bucketZ);
  bucketBail.rotation.x = 0.65;
  animGroup.add(bucketBail);
  bailGeo.dispose();

  // Coiled Hemp Mooring Rope (spaced >= rBucketTop + rRopeOuter + 0.03 * S)
  const rRopeCoil = 0.088 * S;
  const rRopeTube = 0.020 * S;
  const ropeX = 0.04 * S;
  const ropeZ = 0.04 * S;
  const ropeRingGeo = new THREE.TorusGeometry(rRopeCoil, rRopeTube, 8, lodSeg(16, 12));
  for (let ri = 0; ri < 3; ri++) {
    const ring = makeMesh(`mooring_rope_coil_${ri + 1}`, ropeRingGeo, matRope);
    ring.rotation.x = Math.PI * 0.5;
    ring.position.set(ropeX + (ri === 2 ? 0.006 * S : 0), L.shelfY + 0.016 * S + rRopeTube + ri * rRopeTube * 1.65, ropeZ);
    animGroup.add(ring);
  }
  ropeRingGeo.dispose();

  // Right-side wooden supply crate on lower shelf
  const crateW = 0.24 * S;
  const crateH = 0.17 * S;
  const crateD = 0.22 * S;
  const crateX = L.baseW * 0.29;
  const crateZ = -0.02 * S;
  const crateGeo = makeRecessedPanel(crateW, crateH, crateD, 0.022 * S, crateH * 0.70, 0.007 * S, { upAxis: '+y' });
  const crateMesh = markNamedPart(makeMesh('lower_supply_crate', crateGeo, matWoodDark));
  crateMesh.position.set(crateX, L.shelfY + 0.014 * S + crateH * 0.5, crateZ);
  crateMesh.rotation.y = 0.08;
  animGroup.add(crateMesh);
  crateGeo.dispose();

  // 8. Left Outer Side (-X): Twin Fishing Rod Holders & Seated Bamboo Rod
  const cleatGeo = makeRoundedBox(0.028 * S, 0.046 * S, 0.26 * S, 0.006 * S, 1, 2.6);
  const tubeGeo = makeLatheProfile([
    [0, 0], [0.028 * S, 0], [0.030 * S, 0.22 * S], [0.022 * S, 0.22 * S], [0.020 * S, 0.02 * S], [0, 0.02 * S]
  ], lodSeg(12, 8));
  for (const [ci, cy] of [[1, L.cabY - 0.08 * S], [2, L.cabY + 0.08 * S]]) {
    const cleat = makeMesh(`rod_holder_cleat_${ci}`, cleatGeo, matWoodDark);
    cleat.position.set(-L.baseW * 0.5 - 0.010 * S, cy, 0);
    animGroup.add(cleat);
  }
  for (const [ti, tz] of [[1, -0.075 * S], [2, 0.075 * S]]) {
    const holder = makeMesh(`rod_holder_tube_${ti}`, tubeGeo, matBrass);
    holder.position.set(-L.baseW * 0.5 - 0.042 * S, L.cabY - 0.12 * S, tz);
    animGroup.add(holder);
  }
  cleatGeo.dispose();
  tubeGeo.dispose();

  // Seated bamboo fishing rod in rear left holder
  const rodPts = [
    [0, 0, 0], [-0.01 * S, 0.42 * S, -0.02 * S], [-0.04 * S, 0.88 * S, -0.06 * S], [-0.10 * S, 1.24 * S, -0.11 * S]
  ];
  const rodGeo = makeTaperedTube(rodPts, [0.015 * S, 0.011 * S, 0.007 * S, 0.004 * S], { tubularSeg: 14, radialSeg: 7 });
  const rodMesh = markNamedPart(makeMesh('bamboo_fishing_rod', rodGeo, matBoard));
  rodMesh.position.set(-L.baseW * 0.5 - 0.042 * S, L.cabY - 0.08 * S, -0.075 * S);
  animGroup.add(rodMesh);
  rodGeo.dispose();

  const reelGeo = new THREE.CylinderGeometry(0.032 * S, 0.032 * S, 0.026 * S, lodSeg(12, 8));
  const reelMesh = makeMesh('fishing_rod_reel', reelGeo, matBrass);
  reelMesh.rotation.z = Math.PI * 0.5;
  reelMesh.position.set(-L.baseW * 0.5 - 0.072 * S, L.cabY + 0.24 * S, -0.075 * S);
  animGroup.add(reelMesh);
  reelGeo.dispose();

  // 9. Optional Overhead Timber Gantry, Mini Awning Roof, Harbor Signboard & Swinging Brass Lantern
  let gantryGroup = null;
  if (hasOverheadRack) {
    gantryGroup = K.makeGroup('overhead_gantry_group');
    animGroup.add(gantryGroup);

    const gPostGeo = makeRoundedBox(L.postW * 0.86, L.gantryH + 0.04 * S, L.postW * 0.86, 0.009 * S, 2, L.sm);
    for (const sx of [-1, 1]) {
      const gp = makeMesh(`gantry_post_${sx > 0 ? 'l' : 'r'}`, gPostGeo, matWoodDark);
      gp.position.set(sx * L.gantryPostX, L.counterTopY + L.gantryH * 0.5 - 0.01 * S, L.gantryPostZ);
      gantryGroup.add(gp);

      // Corner knee brace
      gantryGroup.add(makeStrutBetween(
        `gantry_knee_${sx > 0 ? 'l' : 'r'}`,
        [sx * L.gantryPostX, L.gantryTopY - 0.24 * S, L.gantryPostZ],
        [sx * (L.gantryPostX - 0.22 * S), L.gantryTopY - 0.03 * S, L.gantryPostZ],
        0.018 * S, matWoodDark, { embed: 0.02 * S, radialSeg: 6 }
      ));
    }
    gPostGeo.dispose();

    const headerGeo = makeRoundedBox(L.baseW + 0.14 * S, 0.068 * S, 0.078 * S, 0.010 * S, 2, L.sm);
    const headerBeam = markNamedPart(makeMesh('gantry_header_beam', headerGeo, matWood));
    headerBeam.position.set(0, L.gantryTopY - 0.02 * S, L.gantryPostZ);
    gantryGroup.add(headerBeam);
    headerGeo.dispose();

    // Pitched cozy awning roof over the overhead gantry
    const roofW = L.baseW + 0.22 * S;
    const roofD = 0.42 * S;
    const roofPitchH = 0.15 * S;
    const roofGeo = makeFlaredRoof(roofW, roofPitchH, roofD, 0.034 * S, 0.022 * S, { ridgeAxis: 'x' });
    const roofMesh = markNamedPart(makeMesh('gantry_awning_roof', roofGeo, matAwning));
    roofMesh.position.set(0, L.gantryTopY + 0.02 * S, L.gantryPostZ + 0.05 * S);
    gantryGroup.add(roofMesh);
    roofGeo.dispose();

    // Harbor signboard mounted on front face of header beam
    const signW = L.baseW * 0.64;
    const signH = 0.17 * S;
    const signGeo = makeRoundedBox(signW, signH, 0.026 * S, 0.008 * S, 2, L.sm);
    const signBoard = markNamedPart(makeMesh('harbor_signboard', signGeo, matWoodDark));
    signBoard.position.set(0, L.gantryTopY - 0.07 * S, L.gantryPostZ + 0.058 * S);
    gantryGroup.add(signBoard);
    signGeo.dispose();

    const matSignDecal = makeCanvasDecal('mat_harbor_sign_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#23384C';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#E2B354';
      ctx2d.lineWidth = 8;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.font = 'bold 46px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('PIER BAIT & TACKLE', w * 0.5, h * 0.5, w - 48);
    }, {
      width: 512, height: 144, roughness: 0.48, metalness: 0.08,
      dayEmissive: '#000000', dayEmissiveIntensity: 0.0,
      nightEmissive: glowHex, nightEmissiveIntensity: 0.28,
      nightUseAccent: true
    });
    mountSurfaceDecal('harbor_sign_front_decal', signBoard, matSignDecal, [signW * 0.90, signH * 0.80], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: gantryGroup
    });

    // Hanging lure peg rail across mid-gantry
    const pegRailGeo = makeRoundedBox(L.baseW - L.postW * 1.6, 0.036 * S, 0.028 * S, 0.006 * S, 1, 2.6);
    const pegRail = makeMesh('lure_peg_rail', pegRailGeo, matWood);
    pegRail.position.set(0, L.counterTopY + L.gantryH * 0.52, L.gantryPostZ);
    gantryGroup.add(pegRail);
    pegRailGeo.dispose();

    const lureGeo = makeLatheProfile([
      [0, 0], [0.014 * S, 0.014 * S], [0.018 * S, 0.042 * S], [0.010 * S, 0.068 * S], [0, 0.078 * S]
    ], 8);
    const lureMats = [matFloatRed, matLureAlt, matFloatCream, matBrass];
    for (let li = 0; li < 4; li++) {
      const lx = (-0.24 + li * 0.16) * L.baseW;
      const ly = L.counterTopY + L.gantryH * 0.52;
      gantryGroup.add(makeStrutBetween(`lure_peg_${li + 1}`, [lx, ly, L.gantryPostZ], [lx, ly, L.gantryPostZ + 0.042 * S], 0.0045 * S, matBrass, { embed: 0.008 * S, radialSeg: 6 }));
      const lure = makeMesh(`hanging_lure_${li + 1}`, lureGeo, lureMats[li % lureMats.length]);
      lure.position.set(lx, ly - 0.078 * S, L.gantryPostZ + 0.036 * S);
      lure.rotation.z = (rand() - 0.5) * 0.14;
      gantryGroup.add(lure);
    }
    lureGeo.dispose();

    // Wrought-iron lantern jib arm & articulated swinging brass pier lantern
    const jibAnchorX = L.gantryPostX;
    const jibAnchorY = L.gantryTopY - 0.14 * S;
    const jibTipX = L.gantryPostX + 0.19 * S;
    const jibTipZ = L.gantryPostZ + 0.18 * S;
    gantryGroup.add(makeStrutBetween('lantern_jib_bar', [jibAnchorX, jibAnchorY, L.gantryPostZ], [jibTipX, jibAnchorY + 0.03 * S, jibTipZ], 0.010 * S, matIron, { embed: 0.02 * S, radialSeg: 6 }));
    gantryGroup.add(makeStrutBetween('lantern_jib_strut', [jibAnchorX, jibAnchorY - 0.12 * S, L.gantryPostZ], [jibTipX - 0.05 * S, jibAnchorY + 0.015 * S, jibTipZ - 0.05 * S], 0.008 * S, matIron, { embed: 0.018 * S, radialSeg: 6 }));

    const lanternPivot = markNamedPart(mountPivotAtLocal('lantern_pivot', gantryGroup, [jibTipX, jibAnchorY + 0.025 * S, jibTipZ], {
      role: 'hanging_lantern',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x', 'z'],
      limitsDeg: { x: [-18, 18], z: [-18, 18] },
      idleMotion: { swayAmpDeg: 4.5, swayHz: 0.45 }
    }));

    const chainLen = 0.08 * S;
    lanternPivot.add(makeStrutBetween('lantern_chain_link', [0, 0.008 * S, 0], [0, -chainLen, 0], 0.006 * S, matBrass, { embed: 0.006 * S, radialSeg: 6 }));

    const rLantern = 0.068 * S;
    const lanternCapGeo = makeLatheProfile([
      [0, 0], [rLantern * 1.12, 0], [rLantern * 0.92, 0.026 * S], [rLantern * 0.42, 0.058 * S], [0, 0.068 * S]
    ], lodSeg(14, 10));
    const lanternCap = makeMesh('pier_lantern_cap', lanternCapGeo, matBrass);
    lanternCap.position.set(0, -chainLen - 0.062 * S, 0);
    lanternPivot.add(lanternCap);
    lanternCapGeo.dispose();

    const lanternBaseGeo = makeLatheProfile([
      [0, 0], [rLantern * 0.88, 0], [rLantern * 1.02, 0.028 * S], [rLantern * 0.78, 0.044 * S], [0, 0.044 * S]
    ], lodSeg(14, 10));
    const lanternBase = makeMesh('pier_lantern_base', lanternBaseGeo, matBrass);
    lanternBase.position.set(0, -chainLen - 0.215 * S, 0);
    lanternPivot.add(lanternBase);
    lanternBaseGeo.dispose();

    const glassGeo = makeLatheProfile([
      [0, 0], [rLantern * 0.76, 0], [rLantern * 0.92, 0.055 * S], [rLantern * 0.80, 0.115 * S], [0, 0.115 * S]
    ], lodSeg(14, 10));
    const lanternGlass = makeMesh('pier_lantern_glass', glassGeo, matLanternGlass, false);
    lanternGlass.position.set(0, -chainLen - 0.174 * S, 0);
    lanternPivot.add(lanternGlass);
    glassGeo.dispose();

    const coreGeo = new THREE.SphereGeometry(rLantern * 0.42, 10, 8);
    const lanternCore = markNamedPart(makeMesh('pier_lantern_core', coreGeo, matLanternCore, false));
    lanternCore.position.set(0, -chainLen - 0.122 * S, 0);
    lanternPivot.add(lanternCore);
    coreGeo.dispose();
  }

  // 10. Strongly-Bound Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [L.wellX, L.cabY + 0.02 * S, L.wellZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidThick + 0.004 * S, L.wellD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [boardX, L.counterTopY + boardH, boardZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'tool']
  });
  addSocket('slot_2', drawerOffset, [0, 0.01 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider([leftTubMesh, rightBayMesh, counterRight, counterLeftRim], {
    name: 'col_station_workbench',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (gantryGroup) {
    addAutoCollider(gantryGroup, {
      name: 'col_station_gantry',
      type: 'box',
      parentNode: animGroup,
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