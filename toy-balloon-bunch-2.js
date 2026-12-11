// Asset: toy_balloon_bunch | Pack: holiday | OpenPoly3D V1.0 Recipe
// Vinyl-chibi festive toy balloon bouquet tethered to a weighted gift-box plinth
// Interactive prop with breeze-sway canopy_pivot, foil star topper, and fairy-light night mode

export const meta = {
  id: 'toy_balloon_bunch',
  name: 'Toy Balloon Bunch',
  pack: 'holiday',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.48,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'festive_decor', 'night_illuminated', 'customizable_colorway'],
  sceneTags: ['holiday', 'toy', 'balloon', 'party', 'carnival', 'celebration', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Apex of the balloon bouquet for floating confetti or status VFX',
    slot_1: 'Weighted gift-box anchor collar for attaching small party tags or charms'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'carnival_bright',
      options: ['carnival_bright', 'pastel_dream', 'gold_gala']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    balloonCount: {
      type: 'number',
      group: 'structure',
      default: 5,
      min: 3,
      max: 7,
      step: 1
    },
    hasStarBalloon: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    bunchHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.55,
      min: 1.15,
      max: 2.05,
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
      label: 'Carnival Star Bouquet',
      values: { colorway: 'carnival_bright', accentColor: '', balloonCount: 5, hasStarBalloon: true, bunchHeight: 1.55, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Mini Pastel Trio',
      values: { colorway: 'pastel_dream', accentColor: '', balloonCount: 3, hasStarBalloon: false, bunchHeight: 1.15, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Gala Tower',
      values: { colorway: 'gold_gala', accentColor: '', balloonCount: 7, hasStarBalloon: true, bunchHeight: 2.05, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Fairy-Lit Night Bunch',
      values: { colorway: 'carnival_bright', accentColor: '#00E5FF', balloonCount: 6, hasStarBalloon: true, bunchHeight: 1.65, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Classic Round Bouquet',
      values: { colorway: 'pastel_dream', accentColor: '#FF9E2C', balloonCount: 5, hasStarBalloon: false, bunchHeight: 1.35, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'holiday_gift_stack',
    'carnival_confetti_cannon',
    'festive_bunting_stand',
    'toy_plush_bear_box'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, rand,
    mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeBeveledExtrude,
    makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, inferSpatialPropRoleProfile,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['carnival_bright', 'pastel_dream', 'gold_gala'], 'carnival_bright');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const balloonCount = clampInt(options.balloonCount, 3, 7, 5);
  const hasStarBalloon = options.hasStarBalloon !== undefined ? Boolean(options.hasStarBalloon) : true;
  const bunchHeight = clamp(options.bunchHeight, 1.15, 2.05, 1.55);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, balloonCount, hasStarBalloon, bunchHeight, nightMode, scale: scaleVal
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
    carnival_bright: {
      box: '#FFF6E5',
      ribbon: '#C93B4B',
      plinth: '#3A414A',
      brass: '#D4A24C',
      star: '#FFCA3A',
      string: '#F3E9D2',
      led: '#FF9E2C',
      balloons: ['#E63946', '#2F6FD6', '#FFB703', '#3B8C5A', '#FF6B9D']
    },
    pastel_dream: {
      box: '#EEF5FB',
      ribbon: '#FF8A80',
      plinth: '#6E7A8A',
      brass: '#E2C285',
      star: '#FFE5EC',
      string: '#FFF6E5',
      led: '#FF8A80',
      balloons: ['#FF9EAA', '#8FD3F4', '#FFE184', '#A8E6CF', '#C9B1FF']
    },
    gold_gala: {
      box: '#2E333B',
      ribbon: '#D4A24C',
      plinth: '#1E2228',
      brass: '#F2C14E',
      star: '#FFD166',
      string: '#E2C285',
      led: '#FFCA3A',
      balloons: ['#D4A24C', '#FFF6E5', '#C93B4B', '#3A414A', '#E6B84C']
    }
  };
  const pal = PALETTES[colorway] || PALETTES.carnival_bright;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const plinthW = 0.34 * S;
  const plinthH = 0.038 * S;
  const plinthD = 0.34 * S;
  const boxW = 0.27 * S;
  const boxH = 0.21 * S;
  const boxD = 0.27 * S;
  const lidW = 0.298 * S;
  const lidH = 0.052 * S;
  const lidD = 0.298 * S;
  const boxBotY = plinthH - 0.006 * S;
  const lidBotY = boxBotY + boxH - 0.012 * S;
  const lidTopY = lidBotY + lidH;
  const rRing = 0.028 * S;
  const ringAnchorY = lidTopY + 0.034 * S;
  const spanH = Math.max(0.84 * S, bunchHeight * S - ringAnchorY);
  const rBalloon = 0.138 * S;
  const hBalloon = 0.170 * S;
  const rStar = 0.182 * S;
  const starThick = 0.064 * S;
  const rString = 0.0042 * S;
  const rLed = 0.014 * S;

  const L = strictLayout({
    S, plinthW, plinthH, plinthD, boxW, boxH, boxD, lidW, lidH, lidD,
    boxBotY, lidBotY, lidTopY, rRing, ringAnchorY, spanH,
    rBalloon, hBalloon, rStar, starThick, rString, rLed,
    balloonCount, hasStarBalloon
  });

  const smoothVal = roleProfile ? clamp(roleProfile.smoothness, 2.15, 2.55, 2.32) : 2.32;

  const matPlinth = makeMat('mat_weight_plinth', 'stone_mineral', {
    color: pal.plinth, roughness: 0.84, metalness: 0.04, weathering: 'subtle'
  });
  const matBox = makeMat('mat_weight_box', 'cloth_accent', {
    color: pal.box, roughness: 0.78, metalness: 0.02, microTexture: true, microKind: 'cloth_fold'
  });
  const matRibbon = makeMat('mat_weight_ribbon', 'secondary_trim', {
    color: pal.ribbon, roughness: 0.44, metalness: 0.08, clearcoat: 0.25, clearcoatRoughness: 0.35
  });
  const matBrass = makeMat('mat_anchor_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matString = makeMat('mat_balloon_string', 'secondary_trim', {
    color: pal.string, roughness: 0.74, metalness: 0.02
  });
  const matStar = makeMat('mat_star_foil', 'metal_hardware', {
    color: pal.star, roughness: 0.16, metalness: 0.54, hdrMetalness: 0.88,
    clearcoat: 0.80, clearcoatRoughness: 0.12
  });
  const matLed = makeMat('mat_balloon_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.16,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const balloonMats = pal.balloons.map((hex, idx) => makeMat(`mat_balloon_${idx}`, 'primary_surface', {
    color: hex, roughness: 0.26, metalness: 0.06,
    clearcoat: 0.68, clearcoatRoughness: 0.14,
    aoMode: 'warm', aoBottom: 0.86, aoTop: 1.04
  }));

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.carnival_bright;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_weight_plinth) matByName.mat_weight_plinth.color.set(p.plinth);
    if (matByName.mat_weight_box) matByName.mat_weight_box.color.set(p.box);
    if (matByName.mat_weight_ribbon) matByName.mat_weight_ribbon.color.set(p.ribbon);
    if (matByName.mat_anchor_brass) matByName.mat_anchor_brass.color.set(p.brass);
    if (matByName.mat_balloon_string) matByName.mat_balloon_string.color.set(p.string);
    if (matByName.mat_star_foil) matByName.mat_star_foil.color.set(p.star);
    p.balloons.forEach((hex, idx) => {
      const m = matByName[`mat_balloon_${idx}`];
      if (m) m.color.set(hex);
    });
    if (matByName.mat_balloon_led) {
      matByName.mat_balloon_led.color.set(lHex);
      setDayEmissive(matByName.mat_balloon_led, lHex, 0.16);
      setNightEmissive(matByName.mat_balloon_led, lHex, 1.45);
    }
  });

  // ---- Primary Base: Weighted Toy Gift-Box Plinth ----
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.012 * S, {
    segments: 2, smoothness: smoothVal, taper: 0.94
  }));
  const plinthMesh = markNamedPart(makeMesh('weight_plinth', plinthGeo, matPlinth));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const boxGeo = makeRoundedBox(L.boxW, L.boxH, L.boxD, 0.018 * S, {
    segments: 2, smoothness: smoothVal, taper: 0.96
  });
  const boxMesh = markNamedPart(makeMesh('weight_box', boxGeo, matBox));
  boxMesh.position.set(0, L.boxBotY + L.boxH * 0.5, 0);
  animGroup.add(boxMesh);
  boxGeo.dispose();

  const lidGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.lidW, L.lidH, L.lidD, 0.014 * S, {
    segments: 2, smoothness: smoothVal, taper: 0.97
  }));
  const lidMesh = markNamedPart(makeMesh('weight_lid', lidGeo, matBox));
  lidMesh.position.set(0, L.lidBotY + L.lidH * 0.5, 0);
  animGroup.add(lidMesh);
  lidGeo.dispose();

  // Crossed gift ribbons stepped cleanly to prevent coplanar Z-fighting
  const ribW = 0.046 * S;
  const ribBoxXGeo = makeRoundedBox(ribW, L.boxH - 0.016 * S, L.boxD + 0.016 * S, 0.005 * S, { segments: 1, smoothness: 2.5 });
  const ribBoxX = makeMesh('weight_ribbon_x', ribBoxXGeo, matRibbon);
  ribBoxX.position.set(0, L.boxBotY + L.boxH * 0.48, 0);
  animGroup.add(ribBoxX);
  ribBoxXGeo.dispose();

  const ribBoxZGeo = makeRoundedBox(L.boxW + 0.018 * S, L.boxH - 0.010 * S, ribW, 0.005 * S, { segments: 1, smoothness: 2.5 });
  const ribBoxZ = makeMesh('weight_ribbon_z', ribBoxZGeo, matRibbon);
  ribBoxZ.position.set(0, L.boxBotY + L.boxH * 0.49, 0);
  animGroup.add(ribBoxZ);
  ribBoxZGeo.dispose();

  const ribLidXGeo = makeRoundedBox(ribW + 0.004 * S, L.lidH + 0.010 * S, L.lidD + 0.014 * S, 0.005 * S, { segments: 1, smoothness: 2.5 });
  const ribLidX = makeMesh('weight_lid_ribbon_x', ribLidXGeo, matRibbon);
  ribLidX.position.set(0, L.lidBotY + L.lidH * 0.5 + 0.002 * S, 0);
  animGroup.add(ribLidX);
  ribLidXGeo.dispose();

  const ribLidZGeo = makeRoundedBox(L.lidW + 0.016 * S, L.lidH + 0.014 * S, ribW + 0.004 * S, 0.005 * S, { segments: 1, smoothness: 2.5 });
  const ribLidZ = makeMesh('weight_lid_ribbon_z', ribLidZGeo, matRibbon);
  ribLidZ.position.set(0, L.lidBotY + L.lidH * 0.5 + 0.004 * S, 0);
  animGroup.add(ribLidZ);
  ribLidZGeo.dispose();

  // Sculpted bow loops around anchor collar on lid top
  for (const sx of [-1, 1]) {
    const loopPts = [
      [sx * 0.022 * S, L.lidTopY + 0.008 * S, 0],
      [sx * 0.068 * S, L.lidTopY + 0.056 * S, 0.014 * S],
      [sx * 0.092 * S, L.lidTopY + 0.032 * S, 0.0],
      [sx * 0.066 * S, L.lidTopY + 0.008 * S, -0.014 * S],
      [sx * 0.022 * S, L.lidTopY + 0.008 * S, 0]
    ];
    const loopGeo = makeTaperedTube(loopPts, [0.012 * S, 0.018 * S, 0.016 * S, 0.012 * S], 12, 6, {
      profile: 'ribbon', aspect: 0.48, capEnds: true
    });
    const loopMesh = makeMesh(`weight_bow_loop_${sx > 0 ? 'l' : 'r'}`, loopGeo, matRibbon);
    animGroup.add(loopMesh);
    loopGeo.dispose();
  }

  // Brass anchor collar & eyelet ring embedded into lid top
  const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.036 * S, 0],
    [0.036 * S, 0.012 * S],
    [0.024 * S, 0.022 * S],
    [0.020 * S, 0.032 * S],
    [0, 0.032 * S]
  ], 14));
  const collarMesh = markNamedPart(makeMesh('weight_anchor_collar', collarGeo, matBrass));
  collarMesh.position.set(0, L.lidTopY - 0.006 * S, 0);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const ringGeo = new THREE.TorusGeometry(L.rRing, 0.0075 * S, 8, 16);
  const ringMesh = markNamedPart(makeMesh('weight_anchor_ring', ringGeo, matBrass));
  ringMesh.position.set(0, L.ringAnchorY, 0);
  animGroup.add(ringMesh);
  ringGeo.dispose();

  // Festive front & back tag decals on the gift-box weight
  const matTagDecal = makeCanvasDecal('mat_weight_tag_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('PARTY!', w * 0.5, h * 0.52, w - 36);
  }, { width: 256, height: 128, roughness: 0.42, metalness: 0.05 });

  mountSurfaceDecal('weight_front_tag', boxMesh, matTagDecal, [0.145 * S, 0.072 * S], {
    face: '+z',
    offsetUV: [0.048 * S, -0.022 * S],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });
  mountSurfaceDecal('weight_back_tag', boxMesh, matTagDecal, [0.145 * S, 0.072 * S], {
    face: '-z',
    offsetUV: [-0.048 * S, -0.022 * S],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  // ---- Canopy Pivot: Zeroed Rest Pose Breeze Sway Hub ----
  const canopyPivot = markNamedPart(mountPivotAtLocal('canopy_pivot', animGroup, [0, L.ringAnchorY, 0], {
    role: 'balloon_sway',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x', 'z'],
    limitsDeg: { x: [-18, 18], z: [-18, 18] },
    idleMotion: { swayAmpDeg: 4.5, swayHz: 0.6 }
  }));

  // Ribbon cinch knot & cascading curly ribbon tails at string convergence
  const cinchY = 0.075 * S;
  const cinchGeo = makeLatheProfile([
    [0, -0.018 * S],
    [0.018 * S, -0.018 * S],
    [0.026 * S, 0],
    [0.018 * S, 0.018 * S],
    [0, 0.018 * S]
  ], 12);
  const cinchMesh = markNamedPart(makeMesh('bunch_cinch_collar', cinchGeo, matRibbon));
  cinchMesh.position.set(0, cinchY, 0);
  canopyPivot.add(cinchMesh);
  cinchGeo.dispose();

  for (const [tIdx, sx, sz] of [[1, -1, 1], [2, 1, -1]]) {
    const tailPts = [
      [sx * 0.012 * S, cinchY, sz * 0.010 * S],
      [sx * 0.056 * S, cinchY - 0.032 * S, sz * 0.045 * S],
      [sx * 0.038 * S, cinchY - 0.078 * S, sz * 0.072 * S],
      [sx * 0.078 * S, cinchY - 0.118 * S, sz * 0.056 * S]
    ];
    const tailGeo = makeTaperedTube(tailPts, [0.010 * S, 0.012 * S, 0.010 * S, 0.005 * S], 12, 6, {
      profile: 'ribbon', aspect: 0.35, capEnds: true
    });
    const tailMesh = makeMesh(`bunch_ribbon_tail_${tIdx}`, tailGeo, matRibbon);
    canopyPivot.add(tailMesh);
    tailGeo.dispose();
  }

  // Localized fairy-light LED pearls around the cinch collar (<= 10% emissive accent)
  const ledGeo = new THREE.SphereGeometry(L.rLed, 8, 6);
  for (let li = 0; li < 4; li++) {
    const ang = (li / 4) * Math.PI * 2 + Math.PI * 0.25;
    const led = makeMesh(`fairy_led_${li + 1}`, ledGeo, matLed, false);
    led.position.set(Math.cos(ang) * 0.028 * S, cinchY + (li % 2 === 0 ? 0.008 * S : -0.008 * S), Math.sin(ang) * 0.028 * S);
    canopyPivot.add(led);
  }
  ledGeo.dispose();

  // Reusable watertight latex balloon & tie-knot lathe profiles
  const balloonGeo = makeLatheProfile([
    [0, -L.hBalloon],
    [0.022 * S, -L.hBalloon + 0.012 * S],
    [0.068 * S, -L.hBalloon * 0.62],
    [0.116 * S, -L.hBalloon * 0.20],
    [L.rBalloon, L.hBalloon * 0.14],
    [L.rBalloon * 0.94, L.hBalloon * 0.48],
    [L.rBalloon * 0.68, L.hBalloon * 0.80],
    [L.rBalloon * 0.34, L.hBalloon * 0.96],
    [0, L.hBalloon]
  ], 18);

  const knotGeo = makeLatheProfile([
    [0, -0.022 * S],
    [0.020 * S, -0.020 * S],
    [0.010 * S, -0.004 * S],
    [0.018 * S, 0.012 * S],
    [0, 0.014 * S]
  ], 10);

  // Pre-verified non-overlapping 3D balloon slots (sum-of-radii spacing guaranteed)
  const SLOTS = [
    { x: -0.235, yDrop: 0.35, z: 0.135, tiltX: 0.14, tiltZ: 0.22, sc: 1.02 },
    { x: 0.235, yDrop: 0.33, z: 0.125, tiltX: 0.12, tiltZ: -0.20, sc: 1.00 },
    { x: 0.018, yDrop: 0.36, z: -0.245, tiltX: -0.22, tiltZ: -0.04, sc: 1.04 },
    { x: -0.015, yDrop: 0.54, z: 0.275, tiltX: 0.26, tiltZ: 0.05, sc: 0.96 },
    { x: -0.265, yDrop: 0.53, z: -0.165, tiltX: -0.16, tiltZ: 0.24, sc: 0.98 },
    { x: 0.265, yDrop: 0.52, z: -0.155, tiltX: -0.15, tiltZ: -0.24, sc: 0.95 },
    { x: 0.012, yDrop: 0.17, z: -0.015, tiltX: -0.04, tiltZ: 0.06, sc: 1.05 }
  ];

  let topApexY = 0;
  for (let i = 0; i < L.balloonCount; i++) {
    const slot = SLOTS[i];
    const useLowerApex = (i === 6 && L.hasStarBalloon);
    const bx = (useLowerApex ? 0.015 : slot.x) * S;
    const bz = (useLowerApex ? -0.015 : slot.z) * S;
    const rawY = L.spanH - (useLowerApex ? 0.65 : slot.yDrop) * S;
    const by = Math.max(0.35 * S, rawY);
    const bScale = slot.sc;
    const matB = balloonMats[i % balloonMats.length];

    const bMesh = markNamedPart(makeMesh(`balloon_${i + 1}`, balloonGeo, matB));
    bMesh.position.set(bx, by, bz);
    bMesh.scale.set(bScale, bScale, bScale);
    bMesh.rotation.set(slot.tiltX + (rand() - 0.5) * 0.06, 0, slot.tiltZ + (rand() - 0.5) * 0.06);
    canopyPivot.add(bMesh);

    // Compute knot anchor at bottom of tilted balloon
    const localBot = new THREE.Vector3(0, -L.hBalloon * bScale, 0).applyEuler(bMesh.rotation);
    const kx = bx + localBot.x;
    const ky = by + localBot.y;
    const kz = bz + localBot.z;

    const kMesh = makeMesh(`balloon_knot_${i + 1}`, knotGeo, matB);
    kMesh.position.set(kx, ky, kz);
    kMesh.rotation.copy(bMesh.rotation);
    canopyPivot.add(kMesh);

    // Curved tether string from brass anchor ring through cinch collar into balloon knot
    const midY = cinchY + (ky - cinchY) * 0.52;
    const bowOut = 0.022 * S;
    const strPts = [
      [0, -0.006 * S, 0],
      [bx * 0.06, cinchY, bz * 0.06],
      [kx * 0.48 + (bx >= 0 ? bowOut : -bowOut), midY, kz * 0.48],
      [kx, ky + 0.008 * S, kz]
    ];
    const strGeo = makeTaperedTube(strPts, [L.rString, L.rString * 0.92], 14, 6, { capEnds: true });
    const strMesh = makeMesh(`balloon_string_${i + 1}`, strGeo, matString);
    canopyPivot.add(strMesh);
    strGeo.dispose();

    const peakY = by + L.hBalloon * bScale;
    if (peakY > topApexY) topApexY = peakY;
  }
  balloonGeo.dispose();
  knotGeo.dispose();

  // ---- Optional Hero Foil Star Balloon at Apex ----
  if (L.hasStarBalloon) {
    const starPts = [];
    for (let k = 0; k < 10; k++) {
      const a = (k / 10) * Math.PI * 2 + Math.PI * 0.5;
      const rad = k % 2 === 0 ? L.rStar : L.rStar * 0.48;
      starPts.push([Math.cos(a) * rad, Math.sin(a) * rad]);
    }
    const starGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(starPts, L.starThick, 0.024 * S, {
      axis: 'z', cornerRadius: 0.016 * S, bevelSegments: 2, smoothBevel: true
    }));
    const starY = Math.max(0.56 * S, L.spanH - 0.135 * S);
    const starMesh = markNamedPart(makeMesh('balloon_star_hero', starGeo, matStar));
    starMesh.position.set(0.012 * S, starY, 0.010 * S);
    starMesh.rotation.set(0.06, -0.16, 0.08);
    canopyPivot.add(starMesh);
    starGeo.dispose();

    const starBotY = starY - L.rStar * 0.72;
    const starNeckGeo = makeLatheProfile([
      [0, -0.024 * S],
      [0.022 * S, -0.022 * S],
      [0.012 * S, 0],
      [0.024 * S, 0.020 * S],
      [0, 0.020 * S]
    ], 10);
    const starNeck = makeMesh('balloon_star_neck', starNeckGeo, matStar);
    starNeck.position.set(0.012 * S, starBotY, 0.010 * S);
    canopyPivot.add(starNeck);
    starNeckGeo.dispose();

    const starStrGeo = makeTaperedTube([
      [0, -0.006 * S, 0],
      [0.006 * S, cinchY, 0.004 * S],
      [-0.012 * S, cinchY + (starBotY - cinchY) * 0.5, 0.016 * S],
      [0.012 * S, starBotY + 0.008 * S, 0.010 * S]
    ], [L.rString * 1.15, L.rString], 14, 6, { capEnds: true });
    const starStr = makeMesh('balloon_star_string', starStrGeo, matString);
    canopyPivot.add(starStr);
    starStrGeo.dispose();

    // Small glowing star charm hanging from cinch collar
    const charmPts = starPts.map(([px, py]) => [px * 0.22, py * 0.22]);
    const charmGeo = makeBeveledExtrude(charmPts, 0.012 * S, 0.004 * S, {
      axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1, smoothBevel: true
    });
    const charmMesh = makeMesh('bunch_star_charm', charmGeo, matLed, false);
    charmMesh.position.set(0.048 * S, cinchY - 0.056 * S, 0.044 * S);
    charmMesh.rotation.set(0.15, 0.35, -0.22);
    canopyPivot.add(charmMesh);
    charmGeo.dispose();

    if (starY + L.rStar > topApexY) topApexY = starY + L.rStar;
  }

  // ---- Sockets & Analytical Colliders ----
  addSocket('top_stack', canopyPivot, [0, topApexY + 0.02 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });
  addSocket('slot_1', animGroup, [0, L.ringAnchorY, L.rRing + 0.01 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider([plinthMesh, boxMesh, lidMesh], {
    name: 'col_weight_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(canopyPivot, {
    name: 'col_balloon_canopy',
    type: 'capsule',
    parentNode: canopyPivot,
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