// Asset: wooden_beach_sign | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Stylized Vinyl-Chibi Directional Wooden Beach Sign with Nautical Brass Lantern & Sand Base

export const meta = {
  id: 'wooden_beach_sign',
  name: 'Wooden Beach Sign',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.78,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'wayfinding_signage', 'ambient_light_source', 'customizable_colorway'],
  sceneTags: ['beach', 'sign', 'signpost', 'wooden', 'coastal', 'tropical', 'lantern', 'wayfinding'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top finial cap of the wooden signpost for perching seabirds or small props',
    slot_1: 'Upper crossbar hook for hanging lanterns, chimes, or coastal tokens',
    front_entry: 'Ground spot in front of the sand mound for beach scatter or luggage'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'sunbleached_driftwood',
      options: ['sunbleached_driftwood', 'tropical_tiki', 'coastal_painted']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    postHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.55,
      min: 2.0,
      max: 3.3,
      step: 0.1
    },
    signCount: {
      type: 'integer',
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
      label: 'Sunbleached Beach Sign',
      values: { colorway: 'sunbleached_driftwood', accentColor: '', postHeight: 2.55, signCount: 3, hasLantern: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Surf Marker',
      values: { colorway: 'coastal_painted', accentColor: '', postHeight: 2.0, signCount: 2, hasLantern: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Tiki Wayfinder',
      values: { colorway: 'tropical_tiki', accentColor: '', postHeight: 3.3, signCount: 4, hasLantern: true, nightMode: false, scale: 1.2 }
    },
    night_or_state: {
      label: 'Twilight Pier Lantern Sign',
      values: { colorway: 'tropical_tiki', accentColor: '#FF9E2C', postHeight: 2.7, signCount: 3, hasLantern: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Painted Quad-Plank Post',
      values: { colorway: 'coastal_painted', accentColor: '#00E5FF', postHeight: 2.4, signCount: 4, hasLantern: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'striped_beach_umbrella',
    'wooden_surfboard_rack',
    'tiki_bamboo_torch',
    'coastal_lifebuoy_post'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    mountPivotAtLocal, makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeSmoothBlob, makeGroundFoliageClump, wrapRibbonOnSurface,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['sunbleached_driftwood', 'tropical_tiki', 'coastal_painted'], 'sunbleached_driftwood');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const postHeight = clamp(options.postHeight, 2.0, 3.3, 2.55);
  const signCount = clampInt(options.signCount, 2, 4, 3);
  const hasLantern = options.hasLantern !== undefined ? Boolean(options.hasLantern) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, postHeight, signCount, hasLantern, nightMode, scale: scaleVal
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
    sunbleached_driftwood: {
      post: '#A88968', plankA: '#C7A984', plankB: '#7FB5B8', plankC: '#E28B6B',
      sand: '#E4C68D', rope: '#C8A977', brass: '#D4A24C', iron: '#3E4652',
      starfish: '#E86A58', grass: '#5A9E52', glow: '#FF9E2C', textDark: '#3A2616', textLight: '#FFF6E5'
    },
    tropical_tiki: {
      post: '#7D4E2B', plankA: '#9C6B3F', plankB: '#D98E38', plankC: '#3B8C5A',
      sand: '#DFBC7D', rope: '#B8955E', brass: '#E0AA43', iron: '#3A3532',
      starfish: '#F05D4E', grass: '#478E45', glow: '#FF9E2C', textDark: '#2E1A0C', textLight: '#FFF6E5'
    },
    coastal_painted: {
      post: '#D9D2C5', plankA: '#3B8CC4', plankB: '#F2EDE2', plankC: '#E26D5C',
      sand: '#E8CFA0', rope: '#C9AE7E', brass: '#D4A24C', iron: '#3D4854',
      starfish: '#FF8A65', grass: '#63A85A', glow: '#00E5FF', textDark: '#1F3A52', textLight: '#FFFDF7'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.sunbleached_driftwood;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const H = postHeight * S;
  const rPost = 0.088 * S;
  const postW = rPost * 2.0;
  const moundH = 0.14 * S;
  const rMound = 0.44 * S;
  const plankStartY = H * 0.44;
  const plankStepY = Math.min(0.32 * S, (H * 0.44) / Math.max(2, signCount));
  const plankW = 0.94 * S;
  const plankH = 0.21 * S;
  const plankD = 0.044 * S;
  const armY = H - 0.18 * S;
  const armLen = 0.56 * S;
  const lanternDrop = 0.11 * S;
  const lanternH = 0.30 * S;
  const rLantern = 0.095 * S;

  const L = strictLayout({
    S, H, rPost, postW, moundH, rMound,
    plankStartY, plankStepY, plankW, plankH, plankD,
    armY, armLen, lanternDrop, lanternH, rLantern,
    signCount, hasLantern
  });

  const smoothVal = roleProfile.smoothness || 2.35;

  const matPost = makeMat('mat_sign_post', 'wood_natural', {
    color: pal.post, roughness: 0.78, metalness: 0.02, weathering: 'subtle'
  });
  const matPlankA = makeMat('mat_plank_a', 'wood_natural', {
    color: pal.plankA, roughness: 0.74, metalness: 0.02, weathering: 'subtle'
  });
  const matPlankB = makeMat('mat_plank_b', 'primary_surface', {
    color: pal.plankB, roughness: 0.56, metalness: 0.03, microTexture: true, microKind: 'wood'
  });
  const matPlankC = makeMat('mat_plank_c', 'secondary_trim', {
    color: pal.plankC, roughness: 0.58, metalness: 0.03, microTexture: true, microKind: 'wood'
  });
  const matSand = makeMat('mat_beach_sand', 'stone_mineral', {
    color: pal.sand, roughness: 0.90, metalness: 0.0, aoMode: 'warm'
  });
  const matPebble = makeMat('mat_beach_pebble', 'stone_mineral', {
    color: '#9BA3AD', roughness: 0.86, metalness: 0.02
  });
  const matRope = makeMat('mat_hemp_rope', 'cloth_accent', {
    color: pal.rope, roughness: 0.86, metalness: 0.02, microTexture: true, microKind: 'woven_basket'
  });
  const matBrass = makeMat('mat_nautical_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_forged_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.86
  });
  const matStarfish = makeMat('mat_coral_starfish', 'organic_skin', {
    color: pal.starfish, roughness: 0.48, metalness: 0.02
  });
  const matGrass = makeMat('mat_sea_grass', 'cloth_accent', {
    color: pal.grass, roughness: 0.72, metalness: 0.02, side: THREE.DoubleSide
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#D8F2FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_lantern_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.20,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.sunbleached_driftwood;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_sign_post) matByName.mat_sign_post.color.set(p.post);
    if (matByName.mat_plank_a) matByName.mat_plank_a.color.set(p.plankA);
    if (matByName.mat_plank_b) matByName.mat_plank_b.color.set(p.plankB);
    if (matByName.mat_plank_c) matByName.mat_plank_c.color.set(p.plankC);
    if (matByName.mat_beach_sand) matByName.mat_beach_sand.color.set(p.sand);
    if (matByName.mat_hemp_rope) matByName.mat_hemp_rope.color.set(p.rope);
    if (matByName.mat_nautical_brass) matByName.mat_nautical_brass.color.set(p.brass);
    if (matByName.mat_forged_iron) matByName.mat_forged_iron.color.set(p.iron);
    if (matByName.mat_coral_starfish) matByName.mat_coral_starfish.color.set(p.starfish);
    if (matByName.mat_sea_grass) matByName.mat_sea_grass.color.set(p.grass);
    if (matByName.mat_lantern_glow) {
      matByName.mat_lantern_glow.color.set(gHex);
      setDayEmissive(matByName.mat_lantern_glow, gHex, 0.20);
      setNightEmissive(matByName.mat_lantern_glow, gHex, 1.55);
    }
  });

  // 1. Sand Mound Base + Coastal Diorama Scatter (guaranteed y >= 0, zero floor lift)
  const sandGeo = makeLatheProfile([
    [0, 0],
    [L.rMound, 0],
    [L.rMound * 0.94, L.moundH * 0.35],
    [L.rMound * 0.68, L.moundH * 0.78],
    [L.rMound * 0.34, L.moundH],
    [0, L.moundH]
  ], 18, [1.06, 1.0, 0.96], 45);
  const sandMesh = markNamedPart(makeMesh('sand_base_mound', sandGeo, matSand));
  sandMesh.position.set(0, 0, 0);
  animGroup.add(sandMesh);
  sandGeo.dispose();

  const pebbleSpecs = [
    [-0.25 * S, 0.045 * S, 0.20 * S, 0.072 * S, 1.25, 0.62, 0.95, 3],
    [0.26 * S, 0.042 * S, 0.16 * S, 0.064 * S, 1.15, 0.58, 1.05, 9],
    [-0.18 * S, 0.048 * S, -0.24 * S, 0.068 * S, 1.10, 0.65, 0.92, 15],
    [0.21 * S, 0.040 * S, -0.21 * S, 0.056 * S, 1.20, 0.55, 0.88, 21]
  ];
  for (const [idx, [px, py, pz, rPeb, sx, sy, sz, pSeed]] of pebbleSpecs.entries()) {
    const pebGeo = makeSmoothBlob(rPeb, { wSeg: 10, hSeg: 7, amp: 0.12, freq: 2.6, scaleX: sx, scaleY: sy, scaleZ: sz, seed: pSeed });
    const peb = makeMesh(`beach_pebble_${idx + 1}`, pebGeo, matPebble);
    peb.position.set(px, py, pz);
    peb.rotation.set(0, rand() * Math.PI, 0);
    animGroup.add(peb);
    pebGeo.dispose();
  }

  // Stylized 5-point beach starfish resting on front-right sand slope
  const starPts = [];
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * Math.PI * 2 - Math.PI * 0.5;
    const rad = (i % 2 === 0 ? 0.092 : 0.038) * S;
    starPts.push([Math.cos(a) * rad, Math.sin(a) * rad]);
  }
  const starGeo = makeBeveledExtrude(starPts, 0.022 * S, 0.008 * S, { axis: 'y', cornerRadius: 0.006 * S, bevelSegments: 2 });
  const starfish = markNamedPart(makeMesh('beach_starfish', starGeo, matStarfish));
  starfish.position.set(0.22 * S, L.moundH * 0.54, 0.23 * S);
  starfish.rotation.set(0.26, -0.35, -0.22);
  animGroup.add(starfish);
  starGeo.dispose();

  // Coastal sea-grass clumps embedded around the sand mound
  for (const [gIdx, [gx, gz, rotY]] of [
    [-0.27 * S, -0.14 * S, 0.4],
    [0.28 * S, -0.09 * S, -1.1],
    [-0.12 * S, 0.27 * S, 2.2]
  ].entries()) {
    const clump = makeGroundFoliageClump(`sea_grass_clump_${gIdx + 1}`, matGrass, {
      blades: 5, width: 0.034 * S, height: 0.24 * S, tiltDeg: 24
    });
    clump.position.set(gx, L.moundH * 0.38, gz);
    clump.rotation.y = rotY;
    animGroup.add(clump);
  }

  // 2. Main Sculpted Timber Post + Chamfered Cap + Rope Collar
  const postGeo = makeRoundedBox(L.postW, L.H, L.postW, 0.026 * S, {
    segments: 2, smoothness: smoothVal, taper: 0.86, taperAnchor: 'bottom'
  });
  const postMesh = markNamedPart(makeMesh('sign_main_post', postGeo, matPost));
  postMesh.position.set(0, L.H * 0.5 + 0.02 * S, 0);
  animGroup.add(postMesh);
  postGeo.dispose();

  // Base iron reinforcement collar around post entry into sand
  const baseCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW * 1.18, 0.075 * S, L.postW * 1.18, 0.014 * S, 2, 2.5));
  const baseCollar = markNamedPart(makeMesh('post_base_collar', baseCollarGeo, matIron));
  baseCollar.position.set(0, L.moundH + 0.018 * S, 0);
  animGroup.add(baseCollar);
  baseCollarGeo.dispose();

  // Hemp rope wrapping near lower post
  const ropeBaseGeo = wrapRibbonOnSurface(L.rPost * 1.05, L.moundH + 0.06 * S, L.moundH + 0.24 * S, {
    turns: 4.5, samples: 48, thickness: 0.016 * S, width: 0.024 * S, embed: 0.004 * S, profile: 'round'
  });
  const ropeBase = markNamedPart(makeMesh('post_rope_lashing', ropeBaseGeo, matRope));
  animGroup.add(ropeBase);
  ropeBaseGeo.dispose();

  // Top weathered cap & nautical brass finial + subtle sea-glass night stud
  const capW = L.postW * 1.16;
  const capH = 0.072 * S;
  const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(capW, capH, capW, 0.018 * S, {
    segments: 2, smoothness: 2.3, taper: 0.78, taperAnchor: 'bottom'
  }));
  const capMesh = markNamedPart(makeMesh('post_top_cap', capGeo, matPost));
  capMesh.position.set(0, L.H + capH * 0.38, 0);
  animGroup.add(capMesh);
  capGeo.dispose();

  const finialGeo = makeLatheProfile([
    [0, 0],
    [0.052 * S, 0],
    [0.056 * S, 0.018 * S],
    [0.028 * S, 0.042 * S],
    [0.044 * S, 0.088 * S],
    [0.032 * S, 0.125 * S],
    [0, 0.145 * S]
  ], 14, null, 40);
  const finialMesh = markNamedPart(makeMesh('post_brass_finial', finialGeo, matBrass));
  finialMesh.position.set(0, L.H + capH * 0.78, 0);
  animGroup.add(finialMesh);
  finialGeo.dispose();

  // Small bioluminescent sea-glass beacon stud on finial collar (keeps nightMode alive even when hasLantern is false)
  const studGeo = new THREE.SphereGeometry(0.018 * S, 10, 8);
  const studMesh = makeMesh('finial_beacon_stud', studGeo, matGlow, false);
  studMesh.position.set(0, L.H + capH * 0.78 + 0.095 * S, 0.036 * S);
  animGroup.add(studMesh);
  studGeo.dispose();

  // 3. Directional Arrow Wooden Planks + Back Cleats + Iron Bolts + Front Typography Decals
  const plankLabels = [
    { text: 'SURF BAY', sub: '120m', dir: 1, mat: matPlankA, bg: pal.plankA, fg: pal.textDark },
    { text: 'LAGOON', sub: '250m', dir: -1, mat: matPlankB, bg: pal.plankB, fg: pal.textLight },
    { text: 'TIKI BAR', sub: '80m', dir: 1, mat: matPlankC, bg: pal.plankC, fg: pal.textLight },
    { text: 'SUNSET PIER', sub: '400m', dir: -1, mat: matPlankA, bg: pal.plankA, fg: pal.textDark }
  ];

  const boltGeo = new THREE.SphereGeometry(0.014 * S, 8, 6);
  const cleatGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW * 1.42, L.plankH * 0.76, 0.036 * S, 0.008 * S, 1, 2.6));

  for (let i = 0; i < L.signCount; i++) {
    const spec = plankLabels[i % plankLabels.length];
    const dir = spec.dir;
    const py = L.plankStartY + i * L.plankStepY;
    const halfH = L.plankH * 0.5;
    const tailX = -dir * L.plankW * 0.36;
    const neckX = dir * L.plankW * 0.44;
    const tipX = dir * L.plankW * 0.64;

    const arrowPts = dir > 0
      ? [
          [tailX, -halfH],
          [neckX, -halfH * 0.96],
          [tipX, 0],
          [neckX, halfH * 0.96],
          [tailX, halfH]
        ]
      : [
          [tailX, halfH],
          [neckX, halfH * 0.96],
          [tipX, 0],
          [neckX, -halfH * 0.96],
          [tailX, -halfH]
        ];

    const plankGeo = makeBeveledExtrude(arrowPts, L.plankD, 0.009 * S, {
      axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2
    });
    const plankMesh = markNamedPart(makeMesh(`sign_plank_${i + 1}`, plankGeo, spec.mat));
    const microRoll = ((i % 2 === 0 ? 1 : -1) * 0.042) + (rand() - 0.5) * 0.025;
    const microYaw = (rand() - 0.5) * 0.08;
    plankMesh.position.set(dir * 0.06 * S, py, L.rPost * 0.92 + L.plankD * 0.42);
    plankMesh.rotation.set(0, microYaw, microRoll);
    animGroup.add(plankMesh);
    plankGeo.dispose();

    // Front typography decal mounted cleanly within the rectangular plank body (away from arrow tip)
    const decalMat = makeCanvasDecal(`mat_sign_decal_${i + 1}`, (ctx2d, w, h) => {
      ctx2d.clearRect(0, 0, w, h);
      ctx2d.strokeStyle = spec.fg;
      ctx2d.globalAlpha = 0.35;
      ctx2d.lineWidth = 4;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.globalAlpha = 1.0;
      ctx2d.fillStyle = spec.fg;
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.font = 'bold 54px sans-serif';
      ctx2d.fillText(spec.text, w * 0.5, h * 0.42, w - 44);
      ctx2d.font = 'bold 26px sans-serif';
      ctx2d.fillText(spec.sub, w * 0.5, h * 0.76, w - 56);
    }, { width: 512, height: 160, roughness: 0.55, metalness: 0.02 });

    mountSurfaceDecal(`sign_text_${i + 1}`, plankMesh, decalMat, [L.plankW * 0.64, L.plankH * 0.74], {
      face: '+z',
      offsetUV: [-dir * L.plankW * 0.08, 0],
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    // Twin forged iron bolts securing plank to post
    for (const by of [-L.plankH * 0.24, L.plankH * 0.24]) {
      const bolt = makeMesh(`plank_bolt_${i + 1}_${by > 0 ? 't' : 'b'}`, boltGeo, matIron);
      bolt.position.set(0, py + by, L.rPost * 0.92 + L.plankD + 0.004 * S);
      animGroup.add(bolt);
    }

    // Backside reinforcement cleat & rear bolt on -Z (4-view back_34 polish)
    const cleat = makeMesh(`plank_back_cleat_${i + 1}`, cleatGeo, matPost);
    cleat.position.set(0, py, -L.rPost * 0.88 - 0.012 * S);
    animGroup.add(cleat);

    const rearBolt = makeMesh(`plank_rear_bolt_${i + 1}`, boltGeo, matIron);
    rearBolt.position.set(0, py, -L.rPost * 0.88 - 0.030 * S);
    animGroup.add(rearBolt);
  }
  boltGeo.dispose();
  cleatGeo.dispose();

  // Backside utility peg & coiled mooring rope loop (back_34 focal accent)
  const pegPosY = L.plankStartY - 0.26 * S;
  const peg = makeStrutBetween('back_rope_peg', [0, pegPosY, -L.rPost * 0.65], [0, pegPosY + 0.02 * S, -L.rPost - 0.085 * S], [0.018 * S, 0.014 * S], matBrass, {
    embed: 0.012 * S, parent: animGroup
  });
  markNamedPart(peg);

  const ropeLoopGeo = new THREE.TorusGeometry(0.085 * S, 0.016 * S, 8, 18);
  const ropeLoop = markNamedPart(makeMesh('back_mooring_rope_loop', ropeLoopGeo, matRope));
  ropeLoop.position.set(0, pegPosY - 0.072 * S, -L.rPost - 0.052 * S);
  ropeLoop.rotation.set(0.12, 0, 0.06);
  animGroup.add(ropeLoop);
  ropeLoopGeo.dispose();

  // 4. Optional Cantilevered Crossbar Arm + Hanging Nautical Brass Lantern
  if (L.hasLantern) {
    const armGeo = makeTaperedTube([
      [-L.rPost * 0.55, L.armY, 0],
      [L.armLen * 0.45, L.armY + 0.025 * S, 0],
      [L.armLen, L.armY + 0.01 * S, 0]
    ], [0.044 * S, 0.038 * S, 0.032 * S], 12, 8, { capEnds: true });
    const armMesh = markNamedPart(makeMesh('lantern_crossbar_arm', armGeo, matPost));
    animGroup.add(armMesh);
    armGeo.dispose();

    // Diagonal structural timber brace embedded into post & arm
    const brace = makeStrutBetween(
      'lantern_arm_brace',
      [L.rPost * 0.62, L.armY - 0.28 * S, 0],
      [L.armLen * 0.62, L.armY + 0.008 * S, 0],
      [0.026 * S, 0.024 * S],
      matPost,
      { embed: 0.022 * S, parent: animGroup }
    );
    markNamedPart(brace);

    // Rope lashing binding crossbar to main post
    const armRopeGeo = wrapRibbonOnSurface(L.rPost * 1.02, L.armY - 0.08 * S, L.armY + 0.08 * S, {
      turns: 3.5, samples: 36, thickness: 0.014 * S, width: 0.022 * S, embed: 0.004 * S, profile: 'round'
    });
    const armRope = makeMesh('arm_joint_rope', armRopeGeo, matRope);
    animGroup.add(armRope);
    armRopeGeo.dispose();

    // Brass end cap + hanging eye ring on crossbar tip
    const hookRingGeo = new THREE.TorusGeometry(0.026 * S, 0.008 * S, 8, 12);
    const hookRing = makeMesh('lantern_hook_ring', hookRingGeo, matBrass);
    hookRing.position.set(L.armLen - 0.045 * S, L.armY - 0.022 * S, 0);
    animGroup.add(hookRing);
    hookRingGeo.dispose();

    // Zeroed hanging lantern pivot with gentle coastal breeze idleMotion
    const lanternPivot = markNamedPart(mountPivotAtLocal('lantern_pivot', animGroup, [L.armLen - 0.045 * S, L.armY - 0.038 * S, 0], {
      role: 'hanging_sway',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x', 'z'],
      limitsDeg: { x: [-18, 18], z: [-18, 18] },
      idleMotion: { swayAmpDeg: 3.5, swayHz: 0.42 }
    }));

    // Twin interlocking chain links bridging crossbar hook to lantern bail (zero floating!)
    const chainStrut = makeStrutBetween('lantern_chain_link', [0, 0.012 * S, 0], [0, -L.lanternDrop - 0.014 * S, 0], 0.009 * S, matIron, {
      embed: 0.008 * S, parent: lanternPivot
    });
    markNamedPart(chainStrut);

    const hoodTopY = -L.lanternDrop;
    const hoodGeo = makeLatheProfile([
      [0, 0],
      [L.rLantern * 1.18, 0],
      [L.rLantern * 1.08, 0.026 * S],
      [L.rLantern * 0.62, 0.072 * S],
      [L.rLantern * 0.30, 0.105 * S],
      [0, 0.118 * S]
    ], 14, null, 38);
    const hoodMesh = markNamedPart(makeMesh('lantern_brass_hood', hoodGeo, matBrass));
    hoodMesh.position.set(0, hoodTopY - 0.095 * S, 0);
    lanternPivot.add(hoodMesh);
    hoodGeo.dispose();

    const baseDishY = hoodTopY - 0.095 * S - L.lanternH * 0.62;
    const dishGeo = makeLatheProfile([
      [0, 0],
      [L.rLantern * 0.56, 0],
      [L.rLantern * 1.02, 0.024 * S],
      [L.rLantern * 1.06, 0.052 * S],
      [0, 0.052 * S]
    ], 14, null, 38);
    const dishMesh = markNamedPart(makeMesh('lantern_brass_base', dishGeo, matBrass));
    dishMesh.position.set(0, baseDishY - 0.048 * S, 0);
    lanternPivot.add(dishMesh);
    dishGeo.dispose();

    // 4 protective brass cage bars connecting hood and base dish
    const cageH = (hoodTopY - 0.095 * S) - (baseDishY + 0.002 * S);
    for (let c = 0; c < 4; c++) {
      const ang = (c / 4) * Math.PI * 2 + Math.PI * 0.25;
      const cx = Math.cos(ang) * L.rLantern * 0.94;
      const cz = Math.sin(ang) * L.rLantern * 0.94;
      makeStrutBetween(`lantern_cage_bar_${c + 1}`, [cx, baseDishY, cz], [cx, baseDishY + cageH, cz], 0.0075 * S, matBrass, {
        embed: 0.012 * S, parent: lanternPivot
      });
    }

    // Inner glowing flame core (opaque emissive_core)
    const flameGeo = makeLatheProfile([
      [0, 0],
      [L.rLantern * 0.34, 0.015 * S],
      [L.rLantern * 0.40, 0.055 * S],
      [L.rLantern * 0.22, 0.105 * S],
      [0, 0.135 * S]
    ], 12, null, 45);
    const flameMesh = markNamedPart(makeMesh('lantern_flame_core', flameGeo, matGlow, false));
    flameMesh.position.set(0, baseDishY + 0.015 * S, 0);
    lanternPivot.add(flameMesh);
    flameGeo.dispose();

    // Outer closed glass lantern globe (FrontSide, depthWrite: false)
    const globeGeo = makeLatheProfile([
      [0, 0],
      [L.rLantern * 0.72, 0],
      [L.rLantern * 0.84, cageH * 0.50],
      [L.rLantern * 0.72, cageH],
      [0, cageH]
    ], 14, null, 45);
    const globeMesh = markNamedPart(makeMesh('lantern_glass_globe', globeGeo, matGlass, false));
    globeMesh.position.set(0, baseDishY + 0.002 * S, 0);
    lanternPivot.add(globeMesh);
    globeGeo.dispose();
  }

  // 5. Standard Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0, L.H + capH * 0.78 + 0.145 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [L.hasLantern ? L.armLen - 0.045 * S : L.rPost + 0.08 * S, L.armY - 0.03 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('front_entry', animGroup, [0, 0, L.rMound + 0.14 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([sandMesh, postMesh, capMesh], {
    name: 'col_sign_post',
    type: 'capsule',
    axis: 'y',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(animGroup, {
    name: 'col_sign_bounds',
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