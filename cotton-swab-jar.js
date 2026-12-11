// Asset: cotton_swab_jar | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Apothecary glass cotton swab canister with packed double-ended swabs, articulated lift-off lid & vanity tray

export const meta = {
  id: 'cotton_swab_jar',
  name: 'Apothecary Cotton Swab Jar',
  pack: 'ecommerce_product',
  archetype: 'web3d_showcase',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.52,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['web3d_showcase', 'openable_container', 'customizable_colorway'],
  sceneTags: ['ecommerce', 'product', 'bathroom', 'vanity', 'apothecary', 'jar', 'cotton_swab', 'showcase'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    label_anchor: 'Floating UI callout anchor above the apothecary jar finial',
    top_stack: 'Top crown of the removable lid finial for small vanity accents'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'bamboo_spa',
      options: ['bamboo_spa', 'rose_gold_luxe', 'matte_obsidian']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    jarHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.86,
      min: 0.74,
      max: 1.04,
      step: 0.05
    },
    hasVanityTray: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    lidLift: {
      type: 'number',
      group: 'state',
      default: 0.0,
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
      min: 0.85,
      max: 1.2,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Bamboo Spa Jar',
      values: { colorway: 'bamboo_spa', accentColor: '', jarHeight: 0.86, hasVanityTray: true, lidLift: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Standalone Jar',
      values: { colorway: 'matte_obsidian', accentColor: '', jarHeight: 0.74, hasVanityTray: false, lidLift: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Tall Luxe Apothecary',
      values: { colorway: 'rose_gold_luxe', accentColor: '', jarHeight: 1.04, hasVanityTray: true, lidLift: 0.5, nightMode: false, scale: 1.18 }
    },
    night_or_state: {
      label: 'Night Vanity Glow',
      values: { colorway: 'matte_obsidian', accentColor: '#00E5FF', jarHeight: 0.90, hasVanityTray: true, lidLift: 0.3, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Refill Canister',
      values: { colorway: 'rose_gold_luxe', accentColor: '#FF9E2C', jarHeight: 0.86, hasVanityTray: false, lidLift: 0.8, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'bamboo_soap_dispenser',
    'vanity_makeup_mirror',
    'ceramic_toothbrush_holder',
    'cotton_pad_canister'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal, mountOnBounds,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['bamboo_spa', 'rose_gold_luxe', 'matte_obsidian'], 'bamboo_spa');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const jarHeight = clamp(options.jarHeight, 0.74, 1.04, 0.86);
  const hasVanityTray = options.hasVanityTray !== undefined ? Boolean(options.hasVanityTray) : true;
  const lidLift = clamp(options.lidLift, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.2, 1.0);

  setAppliedOptions({
    colorway, accentColor, jarHeight, hasVanityTray, lidLift, nightMode, scale: S
  });

  const PALETTES = {
    bamboo_spa: {
      lid: '#C99B63',
      metal: '#D4A24C',
      tray: '#EDE7DC',
      silicone: '#4A4E54',
      cotton: '#FFFDF7',
      stick: '#D8BC92',
      glass: '#DDF2FA',
      glow: '#FF9E2C',
      labelBg: '#FFF9EE',
      labelInk: '#3A2A1C'
    },
    rose_gold_luxe: {
      lid: '#F3E8E4',
      metal: '#D99B8A',
      tray: '#3B3236',
      silicone: '#52464B',
      cotton: '#FFF9FA',
      stick: '#E8DCD6',
      glass: '#E8F4FA',
      glow: '#FF6B9D',
      labelBg: '#FFF7F5',
      labelInk: '#4A2B2E'
    },
    matte_obsidian: {
      lid: '#343A44',
      metal: '#B8C4D0',
      tray: '#252A32',
      silicone: '#1E2229',
      cotton: '#F8FBFF',
      stick: '#C6B79E',
      glass: '#CBE6F5',
      glow: '#00E5FF',
      labelBg: '#1D232C',
      labelInk: '#EEF4FA'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.bamboo_spa;
  const glowHex = resolveHex(accentColor, pal.glow);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const trayFootH = hasVanityTray ? 0.022 * S : 0;
  const trayBodyH = hasVanityTray ? 0.068 * S : 0;
  const trayW = 0.84 * S;
  const trayD = 0.64 * S;
  const jarY0 = hasVanityTray ? (trayFootH + trayBodyH - 0.008 * S) : 0;
  const basePadH = 0.024 * S;
  const rJar = 0.248 * S;
  const rJarInner = 0.218 * S;
  const jarH = jarHeight * S;
  const glassFloorH = 0.042 * S;
  const jarTopY = jarY0 + basePadH + jarH;
  const lidH = 0.094 * S;
  const lidMaxLift = 0.26 * S;
  const rKnob = 0.056 * S;

  const L = strictLayout({
    S,
    trayFootH,
    trayBodyH,
    trayW,
    trayD,
    jarY0,
    basePadH,
    rJar,
    rJarInner,
    jarH,
    glassFloorH,
    jarTopY,
    lidH,
    lidMaxLift,
    rKnob
  });

  const matLid = makeMat('mat_jar_lid', 'wood_natural', {
    color: pal.lid,
    roughness: 0.68,
    metalness: 0.04,
    microKind: 'wood'
  });
  const matMetal = makeMat('mat_jar_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.92
  });
  const matTray = makeMat('mat_jar_tray', 'secondary_trim', {
    color: pal.tray,
    roughness: 0.80,
    metalness: 0.04,
    microKind: 'stone'
  });
  const matSilicone = makeMat('mat_jar_silicone', 'secondary_trim', {
    color: pal.silicone,
    roughness: 0.86,
    metalness: 0.02,
    microKind: 'rubber'
  });
  const matCotton = makeMat('mat_swab_cotton', 'cloth_accent', {
    color: pal.cotton,
    roughness: 0.88,
    metalness: 0.0,
    microKind: 'cloth_fold'
  });
  const matStick = makeMat('mat_swab_stick', 'wood_natural', {
    color: pal.stick,
    roughness: 0.76,
    metalness: 0.02
  });
  const matGlass = makeMat('mat_jar_glass', 'glass_clear', {
    color: pal.glass,
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.30,
    side: THREE.FrontSide,
    depthWrite: false,
    transparentLayer: 'outer',
    renderOrder: 6
  });
  const matGlassBase = makeMat('mat_jar_glass_base', 'glass_clear', {
    color: pal.glass,
    roughness: 0.14,
    metalness: 0.14,
    transparent: true,
    opacity: 0.56,
    side: THREE.FrontSide,
    depthWrite: false,
    transparentLayer: 'inner',
    renderOrder: 4
  });
  const matGlow = makeMat('mat_jar_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.08,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.35 : 0.12,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.12,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.bamboo_spa;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_jar_lid) matByName.mat_jar_lid.color.set(p.lid);
    if (matByName.mat_jar_metal) matByName.mat_jar_metal.color.set(p.metal);
    if (matByName.mat_jar_tray) matByName.mat_jar_tray.color.set(p.tray);
    if (matByName.mat_jar_silicone) matByName.mat_jar_silicone.color.set(p.silicone);
    if (matByName.mat_swab_cotton) matByName.mat_swab_cotton.color.set(p.cotton);
    if (matByName.mat_swab_stick) matByName.mat_swab_stick.color.set(p.stick);
    if (matByName.mat_jar_glass) matByName.mat_jar_glass.color.set(p.glass);
    if (matByName.mat_jar_glass_base) matByName.mat_jar_glass_base.color.set(p.glass);
    if (matByName.mat_jar_glow) {
      matByName.mat_jar_glow.color.set(g);
      setDayEmissive(matByName.mat_jar_glow, g, 0.12);
      setNightEmissive(matByName.mat_jar_glow, g, 1.35);
    }
  });

  if (hasVanityTray) {
    const trayBaseGeo = makeRoundedBox(L.trayW, L.trayBodyH, L.trayD, 0.028 * S, 3, roleProfile.smoothness);
    const trayBase = markNamedPart(makeMesh('vanity_tray_base', trayBaseGeo, matTray));
    trayBase.position.set(0, L.trayFootH + L.trayBodyH * 0.5, 0);
    animGroup.add(trayBase);
    trayBaseGeo.dispose();

    const trayRimGeo = makeRecessedPanel(
      L.trayW * 0.92,
      0.032 * S,
      L.trayD * 0.90,
      0.044 * S,
      0.022 * S,
      0.008 * S,
      { upAxis: '+y' }
    );
    const trayRim = markNamedPart(makeMesh('vanity_tray_rim', trayRimGeo, matTray));
    trayRim.position.set(0, L.trayFootH + L.trayBodyH + 0.008 * S, 0);
    animGroup.add(trayRim);
    trayRimGeo.dispose();

    const ledStripGeo = makeRoundedBox(L.trayW * 0.88, 0.014 * S, L.trayD * 0.84, 0.006 * S, 2, 2.5);
    const ledStrip = makeMesh('vanity_tray_led_strip', ledStripGeo, matGlow, false);
    ledStrip.position.set(0, L.trayFootH - 0.002 * S, 0);
    animGroup.add(ledStrip);
    ledStripGeo.dispose();

    const footGeo = makeRoundedBox(0.088 * S, L.trayFootH, 0.088 * S, 0.008 * S, 2, 2.4);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const foot = makeMesh(`tray_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matSilicone);
        foot.position.set(sx * (L.trayW * 0.39), L.trayFootH * 0.5, sz * (L.trayD * 0.37));
        animGroup.add(foot);
      }
    }
    footGeo.dispose();

    const plaqueBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.26 * S, 0.050 * S, 0.024 * S, 0.008 * S, 2, 2.55));
    const plaqueBezel = markNamedPart(makeMesh('tray_plaque_bezel', plaqueBezelGeo, matMetal));
    mountOnBounds(plaqueBezel, trayBase, '+z', 0.006 * S, [0, 0, 0], animGroup);
    plaqueBezelGeo.dispose();

    const matPlaque = makeCanvasDecal('mat_tray_plaque_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = pal.labelBg;
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = pal.metal;
      ctx2d.lineWidth = 8;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = pal.labelInk;
      ctx2d.font = 'bold 42px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('APOTHECARY · NO. 04', w * 0.5, h * 0.52, w - 56);
    }, { width: 512, height: 128, roughness: 0.36, metalness: 0.14 });
    mountSurfaceDecal('tray_plaque_face', plaqueBezel, matPlaque, [0.225 * S, 0.036 * S], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    const rearRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.020 * S, 0.024 * S, 0.007 * S, 2, 2.5));
    const rearRail = makeMesh('tray_rear_trim_rail', rearRailGeo, matMetal);
    mountOnBounds(rearRail, trayBase, '-z', 0.006 * S, [0, 0, 0], animGroup);
    rearRailGeo.dispose();

    const studGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
    for (const sx of [-1, 1]) {
      const stud = makeMesh(`tray_rear_stud_${sx > 0 ? 'l' : 'r'}`, studGeo, matMetal);
      stud.position.set(sx * 0.13 * S, L.trayFootH + L.trayBodyH * 0.5, -(L.trayD * 0.5 + 0.010 * S));
      animGroup.add(stud);
    }
    studGeo.dispose();
  }

  const siliconePadGeo = makeLatheProfile([
    [0, 0],
    [L.rJar * 0.92, 0],
    [L.rJar * 0.96, L.basePadH * 0.35],
    [L.rJar * 0.96, L.basePadH],
    [0, L.basePadH]
  ], 24);
  const siliconePad = markNamedPart(makeMesh('jar_silicone_pad', siliconePadGeo, matSilicone));
  siliconePad.position.set(0, L.jarY0, 0);
  animGroup.add(siliconePad);
  siliconePadGeo.dispose();

  const footRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rJar * 1.03, 0],
    [L.rJar * 1.045, 0.018 * S],
    [L.rJar * 1.03, 0.038 * S],
    [L.rJar * 0.96, 0.044 * S],
    [0, 0.044 * S]
  ], 28));
  const footRing = markNamedPart(makeMesh('jar_base_metal_collar', footRingGeo, matMetal));
  footRing.position.set(0, L.jarY0 + L.basePadH * 0.72, 0);
  animGroup.add(footRing);
  footRingGeo.dispose();

  const glassFloorGeo = makeLatheProfile([
    [0, 0],
    [L.rJarInner * 0.99, 0],
    [L.rJarInner * 0.99, L.glassFloorH],
    [0, L.glassFloorH]
  ], 24);
  const glassFloor = makeMesh('jar_glass_thick_floor', glassFloorGeo, matGlassBase, false);
  glassFloor.position.set(0, L.jarY0 + L.basePadH, 0);
  animGroup.add(glassFloor);
  glassFloorGeo.dispose();

  const swabFloorY = L.jarY0 + L.basePadH + L.glassFloorH - 0.004 * S;
  const swabStemLen = L.jarH * 0.66;
  const rStem = 0.0085 * S;
  const rBud = 0.024 * S;
  const budH = 0.068 * S;

  const stemGeo = new THREE.CylinderGeometry(rStem, rStem, swabStemLen, 6);
  const budGeo = makeLatheProfile([
    [0, 0],
    [rBud * 0.58, budH * 0.14],
    [rBud * 0.98, budH * 0.42],
    [rBud * 0.94, budH * 0.72],
    [rBud * 0.52, budH * 0.92],
    [0, budH]
  ], 10);

  const swabSpecs = [
    { r: 0.0, a: 0.0, hOff: 0.020 * S }
  ];
  for (let i = 0; i < 5; i++) {
    swabSpecs.push({
      r: L.rJarInner * 0.36,
      a: (i / 5) * Math.PI * 2 + 0.25,
      hOff: (rand() - 0.5) * 0.030 * S
    });
  }
  for (let i = 0; i < 10; i++) {
    swabSpecs.push({
      r: L.rJarInner * 0.72,
      a: (i / 10) * Math.PI * 2 + 0.10,
      hOff: (rand() - 0.5) * 0.036 * S
    });
  }

  for (const [idx, sp] of swabSpecs.entries()) {
    const sx = Math.cos(sp.a) * sp.r;
    const sz = Math.sin(sp.a) * sp.r;
    const swabGroup = new THREE.Group();
    swabGroup.name = `cotton_swab_${idx + 1}`;
    swabGroup.position.set(sx, swabFloorY + budH * 0.45 + Math.max(0, sp.hOff), sz);
    const tiltMag = sp.r > 0 ? (0.035 + rand() * 0.045) : 0.025;
    swabGroup.rotation.set(Math.sin(sp.a) * tiltMag, rand() * Math.PI * 2, -Math.cos(sp.a) * tiltMag);

    const stemMesh = makeMesh(`swab_stem_${idx + 1}`, stemGeo, matStick);
    stemMesh.position.set(0, swabStemLen * 0.5, 0);
    swabGroup.add(stemMesh);

    const budTop = makeMesh(`swab_bud_top_${idx + 1}`, budGeo, matCotton);
    budTop.position.set(0, swabStemLen - 0.012 * S, 0);
    swabGroup.add(budTop);

    const budBot = makeMesh(`swab_bud_bot_${idx + 1}`, budGeo, matCotton);
    budBot.rotation.x = Math.PI;
    budBot.position.set(0, 0.012 * S, 0);
    swabGroup.add(budBot);

    animGroup.add(swabGroup);
  }
  stemGeo.dispose();
  budGeo.dispose();

  const jarWallGeo = makeLatheProfile([
    [0, 0],
    [L.rJar * 0.94, 0],
    [L.rJar, 0.028 * S],
    [L.rJar * 1.01, L.jarH * 0.25],
    [L.rJar, L.jarH * 0.80],
    [L.rJar * 0.94, L.jarH * 0.90],
    [L.rJar * 0.97, L.jarH * 0.96],
    [L.rJar * 0.94, L.jarH],
    [0, L.jarH]
  ], 32);
  const jarWall = markNamedPart(makeMesh('jar_glass_body', jarWallGeo, matGlass, false));
  jarWall.position.set(0, L.jarY0 + L.basePadH, 0);
  animGroup.add(jarWall);
  jarWallGeo.dispose();

  const neckCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rJar * 0.975, 0],
    [L.rJar * 1.005, 0.012 * S],
    [L.rJar * 1.005, 0.030 * S],
    [L.rJar * 0.96, 0.040 * S],
    [0, 0.040 * S]
  ], 28));
  const neckCollar = markNamedPart(makeMesh('jar_neck_metal_collar', neckCollarGeo, matMetal));
  neckCollar.position.set(0, L.jarTopY - 0.042 * S, 0);
  animGroup.add(neckCollar);
  neckCollarGeo.dispose();

  const badgeFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, 0.145 * S, 0.024 * S, 0.014 * S, 2, 2.55));
  const badgeFrame = markNamedPart(makeMesh('jar_front_label_frame', badgeFrameGeo, matMetal));
  badgeFrame.position.set(0, L.jarY0 + L.basePadH + L.jarH * 0.48, L.rJar - 0.002 * S);
  animGroup.add(badgeFrame);
  badgeFrameGeo.dispose();

  const matJarLabel = makeCanvasDecal('mat_jar_front_label', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.labelBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.metal;
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.fillStyle = pal.metal;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.28, 22, 0, Math.PI * 2);
    ctx2d.arc(w * 0.5 - 24, h * 0.34, 18, 0, Math.PI * 2);
    ctx2d.arc(w * 0.5 + 24, h * 0.34, 18, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = pal.labelInk;
    ctx2d.font = 'bold 46px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('COTTON SWABS', w * 0.5, h * 0.60, w - 64);
    ctx2d.font = '600 28px sans-serif';
    ctx2d.fillText('100% PURE ORGANIC', w * 0.5, h * 0.78, w - 64);
  }, { width: 512, height: 384, roughness: 0.38, metalness: 0.10 });
  mountSurfaceDecal('jar_front_label_face', badgeFrame, matJarLabel, [0.168 * S, 0.118 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const rearSpineGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, L.jarH * 0.56, 0.018 * S, 0.007 * S, 2, 2.5));
  const rearSpine = makeMesh('jar_rear_level_strip', rearSpineGeo, matMetal);
  rearSpine.position.set(0, L.jarY0 + L.basePadH + L.jarH * 0.48, -(L.rJar - 0.002 * S));
  animGroup.add(rearSpine);
  rearSpineGeo.dispose();

  const tickGeo = makeRoundedBox(0.064 * S, 0.012 * S, 0.016 * S, 0.004 * S, 1, 2.6);
  for (const [ti, frac] of [[1, 0.30], [2, 0.48], [3, 0.66]]) {
    const tick = makeMesh(`jar_rear_tick_${ti}`, tickGeo, matMetal);
    tick.position.set(0, L.jarY0 + L.basePadH + L.jarH * frac, -(L.rJar + 0.004 * S));
    animGroup.add(tick);
  }
  tickGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.jarTopY, 0], {
    role: 'lid_lift',
    kind: 'prismatic_slide',
    order: 'XYZ',
    axes: ['y'],
    limitsMeters: { y: [0, L.lidMaxLift] },
    slideAxis: [0, 1, 0],
    defaultOpenRatio: lidLift
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_lift_offset', {
    rot: [0, 0, 0],
    pos: [0, lidLift * L.lidMaxLift, 0]
  });

  const lidPlugGeo = makeLatheProfile([
    [0, -0.036 * S],
    [L.rJarInner * 0.88, -0.036 * S],
    [L.rJarInner * 0.94, -0.022 * S],
    [L.rJarInner * 0.94, 0.006 * S],
    [0, 0.006 * S]
  ], 24);
  const lidPlug = makeMesh('jar_lid_silicone_plug', lidPlugGeo, matSilicone);
  lidOffset.add(lidPlug);
  lidPlugGeo.dispose();

  const lidCapGeo = makeLatheProfile([
    [0, 0],
    [L.rJar * 1.02, 0],
    [L.rJar * 1.045, L.lidH * 0.24],
    [L.rJar * 1.035, L.lidH * 0.66],
    [L.rJar * 0.92, L.lidH * 0.90],
    [L.rJar * 0.60, L.lidH * 0.98],
    [0, L.lidH]
  ], 32);
  const lidCap = markNamedPart(makeMesh('jar_lid_cap', lidCapGeo, matLid));
  lidOffset.add(lidCap);
  lidCapGeo.dispose();

  const lidTrimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.lidH * 0.22],
    [L.rJar * 1.056, L.lidH * 0.22],
    [L.rJar * 1.062, L.lidH * 0.36],
    [L.rJar * 1.052, L.lidH * 0.50],
    [0, L.lidH * 0.50]
  ], 28));
  const lidTrim = makeMesh('jar_lid_metal_band', lidTrimGeo, matMetal);
  lidOffset.add(lidTrim);
  lidTrimGeo.dispose();

  const knobGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rKnob * 1.25, 0],
    [L.rKnob * 1.18, 0.016 * S],
    [L.rKnob * 0.58, 0.024 * S],
    [L.rKnob * 0.54, 0.048 * S],
    [L.rKnob * 0.98, 0.072 * S],
    [L.rKnob * 1.02, 0.098 * S],
    [L.rKnob * 0.78, 0.122 * S],
    [0, 0.132 * S]
  ], 24));
  const knobMesh = markNamedPart(makeMesh('jar_lid_finial_knob', knobGeo, matMetal));
  knobMesh.position.set(0, L.lidH - 0.008 * S, 0);
  lidOffset.add(knobMesh);
  knobGeo.dispose();

  const knobCrownGeo = makeLatheProfile([
    [0, 0],
    [L.rKnob * 0.44, 0],
    [L.rKnob * 0.40, 0.012 * S],
    [0, 0.016 * S]
  ], 18);
  const knobCrown = makeMesh('jar_lid_knob_crown', knobCrownGeo, matGlow, false);
  knobCrown.position.set(0, L.lidH + 0.118 * S, 0);
  lidOffset.add(knobCrown);
  knobCrownGeo.dispose();

  addSocket('label_anchor', animGroup, [0, L.jarTopY + L.lidH + 0.18 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + 0.134 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_cotton_swab_jar',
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