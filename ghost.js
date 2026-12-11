// Asset: ghost | Pack: holiday | OpenPoly3D V1.0 Recipe
// Stylized Vinyl Chibi Floating Ghost with Spectral Mist Base, Swinging Brass Lantern & Modular Headgear
export const meta = {
  id: 'ghost',
  name: 'Stylized Floating Ghost',
  pack: 'holiday',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.55,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'holiday_decor', 'emissive_lantern', 'customizable_colorway'],
  sceneTags: ['holiday', 'halloween', 'ghost', 'spooky', 'lantern', 'vinyl', 'chibi', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Crown of ghost head for hats, halos, or floating status VFX',
    slot_1: 'Left ghost hand anchor for miniature props or holiday treats',
    slot_2: 'Front spectral mist plinth perch for small candles or pickups'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_sheet',
      options: ['classic_sheet', 'ectoplasm_mint', 'phantom_violet']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    ghostHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.12,
      min: 0.90,
      max: 1.40,
      step: 0.05
    },
    headgearStyle: {
      type: 'select',
      group: 'structure',
      default: 'witch_hat',
      options: ['witch_hat', 'iron_chain', 'classic_bare']
    },
    hasSpiritWisps: {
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
      label: 'Classic Witch-Hat Ghost',
      values: { colorway: 'classic_sheet', accentColor: '', ghostHeight: 1.12, headgearStyle: 'witch_hat', hasSpiritWisps: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Mini Classic Bedsheet Ghost',
      values: { colorway: 'classic_sheet', accentColor: '', ghostHeight: 0.90, headgearStyle: 'classic_bare', hasSpiritWisps: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Phantom Sorcerer',
      values: { colorway: 'phantom_violet', accentColor: '', ghostHeight: 1.40, headgearStyle: 'witch_hat', hasSpiritWisps: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Glowing Ectoplasm Haunt',
      values: { colorway: 'ectoplasm_mint', accentColor: '#00E5FF', ghostHeight: 1.15, headgearStyle: 'witch_hat', hasSpiritWisps: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Chained Poltergeist',
      values: { colorway: 'phantom_violet', accentColor: '#FF9E2C', ghostHeight: 1.20, headgearStyle: 'iron_chain', hasSpiritWisps: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'carved_jack_o_lantern',
    'haunted_gravestone_lamp',
    'witch_cauldron_brew',
    'spooky_iron_fence_gate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, lodSeg,
    makeBonePivot, mountPivotAtLocal, makeOffsetGroup,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeLoftSurface, makeTaperedTube,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeSkinnedTube, makeCanvasDecal, mountSurfaceDecal,
    inferSpatialPropRoleProfile, registerStyleUpdater,
    markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_sheet', 'ectoplasm_mint', 'phantom_violet'], 'classic_sheet');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const ghostHeight = clamp(options.ghostHeight, 0.90, 1.40, 1.12);
  const headgearStyle = pick(options.headgearStyle, ['witch_hat', 'iron_chain', 'classic_bare'], 'witch_hat');
  const hasSpiritWisps = options.hasSpiritWisps !== undefined ? Boolean(options.hasSpiritWisps) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.70, 1.40, 1.0);

  setAppliedOptions({
    colorway, accentColor, ghostHeight, headgearStyle, hasSpiritWisps, nightMode, scale: scaleVal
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
    classic_sheet:  { sheet: '#F4F1EA', mist: '#C5D9E6', hat: '#362E47', ribbon: '#E86F2C', stone: '#666E7C', brass: '#D4A24C', iron: '#3A414A', core: '#FF9E2C', pumpkin: '#E87424' },
    ectoplasm_mint: { sheet: '#DDF7EE', mist: '#8CE0CE', hat: '#263B45', ribbon: '#00B8D4', stone: '#54626C', brass: '#C9B15E', iron: '#323D45', core: '#00E5FF', pumpkin: '#D98A2B' },
    phantom_violet: { sheet: '#E8DDF7', mist: '#B29AE0', hat: '#2E1E42', ribbon: '#C93B6B', stone: '#5B566E', brass: '#DFAD52', iron: '#3B3447', core: '#FF3B6B', pumpkin: '#D9682B' }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_sheet;
  const coreHex = resolveHex(accentColor, pal.core);

  const S = scaleVal;
  const totalH = ghostHeight * S;
  const mistH = 0.16 * S;
  const rMist = 0.36 * S;
  const sheetBaseY = mistH * 0.62;
  const sheetH = totalH - sheetBaseY;
  const rHem = 0.30 * S;
  const rTorso = 0.24 * S;
  const rHead = 0.23 * S;
  const headCenterY = sheetH * 0.73;
  const eyeY = sheetH * 0.73;
  const rEye = 0.036 * S;
  const armY = sheetH * 0.54;
  const armLen = 0.22 * S;
  const rLantern = 0.072 * S;
  const lanternH = 0.155 * S;

  const L = strictLayout({
    S, totalH, mistH, rMist, sheetBaseY, sheetH,
    rHem, rTorso, rHead, headCenterY, eyeY, rEye,
    armY, armLen, rLantern, lanternH
  });

  const matSheet = makeMat('mat_ghost_sheet', 'cloth_accent', {
    color: pal.sheet, roughness: 0.62, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold', normalScale: 0.35,
    aoMode: 'cool', aoBottom: 0.78, aoTop: 1.02
  });
  const matMist = makeMat('mat_ghost_mist', 'primary_surface', {
    color: pal.mist, roughness: 0.78, metalness: 0.02,
    aoMode: 'cool', aoBottom: 0.74, aoTop: 1.0
  });
  const matHat = makeMat('mat_ghost_hat', 'secondary_trim', {
    color: pal.hat, roughness: 0.76, metalness: 0.02,
    microTexture: true, microKind: 'cloth', normalScale: 0.40,
    weathering: roleProfile.weatheringPreset
  });
  const matRibbon = makeMat('mat_ghost_ribbon', 'cloth_accent', {
    color: pal.ribbon, roughness: 0.66, metalness: 0.03
  });
  const matStone = makeMat('mat_ghost_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'stone', normalScale: 0.55
  });
  const matBrass = makeMat('mat_ghost_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_ghost_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matEye = makeMat('mat_ghost_eye', 'glass_clear', {
    color: '#171924', roughness: 0.08, metalness: 0.14
  });
  const matHighlight = makeMat('mat_ghost_highlight', 'glass_clear', {
    color: '#FFFFFF', roughness: 0.08, metalness: 0.04
  });
  const matBlush = makeMat('mat_ghost_blush', 'organic_skin', {
    color: '#FF8A80', roughness: 0.44, metalness: 0.02
  });
  const matTongue = makeMat('mat_ghost_tongue', 'organic_skin', {
    color: '#F26B7A', roughness: 0.42, metalness: 0.02
  });
  const matPumpkin = makeMat('mat_ghost_pumpkin', 'organic_skin', {
    color: pal.pumpkin, roughness: 0.54, metalness: 0.02
  });
  const matStem = makeMat('mat_ghost_stem', 'wood_natural', {
    color: '#4E6B38', roughness: 0.80, metalness: 0.02
  });
  const matGlass = makeMat('mat_ghost_glass', 'glass_clear', {
    color: '#CBEFFF', roughness: 0.10, metalness: 0.10,
    transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
  });
  const matCore = makeMat('mat_ghost_core', 'emissive_core', {
    color: coreHex, roughness: 0.14, metalness: 0.10,
    emissive: coreHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
    dayEmissive: coreHex, dayEmissiveIntensity: 0.28,
    nightEmissive: coreHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_sheet;
    const cHex = rHex(applied.accentColor, p.core);
    if (matByName.mat_ghost_sheet) matByName.mat_ghost_sheet.color.set(p.sheet);
    if (matByName.mat_ghost_mist) matByName.mat_ghost_mist.color.set(p.mist);
    if (matByName.mat_ghost_hat) matByName.mat_ghost_hat.color.set(p.hat);
    if (matByName.mat_ghost_ribbon) matByName.mat_ghost_ribbon.color.set(p.ribbon);
    if (matByName.mat_ghost_stone) matByName.mat_ghost_stone.color.set(p.stone);
    if (matByName.mat_ghost_brass) matByName.mat_ghost_brass.color.set(p.brass);
    if (matByName.mat_ghost_iron) matByName.mat_ghost_iron.color.set(p.iron);
    if (matByName.mat_ghost_pumpkin) matByName.mat_ghost_pumpkin.color.set(p.pumpkin);
    if (matByName.mat_ghost_core) {
      matByName.mat_ghost_core.color.set(cHex);
      setDayEmissive(matByName.mat_ghost_core, cHex, 0.28);
      setNightEmissive(matByName.mat_ghost_core, cHex, 1.45);
    }
  });

  // ---- 1. Grounded Spectral Mist Plinth & Diorama Pebbles (y = 0) ----
  const mistBaseGeo = makeLatheProfile([
    [0, 0],
    [L.rMist * 0.96, 0],
    [L.rMist * 1.02, L.mistH * 0.28],
    [L.rMist * 0.90, L.mistH * 0.68],
    [L.rMist * 0.68, L.mistH * 0.96],
    [0, L.mistH * 1.04]
  ], lodSeg(24, 14));
  const mistBase = markNamedPart(makeMesh('ghost_mist_base', mistBaseGeo, matMist));
  animGroup.add(mistBase);
  mistBaseGeo.dispose();

  const puffGeo = makeSmoothBlob(0.11 * S, { wSeg: 10, hSeg: 8, amp: 0.10, freq: 2.6, scaleX: 1.15, scaleY: 0.72, scaleZ: 1.1, seed: 11 });
  for (let i = 0; i < 6; i++) {
    const ang = (i / 6) * Math.PI * 2 + 0.35;
    const rad = L.rMist * (0.76 + (i % 2) * 0.08);
    const puff = makeMesh(`ghost_mist_puff_${i + 1}`, puffGeo, matMist);
    puff.position.set(Math.cos(ang) * rad, L.mistH * 0.44, Math.sin(ang) * rad);
    puff.rotation.set((rand() - 0.5) * 0.14, ang, (rand() - 0.5) * 0.14);
    animGroup.add(puff);
  }
  puffGeo.dispose();

  const pebbleGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.052 * S, {
    wSeg: 7, hSeg: 5, amp: 0.14, freq: 2.8, scaleX: 1.25, scaleY: 0.55, scaleZ: 0.95, seed: 23
  })));
  const pebblePlacements = [
    [-0.26 * S, 0.022 * S, 0.21 * S, 0.4],
    [0.29 * S, 0.020 * S, -0.16 * S, 1.7],
    [-0.18 * S, 0.024 * S, -0.28 * S, 2.5]
  ];
  for (const [idx, [px, py, pz, ry]] of pebblePlacements.entries()) {
    const peb = makeMesh(`ghost_plinth_stone_${idx + 1}`, pebbleGeo, matStone);
    peb.position.set(px, py, pz);
    peb.rotation.set(0.04, ry, -0.03);
    animGroup.add(peb);
  }
  pebbleGeo.dispose();

  // Miniature pumpkin accent nestled on front-left of mist plinth
  const pumpPts = [];
  const pumpSegs = 12;
  for (let i = 0; i <= pumpSegs; i++) {
    const a = (i / pumpSegs) * Math.PI * 2;
    const lobe = 1.0 + 0.08 * Math.cos(a * 6);
    pumpPts.push([Math.cos(a) * lobe, Math.sin(a) * lobe]);
  }
  const miniPumpGeo = makeLoftSurface(
    [[0, 0, 0], [0, 0.035 * S, 0], [0, 0.085 * S, 0], [0, 0.115 * S, 0]],
    [
      { t: 0.0, profile: pumpPts, scale: 0.036 * S },
      { t: 0.35, profile: pumpPts, scale: 0.068 * S },
      { t: 0.72, profile: pumpPts, scale: 0.062 * S },
      { t: 1.0, profile: pumpPts, scale: 0.026 * S }
    ],
    { tubularSeg: 10, radialSeg: 14, normalHint: [1, 0, 0], binormalHint: [0, 0, 1], smoothCapNormals: true }
  );
  const miniPump = markNamedPart(makeMesh('ghost_plinth_pumpkin', miniPumpGeo, matPumpkin));
  miniPump.position.set(0.24 * S, 0.015 * S, 0.22 * S);
  miniPump.rotation.set(0.06, -0.35, -0.08);
  animGroup.add(miniPump);
  miniPumpGeo.dispose();

  const stemGeo = makeTaperedTube(
    [[0, 0.105 * S, 0], [0.008 * S, 0.145 * S, -0.006 * S], [0.022 * S, 0.165 * S, -0.014 * S]],
    [0.012 * S, 0.009 * S, 0.005 * S], 6, 6
  );
  const miniStem = makeMesh('ghost_pumpkin_stem', stemGeo, matStem);
  miniPump.add(miniStem);
  stemGeo.dispose();

  // ---- 2. Main Floating Ghost Body Pivot (Zeroed Rest Pose + Idle Bobbing) ----
  const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.sheetBaseY, 0], {
    role: 'float_body',
    kind: 'rigid_pivot',
    order: 'YXZ',
    axes: ['x', 'y', 'z'],
    limitsDeg: { x: [-12, 12], y: [-25, 25], z: [-12, 12] },
    idleMotion: { bobAmpMeters: 0.045, bobHz: 0.85, swayAmpDeg: 4.5, swayHz: 0.55 }
  }));

  // Draped scalloped chibi ghost sheet via multi-station loft
  const makeScallopRing = (lobes, amp, segCount) => {
    const pts = [];
    for (let i = 0; i < segCount; i++) {
      const a = (i / segCount) * Math.PI * 2;
      const r = 1.0 + amp * Math.cos(a * lobes);
      pts.push([Math.cos(a) * r, Math.sin(a) * r]);
    }
    return pts;
  };
  const ringSeg = lodSeg(28, 16);
  const profHem = makeScallopRing(6, 0.13, ringSeg);
  const profLower = makeScallopRing(6, 0.09, ringSeg);
  const profWaist = makeScallopRing(6, 0.04, ringSeg);
  const profSmooth = makeScallopRing(6, 0.0, ringSeg);

  const sheetGeo = makeLoftSurface(
    [
      [0, 0, -0.015 * S],
      [0, L.sheetH * 0.22, -0.008 * S],
      [0, L.sheetH * 0.48, 0],
      [0, L.sheetH * 0.72, 0.008 * S],
      [0, L.sheetH * 0.89, 0.005 * S],
      [0, L.sheetH * 0.97, 0],
      [0, L.sheetH, 0]
    ],
    [
      { t: 0.0, profile: profHem, scaleX: L.rHem * 1.06, scaleY: L.rHem * 1.02 },
      { t: 0.22, profile: profLower, scaleX: L.rHem * 0.92, scaleY: L.rHem * 0.88 },
      { t: 0.48, profile: profWaist, scaleX: L.rTorso * 1.04, scaleY: L.rTorso * 0.98 },
      { t: 0.72, profile: profSmooth, scaleX: L.rHead * 1.02, scaleY: L.rHead * 0.98 },
      { t: 0.89, profile: profSmooth, scaleX: L.rHead * 0.74, scaleY: L.rHead * 0.72 },
      { t: 0.97, profile: profSmooth, scaleX: L.rHead * 0.34, scaleY: L.rHead * 0.33 },
      { t: 1.0, profile: profSmooth, scaleX: 0.014 * S, scaleY: 0.014 * S }
    ],
    {
      tubularSeg: lodSeg(26, 14),
      radialSeg: ringSeg,
      normalHint: [1, 0, 0],
      binormalHint: [0, 0, 1],
      smoothCapNormals: true
    }
  );
  const ghostBodyMesh = markNamedPart(makeMesh('ghost_sheet_body', sheetGeo, matSheet));
  bodyPivot.add(ghostBodyMesh);
  sheetGeo.dispose();

  // ---- 3. Skinned Curling Spectral Tail (Back-3/4 Silhouette Detail) ----
  const tailPivot = markNamedPart(makeBonePivot('tail_pivot', bodyPivot, [0, L.sheetH * 0.14, -L.rHem * 0.72], {
    role: 'tail_root',
    kind: 'rigid_pivot',
    order: 'YXZ',
    axes: ['x', 'y', 'z'],
    limitsDeg: { x: [-20, 20], y: [-35, 35], z: [-18, 18] }
  }));
  makeSkinnedTube(
    'ghost_tail',
    [
      [0, 0.02 * S, 0.06 * S],
      [0, -0.02 * S, -0.10 * S],
      [0.05 * S, 0.02 * S, -0.24 * S],
      [0.10 * S, 0.11 * S, -0.32 * S],
      [0.07 * S, 0.19 * S, -0.30 * S]
    ],
    [0.088 * S, 0.068 * S, 0.044 * S, 0.022 * S, 0.008 * S],
    matSheet,
    { boneCount: 3, bonePrefix: 'tail', parent: tailPivot, tubularSeg: 14, radialSeg: 10 }
  );

  // ---- 4. Kawaii Vinyl Facial Features (+Z Front) ----
  const eyeGeo = new THREE.SphereGeometry(L.rEye, lodSeg(14, 10), lodSeg(10, 8));
  const hiBigGeo = new THREE.SphereGeometry(L.rEye * 0.34, 8, 6);
  const hiSmallGeo = new THREE.SphereGeometry(L.rEye * 0.17, 8, 6);
  const blushGeo = new THREE.SphereGeometry(0.032 * S, 10, 8);

  const eyeZ = L.rHead * 0.92;
  const eyeSpacingX = L.rHead * 0.38;
  for (const [side, sx] of [['l', 1], ['r', -1]]) {
    const eye = markNamedPart(makeMesh(`ghost_eye_${side}`, eyeGeo, matEye, false));
    eye.scale.set(0.86, 1.18, 0.56);
    eye.position.set(sx * eyeSpacingX, L.eyeY, eyeZ);
    eye.rotation.y = sx * 0.28;
    eye.userData.aoOccluder = false;
    eye.userData.aoReceiver = false;
    bodyPivot.add(eye);

    const hiBig = makeMesh(`ghost_eye_hi_big_${side}`, hiBigGeo, matHighlight, false);
    hiBig.position.set(sx * 0.008 * S, 0.011 * S, L.rEye * 0.44);
    hiBig.userData.aoOccluder = false;
    eye.add(hiBig);

    const hiSmall = makeMesh(`ghost_eye_hi_small_${side}`, hiSmallGeo, matHighlight, false);
    hiSmall.position.set(-sx * 0.010 * S, -0.012 * S, L.rEye * 0.42);
    hiSmall.userData.aoOccluder = false;
    eye.add(hiSmall);

    const blush = makeMesh(`ghost_blush_${side}`, blushGeo, matBlush, false);
    blush.scale.set(1.25, 0.65, 0.38);
    blush.position.set(sx * (eyeSpacingX + 0.048 * S), L.eyeY - 0.048 * S, L.rHead * 0.85);
    blush.rotation.y = sx * 0.52;
    blush.userData.aoOccluder = false;
    bodyPivot.add(blush);
  }
  eyeGeo.dispose(); hiBigGeo.dispose(); hiSmallGeo.dispose(); blushGeo.dispose();

  const mouthGeo = new THREE.SphereGeometry(0.034 * S, 12, 10);
  const mouth = markNamedPart(makeMesh('ghost_mouth_cavity', mouthGeo, matEye, false));
  mouth.scale.set(0.92, 1.18, 0.44);
  mouth.position.set(0, L.eyeY - 0.068 * S, L.rHead * 0.94);
  mouth.userData.aoOccluder = false;
  bodyPivot.add(mouth);
  mouthGeo.dispose();

  const tongueGeo = new THREE.SphereGeometry(0.020 * S, 10, 8);
  const tongue = makeMesh('ghost_tongue', tongueGeo, matTongue, false);
  tongue.scale.set(1.0, 0.68, 0.55);
  tongue.position.set(0, -0.016 * S, 0.012 * S);
  tongue.userData.aoOccluder = false;
  mouth.add(tongue);
  tongueGeo.dispose();

  // Handmade stitched fabric patch decal on back-right sheet flank
  const matPatchDecal = makeCanvasDecal('mat_ghost_patch_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#D9CBB8';
    ctx2d.beginPath();
    ctx2d.roundRect(24, 24, w - 48, h - 48, 22);
    ctx2d.fill();
    ctx2d.strokeStyle = '#5A4A3E';
    ctx2d.lineWidth = 6;
    ctx2d.setLineDash([12, 10]);
    ctx2d.strokeRect(32, 32, w - 64, h - 64);
    ctx2d.setLineDash([]);
    ctx2d.fillStyle = '#6B5878';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.52, h * 0.5, 36, 0.4, Math.PI * 1.75);
    ctx2d.arc(w * 0.60, h * 0.46, 28, Math.PI * 1.65, 0.55, true);
    ctx2d.closePath();
    ctx2d.fill();
  }, { width: 256, height: 256, roughness: 0.72, metalness: 0.02 });
  mountSurfaceDecal('ghost_back_patch', ghostBodyMesh, matPatchDecal, [0.13 * S, 0.13 * S], {
    face: '-z',
    offsetUV: [0.04 * S, -0.04 * S],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: bodyPivot
  });

  // ---- 5. Stubby Reaching Ghost Arms (Zeroed Pivots + Offset Groups) ----
  const armL = markNamedPart(mountPivotAtLocal('arm_l_pivot', bodyPivot, [L.rTorso * 0.84, L.armY, 0.02 * S], {
    role: 'arm_l',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x', 'y', 'z'],
    limitsDeg: { x: [-45, 30], y: [-25, 25], z: [-20, 40] }
  }));
  const armLOffset = makeOffsetGroup(armL, 'arm_l_pose_offset', { rot: [-0.32, 0.25, 0.18] });
  const armLGeo = makeTaperedTube(
    [[-0.025 * S, 0, 0], [0.06 * S, 0.02 * S, 0.06 * S], [0.11 * S, 0.05 * S, L.armLen * 0.78]],
    [0.062 * S, 0.052 * S, 0.040 * S], 10, 10
  );
  const armLMesh = markNamedPart(makeMesh('ghost_arm_l', armLGeo, matSheet));
  armLOffset.add(armLMesh);
  armLGeo.dispose();

  const armR = markNamedPart(mountPivotAtLocal('arm_r_pivot', bodyPivot, [-L.rTorso * 0.84, L.armY, 0.02 * S], {
    role: 'arm_r',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x', 'y', 'z'],
    limitsDeg: { x: [-45, 30], y: [-25, 25], z: [-40, 20] }
  }));
  const armROffset = makeOffsetGroup(armR, 'arm_r_pose_offset', { rot: [-0.22, -0.18, -0.14] });
  const armRGeo = makeTaperedTube(
    [[0.025 * S, 0, 0], [-0.06 * S, 0.015 * S, 0.07 * S], [-0.11 * S, 0.03 * S, L.armLen * 0.82]],
    [0.062 * S, 0.052 * S, 0.040 * S], 10, 10
  );
  const armRMesh = markNamedPart(makeMesh('ghost_arm_r', armRGeo, matSheet));
  armROffset.add(armRMesh);
  armRGeo.dispose();

  // ---- 6. Swinging Brass Spectral Lantern on Right Hand ----
  const lanternPivot = markNamedPart(mountPivotAtLocal('lantern_pivot', armROffset, [-0.11 * S, 0.01 * S, L.armLen * 0.82], {
    role: 'lantern_pendulum',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x', 'z'],
    limitsDeg: { x: [-35, 35], z: [-35, 35] }
  }));
  const lanternOffset = makeOffsetGroup(lanternPivot, 'lantern_hang_offset', { rot: [0.22, 0.15, 0.12] });

  const bailRing = makeMesh('lantern_bail_ring', new THREE.TorusGeometry(0.024 * S, 0.006 * S, 8, 12), matBrass);
  bailRing.position.set(0, -0.018 * S, 0);
  lanternOffset.add(bailRing);

  const capY = -0.055 * S;
  const botY = capY - L.lanternH;
  const capGeo = makeLatheProfile([
    [0, 0.026 * S],
    [0.018 * S, 0.024 * S],
    [0.024 * S, 0.012 * S],
    [L.rLantern * 1.08, -0.012 * S],
    [L.rLantern * 1.12, -0.024 * S],
    [0, -0.024 * S]
  ], 10);
  const lanternCap = markNamedPart(makeMesh('lantern_cap', capGeo, matBrass));
  lanternCap.position.set(0, capY, 0);
  lanternOffset.add(lanternCap);
  capGeo.dispose();

  const baseGeo = makeLatheProfile([
    [0, 0.018 * S],
    [L.rLantern * 1.06, 0.018 * S],
    [L.rLantern * 0.96, -0.012 * S],
    [L.rLantern * 0.65, -0.024 * S],
    [0, -0.024 * S]
  ], 10);
  const lanternBase = makeMesh('lantern_base', baseGeo, matBrass);
  lanternBase.position.set(0, botY, 0);
  lanternOffset.add(lanternBase);
  baseGeo.dispose();

  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
    const sx = Math.cos(a) * L.rLantern * 0.94;
    const sz = Math.sin(a) * L.rLantern * 0.94;
    makeStrutBetween(
      `lantern_rib_${i + 1}`,
      [sx, capY - 0.016 * S, sz],
      [sx, botY + 0.012 * S, sz],
      0.0075 * S,
      matBrass,
      { embed: 0.008 * S, radialSeg: 6, parent: lanternOffset }
    );
  }

  const glassGeo = makeLatheProfile([
    [0, 0],
    [L.rLantern * 0.78, 0],
    [L.rLantern * 0.84, L.lanternH * 0.5],
    [L.rLantern * 0.78, L.lanternH - 0.032 * S],
    [0, L.lanternH - 0.032 * S]
  ], 12);
  const lanternGlass = makeMesh('lantern_glass', glassGeo, matGlass, false);
  lanternGlass.position.set(0, botY + 0.014 * S, 0);
  lanternGlass.renderOrder = 2;
  lanternOffset.add(lanternGlass);
  glassGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', lanternOffset, [0, (capY + botY) * 0.5, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0.008, bobHz: 1.4 }
  }));
  const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.034 * S, 0)));
  const coreMesh = markNamedPart(makeMesh('lantern_spectral_core', coreGeo, matCore, false));
  coreMesh.scale.set(0.82, 1.28, 0.82);
  corePivot.add(coreMesh);
  coreGeo.dispose();

  // ---- 7. Modular Headgear / Structure Variants ----
  let topSocketY = L.sheetH;
  if (headgearStyle === 'witch_hat') {
    const hatGroup = makeOffsetGroup(bodyPivot, 'ghost_witch_hat_offset', {
      rot: [-0.14, 0.12, -0.18],
      pos: [0.025 * S, L.sheetH - 0.045 * S, -0.01 * S]
    });

    const brimGeo = makeLatheProfile([
      [0, -0.012 * S],
      [L.rHead * 1.15, -0.012 * S],
      [L.rHead * 1.56, 0.008 * S],
      [L.rHead * 1.52, 0.024 * S],
      [L.rHead * 1.02, 0.018 * S],
      [0, 0.018 * S]
    ], lodSeg(24, 14));
    const brimMesh = markNamedPart(makeMesh('witch_hat_brim', brimGeo, matHat));
    hatGroup.add(brimMesh);
    brimGeo.dispose();

    const coneGeo = makeTaperedTube(
      [
        [0, 0.0, 0],
        [0.01 * S, 0.14 * S, -0.01 * S],
        [0.045 * S, 0.27 * S, -0.045 * S],
        [0.115 * S, 0.34 * S, -0.095 * S],
        [0.165 * S, 0.31 * S, -0.125 * S]
      ],
      [L.rHead * 0.82, L.rHead * 0.58, L.rHead * 0.34, L.rHead * 0.14, 0.016 * S],
      14, lodSeg(16, 10)
    );
    const coneMesh = markNamedPart(makeMesh('witch_hat_cone', coneGeo, matHat));
    hatGroup.add(coneMesh);
    coneGeo.dispose();

    const bandGeo = makeLatheProfile([
      [0, 0.012 * S],
      [L.rHead * 0.85, 0.012 * S],
      [L.rHead * 0.86, 0.036 * S],
      [L.rHead * 0.78, 0.072 * S],
      [0, 0.072 * S]
    ], lodSeg(20, 12));
    const bandMesh = makeMesh('witch_hat_band', bandGeo, matRibbon);
    hatGroup.add(bandMesh);
    bandGeo.dispose();

    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.062 * S, 0.022 * S, 0.008 * S, 1, 2.8));
    const buckleMesh = markNamedPart(makeMesh('witch_hat_buckle', buckleGeo, matBrass));
    buckleMesh.position.set(0, 0.046 * S, L.rHead * 0.82);
    hatGroup.add(buckleMesh);
    buckleGeo.dispose();

    topSocketY = L.sheetH + 0.28 * S;
  } else if (headgearStyle === 'iron_chain') {
    const collarGeo = new THREE.TorusGeometry(L.rTorso * 0.96, 0.022 * S, 8, 18);
    const collarMesh = markNamedPart(makeMesh('ghost_shackle_collar', collarGeo, matIron));
    collarMesh.rotation.x = Math.PI * 0.5 + 0.12;
    collarMesh.rotation.y = 0.14;
    collarMesh.position.set(0, L.sheetH * 0.56, 0.006 * S);
    bodyPivot.add(collarMesh);
    collarGeo.dispose();

    const linkGeo = new THREE.TorusGeometry(0.030 * S, 0.009 * S, 8, 12);
    for (let i = 0; i < 5; i++) {
      const link = makeMesh(`ghost_chain_link_${i + 1}`, linkGeo, matIron);
      link.position.set(
        0.13 * S + i * 0.018 * S,
        L.sheetH * 0.51 - i * 0.044 * S,
        L.rTorso * 0.92 + (i % 2) * 0.008 * S
      );
      link.rotation.set(0.18, i % 2 === 0 ? 0.2 : Math.PI * 0.5 + 0.2, -0.22);
      bodyPivot.add(link);
    }
    linkGeo.dispose();

    const padlockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, 0.072 * S, 0.032 * S, 0.010 * S, 1, 2.8));
    const padlock = markNamedPart(makeMesh('ghost_chain_padlock', padlockGeo, matBrass));
    padlock.position.set(0.21 * S, L.sheetH * 0.29, L.rTorso * 0.93);
    padlock.rotation.set(0.12, 0.35, -0.18);
    bodyPivot.add(padlock);
    padlockGeo.dispose();
  }

  // ---- 8. Orbiting Spectral Spirit Wisps (Structure Toggle) ----
  if (hasSpiritWisps) {
    const wispGeo = makeLatheProfile([
      [0, -0.028 * S],
      [0.026 * S, -0.018 * S],
      [0.032 * S, 0.004 * S],
      [0.020 * S, 0.034 * S],
      [0.007 * S, 0.062 * S],
      [0, 0.072 * S]
    ], 10);
    const wispCoords = [
      [0.34 * S, L.sheetH * 0.78, -0.12 * S, 1.0],
      [-0.36 * S, L.sheetH * 0.88, -0.18 * S, 0.82],
      [0.08 * S, L.sheetH * 0.44, -0.34 * S, 0.76]
    ];
    for (const [idx, [wx, wy, wz, ws]] of wispCoords.entries()) {
      const wisp = makeMesh(`ghost_spirit_wisp_${idx + 1}`, wispGeo, matCore, false);
      wisp.position.set(wx, wy, wz);
      wisp.scale.setScalar(ws);
      wisp.rotation.set(0.12, idx * 1.1, -0.15);
      wisp.userData.allowFloat = true;
      bodyPivot.add(wisp);
    }
    wispGeo.dispose();
  }

  // ---- 9. Sockets & Analytical Colliders ----
  addSocket('top_stack', bodyPivot, [0, topSocketY, 0], [0, 0, 0], {
    accepts: ['hat', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', armLOffset, [0.11 * S, 0.05 * S, L.armLen * 0.78], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_2', animGroup, [-0.22 * S, L.mistH * 0.72, 0.24 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_ghost_body',
    type: 'capsule',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(lanternOffset, {
    name: 'col_ghost_lantern',
    type: 'sphere',
    parentNode: lanternPivot,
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