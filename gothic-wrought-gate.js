// Asset: gothic_wrought_gate | Pack: boundary_fence | OpenPoly3D V1.0 Recipe
// Modular 2.0m double-leaf gothic wrought-iron gate with stone piers, filigree scrolls, and twin lanterns.

export const meta = {
  id: 'gothic_wrought_gate',
  name: 'Gothic Wrought Gate',
  pack: 'boundary_fence',
  archetype: 'modular_2m_kit',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 2.0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.0,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['modular_2m_snap', 'openable_gate', 'double_leaf_hinge', 'night_lanterns', 'customizable_colorway'],
  sceneTags: ['gothic', 'victorian', 'gate', 'wrought_iron', 'fence', 'modular', 'arch', 'lantern'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    snap_left: 'Left 2.0m modular fence mating face at x = -1.0m',
    snap_right: 'Right 2.0m modular fence mating face at x = +1.0m'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'obsidian_crypt',
      options: ['obsidian_crypt', 'verdigris_manor', 'gilded_cathedral']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    wallHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.8,
      min: 2.4,
      max: 3.2,
      step: 0.2
    },
    picketCount: {
      type: 'integer',
      group: 'structure',
      default: 4,
      min: 3,
      max: 5,
      step: 1
    },
    hasLanternCrest: {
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
      label: 'Manor Iron Gate',
      values: { colorway: 'obsidian_crypt', accentColor: '', wallHeight: 2.8, picketCount: 4, hasLanternCrest: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Low Garden Gate',
      values: { colorway: 'verdigris_manor', accentColor: '', wallHeight: 2.4, picketCount: 3, hasLanternCrest: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Cathedral Gate',
      values: { colorway: 'gilded_cathedral', accentColor: '', wallHeight: 3.2, picketCount: 5, hasLanternCrest: true, openAmount: 0.6, nightMode: false }
    },
    night_or_state: {
      label: 'Midnight Lantern Gate',
      values: { colorway: 'obsidian_crypt', accentColor: '#FF9E2C', wallHeight: 2.8, picketCount: 5, hasLanternCrest: true, openAmount: 0.4, nightMode: true }
    },
    alt_silhouette: {
      label: 'Verdigris Open Estate',
      values: { colorway: 'verdigris_manor', accentColor: '#00E5FF', wallHeight: 3.0, picketCount: 4, hasLanternCrest: false, openAmount: 0.8, nightMode: false }
    }
  },
  relatedAssets: [
    'gothic_iron_fence_segment',
    'gothic_stone_corner_pillar',
    'victorian_street_lantern',
    'gothic_cemetery_headstone'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['obsidian_crypt', 'verdigris_manor', 'gilded_cathedral'], 'obsidian_crypt');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const wallHeight = clamp(options.wallHeight, 2.4, 3.2, 2.8);
  const picketCount = clampInt(options.picketCount, 3, 5, 4);
  const hasLanternCrest = options.hasLanternCrest !== undefined ? Boolean(options.hasLanternCrest) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({ colorway, accentColor, wallHeight, picketCount, hasLanternCrest, openAmount, nightMode });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    obsidian_crypt:   { stone: '#686F7B', trim: '#4B525E', iron: '#2A3038', brass: '#C99A49', glass: '#9FD3EA', glow: '#FF9E2C' },
    verdigris_manor:  { stone: '#7C857E', trim: '#56615A', iron: '#2F4642', brass: '#7FA896', glass: '#AEE4D6', glow: '#FFB74D' },
    gilded_cathedral: { stone: '#8E887E', trim: '#696259', iron: '#2D3038', brass: '#DFB04F', glass: '#DCE8F5', glow: '#FFAE38' }
  };
  const pal = PALETTES[colorway] || PALETTES.obsidian_crypt;
  const glowHex = resolveHex(accentColor, pal.glow);

  const wallW = 2.0;
  const pierW = 0.34;
  const pierD = 0.36;
  const pierH = wallHeight;
  const pierCenterX = wallW * 0.5 - pierW * 0.5;
  const dadoH = 0.38;
  const capH = 0.14;
  const gateOpeningW = wallW - pierW * 2;
  const hingeX = gateOpeningW * 0.5 - 0.032;
  const hingeZ = 0.05;
  const leafW = hingeX - 0.012;
  const leafBotY = 0.12;
  const leafOuterH = pierH - 0.58;
  const leafInnerH = pierH - 0.24;
  const kickH = 0.44;
  const midRailY = leafBotY + kickH + 0.03;
  const sillH = 0.045;
  const archApexY = pierH + 0.54;
  const lanternBaseY = pierH + 0.075;
  const sm = roleProfile.smoothness || 2.55;

  const L = strictLayout({
    wallW, pierW, pierD, pierH, pierCenterX, dadoH, capH,
    gateOpeningW, hingeX, hingeZ, leafW, leafBotY, leafOuterH, leafInnerH,
    kickH, midRailY, sillH, archApexY, lanternBaseY, sm, picketCount, hasLanternCrest
  });

  const matStone = makeMat('mat_gate_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, aoYRange: [0, L.pierH]
  });
  const matStoneTrim = makeMat('mat_gate_stone_trim', 'stone_mineral', {
    color: pal.trim, roughness: 0.84, metalness: 0.04, aoYRange: [0, L.pierH]
  });
  const matIron = makeMat('mat_gate_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.56, hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_gate_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matGlass = makeMat('mat_gate_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.12, metalness: 0.12,
    transparent: true, opacity: 0.42, depthWrite: false
  });
  const matGlow = makeMat('mat_gate_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.05,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.obsidian_crypt;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_gate_stone) matByName.mat_gate_stone.color.set(p.stone);
    if (matByName.mat_gate_stone_trim) matByName.mat_gate_stone_trim.color.set(p.trim);
    if (matByName.mat_gate_iron) matByName.mat_gate_iron.color.set(p.iron);
    if (matByName.mat_gate_brass) matByName.mat_gate_brass.color.set(p.brass);
    if (matByName.mat_gate_glass) matByName.mat_gate_glass.color.set(p.glass);
    if (matByName.mat_gate_glow) {
      matByName.mat_gate_glow.color.set(g);
      setDayEmissive(matByName.mat_gate_glow, g, 0.22);
      setNightEmissive(matByName.mat_gate_glow, g, 1.55);
    }
  });

  const sillGeo = makeRoundedBox(L.gateOpeningW - 0.012, L.sillH, L.pierD - 0.04, 0.010, 1, L.sm);
  const sillMesh = markNamedPart(makeMesh('gate_threshold_sill', sillGeo, matStoneTrim));
  sillMesh.position.set(0, L.sillH * 0.5, 0);
  animGroup.add(sillMesh);
  sillGeo.dispose();

  const pierShaftH = L.pierH - L.capH;
  const pierGeo = makeRoundedBox(L.pierW, pierShaftH, L.pierD, 0.012, { segments: 2, smoothness: L.sm, flatAxes: ['x'] });
  const dadoGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pierW - 0.004, L.dadoH, L.pierD + 0.05, 0.014, 1, L.sm));
  const midBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pierW - 0.004, 0.095, L.pierD + 0.042, 0.012, 1, L.sm));
  const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pierW - 0.004, L.capH, L.pierD + 0.075, 0.014, 2, L.sm));
  const copingGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pierW - 0.055, 0.075, L.pierD - 0.02, 0.012, 1, L.sm, 0.78));
  const nicheGeo = makeRecessedPanel(0.18, pierShaftH * 0.34, 0.048, 0.032, 0.028, 0.008, { face: '+z' });
  const nicheBackGeo = makeRecessedPanel(0.18, pierShaftH * 0.34, 0.048, 0.032, 0.028, 0.008, { face: '-z' });
  const ashlarGeo = makeRoundedBox(0.13, 0.085, 0.018, 0.006, 1, L.sm);
  const finialConeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.068, 0], [0.074, 0.03], [0.042, 0.06], [0.055, 0.11], [0.024, 0.18], [0, 0.25]
  ], 10));

  const pierMeshes = {};
  const pierColliderGroups = {};

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const px = sgn * L.pierCenterX;
    const pier = markNamedPart(makeMesh(`stone_pier_${tag}`, pierGeo, matStone));
    pier.position.set(px, pierShaftH * 0.5, 0);
    animGroup.add(pier);
    pierMeshes[tag] = pier;

    const dado = makeMesh(`pier_dado_${tag}`, dadoGeo, matStoneTrim);
    dado.position.set(px, L.dadoH * 0.5, 0);
    animGroup.add(dado);

    const midBand = makeMesh(`pier_mid_band_${tag}`, midBandGeo, matStoneTrim);
    midBand.position.set(px, L.pierH * 0.54, 0);
    animGroup.add(midBand);

    const cap = markNamedPart(makeMesh(`pier_cap_${tag}`, capGeo, matStoneTrim));
    cap.position.set(px, L.pierH - L.capH * 0.5, 0);
    animGroup.add(cap);

    const coping = makeMesh(`pier_coping_${tag}`, copingGeo, matStone);
    coping.position.set(px, L.pierH + 0.0375, 0);
    animGroup.add(coping);

    const nicheF = makeMesh(`pier_niche_front_${tag}`, nicheGeo, matStoneTrim);
    nicheF.position.set(px, L.dadoH + pierShaftH * 0.24, L.pierD * 0.5 + 0.016);
    animGroup.add(nicheF);

    const nicheB = makeMesh(`pier_niche_back_${tag}`, nicheBackGeo, matStoneTrim);
    nicheB.position.set(px, L.dadoH + pierShaftH * 0.24, -(L.pierD * 0.5 + 0.016));
    animGroup.add(nicheB);

    const ashlarF = makeMesh(`pier_ashlar_f_${tag}`, ashlarGeo, matStoneTrim);
    ashlarF.position.set(px - sgn * 0.04, L.pierH * 0.74, L.pierD * 0.5 + 0.008);
    const ashlarB = makeMesh(`pier_ashlar_b_${tag}`, ashlarGeo, matStoneTrim);
    ashlarB.position.set(px + sgn * 0.03, L.pierH * 0.72, -(L.pierD * 0.5 + 0.008));
    animGroup.add(ashlarF, ashlarB);

    for (const [hIdx, hy] of [[1, L.leafBotY + 0.22], [2, L.leafBotY + L.leafOuterH - 0.22]]) {
      const pintle = makeMesh(`hinge_pintle_${tag}_${hIdx}`, bakeConvexEdgeHighlight(makeRoundedBox(0.088, 0.048, 0.054, 0.008, 1, 2.8)), matIron);
      pintle.position.set(sgn * (L.gateOpeningW * 0.5 - 0.006), hy, L.hingeZ);
      animGroup.add(pintle);
    }

    if (!L.hasLanternCrest) {
      const finial = makeMesh(`pier_finial_${tag}`, finialConeGeo, matIron);
      finial.position.set(px, L.lanternBaseY - 0.006, 0);
      animGroup.add(finial);
    }

    pierColliderGroups[tag] = [pier, dado, cap];
  }
  pierGeo.dispose(); dadoGeo.dispose(); midBandGeo.dispose(); capGeo.dispose();
  copingGeo.dispose(); nicheGeo.dispose(); nicheBackGeo.dispose(); ashlarGeo.dispose(); finialConeGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_gate_estate_plaque', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2A2F36';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#C99A49';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = '#8F6D32';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(20, 20, w - 40, h - 40);
    ctx2d.fillStyle = '#E6C275';
    ctx2d.font = 'bold 46px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('MDCCCLXXX', w * 0.5, h * 0.42, w - 56);
    ctx2d.font = 'bold 28px Georgia, serif';
    ctx2d.fillText('RAVENWOOD', w * 0.5, h * 0.72, w - 56);
  }, { width: 256, height: 128, roughness: 0.34, metalness: 0.45 });

  mountSurfaceDecal('pier_estate_plaque', pierMeshes.l, matPlaqueDecal, [0.22, 0.11], {
    face: '+z',
    offsetUV: [0, 0.62],
    surfaceOffset: 0.005,
    parent: animGroup
  });

  const spearPts = [
    [0, 0.155], [0.022, 0.075], [0.044, 0.052], [0.024, 0.032],
    [0.016, 0], [-0.016, 0], [-0.024, 0.032], [-0.044, 0.052], [-0.022, 0.075]
  ];
  const spearGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(spearPts, 0.022, 0.004, { axis: 'z', cornerRadius: 0.004, bevelSegments: 1 }));
  const rivetGeo = new THREE.SphereGeometry(0.010, 8, 6);
  const ringGeo = new THREE.TorusGeometry(0.046, 0.010, 8, 14);
  const scrollCollarGeo = new THREE.TorusGeometry(0.020, 0.007, 6, 10);

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const dir = -sgn;
    const pivotName = `door_${tag}_pivot`;
    const limitsY = sgn > 0 ? [0, 95] : [-95, 0];
    const openSign = sgn > 0 ? 1 : -1;

    const doorPivot = markNamedPart(mountPivotAtLocal(pivotName, animGroup, [sgn * L.hingeX, 0, L.hingeZ], {
      role: 'gate_leaf_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: limitsY },
      defaultOpenRatio: openAmount
    }));
    const leafHost = makeOffsetGroup(doorPivot, `door_${tag}_open_offset`, {
      rot: [0, openSign * openAmount * 1.48, 0]
    });

    const outerStile = markNamedPart(makeMesh(`gate_outer_stile_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.036, L.leafOuterH, 0.036, 0.006, 1, 2.8)), matIron));
    outerStile.position.set(dir * 0.018, L.leafBotY + L.leafOuterH * 0.5, 0);
    leafHost.add(outerStile);

    const innerStile = markNamedPart(makeMesh(`gate_inner_stile_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.038, L.leafInnerH, 0.038, 0.006, 1, 2.8)), matIron));
    innerStile.position.set(dir * (L.leafW - 0.019), L.leafBotY + L.leafInnerH * 0.5, 0);
    leafHost.add(innerStile);

    const innerSpear = makeMesh(`gate_inner_finial_${tag}`, spearGeo, matBrass);
    innerSpear.position.set(dir * (L.leafW - 0.019), L.leafBotY + L.leafInnerH - 0.008, 0);
    leafHost.add(innerSpear);

    const botRail = makeMesh(`gate_bot_rail_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.leafW, 0.042, 0.038, 0.006, 1, 2.8)), matIron);
    botRail.position.set(dir * L.leafW * 0.5, L.leafBotY + 0.021, 0);
    leafHost.add(botRail);

    const midRail = makeMesh(`gate_mid_rail_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.leafW, 0.038, 0.038, 0.006, 1, 2.8)), matIron);
    midRail.position.set(dir * L.leafW * 0.5, L.midRailY, 0);
    leafHost.add(midRail);

    const lockRailY = L.midRailY + (L.leafOuterH - L.kickH) * 0.52;
    const lockRail = makeMesh(`gate_upper_bar_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.leafW - 0.02, 0.028, 0.032, 0.005, 1, 2.8)), matIron);
    lockRail.position.set(dir * L.leafW * 0.5, lockRailY, 0);
    leafHost.add(lockRail);

    makeStrutBetween(
      `gate_top_rail_${tag}`,
      [dir * 0.018, L.leafBotY + L.leafOuterH - 0.018, 0],
      [dir * (L.leafW - 0.019), L.leafBotY + L.leafInnerH - 0.018, 0],
      [0.019, 0.019],
      matIron,
      { embed: 0.012, radialSeg: 8, parent: leafHost }
    );

    const kickPanel = makeMesh(`gate_kickplate_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.leafW - 0.068, L.kickH - 0.02, 0.024, 0.005, 1, 2.8)), matIron);
    kickPanel.position.set(dir * L.leafW * 0.5, L.leafBotY + L.kickH * 0.5 + 0.01, 0);
    leafHost.add(kickPanel);

    for (const rz of [-0.015, 0.015]) {
      for (const rxFrac of [0.22, 0.5, 0.78]) {
        const rv = makeMesh(`gate_rivet_${tag}_${rz > 0 ? 'f' : 'b'}_${Math.round(rxFrac * 10)}`, rivetGeo, matBrass);
        rv.position.set(dir * (L.leafW * rxFrac), L.midRailY, rz);
        leafHost.add(rv);
      }
    }

    const usableSpan = L.leafW - 0.095;
    for (let i = 0; i < L.picketCount; i++) {
      const frac = (i + 1) / (L.picketCount + 1);
      const lx = dir * (0.048 + usableSpan * frac);
      const topY = L.leafBotY + L.leafOuterH + (L.leafInnerH - L.leafOuterH) * Math.pow(frac, 0.85);
      const picketH = topY - L.midRailY;
      const picket = makeMesh(`gate_picket_${tag}_${i + 1}`, makeRoundedBox(0.018, picketH, 0.018, 0.004, 1, 2.8), matIron);
      picket.position.set(lx, L.midRailY + picketH * 0.5, 0);
      leafHost.add(picket);

      const spear = makeMesh(`gate_spear_${tag}_${i + 1}`, spearGeo, i === L.picketCount - 1 ? matBrass : matIron);
      spear.position.set(lx, topY - 0.006, 0);
      leafHost.add(spear);

      const collar = makeMesh(`gate_collar_${tag}_${i + 1}`, scrollCollarGeo, matBrass);
      collar.rotation.x = Math.PI * 0.5;
      collar.position.set(lx, lockRailY, 0);
      leafHost.add(collar);
    }

    const scrollPts = [
      [dir * 0.06, L.midRailY + 0.08, 0],
      [dir * (L.leafW * 0.28), L.midRailY + 0.24, 0],
      [dir * (L.leafW * 0.52), L.midRailY + 0.14, 0],
      [dir * (L.leafW * 0.76), L.midRailY + 0.30, 0],
      [dir * (L.leafW - 0.06), L.midRailY + 0.16, 0]
    ];
    const scrollGeo = makeTaperedTube(scrollPts, 0.011, 18, 6, { profile: 'rect', aspect: 1.2, normalHint: [0, 0, 1] });
    const scrollMesh = makeMesh(`gate_filigree_scroll_${tag}`, scrollGeo, matIron);
    leafHost.add(scrollMesh);
    scrollGeo.dispose();

    const upperScrollPts = [
      [dir * 0.07, lockRailY + 0.06, 0],
      [dir * (L.leafW * 0.32), lockRailY + 0.28, 0],
      [dir * (L.leafW * 0.58), lockRailY + 0.18, 0],
      [dir * (L.leafW - 0.07), lockRailY + 0.42, 0]
    ];
    const upperScrollGeo = makeTaperedTube(upperScrollPts, 0.010, 16, 6, { profile: 'rect', aspect: 1.2, normalHint: [0, 0, 1] });
    const upperScroll = makeMesh(`gate_upper_scroll_${tag}`, upperScrollGeo, matBrass);
    leafHost.add(upperScroll);
    upperScrollGeo.dispose();

    const lockBox = makeMesh(`gate_lockbox_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.082, 0.16, 0.052, 0.008, 1, 2.8)), matIron);
    lockBox.position.set(dir * (L.leafW - 0.058), L.midRailY + 0.26, 0);
    leafHost.add(lockBox);

    for (const hz of [0.034, -0.034]) {
      const pullRing = makeMesh(`gate_pull_ring_${tag}_${hz > 0 ? 'f' : 'b'}`, ringGeo, matBrass);
      pullRing.position.set(dir * (L.leafW - 0.065), L.midRailY + 0.24, hz);
      leafHost.add(pullRing);
    }
  }
  spearGeo.dispose(); rivetGeo.dispose(); ringGeo.dispose(); scrollCollarGeo.dispose();

  if (L.hasLanternCrest) {
    const archStartY = L.pierH - 0.14;
    const archStartX = L.gateOpeningW * 0.5 + 0.02;
    const outerArchPts = [];
    const innerArchPts = [];
    const segs = 12;
    for (let i = 0; i <= segs; i++) {
      const t = i / segs;
      const s = t * 2 - 1;
      const absS = Math.abs(s);
      const x = s * archStartX;
      const ogive = Math.pow(1 - absS, 0.72);
      const yOuter = archStartY + (L.archApexY - archStartY) * ogive;
      const yInner = archStartY - 0.14 + (L.archApexY - 0.16 - (archStartY - 0.14)) * ogive;
      outerArchPts.push([x, yOuter, 0]);
      innerArchPts.push([x, yInner, 0]);
    }

    const outerArchGeo = makeTaperedTube(outerArchPts, 0.024, 24, 8, { profile: 'rect', aspect: 1.15, normalHint: [0, 0, 1] });
    const innerArchGeo = makeTaperedTube(innerArchPts, 0.016, 22, 6, { profile: 'rect', aspect: 1.1, normalHint: [0, 0, 1] });
    const outerArch = markNamedPart(makeMesh('gate_overhead_arch_outer', outerArchGeo, matIron));
    const innerArch = makeMesh('gate_overhead_arch_inner', innerArchGeo, matIron);
    animGroup.add(outerArch, innerArch);
    outerArchGeo.dispose(); innerArchGeo.dispose();

    const ringArchGeo = new THREE.TorusGeometry(0.052, 0.009, 6, 12);
    for (let i = 2; i <= segs - 2; i += 2) {
      if (i === segs / 2) continue;
      const mx = (outerArchPts[i][0] + innerArchPts[i][0]) * 0.5;
      const my = (outerArchPts[i][1] + innerArchPts[i][1]) * 0.5;
      const archRing = makeMesh(`arch_scroll_ring_${i}`, ringArchGeo, matBrass);
      archRing.position.set(mx, my, 0);
      animGroup.add(archRing);
    }
    ringArchGeo.dispose();

    const crestShieldPts = [
      [0, 0.19], [0.11, 0.11], [0.13, -0.02], [0.08, -0.13], [0, -0.18],
      [-0.08, -0.13], [-0.13, -0.02], [-0.11, 0.11]
    ];
    const crestGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(crestShieldPts, 0.036, 0.008, { axis: 'z', cornerRadius: 0.010, bevelSegments: 1 }));
    const crestMesh = markNamedPart(makeMesh('gate_apex_crest', crestGeo, matBrass));
    crestMesh.position.set(0, L.archApexY - 0.04, 0);
    animGroup.add(crestMesh);
    crestGeo.dispose();

    const apexSpireGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [0.034, 0], [0.022, 0.06], [0.032, 0.12], [0.014, 0.22], [0, 0.32]
    ], 8));
    const apexSpire = makeMesh('gate_apex_spire', apexSpireGeo, matIron);
    apexSpire.position.set(0, L.archApexY + 0.12, 0);
    animGroup.add(apexSpire);
    apexSpireGeo.dispose();

    const lanternFootGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [0.082, 0], [0.072, 0.035], [0.042, 0.075], [0.064, 0.11], [0, 0.11]
    ], 8));
    const lanternGlassGeo = makeRoundedBox(0.145, 0.22, 0.145, 0.012, 1, 2.6, 1.18);
    const lanternFlameGeo = makeFaceted(new THREE.OctahedronGeometry(0.042, 0));
    const lanternRoofGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [0.128, 0], [0.112, 0.035], [0.068, 0.11], [0.026, 0.17], [0.014, 0.24], [0, 0.28]
    ], 8));

    for (const sgn of [-1, 1]) {
      const tag = sgn > 0 ? 'l' : 'r';
      const lx = sgn * L.pierCenterX;
      const baseY = L.lanternBaseY - 0.006;

      const foot = makeMesh(`lantern_foot_${tag}`, lanternFootGeo, matIron);
      foot.position.set(lx, baseY, 0);
      animGroup.add(foot);

      const glassY = baseY + 0.11 + 0.11;
      const glass = markNamedPart(makeMesh(`lantern_glass_${tag}`, lanternGlassGeo, matGlass, false));
      glass.position.set(lx, glassY, 0);
      animGroup.add(glass);

      const flame = makeMesh(`lantern_flame_${tag}`, lanternFlameGeo, matGlow, false);
      flame.position.set(lx, glassY - 0.01, 0);
      animGroup.add(flame);

      for (const cx of [-1, 1]) {
        for (const cz of [-1, 1]) {
          makeStrutBetween(
            `lantern_rib_${tag}_${cx > 0 ? 'p' : 'n'}_${cz > 0 ? 'f' : 'b'}`,
            [lx + cx * 0.068, baseY + 0.105, cz * 0.068],
            [lx + cx * 0.088, baseY + 0.335, cz * 0.088],
            [0.009, 0.009],
            matIron,
            { embed: 0.008, radialSeg: 6, parent: animGroup }
          );
        }
      }

      const roof = makeMesh(`lantern_roof_${tag}`, lanternRoofGeo, matIron);
      roof.position.set(lx, baseY + 0.325, 0);
      animGroup.add(roof);
    }
    lanternFootGeo.dispose(); lanternGlassGeo.dispose(); lanternFlameGeo.dispose(); lanternRoofGeo.dispose();
  }

  addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], {
    accepts: ['prop_small']
  });
  addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['prop_small']
  });

  addAutoCollider(pierColliderGroups.l, { name: 'col_pier_left', type: 'box', parentNode: animGroup, layer: 'architecture' });
  addAutoCollider(pierColliderGroups.r, { name: 'col_pier_right', type: 'box', parentNode: animGroup, layer: 'architecture' });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'locked',
    rigMetrics: {}
  });
}