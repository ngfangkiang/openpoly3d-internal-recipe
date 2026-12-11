// Asset: bone_pile | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama | Stylized Vinyl Crypt Ossuary Mound
// Multi-view sculptural skull, long bones, ribcage arc, optional broken sword & arcane candle.

export const meta = {
  id: 'bone_pile',
  name: 'Dungeon Bone Pile',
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
  affordances: ['placeable_floor', 'environmental_storytelling', 'ambient_light_accent', 'customizable_colorway'],
  sceneTags: ['dungeon', 'bones', 'skull', 'crypt', 'ossuary', 'prop', 'fantasy', 'debris'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Crest of the bone mound for small props, loot drops, or cursed status VFX',
    slot_1: 'Front-right stone ledge for keys, pouches, or scattered pickups',
    slot_2: 'Rear-left mound slope for spectral wisps or secondary dungeon loot'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'sun_bleached',
      options: ['sun_bleached', 'mossy_crypt', 'charred_obsidian']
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
      max: 1.30,
      step: 0.05
    },
    hasBrokenSword: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasArcaneCandle: {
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
      min: 0.70,
      max: 1.40,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Crypt Ossuary Mound',
      values: { colorway: 'sun_bleached', accentColor: '', pileSpread: 1.0, hasBrokenSword: true, hasArcaneCandle: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Small Scattered Bones',
      values: { colorway: 'mossy_crypt', accentColor: '', pileSpread: 0.80, hasBrokenSword: false, hasArcaneCandle: false, nightMode: false, scale: 0.78 }
    },
    grand_max: {
      label: 'Ancient Warlord Cairn',
      values: { colorway: 'sun_bleached', accentColor: '#FF9E2C', pileSpread: 1.25, hasBrokenSword: true, hasArcaneCandle: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Cursed Necro Mound',
      values: { colorway: 'charred_obsidian', accentColor: '#00E5FF', pileSpread: 1.05, hasBrokenSword: true, hasArcaneCandle: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Fallen Knight Grave',
      values: { colorway: 'mossy_crypt', accentColor: '#FF3B6B', pileSpread: 1.12, hasBrokenSword: true, hasArcaneCandle: false, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'dungeon_iron_cage',
    'wall_mounted_torch',
    'cracked_stone_sarcophagus',
    'rusted_knight_shield'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, rand, strictLayout, inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeBeveledExtrude, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['sun_bleached', 'mossy_crypt', 'charred_obsidian'], 'sun_bleached');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const pileSpread = clamp(options.pileSpread, 0.75, 1.30, 1.0);
  const hasBrokenSword = options.hasBrokenSword !== undefined ? Boolean(options.hasBrokenSword) : true;
  const hasArcaneCandle = options.hasArcaneCandle !== undefined ? Boolean(options.hasArcaneCandle) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.70, 1.40, 1.0);

  setAppliedOptions({
    colorway, accentColor, pileSpread, hasBrokenSword, hasArcaneCandle, nightMode, scale: scaleVal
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
      bonePrimary: '#EFE5D1',
      boneAged: '#D6C4A4',
      soil: '#5E4D3E',
      stone: '#7A828E',
      iron: '#4A5360',
      brass: '#D4A24C',
      leather: '#5A3A22',
      wax: '#FFF2D6',
      glow: '#FF9E2C'
    },
    mossy_crypt: {
      bonePrimary: '#DFDEC9',
      boneAged: '#B8B899',
      soil: '#465242',
      stone: '#64726A',
      iron: '#3E4A4B',
      brass: '#B89B54',
      leather: '#4E3B2B',
      wax: '#ECE9D4',
      glow: '#3FB950'
    },
    charred_obsidian: {
      bonePrimary: '#CFC9C2',
      boneAged: '#9C948D',
      soil: '#34353C',
      stone: '#4B505B',
      iron: '#2F3540',
      brass: '#9E8254',
      leather: '#3E2B24',
      wax: '#DDD6CE',
      glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.sun_bleached;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const rMound = 0.56 * pileSpread * S;
  const moundRx = rMound * 1.08;
  const moundRz = rMound * 0.94;
  const hMound = 0.28 * S;
  const rSkull = 0.112 * S;
  const rBoneShaft = 0.017 * S;
  const rBoneEnd = 0.025 * S;
  const L = strictLayout({
    S,
    pileSpread,
    rMound,
    moundRx,
    moundRz,
    hMound,
    rSkull,
    rBoneShaft,
    rBoneEnd,
    hasBrokenSword: hasBrokenSword ? 1 : 0,
    hasArcaneCandle: hasArcaneCandle ? 1 : 0
  });

  const weatherMode = roleProfile.weatheringPreset === 'worn' ? 'subtle' : roleProfile.weatheringPreset;
  const matBonePrimary = makeMat('mat_bone_primary', 'primary_surface', {
    color: pal.bonePrimary, roughness: 0.54, metalness: 0.02,
    microTexture: true, microKind: 'horn_bone', weathering: weatherMode
  });
  const matBoneAged = makeMat('mat_bone_aged', 'secondary_trim', {
    color: pal.boneAged, roughness: 0.68, metalness: 0.02,
    microTexture: true, microKind: 'horn_bone', weathering: weatherMode
  });
  const matCavity = makeMat('mat_skull_cavity', 'secondary_trim', {
    color: '#231F22', roughness: 0.92, metalness: 0.0
  });
  const matSoil = makeMat('mat_crypt_soil', 'stone_mineral', {
    color: pal.soil, roughness: 0.90, metalness: 0.02,
    microTexture: true, microKind: 'stone'
  });
  const matStone = makeMat('mat_crypt_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.84, metalness: 0.03,
    microTexture: true, microKind: 'stone', weathering: weatherMode
  });
  const matIron = makeMat('mat_sword_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88,
    microTexture: true, microKind: 'metal'
  });
  const matBrass = makeMat('mat_sword_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.25, metalness: 0.58, hdrMetalness: 0.92
  });
  const matLeather = makeMat('mat_sword_leather', 'cloth_accent', {
    color: pal.leather, roughness: 0.74, metalness: 0.02,
    microTexture: true, microKind: 'leather'
  });
  const matWax = makeMat('mat_candle_wax', 'organic_skin', {
    color: pal.wax, roughness: 0.44, metalness: 0.02
  });
  const matGlow = makeMat('mat_arcane_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.sun_bleached;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_bone_primary) matByName.mat_bone_primary.color.set(p.bonePrimary);
    if (matByName.mat_bone_aged) matByName.mat_bone_aged.color.set(p.boneAged);
    if (matByName.mat_crypt_soil) matByName.mat_crypt_soil.color.set(p.soil);
    if (matByName.mat_crypt_stone) matByName.mat_crypt_stone.color.set(p.stone);
    if (matByName.mat_sword_iron) matByName.mat_sword_iron.color.set(p.iron);
    if (matByName.mat_sword_brass) matByName.mat_sword_brass.color.set(p.brass);
    if (matByName.mat_sword_leather) matByName.mat_sword_leather.color.set(p.leather);
    if (matByName.mat_candle_wax) matByName.mat_candle_wax.color.set(p.wax);
    if (matByName.mat_arcane_glow) {
      matByName.mat_arcane_glow.color.set(gHex);
      setDayEmissive(matByName.mat_arcane_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_arcane_glow, gHex, 1.45);
    }
  });

  const moundSurfaceY = (x, z) => {
    const u = Math.min(1.0, Math.hypot(x / L.moundRx, z / L.moundRz));
    return L.hMound * Math.max(0.0, 1.0 - u * u * 0.92);
  };

  // ---- Primary Base: Watertight Crypt Earth Mound & Ring Flagstones ----
  const moundGeo = makeLatheProfile([
    [0, 0],
    [L.rMound, 0],
    [L.rMound * 0.95, L.hMound * 0.24],
    [L.rMound * 0.78, L.hMound * 0.62],
    [L.rMound * 0.48, L.hMound * 0.90],
    [L.rMound * 0.20, L.hMound * 0.99],
    [0, L.hMound]
  ], 18, [1.08, 1.0, 0.94], 38);
  const moundMesh = markNamedPart(makeMesh('crypt_earth_mound', moundGeo, matSoil));
  animGroup.add(moundMesh);
  moundGeo.dispose();

  const clodConfigs = [
    ['clod_front_l', -0.24 * L.pileSpread * S, 0.30 * L.pileSpread * S, 0.14 * S, 1.25, 0.42, 0.95, 11],
    ['clod_front_r', 0.26 * L.pileSpread * S, 0.22 * L.pileSpread * S, 0.13 * S, 1.15, 0.40, 1.05, 17],
    ['clod_rear', -0.06 * L.pileSpread * S, -0.34 * L.pileSpread * S, 0.15 * S, 1.35, 0.44, 0.92, 23]
  ];
  for (const [cName, cx, cz, cRad, sx, sy, sz, cSeed] of clodConfigs) {
    const cGeo = makeSmoothBlob(cRad, { wSeg: 10, hSeg: 7, amp: 0.09, freq: 2.8, scaleX: sx, scaleY: sy, scaleZ: sz, seed: cSeed });
    const clod = makeMesh(cName, cGeo, matSoil);
    clod.position.set(cx, cRad * sy * 0.96, cz);
    animGroup.add(clod);
    cGeo.dispose();
  }

  const slabSpecs = [
    ['cobble_slab_fl', -0.34 * L.pileSpread * S, 0.30 * L.pileSpread * S, 0.26 * S, 0.065 * S, 0.22 * S, 0.32],
    ['cobble_slab_fr', 0.38 * L.pileSpread * S, 0.20 * L.pileSpread * S, 0.22 * S, 0.056 * S, 0.19 * S, -0.45],
    ['cobble_slab_bl', -0.36 * L.pileSpread * S, -0.28 * L.pileSpread * S, 0.24 * S, 0.060 * S, 0.20 * S, 0.85],
    ['cobble_slab_br', 0.30 * L.pileSpread * S, -0.32 * L.pileSpread * S, 0.25 * S, 0.058 * S, 0.21 * S, -0.62]
  ];
  let candleSlabTopY = 0.065 * S;
  let candleSlabPos = [-0.34 * L.pileSpread * S, 0.30 * L.pileSpread * S];
  for (const [sName, sx, sz, sw, sh, sd, ry] of slabSpecs) {
    const sGeo = bakeConvexEdgeHighlight(makeRoundedBox(sw, sh, sd, 0.014 * S, { segments: 2, smoothness: 2.35, taper: 0.90 }));
    const slab = makeMesh(sName, sGeo, matStone);
    const yPos = sh * 0.5 + 0.002 * S;
    slab.position.set(sx, yPos, sz);
    slab.rotation.y = ry;
    animGroup.add(slab);
    sGeo.dispose();
    if (sName === 'cobble_slab_fl') {
      candleSlabTopY = yPos + sh * 0.5;
      candleSlabPos = [sx, sz];
    }
  }

  // ---- Sculpted Stylized Vinyl Skull Builder ----
  const addStylizedSkull = (prefix, pos, rot, skullScale, addEyeGlow) => {
    const grp = markNamedPart(makeGroup(`${prefix}_group`));
    grp.position.set(pos[0], pos[1], pos[2]);
    grp.rotation.set(rot[0], rot[1], rot[2]);
    animGroup.add(grp);

    const rS = L.rSkull * skullScale;
    const cranGeo = makeSmoothBlob(rS, {
      wSeg: 14, hSeg: 10, amp: 0.035, freq: 2.2, scaleX: 0.94, scaleY: 0.92, scaleZ: 1.06, seed: prefix === 'hero_skull' ? 3 : 9
    });
    const cranium = makeMesh(`${prefix}_cranium`, cranGeo, matBonePrimary);
    grp.add(cranium);
    cranGeo.dispose();

    const cheekGeo = makeRoundedBox(rS * 1.18, rS * 0.64, rS * 0.72, rS * 0.16, { segments: 2, smoothness: 2.25, taper: 0.86 });
    const cheek = makeMesh(`${prefix}_maxilla`, cheekGeo, matBonePrimary);
    cheek.position.set(0, -rS * 0.50, rS * 0.44);
    grp.add(cheek);
    cheekGeo.dispose();

    const eyeGeo = makeSmoothBlob(rS * 0.25, { wSeg: 10, hSeg: 8, amp: 0.02, freq: 2.0, scaleX: 1.05, scaleY: 1.0, scaleZ: 0.55, seed: 5 });
    const orbGeo = new THREE.SphereGeometry(rS * 0.12, 8, 6);
    for (const [sideTag, sgn] of [['l', 1], ['r', -1]]) {
      const socket = makeMesh(`${prefix}_eye_socket_${sideTag}`, eyeGeo, matCavity, false);
      socket.position.set(sgn * rS * 0.37, -rS * 0.06, rS * 0.84);
      socket.rotation.y = sgn * 0.26;
      grp.add(socket);

      if (addEyeGlow) {
        const orb = makeMesh(`${prefix}_eye_ember_${sideTag}`, orbGeo, matGlow, false);
        orb.position.set(sgn * rS * 0.36, -rS * 0.06, rS * 0.86);
        grp.add(orb);
      }
    }
    eyeGeo.dispose();
    orbGeo.dispose();

    const noseGeo = makeBeveledExtrude([
      [0, rS * 0.16],
      [rS * 0.12, -rS * 0.12],
      [-rS * 0.12, -rS * 0.12]
    ], rS * 0.14, rS * 0.025, { axis: 'z', cornerRadius: rS * 0.03, bevelSegments: 1 });
    const nose = makeMesh(`${prefix}_nasal`, noseGeo, matCavity, false);
    nose.position.set(0, -rS * 0.34, rS * 0.79);
    grp.add(nose);
    noseGeo.dispose();

    const toothGeo = makeRoundedBox(rS * 0.15, rS * 0.22, rS * 0.14, rS * 0.04, { segments: 1, smoothness: 2.2 });
    for (const [tIdx, tx] of [[1, -0.30], [2, -0.10], [3, 0.10], [4, 0.30]]) {
      const tooth = makeMesh(`${prefix}_tooth_${tIdx}`, toothGeo, matBoneAged);
      tooth.position.set(tx * rS, -rS * 0.84, rS * 0.70 - Math.abs(tx) * rS * 0.22);
      grp.add(tooth);
    }
    toothGeo.dispose();

    return grp;
  };

  const heroSkullX = 0.05 * L.pileSpread * S;
  const heroSkullZ = 0.08 * L.pileSpread * S;
  const heroSkullY = moundSurfaceY(heroSkullX, heroSkullZ) + L.rSkull * 0.56;
  addStylizedSkull('hero_skull', [heroSkullX, heroSkullY, heroSkullZ], [-0.14, 0.28, -0.08], 1.0, true);

  const secSkullX = -0.22 * L.pileSpread * S;
  const secSkullZ = -0.18 * L.pileSpread * S;
  const secSkullY = moundSurfaceY(secSkullX, secSkullZ) + L.rSkull * 0.42;
  addStylizedSkull('rear_skull', [secSkullX, secSkullY, secSkullZ], [0.18, -2.35, 0.32], 0.82, false);

  // Detached lower jawbone resting on front-left slope
  const jawX = -0.11 * L.pileSpread * S;
  const jawZ = 0.28 * L.pileSpread * S;
  const jawPts = [
    [-0.075 * S, 0.032 * S, -0.055 * S],
    [-0.068 * S, 0.008 * S, 0.015 * S],
    [0, 0.0, 0.055 * S],
    [0.068 * S, 0.008 * S, 0.015 * S],
    [0.075 * S, 0.032 * S, -0.055 * S]
  ];
  const jawGeo = makeTaperedTube(jawPts, [0.015 * S, 0.018 * S, 0.020 * S, 0.018 * S, 0.015 * S], 12, 8, { capEnds: true });
  const jawMesh = markNamedPart(makeMesh('detached_jawbone', jawGeo, matBoneAged));
  jawMesh.position.set(jawX, moundSurfaceY(jawX, jawZ) + 0.014 * S, jawZ);
  jawMesh.rotation.set(0.18, -0.55, 0.10);
  animGroup.add(jawMesh);
  jawGeo.dispose();

  // ---- Sculpted Stylized Long Bones (Femurs / Tibias) ----
  const condyleGeo = new THREE.SphereGeometry(L.rBoneEnd * 0.86, 8, 6);
  const addStylizedBone = (bName, bx, bz, length, rotXYZ, matBone, yBoost = 0) => {
    const grp = makeGroup(`${bName}_grp`);
    const halfL = length * 0.5;
    const bend = (rand() - 0.5) * 0.018 * S;
    const pts = [
      [-halfL, 0, 0],
      [-halfL * 0.45, bend * 0.6, bend],
      [0, bend, bend * 0.4],
      [halfL * 0.45, bend * 0.5, -bend * 0.5],
      [halfL, 0, 0]
    ];
    const radii = [L.rBoneEnd * 0.92, L.rBoneShaft, L.rBoneShaft * 0.88, L.rBoneShaft, L.rBoneEnd * 0.92];
    const shaftGeo = makeTaperedTube(pts, radii, 10, 8, { capEnds: true });
    const shaft = makeMesh(bName, shaftGeo, matBone);
    grp.add(shaft);
    shaftGeo.dispose();

    const kOff = L.rBoneEnd * 0.62;
    for (const [eTag, ex] of [['a', -halfL], ['b', halfL]]) {
      const k1 = makeMesh(`${bName}_condyle_${eTag}1`, condyleGeo, matBone);
      k1.position.set(ex, kOff * 0.45, kOff);
      grp.add(k1);
      const k2 = makeMesh(`${bName}_condyle_${eTag}2`, condyleGeo, matBone);
      k2.position.set(ex, -kOff * 0.45, -kOff);
      grp.add(k2);
    }

    const baseSurfY = moundSurfaceY(bx, bz);
    const minSafeY = Math.abs(Math.sin(rotXYZ[2])) * halfL + L.rBoneEnd + 0.004 * S;
    grp.position.set(bx, Math.max(minSafeY, baseSurfY + yBoost), bz);
    grp.rotation.set(rotXYZ[0], rotXYZ[1], rotXYZ[2]);
    animGroup.add(grp);
    return grp;
  };

  const boneLayouts = [
    ['femur_front_l', -0.22 * L.pileSpread * S, 0.20 * L.pileSpread * S, 0.34 * S, [0.12, 0.58, -0.26], matBonePrimary, 0.012 * S],
    ['femur_front_r', 0.24 * L.pileSpread * S, 0.16 * L.pileSpread * S, 0.36 * S, [-0.14, -0.68, 0.24], matBonePrimary, 0.014 * S],
    ['tibia_front_mid', 0.02 * L.pileSpread * S, 0.36 * L.pileSpread * S, 0.30 * S, [0.06, 0.16, 0.04], matBoneAged, 0.010 * S],
    ['femur_side_l', -0.34 * L.pileSpread * S, -0.02 * L.pileSpread * S, 0.32 * S, [0.22, 1.38, -0.18], matBoneAged, 0.014 * S],
    ['femur_side_r', 0.34 * L.pileSpread * S, -0.04 * L.pileSpread * S, 0.33 * S, [-0.18, 1.72, 0.20], matBonePrimary, 0.015 * S],
    ['femur_back_l', -0.16 * L.pileSpread * S, -0.32 * L.pileSpread * S, 0.34 * S, [0.15, -0.42, -0.22], matBonePrimary, 0.012 * S],
    ['femur_back_r', 0.18 * L.pileSpread * S, -0.28 * L.pileSpread * S, 0.35 * S, [-0.12, 0.52, 0.25], matBoneAged, 0.012 * S],
    ['femur_crest_cross', -0.04 * L.pileSpread * S, -0.06 * L.pileSpread * S, 0.38 * S, [0.08, -0.32, 0.12], matBonePrimary, 0.018 * S]
  ];
  for (const [bName, bx, bz, bLen, bRot, bMat, yB] of boneLayouts) {
    addStylizedBone(bName, bx, bz, bLen, bRot, bMat, yB);
  }
  condyleGeo.dispose();

  // ---- Curved Ribcage & Spine Arc (Upper-Left / Rear Silhouette) ----
  const ribGroup = markNamedPart(makeGroup('ribcage_arc_group'));
  const ribAnchorX = -0.14 * L.pileSpread * S;
  const ribAnchorZ = 0.02 * L.pileSpread * S;
  ribGroup.position.set(ribAnchorX, moundSurfaceY(ribAnchorX, ribAnchorZ) - 0.015 * S, ribAnchorZ);
  ribGroup.rotation.set(0.16, 0.65, 0.24);
  animGroup.add(ribGroup);

  const vertGeo = makeRoundedBox(0.036 * S, 0.026 * S, 0.038 * S, 0.008 * S, { segments: 1, smoothness: 2.2 });
  for (let i = 0; i < 4; i++) {
    const zOff = (i - 1.5) * 0.048 * S;
    const vert = makeMesh(`spine_vertebra_${i + 1}`, vertGeo, matBoneAged);
    vert.position.set(0, 0.012 * S, zOff);
    ribGroup.add(vert);

    const archSpan = (0.145 - Math.abs(i - 1.5) * 0.018) * S;
    const archH = (0.125 - Math.abs(i - 1.5) * 0.014) * S;
    const ribPts = [
      [0, 0.006 * S, zOff],
      [-archSpan * 0.55, archH * 0.42, zOff],
      [-archSpan * 0.62, archH * 0.92, zOff + 0.008 * S],
      [-archSpan * 0.18, archH * 1.06, zOff + 0.012 * S],
      [archSpan * 0.12, archH * 0.88, zOff + 0.010 * S]
    ];
    const ribGeo = makeTaperedTube(ribPts, [0.013 * S, 0.012 * S, 0.011 * S, 0.009 * S, 0.007 * S], 10, 6, {
      profile: 'strap', aspect: 0.58, capEnds: true
    });
    const ribMesh = makeMesh(`rib_bone_${i + 1}`, ribGeo, i % 2 === 0 ? matBonePrimary : matBoneAged);
    ribGroup.add(ribMesh);
    ribGeo.dispose();
  }
  vertGeo.dispose();

  // ---- Structure Knob 1: Broken Dungeon Sword Plunged into Cairn ----
  if (hasBrokenSword) {
    const swordGrp = markNamedPart(makeGroup('broken_sword_group'));
    const swX = 0.20 * L.pileSpread * S;
    const swZ = -0.05 * L.pileSpread * S;
    swordGrp.position.set(swX, moundSurfaceY(swX, swZ) - 0.018 * S, swZ);
    swordGrp.rotation.set(0.14, 0.48, -0.26);
    animGroup.add(swordGrp);

    const bladePts = [
      [-0.032 * S, -0.08 * S],
      [0.032 * S, -0.08 * S],
      [0.034 * S, 0.10 * S],
      [0.018 * S, 0.12 * S],
      [0.036 * S, 0.145 * S],
      [0.038 * S, 0.25 * S],
      [-0.038 * S, 0.25 * S],
      [-0.035 * S, 0.06 * S]
    ];
    const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bladePts, 0.016 * S, 0.005 * S, {
      axis: 'z', cornerRadius: 0.003 * S, bevelSegments: 1
    }));
    const blade = makeMesh('broken_sword_blade', bladeGeo, matIron);
    swordGrp.add(blade);
    bladeGeo.dispose();

    const guardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.21 * S, 0.032 * S, 0.044 * S, 0.009 * S, { segments: 2, smoothness: 2.4, taper: 0.92 }));
    const guard = makeMesh('broken_sword_guard', guardGeo, matBrass);
    guard.position.set(0, 0.255 * S, 0);
    swordGrp.add(guard);
    guardGeo.dispose();

    const gripGeo = makeLatheProfile([
      [0, 0.265 * S],
      [0.020 * S, 0.265 * S],
      [0.017 * S, 0.34 * S],
      [0.021 * S, 0.42 * S],
      [0, 0.42 * S]
    ], 10);
    const grip = makeMesh('broken_sword_grip', gripGeo, matLeather);
    swordGrp.add(grip);
    gripGeo.dispose();

    const pommelGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.032 * S, 0)));
    const pommel = makeMesh('broken_sword_pommel', pommelGeo, matBrass);
    pommel.position.set(0, 0.438 * S, 0);
    pommel.scale.set(1.0, 0.85, 1.0);
    swordGrp.add(pommel);
    pommelGeo.dispose();

    const pommelGemGeo = makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 0));
    const pommelGem = makeMesh('broken_sword_gem', pommelGemGeo, matGlow, false);
    pommelGem.position.set(0, 0.255 * S, 0.024 * S);
    swordGrp.add(pommelGem);
    pommelGemGeo.dispose();
  }

  // ---- Structure Knob 2: Melted Arcane Candle & Runed Ward Stone ----
  if (hasArcaneCandle) {
    const candleGrp = markNamedPart(makeGroup('arcane_candle_group'));
    candleGrp.position.set(candleSlabPos[0], candleSlabTopY - 0.004 * S, candleSlabPos[1]);
    animGroup.add(candleGrp);

    const puddleGeo = makeLatheProfile([
      [0, 0],
      [0.068 * S, 0],
      [0.064 * S, 0.010 * S],
      [0.044 * S, 0.016 * S],
      [0, 0.018 * S]
    ], 14, [1.08, 1.0, 0.92]);
    const puddle = makeMesh('candle_wax_puddle', puddleGeo, matWax);
    candleGrp.add(puddle);
    puddleGeo.dispose();

    const waxGeo = makeLatheProfile([
      [0, 0.008 * S],
      [0.036 * S, 0.008 * S],
      [0.034 * S, 0.075 * S],
      [0.037 * S, 0.132 * S],
      [0.024 * S, 0.138 * S],
      [0, 0.128 * S]
    ], 12);
    const waxBody = makeMesh('candle_wax_pillar', waxGeo, matWax);
    candleGrp.add(waxBody);
    waxGeo.dispose();

    const wickGeo = new THREE.CylinderGeometry(0.003 * S, 0.0035 * S, 0.018 * S, 6);
    const wick = makeMesh('candle_wick', wickGeo, matCavity, false);
    wick.position.set(0, 0.138 * S, 0);
    candleGrp.add(wick);
    wickGeo.dispose();

    const flameGeo = makeLatheProfile([
      [0, 0],
      [0.014 * S, 0.012 * S],
      [0.016 * S, 0.028 * S],
      [0.009 * S, 0.050 * S],
      [0, 0.068 * S]
    ], 10);
    const flame = makeMesh('candle_flame_core', flameGeo, matGlow, false);
    flame.position.set(0, 0.144 * S, 0);
    candleGrp.add(flame);
    flameGeo.dispose();

    // Etched dungeon ward stone with crisp canvas decal
    const wardX = 0.27 * L.pileSpread * S;
    const wardZ = 0.25 * L.pileSpread * S;
    const wardW = 0.16 * S;
    const wardH = 0.20 * S;
    const wardD = 0.056 * S;
    const wardGeo = bakeConvexEdgeHighlight(makeRoundedBox(wardW, wardH, wardD, 0.012 * S, { segments: 2, smoothness: 2.3, taper: 0.86 }));
    const wardMesh = markNamedPart(makeMesh('ward_rune_stone', wardGeo, matStone));
    wardMesh.position.set(wardX, Math.max(wardH * 0.44, moundSurfaceY(wardX, wardZ) + wardH * 0.34), wardZ);
    wardMesh.rotation.set(-0.10, -0.42, 0.06);
    animGroup.add(wardMesh);
    wardGeo.dispose();

    const matWardDecal = makeCanvasDecal('mat_ward_rune_decal', (ctx2d, w, h) => {
      ctx2d.clearRect(0, 0, w, h);
      ctx2d.strokeStyle = glowHex;
      ctx2d.lineWidth = 8;
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.46, w * 0.30, 0, Math.PI * 2);
      ctx2d.stroke();
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.5, h * 0.18);
      ctx2d.lineTo(w * 0.26, h * 0.64);
      ctx2d.lineTo(w * 0.74, h * 0.64);
      ctx2d.closePath();
      ctx2d.stroke();
      ctx2d.fillStyle = glowHex;
      ctx2d.font = 'bold 28px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('WARD', w * 0.5, h * 0.88, w * 0.78);
    }, {
      width: 256,
      height: 256,
      roughness: 0.38,
      metalness: 0.12,
      emissive: glowHex,
      emissiveIntensity: nightMode ? 1.25 : 0.18,
      dayEmissive: glowHex,
      dayEmissiveIntensity: 0.18,
      nightEmissive: glowHex,
      nightEmissiveIntensity: 1.25,
      nightUseAccent: true
    });
    mountSurfaceDecal('ward_stone_glyph', wardMesh, matWardDecal, [wardW * 0.72, wardH * 0.72], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }

  // ---- Standard Sockets & Analytical Collider ----
  addSocket('top_stack', animGroup, [0, L.hMound + L.rSkull * 1.45, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0.38 * L.pileSpread * S, 0.062 * S, 0.20 * L.pileSpread * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_2', animGroup, [-0.26 * L.pileSpread * S, L.hMound * 0.62, -0.22 * L.pileSpread * S], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup']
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