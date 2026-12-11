// Asset: skull_pile | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
export const meta = {
  id: 'skull_pile',
  name: 'Dungeon Skull Pile',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.65,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'atmospheric_landmark', 'ritual_focal_point', 'customizable_colorway'],
  sceneTags: ['dungeon', 'crypt', 'skull', 'bones', 'ritual', 'prop', 'fantasy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Crown of apex hero skull for floating status VFX, crowns, or small pickups',
    front_entry: 'Front offering ledge on the stone plinth for small loot or ritual items'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'aged_bone',
      options: ['aged_bone', 'catacomb_ash', 'cursed_obsidian']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    pileHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.58,
      min: 0.42,
      max: 0.80,
      step: 0.04
    },
    skullCount: {
      type: 'integer',
      group: 'structure',
      default: 6,
      min: 3,
      max: 9,
      step: 1
    },
    hasRitualCandles: {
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
      max: 1.40,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Aged Crypt Cairn',
      values: { colorway: 'aged_bone', accentColor: '', pileHeight: 0.58, skullCount: 6, hasRitualCandles: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Small Ash Heap',
      values: { colorway: 'catacomb_ash', accentColor: '', pileHeight: 0.42, skullCount: 3, hasRitualCandles: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Ossuary Mound',
      values: { colorway: 'aged_bone', accentColor: '#FF9E2C', pileHeight: 0.78, skullCount: 9, hasRitualCandles: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Cursed Soul Cairn',
      values: { colorway: 'cursed_obsidian', accentColor: '#00E5FF', pileHeight: 0.62, skullCount: 7, hasRitualCandles: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Unlit Catacomb Stack',
      values: { colorway: 'catacomb_ash', accentColor: '#FF3B6B', pileHeight: 0.50, skullCount: 5, hasRitualCandles: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'iron_dungeon_brazier',
    'stone_crypt_altar',
    'skeleton_warrior_shield',
    'cursed_soul_lantern'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight, makeDiamondBlade,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['aged_bone', 'catacomb_ash', 'cursed_obsidian'], 'aged_bone');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const pileHeight = clamp(options.pileHeight, 0.42, 0.80, 0.58);
  const skullCount = clampInt(options.skullCount, 3, 9, 6);
  const hasRitualCandles = options.hasRitualCandles !== undefined ? Boolean(options.hasRitualCandles) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.40, 1.0);

  setAppliedOptions({
    colorway, accentColor, pileHeight, skullCount, hasRitualCandles, nightMode, scale: scaleVal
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
    aged_bone: {
      bone: '#E6DCC8',
      boneDark: '#BFA98A',
      stone: '#626974',
      soil: '#443E3B',
      iron: '#3E4550',
      wax: '#F2E4C6',
      glow: '#FF9E2C'
    },
    catacomb_ash: {
      bone: '#D4D0C8',
      boneDark: '#9A968E',
      stone: '#525862',
      soil: '#383A3F',
      iron: '#4C5460',
      wax: '#D8CFC2',
      glow: '#FF3B6B'
    },
    cursed_obsidian: {
      bone: '#B8C0CC',
      boneDark: '#7C8696',
      stone: '#343A46',
      soil: '#242830',
      iron: '#2C313B',
      wax: '#8C3348',
      glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.aged_bone;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const rPlinth = 0.58 * S;
  const plinthH = 0.085 * S;
  const moundH = Math.max(0.24 * S, (pileHeight - 0.20) * S);
  const rMound = rPlinth * 0.68;
  const rSkull = 0.105 * S;
  const apexY = plinthH + moundH * 0.88;
  const apexTopY = apexY + rSkull * 1.24;

  const L = strictLayout({
    S,
    rPlinth,
    plinthH,
    moundH,
    rMound,
    rSkull,
    apexY,
    apexTopY,
    skullCount,
    hasRitualCandles
  });

  const matBone = makeMat('mat_bone_primary', 'primary_surface', {
    color: pal.bone,
    roughness: 0.58,
    metalness: 0.02,
    microTexture: true,
    microKind: 'horn_bone',
    aoMode: 'warm',
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matBoneDark = makeMat('mat_bone_dark', 'secondary_trim', {
    color: pal.boneDark,
    roughness: 0.72,
    metalness: 0.02,
    microTexture: true,
    microKind: 'horn_bone',
    aoMode: 'warm'
  });
  const matVoid = makeMat('mat_socket_void', 'secondary_trim', {
    color: '#1E1A1D',
    roughness: 0.90,
    metalness: 0.0
  });
  const matStone = makeMat('mat_stone_plinth', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone',
    weathering: 'subtle'
  });
  const matSoil = makeMat('mat_soil_mound', 'stone_mineral', {
    color: pal.soil,
    roughness: 0.92,
    metalness: 0.0,
    microTexture: true,
    microKind: 'stone'
  });
  const matIron = makeMat('mat_iron_scrap', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.28,
    metalness: 0.56,
    hdrMetalness: 0.88
  });
  const matLeather = makeMat('mat_hilt_leather', 'cloth_accent', {
    color: '#5A3A22',
    roughness: 0.74,
    metalness: 0.02,
    microTexture: true,
    microKind: 'leather'
  });
  const matWax = makeMat('mat_candle_wax', 'cloth_accent', {
    color: pal.wax,
    roughness: 0.42,
    metalness: 0.02,
    surfaceFinish: 'satin'
  });
  const matGlow = makeMat('mat_ember_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.24,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.aged_bone;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_bone_primary) matByName.mat_bone_primary.color.set(p.bone);
    if (matByName.mat_bone_dark) matByName.mat_bone_dark.color.set(p.boneDark);
    if (matByName.mat_stone_plinth) matByName.mat_stone_plinth.color.set(p.stone);
    if (matByName.mat_soil_mound) matByName.mat_soil_mound.color.set(p.soil);
    if (matByName.mat_iron_scrap) matByName.mat_iron_scrap.color.set(p.iron);
    if (matByName.mat_candle_wax) matByName.mat_candle_wax.color.set(p.wax);
    if (matByName.mat_ember_glow) {
      matByName.mat_ember_glow.color.set(gHex);
      setDayEmissive(matByName.mat_ember_glow, gHex, 0.24);
      setNightEmissive(matByName.mat_ember_glow, gHex, 1.45);
    }
  });

  // 1. Octagonal Crypt Stone Plinth (flat facet facing +Z for decal)
  const octPts = [];
  for (let i = 0; i < 8; i++) {
    const a = (i + 0.5) * (Math.PI / 4);
    octPts.push([Math.cos(a) * L.rPlinth, Math.sin(a) * L.rPlinth]);
  }
  const plinthGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(octPts, L.plinthH, 0.014 * S, {
    axis: 'y',
    cornerRadius: 0.03 * S,
    bevelSegments: 2
  }));
  const plinthMesh = markNamedPart(makeMesh('crypt_stone_plinth', plinthGeo, matStone));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  // Front Carved Crypt Rune Decal on +Z Plinth Facet
  const matRuneDecal = makeCanvasDecal('mat_crypt_rune_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#C9BFA8';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(10, 8, w - 20, h - 16);
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, 14);
    ctx2d.lineTo(w * 0.5 + 18, h * 0.5);
    ctx2d.lineTo(w * 0.5, h - 14);
    ctx2d.lineTo(w * 0.5 - 18, h * 0.5);
    ctx2d.closePath();
    ctx2d.stroke();
    for (const sx of [-1, 1]) {
      const cx = w * 0.5 + sx * 56;
      ctx2d.beginPath();
      ctx2d.moveTo(cx - 12, h * 0.5);
      ctx2d.lineTo(cx + 12, h * 0.5);
      ctx2d.moveTo(cx, h * 0.25);
      ctx2d.lineTo(cx + sx * 10, h * 0.75);
      ctx2d.stroke();
    }
  }, { width: 256, height: 64, roughness: 0.82, metalness: 0.04, transparent: true });
  mountSurfaceDecal('plinth_front_rune', plinthMesh, matRuneDecal, [0.24 * S, 0.056 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 4 Perimeter Cairn Curb Stones (ground-seated, framing all 4 views)
  const curbCoords = [
    [-0.78, 0.42, 0.28, 0.16, 0.11, 0.14],
    [0.76, 0.44, -0.34, 0.15, 0.10, 0.13],
    [-0.74, -0.50, -0.52, 0.18, 0.12, 0.15],
    [0.74, -0.48, 0.44, 0.17, 0.11, 0.14]
  ];
  for (const [idx, [fx, fz, yaw, cw, ch, cd]] of curbCoords.entries()) {
    const stoneGeo = bakeConvexEdgeHighlight(makeFaceted(
      makeRoundedBox(cw * S, ch * S, cd * S, 0.022 * S, 1, 2.3)
    ));
    const curb = makeMesh(`cairn_stone_${idx + 1}`, stoneGeo, matStone);
    curb.position.set(fx * L.rPlinth, L.plinthH * 0.55 + ch * S * 0.36, fz * L.rPlinth);
    curb.rotation.set(0, yaw, 0);
    animGroup.add(curb);
    stoneGeo.dispose();
  }

  // Central Ash & Rubble Core Mound
  const moundGeo = makeSmoothBlob(L.rMound, {
    wSeg: 14,
    hSeg: 10,
    amp: 0.08,
    freq: 2.8,
    scaleX: 1.04,
    scaleY: (L.moundH / L.rMound) * 0.96,
    scaleZ: 1.0,
    seed: 19
  });
  const moundMesh = markNamedPart(makeMesh('ash_rubble_mound', moundGeo, matSoil));
  moundMesh.position.set(0, L.plinthH + L.moundH * 0.34, 0);
  animGroup.add(moundMesh);
  moundGeo.dispose();

  // Reusable Stylized Skull Geometries
  const rS = L.rSkull;
  const craniumGeo = makeLatheProfile([
    [0, -0.78 * rS],
    [0.54 * rS, -0.74 * rS],
    [0.86 * rS, -0.42 * rS],
    [1.00 * rS, -0.02 * rS],
    [0.98 * rS, 0.42 * rS],
    [0.76 * rS, 0.80 * rS],
    [0.36 * rS, 0.98 * rS],
    [0, 1.02 * rS]
  ], 14, [0.96, 1.0, 1.08], 35);

  const maxillaGeo = makeRoundedBox(1.16 * rS, 0.62 * rS, 0.82 * rS, 0.18 * rS, 1, 2.2, 0.88);
  const teethGeo = makeBeveledExtrude([
    [-0.42 * rS, 0.14 * rS],
    [0.42 * rS, 0.14 * rS],
    [0.36 * rS, -0.18 * rS],
    [0.18 * rS, -0.18 * rS],
    [0.14 * rS, -0.05 * rS],
    [0.08 * rS, -0.18 * rS],
    [-0.08 * rS, -0.18 * rS],
    [-0.14 * rS, -0.05 * rS],
    [-0.18 * rS, -0.18 * rS],
    [-0.36 * rS, -0.18 * rS]
  ], 0.22 * rS, 0.03 * rS, { axis: 'z', cornerRadius: 0.02 * rS, bevelSegments: 1 });

  const eyeSocketGeo = makeLatheProfile([
    [0, -0.16 * rS],
    [0.24 * rS, -0.12 * rS],
    [0.29 * rS, 0.06 * rS],
    [0.22 * rS, 0.16 * rS],
    [0, 0.18 * rS]
  ], 10, [1.0, 1.0, 0.72], 25);

  const browRidgeGeo = makeRoundedBox(1.38 * rS, 0.24 * rS, 0.48 * rS, 0.08 * rS, 1, 2.2);
  const noseCavityGeo = makeBeveledExtrude([
    [0, 0.16 * rS],
    [0.13 * rS, -0.12 * rS],
    [0, -0.07 * rS],
    [-0.13 * rS, -0.12 * rS]
  ], 0.18 * rS, 0.02 * rS, { axis: 'z', cornerRadius: 0.018 * rS, bevelSegments: 1 });

  const emberGeo = new THREE.SphereGeometry(0.11 * rS, 8, 6);

  const buildStylizedSkull = (idx, pos, rot, scaleMul, isHero) => {
    const grp = makeGroup(isHero ? 'hero_apex_skull' : `skull_${idx + 1}`);
    grp.position.set(pos[0], pos[1], pos[2]);
    grp.rotation.set(rot[0], rot[1], rot[2]);
    grp.scale.set(scaleMul, scaleMul, scaleMul);

    const boneMat = idx % 3 === 2 ? matBoneDark : matBone;
    const cranium = makeMesh(`skull_${idx + 1}_cranium`, craniumGeo, boneMat);
    grp.add(cranium);

    const brow = makeMesh(`skull_${idx + 1}_brow`, browRidgeGeo, boneMat);
    brow.position.set(0, 0.10 * rS, 0.78 * rS);
    grp.add(brow);

    const maxilla = makeMesh(`skull_${idx + 1}_maxilla`, maxillaGeo, boneMat);
    maxilla.position.set(0, -0.44 * rS, 0.56 * rS);
    grp.add(maxilla);

    const teeth = makeMesh(`skull_${idx + 1}_teeth`, teethGeo, matBoneDark);
    teeth.position.set(0, -0.76 * rS, 0.86 * rS);
    grp.add(teeth);

    for (const sx of [-1, 1]) {
      const eye = makeMesh(`skull_${idx + 1}_eye_${sx > 0 ? 'l' : 'r'}`, eyeSocketGeo, matVoid, false);
      eye.rotation.x = Math.PI * 0.5;
      eye.position.set(sx * 0.34 * rS, -0.14 * rS, 0.88 * rS);
      grp.add(eye);

      if (isHero) {
        const ember = makeMesh(`hero_skull_ember_${sx > 0 ? 'l' : 'r'}`, emberGeo, matGlow, false);
        ember.position.set(sx * 0.34 * rS, -0.14 * rS, 0.96 * rS);
        grp.add(ember);
      }
    }

    const nose = makeMesh(`skull_${idx + 1}_nose`, noseCavityGeo, matVoid, false);
    nose.position.set(0, -0.42 * rS, 0.95 * rS);
    grp.add(nose);

    if (isHero) {
      const jawGeo = makeTaperedTube([
        [-0.56 * rS, -0.58 * rS, 0.16 * rS],
        [-0.46 * rS, -0.96 * rS, 0.64 * rS],
        [0, -1.02 * rS, 0.92 * rS],
        [0.46 * rS, -0.96 * rS, 0.64 * rS],
        [0.56 * rS, -0.58 * rS, 0.16 * rS]
      ], [0.16 * rS, 0.17 * rS, 0.19 * rS, 0.17 * rS, 0.16 * rS], 12, 8, { profile: 'd_trim' });
      const jaw = makeMesh('hero_skull_jaw', jawGeo, matBoneDark);
      grp.add(jaw);
      jawGeo.dispose();

      const crownGeo = new THREE.TorusGeometry(0.95 * rS, 0.085 * rS, 8, 18);
      const crown = markNamedPart(makeMesh('hero_iron_circlet', crownGeo, matIron));
      crown.rotation.x = Math.PI * 0.5 - 0.14;
      crown.position.set(0, 0.46 * rS, -0.02 * rS);
      grp.add(crown);
      crownGeo.dispose();

      const spikeGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0], [0.10 * rS, 0.02 * rS], [0.06 * rS, 0.16 * rS], [0, 0.28 * rS]
      ], 6)));
      for (const ang of [-0.52, 0, 0.52]) {
        const sp = makeMesh(`hero_circlet_spike_${ang === 0 ? 'c' : ang > 0 ? 'l' : 'r'}`, spikeGeo, matIron);
        sp.position.set(Math.sin(ang) * 0.95 * rS, 0.52 * rS, Math.cos(ang) * 0.95 * rS);
        grp.add(sp);
      }
      spikeGeo.dispose();
    }

    if (isHero) markNamedPart(grp);
    animGroup.add(grp);
  };

  // 2. Deterministic Pyramid Skull Slots (non-overlapping, 360-degree facing)
  const SKULL_SLOTS = [
    { pos: [0, L.apexY, 0.02 * S], rot: [-0.10, 0.14, 0.08], sc: 1.16, hero: true },
    { pos: [-0.36 * L.rPlinth, L.plinthH + rS * 0.86, 0.34 * L.rPlinth], rot: [0.12, -0.46, -0.18], sc: 0.96, hero: false },
    { pos: [0.36 * L.rPlinth, L.plinthH + rS * 0.84, 0.30 * L.rPlinth], rot: [-0.08, 0.54, 0.16], sc: 0.94, hero: false },
    { pos: [-0.04 * L.rPlinth, L.plinthH + rS * 0.86, -0.36 * L.rPlinth], rot: [0.10, 2.96, -0.14], sc: 0.98, hero: false },
    { pos: [-0.36 * L.rPlinth, L.plinthH + L.moundH * 0.52, -0.08 * L.rPlinth], rot: [-0.14, -1.38, 0.20], sc: 0.92, hero: false },
    { pos: [0.36 * L.rPlinth, L.plinthH + L.moundH * 0.50, -0.10 * L.rPlinth], rot: [0.10, 1.46, -0.18], sc: 0.90, hero: false },
    { pos: [0.02 * L.rPlinth, L.plinthH + rS * 0.78, 0.56 * L.rPlinth], rot: [-0.20, -0.12, 0.12], sc: 0.88, hero: false },
    { pos: [-0.42 * L.rPlinth, L.plinthH + rS * 0.78, -0.34 * L.rPlinth], rot: [0.08, -2.35, -0.22], sc: 0.86, hero: false },
    { pos: [0.40 * L.rPlinth, L.plinthH + rS * 0.78, -0.36 * L.rPlinth], rot: [-0.12, 2.24, 0.20], sc: 0.88, hero: false }
  ];

  for (let i = 0; i < L.skullCount; i++) {
    const slot = SKULL_SLOTS[i];
    const jitterYaw = (rand() - 0.5) * 0.08;
    buildStylizedSkull(i, slot.pos, [slot.rot[0], slot.rot[1] + jitterYaw, slot.rot[2]], slot.sc, slot.hero);
  }

  craniumGeo.dispose();
  maxillaGeo.dispose();
  teethGeo.dispose();
  eyeSocketGeo.dispose();
  browRidgeGeo.dispose();
  noseCavityGeo.dispose();
  emberGeo.dispose();

  // 3. Protruding Femur Bones & Ribcage Arcs (framing front, sides, and back_34)
  const femurLen = 0.34 * S;
  const femurGeo = makeLatheProfile([
    [0, -0.50 * femurLen],
    [0.036 * S, -0.48 * femurLen],
    [0.044 * S, -0.40 * femurLen],
    [0.022 * S, -0.28 * femurLen],
    [0.020 * S, 0.28 * femurLen],
    [0.042 * S, 0.40 * femurLen],
    [0.034 * S, 0.48 * femurLen],
    [0, 0.50 * femurLen]
  ], 10);

  const femurPlacements = [
    [[-0.30 * L.rPlinth, L.plinthH + 0.04 * S, 0.56 * L.rPlinth], [1.46, 0.36, 0.48]],
    [[0.46 * L.rPlinth, L.plinthH + 0.05 * S, 0.14 * L.rPlinth], [1.38, -0.82, -0.32]],
    [[-0.24 * L.rPlinth, L.plinthH + 0.06 * S, -0.54 * L.rPlinth], [1.48, 2.42, 0.35]],
    [[0.26 * L.rPlinth, L.plinthH + 0.05 * S, -0.52 * L.rPlinth], [1.44, -2.56, -0.28]],
    [[-0.48 * L.rPlinth, L.plinthH + 0.04 * S, 0.06 * L.rPlinth], [1.42, 1.18, 0.24]]
  ];
  for (const [fi, [fp, fr]] of femurPlacements.entries()) {
    const fMesh = makeMesh(`scattered_femur_${fi + 1}`, femurGeo, fi % 2 === 0 ? matBone : matBoneDark);
    fMesh.position.set(fp[0], fp[1], fp[2]);
    fMesh.rotation.set(fr[0], fr[1], fr[2]);
    animGroup.add(fMesh);
  }
  femurGeo.dispose();

  for (const [ri, rz] of [[-0.22 * L.rPlinth, 0], [-0.14 * L.rPlinth, 1], [-0.06 * L.rPlinth, 2]]) {
    const ribGeo = makeTaperedTube([
      [-0.14 * S, L.plinthH + 0.06 * S, ri - 0.16 * S],
      [-0.26 * S, L.plinthH + 0.19 * S, ri - 0.22 * S],
      [-0.18 * S, L.plinthH + 0.28 * S, ri - 0.12 * S]
    ], [0.015 * S, 0.013 * S, 0.008 * S], 10, 6);
    const rib = makeMesh(`crypt_rib_arc_${rz + 1}`, ribGeo, matBoneDark);
    animGroup.add(rib);
    ribGeo.dispose();
  }

  // 4. Asymmetric Hero Accent: Embedded Rusted Dungeon Shortsword (right-rear)
  const swordGrp = markNamedPart(makeGroup('embedded_crypt_blade'));
  swordGrp.position.set(0.28 * L.rPlinth, L.plinthH + L.moundH * 0.56, -0.18 * L.rPlinth);
  swordGrp.rotation.set(-0.28, 0.42, -0.44);

  const bladeGeo = bakeConvexEdgeHighlight(makeDiamondBlade(0.32 * S, 0.056 * S, 0.044 * S, 0.016 * S, 0.72));
  const bladeMesh = makeMesh('crypt_sword_blade', bladeGeo, matIron);
  bladeMesh.rotation.x = Math.PI;
  bladeMesh.position.set(0, 0.06 * S, 0);
  swordGrp.add(bladeMesh);
  bladeGeo.dispose();

  const guardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.028 * S, 0.036 * S, 0.007 * S, 1, 2.8));
  const guardMesh = makeMesh('crypt_sword_guard', guardGeo, matIron);
  guardMesh.position.set(0, 0.06 * S, 0);
  swordGrp.add(guardMesh);
  guardGeo.dispose();

  const gripGeo = makeLatheProfile([
    [0, 0], [0.018 * S, 0.006 * S], [0.016 * S, 0.065 * S], [0.019 * S, 0.125 * S], [0, 0.130 * S]
  ], 10);
  const gripMesh = makeMesh('crypt_sword_grip', gripGeo, matLeather);
  gripMesh.position.set(0, 0.072 * S, 0);
  swordGrp.add(gripMesh);
  gripGeo.dispose();

  const pommelGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.026 * S, 0)));
  const pommelMesh = makeMesh('crypt_sword_pommel', pommelGeo, matIron);
  pommelMesh.position.set(0, 0.212 * S, 0);
  swordGrp.add(pommelMesh);
  pommelGeo.dispose();
  animGroup.add(swordGrp);

  // 5. Optional Melted Ritual Candles + Emissive Flames (structure knob)
  if (L.hasRitualCandles) {
    const flameGeo = makeLatheProfile([
      [0, 0],
      [0.016 * S, 0.012 * S],
      [0.018 * S, 0.028 * S],
      [0.010 * S, 0.048 * S],
      [0, 0.066 * S]
    ], 10);
    const candleSpecs = [
      { name: 'ritual_candle_fl', pos: [-0.62 * L.rPlinth, L.plinthH, 0.44 * L.rPlinth], h: 0.15 * S, r: 0.034 * S },
      { name: 'ritual_candle_fr', pos: [0.60 * L.rPlinth, L.plinthH, 0.42 * L.rPlinth], h: 0.11 * S, r: 0.030 * S },
      { name: 'ritual_candle_rear', pos: [0.06 * L.rPlinth, L.plinthH + 0.02 * S, -0.64 * L.rPlinth], h: 0.14 * S, r: 0.032 * S }
    ];
    for (const c of candleSpecs) {
      const cGeo = makeLatheProfile([
        [0, 0],
        [c.r * 1.18, 0],
        [c.r * 1.12, c.h * 0.14],
        [c.r * 0.96, c.h * 0.52],
        [c.r * 1.04, c.h * 0.92],
        [c.r * 0.84, c.h],
        [0, c.h * 0.92]
      ], 12);
      const cMesh = markNamedPart(makeMesh(c.name, cGeo, matWax));
      cMesh.position.set(c.pos[0], c.pos[1] - 0.008 * S, c.pos[2]);
      animGroup.add(cMesh);
      cGeo.dispose();

      const fMesh = makeMesh(`${c.name}_flame`, flameGeo, matGlow, false);
      fMesh.position.set(c.pos[0], c.pos[1] + c.h - 0.006 * S, c.pos[2]);
      animGroup.add(fMesh);
    }
    flameGeo.dispose();
  }

  // 6. Standard Sockets & Analytical Collider
  addSocket('top_stack', animGroup, [0, L.apexTopY, 0.02 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('front_entry', animGroup, [0, L.plinthH, L.rPlinth * 0.72], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addAutoCollider(animGroup, {
    name: 'col_skull_pile_body',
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