// Asset: fluted_marble_post | Pack: greco_roman | OpenPoly3D V1.0 Recipe
// Classical Greco-Roman fluted marble bollard/post with Attic base, sculpted entasis flutes, Ionic volutes & bronze hardware.

export const meta = {
  id: 'fluted_marble_post',
  name: 'Fluted Marble Post',
  pack: 'greco_roman',
  archetype: 'nature_structure',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.42,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'architectural_bollard', 'night_beacon', 'customizable_colorway'],
  sceneTags: ['greco_roman', 'marble', 'post', 'fluted', 'column', 'classical', 'vinyl_chibi'],
  region: ['mediterranean'],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top capital or finial mount for urns, braziers, lanterns, or small props',
    rope_ring_l: 'Left bronze mooring ring for velvet ropes, chains, or garlands',
    rope_ring_r: 'Right bronze mooring ring for velvet ropes, chains, or garlands'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'carrara_gold',
      options: ['carrara_gold', 'verdigris_ivory', 'obsidian_bronze']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    postHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.35,
      min: 0.95,
      max: 1.85,
      step: 0.05
    },
    fluteCount: {
      type: 'number',
      group: 'structure',
      default: 12,
      min: 8,
      max: 16,
      step: 2
    },
    capStyle: {
      type: 'select',
      group: 'structure',
      default: 'finial_orb',
      options: ['finial_orb', 'brazier_bowl', 'flat_abacus']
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
      label: 'Carrara Finial Post',
      values: { colorway: 'carrara_gold', accentColor: '', postHeight: 1.35, fluteCount: 12, capStyle: 'finial_orb', nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Low Plinth Bollard',
      values: { colorway: 'verdigris_ivory', accentColor: '', postHeight: 0.95, fluteCount: 8, capStyle: 'flat_abacus', nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Brazier Column',
      values: { colorway: 'carrara_gold', accentColor: '', postHeight: 1.85, fluteCount: 16, capStyle: 'brazier_bowl', nightMode: false, scale: 1.3 }
    },
    night_or_state: {
      label: 'Lit Obsidian Brazier',
      values: { colorway: 'obsidian_bronze', accentColor: '#FF9E2C', postHeight: 1.45, fluteCount: 12, capStyle: 'brazier_bowl', nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Tall Verdigris Post',
      values: { colorway: 'verdigris_ivory', accentColor: '#00E5FF', postHeight: 1.60, fluteCount: 14, capStyle: 'finial_orb', nightMode: false, scale: 1.1 }
    }
  },
  relatedAssets: [
    'classical_marble_urn',
    'greco_roman_velvet_rope',
    'ionic_temple_archway',
    'bronze_temple_brazier'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferWorldTerrainRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeTaperedTube, makeSmoothBlob, makeFaceted, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['carrara_gold', 'verdigris_ivory', 'obsidian_bronze'], 'carrara_gold');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const postHeight = clamp(options.postHeight, 0.95, 1.85, 1.35);
  const fluteCount = clampInt(options.fluteCount, 8, 16, 12);
  const capStyle = pick(options.capStyle, ['finial_orb', 'brazier_bowl', 'flat_abacus'], 'finial_orb');
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, postHeight, fluteCount, capStyle, nightMode, scale: S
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
    carrara_gold:    { marble: '#F0EBE1', plinth: '#CFC7BA', bronze: '#D4A24C', darkBronze: '#5C4732', leaf: '#48824B', glow: '#FF9E2C' },
    verdigris_ivory: { marble: '#E7E3D7', plinth: '#B5BCB6', bronze: '#5A968A', darkBronze: '#395C56', leaf: '#3F7D56', glow: '#00E5FF' },
    obsidian_bronze: { marble: '#3F4550', plinth: '#2A2F38', bronze: '#C99242', darkBronze: '#4A3B2C', leaf: '#3E6B47', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.carrara_gold;
  const glowHex = resolveHex(accentColor, pal.glow);

  const totalH = postHeight * S;
  const baseSlabH = 0.085 * S;
  const plinthH = 0.195 * S;
  const plinthTopY = baseSlabH + plinthH - 0.012 * S;
  const atticH = 0.135 * S;
  const shaftBotY = plinthTopY + atticH - 0.015 * S;
  const capEchinusH = 0.095 * S;
  const abacusH = 0.072 * S;
  const capTotalH = capEchinusH + abacusH;
  const shaftH = Math.max(0.42 * S, totalH - shaftBotY - capTotalH);
  const shaftTopY = shaftBotY + shaftH;
  const abacusTopY = shaftTopY + capEchinusH + abacusH - 0.012 * S;

  const L = strictLayout({
    S,
    totalH,
    baseW: 0.50 * S,
    baseSlabH,
    plinthW: 0.42 * S,
    plinthH,
    plinthTopY,
    atticH,
    shaftBotY,
    shaftH,
    shaftTopY,
    rShaftBase: 0.145 * S,
    rShaftTop: 0.126 * S,
    capEchinusH,
    abacusW: 0.41 * S,
    abacusH,
    abacusTopY,
    ringY: shaftBotY + shaftH * 0.72,
    fluteCount
  });

  const matMarble = makeMat('mat_post_marble', 'stone_mineral', {
    color: pal.marble,
    roughness: 0.58,
    metalness: 0.03,
    weathering: roleProfile.weatheringPreset || 'subtle',
    aoYRange: [0, L.abacusTopY + 0.25 * S]
  });
  const matPlinth = makeMat('mat_post_plinth', 'stone_mineral', {
    color: pal.plinth,
    roughness: 0.86,
    metalness: 0.02,
    weathering: roleProfile.weatheringPreset || 'subtle',
    aoYRange: [0, L.abacusTopY + 0.25 * S]
  });
  const matBronze = makeMat('mat_post_bronze', 'metal_hardware', {
    color: pal.bronze,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matDarkBronze = makeMat('mat_post_dark_bronze', 'metal_hardware', {
    color: pal.darkBronze,
    roughness: 0.34,
    metalness: 0.52,
    hdrMetalness: 0.84
  });
  const matLeaf = makeMat('mat_post_ivy', 'primary_surface', {
    color: pal.leaf,
    roughness: 0.72,
    metalness: 0.02
  });
  const matGlow = makeMat('mat_post_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.12,
    metalness: 0.08,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.20,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.20,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.carrara_gold;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_post_marble) matByName.mat_post_marble.color.set(p.marble);
    if (matByName.mat_post_plinth) matByName.mat_post_plinth.color.set(p.plinth);
    if (matByName.mat_post_bronze) matByName.mat_post_bronze.color.set(p.bronze);
    if (matByName.mat_post_dark_bronze) matByName.mat_post_dark_bronze.color.set(p.darkBronze);
    if (matByName.mat_post_ivy) matByName.mat_post_ivy.color.set(p.leaf);
    if (matByName.mat_post_glow) {
      matByName.mat_post_glow.color.set(g);
      setDayEmissive(matByName.mat_post_glow, g, 0.20);
      setNightEmissive(matByName.mat_post_glow, g, 1.45);
    }
  });

  // 1. Stepped Classical Plinth & Corner Hardware
  const baseSlab = markNamedPart(makeMesh(
    'post_base_slab',
    makeRoundedBox(L.baseW, L.baseSlabH, L.baseW, 0.022 * S, 2, 2.45),
    matPlinth
  ));
  baseSlab.position.set(0, L.baseSlabH * 0.5, 0);
  animGroup.add(baseSlab);

  const plinthBlock = markNamedPart(makeMesh(
    'post_plinth_block',
    makeRoundedBox(L.plinthW, L.plinthH, L.plinthW, 0.020 * S, 2, 2.45, 0.95),
    matPlinth
  ));
  plinthBlock.position.set(0, L.baseSlabH - 0.012 * S + L.plinthH * 0.5, 0);
  animGroup.add(plinthBlock);

  const cornerPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.052 * S, 0.068 * S, 0.012 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const pad = makeMesh(`plinth_corner_pad_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerPadGeo, matDarkBronze);
      pad.position.set(sx * (L.baseW * 0.5 - 0.024 * S), L.baseSlabH * 0.52, sz * (L.baseW * 0.5 - 0.024 * S));
      animGroup.add(pad);
    }
  }
  cornerPadGeo.dispose();

  // Front recessed carved plaque + 512px Greco-Roman motif decal, plus rear bronze foundry plate
  const plaqueY = L.baseSlabH - 0.012 * S + L.plinthH * 0.50;
  const frontPlaque = markNamedPart(makeMesh(
    'plinth_front_plaque',
    makeRecessedPanel(0.24 * S, 0.13 * S, 0.042 * S, 0.022 * S, 0.014 * S, 0.008 * S, { upAxis: '+z' }),
    matMarble
  ));
  frontPlaque.position.set(0, plaqueY, L.plinthW * 0.5 + 0.004 * S);
  animGroup.add(frontPlaque);

  const matPlaqueDecal = makeCanvasDecal('mat_post_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B342C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.strokeStyle = '#E8D5A8';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(28, 28, w - 56, h - 56);
    ctx2d.fillStyle = '#E6B84C';
    for (let i = 0; i < 6; i++) {
      const a = -Math.PI * 0.72 + (i / 5) * Math.PI * 0.56;
      ctx2d.beginPath();
      ctx2d.ellipse(w * 0.5 + Math.cos(a) * 62, h * 0.54 + Math.sin(a) * 44, 15, 7, a + 0.6, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.beginPath();
      ctx2d.ellipse(w * 0.5 - Math.cos(a) * 62, h * 0.54 + Math.sin(a) * 44, 15, 7, -a - 0.6, 0, Math.PI * 2);
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#F7E7C4';
    ctx2d.font = 'bold 46px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SPQR', w * 0.5, h * 0.52, w - 120);
  }, { width: 512, height: 256, roughness: 0.42, metalness: 0.24 });

  mountSurfaceDecal('plinth_front_motif', frontPlaque, matPlaqueDecal, [0.185 * S, 0.088 * S], {
    face: '+z',
    insideRecess: true,
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const rearPlate = markNamedPart(makeMesh(
    'plinth_rear_plate',
    bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.095 * S, 0.026 * S, 0.008 * S, 1, 2.8)),
    matBronze
  ));
  rearPlate.position.set(0, plaqueY, -L.plinthW * 0.5 - 0.006 * S);
  animGroup.add(rearPlate);

  // 2. Attic Torus-Scotia-Torus Base Molding & Bronze Collar
  const atticPts = [
    [0, 0],
    [0.195 * S, 0],
    [0.205 * S, 0.020 * S],
    [0.195 * S, 0.042 * S],
    [0.168 * S, 0.056 * S],
    [0.160 * S, 0.078 * S],
    [0.174 * S, 0.098 * S],
    [0.180 * S, 0.114 * S],
    [0.162 * S, 0.130 * S],
    [L.rShaftBase * 1.02, L.atticH],
    [0, L.atticH]
  ];
  const atticBase = markNamedPart(makeMesh('post_attic_base', makeLatheProfile(atticPts, 20), matMarble));
  atticBase.position.set(0, L.plinthTopY - 0.012 * S, 0);
  animGroup.add(atticBase);

  const baseCollarPts = [
    [0, 0],
    [L.rShaftBase + 0.020 * S, 0],
    [L.rShaftBase + 0.026 * S, 0.014 * S],
    [L.rShaftBase + 0.018 * S, 0.028 * S],
    [0, 0.028 * S]
  ];
  const baseCollar = markNamedPart(makeMesh('post_base_bronze_collar', makeLatheProfile(baseCollarPts, 20), matBronze));
  baseCollar.position.set(0, L.shaftBotY - 0.006 * S, 0);
  animGroup.add(baseCollar);

  // 3. Sculpted Fluted Marble Shaft (Entasis Core + N Vertical Fluted Arrises)
  const evalEntasisR = (t) => {
    const linear = L.rShaftBase + (L.rShaftTop - L.rShaftBase) * t;
    const swell = Math.sin(t * Math.PI) * 0.010 * S;
    return linear + swell;
  };

  const rInset = 0.015 * S;
  const corePts = [[0, 0]];
  const coreSegs = 10;
  for (let i = 0; i <= coreSegs; i++) {
    const t = i / coreSegs;
    corePts.push([evalEntasisR(t) - rInset, t * L.shaftH]);
  }
  corePts.push([0, L.shaftH]);
  const shaftCore = markNamedPart(makeMesh('post_shaft_core', makeLatheProfile(corePts, 24), matMarble));
  shaftCore.position.set(0, L.shaftBotY, 0);
  animGroup.add(shaftCore);

  const rRibBase = ((2 * Math.PI * L.rShaftBase) / L.fluteCount) * 0.34;
  const rRibTop = ((2 * Math.PI * L.rShaftTop) / L.fluteCount) * 0.34;
  const fluteGroupPts = [];
  const fluteRadii = [];
  const sampleSteps = 6;
  for (let s = 0; s <= sampleSteps; s++) {
    const t = s / sampleSteps;
    const yLocal = 0.012 * S + t * (L.shaftH - 0.024 * S);
    const rCenter = evalEntasisR(t) - rInset * 0.38;
    const rTube = rRibBase + (rRibTop - rRibBase) * t;
    fluteGroupPts.push([rCenter, yLocal, 0]);
    fluteRadii.push(rTube);
  }
  const singleRibGeo = makeTaperedTube(fluteGroupPts, fluteRadii, 10, 6, { profile: 'round', capEnds: true });
  for (let f = 0; f < L.fluteCount; f++) {
    const ang = (f / L.fluteCount) * Math.PI * 2;
    const rib = makeMesh(`post_flute_rib_${f + 1}`, singleRibGeo, matMarble);
    rib.position.set(0, L.shaftBotY, 0);
    rib.rotation.y = ang;
    animGroup.add(rib);
  }
  singleRibGeo.dispose();

  // Necking Astragal & Gilded Bronze Band with 4 Domed Studs
  const neckPts = [
    [0, 0],
    [L.rShaftTop + 0.018 * S, 0],
    [L.rShaftTop + 0.025 * S, 0.016 * S],
    [L.rShaftTop + 0.016 * S, 0.032 * S],
    [0, 0.032 * S]
  ];
  const neckBand = markNamedPart(makeMesh('post_neck_bronze_band', makeLatheProfile(neckPts, 20), matBronze));
  neckBand.position.set(0, L.shaftTopY - 0.028 * S, 0);
  animGroup.add(neckBand);

  const rStud = 0.012 * S;
  const studGeo = new THREE.SphereGeometry(rStud, 8, 6);
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
    const stud = makeMesh(`post_neck_stud_${i + 1}`, studGeo, matDarkBronze);
    stud.position.set(
      Math.cos(a) * (L.rShaftTop + 0.022 * S),
      L.shaftTopY - 0.012 * S,
      Math.sin(a) * (L.rShaftTop + 0.022 * S)
    );
    animGroup.add(stud);
  }
  studGeo.dispose();

  // 4. Side Bronze Mooring / Velvet-Rope Rings (+X & -X)
  const rRingHost = evalEntasisR(0.72);
  const bossPts = [
    [0, 0],
    [0.044 * S, 0],
    [0.048 * S, 0.014 * S],
    [0.036 * S, 0.028 * S],
    [0, 0.032 * S]
  ];
  const bossGeo = makeLatheProfile(bossPts, 14);
  const loopGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.024 * S, 0.024 * S, 0.006 * S, 1, 2.8));
  const rRopeRing = 0.048 * S;
  const ringGeo = new THREE.TorusGeometry(rRopeRing, 0.010 * S, 8, 14);

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const boss = markNamedPart(makeMesh(`post_ring_boss_${tag}`, bossGeo, matBronze));
    boss.rotation.z = -sgn * Math.PI * 0.5;
    boss.position.set(sgn * (rRingHost - 0.012 * S), L.ringY, 0);
    animGroup.add(boss);

    const eyeLoop = makeMesh(`post_ring_eye_${tag}`, loopGeo, matDarkBronze);
    eyeLoop.position.set(sgn * (rRingHost + 0.020 * S), L.ringY, 0);
    animGroup.add(eyeLoop);

    const ring = markNamedPart(makeMesh(`post_mooring_ring_${tag}`, ringGeo, matDarkBronze));
    ring.rotation.y = Math.PI * 0.5;
    ring.position.set(sgn * (rRingHost + 0.028 * S), L.ringY - rRopeRing + 0.006 * S, 0);
    animGroup.add(ring);
  }
  bossGeo.dispose();
  loopGeo.dispose();
  ringGeo.dispose();

  // Subtle Asymmetric Botanical Accent: Sculpted Ivy Sprig on Front-Right Plinth Corner
  const ivyStemPts = [
    [-L.plinthW * 0.48, L.baseSlabH * 0.65, L.plinthW * 0.44],
    [-L.plinthW * 0.50, L.baseSlabH + 0.065 * S, L.plinthW * 0.40],
    [-L.plinthW * 0.46, L.plinthTopY + 0.012 * S, L.plinthW * 0.30],
    [-L.rShaftBase * 0.96, L.shaftBotY + 0.045 * S, L.rShaftBase * 0.42]
  ];
  const ivyStem = markNamedPart(makeMesh(
    'post_ivy_stem',
    makeTaperedTube(ivyStemPts, [0.010 * S, 0.008 * S, 0.007 * S, 0.005 * S], 10, 6, { capEnds: true }),
    matLeaf
  ));
  animGroup.add(ivyStem);

  const leafGeo = makeSmoothBlob(0.028 * S, { wSeg: 8, hSeg: 6, amp: 0.08, scaleX: 1.25, scaleY: 0.35, scaleZ: 0.95, seed: 11 });
  const leafSpots = [
    [-L.plinthW * 0.51, L.baseSlabH + 0.055 * S, L.plinthW * 0.43, 0.4, 0.6, -0.3],
    [-L.plinthW * 0.48, L.plinthTopY + 0.018 * S, L.plinthW * 0.32, -0.2, 1.1, 0.4],
    [-L.rShaftBase * 0.98, L.shaftBotY + 0.052 * S, L.rShaftBase * 0.44, 0.3, -0.5, 0.5]
  ];
  for (let i = 0; i < leafSpots.length; i++) {
    const ls = leafSpots[i];
    const leaf = makeMesh(`post_ivy_leaf_${i + 1}`, leafGeo, matLeaf);
    leaf.position.set(ls[0], ls[1], ls[2]);
    leaf.rotation.set(ls[3], ls[4], ls[5]);
    animGroup.add(leaf);
  }
  leafGeo.dispose();

  // 5. Classical Echinus, Corner Ionic Volute Scrolls & Abacus Capital
  const echinusPts = [
    [0, 0],
    [L.rShaftTop * 1.02, 0],
    [L.rShaftTop * 1.12, L.capEchinusH * 0.32],
    [L.rShaftTop * 1.38, L.capEchinusH * 0.72],
    [L.abacusW * 0.47, L.capEchinusH],
    [0, L.capEchinusH]
  ];
  const echinus = markNamedPart(makeMesh('post_capital_echinus', makeLatheProfile(echinusPts, 20), matMarble));
  echinus.position.set(0, L.shaftTopY - 0.008 * S, 0);
  animGroup.add(echinus);

  const voluteGeo = new THREE.TorusGeometry(0.036 * S, 0.016 * S, 8, 12);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const vol = makeMesh(`post_volute_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, voluteGeo, matMarble);
      vol.position.set(sx * (L.abacusW * 0.37), L.shaftTopY + L.capEchinusH * 0.62, sz * (L.abacusW * 0.37));
      vol.rotation.y = Math.atan2(sx, sz) + Math.PI * 0.5;
      animGroup.add(vol);
    }
  }
  voluteGeo.dispose();

  const abacus = markNamedPart(makeMesh(
    'post_capital_abacus',
    makeRoundedBox(L.abacusW, L.abacusH, L.abacusW, 0.016 * S, 2, 2.45, 1.05),
    matMarble
  ));
  abacus.position.set(0, L.shaftTopY + L.capEchinusH - 0.012 * S + L.abacusH * 0.5, 0);
  animGroup.add(abacus);

  const abacusTrim = makeMesh(
    'post_abacus_bronze_trim',
    bakeConvexEdgeHighlight(makeRoundedBox(L.abacusW - 0.028 * S, 0.022 * S, L.abacusW - 0.028 * S, 0.006 * S, 1, 2.8)),
    matBronze
  );
  abacusTrim.position.set(0, L.abacusTopY + 0.004 * S, 0);
  animGroup.add(abacusTrim);

  // 6. Structure-Varying Top Cap Assembly
  let topSocketY = L.abacusTopY + 0.015 * S;

  if (capStyle === 'finial_orb') {
    const neckPedPts = [
      [0, 0],
      [0.105 * S, 0],
      [0.095 * S, 0.024 * S],
      [0.068 * S, 0.055 * S],
      [0.088 * S, 0.082 * S],
      [0, 0.082 * S]
    ];
    const finialNeck = markNamedPart(makeMesh('post_finial_neck', makeLatheProfile(neckPedPts, 18), matBronze));
    finialNeck.position.set(0, L.abacusTopY + 0.008 * S, 0);
    animGroup.add(finialNeck);

    const rFinial = 0.118 * S;
    const finialOrb = markNamedPart(makeMesh(
      'post_finial_orb',
      makeSmoothBlob(rFinial, { wSeg: 16, hSeg: 12, amp: 0, scaleX: 1.0, scaleY: 1.08, scaleZ: 1.0 }),
      matMarble
    ));
    finialOrb.position.set(0, L.abacusTopY + 0.082 * S + rFinial * 0.92, 0);
    animGroup.add(finialOrb);

    const glowRing = makeMesh('post_finial_glow_ring', new THREE.TorusGeometry(rFinial * 0.86, 0.010 * S, 8, 18), matGlow, false);
    glowRing.rotation.x = Math.PI * 0.5;
    glowRing.position.set(0, L.abacusTopY + 0.090 * S + rFinial * 0.35, 0);
    animGroup.add(glowRing);

    const budPts = [
      [0, 0],
      [0.036 * S, 0],
      [0.024 * S, 0.028 * S],
      [0.006 * S, 0.056 * S],
      [0, 0.062 * S]
    ];
    const finialBud = makeMesh('post_finial_bud', makeLatheProfile(budPts, 14), matBronze);
    finialBud.position.set(0, L.abacusTopY + 0.082 * S + rFinial * 1.92, 0);
    animGroup.add(finialBud);

    topSocketY = L.abacusTopY + 0.144 * S + rFinial * 1.92;
  } else if (capStyle === 'brazier_bowl') {
    const bowlBaseY = L.abacusTopY + 0.070 * S;
    for (let i = 0; i < 3; i++) {
      const a = (i / 3) * Math.PI * 2 + Math.PI / 6;
      makeStrutBetween(
        `brazier_foot_${i + 1}`,
        [Math.cos(a) * 0.11 * S, L.abacusTopY + 0.004 * S, Math.sin(a) * 0.11 * S],
        [Math.cos(a) * 0.085 * S, bowlBaseY + 0.015 * S, Math.sin(a) * 0.085 * S],
        [0.018 * S, 0.014 * S],
        matDarkBronze,
        { parent: animGroup, embed: 0.012 * S }
      );
    }

    const bowlPts = [
      [0, 0],
      [0.095 * S, 0],
      [0.165 * S, 0.045 * S],
      [0.195 * S, 0.098 * S],
      [0.180 * S, 0.112 * S],
      [0.162 * S, 0.092 * S],
      [0.105 * S, 0.040 * S],
      [0, 0.032 * S]
    ];
    const brazierBowl = markNamedPart(makeMesh('post_brazier_bowl', makeLatheProfile(bowlPts, 20), matBronze));
    brazierBowl.position.set(0, bowlBaseY, 0);
    animGroup.add(brazierBowl);

    const coalBed = makeMesh(
      'post_brazier_coal_bed',
      makeSmoothBlob(0.115 * S, { wSeg: 10, hSeg: 8, amp: 0.10, scaleX: 1.0, scaleY: 0.36, scaleZ: 1.0, seed: 5 }),
      matDarkBronze
    );
    coalBed.position.set(0, bowlBaseY + 0.068 * S, 0);
    animGroup.add(coalBed);

    const emberGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.038 * S, 0)));
    const emberCoords = [
      [0, 0.108, 0, 1.15],
      [-0.048, 0.092, 0.035, 0.85],
      [0.050, 0.090, -0.028, 0.80],
      [0.012, 0.088, 0.052, 0.72]
    ];
    for (let i = 0; i < emberCoords.length; i++) {
      const ec = emberCoords[i];
      const ember = makeMesh(`post_brazier_ember_${i + 1}`, emberGeo, matGlow, false);
      ember.position.set(ec[0] * S, bowlBaseY + ec[1] * S, ec[2] * S);
      ember.scale.setScalar(ec[3]);
      ember.rotation.set(0.35 * i, 0.9 * i, 0.25 * i);
      animGroup.add(ember);
    }
    emberGeo.dispose();

    topSocketY = bowlBaseY + 0.145 * S;
  } else {
    const capTray = markNamedPart(makeMesh(
      'post_flat_cap_tray',
      makeRecessedPanel(0.32 * S, 0.038 * S, 0.32 * S, 0.032 * S, 0.014 * S, 0.008 * S, { upAxis: '+y' }),
      matMarble
    ));
    capTray.position.set(0, L.abacusTopY + 0.024 * S, 0);
    animGroup.add(capTray);

    const matTopCompass = makeCanvasDecal('mat_post_top_medallion', (ctx2d, w, h) => {
      drawCivilizationMotif(ctx2d, w, h, 'desert_sunburst', {
        bgColor: '#3A342C',
        primaryColor: '#E6B84C',
        accentColor: '#F5E6C8'
      });
    }, { width: 256, height: 256, roughness: 0.34, metalness: 0.28, clipCircle: true });

    mountSurfaceDecal('post_top_sunburst', capTray, matTopCompass, [0.21 * S, 0.21 * S], {
      face: '+y',
      shape: 'circle',
      insideRecess: true,
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    topSocketY = L.abacusTopY + 0.044 * S;
  }

  // 7. Sockets & Physics Collider
  addSocket('top_stack', animGroup, [0, topSocketY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('rope_ring_l', animGroup, [rRingHost + 0.028 * S, L.ringY - rRopeRing * 1.6, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['pipe_port', 'prop_small']
  });
  addSocket('rope_ring_r', animGroup, [-(rRingHost + 0.028 * S), L.ringY - rRopeRing * 1.6, 0], [0, -Math.PI * 0.5, 0], {
    accepts: ['pipe_port', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_fluted_marble_post',
    type: 'box',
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