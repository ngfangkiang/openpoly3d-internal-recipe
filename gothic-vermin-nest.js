// Asset: gothic_vermin_nest | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Sculpted gothic stone culvert vermin den with hinged wrought-iron grate, straw/bone burrow, glowing eyes & optional fungal cluster.
export const meta = {
  id: 'gothic_vermin_nest',
  name: 'Gothic Vermin Nest',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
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
  affordances: ['placeable_floor', 'openable_container', 'enemy_spawner', 'customizable_colorway'],
  sceneTags: ['dungeon', 'gothic', 'vermin', 'nest', 'crypt', 'sewer', 'prop', 'fantasy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside the recessed stone burrow for vermin spawns, loot drops, or status VFX',
    top_stack: 'Atop the gothic stone gable crown for candles, skulls, or dungeon props',
    slot_1: 'Front-right stone apron beside the grate for traps, lanterns, or scattered loot'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'crypt_slate',
      options: ['crypt_slate', 'plague_moss', 'blood_catacomb']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    nestWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.08,
      min: 0.85,
      max: 1.35,
      step: 0.05
    },
    hasFungalCluster: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.15,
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
      label: 'Crypt Slate Burrow',
      values: { colorway: 'crypt_slate', accentColor: '', nestWidth: 1.08, hasFungalCluster: true, openAmount: 0.15, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Sealed Sewer Culvert',
      values: { colorway: 'crypt_slate', accentColor: '', nestWidth: 0.85, hasFungalCluster: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Catacomb Den',
      values: { colorway: 'blood_catacomb', accentColor: '', nestWidth: 1.35, hasFungalCluster: true, openAmount: 0.75, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Plague Spore Lair',
      values: { colorway: 'plague_moss', accentColor: '#39FF14', nestWidth: 1.15, hasFungalCluster: true, openAmount: 0.45, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Bone Ossuary',
      values: { colorway: 'blood_catacomb', accentColor: '#FF3B6B', nestWidth: 1.25, hasFungalCluster: false, openAmount: 0.60, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'gothic_iron_brazier',
    'crypt_bone_pile',
    'plague_sewer_grate',
    'dungeon_rat_cage'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, rand, strictLayout,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    inferSpatialPropRoleProfile,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['crypt_slate', 'plague_moss', 'blood_catacomb'], 'crypt_slate');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const nestWidth = clamp(options.nestWidth, 0.85, 1.35, 1.08);
  const hasFungalCluster = options.hasFungalCluster !== undefined ? Boolean(options.hasFungalCluster) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.15);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, nestWidth, hasFungalCluster, openAmount, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    crypt_slate:    { stone: '#646C78', darkStone: '#3E444E', iron: '#353B45', brass: '#C49A4C', straw: '#9A7B48', bone: '#DDD3BE', fungi: '#7A548E', glow: '#FF9E2C' },
    plague_moss:    { stone: '#58665E', darkStone: '#36413B', iron: '#323A38', brass: '#B0964A', straw: '#8C7A42', bone: '#D5D0B8', fungi: '#4F8B58', glow: '#5BFF4A' },
    blood_catacomb: { stone: '#68595E', darkStone: '#403438', iron: '#383036', brass: '#CF8F48', straw: '#8F6A42', bone: '#E0D2C2', fungi: '#8E3E4E', glow: '#FF3B6B' }
  };
  const pal = PALETTES[colorway] || PALETTES.crypt_slate;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const plinthW = (nestWidth + 0.18) * S;
  const plinthH = 0.11 * S;
  const plinthD = 0.94 * S;
  const alcoveW = nestWidth * S;
  const alcoveH = 0.74 * S;
  const alcoveD = 0.68 * S;
  const alcoveZ = -0.05 * S;
  const wallT = 0.105 * S;
  const recessD = alcoveD * 0.74;
  const alcoveFrontZ = alcoveZ + alcoveD * 0.5;
  const cavityFloorY = plinthH + wallT;
  const cavityBackZ = alcoveFrontZ - recessD;
  const innerW = alcoveW - wallT * 2;
  const innerH = alcoveH - wallT * 2;
  const gableH = 0.34 * S;
  const archTopY = plinthH + alcoveH + gableH;
  const grateW = innerW - 0.016 * S;
  const grateH = innerH - 0.016 * S;
  const rBar = 0.014 * S;
  const rEye = 0.016 * S;
  const rRing = 0.042 * S;
  const L = strictLayout({
    S, plinthW, plinthH, plinthD, alcoveW, alcoveH, alcoveD, alcoveZ,
    wallT, recessD, alcoveFrontZ, cavityFloorY, cavityBackZ, innerW, innerH,
    gableH, archTopY, grateW, grateH, rBar, rEye, rRing, hasFungalCluster
  });

  const matStone = makeMat('mat_nest_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.03, weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matDarkStone = makeMat('mat_nest_dark_stone', 'stone_mineral', {
    color: pal.darkStone, roughness: 0.91, metalness: 0.02, weathering: 'subtle'
  });
  const matIron = makeMat('mat_nest_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.55, hdrMetalness: 0.86, weathering: 'subtle'
  });
  const matBrass = makeMat('mat_nest_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matStraw = makeMat('mat_nest_straw', 'wood_natural', {
    color: pal.straw, roughness: 0.82, metalness: 0.02, microTexture: true, microKind: 'woven_basket'
  });
  const matBone = makeMat('mat_nest_bone', 'organic_skin', {
    color: pal.bone, roughness: 0.56, metalness: 0.02, microTexture: true, microKind: 'horn_bone'
  });
  const matFungi = makeMat('mat_nest_fungi', 'organic_skin', {
    color: pal.fungi, roughness: 0.46, metalness: 0.04, microTexture: true, microKind: 'hide_wrinkle'
  });
  const matEyeGlow = makeMat('mat_nest_glow', 'emissive_core', {
    color: glowHex, roughness: 0.10, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.crypt_slate;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_nest_stone) matByName.mat_nest_stone.color.set(p.stone);
    if (matByName.mat_nest_dark_stone) matByName.mat_nest_dark_stone.color.set(p.darkStone);
    if (matByName.mat_nest_iron) matByName.mat_nest_iron.color.set(p.iron);
    if (matByName.mat_nest_brass) matByName.mat_nest_brass.color.set(p.brass);
    if (matByName.mat_nest_straw) matByName.mat_nest_straw.color.set(p.straw);
    if (matByName.mat_nest_bone) matByName.mat_nest_bone.color.set(p.bone);
    if (matByName.mat_nest_fungi) matByName.mat_nest_fungi.color.set(p.fungi);
    if (matByName.mat_nest_glow) {
      matByName.mat_nest_glow.color.set(gHex);
      setDayEmissive(matByName.mat_nest_glow, gHex, 0.32);
      setNightEmissive(matByName.mat_nest_glow, gHex, 1.55);
    }
  });

  const smoothN = roleProfile.smoothness || 2.35;

  // 1. Primary Structure: Stepped Gothic Plinth + Hollow Culvert Alcove
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.022 * S, 2, smoothN, 0.96));
  const plinthMesh = markNamedPart(makeMesh('nest_plinth_base', plinthGeo, matDarkStone));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const apronGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.alcoveW * 0.86, 0.036 * S, 0.24 * S, 0.010 * S, 1, 2.5));
  const apronMesh = makeMesh('nest_drain_apron', apronGeo, matStone);
  apronMesh.position.set(0, L.plinthH + 0.010 * S, L.alcoveFrontZ + 0.105 * S);
  animGroup.add(apronMesh);
  apronGeo.dispose();

  const alcoveGeo = makeRecessedPanel(L.alcoveW, L.alcoveH, L.alcoveD, L.wallT, L.recessD, 0.016 * S, { upAxis: '+z' });
  const alcoveMesh = markNamedPart(makeMesh('nest_alcove_body', alcoveGeo, matStone));
  alcoveMesh.position.set(0, L.plinthH + L.alcoveH * 0.5, L.alcoveZ);
  animGroup.add(alcoveMesh);
  alcoveGeo.dispose();

  // 2. Gothic Pointed Gable Hood, Keystone & Stepped Side Buttresses
  const gablePts = [
    [-L.alcoveW * 0.52, 0],
    [L.alcoveW * 0.52, 0],
    [L.alcoveW * 0.36, L.gableH * 0.48],
    [0, L.gableH],
    [-L.alcoveW * 0.36, L.gableH * 0.48]
  ];
  const gableGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(gablePts, L.alcoveD + 0.045 * S, 0.018 * S, {
    axis: 'z', cornerRadius: 0.014 * S, bevelSegments: 2
  }));
  const gableMesh = markNamedPart(makeMesh('nest_gothic_gable', gableGeo, matStone));
  gableMesh.position.set(0, L.plinthH + L.alcoveH - 0.016 * S, L.alcoveZ);
  animGroup.add(gableMesh);
  gableGeo.dispose();

  const ridgeCapPts = [
    [-L.alcoveW * 0.40, L.gableH * 0.44],
    [0, L.gableH + 0.042 * S],
    [L.alcoveW * 0.40, L.gableH * 0.44],
    [L.alcoveW * 0.33, L.gableH * 0.37],
    [0, L.gableH - 0.025 * S],
    [-L.alcoveW * 0.33, L.gableH * 0.37]
  ];
  const ridgeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(ridgeCapPts, L.alcoveD + 0.085 * S, 0.012 * S, {
    axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 2
  }));
  const ridgeMesh = markNamedPart(makeMesh('nest_gable_coping', ridgeGeo, matDarkStone));
  ridgeMesh.position.set(0, L.plinthH + L.alcoveH - 0.014 * S, L.alcoveZ);
  animGroup.add(ridgeMesh);
  ridgeGeo.dispose();

  const finialGeo = makeLatheProfile([
    [0, 0], [0.056 * S, 0], [0.062 * S, 0.025 * S], [0.036 * S, 0.055 * S],
    [0.044 * S, 0.095 * S], [0.016 * S, 0.145 * S], [0, 0.17 * S]
  ], 8);
  const finialMesh = markNamedPart(makeMesh('nest_roof_finial', bakeConvexEdgeHighlight(makeFaceted(finialGeo)), matDarkStone));
  finialMesh.position.set(0, L.archTopY + 0.012 * S, L.alcoveZ + 0.06 * S);
  animGroup.add(finialMesh);

  const keystoneGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.19 * S, 0.18 * S, 0.09 * S, 0.016 * S, 2, 2.6, 1.14));
  const keystoneMesh = markNamedPart(makeMesh('nest_keystone', keystoneGeo, matDarkStone));
  keystoneMesh.position.set(0, L.plinthH + L.alcoveH + L.gableH * 0.32, L.alcoveFrontZ + 0.028 * S);
  animGroup.add(keystoneMesh);
  keystoneGeo.dispose();

  const matSigilDecal = makeCanvasDecal('mat_nest_sigil_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.44;
    ctx2d.fillStyle = '#2B2F36';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#C49A4C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r - 10, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#D8C9A8';
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy - 42);
    ctx2d.lineTo(cx + 34, cy + 8);
    ctx2d.lineTo(cx, cy + 44);
    ctx2d.lineTo(cx - 34, cy + 8);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#2B2F36';
    ctx2d.beginPath();
    ctx2d.arc(cx - 12, cy + 2, 7, 0, Math.PI * 2);
    ctx2d.arc(cx + 12, cy + 2, 7, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#C49A4C';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('XIII', cx, cy + 84, w * 0.55);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.42, metalness: 0.25 });
  mountSurfaceDecal('nest_sigil_decal', keystoneMesh, matSigilDecal, [0.145 * S, 0.145 * S], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, L.alcoveH * 0.84, L.alcoveD * 0.84, 0.018 * S, 2, 2.4, 0.84));
  const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.155 * S, 0.055 * S, L.alcoveD * 0.88, 0.012 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const bMesh = markNamedPart(makeMesh(`nest_buttress_${tag}`, buttressGeo, matDarkStone));
    bMesh.position.set(sx * (L.alcoveW * 0.5 + 0.042 * S), L.plinthH + L.alcoveH * 0.42 - 0.010 * S, L.alcoveZ - 0.01 * S);
    animGroup.add(bMesh);

    const cMesh = makeMesh(`nest_buttress_cap_${tag}`, capGeo, matStone);
    cMesh.position.set(sx * (L.alcoveW * 0.5 + 0.042 * S), L.plinthH + L.alcoveH * 0.83, L.alcoveZ - 0.01 * S);
    animGroup.add(cMesh);
  }
  buttressGeo.dispose();
  capGeo.dispose();

  // Rear & Top Architectural Detail (back_34 and top_down polish)
  const rearRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, L.alcoveH * 0.92, 0.065 * S, 0.012 * S, 1, 2.4));
  for (const [idx, rx] of [-L.alcoveW * 0.28, 0, L.alcoveW * 0.28].entries()) {
    const rib = makeMesh(`nest_rear_rib_${idx + 1}`, rearRibGeo, matDarkStone);
    rib.position.set(rx, L.plinthH + L.alcoveH * 0.46, L.alcoveZ - L.alcoveD * 0.5 - 0.018 * S);
    animGroup.add(rib);
  }
  rearRibGeo.dispose();

  const rearBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.alcoveW * 0.94, 0.062 * S, 0.055 * S, 0.010 * S, 1, 2.4));
  const rearBand = makeMesh('nest_rear_stone_band', rearBandGeo, matStone);
  rearBand.position.set(0, L.plinthH + L.alcoveH * 0.52, L.alcoveZ - L.alcoveD * 0.5 - 0.024 * S);
  animGroup.add(rearBand);
  rearBandGeo.dispose();

  // 3. Interior Vermin Burrow: Straw Bedding, Twig Strands, Glowing Eyes & Gnawed Bones
  const beddingGeo = makeSmoothBlob(L.innerW * 0.34, {
    wSeg: 14, hSeg: 10, amp: 0.14, freq: 3.4, scaleX: 1.25, scaleY: 0.44, scaleZ: 0.82, seed: 19
  });
  const beddingMesh = markNamedPart(makeMesh('nest_straw_bedding', beddingGeo, matStraw));
  beddingMesh.position.set(0.015 * S, L.cavityFloorY + 0.065 * S, L.cavityBackZ + L.recessD * 0.46);
  animGroup.add(beddingMesh);
  beddingGeo.dispose();

  for (let i = 0; i < 6; i++) {
    const sideX = (i % 2 === 0 ? -1 : 1) * (0.08 + 0.07 * (i % 3)) * S;
    const zStart = L.cavityBackZ + 0.08 * S + (i * 0.045) * S;
    const twigGeo = makeTaperedTube(
      [[sideX, L.cavityFloorY + 0.03 * S, zStart], [sideX * 0.35, L.cavityFloorY + 0.11 * S, zStart + 0.07 * S], [-sideX * 0.45, L.cavityFloorY + 0.05 * S, zStart + 0.13 * S]],
      [0.014 * S, 0.011 * S, 0.006 * S], 8, 6
    );
    const twig = makeMesh(`nest_straw_twig_${i + 1}`, twigGeo, matStraw);
    animGroup.add(twig);
    twigGeo.dispose();
  }

  // Glowing vermin eye pairs peeking from the dark recess
  const eyeGeo = new THREE.SphereGeometry(L.rEye, 10, 8);
  const eyePairs = [
    { cx: -0.095 * S, cy: L.cavityFloorY + 0.24 * S, cz: L.cavityBackZ + 0.095 * S, sep: 0.044 * S },
    { cx: 0.135 * S, cy: L.cavityFloorY + 0.17 * S, cz: L.cavityBackZ + 0.145 * S, sep: 0.038 * S }
  ];
  for (const [pIdx, pair] of eyePairs.entries()) {
    for (const sx of [-1, 1]) {
      const eye = makeMesh(`vermin_eye_${pIdx + 1}_${sx > 0 ? 'l' : 'r'}`, eyeGeo, matEyeGlow, false);
      eye.scale.set(1.15, 0.72, 0.85);
      eye.position.set(pair.cx + sx * pair.sep * 0.5, pair.cy, pair.cz);
      animGroup.add(eye);
    }
  }
  eyeGeo.dispose();

  // Gnawed bones & stylized skull at burrow threshold (embedded >= 0.010m)
  const boneShaftGeo = makeLatheProfile([
    [0, -0.085 * S], [0.022 * S, -0.078 * S], [0.012 * S, -0.050 * S],
    [0.011 * S, 0.050 * S], [0.022 * S, 0.078 * S], [0, 0.085 * S]
  ], 8);
  const bonePlacements = [
    { pos: [0.16 * S, L.plinthH + 0.032 * S, L.alcoveFrontZ + 0.11 * S], rot: [0.12, 0.55, Math.PI * 0.46] },
    { pos: [-0.21 * S, L.plinthH + 0.030 * S, L.alcoveFrontZ + 0.12 * S], rot: [-0.08, -0.68, Math.PI * 0.48] },
    { pos: [-0.04 * S, L.cavityFloorY + 0.115 * S, L.alcoveFrontZ - 0.10 * S], rot: [0.24, 0.32, Math.PI * 0.42] }
  ];
  for (const [bIdx, bp] of bonePlacements.entries()) {
    const bone = markNamedPart(makeMesh(`nest_gnawed_bone_${bIdx + 1}`, boneShaftGeo, matBone));
    bone.position.set(bp.pos[0], bp.pos[1], bp.pos[2]);
    bone.rotation.set(bp.rot[0], bp.rot[1], bp.rot[2]);
    animGroup.add(bone);
  }
  boneShaftGeo.dispose();

  const skullGeo = makeSmoothBlob(0.062 * S, {
    wSeg: 12, hSeg: 10, amp: 0.09, freq: 2.6, scaleX: 0.92, scaleY: 0.88, scaleZ: 1.08, seed: 31
  });
  const skullMesh = markNamedPart(makeMesh('nest_relic_skull', skullGeo, matBone));
  skullMesh.position.set(-0.24 * S, L.plinthH + 0.058 * S, L.alcoveFrontZ + 0.085 * S);
  skullMesh.rotation.set(0.18, 0.42, -0.14);
  animGroup.add(skullMesh);
  skullGeo.dispose();

  // 4. Articulated Mechanism: Hinged Rusted Iron Culvert Grate (Zeroed Rest Pose)
  const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [
    -L.innerW * 0.5 + 0.008 * S,
    L.cavityFloorY + L.innerH * 0.5,
    L.alcoveFrontZ + 0.022 * S
  ], {
    role: 'grate_door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-110, 0] },
    defaultOpenRatio: openAmount
  }));
  const grateOffset = makeOffsetGroup(doorPivot, 'grate_open_offset', { rot: [0, -openAmount * 1.65, 0] });

  const hBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.grateW, 0.036 * S, 0.026 * S, 0.006 * S, 1, 2.8));
  const vFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.grateH, 0.028 * S, 0.006 * S, 1, 2.8));
  for (const [idx, fy] of [-L.grateH * 0.5 + 0.018 * S, 0, L.grateH * 0.5 - 0.018 * S].entries()) {
    const hBar = makeMesh(`grate_rail_${idx + 1}`, hBarGeo, matIron);
    hBar.position.set(L.grateW * 0.5, fy, 0);
    grateOffset.add(hBar);
  }
  for (const [idx, fx] of [0.018 * S, L.grateW - 0.018 * S].entries()) {
    const vStile = makeMesh(`grate_stile_${idx + 1}`, vFrameGeo, matIron);
    vStile.position.set(fx, 0, 0.004 * S);
    grateOffset.add(vStile);
  }
  hBarGeo.dispose();
  vFrameGeo.dispose();

  const barCount = Math.max(4, Math.round(L.grateW / (0.145 * S)));
  for (let i = 1; i < barCount; i++) {
    const bx = (L.grateW * i) / barCount;
    const isBent = i === Math.floor(barCount * 0.65);
    const barPts = isBent
      ? [[bx, -L.grateH * 0.46, -0.004 * S], [bx + 0.042 * S, 0.02 * S, 0.036 * S], [bx, L.grateH * 0.46, -0.004 * S]]
      : [[bx, -L.grateH * 0.46, -0.004 * S], [bx, 0, -0.004 * S], [bx, L.grateH * 0.46, -0.004 * S]];
    const barGeo = makeTaperedTube(barPts, L.rBar, 8, 8);
    const barMesh = makeMesh(`grate_bar_${i}`, barGeo, matIron);
    grateOffset.add(barMesh);
    barGeo.dispose();
  }

  const knuckleGeo = new THREE.CylinderGeometry(0.020 * S, 0.020 * S, 0.068 * S, 8);
  for (const [hIdx, hy] of [-L.grateH * 0.34, L.grateH * 0.34].entries()) {
    const knuckle = makeMesh(`grate_hinge_knuckle_${hIdx + 1}`, knuckleGeo, matBrass);
    knuckle.position.set(0, hy, 0.006 * S);
    grateOffset.add(knuckle);

    makeStrutBetween(
      `grate_hinge_strap_${hIdx + 1}`,
      [-L.innerW * 0.5 - 0.045 * S, L.cavityFloorY + L.innerH * 0.5 + hy, L.alcoveFrontZ - 0.004 * S],
      [-L.innerW * 0.5 + 0.008 * S, L.cavityFloorY + L.innerH * 0.5 + hy, L.alcoveFrontZ + 0.024 * S],
      0.015 * S, matIron, { parent: animGroup, embed: 0.012 * S }
    );
  }
  knuckleGeo.dispose();

  const latchPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.085 * S, 0.020 * S, 0.006 * S, 1, 2.8));
  const latchPlate = markNamedPart(makeMesh('grate_latch_plate', latchPlateGeo, matBrass));
  latchPlate.position.set(L.grateW - 0.038 * S, 0, 0.018 * S);
  grateOffset.add(latchPlate);
  latchPlateGeo.dispose();

  const latchRing = markNamedPart(makeMesh('grate_latch_ring', new THREE.TorusGeometry(L.rRing, 0.010 * S, 8, 14), matBrass));
  latchRing.position.set(L.grateW - 0.038 * S, -0.028 * S, 0.036 * S);
  latchRing.rotation.x = 0.25;
  grateOffset.add(latchRing);

  const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
  for (const [rIdx, rx] of [0.055 * S, L.grateW * 0.5, L.grateW - 0.055 * S].entries()) {
    const rv = makeMesh(`grate_rivet_${rIdx + 1}`, rivetGeo, matBrass);
    rv.position.set(rx, 0, 0.016 * S);
    grateOffset.add(rv);
  }
  rivetGeo.dispose();

  // 5. Structure-Knob Optional Fungal Cluster & Asymmetric Gothic Warning Stake
  if (hasFungalCluster) {
    const shroomSpecs = [
      { x: L.alcoveW * 0.5 + 0.065 * S, y: L.plinthH, z: L.alcoveFrontZ + 0.03 * S, h: 0.16 * S, rCap: 0.072 * S, tiltZ: -0.22 },
      { x: L.alcoveW * 0.5 + 0.115 * S, y: L.plinthH, z: L.alcoveFrontZ - 0.06 * S, h: 0.11 * S, rCap: 0.052 * S, tiltZ: -0.34 },
      { x: -L.alcoveW * 0.42, y: L.plinthH + L.alcoveH + 0.04 * S, z: L.alcoveZ - 0.12 * S, h: 0.12 * S, rCap: 0.058 * S, tiltZ: 0.26 }
    ];
    const spotGeo = new THREE.SphereGeometry(0.011 * S, 6, 6);
    for (const [mIdx, ms] of shroomSpecs.entries()) {
      const stalkGeo = makeTaperedTube(
        [[0, -0.015 * S, 0], [ms.tiltZ * 0.04 * S, ms.h * 0.55, 0.01 * S], [ms.tiltZ * 0.08 * S, ms.h, 0.015 * S]],
        [0.022 * S, 0.016 * S, 0.014 * S], 8, 8
      );
      const stalk = makeMesh(`nest_shroom_stalk_${mIdx + 1}`, stalkGeo, matBone);
      stalk.position.set(ms.x, ms.y, ms.z);
      animGroup.add(stalk);
      stalkGeo.dispose();

      const capGeo = makeLatheProfile([
        [0, 0], [ms.rCap * 0.85, 0.008 * S], [ms.rCap, 0.025 * S],
        [ms.rCap * 0.72, 0.062 * S], [ms.rCap * 0.28, 0.082 * S], [0, 0.088 * S]
      ], 12);
      const cap = markNamedPart(makeMesh(`nest_shroom_cap_${mIdx + 1}`, capGeo, matFungi));
      cap.position.set(ms.x + ms.tiltZ * 0.08 * S, ms.y + ms.h - 0.012 * S, ms.z + 0.015 * S);
      cap.rotation.set(0.10, (rand() - 0.5) * 0.5, ms.tiltZ * 0.45);
      animGroup.add(cap);
      capGeo.dispose();

      const spot = makeMesh(`nest_shroom_glow_${mIdx + 1}`, spotGeo, matEyeGlow, false);
      spot.position.set(cap.position.x + 0.018 * S, cap.position.y + 0.064 * S, cap.position.z + 0.022 * S);
      animGroup.add(spot);
    }
    spotGeo.dispose();
  }

  // Asymmetric Wrought-Iron Torch/Cage Spike on Left Plinth Flank
  const stakeX = -L.alcoveW * 0.5 - 0.065 * S;
  const stakeZ = L.alcoveFrontZ + 0.075 * S;
  const stakeMesh = makeStrutBetween(
    'nest_iron_ward_stake',
    [stakeX, L.plinthH - 0.02 * S, stakeZ],
    [stakeX - 0.035 * S, L.plinthH + 0.42 * S, stakeZ + 0.02 * S],
    [0.016 * S, 0.011 * S], matIron, { parent: animGroup, embed: 0.015 * S }
  );
  markNamedPart(stakeMesh);

  const lanternCageGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.052 * S, 0)));
  const lanternCore = makeMesh('nest_ward_orb', lanternCageGeo, matEyeGlow, false);
  lanternCore.position.set(stakeX - 0.035 * S, L.plinthH + 0.44 * S, stakeZ + 0.02 * S);
  animGroup.add(lanternCore);
  lanternCageGeo.dispose();

  // 6. Standard Hardware Interface Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.cavityFloorY + 0.14 * S, L.cavityBackZ + L.recessD * 0.52], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.archTopY + 0.18 * S, L.alcoveZ + 0.06 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.alcoveW * 0.34, L.plinthH + 0.03 * S, L.alcoveFrontZ + 0.14 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });

  addAutoCollider(plinthMesh, {
    name: 'col_nest_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([alcoveMesh, gableMesh], {
    name: 'col_nest_alcove',
    type: 'box',
    parentNode: animGroup,
    layer: 'architecture'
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