// Asset: green_cloth_bolt | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Stylized folded & rolled green cloth crafting bundle with turned oak dowel, leather straps, brass hardware, and optional tailor kit.

export const meta = {
  id: 'green_cloth_bolt',
  name: 'Green Cloth Bolt',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.48,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'crafting_material', 'collectible_pickup', 'customizable_colorway'],
  sceneTags: ['cloth', 'green_cloth', 'fabric', 'textile', 'crafting', 'resource', 'tailor', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top of the rolled cloth bolt for stacking folded garments or small sewing props',
    pickup_center: 'Center grab anchor for carrying or collecting the cloth bundle'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'emerald_linen',
      options: ['emerald_linen', 'forest_velvet', 'sage_cotton']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boltLength: {
      type: 'number',
      group: 'proportion',
      default: 0.74,
      min: 0.56,
      max: 0.92,
      step: 0.06
    },
    foldLayers: {
      type: 'number',
      group: 'structure',
      default: 3,
      min: 2,
      max: 4,
      step: 1
    },
    hasTailorKit: {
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Emerald Linen Bolt',
      values: { colorway: 'emerald_linen', accentColor: '', boltLength: 0.74, foldLayers: 3, hasTailorKit: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Sage Fold',
      values: { colorway: 'sage_cotton', accentColor: '', boltLength: 0.56, foldLayers: 2, hasTailorKit: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Tailor Stack',
      values: { colorway: 'forest_velvet', accentColor: '', boltLength: 0.92, foldLayers: 4, hasTailorKit: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Enchanted Weave Bundle',
      values: { colorway: 'forest_velvet', accentColor: '#00E5FF', boltLength: 0.78, foldLayers: 3, hasTailorKit: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Merchant Roll',
      values: { colorway: 'sage_cotton', accentColor: '#FF9E2C', boltLength: 0.86, foldLayers: 2, hasTailorKit: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'wooden_thread_spool',
    'tailor_brass_shears',
    'rolled_leather_hide',
    'artisan_weaving_loom'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeSubdividedSheet, makeBeveledExtrude, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['emerald_linen', 'forest_velvet', 'sage_cotton'], 'emerald_linen');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boltLength = clamp(options.boltLength, 0.56, 0.92, 0.74);
  const foldLayers = clampInt(options.foldLayers, 2, 4, 3);
  const hasTailorKit = options.hasTailorKit !== undefined ? Boolean(options.hasTailorKit) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, boltLength, foldLayers, hasTailorKit, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    emerald_linen: { cloth: '#3B8C5A', clothDark: '#276640', trim: '#F2E5C6', leather: '#5A3A22', wood: '#9C6B3F', brass: '#D4A24C', rune: '#FF9E2C' },
    forest_velvet: { cloth: '#2E6F40', clothDark: '#1E4D2C', trim: '#E6C98A', leather: '#472C1A', wood: '#7D512D', brass: '#E0B253', rune: '#38E8A8' },
    sage_cotton:   { cloth: '#56A846', clothDark: '#3A7D30', trim: '#FFF6E5', leather: '#6E4726', wood: '#AD7B4C', brass: '#C99A49', rune: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.emerald_linen;
  const runeHex = resolveHex(accentColor, pal.rune);

  const S = scaleVal;
  const stackW = boltLength * 0.88 * S;
  const stackD = 0.44 * S;
  const layerH = 0.068 * S;
  const layerStep = layerH * 0.92;
  const stackTopY = (foldLayers - 1) * layerStep + layerH;
  const boltLen = boltLength * S;
  const rBolt = 0.094 * S;
  const rDowel = 0.024 * S;
  const dowelHalfLen = boltLen * 0.5 + 0.062 * S;
  const zBolt = -stackD * 0.16;
  const yBolt = stackTopY + rBolt - 0.015 * S;
  const strapX = stackW * 0.30;
  const rSpool = 0.058 * S;
  const spoolH = 0.128 * S;
  const rSeal = 0.032 * S;

  const L = strictLayout({
    S, stackW, stackD, layerH, layerStep, stackTopY,
    boltLen, rBolt, rDowel, dowelHalfLen, zBolt, yBolt,
    strapX, rSpool, spoolH, rSeal, foldLayers, hasTailorKit
  });

  const matCloth = makeMat('mat_cloth_primary', 'cloth_accent', {
    color: pal.cloth, roughness: 0.84, metalness: 0.0, microKind: 'cloth_fold',
    aoMode: 'warm', weathering: roleProfile.weatheringPreset
  });
  const matClothDark = makeMat('mat_cloth_secondary', 'secondary_trim', {
    color: pal.clothDark, roughness: 0.88, metalness: 0.0, microKind: 'cloth', aoMode: 'warm'
  });
  const matTrim = makeMat('mat_cloth_trim', 'cloth_accent', {
    color: pal.trim, roughness: 0.78, metalness: 0.02, microKind: 'cloth', aoMode: 'warm'
  });
  const matLeather = makeMat('mat_leather_strap', 'primary_surface', {
    color: pal.leather, roughness: 0.68, metalness: 0.04, microKind: 'leather', aoMode: 'warm'
  });
  const matWood = makeMat('mat_wood_dowel', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.02, microKind: 'wood', aoMode: 'warm'
  });
  const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRune = makeMat('mat_rune_accent', 'emissive_core', {
    color: runeHex, roughness: 0.14, metalness: 0.12,
    emissive: runeHex, emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: runeHex, dayEmissiveIntensity: 0.16,
    nightEmissive: runeHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.emerald_linen;
    const rColor = rHex(applied.accentColor, p.rune);
    if (matByName.mat_cloth_primary) matByName.mat_cloth_primary.color.set(p.cloth);
    if (matByName.mat_cloth_secondary) matByName.mat_cloth_secondary.color.set(p.clothDark);
    if (matByName.mat_cloth_trim) matByName.mat_cloth_trim.color.set(p.trim);
    if (matByName.mat_leather_strap) matByName.mat_leather_strap.color.set(p.leather);
    if (matByName.mat_wood_dowel) matByName.mat_wood_dowel.color.set(p.wood);
    if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.brass);
    if (matByName.mat_rune_accent) {
      matByName.mat_rune_accent.color.set(rColor);
      setDayEmissive(matByName.mat_rune_accent, rColor, 0.16);
      setNightEmissive(matByName.mat_rune_accent, rColor, 1.35);
    }
  });

  // 1. Folded green cloth stack (primary base, flat bottom at y = 0)
  let topLayerMesh = null;
  for (let i = 0; i < L.foldLayers; i++) {
    const inset = i * 0.012 * S;
    const wLayer = L.stackW - inset * 2;
    const dLayer = L.stackD - inset * 1.6;
    const yLayer = i * L.layerStep + L.layerH * 0.5;
    const layerGeo = makeRoundedBox(wLayer, L.layerH, dLayer, 0.022 * S, 2, 2.35);
    const matUse = i % 2 === 0 ? matCloth : matClothDark;
    const layerMesh = markNamedPart(makeMesh(`cloth_fold_layer_${i + 1}`, layerGeo, matUse));
    layerMesh.position.set(0, yLayer, 0);
    if (i > 0) {
      layerMesh.rotation.y = (i % 2 === 1 ? 1 : -1) * 0.022;
    }
    animGroup.add(layerMesh);
    layerGeo.dispose();
    if (i === L.foldLayers - 1) topLayerMesh = layerMesh;

    // Rounded folded spine crease along alternating left/right edges
    const sideSign = i % 2 === 0 ? -1 : 1;
    const foldEdgeGeo = makeRoundedBox(0.026 * S, L.layerH * 0.72, dLayer * 0.90, 0.010 * S, 1, 2.4);
    const foldEdge = makeMesh(`cloth_fold_edge_${i + 1}`, foldEdgeGeo, matTrim);
    foldEdge.position.set(sideSign * (wLayer * 0.5 - 0.004 * S), yLayer, 0);
    if (i > 0) foldEdge.rotation.y = layerMesh.rotation.y;
    animGroup.add(foldEdge);
    foldEdgeGeo.dispose();
  }

  // Rear tucked cloth corner for back_34 richness
  const backTuckGeo = makeRoundedBox(L.stackW * 0.34, L.layerH * 0.65, 0.055 * S, 0.014 * S, 1, 2.3);
  const backTuck = makeMesh('cloth_back_tuck', backTuckGeo, matCloth);
  backTuck.position.set(-L.stackW * 0.18, L.stackTopY - L.layerH * 0.45, -L.stackD * 0.5 - 0.008 * S);
  backTuck.rotation.set(0.24, -0.14, 0.06);
  animGroup.add(backTuck);
  backTuckGeo.dispose();

  // 2. Rolled green cloth bolt resting atop the folded stack along X
  const halfBL = L.boltLen * 0.5;
  const boltGeo = makeLatheProfile([
    [0, -halfBL],
    [L.rDowel * 1.15, -halfBL],
    [L.rBolt * 0.92, -halfBL + 0.006 * S],
    [L.rBolt, -halfBL + 0.028 * S],
    [L.rBolt * 1.03, -halfBL * 0.45],
    [L.rBolt * 0.99, 0],
    [L.rBolt * 1.03, halfBL * 0.45],
    [L.rBolt, halfBL - 0.028 * S],
    [L.rBolt * 0.92, halfBL - 0.006 * S],
    [L.rDowel * 1.15, halfBL],
    [0, halfBL]
  ], 22);
  const boltMesh = markNamedPart(makeMesh('cloth_bolt_roll', boltGeo, matCloth));
  boltMesh.rotation.z = -Math.PI * 0.5;
  boltMesh.position.set(0, L.yBolt, L.zBolt);
  animGroup.add(boltMesh);
  boltGeo.dispose();

  // Recessed spiral cloth end-rings on left & right faces of the roll
  const spiralRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rDowel * 1.18, 0],
    [L.rBolt * 0.74, 0],
    [L.rBolt * 0.74, 0.010 * S],
    [L.rBolt * 0.48, 0.014 * S],
    [L.rDowel * 1.18, 0.010 * S],
    [L.rDowel * 1.18, 0]
  ], 18));
  for (const [side, sx] of [['l', 1], ['r', -1]]) {
    const ring = makeMesh(`cloth_bolt_spiral_${side}`, spiralRingGeo, matClothDark);
    ring.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    ring.position.set(sx * (halfBL - 0.002 * S), L.yBolt, L.zBolt);
    animGroup.add(ring);
  }
  spiralRingGeo.dispose();

  // 3. Turned oak wooden dowel core + end knobs
  const dowelGeo = makeLatheProfile([
    [0, -L.dowelHalfLen],
    [L.rDowel, -L.dowelHalfLen],
    [L.rDowel, L.dowelHalfLen],
    [0, L.dowelHalfLen]
  ], 14);
  const dowelMesh = markNamedPart(makeMesh('cloth_dowel_core', dowelGeo, matWood));
  dowelMesh.rotation.z = -Math.PI * 0.5;
  dowelMesh.position.set(0, L.yBolt, L.zBolt);
  animGroup.add(dowelMesh);
  dowelGeo.dispose();

  const knobGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rDowel * 0.95, 0],
    [L.rDowel * 1.38, 0.014 * S],
    [L.rDowel * 1.32, 0.032 * S],
    [L.rDowel * 0.72, 0.044 * S],
    [0, 0.048 * S]
  ], 14));
  for (const [side, sx] of [['l', 1], ['r', -1]]) {
    const knob = markNamedPart(makeMesh(`cloth_dowel_knob_${side}`, knobGeo, matWood));
    knob.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    knob.position.set(sx * (L.dowelHalfLen - 0.008 * S), L.yBolt, L.zBolt);
    animGroup.add(knob);
  }
  knobGeo.dispose();

  // 4. Draped asymmetric green cloth tail cascading over front +Z edge
  const drapeW = L.stackW * 0.44;
  const drapeH = L.yBolt + L.rBolt * 0.35 - 0.030 * S;
  const drapeGeo = makeSubdividedSheet(drapeW, drapeH, 0.012 * S, {
    segX: 10, segY: 12,
    topWidthRatio: 0.94, bottomWidthRatio: 1.08,
    curveZ: 0.022 * S, slopeZ: (L.stackD * 0.5 - L.zBolt - L.rBolt * 0.70) * 0.65,
    wrapCurvX: 0.45, pleatAmp: 0.009 * S, pleatCount: 2.5, centered: false
  });
  const drapeMesh = markNamedPart(makeMesh('cloth_drape_flap', drapeGeo, matCloth));
  drapeMesh.position.set(L.stackW * 0.14, L.yBolt + L.rBolt * 0.32, L.zBolt + L.rBolt * 0.88);
  animGroup.add(drapeMesh);
  drapeGeo.dispose();

  // Embroidered cream hem trim along the bottom of the draped cloth flap
  const hemY = L.yBolt + L.rBolt * 0.32 - drapeH + 0.012 * S;
  const hemZ = L.stackD * 0.5 + 0.022 * S;
  const hemGeo = makeTaperedTube([
    [L.stackW * 0.14 - drapeW * 0.52, hemY + 0.004 * S, hemZ - 0.006 * S],
    [L.stackW * 0.14 - drapeW * 0.18, hemY - 0.002 * S, hemZ + 0.006 * S],
    [L.stackW * 0.14 + drapeW * 0.18, hemY + 0.003 * S, hemZ + 0.004 * S],
    [L.stackW * 0.14 + drapeW * 0.52, hemY - 0.003 * S, hemZ - 0.008 * S]
  ], 0.008 * S, 12, 6, { profile: 'strap', aspect: 1.6 });
  const hemMesh = makeMesh('cloth_drape_hem_trim', hemGeo, matTrim);
  animGroup.add(hemMesh);
  hemGeo.dispose();

  // 5. Twin leather cinch straps + brass buckles + rear keeper loops
  const zFrontStrap = L.stackD * 0.5 + 0.008 * S;
  const zBackStrap = -L.stackD * 0.5 - 0.008 * S;
  const yBotStrap = 0.006 * S;
  const yTopBolt = L.yBolt + L.rBolt + 0.006 * S;
  const strapLoopPts = [
    [0, yBotStrap, zFrontStrap * 0.86],
    [0, L.stackTopY * 0.5, zFrontStrap],
    [0, L.stackTopY + 0.008 * S, zFrontStrap * 0.85],
    [0, L.yBolt + L.rBolt * 0.65, L.zBolt + L.rBolt + 0.008 * S],
    [0, yTopBolt, L.zBolt],
    [0, L.yBolt + L.rBolt * 0.45, L.zBolt - L.rBolt - 0.008 * S],
    [0, L.stackTopY * 0.55, zBackStrap],
    [0, yBotStrap, zBackStrap * 0.86]
  ];
  const strapGeo = makeTaperedTube(strapLoopPts, 0.015 * S, 24, 6, {
    closed: true, profile: 'strap', aspect: 0.42, widthHint: [1, 0, 0]
  });
  const buckleFrameGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.024 * S, -0.020 * S], [0.024 * S, -0.020 * S], [0.024 * S, 0.020 * S], [-0.024 * S, 0.020 * S]],
    0.012 * S, 0.004 * S,
    {
      axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1,
      holes: [[[-0.013 * S, -0.010 * S], [0.013 * S, -0.010 * S], [0.013 * S, 0.010 * S], [-0.013 * S, 0.010 * S]]]
    }
  ));
  const bucklePinGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.007 * S, 0.028 * S, 0.007 * S, 0.002 * S, 1, 2.4));
  const keeperGeo = makeRoundedBox(0.040 * S, 0.018 * S, 0.020 * S, 0.005 * S, 1, 2.4);

  for (const [side, sx] of [['l', 1], ['r', -1]]) {
    const xPos = sx * L.strapX;
    const strap = markNamedPart(makeMesh(`cloth_strap_${side}`, strapGeo, matLeather));
    strap.position.set(xPos, 0, 0);
    animGroup.add(strap);

    const buckle = markNamedPart(makeMesh(`cloth_buckle_${side}`, buckleFrameGeo, matBrass));
    buckle.position.set(xPos, L.stackTopY * 0.54, zFrontStrap + 0.004 * S);
    animGroup.add(buckle);

    const pin = makeMesh(`cloth_buckle_pin_${side}`, bucklePinGeo, matBrass);
    pin.position.set(xPos, L.stackTopY * 0.54, zFrontStrap + 0.009 * S);
    animGroup.add(pin);

    const keeper = makeMesh(`cloth_strap_keeper_${side}`, keeperGeo, matLeather);
    keeper.position.set(xPos, L.stackTopY * 0.56, zBackStrap - 0.002 * S);
    animGroup.add(keeper);
  }
  strapGeo.dispose();
  buckleFrameGeo.dispose();
  bucklePinGeo.dispose();
  keeperGeo.dispose();

  // 6. Stitched woven merchant label mounted cleanly on unobstructed front-left top ledge
  const matSwatchDecal = makeCanvasDecal('mat_cloth_swatch_label', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F3E7CC';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#3B8C5A';
    ctx2d.lineWidth = 5;
    ctx2d.setLineDash([8, 5]);
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.setLineDash([]);
    ctx2d.fillStyle = '#276640';
    ctx2d.font = 'bold 28px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('FINE LINEN', w * 0.5, h * 0.42, w - 44);
    ctx2d.fillStyle = '#9C6B3F';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('GRADE A · EMERALD', w * 0.5, h * 0.72, w - 44);
  }, { width: 256, height: 128, roughness: 0.74, metalness: 0.02 });

  if (topLayerMesh) {
    mountSurfaceDecal('cloth_swatch_label', topLayerMesh, matSwatchDecal, [0.155 * S, 0.082 * S], {
      face: '+y',
      offsetUV: [-L.stackW * 0.14, -L.stackD * 0.27],
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }

  // 7. Localized glowing weaver's wax seal emblem on front-left corner (focal affordance + nightMode accent)
  const sealRimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [L.rSeal * 1.15, 0], [L.rSeal * 1.18, 0.012 * S], [L.rSeal * 0.92, 0.016 * S], [0, 0.012 * S]
  ], 14));
  const sealRim = markNamedPart(makeMesh('cloth_wax_seal_rim', sealRimGeo, matBrass));
  sealRim.position.set(-L.stackW * 0.14, L.stackTopY - 0.002 * S, L.stackD * 0.34);
  animGroup.add(sealRim);
  sealRimGeo.dispose();

  const sealGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rSeal * 0.68, 0)));
  const sealGem = markNamedPart(makeMesh('cloth_wax_seal_gem', sealGemGeo, matRune, false));
  sealGem.position.set(-L.stackW * 0.14, L.stackTopY + 0.016 * S, L.stackD * 0.34);
  sealGem.scale.set(1.0, 0.52, 1.0);
  animGroup.add(sealGem);
  sealGemGeo.dispose();

  // 8. Optional Tailor Kit: side wooden thread spool + twin brass sewing pins tucked into the cloth bolt
  if (L.hasTailorKit) {
    const spoolX = L.stackW * 0.5 + L.rSpool + 0.022 * S;
    const spoolZ = L.stackD * 0.18;

    const spoolWoodGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [L.rSpool, 0],
      [L.rSpool, 0.018 * S],
      [L.rSpool * 0.56, 0.024 * S],
      [L.rSpool * 0.56, L.spoolH - 0.024 * S],
      [L.rSpool, L.spoolH - 0.018 * S],
      [L.rSpool, L.spoolH],
      [0, L.spoolH]
    ], 16));
    const spoolWood = markNamedPart(makeMesh('tailor_spool_wood', spoolWoodGeo, matWood));
    spoolWood.position.set(spoolX, 0, spoolZ);
    animGroup.add(spoolWood);
    spoolWoodGeo.dispose();

    const threadWrapGeo = makeLatheProfile([
      [L.rSpool * 0.54, 0.020 * S],
      [L.rSpool * 0.86, 0.026 * S],
      [L.rSpool * 0.90, L.spoolH * 0.5],
      [L.rSpool * 0.86, L.spoolH - 0.026 * S],
      [L.rSpool * 0.54, L.spoolH - 0.020 * S]
    ], 16);
    const threadWrap = markNamedPart(makeMesh('tailor_spool_thread', threadWrapGeo, matTrim));
    threadWrap.position.set(spoolX, 0, spoolZ);
    animGroup.add(threadWrap);
    threadWrapGeo.dispose();

    const spoolCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, L.spoolH - 0.002 * S],
      [L.rSpool * 0.42, L.spoolH - 0.002 * S],
      [L.rSpool * 0.36, L.spoolH + 0.008 * S],
      [0, L.spoolH + 0.008 * S]
    ], 12));
    const spoolCap = makeMesh('tailor_spool_cap', spoolCapGeo, matBrass);
    spoolCap.position.set(spoolX, 0, spoolZ);
    animGroup.add(spoolCap);
    spoolCapGeo.dispose();

    // Twin brass sewing pins with glossy glowing pearl heads tucked into upper-left bolt
    const pinShaftGeo = new THREE.CylinderGeometry(0.0032 * S, 0.0018 * S, 0.072 * S, 6);
    const pinHeadGeo = new THREE.SphereGeometry(0.012 * S, 10, 8);
    for (const [pi, px, pz, rx, rz] of [
      [1, -L.boltLen * 0.14, L.zBolt + L.rBolt * 0.38, 0.38, 0.24],
      [2, -L.boltLen * 0.05, L.zBolt + L.rBolt * 0.22, 0.26, -0.32]
    ]) {
      const pinShaft = makeMesh(`tailor_pin_shaft_${pi}`, pinShaftGeo, matBrass);
      pinShaft.position.set(px, L.yBolt + L.rBolt * 0.92, pz);
      pinShaft.rotation.set(rx, 0, rz);
      animGroup.add(pinShaft);

      const pinHead = makeMesh(`tailor_pin_head_${pi}`, pinHeadGeo, matRune, false);
      const dir = new THREE.Vector3(0, 0.036 * S, 0).applyEuler(new THREE.Euler(rx, 0, rz));
      pinHead.position.set(px + dir.x, L.yBolt + L.rBolt * 0.92 + dir.y, pz + dir.z);
      animGroup.add(pinHead);
    }
    pinShaftGeo.dispose();
    pinHeadGeo.dispose();
  }

  // Sockets & Analytical Collider
  addSocket('top_stack', animGroup, [0, L.yBolt + L.rBolt, L.zBolt], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('pickup_center', animGroup, [0, (L.yBolt + L.rBolt) * 0.5, 0], [0, 0, 0], {
    provides: 'pickup'
  });
  addAutoCollider(animGroup, {
    name: 'col_cloth_bundle',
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
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}