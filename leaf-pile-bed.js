// Asset: leaf_pile_bed | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Cozy woodland leaf pile bed framed by lashed birch/oak logs, bolster pillow, patchwork blanket, optional leaf canopy & firefly lantern.

export const meta = {
  id: 'leaf_pile_bed',
  name: 'Leaf Pile Bed',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.15,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'camp_rest_spot', 'surface_placement', 'customizable_colorway'],
  sceneTags: ['camping', 'outdoor', 'bed', 'leaf', 'woodland', 'cozy', 'survival', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Center resting hollow on top of the leaf mound for a character or small camp prop',
    slot_1: 'Bedside ground clearing beside the headboard for a pack, mug, or lantern'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'autumn_maple',
      options: ['autumn_maple', 'emerald_fern', 'twilight_moss']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bedWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.12,
      min: 0.90,
      max: 1.40,
      step: 0.05
    },
    hasLeafCanopy: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasFireflyLantern: {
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
      min: 0.80,
      max: 1.20,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Autumn Maple Camp Bed',
      values: { colorway: 'autumn_maple', accentColor: '', bedWidth: 1.12, hasLeafCanopy: true, hasFireflyLantern: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Forest Nest',
      values: { colorway: 'emerald_fern', accentColor: '', bedWidth: 0.90, hasLeafCanopy: false, hasFireflyLantern: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Canopy Leaf Bed',
      values: { colorway: 'autumn_maple', accentColor: '', bedWidth: 1.40, hasLeafCanopy: true, hasFireflyLantern: true, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Twilight Firefly Camp',
      values: { colorway: 'twilight_moss', accentColor: '#FF9E2C', bedWidth: 1.15, hasLeafCanopy: true, hasFireflyLantern: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open-Sky Lantern Bed',
      values: { colorway: 'emerald_fern', accentColor: '#00E5FF', bedWidth: 1.25, hasLeafCanopy: false, hasFireflyLantern: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'camp_stone_firepit',
    'canvas_ranger_backpack',
    'hollow_log_stool',
    'woodland_firefly_lantern'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeSmoothBlob, makeLatheProfile,
    makeTaperedTube, makeCurvedPatch, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['autumn_maple', 'emerald_fern', 'twilight_moss'], 'autumn_maple');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bedWidth = clamp(options.bedWidth, 0.90, 1.40, 1.12);
  const hasLeafCanopy = options.hasLeafCanopy !== undefined ? Boolean(options.hasLeafCanopy) : true;
  const hasFireflyLantern = options.hasFireflyLantern !== undefined ? Boolean(options.hasFireflyLantern) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.80, 1.20, 1.0);

  setAppliedOptions({
    colorway, accentColor, bedWidth, hasLeafCanopy, hasFireflyLantern, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    autumn_maple: {
      leafMain: '#D46B2C', leafAlt: '#E29E38', leafDeep: '#9E3D26',
      bark: '#7B5233', barkDark: '#5A3A22', twine: '#C7A977',
      blanket: '#C93B4B', pillow: '#568B49', brass: '#D4A24C',
      stone: '#7A828E', cap: '#C9483B', glow: '#FF9E2C'
    },
    emerald_fern: {
      leafMain: '#4F9A45', leafAlt: '#7BB853', leafDeep: '#2E6F40',
      bark: '#8C623D', barkDark: '#634328', twine: '#D4BA88',
      blanket: '#2F6FD6', pillow: '#A4B85A', brass: '#CFA049',
      stone: '#828B94', cap: '#E07A38', glow: '#9BFF5C'
    },
    twilight_moss: {
      leafMain: '#4A7C6A', leafAlt: '#6D9E7C', leafDeep: '#2F524C',
      bark: '#5E4B42', barkDark: '#3F322D', twine: '#B59D78',
      blanket: '#6E4C8E', pillow: '#5A7D68', brass: '#C9A15A',
      stone: '#6B7482', cap: '#D46A8E', glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.autumn_maple;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const L = strictLayout({
    S,
    bedW: bedWidth * S,
    bedL: 1.86 * S,
    rLog: 0.088 * S,
    rStake: 0.052 * S,
    stakeFrontH: 0.34 * S,
    stakeRearH: 0.68 * S,
    moundH: 0.30 * S,
    moundTopY: 0.31 * S,
    canopyH: 1.18 * S,
    rLantern: 0.072 * S,
    rTwine: 0.015 * S
  });

  const matLeafMain = makeMat('mat_leaf_main', 'primary_surface', {
    color: pal.leafMain, roughness: 0.66, metalness: 0.02, microKind: 'cloth', aoMode: 'warm'
  });
  const matLeafAlt = makeMat('mat_leaf_alt', 'primary_surface', {
    color: pal.leafAlt, roughness: 0.62, metalness: 0.02, microKind: 'cloth', aoMode: 'warm'
  });
  const matLeafDeep = makeMat('mat_leaf_deep', 'secondary_trim', {
    color: pal.leafDeep, roughness: 0.72, metalness: 0.02, microKind: 'cloth', aoMode: 'warm'
  });
  const matBark = makeMat('mat_bed_bark', 'wood_natural', {
    color: pal.bark, roughness: 0.78, metalness: 0.02, microKind: 'bark', weathering: roleProfile.weatheringPreset
  });
  const matBarkDark = makeMat('mat_bed_bark_dark', 'wood_natural', {
    color: pal.barkDark, roughness: 0.80, metalness: 0.02, microKind: 'bark'
  });
  const matTwine = makeMat('mat_bed_twine', 'secondary_trim', {
    color: pal.twine, roughness: 0.88, metalness: 0.01, microKind: 'woven_basket'
  });
  const matBlanket = makeMat('mat_bed_blanket', 'cloth_accent', {
    color: pal.blanket, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matPillow = makeMat('mat_bed_pillow', 'cloth_accent', {
    color: pal.pillow, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matBrass = makeMat('mat_bed_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matStone = makeMat('mat_bed_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.90, metalness: 0.02, microKind: 'stone'
  });
  const matMushroomCap = makeMat('mat_bed_shroom_cap', 'organic_skin', {
    color: pal.cap, roughness: 0.34, metalness: 0.04
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#D8F3FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_firefly_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.05,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.autumn_maple;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_leaf_main) matByName.mat_leaf_main.color.set(p.leafMain);
    if (matByName.mat_leaf_alt) matByName.mat_leaf_alt.color.set(p.leafAlt);
    if (matByName.mat_leaf_deep) matByName.mat_leaf_deep.color.set(p.leafDeep);
    if (matByName.mat_bed_bark) matByName.mat_bed_bark.color.set(p.bark);
    if (matByName.mat_bed_bark_dark) matByName.mat_bed_bark_dark.color.set(p.barkDark);
    if (matByName.mat_bed_twine) matByName.mat_bed_twine.color.set(p.twine);
    if (matByName.mat_bed_blanket) matByName.mat_bed_blanket.color.set(p.blanket);
    if (matByName.mat_bed_pillow) matByName.mat_bed_pillow.color.set(p.pillow);
    if (matByName.mat_bed_brass) matByName.mat_bed_brass.color.set(p.brass);
    if (matByName.mat_bed_stone) matByName.mat_bed_stone.color.set(p.stone);
    if (matByName.mat_bed_shroom_cap) matByName.mat_bed_shroom_cap.color.set(p.cap);
    if (matByName.mat_firefly_glow) {
      matByName.mat_firefly_glow.color.set(gHex);
      setDayEmissive(matByName.mat_firefly_glow, gHex, 0.28);
      setNightEmissive(matByName.mat_firefly_glow, gHex, 1.55);
    }
  });

  const bedBaseGroup = makeGroup('leaf_bed_base_group');
  animGroup.add(bedBaseGroup);

  const halfW = L.bedW * 0.5;
  const halfL = L.bedL * 0.5;
  const logY = L.rLog * 0.92;

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const xPos = sgn * halfW;
    const sideLogGeo = makeTaperedTube(
      [
        [xPos, logY, -halfL - 0.08 * S],
        [xPos + sgn * 0.015 * S, logY + 0.010 * S, -halfL * 0.35],
        [xPos - sgn * 0.012 * S, logY + 0.008 * S, halfL * 0.35],
        [xPos, logY, halfL + 0.08 * S]
      ],
      [L.rLog * 0.94, L.rLog * 1.04, L.rLog * 1.02, L.rLog * 0.90],
      12, 10, { capEnds: true }
    );
    const sideLog = markNamedPart(makeMesh(`bed_log_${tag}`, sideLogGeo, matBark));
    bedBaseGroup.add(sideLog);
    sideLogGeo.dispose();
  }

  for (const sz of [-1, 1]) {
    const tag = sz < 0 ? 'head' : 'foot';
    const zPos = sz * halfL;
    const endLogGeo = makeTaperedTube(
      [
        [-halfW - 0.09 * S, logY + 0.018 * S, zPos],
        [-halfW * 0.35, logY + 0.026 * S, zPos + sz * 0.014 * S],
        [halfW * 0.35, logY + 0.024 * S, zPos - sz * 0.010 * S],
        [halfW + 0.09 * S, logY + 0.016 * S, zPos]
      ],
      [L.rLog * 0.86, L.rLog * 0.96, L.rLog * 0.95, L.rLog * 0.85],
      10, 10, { capEnds: true }
    );
    const endLog = markNamedPart(makeMesh(`bed_log_${tag}`, endLogGeo, matBarkDark));
    bedBaseGroup.add(endLog);
    endLogGeo.dispose();
  }

  const stakeFrontGeo = makeLatheProfile(
    [[0, 0], [L.rStake * 1.08, 0], [L.rStake * 0.96, L.stakeFrontH * 0.72], [L.rStake * 0.78, L.stakeFrontH * 0.92], [0, L.stakeFrontH]],
    10
  );
  const stakeRearGeo = makeLatheProfile(
    [[0, 0], [L.rStake * 1.12, 0], [L.rStake * 1.02, L.stakeRearH * 0.55], [L.rStake * 0.88, L.stakeRearH * 0.90], [0, L.stakeRearH]],
    10
  );
  const lashRingGeo = new THREE.TorusGeometry(L.rStake * 1.24, L.rTwine, 8, 14);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const isRear = sz < 0;
      const px = sx * (halfW + 0.02 * S);
      const pz = sz * (halfL + 0.02 * S);
      const stake = markNamedPart(makeMesh(`bed_stake_${tag}`, isRear ? stakeRearGeo : stakeFrontGeo, matBarkDark));
      stake.position.set(px, 0, pz);
      stake.rotation.set((rand() - 0.5) * 0.05, rand() * Math.PI, (rand() - 0.5) * 0.05);
      bedBaseGroup.add(stake);

      for (let rIdx = 0; rIdx < 2; rIdx++) {
        const lash = makeMesh(`bed_lashing_${tag}_${rIdx + 1}`, lashRingGeo, matTwine);
        lash.position.set(px, logY + (rIdx === 0 ? -0.028 * S : 0.028 * S), pz);
        lash.rotation.set(Math.PI * 0.5 + (rIdx === 0 ? 0.14 : -0.14), 0, sx * 0.12);
        bedBaseGroup.add(lash);
      }
    }
  }
  stakeFrontGeo.dispose();
  stakeRearGeo.dispose();
  lashRingGeo.dispose();

  const headRailGeo = makeTaperedTube(
    [
      [-halfW - 0.02 * S, L.stakeRearH * 0.78, -halfL - 0.02 * S],
      [0, L.stakeRearH * 0.84, -halfL - 0.035 * S],
      [halfW + 0.02 * S, L.stakeRearH * 0.78, -halfL - 0.02 * S]
    ],
    [0.036 * S, 0.042 * S, 0.036 * S],
    10, 8, { capEnds: true }
  );
  const headRail = markNamedPart(makeMesh('bed_headboard_rail', headRailGeo, matBark));
  bedBaseGroup.add(headRail);
  headRailGeo.dispose();

  const headPlaque = markNamedPart(makeMesh(
    'bed_rear_trail_plaque',
    bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.14 * S, 0.026 * S, 0.009 * S, 2, 2.5)),
    matBarkDark
  ));
  headPlaque.position.set(0, L.stakeRearH * 0.80, -halfL - 0.068 * S);
  bedBaseGroup.add(headPlaque);

  const matPlaqueDecal = makeCanvasDecal('mat_camp_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#4B321C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E6B84C';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CAMP NEST', w * 0.5, h * 0.52, w - 34);
  }, { width: 256, height: 128, roughness: 0.48, metalness: 0.12 });
  mountSurfaceDecal('bed_rear_plaque_sign', headPlaque, matPlaqueDecal, [0.27 * S, 0.105 * S], {
    face: '-z', surfaceOffset: 0.0045 * S, parent: bedBaseGroup
  });

  const moundSpecs = [
    { name: 'leaf_mound_base', r: 0.48 * S, sx: (L.bedW / (0.94 * S)), sy: 0.42, sz: 1.82, y: 0.13 * S, z: 0.0, mat: matLeafDeep, seed: 11 },
    { name: 'leaf_mound_left', r: 0.34 * S, sx: 0.86, sy: 0.46, sz: 1.68, x: -halfW * 0.34, y: 0.19 * S, z: -0.04 * S, mat: matLeafMain, seed: 23 },
    { name: 'leaf_mound_right', r: 0.34 * S, sx: 0.86, sy: 0.46, sz: 1.64, x: halfW * 0.34, y: 0.19 * S, z: 0.04 * S, mat: matLeafAlt, seed: 37 },
    { name: 'leaf_mound_head', r: 0.36 * S, sx: (L.bedW / (0.98 * S)), sy: 0.48, sz: 0.84, y: 0.21 * S, z: -halfL * 0.46, mat: matLeafMain, seed: 51 },
    { name: 'leaf_mound_foot', r: 0.35 * S, sx: (L.bedW / (1.02 * S)), sy: 0.44, sz: 0.88, y: 0.18 * S, z: halfL * 0.44, mat: matLeafAlt, seed: 67 }
  ];
  for (const ms of moundSpecs) {
    const geo = makeSmoothBlob(ms.r, {
      wSeg: 14, hSeg: 10, amp: 0.10, freq: 2.8,
      scaleX: ms.sx, scaleY: ms.sy, scaleZ: ms.sz, seed: ms.seed
    });
    const m = markNamedPart(makeMesh(ms.name, geo, ms.mat));
    m.position.set(ms.x || 0, ms.y, ms.z || 0);
    bedBaseGroup.add(m);
    geo.dispose();
  }

  const leafPts = [
    [0, -0.075 * S], [0.048 * S, -0.042 * S], [0.068 * S, 0.010 * S],
    [0.036 * S, 0.048 * S], [0, 0.095 * S], [-0.036 * S, 0.048 * S],
    [-0.068 * S, 0.010 * S], [-0.048 * S, -0.042 * S]
  ];
  const heroLeafGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(leafPts, 0.014 * S, 0.004 * S, {
    axis: 'y', cornerRadius: 0.012 * S, bevelSegments: 1
  }));
  const leafMats = [matLeafMain, matLeafAlt, matLeafDeep];
  const leafPlacements = [
    [-halfW * 0.62, 0.25 * S, -halfL * 0.58, 0.18, 0.4, -0.14],
    [halfW * 0.58, 0.26 * S, -halfL * 0.48, -0.15, 2.1, 0.16],
    [-halfW * 0.78, 0.22 * S, -halfL * 0.12, 0.22, 1.1, -0.24],
    [halfW * 0.76, 0.23 * S, -halfL * 0.08, -0.20, 3.8, 0.22],
    [-halfW * 0.45, 0.28 * S, -halfL * 0.22, 0.08, 0.8, -0.06],
    [halfW * 0.42, 0.28 * S, -halfL * 0.16, -0.10, 2.6, 0.08],
    [-halfW * 0.74, 0.21 * S, halfL * 0.24, 0.24, 4.2, -0.18],
    [halfW * 0.74, 0.22 * S, halfL * 0.28, -0.22, 1.5, 0.20],
    [-halfW * 0.56, 0.24 * S, halfL * 0.68, 0.18, 5.1, -0.12],
    [halfW * 0.54, 0.23 * S, halfL * 0.64, -0.16, 0.6, 0.14],
    [0.04 * S, 0.26 * S, halfL * 0.76, 0.22, 2.9, 0.05],
    [-halfW * 0.96, 0.14 * S, -halfL * 0.34, 0.38, 1.4, -0.42],
    [halfW * 0.96, 0.14 * S, halfL * 0.14, 0.34, 4.7, 0.44],
    [-halfW * 0.82, 0.045 * S, halfL * 0.96, 0.10, 0.9, 0.06],
    [halfW * 0.72, 0.045 * S, halfL * 1.02, -0.08, 3.2, -0.05],
    [-halfW * 0.32, 0.045 * S, -halfL * 1.04, 0.06, 2.2, 0.04]
  ];
  for (let i = 0; i < leafPlacements.length; i++) {
    const [lx, ly, lz, rx, ry, rz] = leafPlacements[i];
    const leaf = makeMesh(`bed_hero_leaf_${i + 1}`, heroLeafGeo, leafMats[i % leafMats.length]);
    leaf.position.set(lx, ly, lz);
    leaf.rotation.set(rx, ry, rz);
    const sc = 0.85 + (i % 4) * 0.14;
    leaf.scale.set(sc, 1.0, sc * 1.08);
    bedBaseGroup.add(leaf);
  }
  heroLeafGeo.dispose();

  const bolsterW = L.bedW * 0.64;
  const bolsterY = 0.33 * S;
  const bolsterZ = -halfL * 0.56;
  const bolster = markNamedPart(makeMesh(
    'bed_bolster_pillow',
    makeRoundedBox(bolsterW, 0.17 * S, 0.22 * S, 0.08 * S, 3, 2.2),
    matPillow
  ));
  bolster.position.set(0, bolsterY, bolsterZ);
  bolster.rotation.set(0.10, 0.03, 0);
  bedBaseGroup.add(bolster);

  const cinchGeo = new THREE.TorusGeometry(0.086 * S, 0.012 * S, 8, 14);
  for (const sgn of [-1, 1]) {
    const cinch = makeMesh(`bed_bolster_cinch_${sgn > 0 ? 'l' : 'r'}`, cinchGeo, matTwine);
    cinch.rotation.y = Math.PI * 0.5;
    cinch.position.set(sgn * (bolsterW * 0.36), bolsterY, bolsterZ);
    bedBaseGroup.add(cinch);
  }
  cinchGeo.dispose();

  const blanketW = L.bedW * 0.84;
  const blanketL = L.bedL * 0.44;
  const blanketMesh = markNamedPart(makeMesh(
    'bed_patchwork_blanket',
    makeCurvedPatch(blanketW, blanketL, 0.038 * S, 0.28, 0.14, { segX: 10, segY: 8 }),
    matBlanket
  ));
  blanketMesh.rotation.x = Math.PI * 0.5;
  blanketMesh.position.set(0.02 * S, 0.32 * S, halfL * 0.28);
  bedBaseGroup.add(blanketMesh);

  const blanketFold = makeMesh(
    'bed_blanket_fold_hem',
    makeRoundedBox(blanketW * 0.96, 0.048 * S, 0.12 * S, 0.022 * S, 2, 2.3),
    matLeafAlt
  );
  blanketFold.position.set(0.02 * S, 0.335 * S, halfL * 0.05);
  blanketFold.rotation.set(-0.08, 0.02, 0);
  bedBaseGroup.add(blanketFold);

  const matQuiltDecal = makeCanvasDecal('mat_blanket_quilt_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#FFF6E5';
    ctx2d.lineWidth = 6;
    ctx2d.setLineDash([12, 8]);
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.setLineDash([]);
    ctx2d.fillStyle = '#F5D487';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, 36);
    ctx2d.lineTo(w * 0.62, h * 0.5);
    ctx2d.lineTo(w * 0.5, h - 36);
    ctx2d.lineTo(w * 0.38, h * 0.5);
    ctx2d.closePath();
    ctx2d.fill();
  }, { width: 256, height: 256, roughness: 0.80, metalness: 0.02 });
  mountSurfaceDecal('bed_blanket_quilt_patch', blanketMesh, matQuiltDecal, [blanketW * 0.42, blanketL * 0.46], {
    face: '+y', surfaceOffset: 0.006 * S, conformToSurface: 'auto', parent: bedBaseGroup
  });

  const stoneGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.095 * S, {
    wSeg: 7, hSeg: 5, amp: 0.16, freq: 2.2, scaleX: 1.25, scaleY: 0.72, scaleZ: 1.05, seed: 83
  })));
  const stoneCoords = [
    [-halfW - 0.08 * S, 0.048 * S, halfL * 0.64, 1.0, 0.4],
    [-halfW - 0.12 * S, 0.036 * S, halfL * 0.44, 0.72, 1.7],
    [halfW + 0.09 * S, 0.046 * S, -halfL * 0.58, 0.95, 2.5]
  ];
  for (let i = 0; i < stoneCoords.length; i++) {
    const [sx, sy, sz, sc, ry] = stoneCoords[i];
    const st = makeMesh(`bed_corner_stone_${i + 1}`, stoneGeo, matStone);
    st.position.set(sx, sy, sz);
    st.rotation.y = ry;
    st.scale.setScalar(sc);
    bedBaseGroup.add(st);
  }
  stoneGeo.dispose();

  const emberStone = markNamedPart(makeMesh(
    'bed_ember_rune_stone',
    bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.042 * S, 0))),
    matGlow, false
  ));
  emberStone.position.set(halfW + 0.09 * S, 0.11 * S, -halfL * 0.58);
  emberStone.rotation.set(0.25, 0.6, 0.18);
  bedBaseGroup.add(emberStone);

  const stemGeo = makeLatheProfile([[0, 0], [0.018 * S, 0], [0.014 * S, 0.055 * S], [0.012 * S, 0.085 * S], [0, 0.085 * S]], 8);
  const capGeo = makeLatheProfile([[0, 0.072 * S], [0.052 * S, 0.074 * S], [0.044 * S, 0.105 * S], [0.018 * S, 0.122 * S], [0, 0.126 * S]], 10);
  for (const [mIdx, mx, mz, mSc] of [[1, halfW + 0.11 * S, halfL * 0.72, 1.0], [2, halfW + 0.04 * S, halfL * 0.84, 0.72]]) {
    const stem = makeMesh(`bed_toadstool_stem_${mIdx}`, stemGeo, matTwine);
    stem.position.set(mx, 0, mz);
    stem.scale.setScalar(mSc);
    const cap = makeMesh(`bed_toadstool_cap_${mIdx}`, capGeo, matMushroomCap);
    cap.position.set(mx, 0, mz);
    cap.scale.setScalar(mSc);
    bedBaseGroup.add(stem, cap);
  }
  stemGeo.dispose();
  capGeo.dispose();

  if (hasLeafCanopy) {
    const canopyGroup = makeGroup('leaf_canopy_group');
    animGroup.add(canopyGroup);

    const archGeo = makeTaperedTube(
      [
        [-halfW - 0.02 * S, L.stakeRearH * 0.76, -halfL - 0.02 * S],
        [-halfW * 0.72, L.canopyH * 0.90, -halfL * 0.74],
        [0, L.canopyH, -halfL * 0.58],
        [halfW * 0.72, L.canopyH * 0.90, -halfL * 0.74],
        [halfW + 0.02 * S, L.stakeRearH * 0.76, -halfL - 0.02 * S]
      ],
      [0.036 * S, 0.030 * S, 0.026 * S, 0.030 * S, 0.036 * S],
      16, 8, { capEnds: true }
    );
    const archMesh = markNamedPart(makeMesh('canopy_sapling_arch', archGeo, matBark));
    canopyGroup.add(archMesh);
    archGeo.dispose();

    makeStrutBetween('canopy_brace_l', [-halfW * 0.84, L.stakeRearH * 0.88, -halfL * 0.88], [-halfW * 0.38, L.canopyH * 0.95, -halfL * 0.42], 0.016 * S, matBarkDark, { parent: canopyGroup });
    makeStrutBetween('canopy_brace_r', [halfW * 0.84, L.stakeRearH * 0.88, -halfL * 0.88], [halfW * 0.38, L.canopyH * 0.95, -halfL * 0.42], 0.016 * S, matBarkDark, { parent: canopyGroup });

    const frondPts = [
      [0, 0], [0.095 * S, 0.08 * S], [0.135 * S, 0.24 * S],
      [0.085 * S, 0.40 * S], [0, 0.50 * S], [-0.085 * S, 0.40 * S],
      [-0.135 * S, 0.24 * S], [-0.095 * S, 0.08 * S]
    ];
    const frondGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(frondPts, 0.016 * S, 0.005 * S, {
      axis: 'y', cornerRadius: 0.016 * S, bevelSegments: 1
    }));
    const frondSpecs = [
      [-halfW * 0.62, L.canopyH * 0.88, -halfL * 0.74, 0.34, -0.45, 0.26, 0],
      [-halfW * 0.32, L.canopyH * 0.96, -halfL * 0.66, 0.24, -0.18, 0.12, 1],
      [0, L.canopyH * 1.00, -halfL * 0.62, 0.20, 0.0, 0.0, 2],
      [halfW * 0.32, L.canopyH * 0.96, -halfL * 0.66, 0.24, 0.18, -0.12, 1],
      [halfW * 0.62, L.canopyH * 0.88, -halfL * 0.74, 0.34, 0.45, -0.26, 0],
      [-halfW * 0.42, L.canopyH * 0.92, -halfL * 0.72, -0.42, 2.75, -0.16, 1],
      [0, L.canopyH * 0.98, -halfL * 0.68, -0.46, Math.PI, 0.0, 0],
      [halfW * 0.42, L.canopyH * 0.92, -halfL * 0.72, -0.42, -2.75, 0.16, 2]
    ];
    for (let i = 0; i < frondSpecs.length; i++) {
      const [fx, fy, fz, rx, ry, rz, mIdx] = frondSpecs[i];
      const frond = makeMesh(`canopy_frond_${i + 1}`, frondGeo, leafMats[mIdx]);
      frond.position.set(fx, fy, fz);
      frond.rotation.set(rx, ry, rz);
      canopyGroup.add(frond);
    }
    frondGeo.dispose();

    addAutoCollider(canopyGroup, { name: 'col_leaf_bed_canopy', type: 'box', parentNode: animGroup, layer: 'foliage' });
  }

  if (hasFireflyLantern) {
    const lanternGroup = makeGroup('firefly_lantern_group');
    animGroup.add(lanternGroup);

    const postX = -halfW - 0.02 * S;
    const postZ = -halfL - 0.02 * S;
    const hookTopY = L.stakeRearH + 0.36 * S;
    const hangX = postX - 0.16 * S;
    const hangZ = postZ + 0.20 * S;

    const hookBranchGeo = makeTaperedTube(
      [
        [postX, L.stakeRearH * 0.68, postZ],
        [postX - 0.04 * S, hookTopY * 0.92, postZ + 0.05 * S],
        [postX - 0.10 * S, hookTopY + 0.03 * S, postZ + 0.13 * S],
        [hangX, hookTopY - 0.02 * S, hangZ]
      ],
      [0.032 * S, 0.026 * S, 0.020 * S, 0.015 * S],
      10, 8, { capEnds: true }
    );
    const hookBranch = markNamedPart(makeMesh('lantern_hook_branch', hookBranchGeo, matBarkDark));
    lanternGroup.add(hookBranch);
    hookBranchGeo.dispose();

    const bailRing = makeMesh('lantern_bail_ring', new THREE.TorusGeometry(0.024 * S, 0.006 * S, 6, 12), matBrass);
    bailRing.position.set(hangX, hookTopY - 0.042 * S, hangZ);
    lanternGroup.add(bailRing);

    const lanTopY = hookTopY - 0.064 * S;
    const lanBotY = lanTopY - 0.19 * S;

    const lanCapGeo = makeLatheProfile(
      [[0, 0.052 * S], [0.024 * S, 0.048 * S], [L.rLantern * 1.12, 0.010 * S], [L.rLantern * 1.12, 0], [0, 0]],
      10
    );
    const lanCap = markNamedPart(makeMesh('lantern_brass_cap', lanCapGeo, matBrass));
    lanCap.position.set(hangX, lanTopY - 0.046 * S, hangZ);
    lanternGroup.add(lanCap);
    lanCapGeo.dispose();

    const lanBaseGeo = makeLatheProfile(
      [[0, 0], [L.rLantern * 1.05, 0], [L.rLantern * 1.08, 0.028 * S], [0, 0.028 * S]],
      10
    );
    const lanBase = makeMesh('lantern_brass_base', lanBaseGeo, matBrass);
    lanBase.position.set(hangX, lanBotY, hangZ);
    lanternGroup.add(lanBase);
    lanBaseGeo.dispose();

    const lanGlassGeo = makeLatheProfile(
      [[0, 0.024 * S], [L.rLantern * 0.84, 0.024 * S], [L.rLantern * 0.94, 0.088 * S], [L.rLantern * 0.84, 0.146 * S], [0, 0.146 * S]],
      12
    );
    const lanGlass = markNamedPart(makeMesh('lantern_glass_globe', lanGlassGeo, matGlass, false));
    lanGlass.position.set(hangX, lanBotY, hangZ);
    lanternGroup.add(lanGlass);
    lanGlassGeo.dispose();

    const fireflyCore = markNamedPart(makeMesh('lantern_firefly_core', new THREE.SphereGeometry(0.032 * S, 10, 8), matGlow, false));
    fireflyCore.position.set(hangX, lanBotY + 0.086 * S, hangZ);
    lanternGroup.add(fireflyCore);

    for (let c = 0; c < 3; c++) {
      const ang = (c / 3) * Math.PI * 2 + 0.4;
      const cx = hangX + Math.cos(ang) * L.rLantern * 0.98;
      const cz = hangZ + Math.sin(ang) * L.rLantern * 0.98;
      makeStrutBetween(`lantern_cage_rib_${c + 1}`, [cx, lanBotY + 0.02 * S, cz], [cx, lanTopY - 0.04 * S, cz], 0.0055 * S, matBrass, { parent: lanternGroup, embed: 0.008 * S });
    }
  }

  addSocket('top_stack', animGroup, [0, L.moundTopY, 0.06 * S], [0, 0, 0], {
    accepts: ['character_rider', 'prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [halfW + 0.22 * S, 0, -halfL * 0.24], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(bedBaseGroup, {
    name: 'col_leaf_bed_base',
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