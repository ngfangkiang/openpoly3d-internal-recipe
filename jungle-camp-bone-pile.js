// Asset: jungle_camp_bone_pile | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'jungle_camp_bone_pile',
  name: 'Jungle Camp Bone Pile',
  pack: 'camping_outdoor',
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
  affordances: ['placeable_floor', 'environmental_storytelling', 'camp_landmark', 'customizable_colorway'],
  sceneTags: ['jungle', 'camp', 'bones', 'skull', 'outdoor', 'tribal', 'diorama', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Crest of the bone pile for stacking lanterns, totems, or small camp loot',
    front_entry: 'Front ground approach for placing camp bowls, daggers, or trail clues',
    vfx_ember: 'Center ash bed for attaching rising smoke, sparks, or firefly VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'sun_bleached',
      options: ['sun_bleached', 'mossy_ruin', 'charred_feast']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    pileSpread: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.75,
      max: 1.35,
      step: 0.05
    },
    hasSkullTrophy: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasJungleFoliage: {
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
      label: 'Sun-Bleached Jungle Pile',
      values: { colorway: 'sun_bleached', accentColor: '', pileSpread: 1.0, hasSkullTrophy: true, hasJungleFoliage: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Charred Scraps',
      values: { colorway: 'charred_feast', accentColor: '', pileSpread: 0.75, hasSkullTrophy: false, hasJungleFoliage: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Overgrown Trophy Mound',
      values: { colorway: 'mossy_ruin', accentColor: '', pileSpread: 1.35, hasSkullTrophy: true, hasJungleFoliage: true, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Ember-Lit Night Camp',
      values: { colorway: 'charred_feast', accentColor: '#FF9E2C', pileSpread: 1.05, hasSkullTrophy: true, hasJungleFoliage: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Bare Relic Skull Cairn',
      values: { colorway: 'mossy_ruin', accentColor: '#00E5FF', pileSpread: 1.20, hasSkullTrophy: true, hasJungleFoliage: false, nightMode: false, scale: 1.10 }
    }
  },
  relatedAssets: [
    'jungle_camp_firepit',
    'tribal_bamboo_totem',
    'expedition_canvas_tent',
    'jungle_cooking_spit'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeFoliageAlphaTexture, makeGroundFoliageClump, makeCanvasDecal, mountSurfaceDecal,
    wrapRibbonOnSurface, registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['sun_bleached', 'mossy_ruin', 'charred_feast'], 'sun_bleached');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const pileSpread = clamp(options.pileSpread, 0.75, 1.35, 1.0);
  const hasSkullTrophy = options.hasSkullTrophy !== undefined ? Boolean(options.hasSkullTrophy) : true;
  const hasJungleFoliage = options.hasJungleFoliage !== undefined ? Boolean(options.hasJungleFoliage) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, pileSpread, hasSkullTrophy, hasJungleFoliage, nightMode, scale: scaleVal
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
    sun_bleached: {
      bone: '#EFE5CE', boneAged: '#CBB896', earth: '#5D4632', stone: '#767D78',
      wood: '#7A5130', vine: '#4A7C3A', brass: '#D4A24C', fernBase: '#2F6E39', fernTip: '#64AD48', ember: '#FF9E2C'
    },
    mossy_ruin: {
      bone: '#DDD8C0', boneAged: '#9D9B80', earth: '#484E3C', stone: '#627065',
      wood: '#5E4932', vine: '#3B6F3A', brass: '#C49A48', fernBase: '#245B35', fernTip: '#539B4B', ember: '#00E5FF'
    },
    charred_feast: {
      bone: '#D8C7AE', boneAged: '#8C745D', earth: '#3D3532', stone: '#585D64',
      wood: '#463328', vine: '#7A5B3A', brass: '#D99B3E', fernBase: '#3A5E32', fernTip: '#6C8F40', ember: '#FF6B2B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.sun_bleached;
  const emberHex = resolveHex(accentColor, pal.ember);

  const S = scaleVal;
  const rMound = 0.62 * pileSpread * S;
  const moundH = 0.24 * S;
  const rShaftHero = 0.036 * S;
  const rShaftSmall = 0.024 * S;
  const rStoneBase = 0.115 * S;
  const rLogBase = 0.048 * S;
  const stakeH = 0.88 * S;
  const rStake = 0.032 * S;
  const skullY = moundH + 0.13 * S;
  const L = strictLayout({
    S, pileSpread, rMound, moundH, rShaftHero, rShaftSmall,
    rStoneBase, rLogBase, stakeH, rStake, skullY,
    hasSkullTrophy, hasJungleFoliage
  });

  const matBone = makeMat('mat_bone_primary', 'organic_skin', {
    color: pal.bone, roughness: 0.46, metalness: 0.03,
    microTexture: true, microKind: 'horn_bone', weathering: roleProfile.weatheringPreset
  });
  const matBoneAged = makeMat('mat_bone_aged', 'secondary_trim', {
    color: pal.boneAged, roughness: 0.56, metalness: 0.04,
    microTexture: true, microKind: 'horn_bone', weathering: 'subtle'
  });
  const matEarth = makeMat('mat_earth_mound', 'stone_mineral', {
    color: pal.earth, roughness: 0.90, metalness: 0.02,
    microTexture: true, microKind: 'stone'
  });
  const matStone = makeMat('mat_camp_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.86, metalness: 0.03,
    microTexture: true, microKind: 'stone', weathering: 'subtle'
  });
  const matWood = makeMat('mat_camp_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.02,
    microTexture: true, microKind: 'bark', weathering: 'subtle'
  });
  const matVine = makeMat('mat_vine_rope', 'cloth_accent', {
    color: pal.vine, roughness: 0.78, metalness: 0.02,
    microTexture: true, microKind: 'woven_basket'
  });
  const matBrass = makeMat('mat_brass_charm', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matSocketDark = makeMat('mat_skull_cavity', 'stone_mineral', {
    color: '#2A231E', roughness: 0.92, metalness: 0.02
  });
  const matEmber = makeMat('mat_ember_glow', 'emissive_core', {
    color: emberHex, roughness: 0.14, metalness: 0.12,
    emissive: emberHex, emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: emberHex, dayEmissiveIntensity: 0.16,
    nightEmissive: emberHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const fernTex = makeFoliageAlphaTexture('fern_frond', {
    size: 256, seed: 19, baseColor: pal.fernBase, tipColor: pal.fernTip
  });
  const matFern = makeMat('mat_jungle_fern', 'cloth_accent', {
    color: '#FFFFFF', map: fernTex, alphaTest: 0.35,
    side: THREE.DoubleSide, roughness: 0.62, metalness: 0.02
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.sun_bleached;
    const eHex = rHex(applied.accentColor, p.ember);
    if (matByName.mat_bone_primary) matByName.mat_bone_primary.color.set(p.bone);
    if (matByName.mat_bone_aged) matByName.mat_bone_aged.color.set(p.boneAged);
    if (matByName.mat_earth_mound) matByName.mat_earth_mound.color.set(p.earth);
    if (matByName.mat_camp_stone) matByName.mat_camp_stone.color.set(p.stone);
    if (matByName.mat_camp_wood) matByName.mat_camp_wood.color.set(p.wood);
    if (matByName.mat_vine_rope) matByName.mat_vine_rope.color.set(p.vine);
    if (matByName.mat_brass_charm) matByName.mat_brass_charm.color.set(p.brass);
    if (matByName.mat_ember_glow) {
      matByName.mat_ember_glow.color.set(eHex);
      setDayEmissive(matByName.mat_ember_glow, eHex, 0.16);
      setNightEmissive(matByName.mat_ember_glow, eHex, 1.45);
    }
  });

  const addStylizedBone = (name, pA, pB, rShaft, mat, parentNode) => {
    const vA = new THREE.Vector3(pA[0], pA[1], pA[2]);
    const vB = new THREE.Vector3(pB[0], pB[1], pB[2]);
    const dir = vB.clone().sub(vA);
    const len = Math.max(dir.length(), rShaft * 4.0);
    const half = len * 0.5;
    const mid = vA.clone().add(vB).multiplyScalar(0.5);

    const grp = makeGroup(`${name}_grp`);
    grp.position.copy(mid);
    grp.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());

    const shaftGeo = makeLatheProfile([
      [0, -half],
      [rShaft * 1.18, -half * 0.94],
      [rShaft * 1.38, -half * 0.78],
      [rShaft * 0.92, -half * 0.45],
      [rShaft * 0.80, 0],
      [rShaft * 0.92, half * 0.45],
      [rShaft * 1.38, half * 0.78],
      [rShaft * 1.18, half * 0.94],
      [0, half]
    ], 10);
    const shaft = makeMesh(name, shaftGeo, mat);
    grp.add(shaft);
    shaftGeo.dispose();

    const condyleGeo = new THREE.SphereGeometry(rShaft * 1.15, 8, 6);
    for (const sy of [-1, 1]) {
      for (const sx of [-1, 1]) {
        const lobe = makeMesh(`${name}_condyle_${sy > 0 ? 't' : 'b'}_${sx > 0 ? 'l' : 'r'}`, condyleGeo, mat);
        lobe.position.set(sx * rShaft * 0.78, sy * (half - rShaft * 0.36), 0);
        lobe.scale.set(1.0, 0.92, 0.88);
        grp.add(lobe);
      }
    }
    condyleGeo.dispose();
    parentNode.add(grp);
    return grp;
  };

  // 1. Primary Mass: Flat-bottom watertight jungle earth/ash mound
  const moundGeo = makeLatheProfile([
    [0, 0],
    [L.rMound, 0],
    [L.rMound * 0.96, L.moundH * 0.28],
    [L.rMound * 0.76, L.moundH * 0.68],
    [L.rMound * 0.42, L.moundH * 0.94],
    [0, L.moundH]
  ], 18);
  const moundMesh = markNamedPart(makeMesh('bone_pile_mound', moundGeo, matEarth));
  animGroup.add(moundMesh);
  moundGeo.dispose();

  const ashCapGeo = makeSmoothBlob(L.rMound * 0.52, {
    wSeg: 12, hSeg: 8, amp: 0.12, freq: 2.8, scaleX: 1.05, scaleY: 0.34, scaleZ: 0.92, seed: 11
  });
  const ashCap = makeMesh('bone_pile_ash_cap', ashCapGeo, matEarth);
  ashCap.position.set(0.02 * S, L.moundH * 0.72, -0.02 * S);
  animGroup.add(ashCap);
  ashCapGeo.dispose();

  // Camp border stones (6 sculpted faceted rocks seated flush on y >= 0)
  const stoneAngles = [0.22, 1.24, 2.35, 3.38, 4.42, 5.48];
  for (let i = 0; i < stoneAngles.length; i++) {
    const ang = stoneAngles[i];
    const rSt = L.rStoneBase * (0.82 + (i % 3) * 0.14);
    const sx = 1.15 + (rand() - 0.5) * 0.25;
    const sy = 0.62 + (rand() - 0.5) * 0.14;
    const sz = 0.96 + (rand() - 0.5) * 0.22;
    const stGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(rSt, {
      wSeg: 8, hSeg: 6, amp: 0.14, freq: 2.4, scaleX: sx, scaleY: sy, scaleZ: sz, seed: 30 + i * 7
    })));
    const st = makeMesh(`camp_border_stone_${i + 1}`, stGeo, matStone);
    const dist = L.rMound * (0.86 + (i % 2) * 0.08);
    st.position.set(Math.cos(ang) * dist, rSt * sy * 0.68, Math.sin(ang) * dist);
    st.rotation.set((rand() - 0.5) * 0.08, ang + 0.4, (rand() - 0.5) * 0.08);
    animGroup.add(st);
    stGeo.dispose();
  }

  // 3 charred camp firewood logs protruding radially from the mound
  const logSpecs = [
    { pA: [-L.rMound * 0.36, L.moundH * 0.55, -L.rMound * 0.20], pB: [-L.rMound * 0.96, L.rLogBase * 1.05, L.rMound * 0.38] },
    { pA: [L.rMound * 0.32, L.moundH * 0.50, L.rMound * 0.18], pB: [L.rMound * 0.94, L.rLogBase * 1.05, -L.rMound * 0.28] },
    { pA: [-L.rMound * 0.10, L.moundH * 0.52, -L.rMound * 0.34], pB: [L.rMound * 0.28, L.rLogBase * 1.05, -L.rMound * 0.92] }
  ];
  for (let i = 0; i < logSpecs.length; i++) {
    const ls = logSpecs[i];
    const mid = [
      (ls.pA[0] + ls.pB[0]) * 0.5,
      (ls.pA[1] + ls.pB[1]) * 0.5 + 0.015 * S,
      (ls.pA[2] + ls.pB[2]) * 0.5
    ];
    const logGeo = makeTaperedTube([ls.pA, mid, ls.pB], [L.rLogBase * 0.82, L.rLogBase, L.rLogBase * 0.94], 10, 8, { capEnds: true });
    const logMesh = markNamedPart(makeMesh(`charred_camp_log_${i + 1}`, logGeo, matWood));
    animGroup.add(logMesh);
    logGeo.dispose();
  }

  // 2. Secondary Mass: Hero Criss-Crossed Femur Pile (front, sides, and back_34 coverage)
  const heroBones = [
    { name: 'femur_hero_front_l', a: [-0.34 * L.pileSpread * S, 0.07 * S, 0.30 * L.pileSpread * S], b: [0.16 * L.pileSpread * S, L.moundH + 0.05 * S, 0.06 * L.pileSpread * S], r: L.rShaftHero, m: matBone },
    { name: 'femur_hero_front_r', a: [0.36 * L.pileSpread * S, 0.07 * S, 0.24 * L.pileSpread * S], b: [-0.14 * L.pileSpread * S, L.moundH + 0.07 * S, 0.02 * L.pileSpread * S], r: L.rShaftHero * 0.96, m: matBoneAged },
    { name: 'femur_hero_back_l', a: [-0.32 * L.pileSpread * S, 0.08 * S, -0.30 * L.pileSpread * S], b: [0.18 * L.pileSpread * S, L.moundH + 0.06 * S, -0.06 * L.pileSpread * S], r: L.rShaftHero, m: matBone },
    { name: 'femur_hero_back_r', a: [0.34 * L.pileSpread * S, 0.08 * S, -0.26 * L.pileSpread * S], b: [-0.12 * L.pileSpread * S, L.moundH + 0.04 * S, -0.14 * L.pileSpread * S], r: L.rShaftHero * 0.92, m: matBoneAged },
    { name: 'femur_hero_crest_1', a: [-0.24 * L.pileSpread * S, L.moundH * 0.78, -0.08 * L.pileSpread * S], b: [0.24 * L.pileSpread * S, L.moundH + 0.09 * S, 0.14 * L.pileSpread * S], r: L.rShaftHero * 0.94, m: matBone },
    { name: 'femur_hero_crest_2', a: [-0.22 * L.pileSpread * S, L.moundH + 0.04 * S, 0.18 * L.pileSpread * S], b: [0.22 * L.pileSpread * S, L.moundH * 0.85, -0.18 * L.pileSpread * S], r: L.rShaftHero * 0.90, m: matBone }
  ];
  for (let i = 0; i < heroBones.length; i++) {
    const hb = heroBones[i];
    const grp = addStylizedBone(hb.name, hb.a, hb.b, hb.r, hb.m, animGroup);
    if (i < 2) markNamedPart(grp);
  }

  // Curved Spine & Ribcage Arc on left-rear quadrant (Hero Asymmetry)
  const ribGroup = markNamedPart(makeGroup('ribcage_cluster'));
  const spinePts = [
    [-0.36 * L.pileSpread * S, 0.08 * S, -0.18 * L.pileSpread * S],
    [-0.28 * L.pileSpread * S, L.moundH * 0.85, -0.10 * L.pileSpread * S],
    [-0.14 * L.pileSpread * S, L.moundH + 0.08 * S, -0.18 * L.pileSpread * S],
    [0.04 * L.pileSpread * S, L.moundH + 0.04 * S, -0.28 * L.pileSpread * S]
  ];
  const spineGeo = makeTaperedTube(spinePts, [0.028 * S, 0.032 * S, 0.026 * S, 0.020 * S], 12, 7, { capEnds: true });
  ribGroup.add(makeMesh('beast_spine_column', spineGeo, matBoneAged));
  spineGeo.dispose();

  const vertGeo = makeRoundedBox(0.056 * S, 0.036 * S, 0.044 * S, 0.010 * S, 1, 2.4);
  for (let i = 0; i < 4; i++) {
    const t = i / 3;
    const vx = spinePts[0][0] * (1 - t) + spinePts[3][0] * t;
    const vy = spinePts[0][1] * (1 - t) + spinePts[3][1] * t + Math.sin(t * Math.PI) * 0.08 * S;
    const vz = spinePts[0][2] * (1 - t) + spinePts[3][2] * t;
    const vMesh = makeMesh(`vertebra_disc_${i + 1}`, vertGeo, matBone);
    vMesh.position.set(vx, vy, vz);
    vMesh.rotation.set(0.25, 0.55 + i * 0.2, 0.35);
    ribGroup.add(vMesh);
  }
  vertGeo.dispose();

  for (let i = 0; i < 5; i++) {
    const t = i / 4;
    const bx = (-0.33 + t * 0.32) * L.pileSpread * S;
    const by = (0.10 + Math.sin(t * Math.PI) * 0.14) * S;
    const bz = (-0.16 - t * 0.10) * L.pileSpread * S;
    const ribArcH = (0.24 - Math.abs(t - 0.5) * 0.10) * S;
    const ribPts = [
      [bx, by, bz],
      [bx - 0.08 * S, by + ribArcH * 0.72, bz + 0.05 * S],
      [bx - 0.02 * S, by + ribArcH, bz + 0.16 * S],
      [bx + 0.06 * S, by + ribArcH * 0.52, bz + 0.24 * S]
    ];
    const ribGeo = makeTaperedTube(ribPts, [0.018 * S, 0.016 * S, 0.013 * S, 0.008 * S], 10, 6, { capEnds: true });
    ribGroup.add(makeMesh(`beast_rib_${i + 1}`, ribGeo, i % 2 === 0 ? matBone : matBoneAged));
    ribGeo.dispose();
  }
  animGroup.add(ribGroup);

  // 4 smaller scattered perimeter bones
  const smallBones = [
    { a: [-0.08 * L.pileSpread * S, 0.05 * S, 0.48 * L.pileSpread * S], b: [0.22 * L.pileSpread * S, 0.06 * S, 0.42 * L.pileSpread * S] },
    { a: [0.46 * L.pileSpread * S, 0.05 * S, 0.08 * L.pileSpread * S], b: [0.38 * L.pileSpread * S, 0.12 * S, -0.18 * L.pileSpread * S] },
    { a: [-0.46 * L.pileSpread * S, 0.05 * S, 0.12 * L.pileSpread * S], b: [-0.36 * L.pileSpread * S, 0.10 * S, 0.34 * L.pileSpread * S] },
    { a: [-0.14 * L.pileSpread * S, 0.05 * S, -0.46 * L.pileSpread * S], b: [0.16 * L.pileSpread * S, 0.09 * S, -0.42 * L.pileSpread * S] }
  ];
  for (let i = 0; i < smallBones.length; i++) {
    addStylizedBone(`scattered_bone_${i + 1}`, smallBones[i].a, smallBones[i].b, L.rShaftSmall, i % 2 === 0 ? matBone : matBoneAged, animGroup);
  }

  // 3. Hero Focal Point: Horned Beast Skull & Lashed Camp Totem Stake
  if (hasSkullTrophy) {
    const skullGroup = markNamedPart(makeGroup('beast_skull_trophy'));
    skullGroup.position.set(0.02 * S, L.skullY, 0.06 * L.pileSpread * S);
    skullGroup.rotation.set(-0.20, 0.24, -0.06);

    const craniumGeo = makeSmoothBlob(0.145 * S, {
      wSeg: 14, hSeg: 10, amp: 0.07, freq: 2.2, scaleX: 0.96, scaleY: 0.86, scaleZ: 1.08, seed: 41
    });
    skullGroup.add(makeMesh('skull_cranium', craniumGeo, matBone));
    craniumGeo.dispose();

    const snoutGeo = makeRoundedBox(0.145 * S, 0.105 * S, 0.165 * S, 0.032 * S, { segments: 2, smoothness: 2.35, taper: 0.78 });
    const snout = makeMesh('skull_snout', snoutGeo, matBone);
    snout.position.set(0, -0.035 * S, 0.145 * S);
    snout.rotation.x = 0.14;
    skullGroup.add(snout);
    snoutGeo.dispose();

    const browGeo = makeRoundedBox(0.24 * S, 0.044 * S, 0.075 * S, 0.016 * S, 2, 2.3);
    const brow = makeMesh('skull_brow_ridge', browGeo, matBoneAged);
    brow.position.set(0, 0.042 * S, 0.105 * S);
    skullGroup.add(brow);
    browGeo.dispose();

    const eyeGeo = new THREE.SphereGeometry(0.042 * S, 10, 8);
    const nostrilGeo = new THREE.SphereGeometry(0.018 * S, 8, 6);
    const fangGeo = makeLatheProfile([[0, -0.036 * S], [0.014 * S, -0.008 * S], [0.016 * S, 0.012 * S], [0, 0.016 * S]], 8);
    for (const sx of [-1, 1]) {
      const eye = makeMesh(`skull_eye_socket_${sx > 0 ? 'l' : 'r'}`, eyeGeo, matSocketDark, false);
      eye.position.set(sx * 0.076 * S, 0.006 * S, 0.118 * S);
      eye.scale.set(0.95, 0.82, 0.55);
      skullGroup.add(eye);

      const nostril = makeMesh(`skull_nostril_${sx > 0 ? 'l' : 'r'}`, nostrilGeo, matSocketDark, false);
      nostril.position.set(sx * 0.026 * S, -0.024 * S, 0.222 * S);
      nostril.scale.set(0.85, 1.15, 0.55);
      skullGroup.add(nostril);

      const fangOuter = makeMesh(`skull_fang_outer_${sx > 0 ? 'l' : 'r'}`, fangGeo, matBoneAged);
      fangOuter.position.set(sx * 0.046 * S, -0.095 * S, 0.195 * S);
      skullGroup.add(fangOuter);

      const fangInner = makeMesh(`skull_fang_inner_${sx > 0 ? 'l' : 'r'}`, fangGeo, matBone);
      fangInner.position.set(sx * 0.020 * S, -0.092 * S, 0.212 * S);
      fangInner.scale.set(0.75, 0.80, 0.75);
      skullGroup.add(fangInner);

      const hornPts = [
        [sx * 0.092 * S, 0.055 * S, 0.025 * S],
        [sx * 0.185 * S, 0.105 * S, 0.040 * S],
        [sx * 0.245 * S, 0.195 * S, 0.085 * S],
        [sx * 0.220 * S, 0.295 * S, 0.135 * S]
      ];
      const hornGeo = makeTaperedTube(hornPts, [0.042 * S, 0.032 * S, 0.020 * S, 0.006 * S], 12, 8, { capEnds: true });
      skullGroup.add(makeMesh(`skull_horn_${sx > 0 ? 'l' : 'r'}`, hornGeo, matBoneAged));
      hornGeo.dispose();
    }
    eyeGeo.dispose(); nostrilGeo.dispose(); fangGeo.dispose();

    const jawGeo = makeRoundedBox(0.135 * S, 0.048 * S, 0.155 * S, 0.016 * S, 2, 2.4);
    const jaw = makeMesh('skull_mandible', jawGeo, matBoneAged);
    jaw.position.set(0, -0.115 * S, 0.115 * S);
    jaw.rotation.x = 0.26;
    skullGroup.add(jaw);
    jawGeo.dispose();

    animGroup.add(skullGroup);

    // Asymmetric Lashed Camp Totem Stake rising from rear-right
    const stakeGroup = markNamedPart(makeGroup('camp_totem_stake'));
    stakeGroup.position.set(0.26 * L.pileSpread * S, 0.04 * S, -0.22 * L.pileSpread * S);
    stakeGroup.rotation.set(-0.08, -0.35, -0.10);

    const stakeGeo = makeTaperedTube(
      [[0, 0, 0], [0, L.stakeH * 0.48, 0.015 * S], [0, L.stakeH * 0.88, 0], [0, L.stakeH, 0]],
      [L.rStake * 1.15, L.rStake, L.rStake * 0.86, 0.006 * S],
      12, 8, { capEnds: true }
    );
    stakeGroup.add(makeMesh('totem_stake_shaft', stakeGeo, matWood));
    stakeGeo.dispose();

    const wrapGeo = wrapRibbonOnSurface(L.rStake * 1.02, L.stakeH * 0.52, L.stakeH * 0.72, {
      turns: 3.5, samples: 28, thickness: 0.009 * S, width: 0.020 * S, profile: 'strap'
    });
    stakeGroup.add(makeMesh('totem_vine_lashing', wrapGeo, matVine));
    wrapGeo.dispose();

    const crossGeo = makeTaperedTube(
      [[-0.18 * S, L.stakeH * 0.68, 0], [0, L.stakeH * 0.69, 0.01 * S], [0.18 * S, L.stakeH * 0.67, 0]],
      [0.016 * S, 0.022 * S, 0.016 * S], 8, 7, { capEnds: true }
    );
    stakeGroup.add(makeMesh('totem_crossbar', crossGeo, matWood));
    crossGeo.dispose();

    const ringGeo = new THREE.TorusGeometry(0.038 * S, 0.009 * S, 8, 14);
    const brassRing = makeMesh('totem_brass_collar', ringGeo, matBrass);
    brassRing.rotation.x = Math.PI / 2;
    brassRing.position.set(0, L.stakeH * 0.74, 0);
    stakeGroup.add(brassRing);
    ringGeo.dispose();

    const charmCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0)));
    const charmCrystal = makeMesh('totem_ember_talisman', charmCrystalGeo, matEmber, false);
    charmCrystal.position.set(0.14 * S, L.stakeH * 0.56, 0.015 * S);
    charmCrystal.scale.set(0.85, 1.35, 0.85);
    stakeGroup.add(charmCrystal);
    charmCrystalGeo.dispose();

    const cordGeo = makeTaperedTube(
      [[0.14 * S, L.stakeH * 0.67, 0], [0.14 * S, L.stakeH * 0.59, 0.012 * S]],
      [0.006 * S, 0.006 * S], 6, 6, { capEnds: true }
    );
    stakeGroup.add(makeMesh('totem_charm_cord', cordGeo, matVine));
    cordGeo.dispose();

    // Carved wooden camp warning plaque with 256x128 canvas glyph decal
    const plaqueGeo = makeRoundedBox(0.22 * S, 0.11 * S, 0.026 * S, 0.008 * S, 1, 2.5);
    const plaque = makeMesh('totem_warning_plaque', plaqueGeo, matWood);
    plaque.position.set(0, L.stakeH * 0.68, 0.036 * S);
    stakeGroup.add(plaque);
    plaqueGeo.dispose();

    const matPlaqueDecal = makeCanvasDecal('mat_camp_plaque_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#4B321C';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#D4A24C';
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(8, 8, w - 16, h - 16);
      ctx2d.fillStyle = '#EFE5CE';
      ctx2d.beginPath();
      ctx2d.arc(w * 0.24, h * 0.48, 22, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.fillStyle = '#4B321C';
      ctx2d.beginPath();
      ctx2d.arc(w * 0.20, h * 0.45, 5, 0, Math.PI * 2);
      ctx2d.arc(w * 0.28, h * 0.45, 5, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.fillStyle = '#EFE5CE';
      ctx2d.font = 'bold 26px sans-serif';
      ctx2d.textAlign = 'left';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('CAMP', w * 0.42, h * 0.50, w * 0.50);
    }, { width: 256, height: 128, roughness: 0.58, metalness: 0.05 });
    mountSurfaceDecal('totem_plaque_glyph', plaque, matPlaqueDecal, [0.19 * S, 0.088 * S], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: stakeGroup
    });

    animGroup.add(stakeGroup);
  }

  // 4. Tertiary Detail: Localized Glowing Ember Coals (<= 10% accent rule)
  const emberGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(0.034 * S, 0)));
  const emberPos = [
    [-0.14 * L.pileSpread * S, L.moundH * 0.88, 0.16 * L.pileSpread * S],
    [0.16 * L.pileSpread * S, L.moundH * 0.84, 0.12 * L.pileSpread * S],
    [-0.08 * L.pileSpread * S, L.moundH * 0.90, -0.14 * L.pileSpread * S],
    [0.12 * L.pileSpread * S, L.moundH * 0.78, -0.18 * L.pileSpread * S]
  ];
  for (let i = 0; i < emberPos.length; i++) {
    const emb = makeMesh(`camp_ember_coal_${i + 1}`, emberGeo, matEmber, false);
    emb.position.set(emberPos[i][0], emberPos[i][1], emberPos[i][2]);
    emb.rotation.set(0.4 * i, 0.9 * i, 0.3 * i);
    emb.scale.set(1.2, 0.72, 1.0);
    animGroup.add(emb);
  }
  emberGeo.dispose();

  // 5. Optional Jungle Foliage & Crawling Vines
  if (hasJungleFoliage) {
    const fernPositions = [
      [-L.rMound * 0.88, 0.01 * S, L.rMound * 0.42, 0.35],
      [-L.rMound * 0.78, 0.01 * S, -L.rMound * 0.62, 1.85],
      [L.rMound * 0.82, 0.01 * S, -L.rMound * 0.56, 3.60],
      [L.rMound * 0.74, 0.01 * S, L.rMound * 0.58, 5.10]
    ];
    for (let i = 0; i < fernPositions.length; i++) {
      const fp = fernPositions[i];
      const fern = makeGroundFoliageClump(`jungle_fern_clump_${i + 1}`, matFern, {
        blades: 6, width: 0.18 * S, height: 0.28 * S, tiltDeg: 42, shadow: false
      });
      fern.position.set(fp[0], fp[1], fp[2]);
      fern.rotation.y = fp[3];
      animGroup.add(fern);
    }

    const vine1Geo = makeTaperedTube([
      [-L.rMound * 0.82, 0.03 * S, -L.rMound * 0.22],
      [-L.rMound * 0.45, L.moundH * 0.96, -L.rMound * 0.08],
      [0.02 * S, L.moundH + 0.05 * S, 0.18 * L.pileSpread * S],
      [L.rMound * 0.54, 0.08 * S, L.rMound * 0.44]
    ], [0.014 * S, 0.016 * S, 0.013 * S, 0.008 * S], 14, 6, { capEnds: true });
    animGroup.add(makeMesh('jungle_crawling_vine_1', vine1Geo, matVine));
    vine1Geo.dispose();

    const vine2Geo = makeTaperedTube([
      [L.rMound * 0.72, 0.03 * S, -L.rMound * 0.40],
      [L.rMound * 0.26, L.moundH * 0.92, -L.rMound * 0.32],
      [-L.rMound * 0.24, L.moundH * 0.86, -L.rMound * 0.42],
      [-L.rMound * 0.62, 0.04 * S, -L.rMound * 0.52]
    ], [0.013 * S, 0.015 * S, 0.012 * S, 0.008 * S], 12, 6, { capEnds: true });
    animGroup.add(makeMesh('jungle_crawling_vine_2', vine2Geo, matVine));
    vine2Geo.dispose();
  }

  addSocket('top_stack', animGroup, [0, hasSkullTrophy ? L.skullY + 0.16 * S : L.moundH + 0.10 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('front_entry', animGroup, [0, 0.02 * S, L.rMound * 0.95], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('vfx_ember', animGroup, [0, L.moundH * 0.95, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_impact']
  });

  addAutoCollider(animGroup, {
    name: 'col_bone_pile_mound',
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