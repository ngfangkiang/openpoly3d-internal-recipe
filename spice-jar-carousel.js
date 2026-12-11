// Asset: spice_jar_carousel | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Revolving countertop spice jar carousel with glass jars, opaque culinary spices, brass gallery rails, and warm under-rim glow.

export const meta = {
  id: 'spice_jar_carousel',
  name: 'Spice Jar Carousel',
  pack: 'food_pack',
  archetype: 'loot_pickup',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.22,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['collectible_pickup', 'interactive_carousel', 'kitchen_prop', 'customizable_colorway'],
  sceneTags: ['kitchen', 'spice', 'jar', 'carousel', 'culinary', 'food', 'prop', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center pickup grip for carrying or placing the spice jar carousel',
    top_handle: 'Top finial anchor for hanging kitchen tags or small decorative charms'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'artisan_walnut',
      options: ['artisan_walnut', 'brushed_steel', 'pastel_ceramic']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    tierCount: {
      type: 'number',
      group: 'structure',
      default: 2,
      min: 1,
      max: 2,
      step: 1
    },
    jarFillRatio: {
      type: 'number',
      group: 'proportion',
      default: 0.78,
      min: 0.45,
      max: 0.92,
      step: 0.05
    },
    hasTopHandle: {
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
      min: 0.8,
      max: 1.3,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Artisan Walnut 2-Tier',
      values: { colorway: 'artisan_walnut', accentColor: '', tierCount: 2, jarFillRatio: 0.78, hasTopHandle: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact 1-Tier Steel',
      values: { colorway: 'brushed_steel', accentColor: '', tierCount: 1, jarFillRatio: 0.50, hasTopHandle: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Chef 2-Tier',
      values: { colorway: 'artisan_walnut', accentColor: '', tierCount: 2, jarFillRatio: 0.90, hasTopHandle: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Warm Kitchen Glow',
      values: { colorway: 'pastel_ceramic', accentColor: '#FF9E2C', tierCount: 2, jarFillRatio: 0.80, hasTopHandle: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Low Open Counter Rack',
      values: { colorway: 'pastel_ceramic', accentColor: '#3B8C5A', tierCount: 1, jarFillRatio: 0.70, hasTopHandle: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'wooden_mortar_pestle',
    'ceramic_olive_oil_cruet',
    'herb_cutting_board',
    'cast_iron_pepper_mill'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, rand,
    inferPropVfxRoleProfile, makeGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeLatheProfile, makeRoundedBox, makeTaperedTube, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['artisan_walnut', 'brushed_steel', 'pastel_ceramic'], 'artisan_walnut');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const tierCount = clampInt(options.tierCount, 1, 2, 2);
  const jarFillRatio = clamp(options.jarFillRatio, 0.45, 0.92, 0.78);
  const hasTopHandle = options.hasTopHandle !== undefined ? Boolean(options.hasTopHandle) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.8, 1.3, 1.0);

  setAppliedOptions({
    colorway, accentColor, tierCount, jarFillRatio, hasTopHandle, nightMode, scale: S
  });

  const roleProfile = inferPropVfxRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags
  });

  const PALETTES = {
    artisan_walnut: { body: '#8B5A32', trim: '#D4A24C', rubber: '#3A3E46', glow: '#FF9E2C', grip: '#6E4726', labelBg: '#FFF6E5' },
    brushed_steel:  { body: '#A8B5C4', trim: '#525964', rubber: '#2E333B', glow: '#00E5FF', grip: '#3A414A', labelBg: '#F4F7FA' },
    pastel_ceramic: { body: '#EAE2D3', trim: '#D4A24C', rubber: '#5B5650', glow: '#FF9E2C', grip: '#C97B63', labelBg: '#FFF8EE' }
  };
  const pal = PALETTES[colorway] || PALETTES.artisan_walnut;
  const glowHex = resolveHex(accentColor, pal.glow);

  const footH = 0.008 * S;
  const baseH = 0.030 * S;
  const bearingH = 0.012 * S;
  const rotorY = footH + baseH + bearingH;
  const trayH = 0.018 * S;
  const jarBodyH = 0.080 * S;
  const jarNeckH = 0.016 * S;
  const jarLidH = 0.022 * S;
  const tierSpacing = 0.152 * S;
  const topTrayLocalY = (tierCount - 1) * tierSpacing;
  const colTopY = topTrayLocalY + trayH + jarBodyH + jarNeckH + jarLidH + 0.026 * S;

  const L = strictLayout({
    S,
    tierCount,
    hasTopHandle,
    footH,
    baseH,
    bearingH,
    rotorY,
    rBase: 0.124 * S,
    rBearing: 0.082 * S,
    rTray: 0.138 * S,
    rCol: 0.024 * S,
    rOrbit: 0.088 * S,
    rJar: 0.027 * S,
    rNeck: 0.017 * S,
    rLid: 0.021 * S,
    trayH,
    jarBodyH,
    jarNeckH,
    jarLidH,
    tierSpacing,
    railOffsetY: 0.028 * S,
    colTopY,
    handleArchH: 0.068 * S,
    handleHalfW: 0.044 * S
  });

  const isMetalBody = colorway === 'brushed_steel';
  const matBody = makeMat('mat_carousel_body', isMetalBody ? 'primary_surface' : 'wood_natural', {
    color: pal.body,
    roughness: isMetalBody ? 0.30 : 0.72,
    metalness: isMetalBody ? 0.54 : 0.02,
    hdrMetalness: isMetalBody ? 0.88 : 0.04
  });
  const matTrim = makeMat('mat_carousel_trim', 'metal_hardware', {
    color: pal.trim,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matGrip = makeMat('mat_carousel_grip', 'wood_natural', {
    color: pal.grip,
    roughness: 0.74,
    metalness: 0.02
  });
  const matRubber = makeMat('mat_carousel_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.88,
    metalness: 0.02,
    microKind: 'rubber'
  });
  const matGlass = makeMat('mat_jar_glass', 'glass_clear', {
    color: '#E6F7FF',
    roughness: 0.08,
    metalness: 0.10,
    transparent: true,
    opacity: 0.36,
    side: THREE.FrontSide,
    depthWrite: false
  });
  const matGlow = makeMat('mat_carousel_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.18,
    metalness: 0.05,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.35 : 0.08,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.08,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  const SPICE_SPECS = [
    { key: 'paprika',  name: 'PAPRIKA',  hex: '#C93B2B' },
    { key: 'turmeric', name: 'TURMERIC', hex: '#E6A822' },
    { key: 'oregano',  name: 'OREGANO',  hex: '#3B7A42' },
    { key: 'cinnamon', name: 'CINNAMON', hex: '#8C4B26' },
    { key: 'mustard',  name: 'MUSTARD',  hex: '#D4B44A' },
    { key: 'sumac',    name: 'SUMAC',    hex: '#8E2942' }
  ];
  const spiceMats = SPICE_SPECS.map((sp) => makeMat(`mat_spice_${sp.key}`, 'organic_skin', {
    color: sp.hex,
    roughness: 0.86,
    metalness: 0.0,
    microKind: 'cork',
    aoMode: 'warm'
  }));

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
    const p = PALETTES[applied.colorway] || PALETTES.artisan_walnut;
    const gHex = rHex(applied.accentColor, p.glow);
    const metalMode = applied.colorway === 'brushed_steel';
    if (matByName.mat_carousel_body) {
      matByName.mat_carousel_body.color.set(p.body);
      setBasePbr(matByName.mat_carousel_body, {
        roughness: metalMode ? 0.30 : 0.72,
        metalness: metalMode ? 0.54 : 0.02,
        hdrMetalness: metalMode ? 0.88 : 0.04
      });
    }
    if (matByName.mat_carousel_trim) matByName.mat_carousel_trim.color.set(p.trim);
    if (matByName.mat_carousel_grip) matByName.mat_carousel_grip.color.set(p.grip);
    if (matByName.mat_carousel_rubber) matByName.mat_carousel_rubber.color.set(p.rubber);
    if (matByName.mat_carousel_glow) {
      matByName.mat_carousel_glow.color.set(gHex);
      setDayEmissive(matByName.mat_carousel_glow, gHex, 0.08);
      setNightEmissive(matByName.mat_carousel_glow, gHex, 1.35);
    }
  });

  // 1. Static Lazy-Susan Plinth & Anti-Slip Feet
  const basePlinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.footH],
    [L.rBase * 0.94, L.footH],
    [L.rBase, L.footH + L.baseH * 0.25],
    [L.rBase * 0.98, L.footH + L.baseH * 0.78],
    [L.rBase * 0.84, L.footH + L.baseH],
    [0, L.footH + L.baseH]
  ], 24));
  const basePlinth = markNamedPart(makeMesh('carousel_base_plinth', basePlinthGeo, matBody));
  animGroup.add(basePlinth);
  basePlinthGeo.dispose();

  const footGeo = makeLatheProfile([
    [0, 0], [0.018 * S, 0], [0.020 * S, L.footH + 0.004 * S], [0, L.footH + 0.004 * S]
  ], 10);
  for (let i = 0; i < 4; i++) {
    const a = (i * 0.5 + 0.25) * Math.PI;
    const foot = makeMesh(`carousel_rubber_foot_${i + 1}`, footGeo, matRubber);
    foot.position.set(Math.cos(a) * L.rBase * 0.72, 0, Math.sin(a) * L.rBase * 0.72);
    animGroup.add(foot);
  }
  footGeo.dispose();

  const bearingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.footH + L.baseH - 0.004 * S],
    [L.rBearing * 1.06, L.footH + L.baseH - 0.004 * S],
    [L.rBearing * 1.08, L.footH + L.baseH + L.bearingH * 0.55],
    [L.rBearing * 0.96, L.rotorY + 0.004 * S],
    [0, L.rotorY + 0.004 * S]
  ], 20));
  animGroup.add(markNamedPart(makeMesh('carousel_bearing_collar', bearingGeo, matTrim)));
  bearingGeo.dispose();

  const glowRingGeo = new THREE.TorusGeometry(L.rBearing * 1.12, 0.004 * S, 8, 28);
  const glowRing = markNamedPart(makeMesh('carousel_led_ring', glowRingGeo, matGlow, false));
  glowRing.rotation.x = Math.PI * 0.5;
  glowRing.position.set(0, L.footH + L.baseH + 0.004 * S, 0);
  animGroup.add(glowRing);
  glowRingGeo.dispose();

  const badgeFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.018 * S, 0.010 * S, 0.003 * S, 1, 2.6));
  const badgeFrame = markNamedPart(makeMesh('carousel_front_badge', badgeFrameGeo, matTrim));
  badgeFrame.position.set(0, L.footH + L.baseH * 0.50, L.rBase * 0.97);
  animGroup.add(badgeFrame);
  badgeFrameGeo.dispose();

  const matBadgeDecal = makeCanvasDecal('mat_carousel_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3E2B14';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(5, 5, w - 10, h - 10);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SPICE RACK', w * 0.5, h * 0.52, w - 24);
  }, { width: 256, height: 64, roughness: 0.34, metalness: 0.25 });
  mountSurfaceDecal('carousel_badge_plate', badgeFrame, matBadgeDecal, [0.058 * S, 0.013 * S], {
    face: '+z',
    surfaceOffset: 0.003 * S,
    parent: animGroup
  });

  // 2. Rotating Carousel Core Pivot (Zeroed Rest Pose + Idle Spin Hint)
  const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.rotorY, 0], {
    role: 'carousel_spin',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: {
      spinRpm: roleProfile.idleMotion ? Math.min(8, Math.max(4, roleProfile.idleMotion.spinRpm || 6)) : 6,
      spinAxis: 'y'
    }
  }));

  const colGeo = makeLatheProfile([
    [0, -0.008 * S],
    [L.rCol * 1.45, -0.008 * S],
    [L.rCol * 1.25, 0.018 * S],
    [L.rCol * 0.95, L.colTopY * 0.35],
    [L.rCol * 1.12, L.colTopY * 0.50],
    [L.rCol * 0.90, L.colTopY * 0.78],
    [L.rCol * 1.15, L.colTopY - 0.014 * S],
    [L.rCol * 0.92, L.colTopY],
    [0, L.colTopY]
  ], 18);
  rotorPivot.add(markNamedPart(makeMesh('carousel_center_column', colGeo, matBody)));
  colGeo.dispose();

  // Shared Jar & Tray Geometries
  const trayGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rTray * 0.94, 0],
    [L.rTray, L.trayH * 0.35],
    [L.rTray, L.trayH],
    [L.rTray * 0.94, L.trayH],
    [L.rTray * 0.90, L.trayH * 0.78],
    [L.rCol * 1.15, L.trayH * 0.78],
    [L.rCol * 1.15, L.trayH],
    [0, L.trayH]
  ], 24));
  const hubCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rCol * 0.90, 0],
    [L.rCol * 1.55, 0],
    [L.rCol * 1.48, 0.014 * S],
    [L.rCol * 0.90, 0.018 * S]
  ], 16));
  const railGeo = new THREE.TorusGeometry(L.rTray - 0.008 * S, 0.0045 * S, 8, 28);

  const jarGlassGeo = makeLatheProfile([
    [0, 0],
    [L.rJar * 0.84, 0],
    [L.rJar, 0.008 * S],
    [L.rJar, L.jarBodyH * 0.78],
    [L.rJar * 0.88, L.jarBodyH * 0.92],
    [L.rNeck, L.jarBodyH],
    [L.rNeck, L.jarBodyH + L.jarNeckH],
    [L.rNeck * 0.78, L.jarBodyH + L.jarNeckH],
    [L.rNeck * 0.78, L.jarBodyH],
    [0, L.jarBodyH]
  ], 14);

  const spiceBotY = 0.012 * S;
  const spiceTopY = spiceBotY + (L.jarBodyH * 0.82 - spiceBotY) * jarFillRatio;
  const jarSpiceGeo = makeLatheProfile([
    [0, spiceBotY],
    [L.rJar * 0.76, spiceBotY],
    [L.rJar * 0.86, spiceBotY + (spiceTopY - spiceBotY) * 0.25],
    [L.rJar * 0.85, spiceTopY],
    [0, spiceTopY + 0.003 * S]
  ], 12);

  const jarLidGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.jarBodyH + 0.004 * S],
    [L.rLid, L.jarBodyH + 0.004 * S],
    [L.rLid * 1.04, L.jarBodyH + 0.008 * S],
    [L.rLid * 1.04, L.jarBodyH + L.jarLidH - 0.003 * S],
    [L.rLid * 0.90, L.jarBodyH + L.jarLidH + 0.002 * S],
    [0, L.jarBodyH + L.jarLidH + 0.003 * S]
  ], 14));

  const matJarLabel = makeCanvasDecal('mat_jar_label_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.labelBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#9C6B3F';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#3E2B14';
    ctx2d.font = 'bold 28px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SPICE', w * 0.5, h * 0.42, w - 30);
    ctx2d.fillStyle = '#C93B2B';
    ctx2d.fillRect(w * 0.24, h * 0.66, w * 0.52, 6);
  }, { width: 128, height: 96, roughness: 0.66, metalness: 0.0 });

  // 3. Build Carousel Tiers & 6 Spice Jars per Tier
  for (let t = 0; t < tierCount; t++) {
    const tierY = t * L.tierSpacing;
    const trayMesh = markNamedPart(makeMesh(`carousel_tray_tier_${t + 1}`, trayGeo, matBody));
    trayMesh.position.set(0, tierY, 0);
    rotorPivot.add(trayMesh);

    const collar = makeMesh(`carousel_hub_collar_${t + 1}`, hubCollarGeo, matTrim);
    collar.position.set(0, tierY + L.trayH - 0.003 * S, 0);
    rotorPivot.add(collar);

    const railY = tierY + L.trayH + L.railOffsetY;
    const railMesh = markNamedPart(makeMesh(`carousel_gallery_rail_${t + 1}`, railGeo, matTrim));
    railMesh.rotation.x = Math.PI * 0.5;
    railMesh.position.set(0, railY, 0);
    rotorPivot.add(railMesh);

    const tierPhase = t * (Math.PI / 6);
    const rPost = L.rTray - 0.008 * S;
    for (let i = 0; i < 6; i++) {
      const postAng = tierPhase + (i + 0.5) * (Math.PI / 3);
      const px = Math.sin(postAng) * rPost;
      const pz = Math.cos(postAng) * rPost;
      const post = makeStrutBetween(
        `carousel_rail_post_${t + 1}_${i + 1}`,
        [px, tierY + L.trayH * 0.65, pz],
        [px, railY, pz],
        0.0038 * S,
        matTrim,
        { embed: 0.003 * S, radialSeg: 6, parent: rotorPivot }
      );
      post.castShadow = true;

      const jarAng = tierPhase + i * (Math.PI / 3);
      const jx = Math.sin(jarAng) * L.rOrbit;
      const jz = Math.cos(jarAng) * L.rOrbit;
      const jarGroup = makeGroup(`spice_jar_t${t + 1}_${i + 1}`);
      jarGroup.position.set(jx, tierY + L.trayH * 0.78, jz);
      jarGroup.rotation.y = jarAng + (rand() - 0.5) * 0.08;
      rotorPivot.add(jarGroup);

      const glassMesh = makeMesh(`jar_glass_t${t + 1}_${i + 1}`, jarGlassGeo, matGlass, false);
      jarGroup.add(glassMesh);

      const spIdx = (i + t * 3) % spiceMats.length;
      const spiceMesh = makeMesh(`jar_spice_t${t + 1}_${i + 1}`, jarSpiceGeo, spiceMats[spIdx], false);
      jarGroup.add(spiceMesh);

      const lidMesh = makeMesh(`jar_lid_t${t + 1}_${i + 1}`, jarLidGeo, matTrim);
      jarGroup.add(lidMesh);

      mountSurfaceDecal(`jar_label_t${t + 1}_${i + 1}`, glassMesh, matJarLabel, [0.026 * S, 0.020 * S], {
        face: '+z',
        offsetUV: [0, -0.006 * S],
        surfaceOffset: 0.0025 * S,
        conformToSurface: 'auto',
        parent: jarGroup
      });
    }
  }
  trayGeo.dispose();
  hubCollarGeo.dispose();
  railGeo.dispose();
  jarGlassGeo.dispose();
  jarSpiceGeo.dispose();
  jarLidGeo.dispose();

  // 4. Top Carrying Handle or Turned Finial Cap
  const topCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.colTopY - 0.008 * S],
    [L.rCol * 1.42, L.colTopY - 0.008 * S],
    [L.rCol * 1.48, L.colTopY + 0.006 * S],
    [L.rCol * 1.15, L.colTopY + 0.016 * S],
    [0, L.colTopY + 0.016 * S]
  ], 18));
  rotorPivot.add(markNamedPart(makeMesh('carousel_top_collar', topCollarGeo, matTrim)));
  topCollarGeo.dispose();

  let topSocketY = L.colTopY + 0.036 * S;
  if (hasTopHandle) {
    const archBaseY = L.colTopY + 0.004 * S;
    const archTopY = archBaseY + L.handleArchH;
    const archPts = [];
    for (let k = 0; k <= 12; k++) {
      const a = Math.PI * (k / 12);
      archPts.push([
        -Math.cos(a) * L.handleHalfW,
        archBaseY + Math.sin(a) * L.handleArchH,
        0
      ]);
    }
    const archGeo = makeTaperedTube(archPts, 0.0055 * S, 16, 8, {
      profile: 'strap',
      widthHint: [0, 0, 1],
      aspect: 1.4
    });
    rotorPivot.add(markNamedPart(makeMesh('carousel_handle_arch', archGeo, matTrim)));
    archGeo.dispose();

    const gripHalfLen = L.handleHalfW * 0.56;
    const gripGeo = makeLatheProfile([
      [0, -gripHalfLen],
      [0.010 * S, -gripHalfLen],
      [0.013 * S, 0],
      [0.010 * S, gripHalfLen],
      [0, gripHalfLen]
    ], 12);
    const gripMesh = markNamedPart(makeMesh('carousel_handle_grip', gripGeo, matGrip));
    gripMesh.rotation.z = Math.PI * 0.5;
    gripMesh.position.set(0, archTopY, 0);
    rotorPivot.add(gripMesh);
    gripGeo.dispose();

    const pinGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);
    for (const sx of [-1, 1]) {
      const pin = makeMesh(`carousel_handle_rivet_${sx > 0 ? 'l' : 'r'}`, pinGeo, matTrim);
      pin.position.set(sx * L.handleHalfW, archBaseY + 0.004 * S, 0);
      rotorPivot.add(pin);
    }
    pinGeo.dispose();
    topSocketY = archTopY + 0.015 * S;
  } else {
    const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, L.colTopY + 0.012 * S],
      [L.rCol * 0.72, L.colTopY + 0.016 * S],
      [L.rCol * 0.92, L.colTopY + 0.032 * S],
      [L.rCol * 0.55, L.colTopY + 0.044 * S],
      [0, L.colTopY + 0.048 * S]
    ], 14));
    rotorPivot.add(markNamedPart(makeMesh('carousel_top_finial', finialGeo, matTrim)));
    finialGeo.dispose();
    topSocketY = L.colTopY + 0.048 * S;
  }

  // 5. Sockets & Analytical Physics Collider
  addSocket('pickup_center', animGroup, [0, L.rotorY + L.colTopY * 0.45, 0], [0, 0, 0], {
    provides: 'pickup'
  });
  addSocket('top_handle', rotorPivot, [0, topSocketY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addAutoCollider(animGroup, {
    name: 'col_carousel_main',
    type: 'capsule',
    axis: 'y',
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