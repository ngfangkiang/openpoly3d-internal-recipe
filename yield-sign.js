// Asset: yield_sign | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Inverted equilateral yield traffic sign with concrete plinth, gusseted flange,
// rear U-bolt brackets, optional advisory sub-plate, and optional solar warning beacon.

export const meta = {
  id: 'yield_sign',
  name: 'Yield Traffic Sign',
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
  affordances: ['placeable_floor', 'traffic_signifier', 'night_beacon', 'customizable_colorway'],
  sceneTags: ['street', 'traffic', 'yield', 'sign', 'road', 'urban', 'signage'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top of sign post or beacon housing for perched birds or status VFX',
    wall_mount: 'Mid-post front mounting band for auxiliary notices or street decals'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'standard_red',
      options: ['standard_red', 'high_vis_amber', 'weathered_steel']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    postHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.65,
      min: 2.20,
      max: 3.40,
      step: 0.15
    },
    hasAdvisoryPlate: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasSolarBeacon: {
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
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Standard Yield Sign',
      values: { colorway: 'standard_red', accentColor: '', postHeight: 2.65, hasAdvisoryPlate: true, hasSolarBeacon: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Minimal Side-Street Sign',
      values: { colorway: 'standard_red', accentColor: '', postHeight: 2.20, hasAdvisoryPlate: false, hasSolarBeacon: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Highway High-Vis Yield',
      values: { colorway: 'high_vis_amber', accentColor: '', postHeight: 3.40, hasAdvisoryPlate: true, hasSolarBeacon: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Night Beacon Yield',
      values: { colorway: 'high_vis_amber', accentColor: '#FF9E2C', postHeight: 2.80, hasAdvisoryPlate: true, hasSolarBeacon: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Industrial Beacon Sign',
      values: { colorway: 'weathered_steel', accentColor: '#00E5FF', postHeight: 2.50, hasAdvisoryPlate: false, hasSolarBeacon: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'stop_traffic_sign',
    'pedestrian_crosswalk_sign',
    'striped_traffic_cone',
    'solar_street_bollard'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
    makeLatheProfile, makeTaperedTube, makeStrutBetween,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['standard_red', 'high_vis_amber', 'weathered_steel'], 'standard_red');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const postHeight = clamp(options.postHeight, 2.20, 3.40, 2.65);
  const hasAdvisoryPlate = options.hasAdvisoryPlate !== undefined ? Boolean(options.hasAdvisoryPlate) : true;
  const hasSolarBeacon = options.hasSolarBeacon !== undefined ? Boolean(options.hasSolarBeacon) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.80, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, postHeight, hasAdvisoryPlate, hasSolarBeacon, nightMode, scale: scaleVal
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
    standard_red: {
      concrete: '#828994',
      post: '#B4C0CC',
      iron: '#3A424D',
      plateFace: '#F6F7F9',
      border: '#D6383E',
      beacon: '#FF9E2C',
      reflect: '#F2C14E'
    },
    high_vis_amber: {
      concrete: '#78808B',
      post: '#C2CCD6',
      iron: '#343B45',
      plateFace: '#FFF6E5',
      border: '#E55A2B',
      beacon: '#FFB020',
      reflect: '#FF9E2C'
    },
    weathered_steel: {
      concrete: '#6E747E',
      post: '#8A95A2',
      iron: '#2E343D',
      plateFace: '#EAECEF',
      border: '#B8363B',
      beacon: '#00E5FF',
      reflect: '#E2C285'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.standard_red;
  const beaconHex = resolveHex(accentColor, pal.beacon);
  const reflectHex = resolveHex(accentColor, pal.reflect);

  const S = scaleVal;
  const plinthW = 0.44 * S;
  const plinthH = 0.16 * S;
  const flangeW = 0.28 * S;
  const flangeH = 0.028 * S;
  const rPost = 0.042 * S;
  const postH = postHeight * S;
  const postTopY = postH;
  const signW = 0.88 * S;
  const signH = signW * 0.866;
  const plateD = 0.028 * S;
  const signCenterY = postTopY - signH * 0.48;
  const plateZ = rPost + 0.038 * S;
  const advisoryW = 0.48 * S;
  const advisoryH = 0.24 * S;
  const advisoryY = signCenterY - signH * 0.5 - advisoryH * 0.5 - 0.08 * S;
  const beaconBaseY = postTopY + 0.026 * S;
  const beaconTopY = beaconBaseY + 0.24 * S;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.4);

  const L = strictLayout({
    S, plinthW, plinthH, flangeW, flangeH, rPost, postH, postTopY,
    signW, signH, plateD, signCenterY, plateZ,
    advisoryW, advisoryH, advisoryY, beaconBaseY, beaconTopY, smooth
  });

  const matConcrete = makeMat('mat_concrete_base', 'stone_mineral', {
    color: pal.concrete, roughness: 0.90, metalness: 0.02,
    microTexture: true, microKind: 'stone', weathering: 'subtle'
  });
  const matPost = makeMat('mat_post_steel', 'metal_hardware', {
    color: pal.post, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88,
    microTexture: true, microKind: 'metal', weathering: 'subtle'
  });
  const matIron = makeMat('mat_hardware_dark', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.84
  });
  const matPlateFace = makeMat('mat_sign_face', 'primary_surface', {
    color: pal.plateFace, roughness: 0.42, metalness: 0.06
  });
  const matBorder = makeMat('mat_sign_border', 'secondary_trim', {
    color: pal.border, roughness: 0.36, metalness: 0.08
  });
  const matReflect = makeMat('mat_reflect_collar', 'emissive_core', {
    color: reflectHex, roughness: 0.24, metalness: 0.14,
    emissive: reflectHex, emissiveIntensity: nightMode ? 0.72 : 0.04,
    dayEmissive: reflectHex, dayEmissiveIntensity: 0.04,
    nightEmissive: reflectHex, nightEmissiveIntensity: 0.72,
    nightUseAccent: true
  });
  const matBeaconCore = makeMat('mat_beacon_core', 'emissive_core', {
    color: beaconHex, roughness: 0.14, metalness: 0.12,
    emissive: beaconHex, emissiveIntensity: nightMode ? 1.45 : 0.20,
    dayEmissive: beaconHex, dayEmissiveIntensity: 0.20,
    nightEmissive: beaconHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matGlass = makeMat('mat_solar_glass', 'glass_clear', {
    color: '#FFE7B8', roughness: 0.10, metalness: 0.18,
    transparent: true, opacity: 0.38, depthWrite: false, side: THREE.FrontSide
  });

  const matYieldDecal = makeCanvasDecal('mat_yield_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    const padX = w * 0.06;
    const topY = h * 0.06;
    const botY = h * 0.94;
    const midX = w * 0.5;

    const drawRoundedTri = (xL, xR, yT, yB, r) => {
      const p1 = [xL, yT];
      const p2 = [xR, yT];
      const p3 = [midX, yB];
      ctx2d.beginPath();
      ctx2d.moveTo((p1[0] + p2[0]) * 0.5, yT);
      ctx2d.arcTo(p2[0], p2[1], p3[0], p3[1], r);
      ctx2d.arcTo(p3[0], p3[1], p1[0], p1[1], r);
      ctx2d.arcTo(p1[0], p1[1], p2[0], p2[1], r);
      ctx2d.closePath();
    };

    drawRoundedTri(padX, w - padX, topY, botY, w * 0.055);
    ctx2d.fillStyle = '#D6383E';
    ctx2d.fill();

    drawRoundedTri(padX + w * 0.125, w - padX - w * 0.125, topY + h * 0.105, botY - h * 0.165, w * 0.028);
    ctx2d.fillStyle = '#FAFBFD';
    ctx2d.fill();

    ctx2d.fillStyle = '#C92A30';
    ctx2d.font = '900 84px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('YIELD', midX, h * 0.38, w * 0.56);
  }, {
    width: 512, height: 512, roughness: 0.38, metalness: 0.05,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.02,
    nightEmissive: '#FFF2E6', nightEmissiveIntensity: 0.24
  });

  const matAdvisoryDecal = makeCanvasDecal('mat_advisory_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F7F8FA';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2B313B';
    ctx2d.lineWidth = 14;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.fillStyle = '#222730';
    ctx2d.font = '900 72px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('GIVE WAY', w * 0.5, h * 0.38, w - 72);
    ctx2d.fillStyle = '#D6383E';
    ctx2d.font = '800 44px sans-serif';
    ctx2d.fillText('SLOW AHEAD', w * 0.5, h * 0.72, w - 84);
  }, {
    width: 512, height: 256, roughness: 0.40, metalness: 0.04, transparent: false,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.01,
    nightEmissive: '#FFF5E8', nightEmissiveIntensity: 0.16
  });

  const matSolarCells = makeCanvasDecal('mat_solar_cells', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#182A46';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#7AA2C8';
    ctx2d.lineWidth = 3;
    for (let i = 1; i < 4; i++) {
      ctx2d.beginPath();
      ctx2d.moveTo((w / 4) * i, 8);
      ctx2d.lineTo((w / 4) * i, h - 8);
      ctx2d.stroke();
    }
    for (let j = 1; j < 4; j++) {
      ctx2d.beginPath();
      ctx2d.moveTo(8, (h / 4) * j);
      ctx2d.lineTo(w - 8, (h / 4) * j);
      ctx2d.stroke();
    }
    ctx2d.strokeStyle = '#A8C6E4';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);
  }, { width: 256, height: 256, roughness: 0.18, metalness: 0.35, transparent: false });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.standard_red;
    const bHex = rHex(applied.accentColor, p.beacon);
    const rColHex = rHex(applied.accentColor, p.reflect);
    if (matByName.mat_concrete_base) matByName.mat_concrete_base.color.set(p.concrete);
    if (matByName.mat_post_steel) matByName.mat_post_steel.color.set(p.post);
    if (matByName.mat_hardware_dark) matByName.mat_hardware_dark.color.set(p.iron);
    if (matByName.mat_sign_face) matByName.mat_sign_face.color.set(p.plateFace);
    if (matByName.mat_sign_border) matByName.mat_sign_border.color.set(p.border);
    if (matByName.mat_beacon_core) {
      matByName.mat_beacon_core.color.set(bHex);
      setDayEmissive(matByName.mat_beacon_core, bHex, 0.20);
      setNightEmissive(matByName.mat_beacon_core, bHex, 1.45);
    }
    if (matByName.mat_reflect_collar) {
      matByName.mat_reflect_collar.color.set(rColHex);
      setDayEmissive(matByName.mat_reflect_collar, rColHex, 0.04);
      setNightEmissive(matByName.mat_reflect_collar, rColHex, 0.72);
    }
    if (matByName.mat_yield_decal) {
      setDayEmissive(matByName.mat_yield_decal, '#FFFFFF', 0.02);
      setNightEmissive(matByName.mat_yield_decal, '#FFF2E6', 0.24);
    }
    if (matByName.mat_advisory_decal) {
      setDayEmissive(matByName.mat_advisory_decal, '#FFFFFF', 0.01);
      setNightEmissive(matByName.mat_advisory_decal, '#FFF5E8', 0.16);
    }
  });

  // 1. Concrete Plinth & Bolted Steel Base Flange
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthW, 0.024 * S, 2, L.smooth, 0.88));
  const plinthMesh = markNamedPart(makeMesh('plinth_footing', plinthGeo, matConcrete));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const plinthCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW * 0.84, 0.026 * S, L.plinthW * 0.84, 0.012 * S, 2, L.smooth));
  const plinthCap = makeMesh('plinth_cap_trim', plinthCapGeo, matConcrete);
  plinthCap.position.set(0, L.plinthH + 0.008 * S, 0);
  animGroup.add(plinthCap);
  plinthCapGeo.dispose();

  const flangeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.flangeW, L.flangeH, L.flangeW, 0.014 * S, 2, L.smooth));
  const flangeMesh = markNamedPart(makeMesh('base_flange_plate', flangeGeo, matIron));
  flangeMesh.position.set(0, L.plinthH + 0.020 * S + L.flangeH * 0.5, 0);
  animGroup.add(flangeMesh);
  flangeGeo.dispose();

  const rBolt = 0.016 * S;
  const boltGeo = makeLatheProfile([
    [0, 0], [rBolt * 1.45, 0], [rBolt * 1.45, 0.008 * S],
    [rBolt, 0.010 * S], [rBolt, 0.024 * S], [rBolt * 0.65, 0.030 * S], [0, 0.030 * S]
  ], 8);
  const boltOff = L.flangeW * 0.34;
  const flangeTopY = L.plinthH + 0.020 * S + L.flangeH;
  for (const [bi, bx, bz] of [[1, boltOff, boltOff], [2, -boltOff, boltOff], [3, boltOff, -boltOff], [4, -boltOff, -boltOff]]) {
    const bolt = makeMesh(`base_flange_bolt_${bi}`, boltGeo, matPost);
    bolt.position.set(bx, flangeTopY - 0.004 * S, bz);
    animGroup.add(bolt);
  }
  boltGeo.dispose();

  const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0], [0.075 * S, 0], [0, 0.11 * S]],
    0.016 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }
  ));
  for (const [gi, ang] of [[1, 0], [2, Math.PI * 0.5], [3, Math.PI], [4, Math.PI * 1.5]]) {
    const g = makeMesh(`base_gusset_${gi}`, gussetGeo, matIron);
    g.position.set(Math.cos(ang) * (L.rPost * 0.78), flangeTopY - 0.005 * S, -Math.sin(ang) * (L.rPost * 0.78));
    g.rotation.y = ang;
    animGroup.add(g);
  }
  gussetGeo.dispose();

  // 2. Main Steel Signpost, Lower Sleeve, Retroreflective Band & Cap
  const sleeveGeo = makeLatheProfile([
    [0, 0], [L.rPost * 1.48, 0], [L.rPost * 1.42, 0.08 * S],
    [L.rPost * 1.24, 0.16 * S], [L.rPost * 1.05, 0.19 * S], [0, 0.19 * S]
  ], 14);
  const sleeveMesh = makeMesh('post_lower_sleeve', sleeveGeo, matIron);
  sleeveMesh.position.set(0, flangeTopY - 0.006 * S, 0);
  animGroup.add(sleeveMesh);
  sleeveGeo.dispose();

  const postStartY = L.plinthH * 0.5;
  const postSpan = L.postTopY - postStartY;
  const postGeo = makeLatheProfile([
    [0, 0], [L.rPost, 0], [L.rPost, postSpan * 0.94],
    [L.rPost * 0.92, postSpan * 0.96], [L.rPost * 0.92, postSpan], [0, postSpan]
  ], 16);
  const mainPost = markNamedPart(makeMesh('main_post', postGeo, matPost));
  mainPost.position.set(0, postStartY, 0);
  animGroup.add(mainPost);
  postGeo.dispose();

  const bandH = 0.16 * S;
  const bandGeo = makeLatheProfile([
    [0, 0], [L.rPost + 0.009 * S, 0], [L.rPost + 0.011 * S, bandH * 0.15],
    [L.rPost + 0.011 * S, bandH * 0.85], [L.rPost + 0.009 * S, bandH], [0, bandH]
  ], 16);
  const reflectBand = markNamedPart(makeMesh('post_reflect_band', bandGeo, matReflect));
  reflectBand.position.set(0, L.postH * 0.42, 0);
  animGroup.add(reflectBand);
  bandGeo.dispose();

  const capGeo = makeLatheProfile([
    [0, 0], [L.rPost * 1.24, 0], [L.rPost * 1.24, 0.018 * S],
    [L.rPost * 0.95, 0.036 * S], [0, 0.042 * S]
  ], 14);
  const postCap = markNamedPart(makeMesh('post_top_cap', capGeo, matIron));
  postCap.position.set(0, L.postTopY - 0.012 * S, 0);
  animGroup.add(postCap);
  capGeo.dispose();

  // 3. Inverted Equilateral Triangle Yield Sign Plate + Chunky Bumper Trim + Decal
  const triPts = [
    [-L.signW * 0.5, L.signH * 0.5],
    [L.signW * 0.5, L.signH * 0.5],
    [0, -L.signH * 0.5]
  ];
  const plateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(triPts, L.plateD, 0.008 * S, {
    axis: 'z', cornerRadius: 0.068 * S, cornerSegments: 4, bevelSegments: 2
  }));
  const signPlate = markNamedPart(makeMesh('sign_backing_plate', plateGeo, matPlateFace));
  signPlate.position.set(0, L.signCenterY, L.plateZ);
  animGroup.add(signPlate);
  plateGeo.dispose();

  const trimScale = 1.045;
  const trimPts = triPts.map(([px, py]) => [px * trimScale, py * trimScale]);
  const bumperGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(trimPts, L.plateD * 0.82, 0.010 * S, {
    axis: 'z', cornerRadius: 0.074 * S, cornerSegments: 4, bevelSegments: 2
  }));
  const bumperTrim = markNamedPart(makeMesh('sign_bumper_trim', bumperGeo, matBorder));
  bumperTrim.position.set(0, L.signCenterY, L.plateZ - 0.012 * S);
  animGroup.add(bumperTrim);
  bumperGeo.dispose();

  mountSurfaceDecal('sign_front_decal', signPlate, matYieldDecal, [L.signW * 0.90, L.signH * 0.90], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 4. Rear Mounting Rails, U-Bolt Clamps & Carriage Hardware (Back-3/4 Polish)
  const railW = 0.24 * S;
  const railH = 0.044 * S;
  const railD = 0.036 * S;
  const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(railW, railH, railD, 0.008 * S, 1, 2.8));
  const rClamp = L.rPost + 0.014 * S;
  const uBoltPts = [];
  for (let i = 0; i <= 10; i++) {
    const t = i / 10;
    const ang = -Math.PI * 0.15 + t * Math.PI * 1.30;
    uBoltPts.push([Math.cos(ang) * rClamp, 0, -Math.sin(ang) * rClamp]);
  }
  const uBoltGeo = makeTaperedTube(uBoltPts, 0.009 * S, 12, 8);
  const rearNutGeo = makeLatheProfile([
    [0, 0], [0.014 * S, 0], [0.014 * S, 0.016 * S], [0, 0.016 * S]
  ], 6);

  const bracketYs = [L.signCenterY + L.signH * 0.22, L.signCenterY - L.signH * 0.14];
  for (const [idx, by] of [[1, bracketYs[0]], [2, bracketYs[1]]]) {
    const rail = markNamedPart(makeMesh(`mount_bracket_${idx}`, railGeo, matIron));
    rail.position.set(0, by, L.plateZ - L.plateD * 0.5 - railD * 0.42);
    animGroup.add(rail);

    const uBolt = makeMesh(`mount_ubolt_${idx}`, uBoltGeo, matPost);
    uBolt.position.set(0, by, 0);
    animGroup.add(uBolt);

    for (const [ni, nx] of [[1, -railW * 0.34], [2, railW * 0.34]]) {
      const nut = makeMesh(`mount_rear_nut_${idx}_${ni}`, rearNutGeo, matPost);
      nut.rotation.x = -Math.PI * 0.5;
      nut.position.set(nx, by, L.plateZ - L.plateD * 0.5 - railD * 0.80);
      animGroup.add(nut);
    }
  }
  railGeo.dispose(); uBoltGeo.dispose(); rearNutGeo.dispose();

  // 5. Optional Advisory Sub-Plate ("GIVE WAY / SLOW AHEAD")
  if (hasAdvisoryPlate) {
    const advGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.advisoryW, L.advisoryH, L.plateD * 0.88, 0.014 * S, 2, L.smooth));
    const advPlate = markNamedPart(makeMesh('advisory_plate', advGeo, matPlateFace));
    advPlate.position.set(0, L.advisoryY, L.plateZ);
    animGroup.add(advPlate);
    advGeo.dispose();

    mountSurfaceDecal('advisory_front_decal', advPlate, matAdvisoryDecal, [L.advisoryW * 0.90, L.advisoryH * 0.86], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    const advClampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.042 * S, 0.068 * S, 0.008 * S, 1, 2.8));
    const advClamp = makeMesh('advisory_rear_clamp', advClampGeo, matIron);
    advClamp.position.set(0, L.advisoryY, L.plateZ * 0.52);
    animGroup.add(advClamp);
    advClampGeo.dispose();
  }

  // 6. Optional Top Solar Warning Beacon (Asymmetric Focal Accent + Night Glow)
  if (hasSolarBeacon) {
    const pedGeo = makeLatheProfile([
      [0, 0], [0.064 * S, 0], [0.056 * S, 0.055 * S], [0.068 * S, 0.072 * S], [0, 0.072 * S]
    ], 14);
    const beaconPed = makeMesh('beacon_pedestal', pedGeo, matIron);
    beaconPed.position.set(0, L.beaconBaseY - 0.012 * S, 0);
    animGroup.add(beaconPed);
    pedGeo.dispose();

    const housingY = L.beaconBaseY + 0.095 * S;
    const housingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.072 * S, 0.14 * S, 0.016 * S, 2, L.smooth));
    const beaconHousing = markNamedPart(makeMesh('beacon_housing', housingGeo, matIron));
    beaconHousing.position.set(0, housingY, 0);
    animGroup.add(beaconHousing);
    housingGeo.dispose();

    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 1)));
    const beaconCore = markNamedPart(makeMesh('beacon_core', coreGeo, matBeaconCore, false));
    beaconCore.position.set(0, housingY + 0.072 * S, 0);
    animGroup.add(beaconCore);
    coreGeo.dispose();

    const domeGeo = makeLatheProfile([
      [0, 0], [0.058 * S, 0], [0.060 * S, 0.045 * S],
      [0.052 * S, 0.088 * S], [0.032 * S, 0.112 * S], [0, 0.118 * S]
    ], 16);
    const beaconDome = markNamedPart(makeMesh('beacon_dome', domeGeo, matGlass, false));
    beaconDome.position.set(0, housingY + 0.028 * S, 0);
    animGroup.add(beaconDome);
    domeGeo.dispose();

    // Asymmetric side-mounted tilted solar panel
    const solarPos = [0.155 * S, housingY + 0.048 * S, -0.045 * S];
    makeStrutBetween('solar_support_arm', [0.048 * S, housingY, -0.015 * S], solarPos, 0.012 * S, matPost, {
      embed: 0.015 * S, radialSeg: 8, parent: animGroup
    });

    const solarW = 0.22 * S;
    const solarD = 0.16 * S;
    const solarH = 0.026 * S;
    const solarFrameGeo = makeRecessedPanel(solarW, solarH, solarD, 0.016 * S, 0.010 * S, 0.005 * S, { upAxis: '+y' });
    const solarPanel = markNamedPart(makeMesh('solar_panel_frame', solarFrameGeo, matIron));
    solarPanel.position.set(solarPos[0], solarPos[1], solarPos[2]);
    solarPanel.rotation.set(0.32, 0.18, -0.18);
    animGroup.add(solarPanel);
    solarFrameGeo.dispose();

    mountSurfaceDecal('solar_panel_cells', solarPanel, matSolarCells, [solarW * 0.84, solarD * 0.84], {
      face: '+y',
      surfaceOffset: 0.0045 * S,
      insideRecess: true,
      recessDepth: 0.010 * S,
      parent: animGroup
    });
  }

  // 7. Sockets & Colliders
  addSocket('top_stack', animGroup, [0, hasSolarBeacon ? L.beaconTopY : L.postTopY + 0.030 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('wall_mount', animGroup, [0, L.postH * 0.42 + 0.08 * S, L.rPost + 0.016 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([plinthMesh, mainPost], {
    name: 'col_post_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([signPlate, bumperTrim], {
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
    alignMode: 'bottom-only',
    rigMetrics: {}
  });
}