// Asset: dungeon_skull_pile | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Stylized dungeon ossuary skull mound on a faceted crypt plinth with crossbones, drip candles & planted blade
// Archetype: interactive_prop | Rig: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'dungeon_skull_pile',
  name: 'Dungeon Skull Pile',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'atmospheric_prop', 'loot_source', 'customizable_colorway'],
  sceneTags: ['dungeon', 'skull', 'bones', 'crypt', 'ossuary', 'prop', 'fantasy', 'candle'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Crown of the skull mound for placing a relic, crown, or extra candle',
    front_entry: 'Front offering ledge at the base of the skull pile for loot or quest items',
    vfx_emitter: 'Apex candle flame or cursed skull crown anchor for ember and soul-wisp VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'aged_ivory',
      options: ['aged_ivory', 'crypt_ash', 'cursed_obsidian']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    pileRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.56,
      min: 0.42,
      max: 0.74,
      step: 0.04
    },
    skullCount: {
      type: 'number',
      group: 'structure',
      default: 9,
      min: 5,
      max: 13,
      step: 2
    },
    hasCandleAndSword: {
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
      label: 'Crypt Ossuary Mound',
      values: { colorway: 'aged_ivory', accentColor: '', pileRadius: 0.56, skullCount: 9, hasCandleAndSword: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Small Bone Cluster',
      values: { colorway: 'crypt_ash', accentColor: '', pileRadius: 0.42, skullCount: 5, hasCandleAndSword: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Catacomb Cairn',
      values: { colorway: 'aged_ivory', accentColor: '#FF9E2C', pileRadius: 0.74, skullCount: 13, hasCandleAndSword: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Soulfire Cursed Pile',
      values: { colorway: 'cursed_obsidian', accentColor: '#00E5FF', pileRadius: 0.58, skullCount: 11, hasCandleAndSword: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Bare Ossuary Cairn',
      values: { colorway: 'crypt_ash', accentColor: '#FF3B6B', pileRadius: 0.66, skullCount: 11, hasCandleAndSword: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'dungeon_iron_brazier',
    'stone_crypt_altar',
    'hanging_iron_cage',
    'skeleton_wall_sconce'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, rand, lodSeg, strictLayout,
    makeGroup, makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeImplicitBlob,
    makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    buildHeroBlade, buildSculptedWeaponGrip, inferSpatialPropRoleProfile,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['aged_ivory', 'crypt_ash', 'cursed_obsidian'], 'aged_ivory');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const pileRadius = clamp(options.pileRadius, 0.42, 0.74, 0.56);
  const skullCount = clampInt(options.skullCount, 5, 13, 9);
  const hasCandleAndSword = options.hasCandleAndSword !== undefined ? Boolean(options.hasCandleAndSword) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, pileRadius, skullCount, hasCandleAndSword, nightMode, scale: scaleVal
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
    aged_ivory: {
      bone: '#EAE0CC', boneAlt: '#D6C6A9', stone: '#6E7580', ash: '#464348',
      iron: '#3A414A', brass: '#C99A49', wax: '#F5EBD6', leather: '#5A3A22',
      glow: '#FF9E2C'
    },
    crypt_ash: {
      bone: '#C7C9C2', boneAlt: '#A7ABA4', stone: '#58606B', ash: '#3A3E44',
      iron: '#333942', brass: '#9E947A', wax: '#DFD9CA', leather: '#47382D',
      glow: '#FF6B4A'
    },
    cursed_obsidian: {
      bone: '#5B5666', boneAlt: '#464152', stone: '#363945', ash: '#25232E',
      iron: '#2A2E38', brass: '#8E73B8', wax: '#D6CDE6', leather: '#3A2A3B',
      glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.aged_ivory;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const rPile = pileRadius * S;
  const rPlinth = rPile * 1.18;
  const plinthH = 0.068 * S;
  const rSkull = 0.112 * S;
  const hasMidTier = skullCount > 7;
  const moundH = hasMidTier ? rSkull * 2.75 : rSkull * 1.88;
  const apexY = plinthH + (hasMidTier ? rSkull * 2.86 : rSkull * 1.96);
  const rCandle = 0.036 * S;
  const candleH = 0.135 * S;
  const L = strictLayout({
    S, rPile, rPlinth, plinthH, rSkull, moundH, apexY, rCandle, candleH,
    skullCount, hasMidTier, hasCandleAndSword
  });

  const matStone = makeMat('mat_crypt_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
  });
  const matAsh = makeMat('mat_crypt_ash', 'stone_mineral', {
    color: pal.ash, roughness: 0.92, metalness: 0.0,
    microTexture: true, microKind: 'stone', aoBottom: 0.55, aoTop: 0.95
  });
  const matBone = makeMat('mat_skull_bone', 'organic_skin', {
    color: pal.bone, roughness: 0.50, metalness: 0.02,
    microTexture: true, microKind: 'horn_bone', aoMode: 'warm', aoBottom: 0.68, aoTop: 1.04
  });
  const matBoneAlt = makeMat('mat_skull_bone_alt', 'organic_skin', {
    color: pal.boneAlt, roughness: 0.60, metalness: 0.02,
    microTexture: true, microKind: 'horn_bone', aoMode: 'warm', aoBottom: 0.64, aoTop: 1.02
  });
  const matSocket = makeMat('mat_skull_socket', 'secondary_trim', {
    color: '#221D26', roughness: 0.86, metalness: 0.02
  });
  const matIron = makeMat('mat_crypt_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.32, metalness: 0.56, hdrMetalness: 0.88,
    microTexture: true, microKind: 'metal'
  });
  const matBrass = makeMat('mat_crypt_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.25, metalness: 0.58, hdrMetalness: 0.90
  });
  const matWax = makeMat('mat_candle_wax', 'cloth_accent', {
    color: pal.wax, roughness: 0.42, metalness: 0.0, aoMode: 'warm'
  });
  const matLeather = makeMat('mat_sword_leather', 'cloth_accent', {
    color: pal.leather, roughness: 0.74, metalness: 0.02,
    microTexture: true, microKind: 'leather'
  });
  const matFlame = makeMat('mat_candle_flame', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.04,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.45,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.45,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });
  const matEyeGlow = makeMat('mat_skull_eye_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.14,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.14,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.50,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.aged_ivory;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_crypt_stone) matByName.mat_crypt_stone.color.set(p.stone);
    if (matByName.mat_crypt_ash) matByName.mat_crypt_ash.color.set(p.ash);
    if (matByName.mat_skull_bone) matByName.mat_skull_bone.color.set(p.bone);
    if (matByName.mat_skull_bone_alt) matByName.mat_skull_bone_alt.color.set(p.boneAlt);
    if (matByName.mat_crypt_iron) matByName.mat_crypt_iron.color.set(p.iron);
    if (matByName.mat_crypt_brass) matByName.mat_crypt_brass.color.set(p.brass);
    if (matByName.mat_candle_wax) matByName.mat_candle_wax.color.set(p.wax);
    if (matByName.mat_sword_leather) matByName.mat_sword_leather.color.set(p.leather);
    if (matByName.mat_candle_flame) {
      matByName.mat_candle_flame.color.set(gHex);
      setDayEmissive(matByName.mat_candle_flame, gHex, 0.45);
      setNightEmissive(matByName.mat_candle_flame, gHex, 1.65);
    }
    if (matByName.mat_skull_eye_glow) {
      matByName.mat_skull_eye_glow.color.set(gHex);
      setDayEmissive(matByName.mat_skull_eye_glow, gHex, 0.14);
      setNightEmissive(matByName.mat_skull_eye_glow, gHex, 1.50);
    }
  });

  // 1. Faceted Crypt Flagstone Plinth & Ash Core Mound
  const plinthPts = [];
  const plinthSides = 8;
  for (let i = 0; i < plinthSides; i++) {
    const ang = (i / plinthSides) * Math.PI * 2 + Math.PI / 8;
    const radJitter = 0.94 + (i % 2 === 0 ? 0.08 : -0.02);
    plinthPts.push([Math.cos(ang) * L.rPlinth * radJitter, Math.sin(ang) * L.rPlinth * radJitter]);
  }
  const plinthGeo = bakeConvexEdgeHighlight(makeFaceted(makeBeveledExtrude(
    plinthPts, L.plinthH, 0.014 * S, { axis: 'y', cornerRadius: 0.028 * S, bevelSegments: 1 }
  )));
  const plinthMesh = markNamedPart(makeMesh('crypt_plinth', plinthGeo, matStone));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const cobbleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.056 * S, 0.13 * S, 0.016 * S, 1, 2.5));
  const cobbleAngles = [0.55, 2.05, 3.65, 5.15];
  for (const [ci, cAng] of cobbleAngles.entries()) {
    const cobble = makeMesh(`crypt_cobble_${ci + 1}`, cobbleGeo, matStone);
    const rC = L.rPlinth * 0.88;
    cobble.position.set(Math.cos(cAng) * rC, 0.028 * S, Math.sin(cAng) * rC);
    cobble.rotation.set(0, -cAng + 0.35, 0);
    animGroup.add(cobble);
  }
  cobbleGeo.dispose();

  const moundGeo = makeSmoothBlob(L.rPile * 0.82, {
    wSeg: lodSeg(16, 10), hSeg: lodSeg(10, 6), amp: 0.09, freq: 2.8,
    scaleX: 1.04, scaleY: L.moundH / (L.rPile * 0.82), scaleZ: 0.98, seed: 19
  });
  const moundMesh = markNamedPart(makeMesh('crypt_ash_mound', moundGeo, matAsh));
  moundMesh.position.set(0, L.plinthH + L.moundH * 0.34, 0);
  animGroup.add(moundMesh);
  moundGeo.dispose();

  // Front carved stone rune tablet + decal
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.125 * S, 0.042 * S, 0.010 * S, 1, 2.6));
  const plaqueMesh = markNamedPart(makeMesh('crypt_rune_plaque', plaqueGeo, matStone));
  plaqueMesh.position.set(-0.08 * S, L.plinthH + 0.048 * S, L.rPlinth * 0.82);
  plaqueMesh.rotation.set(-0.24, -0.14, 0.03);
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const matRuneDecal = makeCanvasDecal('mat_crypt_rune_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#383D47';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#9EA7B5';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#C99A49';
    ctx2d.font = 'bold 34px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('OSSUARIUM', w * 0.5, h * 0.52, w - 44);
  }, { width: 256, height: 128, roughness: 0.62, metalness: 0.12 });
  mountSurfaceDecal('crypt_plaque_decal', plaqueMesh, matRuneDecal, [0.19 * S, 0.092 * S], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: plaqueMesh
  });

  // 2. Sculpted Stylized Skull Shared Geometries (Carved Eye & Nasal Cavities via Implicit Blob)
  const u = L.rSkull;
  const craniumGeo = makeImplicitBlob([
    { op: 'add', x: 0, y: 0.08 * u, z: -0.06 * u, rx: 0.94 * u, ry: 0.92 * u, rz: 1.00 * u },
    { op: 'add', x: -0.52 * u, y: -0.22 * u, z: 0.44 * u, r: 0.40 * u },
    { op: 'add', x: 0.52 * u, y: -0.22 * u, z: 0.44 * u, r: 0.40 * u },
    { op: 'add', x: 0, y: -0.46 * u, z: 0.52 * u, rx: 0.54 * u, ry: 0.40 * u, rz: 0.44 * u },
    { op: 'sub', x: -0.35 * u, y: 0.02 * u, z: 0.84 * u, r: 0.29 * u, k: 0.06 * u },
    { op: 'sub', x: 0.35 * u, y: 0.02 * u, z: 0.84 * u, r: 0.29 * u, k: 0.06 * u },
    { op: 'sub', x: 0, y: -0.24 * u, z: 0.92 * u, rx: 0.13 * u, ry: 0.17 * u, rz: 0.20 * u, k: 0.04 * u }
  ], { resolution: lodSeg(15, 11), blend: 0.16 * u, creaseAO: 0.28, seed: 31 });

  const eyeOrbGeo = new THREE.SphereGeometry(0.22 * u, 8, 6);
  const toothGeo = makeRoundedBox(0.16 * u, 0.22 * u, 0.12 * u, 0.04 * u, 1, 2.4);

  const buildStylizedSkull = (idx, pos, rot, skullScale, opts = {}) => {
    const grp = makeGroup(`skull_unit_${idx}`);
    grp.position.set(pos[0], pos[1], pos[2]);
    grp.rotation.set(rot[0], rot[1], rot[2]);
    const matMain = opts.altMat ? matBoneAlt : matBone;
    const headMesh = makeMesh(`skull_cranium_${idx}`, craniumGeo, matMain);
    headMesh.scale.setScalar(skullScale);
    grp.add(headMesh);

    const eyeMat = opts.glowEyes ? matEyeGlow : matSocket;
    for (const [si, sx] of [-1, 1].entries()) {
      const eye = makeMesh(`skull_eye_${idx}_${si === 0 ? 'r' : 'l'}`, eyeOrbGeo, eyeMat, false);
      eye.position.set(sx * 0.34 * u * skullScale, 0.01 * u * skullScale, 0.66 * u * skullScale);
      eye.scale.setScalar(skullScale);
      grp.add(eye);
    }

    if (opts.hasTeeth) {
      for (const [ti, tx] of [-0.24, 0, 0.24].entries()) {
        const tooth = makeMesh(`skull_tooth_${idx}_${ti + 1}`, toothGeo, matBone);
        tooth.position.set(tx * u * skullScale, -0.74 * u * skullScale, 0.78 * u * skullScale);
        tooth.scale.setScalar(skullScale);
        grp.add(tooth);
      }
    }
    animGroup.add(grp);
    return grp;
  };

  // Tier 1: Lower Ring Skulls
  const ring1Count = Math.min(L.skullCount - 1, 6);
  const rRing1 = L.rPile * 0.54;
  for (let i = 0; i < ring1Count; i++) {
    const baseAng = (i / ring1Count) * Math.PI * 2 + 0.18;
    const ang = baseAng + (rand() - 0.5) * 0.22;
    const sc = 0.92 + (i % 3) * 0.07;
    const px = Math.sin(ang) * rRing1;
    const pz = Math.cos(ang) * rRing1;
    const py = L.plinthH + L.rSkull * 0.78 * sc;
    const rotX = -0.18 + (rand() - 0.5) * 0.24;
    const rotY = ang + (rand() - 0.5) * 0.42;
    const rotZ = (rand() - 0.5) * 0.30;
    buildStylizedSkull(i + 1, [px, py, pz], [rotX, rotY, rotZ], sc, {
      altMat: i % 2 === 1,
      hasTeeth: i % 2 === 0
    });
  }

  // Tier 2: Mid Ring Skulls (when skullCount > 7)
  if (L.hasMidTier) {
    const ring2Count = L.skullCount - 1 - ring1Count;
    const rRing2 = L.rPile * 0.31;
    for (let j = 0; j < ring2Count; j++) {
      const baseAng = ((j + 0.5) / ring2Count) * Math.PI * 2 + 0.42;
      const ang = baseAng + (rand() - 0.5) * 0.18;
      const sc = 0.90 + (j % 2) * 0.08;
      const px = Math.sin(ang) * rRing2;
      const pz = Math.cos(ang) * rRing2;
      const py = L.plinthH + L.rSkull * 1.82;
      const rotX = -0.22 + (rand() - 0.5) * 0.20;
      const rotY = ang + (rand() - 0.5) * 0.36;
      const rotZ = (rand() - 0.5) * 0.26;
      buildStylizedSkull(ring1Count + j + 1, [px, py, pz], [rotX, rotY, rotZ], sc, {
        altMat: j % 2 === 0,
        hasTeeth: j === 0
      });
    }
  }

  // Tier 3: Hero Apex Skull (slightly larger, with glowing soul eyes & teeth)
  const heroSkullScale = 1.18;
  const heroSkull = markNamedPart(buildStylizedSkull(
    0,
    [0.012 * S, L.apexY, 0.018 * S],
    [-0.12, 0.18, -0.05],
    heroSkullScale,
    { altMat: false, glowEyes: true, hasTeeth: true }
  ));

  // Separate mandible tucked beneath hero skull
  const jawGeo = makeTaperedTube(
    [[-0.085 * S, 0.02 * S, -0.02 * S], [-0.055 * S, -0.015 * S, 0.055 * S], [0, -0.022 * S, 0.082 * S], [0.055 * S, -0.015 * S, 0.055 * S], [0.085 * S, 0.02 * S, -0.02 * S]],
    [0.016 * S, 0.020 * S, 0.022 * S, 0.020 * S, 0.016 * S],
    12, 8, { profile: 'd_trim' }
  );
  const heroJaw = makeMesh('hero_skull_jaw', jawGeo, matBoneAlt);
  heroJaw.position.set(0, -0.088 * S, 0.015 * S);
  heroSkull.add(heroJaw);
  jawGeo.dispose();

  craniumGeo.dispose();
  eyeOrbGeo.dispose();
  toothGeo.dispose();

  // 3. Sculpted Crossbones / Femurs Protruding from Mound Base
  const boneLen = 0.28 * S;
  const boneShaftGeo = makeLatheProfile([
    [0, -boneLen * 0.5],
    [0.026 * S, -boneLen * 0.46],
    [0.032 * S, -boneLen * 0.38],
    [0.017 * S, -boneLen * 0.20],
    [0.015 * S, 0],
    [0.017 * S, boneLen * 0.20],
    [0.032 * S, boneLen * 0.38],
    [0.026 * S, boneLen * 0.46],
    [0, boneLen * 0.5]
  ], 10);
  const condyleGeo = makeSmoothBlob(0.022 * S, { wSeg: 8, hSeg: 6, amp: 0.06, seed: 5 });

  const boneConfigs = [
    { pos: [L.rPile * 0.52, L.plinthH + 0.032 * S, L.rPile * 0.42], rot: [0.18, 0.55, 1.36] },
    { pos: [-L.rPile * 0.56, L.plinthH + 0.042 * S, L.rPile * 0.24], rot: [-0.22, -0.68, 1.42] },
    { pos: [-L.rPile * 0.34, L.plinthH + 0.038 * S, -L.rPile * 0.58], rot: [0.24, 1.15, 1.34] },
    { pos: [L.rPile * 0.40, L.plinthH + 0.044 * S, -L.rPile * 0.50], rot: [-0.15, -1.25, 1.40] }
  ];
  for (const [bi, bc] of boneConfigs.entries()) {
    const bGrp = makeGroup(`crypt_femur_${bi + 1}`);
    bGrp.position.set(bc.pos[0], bc.pos[1], bc.pos[2]);
    bGrp.rotation.set(bc.rot[0], bc.rot[1], bc.rot[2]);
    bGrp.add(makeMesh(`crypt_femur_shaft_${bi + 1}`, boneShaftGeo, bi % 2 === 0 ? matBoneAlt : matBone));
    for (const sy of [-1, 1]) {
      for (const sx of [-1, 1]) {
        const knob = makeMesh(`crypt_femur_knob_${bi + 1}_${sy > 0 ? 't' : 'b'}_${sx > 0 ? 'l' : 'r'}`, condyleGeo, matBoneAlt);
        knob.position.set(sx * 0.015 * S, sy * (boneLen * 0.44), 0);
        bGrp.add(knob);
      }
    }
    animGroup.add(bGrp);
  }
  boneShaftGeo.dispose();
  condyleGeo.dispose();

  // 4. Back-3/4 Iron Shackle Ring & Draped Chain Links on Plinth Rim
  const stapleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.036 * S, 0.034 * S, 0.008 * S, 1, 2.8));
  const staple = markNamedPart(makeMesh('crypt_iron_staple', stapleGeo, matIron));
  staple.position.set(-L.rPlinth * 0.66, L.plinthH + 0.012 * S, -L.rPlinth * 0.52);
  staple.rotation.y = 0.68;
  animGroup.add(staple);
  stapleGeo.dispose();

  const linkGeo = new THREE.TorusGeometry(0.034 * S, 0.009 * S, 8, 14);
  for (let li = 0; li < 3; li++) {
    const link = makeMesh(`crypt_chain_link_${li + 1}`, linkGeo, matIron);
    link.position.set(
      -L.rPlinth * 0.66 - li * 0.040 * S,
      L.plinthH + 0.016 * S - li * 0.004 * S,
      -L.rPlinth * 0.52 - li * 0.022 * S
    );
    link.rotation.set(li % 2 === 0 ? Math.PI * 0.44 : 0.28, 0.55 + li * 0.22, 0.14);
    animGroup.add(link);
  }
  linkGeo.dispose();

  // 5. Optional Hero Focal Accents: Melted Drip Candles + Planted Dungeon Sword
  let apexFlameY = L.apexY + L.rSkull * heroSkullScale + 0.04 * S;
  if (L.hasCandleAndSword) {
    const candleBaseY = L.apexY + L.rSkull * heroSkullScale * 0.84;

    const waxPoolGeo = makeSmoothBlob(L.rCandle * 1.65, {
      wSeg: 12, hSeg: 6, amp: 0.12, freq: 3.4, scaleX: 1.05, scaleY: 0.24, scaleZ: 1.0, seed: 42
    });
    const waxPool = makeMesh('apex_wax_pool', waxPoolGeo, matWax);
    waxPool.position.set(0.012 * S, candleBaseY, 0.014 * S);
    animGroup.add(waxPool);

    const candleGeo = makeLatheProfile([
      [0, 0],
      [L.rCandle * 1.08, 0],
      [L.rCandle * 1.02, L.candleH * 0.35],
      [L.rCandle * 0.94, L.candleH * 0.78],
      [L.rCandle * 1.04, L.candleH * 0.96],
      [L.rCandle * 0.65, L.candleH],
      [0, L.candleH * 0.92]
    ], 12);
    const apexCandle = markNamedPart(makeMesh('apex_candle', candleGeo, matWax));
    apexCandle.position.set(0.012 * S, candleBaseY - 0.008 * S, 0.014 * S);
    animGroup.add(apexCandle);

    for (const [di, dAng, dLen] of [[1, 0.4, 0.85], [2, 2.3, 0.68], [3, 4.4, 0.76]]) {
      const dx = Math.cos(dAng) * L.rCandle * 0.96;
      const dz = Math.sin(dAng) * L.rCandle * 0.96;
      const dripGeo = makeTaperedTube(
        [[dx, L.candleH * 0.92, dz], [dx * 1.06, L.candleH * (0.92 - dLen * 0.5), dz * 1.06], [dx * 1.04, L.candleH * (0.92 - dLen), dz * 1.04]],
        [0.007 * S, 0.008 * S, 0.005 * S], 8, 6
      );
      apexCandle.add(makeMesh(`apex_wax_drip_${di}`, dripGeo, matWax));
      dripGeo.dispose();
    }

    const wickGeo = makeTaperedTube(
      [[0, L.candleH * 0.92, 0], [0.003 * S, L.candleH + 0.022 * S, 0.002 * S]],
      [0.004 * S, 0.0025 * S], 4, 6
    );
    apexCandle.add(makeMesh('apex_candle_wick', wickGeo, matSocket, false));
    wickGeo.dispose();

    const flameGeo = makeLatheProfile([
      [0, 0],
      [0.016 * S, 0.016 * S],
      [0.021 * S, 0.036 * S],
      [0.013 * S, 0.062 * S],
      [0, 0.088 * S]
    ], 10);
    const apexFlame = markNamedPart(makeMesh('apex_candle_flame', flameGeo, matFlame, false));
    apexFlame.position.set(0.002 * S, L.candleH + 0.016 * S, 0.002 * S);
    apexCandle.add(apexFlame);
    apexFlameY = candleBaseY + L.candleH + 0.06 * S;

    // Secondary stubby candle on front-left plinth ledge
    const sideCandle = makeMesh('side_plinth_candle', candleGeo, matWax);
    sideCandle.scale.set(0.88, 0.56, 0.88);
    sideCandle.position.set(-L.rPile * 0.68, L.plinthH - 0.006 * S, L.rPile * 0.56);
    animGroup.add(sideCandle);
    const sideFlame = makeMesh('side_candle_flame', flameGeo, matFlame, false);
    sideFlame.scale.setScalar(0.82);
    sideFlame.position.set(0, L.candleH + 0.016 * S, 0);
    sideCandle.add(sideFlame);

    waxPoolGeo.dispose();
    candleGeo.dispose();
    flameGeo.dispose();

    // Rusted Dungeon Shortsword planted into right-rear mound flank
    const swordGrp = markNamedPart(makeGroup('planted_dungeon_sword'));
    swordGrp.position.set(L.rPile * 0.34, L.plinthH + L.moundH * 0.66, -L.rPile * 0.22);
    swordGrp.rotation.set(-0.22, -0.52, -0.28);

    const bladeRes = buildHeroBlade(
      { blade: matIron, core: matBrass, emissive: matEyeGlow },
      { scale: S * 0.72, length: 0.44 * S, widthBase: 0.064 * S, widthShoulder: 0.056 * S, thickX: 0.014 * S, hasFuller: true, hasRunes: false, name: 'planted_blade' }
    );
    bladeRes.group.rotation.z = Math.PI;
    swordGrp.add(bladeRes.group);

    const guardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
      [-0.125 * S, 0.022 * S], [-0.042 * S, 0.028 * S], [0.042 * S, 0.028 * S],
      [0.125 * S, 0.022 * S], [0.112 * S, -0.016 * S], [0, -0.026 * S], [-0.112 * S, -0.016 * S]
    ], 0.030 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.007 * S, bevelSegments: 1 }));
    const guardMesh = makeMesh('planted_sword_guard', guardGeo, matBrass);
    guardMesh.position.set(0, 0.008 * S, 0);
    swordGrp.add(guardMesh);
    guardGeo.dispose();

    const gripRes = buildSculptedWeaponGrip(
      { grip: matLeather, metal: matBrass, gem: matEyeGlow },
      { scale: S * 0.76, length: 0.16 * S, radius: 0.019 * S, wrapStyle: 'leather_spiral', name: 'planted_grip' }
    );
    gripRes.group.position.set(0, 0.175 * S, 0);
    gripRes.group.rotation.z = Math.PI;
    swordGrp.add(gripRes.group);

    animGroup.add(swordGrp);
  }

  // 6. Standard Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0.012 * S, apexFlameY, 0.014 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('front_entry', animGroup, [0.10 * S, L.plinthH, L.rPlinth * 0.92], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('vfx_emitter', animGroup, [0.012 * S, apexFlameY, 0.014 * S], [0, 0, 0], {
    accepts: ['vfx_status']
  });

  addAutoCollider(plinthMesh, {
    name: 'col_crypt_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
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