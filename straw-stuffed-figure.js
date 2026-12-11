// Asset: straw_stuffed_figure | Pack: holiday | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'straw_stuffed_figure',
  name: 'Straw Stuffed Figure',
  pack: 'holiday',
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
  affordances: ['placeable_floor', 'landmark_prop', 'light_source', 'customizable_colorway'],
  sceneTags: ['harvest', 'scarecrow', 'straw', 'figure', 'autumn', 'holiday', 'farm', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    hat_perch: 'Top of the tilted straw hat for perching birds or small seasonal props',
    arm_hook_l: 'Left crossbar end hook for hanging lanterns, charms, or small baskets',
    base_scatter_1: 'Front-right base mound spot for placing additional harvest props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'autumn_harvest',
      options: ['autumn_harvest', 'midnight_hollow', 'meadow_sun']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    postHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.05,
      min: 1.65,
      max: 2.50,
      step: 0.05
    },
    hasLantern: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasBasePumpkins: {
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
      label: 'Autumn Harvest Scarecrow',
      values: { colorway: 'autumn_harvest', accentColor: '', postHeight: 2.05, hasLantern: true, hasBasePumpkins: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Field Effigy',
      values: { colorway: 'meadow_sun', accentColor: '', postHeight: 1.65, hasLantern: false, hasBasePumpkins: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Festival Scarecrow',
      values: { colorway: 'autumn_harvest', accentColor: '#FF9E2C', postHeight: 2.45, hasLantern: true, hasBasePumpkins: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Midnight Lantern Watch',
      values: { colorway: 'midnight_hollow', accentColor: '#00E5FF', postHeight: 2.15, hasLantern: true, hasBasePumpkins: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Tall Meadow Guardian',
      values: { colorway: 'meadow_sun', accentColor: '#FF3B6B', postHeight: 2.25, hasLantern: false, hasBasePumpkins: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'carved_harvest_pumpkin',
    'wooden_hay_cart',
    'hanging_brass_lantern',
    'rustic_fence_post'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeTaperedTube, makeSmoothBlob,
    makeCurvedPatch, makeFaceted, bakeConvexEdgeHighlight,
    makeGroundFoliageClump, wrapRibbonOnSurface,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, addCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['autumn_harvest', 'midnight_hollow', 'meadow_sun'], 'autumn_harvest');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const postHeight = clamp(options.postHeight, 1.65, 2.50, 2.05);
  const hasLantern = options.hasLantern !== undefined ? Boolean(options.hasLantern) : true;
  const hasBasePumpkins = options.hasBasePumpkins !== undefined ? Boolean(options.hasBasePumpkins) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, postHeight, hasLantern, hasBasePumpkins, nightMode, scale: scaleVal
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
    autumn_harvest: {
      burlap: '#C8A575',
      tunic: '#B84233',
      straw: '#E5B95C',
      wood: '#7C5130',
      leather: '#5A3A22',
      soil: '#634E3C',
      brass: '#D4A24C',
      pumpkin: '#E07024',
      glow: '#FF9E2C'
    },
    midnight_hollow: {
      burlap: '#9E9382',
      tunic: '#3D3B5C',
      straw: '#C4A86B',
      wood: '#4B3E36',
      leather: '#352B28',
      soil: '#423E46',
      brass: '#9AA6B8',
      pumpkin: '#C86428',
      glow: '#00E5FF'
    },
    meadow_sun: {
      burlap: '#D4B68A',
      tunic: '#3B7A57',
      straw: '#F0CA6E',
      wood: '#8F623B',
      leather: '#6B4628',
      soil: '#6E5B45',
      brass: '#D9A74A',
      pumpkin: '#E8832A',
      glow: '#FFAE38'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.autumn_harvest;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const postH = postHeight * S;
  const rMound = 0.44 * S;
  const moundH = 0.14 * S;
  const rPost = 0.056 * S;
  const crossbarY = postH * 0.65;
  const armSpan = 1.28 * S;
  const rArm = 0.036 * S;
  const torsoBotY = postH * 0.35;
  const torsoH = Math.min(0.62 * S, postH * 0.34);
  const torsoMidY = torsoBotY + torsoH * 0.5;
  const torsoRx = 0.21 * S;
  const torsoRz = 0.15 * S;
  const headY = torsoBotY + torsoH + 0.155 * S;
  const rHead = 0.185 * S;
  const hatBrimY = headY + rHead * 0.62;
  const rHatBrim = 0.37 * S;
  const lanternX = armSpan * 0.44;
  const lanternHookY = crossbarY - rArm * 0.6;
  const rLantern = 0.095 * S;

  const L = strictLayout({
    S, postH, rMound, moundH, rPost, crossbarY, armSpan, rArm,
    torsoBotY, torsoH, torsoMidY, torsoRx, torsoRz,
    headY, rHead, hatBrimY, rHatBrim, lanternX, lanternHookY, rLantern
  });

  const matBurlap = makeMat('mat_figure_burlap', 'primary_surface', {
    color: pal.burlap, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'woven_basket', weathering: roleProfile.weatheringPreset
  });
  const matTunic = makeMat('mat_figure_tunic', 'cloth_accent', {
    color: pal.tunic, roughness: 0.82, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold', weathering: 'subtle'
  });
  const matStraw = makeMat('mat_figure_straw', 'secondary_trim', {
    color: pal.straw, roughness: 0.84, metalness: 0.02,
    microTexture: true, microKind: 'woven_basket'
  });
  const matWood = makeMat('mat_figure_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.02,
    microTexture: true, microKind: 'wood', weathering: 'subtle'
  });
  const matLeather = makeMat('mat_figure_leather', 'secondary_trim', {
    color: pal.leather, roughness: 0.68, metalness: 0.04,
    microTexture: true, microKind: 'leather'
  });
  const matSoil = makeMat('mat_figure_soil', 'stone_mineral', {
    color: pal.soil, roughness: 0.90, metalness: 0.01,
    microTexture: true, microKind: 'stone'
  });
  const matBrass = makeMat('mat_figure_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90
  });
  const matPumpkin = makeMat('mat_figure_pumpkin', 'organic_skin', {
    color: pal.pumpkin, roughness: 0.48, metalness: 0.04
  });
  const matGlass = makeMat('mat_figure_glass', 'glass_clear', {
    color: '#D8F1FF', roughness: 0.12, metalness: 0.12,
    transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_figure_glow', 'emissive_core', {
    color: glowHex, roughness: 0.16, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.autumn_harvest;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_figure_burlap) matByName.mat_figure_burlap.color.set(p.burlap);
    if (matByName.mat_figure_tunic) matByName.mat_figure_tunic.color.set(p.tunic);
    if (matByName.mat_figure_straw) matByName.mat_figure_straw.color.set(p.straw);
    if (matByName.mat_figure_wood) matByName.mat_figure_wood.color.set(p.wood);
    if (matByName.mat_figure_leather) matByName.mat_figure_leather.color.set(p.leather);
    if (matByName.mat_figure_soil) matByName.mat_figure_soil.color.set(p.soil);
    if (matByName.mat_figure_brass) matByName.mat_figure_brass.color.set(p.brass);
    if (matByName.mat_figure_pumpkin) matByName.mat_figure_pumpkin.color.set(p.pumpkin);
    if (matByName.mat_figure_glow) {
      matByName.mat_figure_glow.color.set(gHex);
      setDayEmissive(matByName.mat_figure_glow, gHex, 0.25);
      setNightEmissive(matByName.mat_figure_glow, gHex, 1.55);
    }
  });

  // 1. Grounded Earth Mound, Stones & Grass Clumps
  const moundGeo = makeLatheProfile([
    [0, 0],
    [L.rMound, 0],
    [L.rMound * 0.96, L.moundH * 0.38],
    [L.rMound * 0.72, L.moundH * 0.84],
    [L.rMound * 0.34, L.moundH * 0.98],
    [0, L.moundH]
  ], 16);
  const moundMesh = markNamedPart(makeMesh('base_earth_mound', moundGeo, matSoil));
  animGroup.add(moundMesh);
  moundGeo.dispose();

  const stoneSpecs = [
    [0.30, 0.16, 0.068, 1.2, 0.72, 0.95],
    [-0.28, 0.22, 0.056, 1.0, 0.68, 1.15],
    [-0.31, -0.18, 0.064, 1.15, 0.75, 0.9],
    [0.24, -0.26, 0.052, 0.95, 0.7, 1.1]
  ];
  for (const [idx, [sx, sz, rStone, scX, scY, scZ]] of stoneSpecs.entries()) {
    const sGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(rStone * S, {
      wSeg: 8, hSeg: 6, amp: 0.12, freq: 2.8, scaleX: scX, scaleY: scY, scaleZ: scZ, seed: 20 + idx
    })));
    const stone = makeMesh(`mound_stone_${idx + 1}`, sGeo, matSoil);
    stone.position.set(sx * S, rStone * scY * 0.58 * S, sz * S);
    stone.rotation.set((rand() - 0.5) * 0.25, rand() * Math.PI, (rand() - 0.5) * 0.25);
    animGroup.add(stone);
    sGeo.dispose();
  }

  for (const [gi, gx, gz, gyRot] of [[1, 0.16, 0.20, 0.4], [2, -0.19, 0.14, 1.9], [3, 0.06, -0.24, 3.6]]) {
    const clump = makeGroundFoliageClump(`base_straw_tuft_${gi}`, matStraw, {
      blades: 7, width: 0.042 * S, height: 0.19 * S, tiltDeg: 28
    });
    clump.position.set(gx * S, L.moundH * 0.55, gz * S);
    clump.rotation.y = gyRot;
    animGroup.add(clump);
  }

  // 2. Wooden Stake, Crossbar, Braces & Lashing
  const stakeGeo = makeTaperedTube([
    [0, 0.02 * S, 0],
    [0.012 * S, L.postH * 0.34, -0.008 * S],
    [-0.008 * S, L.postH * 0.68, 0.006 * S],
    [0.004 * S, L.headY + L.rHead * 0.45, 0]
  ], [L.rPost * 1.18, L.rPost * 1.0, L.rPost * 0.88, L.rPost * 0.72], 14, 10, { capEnds: true });
  const stakeMesh = markNamedPart(makeMesh('wooden_main_stake', stakeGeo, matWood));
  animGroup.add(stakeMesh);
  stakeGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rPost * 1.38, 0],
    [L.rPost * 1.44, 0.032 * S],
    [L.rPost * 1.34, 0.065 * S],
    [0, 0.065 * S]
  ], 12));
  const baseCollar = makeMesh('stake_iron_collar', collarGeo, matBrass);
  baseCollar.position.set(0, L.moundH * 0.72, 0);
  animGroup.add(baseCollar);
  collarGeo.dispose();

  const crossbarGeo = makeTaperedTube([
    [-L.armSpan * 0.5, L.crossbarY - 0.018 * S, -0.010 * S],
    [-L.armSpan * 0.22, L.crossbarY + 0.006 * S, 0],
    [0, L.crossbarY + 0.010 * S, 0.004 * S],
    [L.armSpan * 0.25, L.crossbarY + 0.016 * S, 0],
    [L.armSpan * 0.5, L.crossbarY + 0.024 * S, -0.006 * S]
  ], [L.rArm * 0.82, L.rArm * 1.04, L.rArm * 1.14, L.rArm * 1.02, L.rArm * 0.84], 16, 10, { capEnds: true });
  const crossbarMesh = markNamedPart(makeMesh('wooden_crossbar', crossbarGeo, matWood));
  animGroup.add(crossbarMesh);
  crossbarGeo.dispose();

  for (const sgn of [-1, 1]) {
    makeStrutBetween(
      `crossbar_brace_${sgn > 0 ? 'l' : 'r'}`,
      [0, L.crossbarY - 0.22 * S, -0.024 * S],
      [sgn * 0.24 * S, L.crossbarY + (sgn > 0 ? 0.012 : -0.006) * S, -0.012 * S],
      [0.022 * S, 0.020 * S],
      matWood,
      { embed: 0.024 * S, radialSeg: 8, parent: animGroup }
    );
  }

  const lashPoints = [
    [-0.075 * S, L.crossbarY - 0.055 * S, -0.055 * S],
    [0, L.crossbarY - 0.025 * S, -0.072 * S],
    [0.075 * S, L.crossbarY + 0.055 * S, -0.052 * S],
    [0.065 * S, L.crossbarY + 0.065 * S, 0.045 * S],
    [-0.065 * S, L.crossbarY - 0.045 * S, 0.045 * S]
  ];
  const lashGeo = makeTaperedTube(lashPoints, 0.015 * S, 16, 8, { closed: true, profile: 'strap' });
  const lashMesh = makeMesh('crossbar_rope_lashing', lashGeo, matLeather);
  animGroup.add(lashMesh);
  lashGeo.dispose();

  // 3. Straw-Stuffed Torso, Tunic, Belt, Sleeves & Patches
  const torsoGeo = makeLatheProfile([
    [0, 0],
    [L.torsoRx * 1.08, 0.012 * S],
    [L.torsoRx * 1.04, L.torsoH * 0.20],
    [L.torsoRx * 0.80, L.torsoH * 0.38],
    [L.torsoRx * 0.96, L.torsoH * 0.64],
    [L.torsoRx * 1.05, L.torsoH * 0.86],
    [L.torsoRx * 0.62, L.torsoH * 0.98],
    [0, L.torsoH]
  ], 18, [1.0, 1.0, L.torsoRz / L.torsoRx]);
  const torsoMesh = markNamedPart(makeMesh('stuffed_tunic_torso', torsoGeo, matTunic));
  torsoMesh.position.set(0, L.torsoBotY, 0);
  animGroup.add(torsoMesh);
  torsoGeo.dispose();

  const waistY = L.torsoBotY + L.torsoH * 0.38;
  const beltGeo = wrapRibbonOnSurface(
    () => L.torsoRx * 0.84,
    waistY - 0.036 * S,
    waistY + 0.036 * S,
    { turns: 2.2, samples: 40, thickness: 0.016 * S, width: 0.026 * S, embed: 0.004 * S, profile: 'strap' }
  );
  const beltMesh = markNamedPart(makeMesh('waist_rope_belt', beltGeo, matStraw));
  beltMesh.scale.set(1.0, 1.0, (L.torsoRz / L.torsoRx) * 1.04);
  animGroup.add(beltMesh);
  beltGeo.dispose();

  const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.072 * S, 0.028 * S, 0.010 * S, 1, 2.8));
  const buckleMesh = makeMesh('waist_belt_buckle', buckleGeo, matBrass);
  buckleMesh.position.set(0.03 * S, waistY, L.torsoRz * 0.84 + 0.010 * S);
  buckleMesh.rotation.y = 0.14;
  animGroup.add(buckleMesh);
  buckleGeo.dispose();

  const ropeTailGeo = makeTaperedTube([
    [0.095 * S, waistY - 0.010 * S, L.torsoRz * 0.78],
    [0.145 * S, waistY - 0.12 * S, L.torsoRz * 0.88],
    [0.175 * S, waistY - 0.25 * S, L.torsoRz * 0.82]
  ], [0.015 * S, 0.013 * S, 0.010 * S], 10, 6, { capEnds: true });
  const ropeTail = makeMesh('waist_rope_tail', ropeTailGeo, matStraw);
  animGroup.add(ropeTail);
  ropeTailGeo.dispose();

  for (const sgn of [-1, 1]) {
    const sleevePts = [
      [sgn * (L.torsoRx * 0.78), L.crossbarY + 0.006 * S, 0],
      [sgn * (L.armSpan * 0.25), L.crossbarY + (sgn > 0 ? 0.014 : -0.004) * S, 0],
      [sgn * (L.armSpan * 0.39), L.crossbarY + (sgn > 0 ? 0.018 : -0.012) * S, -0.004 * S]
    ];
    const sleeveGeo = makeTaperedTube(sleevePts, [0.105 * S, 0.088 * S, 0.072 * S], 12, 10, { capEnds: true });
    const sleeve = markNamedPart(makeMesh(`tunic_sleeve_${sgn > 0 ? 'l' : 'r'}`, sleeveGeo, matTunic));
    animGroup.add(sleeve);
    sleeveGeo.dispose();

    const cuffTieGeo = makeLatheProfile([
      [0, 0],
      [0.082 * S, 0],
      [0.086 * S, 0.024 * S],
      [0.080 * S, 0.048 * S],
      [0, 0.048 * S]
    ], 12);
    const cuffTie = makeMesh(`sleeve_cuff_tie_${sgn > 0 ? 'l' : 'r'}`, cuffTieGeo, matLeather);
    cuffTie.position.set(sgn * (L.armSpan * 0.37), L.crossbarY + (sgn > 0 ? 0.017 : -0.010) * S, -0.003 * S);
    cuffTie.rotation.z = Math.PI * 0.5;
    animGroup.add(cuffTie);
    cuffTieGeo.dispose();

    for (let si = 0; si < 5; si++) {
      const ang = (si / 5) * Math.PI * 2 + (sgn > 0 ? 0.2 : 0.7);
      const rOff = 0.028 * S;
      const startX = sgn * (L.armSpan * 0.375);
      const startY = L.crossbarY + (sgn > 0 ? 0.017 : -0.011) * S + Math.sin(ang) * rOff;
      const startZ = Math.cos(ang) * rOff;
      const len = (0.14 + (si % 3) * 0.028) * S;
      const wispGeo = makeTaperedTube([
        [startX, startY, startZ],
        [startX + sgn * len * 0.55, startY + Math.sin(ang) * 0.025 * S - 0.018 * S, startZ + Math.cos(ang) * 0.025 * S],
        [startX + sgn * len, startY + Math.sin(ang) * 0.055 * S - 0.055 * S, startZ + Math.cos(ang) * 0.045 * S]
      ], [0.016 * S, 0.012 * S, 0.004 * S], 8, 5, { capEnds: true });
      const wisp = makeMesh(`cuff_straw_${sgn > 0 ? 'l' : 'r'}_${si + 1}`, wispGeo, matStraw);
      animGroup.add(wisp);
      wispGeo.dispose();
    }
  }

  for (let hi = 0; hi < 8; hi++) {
    const ang = (hi / 8) * Math.PI * 2 + 0.15;
    const bx = Math.sin(ang) * L.torsoRx * 0.78;
    const bz = Math.cos(ang) * L.torsoRz * 0.78;
    const len = (0.16 + (hi % 2) * 0.035) * S;
    const hemStrawGeo = makeTaperedTube([
      [bx, L.torsoBotY + 0.03 * S, bz],
      [bx * 1.15, L.torsoBotY - len * 0.45, bz * 1.15],
      [bx * 1.32, L.torsoBotY - len, bz * 1.32]
    ], [0.020 * S, 0.014 * S, 0.005 * S], 8, 5, { capEnds: true });
    const hemStraw = makeMesh(`hem_straw_${hi + 1}`, hemStrawGeo, matStraw);
    animGroup.add(hemStraw);
    hemStrawGeo.dispose();
  }

  const backPatchGeo = makeCurvedPatch(0.16 * S, 0.14 * S, 0.016 * S, 1.4, 0.4, { segX: 8, segY: 8, oval: 0.18 });
  const backPatch = makeMesh('tunic_back_patch', backPatchGeo, matLeather);
  backPatch.position.set(-0.045 * S, L.torsoMidY + 0.075 * S, -L.torsoRz * 0.94);
  backPatch.rotation.set(0.05, Math.PI, 0.12);
  animGroup.add(backPatch);
  backPatchGeo.dispose();

  const btnGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.022 * S, 0], [0.024 * S, 0.008 * S], [0.018 * S, 0.014 * S], [0, 0.015 * S]
  ], 10));
  for (const [bi, byFrac] of [[1, 0.80], [2, 0.64], [3, 0.49]]) {
    const btn = makeMesh(`tunic_button_${bi}`, btnGeo, matBrass);
    btn.position.set(0, L.torsoBotY + L.torsoH * byFrac, L.torsoRz * 0.96);
    btn.rotation.x = Math.PI * 0.5;
    animGroup.add(btn);
  }
  btnGeo.dispose();

  // Front Harvest Wooden Nameplate Tag with 256px Decal
  const tagBoardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, 0.105 * S, 0.022 * S, 0.008 * S, 1, 2.8));
  const tagBoard = markNamedPart(makeMesh('chest_harvest_tag', tagBoardGeo, matWood));
  tagBoard.position.set(-0.075 * S, L.torsoMidY + 0.095 * S, L.torsoRz * 0.95 + 0.012 * S);
  tagBoard.rotation.set(-0.06, -0.22, -0.09);
  animGroup.add(tagBoard);
  tagBoardGeo.dispose();

  const matTagDecal = makeCanvasDecal('mat_harvest_tag_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#5C3B1E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E5B95C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('HARVEST', w * 0.5, h * 0.52, w - 44);
  }, { width: 256, height: 128, roughness: 0.52, metalness: 0.05 });
  mountSurfaceDecal('chest_tag_label', tagBoard, matTagDecal, [0.175 * S, 0.082 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 4. Burlap Collar, Sculpted Head, 3D Button Face & Tilted Straw Hat
  const neckRuffGeo = makeLatheProfile([
    [0, 0],
    [0.145 * S, 0],
    [0.165 * S, 0.032 * S],
    [0.125 * S, 0.075 * S],
    [0.095 * S, 0.105 * S],
    [0, 0.105 * S]
  ], 16);
  const neckRuff = markNamedPart(makeMesh('burlap_neck_collar', neckRuffGeo, matBurlap));
  neckRuff.position.set(0, L.torsoBotY + L.torsoH - 0.035 * S, 0);
  animGroup.add(neckRuff);
  neckRuffGeo.dispose();

  const headGeo = makeSmoothBlob(L.rHead, {
    wSeg: 14, hSeg: 12, amp: 0.042, freq: 2.3, scaleX: 1.02, scaleY: 1.08, scaleZ: 0.96, seed: 11
  });
  const headMesh = markNamedPart(makeMesh('burlap_sack_head', headGeo, matBurlap));
  headMesh.position.set(0, L.headY, 0);
  animGroup.add(headMesh);
  headGeo.dispose();

  const headTieGeo = makeTaperedTube([
    [-0.08 * S, L.headY - 0.04 * S, -L.rHead * 0.78],
    [-0.14 * S, L.headY - 0.08 * S, -L.rHead * 1.15],
    [-0.19 * S, L.headY - 0.14 * S, -L.rHead * 1.28]
  ], [0.048 * S, 0.036 * S, 0.052 * S], 10, 8, { capEnds: true });
  const headTie = makeMesh('burlap_head_back_knot', headTieGeo, matBurlap);
  animGroup.add(headTie);
  headTieGeo.dispose();

  const eyeBtnGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.036 * S, 0], [0.038 * S, 0.012 * S], [0.030 * S, 0.018 * S], [0, 0.019 * S]
  ], 12));
  for (const sgn of [-1, 1]) {
    const eye = makeMesh(`face_button_eye_${sgn > 0 ? 'l' : 'r'}`, eyeBtnGeo, matLeather);
    eye.position.set(sgn * 0.068 * S, L.headY + 0.022 * S, L.rHead * 0.88);
    eye.rotation.set(Math.PI * 0.5 - 0.08, 0, sgn * -0.26);
    animGroup.add(eye);
  }
  eyeBtnGeo.dispose();

  const noseGeo = makeTaperedTube([
    [0, L.headY - 0.012 * S, L.rHead * 0.84],
    [0.008 * S, L.headY - 0.022 * S, L.rHead * 1.18],
    [0.014 * S, L.headY - 0.036 * S, L.rHead * 1.44]
  ], [0.034 * S, 0.022 * S, 0.006 * S], 10, 8, { capEnds: true });
  const noseMesh = markNamedPart(makeMesh('face_carrot_nose', noseGeo, matPumpkin));
  animGroup.add(noseMesh);
  noseGeo.dispose();

  const smileGeo = makeTaperedTube([
    [-0.085 * S, L.headY - 0.055 * S, L.rHead * 0.82],
    [-0.035 * S, L.headY - 0.088 * S, L.rHead * 0.92],
    [0.035 * S, L.headY - 0.086 * S, L.rHead * 0.92],
    [0.085 * S, L.headY - 0.052 * S, L.rHead * 0.82]
  ], 0.010 * S, 12, 6, { capEnds: true });
  const smileMesh = makeMesh('face_stitched_smile', smileGeo, matLeather);
  animGroup.add(smileMesh);
  smileGeo.dispose();

  // Tilted Floppy Straw Hat (Hero Asymmetry)
  const hatGroup = makeGroup('straw_hat_group');
  hatGroup.position.set(0.012 * S, L.hatBrimY, -0.008 * S);
  hatGroup.rotation.set(-0.09, 0.14, 0.17);
  animGroup.add(hatGroup);

  const brimGeo = makeLatheProfile([
    [0, 0],
    [L.rHatBrim * 0.56, 0.028 * S],
    [L.rHatBrim * 0.86, 0.012 * S],
    [L.rHatBrim, -0.026 * S],
    [L.rHatBrim * 0.98, -0.006 * S],
    [L.rHatBrim * 0.82, 0.034 * S],
    [L.rHatBrim * 0.52, 0.054 * S],
    [0, 0.054 * S]
  ], 22);
  const hatBrim = markNamedPart(makeMesh('straw_hat_brim', brimGeo, matStraw));
  hatGroup.add(hatBrim);
  brimGeo.dispose();

  const crownGeo = makeTaperedTube([
    [0, 0.035 * S, 0],
    [-0.015 * S, 0.16 * S, -0.018 * S],
    [-0.055 * S, 0.29 * S, -0.058 * S],
    [-0.125 * S, 0.36 * S, -0.105 * S]
  ], [0.185 * S, 0.145 * S, 0.078 * S, 0.018 * S], 14, 14, { capEnds: true });
  const hatCrown = markNamedPart(makeMesh('straw_hat_crown', crownGeo, matStraw));
  hatGroup.add(hatCrown);
  crownGeo.dispose();

  const bandGeo = makeLatheProfile([
    [0, 0],
    [0.192 * S, 0],
    [0.194 * S, 0.044 * S],
    [0.182 * S, 0.052 * S],
    [0, 0.052 * S]
  ], 18);
  const hatBand = makeMesh('straw_hat_band', bandGeo, matLeather);
  hatBand.position.set(0, 0.040 * S, 0);
  hatGroup.add(hatBand);
  bandGeo.dispose();

  const hatBuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, 0.054 * S, 0.022 * S, 0.008 * S, 1, 2.8));
  const hatBuckle = makeMesh('straw_hat_buckle', hatBuckleGeo, matBrass);
  hatBuckle.position.set(0.065 * S, 0.064 * S, 0.184 * S);
  hatBuckle.rotation.y = 0.34;
  hatGroup.add(hatBuckle);
  hatBuckleGeo.dispose();

  // 5. Structural Knob 1: Hanging Brass Harvest Lantern (Left Crossbar +X)
  if (hasLantern) {
    const lanternGroup = makeGroup('hanging_lantern_group');
    animGroup.add(lanternGroup);

    const hookGeo = makeTaperedTube([
      [L.lanternX, L.crossbarY + L.rArm * 1.15, 0],
      [L.lanternX, L.crossbarY + L.rArm * 0.2, 0.045 * S],
      [L.lanternX, L.lanternHookY - 0.045 * S, 0.012 * S],
      [L.lanternX, L.lanternHookY - 0.082 * S, -0.012 * S]
    ], 0.011 * S, 12, 8, { capEnds: true });
    const hookMesh = markNamedPart(makeMesh('lantern_arm_hook', hookGeo, matBrass));
    lanternGroup.add(hookMesh);
    hookGeo.dispose();

    const chainRingGeo = new THREE.TorusGeometry(0.022 * S, 0.006 * S, 6, 12);
    for (let ci = 0; ci < 2; ci++) {
      const link = makeMesh(`lantern_chain_${ci + 1}`, chainRingGeo, matBrass);
      link.position.set(L.lanternX, L.lanternHookY - (0.095 + ci * 0.034) * S, 0);
      link.rotation.y = ci % 2 === 0 ? 0 : Math.PI * 0.5;
      lanternGroup.add(link);
    }
    chainRingGeo.dispose();

    const lanTopY = L.lanternHookY - 0.148 * S;
    const lanBotY = lanTopY - 0.24 * S;

    const lanCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [L.rLantern * 1.16, 0],
      [L.rLantern * 1.05, 0.022 * S],
      [L.rLantern * 0.62, 0.068 * S],
      [L.rLantern * 0.22, 0.092 * S],
      [0, 0.098 * S]
    ], 12));
    const lanCap = markNamedPart(makeMesh('lantern_brass_cap', lanCapGeo, matBrass));
    lanCap.position.set(L.lanternX, lanTopY - 0.065 * S, 0);
    lanternGroup.add(lanCap);
    lanCapGeo.dispose();

    const lanBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [L.rLantern * 0.85, 0],
      [L.rLantern * 1.10, 0.026 * S],
      [L.rLantern * 1.02, 0.044 * S],
      [0, 0.044 * S]
    ], 12));
    const lanBase = makeMesh('lantern_brass_base', lanBaseGeo, matBrass);
    lanBase.position.set(L.lanternX, lanBotY, 0);
    lanternGroup.add(lanBase);
    lanBaseGeo.dispose();

    for (let pi = 0; pi < 4; pi++) {
      const ang = (pi / 4) * Math.PI * 2 + Math.PI * 0.25;
      const px = L.lanternX + Math.cos(ang) * L.rLantern * 0.94;
      const pz = Math.sin(ang) * L.rLantern * 0.94;
      makeStrutBetween(
        `lantern_cage_bar_${pi + 1}`,
        [px, lanBotY + 0.032 * S, pz],
        [px, lanTopY - 0.056 * S, pz],
        0.008 * S,
        matBrass,
        { embed: 0.012 * S, radialSeg: 6, parent: lanternGroup }
      );
    }

    const glassGeo = makeLatheProfile([
      [0, 0],
      [L.rLantern * 0.78, 0],
      [L.rLantern * 0.84, 0.08 * S],
      [L.rLantern * 0.78, 0.145 * S],
      [0, 0.145 * S]
    ], 14);
    const lanGlass = makeMesh('lantern_glass_body', glassGeo, matGlass, false);
    lanGlass.position.set(L.lanternX, lanBotY + 0.038 * S, 0);
    lanternGroup.add(lanGlass);
    glassGeo.dispose();

    const flameGeo = makeSmoothBlob(0.036 * S, {
      wSeg: 10, hSeg: 8, amp: 0.06, freq: 2.5, scaleX: 0.85, scaleY: 1.55, scaleZ: 0.85, seed: 31
    });
    const lanFlame = markNamedPart(makeMesh('lantern_flame_core', flameGeo, matGlow, false));
    lanFlame.position.set(L.lanternX, lanBotY + 0.105 * S, 0);
    lanternGroup.add(lanFlame);
    flameGeo.dispose();
  }

  // 6. Structural Knob 2: Base Harvest Pumpkins & Mini Hay Bale
  if (hasBasePumpkins) {
    const pumpkinConfigs = [
      { name: 'harvest_pumpkin_1', x: -0.34 * S, z: 0.26 * S, r: 0.155 * S, h: 0.23 * S, rotY: 0.4 },
      { name: 'harvest_pumpkin_2', x: 0.36 * S, z: -0.18 * S, r: 0.125 * S, h: 0.19 * S, rotY: 1.8 }
    ];
    for (const cfg of pumpkinConfigs) {
      const pGroup = makeGroup(`${cfg.name}_group`);
      pGroup.position.set(cfg.x, 0, cfg.z);
      pGroup.rotation.y = cfg.rotY;
      animGroup.add(pGroup);

      const pBodyGeo = makeLatheProfile([
        [0, 0],
        [cfg.r * 0.68, 0],
        [cfg.r * 1.0, cfg.h * 0.35],
        [cfg.r * 0.98, cfg.h * 0.68],
        [cfg.r * 0.62, cfg.h * 0.96],
        [cfg.r * 0.24, cfg.h * 0.92],
        [0, cfg.h * 0.88]
      ], 16);
      const pBody = markNamedPart(makeMesh(cfg.name, pBodyGeo, matPumpkin));
      pGroup.add(pBody);
      pBodyGeo.dispose();

      const stemGeo = makeTaperedTube([
        [0, cfg.h * 0.84, 0],
        [0.012 * S, cfg.h * 1.08, -0.010 * S],
        [0.036 * S, cfg.h * 1.18, -0.025 * S]
      ], [0.022 * S, 0.016 * S, 0.010 * S], 8, 6, { capEnds: true });
      const stem = makeMesh(`${cfg.name}_stem`, stemGeo, matWood);
      pGroup.add(stem);
      stemGeo.dispose();
    }

    const baleGeo = makeRoundedBox(0.32 * S, 0.18 * S, 0.22 * S, 0.028 * S, 2, 2.3);
    const hayBale = markNamedPart(makeMesh('base_mini_hay_bale', baleGeo, matStraw));
    hayBale.position.set(-0.26 * S, 0.09 * S, -0.34 * S);
    hayBale.rotation.y = 0.42;
    animGroup.add(hayBale);
    baleGeo.dispose();

    for (const sx of [-0.085 * S, 0.085 * S]) {
      const twineGeo = makeRoundedBox(0.018 * S, 0.192 * S, 0.232 * S, 0.006 * S, 1, 2.8);
      const twine = makeMesh(`hay_bale_twine_${sx > 0 ? 'l' : 'r'}`, twineGeo, matLeather);
      twine.position.set(sx, 0, 0);
      hayBale.add(twine);
      twineGeo.dispose();
    }
  }

  // 7. Sockets & Analytical Colliders
  addSocket('hat_perch', hatGroup, [-0.04 * S, 0.34 * S, -0.05 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('arm_hook_l', animGroup, [L.lanternX, L.lanternHookY - 0.05 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('base_scatter_1', animGroup, [0.34 * S, L.moundH * 0.35, 0.28 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_figure_main',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addCollider({
    name: 'col_figure_crossbar',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.crossbarY, 0],
    halfExtents: [L.armSpan * 0.5, 0.12 * S, 0.14 * S],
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