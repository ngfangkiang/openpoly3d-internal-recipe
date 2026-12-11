// Asset: cotton_boll_bundle | Pack: crafting_resource | OpenPoly3D V1.0 Recipe

export const meta = {
  id: 'cotton_boll_bundle',
  name: 'Cotton Boll Bundle',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.45,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'crafting_resource', 'customizable_colorway'],
  sceneTags: ['crafting', 'cotton', 'harvest', 'textile', 'bundle', 'farm', 'resource'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top crown of the cotton bundle for stacking small props or status markers',
    slot_1: 'Side waist tuck slot in the burlap wrap for harvest tools or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'natural_harvest',
      options: ['natural_harvest', 'bleached_linen', 'autumn_heirloom']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bundleGirth: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.75,
      max: 1.30,
      step: 0.05
    },
    hasHarvestTagAndShears: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasWovenTray: {
      type: 'boolean',
      group: 'structure',
      default: false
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
      label: 'Natural Harvest Sheaf',
      values: { colorway: 'natural_harvest', accentColor: '', bundleGirth: 1.0, hasHarvestTagAndShears: true, hasWovenTray: false, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Bleached Bunch',
      values: { colorway: 'bleached_linen', accentColor: '', bundleGirth: 0.78, hasHarvestTagAndShears: false, hasWovenTray: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Heirloom Harvest Tray',
      values: { colorway: 'autumn_heirloom', accentColor: '', bundleGirth: 1.25, hasHarvestTagAndShears: true, hasWovenTray: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Lantern-Lit Market Bundle',
      values: { colorway: 'natural_harvest', accentColor: '#FF9E2C', bundleGirth: 1.05, hasHarvestTagAndShears: true, hasWovenTray: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Basket Linen Sheaf',
      values: { colorway: 'bleached_linen', accentColor: '#3B8C5A', bundleGirth: 1.15, hasHarvestTagAndShears: false, hasWovenTray: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'linen_thread_spool',
    'wooden_harvest_basket',
    'raw_wool_bale',
    'shearing_hand_clippers'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeBeveledExtrude,
    makeSmoothBlob, makeImplicitBlob, makeRoundedBox, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['natural_harvest', 'bleached_linen', 'autumn_heirloom'], 'natural_harvest');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bundleGirth = clamp(options.bundleGirth, 0.75, 1.30, 1.0);
  const hasHarvestTagAndShears = options.hasHarvestTagAndShears !== undefined ? Boolean(options.hasHarvestTagAndShears) : true;
  const hasWovenTray = Boolean(options.hasWovenTray);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, bundleGirth, hasHarvestTagAndShears, hasWovenTray, nightMode, scale: scaleVal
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
    natural_harvest: {
      fluff: '#FAF5EB',
      fluffShade: '#EDE3D0',
      calyx: '#5C3B22',
      stem: '#7B5434',
      leaf: '#5A7B47',
      burlap: '#B89362',
      twine: '#CCA86E',
      wicker: '#9C6B3F',
      tagWood: '#D9B684',
      brass: '#D4A24C',
      iron: '#48515D',
      seal: '#C93B4B'
    },
    bleached_linen: {
      fluff: '#FFFFFF',
      fluffShade: '#EFF3F6',
      calyx: '#6A5340',
      stem: '#8C7055',
      leaf: '#688F6E',
      burlap: '#C7B89E',
      twine: '#D8C7A8',
      wicker: '#B28A5B',
      tagWood: '#E5D3B3',
      brass: '#DFB664',
      iron: '#56616E',
      seal: '#2F6FD6'
    },
    autumn_heirloom: {
      fluff: '#F7EBD7',
      fluffShade: '#E8D2B5',
      calyx: '#4D2C19',
      stem: '#684024',
      leaf: '#9E5C32',
      burlap: '#9E7347',
      twine: '#C29356',
      wicker: '#7F4E29',
      tagWood: '#C99B63',
      brass: '#D99B38',
      iron: '#3E434C',
      seal: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.natural_harvest;
  const sealHex = resolveHex(accentColor, pal.seal);

  const S = scaleVal;
  const G = bundleGirth;
  const trayH = hasWovenTray ? 0.072 * S : 0;
  const baseY = hasWovenTray ? 0.024 * S : 0;
  const bundleH = 0.78 * S;
  const waistY = baseY + 0.275 * S;
  const rWaist = 0.142 * S * G;
  const rBaseFoot = 0.192 * S * G;
  const rCrown = 0.270 * S * G;
  const rTray = 0.315 * S * G;
  const rBollBase = 0.078 * S * (0.85 + 0.15 * G);
  const L = strictLayout({
    S, G, trayH, baseY, bundleH, waistY, rWaist, rBaseFoot, rCrown, rTray, rBollBase
  });

  const matFluff = makeMat('mat_cotton_fluff', 'primary_surface', {
    color: pal.fluff, roughness: 0.90, metalness: 0.0,
    microTexture: true, microKind: 'cloth_fold', normalScale: 0.35,
    aoMode: 'warm', aoBottom: 0.78, aoTop: 1.04
  });
  const matFluffShade = makeMat('mat_cotton_fluff_shade', 'cloth_accent', {
    color: pal.fluffShade, roughness: 0.88, metalness: 0.0,
    microTexture: true, microKind: 'cloth_fold', normalScale: 0.35,
    aoMode: 'warm', aoBottom: 0.76, aoTop: 1.02
  });
  const matCalyx = makeMat('mat_calyx_pod', 'wood_natural', {
    color: pal.calyx, roughness: 0.78, metalness: 0.02,
    microTexture: true, microKind: 'bark', normalScale: 0.55
  });
  const matStem = makeMat('mat_stem_wood', 'wood_natural', {
    color: pal.stem, roughness: 0.74, metalness: 0.02,
    microTexture: true, microKind: 'bark', normalScale: 0.5
  });
  const matLeaf = makeMat('mat_leaf_dried', 'secondary_trim', {
    color: pal.leaf, roughness: 0.72, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold', normalScale: 0.4
  });
  const matBurlap = makeMat('mat_burlap_wrap', 'cloth_accent', {
    color: pal.burlap, roughness: 0.86, metalness: 0.0,
    microTexture: true, microKind: 'woven_basket', normalScale: 0.65
  });
  const matTwine = makeMat('mat_twine_rope', 'secondary_trim', {
    color: pal.twine, roughness: 0.82, metalness: 0.0,
    microTexture: true, microKind: 'cloth', normalScale: 0.5
  });
  const matWicker = makeMat('mat_wicker_tray', 'wood_natural', {
    color: pal.wicker, roughness: 0.74, metalness: 0.02,
    microTexture: true, microKind: 'woven_basket', normalScale: 0.7
  });
  const matTagWood = makeMat('mat_tag_wood', 'wood_natural', {
    color: pal.tagWood, roughness: 0.70, metalness: 0.02,
    microTexture: true, microKind: 'wood', normalScale: 0.35
  });
  const matBrass = makeMat('mat_metal_brass', 'metal_hardware', {
    color: pal.brass, roughness: Math.min(0.28, roleProfile.roughnessLadder.metal), metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_metal_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.86
  });
  const matSeal = makeMat('mat_wax_seal', 'emissive_core', {
    color: sealHex, roughness: 0.16, metalness: 0.10,
    emissive: sealHex, emissiveIntensity: nightMode ? 1.25 : 0.12,
    dayEmissive: sealHex, dayEmissiveIntensity: 0.12,
    nightEmissive: sealHex, nightEmissiveIntensity: 1.25,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.natural_harvest;
    const sHex = rHex(applied.accentColor, p.seal);
    if (matByName.mat_cotton_fluff) matByName.mat_cotton_fluff.color.set(p.fluff);
    if (matByName.mat_cotton_fluff_shade) matByName.mat_cotton_fluff_shade.color.set(p.fluffShade);
    if (matByName.mat_calyx_pod) matByName.mat_calyx_pod.color.set(p.calyx);
    if (matByName.mat_stem_wood) matByName.mat_stem_wood.color.set(p.stem);
    if (matByName.mat_leaf_dried) matByName.mat_leaf_dried.color.set(p.leaf);
    if (matByName.mat_burlap_wrap) matByName.mat_burlap_wrap.color.set(p.burlap);
    if (matByName.mat_twine_rope) matByName.mat_twine_rope.color.set(p.twine);
    if (matByName.mat_wicker_tray) matByName.mat_wicker_tray.color.set(p.wicker);
    if (matByName.mat_tag_wood) matByName.mat_tag_wood.color.set(p.tagWood);
    if (matByName.mat_metal_brass) matByName.mat_metal_brass.color.set(p.brass);
    if (matByName.mat_metal_iron) matByName.mat_metal_iron.color.set(p.iron);
    if (matByName.mat_wax_seal) {
      matByName.mat_wax_seal.color.set(sHex);
      setDayEmissive(matByName.mat_wax_seal, sHex, 0.12);
      setNightEmissive(matByName.mat_wax_seal, sHex, 1.25);
    }
  });

  if (hasWovenTray) {
    const trayGeo = makeLatheProfile([
      [0, 0],
      [L.rTray * 0.78, 0],
      [L.rTray * 0.88, L.trayH * 0.18],
      [L.rTray, L.trayH * 0.88],
      [L.rTray * 0.96, L.trayH],
      [L.rTray * 0.88, L.trayH],
      [L.rTray * 0.80, L.baseY + 0.004 * S],
      [0, L.baseY + 0.004 * S]
    ], 24);
    const trayMesh = markNamedPart(makeMesh('harvest_wicker_tray', trayGeo, matWicker));
    animGroup.add(trayMesh);
    trayGeo.dispose();

    const rimPts = [];
    for (let i = 0; i < 20; i++) {
      const a = (i / 20) * Math.PI * 2;
      rimPts.push([Math.cos(a) * L.rTray * 0.95, L.trayH, Math.sin(a) * L.rTray * 0.95]);
    }
    const rimGeo = makeTaperedTube(rimPts, 0.015 * S, 28, 8, { closed: true, profile: 'round' });
    animGroup.add(makeMesh('tray_rim_braid', rimGeo, matTwine));
    rimGeo.dispose();

    for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
      const hPts = [
        [sx * (L.rTray * 0.90), L.trayH - 0.012 * S, -0.055 * S],
        [sx * (L.rTray * 1.06), L.trayH + 0.032 * S, -0.030 * S],
        [sx * (L.rTray * 1.06), L.trayH + 0.032 * S, 0.030 * S],
        [sx * (L.rTray * 0.90), L.trayH - 0.012 * S, 0.055 * S]
      ];
      const hGeo = makeTaperedTube(hPts, [0.012 * S, 0.014 * S, 0.014 * S, 0.012 * S], 14, 7);
      animGroup.add(makeMesh(`tray_handle_${sideTag}`, hGeo, matTwine));
      hGeo.dispose();
    }
  }

  const coreGeo = makeLatheProfile([
    [0, L.baseY],
    [L.rBaseFoot * 0.76, L.baseY],
    [L.rBaseFoot * 0.72, L.baseY + 0.05 * S],
    [L.rWaist * 0.84, L.waistY],
    [L.rWaist * 1.04, L.waistY + 0.14 * S],
    [L.rWaist * 0.75, L.waistY + 0.24 * S],
    [0, L.waistY + 0.25 * S]
  ], 18);
  const coreMesh = markNamedPart(makeMesh('sheaf_stem_core', coreGeo, matStem));
  animGroup.add(coreMesh);
  coreGeo.dispose();

  const burlapGeo = makeLatheProfile([
    [0, L.waistY - 0.088 * S],
    [L.rWaist * 1.18, L.waistY - 0.088 * S],
    [L.rWaist * 1.24, L.waistY - 0.068 * S],
    [L.rWaist * 1.04, L.waistY],
    [L.rWaist * 1.28, L.waistY + 0.072 * S],
    [L.rWaist * 1.22, L.waistY + 0.094 * S],
    [L.rWaist * 1.08, L.waistY + 0.094 * S],
    [0, L.waistY + 0.082 * S]
  ], 22);
  const burlapMesh = markNamedPart(makeMesh('burlap_waist_collar', burlapGeo, matBurlap));
  animGroup.add(burlapMesh);
  burlapGeo.dispose();

  const backSeamGeo = makeRoundedBox(0.036 * S, 0.172 * S, 0.022 * S, 0.008 * S, 1, 2.4);
  const backSeam = makeMesh('burlap_back_seam', backSeamGeo, matBurlap);
  backSeam.position.set(0.015 * S, L.waistY + 0.002 * S, -L.rWaist * 1.08);
  backSeam.rotation.y = -0.14;
  animGroup.add(backSeam);
  backSeamGeo.dispose();

  const toggleGeo = makeTaperedTube(
    [[-0.048 * S, L.waistY + 0.006 * S, -L.rWaist * 1.16], [0, L.waistY, -L.rWaist * 1.22], [0.048 * S, L.waistY - 0.006 * S, -L.rWaist * 1.16]],
    [0.008 * S, 0.012 * S, 0.008 * S], 10, 7
  );
  animGroup.add(makeMesh('twine_back_toggle', toggleGeo, matStem));
  toggleGeo.dispose();

  for (let c = 0; c < 3; c++) {
    const cy = L.waistY + (c - 1) * 0.020 * S;
    const rCoil = L.rWaist * (1.07 + Math.abs(c - 1) * 0.035);
    const coilPts = [];
    for (let i = 0; i < 20; i++) {
      const a = (i / 20) * Math.PI * 2;
      const wobble = Math.sin(a * 2 + c * 1.4) * 0.004 * S;
      coilPts.push([Math.cos(a) * rCoil, cy + wobble, Math.sin(a) * rCoil]);
    }
    const coilGeo = makeTaperedTube(coilPts, 0.011 * S, 24, 7, { closed: true, profile: 'round' });
    animGroup.add(makeMesh(`twine_waist_coil_${c + 1}`, coilGeo, matTwine));
    coilGeo.dispose();
  }

  const knotGeo = makeSmoothBlob(0.026 * S, {
    wSeg: 10, hSeg: 8, amp: 0.12, freq: 3.0, scaleX: 1.25, scaleY: 0.85, scaleZ: 0.82, seed: 11
  });
  const knotMesh = markNamedPart(makeMesh('twine_front_knot', knotGeo, matTwine));
  knotMesh.position.set(0, L.waistY, L.rWaist * 1.10);
  animGroup.add(knotMesh);
  knotGeo.dispose();

  for (const [sideTag, sx, lenFactor] of [['l', 1, 0.12], ['r', -1, 0.145]]) {
    const tailPts = [
      [sx * 0.010 * S, L.waistY - 0.004 * S, L.rWaist * 1.12],
      [sx * 0.038 * S, L.waistY - 0.048 * S, L.rWaist * 1.22],
      [sx * 0.056 * S, L.waistY - lenFactor * S, L.rWaist * 1.26]
    ];
    const tailGeo = makeTaperedTube(tailPts, [0.009 * S, 0.008 * S, 0.005 * S], 10, 6);
    animGroup.add(makeMesh(`twine_tail_${sideTag}`, tailGeo, matTwine));
    tailGeo.dispose();
  }

  const sealBezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.006 * S],
    [0.028 * S, -0.006 * S],
    [0.030 * S, 0.005 * S],
    [0.024 * S, 0.009 * S],
    [0, 0.006 * S]
  ], 14));
  const sealBezel = markNamedPart(makeMesh('harvest_seal_bezel', sealBezelGeo, matBrass));
  sealBezel.rotation.x = Math.PI * 0.5;
  sealBezel.position.set(-0.044 * S, L.waistY + 0.006 * S, L.rWaist * 1.07);
  sealBezel.rotation.y = -0.26;
  animGroup.add(sealBezel);
  sealBezelGeo.dispose();

  const sealCoreGeo = makeSmoothBlob(0.020 * S, {
    wSeg: 10, hSeg: 8, amp: 0.06, freq: 2.5, scaleX: 1.0, scaleY: 1.0, scaleZ: 0.52, seed: 5
  });
  const sealCore = makeMesh('harvest_wax_seal', sealCoreGeo, matSeal, false);
  sealCore.position.set(-0.047 * S, L.waistY + 0.006 * S, L.rWaist * 1.07 + 0.009 * S);
  sealCore.rotation.y = -0.26;
  animGroup.add(sealCore);
  sealCoreGeo.dispose();

  const rLobe = L.rBollBase * 0.56;
  const offLobe = L.rBollBase * 0.42;
  const puffGeoA = makeImplicitBlob([
    { pos: [offLobe, 0.004 * S, offLobe], r: rLobe },
    { pos: [-offLobe, 0.008 * S, offLobe * 0.92], r: rLobe * 0.96 },
    { pos: [offLobe * 0.92, 0.006 * S, -offLobe], r: rLobe * 0.98 },
    { pos: [-offLobe, 0.002 * S, -offLobe * 0.95], r: rLobe * 0.94 },
    { pos: [0.003 * S, offLobe * 0.78, -0.002 * S], r: rLobe * 0.92 }
  ], { resolution: 14, blend: 0.024 * S, noiseAmp: 0.004 * S, noiseFreq: 8.5, creaseAO: 0.24, seed: 3 });

  const puffGeoB = makeImplicitBlob([
    { pos: [offLobe * 1.02, 0.006 * S, offLobe * 0.86], r: rLobe * 0.98 },
    { pos: [-offLobe * 0.94, 0.004 * S, offLobe * 1.02], r: rLobe * 0.94 },
    { pos: [offLobe * 0.88, 0.008 * S, -offLobe * 0.98], r: rLobe * 0.95 },
    { pos: [-offLobe * 0.98, 0.005 * S, -offLobe * 0.88], r: rLobe * 0.97 },
    { pos: [-0.004 * S, offLobe * 0.72, 0.004 * S], r: rLobe * 0.90 }
  ], { resolution: 14, blend: 0.024 * S, noiseAmp: 0.004 * S, noiseFreq: 9.0, creaseAO: 0.24, seed: 19 });

  const calyxPts = [];
  const rCalyxOut = L.rBollBase * 1.18;
  const rCalyxIn = L.rBollBase * 0.44;
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    const r = i % 2 === 0 ? rCalyxOut : rCalyxIn;
    calyxPts.push([Math.cos(a) * r, Math.sin(a) * r]);
  }
  const calyxStarGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    calyxPts, 0.016 * S, 0.004 * S, { axis: 'y', cornerRadius: 0.004 * S, bevelSegments: 1 }
  ));

  const calyxCupGeo = makeLatheProfile([
    [0, -0.028 * S],
    [0.014 * S, -0.026 * S],
    [L.rBollBase * 0.48, -0.006 * S],
    [L.rBollBase * 0.62, 0.010 * S],
    [0, 0.006 * S]
  ], 10);

  const bollSpecs = [
    { ang: 0.0, ringR: 0.0, topY: 0.735, puffScale: 1.14, tiltOut: 0.06, shade: false },
    { ang: 0.35, ringR: 0.48, topY: 0.665, puffScale: 1.04, tiltOut: 0.28, shade: true },
    { ang: 1.62, ringR: 0.50, topY: 0.680, puffScale: 1.02, tiltOut: 0.30, shade: false },
    { ang: 2.95, ringR: 0.46, topY: 0.650, puffScale: 1.00, tiltOut: 0.26, shade: true },
    { ang: 4.30, ringR: 0.48, topY: 0.670, puffScale: 1.05, tiltOut: 0.28, shade: false },
    { ang: 0.98, ringR: 0.88, topY: 0.555, puffScale: 0.96, tiltOut: 0.52, shade: false },
    { ang: 2.24, ringR: 0.90, topY: 0.545, puffScale: 0.94, tiltOut: 0.54, shade: true },
    { ang: 3.56, ringR: 0.86, topY: 0.560, puffScale: 0.96, tiltOut: 0.50, shade: false },
    { ang: 4.88, ringR: 0.92, topY: 0.540, puffScale: 0.95, tiltOut: 0.55, shade: true },
    { ang: 5.72, ringR: 0.84, topY: 0.575, puffScale: 0.98, tiltOut: 0.46, shade: false }
  ];

  for (let i = 0; i < bollSpecs.length; i++) {
    const spec = bollSpecs[i];
    const jitterAng = spec.ang + (rand() - 0.5) * 0.12;
    const cosA = Math.cos(jitterAng);
    const sinA = Math.sin(jitterAng);

    const botR = spec.ringR === 0 ? 0.015 * S : L.rBaseFoot * (0.64 + 0.30 * spec.ringR);
    const midR = spec.ringR === 0 ? 0.010 * S : L.rWaist * (0.48 + 0.44 * spec.ringR);
    const topR = L.rCrown * spec.ringR;
    const tipY = L.baseY + spec.topY * S;

    const stemPts = [
      [cosA * botR, L.baseY, sinA * botR],
      [cosA * midR, L.waistY, sinA * midR],
      [cosA * (midR * 0.45 + topR * 0.55), (L.waistY + tipY) * 0.52, sinA * (midR * 0.45 + topR * 0.55)],
      [cosA * topR, tipY, sinA * topR]
    ];
    const stemGeo = makeTaperedTube(stemPts, [0.013 * S, 0.011 * S, 0.010 * S, 0.008 * S], 12, 6);
    animGroup.add(makeMesh(`cotton_stem_${i + 1}`, stemGeo, matStem));
    stemGeo.dispose();

    const dirX = cosA * Math.sin(spec.tiltOut);
    const dirY = Math.cos(spec.tiltOut);
    const dirZ = sinA * Math.sin(spec.tiltOut);
    const qTilt = new THREE.Quaternion().setFromUnitVectors(
      new THREE.Vector3(0, 1, 0),
      new THREE.Vector3(dirX, dirY, dirZ).normalize()
    );
    const qSpin = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), jitterAng + i * 0.7);
    const qFinal = qTilt.clone().multiply(qSpin);

    const calyxCup = makeMesh(`boll_calyx_cup_${i + 1}`, calyxCupGeo, matCalyx);
    calyxCup.position.set(cosA * topR, tipY, sinA * topR);
    calyxCup.quaternion.copy(qFinal);
    calyxCup.scale.setScalar(spec.puffScale);
    animGroup.add(calyxCup);

    const calyxStar = makeMesh(`boll_calyx_star_${i + 1}`, calyxStarGeo, matCalyx);
    calyxStar.position.set(
      cosA * topR + dirX * 0.004 * S * spec.puffScale,
      tipY + dirY * 0.004 * S * spec.puffScale,
      sinA * topR + dirZ * 0.004 * S * spec.puffScale
    );
    calyxStar.quaternion.copy(qFinal);
    calyxStar.scale.setScalar(spec.puffScale);
    animGroup.add(calyxStar);

    const puffGeo = i % 2 === 0 ? puffGeoA : puffGeoB;
    const puffMat = spec.shade ? matFluffShade : matFluff;
    const puff = makeMesh(`cotton_boll_${i + 1}`, puffGeo, puffMat);
    if (i === 0) markNamedPart(puff);
    const lift = 0.036 * S * spec.puffScale;
    puff.position.set(
      cosA * topR + dirX * lift,
      tipY + dirY * lift,
      sinA * topR + dirZ * lift
    );
    puff.quaternion.copy(qFinal);
    puff.scale.setScalar(spec.puffScale);
    animGroup.add(puff);
  }
  puffGeoA.dispose();
  puffGeoB.dispose();
  calyxStarGeo.dispose();
  calyxCupGeo.dispose();

  const leafGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [0, 0],
    [0.032 * S, 0.022 * S],
    [0.044 * S, 0.058 * S],
    [0.018 * S, 0.092 * S],
    [0, 0.118 * S],
    [-0.018 * S, 0.092 * S],
    [-0.044 * S, 0.058 * S],
    [-0.032 * S, 0.022 * S]
  ], 0.008 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }));

  for (let li = 0; li < 6; li++) {
    const la = (li / 6) * Math.PI * 2 + 0.45;
    const leaf = makeMesh(`dried_cotton_leaf_${li + 1}`, leafGeo, matLeaf);
    const rLeafAnchor = L.rWaist * 1.10;
    leaf.position.set(
      Math.cos(la) * rLeafAnchor,
      L.waistY + (0.088 + (li % 2) * 0.024) * S,
      Math.sin(la) * rLeafAnchor
    );
    leaf.rotation.set(0.55 + (li % 2) * 0.14, -la + Math.PI * 0.5, (rand() - 0.5) * 0.25);
    animGroup.add(leaf);
  }
  leafGeo.dispose();

  if (hasHarvestTagAndShears) {
    const tagX = 0.068 * S * G;
    const tagY = L.waistY - 0.072 * S;
    const tagZ = L.rWaist * 1.24;

    const cordPts = [
      [0.014 * S, L.waistY - 0.004 * S, L.rWaist * 1.10],
      [tagX * 0.65, L.waistY - 0.018 * S, L.rWaist * 1.22],
      [tagX, tagY + 0.052 * S, tagZ]
    ];
    const cordGeo = makeTaperedTube(cordPts, 0.005 * S, 10, 6);
    animGroup.add(makeMesh('harvest_tag_cord', cordGeo, matTwine));
    cordGeo.dispose();

    const tagW = 0.112 * S;
    const tagH = 0.076 * S;
    const tagGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
      [-tagW * 0.5, -tagH * 0.5],
      [tagW * 0.5, -tagH * 0.5],
      [tagW * 0.5, tagH * 0.28],
      [tagW * 0.28, tagH * 0.5],
      [-tagW * 0.28, tagH * 0.5],
      [-tagW * 0.5, tagH * 0.28]
    ], 0.012 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }));
    const tagMesh = markNamedPart(makeMesh('harvest_grade_tag', tagGeo, matTagWood));
    tagMesh.position.set(tagX, tagY, tagZ);
    tagMesh.rotation.set(-0.14, 0.26, -0.14);
    animGroup.add(tagMesh);
    tagGeo.dispose();

    const eyeletGeo = new THREE.TorusGeometry(0.009 * S, 0.003 * S, 6, 12);
    const eyelet = makeMesh('harvest_tag_eyelet', eyeletGeo, matBrass);
    eyelet.position.set(0, tagH * 0.34, 0.006 * S);
    tagMesh.add(eyelet);
    eyeletGeo.dispose();

    const matTagDecal = makeCanvasDecal('mat_harvest_tag_decal', (ctx2d, w, h) => {
      ctx2d.clearRect(0, 0, w, h);
      ctx2d.strokeStyle = '#5C3B22';
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = '#4A2E19';
      ctx2d.font = 'bold 34px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('COTTON', w * 0.5, h * 0.38, w - 36);
      ctx2d.fillStyle = '#8A562C';
      ctx2d.font = 'bold 22px sans-serif';
      ctx2d.fillText('GRADE A', w * 0.5, h * 0.72, w - 36);
    }, { width: 256, height: 128, roughness: 0.62, metalness: 0.02 });
    mountSurfaceDecal('harvest_tag_label', tagMesh, matTagDecal, [tagW * 0.84, tagH * 0.68], {
      face: '+z',
      offsetUV: [0, -0.006 * S],
      surfaceOffset: 0.0045 * S,
      parent: tagMesh
    });

    const shearsGroup = new THREE.Group();
    shearsGroup.name = 'tucked_harvest_shears';
    shearsGroup.position.set(-L.rWaist * 1.12, L.waistY + 0.015 * S, 0.036 * S);
    shearsGroup.rotation.set(0.18, -0.45, 0.36);
    animGroup.add(shearsGroup);

    const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
      [-0.010 * S, -0.020 * S],
      [0.012 * S, -0.020 * S],
      [0.014 * S, 0.068 * S],
      [0.002 * S, 0.128 * S],
      [-0.010 * S, 0.072 * S]
    ], 0.007 * S, 0.002 * S, { axis: 'z', cornerRadius: 0.002 * S, bevelSegments: 1 }));
    const bladeL = markNamedPart(makeMesh('shears_blade_l', bladeGeo, matIron));
    bladeL.position.set(-0.006 * S, 0.010 * S, 0.004 * S);
    bladeL.rotation.z = 0.09;
    shearsGroup.add(bladeL);

    const bladeR = makeMesh('shears_blade_r', bladeGeo, matIron);
    bladeR.position.set(0.006 * S, 0.010 * S, -0.004 * S);
    bladeR.rotation.z = -0.09;
    shearsGroup.add(bladeR);
    bladeGeo.dispose();

    const bowPts = [
      [-0.012 * S, -0.010 * S, 0.003 * S],
      [-0.030 * S, -0.078 * S, 0.002 * S],
      [0, -0.118 * S, 0],
      [0.030 * S, -0.078 * S, -0.002 * S],
      [0.012 * S, -0.010 * S, -0.003 * S]
    ];
    const bowGeo = makeTaperedTube(bowPts, [0.008 * S, 0.010 * S, 0.012 * S, 0.010 * S, 0.008 * S], 18, 7, { profile: 'strap' });
    shearsGroup.add(makeMesh('shears_spring_bow', bowGeo, matIron));
    bowGeo.dispose();

    const pinGeo = new THREE.CylinderGeometry(0.008 * S, 0.008 * S, 0.018 * S, 8);
    const pinMesh = makeMesh('shears_pivot_rivet', pinGeo, matBrass);
    pinMesh.rotation.x = Math.PI * 0.5;
    pinMesh.position.set(0, 0.010 * S, 0);
    shearsGroup.add(pinMesh);
    pinGeo.dispose();
  }

  addSocket('top_stack', animGroup, [0, L.baseY + L.bundleH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [-L.rWaist * 1.15, L.waistY + 0.02 * S, 0.036 * S], [0, -Math.PI * 0.5, 0], {
    accepts: ['tool', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_cotton_bundle',
    type: 'capsule',
    parentNode: animGroup,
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