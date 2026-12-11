// Asset: artisan_glass_jar | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center
// Stylized clamp-top apothecary glass jar with hinged wire-bail lid, cork plug, twine wax seal, and luminous contents.

export const meta = {
  id: 'artisan_glass_jar',
  name: 'Artisan Glass Jar',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.28,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'crafting_ingredient', 'customizable_colorway'],
  sceneTags: ['jar', 'glass', 'container', 'apothecary', 'crafting', 'pantry', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside glass cavity for herbs, fireflies, elixirs, or small crafting pickups',
    top_stack: 'Top center of the hinged glass lid for stacking small props or labels'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'golden_honey',
      options: ['golden_honey', 'forest_apothecary', 'frost_elixir']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    jarHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.42,
      min: 0.30,
      max: 0.58,
      step: 0.02
    },
    hasContents: {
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
      label: 'Golden Honey Jar',
      values: { colorway: 'golden_honey', accentColor: '', jarHeight: 0.42, hasContents: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Empty Spice Jar',
      values: { colorway: 'frost_elixir', accentColor: '', jarHeight: 0.30, hasContents: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Apothecary Vessel',
      values: { colorway: 'forest_apothecary', accentColor: '', jarHeight: 0.56, hasContents: true, openAmount: 0.5, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Luminous Firefly Jar',
      values: { colorway: 'frost_elixir', accentColor: '#00E5FF', jarHeight: 0.44, hasContents: true, openAmount: 0.4, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Empty Preserve Jar',
      values: { colorway: 'forest_apothecary', accentColor: '#FF9E2C', jarHeight: 0.36, hasContents: false, openAmount: 0.3, nightMode: false, scale: 1.15 }
    }
  },
  relatedAssets: [
    'apothecary_mortar_pestle',
    'dried_herb_bundle',
    'corked_alchemy_flask',
    'wooden_spice_rack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, lodSeg, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeBeveledExtrude, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight, wrapRibbonOnSurface,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['golden_honey', 'forest_apothecary', 'frost_elixir'], 'golden_honey');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const jarHeight = clamp(options.jarHeight, 0.30, 0.58, 0.42);
  const hasContents = options.hasContents !== undefined ? Boolean(options.hasContents) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, jarHeight, hasContents, openAmount, nightMode, scale: scaleVal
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
    golden_honey: {
      glass: '#D8F1FA',
      hardware: '#D4A24C',
      gasket: '#D9644A',
      cork: '#B08252',
      twine: '#C9A875',
      wax: '#B8333A',
      liquid: '#E89B25',
      glow: '#FF9E2C',
      labelBg: '#FFF6E5',
      labelInk: '#5A3A22',
      labelTitle: 'WILD HONEY'
    },
    forest_apothecary: {
      glass: '#C9EFE2',
      hardware: '#C49A52',
      gasket: '#4E6B58',
      cork: '#8F643A',
      twine: '#B89B6E',
      wax: '#3B8C5A',
      liquid: '#368C58',
      glow: '#7CE868',
      labelBg: '#F4F0E0',
      labelInk: '#2E4A36',
      labelTitle: 'HERB TONIC'
    },
    frost_elixir: {
      glass: '#BCE6FA',
      hardware: '#B8C4D0',
      gasket: '#46688A',
      cork: '#967658',
      twine: '#C2BEB4',
      wax: '#2F6FD6',
      liquid: '#2E86C1',
      glow: '#00E5FF',
      labelBg: '#EEF5FB',
      labelInk: '#2B3E54',
      labelTitle: 'AETHER DEW'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.golden_honey;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const bodyH = jarHeight * S;
  const rBelly = 0.145 * S;
  const rBase = 0.122 * S;
  const rShoulder = 0.132 * S;
  const rNeck = 0.102 * S;
  const rRimOut = 0.114 * S;
  const wallT = 0.012 * S;
  const rBellyIn = rBelly - wallT;
  const rNeckIn = rNeck - wallT * 0.85;
  const rBaseIn = rBase - wallT;
  const yInnerFloor = 0.024 * S;
  const yBellyBot = 0.048 * S;
  const yBellyTop = bodyH * 0.70;
  const yShoulder = bodyH * 0.81;
  const yNeckBot = bodyH * 0.86;
  const yNeckTop = bodyH * 0.94;
  const yRim = bodyH;
  const yNeckBand = (yNeckBot + yNeckTop) * 0.5;
  const yTwineBot = yShoulder + (yNeckBot - yShoulder) * 0.25;
  const yTwineTop = yNeckBot + 0.012 * S;
  const rLid = rRimOut * 0.99;
  const lidH = 0.056 * S;
  const knobH = 0.036 * S;
  const rKnob = 0.030 * S;
  const rWire = 0.0055 * S;
  const lidHingeY = yRim + 0.008 * S;
  const lidHingeZ = -(rRimOut + 0.014 * S);
  const lidCenterZ = -lidHingeZ;
  const yBellyMid = (yBellyBot + yBellyTop) * 0.5;
  const labelW = rBelly * 1.18;
  const labelH = Math.min((yBellyTop - yBellyBot) * 0.62, 0.135 * S);
  const labelOffsetY = yBellyMid - yRim * 0.5;
  const rLiq = rBellyIn - 0.008 * S;
  const yLiqBot = yInnerFloor + 0.006 * S;
  const yLiqTop = yBellyBot + (yBellyTop - yBellyBot) * 0.84;

  const L = strictLayout({
    S, bodyH, rBelly, rBase, rShoulder, rNeck, rRimOut, wallT,
    rBellyIn, rNeckIn, rBaseIn, yInnerFloor, yBellyBot, yBellyTop,
    yShoulder, yNeckBot, yNeckTop, yRim, yNeckBand, yTwineBot, yTwineTop,
    rLid, lidH, knobH, rKnob, rWire, lidHingeY, lidHingeZ, lidCenterZ,
    yBellyMid, labelW, labelH, labelOffsetY, rLiq, yLiqBot, yLiqTop
  });

  const matGlass = makeMat('mat_jar_glass', 'glass_clear', {
    color: pal.glass,
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.36,
    side: THREE.FrontSide,
    depthWrite: false,
    transparentLayer: 'outer',
    renderOrder: 6,
    hdrClearcoat: 0.88,
    hdrClearcoatRoughness: 0.08
  });

  const matLidGlass = makeMat('mat_jar_lid_glass', 'glass_clear', {
    color: pal.glass,
    roughness: 0.11,
    metalness: 0.12,
    transparent: true,
    opacity: 0.44,
    side: THREE.FrontSide,
    depthWrite: false,
    transparentLayer: 'outer',
    renderOrder: 7,
    hdrClearcoat: 0.86,
    hdrClearcoatRoughness: 0.08
  });

  const matHardware = makeMat('mat_jar_hardware', 'metal_hardware', {
    color: pal.hardware,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90,
    weathering: roleProfile.weatheringPreset
  });

  const matGasket = makeMat('mat_jar_gasket', 'secondary_trim', {
    color: pal.gasket,
    roughness: 0.78,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });

  const matCork = makeMat('mat_jar_cork', 'wood_natural', {
    color: pal.cork,
    roughness: 0.84,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cork'
  });

  const matTwine = makeMat('mat_jar_twine', 'cloth_accent', {
    color: pal.twine,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'woven_basket'
  });

  const matWax = makeMat('mat_jar_wax', 'primary_surface', {
    color: pal.wax,
    roughness: 0.34,
    metalness: 0.04
  });

  const matLiquid = makeMat('mat_jar_liquid', 'primary_surface', {
    color: pal.liquid,
    roughness: 0.14,
    metalness: 0.06,
    emissive: pal.liquid,
    emissiveIntensity: nightMode ? 0.18 : 0.05,
    dayEmissive: pal.liquid,
    dayEmissiveIntensity: 0.05,
    nightEmissive: pal.liquid,
    nightEmissiveIntensity: 0.18
  });

  const matGlow = makeMat('mat_jar_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.12,
    metalness: 0.14,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.golden_honey;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_jar_glass) matByName.mat_jar_glass.color.set(p.glass);
    if (matByName.mat_jar_lid_glass) matByName.mat_jar_lid_glass.color.set(p.glass);
    if (matByName.mat_jar_hardware) matByName.mat_jar_hardware.color.set(p.hardware);
    if (matByName.mat_jar_gasket) matByName.mat_jar_gasket.color.set(p.gasket);
    if (matByName.mat_jar_cork) matByName.mat_jar_cork.color.set(p.cork);
    if (matByName.mat_jar_twine) matByName.mat_jar_twine.color.set(p.twine);
    if (matByName.mat_jar_wax) matByName.mat_jar_wax.color.set(p.wax);
    if (matByName.mat_jar_liquid) {
      matByName.mat_jar_liquid.color.set(p.liquid);
      setDayEmissive(matByName.mat_jar_liquid, p.liquid, 0.05);
      setNightEmissive(matByName.mat_jar_liquid, p.liquid, 0.18);
    }
    if (matByName.mat_jar_glow) {
      matByName.mat_jar_glow.color.set(gHex);
      setDayEmissive(matByName.mat_jar_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_jar_glow, gHex, 1.45);
    }
  });

  const radialSeg = lodSeg(24, 16);

  // 1. Sculpted watertight hollow glass vessel body
  const jarProfile = [
    [0, 0],
    [L.rBase * 0.92, 0],
    [L.rBase, 0.008 * S],
    [L.rBelly * 0.98, L.yBellyBot * 0.65],
    [L.rBelly, L.yBellyBot],
    [L.rBelly, L.yBellyTop],
    [L.rShoulder, L.yShoulder],
    [L.rNeck, L.yNeckBot],
    [L.rNeck, L.yNeckTop],
    [L.rRimOut, L.yRim - 0.012 * S],
    [L.rRimOut, L.yRim - 0.003 * S],
    [(L.rRimOut + L.rNeckIn) * 0.5, L.yRim],
    [L.rNeckIn, L.yRim - 0.003 * S],
    [L.rNeckIn, L.yNeckBot],
    [L.rBellyIn, L.yBellyTop],
    [L.rBellyIn, L.yBellyBot],
    [L.rBaseIn, L.yInnerFloor + 0.010 * S],
    [0, L.yInnerFloor]
  ];
  const jarBodyGeo = makeLatheProfile(jarProfile, radialSeg);
  const jarBody = markNamedPart(makeMesh('jar_body_glass', jarBodyGeo, matGlass));
  jarBody.position.set(0, 0, 0);
  animGroup.add(jarBody);
  jarBodyGeo.dispose();

  // Molded protective base coaster ring
  const footRingGeo = new THREE.TorusGeometry(L.rBase * 0.96, 0.009 * S, 8, radialSeg);
  footRingGeo.rotateX(Math.PI / 2);
  const footRing = markNamedPart(makeMesh('jar_base_foot_ring', footRingGeo, matCork));
  footRing.position.set(0, 0.009 * S, 0);
  animGroup.add(footRing);
  footRingGeo.dispose();

  // Silicone sealing gasket around rim
  const gasketGeo = new THREE.TorusGeometry(L.rRimOut * 0.96, 0.0085 * S, 10, radialSeg);
  gasketGeo.rotateX(Math.PI / 2);
  const gasket = markNamedPart(makeMesh('jar_gasket_ring', gasketGeo, matGasket));
  gasket.position.set(0, L.yRim - 0.002 * S, 0);
  animGroup.add(gasket);
  gasketGeo.dispose();

  // Metal wire-bail collar band hugging the neck
  const neckBandGeo = new THREE.TorusGeometry(L.rNeck + 0.005 * S, 0.0065 * S, 8, radialSeg);
  neckBandGeo.rotateX(Math.PI / 2);
  const neckBand = markNamedPart(makeMesh('jar_neck_band', neckBandGeo, matHardware));
  neckBand.position.set(0, L.yNeckBand, 0);
  animGroup.add(neckBand);
  neckBandGeo.dispose();

  // Rear hinge bracket & horizontal pin
  const hingeBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.030 * S, 0.026 * S, 0.006 * S, 1, 2.5));
  const hingeBracket = markNamedPart(makeMesh('jar_hinge_bracket', hingeBracketGeo, matHardware));
  hingeBracket.position.set(0, L.yNeckBand + 0.010 * S, -(L.rNeck + 0.010 * S));
  animGroup.add(hingeBracket);
  hingeBracketGeo.dispose();

  const hingePinGeo = new THREE.CylinderGeometry(0.0055 * S, 0.0055 * S, 0.068 * S, 8);
  hingePinGeo.rotateZ(Math.PI / 2);
  const hingePin = makeMesh('jar_hinge_pin', hingePinGeo, matHardware);
  hingePin.position.set(0, L.lidHingeY, L.lidHingeZ);
  animGroup.add(hingePin);
  hingePinGeo.dispose();

  // Front toggle latch lug & chunky clasp lever (+Z focal affordance)
  const frontLugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.024 * S, 0.024 * S, 0.005 * S, 1, 2.5));
  const frontLug = markNamedPart(makeMesh('jar_front_catch_lug', frontLugGeo, matHardware));
  frontLug.position.set(0, L.yNeckBand, L.rNeck + 0.010 * S);
  animGroup.add(frontLug);
  frontLugGeo.dispose();

  const leverPts = [
    [-0.022 * S, 0.024 * S],
    [0.022 * S, 0.024 * S],
    [0.028 * S, -0.020 * S],
    [0.014 * S, -0.044 * S],
    [-0.014 * S, -0.044 * S],
    [-0.028 * S, -0.020 * S]
  ];
  const leverGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(leverPts, 0.014 * S, 0.004 * S, {
    axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1
  }));
  const claspLever = markNamedPart(makeMesh('jar_front_clasp_lever', leverGeo, matHardware));
  claspLever.position.set(0, L.yNeckBand - 0.018 * S, L.rNeck + 0.024 * S);
  claspLever.rotation.x = -0.18 + openAmount * 0.45;
  animGroup.add(claspLever);
  leverGeo.dispose();

  const claspPipGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.011 * S, 0)));
  const claspPip = makeMesh('jar_clasp_affordance_gem', claspPipGeo, matGlow, false);
  claspPip.position.set(0, L.yNeckBand - 0.036 * S, L.rNeck + 0.034 * S);
  animGroup.add(claspPip);
  claspPipGeo.dispose();

  // Twin side clasp wire arms & 1.5x domed rivets (side & rear detail)
  const rivetGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);
  for (const [idx, sx] of [-1, 1].entries()) {
    const tag = sx > 0 ? 'l' : 'r';
    const sideWirePts = [
      [sx * (L.rNeck + 0.012 * S), L.yNeckBand, 0.010 * S],
      [sx * (L.rRimOut + 0.016 * S), L.yNeckBand + 0.004 * S, L.rNeck * 0.65],
      [sx * 0.026 * S, L.yNeckBand - 0.006 * S, L.rNeck + 0.022 * S]
    ];
    const sideWireGeo = makeTaperedTube(sideWirePts, L.rWire, 10, 8);
    const sideWire = makeMesh(`jar_clasp_wire_${tag}`, sideWireGeo, matHardware);
    animGroup.add(sideWire);
    sideWireGeo.dispose();

    const sideRivet = makeMesh(`jar_collar_rivet_${tag}`, rivetGeo, matHardware);
    sideRivet.position.set(sx * (L.rNeck + 0.011 * S), L.yNeckBand, 0);
    animGroup.add(sideRivet);

    const backRivet = makeMesh(`jar_hinge_rivet_${idx + 1}`, rivetGeo, matHardware);
    backRivet.position.set(sx * 0.018 * S, L.yNeckBand + 0.010 * S, -(L.rNeck + 0.021 * S));
    animGroup.add(backRivet);
  }
  rivetGeo.dispose();

  // Hemp twine collar wrap, rear knot, and asymmetric hanging wax-sealed tag
  const twineGeo = wrapRibbonOnSurface(() => L.rNeck + 0.005 * S, L.yTwineBot, L.yTwineTop, {
    turns: 2.6,
    samples: 42,
    thickness: 0.0055 * S,
    width: 0.0065 * S,
    profile: 'round'
  });
  const twineWrap = markNamedPart(makeMesh('jar_twine_wrap', twineGeo, matTwine));
  animGroup.add(twineWrap);
  twineGeo.dispose();

  const knotGeo = makeRoundedBox(0.022 * S, 0.018 * S, 0.018 * S, 0.007 * S, 1, 2.4);
  const backKnot = makeMesh('jar_twine_knot_back', knotGeo, matTwine);
  backKnot.position.set(-0.016 * S, L.yTwineBot + 0.006 * S, -(L.rNeck + 0.008 * S));
  backKnot.rotation.set(0.2, 0.35, -0.15);
  animGroup.add(backKnot);
  knotGeo.dispose();

  const tagAnchor = [L.rNeck * 0.72, L.yTwineBot + 0.004 * S, L.rNeck * 0.72];
  const tagPos = [L.rBelly * 0.80, L.yBellyTop - 0.028 * S, L.rBelly * 0.74];
  makeStrutBetween('jar_tag_cord', tagAnchor, tagPos, 0.0035 * S, matTwine, {
    embed: 0.006 * S, radialSeg: 6, parent: animGroup
  });

  const tagGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.020 * S, 0.030 * S],
    [0.020 * S, 0.030 * S],
    [0.026 * S, 0.014 * S],
    [0.026 * S, -0.034 * S],
    [-0.026 * S, -0.034 * S],
    [-0.026 * S, 0.014 * S]
  ], 0.008 * S, 0.0025 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }));
  const hangingTag = markNamedPart(makeMesh('jar_hanging_tag', tagGeo, matCork));
  hangingTag.position.set(tagPos[0], tagPos[1] - 0.026 * S, tagPos[2]);
  hangingTag.rotation.set(-0.12, 0.68, 0.14 + (rand() - 0.5) * 0.05);
  animGroup.add(hangingTag);
  tagGeo.dispose();

  const waxSealGeo = makeLatheProfile([
    [0, 0],
    [0.017 * S, 0],
    [0.018 * S, 0.004 * S],
    [0.014 * S, 0.008 * S],
    [0, 0.007 * S]
  ], 14);
  waxSealGeo.rotateX(Math.PI / 2);
  const waxSeal = markNamedPart(makeMesh('jar_wax_seal', waxSealGeo, matWax));
  waxSeal.position.set(tagPos[0] + 0.006 * S, tagPos[1] - 0.034 * S, tagPos[2] + 0.006 * S);
  waxSeal.rotation.set(-0.12, 0.68, 0.14);
  animGroup.add(waxSeal);
  waxSealGeo.dispose();

  // Front parchment label decal (conformed to cylindrical glass belly)
  const matLabelDecal = makeCanvasDecal('mat_jar_label_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.labelBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.hardware;
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = pal.labelInk;
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(22, 22, w - 44, h - 44);
    ctx2d.fillStyle = pal.wax;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.34, 22, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = pal.labelBg;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.34, 9, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = pal.labelInk;
    ctx2d.font = 'bold 28px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText(pal.labelTitle, w * 0.5, h * 0.68, w - 56);
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.fillText('NO. 07 · PURE', w * 0.5, h * 0.84, w - 64);
  }, { width: 256, height: 192, roughness: 0.72, metalness: 0.02 });

  mountSurfaceDecal('jar_front_label', jarBody, matLabelDecal, [L.labelW, L.labelH], {
    face: '+z',
    offsetUV: [0, L.labelOffsetY],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // Back measurement graduation decal for back-3/4 view polish
  const matScaleDecal = makeCanvasDecal('mat_jar_scale_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#FFFFFF';
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.lineWidth = 4;
    const marks = ['500ml', '350ml', '200ml', '100ml'];
    for (let i = 0; i < marks.length; i++) {
      const y = 32 + i * 44;
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.20, y);
      ctx2d.lineTo(w * 0.56, y);
      ctx2d.stroke();
      ctx2d.font = 'bold 16px sans-serif';
      ctx2d.textAlign = 'left';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText(marks[i], w * 0.60, y, w * 0.36);
    }
  }, { width: 160, height: 192, roughness: 0.35, metalness: 0.05 });

  mountSurfaceDecal('jar_back_measure_marks', jarBody, matScaleDecal, [0.085 * S, L.labelH * 0.92], {
    face: '-z',
    offsetUV: [0, L.labelOffsetY],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // Optional interior liquid & luminous suspended botanical/firefly orbs
  if (hasContents) {
    const liquidProfile = [
      [0, L.yLiqBot],
      [L.rLiq * 0.88, L.yLiqBot],
      [L.rLiq, L.yLiqBot + 0.016 * S],
      [L.rLiq, L.yLiqTop],
      [L.rLiq * 0.92, L.yLiqTop + 0.005 * S],
      [L.rLiq * 0.56, L.yLiqTop - 0.002 * S],
      [0, L.yLiqTop - 0.004 * S]
    ];
    const liquidGeo = makeLatheProfile(liquidProfile, radialSeg);
    const liquidMesh = markNamedPart(makeMesh('jar_liquid_core', liquidGeo, matLiquid));
    animGroup.add(liquidMesh);
    liquidGeo.dispose();

    const orbGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 1)));
    const orbSpecs = [
      [1, -0.042, 0.35, 0.032, true, 1.05],
      [2, 0.045, 0.62, -0.025, true, 0.92],
      [3, -0.012, 0.82, -0.038, true, 0.86],
      [4, 0.028, 0.25, 0.044, false, 1.12],
      [5, -0.048, 0.68, -0.018, false, 0.88]
    ];
    for (const [oi, ox, yFrac, oz, isGlow, oScale] of orbSpecs) {
      const orb = makeMesh(`jar_content_orb_${oi}`, orbGeo, isGlow ? matGlow : matCork, false);
      orb.position.set(
        ox * S,
        L.yLiqBot + (L.yLiqTop - L.yLiqBot) * yFrac,
        oz * S
      );
      orb.scale.setScalar(oScale);
      orb.rotation.set(0.4 * oi, 0.9 * oi, 0.25 * oi);
      animGroup.add(orb);
    }
    orbGeo.dispose();
  }

  // Hinged lid assembly (Zeroed Rest Pose on lid_pivot, preview angle sunk into lid_open_offset)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.65, 0, 0] });

  // Domed glass lid
  const lidProfile = [
    [0, -0.002 * S],
    [L.rLid * 0.92, -0.002 * S],
    [L.rLid, 0.008 * S],
    [L.rLid * 0.96, L.lidH * 0.45],
    [L.rLid * 0.72, L.lidH * 0.82],
    [L.rKnob * 1.15, L.lidH],
    [0, L.lidH]
  ];
  const lidGeo = makeLatheProfile(lidProfile, radialSeg);
  const lidMesh = markNamedPart(makeMesh('jar_lid_glass', lidGeo, matLidGlass));
  lidMesh.position.set(0, 0, L.lidCenterZ);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  // Cork stopper plug seated inside mouth when closed
  const plugProfile = [
    [0, -0.024 * S],
    [L.rNeckIn * 0.84, -0.024 * S],
    [L.rNeckIn * 0.94, -0.004 * S],
    [L.rNeckIn * 0.94, 0.004 * S],
    [0, 0.004 * S]
  ];
  const plugGeo = makeLatheProfile(plugProfile, radialSeg);
  const plugMesh = markNamedPart(makeMesh('jar_lid_cork_plug', plugGeo, matCork));
  plugMesh.position.set(0, 0, L.lidCenterZ);
  lidOffset.add(plugMesh);
  plugGeo.dispose();

  // Sculpted lid top finial knob
  const knobProfile = [
    [0, 0],
    [L.rKnob * 0.72, 0],
    [L.rKnob * 0.56, L.knobH * 0.35],
    [L.rKnob, L.knobH * 0.72],
    [L.rKnob * 0.82, L.knobH * 0.94],
    [0, L.knobH]
  ];
  const knobGeo = makeLatheProfile(knobProfile, lodSeg(18, 12));
  const knobMesh = markNamedPart(makeMesh('jar_lid_knob', knobGeo, matHardware));
  knobMesh.position.set(0, L.lidH - 0.003 * S, L.lidCenterZ);
  lidOffset.add(knobMesh);
  knobGeo.dispose();

  // Metal trim ring around lid skirt
  const lidTrimGeo = new THREE.TorusGeometry(L.rLid + 0.003 * S, 0.005 * S, 8, radialSeg);
  lidTrimGeo.rotateX(Math.PI / 2);
  const lidTrim = makeMesh('jar_lid_rim_collar', lidTrimGeo, matHardware);
  lidTrim.position.set(0, 0.010 * S, L.lidCenterZ);
  lidOffset.add(lidTrim);
  lidTrimGeo.dispose();

  // Over-the-lid wire bail arch + twin rear hinge straps
  const bailPts = [
    [0, 0.002 * S, 0.004 * S],
    [0, L.lidH * 0.76, L.lidCenterZ - L.rLid * 0.72],
    [0, L.lidH + 0.008 * S, L.lidCenterZ - L.rKnob * 1.18],
    [0, L.lidH + 0.008 * S, L.lidCenterZ + L.rKnob * 1.18],
    [0, L.lidH * 0.76, L.lidCenterZ + L.rLid * 0.72],
    [0, -0.004 * S, L.lidCenterZ + L.rLid + 0.010 * S]
  ];
  const bailGeo = makeTaperedTube(bailPts, L.rWire, 18, 8);
  const bailWire = markNamedPart(makeMesh('jar_lid_wire_bail', bailGeo, matHardware));
  lidOffset.add(bailWire);
  bailGeo.dispose();

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    makeStrutBetween(
      `jar_lid_hinge_arm_${tag}`,
      [sx * 0.022 * S, 0, 0],
      [sx * 0.022 * S, 0.010 * S, L.lidCenterZ - L.rLid * 0.92],
      0.0055 * S,
      matHardware,
      { embed: 0.006 * S, radialSeg: 8, parent: lidOffset }
    );
  }

  // Standard sockets & analytical collider
  addSocket('interior_socket', animGroup, [0, L.yBellyMid, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.knobH, L.lidCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_jar_body',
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