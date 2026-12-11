// Asset: beach_signpost | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Tropical directional beach signpost with sculpted sand plinth, beveled arrow planks, brass hurricane lantern, and coastal decor.
export const meta = {
  id: 'beach_signpost',
  name: 'Tropical Beach Signpost',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.85,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'wayfinding_signage', 'night_light_source', 'customizable_colorway'],
  sceneTags: ['beach', 'tropical', 'signpost', 'coastal', 'signage', 'lantern', 'island'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top finial perch for a perched seagull, small flag, or coastal prop',
    slot_1: 'Lower sand mound slot for a beach bucket, lantern, or ground pickup',
    slot_2: 'Side post peg slot for hanging a lifebuoy, compass, or coastal tool'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'tropical_surf',
      options: ['tropical_surf', 'sunset_tiki', 'weathered_driftwood']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    postHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.85,
      min: 2.40,
      max: 3.60,
      step: 0.15
    },
    signCount: {
      type: 'number',
      group: 'structure',
      default: 3,
      min: 2,
      max: 4,
      step: 1
    },
    hasLantern: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasBeachDecor: {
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
      label: 'Surf Bay Signpost',
      values: { colorway: 'tropical_surf', accentColor: '', postHeight: 2.85, signCount: 3, hasLantern: true, hasBeachDecor: true, nightMode: false }
    },
    compact_min: {
      label: 'Minimal Trail Marker',
      values: { colorway: 'weathered_driftwood', accentColor: '', postHeight: 2.40, signCount: 2, hasLantern: false, hasBeachDecor: false, nightMode: false }
    },
    grand_max: {
      label: 'Grand Resort Crossroads',
      values: { colorway: 'sunset_tiki', accentColor: '', postHeight: 3.45, signCount: 4, hasLantern: true, hasBeachDecor: true, nightMode: false }
    },
    night_or_state: {
      label: 'Moonlit Tiki Lantern Post',
      values: { colorway: 'sunset_tiki', accentColor: '#FF9E2C', postHeight: 3.00, signCount: 3, hasLantern: true, hasBeachDecor: false, nightMode: true }
    },
    alt_silhouette: {
      label: 'Driftwood Pier Post',
      values: { colorway: 'weathered_driftwood', accentColor: '#00E5FF', postHeight: 2.70, signCount: 4, hasLantern: false, hasBeachDecor: true, nightMode: false }
    }
  },
  relatedAssets: [
    'tiki_beach_torch',
    'wooden_pier_bollard',
    'striped_beach_umbrella',
    'coastal_lifebuoy_stand'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile, mountPivotAtLocal,
    makeGroup, makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeGroundFoliageClump, wrapRibbonOnSurface,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['tropical_surf', 'sunset_tiki', 'weathered_driftwood'], 'tropical_surf');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const postHeight = clamp(options.postHeight, 2.40, 3.60, 2.85);
  const signCount = clampInt(options.signCount, 2, 4, 3);
  const hasLantern = options.hasLantern !== undefined ? Boolean(options.hasLantern) : true;
  const hasBeachDecor = options.hasBeachDecor !== undefined ? Boolean(options.hasBeachDecor) : true;
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, postHeight, signCount, hasLantern, hasBeachDecor, nightMode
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
    tropical_surf: {
      wood: '#9C6B3F',
      woodDark: '#6E4726',
      signA: '#28A9B8',
      signB: '#E86A4A',
      signC: '#F2B83B',
      signD: '#FFF3DC',
      sand: '#E2C285',
      stone: '#8B9098',
      rope: '#C7A977',
      brass: '#D4A24C',
      iron: '#3E4652',
      buoyRed: '#D9433B',
      buoyWhite: '#FFF6E5',
      starfish: '#F06A4B',
      grass: '#4C9A43',
      glow: '#FF9E2C'
    },
    sunset_tiki: {
      wood: '#7D4F2D',
      woodDark: '#52321C',
      signA: '#D94B43',
      signB: '#F29D38',
      signC: '#2D8C85',
      signD: '#F6E3C5',
      sand: '#DFB676',
      stone: '#7B7774',
      rope: '#B89563',
      brass: '#E2AE4B',
      iron: '#363235',
      buoyRed: '#C93B4B',
      buoyWhite: '#FFF2DC',
      starfish: '#FF7058',
      grass: '#569E3F',
      glow: '#FF9E2C'
    },
    weathered_driftwood: {
      wood: '#8F8275',
      woodDark: '#61574E',
      signA: '#4B889E',
      signB: '#C97B58',
      signC: '#7EA07C',
      signD: '#E8DFD1',
      sand: '#D9C298',
      stone: '#7A828E',
      rope: '#B6A386',
      brass: '#B89452',
      iron: '#3A414A',
      buoyRed: '#B8463E',
      buoyWhite: '#F2ECE1',
      starfish: '#DC6B52',
      grass: '#5D8C4D',
      glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.tropical_surf;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = postHeight / 2.85;
  const rPostBot = 0.115 * S;
  const rPostMid = 0.098 * S;
  const rPostTop = 0.088 * S;
  const capH = 0.14 * S;
  const rMound = 0.56 * S;
  const moundH = 0.22 * S;
  const armY = postHeight - 0.24 * S;
  const armLen = 0.54 * S;
  const lanternX = rPostTop + armLen * 0.78;
  const lanternH = 0.34 * S;
  const lanternTopY = armY - 0.14 * S;
  const lanternCoreY = lanternTopY - lanternH * 0.54;
  const lanternZ = 0.02 * S;
  const rLantern = 0.11 * S;
  const buoyY = postHeight * 0.42;
  const rBuoy = 0.24 * S;
  const rBuoyTube = 0.062 * S;

  const L = strictLayout({
    S, postH: postHeight, rPostBot, rPostMid, rPostTop, capH,
    rMound, moundH, armY, armLen, lanternX, lanternH, lanternTopY,
    lanternCoreY, lanternZ, rLantern, buoyY, rBuoy, rBuoyTube,
    signCount, hasLantern, hasBeachDecor
  });

  const smoothVal = clamp(roleProfile.smoothness, 2.15, 2.65, 2.35);

  const matWood = makeMat('mat_post_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.02, microKind: 'wood', weathering: 'subtle'
  });
  const matWoodDark = makeMat('mat_post_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.78, metalness: 0.02, microKind: 'wood', weathering: 'subtle'
  });
  const matSignA = makeMat('mat_sign_a', 'primary_surface', {
    color: pal.signA, roughness: 0.62, metalness: 0.03, microKind: 'wood', weathering: 'subtle'
  });
  const matSignB = makeMat('mat_sign_b', 'secondary_trim', {
    color: pal.signB, roughness: 0.62, metalness: 0.03, microKind: 'wood', weathering: 'subtle'
  });
  const matSignC = makeMat('mat_sign_c', 'cloth_accent', {
    color: pal.signC, roughness: 0.64, metalness: 0.03, microKind: 'wood', weathering: 'subtle'
  });
  const matSignD = makeMat('mat_sign_d', 'primary_surface', {
    color: pal.signD, roughness: 0.66, metalness: 0.02, microKind: 'wood', weathering: 'subtle'
  });
  const matSand = makeMat('mat_beach_sand', 'stone_mineral', {
    color: pal.sand, roughness: 0.90, metalness: 0.0, aoMode: 'warm'
  });
  const matStone = makeMat('mat_beach_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.86, metalness: 0.02, microKind: 'stone'
  });
  const matRope = makeMat('mat_hemp_rope', 'cloth_accent', {
    color: pal.rope, roughness: 0.84, metalness: 0.0, microKind: 'woven_basket'
  });
  const matBrass = makeMat('mat_brass_hw', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_iron_hw', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matBuoyRed = makeMat('mat_buoy_red', 'cloth_accent', {
    color: pal.buoyRed, roughness: 0.54, metalness: 0.03, microKind: 'cloth_fold'
  });
  const matBuoyWhite = makeMat('mat_buoy_white', 'secondary_trim', {
    color: pal.buoyWhite, roughness: 0.56, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matStarfish = makeMat('mat_starfish', 'organic_skin', {
    color: pal.starfish, roughness: 0.44, metalness: 0.04
  });
  const matGrass = makeMat('mat_dune_grass', 'cloth_accent', {
    color: pal.grass, roughness: 0.78, metalness: 0.0
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#A9E2F8', roughness: 0.12, metalness: 0.10,
    transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
  });
  const matLanternCore = makeMat('mat_lantern_core', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.tropical_surf;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_post_wood) matByName.mat_post_wood.color.set(p.wood);
    if (matByName.mat_post_wood_dark) matByName.mat_post_wood_dark.color.set(p.woodDark);
    if (matByName.mat_sign_a) matByName.mat_sign_a.color.set(p.signA);
    if (matByName.mat_sign_b) matByName.mat_sign_b.color.set(p.signB);
    if (matByName.mat_sign_c) matByName.mat_sign_c.color.set(p.signC);
    if (matByName.mat_sign_d) matByName.mat_sign_d.color.set(p.signD);
    if (matByName.mat_beach_sand) matByName.mat_beach_sand.color.set(p.sand);
    if (matByName.mat_beach_stone) matByName.mat_beach_stone.color.set(p.stone);
    if (matByName.mat_hemp_rope) matByName.mat_hemp_rope.color.set(p.rope);
    if (matByName.mat_brass_hw) matByName.mat_brass_hw.color.set(p.brass);
    if (matByName.mat_iron_hw) matByName.mat_iron_hw.color.set(p.iron);
    if (matByName.mat_buoy_red) matByName.mat_buoy_red.color.set(p.buoyRed);
    if (matByName.mat_buoy_white) matByName.mat_buoy_white.color.set(p.buoyWhite);
    if (matByName.mat_starfish) matByName.mat_starfish.color.set(p.starfish);
    if (matByName.mat_dune_grass) matByName.mat_dune_grass.color.set(p.grass);
    if (matByName.mat_lantern_core) {
      matByName.mat_lantern_core.color.set(gHex);
      setDayEmissive(matByName.mat_lantern_core, gHex, 0.22);
      setNightEmissive(matByName.mat_lantern_core, gHex, 1.55);
    }
  });

  // 1. Primary Base: Sculpted Sand Mound & Coastal Stones
  const baseGroup = makeGroup('base_plinth_group');
  animGroup.add(baseGroup);

  const moundGeo = makeSmoothBlob(L.rMound, {
    wSeg: 14, hSeg: 10, amp: 0.07, freq: 2.6, scaleX: 1.06, scaleY: 0.36, scaleZ: 0.98, seed: 11
  });
  const moundMesh = markNamedPart(makeMesh('sand_mound', moundGeo, matSand));
  moundMesh.position.set(0, L.moundH * 0.44, 0);
  baseGroup.add(moundMesh);
  moundGeo.dispose();

  const stoneSpecs = [
    { name: 'beach_stone_1', x: -0.24 * S, z: 0.22 * S, r: 0.13 * S, sx: 1.25, sy: 0.65, sz: 0.95, seed: 3 },
    { name: 'beach_stone_2', x: 0.28 * S, z: 0.16 * S, r: 0.11 * S, sx: 1.15, sy: 0.60, sz: 1.05, seed: 9 },
    { name: 'beach_stone_3', x: -0.20 * S, z: -0.25 * S, r: 0.12 * S, sx: 1.20, sy: 0.72, sz: 0.90, seed: 17 },
    { name: 'beach_stone_4', x: 0.22 * S, z: -0.24 * S, r: 0.095 * S, sx: 1.10, sy: 0.58, sz: 1.15, seed: 23 }
  ];
  for (const st of stoneSpecs) {
    const rawBlob = makeSmoothBlob(st.r, {
      wSeg: 8, hSeg: 6, amp: 0.14, freq: 2.2, scaleX: st.sx, scaleY: st.sy, scaleZ: st.sz, seed: st.seed
    });
    const stoneGeo = bakeConvexEdgeHighlight(makeFaceted(rawBlob, true), 0.16, 0.35);
    const stoneMesh = makeMesh(st.name, stoneGeo, matStone);
    stoneMesh.position.set(st.x, st.r * st.sy * 0.62, st.z);
    stoneMesh.rotation.set((rand() - 0.5) * 0.14, rand() * Math.PI * 2, (rand() - 0.5) * 0.14);
    baseGroup.add(stoneMesh);
    stoneGeo.dispose();
  }

  // 2. Hero Timber Post, Rope Collar, Iron Bands & Finial Cap
  const poleGroup = makeGroup('post_and_signs_group');
  animGroup.add(poleGroup);

  const postGeo = makeRoundedBox(
    L.rPostBot * 1.92,
    L.postH,
    L.rPostBot * 1.92,
    0.032 * S,
    2,
    smoothVal,
    L.rPostTop / L.rPostBot
  );
  const postMesh = markNamedPart(makeMesh('main_post', postGeo, matWood));
  postMesh.position.set(0, L.postH * 0.5 + 0.03 * S, 0);
  poleGroup.add(postMesh);
  postGeo.dispose();

  const ropeGeo = wrapRibbonOnSurface(
    (y) => {
      const t = clamp((y - 0.03 * S) / L.postH, 0, 1, 0);
      return L.rPostBot * (1 - t) + L.rPostTop * t;
    },
    L.moundH * 0.68,
    L.moundH * 0.68 + 0.24 * S,
    { turns: 4.5, samples: 44, thickness: 0.022 * S, width: 0.030 * S, embed: 0.004 * S, profile: 'round' }
  );
  const ropeMesh = markNamedPart(makeMesh('base_rope_wrap', ropeGeo, matRope));
  poleGroup.add(ropeMesh);
  ropeGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.014 * S, 8, 6);
  const bandHeights = [L.postH * 0.28, L.postH * 0.86];
  for (const [idx, by] of bandHeights.entries()) {
    const t = clamp(by / L.postH, 0, 1, 0.5);
    const rAtY = L.rPostBot * (1 - t) + L.rPostTop * t;
    const bandW = rAtY * 2.08;
    const bandGeo = bakeConvexEdgeHighlight(makeRoundedBox(bandW, 0.052 * S, bandW, 0.010 * S, 1, 2.8));
    const bandMesh = makeMesh(`post_band_${idx + 1}`, bandGeo, matIron);
    bandMesh.position.set(0, by, 0);
    poleGroup.add(bandMesh);
    bandGeo.dispose();

    for (const [rIdx, [rx, rz]] of [[0, bandW * 0.5 + 0.006 * S], [0, -bandW * 0.5 - 0.006 * S]].entries()) {
      const rv = makeMesh(`post_band_rivet_${idx + 1}_${rIdx + 1}`, rivetGeo, matBrass);
      rv.position.set(rx, by, rz);
      poleGroup.add(rv);
    }
  }

  const capGeo = makeLatheProfile([
    [0, 0],
    [L.rPostTop * 1.32, 0],
    [L.rPostTop * 1.36, 0.028 * S],
    [L.rPostTop * 1.18, 0.048 * S],
    [L.rPostTop * 0.72, L.capH * 0.72],
    [L.rPostTop * 0.28, L.capH * 0.92],
    [0, L.capH]
  ], 14);
  const capMesh = markNamedPart(makeMesh('post_cap_finial', capGeo, matWoodDark));
  capMesh.position.set(0, L.postH + 0.02 * S, 0);
  poleGroup.add(capMesh);
  capGeo.dispose();

  // 3. Directional Arrow Signboards with Sculpted Bevels & Canvas Decals
  function makeArrowPts(w, h, dir) {
    const hw = w * 0.5;
    const hh = h * 0.5;
    const tipInset = h * 0.62;
    if (dir >= 0) {
      return [
        [-hw, -hh],
        [hw - tipInset, -hh],
        [hw, 0],
        [hw - tipInset, hh],
        [-hw, hh]
      ];
    }
    return [
      [-hw, 0],
      [-hw + tipInset, -hh],
      [hw, -hh],
      [hw, hh],
      [-hw + tipInset, hh]
    ];
  }

  function makeSignDecal(name, text, bgHex, fgHex) {
    return makeCanvasDecal(name, (ctx2d, w, h) => {
      ctx2d.clearRect(0, 0, w, h);
      ctx2d.fillStyle = bgHex;
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = fgHex;
      ctx2d.lineWidth = 5;
      ctx2d.strokeRect(8, 8, w - 16, h - 16);
      ctx2d.fillStyle = fgHex;
      ctx2d.font = 'bold 34px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText(text, w * 0.5, h * 0.53, w - 36);
    }, { width: 256, height: 96, roughness: 0.55, metalness: 0.04 });
  }

  const signDefs = [
    { label: 'SURF BAY',   dir: 1,  w: 0.96 * S, h: 0.21 * S, yFrac: 0.77, yaw: 0.14,  mat: matSignA, bg: pal.signA, fg: '#FFF6E5' },
    { label: 'TIKI BAR',   dir: -1, w: 0.90 * S, h: 0.20 * S, yFrac: 0.66, yaw: -0.34, mat: matSignB, bg: pal.signB, fg: '#FFF6E5' },
    { label: 'CORAL COVE', dir: 1,  w: 0.94 * S, h: 0.20 * S, yFrac: 0.55, yaw: 0.52,  mat: matSignC, bg: pal.signC, fg: '#3B2818' },
    { label: 'LIGHTHOUSE', dir: -1, w: 0.92 * S, h: 0.19 * S, yFrac: 0.44, yaw: -0.68, mat: matSignD, bg: pal.signD, fg: '#2C4257' }
  ];

  const plankD = 0.044 * S;
  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.13 * S, 0.068 * S, 0.010 * S, 1, 2.8));

  for (let i = 0; i < L.signCount; i++) {
    const sd = signDefs[i];
    const sy = L.postH * sd.yFrac;
    const t = clamp(sy / L.postH, 0, 1, 0.6);
    const rAtY = L.rPostBot * (1 - t) + L.rPostTop * t;

    const signGrp = makeGroup(`sign_board_group_${i + 1}`);
    signGrp.position.set(0, sy, 0);
    poleGroup.add(signGrp);

    const plankZ = rAtY + plankD * 0.5 + 0.012 * S;
    const plankX = sd.dir * sd.w * 0.19;

    const bracket = makeMesh(`sign_bracket_${i + 1}`, bracketGeo, matWoodDark);
    bracket.position.set(0, 0, rAtY * 0.85);
    signGrp.add(bracket);

    const arrowGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      makeArrowPts(sd.w, sd.h, sd.dir),
      plankD,
      0.010 * S,
      { axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2 }
    ));
    const plankMesh = markNamedPart(makeMesh(`sign_plank_${i + 1}`, arrowGeo, sd.mat));
    plankMesh.position.set(plankX, 0, plankZ);
    signGrp.add(plankMesh);
    arrowGeo.dispose();

    const decalMat = makeSignDecal(`mat_sign_decal_${i + 1}`, sd.label, sd.bg, sd.fg);
    mountSurfaceDecal(`sign_decal_front_${i + 1}`, plankMesh, decalMat, [sd.w * 0.62, sd.h * 0.64], {
      face: '+z',
      offsetUV: [-sd.dir * sd.w * 0.06, 0],
      surfaceOffset: 0.0045 * S,
      conformToSurface: 'auto',
      parent: signGrp
    });
    mountSurfaceDecal(`sign_decal_back_${i + 1}`, plankMesh, decalMat, [sd.w * 0.62, sd.h * 0.64], {
      face: '-z',
      offsetUV: [sd.dir * sd.w * 0.06, 0],
      surfaceOffset: 0.0045 * S,
      conformToSurface: 'auto',
      parent: signGrp
    });

    for (const [bIdx, byOff] of [[-0.042 * S], [0.042 * S]].entries()) {
      const bolt = makeMesh(`sign_bolt_${i + 1}_${bIdx + 1}`, rivetGeo, matBrass);
      bolt.position.set(0, byOff[0], plankZ + plankD * 0.5 + 0.008 * S);
      signGrp.add(bolt);
    }

    const microTiltZ = (rand() - 0.5) * 0.06;
    signGrp.rotation.set(0, sd.yaw, microTiltZ);
  }
  bracketGeo.dispose();

  // 4. Optional Cantilevered Brass Beach Lantern (Night-Ready Accent)
  if (L.hasLantern) {
    const armGeo = makeRoundedBox(L.armLen, 0.072 * S, 0.072 * S, 0.012 * S, 1, 2.6);
    const armMesh = markNamedPart(makeMesh('lantern_cross_arm', armGeo, matWoodDark));
    armMesh.position.set(L.rPostTop * 0.45 + L.armLen * 0.5, L.armY, L.lanternZ);
    poleGroup.add(armMesh);
    armGeo.dispose();

    const armCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.092 * S, 0.092 * S, 0.010 * S, 1, 2.8));
    const armCap = makeMesh('lantern_arm_cap', armCapGeo, matBrass);
    armCap.position.set(L.rPostTop * 0.45 + L.armLen - 0.01 * S, L.armY, L.lanternZ);
    poleGroup.add(armCap);
    armCapGeo.dispose();

    makeStrutBetween(
      'lantern_arm_brace',
      [L.rPostTop * 0.72, L.armY - 0.34 * S, L.lanternZ],
      [L.rPostTop * 0.45 + L.armLen * 0.56, L.armY - 0.01 * S, L.lanternZ],
      [0.026 * S, 0.024 * S],
      matWoodDark,
      { embed: 0.024 * S, radialSeg: 8, parent: poleGroup }
    );

    makeStrutBetween(
      'lantern_chain_rod',
      [L.lanternX, L.armY - 0.02 * S, L.lanternZ],
      [L.lanternX, L.lanternTopY + 0.01 * S, L.lanternZ],
      0.012 * S,
      matIron,
      { embed: 0.018 * S, radialSeg: 8, parent: poleGroup }
    );

    const hookRing = makeMesh('lantern_hook_ring', new THREE.TorusGeometry(0.026 * S, 0.008 * S, 8, 12), matBrass);
    hookRing.position.set(L.lanternX, L.armY - 0.055 * S, L.lanternZ);
    poleGroup.add(hookRing);

    const lanternBotY = L.lanternTopY - L.lanternH;
    const capLanternGeo = makeLatheProfile([
      [0, 0],
      [L.rLantern * 1.18, 0],
      [L.rLantern * 1.05, 0.032 * S],
      [L.rLantern * 0.56, 0.072 * S],
      [L.rLantern * 0.36, 0.098 * S],
      [0, 0.112 * S]
    ], 12);
    const lanternCap = markNamedPart(makeMesh('lantern_top_cap', capLanternGeo, matBrass));
    lanternCap.position.set(L.lanternX, L.lanternTopY - 0.095 * S, L.lanternZ);
    poleGroup.add(lanternCap);
    capLanternGeo.dispose();

    const baseLanternGeo = makeLatheProfile([
      [0, 0],
      [L.rLantern * 0.62, 0.008 * S],
      [L.rLantern * 1.10, 0.036 * S],
      [L.rLantern * 1.04, 0.068 * S],
      [0, 0.068 * S]
    ], 12);
    const lanternBase = markNamedPart(makeMesh('lantern_base_cup', baseLanternGeo, matBrass));
    lanternBase.position.set(L.lanternX, lanternBotY, L.lanternZ);
    poleGroup.add(lanternBase);
    baseLanternGeo.dispose();

    const glassH = L.lanternH - 0.145 * S;
    const glassGeo = new THREE.CylinderGeometry(L.rLantern * 0.86, L.rLantern * 0.78, glassH, 12, 1, false);
    const lanternGlass = markNamedPart(makeMesh('lantern_glass_globe', glassGeo, matGlass, false));
    lanternGlass.position.set(L.lanternX, lanternBotY + 0.060 * S + glassH * 0.5, L.lanternZ);
    poleGroup.add(lanternGlass);
    glassGeo.dispose();

    for (let c = 0; c < 4; c++) {
      const ang = (c * Math.PI * 0.5) + Math.PI * 0.25;
      const cx = L.lanternX + Math.cos(ang) * L.rLantern * 0.96;
      const cz = L.lanternZ + Math.sin(ang) * L.rLantern * 0.96;
      makeStrutBetween(
        `lantern_cage_bar_${c + 1}`,
        [cx, lanternBotY + 0.055 * S, cz],
        [cx, L.lanternTopY - 0.088 * S, cz],
        0.009 * S,
        matBrass,
        { embed: 0.015 * S, radialSeg: 6, parent: poleGroup }
      );
    }

    const beaconPivot = markNamedPart(mountPivotAtLocal('beacon_core', poleGroup, [L.lanternX, L.lanternCoreY, L.lanternZ], {
      role: 'energy_core',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y']
    }));
    const flameGeo = makeLatheProfile([
      [0, -0.055 * S],
      [0.036 * S, -0.048 * S],
      [0.042 * S, -0.010 * S],
      [0.030 * S, 0.035 * S],
      [0.012 * S, 0.068 * S],
      [0, 0.082 * S]
    ], 10);
    const flameMesh = markNamedPart(makeMesh('lantern_flame_core', flameGeo, matLanternCore, false));
    beaconPivot.add(flameMesh);
    flameGeo.dispose();
  }

  // 5. Optional Coastal Decor: Hanging Lifebuoy (Back/Side Focal), Vinyl Starfish & Dune Grass
  if (L.hasBeachDecor) {
    const pegY = L.buoyY + L.rBuoy - L.rBuoyTube * 0.72;
    const pegGeo = new THREE.CylinderGeometry(0.018 * S, 0.022 * S, 0.14 * S, 8);
    const pegMesh = makeMesh('lifebuoy_peg', pegGeo, matWoodDark);
    pegMesh.rotation.z = Math.PI * 0.5;
    pegMesh.position.set(-L.rPostMid - 0.045 * S, pegY, -0.02 * S);
    poleGroup.add(pegMesh);
    pegGeo.dispose();

    const buoyGroup = makeGroup('lifebuoy_group');
    buoyGroup.position.set(-L.rPostMid - 0.082 * S, L.buoyY, -0.02 * S);
    buoyGroup.rotation.set(0, Math.PI * 0.5, 0.06);
    poleGroup.add(buoyGroup);

    const buoyGeo = new THREE.TorusGeometry(L.rBuoy, L.rBuoyTube, 12, 22);
    const buoyMesh = markNamedPart(makeMesh('lifebuoy_ring', buoyGeo, matBuoyWhite));
    buoyGroup.add(buoyMesh);
    buoyGeo.dispose();

    const bandGeo = new THREE.TorusGeometry(L.rBuoy, L.rBuoyTube * 1.07, 10, 8, Math.PI * 0.22);
    for (let b = 0; b < 4; b++) {
      const stripe = makeMesh(`lifebuoy_stripe_${b + 1}`, bandGeo, matBuoyRed);
      stripe.rotation.z = b * Math.PI * 0.5 - Math.PI * 0.11;
      buoyGroup.add(stripe);
    }
    bandGeo.dispose();

    const starPts = [];
    const starOuter = 0.135 * S;
    const starInner = 0.058 * S;
    for (let k = 0; k < 10; k++) {
      const a = (k * Math.PI) / 5 - Math.PI * 0.5;
      const rad = k % 2 === 0 ? starOuter : starInner;
      starPts.push([Math.cos(a) * rad, Math.sin(a) * rad]);
    }
    const starGeo = makeBeveledExtrude(starPts, 0.028 * S, 0.012 * S, {
      axis: 'z', cornerRadius: 0.014 * S, bevelSegments: 2
    });
    const starMesh = markNamedPart(makeMesh('beach_starfish', starGeo, matStarfish));
    starMesh.position.set(0.16 * S, L.moundH * 0.72, 0.30 * S);
    starMesh.rotation.set(-0.98, 0.35, 0.22);
    baseGroup.add(starMesh);
    starGeo.dispose();

    const grassClump = makeGroundFoliageClump('dune_grass_clump', matGrass, {
      blades: 7, width: 0.045 * S, height: 0.34 * S, tiltDeg: 26, shadow: true
    });
    grassClump.position.set(-0.34 * S, 0.04 * S, 0.12 * S);
    grassClump.rotation.y = 0.6;
    baseGroup.add(grassClump);
  }

  rivetGeo.dispose();

  // 6. Standard Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0, L.postH + L.capH + 0.02 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [L.rMound * 0.48, L.moundH * 0.58, L.rMound * 0.42], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_2', animGroup, [-L.rPostMid - 0.05 * S, L.postH * 0.48, 0], [0, -Math.PI * 0.5, 0], {
    accepts: ['prop_small', 'tool']
  });

  addAutoCollider(baseGroup, {
    name: 'col_signpost_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(poleGroup, {
    name: 'col_signpost_pole',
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