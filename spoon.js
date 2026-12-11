// Asset: spoon | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Stylized artisan dining spoon with concave scoop bowl, S-curved neck, forged bolster, and optional cradle rest.

export const meta = {
  id: 'spoon',
  name: 'Artisan Dining Spoon',
  pack: 'food_pack',
  archetype: 'loot_pickup',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.26,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['collectible_pickup', 'culinary_utensil', 'customizable_colorway'],
  sceneTags: ['spoon', 'cutlery', 'utensil', 'kitchen', 'food', 'dining', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center of gravity for pickup and tabletop placement',
    grip: 'Mid-handle grip anchor for character hand attachment'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'brushed_silver',
      options: ['brushed_silver', 'warm_oak_brass', 'royal_gilded']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    handleLength: {
      type: 'number',
      group: 'proportion',
      default: 0.34,
      min: 0.26,
      max: 0.44,
      step: 0.02
    },
    hasRestAndGarnish: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasHandleGripWrap: {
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
      label: 'Brushed Silver Dining Spoon',
      values: { colorway: 'brushed_silver', accentColor: '', handleLength: 0.34, hasRestAndGarnish: true, hasHandleGripWrap: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Tasting Spoon',
      values: { colorway: 'warm_oak_brass', accentColor: '', handleLength: 0.26, hasRestAndGarnish: false, hasHandleGripWrap: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Royal Serving Spoon',
      values: { colorway: 'royal_gilded', accentColor: '', handleLength: 0.44, hasRestAndGarnish: true, hasHandleGripWrap: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Luminous Banquet Spoon',
      values: { colorway: 'royal_gilded', accentColor: '#00E5FF', handleLength: 0.36, hasRestAndGarnish: true, hasHandleGripWrap: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Artisan Oak Stirring Spoon',
      values: { colorway: 'warm_oak_brass', accentColor: '#FF9E2C', handleLength: 0.38, hasRestAndGarnish: false, hasHandleGripWrap: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'artisan_dining_fork',
    'ceramic_soup_bowl',
    'wooden_serving_tray',
    'glazed_ceramic_teacup'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
    makeMat, makeMesh, makeCurvedPatch, makeLoftSurface, makeTaperedTube,
    makeLatheProfile, makeRoundedBox, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['brushed_silver', 'warm_oak_brass', 'royal_gilded'], 'brushed_silver');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const handleLength = clamp(options.handleLength, 0.26, 0.44, 0.34);
  const hasRestAndGarnish = options.hasRestAndGarnish !== undefined ? Boolean(options.hasRestAndGarnish) : true;
  const hasHandleGripWrap = options.hasHandleGripWrap !== undefined ? Boolean(options.hasHandleGripWrap) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, handleLength, hasRestAndGarnish, hasHandleGripWrap, nightMode, scale: scaleVal
  });

  const roleProfile = inferPropVfxRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags
  });

  const PALETTES = {
    brushed_silver: { metal: '#B8C4D0', trim: '#D4A24C', wood: '#6E4726', ceramic: '#FFF6E5', pad: '#7A828E', gem: '#2F6FD6' },
    warm_oak_brass: { metal: '#D4A24C', trim: '#8B5A32', wood: '#9C6B3F', ceramic: '#E2C285', pad: '#5A3A22', gem: '#FF9E2C' },
    royal_gilded:   { metal: '#E6B84C', trim: '#B8C4D0', wood: '#5A3A22', ceramic: '#2F6FD6', pad: '#3A414A', gem: '#FF3B6B' }
  };
  const pal = PALETTES[colorway] || PALETTES.brushed_silver;
  const gemHex = resolveHex(accentColor, pal.gem);

  const S = scaleVal;
  const bowlW = 0.098 * S;
  const bowlL = 0.145 * S;
  const bowlThick = 0.011 * S;
  const bowlY = 0.030 * S;
  const bowlZ = 0.135 * S;
  const neckStartZ = bowlZ - bowlL * 0.46;
  const bolsterZ = neckStartZ - 0.068 * S;
  const handleLen = handleLength * S;
  const pommelZ = bolsterZ - handleLen;
  const neckY = 0.054 * S;
  const handleMidY = 0.066 * S;
  const pommelY = 0.056 * S;
  const rNeck = 0.013 * S;
  const rBolster = 0.022 * S;
  const rPommel = 0.024 * S;
  const rGem = 0.013 * S;
  const rHangRing = 0.018 * S;
  const restW = 0.092 * S;
  const restH = 0.036 * S;
  const restD = 0.054 * S;

  const L = strictLayout({
    S, bowlW, bowlL, bowlThick, bowlY, bowlZ,
    neckStartZ, bolsterZ, handleLen, pommelZ,
    neckY, handleMidY, pommelY,
    rNeck, rBolster, rPommel, rGem, rHangRing,
    restW, restH, restD
  });

  const matMetal = makeMat('mat_spoon_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92,
    weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_spoon_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
  });
  const matWood = makeMat('mat_spoon_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, microKind: 'wood'
  });
  const matCeramic = makeMat('mat_spoon_ceramic', 'primary_surface', {
    color: pal.ceramic, roughness: 0.42, metalness: 0.04, aoMode: 'warm'
  });
  const matPad = makeMat('mat_spoon_pad', 'stone_mineral', {
    color: pal.pad, roughness: 0.86, metalness: 0.02, microKind: 'stone'
  });
  const matGem = makeMat('mat_spoon_gem', 'emissive_core', {
    color: gemHex, roughness: 0.12, metalness: 0.15,
    emissive: gemHex, emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.16,
    nightEmissive: gemHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.brushed_silver;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_spoon_metal) matByName.mat_spoon_metal.color.set(p.metal);
    if (matByName.mat_spoon_trim) matByName.mat_spoon_trim.color.set(p.trim);
    if (matByName.mat_spoon_wood) matByName.mat_spoon_wood.color.set(p.wood);
    if (matByName.mat_spoon_ceramic) matByName.mat_spoon_ceramic.color.set(p.ceramic);
    if (matByName.mat_spoon_pad) matByName.mat_spoon_pad.color.set(p.pad);
    if (matByName.mat_spoon_gem) {
      matByName.mat_spoon_gem.color.set(gHex);
      setDayEmissive(matByName.mat_spoon_gem, gHex, 0.16);
      setNightEmissive(matByName.mat_spoon_gem, gHex, 1.35);
    }
  });

  // 1. Primary concave scoop bowl (+X/Y -> X/Z via +90 deg X rotation so positive curvX/Y bends rim +Y upward)
  const bowlGeo = makeCurvedPatch(L.bowlW, L.bowlL, L.bowlThick, 5.2 / L.S, 3.4 / L.S, {
    segX: 16, segY: 20, oval: 0.96
  });
  const bowlMesh = markNamedPart(makeMesh('spoon_bowl_main', bowlGeo, matMetal));
  bowlMesh.rotation.x = Math.PI * 0.5;
  bowlMesh.position.set(0, L.bowlY, L.bowlZ);
  animGroup.add(bowlMesh);
  bowlGeo.dispose();

  // Continuous sculpted rim lip around the oval bowl edge
  const rimPts = [];
  const rimCount = 24;
  for (let i = 0; i < rimCount; i++) {
    const ang = (i / rimCount) * Math.PI * 2;
    const rx = Math.cos(ang) * (L.bowlW * 0.485);
    const rz = Math.sin(ang) * (L.bowlL * 0.485);
    const nx = rx / (L.bowlW * 0.5);
    const nz = rz / (L.bowlL * 0.5);
    const liftY = (nx * nx * 0.011 + nz * nz * 0.016) * L.S;
    rimPts.push([rx, L.bowlY + liftY + 0.002 * L.S, L.bowlZ + rz]);
  }
  const rimGeo = makeTaperedTube(rimPts, 0.0046 * L.S, 28, 8, { closed: true, profile: 'round' });
  const rimMesh = markNamedPart(makeMesh('spoon_bowl_rim', rimGeo, matTrim));
  animGroup.add(rimMesh);
  rimGeo.dispose();

  // Sculpted under-bowl heel keel bridging bowl belly into neck
  const keelGeo = makeTaperedTube(
    [
      [0, L.bowlY - 0.002 * L.S, L.bowlZ + L.bowlL * 0.12],
      [0, L.bowlY + 0.004 * L.S, L.bowlZ - L.bowlL * 0.25],
      [0, L.neckY - 0.010 * L.S, L.neckStartZ - 0.022 * L.S]
    ],
    [0.006 * L.S, 0.011 * L.S, 0.009 * L.S],
    12, 8, { profile: 'd_trim', normalHint: [0, 1, 0] }
  );
  animGroup.add(makeMesh('spoon_bowl_keel', keelGeo, matTrim));
  keelGeo.dispose();

  // 2. Graceful S-curved neck transitioning from bowl heel to bolster
  const neckPts = [
    [0, L.bowlY + 0.011 * L.S, L.neckStartZ + 0.016 * L.S],
    [0, L.bowlY + 0.020 * L.S, L.neckStartZ - 0.014 * L.S],
    [0, L.neckY, (L.neckStartZ + L.bolsterZ) * 0.5],
    [0, L.neckY + 0.004 * L.S, L.bolsterZ + 0.012 * L.S],
    [0, L.neckY + 0.004 * L.S, L.bolsterZ - 0.012 * L.S]
  ];
  const neckGeo = makeLoftSurface(neckPts, [
    { t: 0.0, profile: 'circle', scaleX: 0.007 * L.S, scaleY: 0.016 * L.S },
    { t: 0.35, profile: 'circle', scaleX: 0.009 * L.S, scaleY: 0.012 * L.S },
    { t: 0.75, profile: 'circle', scaleX: 0.010 * L.S, scaleY: 0.014 * L.S },
    { t: 1.0, profile: 'circle', scaleX: 0.013 * L.S, scaleY: 0.018 * L.S }
  ], { tubularSeg: 16, radialSeg: 12, normalHint: [0, 1, 0], binormalHint: [1, 0, 0], smoothCapNormals: true });
  const neckMesh = markNamedPart(makeMesh('spoon_neck_arch', neckGeo, matMetal));
  animGroup.add(neckMesh);
  neckGeo.dispose();

  // 3. Forged bolster collar & twin framing rings
  const bolsterGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.020 * L.S],
    [L.rBolster * 0.88, -0.020 * L.S],
    [L.rBolster * 1.06, -0.008 * L.S],
    [L.rBolster * 1.06, 0.008 * L.S],
    [L.rBolster * 0.82, 0.020 * L.S],
    [0, 0.020 * L.S]
  ], 14, [1.0, 1.0, 0.78]));
  const bolsterMesh = markNamedPart(makeMesh('spoon_neck_collar', bolsterGeo, matTrim));
  bolsterMesh.rotation.x = Math.PI * 0.5;
  bolsterMesh.position.set(0, L.neckY + 0.004 * L.S, L.bolsterZ);
  animGroup.add(bolsterMesh);
  bolsterGeo.dispose();

  const bRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.005 * L.S],
    [L.rBolster * 1.12, -0.005 * L.S],
    [L.rBolster * 1.18, 0],
    [L.rBolster * 1.12, 0.005 * L.S],
    [0, 0.005 * L.S]
  ], 14, [1.0, 1.0, 0.78]));
  for (const [rTag, dz] of [['f', 0.015 * L.S], ['b', -0.015 * L.S]]) {
    const bRing = makeMesh(`spoon_bolster_ring_${rTag}`, bRingGeo, matMetal);
    bRing.rotation.x = Math.PI * 0.5;
    bRing.position.set(0, L.neckY + 0.004 * L.S, L.bolsterZ + dz);
    animGroup.add(bRing);
  }
  bRingGeo.dispose();

  // 4. Tapered ergonomic handle core
  const handlePts = [
    [0, L.neckY + 0.004 * L.S, L.bolsterZ + 0.004 * L.S],
    [0, L.handleMidY, L.bolsterZ - L.handleLen * 0.34],
    [0, L.handleMidY - 0.002 * L.S, L.bolsterZ - L.handleLen * 0.68],
    [0, L.pommelY, L.pommelZ + 0.006 * L.S]
  ];
  const handleGeo = makeLoftSurface(handlePts, [
    { t: 0.0, profile: 'circle', scaleX: 0.013 * L.S, scaleY: 0.018 * L.S },
    { t: 0.35, profile: 'circle', scaleX: 0.015 * L.S, scaleY: 0.024 * L.S },
    { t: 0.72, profile: 'circle', scaleX: 0.016 * L.S, scaleY: 0.031 * L.S },
    { t: 1.0, profile: 'circle', scaleX: 0.015 * L.S, scaleY: 0.025 * L.S }
  ], { tubularSeg: 18, radialSeg: 14, normalHint: [0, 1, 0], binormalHint: [1, 0, 0], smoothCapNormals: true });
  const handleMesh = markNamedPart(makeMesh('spoon_handle_core', handleGeo, matMetal));
  animGroup.add(handleMesh);
  handleGeo.dispose();

  // Top & bottom beveled handle spine ribs for 4-view crisp silhouette
  for (const [sTag, sgn] of [['top', 1], ['bot', -1]]) {
    const spineGeo = makeTaperedTube(
      [
        [0, L.neckY + 0.004 * L.S + sgn * 0.013 * L.S, L.bolsterZ - 0.016 * L.S],
        [0, L.handleMidY + sgn * 0.015 * L.S, L.bolsterZ - L.handleLen * 0.45],
        [0, L.pommelY + sgn * 0.014 * L.S, L.pommelZ + 0.024 * L.S]
      ],
      [0.0042 * L.S, 0.0052 * L.S, 0.0042 * L.S],
      14, 6, { profile: 'strap', normalHint: [0, 1, 0] }
    );
    animGroup.add(makeMesh(`spoon_handle_spine_${sTag}`, spineGeo, matTrim));
    spineGeo.dispose();
  }

  // 5. Optional wood grip scales, rivets & ferrule bands (structure knob)
  if (hasHandleGripWrap) {
    for (const [gTag, sgn] of [['top', 1], ['bot', -1]]) {
      const scaleGeo = bakeConvexEdgeHighlight(makeRoundedBox(
        0.044 * L.S, 0.010 * L.S, L.handleLen * 0.64, 0.004 * L.S, 2, 2.35, 1.06
      ));
      const scaleMesh = markNamedPart(makeMesh(`spoon_grip_scale_${gTag}`, scaleGeo, matWood));
      scaleMesh.position.set(0, L.handleMidY + sgn * 0.011 * L.S, L.bolsterZ - L.handleLen * 0.49);
      scaleMesh.rotation.x = sgn * 0.015;
      animGroup.add(scaleMesh);
      scaleGeo.dispose();

      const rivetGeo = new THREE.SphereGeometry(0.0062 * L.S, 8, 6);
      for (const [ri, frac] of [[1, 0.28], [2, 0.50], [3, 0.72]]) {
        const riv = makeMesh(`spoon_grip_rivet_${gTag}_${ri}`, rivetGeo, matTrim);
        riv.position.set(0, L.handleMidY + sgn * 0.016 * L.S, L.bolsterZ - L.handleLen * frac);
        animGroup.add(riv);
      }
      rivetGeo.dispose();
    }

    const wrapBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(
      0.056 * L.S, 0.032 * L.S, 0.012 * L.S, 0.004 * L.S, 1, 2.6
    ));
    for (const [bi, frac] of [[1, 0.19], [2, 0.80]]) {
      const band = makeMesh(`spoon_grip_wrap_band_${bi}`, wrapBandGeo, matTrim);
      band.position.set(0, L.handleMidY - (bi === 2 ? 0.004 * L.S : 0), L.bolsterZ - L.handleLen * frac);
      animGroup.add(band);
    }
    wrapBandGeo.dispose();
  }

  // 6. Sculpted pommel cap, collar, bezel, faceted emissive gem & hanging ring
  const pommelCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.009 * L.S],
    [L.rPommel * 1.05, -0.009 * L.S],
    [L.rPommel * 1.15, 0],
    [L.rPommel * 1.05, 0.009 * L.S],
    [0, 0.009 * L.S]
  ], 14, [1.0, 1.0, 0.72]));
  const pommelCollar = makeMesh('spoon_pommel_collar', pommelCollarGeo, matTrim);
  pommelCollar.rotation.x = Math.PI * 0.5;
  pommelCollar.position.set(0, L.pommelY, L.pommelZ + 0.006 * L.S);
  animGroup.add(pommelCollar);
  pommelCollarGeo.dispose();

  const pommelCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.036 * L.S],
    [L.rPommel * 0.45, -0.032 * L.S],
    [L.rPommel * 0.96, -0.016 * L.S],
    [L.rPommel * 1.02, 0.006 * L.S],
    [0, 0.006 * L.S]
  ], 14, [1.0, 1.0, 0.76]));
  const pommelCap = markNamedPart(makeMesh('spoon_pommel_cap', pommelCapGeo, matMetal));
  pommelCap.rotation.x = Math.PI * 0.5;
  pommelCap.position.set(0, L.pommelY, L.pommelZ - 0.002 * L.S);
  animGroup.add(pommelCap);
  pommelCapGeo.dispose();

  const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rGem * 1.38, 0],
    [L.rGem * 1.42, 0.007 * L.S],
    [L.rGem * 1.10, 0.011 * L.S],
    [0, 0.009 * L.S]
  ], 12));
  const bezelMesh = makeMesh('spoon_finial_bezel', bezelGeo, matTrim);
  bezelMesh.position.set(0, L.pommelY + 0.012 * L.S, L.pommelZ - 0.012 * L.S);
  animGroup.add(bezelMesh);
  bezelGeo.dispose();

  const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0)));
  const gemMesh = markNamedPart(makeMesh('spoon_finial_gem', gemGeo, matGem, false));
  gemMesh.scale.set(1.0, 0.65, 1.0);
  gemMesh.position.set(0, L.pommelY + 0.019 * L.S, L.pommelZ - 0.012 * L.S);
  animGroup.add(gemMesh);
  gemGeo.dispose();

  const hangRingGeo = new THREE.TorusGeometry(L.rHangRing, 0.0045 * L.S, 8, 16);
  const hangRing = makeMesh('spoon_hang_ring', hangRingGeo, matTrim);
  hangRing.rotation.x = Math.PI * 0.5;
  hangRing.position.set(0, L.pommelY, L.pommelZ - 0.044 * L.S);
  animGroup.add(hangRing);
  hangRingGeo.dispose();

  const sideStudGeo = new THREE.SphereGeometry(0.0065 * L.S, 8, 6);
  for (const [sTag, sgn] of [['l', 1], ['r', -1]]) {
    const stud = makeMesh(`spoon_pommel_stud_${sTag}`, sideStudGeo, matTrim);
    stud.position.set(sgn * (L.rPommel * 1.02), L.pommelY, L.bolsterZ);
    animGroup.add(stud);
  }
  sideStudGeo.dispose();

  // 7. Optional sculpted ceramic/wood spoon rest cradle + hallmark decal (structure knob)
  if (hasRestAndGarnish) {
    const restBaseGeo = makeRoundedBox(L.restW, L.restH, L.restD, 0.010 * L.S, 2, 2.35, 0.90);
    const restBase = markNamedPart(makeMesh('spoon_rest_base', restBaseGeo, matCeramic));
    restBase.position.set(0, L.restH * 0.5 + 0.008 * L.S, L.bolsterZ);
    animGroup.add(restBase);
    restBaseGeo.dispose();

    const cradleWallGeo = makeRoundedBox(0.022 * L.S, 0.026 * L.S, L.restD * 0.86, 0.008 * L.S, 2, 2.30);
    for (const [cTag, sgn] of [['l', 1], ['r', -1]]) {
      const wall = makeMesh(`spoon_rest_cradle_${cTag}`, cradleWallGeo, matCeramic);
      wall.position.set(sgn * (L.restW * 0.34), L.restH + 0.012 * L.S, L.bolsterZ);
      animGroup.add(wall);
    }
    cradleWallGeo.dispose();

    const restTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(
      L.restW + 0.008 * L.S, 0.009 * L.S, L.restD + 0.008 * L.S, 0.004 * L.S, 1, 2.6
    ));
    const restTrim = makeMesh('spoon_rest_trim', restTrimGeo, matTrim);
    restTrim.position.set(0, 0.016 * L.S, L.bolsterZ);
    animGroup.add(restTrim);
    restTrimGeo.dispose();

    const restFootGeo = makeRoundedBox(0.026 * L.S, 0.012 * L.S, L.restD * 0.78, 0.004 * L.S, 1, 2.4);
    for (const [fTag, sgn] of [['l', 1], ['r', -1]]) {
      const foot = makeMesh(`spoon_rest_foot_${fTag}`, restFootGeo, matPad);
      foot.position.set(sgn * (L.restW * 0.32), 0.006 * L.S, L.bolsterZ);
      animGroup.add(foot);
    }
    restFootGeo.dispose();

    const matHallmark = makeCanvasDecal('mat_spoon_hallmark_decal', (ctx2d, w, h) => {
      ctx2d.clearRect(0, 0, w, h);
      ctx2d.fillStyle = '#3A414A';
      ctx2d.fillRect(4, 4, w - 8, h - 8);
      ctx2d.strokeStyle = '#D4A24C';
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.font = 'bold 28px serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('ARTISAN', w * 0.5, h * 0.5, w - 36);
    }, { width: 256, height: 96, roughness: 0.36, metalness: 0.20 });

    mountSurfaceDecal('spoon_rest_hallmark', restBase, matHallmark, [L.restW * 0.62, L.restH * 0.52], {
      face: '+z',
      offsetUV: [0, 0.002 * L.S],
      surfaceOffset: 0.0045 * L.S,
      conformToSurface: 'auto',
      parent: animGroup
    });
  }

  addSocket('pickup_center', animGroup, [0, L.handleMidY * 0.75, L.bolsterZ], [0, 0, 0], {
    provides: 'pickup'
  });
  addSocket('grip', animGroup, [0, L.handleMidY, L.bolsterZ - L.handleLen * 0.5], [0, 0, 0], {
    provides: 'tool'
  });

  addAutoCollider(animGroup, {
    name: 'col_spoon_main',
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