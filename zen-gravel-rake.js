// Asset: zen_gravel_rake | Pack: feudal_japan | OpenPoly3D V1.0 Recipe
// Sculpted karesansui wooden gravel rake with bamboo cradle, raked sand tray, mossy boulder, and miniature stone lantern.

export const meta = {
  id: 'zen_gravel_rake',
  name: 'Zen Gravel Rake',
  pack: 'feudal_japan',
  archetype: 'nature_structure',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'garden_tool_prop', 'night_lantern_accent', 'customizable_colorway'],
  sceneTags: ['feudal_japan', 'zen', 'karesansui', 'rake', 'gravel', 'bamboo', 'garden', 'vinyl_chibi'],
  region: ['east_asia'],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    grip: 'Mid-shaft grip anchor on the zen rake handle for character tool attachment',
    prop_mount: 'Zen garden resting zone for small stones, tea bowls, or incense props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'hinoki_moss',
      options: ['hinoki_moss', 'kyoto_cedar', 'ebony_lacquer']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    rakeWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.54,
      min: 0.42,
      max: 0.68,
      step: 0.04
    },
    tineCount: {
      type: 'number',
      group: 'structure',
      default: 5,
      min: 3,
      max: 7,
      step: 1
    },
    hasZenTrayAndLantern: {
      type: 'boolean',
      group: 'structure',
      default: true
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
      label: 'Hinoki Zen Rake & Tray',
      values: { colorway: 'hinoki_moss', accentColor: '', rakeWidth: 0.54, tineCount: 5, hasZenTrayAndLantern: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Bamboo Rake',
      values: { colorway: 'kyoto_cedar', accentColor: '', rakeWidth: 0.42, tineCount: 3, hasZenTrayAndLantern: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Temple Karesansui Set',
      values: { colorway: 'ebony_lacquer', accentColor: '', rakeWidth: 0.68, tineCount: 7, hasZenTrayAndLantern: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Moonlit Lantern Garden',
      values: { colorway: 'ebony_lacquer', accentColor: '#FF9E2C', rakeWidth: 0.58, tineCount: 5, hasZenTrayAndLantern: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Cedar Rake on Stand',
      values: { colorway: 'kyoto_cedar', accentColor: '#C93B4B', rakeWidth: 0.62, tineCount: 7, hasZenTrayAndLantern: false, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'stone_zen_lantern',
    'bamboo_shishi_odoshi',
    'karesansui_moss_boulder',
    'japanese_tea_pavilion'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, rand,
    makeGroup, makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeSmoothBlob, makeFlaredRoof, makeFaceted,
    bakeConvexEdgeHighlight, wrapRibbonOnSurface,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    inferWorldTerrainRoleProfile, registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['hinoki_moss', 'kyoto_cedar', 'ebony_lacquer'], 'hinoki_moss');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const rakeWidth = clamp(options.rakeWidth, 0.42, 0.68, 0.54);
  const tineCount = clampInt(options.tineCount, 3, 7, 5);
  const hasZenTrayAndLantern = options.hasZenTrayAndLantern !== undefined ? Boolean(options.hasZenTrayAndLantern) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.3, 1.0);

  setAppliedOptions({
    colorway, accentColor, rakeWidth, tineCount, hasZenTrayAndLantern, nightMode, scale: scaleVal
  });

  const roleProfile = inferWorldTerrainRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    hinoki_moss:   { wood: '#C89B65', darkWood: '#6E4B2B', gravel: '#E7E2D6', stone: '#767E86', moss: '#4F8F46', cord: '#C93B4B', brass: '#D4A24C', glow: '#FF9E2C' },
    kyoto_cedar:   { wood: '#9C633B', darkWood: '#52321E', gravel: '#DFD8C8', stone: '#6C727A', moss: '#3F7D47', cord: '#2F6FD6', brass: '#C99846', glow: '#FFAE42' },
    ebony_lacquer: { wood: '#4A3A32', darkWood: '#2E2623', gravel: '#ECEAE4', stone: '#5B636E', moss: '#3B7A4B', cord: '#D64550', brass: '#E2B354', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.hinoki_moss;
  const accentHex = resolveHex(accentColor, pal.cord);
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const rakeW = rakeWidth * S;
  const headH = 0.082 * S;
  const headD = 0.062 * S;
  const tineH = 0.115 * S;
  const tineW = 0.036 * S;
  const tineD = 0.034 * S;
  const handleLen = 1.24 * S;
  const rShaftBase = 0.025 * S;
  const rShaftTop = 0.020 * S;
  const rakeTiltRad = 0.26;
  const trayW = Math.max(rakeW + 0.44 * S, 0.96 * S);
  const trayD = 0.78 * S;
  const trayH = 0.105 * S;
  const baseTopY = hasZenTrayAndLantern ? (trayH - 0.016 * S) : 0.0;
  const rakeOriginY = baseTopY + 0.5 * tineD * Math.sin(rakeTiltRad) - (hasZenTrayAndLantern ? 0.016 * S : 0.0);
  const rakeOriginZ = hasZenTrayAndLantern ? 0.09 * S : 0.14 * S;
  const supportLocalY = tineH + handleLen * 0.44;
  const supportWorldY = rakeOriginY + supportLocalY * Math.cos(rakeTiltRad);
  const supportWorldZ = rakeOriginZ - supportLocalY * Math.sin(rakeTiltRad);
  const cradleFootX = 0.16 * S;

  const L = strictLayout({
    S, rakeW, headH, headD, tineH, tineW, tineD, handleLen,
    rShaftBase, rShaftTop, rakeTiltRad, trayW, trayD, trayH,
    baseTopY, rakeOriginY, rakeOriginZ, supportLocalY, supportWorldY, supportWorldZ,
    cradleFootX, tineCount
  });

  const matWood = makeMat('mat_zen_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.03, weathering: roleProfile.weatheringPreset
  });
  const matDarkWood = makeMat('mat_zen_dark_wood', 'wood_natural', {
    color: pal.darkWood, roughness: 0.68, metalness: 0.04, weathering: roleProfile.weatheringPreset
  });
  const matGravel = makeMat('mat_zen_gravel', 'stone_mineral', {
    color: pal.gravel, roughness: 0.90, metalness: 0.01
  });
  const matStone = makeMat('mat_zen_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: roleProfile.weatheringPreset
  });
  const matMoss = makeMat('mat_zen_moss', 'primary_surface', {
    color: pal.moss, roughness: 0.84, metalness: 0.02
  });
  const matCord = makeMat('mat_zen_cord', 'cloth_accent', {
    color: accentHex, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matBrass = makeMat('mat_zen_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matGlow = makeMat('mat_zen_lantern_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.05,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.20,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.50,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.hinoki_moss;
    const cHex = rHex(applied.accentColor, p.cord);
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_zen_wood) matByName.mat_zen_wood.color.set(p.wood);
    if (matByName.mat_zen_dark_wood) matByName.mat_zen_dark_wood.color.set(p.darkWood);
    if (matByName.mat_zen_gravel) matByName.mat_zen_gravel.color.set(p.gravel);
    if (matByName.mat_zen_stone) matByName.mat_zen_stone.color.set(p.stone);
    if (matByName.mat_zen_moss) matByName.mat_zen_moss.color.set(p.moss);
    if (matByName.mat_zen_cord) matByName.mat_zen_cord.color.set(cHex);
    if (matByName.mat_zen_brass) matByName.mat_zen_brass.color.set(p.brass);
    if (matByName.mat_zen_lantern_glow) {
      matByName.mat_zen_lantern_glow.color.set(gHex);
      setDayEmissive(matByName.mat_zen_lantern_glow, gHex, 0.20);
      setNightEmissive(matByName.mat_zen_lantern_glow, gHex, 1.50);
    }
  });

  const rakeAssembly = markNamedPart(makeGroup('zen_rake_assembly'));
  rakeAssembly.position.set(0, L.rakeOriginY, L.rakeOriginZ);
  rakeAssembly.rotation.set(-L.rakeTiltRad, 0, 0);
  animGroup.add(rakeAssembly);

  const headHalfW = L.rakeW * 0.5;
  const headProfile = [
    [-headHalfW, 0],
    [headHalfW, 0],
    [headHalfW * 0.90, L.headH],
    [0.065 * S, L.headH * 1.24],
    [-0.065 * S, L.headH * 1.24],
    [-headHalfW * 0.90, L.headH]
  ];
  const headGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(headProfile, L.headD, 0.011 * S, {
    axis: 'z', cornerRadius: 0.014 * S, bevelSegments: 2
  }));
  const headMesh = markNamedPart(makeMesh('rake_head_bar', headGeo, matWood));
  headMesh.position.set(0, L.tineH, 0);
  rakeAssembly.add(headMesh);
  headGeo.dispose();

  const tineProfile = [
    [-L.tineW * 0.34, 0],
    [L.tineW * 0.34, 0],
    [L.tineW * 0.50, L.tineH + 0.022 * S],
    [-L.tineW * 0.50, L.tineH + 0.022 * S]
  ];
  const tineGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(tineProfile, L.tineD, 0.006 * S, {
    axis: 'z', cornerRadius: 0.007 * S, bevelSegments: 2
  }));
  const tineSpan = L.rakeW - 0.095 * S;
  const pegGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.016 * S, L.headD + 0.014 * S, 0.004 * S, 1, 2.5));
  for (let i = 0; i < L.tineCount; i++) {
    const u = L.tineCount > 1 ? (i / (L.tineCount - 1) - 0.5) : 0;
    const tx = u * tineSpan;
    const tine = makeMesh(`rake_tine_${i + 1}`, tineGeo, matWood);
    tine.position.set(tx, 0, 0);
    tine.rotation.z = (rand() - 0.5) * 0.025;
    rakeAssembly.add(tine);

    const peg = makeMesh(`rake_tenon_peg_${i + 1}`, pegGeo, matDarkWood);
    peg.position.set(tx, L.tineH + L.headH * 0.42, 0);
    rakeAssembly.add(peg);
  }
  tineGeo.dispose();
  pegGeo.dispose();

  const shaftPts = [
    [0, L.tineH + L.headH * 0.35],
    [L.rShaftBase * 1.12, L.tineH + L.headH * 0.35],
    [L.rShaftBase, L.tineH + L.headH * 1.15],
    [L.rShaftBase * 0.96, L.tineH + L.handleLen * 0.26],
    [L.rShaftBase * 1.07, L.tineH + L.handleLen * 0.28],
    [L.rShaftBase * 0.94, L.tineH + L.handleLen * 0.30],
    [L.rShaftBase * 0.90, L.tineH + L.handleLen * 0.56],
    [L.rShaftBase * 1.02, L.tineH + L.handleLen * 0.58],
    [L.rShaftBase * 0.88, L.tineH + L.handleLen * 0.60],
    [L.rShaftTop, L.tineH + L.handleLen * 0.96],
    [L.rShaftTop * 0.85, L.tineH + L.handleLen],
    [0, L.tineH + L.handleLen]
  ];
  const shaftGeo = makeLatheProfile(shaftPts, 14);
  const shaftMesh = markNamedPart(makeMesh('rake_handle_shaft', shaftGeo, matWood));
  rakeAssembly.add(shaftMesh);
  shaftGeo.dispose();

  const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, L.headH * 1.06, L.headD + 0.018 * S, 0.010 * S, 2, 2.5));
  const neckStrap = markNamedPart(makeMesh('rake_neck_brass_strap', strapGeo, matBrass));
  neckStrap.position.set(0, L.tineH + L.headH * 0.62, 0);
  rakeAssembly.add(neckStrap);
  strapGeo.dispose();

  const collarY0 = L.tineH + L.headH * 1.05;
  const collarGeo = makeLatheProfile([
    [0, collarY0],
    [L.rShaftBase * 1.38, collarY0],
    [L.rShaftBase * 1.34, collarY0 + 0.055 * S],
    [L.rShaftBase * 1.18, collarY0 + 0.072 * S],
    [0, collarY0 + 0.072 * S]
  ], 14);
  const neckCollar = makeMesh('rake_neck_ferrule', collarGeo, matBrass);
  rakeAssembly.add(neckCollar);
  collarGeo.dispose();

  const braceJoinY = L.tineH + 0.30 * S;
  const braceRingGeo = makeLatheProfile([
    [0, braceJoinY - 0.022 * S],
    [L.rShaftBase * 1.34, braceJoinY - 0.022 * S],
    [L.rShaftBase * 1.34, braceJoinY + 0.022 * S],
    [0, braceJoinY + 0.022 * S]
  ], 14);
  const braceRing = makeMesh('rake_brace_collar', braceRingGeo, matBrass);
  rakeAssembly.add(braceRing);
  braceRingGeo.dispose();

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    makeStrutBetween(
      `rake_brace_${tag}`,
      [sgn * (L.rakeW * 0.33), L.tineH + L.headH * 0.52, 0],
      [sgn * (L.rShaftBase * 0.45), braceJoinY, 0],
      [0.014 * S, 0.012 * S],
      matDarkWood,
      { parent: rakeAssembly, embed: 0.018 * S, radialSeg: 10 }
    );
  }

  const rRivet = 0.0085 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);
  for (const sz of [-1, 1]) {
    for (const sx of [-1, 1]) {
      const rv = makeMesh(`rake_neck_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      rv.position.set(sx * 0.024 * S, L.tineH + L.headH * 0.62, sz * (L.headD * 0.5 + 0.011 * S));
      rakeAssembly.add(rv);
    }
  }
  rivetGeo.dispose();

  const gripY0 = L.tineH + L.handleLen * 0.68;
  const gripY1 = L.tineH + L.handleLen * 0.90;
  const gripWrapGeo = wrapRibbonOnSurface(L.rShaftTop * 1.06, gripY0, gripY1, {
    turns: 7, samples: 84, thickness: 0.008 * S, width: 0.026 * S, embed: 0.002 * S, profile: 'strap'
  });
  const gripWrap = markNamedPart(makeMesh('rake_grip_wrap', gripWrapGeo, matCord));
  rakeAssembly.add(gripWrap);
  gripWrapGeo.dispose();

  const gripBandGeo = makeLatheProfile([
    [0, -0.014 * S],
    [L.rShaftTop * 1.32, -0.014 * S],
    [L.rShaftTop * 1.32, 0.014 * S],
    [0, 0.014 * S]
  ], 14);
  for (const [bTag, by] of [['bot', gripY0 - 0.008 * S], ['top', gripY1 + 0.008 * S]]) {
    const band = makeMesh(`rake_grip_band_${bTag}`, gripBandGeo, matBrass);
    band.position.set(0, by, 0);
    rakeAssembly.add(band);
  }
  gripBandGeo.dispose();

  const pommelY = L.tineH + L.handleLen;
  const pommelGeo = makeLatheProfile([
    [0, pommelY - 0.022 * S],
    [L.rShaftTop * 1.36, pommelY - 0.022 * S],
    [L.rShaftTop * 1.48, pommelY + 0.010 * S],
    [L.rShaftTop * 1.15, pommelY + 0.032 * S],
    [0, pommelY + 0.038 * S]
  ], 14);
  const pommelCap = markNamedPart(makeMesh('rake_pommel_cap', pommelGeo, matBrass));
  rakeAssembly.add(pommelCap);
  pommelGeo.dispose();

  const lanyardRingGeo = new THREE.TorusGeometry(0.022 * S, 0.0055 * S, 8, 14);
  const lanyardRing = makeMesh('rake_lanyard_ring', lanyardRingGeo, matBrass);
  lanyardRing.position.set(0, pommelY + 0.046 * S, 0);
  rakeAssembly.add(lanyardRing);
  lanyardRingGeo.dispose();

  const ringLocalY = pommelY + 0.046 * S;
  const ringWorldY = L.rakeOriginY + ringLocalY * Math.cos(L.rakeTiltRad);
  const ringWorldZ = L.rakeOriginZ - ringLocalY * Math.sin(L.rakeTiltRad);
  const charmCordGeo = makeTaperedTube(
    [
      [0.014 * S, ringWorldY - 0.004 * S, ringWorldZ],
      [0.036 * S, ringWorldY - 0.055 * S, ringWorldZ + 0.008 * S],
      [0.048 * S, ringWorldY - 0.115 * S, ringWorldZ + 0.012 * S]
    ],
    [0.0055 * S, 0.0050 * S, 0.0055 * S],
    10, 8, { profile: 'round' }
  );
  const charmCord = makeMesh('rake_charm_cord', charmCordGeo, matCord);
  animGroup.add(charmCord);
  charmCordGeo.dispose();

  const charmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.088 * S, 0.016 * S, 0.006 * S, 2, 2.4));
  const charmPlaque = markNamedPart(makeMesh('rake_temple_charm', charmGeo, matWood));
  charmPlaque.position.set(0.048 * S, ringWorldY - 0.155 * S, ringWorldZ + 0.012 * S);
  charmPlaque.rotation.set(0.04, 0.22, -0.06);
  animGroup.add(charmPlaque);
  charmGeo.dispose();

  const charmMotifMat = makeCanvasDecal('mat_zen_charm_motif', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'east_asian_wadang', {
      bgColor: pal.darkWood, primaryColor: '#E2B354', accentColor: accentHex
    });
  }, { width: 256, height: 256, roughness: 0.40, metalness: 0.16 });
  mountSurfaceDecal('rake_charm_crest', charmPlaque, charmMotifMat, [0.038 * S, 0.038 * S], {
    face: '+z', surfaceOffset: 0.003 * S, parent: animGroup
  });

  const cradleGroup = markNamedPart(makeGroup('bamboo_cradle_stand'));
  animGroup.add(cradleGroup);
  const footBaseY = hasZenTrayAndLantern ? (L.baseTopY - 0.014 * S) : 0.018 * S;
  const cradleBackZ = L.supportWorldZ - 0.06 * S;
  const cradleFrontZ = L.supportWorldZ + 0.04 * S;

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    makeStrutBetween(
      `cradle_post_back_${tag}`,
      [sgn * L.cradleFootX, footBaseY, cradleBackZ],
      [sgn * 0.052 * S, L.supportWorldY + 0.038 * S, L.supportWorldZ - 0.018 * S],
      [0.020 * S, 0.017 * S],
      matDarkWood,
      { parent: cradleGroup, embed: 0.016 * S, radialSeg: 10 }
    );
    makeStrutBetween(
      `cradle_post_front_${tag}`,
      [sgn * (L.cradleFootX * 0.92), footBaseY, cradleFrontZ],
      [sgn * 0.052 * S, L.supportWorldY - 0.028 * S, L.supportWorldZ - 0.018 * S],
      [0.018 * S, 0.015 * S],
      matDarkWood,
      { parent: cradleGroup, embed: 0.016 * S, radialSeg: 10 }
    );
  }
  makeStrutBetween(
    'cradle_rest_bar',
    [-0.115 * S, L.supportWorldY - 0.024 * S, L.supportWorldZ - 0.020 * S],
    [0.115 * S, L.supportWorldY - 0.024 * S, L.supportWorldZ - 0.020 * S],
    0.017 * S,
    matWood,
    { parent: cradleGroup, embed: 0.012 * S, radialSeg: 10 }
  );
  makeStrutBetween(
    'cradle_lower_tie',
    [-L.cradleFootX * 0.88, footBaseY + 0.14 * S, cradleBackZ + 0.02 * S],
    [L.cradleFootX * 0.88, footBaseY + 0.14 * S, cradleBackZ + 0.02 * S],
    0.015 * S,
    matDarkWood,
    { parent: cradleGroup, embed: 0.015 * S, radialSeg: 10 }
  );

  const lashGeo = makeRoundedBox(0.038 * S, 0.034 * S, 0.042 * S, 0.008 * S, 1, 2.5);
  for (const sgn of [-1, 1]) {
    const lash = makeMesh(`cradle_lash_${sgn > 0 ? 'l' : 'r'}`, lashGeo, matCord);
    lash.position.set(sgn * 0.054 * S, L.supportWorldY - 0.024 * S, L.supportWorldZ - 0.018 * S);
    cradleGroup.add(lash);
  }
  lashGeo.dispose();

  if (!hasZenTrayAndLantern) {
    const skidGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, 0.036 * S, 0.24 * S, 0.010 * S, 2, 2.5));
    for (const sgn of [-1, 1]) {
      const skid = makeMesh(`cradle_base_skid_${sgn > 0 ? 'l' : 'r'}`, skidGeo, matDarkWood);
      skid.position.set(sgn * L.cradleFootX * 0.96, 0.018 * S, (cradleBackZ + cradleFrontZ) * 0.5);
      cradleGroup.add(skid);
    }
    skidGeo.dispose();
  }

  if (hasZenTrayAndLantern) {
    const trayGeo = makeRecessedPanel(L.trayW, L.trayH, L.trayD, 0.062 * S, 0.034 * S, 0.016 * S, { upAxis: '+y' });
    const trayMesh = markNamedPart(makeMesh('zen_gravel_tray', trayGeo, matDarkWood));
    trayMesh.position.set(0, L.trayH * 0.5, 0);
    animGroup.add(trayMesh);
    trayGeo.dispose();

    const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, L.trayH + 0.008 * S, 0.072 * S, 0.010 * S, 1, 2.6));
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const corner = makeMesh(`tray_brass_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerGeo, matBrass);
        corner.position.set(sx * (L.trayW * 0.5 - 0.028 * S), L.trayH * 0.5, sz * (L.trayD * 0.5 - 0.028 * S));
        animGroup.add(corner);
      }
    }
    cornerGeo.dispose();

    const gravelGeo = makeRoundedBox(L.trayW - 0.118 * S, 0.042 * S, L.trayD - 0.118 * S, 0.010 * S, 1, 2.4);
    const gravelBed = markNamedPart(makeMesh('zen_gravel_bed', gravelGeo, matGravel));
    gravelBed.position.set(0, L.baseTopY - 0.020 * S, 0);
    animGroup.add(gravelBed);
    gravelGeo.dispose();

    const ridgeSpanX = (L.trayW - 0.20 * S) * 0.5;
    for (let r = 0; r < 5; r++) {
      const rz = -L.trayD * 0.30 + r * (L.trayD * 0.15);
      const pts = [];
      for (let k = 0; k <= 6; k++) {
        const u = k / 6;
        const rx = -ridgeSpanX + u * ridgeSpanX * 2;
        const waveZ = rz + Math.sin(u * Math.PI * 2 + r * 0.55) * 0.018 * S;
        pts.push([rx, L.baseTopY + 0.002 * S, waveZ]);
      }
      const ridgeGeo = makeTaperedTube(pts, 0.014 * S, 18, 6, { profile: 'd_trim', normalHint: [0, 1, 0], aspect: 0.72 });
      const ridge = makeMesh(`gravel_wave_ridge_${r + 1}`, ridgeGeo, matGravel);
      animGroup.add(ridge);
      ridgeGeo.dispose();
    }

    const boulderX = L.trayW * 0.31;
    const boulderZ = L.trayD * 0.18;
    const rockGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.115 * S, {
      wSeg: 10, hSeg: 8, amp: 0.16, freq: 2.6, scaleX: 1.18, scaleY: 0.86, scaleZ: 0.98, seed: 11
    })), 0.10);
    const zenBoulder = markNamedPart(makeMesh('zen_hero_boulder', rockGeo, matStone));
    zenBoulder.position.set(boulderX, L.baseTopY + 0.058 * S, boulderZ);
    zenBoulder.rotation.set(0.08, 0.65, -0.05);
    animGroup.add(zenBoulder);
    rockGeo.dispose();

    const subRockGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.062 * S, {
      wSeg: 8, hSeg: 6, amp: 0.14, freq: 2.8, scaleX: 1.15, scaleY: 0.72, scaleZ: 1.05, seed: 23
    })), 0.10);
    const subBoulder = makeMesh('zen_companion_stone', subRockGeo, matStone);
    subBoulder.position.set(boulderX - 0.11 * S, L.baseTopY + 0.028 * S, boulderZ + 0.075 * S);
    animGroup.add(subBoulder);
    subRockGeo.dispose();

    const mossGeo = makeSmoothBlob(0.088 * S, {
      wSeg: 10, hSeg: 6, amp: 0.10, freq: 3.2, scaleX: 1.25, scaleY: 0.32, scaleZ: 1.12, seed: 5
    });
    const mossPad = makeMesh('zen_boulder_moss', mossGeo, matMoss);
    mossPad.position.set(boulderX - 0.02 * S, L.baseTopY + 0.010 * S, boulderZ + 0.02 * S);
    animGroup.add(mossPad);
    mossGeo.dispose();

    const lanX = -L.trayW * 0.31;
    const lanZ = -L.trayD * 0.17;
    const lanBaseY = L.baseTopY - 0.008 * S;
    const lanPedGeo = makeLatheProfile([
      [0, 0],
      [0.088 * S, 0],
      [0.084 * S, 0.032 * S],
      [0.048 * S, 0.052 * S],
      [0.042 * S, 0.145 * S],
      [0.078 * S, 0.165 * S],
      [0.082 * S, 0.192 * S],
      [0, 0.192 * S]
    ], 10);
    const lanPedestal = markNamedPart(makeMesh('zen_lantern_pedestal', lanPedGeo, matStone));
    lanPedestal.position.set(lanX, lanBaseY, lanZ);
    animGroup.add(lanPedestal);
    lanPedGeo.dispose();

    const fireY = lanBaseY + 0.192 * S;
    const fireH = 0.095 * S;
    const coreGeo = makeRoundedBox(0.068 * S, fireH * 0.86, 0.068 * S, 0.012 * S, 1, 2.4);
    const lanCore = markNamedPart(makeMesh('zen_lantern_core', coreGeo, matGlow, false));
    lanCore.position.set(lanX, fireY + fireH * 0.48, lanZ);
    animGroup.add(lanCore);
    coreGeo.dispose();

    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        makeStrutBetween(
          `zen_lantern_pillar_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`,
          [lanX + sx * 0.052 * S, fireY, lanZ + sz * 0.052 * S],
          [lanX + sx * 0.052 * S, fireY + fireH, lanZ + sz * 0.052 * S],
          0.011 * S,
          matStone,
          { parent: animGroup, embed: 0.010 * S, radialSeg: 8 }
        );
      }
    }

    const roofY = fireY + fireH - 0.008 * S;
    const lanRoofGeo = makeFlaredRoof(0.21 * S, 0.075 * S, 0.21 * S, 0.024 * S, 0.018 * S, { ridgeAxis: 'x' });
    const lanRoof = markNamedPart(makeMesh('zen_lantern_roof', lanRoofGeo, matStone));
    lanRoof.position.set(lanX, roofY, lanZ);
    animGroup.add(lanRoof);
    lanRoofGeo.dispose();

    const finialGeo = makeLatheProfile([
      [0, 0],
      [0.030 * S, 0],
      [0.024 * S, 0.018 * S],
      [0.014 * S, 0.036 * S],
      [0, 0.048 * S]
    ], 10);
    const lanFinial = makeMesh('zen_lantern_finial', finialGeo, matStone);
    lanFinial.position.set(lanX, roofY + 0.072 * S, lanZ);
    animGroup.add(lanFinial);
    finialGeo.dispose();

    const plaqueMat = makeCanvasDecal('mat_zen_tray_plaque', (ctx2d, w, h) => {
      drawCivilizationMotif(ctx2d, w, h, 'east_asian_wadang', {
        bgColor: pal.darkWood, primaryColor: '#E2B354', accentColor: accentHex
      });
    }, { width: 512, height: 256, roughness: 0.38, metalness: 0.18 });
    mountSurfaceDecal('zen_tray_front_motif', trayMesh, plaqueMat, [0.16 * S, 0.068 * S], {
      face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });
  }

  addSocket('grip', rakeAssembly, [0, L.tineH + L.handleLen * 0.78, 0], [0, 0, 0], {
    provides: 'tool'
  });
  addSocket('prop_mount', animGroup, [L.trayW * 0.24, hasZenTrayAndLantern ? L.baseTopY : 0, L.trayD * 0.24], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_zen_gravel_rake',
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