// Asset: yield_triangle_sign | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Inverted retroreflective road yield sign on galvanized slip-base post with optional sub-plate & solar LED beacon.
// Archetype: interactive_prop | Rig: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'yield_triangle_sign',
  name: 'Yield Triangle Sign',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.55,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'road_signage', 'night_beacon', 'customizable_colorway'],
  sceneTags: ['signage', 'traffic', 'road', 'yield', 'urban', 'street', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Crown of post or beacon cap for mounting small bird perches or status VFX',
    wall_mount: 'Mid-post front mounting point for auxiliary street notices or sensors'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'standard_red',
      options: ['standard_red', 'high_vis_amber', 'weathered_urban']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    postHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.55,
      min: 2.10,
      max: 3.20,
      step: 0.15
    },
    hasSolarBeacon: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasSubPlate: {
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
      label: 'Standard Yield Sign',
      values: { colorway: 'standard_red', accentColor: '', postHeight: 2.55, hasSolarBeacon: true, hasSubPlate: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Street Post',
      values: { colorway: 'weathered_urban', accentColor: '', postHeight: 2.10, hasSolarBeacon: false, hasSubPlate: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Highway High-Vis Tower',
      values: { colorway: 'high_vis_amber', accentColor: '', postHeight: 3.15, hasSolarBeacon: true, hasSubPlate: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Solar Beacon',
      values: { colorway: 'standard_red', accentColor: '#FF9E2C', postHeight: 2.70, hasSolarBeacon: true, hasSubPlate: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Crosswalk Sub-Plate Sign',
      values: { colorway: 'high_vis_amber', accentColor: '#00E5FF', postHeight: 2.40, hasSolarBeacon: false, hasSubPlate: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'stop_octagon_sign',
    'pedestrian_crossing_sign',
    'speed_limit_sign',
    'traffic_signal_post'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
    makeRecessedPanel, makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['standard_red', 'high_vis_amber', 'weathered_urban'], 'standard_red');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const postHeight = clamp(options.postHeight, 2.10, 3.20, 2.55);
  const hasSolarBeacon = options.hasSolarBeacon !== undefined ? Boolean(options.hasSolarBeacon) : true;
  const hasSubPlate = options.hasSubPlate !== undefined ? Boolean(options.hasSubPlate) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, postHeight, hasSolarBeacon, hasSubPlate, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: 'interactive_prop',
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    standard_red: {
      red: '#D62828',
      faceBg: '#F8F9FA',
      post: '#B4C0CC',
      dark: '#353C45',
      concrete: '#8A9098',
      back: '#9BA6B2',
      glow: '#FF9E2C',
      solar: '#1D3557'
    },
    high_vis_amber: {
      red: '#E03E2D',
      faceBg: '#FFF4C2',
      post: '#C2CCD6',
      dark: '#2D343E',
      concrete: '#828991',
      back: '#A6B0BC',
      glow: '#FFB703',
      solar: '#1B3A5C'
    },
    weathered_urban: {
      red: '#B83232',
      faceBg: '#EAE6DC',
      post: '#8E99A4',
      dark: '#3D4249',
      concrete: '#757B82',
      back: '#7F8891',
      glow: '#FF8C42',
      solar: '#223348'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.standard_red;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const plinthH = 0.14 * S;
  const rPlinth = 0.24 * S;
  const gasketH = 0.022 * S;
  const flangeW = 0.28 * S;
  const flangeH = 0.028 * S;
  const rPost = 0.044 * S;
  const postBaseY = plinthH + gasketH + flangeH;
  const postTopY = postHeight * S;
  const triW = 0.90 * S;
  const triH = triW * Math.sqrt(3) * 0.5;
  const triThick = 0.028 * S;
  const signCenterY = postTopY - triH * 0.44;
  const signFrontZ = rPost + 0.034 * S + triThick * 0.5;
  const subW = 0.48 * S;
  const subH = 0.22 * S;
  const subThick = 0.022 * S;
  const subCenterY = signCenterY - triH * 0.5 - 0.17 * S;
  const beaconBaseY = postTopY + 0.02 * S;
  const beaconH = 0.24 * S;
  const rBeacon = 0.072 * S;

  const L = strictLayout({
    S, plinthH, rPlinth, gasketH, flangeW, flangeH, rPost,
    postBaseY, postTopY, triW, triH, triThick, signCenterY, signFrontZ,
    subW, subH, subThick, subCenterY, beaconBaseY, beaconH, rBeacon,
    hasSolarBeacon, hasSubPlate
  });

  const matConcrete = makeMat('mat_concrete_base', 'stone_mineral', {
    color: pal.concrete,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset
  });
  const matPostSteel = makeMat('mat_post_steel', 'metal_hardware', {
    color: pal.post,
    roughness: 0.30,
    metalness: 0.56,
    hdrMetalness: 0.88,
    microTexture: true,
    microKind: 'metal',
    weathering: roleProfile.weatheringPreset
  });
  const matHardwareDark = makeMat('mat_hardware_dark', 'secondary_trim', {
    color: pal.dark,
    roughness: 0.52,
    metalness: 0.42,
    hdrMetalness: 0.72,
    microTexture: true,
    microKind: 'panel_lines'
  });
  const matSignRed = makeMat('mat_sign_red', 'primary_surface', {
    color: pal.red,
    roughness: 0.36,
    metalness: 0.08,
    clearcoat: 0.35,
    clearcoatRoughness: 0.22
  });
  const matSignBack = makeMat('mat_sign_back', 'secondary_trim', {
    color: pal.back,
    roughness: 0.46,
    metalness: 0.50,
    hdrMetalness: 0.82,
    microTexture: true,
    microKind: 'metal'
  });
  const matSolarCell = makeMat('mat_solar_cell', 'glass_clear', {
    color: pal.solar,
    roughness: 0.14,
    metalness: 0.25,
    hdrClearcoat: 0.85,
    hdrClearcoatRoughness: 0.12
  });
  const matBeaconGlow = makeMat('mat_beacon_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.15,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.15,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matBeaconDome = makeMat('mat_beacon_dome', 'glass_clear', {
    color: '#FFF3D6',
    roughness: 0.10,
    metalness: 0.10,
    transparent: true,
    opacity: 0.42,
    depthWrite: false
  });

  const matYieldDecal = makeCanvasDecal('mat_yield_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    const drawRoundedTri = (padX, padTop, padBot, r) => {
      const p1 = [padX, padTop];
      const p2 = [w - padX, padTop];
      const p3 = [w * 0.5, h - padBot];
      ctx2d.beginPath();
      ctx2d.moveTo((p1[0] + p2[0]) * 0.5, p1[1]);
      ctx2d.arcTo(p2[0], p2[1], p3[0], p3[1], r);
      ctx2d.arcTo(p3[0], p3[1], p1[0], p1[1], r);
      ctx2d.arcTo(p1[0], p1[1], p2[0], p2[1], r);
      ctx2d.closePath();
    };

    drawRoundedTri(12, 12, 14, 34);
    ctx2d.fillStyle = pal.red;
    ctx2d.fill();

    drawRoundedTri(32, 24, 38, 26);
    ctx2d.strokeStyle = pal.faceBg;
    ctx2d.lineWidth = 8;
    ctx2d.stroke();

    drawRoundedTri(88, 66, 114, 18);
    ctx2d.fillStyle = pal.faceBg;
    ctx2d.fill();

    drawRoundedTri(102, 76, 132, 14);
    ctx2d.strokeStyle = pal.red;
    ctx2d.lineWidth = 6;
    ctx2d.stroke();

    ctx2d.fillStyle = pal.red;
    ctx2d.font = '900 78px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('YIELD', w * 0.5, h * 0.36, w * 0.48);
  }, {
    width: 512,
    height: 512,
    roughness: 0.32,
    metalness: 0.06,
    transparent: true,
    alphaTest: 0.35,
    dayEmissive: '#FFFFFF',
    dayEmissiveIntensity: 0.0,
    nightEmissive: '#FFE8D6',
    nightEmissiveIntensity: 0.24
  });

  const matSubplateDecal = makeCanvasDecal('mat_subplate_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.faceBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.red;
    ctx2d.lineWidth = 18;
    ctx2d.strokeRect(18, 18, w - 36, h - 36);
    ctx2d.fillStyle = '#22262C';
    ctx2d.font = '900 74px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('GIVE WAY', w * 0.5, h * 0.52, w * 0.78);
  }, {
    width: 512,
    height: 256,
    roughness: 0.36,
    metalness: 0.04,
    transparent: false,
    dayEmissive: '#FFFFFF',
    dayEmissiveIntensity: 0.0,
    nightEmissive: '#FFF4E6',
    nightEmissiveIntensity: 0.16
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.standard_red;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_concrete_base) matByName.mat_concrete_base.color.set(p.concrete);
    if (matByName.mat_post_steel) matByName.mat_post_steel.color.set(p.post);
    if (matByName.mat_hardware_dark) matByName.mat_hardware_dark.color.set(p.dark);
    if (matByName.mat_sign_red) matByName.mat_sign_red.color.set(p.red);
    if (matByName.mat_sign_back) matByName.mat_sign_back.color.set(p.back);
    if (matByName.mat_solar_cell) matByName.mat_solar_cell.color.set(p.solar);
    if (matByName.mat_beacon_glow) {
      matByName.mat_beacon_glow.color.set(gHex);
      setDayEmissive(matByName.mat_beacon_glow, gHex, 0.15);
      setNightEmissive(matByName.mat_beacon_glow, gHex, 1.45);
    }
    if (matByName.mat_yield_decal) {
      setDayEmissive(matByName.mat_yield_decal, '#FFFFFF', 0.0);
      setNightEmissive(matByName.mat_yield_decal, '#FFE8D6', 0.24);
    }
    if (matByName.mat_subplate_decal) {
      setDayEmissive(matByName.mat_subplate_decal, '#FFFFFF', 0.0);
      setNightEmissive(matByName.mat_subplate_decal, '#FFF4E6', 0.16);
    }
  });

  // --- 1. Concrete Plinth, Gasket, Steel Flange, Anchor Bolts & Gussets ---
  const octPts = [];
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
    octPts.push([Math.cos(a) * L.rPlinth, Math.sin(a) * L.rPlinth]);
  }
  const plinthGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(octPts, L.plinthH, 0.014 * S, {
    axis: 'y',
    cornerRadius: 0.018 * S,
    bevelSegments: 2
  }));
  const plinthMesh = markNamedPart(makeMesh('sign_concrete_plinth', plinthGeo, matConcrete));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const gasketGeo = makeRoundedBox(L.flangeW + 0.022 * S, L.gasketH, L.flangeW + 0.022 * S, 0.008 * S, 2, 2.4);
  const gasketMesh = makeMesh('sign_rubber_gasket', gasketGeo, matHardwareDark);
  gasketMesh.position.set(0, L.plinthH + L.gasketH * 0.5 - 0.004 * S, 0);
  animGroup.add(gasketMesh);
  gasketGeo.dispose();

  const flangeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.flangeW, L.flangeH, L.flangeW, 0.009 * S, 2, 2.5));
  const flangeMesh = markNamedPart(makeMesh('sign_base_flange', flangeGeo, matPostSteel));
  flangeMesh.position.set(0, L.plinthH + L.gasketH + L.flangeH * 0.5 - 0.006 * S, 0);
  animGroup.add(flangeMesh);
  flangeGeo.dispose();

  const anchorBoltGeo = new THREE.CylinderGeometry(0.014 * S, 0.014 * S, 0.026 * S, 6);
  const boltOff = L.flangeW * 0.34;
  for (const [bIdx, bx, bz] of [[1, boltOff, boltOff], [2, -boltOff, boltOff], [3, boltOff, -boltOff], [4, -boltOff, -boltOff]]) {
    const bolt = makeMesh(`sign_anchor_bolt_${bIdx}`, anchorBoltGeo, matHardwareDark);
    bolt.position.set(bx, L.postBaseY + 0.004 * S, bz);
    animGroup.add(bolt);
  }
  anchorBoltGeo.dispose();

  const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0], [0.075 * S, 0], [0, 0.11 * S]],
    0.016 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1 }
  ));
  for (const [gIdx, ang] of [[1, 0], [2, Math.PI * 0.5], [3, Math.PI], [4, Math.PI * 1.5]]) {
    const gusset = makeMesh(`sign_gusset_${gIdx}`, gussetGeo, matPostSteel);
    gusset.rotation.y = ang;
    gusset.position.set(
      Math.cos(ang) * (L.rPost - 0.008 * S),
      L.postBaseY - 0.006 * S,
      -Math.sin(ang) * (L.rPost - 0.008 * S)
    );
    animGroup.add(gusset);
  }
  gussetGeo.dispose();

  // --- 2. Galvanized Post, Slip-Base Breakaway Collar & Reflective Bands ---
  const postProfile = [
    [0, L.postBaseY - 0.02 * S],
    [L.rPost * 1.18, L.postBaseY - 0.02 * S],
    [L.rPost * 1.18, L.postBaseY + 0.12 * S],
    [L.rPost, L.postBaseY + 0.14 * S],
    [L.rPost, L.postTopY - 0.02 * S],
    [L.rPost * 1.08, L.postTopY],
    [L.rPost * 0.85, L.postTopY + 0.018 * S],
    [0, L.postTopY + 0.022 * S]
  ];
  const postGeo = makeLatheProfile(postProfile, lodSeg(16, 10));
  const postMesh = markNamedPart(makeMesh('sign_post_shaft', postGeo, matPostSteel));
  animGroup.add(postMesh);
  postGeo.dispose();

  const slipCollarY = L.postBaseY + 0.24 * S;
  const slipCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rPost * 2.55, 0.075 * S, L.rPost * 2.55, 0.012 * S, 2, 2.4));
  const slipCollar = markNamedPart(makeMesh('sign_breakaway_collar', slipCollarGeo, matHardwareDark));
  slipCollar.position.set(0, slipCollarY, 0);
  animGroup.add(slipCollar);
  slipCollarGeo.dispose();

  const slipBoltGeo = new THREE.CylinderGeometry(0.011 * S, 0.011 * S, L.rPost * 2.95, 6);
  slipBoltGeo.rotateZ(Math.PI * 0.5);
  const slipBolt = makeMesh('sign_breakaway_bolt', slipBoltGeo, matPostSteel);
  slipBolt.position.set(0, slipCollarY, 0);
  animGroup.add(slipBolt);
  slipBoltGeo.dispose();

  const bandGeo = makeLatheProfile([
    [0, -0.028 * S],
    [L.rPost + 0.007 * S, -0.028 * S],
    [L.rPost + 0.009 * S, 0],
    [L.rPost + 0.007 * S, 0.028 * S],
    [0, 0.028 * S]
  ], lodSeg(16, 10));
  for (const [bandIdx, bandFrac] of [[1, 0.36], [2, 0.44]]) {
    const band = makeMesh(`sign_post_stripe_${bandIdx}`, bandGeo, matSignRed);
    band.position.set(0, L.postBaseY + (L.postTopY - L.postBaseY) * bandFrac, 0);
    animGroup.add(band);
  }
  bandGeo.dispose();

  // --- 3. Hero Inverted Yield Triangle + Front Decal + Rear Structural Brackets ---
  const triPts = [
    [-L.triW * 0.5, L.triH * 0.5],
    [L.triW * 0.5, L.triH * 0.5],
    [0, -L.triH * 0.5]
  ];
  const triPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(triPts, L.triThick, 0.010 * S, {
    axis: 'z',
    cornerRadius: 0.075 * S,
    bevelSegments: 2
  }));
  const triPlateMesh = markNamedPart(makeMesh('yield_sign_plate', triPlateGeo, matSignRed));
  triPlateMesh.position.set(0, L.signCenterY, L.signFrontZ);
  animGroup.add(triPlateMesh);
  triPlateGeo.dispose();

  const backPlateGeo = makeBeveledExtrude(
    [[-L.triW * 0.44, L.triH * 0.44], [L.triW * 0.44, L.triH * 0.44], [0, -L.triH * 0.44]],
    0.010 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.062 * S, bevelSegments: 1 }
  );
  const backPlateMesh = makeMesh('yield_sign_backing', backPlateGeo, matSignBack);
  backPlateMesh.position.set(0, L.signCenterY, L.signFrontZ - L.triThick * 0.5 - 0.004 * S);
  animGroup.add(backPlateMesh);
  backPlateGeo.dispose();

  mountSurfaceDecal('yield_front_decal', triPlateMesh, matYieldDecal, [L.triW * 0.96, L.triH * 0.96], {
    face: '+z',
    surfaceOffset: 0.005 * S,
    clampToHost: true,
    parent: animGroup
  });

  // Rear mounting rails & post clamps (bridges sign plate to post solidly)
  const railZ = L.rPost + 0.016 * S;
  const railConfigs = [
    { name: 'top', y: L.signCenterY + L.triH * 0.24, w: L.triW * 0.54 },
    { name: 'bot', y: L.signCenterY - L.triH * 0.14, w: L.triW * 0.28 }
  ];
  const frontBoltGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
  const clampNutGeo = new THREE.CylinderGeometry(0.010 * S, 0.010 * S, 0.018 * S, 6);
  clampNutGeo.rotateX(Math.PI * 0.5);

  for (const cfg of railConfigs) {
    const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(cfg.w, 0.044 * S, 0.036 * S, 0.007 * S, 2, 2.4));
    const rail = markNamedPart(makeMesh(`yield_back_channel_${cfg.name}`, railGeo, matPostSteel));
    rail.position.set(0, cfg.y, railZ);
    animGroup.add(rail);
    railGeo.dispose();

    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rPost * 2.45, 0.052 * S, L.rPost * 2.45, 0.010 * S, 2, 2.4));
    const clampMesh = makeMesh(`yield_clamp_u_${cfg.name}`, clampGeo, matHardwareDark);
    clampMesh.position.set(0, cfg.y, 0);
    animGroup.add(clampMesh);
    clampGeo.dispose();

    for (const sx of [-1, 1]) {
      const nut = makeMesh(`yield_clamp_nut_${cfg.name}_${sx > 0 ? 'l' : 'r'}`, clampNutGeo, matPostSteel);
      nut.position.set(sx * (L.rPost * 0.72), cfg.y, -L.rPost * 1.24);
      animGroup.add(nut);
    }

    const fBolt = makeMesh(`yield_front_bolt_${cfg.name}`, frontBoltGeo, matPostSteel);
    fBolt.scale.set(1, 1, 0.55);
    fBolt.position.set(0, cfg.y, L.signFrontZ + L.triThick * 0.5 + 0.006 * S);
    animGroup.add(fBolt);
  }
  frontBoltGeo.dispose();
  clampNutGeo.dispose();

  // Corner reflective LED pips (localized night visibility <= 10% emissive area)
  const cornerPipGeo = new THREE.CylinderGeometry(0.018 * S, 0.020 * S, 0.012 * S, 8);
  cornerPipGeo.rotateX(Math.PI * 0.5);
  const cornerCoords = [
    ['tl', -L.triW * 0.37, L.triH * 0.39],
    ['tr', L.triW * 0.37, L.triH * 0.39],
    ['bot', 0, -L.triH * 0.37]
  ];
  for (const [cTag, cx, cy] of cornerCoords) {
    const pip = makeMesh(`yield_corner_led_${cTag}`, cornerPipGeo, matBeaconGlow, false);
    pip.position.set(cx, L.signCenterY + cy, L.signFrontZ + L.triThick * 0.5 + 0.006 * S);
    animGroup.add(pip);
  }
  cornerPipGeo.dispose();

  // --- 4. Optional Sub-Plate ("GIVE WAY") ---
  if (L.hasSubPlate) {
    const subGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.subW, L.subH, L.subThick, 0.009 * S, 2, 2.4));
    const subMesh = markNamedPart(makeMesh('subplate_panel', subGeo, matSignBack));
    subMesh.position.set(0, L.subCenterY, L.rPost + 0.028 * S + L.subThick * 0.5);
    animGroup.add(subMesh);
    subGeo.dispose();

    const subClampGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rPost * 2.35, 0.048 * S, L.rPost * 2.55, 0.009 * S, 2, 2.4));
    const subClamp = makeMesh('subplate_clamp', subClampGeo, matHardwareDark);
    subClamp.position.set(0, L.subCenterY, 0.012 * S);
    animGroup.add(subClamp);
    subClampGeo.dispose();

    mountSurfaceDecal('subplate_front_decal', subMesh, matSubplateDecal, [L.subW * 0.92, L.subH * 0.88], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      clampToHost: true,
      parent: animGroup
    });

    const subBoltGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
    for (const [sTag, sy] of [['top', L.subH * 0.30], ['bot', -L.subH * 0.30]]) {
      const sb = makeMesh(`subplate_bolt_${sTag}`, subBoltGeo, matPostSteel);
      sb.scale.set(1, 1, 0.55);
      sb.position.set(0, L.subCenterY + sy, L.rPost + 0.028 * S + L.subThick + 0.005 * S);
      animGroup.add(sb);
    }
    subBoltGeo.dispose();
  }

  // --- 5. Optional Solar-Powered Flashing LED Beacon ---
  let topCrownY = L.postTopY + 0.022 * S;
  if (L.hasSolarBeacon) {
    const collarGeo = makeLatheProfile([
      [0, L.postTopY - 0.03 * S],
      [L.rPost * 1.38, L.postTopY - 0.03 * S],
      [L.rPost * 1.45, L.beaconBaseY + 0.04 * S],
      [L.rBeacon * 1.12, L.beaconBaseY + 0.06 * S],
      [L.rBeacon * 1.12, L.beaconBaseY + 0.095 * S],
      [0, L.beaconBaseY + 0.095 * S]
    ], lodSeg(16, 10));
    const collarMesh = markNamedPart(makeMesh('beacon_mount_collar', collarGeo, matHardwareDark));
    animGroup.add(collarMesh);
    collarGeo.dispose();

    const coreGeo = makeLatheProfile([
      [0, L.beaconBaseY + 0.085 * S],
      [L.rBeacon * 0.68, L.beaconBaseY + 0.085 * S],
      [L.rBeacon * 0.68, L.beaconBaseY + 0.195 * S],
      [L.rBeacon * 0.48, L.beaconBaseY + 0.215 * S],
      [0, L.beaconBaseY + 0.215 * S]
    ], lodSeg(14, 10));
    const coreMesh = markNamedPart(makeMesh('beacon_led_core', coreGeo, matBeaconGlow, false));
    animGroup.add(coreMesh);
    coreGeo.dispose();

    const domeGeo = makeLatheProfile([
      [0, L.beaconBaseY + 0.090 * S],
      [L.rBeacon * 0.96, L.beaconBaseY + 0.090 * S],
      [L.rBeacon * 0.96, L.beaconBaseY + 0.205 * S],
      [L.rBeacon * 0.74, L.beaconBaseY + 0.232 * S],
      [0, L.beaconBaseY + 0.238 * S]
    ], lodSeg(16, 10));
    const domeMesh = makeMesh('beacon_lens_dome', domeGeo, matBeaconDome, false);
    animGroup.add(domeMesh);
    domeGeo.dispose();

    const capGeo = makeLatheProfile([
      [0, L.beaconBaseY + 0.220 * S],
      [L.rBeacon * 1.16, L.beaconBaseY + 0.220 * S],
      [L.rBeacon * 1.16, L.beaconBaseY + 0.244 * S],
      [L.rBeacon * 0.80, L.beaconBaseY + 0.264 * S],
      [0, L.beaconBaseY + 0.268 * S]
    ], lodSeg(16, 10));
    const capMesh = markNamedPart(makeMesh('beacon_cap_visor', capGeo, matHardwareDark));
    animGroup.add(capMesh);
    capGeo.dispose();
    topCrownY = L.beaconBaseY + 0.268 * S;

    // Asymmetric rear-tilted mini solar panel for silhouette & back_34 richness
    const solarAnchor = [0, L.beaconBaseY + 0.045 * S, -L.rPost * 0.85];
    const solarPos = [0.04 * S, L.beaconBaseY + 0.145 * S, -0.21 * S];
    makeStrutBetween('solar_arm_strut', solarAnchor, solarPos, [0.016 * S, 0.014 * S], matPostSteel, {
      embed: 0.018 * S,
      parent: animGroup
    });

    const panelW = 0.28 * S;
    const panelD = 0.20 * S;
    const panelH = 0.028 * S;
    const solarFrameGeo = bakeConvexEdgeHighlight(makeRecessedPanel(panelW, panelH, panelD, 0.022 * S, 0.012 * S, 0.005 * S, {
      upAxis: '+y'
    }));
    const solarFrame = markNamedPart(makeMesh('solar_panel_frame', solarFrameGeo, matHardwareDark));
    solarFrame.position.set(solarPos[0], solarPos[1], solarPos[2]);
    solarFrame.rotation.set(-0.38, -0.14, 0.05);
    animGroup.add(solarFrame);
    solarFrameGeo.dispose();

    const solarCellsGeo = makeRoundedBox(panelW - 0.048 * S, 0.008 * S, panelD - 0.048 * S, 0.002 * S, 1, 2.0);
    const solarCells = makeMesh('solar_panel_cells', solarCellsGeo, matSolarCell);
    solarCells.position.set(0, 0.004 * S, 0);
    solarFrame.add(solarCells);
    solarCellsGeo.dispose();

    const cableGeo = makeTaperedTube([
      [solarPos[0] - 0.02 * S, solarPos[1] - 0.015 * S, solarPos[2] + 0.03 * S],
      [0.01 * S, L.beaconBaseY + 0.06 * S, -0.11 * S],
      [0, L.beaconBaseY + 0.055 * S, -L.rPost * 0.8]
    ], 0.008 * S, 10, 6);
    const cableMesh = makeMesh('solar_conduit_cable', cableGeo, matHardwareDark);
    animGroup.add(cableMesh);
    cableGeo.dispose();
  }

  // --- 6. Sockets & Analytical Colliders ---
  addSocket('top_stack', animGroup, [0, topCrownY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('wall_mount', animGroup, [0, L.postBaseY + (L.postTopY - L.postBaseY) * 0.52, L.rPost + 0.008 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider([plinthMesh, postMesh], {
    name: 'col_sign_post_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(triPlateMesh, {
    name: 'col_sign_head',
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
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}