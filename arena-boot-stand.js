// Asset: arena_boot_stand | Pack: gym_fitness | OpenPoly3D V1.0 Recipe
// Multi-tier arena locker-room boot drying stand with pull-out care drawer, warm-air nozzles, and display cleats
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'arena_boot_stand',
  name: 'Arena Boot Stand',
  pack: 'gym_fitness',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.78,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_drawer', 'surface_placement', 'customizable_colorway'],
  sceneTags: ['arena', 'boot', 'stand', 'locker_room', 'gym', 'sports', 'rack', 'furniture', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside pull-out boot care drawer for brushes, polish, or small gear',
    top_stack: 'Top shelf deck for helmets, trophies, or gym bags',
    slot_1: 'Lower tier left boot display bay',
    slot_2: 'Lower tier right boot display bay',
    slot_3: 'Upper tier center drying bay'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'arena_crimson',
      options: ['arena_crimson', 'stadium_cobalt', 'championship_gold']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    standWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.05,
      min: 0.85,
      max: 1.35,
      step: 0.10
    },
    bootTiers: {
      type: 'number',
      group: 'structure',
      default: 2,
      min: 2,
      max: 3,
      step: 1
    },
    hasDisplayBoots: {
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
      step: 0.2
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Arena Crimson Stand',
      values: { colorway: 'arena_crimson', accentColor: '', standWidth: 1.05, bootTiers: 2, hasDisplayBoots: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Empty Rack',
      values: { colorway: 'stadium_cobalt', accentColor: '', standWidth: 0.85, bootTiers: 2, hasDisplayBoots: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Pro 3-Tier Team Rack',
      values: { colorway: 'championship_gold', accentColor: '', standWidth: 1.35, bootTiers: 3, hasDisplayBoots: true, openAmount: 0.8, nightMode: false }
    },
    night_or_state: {
      label: 'Night Dryer Active',
      values: { colorway: 'stadium_cobalt', accentColor: '#00E5FF', standWidth: 1.15, bootTiers: 2, hasDisplayBoots: true, openAmount: 0.4, nightMode: true }
    },
    alt_silhouette: {
      label: 'Wide Empty 3-Tier',
      values: { colorway: 'arena_crimson', accentColor: '#FF9E2C', standWidth: 1.25, bootTiers: 3, hasDisplayBoots: false, openAmount: 0.2, nightMode: false }
    }
  },
  relatedAssets: [
    'arena_locker_bench',
    'arena_helmet_rack',
    'gym_duffel_bag',
    'stadium_water_cooler'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal, mountOnBounds,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['arena_crimson', 'stadium_cobalt', 'championship_gold'], 'arena_crimson');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const standWidth = clamp(options.standWidth, 0.85, 1.35, 1.05);
  const bootTiers = clampInt(options.bootTiers, 2, 3, 2);
  const hasDisplayBoots = options.hasDisplayBoots !== undefined ? Boolean(options.hasDisplayBoots) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, standWidth, bootTiers, hasDisplayBoots, openAmount, nightMode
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
    arena_crimson:     { frame: '#2E343E', wood: '#9C6B3F', trim: '#C2CDD8', rubber: '#262B32', boot: '#C93B4B', stripe: '#FFF6E5', glow: '#FF9E2C' },
    stadium_cobalt:    { frame: '#2A3342', wood: '#B07D4B', trim: '#B8C4D0', rubber: '#232830', boot: '#2F6FD6', stripe: '#E8F2FF', glow: '#00E5FF' },
    championship_gold: { frame: '#262930', wood: '#7A4F2B', trim: '#D4A24C', rubber: '#24262B', boot: '#2B303A', stripe: '#F2B83B', glow: '#FFB830' }
  };
  const pal = PALETTES[colorway] || PALETTES.arena_crimson;
  const glowHex = resolveHex(accentColor, pal.glow);

  const standW = standWidth;
  const baseD = 0.50;
  const footH = 0.044;
  const baseH = 0.26;
  const uprightW = 0.058;
  const uprightD = 0.068;
  const innerW = standW - uprightW * 2 - 0.024;
  const firstTierY = footH + baseH + 0.24;
  const tierStepY = 0.34;
  const totalH = firstTierY + (bootTiers - 1) * tierStepY + 0.36;
  const drawerW = innerW - 0.024;
  const drawerH = baseH - 0.068;
  const drawerD = baseD - 0.085;
  const drawerStroke = 0.28;
  const shelfD = 0.34;
  const shelfZ = -0.015;
  const backZ = -baseD * 0.5 + 0.036;
  const plaqueW = Math.min(0.46, innerW * 0.62);
  const plaqueH = 0.115;

  const L = strictLayout({
    standW, baseD, footH, baseH, uprightW, uprightD, innerW,
    firstTierY, tierStepY, totalH,
    drawerW, drawerH, drawerD, drawerStroke,
    shelfD, shelfZ, backZ, plaqueW, plaqueH,
    bootTiers, hasDisplayBoots: hasDisplayBoots ? 1 : 0
  });

  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.45);
  const matFrame = makeMat('mat_stand_frame', 'primary_surface', {
    color: pal.frame, roughness: 0.44, metalness: 0.42, hdrMetalness: 0.72, weathering: 'subtle'
  });
  const matWood = makeMat('mat_stand_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02
  });
  const matTrim = makeMat('mat_stand_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_stand_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matBoot = makeMat('mat_arena_boot', 'cloth_accent', {
    color: pal.boot, roughness: 0.50, metalness: 0.04, microKind: 'leather'
  });
  const matStripe = makeMat('mat_boot_stripe', 'secondary_trim', {
    color: pal.stripe, roughness: 0.46, metalness: 0.04
  });
  const matGlow = makeMat('mat_dryer_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.40 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.arena_crimson;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_stand_frame) matByName.mat_stand_frame.color.set(p.frame);
    if (matByName.mat_stand_wood) matByName.mat_stand_wood.color.set(p.wood);
    if (matByName.mat_stand_trim) matByName.mat_stand_trim.color.set(p.trim);
    if (matByName.mat_stand_rubber) matByName.mat_stand_rubber.color.set(p.rubber);
    if (matByName.mat_arena_boot) matByName.mat_arena_boot.color.set(p.boot);
    if (matByName.mat_boot_stripe) matByName.mat_boot_stripe.color.set(p.stripe);
    if (matByName.mat_dryer_glow) {
      matByName.mat_dryer_glow.color.set(g);
      setDayEmissive(matByName.mat_dryer_glow, g, 0.22);
      setNightEmissive(matByName.mat_dryer_glow, g, 1.40);
    }
  });

  const footGeo = makeLatheProfile([
    [0, 0], [0.036, 0], [0.038, 0.012], [0.028, 0.026], [0.028, L.footH + 0.008], [0, L.footH + 0.008]
  ], 10);
  const footCollarGeo = makeLatheProfile([
    [0, 0], [0.032, 0], [0.032, 0.014], [0, 0.014]
  ], 10);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const fx = sx * (L.standW * 0.5 - 0.068);
      const fz = sz * (L.baseD * 0.5 - 0.068);
      const foot = markNamedPart(makeMesh(`stand_foot_${tag}`, footGeo, matRubber));
      foot.position.set(fx, 0, fz);
      const collar = makeMesh(`stand_foot_collar_${tag}`, footCollarGeo, matTrim);
      collar.position.set(fx, L.footH - 0.014, fz);
      animGroup.add(foot, collar);
    }
  }
  footGeo.dispose();
  footCollarGeo.dispose();

  const cabBottomY = L.footH + 0.016;
  const cabTopY = L.footH + L.baseH - 0.018;
  const cabMidY = L.footH + L.baseH * 0.5;
  const cabBottom = markNamedPart(makeMesh('stand_base_bottom', bakeConvexEdgeHighlight(makeRoundedBox(L.standW, 0.032, L.baseD, 0.010, 2, smooth)), matFrame));
  cabBottom.position.set(0, cabBottomY, 0);
  const cabTop = markNamedPart(makeMesh('stand_base_top', bakeConvexEdgeHighlight(makeRoundedBox(L.standW + 0.012, 0.036, L.baseD + 0.012, 0.012, 2, smooth)), matWood));
  cabTop.position.set(0, cabTopY, 0);
  const cabBack = makeMesh('stand_base_back', makeRoundedBox(L.innerW + 0.016, L.baseH - 0.056, 0.028, 0.006, 1, smooth), matFrame);
  cabBack.position.set(0, cabMidY, -L.baseD * 0.5 + 0.024);
  animGroup.add(cabBottom, cabTop, cabBack);

  const cabSideGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044, L.baseH - 0.052, L.baseD - 0.020, 0.008, 1, smooth));
  const boltGeo = makeLatheProfile([[0, 0], [0.009, 0], [0.009, 0.010], [0.006, 0.014], [0, 0.014]], 6);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const sidePanel = makeMesh(`stand_base_side_${tag}`, cabSideGeo, matFrame);
    sidePanel.position.set(sx * (L.standW * 0.5 - 0.028), cabMidY, 0);
    animGroup.add(sidePanel);

    const ux = sx * (L.standW * 0.5 - L.uprightW * 0.5 - 0.006);
    const uz = -L.baseD * 0.5 + 0.092;
    const uprightH = L.totalH - (L.footH + L.baseH) + 0.022;
    const upright = markNamedPart(makeMesh(`stand_upright_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.uprightW, uprightH, L.uprightD, 0.012, 2, smooth)), matFrame));
    upright.position.set(ux, L.footH + L.baseH - 0.014 + uprightH * 0.5, uz);
    animGroup.add(upright);

    makeStrutBetween(
      `stand_gusset_${tag}`,
      [ux, L.footH + L.baseH + 0.22, uz + 0.016],
      [ux, L.footH + L.baseH - 0.004, L.baseD * 0.5 - 0.085],
      [0.016, 0.018],
      matFrame,
      { parent: animGroup, embed: 0.015 }
    );

    for (const [bi, by] of [[1, L.footH + L.baseH + 0.06], [2, L.totalH - 0.08]]) {
      const bolt = makeMesh(`stand_bolt_${tag}_${bi}`, boltGeo, matTrim);
      bolt.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
      bolt.position.set(sx * (L.standW * 0.5 - 0.006), by, uz);
      animGroup.add(bolt);
    }
  }
  cabSideGeo.dispose();

  const rubberMat = makeMesh('stand_base_drip_mat', makeRecessedPanel(L.innerW + 0.02, 0.018, L.baseD - 0.14, 0.018, 0.010, 0.004, { upAxis: '+y' }), matRubber);
  rubberMat.position.set(0, L.footH + L.baseH + 0.009, 0.036);
  animGroup.add(rubberMat);

  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_care_pivot', animGroup, [0, cabMidY, L.baseD * 0.5 - 0.022], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.drawerStroke] },
    defaultOpenRatio: openAmount
  }));
  const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_care_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

  const drawerBox = markNamedPart(makeMesh('drawer_care_box', makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.018, L.drawerH * 0.78, 0.005, { upAxis: '+y' }), matWood));
  drawerBox.position.set(0, 0, -L.drawerD * 0.5);
  const drawerFront = makeMesh('drawer_care_front', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.016, L.drawerH + 0.010, 0.024, 0.008, 2, smooth)), matFrame);
  drawerFront.position.set(0, 0, 0.006);
  const drawerPull = markNamedPart(makeMesh('drawer_care_pull', bakeConvexEdgeHighlight(makeRoundedBox(0.18, 0.022, 0.028, 0.007, 1, smooth)), matTrim));
  drawerPull.position.set(0, 0.006, 0.026);
  drawerOff.add(drawerBox, drawerFront, drawerPull);

  const drawerFloorY = -L.drawerH * 0.5 + 0.024;
  const brushHandle = makeMesh('care_brush_wood', makeRoundedBox(0.13, 0.022, 0.044, 0.008, 1, 2.3), matWood);
  brushHandle.position.set(-L.drawerW * 0.22, drawerFloorY + 0.028, -L.drawerD * 0.44);
  brushHandle.rotation.y = 0.14;
  const brushBristle = makeMesh('care_brush_bristles', makeRoundedBox(0.122, 0.018, 0.038, 0.005, 1, 2.5), matRubber);
  brushBristle.position.set(-L.drawerW * 0.22, drawerFloorY + 0.010, -L.drawerD * 0.44);
  brushBristle.rotation.y = 0.14;
  const polishTinGeo = makeLatheProfile([[0, 0], [0.036, 0], [0.038, 0.006], [0.038, 0.024], [0.035, 0.028], [0, 0.028]], 12);
  const polishTin = makeMesh('care_polish_tin', polishTinGeo, matTrim);
  polishTin.position.set(L.drawerW * 0.20, drawerFloorY, -L.drawerD * 0.38);
  const spareCloth = makeMesh('care_polish_cloth', makeRoundedBox(0.11, 0.020, 0.095, 0.008, 2, 2.2), matBoot);
  spareCloth.position.set(0.02, drawerFloorY + 0.010, -L.drawerD * 0.62);
  spareCloth.rotation.y = -0.18;
  drawerOff.add(brushHandle, brushBristle, polishTin, spareCloth);
  polishTinGeo.dispose();

  const backPanelH = L.totalH - (L.footH + L.baseH) - 0.04;
  const backPanelY = L.footH + L.baseH + backPanelH * 0.5 + 0.01;
  const backPanel = markNamedPart(makeMesh('stand_back_panel', makeRecessedPanel(L.innerW + 0.012, backPanelH, 0.034, 0.030, 0.014, 0.006, { upAxis: '-z' }), matFrame));
  backPanel.position.set(0, backPanelY, L.backZ);
  animGroup.add(backPanel);

  const louverGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerW * 0.66, 0.018, 0.020, 0.004, 1, 2.6));
  const louverCount = L.bootTiers === 3 ? 5 : 4;
  for (let li = 0; li < louverCount; li++) {
    const ly = L.footH + L.baseH + 0.18 + li * 0.16;
    const louver = makeMesh(`stand_rear_louver_${li + 1}`, louverGeo, matTrim);
    louver.position.set(0, ly, L.backZ - 0.016);
    louver.rotation.x = 0.28;
    animGroup.add(louver);
  }
  louverGeo.dispose();

  const blowerBox = markNamedPart(makeMesh('stand_rear_blower', bakeConvexEdgeHighlight(makeRoundedBox(0.20, 0.14, 0.068, 0.012, 2, smooth)), matFrame));
  blowerBox.position.set(0, L.footH + L.baseH * 0.52, -L.baseD * 0.5 - 0.022);
  const blowerVent = makeMesh('stand_blower_grille', makeLatheProfile([[0, 0], [0.042, 0], [0.042, 0.012], [0, 0.012]], 12), matTrim);
  blowerVent.rotation.x = -Math.PI * 0.5;
  blowerVent.position.set(0, L.footH + L.baseH * 0.52, -L.baseD * 0.5 - 0.052);
  animGroup.add(blowerBox, blowerVent);
  makeStrutBetween('stand_rear_conduit', [0.06, L.footH + L.baseH * 0.52, -L.baseD * 0.5 - 0.022], [0.06, L.firstTierY + (L.bootTiers - 1) * L.tierStepY, L.backZ - 0.016], 0.011, matTrim, { parent: animGroup, embed: 0.010 });

  const rPeg = 0.015;
  const pegLen = 0.19;
  const pegGeo = makeLatheProfile([
    [0, 0], [rPeg * 1.35, 0], [rPeg * 1.25, 0.022], [rPeg, 0.032],
    [rPeg * 0.92, pegLen - 0.022], [rPeg * 1.15, pegLen - 0.010], [rPeg * 0.85, pegLen], [0, pegLen]
  ], 10);
  const ledRingGeo = makeLatheProfile([
    [0, 0], [rPeg * 1.48, 0], [rPeg * 1.48, 0.010], [0, 0.010]
  ], 10);

  const pairsPerTier = L.standW >= 1.22 ? 3 : 2;
  const pegCount = pairsPerTier * 2;

  const buildBootProp = (namePrefix, isLeft) => {
    const g = makeGroup(namePrefix);
    const sgn = isLeft ? 1 : -1;
    const sole = makeMesh(`${namePrefix}_sole`, makeRoundedBox(0.092, 0.022, 0.236, 0.008, 2, 2.3), matRubber);
    sole.position.set(0, 0.011, 0);
    const vamp = makeMesh(`${namePrefix}_vamp`, makeRoundedBox(0.088, 0.064, 0.218, 0.022, 2, 2.2), matBoot);
    vamp.position.set(0, 0.050, 0.004);
    const cuffGeo = makeLatheProfile([
      [0, 0], [0.044, 0], [0.046, 0.045], [0.042, 0.088], [0.046, 0.096], [0, 0.096]
    ], 10, [0.95, 1.0, 1.12]);
    const cuff = makeMesh(`${namePrefix}_cuff`, cuffGeo, matBoot);
    cuff.position.set(0, 0.068, -0.048);
    const collar = makeMesh(`${namePrefix}_collar`, makeLatheProfile([[0, 0], [0.047, 0], [0.047, 0.016], [0, 0.016]], 10, [0.96, 1.0, 1.12]), matStripe);
    collar.position.set(0, 0.150, -0.048);
    const stripe = makeMesh(`${namePrefix}_stripe`, makeRoundedBox(0.014, 0.026, 0.115, 0.005, 1, 2.4), matStripe);
    stripe.position.set(sgn * 0.042, 0.054, 0.010);
    const tongue = makeMesh(`${namePrefix}_tongue`, makeRoundedBox(0.052, 0.046, 0.064, 0.008, 1, 2.3), matStripe);
    tongue.position.set(0, 0.092, 0.004);
    tongue.rotation.x = -0.35;
    g.add(sole, vamp, cuff, collar, stripe, tongue);
    cuffGeo.dispose();
    return g;
  };

  for (let ti = 0; ti < L.bootTiers; ti++) {
    const ty = L.firstTierY + ti * L.tierStepY;
    const shelfFrame = markNamedPart(makeMesh(`stand_tier_${ti + 1}_frame`, bakeConvexEdgeHighlight(makeRoundedBox(L.innerW + 0.016, 0.034, L.shelfD, 0.009, 2, smooth)), matFrame));
    shelfFrame.position.set(0, ty, L.shelfZ);
    const dripTray = makeMesh(`stand_tier_${ti + 1}_tray`, makeRecessedPanel(L.innerW - 0.024, 0.020, L.shelfD - 0.036, 0.018, 0.012, 0.004, { upAxis: '+y' }), matRubber);
    dripTray.position.set(0, ty + 0.022, L.shelfZ);
    const frontLip = makeMesh(`stand_tier_${ti + 1}_lip`, bakeConvexEdgeHighlight(makeRoundedBox(L.innerW + 0.012, 0.016, 0.018, 0.005, 1, smooth)), matTrim);
    frontLip.position.set(0, ty + 0.024, L.shelfZ + L.shelfD * 0.5 - 0.008);
    const manifoldBar = makeMesh(`stand_tier_${ti + 1}_manifold`, makeRoundedBox(L.innerW - 0.016, 0.032, 0.036, 0.008, 1, smooth), matFrame);
    manifoldBar.position.set(0, ty + 0.036, L.backZ + 0.042);
    animGroup.add(shelfFrame, dripTray, frontLip, manifoldBar);

    for (const sx of [-1, 1]) {
      const ux = sx * (L.standW * 0.5 - L.uprightW * 0.5 - 0.006);
      makeStrutBetween(
        `stand_tier_${ti + 1}_brace_${sx > 0 ? 'l' : 'r'}`,
        [ux, ty - 0.11, L.backZ + 0.056],
        [ux, ty - 0.006, L.shelfZ + L.shelfD * 0.34],
        0.012,
        matFrame,
        { parent: animGroup, embed: 0.012 }
      );
    }

    const usableW = L.innerW - 0.12;
    for (let pi = 0; pi < pegCount; pi++) {
      const u = pegCount === 1 ? 0.5 : pi / (pegCount - 1);
      const px = -usableW * 0.5 + u * usableW;
      const peg = makeMesh(`tier_${ti + 1}_nozzle_${pi + 1}`, pegGeo, matTrim);
      peg.position.set(px, ty + 0.044, L.backZ + 0.054);
      peg.rotation.x = 0.46;
      const led = makeMesh(`tier_${ti + 1}_led_${pi + 1}`, ledRingGeo, matGlow, false);
      led.position.set(px, ty + 0.048, L.backZ + 0.056);
      led.rotation.x = 0.46;
      animGroup.add(peg, led);

      if (hasDisplayBoots) {
        if (ti === 0) {
          const boot = buildBootProp(`boot_t1_${pi + 1}`, pi % 2 === 0);
          boot.position.set(px, ty + 0.022, L.shelfZ + 0.030);
          boot.rotation.y = (pi % 2 === 0 ? 0.08 : -0.08);
          animGroup.add(boot);
        } else if (ti === 1 && pi < 2) {
          const dryBoot = buildBootProp(`boot_t2_${pi + 1}`, pi % 2 === 0);
          dryBoot.position.set(px, ty + 0.022, L.shelfZ + 0.030);
          dryBoot.rotation.y = (pi % 2 === 0 ? 0.06 : -0.06);
          animGroup.add(dryBoot);
        } else if (ti === 2 && pi >= pegCount - 2) {
          const topBoot = buildBootProp(`boot_t3_${pi + 1}`, pi % 2 === 0);
          topBoot.position.set(px, ty + 0.022, L.shelfZ + 0.030);
          topBoot.rotation.y = (pi % 2 === 0 ? 0.07 : -0.07);
          animGroup.add(topBoot);
        }
      }
    }
  }
  pegGeo.dispose();
  ledRingGeo.dispose();
  boltGeo.dispose();

  const topShelf = markNamedPart(makeMesh('stand_top_shelf', bakeConvexEdgeHighlight(makeRoundedBox(L.standW + 0.016, 0.040, L.shelfD + 0.05, 0.012, 2, smooth)), matWood));
  topShelf.position.set(0, L.totalH, L.shelfZ);
  animGroup.add(topShelf);

  const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022, 0.048, L.shelfD + 0.01, 0.006, 1, smooth));
  for (const sx of [-1, 1]) {
    const rail = makeMesh(`stand_top_rail_${sx > 0 ? 'l' : 'r'}`, railGeo, matTrim);
    rail.position.set(sx * (L.standW * 0.5 - 0.012), L.totalH + 0.038, L.shelfZ);
    animGroup.add(rail);
  }
  railGeo.dispose();

  const headerLed = makeMesh('stand_header_led', makeRoundedBox(L.innerW * 0.72, 0.012, 0.016, 0.004, 1, 2.5), matGlow, false);
  headerLed.position.set(0, L.totalH - 0.024, L.shelfZ + L.shelfD * 0.5 - 0.014);
  animGroup.add(headerLed);

  const plaqueFrame = markNamedPart(makeMesh('stand_plaque_frame', bakeConvexEdgeHighlight(makeRoundedBox(L.plaqueW, L.plaqueH, 0.026, 0.008, 2, smooth)), matFrame));
  mountOnBounds(plaqueFrame, topShelf, '+z', 0.008, [0, 0.038, 0], animGroup);

  const matPlaqueDecal = makeCanvasDecal('mat_arena_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1C222B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.fillRect(24, 24, 18, h - 48);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 46px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ARENA BOOTS', w * 0.52, h * 0.40, w - 92);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('PRO DRYING STATION • 07', w * 0.52, h * 0.74, w - 92);
  }, { width: 512, height: 160, roughness: 0.30, metalness: 0.20, transparent: false });

  mountSurfaceDecal('stand_plaque_decal', plaqueFrame, matPlaqueDecal, [L.plaqueW * 0.90, L.plaqueH * 0.82], {
    face: '+z',
    surfaceOffset: 0.0045,
    parent: animGroup
  });

  addSocket('interior_socket', drawerOff, [0, drawerFloorY + 0.02, -L.drawerD * 0.45], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0, L.totalH + 0.020, L.shelfZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [-L.innerW * 0.26, L.firstTierY + 0.022, L.shelfZ + 0.02], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_2', animGroup, [L.innerW * 0.26, L.firstTierY + 0.022, L.shelfZ + 0.02], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_3', animGroup, [0, L.firstTierY + L.tierStepY + 0.022, L.shelfZ + 0.02], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_arena_boot_stand',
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