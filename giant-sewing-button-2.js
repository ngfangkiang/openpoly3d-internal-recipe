// Asset: giant_sewing_button | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Sculpted vinyl-chibi giant sewing button with true through-holes, felt patch, cross-stitch yarn, and tailor needle
// Archetype: interactive_prop (#11) | Rig: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'giant_sewing_button',
  name: 'Giant Sewing Button',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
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
  affordances: ['placeable_floor', 'craft_prop', 'stepping_platform', 'customizable_colorway'],
  sceneTags: ['sewing', 'button', 'craft', 'tailor', 'diorama', 'miniature', 'cozy', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of the button dish for placing tiny props, pickups, or status VFX',
    slot_1: 'Front-left corner of the felt patch for placing small craft accessories or spools'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'coral_resin',
      options: ['coral_resin', 'amber_horn', 'mint_ceramic', 'royal_pearl']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    buttonRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.54,
      min: 0.38,
      max: 0.74,
      step: 0.04
    },
    holeCount: {
      type: 'select',
      group: 'structure',
      default: '4_hole',
      options: ['4_hole', '2_hole']
    },
    hasNeedleAndPins: {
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
      label: 'Coral Resin 4-Hole Button',
      values: { colorway: 'coral_resin', accentColor: '', buttonRadius: 0.54, holeCount: '4_hole', hasNeedleAndPins: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Mint 2-Hole Button',
      values: { colorway: 'mint_ceramic', accentColor: '', buttonRadius: 0.38, holeCount: '2_hole', hasNeedleAndPins: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Amber Tailor Button',
      values: { colorway: 'amber_horn', accentColor: '', buttonRadius: 0.74, holeCount: '4_hole', hasNeedleAndPins: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Luminous Royal Pearl Button',
      values: { colorway: 'royal_pearl', accentColor: '#00E5FF', buttonRadius: 0.58, holeCount: '4_hole', hasNeedleAndPins: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Amber 2-Hole Stitch',
      values: { colorway: 'amber_horn', accentColor: '#FF9E2C', buttonRadius: 0.62, holeCount: '2_hole', hasNeedleAndPins: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'giant_wooden_thread_spool',
    'tailor_pincushion_tomato',
    'vintage_brass_sewing_scissors',
    'coiled_measuring_tape_prop'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, lodSeg, strictLayout,
    makeGroup, makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, inferSpatialPropRoleProfile,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['coral_resin', 'amber_horn', 'mint_ceramic', 'royal_pearl'], 'coral_resin');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const buttonRadius = clamp(options.buttonRadius, 0.38, 0.74, 0.54);
  const holeCount = pick(options.holeCount, ['4_hole', '2_hole'], '4_hole');
  const hasNeedleAndPins = options.hasNeedleAndPins !== undefined ? Boolean(options.hasNeedleAndPins) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, buttonRadius, holeCount, hasNeedleAndPins, nightMode, scale: scaleVal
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
    coral_resin:  { body: '#D9535F', rim: '#F27983', felt: '#5C6D7E', yarn: '#FFF4DC', brass: '#D4A24C', steel: '#C2CDD8', gem: '#FF9E2C', labelBg: '#F6EBD4' },
    amber_horn:   { body: '#9E6234', rim: '#C98A4B', felt: '#3D5A4C', yarn: '#F4DFB6', brass: '#E2B04A', steel: '#B8C4D0', gem: '#FF6B4A', labelBg: '#EFE2C6' },
    mint_ceramic: { body: '#5CB89B', rim: '#8AD9BF', felt: '#4E586B', yarn: '#FFF6E5', brass: '#D9A74A', steel: '#C6D1DC', gem: '#FF5C8A', labelBg: '#F5EFE2' },
    royal_pearl:  { body: '#4569B8', rim: '#7A9CE6', felt: '#3C3F58', yarn: '#F8F0DC', brass: '#E4B854', steel: '#CCD6E2', gem: '#00E5FF', labelBg: '#EDE8DC' }
  };
  const pal = PALETTES[colorway] || PALETTES.coral_resin;
  const gemHex = resolveHex(accentColor, pal.gem);

  const S = scaleVal;
  const rBtn = buttonRadius * S;
  const btnH = 0.125 * S;
  const feltH = 0.044 * S;
  const feltHalfW = rBtn * 1.24;
  const feltHalfD = rBtn * 1.18;
  const btnBotY = feltH - 0.008 * S;
  const btnCenterY = btnBotY + btnH * 0.5;
  const btnTopY = btnBotY + btnH;
  const rRimTube = 0.036 * S;
  const rHole = rBtn * 0.112;
  const holeDist = rBtn * 0.30;
  const rThread = 0.028 * S;
  const archLift = 0.072 * S;
  const isFourHole = holeCount === '4_hole';
  const needleLen = rBtn * 1.55;
  const rNeedle = 0.022 * S;
  const rPinHead = 0.036 * S;

  const L = strictLayout({
    S, rBtn, btnH, feltH, feltHalfW, feltHalfD,
    btnBotY, btnCenterY, btnTopY, rRimTube, rHole, holeDist,
    rThread, archLift, isFourHole, needleLen, rNeedle, rPinHead
  });

  const smoothVal = roleProfile && roleProfile.smoothness ? clamp(roleProfile.smoothness, 2.15, 2.65, 2.35) : 2.35;

  const matFelt = makeMat('mat_felt_patch', 'cloth_accent', {
    color: pal.felt, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold', normalScale: 0.45
  });
  const matYarn = makeMat('mat_yarn_thread', 'cloth_accent', {
    color: pal.yarn, roughness: 0.84, metalness: 0.02,
    microTexture: true, microKind: 'woven_basket', normalScale: 0.55
  });
  const matButton = makeMat('mat_button_resin', 'primary_surface', {
    color: pal.body, roughness: 0.42, metalness: 0.04,
    clearcoat: 0.38, clearcoatRoughness: 0.20,
    aoMode: 'warm'
  });
  const matRim = makeMat('mat_button_rim', 'secondary_trim', {
    color: pal.rim, roughness: 0.36, metalness: 0.06,
    clearcoat: 0.32, clearcoatRoughness: 0.24
  });
  const matBrass = makeMat('mat_brass_eyelet', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matSteel = makeMat('mat_needle_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92
  });
  const matLabelCloth = makeMat('mat_label_cloth', 'cloth_accent', {
    color: pal.labelBg, roughness: 0.80, metalness: 0.02,
    microTexture: true, microKind: 'cloth'
  });
  const matGem = makeMat('mat_charm_gem', 'emissive_core', {
    color: gemHex, roughness: 0.12, metalness: 0.14,
    emissive: gemHex, emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.16,
    nightEmissive: gemHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.coral_resin;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_felt_patch) matByName.mat_felt_patch.color.set(p.felt);
    if (matByName.mat_yarn_thread) matByName.mat_yarn_thread.color.set(p.yarn);
    if (matByName.mat_button_resin) matByName.mat_button_resin.color.set(p.body);
    if (matByName.mat_button_rim) matByName.mat_button_rim.color.set(p.rim);
    if (matByName.mat_brass_eyelet) matByName.mat_brass_eyelet.color.set(p.brass);
    if (matByName.mat_needle_steel) matByName.mat_needle_steel.color.set(p.steel);
    if (matByName.mat_label_cloth) matByName.mat_label_cloth.color.set(p.labelBg);
    if (matByName.mat_charm_gem) {
      matByName.mat_charm_gem.color.set(gHex);
      setDayEmissive(matByName.mat_charm_gem, gHex, 0.16);
      setNightEmissive(matByName.mat_charm_gem, gHex, 1.35);
    }
  });

  // 1. Cozy Tailor's Felt Patch Plinth (sits flat at y = 0)
  const feltGeo = makeRoundedBox(L.feltHalfW * 2, L.feltH, L.feltHalfD * 2, 0.022 * S, 2, smoothVal);
  const feltMesh = markNamedPart(makeMesh('felt_patch_base', feltGeo, matFelt));
  feltMesh.position.set(0, L.feltH * 0.5, 0);
  animGroup.add(feltMesh);
  feltGeo.dispose();

  // Perimeter running stitches along the felt patch border (visible from all 4 views)
  const stitchY = L.feltH + 0.004 * S;
  const stitchLen = 0.095 * S;
  const stitchR = 0.011 * S;
  const stitchInset = 0.068 * S;
  const stitchCoords = [
    [-L.feltHalfW * 0.52, L.feltHalfD - stitchInset, 0],
    [L.feltHalfW * 0.12, L.feltHalfD - stitchInset, 0],
    [-L.feltHalfW * 0.45, -(L.feltHalfD - stitchInset), 0],
    [L.feltHalfW * 0.45, -(L.feltHalfD - stitchInset), 0],
    [-(L.feltHalfW - stitchInset), -L.feltHalfD * 0.42, Math.PI * 0.5],
    [-(L.feltHalfW - stitchInset), L.feltHalfD * 0.42, Math.PI * 0.5],
    [L.feltHalfW - stitchInset, -L.feltHalfD * 0.42, Math.PI * 0.5],
    [L.feltHalfW - stitchInset, L.feltHalfD * 0.36, Math.PI * 0.5]
  ];
  const stitchGeo = makeTaperedTube(
    [[-stitchLen * 0.5, -0.010 * S, 0], [-stitchLen * 0.25, 0.009 * S, 0], [stitchLen * 0.25, 0.009 * S, 0], [stitchLen * 0.5, -0.010 * S, 0]],
    stitchR, lodSeg(10, 6), lodSeg(8, 6)
  );
  for (const [idx, [sx, sz, rotY]] of stitchCoords.entries()) {
    const st = makeMesh(`felt_stitch_${idx + 1}`, stitchGeo, matYarn);
    st.position.set(sx, stitchY, sz);
    st.rotation.y = rotY + (rand() - 0.5) * 0.06;
    animGroup.add(st);
  }
  stitchGeo.dispose();

  // Woven Tailor's Cloth Label Tab + Maker's Mark Decal on front-right edge
  const labelW = 0.26 * S;
  const labelH = 0.022 * S;
  const labelD = 0.15 * S;
  const labelGeo = makeRoundedBox(labelW, labelH, labelD, 0.006 * S, 1, 2.4);
  const labelMesh = markNamedPart(makeMesh('tailor_label_tab', labelGeo, matLabelCloth));
  labelMesh.position.set(L.feltHalfW * 0.58, L.feltH * 0.52, L.feltHalfD + labelD * 0.30);
  labelMesh.rotation.y = -0.10;
  animGroup.add(labelMesh);
  labelGeo.dispose();

  const matLabelDecal = makeCanvasDecal('mat_tailor_label_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F6EBD4';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#9E6234';
    ctx2d.lineWidth = 6;
    ctx2d.setLineDash([10, 6]);
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.setLineDash([]);
    ctx2d.fillStyle = '#3B2C22';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('NO. 42', w * 0.5, h * 0.38, w - 36);
    ctx2d.fillStyle = '#A84A3E';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText('CRAFT CO.', w * 0.5, h * 0.70, w - 36);
  }, { width: 256, height: 128, roughness: 0.74, metalness: 0.02 });
  mountSurfaceDecal('tailor_label_decal', labelMesh, matLabelDecal, [labelW * 0.86, labelD * 0.76], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 2. Primary Giant Sewing Button Disc with True Beveled Through-Holes
  const outerSegs = lodSeg(36, 20);
  const holeSegs = lodSeg(14, 10);
  const outerPts = [];
  for (let i = 0; i < outerSegs; i++) {
    const a = (i / outerSegs) * Math.PI * 2;
    outerPts.push([Math.cos(a) * L.rBtn, Math.sin(a) * L.rBtn]);
  }

  const holeCenters = L.isFourHole
    ? [
        [-L.holeDist, -L.holeDist],
        [L.holeDist, -L.holeDist],
        [L.holeDist, L.holeDist],
        [-L.holeDist, L.holeDist]
      ]
    : [
        [-L.holeDist * 1.05, 0],
        [L.holeDist * 1.05, 0]
      ];

  const holePolys = holeCenters.map(([hx, hz]) => {
    const pts = [];
    for (let i = 0; i < holeSegs; i++) {
      const a = -(i / holeSegs) * Math.PI * 2;
      pts.push([hx + Math.cos(a) * L.rHole, hz + Math.sin(a) * L.rHole]);
    }
    return pts;
  });

  const discGeo = makeBeveledExtrude(outerPts, L.btnH * 0.76, L.btnH * 0.14, {
    axis: 'y',
    bevelSegments: 2,
    smoothBevel: true,
    bevelHighlight: 0.14,
    holes: holePolys
  });
  const buttonDisc = markNamedPart(makeMesh('button_disc_body', discGeo, matButton));
  buttonDisc.position.set(0, L.btnCenterY, 0);
  animGroup.add(buttonDisc);
  discGeo.dispose();

  // Raised Sculpted Top Rim & Bottom Lip Collars
  const makeRingPts = (rad, segs, yVal) => {
    const arr = [];
    for (let i = 0; i < segs; i++) {
      const a = (i / segs) * Math.PI * 2;
      arr.push([Math.cos(a) * rad, yVal, Math.sin(a) * rad]);
    }
    return arr;
  };
  const rimSegs = lodSeg(32, 18);
  const topRimGeo = bakeConvexEdgeHighlight(
    makeTaperedTube(makeRingPts(L.rBtn * 0.91, rimSegs, 0), L.rRimTube, rimSegs, lodSeg(12, 8), { closed: true, profile: 'round' })
  );
  const topRim = markNamedPart(makeMesh('button_top_rim', topRimGeo, matRim));
  topRim.position.set(0, L.btnTopY + L.rRimTube * 0.22, 0);
  animGroup.add(topRim);
  topRimGeo.dispose();

  const botRimGeo = makeTaperedTube(
    makeRingPts(L.rBtn * 0.93, rimSegs, 0), L.rRimTube * 0.72, rimSegs, lodSeg(10, 8), { closed: true, profile: 'round' }
  );
  const botRim = makeMesh('button_bot_rim', botRimGeo, matRim);
  botRim.position.set(0, L.btnBotY + L.rRimTube * 0.55, 0);
  animGroup.add(botRim);
  botRimGeo.dispose();

  // Secondary Brass Dish Inlay Ring + 8 Sculpted Rim Studs
  const inlayRingGeo = bakeConvexEdgeHighlight(
    makeTaperedTube(makeRingPts(L.rBtn * 0.74, rimSegs, 0), 0.012 * S, rimSegs, lodSeg(8, 6), { closed: true, profile: 'round' })
  );
  const inlayRing = markNamedPart(makeMesh('button_trim_ring', inlayRingGeo, matBrass));
  inlayRing.position.set(0, L.btnTopY + 0.005 * S, 0);
  animGroup.add(inlayRing);
  inlayRingGeo.dispose();

  const studGeo = new THREE.SphereGeometry(0.016 * S, 8, 6);
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
    const stud = makeMesh(`button_rim_stud_${i + 1}`, studGeo, matBrass);
    stud.position.set(Math.cos(a) * L.rBtn * 0.83, L.btnTopY + 0.011 * S, Math.sin(a) * L.rBtn * 0.83);
    stud.scale.set(1.0, 0.55, 1.0);
    animGroup.add(stud);
  }
  studGeo.dispose();

  // Brass Grommet Eyelets framing each through-hole
  const grommetGeo = new THREE.TorusGeometry(L.rHole * 1.06, 0.011 * S, 8, lodSeg(16, 10));
  for (const [hIdx, [hx, hz]] of holeCenters.entries()) {
    const grommet = makeMesh(`button_hole_grommet_${hIdx + 1}`, grommetGeo, matBrass);
    grommet.rotation.x = Math.PI * 0.5;
    grommet.position.set(hx, L.btnTopY + 0.005 * S, hz);
    animGroup.add(grommet);
  }
  grommetGeo.dispose();

  // 3. Chunky Braided Yarn Threading through the Holes
  const addThreadArch = (name, pA, pB, peakY, midShiftZ = 0) => {
    const midX = (pA[0] + pB[0]) * 0.5;
    const midZ = (pA[1] + pB[1]) * 0.5 + midShiftZ;
    const pts = [
      [pA[0], L.feltH * 0.45, pA[1]],
      [pA[0], L.btnTopY + 0.015 * S, pA[1]],
      [pA[0] * 0.62 + midX * 0.38, peakY - 0.012 * S, pA[1] * 0.62 + midZ * 0.38],
      [midX, peakY, midZ],
      [pB[0] * 0.62 + midX * 0.38, peakY - 0.012 * S, pB[1] * 0.62 + midZ * 0.38],
      [pB[0], L.btnTopY + 0.015 * S, pB[1]],
      [pB[0], L.feltH * 0.45, pB[1]]
    ];
    const tGeo = makeTaperedTube(pts, L.rThread, lodSeg(20, 12), lodSeg(10, 6), { profile: 'round' });
    const tMesh = markNamedPart(makeMesh(name, tGeo, matYarn));
    animGroup.add(tMesh);
    tGeo.dispose();
  };

  let charmTopY = L.btnTopY + L.archLift;
  if (L.isFourHole) {
    // Over-and-under X-cross stitch with vertical separation (zero clipping)
    addThreadArch('thread_stitch_1', holeCenters[0], holeCenters[2], L.btnTopY + L.archLift * 0.78);
    addThreadArch('thread_stitch_2', holeCenters[1], holeCenters[3], L.btnTopY + L.archLift * 1.38);
    charmTopY = L.btnTopY + L.archLift * 1.38 + L.rThread;
  } else {
    // Double parallel chunky bars for 2-hole button
    addThreadArch('thread_stitch_1', holeCenters[0], holeCenters[1], L.btnTopY + L.archLift * 1.05, -0.024 * S);
    addThreadArch('thread_stitch_2', holeCenters[0], holeCenters[1], L.btnTopY + L.archLift * 1.05, 0.024 * S);
    charmTopY = L.btnTopY + L.archLift * 1.05 + L.rThread;
  }

  // Central Stitch Clasp Knot + Localized Luminous Gem Charm (<= 10% night emissive)
  const knotGeo = makeSmoothBlob(0.042 * S, { wSeg: 10, hSeg: 8, amp: 0.08, freq: 3.0, scaleX: 1.15, scaleY: 0.72, scaleZ: 1.15, seed: 11 });
  const knotMesh = markNamedPart(makeMesh('thread_center_knot', knotGeo, matBrass));
  knotMesh.position.set(0, charmTopY - 0.008 * S, 0);
  animGroup.add(knotMesh);
  knotGeo.dispose();

  const charmGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.032 * S, 0)));
  const charmGem = markNamedPart(makeMesh('thread_charm_gem', charmGemGeo, matGem, false));
  charmGem.position.set(0, charmTopY + 0.018 * S, 0);
  charmGem.rotation.y = Math.PI * 0.25;
  animGroup.add(charmGem);
  charmGemGeo.dispose();

  // 4. Optional Giant Tailor's Sewing Needle, Trailing Yarn & Pearl Pins (hasNeedleAndPins)
  if (hasNeedleAndPins) {
    const needleGroup = makeGroup('giant_needle_assembly');
    const needleBaseX = L.rBtn * 0.92;
    const needleBaseZ = -L.rBtn * 0.56;
    needleGroup.position.set(needleBaseX, L.feltH * 0.48, needleBaseZ);
    needleGroup.rotation.set(0.28, -0.35, -0.44);
    animGroup.add(needleGroup);

    // Tapered Metallic Needle Shaft (watertight Lathe profile from sharp tip y=0 to eye collar)
    const shaftLen = L.needleLen * 0.80;
    const needleProfile = [
      [0, 0],
      [L.rNeedle * 0.18, shaftLen * 0.08],
      [L.rNeedle * 0.58, shaftLen * 0.26],
      [L.rNeedle * 0.95, shaftLen * 0.55],
      [L.rNeedle * 1.0, shaftLen * 0.92],
      [L.rNeedle * 1.18, shaftLen],
      [0, shaftLen]
    ];
    const shaftGeo = bakeConvexEdgeHighlight(makeLatheProfile(needleProfile, lodSeg(14, 10)));
    const shaftMesh = markNamedPart(makeMesh('giant_needle_shaft', shaftGeo, matSteel));
    needleGroup.add(shaftMesh);
    shaftGeo.dispose();

    // Sculpted Flattened Needle Eye with True Aperture
    const eyeLen = L.needleLen * 0.22;
    const eyeW = L.rNeedle * 1.65;
    const eyeOuter = [
      [-eyeW * 0.72, 0],
      [-eyeW, eyeLen * 0.35],
      [-eyeW * 0.85, eyeLen * 0.78],
      [0, eyeLen],
      [eyeW * 0.85, eyeLen * 0.78],
      [eyeW, eyeLen * 0.35],
      [eyeW * 0.72, 0]
    ];
    const eyeHole = [
      [-eyeW * 0.36, eyeLen * 0.20],
      [eyeW * 0.36, eyeLen * 0.20],
      [eyeW * 0.32, eyeLen * 0.74],
      [-eyeW * 0.32, eyeLen * 0.74]
    ];
    const eyeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(eyeOuter, L.rNeedle * 1.15, 0.005 * S, {
      axis: 'z',
      bevelSegments: 1,
      holes: [eyeHole]
    }));
    const eyeMesh = markNamedPart(makeMesh('giant_needle_eye', eyeGeo, matSteel));
    eyeMesh.position.set(0, shaftLen - 0.012 * S, 0);
    needleGroup.add(eyeMesh);
    eyeGeo.dispose();

    // Compute world-space needle eye center to route the trailing yarn cleanly through it
    needleGroup.updateMatrixWorld(true);
    const eyeCenterWorld = new THREE.Vector3(0, shaftLen + eyeLen * 0.44, 0).applyMatrix4(needleGroup.matrixWorld);
    const startHole = holeCenters[L.isFourHole ? 1 : 1];

    const tailPts = [
      [startHole[0], L.btnTopY + 0.025 * S, startHole[1]],
      [L.rBtn * 0.68, L.btnTopY + 0.075 * S, -L.rBtn * 0.24],
      [eyeCenterWorld.x * 0.82, eyeCenterWorld.y * 0.86, eyeCenterWorld.z * 0.78],
      [eyeCenterWorld.x, eyeCenterWorld.y, eyeCenterWorld.z],
      [eyeCenterWorld.x + 0.14 * S, eyeCenterWorld.y - 0.12 * S, eyeCenterWorld.z - 0.08 * S],
      [L.feltHalfW * 0.92, L.feltH + 0.03 * S, -L.feltHalfD * 0.22],
      [L.feltHalfW * 0.86, L.feltH + 0.016 * S, L.feltHalfD * 0.14]
    ];
    const tailGeo = makeTaperedTube(tailPts, L.rThread * 0.72, lodSeg(26, 16), lodSeg(8, 6), { profile: 'round' });
    const tailMesh = markNamedPart(makeMesh('trailing_yarn_tail', tailGeo, matYarn));
    animGroup.add(tailMesh);
    tailGeo.dispose();

    // Two Pearl-Head Tailor Pins planted in opposite felt corners for balanced silhouette
    const pinSpecs = [
      { id: 1, x: -L.feltHalfW * 0.78, z: -L.feltHalfD * 0.74, dx: -0.055 * S, dz: -0.045 * S, h: 0.25 * S, mat: matGem },
      { id: 2, x: -L.feltHalfW * 0.86, z: -L.feltHalfD * 0.48, dx: -0.075 * S, dz: 0.035 * S, h: 0.20 * S, mat: matRim }
    ];
    const pinHeadGeo = new THREE.SphereGeometry(L.rPinHead, lodSeg(12, 8), lodSeg(10, 6));
    for (const ps of pinSpecs) {
      const pBot = [ps.x, L.feltH * 0.35, ps.z];
      const pTop = [ps.x + ps.dx, L.feltH + ps.h, ps.z + ps.dz];
      makeStrutBetween(`tailor_pin_shaft_${ps.id}`, pBot, pTop, 0.008 * S, matSteel, {
        embedA: 0.012 * S, embedB: 0.015 * S, radialSeg: 8, parent: animGroup
      });
      const head = makeMesh(`tailor_pin_head_${ps.id}`, pinHeadGeo, ps.mat, ps.mat !== matGem);
      head.position.set(pTop[0], pTop[1], pTop[2]);
      animGroup.add(head);
    }
    pinHeadGeo.dispose();
  }

  // 5. Standard Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0, charmTopY + 0.045 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [-L.feltHalfW * 0.66, L.feltH, L.feltHalfD * 0.64], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_giant_button_body',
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