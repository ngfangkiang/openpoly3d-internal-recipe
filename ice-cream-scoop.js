// Asset: ice_cream_scoop | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Stylized parlor mechanical ice cream scoop with hollow steel bowl, thumb trigger & wiper, and optional loaded ice cream ball.

export const meta = {
  id: 'ice_cream_scoop',
  name: 'Artisan Ice Cream Scoop',
  pack: 'food_pack',
  archetype: 'loot_pickup',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.30,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['collectible_pickup', 'culinary_utensil', 'interactive_lever', 'customizable_colorway'],
  sceneTags: ['food', 'ice_cream', 'scoop', 'dessert', 'kitchen', 'parlor', 'culinary', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center of mass for pickup collection and handheld display',
    scoop_bowl_slot: 'Inside the hemispherical bowl for ice cream scoops or dessert garnishes'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'strawberry_parlor',
      options: ['strawberry_parlor', 'mint_chrome', 'walnut_brass']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    handleLength: {
      type: 'number',
      group: 'proportion',
      default: 0.24,
      min: 0.18,
      max: 0.30,
      step: 0.02
    },
    hasIceCreamBall: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasTriggerMechanism: {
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
      min: 0.80,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Strawberry Parlor Scoop',
      values: { colorway: 'strawberry_parlor', accentColor: '', handleLength: 0.24, hasIceCreamBall: true, hasTriggerMechanism: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Minimalist Chrome Scoop',
      values: { colorway: 'mint_chrome', accentColor: '', handleLength: 0.18, hasIceCreamBall: false, hasTriggerMechanism: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Walnut Sundae Scoop',
      values: { colorway: 'walnut_brass', accentColor: '', handleLength: 0.30, hasIceCreamBall: true, hasTriggerMechanism: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Midnight Parlor Scoop',
      values: { colorway: 'strawberry_parlor', accentColor: '#FF3B6B', handleLength: 0.26, hasIceCreamBall: true, hasTriggerMechanism: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Empty Mechanical Dipper',
      values: { colorway: 'mint_chrome', accentColor: '#00E5FF', handleLength: 0.22, hasIceCreamBall: false, hasTriggerMechanism: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'waffle_ice_cream_cone',
    'sundae_parfait_cup',
    'cherry_milkshake_glass',
    'sprinkle_shaker_jar'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferPropVfxRoleProfile, mountPivotAtLocal, makeOffsetGroup,
    makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox,
    makeBeveledExtrude, makeCogPoints, makeSmoothBlob, makeFaceted,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['strawberry_parlor', 'mint_chrome', 'walnut_brass'], 'strawberry_parlor');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const handleLength = clamp(options.handleLength, 0.18, 0.30, 0.24);
  const hasIceCreamBall = options.hasIceCreamBall !== undefined ? Boolean(options.hasIceCreamBall) : true;
  const hasTriggerMechanism = options.hasTriggerMechanism !== undefined ? Boolean(options.hasTriggerMechanism) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, handleLength, hasIceCreamBall, hasTriggerMechanism, nightMode, scale: S
  });

  const roleProfile = inferPropVfxRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags
  });

  const PALETTES = {
    strawberry_parlor: {
      handle: '#E86A82',
      handleRough: 0.44,
      steel: '#CFD9E3',
      trim: '#D4A24C',
      iceCream: '#FFD1DC',
      syrup: '#5C2C1D',
      wafer: '#D6A15C',
      cherry: '#D91E36',
      emissive: '#FF3B6B',
      sprinkles: ['#FF5C8A', '#FFD166', '#4ECDC4', '#FFF6E5']
    },
    mint_chrome: {
      handle: '#52B79A',
      handleRough: 0.42,
      steel: '#DCE6F0',
      trim: '#A9B6C4',
      iceCream: '#B8F2D6',
      syrup: '#3B2318',
      wafer: '#C99652',
      cherry: '#E63946',
      emissive: '#00E5FF',
      sprinkles: ['#3B2318', '#FFF6E5', '#52B79A', '#FFD166']
    },
    walnut_brass: {
      handle: '#7A4B2A',
      handleRough: 0.74,
      steel: '#C4CFD9',
      trim: '#D9A74A',
      iceCream: '#FFF0C9',
      syrup: '#B8621B',
      wafer: '#C78E48',
      cherry: '#C9182B',
      emissive: '#FF9E2C',
      sprinkles: ['#6E3F24', '#FF9E2C', '#FF5C8A', '#FFF6E5']
    }
  };
  const pal = PALETTES[colorway] || PALETTES.strawberry_parlor;
  const gemHex = resolveHex(accentColor, pal.emissive);

  const rBowl = 0.082 * S;
  const wallT = 0.011 * S;
  const rInner = rBowl - wallT;
  const rimY = rBowl + 0.004 * S;
  const bowlZ = 0.140 * S;
  const neckStartZ = bowlZ - rBowl + 0.010 * S;
  const ferruleZ = -0.014 * S;
  const ferruleLen = 0.028 * S;
  const handleStartZ = ferruleZ - ferruleLen;
  const handleLen = handleLength * S;
  const handleEndZ = handleStartZ - handleLen;
  const handleY = 0.044 * S;
  const rHandle = 0.036 * S;
  const rFerrule = 0.025 * S;
  const rScoop = rInner * 0.96;

  const L = strictLayout({
    S, rBowl, wallT, rInner, rimY, bowlZ, neckStartZ,
    ferruleZ, ferruleLen, handleStartZ, handleLen, handleEndZ,
    handleY, rHandle, rFerrule, rScoop
  });

  const matSteel = makeMat('mat_scoop_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.20, metalness: 0.56, hdrMetalness: 0.92,
    weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_scoop_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matHandle = makeMat('mat_scoop_handle', 'primary_surface', {
    color: pal.handle, roughness: pal.handleRough, metalness: 0.04,
    aoMode: 'warm', microKind: colorway === 'walnut_brass' ? 'wood' : 'rubber'
  });
  const matIceCream = makeMat('mat_ice_cream', 'organic_skin', {
    color: pal.iceCream, roughness: 0.62, metalness: 0.0, aoMode: 'warm'
  });
  const matSyrup = makeMat('mat_ice_cream_syrup', 'secondary_trim', {
    color: pal.syrup, roughness: 0.12, metalness: 0.04, clearcoat: 0.7, clearcoatRoughness: 0.12
  });
  const matWafer = makeMat('mat_ice_cream_wafer', 'wood_natural', {
    color: pal.wafer, roughness: 0.82, metalness: 0.0, microKind: 'woven_basket'
  });
  const matCherry = makeMat('mat_ice_cream_cherry', 'secondary_trim', {
    color: pal.cherry, roughness: 0.10, metalness: 0.04, clearcoat: 0.85, clearcoatRoughness: 0.08
  });
  const matStem = makeMat('mat_cherry_stem', 'wood_natural', {
    color: '#3B6E3A', roughness: 0.68, metalness: 0.0
  });
  const matSprinkleA = makeMat('mat_sprinkle_a', 'cloth_accent', {
    color: pal.sprinkles[0], roughness: 0.28, metalness: 0.02
  });
  const matSprinkleB = makeMat('mat_sprinkle_b', 'cloth_accent', {
    color: pal.sprinkles[1], roughness: 0.28, metalness: 0.02
  });
  const matEmissive = makeMat('mat_scoop_emissive', 'emissive_core', {
    color: gemHex, roughness: 0.14, metalness: 0.12,
    emissive: gemHex, emissiveIntensity: nightMode ? 1.35 : 0.15,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.15,
    nightEmissive: gemHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
    const p = PALETTES[applied.colorway] || PALETTES.strawberry_parlor;
    const g = rHex(applied.accentColor, p.emissive);
    if (matByName.mat_scoop_steel) matByName.mat_scoop_steel.color.set(p.steel);
    if (matByName.mat_scoop_trim) matByName.mat_scoop_trim.color.set(p.trim);
    if (matByName.mat_scoop_handle) {
      matByName.mat_scoop_handle.color.set(p.handle);
      setBasePbr(matByName.mat_scoop_handle, { roughness: p.handleRough });
    }
    if (matByName.mat_ice_cream) matByName.mat_ice_cream.color.set(p.iceCream);
    if (matByName.mat_ice_cream_syrup) matByName.mat_ice_cream_syrup.color.set(p.syrup);
    if (matByName.mat_ice_cream_wafer) matByName.mat_ice_cream_wafer.color.set(p.wafer);
    if (matByName.mat_ice_cream_cherry) matByName.mat_ice_cream_cherry.color.set(p.cherry);
    if (matByName.mat_sprinkle_a) matByName.mat_sprinkle_a.color.set(p.sprinkles[0]);
    if (matByName.mat_sprinkle_b) matByName.mat_sprinkle_b.color.set(p.sprinkles[1]);
    if (matByName.mat_scoop_emissive) {
      matByName.mat_scoop_emissive.color.set(g);
      setDayEmissive(matByName.mat_scoop_emissive, g, 0.15);
      setNightEmissive(matByName.mat_scoop_emissive, g, 1.35);
    }
  });

  // 1. Hollow Double-Walled Hemispherical Steel Bowl
  const bowlPairs = [[0, 0.004 * S]];
  const arcSteps = 10;
  for (let i = 1; i <= arcSteps; i++) {
    const th = (i / arcSteps) * (Math.PI * 0.5);
    bowlPairs.push([L.rBowl * Math.sin(th), 0.004 * S + L.rBowl * (1 - Math.cos(th))]);
  }
  bowlPairs.push([L.rBowl + 0.004 * S, L.rimY + 0.003 * S]);
  bowlPairs.push([L.rInner, L.rimY + 0.003 * S]);
  for (let i = arcSteps - 1; i >= 1; i--) {
    const th = (i / arcSteps) * (Math.PI * 0.5);
    bowlPairs.push([L.rInner * Math.sin(th), 0.004 * S + L.wallT + L.rInner * (1 - Math.cos(th))]);
  }
  bowlPairs.push([0, 0.004 * S + L.wallT]);
  const bowlGeo = makeLatheProfile(bowlPairs, 24);
  const bowlMesh = markNamedPart(makeMesh('scoop_bowl_shell', bowlGeo, matSteel));
  bowlMesh.position.set(0, 0, L.bowlZ);
  animGroup.add(bowlMesh);
  bowlGeo.dispose();

  const rimCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rBowl - 0.002 * S, L.rimY - 0.010 * S],
    [L.rBowl + 0.006 * S, L.rimY - 0.007 * S],
    [L.rBowl + 0.006 * S, L.rimY + 0.002 * S],
    [L.rBowl - 0.002 * S, L.rimY + 0.002 * S]
  ], 24));
  const rimCollar = makeMesh('scoop_bowl_rim_ring', rimCollarGeo, matTrim);
  rimCollar.position.set(0, 0, L.bowlZ);
  animGroup.add(rimCollar);
  rimCollarGeo.dispose();

  const footGeo = makeLatheProfile([
    [0, 0], [L.rBowl * 0.34, 0], [L.rBowl * 0.38, 0.009 * S], [0, 0.009 * S]
  ], 16);
  const footMesh = makeMesh('scoop_bowl_base_foot', footGeo, matTrim);
  footMesh.position.set(0, 0, L.bowlZ);
  animGroup.add(footMesh);
  footGeo.dispose();

  // 2. Sculpted Curved Shank / Neck & Dorsal Spine Rib
  const neckPts = [
    [0, L.rimY - 0.014 * S, L.neckStartZ + 0.006 * S],
    [0, L.rimY - 0.022 * S, (L.neckStartZ + L.ferruleZ) * 0.55],
    [0, L.handleY + 0.006 * S, (L.neckStartZ + L.ferruleZ) * 0.25],
    [0, L.handleY, L.ferruleZ - 0.008 * S]
  ];
  const neckGeo = makeTaperedTube(neckPts, [0.015 * S, 0.014 * S, 0.015 * S, 0.017 * S], 12, 10, {
    profile: 'round', capEnds: true
  });
  const neckMesh = markNamedPart(makeMesh('scoop_neck_shank', neckGeo, matSteel));
  animGroup.add(neckMesh);
  neckGeo.dispose();

  const spinePts = [
    [0, L.rimY - 0.003 * S, L.neckStartZ + 0.004 * S],
    [0, L.rimY - 0.010 * S, (L.neckStartZ + L.ferruleZ) * 0.55],
    [0, L.handleY + 0.017 * S, (L.neckStartZ + L.ferruleZ) * 0.22],
    [0, L.handleY + 0.014 * S, L.ferruleZ - 0.002 * S]
  ];
  const spineGeo = makeTaperedTube(spinePts, [0.006 * S, 0.007 * S, 0.007 * S, 0.006 * S], 10, 8, {
    profile: 'd_trim', normalHint: [0, 1, 0], capEnds: true
  });
  animGroup.add(makeMesh('scoop_neck_spine_rib', spineGeo, matTrim));
  spineGeo.dispose();

  const gussetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.028 * S, 0.036 * S, 0.005 * S, 1, 2.4));
  const gusset = makeMesh('scoop_neck_gusset', gussetGeo, matSteel);
  gusset.position.set(0, L.rimY - 0.030 * S, L.neckStartZ - 0.008 * S);
  gusset.rotation.x = 0.35;
  animGroup.add(gusset);
  gussetGeo.dispose();

  // 3. Ferrule Bolster, Ergonomic Vinyl/Walnut Handle, Grip Bands & Pommel
  const ferruleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [L.rFerrule * 0.78, 0], [L.rFerrule, 0.006 * S],
    [L.rFerrule * 1.08, L.ferruleLen * 0.55], [L.rFerrule * 1.12, L.ferruleLen], [0, L.ferruleLen]
  ], 18));
  const ferruleMesh = markNamedPart(makeMesh('scoop_ferrule_collar', ferruleGeo, matTrim));
  ferruleMesh.rotation.x = -Math.PI * 0.5;
  ferruleMesh.position.set(0, L.handleY, L.ferruleZ);
  animGroup.add(ferruleMesh);
  ferruleGeo.dispose();

  const ferruleRingGeo = makeLatheProfile([
    [L.rFerrule * 1.02, 0], [L.rFerrule * 1.18, 0.003 * S],
    [L.rFerrule * 1.18, 0.009 * S], [L.rFerrule * 1.02, 0.011 * S]
  ], 18);
  const ferruleRing = makeMesh('scoop_ferrule_ring_accent', ferruleRingGeo, matSteel);
  ferruleRing.rotation.x = -Math.PI * 0.5;
  ferruleRing.position.set(0, L.handleY, L.ferruleZ - L.ferruleLen * 0.55);
  animGroup.add(ferruleRing);
  ferruleRingGeo.dispose();

  const handlePairs = [
    [0, 0],
    [L.rFerrule * 1.04, 0],
    [L.rHandle * 0.78, L.handleLen * 0.10],
    [L.rHandle * 0.94, L.handleLen * 0.28],
    [L.rHandle * 1.04, L.handleLen * 0.52],
    [L.rHandle * 1.00, L.handleLen * 0.76],
    [L.rHandle * 0.84, L.handleLen * 0.94],
    [L.rHandle * 0.62, L.handleLen],
    [0, L.handleLen]
  ];
  const handleGeo = makeLatheProfile(handlePairs, 20);
  const handleMesh = markNamedPart(makeMesh('scoop_handle_body', handleGeo, matHandle));
  handleMesh.rotation.x = -Math.PI * 0.5;
  handleMesh.position.set(0, L.handleY, L.handleStartZ + 0.004 * S);
  animGroup.add(handleMesh);
  handleGeo.dispose();

  for (const [bIdx, frac, rFrac] of [[1, 0.24, 0.96], [2, 0.50, 1.07], [3, 0.76, 1.02]]) {
    const rBand = L.rHandle * rFrac;
    const bandGeo = makeLatheProfile([
      [rBand - 0.004 * S, 0], [rBand + 0.0035 * S, 0.003 * S],
      [rBand + 0.0035 * S, 0.009 * S], [rBand - 0.004 * S, 0.012 * S]
    ], 18);
    const band = makeMesh(`scoop_handle_grip_band_${bIdx}`, bandGeo, matTrim);
    band.rotation.x = -Math.PI * 0.5;
    band.position.set(0, L.handleY, L.handleStartZ - L.handleLen * frac);
    animGroup.add(band);
    bandGeo.dispose();
  }

  const inlayGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.009 * S, L.handleLen * 0.42, 0.003 * S, 1, 2.4));
  const inlayMesh = makeMesh('scoop_handle_spine_inlay', inlayGeo, matSteel);
  inlayMesh.position.set(0, L.handleY + L.rHandle * 0.98, L.handleStartZ - L.handleLen * 0.50);
  animGroup.add(inlayMesh);
  inlayGeo.dispose();

  const matParlorDecal = makeCanvasDecal('mat_scoop_brand_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B211B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('PARLOR №12', w * 0.5, h * 0.52, w - 28);
  }, { width: 256, height: 96, roughness: 0.30, metalness: 0.25 });
  mountSurfaceDecal('scoop_brand_badge_decal', inlayMesh, matParlorDecal, [0.020 * S, L.handleLen * 0.36], {
    face: '+y',
    surfaceOffset: 0.0035 * S,
    parent: animGroup
  });

  const pommelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [L.rHandle * 0.68, 0], [L.rHandle * 0.72, 0.010 * S],
    [L.rHandle * 0.56, 0.024 * S], [0, 0.028 * S]
  ], 16));
  const pommelMesh = markNamedPart(makeMesh('scoop_pommel_cap', pommelGeo, matTrim));
  pommelMesh.rotation.x = -Math.PI * 0.5;
  pommelMesh.position.set(0, L.handleY, L.handleEndZ + 0.006 * S);
  animGroup.add(pommelMesh);
  pommelGeo.dispose();

  const pommelGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.011 * S, 0)));
  const pommelGem = markNamedPart(makeMesh('scoop_pommel_gem', pommelGemGeo, matEmissive, false));
  pommelGem.position.set(0, L.handleY, L.handleEndZ - 0.020 * S);
  animGroup.add(pommelGem);
  pommelGemGeo.dispose();

  const loopPts = [
    [-0.010 * S, L.handleY, L.handleEndZ - 0.014 * S],
    [-0.017 * S, L.handleY, L.handleEndZ - 0.036 * S],
    [0, L.handleY, L.handleEndZ - 0.048 * S],
    [0.017 * S, L.handleY, L.handleEndZ - 0.036 * S],
    [0.010 * S, L.handleY, L.handleEndZ - 0.014 * S]
  ];
  const loopGeo = makeTaperedTube(loopPts, 0.0042 * S, 12, 8, { profile: 'round', capEnds: true });
  animGroup.add(makeMesh('scoop_hang_loop', loopGeo, matSteel));
  loopGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.0055 * S, 8, 6);
  for (const [rIdx, sx] of [[1, -1], [2, 1]]) {
    const riv = makeMesh(`scoop_ferrule_rivet_${rIdx}`, rivetGeo, matSteel);
    riv.position.set(sx * L.rFerrule * 1.06, L.handleY, L.ferruleZ - L.ferruleLen * 0.25);
    animGroup.add(riv);
  }
  rivetGeo.dispose();

  // 4. Mechanical Thumb Trigger Lever, Rack & Pinion Gears & Inner Wiper Blade
  if (hasTriggerMechanism) {
    const housingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.022 * S, 0.046 * S, 0.005 * S, 1, 2.4));
    const housing = makeMesh('scoop_gear_housing', housingGeo, matTrim);
    housing.position.set(0.016 * S, L.handleY + 0.016 * S, (L.neckStartZ + L.ferruleZ) * 0.46);
    animGroup.add(housing);
    housingGeo.dispose();

    const leverPivotPos = [0.022 * S, L.handleY + 0.018 * S, (L.neckStartZ + L.ferruleZ) * 0.42];
    const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, leverPivotPos, {
      role: 'trigger_lever',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [-28, 0] }
    }));
    const leverOffset = makeOffsetGroup(leverPivot, 'lever_rest_offset', { rot: [0, 0, 0] });

    const leverPts = [
      [0, 0, 0],
      [0.032 * S, 0.003 * S, -0.014 * S],
      [0.056 * S, 0.004 * S, -0.042 * S],
      [0.064 * S, 0.002 * S, -0.072 * S]
    ];
    const leverArmGeo = makeTaperedTube(leverPts, [0.0065 * S, 0.006 * S, 0.0065 * S, 0.0075 * S], 10, 8, {
      profile: 'strap', capEnds: true
    });
    leverOffset.add(makeMesh('scoop_thumb_lever_arm', leverArmGeo, matSteel));
    leverArmGeo.dispose();

    const padGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.026 * S, 0.034 * S, 0.006 * S, 1, 2.4));
    const thumbPad = makeMesh('scoop_thumb_pad', padGeo, matHandle);
    thumbPad.position.set(0.066 * S, 0.002 * S, -0.080 * S);
    thumbPad.rotation.y = 0.35;
    leverOffset.add(thumbPad);
    padGeo.dispose();

    const leverGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.0065 * S, 0)));
    const leverGem = makeMesh('scoop_lever_gem_stud', leverGemGeo, matEmissive, false);
    leverGem.position.set(0.076 * S, 0.002 * S, -0.082 * S);
    leverOffset.add(leverGem);
    leverGemGeo.dispose();

    const rackGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      makeCogPoints(12, 0.032 * S, 0.025 * S, 0.45),
      0.007 * S, 0.0018 * S, { axis: 'y', bevelSegments: 1 }
    ));
    const rackMesh = makeMesh('scoop_rack_gear_arc', rackGeo, matTrim);
    rackMesh.position.set(-0.006 * S, 0.004 * S, 0.018 * S);
    leverOffset.add(rackMesh);
    rackGeo.dispose();

    const springPts = [];
    for (let k = 0; k <= 12; k++) {
      const a = (k / 12) * Math.PI * 4.5;
      springPts.push([Math.cos(a) * 0.011 * S, -0.010 * S + (k / 12) * 0.020 * S, Math.sin(a) * 0.011 * S]);
    }
    const springGeo = makeTaperedTube(springPts, 0.0024 * S, 18, 6, { profile: 'round', capEnds: true });
    const springMesh = makeMesh('scoop_return_spring', springGeo, matSteel);
    springMesh.position.set(leverPivotPos[0], leverPivotPos[1], leverPivotPos[2]);
    animGroup.add(springMesh);
    springGeo.dispose();

    const pinionGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      makeCogPoints(9, 0.015 * S, 0.011 * S, 0.45),
      0.010 * S, 0.0018 * S, { axis: 'z', bevelSegments: 1 }
    ));
    const pinionMesh = makeMesh('scoop_pinion_gear', pinionGeo, matTrim);
    pinionMesh.position.set(0, L.rimY - 0.008 * S, L.neckStartZ - 0.008 * S);
    animGroup.add(pinionMesh);
    pinionGeo.dispose();

    const wiperPivot = markNamedPart(mountPivotAtLocal('wiper_pivot', animGroup, [0, L.rimY - 0.008 * S, L.bowlZ], {
      role: 'wiper_sweep',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['z'],
      limitsDeg: { z: [-150, 0] }
    }));
    const wiperOffset = makeOffsetGroup(wiperPivot, 'wiper_rest_offset', { rot: [0, 0, -0.35] });

    const rWiper = L.rInner - 0.005 * S;
    const wiperPts = [];
    for (let i = 0; i <= 10; i++) {
      const th = -Math.PI * 0.5 + (i / 10) * Math.PI;
      wiperPts.push([0, -Math.cos(th) * rWiper, Math.sin(th) * rWiper]);
    }
    const wiperGeo = makeTaperedTube(wiperPts, 0.0045 * S, 14, 6, {
      profile: 'strap', normalHint: [1, 0, 0], capEnds: true
    });
    wiperOffset.add(makeMesh('scoop_wiper_blade', wiperGeo, matSteel));
    wiperGeo.dispose();

    const hubGeo = new THREE.SphereGeometry(0.007 * S, 8, 6);
    for (const [hIdx, sz] of [[1, 1], [2, -1]]) {
      const hub = makeMesh(`scoop_wiper_hub_${hIdx}`, hubGeo, matTrim);
      hub.position.set(0, 0, sz * (L.rBowl - 0.003 * S));
      wiperPivot.add(hub);
    }
    hubGeo.dispose();
  }

  // 5. Optional Loaded Ice Cream Ball, Ruffled Skirt, Syrup Drizzle, Sprinkles, Wafer & Cherry
  if (hasIceCreamBall) {
    const scoopY = L.rimY + L.rScoop * 0.24;
    const ballGeo = makeSmoothBlob(L.rScoop * 1.04, {
      wSeg: 18, hSeg: 14, amp: 0.065, freq: 3.4,
      scaleX: 1.02, scaleY: 0.94, scaleZ: 1.02, seed: 19
    });
    const ballMesh = markNamedPart(makeMesh('ice_cream_ball_main', ballGeo, matIceCream));
    ballMesh.position.set(0, scoopY, L.bowlZ);
    animGroup.add(ballMesh);
    ballGeo.dispose();

    const ruffleGeo = makeSmoothBlob(0.022 * S, {
      wSeg: 10, hSeg: 8, amp: 0.14, freq: 3.8,
      scaleX: 1.25, scaleY: 0.72, scaleZ: 1.05, seed: 31
    });
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2 + 0.25;
      const rRing = L.rScoop * 0.94;
      const ruf = makeMesh(`ice_cream_ruffle_${i + 1}`, ruffleGeo, matIceCream);
      ruf.position.set(Math.cos(a) * rRing, L.rimY + 0.008 * S, L.bowlZ + Math.sin(a) * rRing);
      ruf.rotation.set((rand() - 0.5) * 0.18, -a, (rand() - 0.5) * 0.18);
      animGroup.add(ruf);
    }
    ruffleGeo.dispose();

    const drizzlePts = [];
    for (let k = 0; k <= 12; k++) {
      const u = k / 12;
      const a = u * Math.PI * 2.2 - 0.4;
      const elev = 0.28 + Math.sin(u * Math.PI) * 0.92;
      const rD = L.rScoop * 1.02 * Math.cos(elev);
      const yD = scoopY + L.rScoop * 0.95 * Math.sin(elev);
      drizzlePts.push([Math.cos(a) * rD, yD, L.bowlZ + Math.sin(a) * rD]);
    }
    const drizzleGeo = makeTaperedTube(drizzlePts, [0.004 * S, 0.007 * S, 0.008 * S, 0.006 * S, 0.004 * S], 18, 8, {
      profile: 'round', capEnds: true
    });
    animGroup.add(markNamedPart(makeMesh('ice_cream_syrup_drizzle', drizzleGeo, matSyrup)));
    drizzleGeo.dispose();

    const sprinkleGeo = makeRoundedBox(0.0055 * S, 0.0055 * S, 0.016 * S, 0.002 * S, 1, 2.2);
    const sprinkleCoords = [
      [0.4, 0.85], [1.6, 0.72], [2.7, 0.82], [3.9, 0.68], [4.9, 0.88], [5.7, 0.70]
    ];
    for (let i = 0; i < sprinkleCoords.length; i++) {
      const [az, el] = sprinkleCoords[i];
      const rSp = L.rScoop * 1.01 * Math.cos(el);
      const sp = makeMesh(`ice_cream_sprinkle_${i + 1}`, sprinkleGeo, i % 2 === 0 ? matSprinkleA : matSprinkleB);
      sp.position.set(Math.cos(az) * rSp, scoopY + L.rScoop * 0.93 * Math.sin(el), L.bowlZ + Math.sin(az) * rSp);
      sp.rotation.set(0.4 + rand() * 0.8, az + rand() * 0.6, (rand() - 0.5) * 0.7);
      animGroup.add(sp);
    }
    sprinkleGeo.dispose();

    const rWafer = 0.013 * S;
    const waferGeo = makeLatheProfile([
      [0, 0], [rWafer, 0], [rWafer * 1.04, 0.088 * S], [rWafer * 0.72, 0.088 * S], [0, 0.082 * S]
    ], 14);
    const waferMesh = markNamedPart(makeMesh('ice_cream_wafer_roll', waferGeo, matWafer));
    waferMesh.position.set(-0.026 * S, scoopY + L.rScoop * 0.35, L.bowlZ - 0.016 * S);
    waferMesh.rotation.set(-0.28, 0.35, 0.42);
    animGroup.add(waferMesh);
    waferGeo.dispose();

    const rCherry = 0.018 * S;
    const cherryGeo = makeSmoothBlob(rCherry, { wSeg: 12, hSeg: 10, amp: 0.04, freq: 2.2, scaleY: 0.92, seed: 42 });
    const cherryMesh = markNamedPart(makeMesh('ice_cream_cherry', cherryGeo, matCherry));
    cherryMesh.position.set(0.012 * S, scoopY + L.rScoop * 0.94, L.bowlZ + 0.010 * S);
    animGroup.add(cherryMesh);
    cherryGeo.dispose();

    const stemPts = [
      [0.012 * S, scoopY + L.rScoop * 0.94 + rCherry * 0.75, L.bowlZ + 0.010 * S],
      [0.016 * S, scoopY + L.rScoop * 0.94 + rCherry * 1.75, L.bowlZ + 0.014 * S],
      [0.026 * S, scoopY + L.rScoop * 0.94 + rCherry * 2.45, L.bowlZ + 0.022 * S]
    ];
    const stemGeo = makeTaperedTube(stemPts, [0.0024 * S, 0.0020 * S, 0.0026 * S], 8, 6, { profile: 'round', capEnds: true });
    animGroup.add(makeMesh('ice_cream_cherry_stem', stemGeo, matStem));
    stemGeo.dispose();
  }

  addSocket('pickup_center', animGroup, [0, L.handleY + 0.01 * S, (L.bowlZ + L.handleEndZ) * 0.5], [0, 0, 0], {
    provides: 'pickup'
  });
  addSocket('scoop_bowl_slot', animGroup, [0, L.rimY, L.bowlZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_scoop_main',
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