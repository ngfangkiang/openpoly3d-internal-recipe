// Asset: chest_mimic | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Hollow vaulted dungeon chest mimic with articulated hinged jaw, interlocking fangs, brow-tucked vinyl eyes, and skinned lashing tongue.

export const meta = {
  id: 'chest_mimic',
  name: 'Dungeon Chest Mimic',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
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
  affordances: ['placeable_floor', 'openable_container', 'trap_ambush', 'customizable_colorway'],
  sceneTags: ['dungeon', 'mimic', 'chest', 'monster', 'trap', 'fantasy', 'loot'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside mimic maw for bait relics, loot drops, or venom VFX',
    top_stack: 'Top center of vaulted mimic lid for stacking props or status icons',
    mouth_fx: 'Forward jaw opening anchor for chomp, breath, or drool VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cursed_oak',
      options: ['cursed_oak', 'abyssal_iron', 'gilded_avarice']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    chestWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.94,
      min: 0.74,
      max: 1.22,
      step: 0.04
    },
    hasExtendedTongue: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.45,
      min: 0.0,
      max: 1.0,
      step: 0.05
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
      label: 'Cursed Oak Ambush',
      values: { colorway: 'cursed_oak', accentColor: '', chestWidth: 0.94, hasExtendedTongue: true, openAmount: 0.45, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Dormant Iron Mimic',
      values: { colorway: 'abyssal_iron', accentColor: '', chestWidth: 0.74, hasExtendedTongue: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Avarice Maw',
      values: { colorway: 'gilded_avarice', accentColor: '', chestWidth: 1.22, hasExtendedTongue: true, openAmount: 0.85, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Abyssal Night Stalker',
      values: { colorway: 'abyssal_iron', accentColor: '#FF3B6B', chestWidth: 0.98, hasExtendedTongue: true, openAmount: 0.65, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Snapping Coffer',
      values: { colorway: 'gilded_avarice', accentColor: '#00E5FF', chestWidth: 1.10, hasExtendedTongue: false, openAmount: 0.30, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'dungeon_iron_key',
    'cursed_gold_pile',
    'spike_floor_trap',
    'wall_mounted_torch'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    makeOffsetGroup, mountPivotAtLocal, registerJoint,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeSmoothBlob,
    makeFaceted, bakeConvexEdgeHighlight, buildStylizedEye, makeSkinnedTube,
    inferSpatialPropRoleProfile, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cursed_oak', 'abyssal_iron', 'gilded_avarice'], 'cursed_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const chestWidth = clamp(options.chestWidth, 0.74, 1.22, 0.94);
  const hasExtendedTongue = options.hasExtendedTongue !== undefined ? Boolean(options.hasExtendedTongue) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.45);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, chestWidth, hasExtendedTongue, openAmount, nightMode, scale: scaleVal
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
    cursed_oak:     { wood: '#7D4F2B', trim: '#C99846', iron: '#3A414A', gum: '#8E283B', tongue: '#B8334E', fang: '#F3EAD3', gold: '#F2B83B', gem: '#FF3B6B', iris: '#FF9E2C' },
    abyssal_iron:   { wood: '#4A3B36', trim: '#8793A2', iron: '#2A303B', gum: '#69244A', tongue: '#8F2D63', fang: '#E7E4DC', gold: '#D4A24C', gem: '#00E5FF', iris: '#00E5FF' },
    gilded_avarice: { wood: '#663820', trim: '#E5B84B', iron: '#43352B', gum: '#9E2A36', tongue: '#C7384B', fang: '#FFF5DD', gold: '#FFCA3A', gem: '#3FB950', iris: '#FF3B6B' }
  };
  const pal = PALETTES[colorway] || PALETTES.cursed_oak;
  const gemHex = resolveHex(accentColor, pal.gem);
  const irisHex = resolveHex(accentColor, pal.iris);

  const S = scaleVal;
  const baseW = chestWidth * S;
  const baseH = 0.39 * S;
  const baseD = 0.58 * S;
  const footH = 0.044 * S;
  const wallT = 0.052 * S;
  const cavityDepth = baseH * 0.74;
  const lidH = 0.15 * S;
  const archH = 0.13 * S;
  const lidWallT = 0.036 * S;
  const lidHingeY = footH + baseH;
  const lidHingeZ = -baseD * 0.5;
  const rRivet = 0.012 * S;
  const rHandleRing = 0.052 * S;
  const rEyeMain = 0.033 * S;
  const rEyeAux = 0.021 * S;

  const L = strictLayout({
    S, baseW, baseH, baseD, footH, wallT, cavityDepth,
    lidH, archH, lidWallT, lidHingeY, lidHingeZ,
    rRivet, rHandleRing, rEyeMain, rEyeAux
  });

  const matWood = makeMat('mat_mimic_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.03,
    microTexture: true, microKind: 'wood', weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_mimic_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90,
    weathering: roleProfile.weatheringPreset
  });
  const matIron = makeMat('mat_mimic_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.36, metalness: 0.54, hdrMetalness: 0.85,
    weathering: roleProfile.weatheringPreset
  });
  const matGum = makeMat('mat_mimic_gum', 'organic_skin', {
    color: pal.gum, roughness: 0.42, metalness: 0.04,
    clearcoat: 0.35, clearcoatRoughness: 0.22,
    microTexture: true, microKind: 'hide_wrinkle'
  });
  const matTongue = makeMat('mat_mimic_tongue', 'organic_skin', {
    color: pal.tongue, roughness: 0.38, metalness: 0.04,
    clearcoat: 0.45, clearcoatRoughness: 0.18,
    microTexture: true, microKind: 'hide_wrinkle'
  });
  const matFang = makeMat('mat_mimic_fang', 'organic_skin', {
    color: pal.fang, roughness: 0.46, metalness: 0.02,
    microTexture: true, microKind: 'horn_bone'
  });
  const matGold = makeMat('mat_mimic_gold', 'metal_hardware', {
    color: pal.gold, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matGem = makeMat('mat_mimic_gem', 'emissive_core', {
    color: gemHex, roughness: 0.12, metalness: 0.15,
    emissive: gemHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.22,
    nightEmissive: gemHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cursed_oak;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_mimic_wood) matByName.mat_mimic_wood.color.set(p.wood);
    if (matByName.mat_mimic_trim) matByName.mat_mimic_trim.color.set(p.trim);
    if (matByName.mat_mimic_iron) matByName.mat_mimic_iron.color.set(p.iron);
    if (matByName.mat_mimic_gum) matByName.mat_mimic_gum.color.set(p.gum);
    if (matByName.mat_mimic_tongue) matByName.mat_mimic_tongue.color.set(p.tongue);
    if (matByName.mat_mimic_fang) matByName.mat_mimic_fang.color.set(p.fang);
    if (matByName.mat_mimic_gold) matByName.mat_mimic_gold.color.set(p.gold);
    if (matByName.mat_mimic_gem) {
      matByName.mat_mimic_gem.color.set(gHex);
      setDayEmissive(matByName.mat_mimic_gem, gHex, 0.22);
      setNightEmissive(matByName.mat_mimic_gem, gHex, 1.45);
    }
  });

  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.wallT, L.cavityDepth, 0.016 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('mimic_base', baseGeo, matWood));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, L.footH + 0.010 * S, 0.115 * S, 0.014 * S, 1, 2.5));
  const clawGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.014 * S, 0.004 * S], [0.010 * S, 0.022 * S], [0.003 * S, 0.042 * S], [0, 0.046 * S]
  ], 8));
  const cornerPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.baseH + 0.014 * S, 0.056 * S, 0.011 * S, 1, 2.6));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  const handlePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.095 * S, 0.095 * S, 0.008 * S, 1, 2.5));
  const handleRingGeo = new THREE.TorusGeometry(L.rHandleRing, 0.012 * S, 8, 16);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const fx = sx * (L.baseW * 0.5 - 0.060 * S);
      const fz = sz * (L.baseD * 0.5 - 0.060 * S);
      const foot = makeMesh(`mimic_foot_${tag}`, footGeo, matIron);
      foot.position.set(fx, L.footH * 0.5 + 0.004 * S, fz);
      animGroup.add(foot);

      const claw = makeMesh(`mimic_foot_claw_${tag}`, clawGeo, matFang);
      claw.position.set(fx + sx * 0.038 * S, L.footH * 0.36, fz + sz * 0.038 * S);
      claw.rotation.set(sz * 1.15, 0, -sx * 0.45);
      animGroup.add(claw);

      const post = makeMesh(`mimic_corner_${tag}`, cornerPostGeo, matTrim);
      post.position.set(sx * (L.baseW * 0.5 - 0.016 * S), L.footH + L.baseH * 0.5, sz * (L.baseD * 0.5 - 0.016 * S));
      animGroup.add(post);

      const rivet = makeMesh(`mimic_rivet_${tag}`, rivetGeo, matTrim);
      rivet.position.set(sx * (L.baseW * 0.5 - 0.014 * S), L.footH + L.baseH * 0.80, sz * (L.baseD * 0.5 + 0.012 * S));
      animGroup.add(rivet);
    }

    const plate = makeMesh(`mimic_handle_plate_${sx > 0 ? 'l' : 'r'}`, handlePlateGeo, matTrim);
    plate.position.set(sx * (L.baseW * 0.5 + 0.004 * S), L.footH + L.baseH * 0.54, 0);
    animGroup.add(plate);

    const ring = makeMesh(`mimic_handle_${sx > 0 ? 'l' : 'r'}`, handleRingGeo, matIron);
    ring.rotation.y = Math.PI * 0.5;
    ring.position.set(sx * (L.baseW * 0.5 + 0.020 * S), L.footH + L.baseH * 0.48, 0);
    animGroup.add(ring);
  }
  footGeo.dispose(); clawGeo.dispose(); cornerPostGeo.dispose();
  handlePlateGeo.dispose(); handleRingGeo.dispose();

  const hingeKnuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, 0.068 * S, 0.042 * S, 0.010 * S, 1, 2.5));
  for (const [hIdx, hx] of [[1, -L.baseW * 0.30], [2, L.baseW * 0.30]]) {
    const hinge = makeMesh(`mimic_rear_hinge_${hIdx}`, hingeKnuckleGeo, matIron);
    hinge.position.set(hx, L.lidHingeY - 0.012 * S, L.lidHingeZ - 0.010 * S);
    animGroup.add(hinge);
  }
  hingeKnuckleGeo.dispose();

  const lockPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.075 * S, 0.058 * S], [0.075 * S, 0.058 * S], [0.060 * S, -0.068 * S], [0, -0.105 * S], [-0.060 * S, -0.068 * S]],
    0.024 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.009 * S, bevelSegments: 1 }
  ));
  const lockPlate = markNamedPart(makeMesh('mimic_lock_plate', lockPlateGeo, matTrim));
  lockPlate.position.set(0, L.lidHingeY - 0.050 * S, L.baseD * 0.5 + 0.010 * S);
  animGroup.add(lockPlate);
  lockPlateGeo.dispose();

  const lockGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.026 * S, 0)));
  const lockGem = markNamedPart(makeMesh('mimic_lock_gem', lockGemGeo, matGem, false));
  lockGem.position.set(0, L.lidHingeY - 0.046 * S, L.baseD * 0.5 + 0.026 * S);
  animGroup.add(lockGem);
  lockGemGeo.dispose();

  const matCrestDecal = makeCanvasDecal('mat_mimic_crest_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#312014';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#F2B83B';
    ctx2d.font = 'bold 28px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('BEWARE', w * 0.5, h * 0.5, w - 48);
  }, { width: 256, height: 96, roughness: 0.36, metalness: 0.20 });
  mountSurfaceDecal('mimic_front_crest', baseMesh, matCrestDecal, [0.24 * S, 0.088 * S], {
    face: '+z',
    offsetUV: [0, -0.105 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const innerW = L.baseW - L.wallT * 2.15;
  const innerD = L.baseD - L.wallT * 2.15;
  const throatY = L.footH + L.baseH - L.cavityDepth + 0.036 * S;

  const throatGeo = makeSmoothBlob(innerW * 0.34, {
    wSeg: 12, hSeg: 8, amp: 0.06, freq: 2.8, scaleX: 1.32, scaleY: 0.32, scaleZ: 0.82, seed: 11
  });
  const throatFloor = makeMesh('mimic_throat_floor', throatGeo, matGum);
  throatFloor.position.set(0, throatY + 0.030 * S, -0.02 * S);
  animGroup.add(throatFloor);
  throatGeo.dispose();

  const baitMoundGeo = makeSmoothBlob(innerW * 0.22, {
    wSeg: 10, hSeg: 8, amp: 0.10, freq: 3.4, scaleX: 1.25, scaleY: 0.36, scaleZ: 0.72, seed: 23
  });
  const baitMound = markNamedPart(makeMesh('mimic_bait_gold', baitMoundGeo, matGold));
  baitMound.position.set(-innerW * 0.14, throatY + 0.068 * S, -0.03 * S);
  animGroup.add(baitMound);
  baitMoundGeo.dispose();

  const baitGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.032 * S, 0)));
  for (const [gi, gx, gy, gz] of [[1, -0.18, 0.04, 0.04], [2, 0.15, 0.03, -0.05]]) {
    const bg = makeMesh(`mimic_bait_gem_${gi}`, baitGemGeo, matGem, false);
    bg.position.set(gx * S, throatY + 0.085 * S + gy * S, gz * S);
    bg.rotation.set(0.4 * gi, 0.9 * gi, 0.25 * gi);
    animGroup.add(bg);
  }
  baitGemGeo.dispose();

  const gumY = L.lidHingeY - 0.022 * S;
  const gxLim = innerW * 0.45;
  const gzFront = innerD * 0.44;
  const gzRear = -innerD * 0.36;
  const lowerGumPts = [
    [-gxLim, gumY, gzRear],
    [-gxLim, gumY, gzFront],
    [0, gumY, gzFront + 0.008 * S],
    [gxLim, gumY, gzFront],
    [gxLim, gumY, gzRear]
  ];
  const lowerGumGeo = makeTaperedTube(lowerGumPts, 0.026 * S, 18, 8, { profile: 'round', capEnds: true });
  const lowerGum = makeMesh('mimic_lower_gum', lowerGumGeo, matGum);
  animGroup.add(lowerGum);
  lowerGumGeo.dispose();

  const makeFangGeo = (rBase, hLen) => makeLatheProfile([
    [0, 0], [rBase, 0.004 * S], [rBase * 0.78, hLen * 0.42], [rBase * 0.34, hLen * 0.80], [0, hLen]
  ], 8);
  const fangCanineGeo = makeFangGeo(0.022 * S, 0.082 * S);
  const fangIncisorGeo = makeFangGeo(0.017 * S, 0.064 * S);

  const lowerFangSpecs = [
    { x: -gxLim * 0.96, z: gzFront * 0.35, canine: false, tiltX: 0.06, tiltZ: -0.14 },
    { x: -gxLim * 0.92, z: gzFront * 0.88, canine: true,  tiltX: 0.14, tiltZ: -0.12 },
    { x: -gxLim * 0.56, z: gzFront,        canine: false, tiltX: 0.12, tiltZ: -0.05 },
    { x: -gxLim * 0.20, z: gzFront + 0.006 * S, canine: false, tiltX: 0.10, tiltZ: -0.02 },
    { x:  gxLim * 0.20, z: gzFront + 0.006 * S, canine: false, tiltX: 0.10, tiltZ:  0.02 },
    { x:  gxLim * 0.56, z: gzFront,        canine: false, tiltX: 0.12, tiltZ:  0.05 },
    { x:  gxLim * 0.92, z: gzFront * 0.88, canine: true,  tiltX: 0.14, tiltZ:  0.12 },
    { x:  gxLim * 0.96, z: gzFront * 0.35, canine: false, tiltX: 0.06, tiltZ:  0.14 }
  ];
  for (let i = 0; i < lowerFangSpecs.length; i++) {
    const f = lowerFangSpecs[i];
    const fang = makeMesh(`mimic_lower_fang_${i + 1}`, f.canine ? fangCanineGeo : fangIncisorGeo, matFang);
    fang.position.set(f.x, gumY + 0.006 * S, f.z);
    fang.rotation.set(f.tiltX + (rand() - 0.5) * 0.08, 0, f.tiltZ + (rand() - 0.5) * 0.08);
    animGroup.add(fang);
  }

  if (hasExtendedTongue) {
    const tonguePivot = markNamedPart(mountPivotAtLocal('tongue_pivot', animGroup, [0, throatY + 0.075 * S, -0.04 * S], {
      role: 'tongue_whip',
      kind: 'rigid_pivot',
      order: 'YXZ',
      axes: ['x', 'y'],
      limitsDeg: { x: [-25, 35], y: [-45, 45] }
    }));

    const isOut = openAmount >= 0.20;
    const tonguePts = isOut
      ? [
          [0, 0, 0],
          [0.015 * S, 0.095 * S, 0.12 * S],
          [0.055 * S, 0.115 * S, 0.28 * S],
          [0.085 * S, 0.030 * S, 0.42 * S],
          [0.045 * S, -0.065 * S, 0.50 * S]
        ]
      : [
          [0, 0, 0],
          [0.035 * S, 0.045 * S, 0.08 * S],
          [-0.025 * S, 0.065 * S, 0.14 * S],
          [-0.065 * S, 0.040 * S, 0.08 * S]
        ];
    const tongueRadii = isOut
      ? [0.056 * S, 0.048 * S, 0.040 * S, 0.028 * S, 0.014 * S]
      : [0.052 * S, 0.042 * S, 0.030 * S, 0.016 * S];

    const tongueRig = makeSkinnedTube('mimic_tongue', tonguePts, tongueRadii, matTongue, {
      boneCount: 4,
      bonePrefix: 'tongue',
      parent: tonguePivot,
      pinRoot: true,
      tubularSeg: 24,
      radialSeg: 10,
      profile: 'ribbon',
      aspect: 0.58,
      normalHint: [0, 1, 0]
    });
    for (let bi = 1; bi < tongueRig.bones.length; bi++) {
      registerJoint(tongueRig.bones[bi], {
        role: 'tongue_chain',
        kind: 'skinned_bone',
        order: 'XYZ',
        axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-30, 30], y: [-35, 35], z: [-20, 20] }
      });
    }
  }

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.48, 0, 0] });

  const lidGeo = makeVaultedChestBox(L.baseW, L.baseW * 1.03, L.lidH, L.baseD, L.baseD * 1.03, L.archH, {
    hollow: true, wallThickness: L.lidWallT
  });
  const lidMesh = markNamedPart(makeMesh('mimic_lid', lidGeo, matWood));
  lidMesh.position.set(0, L.lidH * 0.5, L.baseD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const bandGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(
    0.072 * S, 0.076 * S, L.lidH + 0.016 * S, L.baseD + 0.026 * S, L.baseD + 0.030 * S, L.archH + 0.015 * S,
    { hollow: true, wallThickness: 0.026 * S }
  ));
  for (const [bIdx, bx] of [[1, -L.baseW * 0.30], [2, L.baseW * 0.30]]) {
    const band = makeMesh(`mimic_lid_band_${bIdx}`, bandGeo, matTrim);
    band.position.set(bx, L.lidH * 0.5, L.baseD * 0.5);
    lidOffset.add(band);

    for (const [rIdx, rz] of [[1, L.baseD * 0.24], [2, L.baseD * 0.76]]) {
      const topRivet = makeMesh(`mimic_lid_rivet_${bIdx}_${rIdx}`, rivetGeo, matIron);
      topRivet.position.set(bx, L.lidH + L.archH * 0.88, rz);
      lidOffset.add(topRivet);
    }
  }
  bandGeo.dispose();
  rivetGeo.dispose();

  const spineGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW * 0.86, 0.026 * S, 0.056 * S, 0.008 * S, 1, 2.5));
  const lidSpine = makeMesh('mimic_lid_spine', spineGeo, matIron);
  lidSpine.position.set(0, L.lidH + L.archH + 0.008 * S, L.baseD * 0.5);
  lidOffset.add(lidSpine);
  spineGeo.dispose();

  const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, 0.098 * S, 0.026 * S, 0.008 * S, 1, 2.6));
  const hasp = makeMesh('mimic_lid_hasp', haspGeo, matTrim);
  hasp.position.set(0, -0.014 * S, L.baseD + 0.018 * S);
  lidOffset.add(hasp);
  haspGeo.dispose();

  const lidFrontInnerZ = L.baseD - L.lidWallT - 0.032 * S;
  const upperGumPts = [
    [-gxLim * 0.94, 0.018 * S, L.baseD * 0.35],
    [-gxLim * 0.92, 0.018 * S, lidFrontInnerZ],
    [0, 0.018 * S, lidFrontInnerZ + 0.006 * S],
    [gxLim * 0.92, 0.018 * S, lidFrontInnerZ],
    [gxLim * 0.94, 0.018 * S, L.baseD * 0.35]
  ];
  const upperGumGeo = makeTaperedTube(upperGumPts, 0.022 * S, 16, 8, { profile: 'round', capEnds: true });
  const upperGum = makeMesh('mimic_upper_gum', upperGumGeo, matGum);
  lidOffset.add(upperGum);
  upperGumGeo.dispose();

  const upperFangSpecs = [
    { x: -gxLim * 0.88, z: lidFrontInnerZ * 0.72, canine: false },
    { x: -gxLim * 0.74, z: lidFrontInnerZ,        canine: true  },
    { x: -gxLim * 0.38, z: lidFrontInnerZ + 0.004 * S, canine: false },
    { x:  0,            z: lidFrontInnerZ + 0.006 * S, canine: true  },
    { x:  gxLim * 0.38, z: lidFrontInnerZ + 0.004 * S, canine: false },
    { x:  gxLim * 0.74, z: lidFrontInnerZ,        canine: true  },
    { x:  gxLim * 0.88, z: lidFrontInnerZ * 0.72, canine: false }
  ];
  for (let i = 0; i < upperFangSpecs.length; i++) {
    const uf = upperFangSpecs[i];
    const fang = makeMesh(`mimic_upper_fang_${i + 1}`, uf.canine ? fangCanineGeo : fangIncisorGeo, matFang);
    fang.position.set(uf.x, 0.016 * S, uf.z);
    fang.rotation.set(Math.PI - 0.12 + (rand() - 0.5) * 0.08, 0, (rand() - 0.5) * 0.08);
    lidOffset.add(fang);
  }
  fangCanineGeo.dispose(); fangIncisorGeo.dispose();

  const browGeo = makeSmoothBlob(L.baseW * 0.18, {
    wSeg: 10, hSeg: 8, amp: 0.08, freq: 3.0, scaleX: 1.85, scaleY: 0.34, scaleZ: 0.42, seed: 31
  });
  const browMesh = makeMesh('mimic_eye_brow', browGeo, matGum);
  browMesh.position.set(0, 0.105 * S, lidFrontInnerZ - 0.052 * S);
  lidOffset.add(browMesh);
  browGeo.dispose();

  const eyeL = buildStylizedEye('mimic_eye_l', {
    radius: L.rEyeMain, irisColor: irisHex, scleraColor: '#FFF6E0',
    pupilShape: 'slit', highlightStyle: 'anime_dual', showLash: false, showEyelid: true, eyelidColor: pal.gum
  });
  eyeL.group.position.set(0.115 * S, 0.072 * S, lidFrontInnerZ - 0.048 * S);
  eyeL.group.rotation.set(0.18, 0.12, 0);
  lidOffset.add(eyeL.group);

  const eyeR = buildStylizedEye('mimic_eye_r', {
    radius: L.rEyeMain * 0.94, irisColor: irisHex, scleraColor: '#FFF6E0',
    pupilShape: 'slit', highlightStyle: 'anime_dual', showLash: false, showEyelid: true, eyelidColor: pal.gum
  });
  eyeR.group.position.set(-0.110 * S, 0.068 * S, lidFrontInnerZ - 0.048 * S);
  eyeR.group.rotation.set(0.18, -0.14, 0);
  lidOffset.add(eyeR.group);

  const eyeAux = buildStylizedEye('mimic_eye_aux', {
    radius: L.rEyeAux, irisColor: gemHex, scleraColor: '#FFF6E0',
    pupilShape: 'slit', highlightStyle: 'single', showLash: false, showEyelid: true, eyelidColor: pal.gum
  });
  eyeAux.group.position.set(0.036 * S, 0.108 * S, lidFrontInnerZ - 0.056 * S);
  eyeAux.group.rotation.set(0.22, 0.06, 0);
  lidOffset.add(eyeAux.group);

  addSocket('interior_socket', animGroup, [0, L.footH + L.baseH * 0.58, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.archH + 0.015 * S, L.baseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('mouth_fx', animGroup, [0, L.lidHingeY + 0.02 * S, L.baseD * 0.52], [0, 0, 0], {
    accepts: ['vfx_breath', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_mimic_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(lidOffset, {
    name: 'col_mimic_lid',
    type: 'box',
    parentNode: lidOffset,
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