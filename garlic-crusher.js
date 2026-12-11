// Asset: garlic_crusher | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Commercial-grade hinged stainless garlic crusher with hollow perforated hopper,
// articulated plunger lever, optional garlic clove, and display showcase plinth.

export const meta = {
  id: 'garlic_crusher',
  name: 'Artisan Garlic Crusher',
  pack: 'ecommerce_product',
  archetype: 'web3d_showcase',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.62,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['web3d_showcase', 'hinged_utensil', 'customizable_colorway'],
  sceneTags: ['kitchen', 'utensil', 'garlic_crusher', 'culinary', 'product', 'showcase'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    label_anchor: 'Floating callout anchor above the garlic crusher for product UI tags',
    interior_socket: 'Inside the perforated hopper chamber for placing garlic cloves or ginger'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'brushed_steel',
      options: ['brushed_steel', 'matte_obsidian', 'copper_artisan']
    },
    handleLength: {
      type: 'number',
      group: 'proportion',
      default: 0.72,
      min: 0.58,
      max: 0.86,
      step: 0.04
    },
    hasPedestal: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasGarlicClove: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.35,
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
      max: 1.20,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Brushed Steel Showcase',
      values: { colorway: 'brushed_steel', handleLength: 0.72, hasPedestal: true, hasGarlicClove: true, openAmount: 0.35, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Obsidian Press',
      values: { colorway: 'matte_obsidian', handleLength: 0.58, hasPedestal: false, hasGarlicClove: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Artisan Copper Pro',
      values: { colorway: 'copper_artisan', handleLength: 0.86, hasPedestal: true, hasGarlicClove: true, openAmount: 0.75, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Night Studio Edition',
      values: { colorway: 'matte_obsidian', handleLength: 0.74, hasPedestal: true, hasGarlicClove: true, openAmount: 0.50, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Countertop Copper Open',
      values: { colorway: 'copper_artisan', handleLength: 0.68, hasPedestal: false, hasGarlicClove: true, openAmount: 0.65, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'chef_knife_block',
    'ceramic_mortar_pestle',
    'olive_oil_cruet',
    'bamboo_cutting_board'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal, mountOnBounds,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeLoftSurface,
    makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['brushed_steel', 'matte_obsidian', 'copper_artisan'], 'brushed_steel');
  const handleLength = clamp(options.handleLength, 0.58, 0.86, 0.72);
  const hasPedestal = options.hasPedestal !== undefined ? Boolean(options.hasPedestal) : true;
  const hasGarlicClove = options.hasGarlicClove !== undefined ? Boolean(options.hasGarlicClove) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.35);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.20, 1.0);

  setAppliedOptions({
    colorway, handleLength, hasPedestal, hasGarlicClove, openAmount, nightMode, scale: S
  });

  const PALETTES = {
    brushed_steel: {
      metal: '#C4CFD9',
      trim: '#D8E1EA',
      grip: '#2B313B',
      plinth: '#323844',
      plinthFoot: '#8E99A8',
      glow: '#00E5FF',
      clove: '#F5EAD6'
    },
    matte_obsidian: {
      metal: '#3A404A',
      trim: '#D4A24C',
      grip: '#1E2229',
      plinth: '#262B33',
      plinthFoot: '#D4A24C',
      glow: '#FF9E2C',
      clove: '#F3E6CE'
    },
    copper_artisan: {
      metal: '#C97B53',
      trim: '#E3B46B',
      grip: '#5E3A24',
      plinth: '#2F2622',
      plinthFoot: '#D4A24C',
      glow: '#FF9E2C',
      clove: '#F7EEDB'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.brushed_steel;

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const plinthH = hasPedestal ? 0.14 * S : 0;
  const cradleLift = hasPedestal ? 0.14 * S : 0;
  const crusherBaseY = plinthH + cradleLift;
  const hopperH = 0.21 * S;
  const hopperFloorY = 0.042 * S;
  const rHopperOuter = 0.132 * S;
  const rHopperInner = 0.106 * S;
  const rPlunger = rHopperInner - 0.014 * S;
  const handleLen = handleLength * S;
  const hopperX = -handleLen * 0.44;
  const hingeX = hopperX - rHopperOuter - 0.036 * S;
  const hingeY = crusherBaseY + hopperH + 0.014 * S;
  const lowerSpineY = crusherBaseY + 0.072 * S;
  const plinthW = (handleLen + rHopperOuter * 2 + 0.20 * S);
  const plinthD = 0.44 * S;

  const L = strictLayout({
    S,
    plinthH,
    cradleLift,
    crusherBaseY,
    hopperH,
    hopperFloorY,
    rHopperOuter,
    rHopperInner,
    rPlunger,
    handleLen,
    hopperX,
    hingeX,
    hingeY,
    lowerSpineY,
    plinthW,
    plinthD,
    smoothness: roleProfile.smoothness
  });

  const matMetal = makeMat('mat_crusher_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.92
  });
  const matTrim = makeMat('mat_crusher_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.18, metalness: 0.58, hdrMetalness: 0.94
  });
  const matGrip = makeMat('mat_crusher_grip', 'primary_surface', {
    color: pal.grip,
    roughness: 0.82,
    metalness: 0.03,
    microKind: colorway === 'copper_artisan' ? 'wood' : 'rubber'
  });
  const matPlinth = makeMat('mat_plinth_base', 'stone_mineral', {
    color: pal.plinth, roughness: 0.86, metalness: 0.04, microKind: 'stone'
  });
  const matPlinthFoot = makeMat('mat_plinth_foot', 'metal_hardware', {
    color: pal.plinthFoot, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
  });
  const matClove = makeMat('mat_garlic_clove', 'organic_skin', {
    color: pal.clove, roughness: 0.54, metalness: 0.0
  });
  const matCloveStem = makeMat('mat_garlic_stem', 'wood_natural', {
    color: '#C7AE8B', roughness: 0.78, metalness: 0.0
  });
  const matGlow = makeMat('mat_showcase_led', 'emissive_core', {
    color: pal.glow,
    roughness: 0.14,
    metalness: 0.10,
    emissive: pal.glow,
    emissiveIntensity: nightMode ? 1.40 : 0.22,
    dayEmissive: pal.glow,
    dayEmissiveIntensity: 0.22,
    nightEmissive: pal.glow,
    nightEmissiveIntensity: 1.40
  });

  registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.brushed_steel;
    if (matByName.mat_crusher_metal) matByName.mat_crusher_metal.color.set(p.metal);
    if (matByName.mat_crusher_trim) matByName.mat_crusher_trim.color.set(p.trim);
    if (matByName.mat_crusher_grip) matByName.mat_crusher_grip.color.set(p.grip);
    if (matByName.mat_plinth_base) matByName.mat_plinth_base.color.set(p.plinth);
    if (matByName.mat_plinth_foot) matByName.mat_plinth_foot.color.set(p.plinthFoot);
    if (matByName.mat_garlic_clove) matByName.mat_garlic_clove.color.set(p.clove);
    if (matByName.mat_showcase_led) {
      matByName.mat_showcase_led.color.set(p.glow);
      setDayEmissive(matByName.mat_showcase_led, p.glow, 0.22);
      setNightEmissive(matByName.mat_showcase_led, p.glow, 1.40);
    }
  });

  // 1. Optional Showcase Pedestal, Cradles & Spec Plaque
  let plinthMesh = null;
  if (hasPedestal) {
    const plinthGeo = makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.028 * S, 3, 2.6);
    plinthMesh = markNamedPart(makeMesh('showcase_plinth', plinthGeo, matPlinth));
    plinthMesh.position.set(0.02 * S, L.plinthH * 0.5, 0);
    animGroup.add(plinthMesh);
    plinthGeo.dispose();

    const footGeo = makeRoundedBox(0.095 * S, 0.024 * S, 0.095 * S, 0.008 * S, 2, 2.5);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const foot = makeMesh(`plinth_foot_${sx > 0 ? 'r' : 'l'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matPlinthFoot);
        foot.position.set(0.02 * S + sx * (L.plinthW * 0.42), 0.012 * S, sz * (L.plinthD * 0.36));
        animGroup.add(foot);
      }
    }
    footGeo.dispose();

    const ledStripGeo = makeRoundedBox(L.plinthW * 0.72, 0.014 * S, 0.016 * S, 0.004 * S, 1, 2.4);
    const ledStrip = makeMesh('plinth_led_strip', ledStripGeo, matGlow, false);
    ledStrip.position.set(0.02 * S, L.plinthH - 0.018 * S, L.plinthD * 0.5 - 0.002 * S);
    animGroup.add(ledStrip);
    ledStripGeo.dispose();

    const frontCradleH = L.cradleLift + 0.024 * S;
    const rearCradleH = L.cradleLift + 0.068 * S;
    const cradleLGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, frontCradleH, 0.13 * S, 0.014 * S, 2, 2.5));
    const cradleL = markNamedPart(makeMesh('plinth_cradle_hopper', cradleLGeo, matPlinthFoot));
    cradleL.position.set(L.hopperX, L.plinthH + frontCradleH * 0.5 - 0.012 * S, 0);
    animGroup.add(cradleL);
    cradleLGeo.dispose();

    const cradleRGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, rearCradleH, 0.11 * S, 0.014 * S, 2, 2.5));
    const cradleR = markNamedPart(makeMesh('plinth_cradle_handle', cradleRGeo, matPlinthFoot));
    cradleR.position.set(L.hopperX + L.rHopperOuter + L.handleLen * 0.56, L.plinthH + rearCradleH * 0.5 - 0.012 * S, 0);
    animGroup.add(cradleR);
    cradleRGeo.dispose();

    const plaqueBezelGeo = makeRoundedBox(0.36 * S, 0.088 * S, 0.036 * S, 0.010 * S, 2, 2.6);
    const plaqueBezel = markNamedPart(makeMesh('showcase_plaque_bezel', plaqueBezelGeo, matTrim));
    mountOnBounds(plaqueBezel, plinthMesh, '+z', 0.010 * S, [0, -0.004 * S, 0], animGroup);
    plaqueBezelGeo.dispose();

    const matPlaque = makeCanvasDecal('mat_crusher_plaque_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#12161E';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = pal.glow;
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = '#F5F7FA';
      ctx2d.font = 'bold 34px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('ARTISAN GARLIC PRESS', w * 0.5, h * 0.38, w - 48);
      ctx2d.fillStyle = pal.glow;
      ctx2d.font = '600 20px sans-serif';
      ctx2d.fillText('304 STAINLESS · HEAVY LEVER', w * 0.5, h * 0.70, w - 56);
    }, {
      width: 512,
      height: 160,
      roughness: 0.28,
      metalness: 0.15,
      dayEmissive: pal.glow,
      dayEmissiveIntensity: 0.18,
      nightEmissive: pal.glow,
      nightEmissiveIntensity: 1.15
    });
    mountSurfaceDecal('showcase_plaque_face', plaqueBezel, matPlaque, [0.31 * S, 0.064 * S], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }

  // 2. Hollow Cylindrical Hopper Basket (Watertight Rolled-Lip Lathe Solid)
  const hopperProfile = [
    [0, 0],
    [L.rHopperOuter * 0.88, 0],
    [L.rHopperOuter, 0.020 * S],
    [L.rHopperOuter, L.hopperH - 0.020 * S],
    [L.rHopperOuter + 0.018 * S, L.hopperH - 0.010 * S],
    [L.rHopperOuter + 0.016 * S, L.hopperH],
    [L.rHopperInner, L.hopperH],
    [L.rHopperInner, L.hopperFloorY + 0.008 * S],
    [L.rHopperInner - 0.008 * S, L.hopperFloorY],
    [0, L.hopperFloorY]
  ];
  const hopperGeo = bakeConvexEdgeHighlight(makeLatheProfile(hopperProfile, 28));
  const hopperMesh = markNamedPart(makeMesh('crusher_hopper_basket', hopperGeo, matMetal));
  hopperMesh.position.set(L.hopperX, L.crusherBaseY, 0);
  animGroup.add(hopperMesh);
  hopperGeo.dispose();

  const collarGeo = new THREE.TorusGeometry(L.rHopperOuter + 0.006 * S, 0.012 * S, 8, 28);
  const hopperCollar = makeMesh('crusher_hopper_collar', collarGeo, matTrim);
  hopperCollar.rotation.x = Math.PI / 2;
  hopperCollar.position.set(L.hopperX, L.crusherBaseY + L.hopperH * 0.52, 0);
  animGroup.add(hopperCollar);
  collarGeo.dispose();

  // Sieve floor disc inside hopper + circular perforated sieve decal
  const sievePlateGeo = makeLatheProfile([
    [0, 0],
    [L.rHopperInner - 0.004 * S, 0],
    [L.rHopperInner - 0.004 * S, 0.010 * S],
    [0, 0.010 * S]
  ], 24);
  const sievePlate = markNamedPart(makeMesh('crusher_sieve_plate', sievePlateGeo, matTrim));
  sievePlate.position.set(L.hopperX, L.crusherBaseY + L.hopperFloorY - 0.002 * S, 0);
  animGroup.add(sievePlate);
  sievePlateGeo.dispose();

  const matSieveDecal = makeCanvasDecal('mat_sieve_holes_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#B0BAC4';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#6C7580';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.45, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#1C2026';
    const rCenter = w * 0.5;
    const rings = [
      { rad: 0, count: 1 },
      { rad: w * 0.13, count: 6 },
      { rad: w * 0.25, count: 12 },
      { rad: w * 0.36, count: 18 }
    ];
    for (const rg of rings) {
      for (let i = 0; i < rg.count; i++) {
        const a = (i / rg.count) * Math.PI * 2;
        const px = rCenter + Math.cos(a) * rg.rad;
        const py = rCenter + Math.sin(a) * rg.rad;
        ctx2d.beginPath();
        ctx2d.arc(px, py, w * 0.026, 0, Math.PI * 2);
        ctx2d.fill();
      }
    }
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.36, metalness: 0.48 });

  const sieveDiameter = L.rHopperInner * 1.72;
  mountSurfaceDecal('crusher_sieve_pattern', sievePlate, matSieveDecal, [sieveDiameter, sieveDiameter], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.003 * S,
    parent: animGroup
  });

  // Underside reinforcement cross-ribs & drain lip on bottom of hopper
  const underRingGeo = new THREE.TorusGeometry(L.rHopperOuter * 0.72, 0.011 * S, 8, 22);
  const underRing = makeMesh('crusher_hopper_under_ring', underRingGeo, matTrim);
  underRing.rotation.x = Math.PI / 2;
  underRing.position.set(L.hopperX, L.crusherBaseY + 0.006 * S, 0);
  animGroup.add(underRing);
  underRingGeo.dispose();

  // Front brand medallion on hopper exterior
  const badgeGeo = makeRoundedBox(0.072 * S, 0.044 * S, 0.016 * S, 0.008 * S, 2, 2.5);
  const badgeMesh = makeMesh('crusher_hopper_badge', badgeGeo, matTrim);
  badgeMesh.position.set(L.hopperX, L.crusherBaseY + L.hopperH * 0.52, L.rHopperOuter + 0.006 * S);
  animGroup.add(badgeMesh);
  badgeGeo.dispose();

  // 3. Clevis Hinge Ears, Axle Pin & Domed Caps (on -X side of hopper)
  const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.078 * S, 0.026 * S, 0.010 * S, 2, 2.5));
  for (const [tag, sz] of [['f', 1], ['b', -1]]) {
    const cheek = markNamedPart(makeMesh(`crusher_hinge_cheek_${tag}`, cheekGeo, matMetal));
    cheek.position.set(L.hingeX + 0.022 * S, L.hingeY - 0.010 * S, sz * 0.042 * S);
    animGroup.add(cheek);
  }
  cheekGeo.dispose();

  const rPin = 0.018 * S;
  const pinLen = 0.126 * S;
  const pinGeo = makeLatheProfile([
    [0, -pinLen * 0.5],
    [rPin, -pinLen * 0.5],
    [rPin, pinLen * 0.5],
    [0, pinLen * 0.5]
  ], 16);
  const hingePin = markNamedPart(makeMesh('crusher_hinge_pin', pinGeo, matTrim));
  hingePin.rotation.x = Math.PI / 2;
  hingePin.position.set(L.hingeX, L.hingeY, 0);
  animGroup.add(hingePin);
  pinGeo.dispose();

  const capGeo = new THREE.SphereGeometry(0.022 * S, 10, 8);
  for (const [tag, sz] of [['f', 1], ['b', -1]]) {
    const cap = makeMesh(`crusher_hinge_cap_${tag}`, capGeo, matTrim);
    cap.scale.set(1, 1, 0.45);
    cap.position.set(L.hingeX, L.hingeY, sz * (pinLen * 0.5 + 0.002 * S));
    animGroup.add(cap);
  }
  capGeo.dispose();

  // 4. Lower Fixed Ergonomic Handle (Extending +X from Hopper)
  const lowerNeckStart = L.hopperX + L.rHopperOuter - 0.020 * S;
  const lowerGripStart = lowerNeckStart + L.handleLen * 0.24;
  const lowerGripEnd = lowerNeckStart + L.handleLen;

  const lowerNeckGeo = makeLoftSurface(
    [
      [lowerNeckStart, L.lowerSpineY + 0.016 * S, 0],
      [lowerNeckStart + L.handleLen * 0.12, L.lowerSpineY + 0.004 * S, 0],
      [lowerGripStart + 0.020 * S, L.lowerSpineY - 0.006 * S, 0]
    ],
    [
      { t: 0, profile: 'rect', scaleX: 0.042 * S, scaleY: 0.064 * S },
      { t: 0.5, profile: 'rect', scaleX: 0.036 * S, scaleY: 0.056 * S },
      { t: 1, profile: 'rect', scaleX: 0.038 * S, scaleY: 0.058 * S }
    ],
    { tubularSeg: 12, radialSeg: 12, normalHint: [0, 1, 0], binormalHint: [0, 0, 1] }
  );
  const lowerNeck = markNamedPart(makeMesh('crusher_lower_neck', lowerNeckGeo, matMetal));
  animGroup.add(lowerNeck);
  lowerNeckGeo.dispose();

  const ferruleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.056 * S, 0.076 * S, 0.012 * S, 2, 2.5));
  const lowerFerrule = makeMesh('crusher_lower_ferrule', ferruleGeo, matTrim);
  lowerFerrule.position.set(lowerGripStart, L.lowerSpineY - 0.006 * S, 0);
  animGroup.add(lowerFerrule);

  const lowerGripGeo = makeLoftSurface(
    [
      [lowerGripStart, L.lowerSpineY - 0.006 * S, 0],
      [lowerGripStart + (lowerGripEnd - lowerGripStart) * 0.45, L.lowerSpineY - 0.018 * S, 0],
      [lowerGripEnd, L.lowerSpineY - 0.008 * S, 0]
    ],
    [
      { t: 0, profile: 'circle', scaleX: 0.028 * S, scaleY: 0.038 * S },
      { t: 0.5, profile: 'circle', scaleX: 0.034 * S, scaleY: 0.046 * S },
      { t: 1, profile: 'circle', scaleX: 0.026 * S, scaleY: 0.036 * S }
    ],
    { tubularSeg: 16, radialSeg: 16, normalHint: [0, 1, 0], binormalHint: [0, 0, 1] }
  );
  const lowerGrip = markNamedPart(makeMesh('crusher_lower_grip', lowerGripGeo, matGrip));
  animGroup.add(lowerGrip);
  lowerGripGeo.dispose();

  const ribGeo = makeRoundedBox(0.014 * S, 0.068 * S, 0.092 * S, 0.006 * S, 1, 2.4);
  for (let i = 0; i < 3; i++) {
    const u = 0.28 + i * 0.22;
    const rx = lowerGripStart + (lowerGripEnd - lowerGripStart) * u;
    const rib = makeMesh(`crusher_lower_rib_${i + 1}`, ribGeo, matTrim);
    rib.position.set(rx, L.lowerSpineY - 0.015 * S, 0);
    animGroup.add(rib);
  }

  const endCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.056 * S, 0.074 * S, 0.014 * S, 2, 2.5));
  const lowerEndCap = makeMesh('crusher_lower_endcap', endCapGeo, matTrim);
  lowerEndCap.position.set(lowerGripEnd + 0.010 * S, L.lowerSpineY - 0.008 * S, 0);
  animGroup.add(lowerEndCap);

  const rLoop = 0.032 * S;
  const loopGeo = new THREE.TorusGeometry(rLoop, 0.009 * S, 8, 18);
  const hangingLoop = markNamedPart(makeMesh('crusher_hanging_loop', loopGeo, matMetal));
  hangingLoop.rotation.x = Math.PI / 2;
  hangingLoop.position.set(lowerGripEnd + 0.048 * S, L.lowerSpineY - 0.008 * S, 0);
  animGroup.add(hangingLoop);
  loopGeo.dispose();

  // Countertop heel stabilizer pad when pedestal is off
  const heelPadGeo = makeRoundedBox(0.064 * S, 0.042 * S, 0.064 * S, 0.012 * S, 2, 2.5);
  const heelPad = makeMesh('crusher_lower_heel_pad', heelPadGeo, matGrip);
  heelPad.position.set(lowerGripEnd - 0.06 * S, L.crusherBaseY + 0.022 * S, 0);
  animGroup.add(heelPad);
  heelPadGeo.dispose();

  // 5. Optional Sculpted Garlic Clove inside Hollow Hopper
  if (hasGarlicClove) {
    const cloveY = L.crusherBaseY + L.hopperFloorY + 0.008 * S;
    const cloveGeo = makeSmoothBlob(0.062 * S, {
      wSeg: 14, hSeg: 10, amp: 0.10, freq: 3.2, scaleX: 1.15, scaleY: 0.72, scaleZ: 0.88, seed: 11
    });
    const cloveMain = markNamedPart(makeMesh('garlic_clove_main', cloveGeo, matClove));
    cloveMain.position.set(L.hopperX + 0.006 * S, cloveY + 0.036 * S, 0);
    cloveMain.rotation.set(0.08, 0.35, -0.14);
    animGroup.add(cloveMain);
    cloveGeo.dispose();

    const cloveTipGeo = makeLatheProfile([
      [0, 0],
      [0.022 * S, 0],
      [0.012 * S, 0.028 * S],
      [0.004 * S, 0.046 * S],
      [0, 0.052 * S]
    ], 10);
    const cloveTip = makeMesh('garlic_clove_tip', cloveTipGeo, matCloveStem);
    cloveTip.position.set(L.hopperX + 0.052 * S, cloveY + 0.048 * S, 0.008 * S);
    cloveTip.rotation.z = -1.05;
    animGroup.add(cloveTip);
    cloveTipGeo.dispose();

    const cloveRootGeo = makeRoundedBox(0.024 * S, 0.018 * S, 0.026 * S, 0.006 * S, 1, 2.4);
    const cloveRoot = makeMesh('garlic_clove_root', cloveRootGeo, matCloveStem);
    cloveRoot.position.set(L.hopperX - 0.056 * S, cloveY + 0.026 * S, -0.006 * S);
    animGroup.add(cloveRoot);
    cloveRootGeo.dispose();
  }

  // 6. Articulated Upper Plunger Lever (Zeroed Rest Pose at Clevis Hinge Pin)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.hingeX, L.hingeY, 0], {
    role: 'lever_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [0, 58] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_open_offset', { rot: [0, 0, openAmount * 0.96] });

  const localHopperDx = L.hopperX - L.hingeX;
  const upperGripStartDx = lowerGripStart - L.hingeX;
  const upperGripEndDx = lowerGripEnd - L.hingeX;

  const knuckleGeo = makeLatheProfile([
    [0, -0.028 * S],
    [0.036 * S, -0.028 * S],
    [0.036 * S, 0.028 * S],
    [0, 0.028 * S]
  ], 18);
  const leverKnuckle = markNamedPart(makeMesh('crusher_lever_knuckle', knuckleGeo, matMetal));
  leverKnuckle.rotation.x = Math.PI / 2;
  leverOffset.add(leverKnuckle);
  knuckleGeo.dispose();

  const upperArmGeo = makeLoftSurface(
    [
      [0, 0, 0],
      [localHopperDx, 0.034 * S, 0],
      [localHopperDx + L.rHopperOuter + 0.04 * S, 0.024 * S, 0],
      [upperGripStartDx + 0.02 * S, 0.018 * S, 0]
    ],
    [
      { t: 0, profile: 'rect', scaleX: 0.038 * S, scaleY: 0.052 * S },
      { t: 0.35, profile: 'rect', scaleX: 0.044 * S, scaleY: 0.068 * S },
      { t: 0.70, profile: 'rect', scaleX: 0.036 * S, scaleY: 0.058 * S },
      { t: 1.0, profile: 'rect', scaleX: 0.036 * S, scaleY: 0.058 * S }
    ],
    { tubularSeg: 18, radialSeg: 12, normalHint: [0, 1, 0], binormalHint: [0, 0, 1] }
  );
  const upperArm = markNamedPart(makeMesh('crusher_upper_arm', upperArmGeo, matMetal));
  leverOffset.add(upperArm);
  upperArmGeo.dispose();

  // Plunger stem & piston head descending cleanly into hopper cavity
  const plungerStemGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, 0.095 * S, 0.062 * S, 0.014 * S, 2, 2.5));
  const plungerStem = makeMesh('crusher_plunger_stem', plungerStemGeo, matMetal);
  plungerStem.position.set(localHopperDx, -0.028 * S, 0);
  leverOffset.add(plungerStem);
  plungerStemGeo.dispose();

  const plungerHeadGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.028 * S],
    [L.rPlunger * 0.94, -0.028 * S],
    [L.rPlunger, -0.018 * S],
    [L.rPlunger, 0.022 * S],
    [L.rPlunger * 0.84, 0.034 * S],
    [0, 0.034 * S]
  ], 24));
  const plungerHead = markNamedPart(makeMesh('crusher_plunger_head', plungerHeadGeo, matTrim));
  plungerHead.position.set(localHopperDx, -0.072 * S, 0);
  leverOffset.add(plungerHead);
  plungerHeadGeo.dispose();

  const studGeo = new THREE.SphereGeometry(0.011 * S, 6, 5);
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    const stud = makeMesh(`crusher_plunger_stud_${i + 1}`, studGeo, matMetal);
    stud.position.set(
      localHopperDx + Math.cos(a) * (L.rPlunger * 0.56),
      -0.098 * S,
      Math.sin(a) * (L.rPlunger * 0.56)
    );
    leverOffset.add(stud);
  }
  studGeo.dispose();

  // Upper Ergonomic Handle Grip & Ribs
  const upperFerrule = makeMesh('crusher_upper_ferrule', ferruleGeo, matTrim);
  upperFerrule.position.set(upperGripStartDx, 0.018 * S, 0);
  leverOffset.add(upperFerrule);

  const upperGripGeo = makeLoftSurface(
    [
      [upperGripStartDx, 0.018 * S, 0],
      [upperGripStartDx + (upperGripEndDx - upperGripStartDx) * 0.45, 0.044 * S, 0],
      [upperGripEndDx, 0.024 * S, 0]
    ],
    [
      { t: 0, profile: 'circle', scaleX: 0.028 * S, scaleY: 0.038 * S },
      { t: 0.5, profile: 'circle', scaleX: 0.036 * S, scaleY: 0.048 * S },
      { t: 1, profile: 'circle', scaleX: 0.026 * S, scaleY: 0.036 * S }
    ],
    { tubularSeg: 16, radialSeg: 16, normalHint: [0, 1, 0], binormalHint: [0, 0, 1] }
  );
  const upperGrip = markNamedPart(makeMesh('crusher_upper_grip', upperGripGeo, matGrip));
  leverOffset.add(upperGrip);
  upperGripGeo.dispose();

  for (let i = 0; i < 3; i++) {
    const u = 0.28 + i * 0.22;
    const rx = upperGripStartDx + (upperGripEndDx - upperGripStartDx) * u;
    const rib = makeMesh(`crusher_upper_rib_${i + 1}`, ribGeo, matTrim);
    rib.position.set(rx, 0.038 * S, 0);
    leverOffset.add(rib);
  }

  const upperEndCap = makeMesh('crusher_upper_endcap', endCapGeo, matTrim);
  upperEndCap.position.set(upperGripEndDx + 0.010 * S, 0.024 * S, 0);
  leverOffset.add(upperEndCap);

  ferruleGeo.dispose();
  ribGeo.dispose();
  endCapGeo.dispose();

  // 7. Standard Sockets & Colliders
  addSocket('label_anchor', animGroup, [0, L.hingeY + 0.34 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addSocket('interior_socket', animGroup, [L.hopperX, L.crusherBaseY + L.hopperFloorY + 0.024 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider([hopperMesh, lowerNeck, lowerGrip, upperArm, upperGrip], {
    name: 'col_garlic_crusher_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (plinthMesh) {
    addAutoCollider(plinthMesh, {
      name: 'col_showcase_plinth',
      type: 'box',
      parentNode: animGroup,
      layer: 'prop'
    });
  }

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