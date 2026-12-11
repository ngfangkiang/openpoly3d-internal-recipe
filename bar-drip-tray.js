// Asset: bar_drip_tray | Pack: retail_shop | OpenPoly3D V1.0 Recipe
// Commercial countertop bar drip tray with hinged slatted grate, optional star glass rinser, and rear drain plumbing.
export const meta = {
  id: 'bar_drip_tray',
  name: 'Bar Drip Tray',
  pack: 'retail_shop',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'countertop',
    clearanceRadius: 0.45,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_countertop', 'openable_grate', 'glass_rinser', 'customizable_colorway'],
  sceneTags: ['bar', 'pub', 'cafe', 'drip_tray', 'beverage', 'countertop', 'retail_shop', 'stainless'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Center of drip grate for placing pint glasses, mugs, or cocktail shakers',
    slot_1: 'Left pour position on the drip grate under tap or rinser',
    slot_2: 'Right pour position on the drip grate for secondary glassware',
    interior_socket: 'Inside recessed catch basin for cleaning brush or drain strainer accessories',
    custom_drain_port: 'Rear barbed brass drain outlet for connecting under-counter drain tubing'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'brushed_steel',
      options: ['brushed_steel', 'antique_brass', 'matte_obsidian']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    trayWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.56,
      min: 0.36,
      max: 0.80,
      step: 0.04
    },
    hasGlassRinser: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasBacksplash: {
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
    }
  },
  presets: {
    default_hero: {
      label: 'Draft Bar Drip Tray',
      values: { colorway: 'brushed_steel', accentColor: '', trayWidth: 0.56, hasGlassRinser: true, hasBacksplash: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Espresso Tray',
      values: { colorway: 'matte_obsidian', accentColor: '', trayWidth: 0.36, hasGlassRinser: false, hasBacksplash: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Wide Pub Tap Tray',
      values: { colorway: 'antique_brass', accentColor: '', trayWidth: 0.80, hasGlassRinser: true, hasBacksplash: true, openAmount: 0.7, nightMode: false }
    },
    night_or_state: {
      label: 'Neon Cocktail Bar Tray',
      values: { colorway: 'matte_obsidian', accentColor: '#00E5FF', trayWidth: 0.60, hasGlassRinser: true, hasBacksplash: false, openAmount: 0.4, nightMode: true }
    },
    alt_silhouette: {
      label: 'Low-Profile Brass Tray',
      values: { colorway: 'antique_brass', accentColor: '#FF9E2C', trayWidth: 0.48, hasGlassRinser: false, hasBacksplash: true, openAmount: 0.2, nightMode: false }
    }
  },
  relatedAssets: [
    'draft_beer_tap_tower',
    'bar_speed_rail',
    'cocktail_shaker_set',
    'wooden_bar_stool'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['brushed_steel', 'antique_brass', 'matte_obsidian'], 'brushed_steel');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const trayWidth = clamp(options.trayWidth, 0.36, 0.80, 0.56);
  const hasGlassRinser = options.hasGlassRinser !== undefined ? Boolean(options.hasGlassRinser) : true;
  const hasBacksplash = options.hasBacksplash !== undefined ? Boolean(options.hasBacksplash) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, trayWidth, hasGlassRinser, hasBacksplash, openAmount, nightMode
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
    brushed_steel: {
      body: '#B8C4D0', grate: '#CFD8E2', hardware: '#D4A24C',
      trim: '#3A414A', rubber: '#23272E', liquid: '#C97B2B', glow: '#00E5FF',
      badgeBg: '#252B33', badgeInk: '#E8EFF5'
    },
    antique_brass: {
      body: '#C69546', grate: '#D8AD5E', hardware: '#8F6428',
      trim: '#3B2F26', rubber: '#26211D', liquid: '#B6631E', glow: '#FF9E2C',
      badgeBg: '#2D2218', badgeInk: '#F4D58D'
    },
    matte_obsidian: {
      body: '#323842', grate: '#495260', hardware: '#D4A24C',
      trim: '#22262E', rubber: '#181B20', liquid: '#D48A2C', glow: '#00E5FF',
      badgeBg: '#191D24', badgeInk: '#D4A24C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.brushed_steel;
  const glowHex = resolveHex(accentColor, pal.glow);

  const trayW = trayWidth;
  const trayD = 0.21;
  const footH = 0.014;
  const basinH = 0.052;
  const wallT = 0.016;
  const recessD = 0.038;
  const innerW = trayW - wallT * 2;
  const innerD = trayD - wallT * 2;
  const cavityFloorY = footH + basinH - recessD;
  const grateW = innerW - 0.008;
  const grateD = innerD - 0.008;
  const grateH = 0.010;
  const grateBarW = 0.013;
  const hingeY = footH + basinH - grateH * 0.5;
  const hingeZ = -innerD * 0.5 + 0.004;
  const splashH = 0.145;
  const splashD = 0.020;
  const rFoot = 0.018;
  const rDrain = 0.024;
  const rRinser = 0.044;
  const rinserX = -grateW * 0.27;
  const slatCount = Math.max(5, Math.min(9, Math.round(trayW * 12)));

  const L = strictLayout({
    trayW, trayD, footH, basinH, wallT, recessD, innerW, innerD,
    cavityFloorY, grateW, grateD, grateH, grateBarW, hingeY, hingeZ,
    splashH, splashD, rFoot, rDrain, rRinser, rinserX, slatCount
  });

  const matBody = makeMat('mat_tray_body', 'primary_surface', {
    color: pal.body,
    roughness: colorway === 'matte_obsidian' ? 0.46 : 0.26,
    metalness: colorway === 'matte_obsidian' ? 0.34 : 0.56,
    hdrMetalness: colorway === 'matte_obsidian' ? 0.52 : 0.90,
    microKind: 'metal',
    weathering: roleProfile.weatheringPreset
  });
  const matGrate = makeMat('mat_tray_grate', 'secondary_trim', {
    color: pal.grate,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.92,
    microKind: 'metal'
  });
  const matHardware = makeMat('mat_tray_hardware', 'metal_hardware', {
    color: pal.hardware,
    roughness: 0.22,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matTrim = makeMat('mat_tray_trim', 'metal_hardware', {
    color: pal.trim,
    roughness: 0.58,
    metalness: 0.28,
    hdrMetalness: 0.48
  });
  const matRubber = makeMat('mat_tray_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.88,
    metalness: 0.02,
    microKind: 'rubber'
  });
  const matLiquid = makeMat('mat_tray_liquid', 'glass_clear', {
    color: pal.liquid,
    roughness: 0.10,
    metalness: 0.12,
    clearcoat: 0.7,
    clearcoatRoughness: 0.08
  });
  const matGlow = makeMat('mat_tray_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.08,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.20,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.20,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
    const p = PALETTES[applied.colorway] || PALETTES.brushed_steel;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_tray_body) {
      matByName.mat_tray_body.color.set(p.body);
      setBasePbr(matByName.mat_tray_body, {
        roughness: applied.colorway === 'matte_obsidian' ? 0.46 : 0.26,
        metalness: applied.colorway === 'matte_obsidian' ? 0.34 : 0.56,
        hdrMetalness: applied.colorway === 'matte_obsidian' ? 0.52 : 0.90
      });
    }
    if (matByName.mat_tray_grate) matByName.mat_tray_grate.color.set(p.grate);
    if (matByName.mat_tray_hardware) matByName.mat_tray_hardware.color.set(p.hardware);
    if (matByName.mat_tray_trim) matByName.mat_tray_trim.color.set(p.trim);
    if (matByName.mat_tray_rubber) matByName.mat_tray_rubber.color.set(p.rubber);
    if (matByName.mat_tray_liquid) matByName.mat_tray_liquid.color.set(p.liquid);
    if (matByName.mat_tray_glow) {
      matByName.mat_tray_glow.color.set(gHex);
      setDayEmissive(matByName.mat_tray_glow, gHex, 0.20);
      setNightEmissive(matByName.mat_tray_glow, gHex, 1.45);
    }
  });

  // Primary hollow catch basin
  const basinGeo = makeRecessedPanel(L.trayW, L.basinH, L.trayD, L.wallT, L.recessD, 0.006, { upAxis: '+y' });
  const basinMesh = markNamedPart(makeMesh('tray_basin_body', basinGeo, matBody));
  basinMesh.position.set(0, L.footH + L.basinH * 0.5, 0);
  animGroup.add(basinMesh);
  basinGeo.dispose();

  // Four flanged non-slip rubber bumper feet
  const footGeo = makeLatheProfile([
    [0, 0],
    [L.rFoot, 0],
    [L.rFoot * 0.96, L.footH * 0.45],
    [L.rFoot * 0.78, L.footH + 0.006],
    [0, L.footH + 0.006]
  ], 12);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`tray_foot_${tag}`, footGeo, matRubber);
      foot.position.set(sx * (L.trayW * 0.5 - 0.042), 0, sz * (L.trayD * 0.5 - 0.038));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  // Recessed drain sump, brass strainer, amber catch film & silicone grate pads
  const drainX = hasGlassRinser ? L.trayW * 0.16 : 0;
  const drainBowlGeo = makeLatheProfile([
    [0, 0],
    [L.rDrain * 0.55, 0],
    [L.rDrain, 0.008],
    [L.rDrain * 0.86, 0.009],
    [L.rDrain * 0.45, 0.002],
    [0, 0.002]
  ], 14);
  const drainBowl = markNamedPart(makeMesh('tray_inner_drain_bowl', drainBowlGeo, matTrim));
  drainBowl.position.set(drainX, L.cavityFloorY - 0.001, 0);
  animGroup.add(drainBowl);
  drainBowlGeo.dispose();

  const strainerGeo = makeLatheProfile([
    [0, 0],
    [L.rDrain * 0.76, 0],
    [L.rDrain * 0.76, 0.005],
    [0, 0.005]
  ], 12);
  const strainer = makeMesh('tray_drain_strainer', strainerGeo, matHardware);
  strainer.position.set(drainX, L.cavityFloorY + 0.002, 0);
  animGroup.add(strainer);
  strainerGeo.dispose();

  const liquidFilm = makeMesh(
    'tray_liquid_film',
    makeRoundedBox(L.innerW - 0.018, 0.004, L.innerD - 0.018, 0.002, 1, 2.4),
    matLiquid,
    false
  );
  liquidFilm.position.set(0, L.cavityFloorY + 0.0025, 0);
  animGroup.add(liquidFilm);

  const gasketGeo = makeRoundedBox(0.010, 0.006, L.innerD - 0.022, 0.002, 1, 2.4);
  for (const sgn of [-1, 1]) {
    const pad = makeMesh(`tray_gasket_${sgn > 0 ? 'l' : 'r'}`, gasketGeo, matRubber);
    pad.position.set(sgn * (L.innerW * 0.5 - 0.006), L.hingeY - L.grateH * 0.5 - 0.002, 0);
    animGroup.add(pad);
  }
  gasketGeo.dispose();

  // Subtle front under-lip mood LED bar (localized <= 10% accent)
  const ledStrip = markNamedPart(makeMesh(
    'tray_front_led_strip',
    makeRoundedBox(L.trayW * 0.62, 0.005, 0.006, 0.002, 1, 2.4),
    matGlow,
    false
  ));
  ledStrip.position.set(0, L.footH + 0.008, L.trayD * 0.5 + 0.001);
  animGroup.add(ledStrip);

  // Front raised manufacturer badge + crisp canvas decal
  const badgeW = Math.min(0.11, L.trayW * 0.24);
  const badgeH = 0.022;
  const badgePlate = markNamedPart(makeMesh(
    'tray_front_badge_plate',
    bakeConvexEdgeHighlight(makeRoundedBox(badgeW, badgeH, 0.006, 0.002, 1, 2.8)),
    matTrim
  ));
  mountOnBounds(badgePlate, basinMesh, '+z', 0.002, [0, 0.004, 0], animGroup);

  const matBadgeDecal = makeCanvasDecal('mat_tray_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.badgeBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.hardware;
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = pal.badgeInk;
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('DRAFT PRO', w * 0.5, h * 0.52, w - 36);
  }, { width: 256, height: 96, roughness: 0.30, metalness: 0.24 });
  mountSurfaceDecal('tray_front_badge_decal', badgePlate, matBadgeDecal, [badgeW * 0.90, badgeH * 0.84], {
    face: '+z',
    surfaceOffset: 0.0045,
    parent: animGroup
  });

  // Rear (-Z) brass drain bulkhead, curved elbow, barbed hose tail & mounting clamps
  const drainFlangeGeo = makeLatheProfile([
    [0, 0],
    [0.018, 0],
    [0.018, 0.012],
    [0.012, 0.014],
    [0.012, 0.024],
    [0, 0.024]
  ], 10);
  const drainFlange = markNamedPart(makeMesh('tray_rear_drain_flange', drainFlangeGeo, matHardware));
  drainFlange.rotation.x = -Math.PI * 0.5;
  drainFlange.position.set(drainX, L.footH + 0.020, -L.trayD * 0.5 + 0.006);
  animGroup.add(drainFlange);
  drainFlangeGeo.dispose();

  const elbowGeo = makeTaperedTube([
    [drainX, L.footH + 0.020, -L.trayD * 0.5 - 0.010],
    [drainX, L.footH + 0.020, -L.trayD * 0.5 - 0.036],
    [drainX, L.footH + 0.014, -L.trayD * 0.5 - 0.048],
    [drainX, L.footH + 0.002, -L.trayD * 0.5 - 0.052]
  ], [0.0095, 0.0095, 0.009, 0.0085], 12, 10, { capEnds: true });
  const drainElbow = markNamedPart(makeMesh('tray_rear_drain_elbow', elbowGeo, matHardware));
  animGroup.add(drainElbow);
  elbowGeo.dispose();

  const barbGeo = makeLatheProfile([
    [0, 0],
    [0.0075, 0],
    [0.010, 0.005],
    [0.0075, 0.007],
    [0.010, 0.012],
    [0.0085, 0.016],
    [0, 0.016]
  ], 10);
  const hoseBarb = makeMesh('tray_rear_hose_barb', barbGeo, matHardware);
  hoseBarb.position.set(drainX, L.footH - 0.010, -L.trayD * 0.5 - 0.052);
  animGroup.add(hoseBarb);
  barbGeo.dispose();

  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028, 0.022, 0.016, 0.003, 1, 2.6));
  const knuckleGeo = makeLatheProfile([
    [0, -0.014],
    [0.0075, -0.014],
    [0.0075, 0.014],
    [0, 0.014]
  ], 10);
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const clampMesh = makeMesh(`tray_rear_clamp_${tag}`, clampGeo, matTrim);
    clampMesh.position.set(sgn * (L.trayW * 0.34), L.footH + 0.016, -L.trayD * 0.5 - 0.004);
    animGroup.add(clampMesh);

    const knuckle = makeMesh(`tray_hinge_knuckle_${tag}`, knuckleGeo, matHardware);
    knuckle.rotation.z = Math.PI * 0.5;
    knuckle.position.set(sgn * (L.grateW * 0.32), L.hingeY, L.hingeZ - 0.004);
    animGroup.add(knuckle);
  }
  clampGeo.dispose();
  knuckleGeo.dispose();

  // Fixed basin spray post when glass rinser is enabled (revealed cleanly when grate lifts)
  if (hasGlassRinser) {
    const postGeo = makeLatheProfile([
      [0, 0],
      [0.016, 0],
      [0.015, 0.006],
      [0.010, 0.009],
      [0.009, 0.020],
      [0.013, 0.024],
      [0.011, 0.028],
      [0, 0.028]
    ], 12);
    const nozzlePost = markNamedPart(makeMesh('rinser_nozzle_post', postGeo, matHardware));
    nozzlePost.position.set(L.rinserX, L.cavityFloorY - 0.001, 0);
    animGroup.add(nozzlePost);
    postGeo.dispose();

    const ledRing = makeMesh('rinser_led_ring', new THREE.TorusGeometry(0.019, 0.0028, 8, 18), matGlow, false);
    ledRing.rotation.x = Math.PI * 0.5;
    ledRing.position.set(L.rinserX, L.cavityFloorY + 0.005, 0);
    animGroup.add(ledRing);
  }

  // Optional rear backsplash guard with side gussets, tap collars & pub crest decal
  let splashMesh = null;
  if (hasBacksplash) {
    const splashW = L.trayW - 0.012;
    const splashZ = -L.trayD * 0.5 - L.splashD * 0.5 + 0.004;
    const splashY = L.footH + L.basinH + L.splashH * 0.5 - 0.014;
    splashMesh = markNamedPart(makeMesh(
      'tray_backsplash_panel',
      makeRoundedBox(splashW, L.splashH + 0.028, L.splashD, 0.005, 2, 2.5),
      matBody
    ));
    splashMesh.position.set(0, splashY, splashZ);
    animGroup.add(splashMesh);

    const topLip = makeMesh(
      'tray_backsplash_top_lip',
      bakeConvexEdgeHighlight(makeRoundedBox(splashW + 0.008, 0.012, L.splashD + 0.008, 0.004, 1, 2.6)),
      matGrate
    );
    topLip.position.set(0, L.footH + L.basinH + L.splashH + 0.002, splashZ + 0.002);
    animGroup.add(topLip);

    const wingGeo = makeBeveledExtrude(
      [[0, 0], [0.048, 0], [0.008, L.splashH * 0.72], [0, L.splashH * 0.72]],
      0.010, 0.0025, { axis: 'x', cornerRadius: 0.004, bevelSegments: 1 }
    );
    const collarGeo = makeLatheProfile([
      [0, 0],
      [0.016, 0],
      [0.016, 0.008],
      [0.011, 0.012],
      [0, 0.012]
    ], 12);
    for (const sgn of [-1, 1]) {
      const tag = sgn > 0 ? 'l' : 'r';
      const wing = makeMesh(`tray_backsplash_wing_${tag}`, wingGeo, matTrim);
      wing.position.set(sgn * (splashW * 0.5 - 0.006), L.footH + L.basinH - 0.008, splashZ + L.splashD * 0.5 - 0.004);
      animGroup.add(wing);

      const collar = makeMesh(`tray_tap_collar_${tag}`, collarGeo, matHardware);
      collar.rotation.x = Math.PI * 0.5;
      collar.position.set(sgn * (splashW * 0.34), L.footH + L.basinH + L.splashH * 0.62, splashZ + L.splashD * 0.5 - 0.002);
      animGroup.add(collar);
    }
    wingGeo.dispose();
    collarGeo.dispose();

    const plaqueW = Math.min(0.18, splashW * 0.44);
    const plaqueH = 0.056;
    const plaqueFrame = markNamedPart(makeMesh(
      'tray_backsplash_plaque',
      bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, 0.007, 0.003, 1, 2.8)),
      matHardware
    ));
    mountOnBounds(plaqueFrame, splashMesh, '+z', 0.002, [0, 0.012, 0], animGroup);

    const matSplashDecal = makeCanvasDecal('mat_tray_splash_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = pal.badgeBg;
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = pal.hardware;
      ctx2d.lineWidth = 8;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = pal.badgeInk;
      ctx2d.font = 'bold 54px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('CRAFT TAP', w * 0.5, h * 0.38, w - 48);
      ctx2d.fillStyle = pal.hardware;
      ctx2d.font = '600 28px sans-serif';
      ctx2d.fillText('BAR STATION · EST. 1924', w * 0.5, h * 0.72, w - 48);
    }, { width: 512, height: 192, roughness: 0.32, metalness: 0.22 });
    mountSurfaceDecal('tray_backsplash_decal', plaqueFrame, matSplashDecal, [plaqueW * 0.90, plaqueH * 0.84], {
      face: '+z',
      surfaceOffset: 0.0045,
      parent: animGroup
    });
  }

  // Zeroed hinge pivot for lift-up removable drip grate (capped at -72 deg to clear backsplash)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.hingeY, L.hingeZ], {
    role: 'grate_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-72, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.18, 0, 0] });

  const grateCenterZ = L.grateD * 0.5;
  const sideSpanD = L.grateD - L.grateBarW * 2;
  const innerSpanW = L.grateW - L.grateBarW * 2;

  // Non-overlapping 4-rail grate perimeter frame
  const fbBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.grateW, L.grateH, L.grateBarW, 0.0025, 1, 2.6));
  const grateFront = markNamedPart(makeMesh('grate_frame_front', fbBarGeo, matGrate));
  grateFront.position.set(0, 0, L.grateD - L.grateBarW * 0.5);
  const grateBack = makeMesh('grate_frame_back', fbBarGeo, matGrate);
  grateBack.position.set(0, 0, L.grateBarW * 0.5);
  lidOffset.add(grateFront, grateBack);
  fbBarGeo.dispose();

  const lrBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.grateBarW, L.grateH, sideSpanD, 0.0025, 1, 2.6));
  for (const sgn of [-1, 1]) {
    const sideRail = makeMesh(`grate_frame_${sgn > 0 ? 'l' : 'r'}`, lrBarGeo, matGrate);
    sideRail.position.set(sgn * (L.grateW * 0.5 - L.grateBarW * 0.5), 0, grateCenterZ);
    lidOffset.add(sideRail);
  }
  lrBarGeo.dispose();

  // Slatted drainage bars spanning the grate opening (skipping center of glass rinser when active)
  const slatGeo = makeRoundedBox(0.009, L.grateH - 0.001, sideSpanD - 0.002, 0.002, 1, 2.5);
  for (let i = 0; i < L.slatCount; i++) {
    const t = (i + 1) / (L.slatCount + 1);
    const sx = -innerSpanW * 0.5 + t * innerSpanW;
    if (hasGlassRinser && Math.abs(sx - L.rinserX) < L.rRinser * 0.88) continue;
    const slat = makeMesh(`grate_slat_${i + 1}`, slatGeo, matGrate);
    slat.position.set(sx, 0, grateCenterZ);
    lidOffset.add(slat);
  }
  slatGeo.dispose();

  // Underside cross stiffener ribs offset cleanly below slats (zero coplanar crossing)
  const ribGeo = makeRoundedBox(innerSpanW - 0.004, 0.004, 0.008, 0.001, 1, 2.4);
  for (const [ri, rz] of [[1, grateCenterZ - sideSpanD * 0.26], [2, grateCenterZ + sideSpanD * 0.26]]) {
    const rib = makeMesh(`grate_cross_rib_${ri}`, ribGeo, matTrim);
    rib.position.set(0, -L.grateH * 0.5 - 0.0025, rz);
    lidOffset.add(rib);
  }
  ribGeo.dispose();

  // Front thumb-lift finger pull tab & rear hinge leaves
  const pullMesh = markNamedPart(makeMesh(
    'grate_finger_pull',
    bakeConvexEdgeHighlight(makeRoundedBox(0.056, 0.007, 0.016, 0.0025, 1, 2.6)),
    matHardware
  ));
  pullMesh.position.set(0, L.grateH * 0.5 + 0.002, L.grateD - 0.006);
  lidOffset.add(pullMesh);

  const leafGeo = makeRoundedBox(0.022, 0.006, 0.016, 0.002, 1, 2.5);
  for (const sgn of [-1, 1]) {
    const leaf = makeMesh(`grate_hinge_leaf_${sgn > 0 ? 'l' : 'r'}`, leafGeo, matHardware);
    leaf.position.set(sgn * (L.grateW * 0.32), 0, 0.004);
    lidOffset.add(leaf);
  }
  leafGeo.dispose();

  // Optional 5-arm star glass rinser actuator seated inside the grate
  if (hasGlassRinser) {
    const collarRing = markNamedPart(makeMesh(
      'rinser_grate_collar',
      new THREE.TorusGeometry(L.rRinser, 0.0055, 8, 22),
      matHardware
    ));
    collarRing.rotation.x = Math.PI * 0.5;
    collarRing.position.set(L.rinserX, 0.001, grateCenterZ);
    lidOffset.add(collarRing);

    const starHubGeo = makeLatheProfile([
      [0, 0],
      [0.015, 0],
      [0.016, 0.007],
      [0.012, 0.011],
      [0, 0.011]
    ], 12);
    const starHub = markNamedPart(makeMesh('rinser_star_hub', starHubGeo, matGrate));
    starHub.position.set(L.rinserX, 0.001, grateCenterZ);
    lidOffset.add(starHub);
    starHubGeo.dispose();

    const armGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.010, 0.006, L.rRinser * 0.82, 0.002, 1, 2.6));
    for (let ai = 0; ai < 5; ai++) {
      const ang = (ai / 5) * Math.PI * 2;
      const arm = makeMesh(`rinser_star_arm_${ai + 1}`, armGeo, matGrate);
      const rMid = L.rRinser * 0.48;
      arm.position.set(L.rinserX + Math.sin(ang) * rMid, 0.005, grateCenterZ + Math.cos(ang) * rMid);
      arm.rotation.y = ang;
      lidOffset.add(arm);
    }
    armGeo.dispose();
  }

  // Standard sockets & analytical colliders
  addSocket('top_stack', lidOffset, [0, L.grateH * 0.5, grateCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', lidOffset, [hasGlassRinser ? L.rinserX : -L.grateW * 0.25, L.grateH * 0.5, grateCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_2', lidOffset, [L.grateW * 0.25, L.grateH * 0.5, grateCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [0, L.cavityFloorY + 0.008, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('custom_drain_port', animGroup, [drainX, L.footH - 0.010, -L.trayD * 0.5 - 0.052], [Math.PI * 0.5, 0, 0], {
    accepts: ['pipe_port']
  });

  addAutoCollider(basinMesh, {
    name: 'col_tray_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (splashMesh) {
    addAutoCollider(splashMesh, {
      name: 'col_tray_backsplash',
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