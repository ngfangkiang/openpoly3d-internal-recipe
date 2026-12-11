// Asset: wizard_lantern_post | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop (luminaire_signage) | Rig: static_diorama
// Sculpted gnarled wizard timber post, octagonal stone plinth, crescent finial, and swinging arcane lantern.

export const meta = {
  id: 'wizard_lantern_post',
  name: 'Wizard Lantern Post',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.55,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'light_source', 'arcane_beacon', 'customizable_colorway'],
  sceneTags: ['wizard', 'lantern', 'lamp', 'post', 'fantasy', 'arcane', 'lighting', 'street'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Stone plinth front ledge for placing candles, potions, or small offerings',
    familiar_perch: 'Upper perch branch or capital rest for an owl familiar or small prop',
    vfx_emitter: 'Primary lantern arcane crystal core for magic spark or glow VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'astral_cobalt',
      options: ['astral_cobalt', 'elderwood_amber', 'obsidian_amethyst']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    postHeight: {
      type: 'number',
      group: 'proportion',
      default: 3.10,
      min: 2.50,
      max: 3.90,
      step: 0.10
    },
    lanternCount: {
      type: 'integer',
      group: 'structure',
      default: 1,
      min: 1,
      max: 2,
      step: 1
    },
    hasRunePlinthAndSign: {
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
      min: 0.8,
      max: 1.3,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Astral Cobalt Post',
      values: { colorway: 'astral_cobalt', accentColor: '', postHeight: 3.10, lanternCount: 1, hasRunePlinthAndSign: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Elderwood Lamp',
      values: { colorway: 'elderwood_amber', accentColor: '', postHeight: 2.50, lanternCount: 1, hasRunePlinthAndSign: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Twin-Lantern Spire',
      values: { colorway: 'obsidian_amethyst', accentColor: '', postHeight: 3.90, lanternCount: 2, hasRunePlinthAndSign: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Moonlit Arcane Beacon',
      values: { colorway: 'astral_cobalt', accentColor: '#00E5FF', postHeight: 3.20, lanternCount: 1, hasRunePlinthAndSign: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Twin Courtyard Lantern',
      values: { colorway: 'elderwood_amber', accentColor: '#FF9E2C', postHeight: 3.40, lanternCount: 2, hasRunePlinthAndSign: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'arcane_spellbook_lectern',
    'alchemist_potion_rack',
    'enchanted_waypoint_sign',
    'wizard_tower_brazier'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeSubdividedSheet, makeSmoothBlob, makeFaceted,
    bakeConvexEdgeHighlight, wrapRibbonOnSurface,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['astral_cobalt', 'elderwood_amber', 'obsidian_amethyst'], 'astral_cobalt');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const postHeight = clamp(options.postHeight, 2.50, 3.90, 3.10);
  const lanternCount = clampInt(options.lanternCount, 1, 2, 1);
  const hasRunePlinthAndSign = options.hasRunePlinthAndSign !== undefined ? Boolean(options.hasRunePlinthAndSign) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.8, 1.3, 1.0);

  setAppliedOptions({
    colorway, accentColor, postHeight, lanternCount, hasRunePlinthAndSign, nightMode, scale: scaleVal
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
    astral_cobalt:     { stone: '#6E7786', wood: '#5B463B', iron: '#353C48', brass: '#D6A64F', cloth: '#2F5FA8', glass: '#9CE3FF', core: '#00E5FF', rune: '#38BDF8' },
    elderwood_amber:   { stone: '#7C786E', wood: '#7E5434', iron: '#3E3A36', brass: '#E0AE52', cloth: '#9E3843', glass: '#FFE8B6', core: '#FF9E2C', rune: '#FFB84D' },
    obsidian_amethyst: { stone: '#4B4A58', wood: '#47394A', iron: '#2A2D36', brass: '#C99A5B', cloth: '#64328A', glass: '#D8B4FE', core: '#D946EF', rune: '#FF3B6B' }
  };
  const pal = PALETTES[colorway] || PALETTES.astral_cobalt;
  const coreHex = resolveHex(accentColor, pal.core);
  const runeHex = resolveHex(accentColor, pal.rune);

  const S = scaleVal;
  const postH = postHeight * S;
  const plinthStep1H = 0.14 * S;
  const plinthStep2H = 0.34 * S;
  const plinthCapH = 0.08 * S;
  const plinthH = plinthStep1H + plinthStep2H + plinthCapH;
  const rPlinthBot = 0.36 * S;
  const rPlinthMid = 0.27 * S;
  const rPlinthCap = 0.29 * S;
  const rPostBase = 0.115 * S;
  const rPostMid = 0.082 * S;
  const rPostTop = 0.068 * S;
  const armMountY = postH - 0.34 * S;
  const armReach = 0.62 * S;
  const armRise = 0.22 * S;
  const hookY = armMountY + armRise - 0.04 * S;
  const chainLen = 0.22 * S;
  const lanternRoofH = 0.24 * S;
  const lanternBodyH = 0.28 * S;
  const lanternBaseH = 0.09 * S;
  const rLanternTop = 0.175 * S;
  const rLanternBot = 0.125 * S;
  const lanternCoreLocalY = -(chainLen + lanternRoofH + lanternBodyH * 0.50);
  const signMountY = postH * 0.60;
  const perchMountY = postH * 0.74;
  const rRivet = 0.013 * S;
  const smoothness = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    S, postH, plinthStep1H, plinthStep2H, plinthCapH, plinthH,
    rPlinthBot, rPlinthMid, rPlinthCap,
    rPostBase, rPostMid, rPostTop,
    armMountY, armReach, armRise, hookY, chainLen,
    lanternRoofH, lanternBodyH, lanternBaseH, rLanternTop, rLanternBot, lanternCoreLocalY,
    signMountY, perchMountY, rRivet, smoothness,
    lanternCount, hasRunePlinthAndSign
  });

  const matStone = makeMat('mat_stone_plinth', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matWood = makeMat('mat_post_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.03,
    microTexture: true, microKind: 'bark', weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matIron = makeMat('mat_wrought_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86,
    microTexture: true, microKind: 'metal'
  });
  const matBrass = makeMat('mat_brass_trim', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matCloth = makeMat('mat_cloth_banner', 'cloth_accent', {
    color: pal.cloth, roughness: 0.82, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold', side: THREE.DoubleSide
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.10, metalness: 0.14,
    transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide,
    renderOrder: 4
  });
  const matCore = makeMat('mat_arcane_core', 'emissive_core', {
    color: coreHex, roughness: 0.12, metalness: 0.12,
    emissive: coreHex, emissiveIntensity: nightMode ? 1.65 : 0.28,
    dayEmissive: coreHex, dayEmissiveIntensity: 0.28,
    nightEmissive: coreHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });
  const matRune = makeMat('mat_rune_accent', 'emissive_core', {
    color: runeHex, roughness: 0.16, metalness: 0.10,
    emissive: runeHex, emissiveIntensity: nightMode ? 1.35 : 0.18,
    dayEmissive: runeHex, dayEmissiveIntensity: 0.18,
    nightEmissive: runeHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.astral_cobalt;
    const cHex = rHex(applied.accentColor, p.core);
    const rnHex = rHex(applied.accentColor, p.rune);
    if (matByName.mat_stone_plinth) matByName.mat_stone_plinth.color.set(p.stone);
    if (matByName.mat_post_wood) matByName.mat_post_wood.color.set(p.wood);
    if (matByName.mat_wrought_iron) matByName.mat_wrought_iron.color.set(p.iron);
    if (matByName.mat_brass_trim) matByName.mat_brass_trim.color.set(p.brass);
    if (matByName.mat_cloth_banner) matByName.mat_cloth_banner.color.set(p.cloth);
    if (matByName.mat_lantern_glass) matByName.mat_lantern_glass.color.set(p.glass);
    if (matByName.mat_arcane_core) {
      matByName.mat_arcane_core.color.set(cHex);
      setDayEmissive(matByName.mat_arcane_core, cHex, 0.28);
      setNightEmissive(matByName.mat_arcane_core, cHex, 1.65);
    }
    if (matByName.mat_rune_accent) {
      matByName.mat_rune_accent.color.set(rnHex);
      setDayEmissive(matByName.mat_rune_accent, rnHex, 0.18);
      setNightEmissive(matByName.mat_rune_accent, rnHex, 1.35);
    }
  });

  // 1. Octagonal Stepped Stone Plinth (Watertight Lathe + Faceted Edge Highlights)
  const plinthGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, 0],
    [L.rPlinthBot, 0],
    [L.rPlinthBot, L.plinthStep1H * 0.78],
    [L.rPlinthBot * 0.90, L.plinthStep1H],
    [L.rPlinthMid, L.plinthStep1H + 0.015 * S],
    [L.rPlinthMid * 0.88, L.plinthStep1H + L.plinthStep2H],
    [L.rPlinthCap, L.plinthStep1H + L.plinthStep2H + 0.02 * S],
    [L.rPlinthCap, L.plinthH - 0.015 * S],
    [L.rPlinthCap * 0.82, L.plinthH],
    [0, L.plinthH]
  ], 8)));
  const plinthMesh = markNamedPart(makeMesh('plinth_stone_base', plinthGeo, matStone));
  plinthMesh.rotation.y = Math.PI / 8;
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  // Front Recessed Rune Tablet on Plinth
  const tabletW = 0.20 * S;
  const tabletH = 0.22 * S;
  const tabletD = 0.045 * S;
  const tabletGeo = bakeConvexEdgeHighlight(makeRecessedPanel(tabletW, tabletH, tabletD, 0.024 * S, 0.016 * S, 0.008 * S, { upAxis: '+z' }));
  const tabletMesh = markNamedPart(makeMesh('plinth_rune_tablet', tabletGeo, matStone));
  tabletMesh.position.set(0, L.plinthStep1H + L.plinthStep2H * 0.50, L.rPlinthMid * 0.89);
  animGroup.add(tabletMesh);
  tabletGeo.dispose();

  const matPlinthDecal = makeCanvasDecal('mat_plinth_rune_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252B36';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D6A64F';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.strokeStyle = coreHex;
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.48, w * 0.24, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.20);
    ctx2d.lineTo(w * 0.66, h * 0.62);
    ctx2d.lineTo(w * 0.34, h * 0.62);
    ctx2d.closePath();
    ctx2d.stroke();
    ctx2d.fillStyle = '#F8E3B4';
    ctx2d.font = 'bold 26px serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('LUX ARCANA', w * 0.5, h * 0.86, w - 40);
  }, {
    width: 256, height: 256, roughness: 0.42, metalness: 0.18,
    emissive: coreHex, emissiveIntensity: nightMode ? 0.55 : 0.08,
    dayEmissive: coreHex, dayEmissiveIntensity: 0.08,
    nightEmissive: coreHex, nightEmissiveIntensity: 0.55,
    nightUseAccent: true
  });
  mountSurfaceDecal('plinth_front_rune_decal', tabletMesh, matPlinthDecal, [tabletW * 0.72, tabletH * 0.72], {
    face: '+z',
    insideRecess: true,
    recessDepth: 0.014 * S,
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  // Plinth Iron Anchor Clamps & Rivets
  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, 0.14 * S, 0.055 * S, 0.010 * S, 1, L.smoothness));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) / 2 + Math.PI / 4;
    const cx = Math.cos(ang) * (L.rPostBase + 0.025 * S);
    const cz = Math.sin(ang) * (L.rPostBase + 0.025 * S);
    const clampMesh = makeMesh(`plinth_anchor_clamp_${i + 1}`, clampGeo, matIron);
    clampMesh.position.set(cx, L.plinthH + 0.04 * S, cz);
    clampMesh.rotation.y = -ang;
    animGroup.add(clampMesh);

    const rMesh = makeMesh(`plinth_clamp_rivet_${i + 1}`, rivetGeo, matBrass);
    rMesh.position.set(Math.cos(ang) * (L.rPostBase + 0.054 * S), L.plinthH + 0.065 * S, Math.sin(ang) * (L.rPostBase + 0.054 * S));
    animGroup.add(rMesh);
  }
  clampGeo.dispose();

  // 2. Gnarled Wizard Timber Shaft (Organic S-Curve Tapered Tube)
  const shaftPts = [
    [0, L.plinthH - 0.05 * S, 0],
    [0.012 * S, L.plinthH + (L.postH - L.plinthH) * 0.25, -0.010 * S],
    [-0.016 * S, L.plinthH + (L.postH - L.plinthH) * 0.52, 0.012 * S],
    [0.010 * S, L.plinthH + (L.postH - L.plinthH) * 0.78, -0.008 * S],
    [0, L.postH, 0]
  ];
  const shaftRadii = [L.rPostBase * 1.16, L.rPostBase * 0.92, L.rPostMid, L.rPostMid * 0.88, L.rPostTop];
  const shaftGeo = makeTaperedTube(shaftPts, shaftRadii, lodSeg(18, 12), lodSeg(10, 8), {
    profile: 'round', capEnds: true
  });
  const shaftMesh = markNamedPart(makeMesh('wizard_post_shaft', shaftGeo, matWood));
  animGroup.add(shaftMesh);
  shaftGeo.dispose();

  // Helper expression for approximate shaft centerline at Y
  const shaftCollarStations = [
    { name: 'collar_lower', y: L.plinthH + 0.14 * S, r: L.rPostBase * 1.15, h: 0.085 * S, mat: matIron },
    { name: 'collar_mid',   y: L.postH * 0.52,       r: L.rPostMid * 1.24,  h: 0.075 * S, mat: matBrass },
    { name: 'collar_upper', y: L.armMountY,          r: L.rPostMid * 1.26,  h: 0.110 * S, mat: matIron }
  ];
  for (const st of shaftCollarStations) {
    const t = Math.max(0, Math.min(1, (st.y - L.plinthH) / Math.max(0.01, L.postH - L.plinthH)));
    const sx = Math.sin(t * Math.PI * 2) * 0.012 * S;
    const sz = -Math.sin(t * Math.PI * 2) * 0.010 * S;
    const cGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -st.h * 0.5],
      [st.r * 0.92, -st.h * 0.5],
      [st.r * 1.06, -st.h * 0.25],
      [st.r * 1.06, st.h * 0.25],
      [st.r * 0.92, st.h * 0.5],
      [0, st.h * 0.5]
    ], lodSeg(12, 8)));
    const cMesh = markNamedPart(makeMesh(st.name, cGeo, st.mat));
    cMesh.position.set(sx, st.y, sz);
    animGroup.add(cMesh);
    cGeo.dispose();

    for (let rIdx = 0; rIdx < 4; rIdx++) {
      const a = (rIdx * Math.PI) / 2;
      const rv = makeMesh(`${st.name}_rivet_${rIdx + 1}`, rivetGeo, matBrass);
      rv.position.set(sx + Math.cos(a) * (st.r * 1.06), st.y, sz + Math.sin(a) * (st.r * 1.06));
      animGroup.add(rv);
    }
  }

  // Spiral Brass Arcane Ribbon Wrapping Mid-Shaft
  const spiralRibbonGeo = wrapRibbonOnSurface(
    (y) => {
      const u = (y - L.plinthH) / Math.max(0.01, L.postH - L.plinthH);
      return L.rPostBase * (1 - u) + L.rPostTop * u + 0.014 * S;
    },
    L.plinthH + 0.26 * S,
    L.postH * 0.50,
    { turns: 2.25, samples: lodSeg(34, 22), thickness: 0.014 * S, width: 0.026 * S, embed: 0.004 * S, profile: 'strap' }
  );
  const spiralRibbon = markNamedPart(makeMesh('shaft_arcane_spiral', spiralRibbonGeo, matBrass));
  animGroup.add(spiralRibbon);
  spiralRibbonGeo.dispose();

  // 3. Wizard Crescent & Star Spire Finial at Post Crown
  const capGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rPostTop * 1.25, 0],
    [L.rPostTop * 1.55, 0.045 * S],
    [L.rPostTop * 1.20, 0.095 * S],
    [L.rPostTop * 0.72, 0.145 * S],
    [0, 0.165 * S]
  ], lodSeg(12, 8)));
  const capMesh = markNamedPart(makeMesh('post_crown_capital', capGeo, matBrass));
  capMesh.position.set(0, L.postH - 0.02 * S, 0);
  animGroup.add(capMesh);
  capGeo.dispose();

  const crescentPts = [];
  const cSteps = 14;
  const rOuterCres = 0.145 * S;
  const rInnerCres = 0.115 * S;
  for (let i = 0; i <= cSteps; i++) {
    const a = -Math.PI * 0.68 + (i / cSteps) * Math.PI * 1.36;
    crescentPts.push([Math.sin(a) * rOuterCres, -Math.cos(a) * rOuterCres]);
  }
  for (let i = cSteps; i >= 0; i--) {
    const a = -Math.PI * 0.62 + (i / cSteps) * Math.PI * 1.24;
    crescentPts.push([Math.sin(a) * rInnerCres, -Math.cos(a) * rInnerCres + 0.036 * S]);
  }
  const crescentGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(crescentPts, 0.028 * S, 0.006 * S, {
    axis: 'z', bevelSegments: 1
  }));
  const crescentMesh = markNamedPart(makeMesh('finial_crescent_moon', crescentGeo, matBrass));
  crescentMesh.position.set(0, L.postH + 0.255 * S, 0);
  animGroup.add(crescentMesh);
  crescentGeo.dispose();

  const finialStem = makeStrutBetween('finial_crescent_stem', [0, L.postH + 0.12 * S, 0], [0, L.postH + 0.145 * S, 0], 0.018 * S, matBrass, {
    embed: 0.018 * S, radialSeg: 8, parent: animGroup
  });
  markNamedPart(finialStem);

  const starGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.052 * S, 0)));
  const starGem = markNamedPart(makeMesh('finial_star_crystal', starGemGeo, matRune, false));
  starGem.position.set(0, L.postH + 0.275 * S, 0);
  starGem.userData.allowFloat = true;
  animGroup.add(starGem);
  starGemGeo.dispose();

  // 4. Cantilevered Forged Iron Scroll Arm(s) + Swinging Wizard Lantern(s)
  let primaryLanternPivot = null;
  let primaryCorePivot = null;
  const armDirs = L.lanternCount === 2 ? [1, -1] : [1];

  for (let aIdx = 0; aIdx < armDirs.length; aIdx++) {
    const dz = armDirs[aIdx];
    const tag = aIdx === 0 ? 'primary' : 'secondary';

    // Main arched swan-neck iron arm
    const armPts = [
      [0, L.armMountY, 0],
      [0, L.armMountY + L.armRise * 0.55, dz * L.armReach * 0.28],
      [0, L.armMountY + L.armRise * 1.05, dz * L.armReach * 0.65],
      [0, L.armMountY + L.armRise * 1.00, dz * L.armReach * 0.94],
      [0, L.hookY + 0.012 * S, dz * L.armReach]
    ];
    const armGeo = makeTaperedTube(armPts, [0.028 * S, 0.025 * S, 0.022 * S, 0.019 * S, 0.016 * S], lodSeg(16, 10), 6, {
      profile: 'rect', capEnds: true
    });
    const armMesh = markNamedPart(makeMesh(`lantern_arm_${tag}`, armGeo, matIron));
    animGroup.add(armMesh);
    armGeo.dispose();

    // Decorative S-scroll brace beneath arm
    const bracePts = [
      [0, L.armMountY - 0.28 * S, dz * 0.02 * S],
      [0, L.armMountY - 0.12 * S, dz * L.armReach * 0.22],
      [0, L.armMountY + 0.08 * S, dz * L.armReach * 0.42],
      [0, L.armMountY + L.armRise * 0.92, dz * L.armReach * 0.58]
    ];
    const braceGeo = makeTaperedTube(bracePts, [0.017 * S, 0.015 * S, 0.014 * S, 0.015 * S], lodSeg(14, 10), 6, {
      profile: 'round', capEnds: true
    });
    animGroup.add(makeMesh(`lantern_brace_${tag}`, braceGeo, matIron));
    braceGeo.dispose();

    // Decorative brass scroll curl ring tucked inside brace
    const curlRing = makeMesh(`lantern_scroll_curl_${tag}`, new THREE.TorusGeometry(0.058 * S, 0.012 * S, 8, 14), matBrass);
    curlRing.rotation.y = Math.PI / 2;
    curlRing.position.set(0, L.armMountY + 0.04 * S, dz * L.armReach * 0.24);
    animGroup.add(curlRing);

    // Arm tip brass hook ring
    const hookRing = makeMesh(`lantern_hook_ring_${tag}`, new THREE.TorusGeometry(0.028 * S, 0.008 * S, 8, 12), matBrass);
    hookRing.rotation.y = Math.PI / 2;
    hookRing.position.set(0, L.hookY, dz * L.armReach);
    animGroup.add(hookRing);

    // Articulated Swinging Lantern Pivot (Zeroed Rest Pose)
    const lPivotName = aIdx === 0 ? 'lantern_pivot' : 'lantern_rear_pivot';
    const lPivot = markNamedPart(mountPivotAtLocal(lPivotName, animGroup, [0, L.hookY, dz * L.armReach], {
      role: 'hanging_lantern',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x', 'z'],
      limitsDeg: { x: [-22, 22], z: [-22, 22] },
      idleMotion: { swayAmpDeg: 3.2, swayHz: 0.45 }
    }));
    if (aIdx === 0) primaryLanternPivot = lPivot;

    // Chain Bridge (Core Rod + 3 Interlocking Links -> Zero Floating)
    makeStrutBetween(`lantern_chain_core_${tag}`, [0, 0, 0], [0, -L.chainLen, 0], 0.008 * S, matIron, {
      embed: 0.012 * S, radialSeg: 6, parent: lPivot
    });
    for (let cIdx = 0; cIdx < 3; cIdx++) {
      const link = makeMesh(`lantern_chain_link_${tag}_${cIdx + 1}`, new THREE.TorusGeometry(0.022 * S, 0.007 * S, 6, 10), matIron);
      link.position.set(0, -0.04 * S - cIdx * 0.062 * S, 0);
      link.rotation.y = (cIdx % 2) * (Math.PI / 2);
      lPivot.add(link);
    }

    // Wizard-Hat Flared Hexagonal Lantern Roof
    const roofTopY = -L.chainLen;
    const roofBotY = roofTopY - L.lanternRoofH;
    const roofGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
      [0, roofTopY + 0.02 * S],
      [0.024 * S, roofTopY],
      [0.048 * S, roofTopY - L.lanternRoofH * 0.35],
      [L.rLanternTop * 0.72, roofTopY - L.lanternRoofH * 0.72],
      [L.rLanternTop * 1.24, roofBotY + 0.012 * S],
      [L.rLanternTop * 1.18, roofBotY],
      [0, roofBotY]
    ], 6)));
    const roofMesh = markNamedPart(makeMesh(`lantern_roof_${tag}`, roofGeo, matIron));
    lPivot.add(roofMesh);
    roofGeo.dispose();

    // Brass Eave Rim Ring
    const eaveRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, roofBotY - 0.022 * S],
      [L.rLanternTop * 1.08, roofBotY - 0.022 * S],
      [L.rLanternTop * 1.14, roofBotY - 0.010 * S],
      [L.rLanternTop * 1.08, roofBotY + 0.004 * S],
      [0, roofBotY + 0.004 * S]
    ], 6));
    const eaveRing = makeMesh(`lantern_eave_ring_${tag}`, eaveRingGeo, matBrass);
    lPivot.add(eaveRing);
    eaveRingGeo.dispose();

    // Lantern Bottom Tray & Acorn Finial
    const bodyBotY = roofBotY - L.lanternBodyH;
    const trayGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, bodyBotY - L.lanternBaseH - 0.055 * S],
      [0.024 * S, bodyBotY - L.lanternBaseH - 0.025 * S],
      [L.rLanternBot * 0.78, bodyBotY - L.lanternBaseH],
      [L.rLanternBot * 1.18, bodyBotY - 0.024 * S],
      [L.rLanternBot * 1.14, bodyBotY + 0.010 * S],
      [0, bodyBotY + 0.010 * S]
    ], 6));
    const trayMesh = markNamedPart(makeMesh(`lantern_bottom_tray_${tag}`, trayGeo, matBrass));
    lPivot.add(trayMesh);
    trayGeo.dispose();

    // 6 Forged Iron Corner Cage Mullions
    for (let mIdx = 0; mIdx < 6; mIdx++) {
      const a = (mIdx * Math.PI) / 3;
      const pTop = [Math.cos(a) * (L.rLanternTop * 0.98), roofBotY - 0.01 * S, Math.sin(a) * (L.rLanternTop * 0.98)];
      const pBot = [Math.cos(a) * (L.rLanternBot * 0.98), bodyBotY + 0.004 * S, Math.sin(a) * (L.rLanternBot * 0.98)];
      makeStrutBetween(`lantern_mullion_${tag}_${mIdx + 1}`, pTop, pBot, 0.010 * S, matIron, {
        embed: 0.016 * S, radialSeg: 6, parent: lPivot
      });
    }

    // Recessed Hexagonal Crystal Glass Chamber (Closed FrontSide, depthWrite: false)
    const glassGeo = makeLatheProfile([
      [0, bodyBotY + 0.008 * S],
      [L.rLanternBot * 0.86, bodyBotY + 0.008 * S],
      [L.rLanternTop * 0.86, roofBotY - 0.018 * S],
      [0, roofBotY - 0.018 * S]
    ], 6);
    const glassMesh = markNamedPart(makeMesh(`lantern_glass_${tag}`, glassGeo, matGlass, false));
    lPivot.add(glassMesh);
    glassGeo.dispose();

    // Inner Brass Crystal Pedestal Cup
    const cupGeo = makeLatheProfile([
      [0, bodyBotY],
      [0.036 * S, bodyBotY],
      [0.022 * S, bodyBotY + 0.035 * S],
      [0.044 * S, bodyBotY + 0.068 * S],
      [0, bodyBotY + 0.068 * S]
    ], 8);
    lPivot.add(makeMesh(`lantern_core_cup_${tag}`, cupGeo, matBrass));
    cupGeo.dispose();

    // Standard Energy Core Node (core_pivot on primary lantern)
    const cPivotName = aIdx === 0 ? 'core_pivot' : 'core_rear_pivot';
    const cPivot = markNamedPart(mountPivotAtLocal(cPivotName, lPivot, [0, L.lanternCoreLocalY, 0], {
      role: 'energy_core',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [-360, 360] },
      idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.012 * S, bobHz: 0.85 }
    }));
    if (aIdx === 0) primaryCorePivot = cPivot;

    const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.068 * S, 0)));
    crystalGeo.scale(0.82, 1.48, 0.82);
    const crystalMesh = markNamedPart(makeMesh(`arcane_flame_crystal_${tag}`, crystalGeo, matCore, false));
    cPivot.add(crystalMesh);
    crystalGeo.dispose();
  }

  // 5. Optional Hero Asymmetry: Rune Plinth Stones, Hanging Directional Sign & Familiar Perch
  if (L.hasRunePlinthAndSign) {
    // 3 Faceted Rune Stones nestled around Plinth Base (embedded into y=0 and plinth)
    const stoneSpecs = [
      { x: 0.30 * S, z: 0.14 * S, r: 0.115 * S, sy: 1.15, rotY: 0.4, seed: 11 },
      { x: -0.31 * S, z: 0.12 * S, r: 0.095 * S, sy: 0.88, rotY: 1.7, seed: 23 },
      { x: -0.22 * S, z: -0.26 * S, r: 0.105 * S, sy: 1.05, rotY: 2.9, seed: 37 }
    ];
    for (let sIdx = 0; sIdx < stoneSpecs.length; sIdx++) {
      const sp = stoneSpecs[sIdx];
      const rockGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(sp.r, {
        wSeg: 8, hSeg: 6, amp: 0.14, freq: 2.6, scaleX: 1.05, scaleY: sp.sy, scaleZ: 0.92, seed: sp.seed
      })));
      const rockMesh = makeMesh(`plinth_rune_stone_${sIdx + 1}`, rockGeo, matStone);
      rockMesh.position.set(sp.x, sp.r * sp.sy * 0.62, sp.z);
      rockMesh.rotation.set((rand() - 0.5) * 0.08, sp.rotY, (rand() - 0.5) * 0.08);
      animGroup.add(rockMesh);
      rockGeo.dispose();
    }

    // Small Glowing Arcane Crystal Cluster on +X Plinth Step
    for (let k = 0; k < 2; k++) {
      const cGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry((0.044 - k * 0.012) * S, 0)));
      cGeo.scale(0.62, 1.95, 0.62);
      const cMesh = makeMesh(`plinth_crystal_${k + 1}`, cGeo, matRune, false);
      cMesh.position.set((0.24 + k * 0.042) * S, L.plinthStep1H + (0.045 - k * 0.01) * S, (0.04 - k * 0.03) * S);
      cMesh.rotation.set(0.18 * (k === 0 ? 1 : -1), 0.5 * k, -0.22 - k * 0.14);
      animGroup.add(cMesh);
      cGeo.dispose();
    }

    // Hanging Guild / Arcane Directional Plaque on +X Arm
    const signArmLen = 0.54 * S;
    const signArmPts = [
      [0, L.signMountY, 0],
      [signArmLen * 0.45, L.signMountY + 0.035 * S, 0],
      [signArmLen, L.signMountY + 0.015 * S, 0]
    ];
    const signArmGeo = makeTaperedTube(signArmPts, [0.020 * S, 0.017 * S, 0.015 * S], 10, 6, {
      profile: 'rect', capEnds: true
    });
    animGroup.add(makeMesh('sign_bracket_arm', signArmGeo, matIron));
    signArmGeo.dispose();

    makeStrutBetween('sign_bracket_brace', [0.03 * S, L.signMountY - 0.18 * S, 0], [signArmLen * 0.52, L.signMountY + 0.02 * S, 0], 0.012 * S, matIron, {
      embed: 0.016 * S, radialSeg: 6, parent: animGroup
    });

    const boardW = 0.40 * S;
    const boardH = 0.16 * S;
    const boardD = 0.032 * S;
    const boardCenterX = signArmLen * 0.58;
    const boardTopY = L.signMountY - 0.075 * S;

    // Twin hanging ring chains bridging bracket to signboard
    for (const [hIdx, hx] of [[1, boardCenterX - boardW * 0.30], [2, boardCenterX + boardW * 0.24]]) {
      makeStrutBetween(`sign_hang_link_${hIdx}`, [hx, L.signMountY + 0.02 * S, 0], [hx, boardTopY, 0], 0.008 * S, matIron, {
        embed: 0.012 * S, radialSeg: 6, parent: animGroup
      });
      const hRing = makeMesh(`sign_hang_ring_${hIdx}`, new THREE.TorusGeometry(0.018 * S, 0.006 * S, 6, 10), matBrass);
      hRing.position.set(hx, L.signMountY - 0.032 * S, 0);
      animGroup.add(hRing);
    }

    const boardPts = [
      [-boardW * 0.5, -boardH * 0.5],
      [boardW * 0.36, -boardH * 0.5],
      [boardW * 0.54, 0],
      [boardW * 0.36, boardH * 0.5],
      [-boardW * 0.5, boardH * 0.5]
    ];
    const boardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(boardPts, boardD, 0.007 * S, {
      axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1
    }));
    const boardMesh = markNamedPart(makeMesh('wizard_sign_plaque', boardGeo, matWood));
    boardMesh.position.set(boardCenterX, boardTopY - boardH * 0.5, 0);
    animGroup.add(boardMesh);
    boardGeo.dispose();

    const matSignDecal = makeCanvasDecal('mat_wizard_sign_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#3B281A';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#D6A64F';
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = '#FFF3D1';
      ctx2d.font = 'bold 34px serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('ARCANE WAY', w * 0.46, h * 0.62, w - 64);
    }, { width: 256, height: 128, roughness: 0.48, metalness: 0.10 });

    mountSurfaceDecal('sign_decal_front', boardMesh, matSignDecal, [boardW * 0.76, boardH * 0.70], {
      face: '+z', offsetUV: [-0.02 * S, 0], surfaceOffset: 0.004 * S, parent: animGroup
    });
    mountSurfaceDecal('sign_decal_back', boardMesh, matSignDecal, [boardW * 0.76, boardH * 0.70], {
      face: '-z', offsetUV: [0.02 * S, 0], surfaceOffset: 0.004 * S, parent: animGroup
    });

    // Upper -X Familiar Perch Branch & Hanging Cloth Pennant
    const perchPts = [
      [0, L.perchMountY, 0],
      [-0.14 * S, L.perchMountY + 0.05 * S, 0.02 * S],
      [-0.30 * S, L.perchMountY + 0.03 * S, 0.03 * S]
    ];
    const perchGeo = makeTaperedTube(perchPts, [0.028 * S, 0.022 * S, 0.017 * S], 10, 8, {
      profile: 'round', capEnds: true
    });
    animGroup.add(markNamedPart(makeMesh('familiar_perch_branch', perchGeo, matWood)));
    perchGeo.dispose();

    const bannerGeo = makeSubdividedSheet(0.11 * S, 0.34 * S, 0.009 * S, {
      segX: 4, segY: 8, topWidthRatio: 1.0, bottomWidthRatio: 0.32,
      curveZ: 0.025 * S, pleatAmp: 0.008 * S, pleatCount: 2, centered: false
    });
    const bannerMesh = markNamedPart(makeMesh('wizard_cloth_pennant', bannerGeo, matCloth));
    bannerMesh.receiveShadow = false;
    bannerMesh.position.set(-0.20 * S, L.perchMountY + 0.025 * S, 0.025 * S);
    animGroup.add(bannerMesh);
    bannerGeo.dispose();
  }

  rivetGeo.dispose();

  // 6. Strongly-Bound Sockets & Analytical Colliders
  addSocket('slot_1', animGroup, [0, L.plinthH, L.rPlinthCap * 0.62], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket(
    'familiar_perch',
    animGroup,
    L.hasRunePlinthAndSign ? [-0.26 * S, L.perchMountY + 0.055 * S, 0.03 * S] : [0, L.postH + 0.14 * S, 0],
    [0, 0, 0],
    { accepts: ['prop_small', 'pickup', 'vfx_status'] }
  );
  if (primaryCorePivot) {
    addSocket('vfx_emitter', primaryCorePivot, [0, 0, 0], [0, 0, 0], {
      accepts: ['vfx_status', 'vfx_trail']
    });
  }

  addAutoCollider(plinthMesh, {
    name: 'col_plinth_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(shaftMesh, {
    name: 'col_post_shaft',
    type: 'capsule',
    parentNode: animGroup,
    axis: 'y',
    layer: 'prop'
  });
  if (primaryLanternPivot) {
    addAutoCollider(primaryLanternPivot, {
      name: 'col_lantern_head',
      type: 'sphere',
      parentNode: primaryLanternPivot,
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