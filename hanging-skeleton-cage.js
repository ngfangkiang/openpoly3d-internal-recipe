// Asset: hanging_skeleton_cage | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Gibbet stand with stone plinth, swinging iron cage, hinged door, optional skeleton & soul lantern.
// Rig: hinge_mechanism (cage_sway_pivot + door_l_pivot) | Align: bottom-only | Front: +Z

export const meta = {
  id: 'hanging_skeleton_cage',
  name: 'Hanging Skeleton Cage',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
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
  affordances: ['placeable_floor', 'openable_container', 'swaying_prop', 'light_source', 'customizable_colorway'],
  sceneTags: ['dungeon', 'cage', 'skeleton', 'gibbet', 'horror', 'medieval', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside hanging cage floor for loot, skulls, or cursed relics',
    top_stack: 'Top of stone plinth front ledge for candles or small dungeon props',
    slot_1: 'Side post iron hook for hanging keys, tags, or small talismans'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'forged_iron',
      options: ['forged_iron', 'mossy_crypt', 'cursed_brass']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    gibbetHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.6,
      min: 2.2,
      max: 3.1,
      step: 0.1
    },
    hasSkeleton: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasSoulLantern: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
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
    }
  },
  presets: {
    default_hero: {
      label: 'Forged Iron Gibbet',
      values: { colorway: 'forged_iron', accentColor: '', gibbetHeight: 2.6, hasSkeleton: true, hasSoulLantern: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Empty Crypt Cage',
      values: { colorway: 'mossy_crypt', accentColor: '', gibbetHeight: 2.2, hasSkeleton: false, hasSoulLantern: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Tall Brass Gibbet',
      values: { colorway: 'cursed_brass', accentColor: '', gibbetHeight: 3.1, hasSkeleton: true, hasSoulLantern: true, openAmount: 0.7, nightMode: false }
    },
    night_or_state: {
      label: 'Cursed Night Watch',
      values: { colorway: 'forged_iron', accentColor: '#00E5FF', gibbetHeight: 2.7, hasSkeleton: true, hasSoulLantern: true, openAmount: 0.4, nightMode: true }
    },
    alt_silhouette: {
      label: 'Open Unlit Cage',
      values: { colorway: 'cursed_brass', accentColor: '#FF9E2C', gibbetHeight: 2.5, hasSkeleton: true, hasSoulLantern: false, openAmount: 0.85, nightMode: false }
    }
  },
  relatedAssets: [
    'dungeon_iron_shackles',
    'wall_mounted_skull_torch',
    'wooden_torture_rack',
    'crypt_stone_sarcophagus'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, lodSeg, strictLayout,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    inferSpatialPropRoleProfile,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['forged_iron', 'mossy_crypt', 'cursed_brass'], 'forged_iron');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const gibbetHeight = clamp(options.gibbetHeight, 2.2, 3.1, 2.6);
  const hasSkeleton = options.hasSkeleton !== undefined ? Boolean(options.hasSkeleton) : true;
  const hasSoulLantern = options.hasSoulLantern !== undefined ? Boolean(options.hasSoulLantern) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, gibbetHeight, hasSkeleton, hasSoulLantern, openAmount, nightMode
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
    forged_iron:  { stone: '#68707C', wood: '#6B492D', iron: '#383F48', trim: '#8F9AA6', bone: '#E8DEC8', glow: '#00E5FF', glass: '#9CE5F5' },
    mossy_crypt:  { stone: '#5F6D61', wood: '#574636', iron: '#353C38', trim: '#7F8E7A', bone: '#DDD5BE', glow: '#4ADE80', glass: '#A7F3C0' },
    cursed_brass: { stone: '#5E5866', wood: '#5A3726', iron: '#3C3538', trim: '#C99846', bone: '#EFE3CA', glow: '#FF9E2C', glass: '#FFD599' }
  };
  const pal = PALETTES[colorway] || PALETTES.forged_iron;
  const glowHex = resolveHex(accentColor, pal.glow);

  const plinthW = 1.12;
  const plinthD = 0.96;
  const plinthH = 0.16;
  const plinthCapH = 0.07;
  const plinthTopY = plinthH + plinthCapH;
  const postX = -0.34;
  const postZ = -0.04;
  const postW = 0.18;
  const beamY = gibbetHeight - 0.14;
  const beamH = 0.15;
  const beamD = 0.16;
  const cageX = 0.24;
  const hookY = beamY - beamH * 0.5 - 0.04;
  const chainLen = 0.26 + (gibbetHeight - 2.2) * 0.42;
  const domeH = 0.20;
  const cageBodyH = 0.96;
  const rCage = 0.34;
  const cageTopY = -chainLen;
  const cageUpperHoopY = cageTopY - domeH;
  const cageMidHoopY = cageUpperHoopY - cageBodyH * 0.5;
  const cageBotY = cageUpperHoopY - cageBodyH;
  const doorHalfAng = 0.61;
  const lanternY = beamY - 0.62;

  const L = strictLayout({
    gibbetHeight, plinthW, plinthD, plinthH, plinthCapH, plinthTopY,
    postX, postZ, postW, beamY, beamH, beamD, cageX, hookY,
    chainLen, domeH, cageBodyH, rCage, cageTopY, cageUpperHoopY,
    cageMidHoopY, cageBotY, doorHalfAng, lanternY,
    hasSkeleton, hasSoulLantern, openAmount
  });

  const smoothVal = roleProfile.smoothness || 2.4;
  const matStone = makeMat('mat_gibbet_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: 'subtle'
  });
  const matWood = makeMat('mat_gibbet_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.03, weathering: 'subtle'
  });
  const matIron = makeMat('mat_cage_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.32, metalness: 0.56, hdrMetalness: 0.88, weathering: 'subtle'
  });
  const matTrim = makeMat('mat_cage_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.25, metalness: 0.58, hdrMetalness: 0.90
  });
  const matBone = makeMat('mat_skeleton_bone', 'organic_skin', {
    color: pal.bone, roughness: 0.64, metalness: 0.02, microKind: 'horn_bone', aoMode: 'warm'
  });
  const matBoneDark = makeMat('mat_skeleton_cavity', 'secondary_trim', {
    color: '#252128', roughness: 0.86, metalness: 0.02
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.12, metalness: 0.12, transparent: true, opacity: 0.42,
    depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_soul_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.forged_iron;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_gibbet_stone) matByName.mat_gibbet_stone.color.set(p.stone);
    if (matByName.mat_gibbet_wood) matByName.mat_gibbet_wood.color.set(p.wood);
    if (matByName.mat_cage_iron) matByName.mat_cage_iron.color.set(p.iron);
    if (matByName.mat_cage_trim) matByName.mat_cage_trim.color.set(p.trim);
    if (matByName.mat_skeleton_bone) matByName.mat_skeleton_bone.color.set(p.bone);
    if (matByName.mat_lantern_glass) matByName.mat_lantern_glass.color.set(p.glass);
    if (matByName.mat_soul_glow) {
      matByName.mat_soul_glow.color.set(gHex);
      setDayEmissive(matByName.mat_soul_glow, gHex, 0.24);
      setNightEmissive(matByName.mat_soul_glow, gHex, 1.55);
    }
  });

  const gibbetGroup = makeGroup('gibbet_structure');
  animGroup.add(gibbetGroup);

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.028, 2, smoothVal, 0.94));
  const plinthMesh = markNamedPart(makeMesh('stone_plinth_base', plinthGeo, matStone));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  gibbetGroup.add(plinthMesh);
  plinthGeo.dispose();

  const plinthCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW - 0.18, L.plinthCapH, L.plinthD - 0.16, 0.018, 2, smoothVal, 0.96));
  const plinthCap = markNamedPart(makeMesh('stone_plinth_cap', plinthCapGeo, matStone));
  plinthCap.position.set(0, L.plinthH + L.plinthCapH * 0.5, 0);
  gibbetGroup.add(plinthCap);
  plinthCapGeo.dispose();

  const cobbleGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.085, {
    wSeg: 8, hSeg: 6, amp: 0.16, freq: 2.6, scaleX: 1.3, scaleY: 0.62, scaleZ: 1.05, seed: 13
  })));
  for (const [ci, cx, cz] of [[1, -0.44, 0.36], [2, 0.42, 0.34], [3, -0.42, -0.36], [4, 0.40, -0.34]]) {
    const cob = makeMesh(`plinth_cobble_${ci}`, cobbleGeo, matStone);
    cob.position.set(cx, 0.042, cz);
    cob.rotation.set(0, (rand() - 0.5) * 1.4, (rand() - 0.5) * 0.08);
    gibbetGroup.add(cob);
  }
  cobbleGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_gibbet_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B3038';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#8F9AA6';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#E8DEC8';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('WARD IV', w * 0.5, h * 0.52, w - 44);
  }, { width: 256, height: 96, roughness: 0.42, metalness: 0.32 });
  mountSurfaceDecal('plinth_front_plaque', plinthMesh, matPlaqueDecal, [0.34, 0.10], {
    face: '+z',
    offsetUV: [0.06, 0.0],
    surfaceOffset: 0.005,
    parent: gibbetGroup
  });

  const postH = L.gibbetHeight - L.plinthTopY + 0.04;
  const postGeo = makeRoundedBox(L.postW, postH, L.postW, 0.022, 2, smoothVal, 0.93);
  const postMesh = markNamedPart(makeMesh('gibbet_main_post', postGeo, matWood));
  postMesh.position.set(L.postX, L.plinthTopY - 0.04 + postH * 0.5, L.postZ);
  gibbetGroup.add(postMesh);
  postGeo.dispose();

  const shoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.055, 0.22, L.postW + 0.055, 0.016, 1, 2.8, 0.92));
  const shoeMesh = markNamedPart(makeMesh('gibbet_post_shoe', shoeGeo, matIron));
  shoeMesh.position.set(L.postX, L.plinthTopY + 0.09, L.postZ);
  gibbetGroup.add(shoeMesh);
  shoeGeo.dispose();

  const bandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.036, 0.068, L.postW + 0.036, 0.010, 1, 2.8));
  for (const [bi, by] of [[1, L.plinthTopY + 0.78], [2, L.beamY - 0.56], [3, L.beamY]]) {
    const band = makeMesh(`gibbet_post_band_${bi}`, bandGeo, matTrim);
    band.position.set(L.postX, by, L.postZ);
    gibbetGroup.add(band);
  }
  bandGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.014, 8, 6);
  for (const ry of [L.plinthTopY + 0.14, L.plinthTopY + 0.78, L.beamY]) {
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const rv = makeMesh(`post_rivet_${Math.round(ry * 100)}_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matTrim);
        rv.position.set(L.postX + sx * (L.postW * 0.5 + 0.016), ry, L.postZ + sz * (L.postW * 0.5 + 0.016));
        gibbetGroup.add(rv);
      }
    }
  }

  const backRing = makeMesh('gibbet_back_ring', new THREE.TorusGeometry(0.048, 0.012, 8, 14), matIron);
  backRing.position.set(L.postX, L.plinthTopY + 0.78, L.postZ - L.postW * 0.5 - 0.046);
  backRing.rotation.x = Math.PI * 0.12;
  gibbetGroup.add(backRing);

  const postCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.06, 0.06, L.postW + 0.06, 0.012, 1, 2.8));
  const postCap = makeMesh('gibbet_post_cap', postCapGeo, matIron);
  postCap.position.set(L.postX, L.gibbetHeight + 0.01, L.postZ);
  gibbetGroup.add(postCap);
  postCapGeo.dispose();

  const spikeGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, 0], [0.052, 0], [0.032, 0.05], [0.016, 0.12], [0, 0.18]
  ], 6)));
  const postSpike = makeMesh('gibbet_post_finial', spikeGeo, matTrim);
  postSpike.position.set(L.postX, L.gibbetHeight + 0.03, L.postZ);
  gibbetGroup.add(postSpike);
  spikeGeo.dispose();

  const beamLen = (L.cageX + 0.22) - (L.postX - 0.16);
  const beamCenterX = ((L.cageX + 0.22) + (L.postX - 0.16)) * 0.5;
  const beamGeo = makeRoundedBox(beamLen, L.beamH, L.beamD, 0.020, 2, smoothVal);
  const beamMesh = markNamedPart(makeMesh('gibbet_top_beam', beamGeo, matWood));
  beamMesh.position.set(beamCenterX, L.beamY, L.postZ);
  gibbetGroup.add(beamMesh);
  beamGeo.dispose();

  const beamCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.075, L.beamH + 0.028, L.beamD + 0.028, 0.012, 1, 2.8));
  for (const [ei, ex] of [[1, L.postX - 0.15], [2, L.cageX + 0.20]]) {
    const cap = makeMesh(`gibbet_beam_cap_${ei}`, beamCapGeo, matIron);
    cap.position.set(ex, L.beamY, L.postZ);
    gibbetGroup.add(cap);
  }
  beamCapGeo.dispose();

  makeStrutBetween('gibbet_knee_brace',
    [L.postX + 0.05, L.beamY - 0.52, L.postZ],
    [L.postX + 0.46, L.beamY - 0.04, L.postZ],
    [0.058, 0.058], matWood, { embed: 0.04, radialSeg: 8, parent: gibbetGroup }
  );
  const hookCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, L.beamH + 0.032, L.beamD + 0.032, 0.012, 1, 2.8));
  const hookCollar = makeMesh('gibbet_hook_collar', hookCollarGeo, matTrim);
  hookCollar.position.set(L.cageX, L.beamY, L.postZ);
  gibbetGroup.add(hookCollar);
  hookCollarGeo.dispose();

  const hookEye = makeMesh('gibbet_hook_eyelet', new THREE.TorusGeometry(0.042, 0.013, 8, 14), matIron);
  hookEye.position.set(L.cageX, L.hookY + 0.012, L.postZ);
  gibbetGroup.add(hookEye);

  if (L.hasSoulLantern) {
    const lanternGroup = makeGroup('soul_lantern_assembly');
    gibbetGroup.add(lanternGroup);

    const armX = L.postX - 0.22;
    makeStrutBetween('lantern_bracket_arm',
      [L.postX - 0.06, L.lanternY + 0.18, L.postZ + 0.02],
      [armX, L.lanternY + 0.18, L.postZ + 0.02],
      [0.018, 0.014], matIron, { embed: 0.02, radialSeg: 8, parent: lanternGroup }
    );
    makeStrutBetween('lantern_bracket_strut',
      [L.postX - 0.06, L.lanternY + 0.02, L.postZ + 0.02],
      [armX + 0.06, L.lanternY + 0.18, L.postZ + 0.02],
      [0.014, 0.012], matIron, { embed: 0.02, radialSeg: 8, parent: lanternGroup }
    );
    const lHook = makeMesh('lantern_hook_ring', new THREE.TorusGeometry(0.024, 0.007, 6, 12), matTrim);
    lHook.position.set(armX, L.lanternY + 0.155, L.postZ + 0.02);
    lanternGroup.add(lHook);

    const lRoofGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [0.105, 0], [0.095, 0.035], [0.045, 0.095], [0.018, 0.12], [0, 0.13]
    ], 6));
    const lRoof = markNamedPart(makeMesh('soul_lantern_cap', lRoofGeo, matIron));
    lRoof.position.set(armX, L.lanternY + 0.02, L.postZ + 0.02);
    lanternGroup.add(lRoof);
    lRoofGeo.dispose();

    const lBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [0.032, 0.025], [0.088, 0.045], [0.088, 0.075], [0, 0.075]
    ], 6));
    const lBase = makeMesh('soul_lantern_base', lBaseGeo, matIron);
    lBase.position.set(armX, L.lanternY - 0.21, L.postZ + 0.02);
    lanternGroup.add(lBase);
    lBaseGeo.dispose();

    const lGlassGeo = makeLatheProfile([
      [0, 0], [0.062, 0], [0.072, 0.08], [0.066, 0.16], [0, 0.16]
    ], 8);
    const lGlass = makeMesh('soul_lantern_glass', lGlassGeo, matGlass, false);
    lGlass.position.set(armX, L.lanternY - 0.14, L.postZ + 0.02);
    lanternGroup.add(lGlass);
    lGlassGeo.dispose();

    const lFlameGeo = makeFaceted(makeSmoothBlob(0.036, {
      wSeg: 8, hSeg: 6, amp: 0.14, freq: 3.2, scaleX: 0.85, scaleY: 1.45, scaleZ: 0.85, seed: 29
    }));
    const lFlame = markNamedPart(makeMesh('soul_lantern_core', lFlameGeo, matGlow, false));
    lFlame.position.set(armX, L.lanternY - 0.06, L.postZ + 0.02);
    lanternGroup.add(lFlame);
    lFlameGeo.dispose();

    for (let li = 0; li < 4; li++) {
      const ang = li * (Math.PI * 0.5) + Math.PI * 0.25;
      const sx = armX + Math.cos(ang) * 0.078;
      const sz = L.postZ + 0.02 + Math.sin(ang) * 0.078;
      makeStrutBetween(`lantern_bar_${li + 1}`,
        [sx, L.lanternY - 0.14, sz],
        [sx, L.lanternY + 0.03, sz],
        [0.008, 0.008], matTrim, { embed: 0.012, radialSeg: 6, parent: lanternGroup }
      );
    }
  }

  const cageSwayPivot = markNamedPart(mountPivotAtLocal('cage_sway_pivot', animGroup, [L.cageX, L.hookY, L.postZ], {
    role: 'pendulum_sway',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x', 'z'],
    limitsDeg: { x: [-18, 18], z: [-18, 18] },
    idleMotion: { swayAmpDeg: 4.5, swayHz: 0.45 }
  }));
  const cageSwayOffset = makeOffsetGroup(cageSwayPivot, 'cage_sway_offset', { rot: [0, 0, 0] });

  const linkCount = Math.max(3, Math.round(L.chainLen / 0.082));
  const linkStep = L.chainLen / linkCount;
  const linkGeo = new THREE.TorusGeometry(0.044, 0.012, 8, 14);
  for (let i = 0; i < linkCount; i++) {
    const link = makeMesh(`cage_chain_link_${i + 1}`, linkGeo, matIron);
    link.scale.set(0.76, 1.24, 1.0);
    link.position.set(0, -linkStep * (i + 0.5), 0);
    link.rotation.y = (i % 2) * (Math.PI * 0.5);
    cageSwayOffset.add(link);
  }
  linkGeo.dispose();

  const crownHubGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.04], [0.088, -0.04], [0.078, 0.02], [0.036, 0.06], [0, 0.075]
  ], lodSeg(12, 8)));
  const crownHub = markNamedPart(makeMesh('cage_crown_hub', crownHubGeo, matTrim));
  crownHub.position.set(0, L.cageTopY, 0);
  cageSwayOffset.add(crownHub);
  crownHubGeo.dispose();

  const rBar = 0.015;
  const ribCount = 6;
  for (let i = 0; i < ribCount; i++) {
    const ang = (i / ribCount) * Math.PI * 2 + Math.PI / 6;
    const ca = Math.cos(ang);
    const sa = Math.sin(ang);
    const pts = [
      [ca * 0.04, L.cageTopY, sa * 0.04],
      [ca * (L.rCage * 0.52), L.cageTopY - L.domeH * 0.22, sa * (L.rCage * 0.52)],
      [ca * (L.rCage * 0.88), L.cageTopY - L.domeH * 0.62, sa * (L.rCage * 0.88)],
      [ca * L.rCage, L.cageUpperHoopY - 0.02, sa * L.rCage]
    ];
    const ribGeo = makeTaperedTube(pts, [0.018, 0.016, 0.015, 0.016], 10, 6, { profile: 'strap', aspect: 1.4 });
    const rib = makeMesh(`cage_dome_rib_${i + 1}`, ribGeo, matIron);
    cageSwayOffset.add(rib);
    ribGeo.dispose();
  }

  const fullHoopPts = [];
  const hoopSegs = lodSeg(24, 16);
  for (let i = 0; i < hoopSegs; i++) {
    const a = (i / hoopSegs) * Math.PI * 2;
    fullHoopPts.push([Math.sin(a) * L.rCage, 0, Math.cos(a) * L.rCage]);
  }
  const fullHoopGeo = makeTaperedTube(fullHoopPts, 0.024, hoopSegs, 6, {
    profile: 'strap', aspect: 1.55, closed: true, normalHint: [0, 1, 0]
  });
  const upperHoop = markNamedPart(makeMesh('cage_upper_hoop', fullHoopGeo, matTrim));
  upperHoop.position.set(0, L.cageUpperHoopY, 0);
  cageSwayOffset.add(upperHoop);

  const lowerHoop = markNamedPart(makeMesh('cage_lower_hoop', fullHoopGeo, matTrim));
  lowerHoop.position.set(0, L.cageBotY, 0);
  cageSwayOffset.add(lowerHoop);
  fullHoopGeo.dispose();

  const midHoopPts = [];
  const midSegs = lodSeg(20, 12);
  const midStart = L.doorHalfAng + 0.02;
  const midEnd = Math.PI * 2 - L.doorHalfAng - 0.02;
  for (let i = 0; i <= midSegs; i++) {
    const a = midStart + (i / midSegs) * (midEnd - midStart);
    midHoopPts.push([Math.sin(a) * L.rCage, L.cageMidHoopY, Math.cos(a) * L.rCage]);
  }
  const midHoopGeo = makeTaperedTube(midHoopPts, 0.022, midSegs, 6, {
    profile: 'strap', aspect: 1.45, normalHint: [0, 1, 0]
  });
  const midHoop = makeMesh('cage_mid_hoop', midHoopGeo, matIron);
  cageSwayOffset.add(midHoop);
  midHoopGeo.dispose();

  const fixedBarCount = 7;
  for (let i = 0; i < fixedBarCount; i++) {
    const t = i / (fixedBarCount - 1);
    const a = L.doorHalfAng + t * (Math.PI * 2 - L.doorHalfAng * 2);
    const bx = Math.sin(a) * L.rCage;
    const bz = Math.cos(a) * L.rCage;
    makeStrutBetween(`cage_bar_${i + 1}`,
      [bx, L.cageBotY, bz],
      [bx, L.cageUpperHoopY, bz],
      [rBar, rBar], matIron, { embed: 0.015, radialSeg: 8, parent: cageSwayOffset }
    );
    const rv = makeMesh(`cage_hoop_rivet_${i + 1}`, rivetGeo, matTrim);
    rv.position.set(Math.sin(a) * (L.rCage + 0.018), L.cageUpperHoopY, Math.cos(a) * (L.rCage + 0.018));
    cageSwayOffset.add(rv);
  }
  rivetGeo.dispose();

  const floorRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.024], [L.rCage - 0.01, -0.024], [L.rCage - 0.01, 0.016], [0, 0.016]
  ], lodSeg(18, 12)));
  const floorPlate = markNamedPart(makeMesh('cage_floor_plate', floorRingGeo, matIron));
  floorPlate.position.set(0, L.cageBotY, 0);
  cageSwayOffset.add(floorPlate);
  floorRingGeo.dispose();

  for (let gi = -2; gi <= 2; gi++) {
    const gx = gi * 0.11;
    const halfSpan = Math.sqrt(Math.max(0.01, (L.rCage - 0.02) * (L.rCage - 0.02) - gx * gx));
    makeStrutBetween(`cage_floor_grate_${gi + 3}`,
      [gx, L.cageBotY + 0.016, -halfSpan],
      [gx, L.cageBotY + 0.016, halfSpan],
      [0.011, 0.011], matTrim, { embed: 0.01, radialSeg: 6, parent: cageSwayOffset }
    );
  }

  const botFinialGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, -0.15], [0.024, -0.09], [0.068, -0.03], [0.095, 0.01], [0, 0.01]
  ], 6)));
  const botFinial = makeMesh('cage_bottom_finial', botFinialGeo, matTrim);
  botFinial.position.set(0, L.cageBotY - 0.02, 0);
  cageSwayOffset.add(botFinial);
  botFinialGeo.dispose();

  const hingeX = Math.sin(L.doorHalfAng) * L.rCage;
  const hingeZ = Math.cos(L.doorHalfAng) * L.rCage;
  const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', cageSwayOffset, [hingeX, L.cageMidHoopY, hingeZ], {
    role: 'cage_door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-115, 0] },
    defaultOpenRatio: L.openAmount
  }));
  const doorOffset = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [0, -L.openAmount * 1.75, 0] });

  const doorH = L.cageBodyH - 0.06;
  const doorArcPtsTop = [];
  const doorArcPtsBot = [];
  const doorArcPtsMid = [];
  const dSegs = 8;
  for (let i = 0; i <= dSegs; i++) {
    const a = L.doorHalfAng - (i / dSegs) * (L.doorHalfAng * 2);
    const lx = Math.sin(a) * L.rCage - hingeX;
    const lz = Math.cos(a) * L.rCage - hingeZ;
    doorArcPtsTop.push([lx, doorH * 0.5, lz]);
    doorArcPtsMid.push([lx, 0, lz]);
    doorArcPtsBot.push([lx, -doorH * 0.5, lz]);
  }
  const doorTopBarGeo = makeTaperedTube(doorArcPtsTop, 0.018, dSegs, 6, { profile: 'strap', aspect: 1.4, normalHint: [0, 1, 0] });
  const doorBotBarGeo = makeTaperedTube(doorArcPtsBot, 0.018, dSegs, 6, { profile: 'strap', aspect: 1.4, normalHint: [0, 1, 0] });
  const doorMidBarGeo = makeTaperedTube(doorArcPtsMid, 0.020, dSegs, 6, { profile: 'strap', aspect: 1.4, normalHint: [0, 1, 0] });
  doorOffset.add(markNamedPart(makeMesh('cage_door_top_rail', doorTopBarGeo, matTrim)));
  doorOffset.add(makeMesh('cage_door_bot_rail', doorBotBarGeo, matTrim));
  doorOffset.add(makeMesh('cage_door_mid_rail', doorMidBarGeo, matIron));
  doorTopBarGeo.dispose(); doorBotBarGeo.dispose(); doorMidBarGeo.dispose();

  for (let di = 0; di < 4; di++) {
    const a = L.doorHalfAng - ((di + 0.25) / 3.5) * (L.doorHalfAng * 2);
    const lx = Math.sin(a) * L.rCage - hingeX;
    const lz = Math.cos(a) * L.rCage - hingeZ;
    makeStrutBetween(`cage_door_bar_${di + 1}`,
      [lx, -doorH * 0.5, lz],
      [lx, doorH * 0.5, lz],
      [0.013, 0.013], matIron, { embed: 0.012, radialSeg: 6, parent: doorOffset }
    );
  }

  const knuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036, 0.052, 0.036, 0.008, 1, 2.8));
  for (const [ki, ky] of [[1, doorH * 0.34], [2, -doorH * 0.34]]) {
    const kn = makeMesh(`cage_door_hinge_knuckle_${ki}`, knuckleGeo, matTrim);
    kn.position.set(0, ky, 0);
    doorOffset.add(kn);
  }
  knuckleGeo.dispose();

  const latchX = Math.sin(-L.doorHalfAng + 0.08) * L.rCage - hingeX;
  const latchZ = Math.cos(-L.doorHalfAng + 0.08) * L.rCage - hingeZ + 0.018;
  const padlockBodyGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.044, 0.042], [0.044, 0.042], [0.040, -0.048], [0, -0.062], [-0.040, -0.048]],
    0.030, 0.007, { axis: 'z', cornerRadius: 0.008, bevelSegments: 1 }
  ));
  const padlockBody = markNamedPart(makeMesh('cage_padlock_body', padlockBodyGeo, matTrim));
  padlockBody.position.set(latchX, -0.035, latchZ);
  doorOffset.add(padlockBody);
  padlockBodyGeo.dispose();

  const padlockShackle = makeMesh('cage_padlock_shackle', new THREE.TorusGeometry(0.028, 0.008, 6, 12, Math.PI), matIron);
  padlockShackle.position.set(latchX, 0.012, latchZ);
  doorOffset.add(padlockShackle);

  const lockRune = makeMesh('cage_padlock_rune', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.016, 0))), matGlow, false);
  lockRune.position.set(latchX, -0.038, latchZ + 0.019);
  doorOffset.add(lockRune);

  if (L.hasSkeleton) {
    const skelGroup = makeGroup('skeleton_occupant');
    skelGroup.position.set(-0.02, L.cageBotY + 0.022, -0.04);
    skelGroup.rotation.y = 0.14;
    cageSwayOffset.add(skelGroup);

    const pelvisGeo = makeRoundedBox(0.18, 0.09, 0.13, 0.026, 2, 2.3, 1.12);
    const pelvis = markNamedPart(makeMesh('skeleton_pelvis', pelvisGeo, matBone));
    pelvis.position.set(0, 0.048, 0);
    skelGroup.add(pelvis);
    pelvisGeo.dispose();

    const spinePts = [
      [0, 0.08, -0.01],
      [0.008, 0.22, -0.045],
      [0.014, 0.38, -0.035],
      [0.018, 0.52, 0.005]
    ];
    const spineGeo = makeTaperedTube(spinePts, [0.034, 0.030, 0.028, 0.024], 10, 8);
    const spine = markNamedPart(makeMesh('skeleton_spine', spineGeo, matBone));
    skelGroup.add(spine);
    spineGeo.dispose();

    const sternumGeo = makeRoundedBox(0.052, 0.17, 0.028, 0.010, 1, 2.4, 1.18);
    const sternum = makeMesh('skeleton_sternum', sternumGeo, matBone);
    sternum.position.set(0.012, 0.35, 0.082);
    sternum.rotation.x = 0.12;
    skelGroup.add(sternum);
    sternumGeo.dispose();

    for (let ri = 0; ri < 4; ri++) {
      const ry = 0.25 + ri * 0.055;
      const rSpan = 0.105 + Math.sin((ri / 3) * Math.PI * 0.85) * 0.028;
      for (const sx of [-1, 1]) {
        const ribPts = [
          [0.01, ry, -0.038],
          [0.01 + sx * rSpan * 0.86, ry - 0.012, -0.015],
          [0.01 + sx * rSpan, ry - 0.018, 0.042],
          [0.012 + sx * 0.022, ry - 0.008, 0.082]
        ];
        const rGeo = makeTaperedTube(ribPts, [0.014, 0.013, 0.012, 0.011], 8, 6);
        const rMesh = makeMesh(`skeleton_rib_${ri + 1}_${sx > 0 ? 'l' : 'r'}`, rGeo, matBone);
        skelGroup.add(rMesh);
        rGeo.dispose();
      }
    }

    for (const sx of [-1, 1]) {
      makeStrutBetween(`skeleton_clavicle_${sx > 0 ? 'l' : 'r'}`,
        [0.015, 0.45, 0.02],
        [0.015 + sx * 0.155, 0.44, 0.01],
        [0.015, 0.018], matBone, { embed: 0.015, radialSeg: 8, parent: skelGroup }
      );
    }

    const skullGroup = makeGroup('skeleton_skull_group');
    skullGroup.position.set(0.02, 0.54, 0.02);
    skullGroup.rotation.set(0.18, -0.16, -0.12);
    skelGroup.add(skullGroup);

    const craniumGeo = makeSmoothBlob(0.118, {
      wSeg: 14, hSeg: 10, amp: 0.04, freq: 2.2, scaleX: 1.02, scaleY: 1.06, scaleZ: 1.08, seed: 41
    });
    const cranium = markNamedPart(makeMesh('skeleton_skull_cranium', craniumGeo, matBone));
    cranium.position.set(0, 0.095, -0.008);
    skullGroup.add(cranium);
    craniumGeo.dispose();

    const jawGeo = makeRoundedBox(0.115, 0.068, 0.092, 0.020, 2, 2.3, 1.12);
    const jaw = markNamedPart(makeMesh('skeleton_skull_jaw', jawGeo, matBone));
    jaw.position.set(0, 0.018, 0.032);
    jaw.rotation.x = 0.14;
    skullGroup.add(jaw);
    jawGeo.dispose();

    const socketGeo = new THREE.SphereGeometry(0.030, 10, 8);
    const eyeEmberGeo = new THREE.SphereGeometry(0.013, 8, 6);
    for (const sx of [-1, 1]) {
      const sock = makeMesh(`skeleton_eye_socket_${sx > 0 ? 'l' : 'r'}`, socketGeo, matBoneDark, false);
      sock.scale.set(1.05, 0.92, 0.65);
      sock.position.set(sx * 0.044, 0.088, 0.098);
      skullGroup.add(sock);

      const ember = makeMesh(`skeleton_eye_ember_${sx > 0 ? 'l' : 'r'}`, eyeEmberGeo, matGlow, false);
      ember.position.set(sx * 0.044, 0.088, 0.108);
      skullGroup.add(ember);
    }
    socketGeo.dispose(); eyeEmberGeo.dispose();

    const noseGeo = makeFaceted(new THREE.ConeGeometry(0.016, 0.028, 3));
    const noseCav = makeMesh('skeleton_nasal_cavity', noseGeo, matBoneDark, false);
    noseCav.position.set(0, 0.056, 0.112);
    skullGroup.add(noseCav);
    noseGeo.dispose();

    const toothGeo = makeRoundedBox(0.016, 0.022, 0.014, 0.004, 1, 2.5);
    for (let ti = -2; ti <= 2; ti++) {
      const tooth = makeMesh(`skeleton_tooth_${ti + 3}`, toothGeo, matBone);
      tooth.position.set(ti * 0.020, 0.028, 0.080 - Math.abs(ti) * 0.004);
      skullGroup.add(tooth);
    }
    toothGeo.dispose();

    const jointKnobGeo = new THREE.SphereGeometry(0.024, 8, 6);
    const shL = [0.165, 0.43, 0.01];
    const elL = [0.22, 0.30, 0.12];
    const haL = [0.18, 0.36, 0.25];
    makeStrutBetween('skeleton_humerus_l', shL, elL, [0.022, 0.019], matBone, { embed: 0.014, radialSeg: 8, parent: skelGroup });
    makeStrutBetween('skeleton_forearm_l', elL, haL, [0.018, 0.016], matBone, { embed: 0.014, radialSeg: 8, parent: skelGroup });
    const handL = makeMesh('skeleton_hand_l', makeRoundedBox(0.055, 0.052, 0.055, 0.016, 1, 2.4), matBone);
    handL.position.set(haL[0], haL[1], haL[2]);
    skelGroup.add(handL);

    const shR = [-0.145, 0.43, 0.01];
    const elR = [-0.20, 0.27, 0.04];
    const haR = [-0.13, 0.14, 0.14];
    makeStrutBetween('skeleton_humerus_r', shR, elR, [0.022, 0.019], matBone, { embed: 0.014, radialSeg: 8, parent: skelGroup });
    makeStrutBetween('skeleton_forearm_r', elR, haR, [0.018, 0.016], matBone, { embed: 0.014, radialSeg: 8, parent: skelGroup });
    const handR = makeMesh('skeleton_hand_r', makeRoundedBox(0.054, 0.046, 0.056, 0.016, 1, 2.4), matBone);
    handR.position.set(haR[0], haR[1], haR[2]);
    skelGroup.add(handR);

    for (const [ji, jp] of [[1, shL], [2, elL], [3, shR], [4, elR]]) {
      const jk = makeMesh(`skeleton_arm_joint_${ji}`, jointKnobGeo, matBone);
      jk.position.set(jp[0], jp[1], jp[2]);
      skelGroup.add(jk);
    }

    const legConfigs = [
      { tag: 'l', hip: [0.072, 0.045, 0.02], knee: [0.145, 0.145, 0.17], foot: [0.105, 0.022, 0.23] },
      { tag: 'r', hip: [-0.072, 0.045, 0.02], knee: [-0.145, 0.125, 0.16], foot: [-0.085, 0.022, 0.24] }
    ];
    const footGeo = makeRoundedBox(0.062, 0.036, 0.105, 0.014, 1, 2.4);
    for (const lc of legConfigs) {
      makeStrutBetween(`skeleton_femur_${lc.tag}`, lc.hip, lc.knee, [0.024, 0.021], matBone, { embed: 0.015, radialSeg: 8, parent: skelGroup });
      makeStrutBetween(`skeleton_tibia_${lc.tag}`, lc.knee, lc.foot, [0.020, 0.017], matBone, { embed: 0.015, radialSeg: 8, parent: skelGroup });
      const patella = makeMesh(`skeleton_knee_${lc.tag}`, jointKnobGeo, matBone);
      patella.position.set(lc.knee[0], lc.knee[1], lc.knee[2]);
      skelGroup.add(patella);
      const footM = makeMesh(`skeleton_foot_${lc.tag}`, footGeo, matBone);
      footM.position.set(lc.foot[0], lc.foot[1], lc.foot[2] + 0.025);
      skelGroup.add(footM);
    }
    jointKnobGeo.dispose(); footGeo.dispose();
  }

  addSocket('interior_socket', cageSwayOffset, [0, L.cageBotY + 0.04, 0.02], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0.16, L.plinthTopY, 0.24], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.postX, L.plinthTopY + 0.78, L.postZ - L.postW * 0.5 - 0.06], [0, Math.PI, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });

  addAutoCollider(gibbetGroup, {
    name: 'col_gibbet_stand',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(cageSwayOffset, {
    name: 'col_hanging_cage',
    type: 'capsule',
    parentNode: cageSwayOffset,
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