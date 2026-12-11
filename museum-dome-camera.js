// Asset: museum_dome_camera | Pack: museum_gallery | OpenPoly3D V1.0 Recipe
// Architectural gallery dome CCTV camera with zeroed pan/tilt gimbal, smoked polycarbonate dome, and selectable mount rigs.

export const meta = {
  id: 'museum_dome_camera',
  name: 'Museum Dome Camera',
  pack: 'museum_gallery',
  archetype: 'ergonomic_furniture',
  rigClass: 'rotary_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'ceiling',
    clearanceRadius: 0.42,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['ceiling_mounted_fixture', 'rotary_pan_tilt', 'night_vision_ir', 'customizable_colorway'],
  sceneTags: ['museum', 'gallery', 'security', 'camera', 'dome', 'cctv', 'surveillance', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    turret_muzzle: 'Optical lens sightline anchor on the articulated camera barrel for FOV cone or scan VFX',
    port_a: 'Rear conduit gland port for ceiling/wall power and fiber cabling',
    top_stack: 'Upper mounting plate anchor for ceiling soffit or bracket attachment'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'gallery_ivory',
      options: ['gallery_ivory', 'obsidian_stealth', 'gilded_heritage']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    domeDiameter: {
      type: 'number',
      group: 'proportion',
      default: 0.34,
      min: 0.28,
      max: 0.42,
      step: 0.02
    },
    mountStyle: {
      type: 'select',
      group: 'structure',
      default: 'pendant_stem',
      options: ['pendant_stem', 'ceiling_flush', 'wall_arm']
    },
    hasSensorPods: {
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
      label: 'Gallery Ivory Pendant',
      values: { colorway: 'gallery_ivory', accentColor: '', domeDiameter: 0.34, mountStyle: 'pendant_stem', hasSensorPods: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Flush Ceiling Dome',
      values: { colorway: 'obsidian_stealth', accentColor: '', domeDiameter: 0.28, mountStyle: 'ceiling_flush', hasSensorPods: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Gilded Hall Pendant',
      values: { colorway: 'gilded_heritage', accentColor: '', domeDiameter: 0.42, mountStyle: 'pendant_stem', hasSensorPods: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night IR Surveillance',
      values: { colorway: 'obsidian_stealth', accentColor: '#00E5FF', domeDiameter: 0.36, mountStyle: 'pendant_stem', hasSensorPods: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Gallery Wall Gooseneck',
      values: { colorway: 'gilded_heritage', accentColor: '#FF9E2C', domeDiameter: 0.34, mountStyle: 'wall_arm', hasSensorPods: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'museum_vitrine_case',
    'gallery_velvet_stanchion',
    'museum_info_plaque_stand',
    'gallery_track_spotlight'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    makeBeveledExtrude, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['gallery_ivory', 'obsidian_stealth', 'gilded_heritage'], 'gallery_ivory');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const domeDiameter = clamp(options.domeDiameter, 0.28, 0.42, 0.34);
  const mountStyle = pick(options.mountStyle, ['pendant_stem', 'ceiling_flush', 'wall_arm'], 'pendant_stem');
  const hasSensorPods = options.hasSensorPods !== undefined ? Boolean(options.hasSensorPods) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.80, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, domeDiameter, mountStyle, hasSensorPods, nightMode, scale: scaleVal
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
    gallery_ivory: {
      body: '#EAE4D8', trim: '#D4A24C', rubber: '#323740', barrel: '#2B313B',
      glass: '#2A3A4A', lensGlass: '#3B82C4', led: '#2EE59D', ir: '#FF2E4D'
    },
    obsidian_stealth: {
      body: '#343A45', trim: '#B8C4D0', rubber: '#22262E', barrel: '#1D2129',
      glass: '#1F2A36', lensGlass: '#2F6FD6', led: '#00E5FF', ir: '#FF2A44'
    },
    gilded_heritage: {
      body: '#4A3D34', trim: '#E0AF4E', rubber: '#2A2522', barrel: '#282320',
      glass: '#2D343D', lensGlass: '#4A8EC8', led: '#FF9E2C', ir: '#FF3B4E'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.gallery_ivory;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const rDome = (domeDiameter * 0.5) * S;
  const domeH = rDome * 0.84;
  const bezelH = rDome * 0.16;
  const housingH = rDome * 0.56;
  const rHousing = rDome * 1.12;
  const rBezel = rDome * 1.16;
  const yEquator = domeH;
  const yHousingBot = yEquator + bezelH * 0.45;
  const yHousingTop = yHousingBot + housingH;
  const canopyH = 0.056 * S;
  const stemLen = 0.27 * S;
  const rStem = 0.026 * S;
  const armDropH = 0.145 * S;
  const armReachZ = rHousing * 1.58;
  const gimbalY = yEquator + 0.016 * S;
  const yokeDrop = domeH * 0.34;
  const rLens = rDome * 0.24;
  const lensFrontZ = rDome * 0.56;

  const topMountY = mountStyle === 'pendant_stem'
    ? yHousingTop + stemLen + canopyH - 0.016 * S
    : mountStyle === 'wall_arm'
      ? yHousingTop + armDropH
      : yHousingTop + canopyH - 0.014 * S;
  const topMountZ = mountStyle === 'wall_arm' ? -(armReachZ + 0.036 * S) : 0;

  const L = strictLayout({
    S, rDome, domeH, bezelH, housingH, rHousing, rBezel,
    yEquator, yHousingBot, yHousingTop, canopyH, stemLen, rStem,
    armDropH, armReachZ, gimbalY, yokeDrop, rLens, lensFrontZ,
    topMountY, topMountZ
  });

  const matBody = makeMat('mat_cam_body', 'primary_surface', {
    color: pal.body,
    roughness: 0.44,
    metalness: 0.08,
    microKind: 'panel_lines',
    weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_cam_trim', 'metal_hardware', {
    color: pal.trim,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_cam_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.84,
    metalness: 0.02,
    microKind: 'rubber'
  });
  const matBarrel = makeMat('mat_cam_barrel', 'metal_hardware', {
    color: pal.barrel,
    roughness: 0.32,
    metalness: 0.50,
    hdrMetalness: 0.84
  });
  const matDomeGlass = makeMat('mat_cam_dome_glass', 'glass_clear', {
    color: pal.glass,
    roughness: 0.09,
    metalness: 0.14,
    transparent: true,
    opacity: 0.34,
    side: THREE.FrontSide,
    depthWrite: false,
    transparentLayer: 'outer',
    renderOrder: 6
  });
  const matLensGlass = makeMat('mat_cam_lens_glass', 'glass_clear', {
    color: pal.lensGlass,
    roughness: 0.08,
    metalness: 0.36,
    clearcoat: 1.0,
    clearcoatRoughness: 0.08
  });
  const matLed = makeMat('mat_cam_led', 'emissive_core', {
    color: ledHex,
    roughness: 0.14,
    metalness: 0.08,
    emissive: ledHex,
    emissiveIntensity: nightMode ? 1.65 : 0.32,
    dayEmissive: ledHex,
    dayEmissiveIntensity: 0.32,
    nightEmissive: ledHex,
    nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });
  const matIr = makeMat('mat_cam_ir', 'emissive_core', {
    color: pal.ir,
    roughness: 0.16,
    metalness: 0.10,
    emissive: pal.ir,
    emissiveIntensity: nightMode ? 1.45 : 0.08,
    dayEmissive: pal.ir,
    dayEmissiveIntensity: 0.08,
    nightEmissive: pal.ir,
    nightEmissiveIntensity: 1.45
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.gallery_ivory;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_cam_body) matByName.mat_cam_body.color.set(p.body);
    if (matByName.mat_cam_trim) matByName.mat_cam_trim.color.set(p.trim);
    if (matByName.mat_cam_rubber) matByName.mat_cam_rubber.color.set(p.rubber);
    if (matByName.mat_cam_barrel) matByName.mat_cam_barrel.color.set(p.barrel);
    if (matByName.mat_cam_dome_glass) matByName.mat_cam_dome_glass.color.set(p.glass);
    if (matByName.mat_cam_lens_glass) matByName.mat_cam_lens_glass.color.set(p.lensGlass);
    if (matByName.mat_cam_led) {
      matByName.mat_cam_led.color.set(lHex);
      setDayEmissive(matByName.mat_cam_led, lHex, 0.32);
      setNightEmissive(matByName.mat_cam_led, lHex, 1.65);
    }
    if (matByName.mat_cam_ir) {
      matByName.mat_cam_ir.color.set(p.ir);
      setDayEmissive(matByName.mat_cam_ir, p.ir, 0.08);
      setNightEmissive(matByName.mat_cam_ir, p.ir, 1.45);
    }
  });

  const segLathe = lodSeg(24, 16);

  // 1. Primary Upper Housing Shell & Bezel Collar
  const housingGeo = makeLatheProfile([
    [0, 0],
    [L.rHousing * 0.96, 0],
    [L.rHousing, L.housingH * 0.14],
    [L.rHousing * 0.99, L.housingH * 0.58],
    [L.rHousing * 0.90, L.housingH * 0.86],
    [L.rHousing * 0.78, L.housingH],
    [0, L.housingH]
  ], segLathe, null, 38);
  const housingMesh = markNamedPart(makeMesh('cam_housing_shell', housingGeo, matBody));
  housingMesh.position.set(0, L.yHousingBot, 0);
  animGroup.add(housingMesh);
  housingGeo.dispose();

  const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rDome * 0.96, 0],
    [L.rBezel * 0.96, L.bezelH * 0.16],
    [L.rBezel, L.bezelH * 0.50],
    [L.rBezel * 0.97, L.bezelH * 0.88],
    [L.rHousing * 0.95, L.bezelH],
    [0, L.bezelH]
  ], segLathe, null, 34));
  const bezelMesh = markNamedPart(makeMesh('cam_bezel_collar', bezelGeo, matTrim));
  bezelMesh.position.set(0, L.yEquator - L.bezelH * 0.35, 0);
  animGroup.add(bezelMesh);
  bezelGeo.dispose();

  const gasketGeo = makeLatheProfile([
    [0, 0],
    [L.rHousing * 1.018, 0],
    [L.rHousing * 1.018, 0.012 * S],
    [0, 0.012 * S]
  ], segLathe);
  const gasketMesh = makeMesh('cam_bezel_gasket', gasketGeo, matRubber);
  gasketMesh.position.set(0, L.yHousingBot + 0.004 * S, 0);
  animGroup.add(gasketMesh);
  gasketGeo.dispose();

  // Side recessed acoustic/cooling louvers (Left & Right)
  const louverGeo = makeRecessedPanel(0.022 * S, L.housingH * 0.44, L.rHousing * 0.44, 0.008 * S, 0.011 * S, 0.004 * S, { upAxis: '+x' });
  const louverL = markNamedPart(makeMesh('cam_vent_louver_l', louverGeo, matRubber));
  louverL.position.set(L.rHousing - 0.006 * S, L.yHousingBot + L.housingH * 0.48, 0);
  animGroup.add(louverL);
  louverGeo.dispose();

  const louverGeoR = makeRecessedPanel(0.022 * S, L.housingH * 0.44, L.rHousing * 0.44, 0.008 * S, 0.011 * S, 0.004 * S, { upAxis: '-x' });
  const louverR = markNamedPart(makeMesh('cam_vent_louver_r', louverGeoR, matRubber));
  louverR.position.set(-(L.rHousing - 0.006 * S), L.yHousingBot + L.housingH * 0.48, 0);
  animGroup.add(louverR);
  louverGeoR.dispose();

  // Rear (-Z) junction box & brass cable gland (Back 3/4 polish)
  const conduitBoxGeo = makeRecessedPanel(0.068 * S, L.housingH * 0.54, 0.026 * S, 0.010 * S, 0.012 * S, 0.005 * S, { upAxis: '-z' });
  const conduitBox = markNamedPart(makeMesh('cam_conduit_box', conduitBoxGeo, matRubber));
  conduitBox.position.set(0, L.yHousingBot + L.housingH * 0.50, -(L.rHousing - 0.004 * S));
  animGroup.add(conduitBox);
  conduitBoxGeo.dispose();

  const glandGeo = makeLatheProfile([
    [0, 0],
    [0.015 * S, 0],
    [0.015 * S, 0.014 * S],
    [0.011 * S, 0.020 * S],
    [0.011 * S, 0.032 * S],
    [0, 0.032 * S]
  ], 10);
  const glandMesh = markNamedPart(makeMesh('cam_conduit_gland', glandGeo, matTrim));
  glandMesh.rotation.x = -Math.PI * 0.5;
  glandMesh.position.set(0, L.yHousingBot + L.housingH * 0.50, -(L.rHousing + 0.008 * S));
  animGroup.add(glandMesh);
  glandGeo.dispose();

  // Front (+Z) status indicator LED + brass collar
  const statusBezelGeo = makeLatheProfile([
    [0, 0], [0.013 * S, 0], [0.013 * S, 0.010 * S], [0.009 * S, 0.013 * S], [0, 0.013 * S]
  ], 10);
  const statusBezel = makeMesh('cam_status_bezel', statusBezelGeo, matTrim);
  statusBezel.rotation.x = Math.PI * 0.5;
  statusBezel.position.set(L.rHousing * 0.34, L.yHousingBot + L.housingH * 0.34, L.rHousing * 0.91);
  statusBezel.rotation.z = -0.35;
  animGroup.add(statusBezel);
  statusBezelGeo.dispose();

  const statusLed = markNamedPart(makeMesh('cam_status_led', new THREE.SphereGeometry(0.0075 * S, 8, 6), matLed, false));
  statusLed.position.set(L.rHousing * 0.355, L.yHousingBot + L.housingH * 0.34, L.rHousing * 0.955);
  animGroup.add(statusLed);

  // Front Museum Security Badge & Rear Serial Decal via mountSurfaceDecal
  const matFrontBadge = makeCanvasDecal('mat_cam_front_badge', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#222831';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#F5EFE2';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('GALLERY SEC-04', w * 0.5, h * 0.42, w - 32);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('OPTICAL DOME · 4K', w * 0.5, h * 0.72, w - 36);
  }, { width: 256, height: 112, roughness: 0.32, metalness: 0.24 });

  mountSurfaceDecal('cam_front_badge', housingMesh, matFrontBadge, [0.095 * S, 0.042 * S], {
    face: '+z',
    offsetUV: [0, 0.004 * S],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  const matRearSerial = makeCanvasDecal('mat_cam_rear_serial', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#EAE4D8';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#323740';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);
    ctx2d.fillStyle = '#22262E';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('MG-CAM-8842', w * 0.5, h * 0.35, w - 24);
    for (let i = 0; i < 16; i += 1) {
      ctx2d.fillRect(28 + i * 12, h * 0.56, (i % 3 === 0) ? 7 : 4, h * 0.26);
    }
  }, { width: 256, height: 96, roughness: 0.52, metalness: 0.04 });

  mountSurfaceDecal('cam_rear_serial', conduitBox, matRearSerial, [0.042 * S, 0.018 * S], {
    face: '-z',
    offsetUV: [0, 0.012 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 2. Mount Structure (pendant_stem | ceiling_flush | wall_arm)
  const boltGeo = new THREE.CylinderGeometry(0.009 * S, 0.009 * S, 0.012 * S, 6);

  if (mountStyle === 'pendant_stem') {
    const lowCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [L.rStem * 2.1, 0], [L.rStem * 2.0, 0.018 * S], [L.rStem * 1.45, 0.036 * S], [0, 0.036 * S]
    ], 14));
    const lowCollar = markNamedPart(makeMesh('cam_stem_collar_low', lowCollarGeo, matTrim));
    lowCollar.position.set(0, L.yHousingTop - 0.012 * S, 0);
    animGroup.add(lowCollar);
    lowCollarGeo.dispose();

    const stemGeo = makeLatheProfile([
      [0, 0],
      [L.rStem, 0],
      [L.rStem, L.stemLen * 0.46],
      [L.rStem * 1.24, L.stemLen * 0.48],
      [L.rStem * 1.24, L.stemLen * 0.54],
      [L.rStem, L.stemLen * 0.56],
      [L.rStem, L.stemLen],
      [0, L.stemLen]
    ], 14);
    const stemMesh = markNamedPart(makeMesh('cam_pendant_stem', stemGeo, matBody));
    stemMesh.position.set(0, L.yHousingTop - 0.010 * S, 0);
    animGroup.add(stemMesh);
    stemGeo.dispose();

    const rCan = L.rHousing * 0.86;
    const canopyGeo = makeLatheProfile([
      [0, 0], [L.rStem * 1.55, 0], [rCan * 0.72, L.canopyH * 0.28], [rCan, L.canopyH * 0.65], [rCan, L.canopyH], [0, L.canopyH]
    ], segLathe, null, 36);
    const canopyMesh = markNamedPart(makeMesh('cam_ceiling_canopy', canopyGeo, matBody));
    canopyMesh.position.set(0, L.yHousingTop + L.stemLen - 0.016 * S, 0);
    animGroup.add(canopyMesh);
    canopyGeo.dispose();

    const topRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [rCan * 1.04, 0], [rCan * 1.04, 0.014 * S], [rCan * 0.96, 0.018 * S], [0, 0.018 * S]
    ], segLathe));
    const topRing = makeMesh('cam_canopy_trim_ring', topRingGeo, matTrim);
    topRing.position.set(0, L.topMountY - 0.018 * S, 0);
    animGroup.add(topRing);
    topRingGeo.dispose();

    for (let i = 0; i < 4; i += 1) {
      const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
      const bolt = makeMesh(`cam_mount_bolt_${i + 1}`, boltGeo, matTrim);
      bolt.position.set(Math.cos(ang) * rCan * 0.76, L.topMountY - L.canopyH * 0.52, Math.sin(ang) * rCan * 0.76);
      animGroup.add(bolt);
    }
  } else if (mountStyle === 'ceiling_flush') {
    const rCan = L.rHousing * 1.06;
    const canopyGeo = makeLatheProfile([
      [0, 0], [L.rHousing * 0.84, 0], [rCan, L.canopyH * 0.35], [rCan, L.canopyH], [0, L.canopyH]
    ], segLathe, null, 36);
    const canopyMesh = markNamedPart(makeMesh('cam_ceiling_canopy', canopyGeo, matBody));
    canopyMesh.position.set(0, L.yHousingTop - 0.014 * S, 0);
    animGroup.add(canopyMesh);
    canopyGeo.dispose();

    const topRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [rCan * 1.03, 0], [rCan * 1.03, 0.014 * S], [rCan * 0.96, 0.018 * S], [0, 0.018 * S]
    ], segLathe));
    const topRing = makeMesh('cam_canopy_trim_ring', topRingGeo, matTrim);
    topRing.position.set(0, L.topMountY - 0.018 * S, 0);
    animGroup.add(topRing);
    topRingGeo.dispose();

    for (let i = 0; i < 4; i += 1) {
      const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
      const bolt = makeMesh(`cam_mount_bolt_${i + 1}`, boltGeo, matTrim);
      bolt.position.set(Math.cos(ang) * rCan * 0.84, L.topMountY - L.canopyH * 0.45, Math.sin(ang) * rCan * 0.84);
      animGroup.add(bolt);
    }
  } else {
    const elbowCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [L.rStem * 2.2, 0], [L.rStem * 1.9, 0.022 * S], [L.rStem * 1.5, 0.040 * S], [0, 0.040 * S]
    ], 14));
    const elbowCollar = markNamedPart(makeMesh('cam_arm_collar', elbowCollarGeo, matTrim));
    elbowCollar.position.set(0, L.yHousingTop - 0.012 * S, 0);
    animGroup.add(elbowCollar);
    elbowCollarGeo.dispose();

    const armPts = [
      [0, L.yHousingTop - 0.010 * S, 0],
      [0, L.yHousingTop + L.armDropH * 0.62, -0.01 * S],
      [0, L.yHousingTop + L.armDropH * 0.98, -L.armReachZ * 0.32],
      [0, L.yHousingTop + L.armDropH, -L.armReachZ * 0.72],
      [0, L.yHousingTop + L.armDropH, -(L.armReachZ + 0.008 * S)]
    ];
    const armGeo = makeTaperedTube(armPts, [L.rStem * 1.15, L.rStem * 1.05, L.rStem * 1.05, L.rStem * 1.18, L.rStem * 1.32], 18, 12, {
      capEnds: true, normalHint: [1, 0, 0]
    });
    const armMesh = markNamedPart(makeMesh('cam_wall_gooseneck', armGeo, matBody));
    animGroup.add(armMesh);
    armGeo.dispose();

    const plateW = 0.14 * S;
    const plateH = 0.19 * S;
    const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(plateW, plateH, 0.028 * S, 0.010 * S, 2, 2.4));
    const wallPlate = markNamedPart(makeMesh('cam_wall_backplate', plateGeo, matBody));
    wallPlate.position.set(0, L.yHousingTop + L.armDropH, -(L.armReachZ + 0.016 * S));
    animGroup.add(wallPlate);
    plateGeo.dispose();

    const plateTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(plateW + 0.014 * S, plateH + 0.014 * S, 0.012 * S, 0.006 * S, 1, 2.5));
    const plateTrim = makeMesh('cam_wall_plate_trim', plateTrimGeo, matTrim);
    plateTrim.position.set(0, L.yHousingTop + L.armDropH, -(L.armReachZ + 0.028 * S));
    animGroup.add(plateTrim);
    plateTrimGeo.dispose();

    for (const [bi, bx, by] of [[1, -1, 1], [2, 1, 1], [3, -1, -1], [4, 1, -1]]) {
      const wBolt = makeMesh(`cam_wall_bolt_${bi}`, boltGeo, matTrim);
      wBolt.rotation.x = Math.PI * 0.5;
      wBolt.position.set(bx * (plateW * 0.34), L.yHousingTop + L.armDropH + by * (plateH * 0.36), -(L.armReachZ - 0.002 * S));
      animGroup.add(wBolt);
    }
  }
  boltGeo.dispose();

  // Top architectural cap ring (Top-Down view detail)
  const capRingGeo = makeLatheProfile([
    [0, 0], [L.rHousing * 0.42, 0], [L.rHousing * 0.38, 0.010 * S], [0, 0.010 * S]
  ], 14);
  const capRing = makeMesh('cam_top_cap_detail', capRingGeo, matTrim);
  capRing.position.set(0, mountStyle === 'wall_arm' ? L.yHousingTop - 0.004 * S : L.topMountY - 0.004 * S, 0);
  animGroup.add(capRing);
  capRingGeo.dispose();

  // 3. Optional Gallery Laser / Acoustic Sensor Pods (Structure Knob)
  if (hasSensorPods) {
    const podBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.056 * S, 0.072 * S, 0.012 * S, 2, 2.4));
    const podLensGeo = new THREE.SphereGeometry(0.014 * S, 10, 8);
    const podLedGeo = new THREE.SphereGeometry(0.0055 * S, 8, 6);
    const ribPts = [
      [0, 0], [0.014 * S, 0], [0.014 * S, L.housingH * 0.62], [0.004 * S, L.housingH * 0.78], [0, L.housingH * 0.78]
    ];
    const ribGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(ribPts, 0.014 * S, 0.003 * S, { axis: 'z', bevelSegments: 1 }));

    for (const sgn of [-1, 1]) {
      const tag = sgn > 0 ? 'l' : 'r';
      const podX = sgn * (L.rHousing + 0.014 * S);
      const podY = L.yHousingBot + L.housingH * 0.44;
      const pod = markNamedPart(makeMesh(`cam_sensor_pod_${tag}`, podBodyGeo, matBody));
      pod.position.set(podX, podY, 0.014 * S);
      animGroup.add(pod);

      const podLens = makeMesh(`cam_sensor_lens_${tag}`, podLensGeo, matLensGlass);
      podLens.position.set(podX, podY - 0.004 * S, 0.046 * S);
      animGroup.add(podLens);

      const podLed = makeMesh(`cam_sensor_led_${tag}`, podLedGeo, matLed, false);
      podLed.position.set(podX, podY + 0.016 * S, 0.048 * S);
      animGroup.add(podLed);

      const rib = makeMesh(`cam_trim_rib_${tag}`, ribGeo, matTrim);
      rib.position.set(sgn * (L.rHousing * 0.78), L.yHousingBot + 0.012 * S, L.rHousing * 0.56);
      rib.rotation.y = sgn * 0.62;
      animGroup.add(rib);
    }
    podBodyGeo.dispose();
    podLensGeo.dispose();
    podLedGeo.dispose();
    ribGeo.dispose();
  }

  // 4. Articulated Zeroed Pan/Tilt Optical Gimbal (Inside Smoked Dome)
  const turretYawPivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.gimbalY, 0], {
    role: 'turret_yaw',
    kind: 'rigid_pivot',
    order: 'YXZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] }
  }));
  const panOffset = makeOffsetGroup(turretYawPivot, 'gimbal_pan_offset', { rot: [0, 0.22, 0] });

  const deckGeo = makeLatheProfile([
    [0, 0], [L.rDome * 0.76, 0], [L.rDome * 0.76, 0.018 * S], [0, 0.018 * S]
  ], 16);
  const deckMesh = markNamedPart(makeMesh('cam_gimbal_deck', deckGeo, matRubber));
  deckMesh.position.set(0, -0.012 * S, 0);
  panOffset.add(deckMesh);
  deckGeo.dispose();

  const yokeHalfW = L.rDome * 0.42;
  const yokeArmGeo = makeRoundedBox(0.018 * S, L.yokeDrop + 0.024 * S, 0.036 * S, 0.005 * S, 1, 2.5);
  for (const sgn of [-1, 1]) {
    const arm = makeMesh(`cam_yoke_arm_${sgn > 0 ? 'l' : 'r'}`, yokeArmGeo, matBarrel);
    arm.position.set(sgn * yokeHalfW, -L.yokeDrop * 0.52, 0);
    panOffset.add(arm);
  }
  yokeArmGeo.dispose();

  const barrelPitchPivot = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', panOffset, [0, -L.yokeDrop, 0], {
    role: 'barrel_pitch',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-15, 65] }
  }));
  const tiltOffset = makeOffsetGroup(barrelPitchPivot, 'lens_tilt_offset', { rot: [0.42, 0, 0] });

  const camCoreGeo = makeRoundedBox(yokeHalfW * 1.65, L.rLens * 2.05, L.rDome * 0.56, 0.014 * S, 2, 2.4);
  const camCore = markNamedPart(makeMesh('cam_optical_core', camCoreGeo, matRubber));
  camCore.position.set(0, 0, -0.012 * S);
  tiltOffset.add(camCore);
  camCoreGeo.dispose();

  const barrelLen = L.lensFrontZ - 0.010 * S;
  const barrelGeo = makeLatheProfile([
    [0, 0],
    [L.rLens * 1.15, 0],
    [L.rLens * 1.15, barrelLen * 0.45],
    [L.rLens * 1.02, barrelLen * 0.55],
    [L.rLens * 1.02, barrelLen * 0.92],
    [L.rLens * 0.88, barrelLen],
    [0, barrelLen]
  ], 16, null, 34);
  const barrelMesh = markNamedPart(makeMesh('cam_lens_barrel', barrelGeo, matBarrel));
  barrelMesh.rotation.x = Math.PI * 0.5;
  barrelMesh.position.set(0, 0, 0.006 * S);
  tiltOffset.add(barrelMesh);
  barrelGeo.dispose();

  const lensRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [L.rLens * 1.08, 0], [L.rLens * 1.08, 0.010 * S], [L.rLens * 0.94, 0.012 * S], [0, 0.012 * S]
  ], 16));
  const lensRing = makeMesh('cam_lens_hood_ring', lensRingGeo, matTrim);
  lensRing.rotation.x = Math.PI * 0.5;
  lensRing.position.set(0, 0, L.lensFrontZ - 0.010 * S);
  tiltOffset.add(lensRing);
  lensRingGeo.dispose();

  const lensGlassGeo = new THREE.SphereGeometry(L.rLens * 0.78, 14, 10);
  lensGlassGeo.scale(1, 1, 0.36);
  const lensGlass = markNamedPart(makeMesh('cam_lens_glass', lensGlassGeo, matLensGlass, false));
  lensGlass.position.set(0, 0, L.lensFrontZ - 0.002 * S);
  tiltOffset.add(lensGlass);
  lensGlassGeo.dispose();

  // 8-Diode Night-Vision IR Ring around Optical Lens
  const irGeo = new THREE.SphereGeometry(0.0052 * S, 6, 6);
  const rIrRing = L.rLens * 0.96;
  for (let i = 0; i < 8; i += 1) {
    const a = (i / 8) * Math.PI * 2;
    const irLed = makeMesh(`cam_ir_led_${i + 1}`, irGeo, matIr, false);
    irLed.position.set(Math.cos(a) * rIrRing, Math.sin(a) * rIrRing, L.lensFrontZ - 0.006 * S);
    tiltOffset.add(irLed);
  }
  irGeo.dispose();

  // 5. Smoked Polycarbonate Hemispherical Dome (Outer Transparent Shell)
  const domePts = [];
  const domeSteps = 14;
  for (let i = 0; i <= domeSteps; i += 1) {
    const t = i / domeSteps;
    const phi = t * Math.PI * 0.5;
    const r = Math.sin(phi) * L.rDome;
    const y = (1 - Math.cos(phi)) * L.domeH;
    domePts.push([r, y]);
  }
  domePts.push([L.rDome, L.domeH + 0.015 * S]);
  const domeGeo = makeLatheProfile(domePts, segLathe);
  const domeMesh = markNamedPart(makeMesh('cam_dome_glass', domeGeo, matDomeGlass, false));
  domeMesh.position.set(0, 0, 0);
  animGroup.add(domeMesh);
  domeGeo.dispose();

  // 6. Standard Sockets & Analytical Colliders
  addSocket('turret_muzzle', tiltOffset, [0, 0, L.lensFrontZ + 0.012 * S], [0, 0, 0], {
    accepts: ['vfx_muzzle', 'vfx_status']
  });
  addSocket('port_a', animGroup, [0, L.yHousingBot + L.housingH * 0.50, -(L.rHousing + 0.040 * S)], [0, Math.PI, 0], {
    accepts: ['pipe_port']
  });
  addSocket('top_stack', animGroup, [0, L.topMountY, L.topMountZ], [0, 0, 0], {
    accepts: ['prop_small', 'pipe_port']
  });

  addAutoCollider(animGroup, {
    name: 'col_dome_camera_main',
    type: 'box',
    parentNode: animGroup,
    layer: 'mechanism'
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