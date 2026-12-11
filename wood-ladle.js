// Asset: wood_ladle | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi carved wooden soup ladle with hollow basin, ergonomic S-curve shaft, optional simmering broth garnish & leather hanging loop.
export const meta = {
  id: 'wood_ladle',
  name: 'Carved Wood Ladle',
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
  sceneTags: ['ladle', 'wood', 'kitchen', 'cooking', 'soup', 'food', 'utensil', 'cozy', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center of ladle for collectible pickup placement and inventory showcase',
    grip: 'Mid-handle ergonomic grip anchor for character hand attachment'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'warm_oak',
      options: ['warm_oak', 'dark_walnut', 'cherry_wood']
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
    hasBroth: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasHangingLoop: {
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
      label: 'Hearth Oak Stew Ladle',
      values: { colorway: 'warm_oak', accentColor: '', handleLength: 0.36, hasBroth: true, hasHangingLoop: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Cherry Tasting Ladle',
      values: { colorway: 'cherry_wood', accentColor: '', handleLength: 0.26, hasBroth: false, hasHangingLoop: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Walnut Cauldron Ladle',
      values: { colorway: 'dark_walnut', accentColor: '', handleLength: 0.48, hasBroth: true, hasHangingLoop: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Simmering Tavern Glow Ladle',
      values: { colorway: 'dark_walnut', accentColor: '#FF9E2C', handleLength: 0.38, hasBroth: true, hasHangingLoop: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Dry Long-Handle Oak Ladle',
      values: { colorway: 'warm_oak', accentColor: '#56A846', handleLength: 0.42, hasBroth: false, hasHangingLoop: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'cast_iron_stew_pot',
    'wooden_cutting_board',
    'ceramic_soup_bowl',
    'herb_spice_mortar'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferPropVfxRoleProfile,
    makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox, makeSmoothBlob,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['warm_oak', 'dark_walnut', 'cherry_wood'], 'warm_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const handleLength = clamp(options.handleLength, 0.26, 0.48, 0.36);
  const hasBroth = options.hasBroth !== undefined ? Boolean(options.hasBroth) : true;
  const hasHangingLoop = options.hasHangingLoop !== undefined ? Boolean(options.hasHangingLoop) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, handleLength, hasBroth, hasHangingLoop, nightMode, scale: scaleVal
  });

  const roleProfile = inferPropVfxRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags
  });

  const PALETTES = {
    warm_oak:    { wood: '#9C6B3F', darkWood: '#6E4726', brass: '#D4A24C', leather: '#5A3A22', broth: '#E68A2E', herb: '#56A846', carrot: '#E85D2A' },
    dark_walnut: { wood: '#6B462B', darkWood: '#462C1A', brass: '#C89844', leather: '#3F281A', broth: '#D97B24', herb: '#469442', carrot: '#DF5526' },
    cherry_wood: { wood: '#9E563B', darkWood: '#6E3422', brass: '#DFB05A', leather: '#56301E', broth: '#EE9B3A', herb: '#58B04A', carrot: '#F06A32' }
  };
  const pal = PALETTES[colorway] || PALETTES.warm_oak;
  const brothHex = resolveHex(accentColor, pal.broth);

  const S = scaleVal;
  const rBowl = 0.088 * S;
  const bowlH = 0.074 * S;
  const wallT = 0.012 * S;
  const bowlZ = 0.115 * S;
  const handleLen = handleLength * S;
  const rHandleBase = 0.017 * S;
  const rHandleWaist = 0.013 * S;
  const rHandleTail = 0.019 * S;
  const pommelW = 0.046 * S;
  const pommelH = 0.022 * S;
  const pommelD = 0.056 * S;
  const rEye = 0.011 * S;
  const rRing = 0.019 * S;

  const L = strictLayout({
    S, rBowl, bowlH, wallT, bowlZ, handleLen,
    rHandleBase, rHandleWaist, rHandleTail,
    pommelW, pommelH, pommelD, rEye, rRing,
    hasBroth, hasHangingLoop
  });

  const matWood = makeMat('mat_ladle_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, weathering: roleProfile.weatheringPreset
  });
  const matDarkWood = makeMat('mat_ladle_dark_wood', 'wood_natural', {
    color: pal.darkWood, roughness: 0.78, metalness: 0.02, weathering: roleProfile.weatheringPreset
  });
  const matBrass = makeMat('mat_ladle_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matLeather = makeMat('mat_ladle_leather', 'cloth_accent', {
    color: pal.leather, roughness: 0.68, metalness: 0.04, microKind: 'leather'
  });
  const matBroth = makeMat('mat_ladle_broth', 'emissive_core', {
    color: brothHex, roughness: 0.12, metalness: 0.05,
    emissive: brothHex, emissiveIntensity: nightMode ? 1.15 : 0.12,
    dayEmissive: brothHex, dayEmissiveIntensity: 0.12,
    nightEmissive: brothHex, nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });
  const matHerb = makeMat('mat_ladle_herb', 'organic_skin', {
    color: pal.herb, roughness: 0.44, metalness: 0.02
  });
  const matCarrot = makeMat('mat_ladle_carrot', 'organic_skin', {
    color: pal.carrot, roughness: 0.36, metalness: 0.02
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.warm_oak;
    const bHex = rHex(applied.accentColor, p.broth);
    if (matByName.mat_ladle_wood) matByName.mat_ladle_wood.color.set(p.wood);
    if (matByName.mat_ladle_dark_wood) matByName.mat_ladle_dark_wood.color.set(p.darkWood);
    if (matByName.mat_ladle_brass) matByName.mat_ladle_brass.color.set(p.brass);
    if (matByName.mat_ladle_leather) matByName.mat_ladle_leather.color.set(p.leather);
    if (matByName.mat_ladle_herb) matByName.mat_ladle_herb.color.set(p.herb);
    if (matByName.mat_ladle_carrot) matByName.mat_ladle_carrot.color.set(p.carrot);
    if (matByName.mat_ladle_broth) {
      matByName.mat_ladle_broth.color.set(bHex);
      setDayEmissive(matByName.mat_ladle_broth, bHex, 0.12);
      setNightEmissive(matByName.mat_ladle_broth, bHex, 1.15);
    }
  });

  // 1. Primary Carved Hollow Bowl
  const bowlProfile = [
    [0, 0],
    [L.rBowl * 0.44, 0],
    [L.rBowl * 0.68, L.bowlH * 0.12],
    [L.rBowl * 0.88, L.bowlH * 0.36],
    [L.rBowl * 0.98, L.bowlH * 0.66],
    [L.rBowl, L.bowlH * 0.90],
    [L.rBowl * 0.97, L.bowlH],
    [L.rBowl - L.wallT * 0.5, L.bowlH + 0.004 * S],
    [L.rBowl - L.wallT, L.bowlH * 0.98],
    [L.rBowl - L.wallT * 1.05, L.bowlH * 0.72],
    [L.rBowl * 0.80 - L.wallT, L.bowlH * 0.42],
    [L.rBowl * 0.52 - L.wallT * 0.4, L.bowlH * 0.22],
    [0, L.wallT * 1.18]
  ];
  const bowlGeo = makeLatheProfile(bowlProfile, 22);
  const bowlMesh = markNamedPart(makeMesh('ladle_bowl', bowlGeo, matWood));
  bowlMesh.position.set(0, 0, L.bowlZ);
  animGroup.add(bowlMesh);
  bowlGeo.dispose();

  // Carved foot ring & decorative rim bead
  const footRingGeo = makeLatheProfile([
    [0, 0.001 * S],
    [L.rBowl * 0.49, 0.001 * S],
    [L.rBowl * 0.54, 0.009 * S],
    [L.rBowl * 0.42, 0.011 * S],
    [0, 0.008 * S]
  ], 18);
  const footRing = makeMesh('ladle_bowl_foot_ring', footRingGeo, matDarkWood);
  footRing.position.set(0, 0, L.bowlZ);
  animGroup.add(footRing);
  footRingGeo.dispose();

  const rimBeadGeo = new THREE.TorusGeometry(L.rBowl * 0.995, 0.0052 * S, 8, 24);
  const rimBead = makeMesh('ladle_bowl_rim_bead', rimBeadGeo, matDarkWood);
  rimBead.rotation.x = Math.PI * 0.5;
  rimBead.position.set(0, L.bowlH * 0.88, L.bowlZ);
  animGroup.add(rimBead);
  rimBeadGeo.dispose();

  // Subtle side pouring lip (+X asymmetric culinary detail)
  const pourLipGeo = makeSmoothBlob(0.018 * S, {
    wSeg: 10, hSeg: 8, amp: 0.06, freq: 2.2, scaleX: 1.25, scaleY: 0.45, scaleZ: 1.35, seed: 3
  });
  const pourLip = markNamedPart(makeMesh('ladle_pour_lip', pourLipGeo, matWood));
  pourLip.position.set(L.rBowl * 0.94, L.bowlH * 0.94, L.bowlZ + 0.008 * S);
  pourLip.rotation.set(0, -0.15, -0.18);
  animGroup.add(pourLip);
  pourLipGeo.dispose();

  // Outer brass reinforcement hoop & 3 domed pins
  const bowlBandGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(L.rBowl * 0.975, 0.0044 * S, 8, 24));
  const bowlBand = makeMesh('ladle_bowl_band', bowlBandGeo, matBrass);
  bowlBand.rotation.x = Math.PI * 0.5;
  bowlBand.position.set(0, L.bowlH * 0.66, L.bowlZ);
  animGroup.add(bowlBand);
  bowlBandGeo.dispose();

  const pinGeo = new THREE.SphereGeometry(0.0062 * S, 8, 6);
  for (const [idx, deg] of [[1, 0], [2, 115], [3, -115]]) {
    const rad = (deg * Math.PI) / 180;
    const pin = makeMesh(`ladle_bowl_pin_${idx}`, pinGeo, matBrass);
    pin.position.set(Math.sin(rad) * L.rBowl * 0.995, L.bowlH * 0.66, L.bowlZ + Math.cos(rad) * L.rBowl * 0.995);
    animGroup.add(pin);
  }
  pinGeo.dispose();

  // 2. Ergonomic S-Curve Wooden Handle
  const zHandleStart = L.bowlZ - L.rBowl + 0.014 * S;
  const zHandleEnd = zHandleStart - L.handleLen;
  const yHandleStart = L.bowlH * 0.78;
  const yHandleEnd = L.bowlH * 1.48 + L.handleLen * 0.25;

  const evalHandle = (u) => {
    const z = zHandleStart + (zHandleEnd - zHandleStart) * u;
    const y = yHandleStart + (yHandleEnd - yHandleStart) * Math.pow(u, 0.88) + Math.sin(u * Math.PI) * 0.014 * S;
    return [0, y, z];
  };
  const evalHandlePitch = (u) => {
    const pA = evalHandle(Math.max(0, u - 0.01));
    const pB = evalHandle(Math.min(1, u + 0.01));
    return Math.atan2(pB[1] - pA[1], -(pB[2] - pA[2]));
  };
  const evalHandleRadius = (u) => {
    if (u < 0.32) return L.rHandleBase + (L.rHandleWaist - L.rHandleBase) * (u / 0.32);
    return L.rHandleWaist + (L.rHandleTail - L.rHandleWaist) * ((u - 0.32) / 0.68);
  };

  const handlePts = [];
  const handleRadii = [];
  const segCount = 12;
  for (let i = 0; i <= segCount; i++) {
    const u = i / segCount;
    handlePts.push(evalHandle(u));
    handleRadii.push(evalHandleRadius(u));
  }
  const handleGeo = makeTaperedTube(handlePts, handleRadii, 22, 12, {
    profile: 'd_trim', aspect: 0.72, normalHint: [0, 1, 0], capEnds: true
  });
  const handleMesh = markNamedPart(makeMesh('ladle_handle_shaft', handleGeo, matWood));
  animGroup.add(handleMesh);
  handleGeo.dispose();

  // Bowl-to-handle sculpted neck gusset, ferrule collar & twin rivets
  const pNeck = evalHandle(0.06);
  const rxNeck = evalHandlePitch(0.06);
  const gussetGeo = makeRoundedBox(0.040 * S, 0.032 * S, 0.044 * S, 0.011 * S, 2, 2.3);
  const gussetMesh = markNamedPart(makeMesh('ladle_neck_gusset', gussetGeo, matDarkWood));
  gussetMesh.position.set(pNeck[0], pNeck[1] - 0.004 * S, pNeck[2] + 0.006 * S);
  gussetMesh.rotation.x = rxNeck * 0.8;
  animGroup.add(gussetMesh);
  gussetGeo.dispose();

  const pCollar = evalHandle(0.11);
  const rxCollar = evalHandlePitch(0.11);
  const neckCollarGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(evalHandleRadius(0.11) * 1.08, 0.0052 * S, 8, 16));
  const neckCollar = makeMesh('ladle_neck_collar', neckCollarGeo, matBrass);
  neckCollar.position.set(pCollar[0], pCollar[1], pCollar[2]);
  neckCollar.rotation.x = rxCollar;
  animGroup.add(neckCollar);
  neckCollarGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.0055 * S, 8, 6);
  for (const [side, sgn] of [['l', 1], ['r', -1]]) {
    const rv = makeMesh(`ladle_neck_rivet_${side}`, rivetGeo, matBrass);
    rv.position.set(sgn * 0.018 * S, pNeck[1] - 0.002 * S, pNeck[2] + 0.004 * S);
    animGroup.add(rv);
  }
  rivetGeo.dispose();

  // Ergonomic thumb rest & 3 carved shaft accent rings
  const pThumb = evalHandle(0.24);
  const rxThumb = evalHandlePitch(0.24);
  const thumbGeo = makeRoundedBox(0.028 * S, 0.012 * S, 0.038 * S, 0.005 * S, 2, 2.25);
  const thumbMesh = markNamedPart(makeMesh('ladle_thumb_rest', thumbGeo, matDarkWood));
  thumbMesh.position.set(pThumb[0], pThumb[1] + evalHandleRadius(0.24) * 0.65, pThumb[2]);
  thumbMesh.rotation.x = rxThumb;
  animGroup.add(thumbMesh);
  thumbGeo.dispose();

  for (const [rIdx, uPos, useBrass] of [[1, 0.36, false], [2, 0.74, true], [3, 0.80, false]]) {
    const pRing = evalHandle(uPos);
    const rxRing = evalHandlePitch(uPos);
    const rShaft = evalHandleRadius(uPos);
    const ringGeo = new THREE.TorusGeometry(rShaft * 1.04, 0.0040 * S, 8, 16);
    const ringMesh = makeMesh(`ladle_shaft_ring_${rIdx}`, ringGeo, useBrass ? matBrass : matDarkWood);
    ringMesh.position.set(pRing[0], pRing[1], pRing[2]);
    ringMesh.rotation.x = rxRing;
    animGroup.add(ringMesh);
    ringGeo.dispose();
  }

  // 3. Flared Pommel Cap, Brass Eyelet & Woodburned Maker's Mark Decal
  const pTail = evalHandle(1.0);
  const pommelGeo = makeRoundedBox(L.pommelW, L.pommelH, L.pommelD, 0.008 * S, 2, 2.3);
  const pommelMesh = markNamedPart(makeMesh('ladle_pommel_cap', pommelGeo, matDarkWood));
  pommelMesh.position.set(0, pTail[1] + 0.002 * S, pTail[2] - 0.016 * S);
  animGroup.add(pommelMesh);
  pommelGeo.dispose();

  const eyeGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(L.rEye, 0.0038 * S, 8, 16));
  const eyeMesh = markNamedPart(makeMesh('ladle_pommel_eye_ring', eyeGeo, matBrass));
  eyeMesh.rotation.x = Math.PI * 0.5;
  eyeMesh.position.set(0, pTail[1] + 0.002 * S, pTail[2] - 0.044 * S);
  animGroup.add(eyeMesh);
  eyeGeo.dispose();

  const matMakerDecal = makeCanvasDecal('mat_ladle_maker_decal', (ctx2d, w, h) => {
    const cx = w * 0.5, cy = h * 0.5, rad = w * 0.42;
    ctx2d.fillStyle = '#3B2314';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad - 8, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#F2C97D';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy - rad * 0.52);
    ctx2d.quadraticCurveTo(cx + rad * 0.42, cy, cx, cy + rad * 0.52);
    ctx2d.quadraticCurveTo(cx - rad * 0.42, cy, cx, cy - rad * 0.52);
    ctx2d.stroke();
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy - rad * 0.44);
    ctx2d.lineTo(cx, cy + rad * 0.46);
    ctx2d.stroke();
  }, { width: 128, height: 128, roughness: 0.52, metalness: 0.12, clipCircle: true });
  mountSurfaceDecal('ladle_maker_decal', pommelMesh, matMakerDecal, [L.pommelW * 0.72, L.pommelW * 0.72], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.004 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // 4. Optional Structure A: Simmering Broth & Culinary Garnish
  if (L.hasBroth) {
    const brothY = L.bowlH * 0.76;
    const rBroth = (L.rBowl - L.wallT) * 0.96;
    const brothGeo = makeLatheProfile([
      [0, L.bowlH * 0.46],
      [rBroth * 0.82, L.bowlH * 0.46],
      [rBroth, brothY - 0.004 * S],
      [rBroth * 0.94, brothY],
      [0, brothY + 0.003 * S]
    ], 20);
    const brothMesh = markNamedPart(makeMesh('ladle_broth_surface', brothGeo, matBroth, false));
    brothMesh.position.set(0, 0, L.bowlZ);
    animGroup.add(brothMesh);
    brothGeo.dispose();

    const carrotGeo = makeRoundedBox(0.018 * S, 0.012 * S, 0.018 * S, 0.0035 * S, 1, 2.4);
    for (const [ci, cx, cz, ry] of [[1, -0.022, 0.016, 0.4], [2, 0.026, -0.014, 1.1]]) {
      const cMesh = makeMesh(`ladle_garnish_carrot_${ci}`, carrotGeo, matCarrot);
      cMesh.position.set(cx * S, brothY + 0.002 * S, L.bowlZ + cz * S);
      cMesh.rotation.set((rand() - 0.5) * 0.12, ry, (rand() - 0.5) * 0.12);
      animGroup.add(cMesh);
    }
    carrotGeo.dispose();

    const herbGeo = makeSmoothBlob(0.014 * S, {
      wSeg: 8, hSeg: 6, amp: 0.08, freq: 2.6, scaleX: 1.35, scaleY: 0.25, scaleZ: 0.85, seed: 11
    });
    for (const [hi, hx, hz, ry] of [[1, 0.006, 0.018, 0.3], [2, -0.012, -0.022, -0.8], [3, 0.020, 0.008, 1.4]]) {
      const hMesh = makeMesh(`ladle_garnish_herb_${hi}`, herbGeo, matHerb);
      hMesh.position.set(hx * S, brothY + 0.0045 * S, L.bowlZ + hz * S);
      hMesh.rotation.set((rand() - 0.5) * 0.10, ry, (rand() - 0.5) * 0.10);
      animGroup.add(hMesh);
    }
    herbGeo.dispose();

    const bubbleGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);
    for (const [bi, bx, bz, bs] of [[1, -0.032, -0.006, 1.0], [2, 0.004, -0.004, 0.78]]) {
      const bub = makeMesh(`ladle_broth_bubble_${bi}`, bubbleGeo, matBroth, false);
      bub.position.set(bx * S, brothY + 0.003 * S, L.bowlZ + bz * S);
      bub.scale.set(bs, bs * 0.55, bs);
      animGroup.add(bub);
    }
    bubbleGeo.dispose();
  }

  // 5. Optional Structure B: Tactile Leather Grip Wrap & Brass Hanging Loop
  if (L.hasHangingLoop) {
    const wrapPts = [];
    const wrapRadii = [];
    for (let i = 0; i <= 6; i++) {
      const u = 0.42 + (i / 6) * 0.26;
      wrapPts.push(evalHandle(u));
      wrapRadii.push(evalHandleRadius(u) + 0.0034 * S);
    }
    const wrapGeo = makeTaperedTube(wrapPts, wrapRadii, 12, 12, {
      profile: 'd_trim', aspect: 0.74, normalHint: [0, 1, 0], capEnds: true
    });
    animGroup.add(markNamedPart(makeMesh('ladle_leather_wrap', wrapGeo, matLeather)));
    wrapGeo.dispose();

    for (const [wIdx, uEdge] of [[1, 0.42], [2, 0.68]]) {
      const pEdge = evalHandle(uEdge);
      const rxEdge = evalHandlePitch(uEdge);
      const cGeo = new THREE.TorusGeometry(evalHandleRadius(uEdge) + 0.0036 * S, 0.0038 * S, 8, 16);
      const cMesh = makeMesh(`ladle_wrap_collar_${wIdx}`, cGeo, matBrass);
      cMesh.position.set(pEdge[0], pEdge[1], pEdge[2]);
      cMesh.rotation.x = rxEdge;
      animGroup.add(cMesh);
      cGeo.dispose();
    }

    const hangRingGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(L.rRing, 0.0042 * S, 8, 18));
    const hangRing = markNamedPart(makeMesh('ladle_hang_ring', hangRingGeo, matBrass));
    hangRing.rotation.y = Math.PI * 0.5;
    hangRing.position.set(0, pTail[1] + 0.002 * S, pTail[2] - 0.060 * S);
    animGroup.add(hangRing);
    hangRingGeo.dispose();

    const cordBaseZ = pTail[2] - 0.074 * S;
    const cordBaseY = pTail[1] + 0.002 * S;
    const cordPts = [
      [0.005 * S, cordBaseY, cordBaseZ],
      [0.018 * S, cordBaseY - 0.012 * S, cordBaseZ - 0.028 * S],
      [0.014 * S, cordBaseY - 0.026 * S, cordBaseZ - 0.058 * S],
      [0, cordBaseY - 0.030 * S, cordBaseZ - 0.070 * S],
      [-0.014 * S, cordBaseY - 0.026 * S, cordBaseZ - 0.058 * S],
      [-0.018 * S, cordBaseY - 0.012 * S, cordBaseZ - 0.028 * S],
      [-0.005 * S, cordBaseY, cordBaseZ]
    ];
    const cordGeo = makeTaperedTube(cordPts, 0.0042 * S, 16, 8, { profile: 'round', capEnds: true });
    animGroup.add(markNamedPart(makeMesh('ladle_hang_cord', cordGeo, matLeather)));
    cordGeo.dispose();

    const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.012 * S, 0.014 * S, 0.003 * S, 1, 2.8));
    const claspMesh = makeMesh('ladle_hang_clasp', claspGeo, matBrass);
    claspMesh.position.set(0, cordBaseY, cordBaseZ - 0.004 * S);
    animGroup.add(claspMesh);
    claspGeo.dispose();
  }

  // 6. Standard Sockets & Physics Collider
  const pGrip = evalHandle(0.55);
  addSocket('pickup_center', animGroup, [0, L.bowlH * 0.65, 0], [0, 0, 0], { provides: 'pickup' });
  addSocket('grip', animGroup, [pGrip[0], pGrip[1], pGrip[2]], [0, 0, 0], { provides: 'tool' });
  addAutoCollider(animGroup, { name: 'col_ladle_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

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