// Asset: training_skeleton_dummy | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Kinetic spring-mounted skeleton combat training dummy with target placard, swinging arms, and optional practice gear.
// Rig: hinge_mechanism (lever_pivot recoil mast, arm_swing_pivot crossbar, jaw_pivot skull mandible).

export const meta = {
  id: 'training_skeleton_dummy',
  name: 'Training Skeleton Dummy',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.68,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'kinetic_target', 'spring_recoil', 'customizable_colorway'],
  sceneTags: ['dungeon', 'training', 'skeleton', 'dummy', 'combat', 'target', 'prop', 'medieval'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.74 },
  socketDescriptions: {
    top_stack: 'Crown of the skeleton skull or kettle-helm for hats, helmets, or status markers',
    interior_socket: 'Inside the bone ribcage cavity for arcane cores, loot drops, or status VFX',
    slot_1: 'Right forearm weapon lash point for practice blades or maces',
    slot_2: 'Left forearm strap point for training bucklers or small shields'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'crypt_bone',
      options: ['crypt_bone', 'gilded_arena', 'charred_oak']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    dummyHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.62,
      min: 1.35,
      max: 1.95,
      step: 0.05
    },
    hasPracticeGear: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hitRecoil: {
      type: 'number',
      group: 'state',
      default: 0.0,
      min: 0.0,
      max: 1.0,
      step: 0.1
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
      label: 'Armored Crypt Dummy',
      values: { colorway: 'crypt_bone', accentColor: '', dummyHeight: 1.62, hasPracticeGear: true, hitRecoil: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Bare Squire Dummy',
      values: { colorway: 'charred_oak', accentColor: '', dummyHeight: 1.38, hasPracticeGear: false, hitRecoil: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Arena Champion Dummy',
      values: { colorway: 'gilded_arena', accentColor: '', dummyHeight: 1.90, hasPracticeGear: true, hitRecoil: 0.2, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Cursed Recoiling Dummy',
      values: { colorway: 'crypt_bone', accentColor: '#00E5FF', dummyHeight: 1.68, hasPracticeGear: true, hitRecoil: 0.6, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Tall Unarmored Sparring Post',
      values: { colorway: 'gilded_arena', accentColor: '#FF9E2C', dummyHeight: 1.80, hasPracticeGear: false, hitRecoil: 0.4, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'wooden_weapon_rack',
    'archery_straw_target',
    'dungeon_iron_brazier',
    'practice_wooden_sword'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeBeveledExtrude, makeTaperedTube,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['crypt_bone', 'gilded_arena', 'charred_oak'], 'crypt_bone');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const dummyHeight = clamp(options.dummyHeight, 1.35, 1.95, 1.62);
  const hasPracticeGear = options.hasPracticeGear !== undefined ? Boolean(options.hasPracticeGear) : true;
  const hitRecoil = clamp(options.hitRecoil, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, dummyHeight, hasPracticeGear, hitRecoil, nightMode, scale: scaleVal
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
    crypt_bone:   { wood: '#8B5E3C', woodDark: '#5D3C24', bone: '#EAE0CC', leather: '#5A3A22', iron: '#3E4652', brass: '#D4A24C', cloth: '#B83945', glow: '#00E5FF' },
    gilded_arena: { wood: '#9C6B3F', woodDark: '#6E4726', bone: '#F3EBDC', leather: '#6B4226', iron: '#4B5563', brass: '#E2B14B', cloth: '#2F6FD6', glow: '#FF9E2C' },
    charred_oak:  { wood: '#5A4332', woodDark: '#3A2A1E', bone: '#D6CAB5', leather: '#422C1D', iron: '#2F3540', brass: '#B68942', cloth: '#3B8C5A', glow: '#FF3B6B' }
  };
  const pal = PALETTES[colorway] || PALETTES.crypt_bone;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const totalH = dummyHeight * S;
  const baseBeamLen = 0.78 * S;
  const baseBeamH = 0.072 * S;
  const baseBeamW = 0.11 * S;
  const plinthH = 0.048 * S;
  const collarTopY = plinthH + 0.16 * S;
  const springH = 0.12 * S;
  const hingeY = collarTopY + springH * 0.55;
  const postTopRelY = Math.max(0.82 * S, totalH - hingeY - 0.25 * S);
  const pelvisRelY = postTopRelY * 0.24;
  const ribBotRelY = postTopRelY * 0.42;
  const ribTopRelY = postTopRelY * 0.78;
  const shoulderRelY = postTopRelY * 0.84;
  const skullRelY = postTopRelY + 0.11 * S;
  const rPost = 0.044 * S;
  const rSkull = 0.145 * S;
  const rTarget = 0.165 * S;
  const rShield = 0.215 * S;
  const crossArmHalfW = 0.36 * S;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.4);

  const L = strictLayout({
    S, totalH, baseBeamLen, baseBeamH, baseBeamW, plinthH, collarTopY, springH,
    hingeY, postTopRelY, pelvisRelY, ribBotRelY, ribTopRelY, shoulderRelY, skullRelY,
    rPost, rSkull, rTarget, rShield, crossArmHalfW, smooth
  });

  const matWood = makeMat('mat_dummy_wood', 'wood_natural', { color: pal.wood, roughness: 0.76, metalness: 0.02, weathering: 'subtle' });
  const matWoodDark = makeMat('mat_dummy_wood_dark', 'wood_natural', { color: pal.woodDark, roughness: 0.80, metalness: 0.02, weathering: 'subtle' });
  const matBone = makeMat('mat_dummy_bone', 'organic_skin', { color: pal.bone, roughness: 0.56, metalness: 0.02, microTexture: true, microKind: 'horn_bone', weathering: 'subtle' });
  const matLeather = makeMat('mat_dummy_leather', 'cloth_accent', { color: pal.leather, roughness: 0.72, metalness: 0.03, microTexture: true, microKind: 'leather' });
  const matIron = makeMat('mat_dummy_iron', 'metal_hardware', { color: pal.iron, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.88 });
  const matBrass = makeMat('mat_dummy_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92 });
  const matCloth = makeMat('mat_dummy_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.78, metalness: 0.02, microTexture: true, microKind: 'cloth_fold' });
  const matCavity = makeMat('mat_dummy_cavity', 'secondary_trim', { color: '#1F232A', roughness: 0.90, metalness: 0.02 });
  const matGlow = makeMat('mat_dummy_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.crypt_bone;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_dummy_wood) matByName.mat_dummy_wood.color.set(p.wood);
    if (matByName.mat_dummy_wood_dark) matByName.mat_dummy_wood_dark.color.set(p.woodDark);
    if (matByName.mat_dummy_bone) matByName.mat_dummy_bone.color.set(p.bone);
    if (matByName.mat_dummy_leather) matByName.mat_dummy_leather.color.set(p.leather);
    if (matByName.mat_dummy_iron) matByName.mat_dummy_iron.color.set(p.iron);
    if (matByName.mat_dummy_brass) matByName.mat_dummy_brass.color.set(p.brass);
    if (matByName.mat_dummy_cloth) matByName.mat_dummy_cloth.color.set(p.cloth);
    if (matByName.mat_dummy_glow) {
      matByName.mat_dummy_glow.color.set(gHex);
      setDayEmissive(matByName.mat_dummy_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_dummy_glow, gHex, 1.55);
    }
  });

  const baseGroup = markNamedPart(new THREE.Group());
  baseGroup.name = 'dummy_base_group';
  animGroup.add(baseGroup);

  const plinthGeo = makeLatheProfile([
    [0, 0], [0.22 * S, 0], [0.22 * S, L.plinthH * 0.65], [0.18 * S, L.plinthH], [0, L.plinthH]
  ], 8);
  const plinthMesh = markNamedPart(makeMesh('base_plinth', plinthGeo, matWoodDark));
  baseGroup.add(plinthMesh);
  plinthGeo.dispose();

  const beamXGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseBeamLen, L.baseBeamH, L.baseBeamW, 0.014 * S, 2, L.smooth));
  const beamX = markNamedPart(makeMesh('base_beam_x', beamXGeo, matWood));
  beamX.position.set(0, L.baseBeamH * 0.5, 0);
  baseGroup.add(beamX);
  beamXGeo.dispose();

  const beamZGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseBeamW - 0.012 * S, L.baseBeamH - 0.008 * S, L.baseBeamLen, 0.014 * S, 2, L.smooth));
  const beamZ = markNamedPart(makeMesh('base_beam_z', beamZGeo, matWood));
  beamZ.position.set(0, (L.baseBeamH - 0.008 * S) * 0.5, 0);
  baseGroup.add(beamZ);
  beamZGeo.dispose();

  const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseBeamW + 0.016 * S, L.baseBeamH + 0.012 * S, 0.055 * S, 0.010 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
  const endSpecs = [
    ['f', 0, L.baseBeamLen * 0.5 - 0.025 * S, 0],
    ['b', 0, -(L.baseBeamLen * 0.5 - 0.025 * S), 0],
    ['l', L.baseBeamLen * 0.5 - 0.025 * S, 0, Math.PI * 0.5],
    ['r', -(L.baseBeamLen * 0.5 - 0.025 * S), 0, Math.PI * 0.5]
  ];
  for (const [tag, ex, ez, ry] of endSpecs) {
    const cap = makeMesh(`base_end_cap_${tag}`, capGeo, matIron);
    cap.position.set(ex, L.baseBeamH * 0.5, ez);
    cap.rotation.y = ry;
    baseGroup.add(cap);

    const riv = makeMesh(`base_cap_rivet_${tag}`, rivetGeo, matBrass);
    riv.position.set(ex, L.baseBeamH + 0.008 * S, ez);
    baseGroup.add(riv);

    const sx = ex * 0.72;
    const sz = ez * 0.72;
    makeStrutBetween(
      `base_brace_${tag}`,
      [sx, L.baseBeamH * 0.75, sz],
      [ex * 0.14, L.collarTopY - 0.02 * S, ez * 0.14],
      [0.026 * S, 0.022 * S],
      matWoodDark,
      { embed: 0.018 * S, radialSeg: 8, parent: baseGroup }
    );
  }
  capGeo.dispose();

  const collarGeo = makeLatheProfile([
    [0, L.plinthH - 0.01 * S],
    [0.125 * S, L.plinthH - 0.01 * S],
    [0.112 * S, L.plinthH + 0.045 * S],
    [0.088 * S, L.collarTopY - 0.022 * S],
    [0.098 * S, L.collarTopY],
    [0.068 * S, L.collarTopY + 0.014 * S],
    [0, L.collarTopY + 0.014 * S]
  ], 14);
  const collarMesh = markNamedPart(makeMesh('base_iron_collar', collarGeo, matIron));
  baseGroup.add(collarMesh);
  collarGeo.dispose();

  const springPts = [];
  const coilTurns = 3.5;
  const coilSteps = 28;
  const rSpring = 0.062 * S;
  for (let i = 0; i <= coilSteps; i++) {
    const t = i / coilSteps;
    const ang = t * Math.PI * 2 * coilTurns;
    springPts.push([Math.cos(ang) * rSpring, L.collarTopY + t * L.springH, Math.sin(ang) * rSpring]);
  }
  const springGeo = makeTaperedTube(springPts, 0.014 * S, 28, 8, { profile: 'round', capEnds: true });
  const springMesh = markNamedPart(makeMesh('recoil_coil_spring', springGeo, matIron));
  baseGroup.add(springMesh);
  springGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.hingeY, 0], {
    role: 'dummy_recoil_hinge',
    kind: 'rigid_pivot',
    order: 'YXZ',
    axes: ['x', 'z'],
    limitsDeg: { x: [-35, 22], z: [-18, 18] },
    defaultOpenRatio: hitRecoil
  }));
  const recoilOffset = makeOffsetGroup(leverPivot, 'recoil_offset', {
    rot: [-hitRecoil * 0.44, 0, hitRecoil * 0.08]
  });

  const postGeo = makeLatheProfile([
    [0, -0.02 * S],
    [L.rPost * 1.38, -0.02 * S],
    [L.rPost * 1.48, 0.055 * S],
    [L.rPost * 1.08, 0.09 * S],
    [L.rPost, L.pelvisRelY],
    [L.rPost * 0.94, L.shoulderRelY],
    [L.rPost * 1.12, L.postTopRelY - 0.04 * S],
    [L.rPost * 0.82, L.postTopRelY + 0.06 * S],
    [0, L.postTopRelY + 0.06 * S]
  ], 12);
  const spinePost = markNamedPart(makeMesh('spine_timber_post', postGeo, matWood));
  recoilOffset.add(spinePost);
  postGeo.dispose();

  const upperCupGeo = makeLatheProfile([
    [0, 0.02 * S], [0.082 * S, 0.02 * S], [0.072 * S, 0.085 * S], [0, 0.085 * S]
  ], 12);
  const upperCup = makeMesh('spring_upper_cup', upperCupGeo, matIron);
  recoilOffset.add(upperCup);
  upperCupGeo.dispose();

  const pelvisGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.145 * S, 0.065 * S], [0.145 * S, 0.065 * S],
    [0.125 * S, -0.025 * S], [0.058 * S, -0.078 * S],
    [0, -0.045 * S],
    [-0.058 * S, -0.078 * S], [-0.125 * S, -0.025 * S]
  ], 0.095 * S, 0.014 * S, { axis: 'z', cornerRadius: 0.016 * S, bevelSegments: 2 }));
  const pelvisMesh = markNamedPart(makeMesh('skeleton_pelvis', pelvisGeo, matBone));
  pelvisMesh.position.set(0, L.pelvisRelY, 0.018 * S);
  recoilOffset.add(pelvisMesh);
  pelvisGeo.dispose();

  const waistBandGeo = makeRoundedBox(0.24 * S, 0.045 * S, 0.145 * S, 0.012 * S, 2, 2.4);
  const waistBand = makeMesh('pelvis_leather_strap', waistBandGeo, matLeather);
  waistBand.position.set(0, L.pelvisRelY + 0.055 * S, 0.01 * S);
  recoilOffset.add(waistBand);
  waistBandGeo.dispose();

  const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.056 * S, 0.022 * S, 0.008 * S, 1, 2.8));
  const waistBuckle = makeMesh('pelvis_brass_buckle', buckleGeo, matBrass);
  waistBuckle.position.set(0, L.pelvisRelY + 0.055 * S, 0.084 * S);
  recoilOffset.add(waistBuckle);
  const backBuckle = makeMesh('back_harness_buckle', buckleGeo, matBrass);
  backBuckle.position.set(0, L.pelvisRelY + 0.055 * S, -0.068 * S);
  recoilOffset.add(backBuckle);
  buckleGeo.dispose();

  const vertGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.036 * S, 0.092 * S, 0.012 * S, 1, 2.4));
  const spineCount = 6;
  for (let i = 0; i < spineCount; i++) {
    const t = i / (spineCount - 1);
    const vy = L.pelvisRelY + 0.11 * S + t * (L.ribTopRelY - L.pelvisRelY - 0.10 * S);
    const vert = makeMesh(`spine_vertebra_${i + 1}`, vertGeo, matBone);
    vert.position.set(0, vy, -0.022 * S);
    vert.rotation.set((rand() - 0.5) * 0.07, (rand() - 0.5) * 0.09, (rand() - 0.5) * 0.06);
    recoilOffset.add(vert);
  }
  vertGeo.dispose();

  const ribCount = 5;
  for (let i = 0; i < ribCount; i++) {
    const t = i / (ribCount - 1);
    const ry = L.ribBotRelY + t * (L.ribTopRelY - L.ribBotRelY);
    const archFactor = Math.sin(t * Math.PI * 0.85 + 0.25);
    const rx = (0.145 + archFactor * 0.055) * S;
    const rz = (0.125 + archFactor * 0.042) * S;
    const ribRad = (0.017 + (1 - Math.abs(t - 0.5)) * 0.006) * S;

    for (const side of [-1, 1]) {
      const pts = [
        [side * 0.028 * S, ry + 0.012 * S, -0.022 * S],
        [side * rx * 0.78, ry + 0.008 * S, -0.006 * S],
        [side * rx, ry - 0.006 * S, rz * 0.45],
        [side * rx * 0.72, ry - 0.016 * S, rz * 0.94],
        [side * 0.034 * S, ry - 0.018 * S, rz]
      ];
      const ribGeo = makeTaperedTube(pts, [ribRad * 0.9, ribRad * 1.15, ribRad, ribRad * 0.92, ribRad * 0.82], 14, 7, {
        profile: 'round', capEnds: true
      });
      const rib = makeMesh(`rib_${side > 0 ? 'l' : 'r'}_${i + 1}`, ribGeo, matBone);
      recoilOffset.add(rib);
      ribGeo.dispose();
    }
  }

  const sternumH = (L.ribTopRelY - L.ribBotRelY) * 0.92;
  const sternumGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.046 * S, sternumH * 0.5], [0.046 * S, sternumH * 0.5],
    [0.034 * S, -sternumH * 0.42], [0, -sternumH * 0.52], [-0.034 * S, -sternumH * 0.42]
  ], 0.028 * S, 0.007 * S, { axis: 'z', cornerRadius: 0.009 * S, bevelSegments: 1 }));
  const sternumMesh = markNamedPart(makeMesh('skeleton_sternum', sternumGeo, matBone));
  sternumMesh.position.set(0, (L.ribBotRelY + L.ribTopRelY) * 0.5 - 0.01 * S, 0.165 * S);
  recoilOffset.add(sternumMesh);
  sternumGeo.dispose();

  const heartCoreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.052 * S, 0)));
  const heartCore = markNamedPart(makeMesh('ribcage_soul_core', heartCoreGeo, matGlow, false));
  heartCore.position.set(0, (L.ribBotRelY + L.ribTopRelY) * 0.52, 0.072 * S);
  heartCore.rotation.set(0.25, 0.45, 0.12);
  recoilOffset.add(heartCore);
  heartCoreGeo.dispose();

  const targetY = (L.ribBotRelY + L.ribTopRelY) * 0.5;
  const targetZ = 0.192 * S;
  const targetGeo = makeLatheProfile([
    [0, -0.018 * S], [L.rTarget, -0.018 * S], [L.rTarget, 0.014 * S], [L.rTarget * 0.94, 0.022 * S], [0, 0.022 * S]
  ], 18);
  const targetBoard = markNamedPart(makeMesh('chest_target_board', targetGeo, matWood));
  targetBoard.rotation.x = Math.PI * 0.5;
  targetBoard.position.set(0, targetY, targetZ);
  recoilOffset.add(targetBoard);
  targetGeo.dispose();

  const targetRimGeo = new THREE.TorusGeometry(L.rTarget - 0.004 * S, 0.012 * S, 8, 20);
  const targetRim = makeMesh('chest_target_rim', targetRimGeo, matIron);
  targetRim.position.set(0, targetY, targetZ + 0.004 * S);
  recoilOffset.add(targetRim);
  targetRimGeo.dispose();

  const matTargetDecal = makeCanvasDecal('mat_target_bullseye_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rMax = Math.min(w, h) * 0.48;
    const rings = [
      [1.0, '#E8D8B8'],
      [0.78, '#C93B4B'],
      [0.54, '#FFF6E5'],
      [0.32, '#C93B4B'],
      [0.14, '#F2B83B']
    ];
    for (const [frac, col] of rings) {
      ctx2d.fillStyle = col;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, rMax * frac, 0, Math.PI * 2);
      ctx2d.fill();
    }
    ctx2d.strokeStyle = '#3A281A';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.moveTo(cx - rMax * 0.85, cy);
    ctx2d.lineTo(cx + rMax * 0.85, cy);
    ctx2d.moveTo(cx, cy - rMax * 0.85);
    ctx2d.lineTo(cx, cy + rMax * 0.85);
    ctx2d.stroke();
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.62, metalness: 0.04 });

  mountSurfaceDecal('chest_target_bullseye', targetBoard, matTargetDecal, [L.rTarget * 1.72, L.rTarget * 1.72], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: recoilOffset
  });

  const boltShaft = makeStrutBetween(
    'embedded_practice_bolt',
    [0.055 * S, targetY + 0.048 * S, targetZ + 0.012 * S],
    [0.135 * S, targetY + 0.115 * S, targetZ + 0.215 * S],
    [0.008 * S, 0.007 * S],
    matWoodDark,
    { embed: 0.012 * S, radialSeg: 7, parent: recoilOffset }
  );
  const fletchGeo = makeRoundedBox(0.036 * S, 0.006 * S, 0.055 * S, 0.002 * S, 1, 2.2);
  const fletchA = makeMesh('bolt_fletching_a', fletchGeo, matCloth);
  fletchA.position.set(0.122 * S, targetY + 0.104 * S, targetZ + 0.185 * S);
  fletchA.rotation.set(-0.34, 0.36, 0.25);
  recoilOffset.add(fletchA);
  const fletchB = makeMesh('bolt_fletching_b', fletchGeo, matCloth);
  fletchB.position.set(0.122 * S, targetY + 0.104 * S, targetZ + 0.185 * S);
  fletchB.rotation.set(-0.34, 0.36, 1.82);
  recoilOffset.add(fletchB);
  fletchGeo.dispose();

  const tallyBoardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.18 * S, 0.024 * S, 0.007 * S, 1, 2.6));
  const tallyBoard = markNamedPart(makeMesh('rear_tally_board', tallyBoardGeo, matWoodDark));
  tallyBoard.position.set(0, targetY + 0.02 * S, -0.072 * S);
  recoilOffset.add(tallyBoard);
  tallyBoardGeo.dispose();

  const matTallyDecal = makeCanvasDecal('mat_rear_tally_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#4B321E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('HITS', w * 0.5, 48, w - 32);
    ctx2d.strokeStyle = '#FFF6E5';
    ctx2d.lineWidth = 6;
    for (let k = 0; k < 4; k++) {
      const lx = 34 + k * 20;
      ctx2d.beginPath();
      ctx2d.moveTo(lx, 74);
      ctx2d.lineTo(lx - 4, 134);
      ctx2d.stroke();
    }
    ctx2d.beginPath();
    ctx2d.moveTo(24, 124);
    ctx2d.lineTo(106, 82);
    ctx2d.stroke();
  }, { width: 144, height: 180, roughness: 0.72, metalness: 0.02 });
  mountSurfaceDecal('rear_tally_marks', tallyBoard, matTallyDecal, [0.115 * S, 0.15 * S], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: recoilOffset
  });

  const armSwingPivot = markNamedPart(mountPivotAtLocal('arm_swing_pivot', recoilOffset, [0, L.shoulderRelY, 0], {
    role: 'counter_swing_arm',
    kind: 'rigid_pivot',
    order: 'YXZ',
    axes: ['y'],
    limitsDeg: { y: [-180, 180] }
  }));
  const armSwingOffset = makeOffsetGroup(armSwingPivot, 'arm_swing_offset', {
    rot: [0, hitRecoil * 0.34, 0]
  });

  const crossBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.crossArmHalfW * 2, 0.068 * S, 0.072 * S, 0.014 * S, 2, L.smooth));
  const crossBeam = markNamedPart(makeMesh('shoulder_crossbeam', crossBeamGeo, matWood));
  armSwingOffset.add(crossBeam);
  crossBeamGeo.dispose();

  const centerClampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.12 * S, 0.092 * S, 0.096 * S, 0.012 * S, 1, 2.8));
  const centerClamp = makeMesh('shoulder_center_clamp', centerClampGeo, matIron);
  armSwingOffset.add(centerClamp);
  centerClampGeo.dispose();

  const shoulderCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054 * S, 0.088 * S, 0.088 * S, 0.012 * S, 1, 2.6));
  const elbowRingGeo = new THREE.TorusGeometry(0.036 * S, 0.010 * S, 8, 12);

  for (const side of [-1, 1]) {
    const tag = side > 0 ? 'l' : 'r';
    const shX = side * (L.crossArmHalfW - 0.022 * S);

    const shCap = makeMesh(`shoulder_iron_cap_${tag}`, shoulderCapGeo, matIron);
    shCap.position.set(shX, 0, 0);
    armSwingOffset.add(shCap);

    const shRivet = makeMesh(`shoulder_rivet_${tag}`, rivetGeo, matBrass);
    shRivet.position.set(shX, 0.048 * S, 0);
    armSwingOffset.add(shRivet);

    makeStrutBetween(
      `clavicle_bone_${tag}`,
      [side * 0.045 * S, 0.024 * S, 0.042 * S],
      [shX * 0.88, 0.018 * S, 0.036 * S],
      [0.016 * S, 0.014 * S],
      matBone,
      { embed: 0.014 * S, radialSeg: 8, parent: armSwingOffset }
    );

    const elbowPos = [side * (L.crossArmHalfW + 0.065 * S), -0.195 * S, 0.045 * S];
    const wristPos = [side * (L.crossArmHalfW + 0.095 * S), -0.255 * S, 0.255 * S];

    makeStrutBetween(
      `humerus_bone_${tag}`,
      [shX, -0.018 * S, 0],
      elbowPos,
      [0.024 * S, 0.021 * S],
      matBone,
      { embed: 0.018 * S, radialSeg: 8, parent: armSwingOffset }
    );

    const elbowRing = makeMesh(`elbow_joint_ring_${tag}`, elbowRingGeo, matIron);
    elbowRing.position.set(elbowPos[0], elbowPos[1], elbowPos[2]);
    elbowRing.rotation.y = Math.PI * 0.5;
    armSwingOffset.add(elbowRing);

    makeStrutBetween(
      `forearm_bone_${tag}`,
      elbowPos,
      wristPos,
      [0.021 * S, 0.018 * S],
      matBone,
      { embed: 0.016 * S, radialSeg: 8, parent: armSwingOffset }
    );

    const cuffGeo = makeRoundedBox(0.056 * S, 0.056 * S, 0.068 * S, 0.012 * S, 1, 2.4);
    const cuff = makeMesh(`wrist_strap_cuff_${tag}`, cuffGeo, matLeather);
    cuff.position.set(wristPos[0], wristPos[1], wristPos[2] - 0.02 * S);
    armSwingOffset.add(cuff);
    cuffGeo.dispose();
  }
  shoulderCapGeo.dispose();
  elbowRingGeo.dispose();

  const leftWristPos = [L.crossArmHalfW + 0.095 * S, -0.255 * S, 0.255 * S];
  const rightWristPos = [-(L.crossArmHalfW + 0.095 * S), -0.255 * S, 0.255 * S];

  if (hasPracticeGear) {
    const bucklerGeo = makeLatheProfile([
      [0, -0.022 * S], [L.rShield, -0.022 * S], [L.rShield, 0.016 * S],
      [L.rShield * 0.92, 0.028 * S], [0.058 * S, 0.032 * S], [0, 0.052 * S]
    ], 18);
    const buckler = markNamedPart(makeMesh('practice_buckler_shield', bucklerGeo, matWood));
    buckler.rotation.set(Math.PI * 0.5, 0, -0.18);
    buckler.position.set(leftWristPos[0] + 0.03 * S, leftWristPos[1] + 0.01 * S, leftWristPos[2] + 0.045 * S);
    armSwingOffset.add(buckler);
    bucklerGeo.dispose();

    const bossGeo = new THREE.SphereGeometry(0.044 * S, 12, 8);
    const boss = makeMesh('buckler_iron_boss', bossGeo, matBrass);
    boss.scale.set(1, 1, 0.55);
    boss.position.set(leftWristPos[0] + 0.03 * S, leftWristPos[1] + 0.01 * S, leftWristPos[2] + 0.088 * S);
    armSwingOffset.add(boss);
    bossGeo.dispose();

    const shieldRimGeo = new THREE.TorusGeometry(L.rShield - 0.005 * S, 0.014 * S, 8, 20);
    const shieldRim = makeMesh('buckler_iron_rim', shieldRimGeo, matIron);
    shieldRim.position.set(leftWristPos[0] + 0.03 * S, leftWristPos[1] + 0.01 * S, leftWristPos[2] + 0.052 * S);
    armSwingOffset.add(shieldRim);
    shieldRimGeo.dispose();

    const clubGeo = makeLatheProfile([
      [0, -0.12 * S], [0.024 * S, -0.12 * S], [0.020 * S, 0.06 * S],
      [0.042 * S, 0.24 * S], [0.058 * S, 0.36 * S], [0.046 * S, 0.43 * S], [0, 0.44 * S]
    ], 12);
    const club = markNamedPart(makeMesh('practice_training_club', clubGeo, matWoodDark));
    club.position.set(rightWristPos[0], rightWristPos[1] + 0.02 * S, rightWristPos[2] + 0.02 * S);
    club.rotation.set(0.32, 0, 0.16);
    armSwingOffset.add(club);
    clubGeo.dispose();

    const clubBandGeo = new THREE.TorusGeometry(0.052 * S, 0.010 * S, 8, 12);
    const clubBand = makeMesh('club_iron_band', clubBandGeo, matIron);
    clubBand.rotation.x = Math.PI * 0.5;
    clubBand.position.set(0, 0.33 * S, 0);
    club.add(clubBand);
    clubBandGeo.dispose();
  }

  const skullGroup = markNamedPart(new THREE.Group());
  skullGroup.name = 'skeleton_skull_group';
  skullGroup.position.set(0, L.skullRelY, 0.015 * S);
  recoilOffset.add(skullGroup);

  const craniumGeo = makeSmoothBlob(L.rSkull, {
    wSeg: 18, hSeg: 14, amp: 0.035, freq: 2.2, scaleX: 1.04, scaleY: 1.02, scaleZ: 1.08, seed: 11
  });
  const craniumMesh = markNamedPart(makeMesh('skull_cranium', craniumGeo, matBone));
  craniumMesh.position.set(0, 0.035 * S, 0);
  skullGroup.add(craniumMesh);
  craniumGeo.dispose();

  const maxillaGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rSkull * 1.18, L.rSkull * 0.56, L.rSkull * 0.88, 0.024 * S, 2, 2.3));
  const maxillaMesh = makeMesh('skull_maxilla', maxillaGeo, matBone);
  maxillaMesh.position.set(0, -0.052 * S, 0.055 * S);
  skullGroup.add(maxillaMesh);
  maxillaGeo.dispose();

  const browGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rSkull * 1.32, 0.038 * S, 0.058 * S, 0.014 * S, 1, 2.4));
  const browRidge = makeMesh('skull_brow_ridge', browGeo, matBone);
  browRidge.position.set(0, 0.042 * S, L.rSkull * 0.86);
  skullGroup.add(browRidge);
  browGeo.dispose();

  const socketGeo = new THREE.SphereGeometry(0.038 * S, 12, 10);
  const eyeOrbGeo = new THREE.SphereGeometry(0.018 * S, 10, 8);
  for (const side of [-1, 1]) {
    const tag = side > 0 ? 'l' : 'r';
    const sock = makeMesh(`skull_eye_socket_${tag}`, socketGeo, matCavity);
    sock.scale.set(1.05, 0.92, 0.55);
    sock.position.set(side * 0.056 * S, 0.002 * S, L.rSkull * 0.92);
    skullGroup.add(sock);

    const orb = makeMesh(`skull_soul_eye_${tag}`, eyeOrbGeo, matGlow, false);
    orb.position.set(side * 0.056 * S, 0.002 * S, L.rSkull * 0.96);
    skullGroup.add(orb);
  }
  socketGeo.dispose();
  eyeOrbGeo.dispose();

  const noseGeo = makeBeveledExtrude([
    [0, 0.026 * S], [0.022 * S, -0.022 * S], [-0.022 * S, -0.022 * S]
  ], 0.026 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 });
  const noseCav = makeMesh('skull_nasal_cavity', noseGeo, matCavity);
  noseCav.position.set(0, -0.036 * S, L.rSkull * 0.94);
  skullGroup.add(noseCav);
  noseGeo.dispose();

  const toothGeo = makeRoundedBox(0.020 * S, 0.028 * S, 0.018 * S, 0.004 * S, 1, 2.4);
  for (let t = -2; t <= 2; t++) {
    const tooth = makeMesh(`skull_upper_tooth_${t + 3}`, toothGeo, matBone);
    tooth.position.set(t * 0.026 * S, -0.094 * S, L.rSkull * 0.82 - Math.abs(t) * 0.006 * S);
    skullGroup.add(tooth);
  }

  const jawPivot = markNamedPart(mountPivotAtLocal('jaw_pivot', skullGroup, [0, -0.072 * S, 0.012 * S], {
    role: 'skull_jaw',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 34] },
    defaultOpenRatio: hitRecoil
  }));
  const jawOffset = makeOffsetGroup(jawPivot, 'jaw_open_offset', {
    rot: [hitRecoil * 0.38 + 0.06, 0, 0]
  });

  const jawGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rSkull * 0.98, 0.042 * S, L.rSkull * 0.86, 0.014 * S, 2, 2.4));
  const jawMesh = markNamedPart(makeMesh('skull_mandible', jawGeo, matBone));
  jawMesh.position.set(0, -0.042 * S, 0.056 * S);
  jawOffset.add(jawMesh);
  jawGeo.dispose();

  for (let t = -1; t <= 1; t++) {
    const lTooth = makeMesh(`skull_lower_tooth_${t + 2}`, toothGeo, matBone);
    lTooth.position.set(t * 0.028 * S, -0.014 * S, L.rSkull * 0.78);
    jawOffset.add(lTooth);
  }
  toothGeo.dispose();

  if (hasPracticeGear) {
    const helmGeo = makeLatheProfile([
      [0, 0.01 * S],
      [L.rSkull * 1.48, 0.01 * S],
      [L.rSkull * 1.52, 0.032 * S],
      [L.rSkull * 1.18, 0.058 * S],
      [L.rSkull * 1.12, 0.145 * S],
      [L.rSkull * 0.72, 0.205 * S],
      [0, 0.225 * S]
    ], 18);
    const kettleHelm = markNamedPart(makeMesh('practice_kettle_helm', helmGeo, matIron));
    kettleHelm.position.set(0, 0.042 * S, -0.008 * S);
    kettleHelm.rotation.set(-0.08, 0, 0.11);
    skullGroup.add(kettleHelm);
    helmGeo.dispose();

    const helmBandGeo = new THREE.TorusGeometry(L.rSkull * 1.13, 0.010 * S, 8, 18);
    const helmBand = makeMesh('kettle_helm_brass_band', helmBandGeo, matBrass);
    helmBand.rotation.x = Math.PI * 0.5;
    helmBand.position.set(0, 0.072 * S, 0);
    kettleHelm.add(helmBand);
    helmBandGeo.dispose();

    const helmFinial = makeMesh('kettle_helm_finial', rivetGeo, matBrass);
    helmFinial.scale.set(1.5, 1.8, 1.5);
    helmFinial.position.set(0, 0.228 * S, 0);
    kettleHelm.add(helmFinial);
  }
  rivetGeo.dispose();

  addSocket('top_stack', skullGroup, [0, hasPracticeGear ? 0.265 * S : 0.185 * S, 0], [0, 0, 0], {
    accepts: ['hat', 'helmet', 'prop_small']
  });
  addSocket('interior_socket', recoilOffset, [0, (L.ribBotRelY + L.ribTopRelY) * 0.52, 0.072 * S], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('slot_1', armSwingOffset, rightWristPos, [0, 0, 0], {
    accepts: ['weapon_melee', 'tool']
  });
  addSocket('slot_2', armSwingOffset, leftWristPos, [0, 0, 0], {
    accepts: ['shield', 'prop_small']
  });

  addAutoCollider(baseGroup, {
    name: 'col_dummy_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(recoilOffset, {
    name: 'col_dummy_body',
    type: 'capsule',
    parentNode: leverPivot,
    axis: 'y',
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