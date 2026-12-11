// Asset: cast_iron_skillet | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Sculpted seasoned cast iron camp skillet with dual pour spouts, helper loop, optional stitched leather sleeve, and sizzling camp breakfast.

export const meta = {
  id: 'cast_iron_skillet',
  name: 'Cast Iron Skillet',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.36,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'cooking_vessel', 'camp_prop', 'customizable_colorway'],
  sceneTags: ['camping', 'outdoor', 'skillet', 'cast_iron', 'cooking', 'kitchen', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of skillet cooking surface for food items, ingredients, or steam VFX',
    top_stack: 'Rim plane above skillet for lids, trivets, or stacked camp cookware',
    slot_1: 'Handle hanging eyelet for wall hooks or camp tripod racks'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'seasoned_black',
      options: ['seasoned_black', 'enameled_crimson', 'rustic_bronze']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    panDiameter: {
      type: 'number',
      group: 'proportion',
      default: 0.32,
      min: 0.24,
      max: 0.42,
      step: 0.02
    },
    hasCampFood: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasHandleSleeve: {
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
      label: 'Seasoned Camp Breakfast',
      values: { colorway: 'seasoned_black', accentColor: '', panDiameter: 0.32, hasCampFood: true, hasHandleSleeve: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Bare Skillet',
      values: { colorway: 'seasoned_black', accentColor: '', panDiameter: 0.24, hasCampFood: false, hasHandleSleeve: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Enameled Feast Pan',
      values: { colorway: 'enameled_crimson', accentColor: '', panDiameter: 0.42, hasCampFood: true, hasHandleSleeve: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Campfire Ember Sizzle',
      values: { colorway: 'rustic_bronze', accentColor: '#FF7A1A', panDiameter: 0.34, hasCampFood: true, hasHandleSleeve: false, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Crimson Heirloom Empty',
      values: { colorway: 'enameled_crimson', accentColor: '#FFB830', panDiameter: 0.36, hasCampFood: false, hasHandleSleeve: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'camp_tripod_grill',
    'enamel_camp_mug',
    'wooden_cooking_spatula',
    'dutch_oven_pot'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand, lodSeg,
    inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh,
    makeLatheProfile, makeRoundedBox, makeBeveledExtrude, makeTaperedTube,
    makeSmoothBlob, makeSubdividedSheet, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['seasoned_black', 'enameled_crimson', 'rustic_bronze'], 'seasoned_black');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const panDiameter = clamp(options.panDiameter, 0.24, 0.42, 0.32);
  const hasCampFood = options.hasCampFood !== undefined ? Boolean(options.hasCampFood) : true;
  const hasHandleSleeve = options.hasHandleSleeve !== undefined ? Boolean(options.hasHandleSleeve) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, panDiameter, hasCampFood, hasHandleSleeve, nightMode, scale: scaleVal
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
    seasoned_black:  { body: '#2E333B', sear: '#22262C', rim: '#3D444F', brass: '#D4A24C', sleeve: '#7A4624', stitch: '#D9B37C', ember: '#FF7A1A', bodyRough: 0.56, bodyMetal: 0.42 },
    enameled_crimson:{ body: '#B52B36', sear: '#262A30', rim: '#363C45', brass: '#E2B659', sleeve: '#4E3422', stitch: '#F2DEC0', ember: '#FF9E2C', bodyRough: 0.28, bodyMetal: 0.14 },
    rustic_bronze:   { body: '#4A3D36', sear: '#2D2724', rim: '#6B5546', brass: '#D9A04A', sleeve: '#5A3A22', stitch: '#E2C285', ember: '#FF6B1A', bodyRough: 0.52, bodyMetal: 0.48 }
  };
  const pal = PALETTES[colorway] || PALETTES.seasoned_black;
  const emberHex = resolveHex(accentColor, pal.ember);

  const S = scaleVal;
  const rRim = panDiameter * 0.5 * S;
  const rBase = rRim * 0.80;
  const wallThick = Math.max(0.011 * S, rRim * 0.085);
  const rInnerBase = rBase - wallThick * 0.9;
  const heatRingH = 0.008 * S;
  const panH = Math.max(0.056 * S, panDiameter * 0.20 * S);
  const floorY = heatRingH + 0.013 * S;
  const handleLen = Math.max(0.175 * S, panDiameter * 0.60 * S);
  const handleW = Math.max(0.036 * S, panDiameter * 0.125 * S);
  const handleThick = 0.014 * S;
  const handleBaseY = panH - 0.011 * S;
  const handleTilt = 0.14;
  const helperReach = Math.max(0.048 * S, rRim * 0.34);
  const helperSpan = Math.max(0.068 * S, rRim * 0.46);
  const rEyelet = handleW * 0.26;
  const smoothK = clamp(roleProfile.smoothness, 2.2, 2.6, 2.35);

  const L = strictLayout({
    S, rRim, rBase, wallThick, rInnerBase, heatRingH, panH, floorY,
    handleLen, handleW, handleThick, handleBaseY, handleTilt,
    helperReach, helperSpan, rEyelet, smoothK
  });

  const matBody = makeMat('mat_skillet_iron', 'primary_surface', {
    color: pal.body,
    roughness: pal.bodyRough,
    metalness: pal.bodyMetal,
    hdrMetalness: colorway === 'enameled_crimson' ? 0.24 : 0.74,
    microTexture: true,
    microKind: 'metal',
    normalScale: colorway === 'enameled_crimson' ? 0.15 : 0.45,
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matSear = makeMat('mat_skillet_sear', 'secondary_trim', {
    color: pal.sear,
    roughness: 0.36,
    metalness: 0.48,
    hdrMetalness: 0.78,
    microTexture: true,
    microKind: 'metal',
    normalScale: 0.28
  });
  const matRim = makeMat('mat_skillet_rim', 'secondary_trim', {
    color: pal.rim,
    roughness: 0.42,
    metalness: 0.50,
    hdrMetalness: 0.80
  });
  const matBrass = makeMat('mat_skillet_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matLeather = makeMat('mat_skillet_leather', 'cloth_accent', {
    color: pal.sleeve,
    roughness: 0.78,
    metalness: 0.03,
    microTexture: true,
    microKind: 'leather',
    normalScale: 0.55
  });
  const matStitch = makeMat('mat_skillet_stitch', 'cloth_accent', {
    color: pal.stitch,
    roughness: 0.84,
    metalness: 0.02
  });
  const matEmber = makeMat('mat_skillet_ember', 'emissive_core', {
    color: nightMode ? emberHex : '#2A2220',
    roughness: 0.86,
    metalness: 0.04,
    emissive: nightMode ? emberHex : '#1A0C06',
    emissiveIntensity: nightMode ? 1.45 : 0.04,
    dayEmissive: '#1A0C06',
    dayEmissiveIntensity: 0.04,
    nightEmissive: emberHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matEggWhite = makeMat('mat_food_egg_white', 'organic_skin', {
    color: '#FAF3E3',
    roughness: 0.44,
    metalness: 0.01
  });
  const matEggYolk = makeMat('mat_food_yolk', 'organic_skin', {
    color: '#F59B1A',
    roughness: 0.14,
    metalness: 0.04,
    clearcoat: 0.55,
    clearcoatRoughness: 0.12
  });
  const matBacon = makeMat('mat_food_bacon', 'organic_skin', {
    color: '#8C3327',
    roughness: 0.38,
    metalness: 0.03
  });
  const matButter = makeMat('mat_food_butter', 'organic_skin', {
    color: '#FCE27C',
    roughness: 0.20,
    metalness: 0.02
  });
  const matHerb = makeMat('mat_food_herb', 'cloth_accent', {
    color: '#3B7A3E',
    roughness: 0.82,
    metalness: 0.01
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
    const p = PALETTES[applied.colorway] || PALETTES.seasoned_black;
    const eHex = rHex(applied.accentColor, p.ember);
    const isNight = Boolean(applied.nightMode);
    if (matByName.mat_skillet_iron) {
      matByName.mat_skillet_iron.color.set(p.body);
      setBasePbr(matByName.mat_skillet_iron, {
        roughness: p.bodyRough,
        metalness: p.bodyMetal,
        hdrMetalness: applied.colorway === 'enameled_crimson' ? 0.24 : 0.74
      });
    }
    if (matByName.mat_skillet_sear) matByName.mat_skillet_sear.color.set(p.sear);
    if (matByName.mat_skillet_rim) matByName.mat_skillet_rim.color.set(p.rim);
    if (matByName.mat_skillet_brass) matByName.mat_skillet_brass.color.set(p.brass);
    if (matByName.mat_skillet_leather) matByName.mat_skillet_leather.color.set(p.sleeve);
    if (matByName.mat_skillet_stitch) matByName.mat_skillet_stitch.color.set(p.stitch);
    if (matByName.mat_skillet_ember) {
      matByName.mat_skillet_ember.color.set(isNight ? eHex : '#2A2220');
      setDayEmissive(matByName.mat_skillet_ember, '#1A0C06', 0.04);
      setNightEmissive(matByName.mat_skillet_ember, eHex, 1.45);
    }
  });

  // --- Primary Pan Body (Watertight Double-Walled Lathe Bowl) ---
  const segPan = lodSeg(36, 20);
  const panProfile = [
    [0, L.heatRingH],
    [L.rBase * 0.88, L.heatRingH],
    [L.rBase, L.heatRingH + 0.004 * S],
    [L.rBase + (L.rRim - L.rBase) * 0.35, L.panH * 0.36],
    [L.rRim - 0.004 * S, L.panH * 0.82],
    [L.rRim + 0.005 * S, L.panH - 0.004 * S],
    [L.rRim + 0.003 * S, L.panH + 0.004 * S],
    [L.rRim - L.wallThick * 0.45, L.panH + 0.005 * S],
    [L.rRim - L.wallThick, L.panH - 0.005 * S],
    [L.rInnerBase + (L.rRim - L.wallThick - L.rInnerBase) * 0.35, L.panH * 0.42],
    [L.rInnerBase, L.floorY + 0.007 * S],
    [L.rInnerBase - 0.014 * S, L.floorY],
    [0, L.floorY]
  ];
  const panGeo = makeLatheProfile(panProfile, segPan, null, 38);
  const panMesh = markNamedPart(makeMesh('skillet_pan_body', panGeo, matBody));
  animGroup.add(panMesh);
  panGeo.dispose();

  // Underside Heat-Stabilizer Ring (flat contact at y = 0)
  const ringProfile = [
    [L.rBase * 0.72, L.heatRingH + 0.004 * S],
    [L.rBase * 0.74, 0.002 * S],
    [L.rBase * 0.78, 0],
    [L.rBase * 0.89, 0],
    [L.rBase * 0.92, 0.002 * S],
    [L.rBase * 0.94, L.heatRingH + 0.004 * S],
    [L.rBase * 0.72, L.heatRingH + 0.004 * S]
  ];
  const heatRingGeo = makeLatheProfile(ringProfile, segPan, null, 35);
  const heatRing = markNamedPart(makeMesh('skillet_heat_ring', heatRingGeo, matRim));
  animGroup.add(heatRing);
  heatRingGeo.dispose();

  // Localized Underside Ember Glow Band (<= 10% accent area for nightMode campfire sizzle)
  const emberRingGeo = new THREE.TorusGeometry(L.rBase * 0.83, 0.0045 * S, 8, segPan);
  const emberRing = markNamedPart(makeMesh('skillet_ember_ring', emberRingGeo, matEmber, false));
  emberRing.rotation.x = Math.PI * 0.5;
  emberRing.position.set(0, L.heatRingH * 0.55, 0);
  animGroup.add(emberRing);
  emberRingGeo.dispose();

  // Seasoned Inner Sear Floor Disc (stepped cleanly above floorY)
  const searProfile = [
    [0, L.floorY + 0.001 * S],
    [L.rInnerBase - 0.008 * S, L.floorY + 0.001 * S],
    [L.rInnerBase - 0.005 * S, L.floorY + 0.005 * S],
    [0, L.floorY + 0.005 * S]
  ];
  const searGeo = makeLatheProfile(searProfile, segPan, null, 35);
  const searMesh = markNamedPart(makeMesh('skillet_inner_sear_plate', searGeo, matSear));
  animGroup.add(searMesh);
  searGeo.dispose();

  // Upper Rolled Rim Lip Trim Collar
  const rimCollarGeo = new THREE.TorusGeometry(L.rRim - L.wallThick * 0.25, 0.0052 * S, 10, segPan);
  const rimCollar = markNamedPart(makeMesh('skillet_rim_lip', rimCollarGeo, matRim));
  rimCollar.rotation.x = Math.PI * 0.5;
  rimCollar.position.set(0, L.panH + 0.002 * S, 0);
  animGroup.add(rimCollar);
  rimCollarGeo.dispose();

  // Underside Foundry Medallion Boss
  const bossGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.heatRingH - 0.004 * S],
    [L.rBase * 0.28, L.heatRingH - 0.004 * S],
    [L.rBase * 0.30, L.heatRingH + 0.003 * S],
    [0, L.heatRingH + 0.003 * S]
  ], lodSeg(20, 12), null, 35));
  const underBoss = markNamedPart(makeMesh('skillet_foundry_medallion', bossGeo, matRim));
  animGroup.add(underBoss);
  bossGeo.dispose();

  // --- Dual Flared Pour Spouts (+X and -X) ---
  const spoutPts = [
    [-0.026 * S, -0.012 * S],
    [0.026 * S, -0.012 * S],
    [0.014 * S, 0.020 * S],
    [0, 0.024 * S],
    [-0.014 * S, 0.020 * S]
  ];
  const spoutGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(spoutPts, 0.014 * S, 0.004 * S, {
    axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 2
  }));
  const spoutChannelGeo = makeRoundedBox(0.024 * S, 0.008 * S, 0.022 * S, 0.003 * S, 2, L.smoothK);
  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const spout = markNamedPart(makeMesh(`skillet_pour_spout_${sideTag}`, spoutGeo, matBody));
    spout.rotation.set(-Math.PI * 0.5 - 0.14, 0, sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5);
    spout.position.set(sx * (L.rRim - 0.002 * S), L.panH - 0.004 * S, 0);
    animGroup.add(spout);

    const spoutLip = makeMesh(`skillet_spout_channel_${sideTag}`, spoutChannelGeo, matRim);
    spoutLip.position.set(sx * (L.rRim + 0.004 * S), L.panH + 0.001 * S, 0);
    spoutLip.rotation.z = sx * -0.14;
    animGroup.add(spoutLip);
  }
  spoutGeo.dispose();
  spoutChannelGeo.dispose();

  // --- Front Helper Loop Handle (+Z) ---
  const helperPts = [
    [-L.helperSpan * 0.5, L.panH - 0.014 * S, L.rRim - 0.016 * S],
    [-L.helperSpan * 0.52, L.panH - 0.008 * S, L.rRim + L.helperReach * 0.55],
    [-L.helperSpan * 0.28, L.panH - 0.002 * S, L.rRim + L.helperReach],
    [0, L.panH, L.rRim + L.helperReach * 1.06],
    [L.helperSpan * 0.28, L.panH - 0.002 * S, L.rRim + L.helperReach],
    [L.helperSpan * 0.52, L.panH - 0.008 * S, L.rRim + L.helperReach * 0.55],
    [L.helperSpan * 0.5, L.panH - 0.014 * S, L.rRim - 0.016 * S]
  ];
  const helperGeo = makeTaperedTube(helperPts, 0.0085 * S, lodSeg(18, 12), lodSeg(10, 6), {
    profile: 'd_trim', aspect: 0.72, normalHint: [0, 1, 0]
  });
  const helperLoop = markNamedPart(makeMesh('skillet_helper_loop', helperGeo, matBody));
  animGroup.add(helperLoop);
  helperGeo.dispose();

  const helperBossGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.024 * S, 0.024 * S, 0.006 * S, 2, L.smoothK));
  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const hBoss = makeMesh(`skillet_helper_boss_${sideTag}`, helperBossGeo, matRim);
    hBoss.position.set(sx * L.helperSpan * 0.48, L.panH - 0.014 * S, L.rRim - 0.004 * S);
    animGroup.add(hBoss);
  }
  helperBossGeo.dispose();

  // --- Main Cantilevered Handle Group (-Z, tilted upward by handleTilt) ---
  const handleGroup = makeGroup('skillet_handle_group');
  handleGroup.position.set(0, L.handleBaseY, -(L.rRim - 0.010 * S));
  handleGroup.rotation.x = L.handleTilt;
  animGroup.add(handleGroup);

  // Sculpted Handle Bar with Teardrop Hanging Hole
  const hw0 = L.handleW * 0.58;
  const hwMid = L.handleW * 0.44;
  const hwTip = L.handleW * 0.54;
  const handleOutline = [
    [-hw0, -0.010 * S],
    [hw0, -0.010 * S],
    [hwMid, L.handleLen * 0.42],
    [hwTip, L.handleLen * 0.84],
    [hwTip * 0.56, L.handleLen],
    [-hwTip * 0.56, L.handleLen],
    [-hwTip, L.handleLen * 0.84],
    [-hwMid, L.handleLen * 0.42]
  ];
  const holeCenterY = L.handleLen * 0.83;
  const eyeletHole = [];
  const holeSeg = 12;
  for (let i = 0; i < holeSeg; i++) {
    const a = (i / holeSeg) * Math.PI * 2;
    const rx = L.rEyelet * (1.0 - 0.16 * Math.sin(a));
    const ry = L.rEyelet * 1.45;
    eyeletHole.push([Math.cos(a) * rx, holeCenterY + Math.sin(a) * ry]);
  }
  const handleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(handleOutline, L.handleThick, 0.0042 * S, {
    axis: 'z',
    cornerRadius: 0.007 * S,
    bevelSegments: 2,
    holes: [eyeletHole]
  }));
  const handleMesh = markNamedPart(makeMesh('skillet_handle_bar', handleGeo, matBody));
  handleMesh.rotation.x = -Math.PI * 0.5;
  handleGroup.add(handleMesh);
  handleGeo.dispose();

  // Reinforced Handle Neck Gusset & Underside Spine Rib
  const neckGussetGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.handleW * 1.28, 0.026 * S, 0.036 * S, 0.007 * S, 2, L.smoothK, 0.88));
  const neckGusset = markNamedPart(makeMesh('skillet_handle_neck', neckGussetGeo, matRim));
  neckGusset.position.set(0, -0.006 * S, -0.006 * S);
  handleGroup.add(neckGusset);
  neckGussetGeo.dispose();

  const spineGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.handleW * 0.34, 0.011 * S, L.handleLen * 0.62, 0.004 * S, 2, L.smoothK));
  const spineMesh = makeMesh('skillet_handle_spine', spineGeo, matRim);
  spineMesh.position.set(0, -L.handleThick * 0.62, -L.handleLen * 0.34);
  handleGroup.add(spineMesh);
  spineGeo.dispose();

  // Bolster Rivets on Handle Neck (1.5x chunky brass hardware)
  const rivetGeo = new THREE.SphereGeometry(0.0052 * S, 8, 6);
  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const neckRivet = makeMesh(`skillet_neck_rivet_${sideTag}`, rivetGeo, matBrass);
    neckRivet.position.set(sx * L.handleW * 0.44, L.handleThick * 0.46, -0.014 * S);
    handleGroup.add(neckRivet);
  }

  // Sculpted Thumb-Rest Bolster + Circular Foundry Crest Decal
  const thumbGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.handleW * 0.96, 0.009 * S, 0.036 * S, 0.004 * S, 2, L.smoothK));
  const thumbRest = markNamedPart(makeMesh('skillet_thumb_rest', thumbGeo, matRim));
  thumbRest.position.set(0, L.handleThick * 0.56, -0.032 * S);
  handleGroup.add(thumbRest);
  thumbGeo.dispose();

  const matFoundryDecal = makeCanvasDecal('mat_skillet_foundry_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B2F36';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.41, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#F2D28B';
    ctx2d.font = 'bold 58px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('NO.10', w * 0.5, h * 0.46, w * 0.68);
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.fillText('IRON', w * 0.5, h * 0.72, w * 0.56);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.34, metalness: 0.35 });
  mountSurfaceDecal('skillet_foundry_badge', thumbRest, matFoundryDecal, [L.handleW * 0.72, L.handleW * 0.72], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0035 * S,
    parent: handleGroup
  });

  // Hanging Eyelet Brass Grommet Ring
  const grommetGeo = new THREE.TorusGeometry(L.rEyelet * 1.25, 0.0036 * S, 8, 16);
  const grommet = markNamedPart(makeMesh('skillet_eyelet_grommet', grommetGeo, matBrass));
  grommet.rotation.x = Math.PI * 0.5;
  grommet.scale.set(0.88, 1.24, 1.0);
  grommet.position.set(0, L.handleThick * 0.44, -holeCenterY);
  handleGroup.add(grommet);
  grommetGeo.dispose();

  // --- Optional Structure Knob 1: Stitched Leather Heat-Grip Sleeve ---
  if (hasHandleSleeve) {
    const sleeveLen = L.handleLen * 0.44;
    const sleeveCenterZ = -(L.handleLen * 0.46);
    const sleeveGeo = makeRoundedBox(L.handleW * 1.26, L.handleThick + 0.015 * S, sleeveLen, 0.008 * S, 2, L.smoothK);
    const sleeveMesh = markNamedPart(makeMesh('skillet_handle_sleeve', sleeveGeo, matLeather));
    sleeveMesh.position.set(0, 0, sleeveCenterZ);
    handleGroup.add(sleeveMesh);
    sleeveGeo.dispose();

    const cuffGeo = makeRoundedBox(L.handleW * 1.32, L.handleThick + 0.019 * S, 0.010 * S, 0.004 * S, 2, L.smoothK);
    for (const [cTag, cz] of [['front', sleeveCenterZ + sleeveLen * 0.44], ['rear', sleeveCenterZ - sleeveLen * 0.44]]) {
      const cuff = makeMesh(`skillet_sleeve_cuff_${cTag}`, cuffGeo, matStitch);
      cuff.position.set(0, 0, cz);
      handleGroup.add(cuff);
    }
    cuffGeo.dispose();

    for (const [rIdx, rz] of [[1, sleeveCenterZ + sleeveLen * 0.22], [2, sleeveCenterZ - sleeveLen * 0.22]]) {
      const sRivet = makeMesh(`skillet_sleeve_rivet_${rIdx}`, rivetGeo, matBrass);
      sRivet.position.set(L.handleW * 0.64, 0, rz);
      handleGroup.add(sRivet);
    }

    const helperGripGeo = makeRoundedBox(L.helperSpan * 0.56, 0.022 * S, 0.026 * S, 0.008 * S, 2, L.smoothK);
    const helperGrip = markNamedPart(makeMesh('skillet_helper_grip', helperGripGeo, matLeather));
    helperGrip.position.set(0, L.panH + 0.001 * S, L.rRim + L.helperReach * 1.04);
    animGroup.add(helperGrip);
    helperGripGeo.dispose();
  }
  rivetGeo.dispose();

  // --- Optional Structure Knob 2: Sizzling Camp Breakfast Contents ---
  if (hasCampFood) {
    const foodBaseY = L.floorY + 0.005 * S;
    const rFood = L.rInnerBase * 0.84;

    const eggSpecs = [
      { id: 1, x: -rFood * 0.34, z: rFood * 0.16, rWhite: rFood * 0.38, rYolk: rFood * 0.15, seed: 11 },
      { id: 2, x: rFood * 0.28, z: rFood * 0.22, rWhite: rFood * 0.34, rYolk: rFood * 0.14, seed: 23 }
    ];
    for (const egg of eggSpecs) {
      const whiteGeo = makeSmoothBlob(egg.rWhite, {
        wSeg: 14, hSeg: 8, amp: 0.14, freq: 3.4, scaleX: 1.08, scaleY: 0.16, scaleZ: 0.94, seed: egg.seed
      });
      const whiteMesh = markNamedPart(makeMesh(`skillet_egg_white_${egg.id}`, whiteGeo, matEggWhite));
      whiteMesh.position.set(egg.x, foodBaseY + egg.rWhite * 0.09, egg.z);
      whiteMesh.rotation.y = (rand() - 0.5) * 0.8;
      animGroup.add(whiteMesh);
      whiteGeo.dispose();

      const yolkGeo = makeSmoothBlob(egg.rYolk, {
        wSeg: 12, hSeg: 8, amp: 0.03, freq: 2.0, scaleX: 1.0, scaleY: 0.62, scaleZ: 1.0, seed: egg.seed + 5
      });
      const yolkMesh = makeMesh(`skillet_egg_yolk_${egg.id}`, yolkGeo, matEggYolk);
      yolkMesh.position.set(egg.x + egg.rWhite * 0.08, foodBaseY + egg.rWhite * 0.16 + egg.rYolk * 0.26, egg.z - egg.rWhite * 0.04);
      animGroup.add(yolkMesh);
      yolkGeo.dispose();
    }

    // Two Wavy Crispy Bacon Strips
    const baconW = rFood * 0.24;
    const baconL = rFood * 0.92;
    const baconGeo = makeSubdividedSheet(baconW, baconL, 0.005 * S, {
      segX: 4, segY: 12, topWidthRatio: 0.92, bottomWidthRatio: 1.06, pleatAmp: 0.0055 * S, pleatCount: 4, centered: true
    });
    for (const [bIdx, bx, bz, rotY] of [
      [1, -rFood * 0.10, -rFood * 0.44, 1.38],
      [2, rFood * 0.06, -rFood * 0.20, 1.56]
    ]) {
      const bacon = markNamedPart(makeMesh(`skillet_bacon_${bIdx}`, baconGeo, matBacon));
      bacon.rotation.set(Math.PI * 0.5, rotY + (rand() - 0.5) * 0.08, 0);
      bacon.position.set(bx, foodBaseY + 0.009 * S, bz);
      animGroup.add(bacon);
    }
    baconGeo.dispose();

    // Melting Butter Pat
    const butterGeo = makeRoundedBox(rFood * 0.24, 0.011 * S, rFood * 0.24, 0.004 * S, 2, L.smoothK);
    const butter = markNamedPart(makeMesh('skillet_butter_pat', butterGeo, matButter));
    butter.position.set(rFood * 0.02, foodBaseY + 0.006 * S, rFood * 0.02);
    butter.rotation.y = 0.42;
    animGroup.add(butter);
    butterGeo.dispose();

    // Fresh Rosemary Herb Sprig (stem + 3 angled leaves)
    const stemPts = [
      [-rFood * 0.24, foodBaseY + 0.016 * S, -rFood * 0.04],
      [-rFood * 0.08, foodBaseY + 0.022 * S, -rFood * 0.12],
      [rFood * 0.12, foodBaseY + 0.019 * S, -rFood * 0.16]
    ];
    const stemGeo = makeTaperedTube(stemPts, [0.0028 * S, 0.0022 * S, 0.0016 * S], 8, 6);
    const herbStem = makeMesh('skillet_herb_stem', stemGeo, matHerb);
    animGroup.add(herbStem);
    stemGeo.dispose();

    const leafGeo = makeSmoothBlob(0.010 * S, { wSeg: 8, hSeg: 6, amp: 0.06, scaleX: 1.9, scaleY: 0.32, scaleZ: 0.65, seed: 31 });
    for (const [lIdx, lx, lz, ry] of [
      [1, -rFood * 0.14, -rFood * 0.07, 0.6],
      [2, -rFood * 0.02, -rFood * 0.14, -0.5],
      [3, rFood * 0.08, -rFood * 0.15, 0.8]
    ]) {
      const leaf = makeMesh(`skillet_herb_leaf_${lIdx}`, leafGeo, matHerb);
      leaf.position.set(lx, foodBaseY + 0.023 * S, lz);
      leaf.rotation.set(0.18, ry, 0.12);
      animGroup.add(leaf);
    }
    leafGeo.dispose();
  }

  // --- Standard Sockets & Analytical Colliders ---
  addSocket('interior_socket', animGroup, [0, L.floorY + 0.006 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.panH + 0.006 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', handleGroup, [0, 0, -holeCenterY], [0, Math.PI, 0], {
    provides: 'tool',
    accepts: ['prop_small']
  });

  addAutoCollider([panMesh, helperLoop], {
    name: 'col_skillet_pan',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(handleGroup, {
    name: 'col_skillet_handle',
    type: 'box',
    parentNode: handleGroup,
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