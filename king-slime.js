// Asset: king_slime | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Vinyl-Chibi Royal Gelatinous Boss · Translucent Outer Shell + Inner Core + Jaunty Crown + Absorbed Sword + Minions

export const meta = {
  id: 'king_slime',
  name: 'King Slime',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'boss_monster', 'customizable_colorway', 'night_glow'],
  sceneTags: ['dungeon', 'slime', 'king', 'boss', 'fantasy', 'vinyl_chibi', 'rpg'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Apex of the royal crown for status VFX, floating halos, or miniature props',
    interior_socket: 'Suspended core inside the gelatinous body for loot drops or glowing relics',
    mouth_fx: 'Front face anchor for slime breath, bubble bursts, or combat VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'royal_azure',
      options: ['royal_azure', 'emerald_ooze', 'crimson_magma', 'amethyst_void']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bodyPlumpness: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.85,
      max: 1.20,
      step: 0.05
    },
    crownTier: {
      type: 'select',
      group: 'structure',
      default: 'imperial',
      options: ['imperial', 'circlet', 'horned']
    },
    hasMiniSlimes: {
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
      label: 'Royal Azure King',
      values: { colorway: 'royal_azure', accentColor: '', bodyPlumpness: 1.0, crownTier: 'imperial', hasMiniSlimes: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Prince Slimelet',
      values: { colorway: 'emerald_ooze', accentColor: '', bodyPlumpness: 0.85, crownTier: 'circlet', hasMiniSlimes: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Emperor Ooze',
      values: { colorway: 'royal_azure', accentColor: '#FF9E2C', bodyPlumpness: 1.15, crownTier: 'imperial', hasMiniSlimes: true, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Abyssal Night King',
      values: { colorway: 'amethyst_void', accentColor: '#00E5FF', bodyPlumpness: 1.0, crownTier: 'horned', hasMiniSlimes: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Magma Warlord',
      values: { colorway: 'crimson_magma', accentColor: '#FF9E2C', bodyPlumpness: 1.10, crownTier: 'horned', hasMiniSlimes: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'stylized_treasure_chest',
    'dungeon_stone_pedestal',
    'royal_slime_crown',
    'health_potion_flask'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeLatheProfile, makeSmoothBlob, makeRoundedBox,
    makeBeveledExtrude, makeTaperedTube, makeDiamondBlade,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['royal_azure', 'emerald_ooze', 'crimson_magma', 'amethyst_void'], 'royal_azure');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bodyPlumpness = clamp(options.bodyPlumpness, 0.85, 1.20, 1.0);
  const crownTier = pick(options.crownTier, ['imperial', 'circlet', 'horned'], 'imperial');
  const hasMiniSlimes = options.hasMiniSlimes !== undefined ? Boolean(options.hasMiniSlimes) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, bodyPlumpness, crownTier, hasMiniSlimes, nightMode, scale: S
  });

  inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    royal_azure:   { gel: '#38B6FF', core: '#1B6FD8', velvet: '#C93B4B', gold: '#E6B84C', darkMetal: '#3A414A', glow: '#00E5FF', blush: '#FF8A80' },
    emerald_ooze:  { gel: '#4CE08A', core: '#1E8E5A', velvet: '#8E2F4A', gold: '#D4A24C', darkMetal: '#37423D', glow: '#6BFF95', blush: '#FF9E8A' },
    crimson_magma: { gel: '#FF5E4D', core: '#B8252E', velvet: '#3E2238', gold: '#F2B83B', darkMetal: '#2E2A30', glow: '#FF9E2C', blush: '#FFB38A' },
    amethyst_void: { gel: '#A66BFF', core: '#5629B0', velvet: '#C93B6B', gold: '#E0C068', darkMetal: '#2A2738', glow: '#FF3B6B', blush: '#FF8AC6' }
  };
  const pal = PALETTES[colorway] || PALETTES.royal_azure;
  const glowHex = resolveHex(accentColor, pal.glow);

  const rBody = 0.42 * bodyPlumpness * S;
  const bodyH = 0.68 * S;
  const rCore = rBody * 0.76;
  const coreH = bodyH * 0.74;
  const rPuddle = rBody * 1.24;
  const rCrown = rBody * 0.48;
  const crownH = 0.16 * S;
  const crownY = bodyH - 0.045 * S;
  const rEye = 0.064 * S;
  const rMini = 0.135 * S;

  const L = strictLayout({
    S, bodyPlumpness, rBody, bodyH, rCore, coreH, rPuddle,
    rCrown, crownH, crownY, rEye, rMini,
    hasMiniSlimes: hasMiniSlimes ? 1 : 0
  });

  const matGel = makeMat('mat_slime_gel', 'glass_clear', {
    color: pal.gel, roughness: 0.10, metalness: 0.08,
    transparent: true, opacity: 0.58, depthWrite: false,
    side: THREE.FrontSide, transparentLayer: 'outer', renderOrder: 6
  });
  const matCore = makeMat('mat_slime_core', 'organic_skin', {
    color: pal.core, roughness: 0.42, metalness: 0.04,
    aoShadowTint: 'warm_peach', airbrushGradient: 0.08
  });
  const matBubble = makeMat('mat_slime_bubble', 'glass_clear', {
    color: '#EEF8FF', roughness: 0.08, metalness: 0.12,
    transparent: true, opacity: 0.52, depthWrite: false,
    side: THREE.FrontSide, transparentLayer: 'inner', renderOrder: 4
  });
  const matGold = makeMat('mat_crown_gold', 'metal_hardware', {
    color: pal.gold, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
  });
  const matVelvet = makeMat('mat_crown_velvet', 'cloth_accent', {
    color: pal.velvet, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matDarkMetal = makeMat('mat_crown_dark', 'metal_hardware', {
    color: pal.darkMetal, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84
  });
  const matSteel = makeMat('mat_sword_steel', 'metal_hardware', {
    color: '#B8C4D0', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matLeather = makeMat('mat_sword_leather', 'wood_natural', {
    color: '#6E4726', roughness: 0.74, metalness: 0.03, microKind: 'leather'
  });
  const matEye = makeMat('mat_slime_eye', 'glass_clear', {
    color: '#181B22', roughness: 0.08, metalness: 0.10
  });
  const matCatchlight = makeMat('mat_slime_catchlight', 'emissive_core', {
    color: '#FFFFFF', roughness: 0.08, emissive: '#FFFFFF', emissiveIntensity: 0.70
  });
  const matBlush = makeMat('mat_slime_blush', 'organic_skin', {
    color: pal.blush, roughness: 0.52, metalness: 0.0
  });
  const matTongue = makeMat('mat_slime_tongue', 'organic_skin', {
    color: '#FF6B7A', roughness: 0.44, metalness: 0.02
  });
  const matGem = makeMat('mat_slime_gem', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.18,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.royal_azure;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_slime_gel) matByName.mat_slime_gel.color.set(p.gel);
    if (matByName.mat_slime_core) matByName.mat_slime_core.color.set(p.core);
    if (matByName.mat_crown_gold) matByName.mat_crown_gold.color.set(p.gold);
    if (matByName.mat_crown_velvet) matByName.mat_crown_velvet.color.set(p.velvet);
    if (matByName.mat_crown_dark) matByName.mat_crown_dark.color.set(p.darkMetal);
    if (matByName.mat_slime_blush) matByName.mat_slime_blush.color.set(p.blush);
    if (matByName.mat_slime_gem) {
      matByName.mat_slime_gem.color.set(gHex);
      setDayEmissive(matByName.mat_slime_gem, gHex, 0.22);
      setNightEmissive(matByName.mat_slime_gem, gHex, 1.35);
    }
  });

  const bodyPivot = markNamedPart(mountPivotAtLocal('body_pivot', animGroup, [0, 0, 0], {
    role: 'slime_body',
    kind: 'rigid_pivot',
    order: 'YXZ',
    axes: ['x', 'y', 'z'],
    limitsDeg: { x: [-12, 12], y: [-30, 30], z: [-12, 12] },
    idleMotion: { bobAmpMeters: 0.022 * S, bobHz: 1.15, swayAmpDeg: 3.5, swayHz: 0.85 }
  }));

  const makeSlimeDomePts = (rad, h, yBase) => [
    [0, yBase],
    [rad * 0.92, yBase],
    [rad * 1.14, yBase + h * 0.04],
    [rad * 1.15, yBase + h * 0.11],
    [rad * 1.04, yBase + h * 0.22],
    [rad * 1.00, yBase + h * 0.36],
    [rad * 0.95, yBase + h * 0.52],
    [rad * 0.84, yBase + h * 0.68],
    [rad * 0.66, yBase + h * 0.83],
    [rad * 0.42, yBase + h * 0.94],
    [rad * 0.18, yBase + h * 0.99],
    [0, yBase + h]
  ];

  const outerGeo = makeLatheProfile(makeSlimeDomePts(L.rBody, L.bodyH, 0.006 * S), 28);
  const outerShell = markNamedPart(makeMesh('king_slime_outer_shell', outerGeo, matGel, false));
  outerShell.userData.aoOccluder = false;
  bodyPivot.add(outerShell);
  outerGeo.dispose();

  const innerGeo = makeLatheProfile(makeSlimeDomePts(L.rCore, L.coreH, 0.035 * S), 22);
  const innerCore = markNamedPart(makeMesh('king_slime_inner_core', innerGeo, matCore));
  bodyPivot.add(innerCore);
  innerGeo.dispose();

  const puddleGeo = makeSmoothBlob(L.rPuddle * 0.86, {
    wSeg: 18, hSeg: 8, amp: 0.06, freq: 3.6, scaleX: 1.05, scaleY: 0.065, scaleZ: 1.02, seed: 11
  });
  const puddleMesh = markNamedPart(makeMesh('king_slime_puddle', puddleGeo, matGel, false));
  puddleMesh.position.set(0, 0.018 * S, 0);
  puddleMesh.userData.aoOccluder = false;
  bodyPivot.add(puddleMesh);
  puddleGeo.dispose();

  const dripGeo = makeSmoothBlob(0.068 * S, {
    wSeg: 10, hSeg: 8, amp: 0.05, freq: 2.5, scaleX: 1.15, scaleY: 0.55, scaleZ: 1.25, seed: 23
  });
  for (let i = 0; i < 7; i++) {
    const ang = (i / 7) * Math.PI * 2 + 0.35;
    const dist = L.rBody * (1.06 + (i % 2) * 0.09);
    const dScale = 0.82 + (i % 3) * 0.18;
    const drip = makeMesh(`slime_rim_drip_${i + 1}`, dripGeo, matCore);
    drip.position.set(Math.sin(ang) * dist, 0.026 * S * dScale, Math.cos(ang) * dist);
    drip.scale.set(dScale, dScale, dScale);
    drip.rotation.y = ang;
    bodyPivot.add(drip);
  }
  dripGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', bodyPivot, [0, L.bodyH * 0.52, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.018 * S, bobHz: 0.9 }
  }));
  const heartGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.095 * S, 0)));
  const heartMesh = markNamedPart(makeMesh('slime_heart_crystal', heartGeo, matGem, false));
  heartMesh.scale.set(0.85, 1.30, 0.85);
  corePivot.add(heartMesh);
  heartGeo.dispose();

  const bubbleSpecs = [
    [0.24, 0.44, 0.14, 0.042],
    [-0.26, 0.36, 0.12, 0.036],
    [0.18, 0.24, -0.25, 0.048],
    [-0.20, 0.48, -0.18, 0.032],
    [0.04, 0.56, -0.20, 0.028],
    [-0.10, 0.20, 0.28, 0.030]
  ];
  for (let i = 0; i < bubbleSpecs.length; i++) {
    const [bx, by, bz, br] = bubbleSpecs[i];
    const bGeo = new THREE.SphereGeometry(br * S, 10, 8);
    const bub = makeMesh(`slime_bubble_${i + 1}`, bGeo, matBubble, false);
    bub.position.set(bx * L.bodyPlumpness * S, by * S, bz * L.bodyPlumpness * S);
    bub.userData.aoOccluder = false;
    bodyPivot.add(bub);
    bGeo.dispose();
  }

  const swordGroup = makeOffsetGroup(bodyPivot, 'absorbed_sword_offset', {
    rot: [-0.38, 0.42, 0.52],
    pos: [-L.rBody * 0.54, L.bodyH * 0.46, -L.rBody * 0.32]
  });
  const gripGeo = makeLatheProfile([[0, 0], [0.018 * S, 0], [0.015 * S, 0.12 * S], [0, 0.12 * S]], 10);
  const swordGrip = makeMesh('absorbed_sword_grip', gripGeo, matLeather);
  swordGroup.add(swordGrip);
  gripGeo.dispose();

  const pommelGeo = new THREE.SphereGeometry(0.026 * S, 10, 8);
  const swordPommel = makeMesh('absorbed_sword_pommel', pommelGeo, matGold);
  swordPommel.position.set(0, -0.012 * S, 0);
  swordGroup.add(swordPommel);
  pommelGeo.dispose();

  const guardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.145 * S, 0.028 * S, 0.034 * S, 0.008 * S, 2, 2.4));
  const swordGuard = markNamedPart(makeMesh('absorbed_sword_guard', guardGeo, matGold));
  swordGuard.position.set(0, 0.125 * S, 0);
  swordGroup.add(swordGuard);
  guardGeo.dispose();

  const bladeGeo = makeDiamondBlade(0.30 * S, 0.054 * S, 0.044 * S, 0.016 * S, 0.24);
  const swordBlade = markNamedPart(makeMesh('absorbed_sword_blade', bladeGeo, matSteel));
  swordBlade.position.set(0, 0.135 * S, 0);
  swordGroup.add(swordBlade);
  bladeGeo.dispose();

  const faceZ = L.rBody * 0.91;
  const eyeY = L.bodyH * 0.46;
  const eyeGeo = new THREE.SphereGeometry(L.rEye, 14, 10);
  eyeGeo.scale(0.88, 1.12, 0.48);
  const cl1Geo = new THREE.SphereGeometry(L.rEye * 0.28, 8, 6);
  const cl2Geo = new THREE.SphereGeometry(L.rEye * 0.13, 6, 6);
  const browGeo = makeRoundedBox(0.115 * S, 0.026 * S, 0.024 * S, 0.010 * S, 2, 2.3);
  const blushGeo = makeSmoothBlob(0.042 * S, { wSeg: 10, hSeg: 8, amp: 0, scaleX: 1.35, scaleY: 0.68, scaleZ: 0.35 });

  for (const side of ['l', 'r']) {
    const sgn = side === 'l' ? 1 : -1;
    const eyeM = markNamedPart(makeMesh(`slime_eye_${side}`, eyeGeo, matEye, false));
    eyeM.position.set(sgn * L.rBody * 0.34, eyeY, faceZ);
    eyeM.rotation.y = sgn * 0.30;
    eyeM.rotation.x = -0.14;
    eyeM.userData.aoOccluder = false;
    eyeM.userData.aoReceiver = false;

    const cl1 = makeMesh(`slime_eye_cl1_${side}`, cl1Geo, matCatchlight, false);
    cl1.position.set(-L.rEye * 0.22, L.rEye * 0.28, L.rEye * 0.42);
    const cl2 = makeMesh(`slime_eye_cl2_${side}`, cl2Geo, matCatchlight, false);
    cl2.position.set(L.rEye * 0.22, -L.rEye * 0.22, L.rEye * 0.42);
    eyeM.add(cl1, cl2);
    bodyPivot.add(eyeM);

    const brow = makeMesh(`slime_brow_${side}`, browGeo, matDarkMetal, false);
    brow.position.set(sgn * L.rBody * 0.33, eyeY + 0.095 * S, faceZ - 0.018 * S);
    brow.rotation.set(-0.18, sgn * 0.28, sgn * -0.16);
    bodyPivot.add(brow);

    const blush = makeMesh(`slime_blush_${side}`, blushGeo, matBlush, false);
    blush.position.set(sgn * L.rBody * 0.54, eyeY - 0.068 * S, faceZ - 0.055 * S);
    blush.rotation.y = sgn * 0.52;
    blush.userData.aoOccluder = false;
    bodyPivot.add(blush);
  }
  eyeGeo.dispose(); cl1Geo.dispose(); cl2Geo.dispose(); browGeo.dispose(); blushGeo.dispose();

  const smilePts = [
    [-0.115 * S, eyeY - 0.048 * S, faceZ + 0.010 * S],
    [-0.058 * S, eyeY - 0.095 * S, faceZ + 0.036 * S],
    [0, eyeY - 0.110 * S, faceZ + 0.044 * S],
    [0.058 * S, eyeY - 0.095 * S, faceZ + 0.036 * S],
    [0.115 * S, eyeY - 0.048 * S, faceZ + 0.010 * S]
  ];
  const smileGeo = makeTaperedTube(smilePts, [0.011 * S, 0.016 * S, 0.018 * S, 0.016 * S, 0.011 * S], 14, 8, { profile: 'round' });
  const smileMesh = markNamedPart(makeMesh('slime_smile', smileGeo, matEye, false));
  bodyPivot.add(smileMesh);
  smileGeo.dispose();

  const tongueGeo = makeSmoothBlob(0.032 * S, { wSeg: 10, hSeg: 8, amp: 0.02, scaleX: 1.15, scaleY: 0.65, scaleZ: 0.85 });
  const tongueMesh = makeMesh('slime_tongue', tongueGeo, matTongue, false);
  tongueMesh.position.set(0.016 * S, eyeY - 0.112 * S, faceZ + 0.040 * S);
  tongueMesh.rotation.set(0.28, 0, -0.14);
  bodyPivot.add(tongueMesh);
  tongueGeo.dispose();

  const crownPivot = markNamedPart(mountPivotAtLocal('crown_pivot', bodyPivot, [0, L.crownY, 0], {
    role: 'crown_bob',
    kind: 'rigid_pivot',
    order: 'YXZ',
    axes: ['x', 'y', 'z'],
    limitsDeg: { x: [-15, 15], y: [-25, 25], z: [-18, 18] },
    idleMotion: { bobAmpMeters: 0.010 * S, bobHz: 1.15, swayAmpDeg: 4.0, swayHz: 0.9 }
  }));
  const crownOffset = makeOffsetGroup(crownPivot, 'crown_tilt_offset', {
    rot: [0.07, 0.10, -0.15],
    pos: [0.012 * S, 0, 0.008 * S]
  });

  const bandPts = [
    [0, 0],
    [L.rCrown * 0.92, 0],
    [L.rCrown * 0.98, 0.018 * S],
    [L.rCrown * 0.94, 0.032 * S],
    [L.rCrown * 1.02, L.crownH * 0.56],
    [L.rCrown * 1.10, L.crownH * 0.72],
    [L.rCrown * 1.04, L.crownH * 0.80],
    [L.rCrown * 0.84, L.crownH * 0.78],
    [L.rCrown * 0.80, 0.028 * S],
    [0, 0.028 * S]
  ];
  const crownBandGeo = makeLatheProfile(bandPts, 24);
  const crownBand = markNamedPart(makeMesh('royal_crown_band', crownBandGeo, matGold));
  crownOffset.add(crownBand);
  crownBandGeo.dispose();

  const pearlGeo = new THREE.SphereGeometry(0.018 * S, 8, 6);
  const pearlCount = 8;
  for (let i = 0; i < pearlCount; i++) {
    const a = (i / pearlCount) * Math.PI * 2;
    const pearl = makeMesh(`crown_pearl_${i + 1}`, pearlGeo, matGold);
    pearl.position.set(Math.sin(a) * L.rCrown * 1.02, L.crownH * 0.42, Math.cos(a) * L.rCrown * 1.02);
    crownOffset.add(pearl);
  }
  pearlGeo.dispose();

  const tineCount = crownTier === 'imperial' ? 6 : 4;
  const tinePts = [[-0.038 * S, 0], [0.038 * S, 0], [0.026 * S, 0.095 * S], [0, 0.135 * S], [-0.026 * S, 0.095 * S]];
  const tineGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(tinePts, 0.022 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }));
  const tipBallGeo = new THREE.SphereGeometry(0.019 * S, 8, 6);
  for (let i = 0; i < tineCount; i++) {
    const a = (i / tineCount) * Math.PI * 2;
    const tine = makeMesh(`crown_tine_${i + 1}`, tineGeo, matGold);
    tine.position.set(Math.sin(a) * L.rCrown * 1.02, L.crownH * 0.68, Math.cos(a) * L.rCrown * 1.02);
    tine.rotation.set(-0.16, a, 0);
    crownOffset.add(tine);

    const tipBall = makeMesh(`crown_tine_ball_${i + 1}`, tipBallGeo, matGold);
    tipBall.position.set(Math.sin(a) * L.rCrown * 1.12, L.crownH * 0.68 + 0.138 * S, Math.cos(a) * L.rCrown * 1.12);
    crownOffset.add(tipBall);
  }
  tineGeo.dispose(); tipBallGeo.dispose();

  const crestPlaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.078 * S, 0.078 * S, 0.022 * S, 0.012 * S, 2, 2.4));
  const crestPlaque = markNamedPart(makeMesh('crown_front_plaque', crestPlaqueGeo, matGold));
  crestPlaque.position.set(0, L.crownH * 0.44, L.rCrown * 1.04);
  crownOffset.add(crestPlaque);
  crestPlaqueGeo.dispose();

  const matCrestSeal = makeCanvasDecal('mat_crown_seal_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#52222B';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#F2CA52';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 58px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('K', w * 0.5, h * 0.52, w * 0.55);
  }, { width: 128, height: 128, clipCircle: true, roughness: 0.30, metalness: 0.25 });
  mountSurfaceDecal('crown_royal_seal', crestPlaque, matCrestSeal, [0.058 * S, 0.058 * S], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: crownOffset
  });

  const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.032 * S, 0)));
  const rearGem = makeMesh('crown_rear_gem', gemGeo, matGem, false);
  rearGem.position.set(0, L.crownH * 0.44, -L.rCrown * 1.05);
  crownOffset.add(rearGem);

  for (const sgn of [-1, 1]) {
    const sideGem = makeMesh(`crown_side_gem_${sgn > 0 ? 'l' : 'r'}`, gemGeo, matGem, false);
    sideGem.position.set(sgn * L.rCrown * 1.05, L.crownH * 0.44, 0);
    sideGem.scale.set(0.82, 0.82, 0.82);
    crownOffset.add(sideGem);
  }

  let crownTopY = L.crownH + 0.15 * S;
  if (crownTier === 'imperial') {
    const cushionGeo = makeSmoothBlob(L.rCrown * 0.84, {
      wSeg: 14, hSeg: 10, amp: 0.03, freq: 2.2, scaleX: 1.0, scaleY: 0.72, scaleZ: 1.0, seed: 5
    });
    const cushion = markNamedPart(makeMesh('crown_velvet_cushion', cushionGeo, matVelvet));
    cushion.position.set(0, L.crownH * 0.76, 0);
    crownOffset.add(cushion);
    cushionGeo.dispose();

    const archPtsX = [
      [-L.rCrown * 0.96, L.crownH * 0.72, 0],
      [-L.rCrown * 0.65, L.crownH * 1.48, 0],
      [0, L.crownH * 1.72, 0],
      [L.rCrown * 0.65, L.crownH * 1.48, 0],
      [L.rCrown * 0.96, L.crownH * 0.72, 0]
    ];
    const archGeoX = makeTaperedTube(archPtsX, 0.018 * S, 16, 8, { profile: 'strap' });
    crownOffset.add(makeMesh('crown_arch_x', archGeoX, matGold));
    archGeoX.dispose();

    const archPtsZ = archPtsX.map(([x, y, z]) => [z, y, x]);
    const archGeoZ = makeTaperedTube(archPtsZ, 0.018 * S, 16, 8, { profile: 'strap' });
    crownOffset.add(makeMesh('crown_arch_z', archGeoZ, matGold));
    archGeoZ.dispose();

    const orbGeo = new THREE.SphereGeometry(0.036 * S, 12, 10);
    const orb = markNamedPart(makeMesh('crown_royal_orb', orbGeo, matGem, false));
    orb.position.set(0, L.crownH * 1.88, 0);
    crownOffset.add(orb);
    orbGeo.dispose();

    const crossV = makeMesh('crown_finial_v', makeRoundedBox(0.018 * S, 0.072 * S, 0.018 * S, 0.004 * S, 1, 2.4), matGold);
    crossV.position.set(0, L.crownH * 1.88 + 0.055 * S, 0);
    const crossH = makeMesh('crown_finial_h', makeRoundedBox(0.056 * S, 0.018 * S, 0.018 * S, 0.004 * S, 1, 2.4), matGold);
    crossH.position.set(0, L.crownH * 1.88 + 0.062 * S, 0);
    crownOffset.add(crossV, crossH);
    crownTopY = L.crownH * 1.88 + 0.095 * S;
  } else if (crownTier === 'horned') {
    for (const side of ['l', 'r']) {
      const sgn = side === 'l' ? 1 : -1;
      const hornPts = [
        [sgn * L.rCrown * 0.92, L.crownH * 0.55, 0],
        [sgn * (L.rCrown + 0.08 * S), L.crownH * 0.95, -0.02 * S],
        [sgn * (L.rCrown + 0.14 * S), L.crownH * 1.65, 0.03 * S],
        [sgn * (L.rCrown + 0.09 * S), L.crownH * 2.15, 0.08 * S]
      ];
      const hornGeo = makeTaperedTube(hornPts, [0.036 * S, 0.028 * S, 0.018 * S, 0.006 * S], 14, 8, { profile: 'round' });
      crownOffset.add(markNamedPart(makeMesh(`crown_boss_horn_${side}`, hornGeo, matDarkMetal)));
      hornGeo.dispose();
    }
    const centerGem = makeMesh('crown_warlord_gem', gemGeo, matGem, false);
    centerGem.position.set(0, L.crownH * 1.32, L.rCrown * 0.98);
    centerGem.scale.set(1.15, 1.45, 1.15);
    crownOffset.add(centerGem);
    crownTopY = L.crownH * 2.15;
  }
  gemGeo.dispose();

  if (hasMiniSlimes) {
    const miniDomeGeo = makeLatheProfile(makeSlimeDomePts(L.rMini, L.rMini * 1.38, 0.004 * S), 18);
    const miniCoreGeo = makeLatheProfile(makeSlimeDomePts(L.rMini * 0.72, L.rMini * 1.02, 0.018 * S), 14);
    const miniEyeGeo = new THREE.SphereGeometry(0.018 * S, 8, 6);
    miniEyeGeo.scale(0.90, 1.10, 0.50);

    const miniConfigs = [
      { tag: 'l', x: L.rPuddle + L.rMini * 0.95, z: 0.18 * S, yaw: -0.45, sc: 1.0 },
      { tag: 'r', x: -(L.rPuddle + L.rMini * 0.85), z: -0.14 * S, yaw: 0.55, sc: 0.86 }
    ];
    for (const cfg of miniConfigs) {
      const mPivot = mountPivotAtLocal(`mini_slime_${cfg.tag}_pivot`, animGroup, [cfg.x, 0, cfg.z], {
        role: 'minion_bounce',
        kind: 'rigid_pivot',
        order: 'YXZ',
        axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-15, 15], y: [-35, 35], z: [-15, 15] },
        idleMotion: { bobAmpMeters: 0.018 * S, bobHz: 1.65 }
      });
      const mOff = makeOffsetGroup(mPivot, `mini_slime_${cfg.tag}_offset`, {
        rot: [0, cfg.yaw + (rand() - 0.5) * 0.12, 0]
      });
      const mOuter = markNamedPart(makeMesh(`mini_slime_outer_${cfg.tag}`, miniDomeGeo, matGel, false));
      mOuter.scale.set(cfg.sc, cfg.sc, cfg.sc);
      mOuter.userData.aoOccluder = false;
      const mCore = makeMesh(`mini_slime_core_${cfg.tag}`, miniCoreGeo, matCore);
      mCore.scale.set(cfg.sc, cfg.sc, cfg.sc);
      mOff.add(mOuter, mCore);

      for (const sgn of [-1, 1]) {
        const me = makeMesh(`mini_slime_eye_${cfg.tag}_${sgn > 0 ? 'l' : 'r'}`, miniEyeGeo, matEye, false);
        me.position.set(sgn * 0.042 * S * cfg.sc, 0.088 * S * cfg.sc, L.rMini * 0.86 * cfg.sc);
        me.rotation.y = sgn * 0.25;
        me.userData.aoOccluder = false;
        mOff.add(me);
      }
    }
    miniDomeGeo.dispose(); miniCoreGeo.dispose(); miniEyeGeo.dispose();
  }

  addSocket('top_stack', crownOffset, [0, crownTopY, 0], [0, 0, 0], {
    accepts: ['hat', 'vfx_status', 'prop_small']
  });
  addSocket('interior_socket', corePivot, [0, 0, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('mouth_fx', bodyPivot, [0, eyeY - 0.095 * S, faceZ + 0.06 * S], [0, 0, 0], {
    accepts: ['vfx_breath', 'vfx_impact']
  });

  addAutoCollider(bodyPivot, {
    name: 'col_king_slime_body',
    type: 'sphere',
    parentNode: bodyPivot,
    layer: 'creature'
  });
  addAutoCollider(crownOffset, {
    name: 'col_king_slime_crown',
    type: 'box',
    parentNode: crownOffset,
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