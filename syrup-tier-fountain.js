// Asset: syrup_tier_fountain | Pack: candy_fairytale | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure | Rig: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'syrup_tier_fountain',
  name: 'Syrup Tier Fountain',
  pack: 'candy_fairytale',
  archetype: 'nature_structure',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.9,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['landmark_centerpiece', 'night_emissive_accents', 'customizable_colorway', 'equippable_sockets'],
  sceneTags: ['candy', 'fairytale', 'fountain', 'syrup', 'dessert', 'plaza', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Front plinth apron approach point for characters or serving trays',
    roof_mount: 'Top finial apex for floating VFX sparkles or topper props',
    slot_1: 'Catch-pool rim resting point for dessert pickups or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'maple_waffle',
      options: ['maple_waffle', 'berry_macaron', 'dark_cocoa_gold']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    tierCount: {
      type: 'number',
      group: 'structure',
      default: 3,
      min: 2,
      max: 4,
      step: 1
    },
    hasGarnishCluster: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    fountainHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.8,
      min: 2.2,
      max: 3.4,
      step: 0.2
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
      max: 1.3,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Maple Waffle Fountain',
      values: { colorway: 'maple_waffle', accentColor: '', tierCount: 3, hasGarnishCluster: true, fountainHeight: 2.8, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Cozy Berry Mini',
      values: { colorway: 'berry_macaron', accentColor: '', tierCount: 2, hasGarnishCluster: false, fountainHeight: 2.2, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Cocoa Cascade',
      values: { colorway: 'dark_cocoa_gold', accentColor: '', tierCount: 4, hasGarnishCluster: true, fountainHeight: 3.4, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Lantern Lit Berry',
      values: { colorway: 'berry_macaron', accentColor: '#FF9E2C', tierCount: 3, hasGarnishCluster: true, fountainHeight: 3.0, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Tall Bare Cocoa Tower',
      values: { colorway: 'dark_cocoa_gold', accentColor: '#FF3B6B', tierCount: 4, hasGarnishCluster: false, fountainHeight: 2.6, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'waffle_cobble_plaza_tile',
    'sugar_lantern_post',
    'caramel_bakery_kiosk',
    'giant_lollipop_tree'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, lodSeg, rand, strictLayout,
    inferWorldTerrainRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeBeveledExtrude, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeStrutBetween, wrapRibbonOnSurface,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, registerMaterialEffect, markNamedPart,
    addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['maple_waffle', 'berry_macaron', 'dark_cocoa_gold'], 'maple_waffle');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const tierCount = clampInt(options.tierCount, 2, 4, 3);
  const hasGarnishCluster = options.hasGarnishCluster !== undefined ? Boolean(options.hasGarnishCluster) : true;
  const fountainHeight = clamp(options.fountainHeight, 2.2, 3.4, 2.8);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.75, 1.3, 1.0);

  setAppliedOptions({
    colorway, accentColor, tierCount, hasGarnishCluster, fountainHeight, nightMode, scale: S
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
    maple_waffle: {
      plinth: '#EDE0CE',
      wafer: '#C88D4B',
      basin: '#FFF5E6',
      syrup: '#B85A14',
      syrupBright: '#DF7A1E',
      brass: '#D4A24C',
      garnish: '#D93B4E',
      mint: '#48A35A',
      glow: '#FF9E2C'
    },
    berry_macaron: {
      plinth: '#F3E4EC',
      wafer: '#E6A8BE',
      basin: '#FFF4F8',
      syrup: '#B82358',
      syrupBright: '#E8427D',
      brass: '#E2B45C',
      garnish: '#5B3FA6',
      mint: '#4BB377',
      glow: '#FF6EA8'
    },
    dark_cocoa_gold: {
      plinth: '#DED4C8',
      wafer: '#8A5634',
      basin: '#F6EAD9',
      syrup: '#4D2614',
      syrupBright: '#783E20',
      brass: '#E6B84C',
      garnish: '#E34C3B',
      mint: '#3E8F56',
      glow: '#FFB838'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.maple_waffle;
  const glowHex = resolveHex(accentColor, pal.glow);

  const totalH = fountainHeight * S;
  const plinthH = 0.24 * S;
  const rPlinth = 1.56 * S;
  const rBasin = 1.18 * S;
  const basinH = 0.42 * S;
  const basinRimY = plinthH + basinH;
  const rColBase = 0.30 * S;
  const rColTop = 0.16 * S;
  const colBotY = plinthH + 0.14 * S;
  const crownBaseY = totalH - 0.44 * S;
  const rCrown = 0.22 * S;
  const finialTopY = totalH;

  const L = strictLayout({
    S,
    tierCount,
    totalH,
    plinthH,
    rPlinth,
    rBasin,
    basinH,
    basinRimY,
    rColBase,
    rColTop,
    colBotY,
    crownBaseY,
    rCrown,
    finialTopY
  });

  const matPlinth = makeMat('mat_fountain_plinth', 'stone_mineral', {
    color: pal.plinth, roughness: 0.88, metalness: 0.02, weathering: roleProfile.weatheringPreset
  });
  const matWafer = makeMat('mat_fountain_wafer', 'wood_natural', {
    color: pal.wafer, roughness: 0.76, metalness: 0.02, microKind: 'woven_basket'
  });
  const matBasin = makeMat('mat_fountain_basin', 'primary_surface', {
    color: pal.basin, roughness: 0.42, metalness: 0.04, surfaceFinish: 'satin'
  });
  const matSyrup = makeMat('mat_fountain_syrup', 'secondary_trim', {
    color: pal.syrup, roughness: 0.10, metalness: 0.08,
    clearcoat: 0.85, clearcoatRoughness: 0.08, hdrClearcoat: 0.95,
    surfaceFinish: 'glossy'
  });
  const matSyrupFoam = makeMat('mat_fountain_syrup_bright', 'secondary_trim', {
    color: pal.syrupBright, roughness: 0.14, metalness: 0.06,
    clearcoat: 0.78, clearcoatRoughness: 0.10, surfaceFinish: 'glossy'
  });
  const matBrass = makeMat('mat_fountain_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matGarnish = makeMat('mat_fountain_garnish', 'cloth_accent', {
    color: pal.garnish, roughness: 0.24, metalness: 0.04, surfaceFinish: 'glossy'
  });
  const matMint = makeMat('mat_fountain_mint', 'primary_surface', {
    color: pal.mint, roughness: 0.56, metalness: 0.02
  });
  const matGlow = makeMat('mat_fountain_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.20,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerMaterialEffect(matSyrup, { scrollUV: [0, -0.18] });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.maple_waffle;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_fountain_plinth) matByName.mat_fountain_plinth.color.set(p.plinth);
    if (matByName.mat_fountain_wafer) matByName.mat_fountain_wafer.color.set(p.wafer);
    if (matByName.mat_fountain_basin) matByName.mat_fountain_basin.color.set(p.basin);
    if (matByName.mat_fountain_syrup) matByName.mat_fountain_syrup.color.set(p.syrup);
    if (matByName.mat_fountain_syrup_bright) matByName.mat_fountain_syrup_bright.color.set(p.syrupBright);
    if (matByName.mat_fountain_brass) matByName.mat_fountain_brass.color.set(p.brass);
    if (matByName.mat_fountain_garnish) matByName.mat_fountain_garnish.color.set(p.garnish);
    if (matByName.mat_fountain_mint) matByName.mat_fountain_mint.color.set(p.mint);
    if (matByName.mat_fountain_glow) {
      matByName.mat_fountain_glow.color.set(gHex);
      setDayEmissive(matByName.mat_fountain_glow, gHex, 0.20);
      setNightEmissive(matByName.mat_fountain_glow, gHex, 1.45);
    }
  });

  const radialMain = lodSeg(24, 14);
  const radialMed = lodSeg(18, 12);
  const baseGroup = markNamedPart(new THREE.Group());
  baseGroup.name = 'fountain_base_assembly';
  animGroup.add(baseGroup);

  const plinthGeo = makeLatheProfile([
    [0, 0],
    [L.rPlinth, 0],
    [L.rPlinth, L.plinthH * 0.42],
    [L.rPlinth - 0.06 * S, L.plinthH * 0.56],
    [L.rPlinth - 0.08 * S, L.plinthH * 0.90],
    [L.rPlinth - 0.14 * S, L.plinthH],
    [0, L.plinthH]
  ], radialMain);
  const plinthMesh = markNamedPart(makeMesh('fountain_plinth', plinthGeo, matPlinth));
  baseGroup.add(plinthMesh);
  plinthGeo.dispose();

  const waferCollarGeo = makeLatheProfile([
    [0, L.plinthH - 0.015 * S],
    [L.rBasin + 0.14 * S, L.plinthH - 0.015 * S],
    [L.rBasin + 0.12 * S, L.plinthH + 0.075 * S],
    [L.rBasin + 0.04 * S, L.plinthH + 0.105 * S],
    [0, L.plinthH + 0.105 * S]
  ], radialMain);
  const waferCollar = markNamedPart(makeMesh('fountain_wafer_collar', waferCollarGeo, matWafer));
  baseGroup.add(waferCollar);
  waferCollarGeo.dispose();

  const catchBasinGeo = makeLatheProfile([
    [0, L.plinthH + 0.06 * S],
    [L.rBasin * 0.86, L.plinthH + 0.06 * S],
    [L.rBasin * 0.94, L.plinthH + L.basinH * 0.35],
    [L.rBasin * 1.03, L.basinRimY - 0.06 * S],
    [L.rBasin * 1.05, L.basinRimY - 0.015 * S],
    [L.rBasin * 0.98, L.basinRimY + 0.015 * S],
    [L.rBasin * 0.88, L.basinRimY - 0.01 * S],
    [L.rBasin * 0.84, L.plinthH + 0.22 * S],
    [0, L.plinthH + 0.20 * S]
  ], radialMain);
  const catchBasin = markNamedPart(makeMesh('fountain_catch_basin', catchBasinGeo, matBasin));
  baseGroup.add(catchBasin);
  catchBasinGeo.dispose();

  const poolY = L.basinRimY - 0.065 * S;
  const catchPoolGeo = makeLatheProfile([
    [0, L.plinthH + 0.19 * S],
    [L.rBasin * 0.86, L.plinthH + 0.19 * S],
    [L.rBasin * 0.89, poolY],
    [L.rBasin * 0.45, poolY + 0.014 * S],
    [0, poolY + 0.018 * S]
  ], radialMain);
  const catchPool = markNamedPart(makeMesh('water_surface', catchPoolGeo, matSyrup));
  baseGroup.add(catchPool);
  catchPoolGeo.dispose();

  const rippleGeo = new THREE.TorusGeometry(L.rBasin * 0.56, 0.018 * S, 8, radialMain);
  const rippleMesh = makeMesh('catch_pool_ripple', rippleGeo, matSyrupFoam, false);
  rippleMesh.rotation.x = Math.PI * 0.5;
  rippleMesh.position.set(0, poolY + 0.012 * S, 0);
  baseGroup.add(rippleMesh);
  rippleGeo.dispose();

  const copingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.075 * S, 0.12 * S, 0.022 * S, 2, 2.4));
  const rivetGeo = new THREE.SphereGeometry(0.020 * S, 8, 6);
  for (let i = 0; i < 8; i++) {
    const ang = (i / 8) * Math.PI * 2 + Math.PI / 8;
    const cx = Math.sin(ang) * (L.rBasin * 0.985);
    const cz = Math.cos(ang) * (L.rBasin * 0.985);
    const coping = makeMesh(`basin_coping_${i + 1}`, copingGeo, matWafer);
    coping.position.set(cx, L.basinRimY + 0.014 * S, cz);
    coping.rotation.y = ang;
    baseGroup.add(coping);
  }
  copingGeo.dispose();

  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, 0.28 * S, 0.13 * S, 0.025 * S, 2, 2.5, 0.86));
  for (let side = 0; side < 4; side++) {
    const ang = side * Math.PI * 0.5;
    const rBrk = L.rBasin * 0.98;
    const brk = makeMesh(`basin_scroll_bracket_${side + 1}`, bracketGeo, matBrass);
    brk.position.set(Math.sin(ang) * rBrk, L.plinthH + L.basinH * 0.52, Math.cos(ang) * rBrk);
    brk.rotation.y = ang;
    baseGroup.add(brk);

    const stud = makeMesh(`basin_bracket_stud_${side + 1}`, rivetGeo, matGlow, false);
    stud.position.set(Math.sin(ang) * (rBrk + 0.068 * S), L.plinthH + L.basinH * 0.56, Math.cos(ang) * (rBrk + 0.068 * S));
    baseGroup.add(stud);
  }
  bracketGeo.dispose();

  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.30 * S, 0.08 * S, 0.02 * S, 2, 2.4));
  const plaqueMesh = markNamedPart(makeMesh('fountain_front_plaque', plaqueGeo, matBrass));
  plaqueMesh.position.set(0, L.plinthH + L.basinH * 0.50, L.rBasin * 1.03);
  baseGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const emblemMat = makeCanvasDecal('mat_fountain_emblem', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'elven_filigree', {
      bgColor: pal.wafer,
      primaryColor: pal.brass,
      accentColor: pal.syrupBright
    });
    ctx2d.fillStyle = pal.syrup;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.22);
    ctx2d.bezierCurveTo(w * 0.68, h * 0.48, w * 0.68, h * 0.72, w * 0.5, h * 0.76);
    ctx2d.bezierCurveTo(w * 0.32, h * 0.72, w * 0.32, h * 0.48, w * 0.5, h * 0.22);
    ctx2d.fill();
    ctx2d.strokeStyle = '#FFF5E6';
    ctx2d.lineWidth = 10;
    ctx2d.stroke();
  }, { width: 512, height: 512, roughness: 0.28, metalness: 0.25, clipCircle: true });
  mountSurfaceDecal('fountain_front_emblem', plaqueMesh, emblemMat, [0.24 * S, 0.24 * S], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: baseGroup
  });

  const towerGroup = markNamedPart(new THREE.Group());
  towerGroup.name = 'fountain_tier_tower';
  animGroup.add(towerGroup);

  const evalColRadius = (y) => {
    const t = clamp((y - L.colBotY) / Math.max(0.01, L.crownBaseY - L.colBotY), 0, 1, 0);
    return L.rColBase * (1 - t) + L.rColTop * t + Math.sin(t * Math.PI * 2) * 0.018 * S;
  };
  const colPts = [[0, L.colBotY]];
  for (let k = 0; k <= 10; k++) {
    const y = L.colBotY + (k / 10) * (L.crownBaseY - L.colBotY);
    colPts.push([evalColRadius(y), y]);
  }
  colPts.push([0, L.crownBaseY + 0.04 * S]);
  const colGeo = makeLatheProfile(colPts, radialMed);
  const colMesh = markNamedPart(makeMesh('fountain_central_column', colGeo, matWafer));
  towerGroup.add(colMesh);
  colGeo.dispose();

  const ribbonGeo = wrapRibbonOnSurface(
    (y) => evalColRadius(y),
    L.colBotY + 0.14 * S,
    L.crownBaseY - 0.10 * S,
    { turns: 2.5, samples: 44, thickness: 0.032 * S, width: 0.068 * S, embed: 0.012 * S, profile: 'strap' }
  );
  const ribbonMesh = markNamedPart(makeMesh('column_caramel_ribbon', ribbonGeo, matSyrupFoam));
  towerGroup.add(ribbonMesh);
  ribbonGeo.dispose();

  const tierSpanStart = L.basinRimY + 0.34 * S;
  const tierSpanEnd = L.crownBaseY - 0.18 * S;
  const tierStepY = L.tierCount > 1 ? (tierSpanEnd - tierSpanStart) / (L.tierCount - 1) : 0;

  const dripBlobGeo = makeSmoothBlob(0.045 * S, { wSeg: 8, hSeg: 6, amp: 0.10, scaleX: 1.0, scaleY: 1.35, scaleZ: 1.0, seed: 11 });
  const tierData = [];

  for (let ti = 0; ti < L.tierCount; ti++) {
    const frac = L.tierCount > 1 ? ti / (L.tierCount - 1) : 0.5;
    const tierY = tierSpanStart + ti * tierStepY;
    const rTier = (0.76 - frac * 0.34) * S;
    const bowlDepth = (0.20 - frac * 0.03) * S;
    const rimY = tierY + bowlDepth * 0.52;
    const colRHere = evalColRadius(tierY);

    tierData.push({ ti, tierY, rimY, rTier, bowlDepth });

    const collarGeo = makeLatheProfile([
      [0, tierY - bowlDepth * 0.72],
      [colRHere + 0.08 * S, tierY - bowlDepth * 0.72],
      [colRHere + 0.12 * S, tierY - bowlDepth * 0.42],
      [rTier * 0.52, tierY - bowlDepth * 0.20],
      [0, tierY - bowlDepth * 0.20]
    ], radialMed);
    const collarMesh = makeMesh(`tier_${ti + 1}_brass_collar`, collarGeo, matBrass);
    towerGroup.add(collarMesh);
    collarGeo.dispose();

    const bowlGeo = makeLatheProfile([
      [0, tierY - bowlDepth * 0.44],
      [rTier * 0.44, tierY - bowlDepth * 0.44],
      [rTier * 0.84, tierY - bowlDepth * 0.14],
      [rTier * 1.03, rimY - 0.035 * S],
      [rTier * 1.04, rimY + 0.012 * S],
      [rTier * 0.94, rimY + 0.022 * S],
      [rTier * 0.86, rimY - 0.012 * S],
      [rTier * 0.76, tierY - bowlDepth * 0.08],
      [0, tierY - bowlDepth * 0.10]
    ], radialMain);
    const bowlMesh = markNamedPart(makeMesh(`fountain_tier_basin_${ti + 1}`, bowlGeo, matBasin));
    towerGroup.add(bowlMesh);
    bowlGeo.dispose();

    const tierPoolY = rimY - 0.022 * S;
    const tierPoolGeo = makeLatheProfile([
      [0, tierY - bowlDepth * 0.08],
      [rTier * 0.80, tierY - bowlDepth * 0.08],
      [rTier * 0.88, tierPoolY],
      [rTier * 0.40, tierPoolY + 0.012 * S],
      [0, tierPoolY + 0.014 * S]
    ], radialMed);
    const tierPool = makeMesh(`tier_${ti + 1}_syrup_pool`, tierPoolGeo, matSyrup);
    towerGroup.add(tierPool);
    tierPoolGeo.dispose();

    const belowY = ti === 0 ? poolY : (tierData[ti - 1].rimY - 0.028 * S);
    const rBelowTarget = ti === 0 ? Math.min(rTier * 1.06, L.rBasin * 0.78) : Math.min(rTier * 1.08, tierData[ti - 1].rTier * 0.76);
    const curtainCount = ti === 0 ? 8 : 6;

    for (let ci = 0; ci < curtainCount; ci++) {
      const ang = (ci / curtainCount) * Math.PI * 2 + ti * 0.42;
      const ca = Math.cos(ang);
      const sa = Math.sin(ang);
      const rIn = rTier * 0.76;
      const rLip = rTier * 1.045;
      const rMid = (rLip + rBelowTarget) * 0.5 + 0.025 * S;
      const midY = (rimY + belowY) * 0.5;

      const flowPts = [
        [sa * rIn, tierPoolY - 0.008 * S, ca * rIn],
        [sa * rLip, rimY + 0.018 * S, ca * rLip],
        [sa * rMid, midY + 0.04 * S, ca * rMid],
        [sa * rBelowTarget, belowY - 0.025 * S, ca * rBelowTarget]
      ];
      const flowR = (0.048 - frac * 0.010) * S;
      const flowGeo = makeTaperedTube(flowPts, [flowR * 0.9, flowR * 1.15, flowR * 0.95, flowR * 1.1], lodSeg(10, 6), lodSeg(8, 6), {
        profile: 'ribbon',
        aspect: 0.48,
        normalHint: [sa, 0, ca]
      });
      const flowMesh = makeMesh(`tier_${ti + 1}_syrup_flow_${ci + 1}`, flowGeo, ci % 2 === 0 ? matSyrup : matSyrupFoam);
      towerGroup.add(flowMesh);
      flowGeo.dispose();

      if (ci % 2 === 0) {
        const drip = makeMesh(`tier_${ti + 1}_syrup_drip_${ci + 1}`, dripBlobGeo, matSyrupFoam, false);
        const dripAng = ang + Math.PI / curtainCount;
        drip.position.set(Math.sin(dripAng) * (rTier * 1.035), rimY - 0.032 * S, Math.cos(dripAng) * (rTier * 1.035));
        drip.scale.setScalar(0.85 + rand() * 0.28);
        towerGroup.add(drip);
      }
    }
  }
  dripBlobGeo.dispose();

  const crownGeo = makeLatheProfile([
    [0, L.crownBaseY - 0.04 * S],
    [L.rColTop + 0.03 * S, L.crownBaseY - 0.04 * S],
    [L.rCrown, L.crownBaseY + 0.06 * S],
    [L.rCrown * 0.78, L.crownBaseY + 0.16 * S],
    [L.rCrown * 0.94, L.crownBaseY + 0.22 * S],
    [L.rCrown * 0.44, L.crownBaseY + 0.30 * S],
    [0, L.crownBaseY + 0.32 * S]
  ], radialMed);
  const crownMesh = markNamedPart(makeMesh('fountain_crown_nozzle', crownGeo, matBrass));
  towerGroup.add(crownMesh);
  crownGeo.dispose();

  const beaconGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.11 * S, 0)));
  const beaconMesh = markNamedPart(makeMesh('beacon_core', beaconGeo, matGlow, false));
  beaconMesh.position.set(0, L.finialTopY - 0.09 * S, 0);
  beaconMesh.scale.set(0.85, 1.25, 0.85);
  towerGroup.add(beaconMesh);
  beaconGeo.dispose();

  const topTier = tierData[tierData.length - 1];
  for (let ji = 0; ji < 4; ji++) {
    const ang = ji * Math.PI * 0.5 + Math.PI * 0.25;
    const sa = Math.sin(ang);
    const ca = Math.cos(ang);
    const rLand = topTier.rTier * 0.62;
    const jetPts = [
      [sa * 0.05 * S, L.crownBaseY + 0.23 * S, ca * 0.05 * S],
      [sa * (rLand * 0.52), L.crownBaseY + 0.34 * S, ca * (rLand * 0.52)],
      [sa * (rLand * 0.88), (L.crownBaseY + topTier.rimY) * 0.5 + 0.05 * S, ca * (rLand * 0.88)],
      [sa * rLand, topTier.rimY - 0.035 * S, ca * rLand]
    ];
    const jetGeo = makeTaperedTube(jetPts, [0.022 * S, 0.032 * S, 0.036 * S, 0.040 * S], lodSeg(10, 6), 8);
    const jetMesh = makeMesh(`crown_syrup_jet_${ji + 1}`, jetGeo, matSyrupFoam);
    towerGroup.add(jetMesh);
    jetGeo.dispose();
  }

  if (hasGarnishCluster) {
    const garnishGroup = markNamedPart(new THREE.Group());
    garnishGroup.name = 'fountain_garnish_cluster';
    animGroup.add(garnishGroup);

    const waferPosX = 0.88 * S;
    const waferPosZ = 0.84 * S;
    const creamSwirlGeo = makeSmoothBlob(0.24 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.15, scaleY: 0.68, scaleZ: 1.15, seed: 23 });
    const creamSwirl = makeMesh('garnish_cream_dollop', creamSwirlGeo, matBasin);
    creamSwirl.position.set(waferPosX, L.plinthH + 0.10 * S, waferPosZ);
    garnishGroup.add(creamSwirl);
    creamSwirlGeo.dispose();

    const waferGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, 0.52 * S, 0.075 * S, 0.02 * S, 2, 2.4));
    const waferBiscuit = markNamedPart(makeMesh('garnish_waffle_biscuit', waferGeo, matWafer));
    waferBiscuit.position.set(waferPosX + 0.04 * S, L.plinthH + 0.30 * S, waferPosZ - 0.02 * S);
    waferBiscuit.rotation.set(-0.16, -0.58, -0.22);
    garnishGroup.add(waferBiscuit);
    waferGeo.dispose();

    const berryGeo = makeSmoothBlob(0.11 * S, { wSeg: 10, hSeg: 8, amp: 0.08, scaleX: 1.0, scaleY: 0.92, scaleZ: 1.0, seed: 31 });
    for (const [bi, bx, by, bz, sc] of [
      [1, -0.78, 0.09, -0.74, 1.05],
      [2, -0.62, 0.07, -0.88, 0.86],
      [3, waferPosX - 0.12, 0.17, waferPosZ + 0.10, 0.78]
    ]) {
      const berry = makeMesh(`garnish_candy_berry_${bi}`, berryGeo, matGarnish);
      berry.position.set(bx * S, L.plinthH + by * S, bz * S);
      berry.scale.setScalar(sc);
      garnishGroup.add(berry);
    }
    berryGeo.dispose();

    const leafGeo = makeBeveledExtrude([
      [0, 0], [0.06 * S, 0.05 * S], [0.07 * S, 0.14 * S], [0, 0.21 * S], [-0.07 * S, 0.14 * S], [-0.06 * S, 0.05 * S]
    ], 0.018 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.012 * S });
    for (const [li, lx, lz, ry, rx] of [
      [1, -0.74, -0.78, 0.45, -0.85],
      [2, -0.86, -0.68, -0.70, -0.92]
    ]) {
      const leaf = makeMesh(`garnish_mint_leaf_${li}`, leafGeo, matMint);
      leaf.position.set(lx * S, L.plinthH + 0.12 * S, lz * S);
      leaf.rotation.set(rx, ry, 0.15 * li);
      garnishGroup.add(leaf);
    }
    leafGeo.dispose();

    makeStrutBetween(
      'brass_ladle_handle',
      [-0.78 * S, L.basinRimY + 0.24 * S, 0.66 * S],
      [-0.56 * S, poolY - 0.02 * S, 0.44 * S],
      [0.016 * S, 0.022 * S],
      matBrass,
      { parent: garnishGroup, embed: 0.02 * S }
    );
    const ladleCupGeo = makeLatheProfile([
      [0, -0.05 * S], [0.08 * S, -0.04 * S], [0.10 * S, 0.02 * S],
      [0.08 * S, 0.02 * S], [0.06 * S, -0.025 * S], [0, -0.03 * S]
    ], 12);
    const ladleCup = makeMesh('brass_ladle_cup', ladleCupGeo, matBrass);
    ladleCup.position.set(-0.56 * S, poolY + 0.01 * S, 0.44 * S);
    garnishGroup.add(ladleCup);
    ladleCupGeo.dispose();

    const lanternBaseGeo = makeLatheProfile([
      [0, 0], [0.10 * S, 0], [0.085 * S, 0.08 * S], [0.045 * S, 0.14 * S], [0, 0.14 * S]
    ], 12);
    const lanternCapGeo = makeLatheProfile([
      [0, 0], [0.12 * S, 0], [0.08 * S, 0.06 * S], [0.02 * S, 0.11 * S], [0, 0.12 * S]
    ], 12);
    const lanternGlobeGeo = new THREE.SphereGeometry(0.082 * S, 12, 10);

    for (const [pi, px, pz] of [
      [1, -0.92 * S, 0.88 * S],
      [2, 0.92 * S, -0.88 * S]
    ]) {
      const lBase = makeMesh(`sugar_lantern_base_${pi}`, lanternBaseGeo, matBrass);
      lBase.position.set(px, L.plinthH - 0.012 * S, pz);
      garnishGroup.add(lBase);

      makeStrutBetween(
        `sugar_lantern_post_${pi}`,
        [px, L.plinthH + 0.08 * S, pz],
        [px, L.plinthH + 0.76 * S, pz],
        [0.026 * S, 0.020 * S],
        matBrass,
        { parent: garnishGroup, embed: 0.02 * S }
      );

      const lGlobe = makeMesh(`sugar_lantern_globe_${pi}`, lanternGlobeGeo, matGlow, false);
      lGlobe.position.set(px, L.plinthH + 0.82 * S, pz);
      garnishGroup.add(lGlobe);

      const lCap = makeMesh(`sugar_lantern_cap_${pi}`, lanternCapGeo, matBrass);
      lCap.position.set(px, L.plinthH + 0.88 * S, pz);
      garnishGroup.add(lCap);
    }
    lanternBaseGeo.dispose();
    lanternCapGeo.dispose();
    lanternGlobeGeo.dispose();
  }
  rivetGeo.dispose();

  addSocket('front_entry', animGroup, [0, L.plinthH, L.rPlinth + 0.15 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('roof_mount', animGroup, [0, L.finialTopY, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });
  addSocket('slot_1', animGroup, [L.rBasin * 0.90, L.basinRimY + 0.02 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider(baseGroup, {
    name: 'col_fountain_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'architecture'
  });
  addAutoCollider(towerGroup, {
    name: 'col_fountain_tower',
    type: 'capsule',
    axis: 'y',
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