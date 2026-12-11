// Asset: broom | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Stylized Artisan Wooden Broom with Sculpted Straw Tufts, Leather Grip, Charm Gem & Optional Companion Dustpan
// Archetype: interactive_prop | Rig: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'broom',
  name: 'Stylized Artisan Broom',
  pack: 'crafting_resource',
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
  affordances: ['placeable_floor', 'handheld_tool_prop', 'customizable_colorway', 'cleaning_prop'],
  sceneTags: ['broom', 'cleaning', 'tool', 'household', 'artisan', 'wood', 'straw', 'cottage', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    grip: 'Mid-handle leather grip point for character hands or wall hook mounting',
    top_stack: 'Top finial hanging loop for charm or ceiling hook attachment',
    slot_1: 'Floor-level side companion slot beside bristle head for small cleaning props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'golden_straw',
      options: ['golden_straw', 'cottage_hearth', 'arcane_twilight']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    handleHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.28,
      min: 0.95,
      max: 1.55,
      step: 0.05
    },
    hasDustpanAndRibbon: {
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
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Artisan Straw Broom',
      values: { colorway: 'golden_straw', accentColor: '', handleHeight: 1.28, hasDustpanAndRibbon: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Hearth Sweeper',
      values: { colorway: 'cottage_hearth', accentColor: '', handleHeight: 0.95, hasDustpanAndRibbon: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Tall Workshop Broom',
      values: { colorway: 'golden_straw', accentColor: '#D4A24C', handleHeight: 1.55, hasDustpanAndRibbon: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Arcane Twilight Broom',
      values: { colorway: 'arcane_twilight', accentColor: '#00E5FF', handleHeight: 1.35, hasDustpanAndRibbon: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Bare Cottage Broom',
      values: { colorway: 'cottage_hearth', accentColor: '#C93B4B', handleHeight: 1.15, hasDustpanAndRibbon: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'wooden_mop_bucket',
    'vintage_metal_dustpan',
    'feather_duster_prop',
    'cottage_wall_hook_rack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight, wrapRibbonOnSurface,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['golden_straw', 'cottage_hearth', 'arcane_twilight'], 'golden_straw');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const handleHeight = clamp(options.handleHeight, 0.95, 1.55, 1.28);
  const hasDustpanAndRibbon = options.hasDustpanAndRibbon !== undefined ? Boolean(options.hasDustpanAndRibbon) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, handleHeight, hasDustpanAndRibbon, nightMode, scale: scaleVal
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
    golden_straw: {
      wood: '#9C6B3F',
      straw: '#DFB968',
      strawDark: '#C29645',
      twine: '#A66F38',
      leather: '#5A3A22',
      metal: '#D4A24C',
      iron: '#424A56',
      ribbon: '#C93B4B',
      gem: '#FF9E2C'
    },
    cottage_hearth: {
      wood: '#6E4726',
      straw: '#D4B06A',
      strawDark: '#A88242',
      twine: '#8B5A32',
      leather: '#4A2E1B',
      metal: '#B8C4D0',
      iron: '#3A414A',
      ribbon: '#3B8C5A',
      gem: '#FF9E2C'
    },
    arcane_twilight: {
      wood: '#4B3A5A',
      straw: '#C9A86A',
      strawDark: '#9A7948',
      twine: '#6A4C82',
      leather: '#352642',
      metal: '#D4A24C',
      iron: '#2E3342',
      ribbon: '#2F6FD6',
      gem: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.golden_straw;
  const gemHex = resolveHex(accentColor, pal.gem);
  const ribbonHex = resolveHex(accentColor, pal.ribbon);

  const S = scaleVal;
  const totalH = handleHeight * S;
  const bristleH = 0.34 * S;
  const rFanBot = 0.145 * S;
  const rFanMid = 0.112 * S;
  const rShoulder = 0.056 * S;
  const rNeck = 0.028 * S;
  const fanDepthRatio = 0.36;
  const collarBotY = bristleH - 0.024 * S;
  const collarTopY = bristleH + 0.056 * S;
  const rHandle = 0.021 * S;
  const rGrip = 0.025 * S;
  const gripY = bristleH + (totalH - bristleH) * 0.52;
  const gripLen = 0.24 * S;
  const finialH = 0.052 * S;
  const rFinial = 0.027 * S;
  const dustpanW = 0.22 * S;
  const dustpanD = 0.20 * S;
  const dustpanH = 0.052 * S;
  const dustpanX = rFanBot + dustpanW * 0.5 + 0.032 * S;

  const L = strictLayout({
    S, totalH, bristleH, rFanBot, rFanMid, rShoulder, rNeck, fanDepthRatio,
    collarBotY, collarTopY, rHandle, rGrip, gripY, gripLen, finialH, rFinial,
    dustpanW, dustpanD, dustpanH, dustpanX, hasDustpanAndRibbon
  });

  const matWood = makeMat('mat_broom_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.03, weathering: roleProfile.weatheringPreset
  });
  const matStraw = makeMat('mat_broom_straw', 'cloth_accent', {
    color: pal.straw, roughness: 0.86, metalness: 0.02, microTexture: true, microKind: 'woven_basket'
  });
  const matStrawDark = makeMat('mat_broom_straw_dark', 'cloth_accent', {
    color: pal.strawDark, roughness: 0.90, metalness: 0.02, microTexture: true, microKind: 'woven_basket'
  });
  const matTwine = makeMat('mat_broom_twine', 'secondary_trim', {
    color: pal.twine, roughness: 0.82, metalness: 0.02, microTexture: true, microKind: 'woven_basket'
  });
  const matLeather = makeMat('mat_broom_leather', 'secondary_trim', {
    color: pal.leather, roughness: 0.70, metalness: 0.03, microTexture: true, microKind: 'leather'
  });
  const matMetal = makeMat('mat_broom_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_broom_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matRibbon = makeMat('mat_broom_ribbon', 'cloth_accent', {
    color: ribbonHex, roughness: 0.68, metalness: 0.02, microTexture: true, microKind: 'cloth_fold'
  });
  const matRubber = makeMat('mat_broom_rubber', 'primary_surface', {
    color: '#2E333B', roughness: 0.84, metalness: 0.02, microTexture: true, microKind: 'rubber'
  });
  const matGem = makeMat('mat_broom_gem', 'emissive_core', {
    color: gemHex, roughness: 0.12, metalness: 0.15,
    emissive: gemHex, emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.16,
    nightEmissive: gemHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.golden_straw;
    const gHex = rHex(applied.accentColor, p.gem);
    const rbHex = rHex(applied.accentColor, p.ribbon);
    if (matByName.mat_broom_wood) matByName.mat_broom_wood.color.set(p.wood);
    if (matByName.mat_broom_straw) matByName.mat_broom_straw.color.set(p.straw);
    if (matByName.mat_broom_straw_dark) matByName.mat_broom_straw_dark.color.set(p.strawDark);
    if (matByName.mat_broom_twine) matByName.mat_broom_twine.color.set(p.twine);
    if (matByName.mat_broom_leather) matByName.mat_broom_leather.color.set(p.leather);
    if (matByName.mat_broom_metal) matByName.mat_broom_metal.color.set(p.metal);
    if (matByName.mat_broom_iron) matByName.mat_broom_iron.color.set(p.iron);
    if (matByName.mat_broom_ribbon) matByName.mat_broom_ribbon.color.set(rbHex);
    if (matByName.mat_broom_gem) {
      matByName.mat_broom_gem.color.set(gHex);
      setDayEmissive(matByName.mat_broom_gem, gHex, 0.16);
      setNightEmissive(matByName.mat_broom_gem, gHex, 1.35);
    }
  });

  const broomGroup = makeGroup('broom_assembly');
  animGroup.add(broomGroup);

  const coreGeo = makeLatheProfile([
    [0, 0],
    [L.rFanBot, 0],
    [L.rFanBot * 1.03, L.bristleH * 0.12],
    [L.rFanBot * 0.94, L.bristleH * 0.38],
    [L.rFanMid, L.bristleH * 0.58],
    [L.rShoulder * 1.24, L.bristleH * 0.78],
    [L.rShoulder, L.bristleH * 0.92],
    [L.rNeck, L.bristleH],
    [0, L.bristleH]
  ], lodSeg(22, 14), [1.0, 1.0, L.fanDepthRatio]);
  const coreMesh = markNamedPart(makeMesh('broom_bristle_core', coreGeo, matStraw));
  broomGroup.add(coreMesh);
  coreGeo.dispose();

  const tuftSpecs = [
    [-0.78, 0.86, 1], [-0.40, 0.96, 1], [0.0, 1.0, 1], [0.40, 0.96, 1], [0.78, 0.86, 1],
    [-0.78, 0.86, -1], [-0.40, 0.96, -1], [0.0, 1.0, -1], [0.40, 0.96, -1], [0.78, 0.86, -1]
  ];
  for (let i = 0; i < tuftSpecs.length; i++) {
    const [xFrac, zFrac, zSign] = tuftSpecs[i];
    const jitter = (rand() - 0.5) * 0.014 * S;
    const xBot = xFrac * L.rFanBot * 0.96 + jitter;
    const xMid = xFrac * L.rFanMid * 0.88 + jitter * 0.5;
    const xTop = xFrac * L.rShoulder * 0.65;
    const zBot = zSign * L.rFanBot * L.fanDepthRatio * zFrac * 0.82;
    const zMid = zSign * L.rFanMid * L.fanDepthRatio * zFrac * 0.85;
    const zTop = zSign * L.rShoulder * L.fanDepthRatio * 0.75;
    const rBot = 0.022 * S;
    const rTop = 0.013 * S;
    const tuftGeo = makeTaperedTube(
      [
        [xBot, 0.008 * S, zBot],
        [xMid, L.bristleH * 0.48, zMid],
        [xTop, L.bristleH * 0.88, zTop]
      ],
      [rBot, rBot * 0.86, rTop],
      6,
      6,
      { capEnds: true }
    );
    const tuftMesh = makeMesh(`broom_tuft_${i + 1}`, tuftGeo, i % 2 === 0 ? matStrawDark : matStraw);
    broomGroup.add(tuftMesh);
    tuftGeo.dispose();
  }

  const stitchHeights = [
    { y: L.bristleH * 0.54, rx: L.rFanMid * 1.06, rz: L.rFanMid * L.fanDepthRatio * 1.18 },
    { y: L.bristleH * 0.74, rx: L.rShoulder * 1.32, rz: L.rShoulder * L.fanDepthRatio * 1.44 }
  ];
  const bandSegs = lodSeg(20, 12);
  for (let bi = 0; bi < stitchHeights.length; bi++) {
    const sh = stitchHeights[bi];
    const ringPts = [];
    for (let k = 0; k < bandSegs; k++) {
      const a = (k / bandSegs) * Math.PI * 2;
      ringPts.push([Math.cos(a) * sh.rx, sh.y, Math.sin(a) * sh.rz]);
    }
    const bandGeo = makeTaperedTube(ringPts, 0.011 * S, bandSegs, 6, { closed: true, profile: 'strap', aspect: 0.72 });
    const bandMesh = markNamedPart(makeMesh(`broom_stitch_band_${bi + 1}`, bandGeo, matTwine));
    broomGroup.add(bandMesh);
    bandGeo.dispose();
  }

  const knotGeo = makeRoundedBox(0.026 * S, 0.072 * S, 0.016 * S, 0.006 * S, 1, 2.5);
  for (const [kTag, kz] of [['f', 1], ['b', -1]]) {
    const knot = makeMesh(`broom_stitch_knot_${kTag}`, knotGeo, matTwine);
    knot.position.set(0, L.bristleH * 0.64, kz * (L.rFanMid * L.fanDepthRatio * 1.06));
    broomGroup.add(knot);
  }
  knotGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.collarBotY],
    [L.rShoulder * 1.06, L.collarBotY],
    [L.rShoulder * 1.10, L.collarBotY + 0.014 * S],
    [L.rShoulder * 0.92, L.bristleH + 0.014 * S],
    [L.rNeck * 1.24, L.collarTopY - 0.012 * S],
    [L.rNeck * 1.14, L.collarTopY],
    [0, L.collarTopY]
  ], lodSeg(18, 12), [1.0, 1.0, 0.68]));
  const collarMesh = markNamedPart(makeMesh('broom_shoulder_cap', collarGeo, matMetal));
  broomGroup.add(collarMesh);
  collarGeo.dispose();

  const collarRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.collarTopY - 0.010 * S],
    [L.rNeck * 1.32, L.collarTopY - 0.010 * S],
    [L.rNeck * 1.32, L.collarTopY + 0.012 * S],
    [L.rHandle * 1.06, L.collarTopY + 0.018 * S],
    [0, L.collarTopY + 0.018 * S]
  ], lodSeg(16, 10)));
  const collarRingMesh = markNamedPart(makeMesh('broom_collar_ring', collarRingGeo, matIron));
  broomGroup.add(collarRingMesh);
  collarRingGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
  const rivetPositions = [
    [L.rShoulder * 1.04, L.collarBotY + 0.018 * S, 0],
    [-L.rShoulder * 1.04, L.collarBotY + 0.018 * S, 0],
    [0, L.collarBotY + 0.018 * S, L.rShoulder * 0.68 * 1.02],
    [0, L.collarBotY + 0.018 * S, -L.rShoulder * 0.68 * 1.02]
  ];
  for (let ri = 0; ri < rivetPositions.length; ri++) {
    const rv = makeMesh(`broom_collar_rivet_${ri + 1}`, rivetGeo, matIron);
    rv.position.set(rivetPositions[ri][0], rivetPositions[ri][1], rivetPositions[ri][2]);
    broomGroup.add(rv);
  }
  rivetGeo.dispose();

  const badgePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.044 * S, 0.012 * S, 0.005 * S, 1, 2.4));
  const badgePlate = makeMesh('broom_badge_plate', badgePlateGeo, matIron);
  badgePlate.position.set(0, L.bristleH + 0.008 * S, L.rShoulder * 0.68 * 0.88 + 0.004 * S);
  broomGroup.add(badgePlate);
  badgePlateGeo.dispose();

  const matCrestDecal = makeCanvasDecal('mat_broom_crest_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3E2B14';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.48, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.41, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#F2B83B';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('A', w * 0.5, h * 0.52, w * 0.64);
  }, { width: 128, height: 128, clipCircle: true, roughness: 0.34, metalness: 0.28 });
  mountSurfaceDecal('broom_collar_badge', badgePlate, matCrestDecal, [0.036 * S, 0.036 * S], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: broomGroup
  });

  const handleBotY = L.collarTopY - 0.020 * S;
  const handleTopY = L.totalH - L.finialH * 0.65;
  const handleGeo = makeLatheProfile([
    [0, handleBotY],
    [L.rHandle * 1.06, handleBotY],
    [L.rHandle * 0.96, handleBotY + (handleTopY - handleBotY) * 0.25],
    [L.rHandle * 1.05, L.gripY],
    [L.rHandle * 0.95, handleBotY + (handleTopY - handleBotY) * 0.80],
    [L.rHandle * 0.90, handleTopY],
    [0, handleTopY]
  ], lodSeg(16, 10));
  const handleMesh = markNamedPart(makeMesh('broom_handle_shaft', handleGeo, matWood));
  broomGroup.add(handleMesh);
  handleGeo.dispose();

  const gripBotY = L.gripY - L.gripLen * 0.5;
  const gripTopY = L.gripY + L.gripLen * 0.5;
  const gripWrapGeo = wrapRibbonOnSurface(L.rGrip, gripBotY, gripTopY, {
    turns: 5.5,
    samples: 32,
    thickness: 0.006 * S,
    width: 0.026 * S,
    embed: 0.002 * S,
    profile: 'strap'
  });
  const gripWrapMesh = markNamedPart(makeMesh('broom_grip_wrap', gripWrapGeo, matLeather));
  broomGroup.add(gripWrapMesh);
  gripWrapGeo.dispose();

  const gripRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.011 * S],
    [L.rGrip + 0.005 * S, -0.011 * S],
    [L.rGrip + 0.007 * S, 0],
    [L.rGrip + 0.005 * S, 0.011 * S],
    [0, 0.011 * S]
  ], lodSeg(14, 10)));
  const gripRingBot = makeMesh('broom_grip_ring_bot', gripRingGeo, matMetal);
  gripRingBot.position.set(0, gripBotY - 0.008 * S, 0);
  broomGroup.add(gripRingBot);
  const gripRingTop = makeMesh('broom_grip_ring_top', gripRingGeo, matMetal);
  gripRingTop.position.set(0, gripTopY + 0.008 * S, 0);
  broomGroup.add(gripRingTop);
  gripRingGeo.dispose();

  const finialBaseY = L.totalH - L.finialH;
  const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, finialBaseY],
    [L.rHandle * 1.12, finialBaseY],
    [L.rFinial, finialBaseY + L.finialH * 0.35],
    [L.rFinial * 0.92, finialBaseY + L.finialH * 0.72],
    [L.rFinial * 0.52, L.totalH],
    [0, L.totalH]
  ], lodSeg(16, 10)));
  const finialMesh = markNamedPart(makeMesh('broom_top_finial', finialGeo, matMetal));
  broomGroup.add(finialMesh);
  finialGeo.dispose();

  const hangRingGeo = new THREE.TorusGeometry(0.022 * S, 0.0055 * S, 8, 16);
  const hangRing = markNamedPart(makeMesh('broom_hang_ring', hangRingGeo, matIron));
  hangRing.position.set(0, L.totalH + 0.014 * S, 0);
  broomGroup.add(hangRing);
  hangRingGeo.dispose();

  const cordGeo = makeTaperedTube([
    [0, L.totalH + 0.032 * S, 0],
    [0.022 * S, L.totalH + 0.056 * S, 0.006 * S],
    [0, L.totalH + 0.072 * S, 0],
    [-0.022 * S, L.totalH + 0.056 * S, -0.006 * S],
    [0, L.totalH + 0.032 * S, 0]
  ], 0.0045 * S, 12, 6, { capEnds: true });
  const cordMesh = makeMesh('broom_hang_cord', cordGeo, matLeather);
  broomGroup.add(cordMesh);
  cordGeo.dispose();

  const charmAnchorA = [-L.rShoulder * 0.96, L.collarBotY + 0.016 * S, 0.012 * S];
  const charmAnchorB = [-L.rShoulder * 1.32, L.collarBotY - 0.034 * S, 0.024 * S];
  makeStrutBetween('broom_charm_link', charmAnchorA, charmAnchorB, 0.004 * S, matMetal, {
    embed: 0.008 * S, radialSeg: 6, parent: broomGroup
  });

  const bezelGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(0.019 * S, 0.005 * S, 8, 14));
  const charmBezel = makeMesh('broom_charm_bezel', bezelGeo, matMetal);
  charmBezel.position.set(charmAnchorB[0], charmAnchorB[1] - 0.012 * S, charmAnchorB[2]);
  broomGroup.add(charmBezel);
  bezelGeo.dispose();

  const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.017 * S, 0)));
  const charmGem = markNamedPart(makeMesh('broom_charm_gem', gemGeo, matGem, false));
  charmGem.position.set(charmAnchorB[0], charmAnchorB[1] - 0.012 * S, charmAnchorB[2]);
  charmGem.rotation.set(0.25, 0.65, 0.15);
  broomGroup.add(charmGem);
  gemGeo.dispose();

  if (L.hasDustpanAndRibbon) {
    const ribPts = [];
    const ribY = L.collarBotY + 0.006 * S;
    for (let k = 0; k < bandSegs; k++) {
      const a = (k / bandSegs) * Math.PI * 2;
      ribPts.push([Math.cos(a) * L.rShoulder * 1.15, ribY, Math.sin(a) * L.rShoulder * 0.78]);
    }
    const ribBandGeo = makeTaperedTube(ribPts, 0.010 * S, bandSegs, 6, { closed: true, profile: 'ribbon', aspect: 1.4 });
    const ribBand = markNamedPart(makeMesh('broom_ribbon_band', ribBandGeo, matRibbon));
    broomGroup.add(ribBand);
    ribBandGeo.dispose();

    const bowKnotGeo = makeRoundedBox(0.028 * S, 0.024 * S, 0.020 * S, 0.007 * S, 1, 2.4);
    const bowKnot = makeMesh('broom_ribbon_knot', bowKnotGeo, matRibbon);
    bowKnot.position.set(L.rShoulder * 0.92, ribY, L.rShoulder * 0.56);
    broomGroup.add(bowKnot);
    bowKnotGeo.dispose();

    const tailLGeo = makeTaperedTube([
      [L.rShoulder * 0.90, ribY, L.rShoulder * 0.58],
      [L.rShoulder * 1.12, ribY - 0.055 * S, L.rShoulder * 0.76],
      [L.rShoulder * 1.24, ribY - 0.125 * S, L.rShoulder * 0.68]
    ], [0.011 * S, 0.013 * S, 0.016 * S], 8, 6, { profile: 'ribbon', aspect: 0.42, capEnds: true });
    const tailL = makeMesh('broom_ribbon_tail_l', tailLGeo, matRibbon);
    broomGroup.add(tailL);
    tailLGeo.dispose();

    const tailRGeo = makeTaperedTube([
      [L.rShoulder * 0.86, ribY, L.rShoulder * 0.52],
      [L.rShoulder * 0.74, ribY - 0.062 * S, L.rShoulder * 0.86],
      [L.rShoulder * 0.64, ribY - 0.140 * S, L.rShoulder * 0.92]
    ], [0.011 * S, 0.013 * S, 0.015 * S], 8, 6, { profile: 'ribbon', aspect: 0.42, capEnds: true });
    const tailR = makeMesh('broom_ribbon_tail_r', tailRGeo, matRibbon);
    broomGroup.add(tailR);
    tailRGeo.dispose();

    const dustpanGroup = makeGroup('companion_dustpan');
    dustpanGroup.position.set(L.dustpanX, 0, 0.02 * S);
    dustpanGroup.rotation.y = -0.22;
    animGroup.add(dustpanGroup);

    const trayGeo = makeRecessedPanel(L.dustpanW, L.dustpanH, L.dustpanD, 0.016 * S, L.dustpanH * 0.74, 0.008 * S, { upAxis: '+y' });
    const trayMesh = markNamedPart(makeMesh('dustpan_tray', trayGeo, matIron));
    trayMesh.position.set(0, L.dustpanH * 0.5, 0);
    dustpanGroup.add(trayMesh);
    trayGeo.dispose();

    const lipGeo = makeRoundedBox(L.dustpanW + 0.004 * S, 0.012 * S, 0.022 * S, 0.004 * S, 1, 2.4);
    const lipMesh = makeMesh('dustpan_lip', lipGeo, matRubber);
    lipMesh.position.set(0, 0.006 * S, L.dustpanD * 0.5 + 0.004 * S);
    dustpanGroup.add(lipMesh);
    lipGeo.dispose();

    const dpHandleStart = [0, L.dustpanH * 0.72, -L.dustpanD * 0.5 + 0.008 * S];
    const dpHandleEnd = [0, L.dustpanH * 1.48, -L.dustpanD * 0.5 - 0.145 * S];
    makeStrutBetween('dustpan_neck', dpHandleStart, [0, L.dustpanH * 0.98, -L.dustpanD * 0.5 - 0.042 * S], 0.012 * S, matMetal, {
      embed: 0.008 * S, radialSeg: 8, parent: dustpanGroup
    });
    makeStrutBetween('dustpan_handle', [0, L.dustpanH * 0.94, -L.dustpanD * 0.5 - 0.036 * S], dpHandleEnd, [0.013 * S, 0.016 * S], matWood, {
      embed: 0.008 * S, radialSeg: 10, parent: dustpanGroup
    });

    const dpCapGeo = new THREE.SphereGeometry(0.0165 * S, 10, 8);
    const dpCap = makeMesh('dustpan_cap', dpCapGeo, matMetal);
    dpCap.position.set(dpHandleEnd[0], dpHandleEnd[1], dpHandleEnd[2]);
    dustpanGroup.add(dpCap);
    dpCapGeo.dispose();

    addAutoCollider(dustpanGroup, {
      name: 'col_dustpan',
      type: 'box',
      parentNode: animGroup,
      layer: 'prop'
    });
  }

  addSocket('grip', animGroup, [0, L.gripY, 0], [0, 0, 0], {
    provides: 'tool',
    accepts: ['vfx_trail']
  });
  addSocket('top_stack', animGroup, [0, L.totalH + 0.035 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [L.dustpanX, 0, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(broomGroup, {
    name: 'col_broom_body',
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