// Asset: teru_teru_bozu_doll | Pack: holiday | OpenPoly3D V1.0 Recipe
// Traditional Japanese Teru Teru Bozu weather doll suspended on a sculpted hinoki cedar eave stand.
// Includes zeroed breeze-sway pivot, pleated washi cloth silhouette, silk bow, optional suzu bell, ema plaque & night lantern.

export const meta = {
  id: 'teru_teru_bozu_doll',
  name: 'Teru Teru Bozu Weather Doll',
  pack: 'holiday',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.34,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'swayable_charm', 'night_luminaire', 'customizable_colorway'],
  sceneTags: ['japanese', 'teru_teru_bozu', 'weather_doll', 'holiday', 'cozy', 'charm', 'lantern'],
  region: ['jp'],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Plinth deck slot for placing small lucky charms, tea cups, or seasonal offerings',
    top_stack: 'Top of the hinoki eave beam for tiny birds, paper tags, or weather VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_washi',
      options: ['classic_washi', 'sakura_festival', 'indigo_rain']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    dollPlumpness: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.85,
      max: 1.20,
      step: 0.05
    },
    hasBellAndLantern: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    breezeTilt: {
      type: 'number',
      group: 'state',
      default: 0.0,
      min: -1.0,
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Washi Charm',
      values: { colorway: 'classic_washi', accentColor: '', dollPlumpness: 1.0, hasBellAndLantern: true, breezeTilt: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Minimalist Rain Doll',
      values: { colorway: 'indigo_rain', accentColor: '', dollPlumpness: 0.88, hasBellAndLantern: false, breezeTilt: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Sakura Festival',
      values: { colorway: 'sakura_festival', accentColor: '', dollPlumpness: 1.16, hasBellAndLantern: true, breezeTilt: 0.3, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Evening Breeze Glow',
      values: { colorway: 'classic_washi', accentColor: '#FF9E2C', dollPlumpness: 1.05, hasBellAndLantern: true, breezeTilt: 0.6, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Plump Bare Indigo',
      values: { colorway: 'indigo_rain', accentColor: '#00E5FF', dollPlumpness: 1.12, hasBellAndLantern: false, breezeTilt: -0.4, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'paper_wind_chime_furin',
    'wooden_ema_plaque',
    'paper_chochin_lantern',
    'bamboo_tanabata_stand'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeTaperedTube, makeBeveledExtrude,
    makeSmoothBlob, makeFlaredRoof, bakeConvexEdgeHighlight,
    buildStylizedEye, makeCanvasDecal, mountSurfaceDecal,
    inferSpatialPropRoleProfile,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_washi', 'sakura_festival', 'indigo_rain'], 'classic_washi');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const dollPlumpness = clamp(options.dollPlumpness, 0.85, 1.20, 1.0);
  const hasBellAndLantern = options.hasBellAndLantern !== undefined ? Boolean(options.hasBellAndLantern) : true;
  const breezeTilt = clamp(options.breezeTilt, -1.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, dollPlumpness, hasBellAndLantern, breezeTilt, nightMode, scale: scaleVal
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
    classic_washi:   { cloth: '#FFF8EE', clothHem: '#EFE2CE', ribbon: '#C93B4B', wood: '#A87646', darkWood: '#6B4527', brass: '#D4A24C', blush: '#FF8A80', glow: '#FF9E2C' },
    sakura_festival: { cloth: '#FFF0F3', clothHem: '#F7CFD8', ribbon: '#E0537A', wood: '#B38255', darkWood: '#754D32', brass: '#E2B45A', blush: '#FF758F', glow: '#FFB347' },
    indigo_rain:     { cloth: '#EEF4FA', clothHem: '#C7D8EB', ribbon: '#2F5FA8', wood: '#876445', darkWood: '#4E3826', brass: '#C7A054', blush: '#FF9494', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_washi;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const plinthW = 0.48 * S;
  const plinthH = 0.048 * S;
  const plinthD = 0.34 * S;
  const postX = -0.175 * S;
  const postW = 0.042 * S;
  const postH = 0.62 * S;
  const beamY = plinthH + postH - 0.022 * S;
  const beamH = 0.038 * S;
  const beamD = 0.044 * S;
  const rHook = 0.017 * S;
  const hookY = beamY - beamH * 0.5 - rHook * 0.72;
  const swayPivotY = hookY - rHook * 0.65;
  const cordLen = 0.082 * S;
  const rHead = 0.082 * S * dollPlumpness;
  const headCenterY = -cordLen - rHead * 0.92;
  const neckY = headCenterY - rHead * 0.86;
  const rNeck = 0.030 * S * dollPlumpness;
  const skirtH = 0.215 * S;
  const rSkirtBot = 0.084 * S * dollPlumpness;
  const rEye = 0.017 * S * Math.sqrt(dollPlumpness);
  const rBell = 0.018 * S;
  const swayRad = breezeTilt * 0.22;

  const L = strictLayout({
    S, plinthW, plinthH, plinthD, postX, postW, postH, beamY, beamH, beamD,
    rHook, hookY, swayPivotY, cordLen, rHead, headCenterY, neckY, rNeck,
    skirtH, rSkirtBot, rEye, rBell, swayRad
  });

  const matCloth = makeMat('mat_doll_cloth', 'cloth_accent', {
    color: pal.cloth, roughness: 0.84, metalness: 0.0,
    microTexture: true, microKind: 'cloth_fold', normalScale: 0.35, aoMode: 'warm'
  });
  const matClothHem = makeMat('mat_doll_hem', 'secondary_trim', {
    color: pal.clothHem, roughness: 0.80, metalness: 0.0,
    microTexture: true, microKind: 'cloth_fold', normalScale: 0.28, aoMode: 'warm'
  });
  const matRibbon = makeMat('mat_silk_ribbon', 'cloth_accent', {
    color: pal.ribbon, roughness: 0.54, metalness: 0.04,
    microTexture: true, microKind: 'cloth', normalScale: 0.22
  });
  const matWood = makeMat('mat_stand_wood', 'wood_natural', {
    color: pal.wood, roughness: roleProfile.roughnessLadder.fabricOrWood || 0.72, metalness: 0.02,
    microTexture: true, microKind: 'wood', normalScale: 0.42
  });
  const matDarkWood = makeMat('mat_stand_dark_wood', 'wood_natural', {
    color: pal.darkWood, roughness: 0.76, metalness: 0.02,
    microTexture: true, microKind: 'wood', normalScale: 0.38
  });
  const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBlush = makeMat('mat_doll_blush', 'organic_skin', {
    color: pal.blush, roughness: 0.44, metalness: 0.02
  });
  const matSmile = makeMat('mat_doll_smile', 'secondary_trim', {
    color: '#3A2A2D', roughness: 0.32, metalness: 0.05
  });
  const matStone = makeMat('mat_rain_pebble', 'stone_mineral', {
    color: '#6D7682', roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'stone', normalScale: 0.35
  });
  const matLanternCore = makeMat('mat_lantern_core', 'emissive_core', {
    color: '#FFF6E0', roughness: 0.14, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_washi;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_doll_cloth) matByName.mat_doll_cloth.color.set(p.cloth);
    if (matByName.mat_doll_hem) matByName.mat_doll_hem.color.set(p.clothHem);
    if (matByName.mat_silk_ribbon) matByName.mat_silk_ribbon.color.set(p.ribbon);
    if (matByName.mat_stand_wood) matByName.mat_stand_wood.color.set(p.wood);
    if (matByName.mat_stand_dark_wood) matByName.mat_stand_dark_wood.color.set(p.darkWood);
    if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.brass);
    if (matByName.mat_doll_blush) matByName.mat_doll_blush.color.set(p.blush);
    if (matByName.mat_lantern_core) {
      setDayEmissive(matByName.mat_lantern_core, gHex, 0.22);
      setNightEmissive(matByName.mat_lantern_core, gHex, 1.45);
    }
  });

  // ---- 1. Hinoki Cedar Plinth & Eave Stand ----
  const plinthFootGeo = makeRoundedBox(L.plinthW + 0.018 * S, L.plinthH * 0.44, L.plinthD + 0.018 * S, 0.010 * S, { segments: 2, smoothness: 2.4 });
  const plinthFoot = markNamedPart(makeMesh('stand_plinth_base', plinthFootGeo, matDarkWood));
  plinthFoot.position.set(0, L.plinthH * 0.22, 0);
  animGroup.add(plinthFoot);
  plinthFootGeo.dispose();

  const plinthTopGeo = makeRoundedBox(L.plinthW, L.plinthH * 0.68, L.plinthD, 0.012 * S, { segments: 2, smoothness: 2.35, taper: 0.96 });
  const plinthTop = markNamedPart(makeMesh('stand_plinth_deck', plinthTopGeo, matWood));
  plinthTop.position.set(0, L.plinthH * 0.66, 0);
  animGroup.add(plinthTop);
  plinthTopGeo.dispose();

  const studGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const stud = makeMesh(`plinth_stud_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, studGeo, matBrass);
      stud.position.set(sx * (L.plinthW * 0.5 - 0.026 * S), L.plinthH + 0.002 * S, sz * (L.plinthD * 0.5 - 0.026 * S));
      animGroup.add(stud);
    }
  }
  studGeo.dispose();

  const postCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW * 1.48, 0.028 * S, L.postW * 1.48, 0.007 * S, { segments: 2, smoothness: 2.4, taper: 0.90 }));
  const postCollar = makeMesh('stand_post_collar', postCollarGeo, matDarkWood);
  postCollar.position.set(L.postX, L.plinthH + 0.012 * S, 0);
  animGroup.add(postCollar);
  postCollarGeo.dispose();

  const postGeo = makeRoundedBox(L.postW, L.postH + 0.012 * S, L.postW, 0.008 * S, { segments: 2, smoothness: 2.45, taper: 0.94 });
  const postMesh = markNamedPart(makeMesh('stand_vertical_post', postGeo, matWood));
  postMesh.position.set(L.postX, L.plinthH + L.postH * 0.5 - 0.006 * S, 0);
  animGroup.add(postMesh);
  postGeo.dispose();

  const beamLen = 0.315 * S;
  const beamCenterX = L.postX + beamLen * 0.5 - 0.048 * S;
  const beamGeo = makeRoundedBox(beamLen, L.beamH, L.beamD, 0.008 * S, { segments: 2, smoothness: 2.4 });
  const beamMesh = markNamedPart(makeMesh('stand_eave_beam', beamGeo, matWood));
  beamMesh.position.set(beamCenterX, L.beamY, 0);
  animGroup.add(beamMesh);
  beamGeo.dispose();

  const capGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.026 * S, -0.020 * S], [0.032 * S, -0.016 * S], [0.038 * S, 0.018 * S], [-0.022 * S, 0.024 * S]],
    L.beamD + 0.012 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  const eaveTip = makeMesh('stand_eave_tip', capGeo, matDarkWood);
  eaveTip.position.set(beamCenterX + beamLen * 0.5 - 0.006 * S, L.beamY + 0.004 * S, 0);
  animGroup.add(eaveTip);
  capGeo.dispose();

  const jointPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW * 1.24, L.beamH * 1.28, L.beamD * 1.22, 0.006 * S, { segments: 1, smoothness: 2.6 }));
  const jointPlate = makeMesh('stand_joinery_bracket', jointPlateGeo, matBrass);
  jointPlate.position.set(L.postX, L.beamY, 0);
  animGroup.add(jointPlate);
  jointPlateGeo.dispose();

  makeStrutBetween('stand_corner_brace', [L.postX, L.beamY - 0.135 * S, 0], [L.postX + 0.115 * S, L.beamY, 0], 0.013 * S, matDarkWood, {
    embed: 0.014 * S, radialSeg: 8, parent: animGroup
  });

  const hookMountGeo = makeLatheProfile([[0, 0], [0.016 * S, 0], [0.014 * S, 0.012 * S], [0, 0.014 * S]], 12);
  const hookMount = makeMesh('stand_hook_boss', hookMountGeo, matBrass);
  hookMount.position.set(0, L.beamY - L.beamH * 0.5 - 0.008 * S, 0);
  animGroup.add(hookMount);
  hookMountGeo.dispose();

  const hookRingGeo = new THREE.TorusGeometry(L.rHook, 0.0042 * S, 8, 16);
  const hookRing = markNamedPart(makeMesh('stand_brass_hook', hookRingGeo, matBrass));
  hookRing.position.set(0, L.hookY, 0);
  animGroup.add(hookRing);
  hookRingGeo.dispose();

  // ---- 2. Decorative Rain Pebbles on Plinth ----
  const pebbleSpecs = [
    { name: 'plinth_pebble_1', r: 0.026 * S, pos: [-0.065 * S, L.plinthH + 0.008 * S, -0.075 * S], scale: [1.25, 0.52, 0.95], rotY: 0.4, seed: 11 },
    { name: 'plinth_pebble_2', r: 0.019 * S, pos: [-0.018 * S, L.plinthH + 0.006 * S, -0.092 * S], scale: [1.15, 0.48, 1.05], rotY: 1.3, seed: 23 }
  ];
  for (const pb of pebbleSpecs) {
    const pGeo = makeSmoothBlob(pb.r, { wSeg: 10, hSeg: 7, amp: 0.08, freq: 2.4, scaleX: pb.scale[0], scaleY: pb.scale[1], scaleZ: pb.scale[2], seed: pb.seed });
    const pMesh = makeMesh(pb.name, pGeo, matStone);
    pMesh.position.set(pb.pos[0], pb.pos[1], pb.pos[2]);
    pMesh.rotation.y = pb.rotY;
    animGroup.add(pMesh);
    pGeo.dispose();
  }

  // ---- 3. Swaying Teru Teru Bozu Doll (Zeroed Pivot + Offset Group) ----
  const dollSwayPivot = markNamedPart(mountPivotAtLocal('doll_sway_pivot', animGroup, [0, L.swayPivotY, 0], {
    role: 'pendulum_sway',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x', 'z'],
    limitsDeg: { x: [-18, 18], z: [-18, 18] },
    idleMotion: { swayAmpDeg: 6.5, swayHz: 0.6 }
  }));
  const dollHost = makeOffsetGroup(dollSwayPivot, 'doll_sway_offset', { rot: [0, 0, L.swayRad] });

  makeStrutBetween('doll_hanging_cord', [0, 0.008 * S, 0], [0, -L.cordLen - 0.016 * S, 0], 0.0046 * S, matRibbon, {
    embed: 0.004 * S, radialSeg: 8, parent: dollHost
  });

  const topKnotGeo = makeLatheProfile([
    [0, -0.012 * S], [0.014 * S, -0.008 * S], [0.010 * S, 0.005 * S], [0.016 * S, 0.018 * S], [0.008 * S, 0.025 * S], [0, 0.027 * S]
  ], 14);
  const topKnot = makeMesh('doll_crown_tuft', topKnotGeo, matCloth);
  topKnot.position.set(0, L.headCenterY + L.rHead * 0.90, 0);
  dollHost.add(topKnot);
  topKnotGeo.dispose();

  const crownTieGeo = new THREE.TorusGeometry(0.011 * S, 0.0036 * S, 8, 14);
  const crownTie = makeMesh('doll_crown_tie', crownTieGeo, matRibbon);
  crownTie.rotation.x = Math.PI / 2;
  crownTie.position.set(0, L.headCenterY + L.rHead * 0.93, 0);
  dollHost.add(crownTie);
  crownTieGeo.dispose();

  const headPairs = [];
  const headSteps = 16;
  for (let i = 0; i <= headSteps; i++) {
    const t = i / headSteps;
    const ang = -Math.PI * 0.5 + t * Math.PI;
    const cheekFull = 1.0 + 0.06 * Math.sin(t * Math.PI) * (1.0 - t * 0.45);
    const rx = i === 0 || i === headSteps ? 0 : Math.cos(ang) * L.rHead * cheekFull;
    const py = Math.sin(ang) * L.rHead * 0.95;
    headPairs.push([Math.max(0, rx), py]);
  }
  const headGeo = makeLatheProfile(headPairs, 24);
  const headMesh = markNamedPart(makeMesh('doll_head', headGeo, matCloth));
  headMesh.position.set(0, L.headCenterY, 0);
  dollHost.add(headMesh);
  headGeo.dispose();

  // ---- 4. Vinyl-Chibi Facial Features ----
  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const eyeRes = buildStylizedEye(`doll_eye_${sideTag}`, {
      radius: L.rEye,
      irisColor: '#2B2228',
      scleraColor: '#FFFDF8',
      pupilShape: 'round',
      highlightStyle: 'anime_dual',
      depthScale: 0.62,
      showLash: false,
      showEyelid: false
    });
    eyeRes.group.position.set(sx * L.rHead * 0.34, L.headCenterY + L.rHead * 0.04, L.rHead * 0.92);
    eyeRes.group.rotation.y = sx * 0.32;
    dollHost.add(eyeRes.group);

    const blushGeo = makeSmoothBlob(L.rHead * 0.165, { wSeg: 10, hSeg: 8, amp: 0.03, freq: 2.0, scaleX: 1.25, scaleY: 0.72, scaleZ: 0.42, seed: sx > 0 ? 5 : 9 });
    const blush = makeMesh(`doll_blush_${sideTag}`, blushGeo, matBlush);
    blush.position.set(sx * L.rHead * 0.53, L.headCenterY - L.rHead * 0.16, L.rHead * 0.81);
    blush.rotation.y = sx * 0.52;
    dollHost.add(blush);
    blushGeo.dispose();
  }

  const smileGeo = makeTaperedTube([
    [-L.rHead * 0.17, L.headCenterY - L.rHead * 0.15, L.rHead * 0.955],
    [-L.rHead * 0.07, L.headCenterY - L.rHead * 0.22, L.rHead * 0.978],
    [0,               L.headCenterY - L.rHead * 0.235, L.rHead * 0.985],
    [ L.rHead * 0.07, L.headCenterY - L.rHead * 0.22, L.rHead * 0.978],
    [ L.rHead * 0.17, L.headCenterY - L.rHead * 0.15, L.rHead * 0.955]
  ], [0.0032 * S, 0.0046 * S, 0.0048 * S, 0.0046 * S, 0.0032 * S], 12, 8);
  const smileMesh = markNamedPart(makeMesh('doll_smile', smileGeo, matSmile));
  dollHost.add(smileMesh);
  smileGeo.dispose();

  // ---- 5. Neck Silk Cord, Front Bow & Back Knot ----
  const neckCordGeo = new THREE.TorusGeometry(L.rNeck * 1.12, 0.0085 * S, 10, 22);
  const neckCord = markNamedPart(makeMesh('doll_neck_cord', neckCordGeo, matRibbon));
  neckCord.rotation.x = Math.PI / 2;
  neckCord.position.set(0, L.neckY, 0);
  dollHost.add(neckCord);
  neckCordGeo.dispose();

  const bowKnotGeo = makeRoundedBox(0.022 * S, 0.020 * S, 0.018 * S, 0.006 * S, { segments: 2, smoothness: 2.2 });
  const bowKnot = makeMesh('doll_bow_knot', bowKnotGeo, matRibbon);
  bowKnot.position.set(0, L.neckY - 0.002 * S, L.rNeck * 1.24);
  dollHost.add(bowKnot);
  bowKnotGeo.dispose();

  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const loopPts = [
      [0, L.neckY, L.rNeck * 1.22],
      [sx * 0.028 * S, L.neckY + 0.018 * S, L.rNeck * 1.38],
      [sx * 0.044 * S, L.neckY + 0.002 * S, L.rNeck * 1.32],
      [sx * 0.026 * S, L.neckY - 0.016 * S, L.rNeck * 1.30],
      [0, L.neckY - 0.003 * S, L.rNeck * 1.22]
    ];
    const loopGeo = makeTaperedTube(loopPts, [0.005 * S, 0.011 * S, 0.012 * S, 0.010 * S, 0.005 * S], 12, 8, { profile: 'ribbon', aspect: 0.48 });
    const loopMesh = makeMesh(`doll_bow_loop_${sideTag}`, loopGeo, matRibbon);
    dollHost.add(loopMesh);
    loopGeo.dispose();

    const tailLen = sx > 0 ? 0.095 * S : 0.078 * S;
    const tailGeo = makeTaperedTube([
      [sx * 0.004 * S, L.neckY - 0.004 * S, L.rNeck * 1.26],
      [sx * 0.022 * S, L.neckY - tailLen * 0.45, L.rNeck * 1.48],
      [sx * 0.036 * S, L.neckY - tailLen, L.rNeck * 1.62]
    ], [0.007 * S, 0.010 * S, 0.012 * S], 10, 6, { profile: 'ribbon', aspect: 0.35 });
    const tailMesh = makeMesh(`doll_ribbon_tail_${sideTag}`, tailGeo, matRibbon);
    dollHost.add(tailMesh);
    tailGeo.dispose();
  }

  const backKnotGeo = makeSmoothBlob(0.014 * S, { wSeg: 8, hSeg: 6, amp: 0.06, freq: 2.2, scaleX: 1.2, scaleY: 0.85, scaleZ: 0.8, seed: 31 });
  const backKnot = makeMesh('doll_back_cord_knot', backKnotGeo, matRibbon);
  backKnot.position.set(0, L.neckY, -L.rNeck * 1.18);
  dollHost.add(backKnot);
  backKnotGeo.dispose();

  // ---- 6. Flared Pleated Washi Cloth Skirt ----
  const skirtPairs = [
    [0, -L.skirtH * 0.82],
    [L.rSkirtBot * 0.68, -L.skirtH * 0.90],
    [L.rSkirtBot * 0.96, -L.skirtH],
    [L.rSkirtBot * 1.00, -L.skirtH * 0.94],
    [L.rSkirtBot * 0.86, -L.skirtH * 0.56],
    [L.rSkirtBot * 0.58, -L.skirtH * 0.22],
    [L.rNeck * 1.04, 0.008 * S],
    [0, 0.016 * S]
  ];
  const skirtGeo = makeLatheProfile(skirtPairs, 24);
  const skirtMesh = markNamedPart(makeMesh('doll_skirt_body', skirtGeo, matCloth));
  skirtMesh.position.set(0, L.neckY, 0);
  dollHost.add(skirtMesh);
  skirtGeo.dispose();

  const pleatCount = 7;
  for (let pi = 0; pi < pleatCount; pi++) {
    const ang = (pi / pleatCount) * Math.PI * 2 + 0.22;
    const ca = Math.cos(ang);
    const sa = Math.sin(ang);
    const pPts = [
      [ca * L.rNeck * 0.92,       L.neckY - 0.006 * S,      sa * L.rNeck * 0.92],
      [ca * L.rSkirtBot * 0.56,   L.neckY - L.skirtH * 0.34, sa * L.rSkirtBot * 0.56],
      [ca * L.rSkirtBot * 0.86,   L.neckY - L.skirtH * 0.68, sa * L.rSkirtBot * 0.86],
      [ca * L.rSkirtBot * 1.02,   L.neckY - L.skirtH * 0.98, sa * L.rSkirtBot * 1.02]
    ];
    const pGeo = makeTaperedTube(pPts, [0.009 * S, 0.016 * S, 0.022 * S, 0.024 * S], 10, 8);
    const pMesh = makeMesh(`doll_skirt_pleat_${pi + 1}`, pGeo, matCloth);
    dollHost.add(pMesh);
    pGeo.dispose();
  }

  const hemRingGeo = new THREE.TorusGeometry(L.rSkirtBot * 0.985, 0.0085 * S, 8, 24);
  const hemRing = makeMesh('doll_skirt_hem_trim', hemRingGeo, matClothHem);
  hemRing.rotation.x = Math.PI / 2;
  hemRing.position.set(0, L.neckY - L.skirtH * 0.95, 0);
  dollHost.add(hemRing);
  hemRingGeo.dispose();

  // ---- 7. Optional Structure: Golden Suzu Bell, Ema Wish Plaque & Plinth Shoji Lantern ----
  if (hasBellAndLantern) {
    const bellGeo = makeLatheProfile([
      [0, -L.rBell], [L.rBell * 0.72, -L.rBell * 0.82], [L.rBell, -L.rBell * 0.12],
      [L.rBell * 0.96, L.rBell * 0.28], [L.rBell * 0.55, L.rBell * 0.88], [0, L.rBell]
    ], 14);
    const bellMesh = markNamedPart(makeMesh('doll_suzu_bell', bellGeo, matBrass));
    bellMesh.position.set(0, L.neckY - 0.024 * S, L.rNeck * 1.38);
    dollHost.add(bellMesh);
    bellGeo.dispose();

    const bellBandGeo = new THREE.TorusGeometry(L.rBell * 0.98, 0.0028 * S, 6, 14);
    const bellBand = makeMesh('doll_suzu_bell_band', bellBandGeo, matBrass);
    bellBand.rotation.x = Math.PI / 2;
    bellBand.position.set(0, L.neckY - 0.024 * S, L.rNeck * 1.38);
    dollHost.add(bellBand);
    bellBandGeo.dispose();

    // Mini Wooden Ema Wish Plaque on front-left of plinth
    const emaX = L.postX + 0.072 * S;
    const emaZ = 0.088 * S;
    const emaW = 0.098 * S;
    const emaH = 0.076 * S;
    const emaGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
      [-emaW * 0.5, -emaH * 0.45],
      [ emaW * 0.5, -emaH * 0.45],
      [ emaW * 0.5,  emaH * 0.18],
      [ 0,           emaH * 0.52],
      [-emaW * 0.5,  emaH * 0.18]
    ], 0.012 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }));
    const emaMesh = markNamedPart(makeMesh('plinth_ema_plaque', emaGeo, matWood));
    emaMesh.position.set(emaX, L.plinthH + emaH * 0.48, emaZ);
    emaMesh.rotation.set(-0.20, 0.28, 0);
    animGroup.add(emaMesh);
    emaGeo.dispose();

    makeStrutBetween('ema_easel_peg', [emaX - 0.006 * S, L.plinthH - 0.004 * S, emaZ - 0.032 * S], [emaX, L.plinthH + emaH * 0.42, emaZ - 0.004 * S], 0.0055 * S, matDarkWood, {
      embed: 0.005 * S, radialSeg: 6, parent: animGroup
    });

    const matEmaDecal = makeCanvasDecal('mat_ema_sun_decal', (ctx2d, w, h) => {
      ctx2d.clearRect(0, 0, w, h);
      ctx2d.strokeStyle = '#6B4527';
      ctx2d.lineWidth = 5;
      ctx2d.strokeRect(10, 14, w - 20, h - 24);
      ctx2d.fillStyle = '#D94336';
      ctx2d.beginPath();
      ctx2d.arc(w * 0.34, h * 0.54, 24, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.strokeStyle = '#E89B3C';
      ctx2d.lineWidth = 4;
      for (let ri = 0; ri < 8; ri++) {
        const a = (ri / 8) * Math.PI * 2;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.34 + Math.cos(a) * 30, h * 0.54 + Math.sin(a) * 30);
        ctx2d.lineTo(w * 0.34 + Math.cos(a) * 40, h * 0.54 + Math.sin(a) * 40);
        ctx2d.stroke();
      }
      ctx2d.fillStyle = '#4A2E1A';
      ctx2d.font = 'bold 34px serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('SUNNY', w * 0.72, h * 0.55, w * 0.42);
    }, { width: 256, height: 160, roughness: 0.68, metalness: 0.02 });
    mountSurfaceDecal('ema_sun_motif', emaMesh, matEmaDecal, [emaW * 0.80, emaH * 0.56], {
      face: '+z',
      offsetUV: [0, -0.004 * S],
      surfaceOffset: 0.0038 * S,
      parent: animGroup
    });

    // Mini Shoji Table Lantern on right-rear of plinth (NightMode hero glow)
    const lanX = 0.155 * S;
    const lanZ = -0.055 * S;
    const lanW = 0.080 * S;
    const lanH = 0.105 * S;

    const lanBaseGeo = makeRoundedBox(lanW * 1.14, 0.018 * S, lanW * 1.14, 0.004 * S, { segments: 1, smoothness: 2.5 });
    const lanBase = markNamedPart(makeMesh('plinth_lantern_base', lanBaseGeo, matDarkWood));
    lanBase.position.set(lanX, L.plinthH + 0.007 * S, lanZ);
    animGroup.add(lanBase);
    lanBaseGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [lanX, L.plinthH + 0.016 * S + lanH * 0.48, lanZ], {
      role: 'energy_core',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [-180, 180] }
    }));
    const lanCoreGeo = makeRoundedBox(lanW * 0.76, lanH * 0.86, lanW * 0.76, 0.008 * S, { segments: 2, smoothness: 2.2 });
    const lanCore = markNamedPart(makeMesh('plinth_lantern_core', lanCoreGeo, matLanternCore, false));
    corePivot.add(lanCore);
    lanCoreGeo.dispose();

    const postBarGeo = makeRoundedBox(0.009 * S, lanH, 0.009 * S, 0.002 * S, { segments: 1, smoothness: 2.6 });
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const bar = makeMesh(`lantern_mullion_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, postBarGeo, matDarkWood);
        bar.position.set(lanX + sx * lanW * 0.42, L.plinthH + 0.016 * S + lanH * 0.5, lanZ + sz * lanW * 0.42);
        animGroup.add(bar);
      }
    }
    postBarGeo.dispose();

    const lanRoofGeo = makeFlaredRoof(lanW * 1.42, 0.036 * S, lanW * 1.42, 0.009 * S, 0.008 * S, { ridgeAxis: 'x' });
    const lanRoof = markNamedPart(makeMesh('plinth_lantern_roof', lanRoofGeo, matDarkWood));
    lanRoof.position.set(lanX, L.plinthH + 0.016 * S + lanH, lanZ);
    animGroup.add(lanRoof);
    lanRoofGeo.dispose();

    const finialGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
    const finial = makeMesh('plinth_lantern_finial', finialGeo, matBrass);
    finial.position.set(lanX, L.plinthH + 0.016 * S + lanH + 0.042 * S, lanZ);
    animGroup.add(finial);
    finialGeo.dispose();
  }

  // ---- 8. Sockets & Colliders ----
  addSocket('slot_1', animGroup, [0.14 * S, L.plinthH, 0.08 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.beamY + L.beamH * 0.5, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider([plinthFoot, plinthTop, postMesh, beamMesh], {
    name: 'col_stand_frame',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([headMesh, skirtMesh], {
    name: 'col_doll_body',
    type: 'capsule',
    parentNode: dollSwayPivot,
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