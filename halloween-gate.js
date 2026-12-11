// Asset: halloween_gate | Pack: holiday | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Dual-swinging spooky estate gate

export const meta = {
  id: 'halloween_gate',
  name: 'Halloween Estate Gate',
  pack: 'holiday',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.75,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_gate', 'walkthrough_portal', 'night_luminaire', 'customizable_colorway'],
  sceneTags: ['halloween', 'holiday', 'gate', 'spooky', 'gothic', 'pumpkin', 'lantern', 'cemetery'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Ground threshold center between gate pillars for welcome mats, fog VFX, or pickups',
    top_stack: 'Arch apex crest mount for bats, crows, or floating holiday signifiers',
    slot_1: 'Left stone pillar cap mount for lanterns, pumpkins, or gargoyles',
    slot_2: 'Right stone pillar cap mount for lanterns, pumpkins, or gargoyles'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'midnight_gothic',
      options: ['midnight_gothic', 'autumn_pumpkin', 'cursed_moss']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    gateWidth: {
      type: 'number',
      group: 'proportion',
      default: 2.6,
      min: 2.2,
      max: 3.4,
      step: 0.2
    },
    barCount: {
      type: 'number',
      group: 'structure',
      default: 4,
      min: 3,
      max: 6,
      step: 1
    },
    hasLanternsAndPumpkins: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.2,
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
      label: 'Haunted Manor Gate',
      values: { colorway: 'midnight_gothic', accentColor: '', gateWidth: 2.6, barCount: 4, hasLanternsAndPumpkins: true, openAmount: 0.2, nightMode: false }
    },
    compact_min: {
      label: 'Narrow Crypt Entrance',
      values: { colorway: 'cursed_moss', accentColor: '', gateWidth: 2.2, barCount: 3, hasLanternsAndPumpkins: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Harvest Estate Gate',
      values: { colorway: 'autumn_pumpkin', accentColor: '', gateWidth: 3.4, barCount: 6, hasLanternsAndPumpkins: true, openAmount: 0.7, nightMode: false }
    },
    night_or_state: {
      label: 'All Hallows Midnight Gate',
      values: { colorway: 'midnight_gothic', accentColor: '#FF9E2C', gateWidth: 2.8, barCount: 5, hasLanternsAndPumpkins: true, openAmount: 0.4, nightMode: true }
    },
    alt_silhouette: {
      label: 'Wide Iron Cemetery Gate',
      values: { colorway: 'cursed_moss', accentColor: '#3FB950', gateWidth: 3.0, barCount: 5, hasLanternsAndPumpkins: false, openAmount: 0.8, nightMode: false }
    }
  },
  relatedAssets: [
    'carved_jack_o_lantern_cluster',
    'gothic_wrought_iron_fence_2m',
    'spooky_street_lantern_post',
    'haunted_cemetery_tombstone'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['midnight_gothic', 'autumn_pumpkin', 'cursed_moss'], 'midnight_gothic');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const gateWidth = clamp(options.gateWidth, 2.2, 3.4, 2.6);
  const barCount = clampInt(options.barCount, 3, 6, 4);
  const hasLanternsAndPumpkins = options.hasLanternsAndPumpkins !== undefined ? Boolean(options.hasLanternsAndPumpkins) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.2);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, gateWidth, barCount, hasLanternsAndPumpkins, openAmount, nightMode
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    midnight_gothic: { stone: '#686D7A', stoneDark: '#4D525E', iron: '#2C313A', brass: '#D4A24C', pumpkin: '#E87424', vine: '#4A5D3F', glow: '#FF9E2C' },
    autumn_pumpkin:  { stone: '#7C746B', stoneDark: '#5B534B', iron: '#352F2C', brass: '#E0AC48', pumpkin: '#F27D16', vine: '#5E6E3A', glow: '#FFB833' },
    cursed_moss:     { stone: '#5F6E66', stoneDark: '#434F49', iron: '#283230', brass: '#A8B57C', pumpkin: '#D96B27', vine: '#3B6644', glow: '#45F08B' }
  };
  const pal = PALETTES[colorway] || PALETTES.midnight_gothic;
  const glowHex = resolveHex(accentColor, pal.glow);

  const pillarW = 0.50;
  const pillarD = 0.50;
  const openingW = gateWidth - pillarW;
  const pillarX = openingW * 0.5 + pillarW * 0.5;
  const plinthBotH = 0.26;
  const plinthMidH = 0.12;
  const shaftH = 1.70;
  const capBotH = 0.11;
  const capTopH = 0.12;
  const shaftBaseY = plinthBotH + plinthMidH;
  const shaftTopY = shaftBaseY + shaftH;
  const pillarTopY = shaftTopY + capBotH + capTopH;
  const archSpanHalf = openingW * 0.5 + 0.08;
  const archBaseY = shaftTopY - 0.04;
  const archLowApexY = pillarTopY + 0.42;
  const archTopY = archLowApexY + 0.24;
  const leafBaseY = 0.14;
  const leafOuterH = 1.66;
  const leafInnerH = 1.96;
  const leafW = openingW * 0.5 - 0.032;
  const hingeX = openingW * 0.5 - 0.015;
  const rArch = 0.028;
  const rBar = 0.015;
  const rRivet = 0.014;

  const L = strictLayout({
    pillarW, pillarD, openingW, pillarX,
    plinthBotH, plinthMidH, shaftH, capBotH, capTopH,
    shaftBaseY, shaftTopY, pillarTopY,
    archSpanHalf, archBaseY, archLowApexY, archTopY,
    leafBaseY, leafOuterH, leafInnerH, leafW, hingeX,
    rArch, rBar, rRivet, barCount, hasLanternsAndPumpkins
  });

  const smoothVal = roleProfile.smoothness || 2.35;
  const matStone = makeMat('mat_gate_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'stone', weathering: 'subtle'
  });
  const matStoneTrim = makeMat('mat_gate_stone_trim', 'secondary_trim', {
    color: pal.stoneDark, roughness: 0.84, metalness: 0.04, microTexture: true, microKind: 'stone', weathering: 'subtle'
  });
  const matIron = makeMat('mat_gate_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.88, weathering: 'subtle'
  });
  const matBrass = makeMat('mat_gate_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matPumpkin = makeMat('mat_gate_pumpkin', 'organic_skin', {
    color: pal.pumpkin, roughness: 0.52, metalness: 0.02
  });
  const matVine = makeMat('mat_gate_vine', 'wood_natural', {
    color: pal.vine, roughness: 0.76, metalness: 0.02, microTexture: true, microKind: 'bark'
  });
  const matGlass = makeMat('mat_gate_lantern_glass', 'glass_clear', {
    color: '#FFF3D6', roughness: 0.12, metalness: 0.12, transparent: true, opacity: 0.36, depthWrite: false
  });
  const matGlow = makeMat('mat_gate_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.24,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matSignDecal = makeCanvasDecal('mat_gate_sign_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252932';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.strokeStyle = '#4B5262';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(22, 22, w - 44, h - 44);
    ctx2d.fillStyle = '#F5DFB0';
    ctx2d.font = 'bold 46px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText("HALLOW'S END", w * 0.5, h * 0.52, w - 72);
  }, {
    width: 512, height: 128, roughness: 0.42, metalness: 0.28,
    dayEmissive: '#000000', dayEmissiveIntensity: 0.0,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.28,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.midnight_gothic;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_gate_stone) matByName.mat_gate_stone.color.set(p.stone);
    if (matByName.mat_gate_stone_trim) matByName.mat_gate_stone_trim.color.set(p.stoneDark);
    if (matByName.mat_gate_iron) matByName.mat_gate_iron.color.set(p.iron);
    if (matByName.mat_gate_brass) matByName.mat_gate_brass.color.set(p.brass);
    if (matByName.mat_gate_pumpkin) matByName.mat_gate_pumpkin.color.set(p.pumpkin);
    if (matByName.mat_gate_vine) matByName.mat_gate_vine.color.set(p.vine);
    if (matByName.mat_gate_glow) {
      matByName.mat_gate_glow.color.set(gHex);
      setDayEmissive(matByName.mat_gate_glow, gHex, 0.24);
      setNightEmissive(matByName.mat_gate_glow, gHex, 1.45);
    }
    if (matByName.mat_gate_sign_decal) {
      setDayEmissive(matByName.mat_gate_sign_decal, '#000000', 0.0);
      setNightEmissive(matByName.mat_gate_sign_decal, gHex, 0.28);
    }
  });

  const plinthBotGeo = makeRoundedBox(L.pillarW + 0.16, L.plinthBotH, L.pillarD + 0.16, 0.024, 2, smoothVal);
  const plinthMidGeo = makeRoundedBox(L.pillarW + 0.08, L.plinthMidH, L.pillarD + 0.08, 0.018, 2, smoothVal);
  const shaftGeo = makeRoundedBox(L.pillarW, L.shaftH, L.pillarD, 0.022, { segments: 2, smoothness: smoothVal, taper: 0.94, taperAnchor: 'bottom' });
  const bandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pillarW + 0.052, 0.068, L.pillarD + 0.052, 0.012, 1, 2.6));
  const capBotGeo = makeRoundedBox(L.pillarW + 0.12, L.capBotH, L.pillarD + 0.12, 0.016, 2, smoothVal);
  const capTopGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pillarW + 0.20, L.capTopH, L.pillarD + 0.20, 0.020, 2, smoothVal));
  const plaqueGeo = makeRoundedBox(L.pillarW * 0.56, 0.52, 0.032, 0.010, 1, 2.5);
  const ironCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pillarW + 0.062, 0.042, L.pillarD + 0.062, 0.008, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

  const spireGeo = makeLatheProfile([
    [0.0, 0.0], [0.16, 0.0], [0.15, 0.05], [0.11, 0.10],
    [0.135, 0.16], [0.095, 0.24], [0.052, 0.34], [0.016, 0.42], [0.0, 0.44]
  ], lodSeg(12, 8));

  const pillarGroups = [];
  for (const [sideIdx, sx] of [1, -1].entries()) {
    const tag = sx > 0 ? 'l' : 'r';
    const pGroup = markNamedPart(makeGroup(`pillar_${tag}`));
    pGroup.position.set(sx * L.pillarX, 0, 0);
    animGroup.add(pGroup);
    pillarGroups.push(pGroup);

    const pBot = makeMesh(`pillar_${tag}_plinth_bot`, plinthBotGeo, matStoneTrim);
    pBot.position.set(0, L.plinthBotH * 0.5, 0);
    pGroup.add(pBot);

    const pMid = makeMesh(`pillar_${tag}_plinth_mid`, plinthMidGeo, matStone);
    pMid.position.set(0, L.plinthBotH + L.plinthMidH * 0.5, 0);
    pGroup.add(pMid);

    const shaft = makeMesh(`pillar_${tag}_shaft`, shaftGeo, matStone);
    shaft.position.set(0, L.shaftBaseY + L.shaftH * 0.5, 0);
    pGroup.add(shaft);

    for (const [bIdx, by] of [L.shaftBaseY + 0.48, L.shaftBaseY + 1.24].entries()) {
      const band = makeMesh(`pillar_${tag}_band_${bIdx + 1}`, bandGeo, matStoneTrim);
      band.position.set(0, by, 0);
      pGroup.add(band);
    }

    for (const sz of [1, -1]) {
      const plq = makeMesh(`pillar_${tag}_plaque_${sz > 0 ? 'f' : 'b'}`, plaqueGeo, matStoneTrim);
      plq.position.set(0, L.shaftBaseY + 0.86, sz * (L.pillarD * 0.5 + 0.008));
      pGroup.add(plq);
    }

    const collar = makeMesh(`pillar_${tag}_iron_collar`, ironCollarGeo, matIron);
    collar.position.set(0, L.shaftTopY - 0.10, 0);
    pGroup.add(collar);

    for (const rx of [-0.14, 0, 0.14]) {
      for (const rz of [1, -1]) {
        const rv = makeMesh(`pillar_${tag}_rivet_${rx > 0 ? 'a' : rx < 0 ? 'b' : 'c'}_${rz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
        rv.position.set(rx, L.shaftTopY - 0.10, rz * (L.pillarD * 0.5 + 0.032));
        pGroup.add(rv);
      }
    }

    const capBot = makeMesh(`pillar_${tag}_cap_bot`, capBotGeo, matStoneTrim);
    capBot.position.set(0, L.shaftTopY + L.capBotH * 0.5, 0);
    pGroup.add(capBot);

    const capTop = makeMesh(`pillar_${tag}_cap_top`, capTopGeo, matStone);
    capTop.position.set(0, L.shaftTopY + L.capBotH + L.capTopH * 0.5, 0);
    pGroup.add(capTop);

    for (const [hIdx, hy] of [L.leafBaseY + 0.24, L.leafBaseY + 1.38].entries()) {
      makeStrutBetween(
        `pillar_${tag}_hinge_knuckle_${hIdx + 1}`,
        [-sx * (L.pillarW * 0.36), hy, 0],
        [-sx * (L.pillarW * 0.5 + 0.032), hy, 0],
        [0.026, 0.024],
        matIron,
        { embed: 0.015, radialSeg: 8, parent: pGroup }
      );
    }

    if (!L.hasLanternsAndPumpkins) {
      const spire = makeMesh(`pillar_${tag}_finial_spire`, spireGeo, matStoneTrim);
      spire.position.set(0, L.pillarTopY - 0.01, 0);
      pGroup.add(spire);
    }
    void sideIdx;
  }

  plinthBotGeo.dispose(); plinthMidGeo.dispose(); shaftGeo.dispose(); bandGeo.dispose();
  capBotGeo.dispose(); capTopGeo.dispose(); plaqueGeo.dispose(); ironCollarGeo.dispose();
  rivetGeo.dispose(); spireGeo.dispose();

  const archLowPts = [];
  const archTopPts = [];
  const archSteps = 12;
  for (let i = 0; i <= archSteps; i++) {
    const t = i / archSteps;
    const x = -L.archSpanHalf + t * (L.archSpanHalf * 2);
    const u = (t - 0.5) * 2;
    const curve = 1 - u * u;
    archLowPts.push([x, L.archBaseY + curve * (L.archLowApexY - L.archBaseY), 0]);
    archTopPts.push([x, L.archBaseY + 0.20 + curve * (L.archTopY - (L.archBaseY + 0.20)), 0]);
  }

  const archLowGeo = bakeConvexEdgeHighlight(makeTaperedTube(archLowPts, L.rArch, lodSeg(20, 12), lodSeg(8, 6), { profile: 'rect', aspect: 1.15 }));
  const archLowMesh = markNamedPart(makeMesh('gate_arch_lower', archLowGeo, matIron));
  animGroup.add(archLowMesh);
  archLowGeo.dispose();

  const archTopGeo = bakeConvexEdgeHighlight(makeTaperedTube(archTopPts, L.rArch * 1.08, lodSeg(20, 12), lodSeg(8, 6), { profile: 'rect', aspect: 1.15 }));
  const archTopMesh = markNamedPart(makeMesh('gate_arch_upper', archTopGeo, matIron));
  animGroup.add(archTopMesh);
  archTopGeo.dispose();

  for (let i = 1; i < archSteps; i += 2) {
    makeStrutBetween(`arch_spoke_${i}`, archLowPts[i], archTopPts[i], 0.014, matIron, {
      embed: 0.018, radialSeg: 6, parent: animGroup
    });
  }

  const scrollRadius = 0.013;
  for (const sx of [1, -1]) {
    const scrollPts = [
      [sx * (L.openingW * 0.5 - 0.02), L.archBaseY - 0.18, 0],
      [sx * (L.openingW * 0.42), L.archBaseY - 0.04, 0],
      [sx * (L.openingW * 0.34), L.archBaseY + 0.14, 0],
      [sx * (L.openingW * 0.26), L.archBaseY + 0.26, 0]
    ];
    const scGeo = makeTaperedTube(scrollPts, [scrollRadius, scrollRadius * 0.9, scrollRadius * 0.85, scrollRadius * 0.7], 10, 6);
    const scMesh = makeMesh(`arch_scroll_${sx > 0 ? 'l' : 'r'}`, scGeo, matIron);
    animGroup.add(scMesh);
    scGeo.dispose();
  }

  const crestRingGeo = new THREE.TorusGeometry(0.24, 0.024, 8, lodSeg(18, 12));
  const crestRing = markNamedPart(makeMesh('arch_crest_ring', crestRingGeo, matBrass));
  crestRing.position.set(0, L.archTopY + 0.08, 0);
  animGroup.add(crestRing);
  crestRingGeo.dispose();

  const batPts = [
    [0.0, 0.09], [0.032, 0.125], [0.052, 0.075], [0.14, 0.145], [0.27, 0.11],
    [0.34, 0.02], [0.25, -0.025], [0.19, -0.065], [0.12, -0.035], [0.065, -0.095],
    [0.0, -0.065],
    [-0.065, -0.095], [-0.12, -0.035], [-0.19, -0.065], [-0.25, -0.025], [-0.34, 0.02],
    [-0.27, 0.11], [-0.14, 0.145], [-0.052, 0.075], [-0.032, 0.125]
  ];
  const batGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(batPts, 0.036, 0.008, { axis: 'z', cornerRadius: 0.006, bevelSegments: 1 }));
  const batMesh = markNamedPart(makeMesh('arch_bat_emblem', batGeo, matIron));
  batMesh.position.set(0, L.archTopY + 0.09, 0);
  animGroup.add(batMesh);
  batGeo.dispose();

  const batEyeGeo = new THREE.SphereGeometry(0.013, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [1, -1]) {
      const eye = makeMesh(`arch_bat_eye_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, batEyeGeo, matGlow, false);
      eye.position.set(sx * 0.024, L.archTopY + 0.115, sz * 0.020);
      animGroup.add(eye);
    }
  }
  batEyeGeo.dispose();

  const signBoardW = Math.min(1.12, L.openingW * 0.56);
  const signBoardH = 0.28;
  const signBoardY = L.archLowApexY - 0.24;
  const signGeo = bakeConvexEdgeHighlight(makeRoundedBox(signBoardW, signBoardH, 0.044, 0.012, 1, 2.5));
  const signMesh = markNamedPart(makeMesh('gate_header_sign', signGeo, matIron));
  signMesh.position.set(0, signBoardY, 0);
  animGroup.add(signMesh);
  signGeo.dispose();

  for (const sx of [-1, 1]) {
    const linkX = sx * (signBoardW * 0.36);
    const uSign = linkX / L.archSpanHalf;
    const archYAtLink = L.archBaseY + (1 - uSign * uSign) * (L.archLowApexY - L.archBaseY);
    makeStrutBetween(
      `sign_hanger_${sx > 0 ? 'l' : 'r'}`,
      [linkX, archYAtLink, 0],
      [linkX, signBoardY + signBoardH * 0.5 - 0.01, 0],
      0.013,
      matBrass,
      { embed: 0.016, radialSeg: 6, parent: animGroup }
    );
  }

  mountSurfaceDecal('gate_sign_front', signMesh, matSignDecal, [signBoardW * 0.90, signBoardH * 0.80], {
    face: '+z', surfaceOffset: 0.0045, parent: animGroup
  });
  mountSurfaceDecal('gate_sign_back', signMesh, matSignDecal, [signBoardW * 0.90, signBoardH * 0.80], {
    face: '-z', surfaceOffset: 0.0045, parent: animGroup
  });

  const spearGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.032, 0)));
  spearGeo.scale(0.85, 2.15, 0.72);
  const latchPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068, 0.22, 0.042, 0.010, 1, 2.6));
  const handleRingGeo = new THREE.TorusGeometry(0.056, 0.013, 8, 14);
  const leafRingGeo = new THREE.TorusGeometry(0.11, 0.015, 8, 14);

  for (const sx of [1, -1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const dirIn = -sx;
    const pivotName = `door_${tag}_pivot`;
    const doorPivot = markNamedPart(mountPivotAtLocal(pivotName, animGroup, [sx * L.hingeX, L.leafBaseY, 0], {
      role: 'door_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [-110, 110] },
      defaultOpenRatio: openAmount
    }));

    const swingAngle = -sx * openAmount * 1.15;
    const doorOffset = makeOffsetGroup(doorPivot, `door_${tag}_open_offset`, { rot: [0, swingAngle, 0] });

    const outerStileGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048, L.leafOuterH, 0.048, 0.008, 1, 2.6));
    const outerStile = makeMesh(`door_${tag}_outer_stile`, outerStileGeo, matIron);
    outerStile.position.set(dirIn * 0.024, L.leafOuterH * 0.5, 0);
    doorOffset.add(outerStile);
    outerStileGeo.dispose();

    const innerStileGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052, L.leafInnerH, 0.052, 0.008, 1, 2.6));
    const innerStile = makeMesh(`door_${tag}_inner_stile`, innerStileGeo, matIron);
    innerStile.position.set(dirIn * (L.leafW - 0.026), L.leafInnerH * 0.5, 0);
    doorOffset.add(innerStile);
    innerStileGeo.dispose();

    const railW = L.leafW - 0.036;
    const botRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(railW, 0.068, 0.040, 0.008, 1, 2.6));
    const botRail = makeMesh(`door_${tag}_bot_rail`, botRailGeo, matIron);
    botRail.position.set(dirIn * (L.leafW * 0.5), 0.064, 0);
    doorOffset.add(botRail);
    botRailGeo.dispose();

    const midRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(railW, 0.058, 0.040, 0.008, 1, 2.6));
    const midRail = makeMesh(`door_${tag}_mid_rail`, midRailGeo, matIron);
    midRail.position.set(dirIn * (L.leafW * 0.5), 0.92, 0);
    doorOffset.add(midRail);
    midRailGeo.dispose();

    const topRailPts = [];
    for (let i = 0; i <= 6; i++) {
      const t = i / 6;
      const lx = dirIn * (0.024 + t * (L.leafW - 0.048));
      const ly = L.leafOuterH + (L.leafInnerH - L.leafOuterH) * Math.pow(t, 1.35);
      topRailPts.push([lx, ly, 0]);
    }
    const topRailGeo = bakeConvexEdgeHighlight(makeTaperedTube(topRailPts, 0.024, 12, 8, { profile: 'rect', aspect: 1.1 }));
    const topRail = makeMesh(`door_${tag}_top_rail`, topRailGeo, matIron);
    doorOffset.add(topRail);
    topRailGeo.dispose();

    const innerSpear = makeMesh(`door_${tag}_inner_spear`, spearGeo, matBrass);
    innerSpear.position.set(dirIn * (L.leafW - 0.026), L.leafInnerH + 0.065, 0);
    doorOffset.add(innerSpear);

    for (let bi = 1; bi <= L.barCount; bi++) {
      const frac = bi / (L.barCount + 1);
      const bx = dirIn * (0.04 + frac * (L.leafW - 0.08));
      const topYAtBar = L.leafOuterH + (L.leafInnerH - L.leafOuterH) * Math.pow(frac, 1.35);
      makeStrutBetween(
        `door_${tag}_bar_${bi}`,
        [bx, 0.06, 0],
        [bx, topYAtBar + 0.07, 0],
        L.rBar,
        matIron,
        { embed: 0.012, radialSeg: 6, parent: doorOffset }
      );
      const sp = makeMesh(`door_${tag}_spear_${bi}`, spearGeo, matIron);
      sp.position.set(bx, topYAtBar + 0.11, 0);
      doorOffset.add(sp);
    }

    const decoRing = makeMesh(`door_${tag}_center_ring`, leafRingGeo, matBrass);
    decoRing.position.set(dirIn * (L.leafW * 0.5), 1.34, 0);
    doorOffset.add(decoRing);

    makeStrutBetween(
      `door_${tag}_brace`,
      [dirIn * 0.04, 0.09, 0],
      [dirIn * (L.leafW - 0.04), 0.90, 0],
      0.013,
      matIron,
      { embed: 0.014, radialSeg: 6, parent: doorOffset }
    );

    const latchPlate = makeMesh(`door_${tag}_latch_plate`, latchPlateGeo, matBrass);
    latchPlate.position.set(dirIn * (L.leafW - 0.048), 0.92, 0);
    doorOffset.add(latchPlate);

    for (const sz of [1, -1]) {
      const handle = makeMesh(`door_${tag}_handle_${sz > 0 ? 'f' : 'b'}`, handleRingGeo, matBrass);
      handle.position.set(dirIn * (L.leafW - 0.068), 0.88, sz * 0.032);
      doorOffset.add(handle);
    }
  }
  spearGeo.dispose(); latchPlateGeo.dispose(); handleRingGeo.dispose(); leafRingGeo.dispose();

  const vinePts = [
    [L.pillarX + L.pillarW * 0.5 + 0.02, 0.06, 0.14],
    [L.pillarX + L.pillarW * 0.48, 0.56, L.pillarD * 0.5 + 0.02],
    [L.pillarX + 0.04, 1.12, L.pillarD * 0.5 + 0.026],
    [L.pillarX - L.pillarW * 0.44, 1.62, L.pillarD * 0.44],
    [L.pillarX - L.pillarW * 0.5 - 0.02, 2.02, 0.08]
  ];
  const vineGeo = makeTaperedTube(vinePts, [0.026, 0.022, 0.019, 0.015, 0.010], 14, 6);
  const vineMesh = markNamedPart(makeMesh('pillar_l_creeping_vine', vineGeo, matVine));
  animGroup.add(vineMesh);
  vineGeo.dispose();

  if (L.hasLanternsAndPumpkins) {
    const lanternCapGeo = makeLatheProfile([
      [0.0, 0.0], [0.135, 0.0], [0.115, 0.04], [0.06, 0.11], [0.018, 0.16], [0.0, 0.175]
    ], lodSeg(10, 6));
    const lanternBaseGeo = makeLatheProfile([
      [0.0, 0.0], [0.02, 0.015], [0.095, 0.055], [0.11, 0.085], [0.0, 0.085]
    ], lodSeg(10, 6));
    const lanternGlassGeo = makeLatheProfile([
      [0.0, 0.0], [0.072, 0.0], [0.088, 0.16], [0.0, 0.16]
    ], lodSeg(8, 6));
    const flameGeo = makeLatheProfile([
      [0.0, 0.0], [0.036, 0.025], [0.040, 0.065], [0.018, 0.115], [0.0, 0.135]
    ], lodSeg(8, 6));

    for (const sx of [1, -1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const armZ = L.pillarD * 0.5 + 0.24;
      const armY = L.shaftTopY - 0.16;

      makeStrutBetween(
        `lantern_arm_${tag}`,
        [sx * L.pillarX, armY, L.pillarD * 0.42],
        [sx * L.pillarX, armY + 0.06, armZ],
        0.017,
        matIron,
        { embed: 0.02, radialSeg: 6, parent: animGroup }
      );
      makeStrutBetween(
        `lantern_brace_${tag}`,
        [sx * L.pillarX, armY - 0.22, L.pillarD * 0.42],
        [sx * L.pillarX, armY + 0.03, armZ - 0.04],
        0.013,
        matIron,
        { embed: 0.02, radialSeg: 6, parent: animGroup }
      );
      makeStrutBetween(
        `lantern_chain_${tag}`,
        [sx * L.pillarX, armY + 0.05, armZ],
        [sx * L.pillarX, armY - 0.08, armZ],
        0.011,
        matBrass,
        { embed: 0.015, radialSeg: 6, parent: animGroup }
      );

      const lGroup = markNamedPart(makeGroup(`lantern_${tag}`));
      lGroup.position.set(sx * L.pillarX, armY - 0.34, armZ);
      animGroup.add(lGroup);

      const lBase = makeMesh(`lantern_${tag}_base`, lanternBaseGeo, matIron);
      lGroup.add(lBase);

      const lGlass = makeMesh(`lantern_${tag}_glass`, lanternGlassGeo, matGlass, false);
      lGlass.position.set(0, 0.082, 0);
      lGroup.add(lGlass);

      const lFlame = makeMesh(`lantern_${tag}_core`, flameGeo, matGlow, false);
      lFlame.position.set(0, 0.092, 0);
      lGroup.add(lFlame);

      const lCap = makeMesh(`lantern_${tag}_cap`, lanternCapGeo, matIron);
      lCap.position.set(0, 0.24, 0);
      lGroup.add(lCap);

      for (let ci = 0; ci < 4; ci++) {
        const ang = (ci * Math.PI) / 2 + Math.PI / 4;
        makeStrutBetween(
          `lantern_${tag}_rib_${ci + 1}`,
          [Math.cos(ang) * 0.078, 0.075, Math.sin(ang) * 0.078],
          [Math.cos(ang) * 0.096, 0.245, Math.sin(ang) * 0.096],
          0.009,
          matIron,
          { embed: 0.01, radialSeg: 6, parent: lGroup }
        );
      }
    }
    lanternCapGeo.dispose(); lanternBaseGeo.dispose(); lanternGlassGeo.dispose(); flameGeo.dispose();

    const pumpkinBodyGeo = makeLatheProfile([
      [0.0, 0.0], [0.09, 0.008], [0.175, 0.055], [0.205, 0.135],
      [0.185, 0.225], [0.115, 0.282], [0.042, 0.292], [0.0, 0.280]
    ], lodSeg(14, 10));
    const stemGeo = makeTaperedTube([[0, 0.27, 0], [0.012, 0.34, -0.008], [0.036, 0.385, -0.022]], [0.026, 0.018, 0.011], 8, 6);
    const eyeTriGeo = makeBeveledExtrude([[-0.030, -0.020], [0.030, -0.020], [0.0, 0.028]], 0.022, 0.004, { axis: 'z', bevelSegments: 1 });
    const grinGeo = makeBeveledExtrude([
      [-0.078, 0.018], [-0.038, -0.014], [-0.012, 0.008], [0.012, -0.016],
      [0.042, 0.008], [0.078, 0.018], [0.056, -0.034], [0.0, -0.044], [-0.056, -0.034]
    ], 0.022, 0.004, { axis: 'z', bevelSegments: 1 });

    const pumpkinPlacements = [
      { id: 'pumpkin_pillar_l', pos: [L.pillarX, L.pillarTopY - 0.008, 0], s: 1.0, rotY: -0.18 + (rand() - 0.5) * 0.08, tiltZ: 0.0 },
      { id: 'pumpkin_pillar_r', pos: [-L.pillarX, L.pillarTopY - 0.008, 0], s: 0.96, rotY: 0.22 + (rand() - 0.5) * 0.08, tiltZ: 0.0 },
      { id: 'pumpkin_ground_hero', pos: [-L.pillarX - 0.36, 0.004, 0.28], s: 1.12, rotY: 0.42, tiltZ: 0.0 },
      { id: 'pumpkin_ground_mini', pos: [-L.pillarX - 0.14, 0.012, 0.48], s: 0.64, rotY: -0.35, tiltZ: 0.05 }
    ];

    for (const pk of pumpkinPlacements) {
      const pkGroup = markNamedPart(makeGroup(pk.id));
      pkGroup.position.set(pk.pos[0], pk.pos[1], pk.pos[2]);
      pkGroup.rotation.set(0, pk.rotY, pk.tiltZ);
      animGroup.add(pkGroup);

      const pBodyGeo = pumpkinBodyGeo.clone();
      pBodyGeo.scale(pk.s, pk.s, pk.s);
      const pBody = makeMesh(`${pk.id}_body`, pBodyGeo, matPumpkin);
      pkGroup.add(pBody);
      pBodyGeo.dispose();

      const pStemGeo = stemGeo.clone();
      pStemGeo.scale(pk.s, pk.s, pk.s);
      const pStem = makeMesh(`${pk.id}_stem`, pStemGeo, matVine);
      pkGroup.add(pStem);
      pStemGeo.dispose();

      for (const ex of [-1, 1]) {
        const eGeo = eyeTriGeo.clone();
        eGeo.scale(pk.s, pk.s, pk.s);
        const eye = makeMesh(`${pk.id}_eye_${ex > 0 ? 'l' : 'r'}`, eGeo, matGlow, false);
        eye.position.set(ex * 0.068 * pk.s, 0.175 * pk.s, 0.186 * pk.s);
        eye.rotation.y = ex * 0.28;
        pkGroup.add(eye);
        eGeo.dispose();
      }

      const mGeo = grinGeo.clone();
      mGeo.scale(pk.s, pk.s, pk.s);
      const grin = makeMesh(`${pk.id}_grin`, mGeo, matGlow, false);
      grin.position.set(0, 0.095 * pk.s, 0.194 * pk.s);
      pkGroup.add(grin);
      mGeo.dispose();
    }
    pumpkinBodyGeo.dispose(); stemGeo.dispose(); eyeTriGeo.dispose(); grinGeo.dispose();
  }

  addSocket('interior_socket', animGroup, [0, 0.02, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.archTopY + 0.24, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [L.pillarX, L.pillarTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_2', animGroup, [-L.pillarX, L.pillarTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });

  addAutoCollider(pillarGroups[0], { name: 'col_pillar_l', type: 'box', parentNode: animGroup, layer: 'architecture' });
  addAutoCollider(pillarGroups[1], { name: 'col_pillar_r', type: 'box', parentNode: animGroup, layer: 'architecture' });
  addAutoCollider([archLowMesh, archTopMesh, signMesh], { name: 'col_arch_span', type: 'box', parentNode: animGroup, layer: 'architecture' });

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