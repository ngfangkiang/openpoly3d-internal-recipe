// Asset: cafe_sugar_jar | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Vinyl-chibi apothecary cafe sugar jar with hinged bail-wire lid, granulated sugar, and optional coaster + demitasse spoon.

export const meta = {
  id: 'cafe_sugar_jar',
  name: 'Cafe Sugar Jar',
  pack: 'food_pack',
  archetype: 'loot_pickup',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.26,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['collectible_pickup', 'culinary_prop', 'openable_container', 'customizable_colorway'],
  sceneTags: ['cafe', 'coffee', 'sugar', 'jar', 'food', 'kitchen', 'bistro', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center grab point for carrying or placing the cafe sugar jar',
    top_stack: 'Top finial anchor on the hinged lid for stacking small cafe tokens or status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'artisan_espresso',
      options: ['artisan_espresso', 'parisian_cream', 'mint_bistro']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    fillRatio: {
      type: 'number',
      group: 'proportion',
      default: 0.72,
      min: 0.40,
      max: 0.88,
      step: 0.08
    },
    hasSpoonAndCoaster: {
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
      min: 0.80,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Artisan Espresso Sugar Jar',
      values: { colorway: 'artisan_espresso', accentColor: '', fillRatio: 0.72, hasSpoonAndCoaster: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Half-Full Counter Jar',
      values: { colorway: 'parisian_cream', accentColor: '', fillRatio: 0.44, hasSpoonAndCoaster: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Brimmed Mint Bistro Canister',
      values: { colorway: 'mint_bistro', accentColor: '', fillRatio: 0.88, hasSpoonAndCoaster: true, openAmount: 0.5, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Evening Espresso Bar Jar',
      values: { colorway: 'artisan_espresso', accentColor: '#FF9E2C', fillRatio: 0.68, hasSpoonAndCoaster: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Minimalist Parisian Bare Jar',
      values: { colorway: 'parisian_cream', accentColor: '#D4A24C', fillRatio: 0.60, hasSpoonAndCoaster: false, openAmount: 0.2, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'espresso_ceramic_cup',
    'french_press_carafe',
    'butter_croissant_plate',
    'cinnamon_roll_pastry'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    inferPropVfxRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox,
    makeBeveledExtrude, makeSmoothBlob, makeFaceted, makeCurvedPatch,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['artisan_espresso', 'parisian_cream', 'mint_bistro'], 'artisan_espresso');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const fillRatio = clamp(options.fillRatio, 0.40, 0.88, 0.72);
  const hasSpoonAndCoaster = options.hasSpoonAndCoaster !== undefined ? Boolean(options.hasSpoonAndCoaster) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, fillRatio, hasSpoonAndCoaster, openAmount, nightMode, scale: S
  });

  const roleProfile = inferPropVfxRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags
  });

  const PALETTES = {
    artisan_espresso: {
      wood: '#7A4B2A',
      sugar: '#FFF4E0',
      brass: '#D4A24C',
      gasket: '#C96A4B',
      glass: '#E2F5FF',
      jewel: '#FF9E2C',
      labelBg: '#FFF6E5',
      labelInk: '#4A2E1B'
    },
    parisian_cream: {
      wood: '#9C6B3F',
      sugar: '#FFF9F0',
      brass: '#C9A45C',
      gasket: '#D98A7C',
      glass: '#E8F7FF',
      jewel: '#FF6B6B',
      labelBg: '#FAF0E1',
      labelInk: '#5A3A22'
    },
    mint_bistro: {
      wood: '#8A623C',
      sugar: '#F4DFBE',
      brass: '#B8C4D0',
      gasket: '#5BB5A2',
      glass: '#DDF6F2',
      jewel: '#00E5FF',
      labelBg: '#EFFAF6',
      labelInk: '#274C45'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.artisan_espresso;
  const jewelHex = resolveHex(accentColor, pal.jewel);

  const coasterH = hasSpoonAndCoaster ? 0.026 * S : 0;
  const rCoaster = 0.168 * S;
  const jarBaseY = hasSpoonAndCoaster ? coasterH - 0.004 * S : 0;
  const rBase = 0.104 * S;
  const rBelly = 0.128 * S;
  const rNeck = 0.088 * S;
  const rRim = 0.098 * S;
  const bodyH = 0.258 * S;
  const neckH = 0.048 * S;
  const lidH = 0.052 * S;
  const neckCollarY = jarBaseY + bodyH + neckH * 0.44;
  const lidHingeY = jarBaseY + bodyH + neckH - 0.004 * S;
  const lidHingeZ = -(rNeck + 0.012 * S);
  const sugarBotY = jarBaseY + 0.016 * S;
  const sugarTopY = sugarBotY + (bodyH - 0.032 * S) * fillRatio;

  const L = strictLayout({
    S, coasterH, rCoaster, jarBaseY, rBase, rBelly, rNeck, rRim,
    bodyH, neckH, lidH, neckCollarY, lidHingeY, lidHingeZ,
    sugarBotY, sugarTopY, hasSpoonAndCoaster: hasSpoonAndCoaster ? 1 : 0
  });

  const matGlass = makeMat('mat_jar_glass', 'glass_clear', {
    color: pal.glass,
    roughness: 0.08,
    metalness: 0.12,
    transparent: true,
    opacity: 0.38,
    side: THREE.FrontSide,
    depthWrite: false
  });
  const matGlassBase = makeMat('mat_jar_base_foot', 'secondary_trim', {
    color: pal.glass,
    roughness: 0.26,
    metalness: 0.08
  });
  const matSugar = makeMat('mat_jar_sugar', 'stone_mineral', {
    color: pal.sugar,
    roughness: 0.86,
    metalness: 0.02,
    microKind: 'stone',
    aoMode: 'warm'
  });
  const matWood = makeMat('mat_jar_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.70,
    metalness: 0.02,
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matGasket = makeMat('mat_jar_gasket', 'secondary_trim', {
    color: pal.gasket,
    roughness: 0.76,
    metalness: 0.0,
    microKind: 'rubber'
  });
  const matBrass = makeMat('mat_jar_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matJewel = makeMat('mat_jar_clasp_jewel', 'emissive_core', {
    color: jewelHex,
    roughness: 0.12,
    metalness: 0.15,
    emissive: jewelHex,
    emissiveIntensity: nightMode ? 1.35 : 0.18,
    dayEmissive: jewelHex,
    dayEmissiveIntensity: 0.18,
    nightEmissive: jewelHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.artisan_espresso;
    const jHex = rHex(applied.accentColor, p.jewel);
    if (matByName.mat_jar_wood) matByName.mat_jar_wood.color.set(p.wood);
    if (matByName.mat_jar_sugar) matByName.mat_jar_sugar.color.set(p.sugar);
    if (matByName.mat_jar_brass) matByName.mat_jar_brass.color.set(p.brass);
    if (matByName.mat_jar_gasket) matByName.mat_jar_gasket.color.set(p.gasket);
    if (matByName.mat_jar_glass) matByName.mat_jar_glass.color.set(p.glass);
    if (matByName.mat_jar_base_foot) matByName.mat_jar_base_foot.color.set(p.glass);
    if (matByName.mat_jar_clasp_jewel) {
      matByName.mat_jar_clasp_jewel.color.set(jHex);
      setDayEmissive(matByName.mat_jar_clasp_jewel, jHex, 0.18);
      setNightEmissive(matByName.mat_jar_clasp_jewel, jHex, 1.35);
    }
  });

  const evalOuterR = (yWorld) => {
    const localY = Math.max(0, Math.min(L.bodyH, yWorld - L.jarBaseY));
    const u = localY / L.bodyH;
    if (u < 0.18) {
      const t = u / 0.18;
      return L.rBase + (L.rBelly - L.rBase) * Math.sin(t * Math.PI * 0.5);
    }
    if (u < 0.72) {
      return L.rBelly;
    }
    const t = (u - 0.72) / 0.28;
    return L.rBelly - (L.rBelly - L.rNeck) * (0.5 - 0.5 * Math.cos(t * Math.PI));
  };

  // --- Primary: Outer Glass Jar & Grounded Base Pad ---
  const basePadGeo = makeLatheProfile([
    [0, L.jarBaseY],
    [L.rBase * 0.96, L.jarBaseY],
    [L.rBase * 1.01, L.jarBaseY + 0.012 * S],
    [L.rBase * 0.88, L.jarBaseY + 0.016 * S],
    [0, L.jarBaseY + 0.016 * S]
  ], 20);
  animGroup.add(markNamedPart(makeMesh('jar_glass_base_pad', basePadGeo, matGlassBase)));
  basePadGeo.dispose();

  const glassPts = [
    [0, L.jarBaseY + 0.004 * S],
    [L.rBase * 0.94, L.jarBaseY + 0.004 * S],
    [L.rBase * 1.06, L.jarBaseY + L.bodyH * 0.08],
    [L.rBelly, L.jarBaseY + L.bodyH * 0.22],
    [L.rBelly, L.jarBaseY + L.bodyH * 0.68],
    [L.rBelly * 0.94, L.jarBaseY + L.bodyH * 0.82],
    [L.rNeck, L.jarBaseY + L.bodyH],
    [L.rNeck, L.jarBaseY + L.bodyH + L.neckH * 0.72],
    [L.rRim, L.jarBaseY + L.bodyH + L.neckH * 0.92],
    [L.rRim * 0.92, L.jarBaseY + L.bodyH + L.neckH],
    [L.rNeck * 0.86, L.jarBaseY + L.bodyH + L.neckH],
    [L.rNeck * 0.86, L.jarBaseY + L.bodyH]
  ];
  const glassGeo = makeLatheProfile(glassPts, 24);
  const glassMesh = markNamedPart(makeMesh('jar_outer_glass', glassGeo, matGlass, false));
  animGroup.add(glassMesh);
  glassGeo.dispose();

  // --- Inner Opaque Granulated Sugar Mound & Crystal Lumps (Zero Double-Transparency) ---
  const sugarMidY = L.sugarBotY + (L.sugarTopY - L.sugarBotY) * 0.55;
  const sugarPts = [
    [0, L.sugarBotY],
    [L.rBase * 0.84, L.sugarBotY],
    [evalOuterR(L.sugarBotY + 0.025 * S) * 0.86, L.sugarBotY + 0.025 * S],
    [evalOuterR(sugarMidY) * 0.87, sugarMidY],
    [evalOuterR(L.sugarTopY) * 0.85, L.sugarTopY - 0.006 * S],
    [evalOuterR(L.sugarTopY) * 0.52, L.sugarTopY + 0.006 * S],
    [0, L.sugarTopY + 0.012 * S]
  ];
  const sugarGeo = makeLatheProfile(sugarPts, 18);
  animGroup.add(markNamedPart(makeMesh('jar_sugar_mound', sugarGeo, matSugar)));
  sugarGeo.dispose();

  const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.016 * S, {
    wSeg: 6, hSeg: 5, amp: 0.14, freq: 3.2, scaleX: 1.15, scaleY: 0.78, scaleZ: 1.05, seed: 11
  })));
  for (const [ci, cx, cz, cs] of [
    [1, -0.028, 0.022, 1.05],
    [2, 0.032, -0.018, 0.92],
    [3, 0.006, 0.034, 0.84],
    [4, -0.018, -0.030, 0.96]
  ]) {
    const lump = makeMesh(`jar_sugar_crystal_${ci}`, crystalGeo, matSugar);
    lump.position.set(cx * S, L.sugarTopY + 0.002 * S, cz * S);
    lump.rotation.set((rand() - 0.5) * 0.35, rand() * Math.PI, (rand() - 0.5) * 0.35);
    lump.scale.setScalar(cs);
    animGroup.add(lump);
  }
  crystalGeo.dispose();

  // --- Secondary: Brass Neck Collar, Rear Hinge Knuckle, Front Bail Clasp & Back Medallion ---
  const neckCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rNeck * 0.98, L.neckCollarY - 0.011 * S],
    [L.rNeck + 0.012 * S, L.neckCollarY - 0.009 * S],
    [L.rNeck + 0.013 * S, L.neckCollarY + 0.009 * S],
    [L.rNeck * 0.98, L.neckCollarY + 0.011 * S]
  ], 20));
  animGroup.add(markNamedPart(makeMesh('jar_neck_collar', neckCollarGeo, matBrass)));
  neckCollarGeo.dispose();

  const hingeKnuckleGeo = bakeConvexEdgeHighlight(new THREE.CylinderGeometry(0.010 * S, 0.010 * S, 0.056 * S, 10));
  const hingeKnuckle = markNamedPart(makeMesh('jar_rear_hinge_knuckle', hingeKnuckleGeo, matBrass));
  hingeKnuckle.rotation.z = Math.PI * 0.5;
  hingeKnuckle.position.set(0, L.lidHingeY, L.lidHingeZ);
  animGroup.add(hingeKnuckle);
  hingeKnuckleGeo.dispose();

  const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.028 * S, 0.022 * S, 0.003 * S, 1, 2.5));
  for (const sx of [-1, 1]) {
    const lug = makeMesh(`jar_hinge_lug_${sx > 0 ? 'l' : 'r'}`, lugGeo, matBrass);
    lug.position.set(sx * 0.018 * S, (L.neckCollarY + L.lidHingeY) * 0.5, L.lidHingeZ + 0.006 * S);
    animGroup.add(lug);
  }
  lugGeo.dispose();

  const claspPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.026 * S, 0.016 * S], [0.026 * S, 0.016 * S],
    [0.020 * S, -0.024 * S], [0, -0.034 * S], [-0.020 * S, -0.024 * S]
  ], 0.012 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }));
  const claspPlate = markNamedPart(makeMesh('jar_front_clasp_plate', claspPlateGeo, matBrass));
  claspPlate.position.set(0, L.neckCollarY - 0.002 * S, L.rNeck + 0.013 * S);
  animGroup.add(claspPlate);
  claspPlateGeo.dispose();

  const bailLeverGeo = makeTaperedTube([
    [-0.018 * S, L.neckCollarY + 0.004 * S, L.rNeck + 0.016 * S],
    [-0.020 * S, L.neckCollarY - 0.024 * S, L.rNeck + 0.026 * S],
    [0, L.neckCollarY - 0.044 * S, L.rNeck + 0.030 * S],
    [0.020 * S, L.neckCollarY - 0.024 * S, L.rNeck + 0.026 * S],
    [0.018 * S, L.neckCollarY + 0.004 * S, L.rNeck + 0.016 * S]
  ], 0.0042 * S, 12, 6, { profile: 'round' });
  animGroup.add(makeMesh('jar_front_bail_lever', bailLeverGeo, matBrass));
  bailLeverGeo.dispose();

  const jewelGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.011 * S, 0)));
  const claspJewel = markNamedPart(makeMesh('jar_clasp_jewel', jewelGeo, matJewel, false));
  claspJewel.position.set(0, L.neckCollarY - 0.006 * S, L.rNeck + 0.024 * S);
  animGroup.add(claspJewel);
  jewelGeo.dispose();

  const backMedallionGeo = bakeConvexEdgeHighlight(new THREE.CylinderGeometry(0.026 * S, 0.029 * S, 0.010 * S, 14));
  const backMedallion = makeMesh('jar_back_medallion', backMedallionGeo, matBrass);
  backMedallion.rotation.x = Math.PI * 0.5;
  backMedallion.position.set(0, L.jarBaseY + L.bodyH * 0.50, -(L.rBelly + 0.002 * S));
  animGroup.add(backMedallion);
  backMedallionGeo.dispose();

  // --- Tertiary: Front Cafe Vintage Label Decal (Conformed to Curved Glass Belly) ---
  const matLabelDecal = makeCanvasDecal('mat_jar_label_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.labelBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = pal.labelInk;
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(22, 22, w - 44, h - 44);
    ctx2d.fillStyle = pal.labelInk;
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.font = 'bold 54px Georgia, serif';
    ctx2d.fillText('SUGAR', w * 0.5, h * 0.44, w - 72);
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillStyle = pal.brass;
    ctx2d.fillText('CAFE RESERVE', w * 0.5, h * 0.72, w - 84);
  }, { width: 256, height: 160, roughness: 0.78, metalness: 0.02 });

  mountSurfaceDecal('jar_front_label_decal', glassMesh, matLabelDecal, [0.135 * S, 0.086 * S], {
    face: '+z',
    offsetUV: [0, -0.022 * S],
    surfaceOffset: 0.0045 * S,
    conformToSurface: true,
    conformSegX: 10,
    conformSegY: 4,
    parent: animGroup
  });

  // --- Articulated Hinged Lid (Zeroed Rest Pose + Preview Offset Sink) ---
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.40, 0, 0] });
  const lidCenterZ = -L.lidHingeZ;

  const gasketGeo = makeLatheProfile([
    [L.rNeck * 0.84, 0.002 * S],
    [L.rRim * 1.04, 0.002 * S],
    [L.rRim * 1.06, 0.013 * S],
    [L.rNeck * 0.84, 0.013 * S]
  ], 20);
  const gasketMesh = makeMesh('lid_rubber_gasket', gasketGeo, matGasket);
  gasketMesh.position.set(0, 0, lidCenterZ);
  lidOffset.add(gasketMesh);
  gasketGeo.dispose();

  const lidCapGeo = makeLatheProfile([
    [0, 0.008 * S],
    [L.rRim * 1.03, 0.008 * S],
    [L.rRim * 1.06, 0.022 * S],
    [L.rRim * 0.94, L.lidH * 0.82],
    [L.rRim * 0.62, L.lidH],
    [0, L.lidH + 0.006 * S]
  ], 20);
  const lidCapMesh = markNamedPart(makeMesh('lid_wood_cap', lidCapGeo, matWood));
  lidCapMesh.position.set(0, 0, lidCenterZ);
  lidOffset.add(lidCapMesh);
  lidCapGeo.dispose();

  const lidBezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rRim * 0.56, L.lidH - 0.003 * S],
    [L.rRim * 0.72, L.lidH - 0.003 * S],
    [L.rRim * 0.70, L.lidH + 0.007 * S],
    [L.rRim * 0.54, L.lidH + 0.007 * S]
  ], 16));
  const lidBezel = makeMesh('lid_brass_bezel', lidBezelGeo, matBrass);
  lidBezel.position.set(0, 0, lidCenterZ);
  lidOffset.add(lidBezel);
  lidBezelGeo.dispose();

  const finialGeo = makeLatheProfile([
    [0, L.lidH + 0.002 * S],
    [0.014 * S, L.lidH + 0.002 * S],
    [0.011 * S, L.lidH + 0.014 * S],
    [0.026 * S, L.lidH + 0.026 * S],
    [0.022 * S, L.lidH + 0.038 * S],
    [0, L.lidH + 0.042 * S]
  ], 16);
  const finialMesh = markNamedPart(makeMesh('lid_finial_knob', finialGeo, matWood));
  finialMesh.position.set(0, 0, lidCenterZ);
  lidOffset.add(finialMesh);
  finialGeo.dispose();

  for (const sx of [-1, 1]) {
    const wireGeo = makeTaperedTube([
      [sx * 0.022 * S, 0, 0],
      [sx * (L.rRim + 0.008 * S), 0.014 * S, lidCenterZ * 0.45],
      [sx * (L.rRim + 0.005 * S), L.lidH * 0.68, lidCenterZ],
      [sx * (L.rRim * 0.62), L.lidH + 0.002 * S, lidCenterZ]
    ], 0.0040 * S, 12, 6, { profile: 'round' });
    lidOffset.add(makeMesh(`lid_bail_wire_${sx > 0 ? 'l' : 'r'}`, wireGeo, matBrass));
    wireGeo.dispose();
  }

  // --- Structure Knob: Wooden Coaster, Sugar Cubes & Brass Demitasse Spoon ---
  if (hasSpoonAndCoaster) {
    const coasterGeo = makeLatheProfile([
      [0, 0],
      [L.rCoaster * 0.94, 0],
      [L.rCoaster, 0.008 * S],
      [L.rCoaster, L.coasterH],
      [L.rCoaster * 0.90, L.coasterH],
      [L.rBase + 0.008 * S, L.coasterH - 0.005 * S],
      [0, L.coasterH - 0.005 * S]
    ], 24);
    animGroup.add(markNamedPart(makeMesh('jar_wood_coaster', coasterGeo, matWood)));
    coasterGeo.dispose();

    const inlayGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [L.rCoaster - 0.002 * S, 0.009 * S],
      [L.rCoaster + 0.004 * S, 0.010 * S],
      [L.rCoaster + 0.004 * S, 0.019 * S],
      [L.rCoaster - 0.002 * S, 0.020 * S]
    ], 24));
    animGroup.add(makeMesh('coaster_brass_inlay', inlayGeo, matBrass));
    inlayGeo.dispose();

    const cubeGeo = makeRoundedBox(0.021 * S, 0.019 * S, 0.021 * S, 0.004 * S, 1, 2.4);
    for (const [qi, angDeg, rPos] of [[1, 126, 0.138 * S], [2, 148, 0.141 * S]]) {
      const a = (angDeg * Math.PI) / 180;
      const cube = makeMesh(`coaster_sugar_cube_${qi}`, cubeGeo, matSugar);
      cube.position.set(Math.cos(a) * rPos, L.coasterH + 0.0085 * S, Math.sin(a) * rPos);
      cube.rotation.set(0, (rand() - 0.5) * 0.6, 0);
      animGroup.add(cube);
    }
    cubeGeo.dispose();

    const spoonX = L.rBelly + 0.022 * S;
    const lugSpan = spoonX - L.rNeck;
    const spoonLugGeo = bakeConvexEdgeHighlight(makeRoundedBox(lugSpan, 0.012 * S, 0.014 * S, 0.003 * S, 1, 2.5));
    const spoonLug = makeMesh('jar_spoon_lug', spoonLugGeo, matBrass);
    spoonLug.position.set(L.rNeck + lugSpan * 0.5, L.neckCollarY, 0);
    animGroup.add(spoonLug);
    spoonLugGeo.dispose();

    const spoonLoopGeo = new THREE.TorusGeometry(0.011 * S, 0.0034 * S, 8, 14);
    const spoonLoop = makeMesh('jar_spoon_loop', spoonLoopGeo, matBrass);
    spoonLoop.rotation.x = Math.PI * 0.5;
    spoonLoop.position.set(spoonX, L.neckCollarY, 0);
    animGroup.add(spoonLoop);
    spoonLoopGeo.dispose();

    const spoonTopY = L.neckCollarY + 0.068 * S;
    const spoonBowlY = L.jarBaseY + 0.048 * S;
    const handleGeo = makeTaperedTube([
      [spoonX, spoonBowlY + 0.014 * S, 0],
      [spoonX, L.neckCollarY, 0],
      [spoonX + 0.004 * S, spoonTopY, 0]
    ], [0.0038 * S, 0.0044 * S, 0.0052 * S], 10, 8, { profile: 'round' });
    animGroup.add(markNamedPart(makeMesh('jar_sugar_spoon_handle', handleGeo, matBrass)));
    handleGeo.dispose();

    const bowlGeo = makeCurvedPatch(0.028 * S, 0.042 * S, 0.0045 * S, 18.0 / S, 10.0 / S, { segX: 8, segY: 8, oval: 0.92 });
    const spoonBowl = markNamedPart(makeMesh('jar_sugar_spoon_bowl', bowlGeo, matBrass));
    spoonBowl.rotation.y = Math.PI * 0.5;
    spoonBowl.position.set(spoonX + 0.002 * S, spoonBowlY, 0);
    animGroup.add(spoonBowl);
    bowlGeo.dispose();

    const pommelGeo = new THREE.SphereGeometry(0.0095 * S, 10, 8);
    const pommel = makeMesh('jar_spoon_pommel', pommelGeo, matWood);
    pommel.position.set(spoonX + 0.004 * S, spoonTopY + 0.005 * S, 0);
    animGroup.add(pommel);
    pommelGeo.dispose();
  }

  addSocket('pickup_center', animGroup, [0, L.jarBaseY + L.bodyH * 0.52, 0], [0, 0, 0], {
    provides: 'pickup'
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + 0.042 * S, lidCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_sugar_jar_main',
    type: 'capsule',
    axis: 'y',
    parentNode: animGroup,
    layer: 'pickup'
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