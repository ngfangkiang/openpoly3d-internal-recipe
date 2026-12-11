// Asset: wooden_soup_ladle | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Stylized artisan wooden soup ladle with hollowed bowl, ergonomic S-curved handle, brass ferrule, and optional simmering broth.

export const meta = {
  id: 'wooden_soup_ladle',
  name: 'Wooden Soup Ladle',
  pack: 'food_pack',
  archetype: 'loot_pickup',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.28,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['collectible_pickup', 'culinary_utensil', 'customizable_colorway'],
  sceneTags: ['ladle', 'soup', 'wooden', 'kitchen', 'cooking', 'utensil', 'food', 'culinary', 'pickup', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center of mass for pickup interaction and inventory bobbing',
    grip: 'Handle grip anchor for equipping the ladle as a kitchen tool'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'olive_wood',
      options: ['olive_wood', 'dark_walnut', 'maple_cream']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    handleLength: {
      type: 'number',
      group: 'proportion',
      default: 0.36,
      min: 0.26,
      max: 0.48,
      step: 0.02
    },
    hasSoupBroth: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasBrassCollar: {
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
      label: 'Artisan Olive Ladle',
      values: { colorway: 'olive_wood', accentColor: '', handleLength: 0.36, hasSoupBroth: true, hasBrassCollar: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Small Empty Dipper',
      values: { colorway: 'maple_cream', accentColor: '', handleLength: 0.26, hasSoupBroth: false, hasBrassCollar: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Feast Ladle',
      values: { colorway: 'dark_walnut', accentColor: '', handleLength: 0.48, hasSoupBroth: true, hasBrassCollar: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Simmering Hearth Stew',
      values: { colorway: 'olive_wood', accentColor: '#FF9E2C', handleLength: 0.38, hasSoupBroth: true, hasBrassCollar: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Rustic Bare Walnut Ladle',
      values: { colorway: 'dark_walnut', accentColor: '#56A846', handleLength: 0.42, hasSoupBroth: true, hasBrassCollar: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'cast_iron_soup_pot',
    'rustic_bread_loaf',
    'wooden_cutting_board',
    'ceramic_stew_bowl'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
    makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox,
    makeBeveledExtrude, makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['olive_wood', 'dark_walnut', 'maple_cream'], 'olive_wood');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const handleLength = clamp(options.handleLength, 0.26, 0.48, 0.36);
  const hasSoupBroth = options.hasSoupBroth !== undefined ? Boolean(options.hasSoupBroth) : true;
  const hasBrassCollar = options.hasBrassCollar !== undefined ? Boolean(options.hasBrassCollar) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, handleLength, hasSoupBroth, hasBrassCollar, nightMode, scale: S
  });

  const roleProfile = inferPropVfxRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags
  });

  const PALETTES = {
    olive_wood:  { wood: '#9C6B3F', darkWood: '#6E4726', brass: '#D4A24C', leather: '#5A3A22', broth: '#D97B29', oil: '#FFB84D', carrot: '#E85D2A', herb: '#4A9C44', mushroom: '#E6D6BE' },
    dark_walnut: { wood: '#6B4328', darkWood: '#462917', brass: '#E0AC4F', leather: '#3F2718', broth: '#B84A24', oil: '#FF9E2C', carrot: '#F06A30', herb: '#3B8C5A', mushroom: '#DCC8AC' },
    maple_cream: { wood: '#C89B6E', darkWood: '#8F643D', brass: '#C79A4B', leather: '#6E492B', broth: '#E09A3E', oil: '#FFD166', carrot: '#EC682C', herb: '#56A846', mushroom: '#F2E5CF' }
  };
  const pal = PALETTES[colorway] || PALETTES.olive_wood;
  const brothHex = resolveHex(accentColor, pal.broth);
  const oilHex = resolveHex(accentColor, pal.oil);

  const bowlScaleX = 0.96;
  const bowlScaleZ = 1.06;
  const rBowlOuter = 0.088 * S;
  const rBowlInner = 0.074 * S;
  const bowlH = 0.074 * S;
  const bowlZ = 0.105 * S;
  const handleLen = handleLength * S;
  const handleRise = handleLen * 0.44;
  const zStart = bowlZ - rBowlOuter * bowlScaleZ + 0.015 * S;
  const yStart = bowlH * 0.78;
  const brothY = bowlH * 0.72;
  const rHandleRoot = 0.0145 * S;
  const rHandleMid = 0.0130 * S;
  const rHandleTip = 0.0175 * S;

  const L = strictLayout({
    S,
    bowlScaleX,
    bowlScaleZ,
    rBowlOuter,
    rBowlInner,
    bowlH,
    bowlZ,
    handleLen,
    handleRise,
    zStart,
    yStart,
    brothY,
    rHandleRoot,
    rHandleMid,
    rHandleTip
  });

  const matWood = makeMat('mat_ladle_wood', 'wood_natural', {
    color: pal.wood,
    roughness: Math.max(0.70, roleProfile.roughnessLadder?.leather || 0.72),
    metalness: 0.02,
    microKind: 'wood',
    weathering: 'subtle'
  });
  const matDarkWood = makeMat('mat_ladle_dark_wood', 'secondary_trim', {
    color: pal.darkWood,
    roughness: 0.78,
    metalness: 0.02,
    microKind: 'wood'
  });
  const matBrass = makeMat('mat_ladle_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matLeather = makeMat('mat_ladle_leather', 'cloth_accent', {
    color: pal.leather,
    roughness: 0.76,
    metalness: 0.02,
    microKind: 'leather'
  });
  const matBroth = makeMat('mat_ladle_broth', 'organic_skin', {
    color: brothHex,
    roughness: 0.12,
    metalness: 0.04,
    emissive: brothHex,
    emissiveIntensity: nightMode ? 0.52 : 0.0,
    dayEmissive: '#000000',
    dayEmissiveIntensity: 0.0,
    nightEmissive: brothHex,
    nightEmissiveIntensity: 0.52,
    nightUseAccent: true
  });
  const matOil = makeMat('mat_ladle_oil', 'emissive_core', {
    color: oilHex,
    roughness: 0.09,
    metalness: 0.08,
    emissive: oilHex,
    emissiveIntensity: nightMode ? 1.15 : 0.08,
    dayEmissive: oilHex,
    dayEmissiveIntensity: 0.08,
    nightEmissive: oilHex,
    nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });
  const matCarrot = makeMat('mat_ladle_carrot', 'organic_skin', {
    color: pal.carrot,
    roughness: 0.36,
    metalness: 0.02
  });
  const matHerb = makeMat('mat_ladle_herb', 'organic_skin', {
    color: pal.herb,
    roughness: 0.44,
    metalness: 0.02
  });
  const matMushroom = makeMat('mat_ladle_mushroom', 'organic_skin', {
    color: pal.mushroom,
    roughness: 0.48,
    metalness: 0.02
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.olive_wood;
    const bHex = rHex(applied.accentColor, p.broth);
    const oHex = rHex(applied.accentColor, p.oil);
    if (matByName.mat_ladle_wood) matByName.mat_ladle_wood.color.set(p.wood);
    if (matByName.mat_ladle_dark_wood) matByName.mat_ladle_dark_wood.color.set(p.darkWood);
    if (matByName.mat_ladle_brass) matByName.mat_ladle_brass.color.set(p.brass);
    if (matByName.mat_ladle_leather) matByName.mat_ladle_leather.color.set(p.leather);
    if (matByName.mat_ladle_carrot) matByName.mat_ladle_carrot.color.set(p.carrot);
    if (matByName.mat_ladle_herb) matByName.mat_ladle_herb.color.set(p.herb);
    if (matByName.mat_ladle_mushroom) matByName.mat_ladle_mushroom.color.set(p.mushroom);
    if (matByName.mat_ladle_broth) {
      matByName.mat_ladle_broth.color.set(bHex);
      setDayEmissive(matByName.mat_ladle_broth, '#000000', 0.0);
      setNightEmissive(matByName.mat_ladle_broth, bHex, 0.52);
    }
    if (matByName.mat_ladle_oil) {
      matByName.mat_ladle_oil.color.set(oHex);
      setDayEmissive(matByName.mat_ladle_oil, oHex, 0.08);
      setNightEmissive(matByName.mat_ladle_oil, oHex, 1.15);
    }
  });

  const evalHandle = (t) => {
    const z = L.zStart - t * L.handleLen;
    const rise = L.handleRise * (0.20 * t + 0.80 * Math.pow(t, 0.86)) + Math.sin(t * Math.PI) * 0.014 * S;
    return [0, L.yStart + rise, z];
  };

  const evalHandleAngles = (t) => {
    const eps = 0.01;
    const p0 = evalHandle(Math.max(0, t - eps));
    const p1 = evalHandle(Math.min(1, t + eps));
    const dy = p1[1] - p0[1];
    const dz = p1[2] - p0[2];
    return {
      latheRotX: Math.atan2(dz, dy),
      paddleRotX: Math.atan2(dy, -dz)
    };
  };

  // --- PRIMARY: Hollowed Wooden Scoop Bowl ---
  const bowlGeo = makeLatheProfile([
    [0, 0],
    [L.rBowlOuter * 0.44, 0],
    [L.rBowlOuter * 0.78, L.bowlH * 0.16],
    [L.rBowlOuter * 0.97, L.bowlH * 0.54],
    [L.rBowlOuter, L.bowlH * 0.88],
    [L.rBowlOuter * 0.98, L.bowlH],
    [L.rBowlInner * 1.02, L.bowlH],
    [L.rBowlInner, L.bowlH * 0.90],
    [L.rBowlInner * 0.92, L.bowlH * 0.52],
    [L.rBowlInner * 0.68, L.bowlH * 0.22],
    [0, L.bowlH * 0.16]
  ], 24, [L.bowlScaleX, 1, L.bowlScaleZ]);
  const bowlMesh = markNamedPart(makeMesh('ladle_bowl', bowlGeo, matWood));
  bowlMesh.position.set(0, 0, L.bowlZ);
  animGroup.add(bowlMesh);
  bowlGeo.dispose();

  const footRingGeo = makeLatheProfile([
    [L.rBowlOuter * 0.36, 0.002 * S],
    [L.rBowlOuter * 0.52, 0.002 * S],
    [L.rBowlOuter * 0.55, 0.011 * S],
    [L.rBowlOuter * 0.38, 0.011 * S]
  ], 18, [L.bowlScaleX, 1, L.bowlScaleZ]);
  const footRingMesh = makeMesh('ladle_bowl_foot_ring', footRingGeo, matDarkWood);
  footRingMesh.position.set(0, 0, L.bowlZ);
  animGroup.add(footRingMesh);
  footRingGeo.dispose();

  const outerBandGeo = makeLatheProfile([
    [L.rBowlOuter * 0.96, L.bowlH * 0.62],
    [L.rBowlOuter + 0.006 * S, L.bowlH * 0.66],
    [L.rBowlOuter + 0.006 * S, L.bowlH * 0.78],
    [L.rBowlOuter * 0.98, L.bowlH * 0.82]
  ], 22, [L.bowlScaleX, 1, L.bowlScaleZ]);
  const outerBandMesh = markNamedPart(makeMesh('ladle_bowl_outer_band', outerBandGeo, matDarkWood));
  outerBandMesh.position.set(0, 0, L.bowlZ);
  animGroup.add(outerBandMesh);
  outerBandGeo.dispose();

  const rimBeadGeo = new THREE.TorusGeometry((L.rBowlOuter + L.rBowlInner) * 0.5, 0.0075 * S, 8, 24);
  const rimBeadMesh = makeMesh('ladle_bowl_rim_bead', rimBeadGeo, matWood);
  rimBeadMesh.rotation.x = Math.PI * 0.5;
  rimBeadMesh.scale.set(L.bowlScaleX, L.bowlScaleZ, 0.78);
  rimBeadMesh.position.set(0, L.bowlH - 0.002 * S, L.bowlZ);
  animGroup.add(rimBeadMesh);
  rimBeadGeo.dispose();

  // Asymmetric pouring spout lip on +X side of bowl
  const spoutPts = [
    [-0.016 * S, -0.022 * S],
    [0.018 * S, -0.010 * S],
    [0.022 * S, 0.0],
    [0.018 * S, 0.010 * S],
    [-0.016 * S, 0.022 * S]
  ];
  const spoutGeo = makeBeveledExtrude(spoutPts, 0.014 * S, 0.004 * S, { axis: 'y', cornerRadius: 0.004 * S, bevelSegments: 1 });
  const spoutMesh = markNamedPart(makeMesh('ladle_spout_lip', spoutGeo, matWood));
  spoutMesh.position.set(L.rBowlOuter * L.bowlScaleX - 0.004 * S, L.bowlH * 0.88, L.bowlZ);
  spoutMesh.rotation.z = 0.16;
  animGroup.add(spoutMesh);
  spoutGeo.dispose();

  // --- PRIMARY: S-Curved Ergonomic Wooden Handle ---
  const handlePts = [];
  const handleRadii = [];
  const handleSegs = 14;
  for (let i = 0; i <= handleSegs; i++) {
    const t = i / handleSegs;
    handlePts.push(evalHandle(t));
    const r = t < 0.5
      ? L.rHandleRoot + (L.rHandleMid - L.rHandleRoot) * (t * 2)
      : L.rHandleMid + (L.rHandleTip - L.rHandleMid) * ((t - 0.5) * 2);
    handleRadii.push(r);
  }
  const handleGeo = makeTaperedTube(handlePts, handleRadii, 20, 10, {
    profile: 'd_trim',
    aspect: 0.72,
    normalHint: [0, 1, 0],
    capEnds: true
  });
  const handleMesh = markNamedPart(makeMesh('ladle_handle_shaft', handleGeo, matWood));
  animGroup.add(handleMesh);
  handleGeo.dispose();

  // Reinforced carved neck bolster bridging bowl rear wall and handle root
  const pNeck = evalHandle(0.03);
  const angNeck = evalHandleAngles(0.04);
  const gussetGeo = makeRoundedBox(0.044 * S, 0.034 * S, 0.048 * S, 0.011 * S, 2, 2.35);
  const gussetMesh = markNamedPart(makeMesh('ladle_neck_gusset', gussetGeo, matWood));
  gussetMesh.position.set(pNeck[0], pNeck[1] - 0.004 * S, pNeck[2] + 0.006 * S);
  gussetMesh.rotation.x = angNeck.paddleRotX * 0.65;
  animGroup.add(gussetMesh);
  gussetGeo.dispose();

  // Twin dark-wood joinery dowels on neck bolster
  const pegGeo = new THREE.SphereGeometry(0.0062 * S, 8, 6);
  for (const [side, sx] of [['l', 1], ['r', -1]]) {
    const peg = makeMesh(`ladle_carved_peg_${side}`, pegGeo, matDarkWood);
    peg.position.set(sx * 0.021 * S, pNeck[1] - 0.003 * S, pNeck[2] + 0.005 * S);
    animGroup.add(peg);
  }
  pegGeo.dispose();

  // Carved underside pot-rim resting hook
  const pHookBase = evalHandle(0.66);
  const hookPts = [
    [0, pHookBase[1] + 0.004 * S, pHookBase[2]],
    [0, pHookBase[1] - 0.018 * S, pHookBase[2] + 0.006 * S],
    [0, pHookBase[1] - 0.030 * S, pHookBase[2] + 0.022 * S],
    [0, pHookBase[1] - 0.024 * S, pHookBase[2] + 0.034 * S]
  ];
  const hookGeo = makeTaperedTube(hookPts, [0.0095 * S, 0.0085 * S, 0.0075 * S, 0.0055 * S], 10, 8, { capEnds: true });
  const hookMesh = markNamedPart(makeMesh('ladle_pot_hook', hookGeo, matDarkWood));
  animGroup.add(hookMesh);
  hookGeo.dispose();

  // Carved grip rings along handle shaft
  for (const [rIdx, tPos, rRing] of [
    [1, 0.24, 0.0155 * S],
    [2, 0.30, 0.0150 * S],
    [3, 0.78, 0.0172 * S]
  ]) {
    const pR = evalHandle(tPos);
    const aR = evalHandleAngles(tPos);
    const ringGeo = new THREE.TorusGeometry(rRing, 0.0042 * S, 8, 16);
    const ringMesh = makeMesh(`ladle_handle_ridge_${rIdx}`, ringGeo, matDarkWood);
    ringMesh.position.set(pR[0], pR[1], pR[2]);
    ringMesh.rotation.x = aR.latheRotX + Math.PI * 0.5;
    ringMesh.scale.set(1.06, 0.84, 1.0);
    animGroup.add(ringMesh);
    ringGeo.dispose();
  }

  // Flared ergonomic thumb-rest handle paddle + woodburned maker's crest decal
  const pPad = evalHandle(0.92);
  const aPad = evalHandleAngles(0.92);
  const paddleGeo = makeRoundedBox(0.052 * S, 0.022 * S, 0.088 * S, 0.009 * S, 2, 2.35, 0.90);
  const paddleMesh = markNamedPart(makeMesh('ladle_handle_paddle', paddleGeo, matWood));
  paddleMesh.position.set(pPad[0], pPad[1], pPad[2]);
  paddleMesh.rotation.x = aPad.paddleRotX;
  animGroup.add(paddleMesh);
  paddleGeo.dispose();

  const pPom = evalHandle(1.0);
  const pomGeo = makeSmoothBlob(0.016 * S, { wSeg: 10, hSeg: 8, amp: 0.04, freq: 2.2, scaleX: 1.45, scaleY: 0.76, scaleZ: 1.05, seed: 11 });
  const pomMesh = markNamedPart(makeMesh('ladle_pommel_cap', pomGeo, matDarkWood));
  pomMesh.position.set(pPom[0], pPom[1] + 0.004 * S, pPom[2] - 0.014 * S);
  pomMesh.rotation.x = aPad.paddleRotX;
  animGroup.add(pomMesh);
  pomGeo.dispose();

  const matBrandDecal = makeCanvasDecal('mat_ladle_brand_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#3B2312';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.30, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#3B2312';
    ctx2d.beginPath();
    ctx2d.ellipse(w * 0.5, h * 0.36, w * 0.10, h * 0.13, 0, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillRect(w * 0.46, h * 0.48, w * 0.08, h * 0.24);
  }, { width: 256, height: 256, roughness: 0.74, metalness: 0.0, clipCircle: true });
  mountSurfaceDecal('ladle_brand_decal', paddleMesh, matBrandDecal, [0.036 * S, 0.036 * S], {
    face: '+y',
    shape: 'circle',
    offsetUV: [0, -0.010 * S],
    surfaceOffset: 0.0038 * S,
    parent: animGroup
  });

  // --- OPTIONAL STRUCTURE 1: Brass Ferrule Collar, Rivets, Eyelet & Leather Loop ---
  if (hasBrassCollar) {
    const pFer = evalHandle(0.14);
    const aFer = evalHandleAngles(0.14);
    const ferGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [L.rHandleRoot * 1.10, -0.018 * S],
      [L.rHandleRoot * 1.32, -0.014 * S],
      [L.rHandleRoot * 1.32, 0.014 * S],
      [L.rHandleRoot * 1.10, 0.018 * S]
    ], 16, [1.04, 1.0, 0.84]));
    const ferMesh = markNamedPart(makeMesh('ladle_brass_ferrule', ferGeo, matBrass));
    ferMesh.position.set(pFer[0], pFer[1], pFer[2]);
    ferMesh.rotation.x = aFer.latheRotX;
    animGroup.add(ferMesh);
    ferGeo.dispose();

    const rRivGeo = new THREE.SphereGeometry(0.0046 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
      const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
      const rx = Math.cos(ang) * L.rHandleRoot * 1.32;
      const ryLocal = Math.sin(ang) * L.rHandleRoot * 1.08;
      const riv = makeMesh(`ladle_brass_rivet_${i + 1}`, rRivGeo, matBrass);
      const localV = new THREE.Vector3(rx, 0, ryLocal).applyEuler(new THREE.Euler(aFer.latheRotX, 0, 0));
      riv.position.set(pFer[0] + localV.x, pFer[1] + localV.y, pFer[2] + localV.z);
      animGroup.add(riv);
    }
    rRivGeo.dispose();

    const pBand = evalHandle(0.82);
    const aBand = evalHandleAngles(0.82);
    const endBandGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(0.0195 * S, 0.0044 * S, 8, 16));
    const endBandMesh = makeMesh('ladle_brass_end_band', endBandGeo, matBrass);
    endBandMesh.position.set(pBand[0], pBand[1], pBand[2]);
    endBandMesh.rotation.x = aBand.latheRotX + Math.PI * 0.5;
    endBandMesh.scale.set(1.12, 0.78, 1.0);
    animGroup.add(endBandMesh);
    endBandGeo.dispose();

    // Brass grommet eyelet + leather hanging loop at paddle tip
    const eyeletPos = [pPom[0], pPom[1] + 0.006 * S, pPom[2] - 0.018 * S];
    const eyeletGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(0.011 * S, 0.0038 * S, 8, 16));
    const eyeletMesh = markNamedPart(makeMesh('ladle_hanging_eyelet', eyeletGeo, matBrass));
    eyeletMesh.position.set(eyeletPos[0], eyeletPos[1], eyeletPos[2]);
    eyeletMesh.rotation.x = Math.PI * 0.5 + aPad.paddleRotX;
    animGroup.add(eyeletMesh);
    eyeletGeo.dispose();

    const loopPts = [
      [0, eyeletPos[1] - 0.002 * S, eyeletPos[2] - 0.006 * S],
      [0.018 * S, eyeletPos[1] - 0.014 * S, eyeletPos[2] - 0.038 * S],
      [0.012 * S, eyeletPos[1] - 0.030 * S, eyeletPos[2] - 0.064 * S],
      [-0.012 * S, eyeletPos[1] - 0.030 * S, eyeletPos[2] - 0.064 * S],
      [-0.018 * S, eyeletPos[1] - 0.014 * S, eyeletPos[2] - 0.038 * S]
    ];
    const loopGeo = makeTaperedTube(loopPts, 0.0046 * S, 18, 6, { closed: true, profile: 'strap' });
    const loopMesh = markNamedPart(makeMesh('ladle_leather_loop', loopGeo, matLeather));
    animGroup.add(loopMesh);
    loopGeo.dispose();

    const knotGeo = makeRoundedBox(0.015 * S, 0.013 * S, 0.015 * S, 0.004 * S, 1, 2.4);
    const knotMesh = makeMesh('ladle_loop_knot', knotGeo, matLeather);
    knotMesh.position.set(0, eyeletPos[1] - 0.006 * S, eyeletPos[2] - 0.018 * S);
    knotMesh.rotation.x = aPad.paddleRotX;
    animGroup.add(knotMesh);
    knotGeo.dispose();
  }

  // --- OPTIONAL STRUCTURE 2: Glossy Savory Soup Broth & Chunky Garnishes ---
  if (hasSoupBroth) {
    const brothGeo = makeLatheProfile([
      [0, L.bowlH * 0.24],
      [L.rBowlInner * 0.62, L.bowlH * 0.24],
      [L.rBowlInner * 0.95, L.brothY - 0.004 * S],
      [L.rBowlInner * 0.94, L.brothY],
      [0, L.brothY + 0.002 * S]
    ], 20, [L.bowlScaleX, 1, L.bowlScaleZ]);
    const brothMesh = markNamedPart(makeMesh('ladle_soup_broth', brothGeo, matBroth, false));
    brothMesh.position.set(0, 0, L.bowlZ);
    animGroup.add(brothMesh);
    brothGeo.dispose();

    const sheenGeo = new THREE.TorusGeometry(L.rBowlInner * 0.44, 0.0036 * S, 6, 18);
    const sheenMesh = makeMesh('ladle_broth_sheen_ring', sheenGeo, matOil, false);
    sheenMesh.rotation.x = Math.PI * 0.5;
    sheenMesh.scale.set(1.0, 1.08, 0.35);
    sheenMesh.position.set(-0.006 * S, L.brothY + 0.002 * S, L.bowlZ + 0.005 * S);
    animGroup.add(sheenMesh);
    sheenGeo.dispose();

    const carrotGeo = makeLatheProfile([
      [0, 0],
      [0.0145 * S, 0],
      [0.0160 * S, 0.003 * S],
      [0.0160 * S, 0.007 * S],
      [0.0140 * S, 0.009 * S],
      [0, 0.009 * S]
    ], 12);
    for (const [ci, cx, cz, rx, rz] of [
      [1, -0.022 * S, 0.016 * S, 0.14, -0.10],
      [2, 0.020 * S, -0.012 * S, -0.12, 0.16]
    ]) {
      const car = makeMesh(`ladle_carrot_slice_${ci}`, carrotGeo, matCarrot);
      car.position.set(cx, L.brothY - 0.003 * S, L.bowlZ + cz);
      car.rotation.set(rx + (rand() - 0.5) * 0.08, rand() * Math.PI, rz);
      animGroup.add(car);
    }
    carrotGeo.dispose();

    const mushPts = [
      [-0.016 * S, 0.002 * S],
      [-0.013 * S, 0.014 * S],
      [0.0, 0.018 * S],
      [0.013 * S, 0.014 * S],
      [0.016 * S, 0.002 * S],
      [0.006 * S, 0.001 * S],
      [0.005 * S, -0.014 * S],
      [-0.005 * S, -0.014 * S],
      [-0.006 * S, 0.001 * S]
    ];
    const mushGeo = makeBeveledExtrude(mushPts, 0.007 * S, 0.0025 * S, { axis: 'y', cornerRadius: 0.003 * S, bevelSegments: 1 });
    const mushMesh = markNamedPart(makeMesh('ladle_mushroom_slice', mushGeo, matMushroom));
    mushMesh.position.set(0.016 * S, L.brothY + 0.002 * S, L.bowlZ + 0.018 * S);
    mushMesh.rotation.set(0.10, 0.65, -0.08);
    animGroup.add(mushMesh);
    mushGeo.dispose();

    const leafPts = [
      [0, -0.013 * S],
      [0.009 * S, -0.004 * S],
      [0.007 * S, 0.007 * S],
      [0, 0.014 * S],
      [-0.007 * S, 0.007 * S],
      [-0.009 * S, -0.004 * S]
    ];
    const leafGeo = makeBeveledExtrude(leafPts, 0.0032 * S, 0.0012 * S, { axis: 'y', cornerRadius: 0.002 * S, bevelSegments: 1 });
    for (const [li, lx, lz, lyRot] of [
      [1, -0.004 * S, -0.018 * S, 0.45],
      [2, -0.026 * S, -0.008 * S, 1.95],
      [3, 0.005 * S, 0.004 * S, -0.85]
    ]) {
      const leaf = makeMesh(`ladle_herb_leaf_${li}`, leafGeo, matHerb);
      leaf.position.set(lx, L.brothY + 0.003 * S, L.bowlZ + lz);
      leaf.rotation.set((rand() - 0.5) * 0.14, lyRot, (rand() - 0.5) * 0.14);
      animGroup.add(leaf);
    }
    leafGeo.dispose();

    const bubGeo = new THREE.SphereGeometry(0.0055 * S, 8, 6);
    for (const [bi, bx, bz, bs] of [
      [1, -0.016 * S, 0.032 * S, 1.0],
      [2, 0.028 * S, 0.002 * S, 0.78]
    ]) {
      const bub = makeMesh(`ladle_broth_bubble_${bi}`, bubGeo, matOil, false);
      bub.position.set(bx, L.brothY + 0.002 * S, L.bowlZ + bz);
      bub.scale.set(bs, bs * 0.58, bs);
      animGroup.add(bub);
    }
    bubGeo.dispose();
  }

  // --- SOCKETS & COLLIDER ---
  const pGrip = evalHandle(0.54);
  const aGrip = evalHandleAngles(0.54);
  addSocket('pickup_center', animGroup, [0, L.bowlH * 0.65, L.bowlZ - 0.04 * S], [0, 0, 0], {
    provides: 'pickup'
  });
  addSocket('grip', animGroup, [pGrip[0], pGrip[1], pGrip[2]], [aGrip.latheRotX, 0, 0], {
    provides: 'tool'
  });

  addAutoCollider(animGroup, {
    name: 'col_ladle_main',
    type: 'box',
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
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}