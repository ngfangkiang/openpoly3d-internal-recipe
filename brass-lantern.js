// Asset: brass_lantern | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center
// Articulated front glass door (door_l_pivot) + swinging carry bail (handle_pivot)

export const meta = {
  id: 'brass_lantern',
  name: 'Stylized Brass Lantern',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.28,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'light_source', 'openable_door', 'carryable_handle', 'customizable_colorway'],
  sceneTags: ['lantern', 'lamp', 'lighting', 'brass', 'camp', 'dungeon', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside glass chamber above burner for custom flame VFX or glowing relic',
    top_stack: 'Top finial ring anchor for hanging chains, hooks, or small decorative toppers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'warm_brass',
      options: ['warm_brass', 'verdigris_copper', 'midnight_iron']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    lanternHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.56,
      min: 0.42,
      max: 0.72,
      step: 0.02
    },
    hasGuardCage: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasStormShade: {
      type: 'boolean',
      group: 'structure',
      default: false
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
      label: 'Classic Brass Lantern',
      values: { colorway: 'warm_brass', accentColor: '', lanternHeight: 0.56, hasGuardCage: true, hasStormShade: false, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Iron Watch Lamp',
      values: { colorway: 'midnight_iron', accentColor: '', lanternHeight: 0.42, hasGuardCage: false, hasStormShade: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Tall Storm Reflector Lantern',
      values: { colorway: 'warm_brass', accentColor: '', lanternHeight: 0.72, hasGuardCage: true, hasStormShade: true, openAmount: 0.5, nightMode: false }
    },
    night_or_state: {
      label: 'Spirit Flame Night Lantern',
      values: { colorway: 'midnight_iron', accentColor: '#00E5FF', lanternHeight: 0.58, hasGuardCage: true, hasStormShade: false, openAmount: 0.4, nightMode: true }
    },
    alt_silhouette: {
      label: 'Verdigris Harbor Lantern',
      values: { colorway: 'verdigris_copper', accentColor: '#FF9E2C', lanternHeight: 0.50, hasGuardCage: false, hasStormShade: true, openAmount: 0.2, nightMode: false }
    }
  },
  relatedAssets: [
    'wrought_iron_wall_sconce',
    'camp_oil_flask',
    'brass_hanging_chain_hook',
    'vintage_candle_holder'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeBeveledExtrude, makeCogPoints, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['warm_brass', 'verdigris_copper', 'midnight_iron'], 'warm_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const lanternHeight = clamp(options.lanternHeight, 0.42, 0.72, 0.56);
  const hasGuardCage = options.hasGuardCage !== undefined ? Boolean(options.hasGuardCage) : true;
  const hasStormShade = options.hasStormShade !== undefined ? Boolean(options.hasStormShade) : false;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, lanternHeight, hasGuardCage, hasStormShade, openAmount, nightMode
  });

  const rp = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    warm_brass:       { metal: '#D4A24C', iron: '#3A414A', wood: '#8B5A32', glass: '#B8E4F9', flame: '#FF9E2C' },
    verdigris_copper: { metal: '#5B9A8B', iron: '#3C4648', wood: '#6E4726', glass: '#C8F0E8', flame: '#FFB347' },
    midnight_iron:    { metal: '#525B68', iron: '#2A3038', wood: '#5A3A22', glass: '#9FD4F4', flame: '#FF8C32' }
  };
  const pal = PALETTES[colorway] || PALETTES.warm_brass;
  const flameHex = resolveHex(accentColor, pal.flame);

  const S = lanternHeight / 0.56;
  const footH = 0.018 * S;
  const tankH = 0.115 * S;
  const tankTopY = footH + tankH;
  const rBase = 0.142 * S;
  const rTank = 0.126 * S;
  const galleryH = 0.024 * S;
  const chamberBotY = tankTopY + galleryH;
  const chamberH = 0.225 * S * (0.85 + 0.15 * (lanternHeight / 0.56));
  const chamberTopY = chamberBotY + chamberH;
  const chamberMidY = chamberBotY + chamberH * 0.5;
  const frameW = 0.206 * S;
  const frameHalfW = frameW * 0.5;
  const pillarW = 0.022 * S;
  const doorW = frameW - pillarW * 1.4;
  const doorH = chamberH - 0.008 * S;
  const railW = 0.016 * S;
  const upperGalleryTopY = chamberTopY + galleryH;
  const hoodH = 0.128 * S;
  const hoodTopY = upperGalleryTopY + hoodH;
  const rHood = 0.118 * S;
  const rFinial = 0.024 * S;
  const bailY = upperGalleryTopY + hoodH * 0.42;
  const bailHalfW = rHood * 1.18;
  const bailH = 0.185 * S;
  const rFlame = 0.022 * S;
  const flameH = 0.068 * S;

  const L = strictLayout({
    S, footH, tankH, tankTopY, rBase, rTank, galleryH,
    chamberBotY, chamberH, chamberTopY, chamberMidY,
    frameW, frameHalfW, pillarW, doorW, doorH, railW,
    upperGalleryTopY, hoodH, hoodTopY, rHood, rFinial,
    bailY, bailHalfW, bailH, rFlame, flameH,
    hasGuardCage, hasStormShade
  });

  const matBrass = makeMat('mat_lantern_brass', 'metal_hardware', {
    color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90,
    microTexture: true, microKind: 'metal', weathering: rp.weatheringPreset
  });
  const matIron = makeMat('mat_lantern_iron', 'secondary_trim', {
    color: pal.iron, roughness: 0.74, metalness: 0.28, hdrMetalness: 0.72,
    microTexture: true, microKind: 'metal', weathering: rp.weatheringPreset
  });
  const matWood = makeMat('mat_lantern_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.78, metalness: 0.02,
    microTexture: true, microKind: 'wood'
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.30, depthWrite: false, side: THREE.FrontSide
  });
  const matWick = makeMat('mat_lantern_wick', 'cloth_accent', {
    color: '#2B2420', roughness: 0.90, metalness: 0.0
  });
  const matFlame = makeMat('mat_lantern_flame', 'emissive_core', {
    color: flameHex, roughness: 0.14, metalness: 0.04,
    emissive: flameHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
    dayEmissive: flameHex, dayEmissiveIntensity: 0.35,
    nightEmissive: flameHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matFlameHalo = makeMat('mat_lantern_flame_halo', 'emissive_core', {
    color: flameHex, roughness: 0.16, metalness: 0.0,
    transparent: true, opacity: nightMode ? 0.34 : 0.14, depthWrite: false, side: THREE.FrontSide,
    emissive: flameHex, emissiveIntensity: nightMode ? 1.15 : 0.22,
    dayEmissive: flameHex, dayEmissiveIntensity: 0.22,
    nightEmissive: flameHex, nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.warm_brass;
    const fHex = rHex(applied.accentColor, p.flame);
    const isNight = Boolean(applied.nightMode);
    if (matByName.mat_lantern_brass) matByName.mat_lantern_brass.color.set(p.metal);
    if (matByName.mat_lantern_iron) matByName.mat_lantern_iron.color.set(p.iron);
    if (matByName.mat_lantern_wood) matByName.mat_lantern_wood.color.set(p.wood);
    if (matByName.mat_lantern_glass) matByName.mat_lantern_glass.color.set(p.glass);
    if (matByName.mat_lantern_flame) {
      matByName.mat_lantern_flame.color.set(fHex);
      setDayEmissive(matByName.mat_lantern_flame, fHex, 0.35);
      setNightEmissive(matByName.mat_lantern_flame, fHex, 1.55);
    }
    if (matByName.mat_lantern_flame_halo) {
      matByName.mat_lantern_flame_halo.color.set(fHex);
      matByName.mat_lantern_flame_halo.opacity = isNight ? 0.34 : 0.14;
      setDayEmissive(matByName.mat_lantern_flame_halo, fHex, 0.22);
      setNightEmissive(matByName.mat_lantern_flame_halo, fHex, 1.15);
    }
  });

  const footGeo = makeLatheProfile([
    [0, 0],
    [L.rBase * 0.96, 0],
    [L.rBase, L.footH * 0.45],
    [L.rBase * 0.94, L.footH],
    [0, L.footH]
  ], 24);
  const footMesh = markNamedPart(makeMesh('lantern_foot_ring', footGeo, matIron));
  animGroup.add(footMesh);
  footGeo.dispose();

  const tankGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.footH - 0.004 * S],
    [L.rBase * 0.92, L.footH - 0.004 * S],
    [L.rBase * 0.98, L.footH + L.tankH * 0.18],
    [L.rTank, L.footH + L.tankH * 0.48],
    [L.rTank * 0.95, L.footH + L.tankH * 0.80],
    [L.rTank * 0.80, L.tankTopY],
    [0, L.tankTopY]
  ], 24));
  const tankMesh = markNamedPart(makeMesh('lantern_oil_tank', tankGeo, matBrass));
  animGroup.add(tankMesh);
  tankGeo.dispose();

  const bossGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.042 * S, 0.018 * S, 0.005 * S, 1, 2.4));
  const plateBoss = makeMesh('lantern_nameplate_boss', bossGeo, matIron);
  plateBoss.position.set(0, L.footH + L.tankH * 0.48, L.rTank - 0.004 * S);
  animGroup.add(plateBoss);
  bossGeo.dispose();

  const matPlateDecal = makeCanvasDecal('mat_lantern_plate_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B241C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F2D28B';
    ctx2d.font = 'bold 28px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('NO.04 BRASS', w * 0.5, h * 0.52, w - 36);
  }, { width: 256, height: 112, roughness: 0.34, metalness: 0.25 });
  mountSurfaceDecal('lantern_nameplate_decal', plateBoss, matPlateDecal, [0.078 * S, 0.034 * S], {
    face: '+z',
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  const wickShaftGeo = makeLatheProfile([
    [0, 0], [0.008 * S, 0], [0.008 * S, 0.052 * S], [0, 0.052 * S]
  ], 10);
  const wickShaft = makeMesh('lantern_wick_shaft', wickShaftGeo, matBrass);
  wickShaft.rotation.z = -Math.PI * 0.5;
  wickShaft.position.set(L.rTank * 0.84, L.footH + L.tankH * 0.56, 0);
  animGroup.add(wickShaft);
  wickShaftGeo.dispose();

  const wickWheelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeCogPoints(12, 0.024 * S, 0.019 * S, 0.5),
    0.010 * S, 0.002 * S, { axis: 'x', bevelSegments: 1 }
  ));
  const wickWheel = markNamedPart(makeMesh('lantern_wick_wheel', wickWheelGeo, matBrass));
  wickWheel.position.set(L.rTank * 0.84 + 0.048 * S, L.footH + L.tankH * 0.56, 0);
  animGroup.add(wickWheel);
  wickWheelGeo.dispose();

  const fillerGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.018 * S, 0], [0.016 * S, 0.022 * S], [0.021 * S, 0.024 * S],
    [0.021 * S, 0.038 * S], [0.015 * S, 0.042 * S], [0, 0.042 * S]
  ], 14));
  const fillerCap = markNamedPart(makeMesh('lantern_oil_filler_cap', fillerGeo, matBrass));
  fillerCap.position.set(-L.rTank * 0.66, L.footH + L.tankH * 0.72, -L.rTank * 0.52);
  fillerCap.rotation.set(-0.35, 0, 0.42);
  animGroup.add(fillerCap);
  fillerGeo.dispose();

  const galleryGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.frameW, L.galleryH, L.frameW, 0.008 * S, 2, rp.smoothness));
  const lowerGallery = markNamedPart(makeMesh('lantern_lower_gallery', galleryGeo, matIron));
  lowerGallery.position.set(0, L.tankTopY + L.galleryH * 0.5 - 0.004 * S, 0);
  animGroup.add(lowerGallery);

  const upperGallery = markNamedPart(makeMesh('lantern_upper_gallery', galleryGeo, matIron));
  upperGallery.position.set(0, L.chamberTopY + L.galleryH * 0.5, 0);
  animGroup.add(upperGallery);
  galleryGeo.dispose();

  const pillarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pillarW, L.chamberH + 0.024 * S, L.pillarW, 0.005 * S, 1, 2.5));
  const rivetGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);
  const cornerOffset = L.frameHalfW - L.pillarW * 0.58;
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const pillar = makeMesh(`lantern_pillar_${tag}`, pillarGeo, matBrass);
      pillar.position.set(sx * cornerOffset, L.chamberMidY, sz * cornerOffset);
      animGroup.add(pillar);

      const rivBot = makeMesh(`lantern_rivet_bot_${tag}`, rivetGeo, matBrass);
      rivBot.position.set(sx * (L.frameHalfW - 0.016 * S), L.tankTopY + L.galleryH * 0.45, sz * (L.frameHalfW + 0.002 * S));
      animGroup.add(rivBot);

      const rivTop = makeMesh(`lantern_rivet_top_${tag}`, rivetGeo, matBrass);
      rivTop.position.set(sx * (L.frameHalfW - 0.016 * S), L.chamberTopY + L.galleryH * 0.52, sz * (L.frameHalfW + 0.002 * S));
      animGroup.add(rivTop);
    }
  }
  pillarGeo.dispose();
  rivetGeo.dispose();

  const paneW = L.frameW - L.pillarW * 2.1;
  const paneH = L.chamberH - 0.006 * S;
  const paneThick = 0.006 * S;
  const backPaneGeo = makeRoundedBox(paneW, paneH, paneThick, 0.002 * S, 1, 2.2);
  const backPane = markNamedPart(makeMesh('lantern_glass_back', backPaneGeo, matGlass, false));
  backPane.position.set(0, L.chamberMidY, -(L.frameHalfW - L.pillarW * 0.55));
  animGroup.add(backPane);
  backPaneGeo.dispose();

  const sidePaneGeo = makeRoundedBox(paneThick, paneH, paneW, 0.002 * S, 1, 2.2);
  for (const [sideName, sx] of [['l', 1], ['r', -1]]) {
    const sPane = makeMesh(`lantern_glass_${sideName}`, sidePaneGeo, matGlass, false);
    sPane.position.set(sx * (L.frameHalfW - L.pillarW * 0.55), L.chamberMidY, 0);
    animGroup.add(sPane);
  }
  sidePaneGeo.dispose();

  const burnerGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.056 * S, 0], [0.052 * S, 0.018 * S],
    [0.034 * S, 0.036 * S], [0.022 * S, 0.052 * S], [0, 0.052 * S]
  ], 18));
  const burnerMesh = markNamedPart(makeMesh('lantern_burner_cone', burnerGeo, matBrass));
  burnerMesh.position.set(0, L.chamberBotY - 0.006 * S, 0);
  animGroup.add(burnerMesh);
  burnerGeo.dispose();

  const wickGeo = makeRoundedBox(0.014 * S, 0.022 * S, 0.007 * S, 0.002 * S, 1, 2.2);
  const wickMesh = makeMesh('lantern_wick', wickGeo, matWick);
  wickMesh.position.set(0, L.chamberBotY + 0.050 * S, 0);
  animGroup.add(wickMesh);
  wickGeo.dispose();

  const flameGeo = makeLatheProfile([
    [0, 0],
    [L.rFlame * 0.72, L.flameH * 0.16],
    [L.rFlame, L.flameH * 0.38],
    [L.rFlame * 0.74, L.flameH * 0.66],
    [L.rFlame * 0.30, L.flameH * 0.88],
    [0, L.flameH]
  ], 14);
  const flameMesh = markNamedPart(makeMesh('lantern_flame_core', flameGeo, matFlame, false));
  flameMesh.position.set(0, L.chamberBotY + 0.056 * S, 0);
  animGroup.add(flameMesh);

  const haloGeo = makeLatheProfile([
    [0, -0.004 * S],
    [L.rFlame * 1.15, L.flameH * 0.18],
    [L.rFlame * 1.48, L.flameH * 0.42],
    [L.rFlame * 1.10, L.flameH * 0.74],
    [L.rFlame * 0.45, L.flameH * 0.98],
    [0, L.flameH * 1.18]
  ], 14);
  const haloMesh = makeMesh('lantern_flame_halo', haloGeo, matFlameHalo, false);
  haloMesh.position.set(0, L.chamberBotY + 0.056 * S, 0);
  animGroup.add(haloMesh);
  flameGeo.dispose();
  haloGeo.dispose();

  const doorPivot = markNamedPart(mountPivotAtLocal(
    'door_l_pivot',
    animGroup,
    [-L.doorW * 0.5, L.chamberMidY, L.frameHalfW - 0.005 * S],
    {
      role: 'front_door',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [-110, 0] },
      defaultOpenRatio: openAmount
    }
  ));
  const doorOffset = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [0, -openAmount * 1.48, 0] });

  const railDepth = 0.014 * S;
  const vRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.railW, L.doorH, railDepth, 0.003 * S, 1, 2.4));
  const doorLeftRail = makeMesh('door_rail_l', vRailGeo, matBrass);
  doorLeftRail.position.set(L.railW * 0.5, 0, 0);
  doorOffset.add(doorLeftRail);

  const doorRightRail = makeMesh('door_rail_r', vRailGeo, matBrass);
  doorRightRail.position.set(L.doorW - L.railW * 0.5, 0, 0);
  doorOffset.add(doorRightRail);
  vRailGeo.dispose();

  const hRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.doorW - L.railW * 2, L.railW, railDepth - 0.002 * S, 0.003 * S, 1, 2.4));
  const doorTopRail = makeMesh('door_rail_top', hRailGeo, matBrass);
  doorTopRail.position.set(L.doorW * 0.5, L.doorH * 0.5 - L.railW * 0.5, 0);
  doorOffset.add(doorTopRail);

  const doorBotRail = makeMesh('door_rail_bot', hRailGeo, matBrass);
  doorBotRail.position.set(L.doorW * 0.5, -L.doorH * 0.5 + L.railW * 0.5, 0);
  doorOffset.add(doorBotRail);
  hRailGeo.dispose();

  const doorGlassGeo = makeRoundedBox(L.doorW - L.railW * 1.9, L.doorH - L.railW * 1.9, 0.005 * S, 0.001 * S, 1, 2.2);
  const doorGlass = markNamedPart(makeMesh('door_glass_pane', doorGlassGeo, matGlass, false));
  doorGlass.position.set(L.doorW * 0.5, 0, 0);
  doorOffset.add(doorGlass);
  doorGlassGeo.dispose();

  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.032 * S, 0.018 * S, 0.004 * S, 1, 2.4));
  const doorLatch = markNamedPart(makeMesh('door_latch', latchGeo, matIron));
  doorLatch.position.set(L.doorW - 0.004 * S, 0, railDepth * 0.5 + 0.004 * S);
  doorOffset.add(doorLatch);
  latchGeo.dispose();

  const hingeGeo = makeLatheProfile([[0, -0.014 * S], [0.007 * S, -0.014 * S], [0.007 * S, 0.014 * S], [0, 0.014 * S]], 10);
  for (const [hIdx, hy] of [[1, L.doorH * 0.30], [2, -L.doorH * 0.30]]) {
    const hinge = makeMesh(`door_hinge_${hIdx}`, hingeGeo, matIron);
    hinge.position.set(0, hy, 0.005 * S);
    doorOffset.add(hinge);
  }
  hingeGeo.dispose();

  const hoodGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.upperGalleryTopY - 0.005 * S],
    [L.rHood * 1.06, L.upperGalleryTopY - 0.005 * S],
    [L.rHood * 1.08, L.upperGalleryTopY + L.hoodH * 0.14],
    [L.rHood * 0.88, L.upperGalleryTopY + L.hoodH * 0.42],
    [L.rHood * 0.58, L.upperGalleryTopY + L.hoodH * 0.62],
    [L.rHood * 0.54, L.upperGalleryTopY + L.hoodH * 0.82],
    [L.rHood * 0.72, L.upperGalleryTopY + L.hoodH * 0.90],
    [L.rHood * 0.44, L.hoodTopY],
    [0, L.hoodTopY]
  ], 24));
  const hoodMesh = markNamedPart(makeMesh('lantern_chimney_hood', hoodGeo, matBrass));
  animGroup.add(hoodMesh);
  hoodGeo.dispose();

  const ventGeo = makeRoundedBox(0.014 * S, 0.026 * S, 0.012 * S, 0.003 * S, 1, 2.2);
  const ventCount = 6;
  const rVent = L.rHood * 0.56;
  for (let i = 0; i < ventCount; i++) {
    const ang = (i / ventCount) * Math.PI * 2;
    const vent = makeMesh(`lantern_chimney_vent_${i + 1}`, ventGeo, matIron);
    vent.position.set(Math.sin(ang) * rVent, L.upperGalleryTopY + L.hoodH * 0.72, Math.cos(ang) * rVent);
    vent.rotation.y = ang;
    animGroup.add(vent);
  }
  ventGeo.dispose();

  if (L.hasStormShade) {
    const shadeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, L.upperGalleryTopY + L.hoodH * 0.18],
      [L.rHood * 0.92, L.upperGalleryTopY + L.hoodH * 0.34],
      [L.rHood * 1.88, L.upperGalleryTopY + L.hoodH * 0.04],
      [L.rHood * 1.92, L.upperGalleryTopY - 0.008 * S],
      [L.rHood * 1.78, L.upperGalleryTopY - 0.006 * S],
      [L.rHood * 0.88, L.upperGalleryTopY + L.hoodH * 0.24],
      [0, L.upperGalleryTopY + L.hoodH * 0.12]
    ], 28));
    const shadeMesh = markNamedPart(makeMesh('lantern_storm_shade', shadeGeo, matIron));
    animGroup.add(shadeMesh);
    shadeGeo.dispose();
  }

  const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.hoodTopY - 0.004 * S],
    [L.rFinial * 0.9, L.hoodTopY - 0.004 * S],
    [L.rFinial * 0.55, L.hoodTopY + 0.016 * S],
    [L.rFinial, L.hoodTopY + 0.032 * S],
    [L.rFinial * 0.45, L.hoodTopY + 0.048 * S],
    [0, L.hoodTopY + 0.052 * S]
  ], 16));
  const finialMesh = markNamedPart(makeMesh('lantern_top_finial', finialGeo, matBrass));
  animGroup.add(finialMesh);
  finialGeo.dispose();

  const topRingGeo = new THREE.TorusGeometry(0.024 * S, 0.0055 * S, 8, 16);
  const topRing = markNamedPart(makeMesh('lantern_top_ring', topRingGeo, matBrass));
  topRing.position.set(0, L.hoodTopY + 0.068 * S, 0);
  animGroup.add(topRing);
  topRingGeo.dispose();

  if (L.hasGuardCage) {
    const finBallGeo = new THREE.SphereGeometry(0.013 * S, 10, 8);
    const guardPtsTemplate = [
      [0, L.chamberBotY - 0.006 * S, 0],
      [0.022 * S, L.chamberBotY + L.chamberH * 0.25, 0.022 * S],
      [0.026 * S, L.chamberMidY, 0.026 * S],
      [0.022 * S, L.chamberBotY + L.chamberH * 0.75, 0.022 * S],
      [0, L.chamberTopY + 0.006 * S, 0]
    ];
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
        const pts = guardPtsTemplate.map(([dx, y, dz]) => [
          sx * (L.frameHalfW - 0.006 * S + dx),
          y,
          sz * (L.frameHalfW - 0.006 * S + dz)
        ]);
        const ribGeo = makeTaperedTube(pts, 0.0055 * S, 12, 8);
        const rib = makeMesh(`lantern_guard_rib_${tag}`, ribGeo, matBrass);
        animGroup.add(rib);
        ribGeo.dispose();

        const ball = makeMesh(`lantern_corner_finial_${tag}`, finBallGeo, matBrass);
        ball.position.set(sx * (L.frameHalfW - 0.012 * S), L.upperGalleryTopY + 0.009 * S, sz * (L.frameHalfW - 0.012 * S));
        animGroup.add(ball);
      }
    }
    finBallGeo.dispose();

    const rRing = L.frameHalfW + 0.020 * S;
    const midBandPts = [];
    for (let i = 0; i < 16; i++) {
      const ang = (i / 16) * Math.PI * 2;
      const c = Math.cos(ang);
      const s = Math.sin(ang);
      const sq = 1 / Math.pow(Math.pow(Math.abs(c), 4) + Math.pow(Math.abs(s), 4), 0.25);
      midBandPts.push([c * sq * rRing, L.chamberMidY, s * sq * rRing]);
    }
    const midBandGeo = makeTaperedTube(midBandPts, 0.005 * S, 24, 8, { closed: true });
    const midBand = markNamedPart(makeMesh('lantern_guard_band', midBandGeo, matBrass));
    animGroup.add(midBand);
    midBandGeo.dispose();
  }

  const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.024 * S, 0.022 * S, 0.005 * S, 1, 2.4));
  for (const [sideName, sx] of [['l', 1], ['r', -1]]) {
    const lug = makeMesh(`lantern_bail_lug_${sideName}`, lugGeo, matIron);
    lug.position.set(sx * (L.bailHalfW - 0.012 * S), L.bailY, 0);
    animGroup.add(lug);
  }
  lugGeo.dispose();

  const handlePivot = markNamedPart(mountPivotAtLocal('handle_pivot', animGroup, [0, L.bailY, 0], {
    role: 'carry_handle',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 95] }
  }));
  const handleOffset = makeOffsetGroup(handlePivot, 'handle_rest_offset', { rot: [0, 0, 0] });

  const bailPts = [
    [-L.bailHalfW, 0, 0],
    [-L.bailHalfW * 1.06, L.bailH * 0.45, 0],
    [-L.bailHalfW * 0.62, L.bailH * 0.94, 0],
    [0, L.bailH, 0],
    [L.bailHalfW * 0.62, L.bailH * 0.94, 0],
    [L.bailHalfW * 1.06, L.bailH * 0.45, 0],
    [L.bailHalfW, 0, 0]
  ];
  const bailGeo = makeTaperedTube(bailPts, 0.0065 * S, 20, 8);
  const bailMesh = markNamedPart(makeMesh('lantern_carry_bail', bailGeo, matBrass));
  handleOffset.add(bailMesh);
  bailGeo.dispose();

  const gripLen = 0.092 * S;
  const gripGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -gripLen * 0.5],
    [0.012 * S, -gripLen * 0.5],
    [0.016 * S, -gripLen * 0.30],
    [0.018 * S, 0],
    [0.016 * S, gripLen * 0.30],
    [0.012 * S, gripLen * 0.5],
    [0, gripLen * 0.5]
  ], 14));
  const gripMesh = markNamedPart(makeMesh('lantern_wood_grip', gripGeo, matWood));
  gripMesh.rotation.z = Math.PI * 0.5;
  gripMesh.position.set(0, L.bailH, 0);
  handleOffset.add(gripMesh);
  gripGeo.dispose();

  addSocket('interior_socket', animGroup, [0, L.chamberBotY + 0.065 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup']
  });
  addSocket('top_stack', animGroup, [0, L.hoodTopY + 0.092 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_lantern_body',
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