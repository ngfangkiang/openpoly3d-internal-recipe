// Asset: coral_encrusted_skull | Pack: underwater | OpenPoly3D V1.0 Recipe
// Sculpted vinyl-chibi sunken skull encrusted with branching staghorn coral, tube sponges, barnacles, kelp, and pirate gold.
// Rig: static_diorama | Bottom-only seabed plinth alignment | Day/Night bioluminescent polyps & pearl.

export const meta = {
  id: 'coral_encrusted_skull',
  name: 'Coral Encrusted Skull',
  pack: 'underwater',
  archetype: 'nature_structure',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.56,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'underwater_relic', 'biome_scatter', 'customizable_colorway'],
  sceneTags: ['underwater', 'coral', 'skull', 'reef', 'pirate', 'relic', 'ocean', 'scatter'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_crown: 'Top center of skull cranium for mounting candles, sea anemones, or small props',
    jaw_relic: 'Inside open jaw sand nest for a glowing pearl or small loot pickup',
    front_entry: 'Front seabed anchor facing +Z for diorama alignment'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'sunlit_reef',
      options: ['sunlit_reef', 'abyssal_biolum', 'sunken_pirate']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    skullScale: {
      type: 'number',
      group: 'proportion',
      default: 0.78,
      min: 0.55,
      max: 1.10,
      step: 0.05
    },
    coralDensity: {
      type: 'select',
      group: 'structure',
      default: 'lush',
      options: ['sparse', 'lush', 'overgrown']
    },
    hasSunkenGold: {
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Sunlit Reef Relic',
      values: { colorway: 'sunlit_reef', accentColor: '', skullScale: 0.78, coralDensity: 'lush', hasSunkenGold: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Sparse Bleached Skull',
      values: { colorway: 'sunken_pirate', accentColor: '', skullScale: 0.55, coralDensity: 'sparse', hasSunkenGold: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Overgrown Coral Giant',
      values: { colorway: 'sunlit_reef', accentColor: '', skullScale: 1.05, coralDensity: 'overgrown', hasSunkenGold: true, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Abyssal Bioluminescent Skull',
      values: { colorway: 'abyssal_biolum', accentColor: '#00E5FF', skullScale: 0.85, coralDensity: 'overgrown', hasSunkenGold: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Pirate Hoard Monolith',
      values: { colorway: 'sunken_pirate', accentColor: '#FF9E2C', skullScale: 0.95, coralDensity: 'sparse', hasSunkenGold: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'sunken_pirate_anchor',
    'bioluminescent_coral_arch',
    'barnacle_treasure_chest',
    'giant_pearl_clam'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferWorldTerrainRoleProfile,
    makeGroup, makeMat, makeMesh,
    makeRoundedBox, makeSmoothBlob, makeImplicitBlob, makeTaperedTube,
    makeLatheProfile, makeCurvedPatch, makeSubdividedSheet,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['sunlit_reef', 'abyssal_biolum', 'sunken_pirate'], 'sunlit_reef');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const skullScale = clamp(options.skullScale, 0.55, 1.10, 0.78);
  const coralDensity = pick(options.coralDensity, ['sparse', 'lush', 'overgrown'], 'lush');
  const hasSunkenGold = options.hasSunkenGold !== undefined ? Boolean(options.hasSunkenGold) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, skullScale, coralDensity, hasSunkenGold, nightMode, scale: scaleVal
  });

  const roleProfile = inferWorldTerrainRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: 'nature_structure',
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    sunlit_reef: {
      bone: '#EDE4D3',
      boneDark: '#4D4540',
      stone: '#5E6B73',
      sand: '#DFC592',
      coralPrimary: '#F26B5B',
      coralSecondary: '#9B5DE5',
      barnacle: '#D8CFC0',
      kelp: '#2E7D5B',
      gold: '#E5B23E',
      glow: '#00E5FF'
    },
    abyssal_biolum: {
      bone: '#C9D6DF',
      boneDark: '#232B38',
      stone: '#394656',
      sand: '#6F7D8C',
      coralPrimary: '#FF4F8B',
      coralSecondary: '#38B6FF',
      barnacle: '#9FB0BD',
      kelp: '#1D5E63',
      gold: '#D4A24C',
      glow: '#00E5FF'
    },
    sunken_pirate: {
      bone: '#DDD0B4',
      boneDark: '#3F342C',
      stone: '#586066',
      sand: '#C9AD79',
      coralPrimary: '#E85D4A',
      coralSecondary: '#F29F3D',
      barnacle: '#C4BBA8',
      kelp: '#3A6B4C',
      gold: '#F0BA3C',
      glow: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.sunlit_reef;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const U = skullScale * S;
  const plinthH = 0.13 * S;
  const rPlinth = 0.44 * S + 0.14 * U;
  const skullBaseY = plinthH * 0.76;
  const skullCenterY = skullBaseY + 0.24 * U;
  const isLush = coralDensity === 'lush' || coralDensity === 'overgrown';
  const isOvergrown = coralDensity === 'overgrown';
  const L = strictLayout({
    S, U, plinthH, rPlinth, skullBaseY, skullCenterY, isLush, isOvergrown
  });

  const matStone = makeMat('mat_reef_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone', weathering: roleProfile.weatheringPreset
  });
  const matSand = makeMat('mat_seabed_sand', 'stone_mineral', {
    color: pal.sand, roughness: 0.90, metalness: 0.0, aoBottom: 0.55
  });
  const matBone = makeMat('mat_skull_bone', 'primary_surface', {
    color: pal.bone, roughness: 0.62, metalness: 0.02, microKind: 'horn_bone', weathering: 'subtle'
  });
  const matBoneDark = makeMat('mat_skull_cavity', 'secondary_trim', {
    color: pal.boneDark, roughness: 0.84, metalness: 0.02
  });
  const matCoralPrimary = makeMat('mat_coral_primary', 'organic_skin', {
    color: pal.coralPrimary, roughness: 0.44, metalness: 0.04
  });
  const matCoralSecondary = makeMat('mat_coral_secondary', 'cloth_accent', {
    color: pal.coralSecondary, roughness: 0.52, metalness: 0.02
  });
  const matBarnacle = makeMat('mat_barnacle_shell', 'stone_mineral', {
    color: pal.barnacle, roughness: 0.82, metalness: 0.03, microKind: 'stone'
  });
  const matKelp = makeMat('mat_sea_kelp', 'organic_skin', {
    color: pal.kelp, roughness: 0.48, metalness: 0.04, side: THREE.DoubleSide
  });
  const matGold = makeMat('mat_sunken_gold', 'metal_hardware', {
    color: pal.gold, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matGlow = makeMat('mat_biolum_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.sunlit_reef;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_reef_stone) matByName.mat_reef_stone.color.set(p.stone);
    if (matByName.mat_seabed_sand) matByName.mat_seabed_sand.color.set(p.sand);
    if (matByName.mat_skull_bone) matByName.mat_skull_bone.color.set(p.bone);
    if (matByName.mat_skull_cavity) matByName.mat_skull_cavity.color.set(p.boneDark);
    if (matByName.mat_coral_primary) matByName.mat_coral_primary.color.set(p.coralPrimary);
    if (matByName.mat_coral_secondary) matByName.mat_coral_secondary.color.set(p.coralSecondary);
    if (matByName.mat_barnacle_shell) matByName.mat_barnacle_shell.color.set(p.barnacle);
    if (matByName.mat_sea_kelp) matByName.mat_sea_kelp.color.set(p.kelp);
    if (matByName.mat_sunken_gold) matByName.mat_sunken_gold.color.set(p.gold);
    if (matByName.mat_biolum_glow) {
      matByName.mat_biolum_glow.color.set(gHex);
      setDayEmissive(matByName.mat_biolum_glow, gHex, 0.18);
      setNightEmissive(matByName.mat_biolum_glow, gHex, 1.45);
    }
  });

  // 1. Seabed Reef Plinth & Flanking Chiseled Stones
  const plinthProfile = [
    [0, 0],
    [L.rPlinth * 0.96, 0],
    [L.rPlinth, L.plinthH * 0.28],
    [L.rPlinth * 0.93, L.plinthH * 0.82],
    [L.rPlinth * 0.80, L.plinthH],
    [0, L.plinthH]
  ];
  const plinthGeo = makeLatheProfile(plinthProfile, 16, [1.06, 1.0, 0.96], 36);
  const plinthMesh = markNamedPart(makeMesh('reef_plinth_base', plinthGeo, matStone));
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const sandGeo = makeSmoothBlob(L.rPlinth * 0.72, {
    wSeg: 14, hSeg: 9, amp: 0.06, freq: 2.6, scaleX: 1.06, scaleY: 0.18, scaleZ: 0.96, seed: 11
  });
  const sandMesh = markNamedPart(makeMesh('seabed_sand_mound', sandGeo, matSand));
  sandMesh.position.set(0, L.plinthH * 0.94, 0.01 * S);
  animGroup.add(sandMesh);
  sandGeo.dispose();

  const rockSpecs = [
    { name: 'reef_rock_left', pos: [-L.rPlinth * 0.56, L.plinthH * 0.78, -0.10 * S], r: 0.13 * S, s: [1.15, 0.78, 0.95], rot: [0.1, 0.4, -0.18], seed: 21 },
    { name: 'reef_rock_right', pos: [L.rPlinth * 0.54, L.plinthH * 0.72, 0.12 * S], r: 0.11 * S, s: [1.05, 0.68, 1.1], rot: [-0.08, -0.6, 0.14], seed: 37 },
    { name: 'reef_rock_rear', pos: [0.06 * S, L.plinthH * 0.82, -L.rPlinth * 0.52], r: 0.14 * S, s: [1.35, 0.82, 0.92], rot: [0.14, 0.25, 0.06], seed: 53 }
  ];
  for (const rk of rockSpecs) {
    const rGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(rk.r, {
      wSeg: 8, hSeg: 6, amp: 0.14, freq: 2.8, scaleX: rk.s[0], scaleY: rk.s[1], scaleZ: rk.s[2], seed: rk.seed
    })));
    const rMesh = makeMesh(rk.name, rGeo, matStone);
    rMesh.position.set(rk.pos[0], rk.pos[1], rk.pos[2]);
    rMesh.rotation.set(rk.rot[0], rk.rot[1], rk.rot[2]);
    animGroup.add(rMesh);
    rGeo.dispose();
  }

  // 2. Hero Sculpted Skull Assembly
  const skullGroup = markNamedPart(makeGroup('skull_assembly'));
  skullGroup.position.set(0, L.skullBaseY, 0.02 * S);
  skullGroup.rotation.set(-0.07, 0.08, -0.05);
  animGroup.add(skullGroup);

  const craniumGeo = makeImplicitBlob([
    { op: 'add', pos: [0, 0.30 * U, -0.03 * U], rx: 0.255 * U, ry: 0.235 * U, rz: 0.265 * U },
    { op: 'add', pos: [0, 0.25 * U, -0.15 * U], rx: 0.210 * U, ry: 0.185 * U, rz: 0.165 * U },
    { op: 'add', pos: [0.155 * U, 0.145 * U, 0.115 * U], rx: 0.112 * U, ry: 0.092 * U, rz: 0.118 * U },
    { op: 'add', pos: [-0.155 * U, 0.145 * U, 0.115 * U], rx: 0.112 * U, ry: 0.092 * U, rz: 0.118 * U },
    { op: 'add', pos: [0.095 * U, 0.265 * U, 0.185 * U], rx: 0.118 * U, ry: 0.058 * U, rz: 0.085 * U },
    { op: 'add', pos: [-0.095 * U, 0.265 * U, 0.185 * U], rx: 0.118 * U, ry: 0.058 * U, rz: 0.085 * U },
    { op: 'add', pos: [0, 0.072 * U, 0.165 * U], rx: 0.132 * U, ry: 0.088 * U, rz: 0.115 * U },
    { op: 'sub', pos: [0.096 * U, 0.185 * U, 0.238 * U], r: 0.076 * U, k: 0.028 * U },
    { op: 'sub', pos: [-0.096 * U, 0.185 * U, 0.238 * U], r: 0.076 * U, k: 0.028 * U },
    { op: 'sub', pos: [0, 0.122 * U, 0.268 * U], rx: 0.042 * U, ry: 0.056 * U, rz: 0.068 * U, k: 0.022 * U },
    { op: 'sub', pos: [0.238 * U, 0.245 * U, 0.045 * U], r: 0.082 * U, k: 0.04 * U },
    { op: 'sub', pos: [-0.238 * U, 0.245 * U, 0.045 * U], r: 0.082 * U, k: 0.04 * U }
  ], { resolution: 26, blend: 0.052 * U, noiseAmp: 0.005 * U, noiseFreq: 6.5, creaseAO: 0.38, seed: 17 });
  const craniumMesh = markNamedPart(makeMesh('skull_cranium', craniumGeo, matBone));
  skullGroup.add(craniumMesh);
  craniumGeo.dispose();

  // Deep orbital & nasal cavity dark inlays + abyssal eye embers
  const rSocket = 0.058 * U;
  const socketGeo = new THREE.SphereGeometry(rSocket, 10, 8);
  const rEmber = 0.022 * U;
  const emberGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(rEmber, 0)));
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const sock = makeMesh(`skull_eye_cavity_${tag}`, socketGeo, matBoneDark, false);
    sock.position.set(sx * 0.094 * U, 0.184 * U, 0.194 * U);
    sock.scale.set(1.05, 0.96, 0.65);
    skullGroup.add(sock);

    const ember = makeMesh(`skull_eye_ember_${tag}`, emberGeo, matGlow, false);
    ember.position.set(sx * 0.094 * U, 0.180 * U, 0.222 * U);
    ember.rotation.set(0.4, sx * 0.6, 0.2);
    skullGroup.add(ember);
  }
  const nasalCavity = makeMesh('skull_nasal_cavity', socketGeo, matBoneDark, false);
  nasalCavity.position.set(0, 0.120 * U, 0.224 * U);
  nasalCavity.scale.set(0.54, 0.78, 0.55);
  skullGroup.add(nasalCavity);
  socketGeo.dispose();
  emberGeo.dispose();

  // Upper teeth arch (6 chunky stylized teeth; 1 gold tooth when hasSunkenGold)
  const toothGeo = makeRoundedBox(0.036 * U, 0.052 * U, 0.032 * U, 0.009 * U, 1, 2.3);
  for (let i = 0; i < 6; i++) {
    const frac = (i - 2.5) / 2.5;
    const ang = frac * 0.72;
    const tx = Math.sin(ang) * 0.118 * U;
    const tz = 0.155 * U + Math.cos(ang) * 0.098 * U;
    const isGoldTooth = hasSunkenGold && i === 4;
    const tooth = makeMesh(`skull_upper_tooth_${i + 1}`, toothGeo, isGoldTooth ? matGold : matBone);
    tooth.position.set(tx, 0.018 * U + (rand() - 0.5) * 0.008 * U, tz);
    tooth.rotation.set(0.06, ang * 0.85, (rand() - 0.5) * 0.08);
    skullGroup.add(tooth);
  }

  // Sculpted Lower Mandible resting slightly ajar in the sand
  const jawPts = [
    [-0.145 * U, 0.085 * U, 0.02 * U],
    [-0.132 * U, -0.012 * U, 0.115 * U],
    [-0.068 * U, -0.036 * U, 0.215 * U],
    [0, -0.040 * U, 0.238 * U],
    [0.068 * U, -0.036 * U, 0.215 * U],
    [0.132 * U, -0.012 * U, 0.115 * U],
    [0.145 * U, 0.085 * U, 0.02 * U]
  ];
  const jawRadii = [0.026 * U, 0.032 * U, 0.036 * U, 0.040 * U, 0.036 * U, 0.032 * U, 0.026 * U];
  const jawGeo = makeTaperedTube(jawPts, jawRadii, 16, 8, { profile: 'd_trim', normalHint: [0, 1, 0] });
  const jawMesh = markNamedPart(makeMesh('skull_mandible', jawGeo, matBone));
  jawMesh.position.set(0, -0.018 * U, 0.022 * U);
  jawMesh.rotation.set(0.16, 0, 0);
  skullGroup.add(jawMesh);
  jawGeo.dispose();

  for (let i = 0; i < 4; i++) {
    const frac = (i - 1.5) / 1.5;
    const ang = frac * 0.52;
    const lTooth = makeMesh(`skull_lower_tooth_${i + 1}`, toothGeo, matBone);
    lTooth.position.set(Math.sin(ang) * 0.088 * U, -0.032 * U, 0.162 * U + Math.cos(ang) * 0.095 * U);
    lTooth.rotation.set(0.18, ang * 0.8, 0);
    lTooth.scale.set(0.86, 0.78, 0.86);
    skullGroup.add(lTooth);
  }
  toothGeo.dispose();

  // Cranial suture fissure across top-back of skull for top-down & back-3/4 detail
  const suturePts = [
    [-0.08 * U, 0.45 * U, 0.08 * U],
    [-0.02 * U, 0.515 * U, -0.02 * U],
    [0.03 * U, 0.495 * U, -0.14 * U],
    [0.01 * U, 0.36 * U, -0.265 * U],
    [-0.05 * U, 0.22 * U, -0.275 * U]
  ];
  const sutureGeo = makeTaperedTube(suturePts, [0.008 * U, 0.011 * U, 0.010 * U, 0.009 * U, 0.007 * U], 12, 6);
  const sutureMesh = makeMesh('skull_cranial_suture', sutureGeo, matBoneDark, false);
  skullGroup.add(sutureMesh);
  sutureGeo.dispose();

  // 3. Hero Asymmetric Coral Encrustation (Staghorn Branches, Tube Sponges, Brain Coral & Polyps)
  const polypGeo = new THREE.SphereGeometry(0.016 * U, 7, 5);
  const addStaghornBranch = (name, pts, radii, mat, withPolyps = true) => {
    const geo = makeTaperedTube(pts, radii, 10, 7, { capEnds: true });
    const mesh = makeMesh(name, geo, mat);
    skullGroup.add(mesh);
    geo.dispose();
    if (withPolyps) {
      const tip = pts[pts.length - 1];
      const bud = makeMesh(`${name}_polyp`, polypGeo, matGlow, false);
      bud.position.set(tip[0], tip[1], tip[2]);
      skullGroup.add(bud);
    }
  };

  // Primary hero staghorn antler erupting from upper-right temple/crown (always present)
  addStaghornBranch('coral_staghorn_main', [
    [-0.14 * U, 0.36 * U, 0.02 * U],
    [-0.24 * U, 0.48 * U, 0.04 * U],
    [-0.31 * U, 0.62 * U, -0.01 * U],
    [-0.29 * U, 0.74 * U, -0.04 * U]
  ], [0.048 * U, 0.038 * U, 0.028 * U, 0.018 * U], matCoralPrimary, true);

  addStaghornBranch('coral_staghorn_fork_1', [
    [-0.23 * U, 0.47 * U, 0.03 * U],
    [-0.34 * U, 0.54 * U, 0.10 * U],
    [-0.40 * U, 0.63 * U, 0.13 * U]
  ], [0.034 * U, 0.025 * U, 0.016 * U], matCoralPrimary, true);

  addStaghornBranch('coral_staghorn_fork_2', [
    [-0.28 * U, 0.56 * U, 0.01 * U],
    [-0.21 * U, 0.66 * U, -0.08 * U],
    [-0.17 * U, 0.76 * U, -0.11 * U]
  ], [0.028 * U, 0.022 * U, 0.015 * U], matCoralPrimary, false);

  // Brain coral cushion hugging left temple & cheekbone
  const brainGeo = makeSmoothBlob(0.115 * U, {
    wSeg: 12, hSeg: 8, amp: 0.12, freq: 5.5, scaleX: 1.18, scaleY: 0.72, scaleZ: 1.05, seed: 41
  });
  const brainMesh = markNamedPart(makeMesh('coral_brain_cluster_l', brainGeo, matCoralSecondary));
  brainMesh.position.set(0.18 * U, 0.34 * U, -0.04 * U);
  brainMesh.rotation.set(0.25, 0.3, -0.45);
  skullGroup.add(brainMesh);
  brainGeo.dispose();

  // Hollow-cupped tube sponge builder (watertight lathe profile)
  const makeTubeSponge = (name, parent, pos, rot, rOuter, hTube, mat) => {
    const prof = [
      [0, 0],
      [rOuter * 0.85, 0],
      [rOuter * 1.05, hTube * 0.45],
      [rOuter * 1.18, hTube * 0.92],
      [rOuter * 0.96, hTube],
      [rOuter * 0.62, hTube * 0.94],
      [rOuter * 0.52, hTube * 0.52],
      [0, hTube * 0.48]
    ];
    const geo = makeLatheProfile(prof, 10, null, 40);
    const mesh = makeMesh(name, geo, mat);
    mesh.position.set(pos[0], pos[1], pos[2]);
    mesh.rotation.set(rot[0], rot[1], rot[2]);
    parent.add(mesh);
    geo.dispose();
  };

  if (L.isLush) {
    // Secondary coral crown on rear-left cranium for rich back_34 & top_down silhouette
    addStaghornBranch('coral_staghorn_rear_l', [
      [0.12 * U, 0.38 * U, -0.14 * U],
      [0.20 * U, 0.50 * U, -0.22 * U],
      [0.26 * U, 0.62 * U, -0.25 * U]
    ], [0.042 * U, 0.032 * U, 0.018 * U], matCoralSecondary, true);

    addStaghornBranch('coral_staghorn_rear_fork', [
      [0.18 * U, 0.48 * U, -0.20 * U],
      [0.10 * U, 0.58 * U, -0.28 * U],
      [0.06 * U, 0.67 * U, -0.31 * U]
    ], [0.028 * U, 0.021 * U, 0.014 * U], matCoralSecondary, false);

    // Organ-pipe tube sponge trio on right plinth & rear-right skull base
    makeTubeSponge('coral_tube_sponge_1', animGroup, [-0.28 * S, L.plinthH * 0.84, 0.14 * S], [0.18, 0.2, 0.26], 0.042 * S, 0.22 * S, matCoralSecondary);
    makeTubeSponge('coral_tube_sponge_2', animGroup, [-0.34 * S, L.plinthH * 0.80, 0.06 * S], [-0.10, 0.4, 0.34], 0.034 * S, 0.16 * S, matCoralSecondary);
    makeTubeSponge('coral_tube_sponge_3', animGroup, [-0.22 * S, L.plinthH * 0.86, 0.20 * S], [0.24, -0.1, 0.14], 0.030 * S, 0.13 * S, matCoralPrimary);
  }

  if (L.isOvergrown) {
    // Sweeping fan coral antler over left brow & extra rear-right spire
    addStaghornBranch('coral_overgrown_brow_l', [
      [0.14 * U, 0.36 * U, 0.08 * U],
      [0.25 * U, 0.46 * U, 0.14 * U],
      [0.33 * U, 0.58 * U, 0.16 * U]
    ], [0.038 * U, 0.028 * U, 0.016 * U], matCoralPrimary, true);

    addStaghornBranch('coral_overgrown_brow_fork', [
      [0.24 * U, 0.45 * U, 0.13 * U],
      [0.34 * U, 0.49 * U, 0.04 * U],
      [0.41 * U, 0.56 * U, 0.01 * U]
    ], [0.026 * U, 0.020 * U, 0.013 * U], matCoralPrimary, true);

    addStaghornBranch('coral_overgrown_rear_r', [
      [-0.10 * U, 0.28 * U, -0.22 * U],
      [-0.18 * U, 0.38 * U, -0.32 * U],
      [-0.22 * U, 0.50 * U, -0.36 * U]
    ], [0.040 * U, 0.028 * U, 0.016 * U], matCoralPrimary, true);

    makeTubeSponge('coral_tube_sponge_4', animGroup, [0.30 * S, L.plinthH * 0.84, -0.16 * S], [-0.22, -0.3, -0.24], 0.040 * S, 0.20 * S, matCoralPrimary);
    makeTubeSponge('coral_tube_sponge_5', animGroup, [0.24 * S, L.plinthH * 0.86, -0.24 * S], [-0.28, 0.1, -0.15], 0.032 * S, 0.15 * S, matCoralSecondary);
  }
  polypGeo.dispose();

  // 4. Encrusted Barnacle Clusters (Skull Cheek, Back Cranium & Plinth)
  const rBarnacle = 0.028 * U;
  const barnacleProf = [
    [0, 0],
    [rBarnacle * 1.15, 0],
    [rBarnacle * 0.92, rBarnacle * 0.72],
    [rBarnacle * 0.58, rBarnacle * 0.95],
    [rBarnacle * 0.34, rBarnacle * 0.82],
    [0, rBarnacle * 0.42]
  ];
  const barnacleGeo = makeLatheProfile(barnacleProf, 8, null, 35);
  const barnaclePlacements = [
    { pos: [-0.20 * U, 0.19 * U, 0.12 * U], rot: [0.3, 0.2, 1.15], sc: 1.05 },
    { pos: [-0.18 * U, 0.24 * U, 0.16 * U], rot: [0.5, 0.1, 0.95], sc: 0.78 },
    { pos: [0.17 * U, 0.16 * U, -0.14 * U], rot: [-0.8, 0.3, -1.05], sc: 1.12 },
    { pos: [0.12 * U, 0.21 * U, -0.21 * U], rot: [-1.1, 0.2, -0.65], sc: 0.85 },
    { pos: [-0.08 * U, 0.14 * U, -0.23 * U], rot: [-1.25, -0.1, 0.35], sc: 0.96 },
    { pos: [0.06 * U, 0.47 * U, 0.09 * U], rot: [0.35, 0.2, -0.22], sc: 0.82 }
  ];
  for (let i = 0; i < barnaclePlacements.length; i++) {
    const bp = barnaclePlacements[i];
    const bMesh = makeMesh(`skull_barnacle_${i + 1}`, barnacleGeo, matBarnacle);
    bMesh.position.set(bp.pos[0], bp.pos[1], bp.pos[2]);
    bMesh.rotation.set(bp.rot[0], bp.rot[1], bp.rot[2]);
    bMesh.scale.setScalar(bp.sc);
    skullGroup.add(bMesh);
  }
  barnacleGeo.dispose();

  // 5. Swaying Sea Kelp Fronds on Plinth (Silhouette Framing)
  const kelpCount = L.isOvergrown ? 4 : (L.isLush ? 3 : 2);
  const kelpSpecs = [
    { pos: [0.27 * S, L.plinthH * 0.85, -0.06 * S], rotY: 0.55, h: 0.38 * S, w: 0.075 * S },
    { pos: [-0.18 * S, L.plinthH * 0.85, -0.26 * S], rotY: -0.95, h: 0.44 * S, w: 0.082 * S },
    { pos: [0.14 * S, L.plinthH * 0.85, -0.30 * S], rotY: -0.35, h: 0.32 * S, w: 0.068 * S },
    { pos: [-0.30 * S, L.plinthH * 0.85, -0.14 * S], rotY: 1.15, h: 0.35 * S, w: 0.070 * S }
  ];
  for (let i = 0; i < kelpCount; i++) {
    const ks = kelpSpecs[i];
    const kGeo = makeSubdividedSheet(ks.w, ks.h, 0.008 * S, {
      segX: 3, segY: 8, topWidthRatio: 0.32, bottomWidthRatio: 0.92,
      curveZ: 0.065 * S, pleatAmp: 0.014 * S, pleatCount: 2, centered: false
    });
    const kMesh = makeMesh(`seabed_kelp_frond_${i + 1}`, kGeo, matKelp);
    kMesh.position.set(ks.pos[0], ks.pos[1], ks.pos[2]);
    kMesh.rotation.set(-0.08, ks.rotY, (i % 2 === 0 ? -1 : 1) * 0.12);
    kMesh.receiveShadow = false;
    animGroup.add(kMesh);
    kGeo.dispose();
  }

  // 6. Sunken Pirate Gold, Glowing Jaw Pearl & Maritime Compass Medallion
  if (hasSunkenGold) {
    const rPearl = 0.044 * U;
    const pearlGeo = new THREE.SphereGeometry(rPearl, 12, 10);
    const pearlMesh = markNamedPart(makeMesh('jaw_glowing_pearl', pearlGeo, matGlow, false));
    pearlMesh.position.set(0, L.skullBaseY + 0.015 * U, 0.18 * U);
    animGroup.add(pearlMesh);
    pearlGeo.dispose();

    const shellGeo = makeCurvedPatch(0.11 * U, 0.085 * U, 0.012 * U, 1.4, 0.8, { segX: 6, segY: 4, oval: 0.85 });
    const shellMesh = makeMesh('pearl_shell_cradle', shellGeo, matBarnacle);
    shellMesh.position.set(0, L.skullBaseY - 0.012 * U, 0.185 * U);
    shellMesh.rotation.set(Math.PI * 0.44, 0, 0);
    animGroup.add(shellMesh);
    shellGeo.dispose();

    const rCoin = 0.036 * S;
    const coinGeo = new THREE.CylinderGeometry(rCoin, rCoin, 0.010 * S, 10);
    const coinCoords = [
      [0.24 * S, L.plinthH * 0.98, 0.18 * S, 0.04, 0.2, -0.05],
      [0.27 * S, L.plinthH * 1.05, 0.15 * S, -0.08, 0.7, 0.12],
      [0.19 * S, L.plinthH * 0.99, 0.23 * S, 0.06, -0.4, 0.04],
      [-0.16 * S, L.plinthH * 0.98, 0.27 * S, -0.04, 0.5, -0.08]
    ];
    for (let i = 0; i < coinCoords.length; i++) {
      const cc = coinCoords[i];
      const coin = makeMesh(`sunken_doubloon_${i + 1}`, coinGeo, matGold);
      coin.position.set(cc[0], cc[1], cc[2]);
      coin.rotation.set(cc[3], cc[4], cc[5]);
      animGroup.add(coin);
    }
    coinGeo.dispose();

    // Brass maritime compass medallion leaning on front-right seabed with 256px circular decal
    const rMedallion = 0.078 * S;
    const medProfile = [
      [0, 0],
      [rMedallion, 0],
      [rMedallion * 1.04, 0.010 * S],
      [rMedallion * 0.96, 0.022 * S],
      [0, 0.022 * S]
    ];
    const medGeo = bakeConvexEdgeHighlight(makeLatheProfile(medProfile, 16, null, 38));
    const medMesh = markNamedPart(makeMesh('pirate_compass_medallion', medGeo, matGold));
    medMesh.position.set(0.24 * S, L.plinthH * 1.12, 0.25 * S);
    medMesh.rotation.set(0.85, -0.42, 0.18);
    animGroup.add(medMesh);
    medGeo.dispose();

    const matCompassDecal = makeCanvasDecal('mat_compass_medallion_decal', (ctx2d, w, h) => {
      drawCivilizationMotif(ctx2d, w, h, 'maritime_compass', {
        bgColor: '#2B2418',
        primaryColor: '#E5B23E',
        accentColor: '#00E5FF'
      });
    }, { size: 256, clipCircle: true, roughness: 0.30, metalness: 0.35 });
    mountSurfaceDecal('compass_medallion_face', medMesh, matCompassDecal, [rMedallion * 1.72, rMedallion * 1.72], {
      face: '+y',
      shape: 'circle',
      surfaceOffset: 0.004 * S,
      parent: animGroup
    });
  }

  // 7. Standard Sockets & Physics Collider
  addSocket('top_crown', animGroup, [0, L.skullBaseY + 0.54 * U, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('jaw_relic', animGroup, [0, L.skullBaseY + 0.03 * U, 0.19 * U], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('front_entry', animGroup, [0, 0, L.rPlinth], [0, 0, 0], {
    accepts: ['prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_coral_skull_relic',
    type: 'box',
    parentNode: animGroup,
    layer: 'terrain'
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