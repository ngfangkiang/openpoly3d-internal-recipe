// Asset: isometric_stone_arch_prop | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// 2.0m grid-locked isometric architectural archway with sculpted voussoirs, 3-tier facade, and optional hanging lantern.

export const meta = {
  id: 'isometric_stone_arch_prop',
  name: 'Isometric Stone Arch Prop',
  pack: 'modular_building_kit',
  archetype: 'modular_2m_kit',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 2.0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.0,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['modular_2m_snap', 'walkthrough_arch', 'tiling_wall', 'customizable_colorway'],
  sceneTags: ['isometric', 'arch', 'prop', 'modular', 'architecture', 'courtyard', 'diorama'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    snap_left: 'Left 2.0m modular mating seam (-X) for seamless wall tiling',
    snap_right: 'Right 2.0m modular mating seam (+X) for seamless wall tiling',
    front_entry: 'Center archway walkthrough threshold facing +Z'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'limestone_courtyard',
      options: ['limestone_courtyard', 'dusk_basalt', 'terracotta_citadel']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    wallHeight: {
      type: 'number',
      group: 'proportion',
      default: 3.0,
      min: 2.6,
      max: 3.4,
      step: 0.2
    },
    archSpan: {
      type: 'number',
      group: 'proportion',
      default: 1.12,
      min: 0.96,
      max: 1.24,
      step: 0.04
    },
    topTrimStyle: {
      type: 'select',
      group: 'structure',
      default: 'molded_cornice',
      options: ['molded_cornice', 'crenellated', 'gabled_pediment']
    },
    hasHangingLantern: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Limestone Courtyard Arch',
      values: { colorway: 'limestone_courtyard', accentColor: '', wallHeight: 3.0, archSpan: 1.12, topTrimStyle: 'molded_cornice', hasHangingLantern: true, nightMode: false }
    },
    compact_min: {
      label: 'Low Basalt Passage',
      values: { colorway: 'dusk_basalt', accentColor: '', wallHeight: 2.6, archSpan: 0.96, topTrimStyle: 'molded_cornice', hasHangingLantern: false, nightMode: false }
    },
    grand_max: {
      label: 'Grand Terracotta Pediment',
      values: { colorway: 'terracotta_citadel', accentColor: '', wallHeight: 3.4, archSpan: 1.24, topTrimStyle: 'gabled_pediment', hasHangingLantern: true, nightMode: false }
    },
    night_or_state: {
      label: 'Night Watch Crenellated Arch',
      values: { colorway: 'dusk_basalt', accentColor: '#FF9E2C', wallHeight: 3.0, archSpan: 1.12, topTrimStyle: 'crenellated', hasHangingLantern: true, nightMode: true }
    },
    alt_silhouette: {
      label: 'Citadel Battlement Arch',
      values: { colorway: 'terracotta_citadel', accentColor: '#00E5FF', wallHeight: 3.2, archSpan: 1.08, topTrimStyle: 'crenellated', hasHangingLantern: false, nightMode: false }
    }
  },
  relatedAssets: [
    'isometric_courtyard_wall',
    'isometric_corner_pillar',
    'isometric_cobble_floor_tile',
    'isometric_garden_brazier'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeFaceted,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['limestone_courtyard', 'dusk_basalt', 'terracotta_citadel'], 'limestone_courtyard');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
  const archSpan = clamp(options.archSpan, 0.96, 1.24, 1.12);
  const topTrimStyle = pick(options.topTrimStyle, ['molded_cornice', 'crenellated', 'gabled_pediment'], 'molded_cornice');
  const hasHangingLantern = options.hasHangingLantern !== undefined ? Boolean(options.hasHangingLantern) : true;
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, wallHeight, archSpan, topTrimStyle, hasHangingLantern, nightMode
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
    limestone_courtyard: { stone: '#D8CFC0', trim: '#B3A692', darkStone: '#7A7369', metal: '#584B3C', brass: '#D4A24C', glow: '#FF9E2C', decalBg: '#4E4438' },
    dusk_basalt:         { stone: '#68717E', trim: '#4D5563', darkStone: '#383E4A', metal: '#323842', brass: '#C79B52', glow: '#00E5FF', decalBg: '#2C323D' },
    terracotta_citadel:  { stone: '#C98A68', trim: '#A16244', darkStone: '#6E4634', metal: '#3E3630', brass: '#DFAD52', glow: '#FF9E2C', decalBg: '#5C3725' }
  };
  const pal = PALETTES[colorway] || PALETTES.limestone_courtyard;
  const glowHex = resolveHex(accentColor, pal.glow);

  const wallW = 2.0;
  const wallD = 0.36;
  const dadoH = 0.40;
  const corniceH = 0.22;
  const rArch = archSpan * 0.5;
  const sidePierW = (wallW - archSpan) * 0.5;
  const bodyTopY = wallHeight - corniceH;
  const springY = bodyTopY - rArch - 0.30;
  const L = strictLayout({
    wallW, wallH: wallHeight, wallD, dadoH, corniceH, archSpan,
    rArch, sidePierW, bodyTopY, springY, hasHangingLantern
  });

  const smoothVal = roleProfile.smoothness || 2.45;
  const matStone = makeMat('mat_arch_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset || 'subtle',
    aoYRange: [0, L.wallH]
  });
  const matTrim = makeMat('mat_arch_trim', 'stone_mineral', {
    color: pal.trim, roughness: 0.82, metalness: 0.04,
    microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset || 'subtle',
    aoYRange: [0, L.wallH]
  });
  const matDarkStone = makeMat('mat_arch_plinth', 'stone_mineral', {
    color: pal.darkStone, roughness: 0.86, metalness: 0.03,
    microTexture: true, microKind: 'stone', aoYRange: [0, L.wallH]
  });
  const matMetal = makeMat('mat_arch_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_arch_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.92
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#DDF4FF', roughness: 0.12, metalness: 0.15,
    transparent: true, opacity: 0.42, side: THREE.FrontSide, depthWrite: false
  });
  const matGlow = makeMat('mat_arch_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.limestone_courtyard;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_arch_stone) matByName.mat_arch_stone.color.set(p.stone);
    if (matByName.mat_arch_trim) matByName.mat_arch_trim.color.set(p.trim);
    if (matByName.mat_arch_plinth) matByName.mat_arch_plinth.color.set(p.darkStone);
    if (matByName.mat_arch_metal) matByName.mat_arch_metal.color.set(p.metal);
    if (matByName.mat_arch_brass) matByName.mat_arch_brass.color.set(p.brass);
    if (matByName.mat_arch_glow) {
      matByName.mat_arch_glow.color.set(gHex);
      setDayEmissive(matByName.mat_arch_glow, gHex, 0.28);
      setNightEmissive(matByName.mat_arch_glow, gHex, 1.55);
    }
  });

  const pierGeo = makeRoundedBox(L.sidePierW, L.bodyTopY, L.wallD, 0.012, {
    segments: 2, smoothness: smoothVal, flatAxes: ['x']
  });
  const dadoGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.sidePierW - 0.012, L.dadoH, L.wallD + 0.068, 0.014, 2, smoothVal));
  const dadoCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.sidePierW - 0.008, 0.062, L.wallD + 0.092, 0.012, 2, smoothVal));
  const impostGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.sidePierW - 0.010, 0.11, L.wallD + 0.064, 0.014, 2, smoothVal));
  const jambGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056, L.springY - L.dadoH - 0.04, L.wallD + 0.032, 0.010, 2, smoothVal));

  const pierMeshes = {};
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const pierX = sgn * (L.wallW * 0.5 - L.sidePierW * 0.5);

    const pier = markNamedPart(makeMesh(`arch_pier_${tag}`, pierGeo, matStone));
    pier.position.set(pierX, L.bodyTopY * 0.5, 0);
    animGroup.add(pier);
    pierMeshes[tag] = pier;

    const dado = makeMesh(`arch_dado_${tag}`, dadoGeo, matDarkStone);
    dado.position.set(pierX, L.dadoH * 0.5, 0);
    animGroup.add(dado);

    const dadoCap = makeMesh(`arch_dado_cap_${tag}`, dadoCapGeo, matTrim);
    dadoCap.position.set(pierX, L.dadoH + 0.031, 0);
    animGroup.add(dadoCap);

    const impost = markNamedPart(makeMesh(`arch_impost_${tag}`, impostGeo, matTrim));
    impost.position.set(pierX, L.springY - 0.025, 0);
    animGroup.add(impost);

    const jamb = makeMesh(`arch_jamb_${tag}`, jambGeo, matTrim);
    jamb.position.set(sgn * (L.rArch + 0.028), L.dadoH + (L.springY - L.dadoH) * 0.5, 0);
    animGroup.add(jamb);
  }
  pierGeo.dispose(); dadoGeo.dispose(); dadoCapGeo.dispose(); impostGeo.dispose(); jambGeo.dispose();

  const spandrelPts = [[-L.rArch, L.bodyTopY], [L.rArch, L.bodyTopY], [L.rArch, L.springY]];
  const arcSteps = 16;
  for (let i = 1; i <= arcSteps; i++) {
    const theta = (i / arcSteps) * Math.PI;
    spandrelPts.push([Math.cos(theta) * L.rArch, L.springY + Math.sin(theta) * L.rArch]);
  }
  const spandrelGeo = makeBeveledExtrude(spandrelPts, L.wallD - 0.020, 0.008, {
    axis: 'z', cornerRadius: 0.004, bevelSegments: 2
  });
  const spandrelMesh = markNamedPart(makeMesh('arch_spandrel', spandrelGeo, matStone));
  animGroup.add(spandrelMesh);
  spandrelGeo.dispose();

  const voussoirCount = 7;
  const dTheta = Math.PI / voussoirCount;
  const rIn = L.rArch - 0.012;
  const rOut = L.rArch + 0.138;
  const rMid = (rIn + rOut) * 0.5;
  const vHalfIn = Math.sin(dTheta * 0.5) * rIn * 0.90;
  const vHalfOut = Math.sin(dTheta * 0.5) * rOut * 0.90;
  const vHalfH = (rOut - rIn) * 0.5;
  const voussoirGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-vHalfOut, vHalfH], [vHalfOut, vHalfH], [vHalfIn, -vHalfH], [-vHalfIn, -vHalfH]],
    L.wallD + 0.044, 0.008, { axis: 'z', cornerRadius: 0.008, bevelSegments: 2 }
  ));
  for (let i = 0; i < voussoirCount; i++) {
    if (i === 3) continue;
    const thetaMid = (i + 0.5) * dTheta;
    const vMesh = makeMesh(`arch_voussoir_${i + 1}`, voussoirGeo, i % 2 === 0 ? matTrim : matDarkStone);
    vMesh.position.set(Math.cos(thetaMid) * rMid, L.springY + Math.sin(thetaMid) * rMid, 0);
    vMesh.rotation.z = thetaMid - Math.PI * 0.5;
    animGroup.add(vMesh);
  }
  voussoirGeo.dispose();

  const keystoneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.135, 0.115], [0.135, 0.115], [0.092, -0.105], [-0.092, -0.105]],
    L.wallD + 0.078, 0.010, { axis: 'z', cornerRadius: 0.010, bevelSegments: 2 }
  ));
  const keystone = markNamedPart(makeMesh('arch_keystone', keystoneGeo, matTrim));
  keystone.position.set(0, L.springY + L.rArch + 0.088, 0);
  animGroup.add(keystone);
  keystoneGeo.dispose();

  const runeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036, 0)));
  for (const sz of [-1, 1]) {
    const rune = makeMesh(`arch_keystone_rune_${sz > 0 ? 'f' : 'b'}`, runeGeo, matGlow, false);
    rune.scale.set(0.85, 1.25, 0.45);
    rune.position.set(0, L.springY + L.rArch + 0.092, sz * (L.wallD * 0.5 + 0.044));
    animGroup.add(rune);
  }
  runeGeo.dispose();

  const corniceGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.096, 0.016, {
    segments: 2, smoothness: smoothVal, flatAxes: ['x']
  }));
  const cornice = markNamedPart(makeMesh('arch_cornice', corniceGeo, matTrim));
  cornice.position.set(0, L.wallH - L.corniceH * 0.5, 0);
  animGroup.add(cornice);
  corniceGeo.dispose();

  if (topTrimStyle === 'molded_cornice') {
    const capRail = markNamedPart(makeMesh('arch_cornice_cap', bakeConvexEdgeHighlight(
      makeRoundedBox(L.wallW - 0.012, 0.068, L.wallD + 0.132, 0.014, 2, smoothVal)
    ), matDarkStone));
    capRail.position.set(0, L.wallH + 0.034, 0);
    animGroup.add(capRail);

    const dentilGeo = makeRoundedBox(0.09, 0.065, 0.036, 0.008, 1, smoothVal);
    for (const sz of [-1, 1]) {
      for (let d = 0; d < 5; d++) {
        const dx = -0.76 + d * 0.38;
        const dentil = makeMesh(`arch_dentil_${sz > 0 ? 'f' : 'b'}_${d + 1}`, dentilGeo, matStone);
        dentil.position.set(dx, L.bodyTopY - 0.036, sz * (L.wallD * 0.5 + 0.022));
        animGroup.add(dentil);
      }
    }
    dentilGeo.dispose();
  } else if (topTrimStyle === 'crenellated') {
    const merlonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.42, 0.28, L.wallD + 0.044, 0.016, 2, smoothVal));
    const merlonCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.46, 0.056, L.wallD + 0.078, 0.012, 2, smoothVal));
    for (const [mi, mx] of [[1, -0.72], [2, 0], [3, 0.72]]) {
      const m = markNamedPart(makeMesh(`arch_merlon_${mi}`, merlonGeo, matStone));
      m.position.set(mx, L.wallH + 0.14, 0);
      const mc = makeMesh(`arch_merlon_cap_${mi}`, merlonCapGeo, matDarkStone);
      mc.position.set(mx, L.wallH + 0.308, 0);
      animGroup.add(m, mc);
    }
    merlonGeo.dispose(); merlonCapGeo.dispose();
  } else if (topTrimStyle === 'gabled_pediment') {
    const pedGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-0.94, 0], [0.94, 0], [0, 0.48]],
      L.wallD + 0.032, 0.014, { axis: 'z', cornerRadius: 0.012, bevelSegments: 2 }
    ));
    const ped = markNamedPart(makeMesh('arch_pediment_tympanum', pedGeo, matStone));
    ped.position.set(0, L.wallH, 0);
    animGroup.add(ped);
    pedGeo.dispose();

    const rakeLen = Math.hypot(0.98, 0.50);
    const rakeAng = Math.atan2(0.50, 0.98);
    const rakeGeo = bakeConvexEdgeHighlight(makeRoundedBox(rakeLen, 0.078, L.wallD + 0.118, 0.012, 2, smoothVal));
    for (const sgn of [-1, 1]) {
      const rake = makeMesh(`arch_pediment_rake_${sgn > 0 ? 'l' : 'r'}`, rakeGeo, matDarkStone);
      rake.position.set(sgn * 0.48, L.wallH + 0.26, 0);
      rake.rotation.z = -sgn * rakeAng;
      animGroup.add(rake);
    }
    rakeGeo.dispose();

    const finialGeo = makeLatheProfile(
      [[0, 0], [0.068, 0], [0.074, 0.04], [0.042, 0.08], [0.064, 0.15], [0.022, 0.22], [0, 0.25]],
      12
    );
    const finial = markNamedPart(makeMesh('arch_pediment_finial', finialGeo, matBrass));
    finial.position.set(0, L.wallH + 0.48, 0);
    animGroup.add(finial);
    finialGeo.dispose();
  }

  const threshGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.archSpan - 0.012, 0.042, L.wallD + 0.18, 0.010, 2, smoothVal));
  const thresh = markNamedPart(makeMesh('arch_threshold_slab', threshGeo, matDarkStone));
  thresh.position.set(0, 0.021, 0);
  animGroup.add(thresh);
  threshGeo.dispose();

  const curbGeo = makeRoundedBox(L.archSpan * 0.36, 0.052, 0.072, 0.010, 1, smoothVal);
  for (const sgn of [-1, 1]) {
    const curb = makeMesh(`arch_threshold_curb_${sgn > 0 ? 'f' : 'b'}`, curbGeo, matTrim);
    curb.position.set(sgn * 0.08, 0.026, sgn * (L.wallD * 0.5 + 0.068));
    animGroup.add(curb);
  }
  curbGeo.dispose();

  const ashlarGeo = makeRoundedBox(0.18, 0.11, 0.026, 0.008, 1, smoothVal);
  const ashlarSlots = [
    [-0.82, L.dadoH + 0.46, L.wallD * 0.5 + 0.010],
    [0.80, L.dadoH + 0.88, L.wallD * 0.5 + 0.010],
    [-0.78, L.dadoH + 0.94, -(L.wallD * 0.5 + 0.010)],
    [0.82, L.dadoH + 0.42, -(L.wallD * 0.5 + 0.010)]
  ];
  for (let i = 0; i < ashlarSlots.length; i++) {
    const [ax, ay, az] = ashlarSlots[i];
    const ash = makeMesh(`arch_ashlar_${i + 1}`, ashlarGeo, i % 2 === 0 ? matTrim : matDarkStone);
    ash.position.set(ax, ay, az);
    ash.rotation.z = (rand() - 0.5) * 0.04;
    animGroup.add(ash);
  }
  ashlarGeo.dispose();

  const matMedallion = makeCanvasDecal('mat_arch_medallion', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
      bgColor: pal.decalBg,
      primaryColor: pal.brass,
      accentColor: pal.stone,
      transparentBg: false
    });
  }, { width: 256, height: 256, roughness: 0.42, metalness: 0.18, clipCircle: true });

  const medallionSize = Math.min(L.sidePierW * 0.56, 0.24);
  for (const tag of ['l', 'r']) {
    mountSurfaceDecal(`arch_pier_crest_${tag}`, pierMeshes[tag], matMedallion, [medallionSize, medallionSize], {
      face: '+z',
      shape: 'circle',
      offsetUV: [0, (L.dadoH + L.springY) * 0.5 - L.bodyTopY * 0.5],
      surfaceOffset: 0.0045,
      parent: animGroup
    });
  }

  if (hasHangingLantern) {
    const crownY = L.springY + L.rArch;
    const lanternY = crownY - 0.34;
    const anchorRing = makeMesh('lantern_anchor_ring', new THREE.TorusGeometry(0.032, 0.009, 6, 12), matMetal);
    anchorRing.position.set(0, crownY - 0.008, 0);
    animGroup.add(anchorRing);

    makeStrutBetween('lantern_chain', [0, crownY + 0.015, 0], [0, lanternY + 0.125, 0], 0.011, matMetal, {
      embed: 0.016, radialSeg: 8, parent: animGroup
    });

    const capGeo = makeLatheProfile(
      [[0, 0], [0.088, 0], [0.094, 0.018], [0.056, 0.055], [0.024, 0.088], [0, 0.098]],
      12
    );
    const lanternCap = markNamedPart(makeMesh('lantern_cap', capGeo, matBrass));
    lanternCap.position.set(0, lanternY + 0.072, 0);
    animGroup.add(lanternCap);
    capGeo.dispose();

    const baseGeo = makeLatheProfile(
      [[0, 0], [0.022, 0.018], [0.074, 0.048], [0.082, 0.068], [0, 0.068]],
      12
    );
    const lanternBase = makeMesh('lantern_base', baseGeo, matBrass);
    lanternBase.position.set(0, lanternY - 0.152, 0);
    animGroup.add(lanternBase);
    baseGeo.dispose();

    const mullionGeo = makeRoundedBox(0.014, 0.175, 0.014, 0.003, 1, 2.4);
    for (let m = 0; m < 4; m++) {
      const ang = (m * Math.PI * 0.5) + Math.PI * 0.25;
      const mullion = makeMesh(`lantern_mullion_${m + 1}`, mullionGeo, matMetal);
      mullion.position.set(Math.cos(ang) * 0.068, lanternY - 0.008, Math.sin(ang) * 0.068);
      animGroup.add(mullion);
    }
    mullionGeo.dispose();

    const glassGeo = new THREE.CylinderGeometry(0.064, 0.052, 0.165, 8);
    const lanternGlass = makeMesh('lantern_glass', glassGeo, matGlass, false);
    lanternGlass.position.set(0, lanternY - 0.008, 0);
    animGroup.add(lanternGlass);
    glassGeo.dispose();

    const flameGeo = makeFaceted(new THREE.OctahedronGeometry(0.036, 0));
    const lanternFlame = markNamedPart(makeMesh('lantern_flame_core', flameGeo, matGlow, false));
    lanternFlame.scale.set(0.85, 1.35, 0.85);
    lanternFlame.position.set(0, lanternY - 0.014, 0);
    animGroup.add(lanternFlame);
    flameGeo.dispose();
  }

  addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
  addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
  addSocket('front_entry', animGroup, [0, 0.042, L.wallD * 0.5 + 0.06], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

  addCollider({
    name: 'col_arch_pier_l',
    type: 'box',
    parentNode: animGroup,
    center: [L.wallW * 0.5 - L.sidePierW * 0.5, L.wallH * 0.5, 0],
    halfExtents: [L.sidePierW * 0.5, L.wallH * 0.5, L.wallD * 0.5 + 0.03],
    layer: 'architecture'
  });
  addCollider({
    name: 'col_arch_pier_r',
    type: 'box',
    parentNode: animGroup,
    center: [-(L.wallW * 0.5 - L.sidePierW * 0.5), L.wallH * 0.5, 0],
    halfExtents: [L.sidePierW * 0.5, L.wallH * 0.5, L.wallD * 0.5 + 0.03],
    layer: 'architecture'
  });
  addCollider({
    name: 'col_arch_header',
    type: 'box',
    parentNode: animGroup,
    center: [0, (L.springY + L.rArch + L.wallH) * 0.5, 0],
    halfExtents: [L.rArch, (L.wallH - (L.springY + L.rArch)) * 0.5, L.wallD * 0.5 + 0.04],
    layer: 'architecture'
  });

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