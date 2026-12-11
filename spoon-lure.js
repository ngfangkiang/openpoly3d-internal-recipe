// Asset: spoon_lure | Pack: fishing_cozy | OpenPoly3D V1.0 Recipe
// Sculpted cupped S-curve casting spoon lure with rolling barrel swivel, treble hook, enamel stripe decal, and dressed feather tail.
export const meta = {
  id: 'spoon_lure',
  name: 'Fishing Spoon Lure',
  pack: 'fishing_cozy',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.24,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'collectible_pickup', 'fishing_tackle', 'customizable_colorway'],
  sceneTags: ['fishing', 'lure', 'spoon', 'tackle', 'cozy', 'outdoor', 'prop', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Geometric center of the spoon lure for hand pickup or tackle-box slotting',
    top_stack: 'Top barrel-swivel line-tie eye for attaching fishing line or water-trail VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_red_white',
      options: ['classic_red_white', 'gold_trout', 'copper_perch', 'arctic_chrome']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bladeWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.80,
      max: 1.30,
      step: 0.05
    },
    hasFeatherTail: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasFlipperTab: {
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
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Red-White Spoon',
      values: { colorway: 'classic_red_white', accentColor: '', bladeWidth: 1.0, hasFeatherTail: true, hasFlipperTab: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Ultralight Chrome Jig',
      values: { colorway: 'arctic_chrome', accentColor: '', bladeWidth: 0.80, hasFeatherTail: false, hasFlipperTab: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Trophy Gold Trolling Spoon',
      values: { colorway: 'gold_trout', accentColor: '', bladeWidth: 1.25, hasFeatherTail: true, hasFlipperTab: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'UV Night Glow Spoon',
      values: { colorway: 'copper_perch', accentColor: '#00E5FF', bladeWidth: 1.05, hasFeatherTail: true, hasFlipperTab: false, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Bare Flipper Spoon',
      values: { colorway: 'gold_trout', accentColor: '#FF9E2C', bladeWidth: 1.20, hasFeatherTail: false, hasFlipperTab: true, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'wooden_tackle_box',
    'bamboo_fishing_rod',
    'cork_fishing_bobber',
    'wicker_fish_creel'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, rand, strictLayout, inferSpatialPropRoleProfile,
    mountPivotAtLocal,
    makeMat, makeMesh, makeLoftSurface, makeLatheProfile, makeTaperedTube,
    makeBeveledExtrude, makeFeatherGeo, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_red_white', 'gold_trout', 'copper_perch', 'arctic_chrome'], 'classic_red_white');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bladeWidth = clamp(options.bladeWidth, 0.80, 1.30, 1.0);
  const hasFeatherTail = options.hasFeatherTail !== undefined ? Boolean(options.hasFeatherTail) : true;
  const hasFlipperTab = options.hasFlipperTab !== undefined ? Boolean(options.hasFlipperTab) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({ colorway, accentColor, bladeWidth, hasFeatherTail, hasFlipperTab, nightMode, scale: S });

  inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    classic_red_white: { metal: '#C8D2DC', enamel: '#C93B4B', stripe: '#FFF6E5', brass: '#D4A24C', hook: '#3A414A', feather: '#FFF6E5', thread: '#C93B4B', glow: '#FF9E2C' },
    gold_trout:        { metal: '#E2B44F', enamel: '#D4A24C', stripe: '#C93B4B', brass: '#C48E38', hook: '#3B3530', feather: '#F4C67A', thread: '#8B3A2B', glow: '#FF9E2C' },
    copper_perch:      { metal: '#C8784A', enamel: '#3B8C5A', stripe: '#F2C14E', brass: '#D4A24C', hook: '#343A42', feather: '#D9E5B2', thread: '#2E6F40', glow: '#00E5FF' },
    arctic_chrome:     { metal: '#D4DEE8', enamel: '#2F6FD6', stripe: '#EEF5FB', brass: '#A8B4C2', hook: '#323842', feather: '#DCEEFF', thread: '#2F6FD6', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_red_white;
  const glowHex = resolveHex(accentColor, pal.glow);

  const shankLen = 0.095 * S;
  const hookDrop = 0.056 * S;
  const hookPivotY = shankLen + hookDrop;
  const rSplitRing = 0.020 * S;
  const bladeBotY = hookPivotY + rSplitRing * 1.45;
  const bladeH = 0.30 * S;
  const bladeTopY = bladeBotY + bladeH;
  const swivelPivotY = bladeTopY + rSplitRing * 1.55;

  const L = strictLayout({
    S,
    bladeWidth,
    bladeH,
    bladeHalfW: 0.082 * bladeWidth * S,
    bladeThick: 0.024 * S,
    sCurveAmp: 0.016 * S,
    bladeBotY,
    bladeTopY,
    bladeMidY: bladeBotY + bladeH * 0.5,
    rSplitRing,
    rRingWire: 0.0048 * S,
    rGrommet: 0.013 * S,
    swivelPivotY,
    swivelBarrelH: 0.044 * S,
    rSwivelBarrel: 0.0115 * S,
    hookPivotY,
    shankLen,
    hookDrop,
    hookBendR: 0.052 * S,
    hookTipRise: 0.026 * S,
    rHookWire: 0.0058 * S,
    rBead: 0.015 * S,
    rEye: 0.021 * S
  });

  const matMetal = makeMat('mat_lure_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92,
    clearcoat: 0.35, clearcoatRoughness: 0.14
  });
  const matEnamel = makeMat('mat_lure_enamel', 'primary_surface', {
    color: pal.enamel, roughness: 0.30, metalness: 0.18, clearcoat: 0.50, clearcoatRoughness: 0.15
  });
  const matBrass = makeMat('mat_lure_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matHook = makeMat('mat_lure_hook', 'secondary_trim', {
    color: pal.hook, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.88
  });
  const matThread = makeMat('mat_lure_thread', 'cloth_accent', {
    color: pal.thread, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matFeather = makeMat('mat_lure_feather', 'cloth_accent', {
    color: pal.feather, roughness: 0.74, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matPupil = makeMat('mat_lure_pupil', 'glass_clear', {
    color: '#181C24', roughness: 0.10, metalness: 0.12
  });
  const matGlow = makeMat('mat_lure_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.14,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.14,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_red_white;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_lure_metal) matByName.mat_lure_metal.color.set(p.metal);
    if (matByName.mat_lure_enamel) matByName.mat_lure_enamel.color.set(p.enamel);
    if (matByName.mat_lure_brass) matByName.mat_lure_brass.color.set(p.brass);
    if (matByName.mat_lure_hook) matByName.mat_lure_hook.color.set(p.hook);
    if (matByName.mat_lure_thread) matByName.mat_lure_thread.color.set(p.thread);
    if (matByName.mat_lure_feather) matByName.mat_lure_feather.color.set(p.feather);
    if (matByName.mat_lure_glow) {
      matByName.mat_lure_glow.color.set(gHex);
      setDayEmissive(matByName.mat_lure_glow, gHex, 0.14);
      setNightEmissive(matByName.mat_lure_glow, gHex, 1.35);
    }
  });

  const evalSpoonZ = (t) => Math.sin(t * Math.PI * 2) * L.sCurveAmp;
  const evalSpoonHalfW = (t) => Math.max(0.18, Math.sin(Math.pow(t, 0.72) * Math.PI)) * L.bladeHalfW;

  const cupProfile = [];
  const profPts = 16;
  for (let i = 0; i < profPts; i++) {
    const a = (i / profPts) * Math.PI * 2;
    const u = Math.cos(a);
    const vThick = Math.sin(a);
    const cupZ = 0.52 * (u * u - 0.5);
    const v = cupZ + vThick * (0.28 + 0.10 * (1 - u * u));
    cupProfile.push([u, v]);
  }

  const spinePts = [];
  const stations = [];
  const stCount = 8;
  for (let i = 0; i <= stCount; i++) {
    const t = i / stCount;
    const y = L.bladeBotY + t * L.bladeH;
    spinePts.push([0, y, evalSpoonZ(t)]);
    const wScale = evalSpoonHalfW(t);
    const thScale = L.bladeThick * (0.72 + 0.36 * Math.sin(t * Math.PI));
    stations.push({ t, profile: cupProfile, scaleX: wScale, scaleY: thScale });
  }

  const bladeGeo = makeLoftSurface(spinePts, stations, {
    tubularSeg: 18,
    radialSeg: profPts,
    normalHint: [1, 0, 0],
    binormalHint: [0, 0, 1],
    smoothStep: true,
    smoothCapNormals: true
  });
  const bladeMesh = markNamedPart(makeMesh('spoon_blade_main', bladeGeo, matMetal));
  animGroup.add(bladeMesh);
  bladeGeo.dispose();

  const keelPts = [];
  const keelRadii = [];
  for (let i = 0; i <= 6; i++) {
    const t = 0.12 + (i / 6) * 0.76;
    const y = L.bladeBotY + t * L.bladeH;
    const zBack = evalSpoonZ(t) - L.bladeThick * 0.54;
    keelPts.push([0, y, zBack]);
    keelRadii.push(0.0085 * S * Math.sin((i / 6) * Math.PI * 0.8 + 0.1 * Math.PI));
  }
  const keelGeo = bakeConvexEdgeHighlight(makeTaperedTube(keelPts, keelRadii, 12, 8, { profile: 'd_trim', normalHint: [0, 0, -1] }));
  animGroup.add(markNamedPart(makeMesh('spoon_back_keel', keelGeo, matBrass)));
  keelGeo.dispose();

  const matStripeDecal = makeCanvasDecal('mat_spoon_stripe_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = pal.enamel;
    ctx2d.beginPath();
    ctx2d.ellipse(w * 0.5, h * 0.54, w * 0.44, h * 0.43, 0, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.fillStyle = pal.stripe;
    ctx2d.beginPath();
    ctx2d.ellipse(w * 0.5, h * 0.54, w * 0.16, h * 0.36, 0, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 6;
    for (let r = 0; r < 4; r++) {
      const cy = h * (0.34 + r * 0.13);
      ctx2d.beginPath();
      ctx2d.arc(w * 0.28, cy, w * 0.08, 0.2 * Math.PI, 0.8 * Math.PI);
      ctx2d.stroke();
      ctx2d.beginPath();
      ctx2d.arc(w * 0.72, cy, w * 0.08, 0.2 * Math.PI, 0.8 * Math.PI);
      ctx2d.stroke();
    }

    ctx2d.fillStyle = pal.metal;
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('1/2 OZ', w * 0.5, h * 0.84, w * 0.55);
  }, { width: 256, height: 384, roughness: 0.28, metalness: 0.18 });

  mountSurfaceDecal('spoon_enamel_decal', bladeMesh, matStripeDecal, [L.bladeHalfW * 1.48, L.bladeH * 0.72], {
    face: '+z',
    offsetUV: [0, -0.012 * S],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  const dimpleGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
  const dimpleCoords = [
    [-0.42, 0.34], [0.42, 0.34],
    [-0.36, 0.56], [0.36, 0.56]
  ];
  for (let i = 0; i < dimpleCoords.length; i++) {
    const [xFrac, tFrac] = dimpleCoords[i];
    const hw = evalSpoonHalfW(tFrac);
    const dMesh = makeMesh(`spoon_dimple_${i + 1}`, dimpleGeo, matBrass);
    dMesh.scale.set(1.0, 1.3, 0.42);
    dMesh.position.set(xFrac * hw, L.bladeBotY + tFrac * L.bladeH, evalSpoonZ(tFrac) - L.bladeThick * 0.42);
    animGroup.add(dMesh);
  }
  dimpleGeo.dispose();

  const eyeT = 0.74;
  const eyeY = L.bladeBotY + eyeT * L.bladeH;
  const eyeZ = evalSpoonZ(eyeT) + L.bladeThick * 0.24;
  const eyeBezelGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(L.rEye, 0.0052 * S, 8, 16));
  const eyeBezel = markNamedPart(makeMesh('spoon_eye_bezel', eyeBezelGeo, matBrass));
  eyeBezel.position.set(0, eyeY, eyeZ);
  animGroup.add(eyeBezel);
  eyeBezelGeo.dispose();

  const eyeIrisGeo = new THREE.SphereGeometry(L.rEye * 0.88, 12, 8);
  const eyeIris = makeMesh('spoon_eye_iris', eyeIrisGeo, matGlow, false);
  eyeIris.scale.set(1.0, 1.0, 0.36);
  eyeIris.position.set(0, eyeY, eyeZ + 0.002 * S);
  animGroup.add(eyeIris);
  eyeIrisGeo.dispose();

  const eyePupilGeo = new THREE.SphereGeometry(L.rEye * 0.44, 10, 8);
  const eyePupil = makeMesh('spoon_eye_pupil', eyePupilGeo, matPupil, false);
  eyePupil.scale.set(1.0, 1.0, 0.42);
  eyePupil.position.set(0, eyeY, eyeZ + 0.007 * S);
  animGroup.add(eyePupil);
  eyePupilGeo.dispose();

  const grommetGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(L.rGrommet, 0.0055 * S, 8, 14));
  const topGrommet = makeMesh('spoon_top_grommet', grommetGeo, matBrass);
  topGrommet.position.set(0, L.bladeTopY - 0.004 * S, evalSpoonZ(1.0));
  animGroup.add(topGrommet);

  const botGrommet = makeMesh('spoon_bot_grommet', grommetGeo, matBrass);
  botGrommet.position.set(0, L.bladeBotY + 0.004 * S, evalSpoonZ(0.0));
  animGroup.add(botGrommet);
  grommetGeo.dispose();

  const splitRingGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(L.rSplitRing, L.rRingWire, 8, 16));
  const topRing = markNamedPart(makeMesh('spoon_top_split_ring', splitRingGeo, matMetal));
  topRing.rotation.y = Math.PI * 0.5;
  topRing.position.set(0, L.bladeTopY + L.rSplitRing * 0.72, 0);
  animGroup.add(topRing);

  const botRing = markNamedPart(makeMesh('spoon_bot_split_ring', splitRingGeo, matMetal));
  botRing.rotation.y = Math.PI * 0.5;
  botRing.position.set(0, L.bladeBotY - L.rSplitRing * 0.72, 0);
  animGroup.add(botRing);
  splitRingGeo.dispose();

  const swivelPivot = markNamedPart(mountPivotAtLocal('swivel_pivot', animGroup, [0, L.swivelPivotY, 0], {
    role: 'barrel_swivel',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] }
  }));

  const swivelEyeGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(0.0125 * S, 0.0042 * S, 8, 14));
  const swivelEyeBot = makeMesh('swivel_eye_bot', swivelEyeGeo, matBrass);
  swivelEyeBot.position.set(0, 0.008 * S, 0);
  swivelPivot.add(swivelEyeBot);

  const swivelBarrelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0.016 * S],
    [L.rSwivelBarrel * 0.72, 0.016 * S],
    [L.rSwivelBarrel, 0.024 * S],
    [L.rSwivelBarrel * 1.12, 0.038 * S],
    [L.rSwivelBarrel, 0.052 * S],
    [L.rSwivelBarrel * 0.72, 0.016 * S + L.swivelBarrelH],
    [0, 0.016 * S + L.swivelBarrelH]
  ], 12));
  swivelPivot.add(markNamedPart(makeMesh('swivel_barrel', swivelBarrelGeo, matBrass)));
  swivelBarrelGeo.dispose();

  const swivelCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [L.rSwivelBarrel * 1.18, 0], [L.rSwivelBarrel * 1.18, 0.007 * S], [0, 0.007 * S]
  ], 12));
  const swColBot = makeMesh('swivel_collar_bot', swivelCollarGeo, matMetal);
  swColBot.position.set(0, 0.019 * S, 0);
  swivelPivot.add(swColBot);
  const swColTop = makeMesh('swivel_collar_top', swivelCollarGeo, matMetal);
  swColTop.position.set(0, 0.016 * S + L.swivelBarrelH - 0.010 * S, 0);
  swivelPivot.add(swColTop);
  swivelCollarGeo.dispose();

  const swivelEyeTop = makeMesh('swivel_eye_top', swivelEyeGeo, matBrass);
  swivelEyeTop.rotation.y = Math.PI * 0.5;
  swivelEyeTop.position.set(0, 0.024 * S + L.swivelBarrelH, 0);
  swivelPivot.add(swivelEyeTop);
  swivelEyeGeo.dispose();

  const hookPivot = markNamedPart(mountPivotAtLocal('hook_pivot', animGroup, [0, L.hookPivotY, 0], {
    role: 'treble_hook_swing',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x', 'z'],
    limitsDeg: { x: [-45, 45], z: [-45, 45] }
  }));

  const trebleEyeGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(0.012 * S, 0.0044 * S, 8, 14));
  const trebleEye = makeMesh('treble_hook_eye', trebleEyeGeo, matHook);
  trebleEye.position.set(0, -0.004 * S, 0);
  hookPivot.add(trebleEye);
  trebleEyeGeo.dispose();

  const shankGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -L.shankLen],
    [L.rHookWire * 1.65, -L.shankLen],
    [L.rHookWire * 1.35, -L.shankLen * 0.5],
    [L.rHookWire * 1.25, -0.010 * S],
    [0, -0.010 * S]
  ], 10));
  hookPivot.add(markNamedPart(makeMesh('treble_hook_shank', shankGeo, matHook)));
  shankGeo.dispose();

  const beadGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rBead, 1)));
  const attractorBead = markNamedPart(makeMesh('lure_attractor_bead', beadGeo, matGlow, false));
  attractorBead.position.set(0, -0.022 * S, 0);
  hookPivot.add(attractorBead);
  beadGeo.dispose();

  for (let i = 0; i < 3; i++) {
    const ang = i * ((Math.PI * 2) / 3) + Math.PI / 6;
    const cx = Math.cos(ang);
    const sz = Math.sin(ang);

    const prongPts = [
      [cx * L.rHookWire * 0.6, -L.shankLen * 0.82, sz * L.rHookWire * 0.6],
      [cx * L.hookBendR * 0.30, -L.shankLen - L.hookDrop * 0.78, sz * L.hookBendR * 0.30],
      [cx * L.hookBendR * 0.68, -L.shankLen - L.hookDrop, sz * L.hookBendR * 0.68],
      [cx * L.hookBendR, -L.shankLen - L.hookDrop * 0.45, sz * L.hookBendR],
      [cx * L.hookBendR * 0.96, -L.shankLen + L.hookTipRise, sz * L.hookBendR * 0.96]
    ];
    const prongRadii = [L.rHookWire * 1.05, L.rHookWire, L.rHookWire, L.rHookWire * 0.85, L.rHookWire * 0.24];
    const prongGeo = bakeConvexEdgeHighlight(makeTaperedTube(prongPts, prongRadii, 12, 8));
    hookPivot.add(makeMesh(`treble_prong_${i + 1}`, prongGeo, matHook));
    prongGeo.dispose();

    const barbPts = [
      [cx * L.hookBendR * 0.95, -L.shankLen + L.hookTipRise * 0.55, sz * L.hookBendR * 0.95],
      [cx * L.hookBendR * 0.74, -L.shankLen + L.hookTipRise * 0.08, sz * L.hookBendR * 0.74]
    ];
    const barbGeo = makeTaperedTube(barbPts, [L.rHookWire * 0.65, L.rHookWire * 0.20], 4, 6);
    hookPivot.add(makeMesh(`treble_barb_${i + 1}`, barbGeo, matHook));
    barbGeo.dispose();
  }

  if (hasFeatherTail) {
    const wrapGeo = makeLatheProfile([
      [0, -L.shankLen * 0.72],
      [L.rHookWire * 2.55, -L.shankLen * 0.68],
      [L.rHookWire * 2.85, -L.shankLen * 0.48],
      [L.rHookWire * 2.40, -L.shankLen * 0.30],
      [0, -L.shankLen * 0.28]
    ], 12);
    hookPivot.add(markNamedPart(makeMesh('teaser_thread_wrap', wrapGeo, matThread)));
    wrapGeo.dispose();

    const featherGeo = makeFeatherGeo(0.095 * S, 0.032 * S, 0.008 * S, {
      segL: 5, ringPts: 6, droop: 0.012 * S, side: 'l', style: 'avian_organic'
    });
    for (let i = 0; i < 6; i++) {
      const ang = (i / 6) * Math.PI * 2 + (rand() - 0.5) * 0.12;
      const isOuter = i % 2 === 0;
      const fMat = isOuter ? matFeather : matThread;
      const fMesh = makeMesh(`teaser_feather_${i + 1}`, featherGeo, fMat);
      fMesh.position.set(
        Math.cos(ang) * L.rHookWire * 1.9,
        -L.shankLen * 0.48,
        Math.sin(ang) * L.rHookWire * 1.9
      );
      fMesh.rotation.order = 'YXZ';
      fMesh.rotation.y = Math.atan2(Math.cos(ang), Math.sin(ang));
      fMesh.rotation.x = Math.PI * 0.5 - (isOuter ? 0.36 : 0.22) + (rand() - 0.5) * 0.08;
      fMesh.scale.setScalar(isOuter ? 1.0 : 0.82);
      hookPivot.add(fMesh);
    }
    featherGeo.dispose();
  }

  if (hasFlipperTab) {
    const tabPts = [
      [-0.011 * S, 0],
      [0.011 * S, 0],
      [0.028 * S, -0.048 * S],
      [0.016 * S, -0.072 * S],
      [0, -0.080 * S],
      [-0.016 * S, -0.072 * S],
      [-0.028 * S, -0.048 * S]
    ];
    const tabGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(tabPts, 0.009 * S, 0.003 * S, {
      axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1
    }));
    const tabMesh = markNamedPart(makeMesh('lure_flipper_tab', tabGeo, matEnamel));
    tabMesh.position.set(0, -0.006 * S, L.rSplitRing * 0.65);
    tabMesh.rotation.x = -0.34;
    hookPivot.add(tabMesh);
    tabGeo.dispose();

    const tabCollarGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(0.0095 * S, 0.0032 * S, 8, 12));
    const tabCollar = makeMesh('lure_flipper_ring', tabCollarGeo, matBrass);
    tabCollar.position.set(0, -0.005 * S, L.rSplitRing * 0.58);
    hookPivot.add(tabCollar);
    tabCollarGeo.dispose();
  }

  addSocket('pickup_center', animGroup, [0, L.bladeMidY, 0], [0, 0, 0], { provides: 'pickup' });
  addSocket('top_stack', swivelPivot, [0, 0.036 * S + L.swivelBarrelH, 0], [0, 0, 0], { accepts: ['vfx_trail', 'prop_small'] });
  addAutoCollider(animGroup, {
    name: 'col_spoon_lure_main',
    type: 'capsule',
    axis: 'y',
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