// Asset: fishing_tackle_box | Pack: fishing_cozy | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'fishing_tackle_box',
  name: 'Fishing Tackle Box',
  pack: 'fishing_cozy',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.44,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'loot_source', 'customizable_colorway'],
  sceneTags: ['fishing', 'tackle_box', 'cozy', 'outdoor', 'container', 'lures', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Lower tackle box compartment for spools, bobbers, or small pickups',
    slot_1: 'Left organizer bay for lures or bait packs',
    slot_2: 'Right organizer bay for hooks, sinkers, or small tools',
    top_stack: 'Flat top crown of the closed lid for stacking lanterns, cups, or bait tins'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'angler_green',
      options: ['angler_green', 'harbor_red', 'marine_blue']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boxWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.58,
      min: 0.46,
      max: 0.74,
      step: 0.04
    },
    hasCantileverTray: {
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
      label: 'Classic Angler Green',
      values: { colorway: 'angler_green', accentColor: '', boxWidth: 0.58, hasCantileverTray: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Shore Kit',
      values: { colorway: 'marine_blue', accentColor: '', boxWidth: 0.46, hasCantileverTray: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Master Tackle Chest',
      values: { colorway: 'harbor_red', accentColor: '', boxWidth: 0.74, hasCantileverTray: true, openAmount: 0.85, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Night Pier Angler Box',
      values: { colorway: 'marine_blue', accentColor: '#FF9E2C', boxWidth: 0.62, hasCantileverTray: true, openAmount: 0.65, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Deep-Well Harbor Box',
      values: { colorway: 'harbor_red', accentColor: '#00E5FF', boxWidth: 0.66, hasCantileverTray: false, openAmount: 0.45, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'wooden_fishing_rod',
    'wicker_fish_creel',
    'folding_camp_stool',
    'brass_dock_lantern'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeVaultedChestBox, makeLatheProfile,
    makeTaperedTube, makeSmoothBlob, makeBeveledExtrude, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['angler_green', 'harbor_red', 'marine_blue'], 'angler_green');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boxWidth = clamp(options.boxWidth, 0.46, 0.74, 0.58);
  const hasCantileverTray = options.hasCantileverTray !== undefined ? Boolean(options.hasCantileverTray) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, boxWidth, hasCantileverTray, openAmount, nightMode, scale: scaleVal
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
    angler_green: { body: '#2F6F4E', trim: '#E8DEC8', dark: '#31373F', brass: '#D4A24C', lureA: '#D9433B', lureB: '#F2B83B', glow: '#FF9E2C' },
    harbor_red:   { body: '#B83B3B', trim: '#F2E8D5', dark: '#2E343D', brass: '#DEB159', lureA: '#2F6FD6', lureB: '#56A846', glow: '#FF9E2C' },
    marine_blue:  { body: '#2C5C94', trim: '#E6ECEF', dark: '#2A3038', brass: '#C9B278', lureA: '#E55A3C', lureB: '#E8D246', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.angler_green;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const baseW = boxWidth * S;
  const baseH = 0.22 * S;
  const baseD = 0.32 * S;
  const wallT = 0.024 * S;
  const footH = 0.022 * S;
  const lidH = 0.078 * S;
  const archH = 0.032 * S;
  const lidHingeY = footH + baseH;
  const lidHingeZ = -baseD * 0.5;
  const floorY = footH + baseH * 0.22;
  const innerW = baseW - wallT * 2.2;
  const innerD = baseD - wallT * 2.2;
  const trayW = innerW - 0.016 * S;
  const trayH = 0.056 * S;
  const trayD = innerD * 0.72;
  const trayRestY = lidHingeY - trayH * 0.52;
  const lidTopY = lidH + archH;
  const rBobber = 0.026 * S;
  const rSpool = 0.044 * S;
  const rHandle = 0.014 * S;

  const L = strictLayout({
    S, baseW, baseH, baseD, wallT, footH, lidH, archH,
    lidHingeY, lidHingeZ, floorY, innerW, innerD,
    trayW, trayH, trayD, trayRestY, lidTopY,
    rBobber, rSpool, rHandle
  });

  const smoothVal = roleProfile.smoothness || 2.4;
  const matBody = makeMat('mat_tackle_body', 'primary_surface', {
    color: pal.body, roughness: 0.42, metalness: 0.04,
    clearcoat: 0.22, clearcoatRoughness: 0.34,
    microKind: 'panel_lines', weathering: 'subtle'
  });
  const matTrim = makeMat('mat_tackle_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.74, metalness: 0.02,
    microKind: 'rubber', weathering: 'subtle'
  });
  const matDark = makeMat('mat_tackle_dark', 'secondary_trim', {
    color: pal.dark, roughness: 0.84, metalness: 0.02,
    microKind: 'rubber'
  });
  const matBrass = makeMat('mat_tackle_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matSteel = makeMat('mat_tackle_steel', 'metal_hardware', {
    color: '#B8C4D0', roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matCork = makeMat('mat_tackle_cork', 'wood_natural', {
    color: '#C79B6B', roughness: 0.78, metalness: 0.02,
    microKind: 'cork'
  });
  const matLureA = makeMat('mat_tackle_lure_a', 'cloth_accent', {
    color: pal.lureA, roughness: 0.22, metalness: 0.06
  });
  const matLureB = makeMat('mat_tackle_lure_b', 'cloth_accent', {
    color: pal.lureB, roughness: 0.28, metalness: 0.08
  });
  const matLine = makeMat('mat_tackle_line', 'cloth_accent', {
    color: '#DCEAF2', roughness: 0.36, metalness: 0.04
  });
  const matGlass = makeMat('mat_tackle_glass', 'glass_clear', {
    color: '#A8DDF5', roughness: 0.12, metalness: 0.10,
    transparent: true, opacity: 0.44, depthWrite: false
  });
  const matGlow = makeMat('mat_tackle_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.angler_green;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_tackle_body) matByName.mat_tackle_body.color.set(p.body);
    if (matByName.mat_tackle_trim) matByName.mat_tackle_trim.color.set(p.trim);
    if (matByName.mat_tackle_dark) matByName.mat_tackle_dark.color.set(p.dark);
    if (matByName.mat_tackle_brass) matByName.mat_tackle_brass.color.set(p.brass);
    if (matByName.mat_tackle_lure_a) matByName.mat_tackle_lure_a.color.set(p.lureA);
    if (matByName.mat_tackle_lure_b) matByName.mat_tackle_lure_b.color.set(p.lureB);
    if (matByName.mat_tackle_glow) {
      matByName.mat_tackle_glow.color.set(gHex);
      setDayEmissive(matByName.mat_tackle_glow, gHex, 0.16);
      setNightEmissive(matByName.mat_tackle_glow, gHex, 1.45);
    }
  });

  // 1. Primary Hollow Base Tub + Molded Feet & Exterior Hardware
  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.wallT, L.baseH * 0.78, 0.012 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('tackle_base', baseGeo, matBody));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, L.footH + 0.008 * S, 0.068 * S, 0.010 * S, 2, smoothVal));
  const cornerBumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.baseH * 0.86, 0.036 * S, 0.010 * S, 2, smoothVal));
  const rivetGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`tackle_foot_${tag}`, footGeo, matDark);
      foot.position.set(sx * (L.baseW * 0.5 - 0.044 * S), L.footH * 0.5 + 0.004 * S, sz * (L.baseD * 0.5 - 0.044 * S));
      animGroup.add(foot);

      const bumper = makeMesh(`tackle_corner_bumper_${tag}`, cornerBumperGeo, matTrim);
      bumper.position.set(sx * (L.baseW * 0.5 - 0.010 * S), L.footH + L.baseH * 0.48, sz * (L.baseD * 0.5 - 0.010 * S));
      animGroup.add(bumper);
    }

    const sideRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.022 * S, L.baseD * 0.68, 0.005 * S, 1, 2.5));
    const sideRib = makeMesh(`tackle_side_rib_${sx > 0 ? 'l' : 'r'}`, sideRibGeo, matTrim);
    sideRib.position.set(sx * (L.baseW * 0.5 + 0.003 * S), L.footH + L.baseH * 0.34, 0);
    animGroup.add(sideRib);
    sideRibGeo.dispose();

    const loopBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.038 * S, 0.044 * S, 0.005 * S, 1, 2.6));
    const loopBase = makeMesh(`tackle_strap_anchor_${sx > 0 ? 'l' : 'r'}`, loopBaseGeo, matDark);
    loopBase.position.set(sx * (L.baseW * 0.5 + 0.004 * S), L.footH + L.baseH * 0.72, 0);
    animGroup.add(loopBase);
    loopBaseGeo.dispose();

    const dRingGeo = new THREE.TorusGeometry(0.019 * S, 0.0048 * S, 8, 14);
    const dRing = makeMesh(`tackle_strap_ring_${sx > 0 ? 'l' : 'r'}`, dRingGeo, matBrass);
    dRing.rotation.y = Math.PI * 0.5;
    dRing.position.set(sx * (L.baseW * 0.5 + 0.018 * S), L.footH + L.baseH * 0.68, 0);
    animGroup.add(dRing);
    dRingGeo.dispose();
  }
  footGeo.dispose();
  cornerBumperGeo.dispose();

  // Horizontal Structural Molded Ribs (Front & Back)
  const fbRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW * 0.78, 0.020 * S, 0.014 * S, 0.005 * S, 1, 2.5));
  const frontRib = makeMesh('tackle_front_rib', fbRibGeo, matTrim);
  frontRib.position.set(0, L.footH + L.baseH * 0.24, L.baseD * 0.5 + 0.003 * S);
  animGroup.add(frontRib);

  const backRibLow = makeMesh('tackle_back_rib_low', fbRibGeo, matTrim);
  backRibLow.position.set(0, L.footH + L.baseH * 0.24, -L.baseD * 0.5 - 0.003 * S);
  animGroup.add(backRibLow);

  const backRibHigh = makeMesh('tackle_back_rib_high', fbRibGeo, matTrim);
  backRibHigh.position.set(0, L.footH + L.baseH * 0.68, -L.baseD * 0.5 - 0.003 * S);
  animGroup.add(backRibHigh);
  fbRibGeo.dispose();

  // Rear Brass Hinge Knuckles (Back-3/4 Polish)
  const knuckleGeo = new THREE.CylinderGeometry(0.011 * S, 0.011 * S, 0.056 * S, 10);
  for (const [hIdx, hx] of [[1, -L.baseW * 0.30], [2, 0], [3, L.baseW * 0.30]]) {
    const knuckle = makeMesh(`tackle_hinge_knuckle_${hIdx}`, knuckleGeo, matBrass);
    knuckle.rotation.z = Math.PI * 0.5;
    knuckle.position.set(hx, L.lidHingeY, L.lidHingeZ - 0.007 * S);
    animGroup.add(knuckle);
  }
  knuckleGeo.dispose();

  // Front Latch Catch Plates + Rivets
  const catchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.042 * S, 0.014 * S, 0.004 * S, 1, 2.8));
  for (const [cTag, cx] of [['l', L.baseW * 0.28], ['r', -L.baseW * 0.28]]) {
    const catchPlate = markNamedPart(makeMesh(`tackle_catch_${cTag}`, catchGeo, matBrass));
    catchPlate.position.set(cx, L.lidHingeY - 0.036 * S, L.baseD * 0.5 + 0.006 * S);
    animGroup.add(catchPlate);

    const rv = makeMesh(`tackle_catch_rivet_${cTag}`, rivetGeo, matSteel);
    rv.position.set(cx, L.lidHingeY - 0.044 * S, L.baseD * 0.5 + 0.013 * S);
    animGroup.add(rv);
  }
  catchGeo.dispose();

  // Asymmetric Side Pliers Holster & Fishing Pliers (+X Side)
  const holsterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.095 * S, 0.058 * S, 0.008 * S, 2, 2.4, 0.86));
  const holster = markNamedPart(makeMesh('tackle_pliers_holster', holsterGeo, matDark));
  holster.position.set(L.baseW * 0.5 + 0.012 * S, L.footH + L.baseH * 0.44, L.baseD * 0.22);
  animGroup.add(holster);
  holsterGeo.dispose();

  const pliersJawGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.045 * S, 0.018 * S, 0.004 * S, 1, 2.6));
  const pliersJaw = makeMesh('tackle_pliers_head', pliersJawGeo, matSteel);
  pliersJaw.position.set(L.baseW * 0.5 + 0.016 * S, L.footH + L.baseH * 0.64, L.baseD * 0.22);
  animGroup.add(pliersJaw);
  pliersJawGeo.dispose();

  for (const [pTag, pz] of [['a', -0.011 * S], ['b', 0.011 * S]]) {
    const gripPts = [
      [0, 0, 0],
      [0.003 * S, 0.034 * S, pz * 1.15],
      [0.002 * S, 0.068 * S, pz * 1.45]
    ];
    const gripGeo = makeTaperedTube(gripPts, [0.0075 * S, 0.0085 * S, 0.007 * S], 8, 8);
    const grip = makeMesh(`tackle_pliers_grip_${pTag}`, gripGeo, matLureA);
    grip.position.set(L.baseW * 0.5 + 0.016 * S, L.footH + L.baseH * 0.68, L.baseD * 0.22 + pz * 0.35);
    animGroup.add(grip);
    gripGeo.dispose();
  }

  // Front Emblem Decal (256x128 Canvas)
  const matFrontBadge = makeCanvasDecal('mat_tackle_front_badge', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#243038';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E8DEC8';
    ctx2d.beginPath();
    ctx2d.ellipse(w * 0.24, h * 0.48, 28, 14, 0, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.12, h * 0.48);
    ctx2d.lineTo(w * 0.05, h * 0.30);
    ctx2d.lineTo(w * 0.05, h * 0.66);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#F2E8D5';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ANGLER CO.', w * 0.40, h * 0.46, w * 0.52);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 14px sans-serif';
    ctx2d.fillText('COZY TACKLE #07', w * 0.40, h * 0.72, w * 0.52);
  }, { width: 256, height: 128, roughness: 0.32, metalness: 0.22 });

  mountSurfaceDecal('tackle_front_badge', baseMesh, matFrontBadge, [0.18 * S, 0.078 * S], {
    face: '+z',
    offsetUV: [0, 0.022 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 2. Interior Base Compartment Dividers & Fishing Gear
  const baseDivGeo = makeRoundedBox(0.012 * S, L.baseH * 0.42, L.innerD * 0.94, 0.003 * S, 1, 2.4);
  for (const [dIdx, dx] of [[1, -L.innerW * 0.16], [2, L.innerW * 0.16]]) {
    const div = makeMesh(`tackle_base_divider_${dIdx}`, baseDivGeo, matTrim);
    div.position.set(dx, L.floorY + L.baseH * 0.20, 0);
    animGroup.add(div);
  }
  baseDivGeo.dispose();

  // Monofilament Line Spools (Lathe Watertight)
  const spoolH = 0.042 * S;
  const spoolPairs = [
    [0, 0],
    [L.rSpool, 0],
    [L.rSpool, 0.007 * S],
    [L.rSpool * 0.62, 0.009 * S],
    [L.rSpool * 0.62, spoolH - 0.009 * S],
    [L.rSpool, spoolH - 0.007 * S],
    [L.rSpool, spoolH],
    [0, spoolH]
  ];
  const spoolGeo = makeLatheProfile(spoolPairs, 16);
  const lineBandGeo = new THREE.CylinderGeometry(L.rSpool * 0.86, L.rSpool * 0.86, spoolH * 0.58, 14);
  for (const [spIdx, spX, spZ] of [[1, -L.innerW * 0.32, 0.038 * S], [2, -L.innerW * 0.32, -0.052 * S]]) {
    const spool = markNamedPart(makeMesh(`tackle_line_spool_${spIdx}`, spoolGeo, matDark));
    spool.position.set(spX, L.floorY - 0.004 * S, spZ);
    animGroup.add(spool);

    const lineWrap = makeMesh(`tackle_line_wrap_${spIdx}`, lineBandGeo, matLine);
    lineWrap.position.set(spX, L.floorY + spoolH * 0.5 - 0.004 * S, spZ);
    animGroup.add(lineWrap);
  }
  spoolGeo.dispose();
  lineBandGeo.dispose();

  // Classic Red-and-White Round Bobbers in Center Bay
  const bobberTopGeo = new THREE.SphereGeometry(L.rBobber, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.52);
  const bobberBotGeo = new THREE.SphereGeometry(L.rBobber, 12, 8, 0, Math.PI * 2, Math.PI * 0.48, Math.PI * 0.52);
  const bobberStemGeo = new THREE.CylinderGeometry(0.0038 * S, 0.0038 * S, L.rBobber * 2.55, 8);

  for (const [bIdx, bx, bz, rotZ] of [[1, -0.025 * S, 0.044 * S, 0.28], [2, 0.032 * S, -0.038 * S, -0.35]]) {
    const bTop = makeMesh(`tackle_bobber_top_${bIdx}`, bobberTopGeo, matLureA);
    bTop.position.set(bx, L.floorY + L.rBobber * 0.88, bz);
    bTop.rotation.z = rotZ;
    animGroup.add(bTop);

    const bBot = makeMesh(`tackle_bobber_bot_${bIdx}`, bobberBotGeo, matTrim);
    bBot.position.set(bx, L.floorY + L.rBobber * 0.88, bz);
    bBot.rotation.z = rotZ;
    animGroup.add(bBot);

    const bStem = makeMesh(`tackle_bobber_stem_${bIdx}`, bobberStemGeo, matBrass);
    bStem.position.set(bx, L.floorY + L.rBobber * 0.88, bz);
    bStem.rotation.z = rotZ;
    animGroup.add(bStem);
  }
  bobberTopGeo.dispose();
  bobberBotGeo.dispose();
  bobberStemGeo.dispose();

  // Crankbait Fish Lure in Right Bay
  const crankGeo = makeSmoothBlob(0.024 * S, {
    wSeg: 12, hSeg: 8, amp: 0.05, freq: 2.2, scaleX: 0.72, scaleY: 0.82, scaleZ: 2.35, seed: 11
  });
  const crankMesh = markNamedPart(makeMesh('tackle_crankbait_lure', crankGeo, matLureB));
  crankMesh.position.set(L.innerW * 0.32, L.floorY + 0.018 * S, 0.01 * S);
  crankMesh.rotation.y = 0.22;
  animGroup.add(crankMesh);
  crankGeo.dispose();

  const lipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.005 * S, 0.028 * S, 0.002 * S, 1, 2.4));
  const crankLip = makeMesh('tackle_crankbait_lip', lipGeo, matGlass);
  crankLip.position.set(L.innerW * 0.32 + 0.012 * S, L.floorY + 0.012 * S, 0.068 * S);
  crankLip.rotation.set(0.45, 0.22, 0);
  animGroup.add(crankLip);
  lipGeo.dispose();

  // 3. Optional Cantilever Organizer Tray (Structure Knob adds/removes meshes)
  let trayOffset = null;
  if (hasCantileverTray) {
    const trayPivot = markNamedPart(mountPivotAtLocal('tray_pivot', animGroup, [0, L.trayRestY, 0], {
      role: 'cantilever_tray',
      kind: 'prismatic_slide',
      axes: ['z'],
      limitsMeters: { z: [-0.18 * S, 0] },
      defaultOpenRatio: openAmount
    }));
    trayOffset = makeOffsetGroup(trayPivot, 'tray_open_offset', {
      rot: [0, 0, 0],
      pos: [0, openAmount * 0.072 * S, -openAmount * 0.135 * S]
    });

    const trayGeo = makeRecessedPanel(L.trayW, L.trayH, L.trayD, 0.015 * S, L.trayH * 0.78, 0.007 * S, { upAxis: '+y' });
    const trayMesh = markNamedPart(makeMesh('tackle_cantilever_tray', trayGeo, matTrim));
    trayMesh.position.set(0, 0, 0);
    trayOffset.add(trayMesh);
    trayGeo.dispose();

    const trayMidDivGeo = makeRoundedBox(L.trayW - 0.032 * S, L.trayH * 0.64, 0.009 * S, 0.002 * S, 1, 2.2);
    const trayMidDiv = makeMesh('tackle_tray_div_long', trayMidDivGeo, matTrim);
    trayMidDiv.position.set(0, 0.002 * S, 0);
    trayOffset.add(trayMidDiv);
    trayMidDivGeo.dispose();

    const trayCrossDivGeo = makeRoundedBox(0.009 * S, L.trayH * 0.64, L.trayD - 0.032 * S, 0.002 * S, 1, 2.2);
    for (const [tdIdx, tdx] of [[1, -L.trayW * 0.24], [2, 0], [3, L.trayW * 0.24]]) {
      const cDiv = makeMesh(`tackle_tray_div_cross_${tdIdx}`, trayCrossDivGeo, matTrim);
      cDiv.position.set(tdx, 0.002 * S, 0);
      trayOffset.add(cDiv);
    }
    trayCrossDivGeo.dispose();

    // Spoon Lures, Sinker Weights & Glow Jig inside Cantilever Tray
    const spoonGeo = makeBeveledExtrude(
      [[-0.010 * S, -0.024 * S], [0.010 * S, -0.024 * S], [0.014 * S, 0.006 * S], [0, 0.028 * S], [-0.014 * S, 0.006 * S]],
      0.005 * S, 0.002 * S, { axis: 'y', cornerRadius: 0.006 * S, bevelSegments: 1 }
    );
    const spoon1 = makeMesh('tackle_tray_spoon_1', spoonGeo, matBrass);
    spoon1.position.set(-L.trayW * 0.36, -0.008 * S, L.trayD * 0.22);
    spoon1.rotation.y = 0.25;
    trayOffset.add(spoon1);

    const spoon2 = makeMesh('tackle_tray_spoon_2', spoonGeo, matSteel);
    spoon2.position.set(-L.trayW * 0.12, -0.008 * S, -L.trayD * 0.22);
    spoon2.rotation.y = -0.30;
    trayOffset.add(spoon2);
    spoonGeo.dispose();

    const jigGeo = makeSmoothBlob(0.016 * S, {
      wSeg: 10, hSeg: 8, amp: 0.06, freq: 2.5, scaleX: 1.55, scaleY: 0.72, scaleZ: 0.72, seed: 23
    });
    const glowJig = makeMesh('tackle_tray_glow_jig', jigGeo, matGlow, false);
    glowJig.position.set(L.trayW * 0.12, -0.006 * S, L.trayD * 0.22);
    trayOffset.add(glowJig);

    const corkFloat = makeMesh('tackle_tray_cork_float', jigGeo, matCork);
    corkFloat.position.set(L.trayW * 0.36, -0.006 * S, -L.trayD * 0.22);
    trayOffset.add(corkFloat);
    jigGeo.dispose();

    const sinkerGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
    for (const [skIdx, skx, skz] of [[1, -0.012 * S, -0.008 * S], [2, 0.014 * S, 0.010 * S], [3, 0.002 * S, 0.014 * S]]) {
      const sinker = makeMesh(`tackle_tray_sinker_${skIdx}`, sinkerGeo, matDark);
      sinker.position.set(L.trayW * 0.35 + skx, -0.009 * S, L.trayD * 0.21 + skz);
      trayOffset.add(sinker);
    }
    sinkerGeo.dispose();

    // Twin Steel Cantilever Linkage Struts connecting Base Inner Rim -> Tray Sides
    for (const sx of [-1, 1]) {
      const pBase = [sx * (L.innerW * 0.5 - 0.004 * S), L.lidHingeY - 0.025 * S, -L.innerD * 0.24];
      const pTray = [
        sx * (L.trayW * 0.5 + 0.004 * S),
        L.trayRestY + openAmount * 0.072 * S,
        -openAmount * 0.135 * S + L.trayD * 0.16
      ];
      makeStrutBetween(`tackle_cantilever_arm_${sx > 0 ? 'l' : 'r'}`, pBase, pTray, 0.0055 * S, matSteel, {
        embed: 0.010 * S, radialSeg: 8, parent: animGroup
      });
    }
  }

  // 4. Hinged Hollow Vaulted Lid + Top Organizer Window + Articulated Carrying Handle
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.50, 0, 0] });

  const lidGeo = makeVaultedChestBox(L.baseW, L.baseW * 0.96, L.lidH, L.baseD, L.baseD * 0.92, L.archH, {
    hollow: true, wallThickness: 0.024 * S
  });
  const lidMesh = markNamedPart(makeMesh('tackle_lid', lidGeo, matBody));
  lidMesh.position.set(0, L.lidH * 0.5, L.baseD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  // Molded Lid Rim Collar
  const lidRimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW + 0.014 * S, 0.018 * S, L.baseD + 0.014 * S, 0.006 * S, 1, 2.6));
  const lidRim = makeMesh('tackle_lid_rim', lidRimGeo, matTrim);
  lidRim.position.set(0, 0.009 * S, L.baseD * 0.5);
  lidOffset.add(lidRim);
  lidRimGeo.dispose();

  // Top-Down Quick-Access Clear Lure Window (Inset Tray + Translucent Cover)
  const winW = L.baseW * 0.58;
  const winD = L.baseD * 0.34;
  const winFrameGeo = makeRecessedPanel(winW, 0.018 * S, winD, 0.014 * S, 0.012 * S, 0.004 * S, { upAxis: '+y' });
  const winFrame = markNamedPart(makeMesh('tackle_lid_quick_bay', winFrameGeo, matTrim));
  winFrame.position.set(0, L.lidTopY - 0.006 * S, L.baseD * 0.5 - L.baseD * 0.16);
  lidOffset.add(winFrame);
  winFrameGeo.dispose();

  const winGlassGeo = makeRoundedBox(winW - 0.022 * S, 0.007 * S, winD - 0.022 * S, 0.002 * S, 1, 2.4);
  const winGlass = makeMesh('tackle_lid_quick_glass', winGlassGeo, matGlass, false);
  winGlass.position.set(0, L.lidTopY + 0.005 * S, L.baseD * 0.5 - L.baseD * 0.16);
  lidOffset.add(winGlass);
  winGlassGeo.dispose();

  // Fish Measuring Ruler Decal on Lid Front Crown (Top-Down Polish)
  const matRulerDecal = makeCanvasDecal('mat_tackle_ruler_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#E8DEC8';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2B323B';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);
    ctx2d.fillStyle = '#2B323B';
    const ticks = 24;
    for (let i = 1; i < ticks; i++) {
      const tx = (w / ticks) * i;
      const th = i % 4 === 0 ? h * 0.48 : h * 0.26;
      ctx2d.fillRect(tx - 1.5, 4, 3, th);
    }
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'bottom';
    ctx2d.fillText('0   10   20   30   40 cm', w * 0.5, h - 8, w - 24);
  }, { width: 256, height: 64, roughness: 0.45, metalness: 0.05 });

  mountSurfaceDecal('tackle_lid_ruler', lidMesh, matRulerDecal, [L.baseW * 0.66, 0.042 * S], {
    face: '+y',
    offsetUV: [0, -L.baseD * 0.26],
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  // Twin Front Brass Draw-Latches on Lid
  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.058 * S, 0.018 * S, 0.005 * S, 1, 2.8));
  for (const [lTag, lx] of [['l', L.baseW * 0.28], ['r', -L.baseW * 0.28]]) {
    const latch = markNamedPart(makeMesh(`tackle_lid_latch_${lTag}`, latchGeo, matBrass));
    latch.position.set(lx, 0.008 * S, L.baseD + 0.010 * S);
    lidOffset.add(latch);

    const lRivet = makeMesh(`tackle_latch_rivet_${lTag}`, rivetGeo, matSteel);
    lRivet.position.set(lx, 0.024 * S, L.baseD + 0.019 * S);
    lidOffset.add(lRivet);
  }
  latchGeo.dispose();
  rivetGeo.dispose();

  // Articulated Top Carrying Handle (Secondary Pivot under lidOffset)
  const handleSpan = L.baseW * 0.34;
  const handleBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.026 * S, 0.032 * S, 0.006 * S, 1, 2.6));
  for (const [hbTag, hbx] of [['l', handleSpan * 0.5], ['r', -handleSpan * 0.5]]) {
    const hb = makeMesh(`tackle_handle_bracket_${hbTag}`, handleBracketGeo, matBrass);
    hb.position.set(hbx, L.lidTopY + 0.006 * S, L.baseD * 0.5 + L.baseD * 0.08);
    lidOffset.add(hb);
  }
  handleBracketGeo.dispose();

  const handlePivot = markNamedPart(mountPivotAtLocal('handle_pivot', lidOffset, [0, L.lidTopY + 0.014 * S, L.baseD * 0.5 + L.baseD * 0.08], {
    role: 'carry_handle',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-85, 85] }
  }));
  const handleOffset = makeOffsetGroup(handlePivot, 'handle_rest_offset', { rot: [0.18, 0, 0] });

  const bailPts = [
    [-handleSpan * 0.5, 0, 0],
    [-handleSpan * 0.5, 0.052 * S, 0],
    [-handleSpan * 0.34, 0.068 * S, 0],
    [handleSpan * 0.34, 0.068 * S, 0],
    [handleSpan * 0.5, 0.052 * S, 0],
    [handleSpan * 0.5, 0, 0]
  ];
  const bailGeo = makeTaperedTube(bailPts, 0.0085 * S, 18, 8);
  const bailMesh = makeMesh('tackle_handle_bail', bailGeo, matSteel);
  handleOffset.add(bailMesh);
  bailGeo.dispose();

  const handleGripGeo = makeRoundedBox(handleSpan * 0.62, L.rHandle * 2.0, L.rHandle * 2.0, L.rHandle * 0.72, 2, 2.3);
  const handleGrip = markNamedPart(makeMesh('tackle_handle_grip', handleGripGeo, matCork));
  handleGrip.position.set(0, 0.068 * S, 0);
  handleOffset.add(handleGrip);
  handleGripGeo.dispose();

  // Clip-On Night Pier LED Lantern (Asymmetric Focal Affordance + Night Glow)
  const lampX = -L.baseW * 0.42;
  const lampZ = L.baseD * 0.86;
  const lampClipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.034 * S, 0.038 * S, 0.006 * S, 1, 2.6));
  const lampClip = markNamedPart(makeMesh('tackle_clip_lamp_mount', lampClipGeo, matDark));
  lampClip.position.set(lampX, L.lidH * 0.78, lampZ);
  lidOffset.add(lampClip);
  lampClipGeo.dispose();

  const lampHeadGeo = new THREE.CylinderGeometry(0.018 * S, 0.022 * S, 0.034 * S, 12);
  const lampHead = makeMesh('tackle_clip_lamp_body', lampHeadGeo, matBrass);
  lampHead.rotation.x = Math.PI * 0.5;
  lampHead.position.set(lampX, L.lidH * 0.94, lampZ + 0.014 * S);
  lidOffset.add(lampHead);
  lampHeadGeo.dispose();

  const lampLensGeo = new THREE.SphereGeometry(0.016 * S, 10, 8, 0, Math.PI * 2, 0, Math.PI * 0.55);
  const lampLens = makeMesh('tackle_clip_lamp_glow', lampLensGeo, matGlow, false);
  lampLens.rotation.x = Math.PI * 0.5;
  lampLens.position.set(lampX, L.lidH * 0.94, lampZ + 0.028 * S);
  lidOffset.add(lampLens);
  lampLensGeo.dispose();

  // 5. Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.floorY + 0.035 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  const slotHost = trayOffset || animGroup;
  const slotY = trayOffset ? 0.004 * S : L.floorY + 0.035 * S;
  addSocket('slot_1', slotHost, [-L.innerW * 0.25, slotY, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_2', slotHost, [L.innerW * 0.25, slotY, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', lidOffset, [0, L.lidTopY + 0.012 * S, L.baseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(baseMesh, {
    name: 'col_tackle_box_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(lidMesh, {
    name: 'col_tackle_box_lid',
    type: 'box',
    parentNode: lidOffset,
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