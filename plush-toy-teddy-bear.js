// Asset: plush_toy_teddy_bear | Pack: holiday | OpenPoly3D V1.0 Recipe
// Seated vinyl-chibi plush teddy bear with articulated head/arms, heirloom patchwork, and night-light heart charm.
export const meta = {
  id: 'plush_toy_teddy_bear',
  name: 'Plush Toy Teddy Bear',
  pack: 'holiday',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.36,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'placeable_surface', 'customizable_colorway', 'night_light_accent'],
  sceneTags: ['holiday', 'toy', 'teddy_bear', 'plush', 'gift', 'cozy', 'nursery'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    head_top: 'Crown of teddy bear head for mounting mini party hats, bows, or crowns',
    hand_r: 'Right paw grip point for holding small gifts, balloons, or plush props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_honey',
      options: ['classic_honey', 'cocoa_mocha', 'strawberry_cream']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bearPlumpness: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.85,
      max: 1.20,
      step: 0.05
    },
    accessoryStyle: {
      type: 'select',
      group: 'structure',
      default: 'bow_tie',
      options: ['bow_tie', 'knit_scarf', 'none']
    },
    hasHeartPlush: {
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
      label: 'Classic Honey Bear',
      values: { colorway: 'classic_honey', accentColor: '', bearPlumpness: 1.0, accessoryStyle: 'bow_tie', hasHeartPlush: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Mini Cocoa Cub',
      values: { colorway: 'cocoa_mocha', accentColor: '', bearPlumpness: 0.85, accessoryStyle: 'none', hasHeartPlush: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Jumbo Berry Plush',
      values: { colorway: 'strawberry_cream', accentColor: '', bearPlumpness: 1.20, accessoryStyle: 'knit_scarf', hasHeartPlush: true, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Bedside Glow Bear',
      values: { colorway: 'classic_honey', accentColor: '#FF9E2C', bearPlumpness: 1.05, accessoryStyle: 'bow_tie', hasHeartPlush: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Winter Scarf Bear',
      values: { colorway: 'cocoa_mocha', accentColor: '#2F6FD6', bearPlumpness: 0.95, accessoryStyle: 'knit_scarf', hasHeartPlush: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'holiday_gift_box_ribbon',
    'wooden_rocking_horse_toy',
    'stacked_alphabet_blocks',
    'cozy_bedside_star_lamp'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeBeveledExtrude, makeSmoothBlob, bakeConvexEdgeHighlight,
    buildStylizedEye, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_honey', 'cocoa_mocha', 'strawberry_cream'], 'classic_honey');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bearPlumpness = clamp(options.bearPlumpness, 0.85, 1.20, 1.0);
  const accessoryStyle = pick(options.accessoryStyle, ['bow_tie', 'knit_scarf', 'none'], 'bow_tie');
  const hasHeartPlush = options.hasHeartPlush !== undefined ? Boolean(options.hasHeartPlush) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.70, 1.40, 1.0);

  setAppliedOptions({
    colorway, accentColor, bearPlumpness, accessoryStyle, hasHeartPlush, nightMode, scale: scaleVal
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
    classic_honey: {
      fur: '#B67B48', cream: '#F3E3C9', ribbon: '#C93B4B', patch: '#D9A76A',
      nose: '#3A261B', blush: '#F48B7B', brass: '#D4A24C', heart: '#E6465B'
    },
    cocoa_mocha: {
      fur: '#6F4A33', cream: '#E9D6BC', ribbon: '#2F6FD6', patch: '#9A6F4E',
      nose: '#231711', blush: '#E88378', brass: '#D4A24C', heart: '#FF6B7A'
    },
    strawberry_cream: {
      fur: '#E4A1AD', cream: '#FFF3E8', ribbon: '#D9436B', patch: '#F2C6CE',
      nose: '#4B282D', blush: '#FF7D8E', brass: '#E2B45A', heart: '#FF3B6B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_honey;
  const accentHex = resolveHex(accentColor, pal.ribbon);
  const heartHex = resolveHex(accentColor, pal.heart);

  const S = scaleVal;
  const P = bearPlumpness;
  const torsoH = 0.245 * S;
  const rTorsoX = 0.128 * S * P;
  const rTorsoZ = 0.118 * S * P;
  const neckY = torsoH - 0.012 * S;
  const rHead = 0.118 * S * (0.94 + 0.06 * P);
  const headCenterY = rHead * 0.88;
  const rEar = 0.044 * S;
  const rEye = 0.0155 * S;
  const rLeg = 0.052 * S * (0.92 + 0.08 * P);
  const rArm = 0.044 * S * (0.92 + 0.08 * P);
  const rTail = 0.036 * S;
  const shoulderX = rTorsoX * 0.78;
  const shoulderY = torsoH * 0.78;
  const hipX = rTorsoX * 0.56;
  const hipY = rLeg * 1.02;

  const L = strictLayout({
    S, P, torsoH, rTorsoX, rTorsoZ, neckY, rHead, headCenterY,
    rEar, rEye, rLeg, rArm, rTail, shoulderX, shoulderY, hipX, hipY,
    smoothness: roleProfile.smoothness || 2.3
  });

  const matFur = makeMat('mat_bear_fur', 'primary_surface', {
    color: pal.fur, roughness: 0.90, metalness: 0.0,
    microTexture: true, microKind: 'cloth_fold', normalScale: 0.45,
    aoMode: 'warm', aoBottom: 0.64, aoTop: 1.05
  });
  const matCream = makeMat('mat_bear_cream', 'organic_skin', {
    color: pal.cream, roughness: 0.86, metalness: 0.0,
    microTexture: true, microKind: 'cloth', normalScale: 0.30,
    aoMode: 'warm', aoBottom: 0.72, aoTop: 1.04
  });
  const matRibbon = makeMat('mat_bear_ribbon', 'cloth_accent', {
    color: accentHex, roughness: 0.60, metalness: 0.04,
    microTexture: true, microKind: 'cloth_fold', normalScale: 0.32
  });
  const matPatch = makeMat('mat_bear_patch', 'secondary_trim', {
    color: pal.patch, roughness: 0.82, metalness: 0.02,
    microTexture: true, microKind: 'cloth', normalScale: 0.35
  });
  const matNose = makeMat('mat_bear_nose', 'secondary_trim', {
    color: pal.nose, roughness: 0.14, metalness: 0.08,
    surfaceFinish: 'glossy', clearcoat: 0.45, clearcoatRoughness: 0.16
  });
  const matBlush = makeMat('mat_bear_blush', 'organic_skin', {
    color: pal.blush, roughness: 0.76, metalness: 0.0
  });
  const matBrass = makeMat('mat_bear_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
  });
  const matHeart = makeMat('mat_bear_heart', 'emissive_core', {
    color: heartHex, roughness: 0.42, metalness: 0.04,
    emissive: heartHex, emissiveIntensity: nightMode ? 1.15 : 0.06,
    dayEmissive: heartHex, dayEmissiveIntensity: 0.06,
    nightEmissive: heartHex, nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_honey;
    const ribHex = rHex(applied.accentColor, p.ribbon);
    const hrtHex = rHex(applied.accentColor, p.heart);
    if (matByName.mat_bear_fur) matByName.mat_bear_fur.color.set(p.fur);
    if (matByName.mat_bear_cream) matByName.mat_bear_cream.color.set(p.cream);
    if (matByName.mat_bear_ribbon) matByName.mat_bear_ribbon.color.set(ribHex);
    if (matByName.mat_bear_patch) matByName.mat_bear_patch.color.set(p.patch);
    if (matByName.mat_bear_nose) matByName.mat_bear_nose.color.set(p.nose);
    if (matByName.mat_bear_blush) matByName.mat_bear_blush.color.set(p.blush);
    if (matByName.mat_bear_brass) matByName.mat_bear_brass.color.set(p.brass);
    if (matByName.mat_bear_heart) {
      matByName.mat_bear_heart.color.set(hrtHex);
      setDayEmissive(matByName.mat_bear_heart, hrtHex, 0.06);
      setNightEmissive(matByName.mat_bear_heart, hrtHex, 1.15);
    }
  });

  // ---- Primary Seated Torso ----
  const torsoProfile = [
    [0, 0],
    [0.62, 0.0],
    [0.88, 0.08 * L.torsoH],
    [1.00, 0.28 * L.torsoH],
    [0.98, 0.50 * L.torsoH],
    [0.86, 0.72 * L.torsoH],
    [0.68, 0.90 * L.torsoH],
    [0.44, 0.98 * L.torsoH],
    [0, L.torsoH]
  ];
  const torsoGeo = makeLatheProfile(torsoProfile, 22, [L.rTorsoX, 1.0, L.rTorsoZ]);
  const torsoMesh = markNamedPart(makeMesh('teddy_torso', torsoGeo, matFur));
  animGroup.add(torsoMesh);
  torsoGeo.dispose();

  // Cream plush belly patch
  const bellyGeo = makeSmoothBlob(L.rTorsoX * 0.66, {
    wSeg: 14, hSeg: 10, amp: 0.02, freq: 2.0, scaleX: 0.96, scaleY: 1.12, scaleZ: 0.42, seed: 3
  });
  const bellyMesh = markNamedPart(makeMesh('teddy_belly_patch', bellyGeo, matCream));
  bellyMesh.position.set(0, L.torsoH * 0.44, L.rTorsoZ * 0.72);
  animGroup.add(bellyMesh);
  bellyGeo.dispose();

  // Short plush neck bridge
  const neckGeo = makeLatheProfile(
    [[0, 0], [0.056 * S, 0], [0.052 * S, 0.042 * S], [0, 0.042 * S]],
    14
  );
  const neckMesh = makeMesh('teddy_neck_bridge', neckGeo, matFur);
  neckMesh.position.set(0, L.neckY - 0.018 * S, 0.004 * S);
  animGroup.add(neckMesh);
  neckGeo.dispose();

  // Back-3/4 storytelling: center seam, fluffy round tail, and sewn fabric care tag
  const backSeamGeo = makeTaperedTube(
    [
      [0, L.torsoH * 0.16, -L.rTorsoZ * 0.88],
      [0, L.torsoH * 0.48, -L.rTorsoZ * 0.96],
      [0, L.torsoH * 0.82, -L.rTorsoZ * 0.74]
    ],
    [0.0045 * S, 0.005 * S, 0.0045 * S],
    10, 6, { profile: 'round' }
  );
  animGroup.add(makeMesh('teddy_back_seam', backSeamGeo, matPatch));
  backSeamGeo.dispose();

  const tailGeo = makeSmoothBlob(L.rTail, {
    wSeg: 12, hSeg: 10, amp: 0.06, freq: 3.2, scaleX: 1.05, scaleY: 0.96, scaleZ: 0.95, seed: 11
  });
  const tailMesh = markNamedPart(makeMesh('teddy_tail', tailGeo, matFur));
  tailMesh.position.set(0, L.torsoH * 0.20, -L.rTorsoZ * 0.92);
  animGroup.add(tailMesh);
  tailGeo.dispose();

  const tagGeo = makeRoundedBox(0.036 * S, 0.024 * S, 0.005 * S, 0.002 * S, 1, 2.2);
  const careTag = markNamedPart(makeMesh('teddy_care_tag', tagGeo, matCream));
  careTag.position.set(-L.rTorsoX * 0.76, L.torsoH * 0.22, -L.rTorsoZ * 0.56);
  careTag.rotation.set(0.12, -0.58, -0.22);
  animGroup.add(careTag);
  tagGeo.dispose();

  const matTagDecal = makeCanvasDecal('mat_bear_tag_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFF8EE';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#3A261B';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('PLUSH', w * 0.5, h * 0.52, w - 28);
  }, { width: 128, height: 80, roughness: 0.75, metalness: 0.0 });
  mountSurfaceDecal('teddy_care_tag_decal', careTag, matTagDecal, [0.028 * S, 0.018 * S], {
    face: '-z',
    surfaceOffset: 0.003 * S,
    parent: animGroup
  });

  // ---- Seated Outstretched Plush Legs & Sculpted Paw Pads ----
  const pawPadGeo = makeSmoothBlob(L.rLeg * 0.62, {
    wSeg: 10, hSeg: 8, amp: 0.02, freq: 2.0, scaleX: 0.92, scaleY: 1.08, scaleZ: 0.34, seed: 5
  });
  const toeBeanGeo = makeSmoothBlob(L.rLeg * 0.19, {
    wSeg: 8, hSeg: 6, amp: 0.02, freq: 2.0, scaleX: 1.0, scaleY: 1.15, scaleZ: 0.45, seed: 9
  });
  const footGeo = makeSmoothBlob(L.rLeg * 1.14, {
    wSeg: 14, hSeg: 10, amp: 0.03, freq: 2.2, scaleX: 0.94, scaleY: 1.16, scaleZ: 0.86, seed: 7
  });

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const legPts = [
      [sgn * L.hipX * 0.72, L.hipY * 1.05, 0.01 * S],
      [sgn * (L.hipX + 0.036 * S), L.hipY * 0.96, 0.088 * S],
      [sgn * (L.hipX + 0.068 * S), L.rLeg * 1.02, 0.168 * S]
    ];
    const legGeo = makeTaperedTube(legPts, [L.rLeg * 1.08, L.rLeg * 0.96, L.rLeg * 0.92], 12, 12, { profile: 'round' });
    const legMesh = markNamedPart(makeMesh(`teddy_leg_${tag}`, legGeo, matFur));
    animGroup.add(legMesh);
    legGeo.dispose();

    const footX = sgn * (L.hipX + 0.078 * S);
    const footY = L.rLeg * 1.24;
    const footZ = 0.188 * S;
    const footMesh = markNamedPart(makeMesh(`teddy_foot_${tag}`, footGeo, matFur));
    footMesh.position.set(footX, footY, footZ);
    footMesh.rotation.set(-0.18, sgn * 0.24, -sgn * 0.08);
    animGroup.add(footMesh);

    const padMesh = makeMesh(`teddy_foot_pad_${tag}`, pawPadGeo, matCream);
    padMesh.position.set(0, -L.rLeg * 0.24, L.rLeg * 0.78);
    footMesh.add(padMesh);

    for (const [ti, tx, ty] of [[1, -0.34, 0.44], [2, 0.0, 0.56], [3, 0.34, 0.44]]) {
      const toe = makeMesh(`teddy_toe_${tag}_${ti}`, toeBeanGeo, matCream);
      toe.position.set(tx * L.rLeg, ty * L.rLeg, L.rLeg * 0.80);
      footMesh.add(toe);
    }
  }
  footGeo.dispose();
  pawPadGeo.dispose();
  toeBeanGeo.dispose();

  // ---- Articulated Plush Arms ----
  const handPadGeo = makeSmoothBlob(L.rArm * 0.50, {
    wSeg: 10, hSeg: 8, amp: 0.02, freq: 2.0, scaleX: 0.42, scaleY: 0.92, scaleZ: 0.86, seed: 13
  });
  let armROffset = null;

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const armPivot = markNamedPart(mountPivotAtLocal(`arm_${tag}_pivot`, animGroup, [sgn * L.shoulderX, L.shoulderY, 0.012 * S], {
      role: 'arm_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x', 'z'],
      limitsDeg: { x: [-85, 35], z: sgn > 0 ? [-20, 48] : [-48, 20] }
    }));
    const armPitch = hasHeartPlush ? -0.52 : -0.22;
    const armRoll = hasHeartPlush ? sgn * 0.14 : sgn * 0.34;
    const armOffset = makeOffsetGroup(armPivot, `arm_${tag}_offset`, { rot: [armPitch, 0, armRoll] });
    if (sgn < 0) armROffset = armOffset;

    const armPts = [
      [-sgn * 0.016 * S, 0.008 * S, 0],
      [sgn * 0.032 * S, -0.056 * S, 0.034 * S],
      [sgn * (hasHeartPlush ? 0.012 : 0.048) * S, -0.118 * S, hasHeartPlush ? 0.088 * S : 0.052 * S]
    ];
    const armGeo = makeTaperedTube(armPts, [L.rArm * 0.98, L.rArm * 0.88, L.rArm * 0.96], 12, 12, { profile: 'round' });
    const armMesh = markNamedPart(makeMesh(`teddy_arm_${tag}`, armGeo, matFur));
    armOffset.add(armMesh);
    armGeo.dispose();

    const palm = makeMesh(`teddy_hand_pad_${tag}`, handPadGeo, matCream);
    palm.position.set(
      armPts[2][0] - sgn * L.rArm * 0.62,
      armPts[2][1] - 0.004 * S,
      armPts[2][2] + 0.014 * S
    );
    armOffset.add(palm);
  }
  handPadGeo.dispose();

  // ---- Articulated Oversized Plush Head ----
  const headPivot = markNamedPart(mountPivotAtLocal('head_pivot', animGroup, [0, L.neckY, 0.005 * S], {
    role: 'head_look',
    kind: 'rigid_pivot',
    order: 'YXZ',
    axes: ['x', 'y', 'z'],
    limitsDeg: { x: [-25, 25], y: [-45, 45], z: [-22, 22] }
  }));
  const headOffset = makeOffsetGroup(headPivot, 'head_tilt_offset', { rot: [0.04, 0.0, 0.075] });

  const headGeo = makeSmoothBlob(L.rHead, {
    wSeg: 18, hSeg: 14, amp: 0.018, freq: 2.0, scaleX: 1.08, scaleY: 0.94, scaleZ: 0.98, seed: 19
  });
  const headMesh = markNamedPart(makeMesh('teddy_head', headGeo, matFur));
  headMesh.position.set(0, L.headCenterY, 0);
  headOffset.add(headMesh);
  headGeo.dispose();

  // Round Plush Ears + Inner Cream Cups + Heirloom Brass Ear Button (Asymmetry)
  const earOuterGeo = makeSmoothBlob(L.rEar, {
    wSeg: 12, hSeg: 10, amp: 0.025, freq: 2.4, scaleX: 1.0, scaleY: 1.0, scaleZ: 0.56, seed: 23
  });
  const earInnerGeo = makeSmoothBlob(L.rEar * 0.64, {
    wSeg: 10, hSeg: 8, amp: 0.02, freq: 2.0, scaleX: 1.0, scaleY: 1.0, scaleZ: 0.36, seed: 29
  });
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const earOuter = markNamedPart(makeMesh(`teddy_ear_${tag}`, earOuterGeo, matFur));
    earOuter.position.set(sgn * L.rHead * 0.78, L.headCenterY + L.rHead * 0.72, -0.008 * S);
    earOuter.rotation.set(0.08, sgn * 0.16, -sgn * 0.36);
    headOffset.add(earOuter);

    const earInner = makeMesh(`teddy_ear_inner_${tag}`, earInnerGeo, matCream);
    earInner.position.set(0, 0, L.rEar * 0.36);
    earOuter.add(earInner);

    if (sgn > 0) {
      const btnGeo = bakeConvexEdgeHighlight(makeLatheProfile(
        [[0, 0], [0.011 * S, 0], [0.011 * S, 0.0045 * S], [0.008 * S, 0.0065 * S], [0, 0.0065 * S]], 12
      ));
      const earBtn = markNamedPart(makeMesh('teddy_ear_tag_button', btnGeo, matBrass));
      earBtn.rotation.x = Math.PI * 0.5;
      earBtn.position.set(L.rEar * 0.42, -L.rEar * 0.25, L.rEar * 0.44);
      earOuter.add(earBtn);
      btnGeo.dispose();
    }
  }
  earOuterGeo.dispose();
  earInnerGeo.dispose();

  // Cream Muzzle, Glossy Button Nose, and Embroidered Smile
  const muzzleGeo = makeSmoothBlob(L.rHead * 0.42, {
    wSeg: 14, hSeg: 10, amp: 0.015, freq: 2.0, scaleX: 1.24, scaleY: 0.88, scaleZ: 0.92, seed: 31
  });
  const muzzleMesh = markNamedPart(makeMesh('teddy_muzzle', muzzleGeo, matCream));
  muzzleMesh.position.set(0, L.headCenterY - L.rHead * 0.20, L.rHead * 0.82);
  headOffset.add(muzzleMesh);
  muzzleGeo.dispose();

  const noseGeo = makeRoundedBox(0.036 * S, 0.025 * S, 0.022 * S, 0.010 * S, {
    segments: 2, smoothness: 2.3, taper: 1.24, taperAnchor: 'bottom'
  });
  const noseMesh = markNamedPart(makeMesh('teddy_nose', noseGeo, matNose));
  noseMesh.position.set(0, L.headCenterY - L.rHead * 0.08, L.rHead * 1.18);
  headOffset.add(noseMesh);
  noseGeo.dispose();

  const philtrumGeo = makeTaperedTube(
    [
      [0, L.headCenterY - L.rHead * 0.15, L.rHead * 1.17],
      [0, L.headCenterY - L.rHead * 0.28, L.rHead * 1.16]
    ],
    0.0036 * S, 6, 6, { profile: 'round' }
  );
  headOffset.add(makeMesh('teddy_mouth_philtrum', philtrumGeo, matNose));
  philtrumGeo.dispose();

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const smileGeo = makeTaperedTube(
      [
        [0, L.headCenterY - L.rHead * 0.28, L.rHead * 1.16],
        [sgn * 0.013 * S, L.headCenterY - L.rHead * 0.34, L.rHead * 1.13],
        [sgn * 0.025 * S, L.headCenterY - L.rHead * 0.27, L.rHead * 1.07]
      ],
      0.0034 * S, 8, 6, { profile: 'round' }
    );
    headOffset.add(makeMesh(`teddy_mouth_${tag}`, smileGeo, matNose));
    smileGeo.dispose();
  }

  // Glossy Dual-Highlight Eyes, Cozy Brows & Soft Blush Cheeks
  const blushGeo = makeSmoothBlob(0.018 * S, {
    wSeg: 8, hSeg: 6, amp: 0.01, freq: 2.0, scaleX: 1.35, scaleY: 0.78, scaleZ: 0.32, seed: 37
  });
  const browGeo = makeRoundedBox(0.022 * S, 0.007 * S, 0.008 * S, 0.003 * S, 1, 2.2);
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const eye = buildStylizedEye(`teddy_eye_${tag}`, {
      radius: L.rEye,
      irisColor: pal.nose,
      scleraColor: '#2A1B14',
      pupilShape: 'round',
      highlightStyle: 'anime_dual',
      depthScale: 0.65,
      showLash: false,
      showEyelid: false
    });
    eye.group.position.set(sgn * L.rHead * 0.42, L.headCenterY + L.rHead * 0.14, L.rHead * 0.87);
    eye.group.rotation.y = sgn * 0.28;
    headOffset.add(eye.group);

    const brow = makeMesh(`teddy_brow_${tag}`, browGeo, matPatch);
    brow.position.set(sgn * L.rHead * 0.40, L.headCenterY + L.rHead * 0.36, L.rHead * 0.84);
    brow.rotation.set(-0.18, sgn * 0.24, sgn * 0.16);
    headOffset.add(brow);

    const blush = makeMesh(`teddy_blush_${tag}`, blushGeo, matBlush);
    blush.position.set(sgn * L.rHead * 0.60, L.headCenterY - L.rHead * 0.10, L.rHead * 0.76);
    blush.rotation.y = sgn * 0.46;
    headOffset.add(blush);
  }
  blushGeo.dispose();
  browGeo.dispose();

  // Asymmetric Heirloom Forehead Patch + Stitches
  const patchGeo = makeRoundedBox(0.036 * S, 0.030 * S, 0.009 * S, 0.004 * S, 1, 2.2);
  const headPatch = markNamedPart(makeMesh('teddy_head_patch', patchGeo, matPatch));
  headPatch.position.set(-L.rHead * 0.46, L.headCenterY + L.rHead * 0.56, L.rHead * 0.66);
  headPatch.rotation.set(-0.56, -0.46, 0.24);
  headOffset.add(headPatch);
  patchGeo.dispose();

  const stitchGeo = makeRoundedBox(0.011 * S, 0.0028 * S, 0.004 * S, 0.001 * S, 1, 2.0);
  for (const [si, sx, sy, rotZ] of [[1, -0.014, 0.010, 0.45], [2, 0.014, -0.010, -0.35]]) {
    const stitch = makeMesh(`teddy_patch_stitch_${si}`, stitchGeo, matNose);
    stitch.position.set(sx * S, sy * S, 0.0045 * S);
    stitch.rotation.z = rotZ;
    headPatch.add(stitch);
  }
  stitchGeo.dispose();

  // ---- Structural Accessory: Bow Tie or Knit Scarf ----
  if (accessoryStyle === 'bow_tie') {
    const collarGeo = new THREE.TorusGeometry(0.056 * S, 0.011 * S, 8, 18);
    const collar = markNamedPart(makeMesh('teddy_bow_collar', collarGeo, matRibbon));
    collar.rotation.x = Math.PI * 0.5;
    collar.position.set(0, L.neckY - 0.004 * S, 0.006 * S);
    animGroup.add(collar);
    collarGeo.dispose();

    const bowLoopGeo = makeBeveledExtrude(
      [[0, 0.009 * S], [0.054 * S, 0.028 * S], [0.062 * S, 0], [0.054 * S, -0.028 * S], [0, -0.009 * S]],
      0.016 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 2 }
    );
    for (const sgn of [-1, 1]) {
      const tag = sgn > 0 ? 'l' : 'r';
      const loop = markNamedPart(makeMesh(`teddy_bow_loop_${tag}`, bowLoopGeo, matRibbon));
      loop.position.set(sgn * 0.006 * S, L.neckY - 0.012 * S, 0.064 * S);
      loop.rotation.y = sgn > 0 ? -0.18 : Math.PI + 0.18;
      animGroup.add(loop);
    }
    bowLoopGeo.dispose();

    const knotGeo = makeRoundedBox(0.024 * S, 0.024 * S, 0.022 * S, 0.008 * S, 2, 2.3);
    const knot = markNamedPart(makeMesh('teddy_bow_knot', knotGeo, matRibbon));
    knot.position.set(0, L.neckY - 0.012 * S, 0.072 * S);
    animGroup.add(knot);
    knotGeo.dispose();

    const bellGeo = bakeConvexEdgeHighlight(makeSmoothBlob(0.012 * S, { wSeg: 10, hSeg: 8, amp: 0.01, freq: 2.0, seed: 41 }));
    const bell = makeMesh('teddy_bow_charm', bellGeo, matBrass);
    bell.position.set(0, L.neckY - 0.032 * S, 0.078 * S);
    animGroup.add(bell);
    bellGeo.dispose();
  } else if (accessoryStyle === 'knit_scarf') {
    const wrapGeo = new THREE.TorusGeometry(0.066 * S, 0.021 * S, 10, 20);
    const scarfWrap = markNamedPart(makeMesh('teddy_scarf_wrap', wrapGeo, matRibbon));
    scarfWrap.rotation.x = Math.PI * 0.5;
    scarfWrap.position.set(0, L.neckY - 0.006 * S, 0.008 * S);
    animGroup.add(scarfWrap);
    wrapGeo.dispose();

    const tailFrontGeo = makeTaperedTube(
      [
        [0.036 * S, L.neckY - 0.010 * S, 0.068 * S],
        [0.048 * S, L.neckY - 0.064 * S, L.rTorsoZ * 0.94],
        [0.056 * S, L.neckY - 0.116 * S, L.rTorsoZ * 0.98]
      ],
      [0.020 * S, 0.022 * S, 0.024 * S], 10, 8, { profile: 'ribbon', aspect: 0.36, normalHint: [0, 0, 1] }
    );
    animGroup.add(markNamedPart(makeMesh('teddy_scarf_tail_front', tailFrontGeo, matRibbon)));
    tailFrontGeo.dispose();

    const tailBackGeo = makeTaperedTube(
      [
        [-0.034 * S, L.neckY - 0.012 * S, -0.056 * S],
        [-0.046 * S, L.neckY - 0.068 * S, -L.rTorsoZ * 0.88],
        [-0.052 * S, L.neckY - 0.105 * S, -L.rTorsoZ * 0.94]
      ],
      [0.018 * S, 0.020 * S, 0.022 * S], 10, 8, { profile: 'ribbon', aspect: 0.36, normalHint: [0, 0, -1] }
    );
    animGroup.add(markNamedPart(makeMesh('teddy_scarf_tail_back', tailBackGeo, matRibbon)));
    tailBackGeo.dispose();

    const pinGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.018 * S, 0.008 * S, 0.004 * S, 1, 2.2));
    const pin = makeMesh('teddy_scarf_pin', pinGeo, matBrass);
    pin.position.set(0.042 * S, L.neckY - 0.026 * S, 0.088 * S);
    pin.rotation.z = 0.78;
    animGroup.add(pin);
    pinGeo.dispose();
  }

  // ---- Optional Hugged Night-Light Heart Plush ----
  if (hasHeartPlush) {
    const heartPts = [
      [0, -0.048 * S],
      [0.046 * S, -0.008 * S],
      [0.054 * S, 0.024 * S],
      [0.034 * S, 0.046 * S],
      [0.012 * S, 0.042 * S],
      [0, 0.024 * S],
      [-0.012 * S, 0.042 * S],
      [-0.034 * S, 0.046 * S],
      [-0.054 * S, 0.024 * S],
      [-0.046 * S, -0.008 * S]
    ];
    const heartGeo = makeBeveledExtrude(heartPts, 0.032 * S, 0.014 * S, {
      axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 2
    });
    const heartMesh = markNamedPart(makeMesh('teddy_heart_plush', heartGeo, matHeart));
    heartMesh.position.set(0, L.torsoH * 0.50, L.rTorsoZ * 1.04);
    heartMesh.rotation.set(-0.14, 0, -0.06);
    animGroup.add(heartMesh);
    heartGeo.dispose();

    const studGeo = bakeConvexEdgeHighlight(makeLatheProfile(
      [[0, 0], [0.009 * S, 0], [0.009 * S, 0.004 * S], [0, 0.006 * S]], 10
    ));
    const stud = makeMesh('teddy_heart_stud', studGeo, matBrass);
    stud.rotation.x = Math.PI * 0.5;
    stud.position.set(0.018 * S, 0.016 * S, 0.026 * S);
    heartMesh.add(stud);
    studGeo.dispose();
  }

  // ---- Sockets & Analytical Collider ----
  addSocket('head_top', headOffset, [0, L.headCenterY + L.rHead * 0.94, 0], [0, 0, 0], {
    accepts: ['hat', 'prop_small']
  });
  if (armROffset) {
    addSocket('hand_r', armROffset, [-0.046 * S, -0.118 * S, 0.068 * S], [0, 0, 0], {
      accepts: ['prop_small', 'pickup']
    });
  }
  addAutoCollider(animGroup, {
    name: 'col_teddy_body',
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