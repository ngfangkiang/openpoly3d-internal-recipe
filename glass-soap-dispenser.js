// Asset: glass_soap_dispenser | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Archetype: web3d_showcase (commercial_product) | Rig: handheld_showcase + prismatic pump plunger
// Spec: Heavy-bottom apothecary glass bottle, opaque inner liquid, articulated pump head, optional recessed vanity tray

export const meta = {
  id: 'glass_soap_dispenser',
  name: 'Glass Soap Dispenser',
  pack: 'ecommerce_product',
  archetype: 'web3d_showcase',
  rigClass: 'handheld_showcase',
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
  affordances: ['web3d_showcase', 'commercial_product', 'pressable_pump', 'customizable_colorway'],
  sceneTags: ['bathroom', 'kitchen', 'soap', 'dispenser', 'glass', 'bottle', 'ecommerce', 'product', 'spa'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    label_anchor: 'Top floating anchor above the dispenser crown for price tags or UI callouts',
    spout_fx: 'Nozzle tip anchor on the pump spout for soap foam or droplet VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'amber_apothecary',
      options: ['amber_apothecary', 'clear_botanical', 'smoked_obsidian']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bottleWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.44,
      min: 0.36,
      max: 0.54,
      step: 0.02
    },
    hasVanityTray: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    pumpPress: {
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
      min: 0.80,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Amber Apothecary Dispenser',
      values: { colorway: 'amber_apothecary', accentColor: '', bottleWidth: 0.44, hasVanityTray: true, pumpPress: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Botanical Bottle',
      values: { colorway: 'clear_botanical', accentColor: '', bottleWidth: 0.36, hasVanityTray: false, pumpPress: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Obsidian Spa Set',
      values: { colorway: 'smoked_obsidian', accentColor: '', bottleWidth: 0.54, hasVanityTray: true, pumpPress: 0.5, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Night Smart-Sensor Glow',
      values: { colorway: 'smoked_obsidian', accentColor: '#00E5FF', bottleWidth: 0.46, hasVanityTray: true, pumpPress: 0.3, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Standalone Dispenser',
      values: { colorway: 'clear_botanical', accentColor: '#FF9E2C', bottleWidth: 0.52, hasVanityTray: false, pumpPress: 0.8, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'ceramic_toothbrush_holder',
    'bamboo_vanity_soap_dish',
    'frosted_glass_diffuser',
    'folded_spa_towel_stack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal, mountOnBounds,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeSmoothBlob,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['amber_apothecary', 'clear_botanical', 'smoked_obsidian'], 'amber_apothecary');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bottleWidth = clamp(options.bottleWidth, 0.36, 0.54, 0.44);
  const hasVanityTray = options.hasVanityTray !== undefined ? Boolean(options.hasVanityTray) : true;
  const pumpPress = clamp(options.pumpPress, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, bottleWidth, hasVanityTray, pumpPress, nightMode, scale: scaleVal
  });

  const PALETTES = {
    amber_apothecary: {
      glass: '#B86A2A',
      liquid: '#D98E38',
      metal: '#D4A24C',
      trim: '#32363E',
      tray: '#8F623B',
      pebble: '#D8D2C8',
      labelBg: '#F6EFE2',
      labelInk: '#2B241E',
      glow: '#FF9E2C',
      brand: 'BOTANICA',
      sub: 'HAND WASH'
    },
    clear_botanical: {
      glass: '#CBEAF4',
      liquid: '#7BC49A',
      metal: '#C4CED8',
      trim: '#3E4752',
      tray: '#C9A97E',
      pebble: '#E6ECE8',
      labelBg: '#FAFBF9',
      labelInk: '#1F3A2E',
      glow: '#3FB950',
      brand: 'VERDANT',
      sub: 'PURE SOAP'
    },
    smoked_obsidian: {
      glass: '#5B6778',
      liquid: '#4B86A8',
      metal: '#9CA6B2',
      trim: '#242830',
      tray: '#464C56',
      pebble: '#6E7580',
      labelBg: '#1D222A',
      labelInk: '#E8EEF5',
      glow: '#00E5FF',
      brand: 'AETHER',
      sub: 'MINERAL'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.amber_apothecary;
  const glowHex = resolveHex(accentColor, pal.glow);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const S = scaleVal;
  const rBottle = bottleWidth * 0.5 * S;
  const rLiquid = rBottle - 0.022 * S;
  const rNeck = Math.min(rBottle * 0.42, 0.095 * S);
  const rCollar = rNeck + 0.022 * S;
  const rStem = rNeck * 0.34;
  const rCrown = rCollar * 0.86;
  const footH = 0.024 * S;
  const trayH = 0.072 * S;
  const trayRecess = 0.026 * S;
  const trayFloorY = hasVanityTray ? (footH + trayH - trayRecess) : 0;
  const padH = 0.018 * S;
  const bottleBaseY = trayFloorY + padH;
  const bottleH = 0.68 * S;
  const shoulderY = bottleBaseY + bottleH * 0.72;
  const neckTopY = bottleBaseY + bottleH;
  const collarH = 0.115 * S;
  const collarTopY = neckTopY + collarH * 0.62;
  const pumpStroke = 0.068 * S;
  const pumpPivotY = collarTopY + 0.105 * S;
  const crownH = 0.078 * S;
  const spoutLen = rBottle * 1.18 + 0.08 * S;
  const bottleX = hasVanityTray ? -0.105 * S : 0;
  const rPebble = 0.095 * S;
  const pebbleX = bottleX + rBottle + rPebble + 0.042 * S;
  const trayW = Math.max(rBottle * 2 + rPebble * 2 + 0.24 * S, 0.94 * S);
  const trayD = Math.max(rBottle * 2 + 0.20 * S, 0.62 * S);

  const L = strictLayout({
    S, rBottle, rLiquid, rNeck, rCollar, rStem, rCrown,
    footH, trayH, trayRecess, trayFloorY, padH,
    bottleBaseY, bottleH, shoulderY, neckTopY, collarH, collarTopY,
    pumpStroke, pumpPivotY, crownH, spoutLen,
    bottleX, rPebble, pebbleX, trayW, trayD
  });

  const matGlass = makeMat('mat_glass_bottle', 'glass_clear', {
    color: pal.glass,
    roughness: 0.09,
    metalness: 0.14,
    transparent: true,
    opacity: 0.44,
    depthWrite: false,
    side: THREE.FrontSide,
    transparentLayer: 'outer',
    hdrClearcoat: 0.92,
    hdrClearcoatRoughness: 0.06
  });
  const matGlassInner = makeMat('mat_glass_inner', 'glass_clear', {
    color: pal.glass,
    roughness: 0.14,
    metalness: 0.08,
    transparent: true,
    opacity: 0.56,
    depthWrite: false,
    side: THREE.FrontSide,
    transparentLayer: 'inner'
  });
  const matLiquid = makeMat('mat_soap_liquid', 'primary_surface', {
    color: pal.liquid,
    roughness: 0.15,
    metalness: 0.04,
    hdrClearcoat: 0.78,
    hdrClearcoatRoughness: 0.10
  });
  const matMetal = makeMat('mat_pump_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matTrim = makeMat('mat_pump_dark', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.44,
    metalness: 0.30,
    hdrMetalness: 0.64
  });
  const matTray = makeMat('mat_tray_wood', 'wood_natural', {
    color: pal.tray,
    roughness: 0.74,
    metalness: 0.02,
    microKind: 'wood'
  });
  const matRubber = makeMat('mat_rubber_foot', 'secondary_trim', {
    color: '#2A2E35',
    roughness: 0.88,
    metalness: 0.02,
    microKind: 'rubber'
  });
  const matPebble = makeMat('mat_spa_pebble', 'stone_mineral', {
    color: pal.pebble,
    roughness: 0.78,
    metalness: 0.02,
    microKind: 'stone'
  });
  const matLed = makeMat('mat_sensor_led', 'emissive_core', {
    color: glowHex,
    roughness: 0.12,
    metalness: 0.10,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.amber_apothecary;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_glass_bottle) matByName.mat_glass_bottle.color.set(p.glass);
    if (matByName.mat_glass_inner) matByName.mat_glass_inner.color.set(p.glass);
    if (matByName.mat_soap_liquid) matByName.mat_soap_liquid.color.set(p.liquid);
    if (matByName.mat_pump_metal) matByName.mat_pump_metal.color.set(p.metal);
    if (matByName.mat_pump_dark) matByName.mat_pump_dark.color.set(p.trim);
    if (matByName.mat_tray_wood) matByName.mat_tray_wood.color.set(p.tray);
    if (matByName.mat_spa_pebble) matByName.mat_spa_pebble.color.set(p.pebble);
    if (matByName.mat_sensor_led) {
      matByName.mat_sensor_led.color.set(gHex);
      setDayEmissive(matByName.mat_sensor_led, gHex, 0.22);
      setNightEmissive(matByName.mat_sensor_led, gHex, 1.45);
    }
  });

  const radialSeg = lodSeg(28, 18);

  if (hasVanityTray) {
    const trayGeo = makeRecessedPanel(L.trayW, L.trayH, L.trayD, 0.048 * S, L.trayRecess, 0.016 * S, { upAxis: '+y' });
    const trayMesh = markNamedPart(makeMesh('vanity_tray_base', trayGeo, matTray));
    trayMesh.position.set(0, L.footH + L.trayH * 0.5, 0);
    animGroup.add(trayMesh);
    trayGeo.dispose();

    const footGeo = makeRoundedBox(0.095 * S, L.footH, 0.095 * S, 0.010 * S, 2, roleProfile.smoothness);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const foot = makeMesh(`tray_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
        foot.position.set(sx * (L.trayW * 0.40), L.footH * 0.5, sz * (L.trayD * 0.38));
        animGroup.add(foot);
      }
      const handlePts = [
        [sx * (L.trayW * 0.5 - 0.012 * S), L.footH + L.trayH * 0.52, -0.11 * S],
        [sx * (L.trayW * 0.5 + 0.036 * S), L.footH + L.trayH * 0.56, -0.065 * S],
        [sx * (L.trayW * 0.5 + 0.036 * S), L.footH + L.trayH * 0.56, 0.065 * S],
        [sx * (L.trayW * 0.5 - 0.012 * S), L.footH + L.trayH * 0.52, 0.11 * S]
      ];
      const handleGeo = makeTaperedTube(handlePts, 0.012 * S, { tubularSeg: lodSeg(16, 10), radialSeg: 8, profile: 'round' });
      const handleMesh = makeMesh(`vanity_tray_handle_${sx > 0 ? 'l' : 'r'}`, handleGeo, matMetal);
      animGroup.add(handleMesh);
      handleGeo.dispose();
    }
    footGeo.dispose();

    const plaqueBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.052 * S, 0.024 * S, 0.008 * S, 2, 2.5));
    const plaqueBezel = markNamedPart(makeMesh('tray_plaque_bezel', plaqueBezelGeo, matMetal));
    mountOnBounds(plaqueBezel, trayMesh, '+z', 0.008 * S, [0, 0, 0], animGroup);
    plaqueBezelGeo.dispose();

    const matPlaqueDecal = makeCanvasDecal('mat_tray_plaque_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#181C22';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = pal.metal;
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(8, 8, w - 16, h - 16);
      ctx2d.fillStyle = '#F5F2EB';
      ctx2d.font = 'bold 44px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText(`${pal.brand} STUDIO`, w * 0.5, h * 0.52, w - 48);
    }, { width: 512, height: 128, roughness: 0.30, metalness: 0.25 });
    mountSurfaceDecal('tray_plaque_face', plaqueBezel, matPlaqueDecal, [0.21 * S, 0.036 * S], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    const pebbleBigGeo = makeSmoothBlob(L.rPebble, { wSeg: 14, hSeg: 10, amp: 0.06, freq: 2.2, scaleX: 1.05, scaleY: 0.44, scaleZ: 0.88, seed: 11 });
    const pebbleBig = markNamedPart(makeMesh('tray_accent_pebble_1', pebbleBigGeo, matPebble));
    pebbleBig.position.set(L.pebbleX, L.trayFloorY + L.rPebble * 0.34, 0.04 * S);
    animGroup.add(pebbleBig);
    pebbleBigGeo.dispose();

    const pebbleSmallGeo = makeSmoothBlob(L.rPebble * 0.68, { wSeg: 12, hSeg: 8, amp: 0.07, freq: 2.4, scaleX: 0.96, scaleY: 0.48, scaleZ: 0.92, seed: 23 });
    const pebbleSmall = makeMesh('tray_accent_pebble_2', pebbleSmallGeo, matPebble);
    pebbleSmall.position.set(L.pebbleX - 0.015 * S, L.trayFloorY + L.rPebble * 0.74, 0.03 * S);
    pebbleSmall.rotation.set(0.08, 0.45, -0.06);
    animGroup.add(pebbleSmall);
    pebbleSmallGeo.dispose();
  }

  const padGeo = makeLatheProfile([
    [0, 0],
    [L.rBottle * 0.90, 0],
    [L.rBottle * 0.95, L.padH * 0.38],
    [L.rBottle * 0.94, L.padH],
    [0, L.padH]
  ], radialSeg);
  const padMesh = markNamedPart(makeMesh('bottle_silicone_pad', padGeo, matRubber));
  padMesh.position.set(L.bottleX, L.trayFloorY, 0);
  animGroup.add(padMesh);
  padGeo.dispose();

  const liquidBotY = L.bottleBaseY + 0.046 * S;
  const liquidTopY = L.bottleBaseY + L.bottleH * 0.64;
  const liquidGeo = makeLatheProfile([
    [0, liquidBotY],
    [L.rLiquid * 0.90, liquidBotY],
    [L.rLiquid, liquidBotY + 0.032 * S],
    [L.rLiquid * 1.01, liquidBotY + (liquidTopY - liquidBotY) * 0.55],
    [L.rLiquid * 0.99, liquidTopY],
    [L.rLiquid * 0.86, liquidTopY - 0.014 * S],
    [0, liquidTopY - 0.018 * S]
  ], radialSeg);
  const liquidMesh = markNamedPart(makeMesh('soap_liquid_body', liquidGeo, matLiquid));
  liquidMesh.position.set(L.bottleX, 0, 0);
  animGroup.add(liquidMesh);
  liquidGeo.dispose();

  const dipPts = [
    [L.bottleX, L.collarTopY - 0.02 * S, 0],
    [L.bottleX, L.shoulderY, 0],
    [L.bottleX + 0.008 * S, L.bottleBaseY + L.bottleH * 0.34, 0.015 * S],
    [L.bottleX + 0.022 * S, liquidBotY + 0.055 * S, 0.048 * S],
    [L.bottleX + 0.036 * S, liquidBotY - 0.006 * S, 0.082 * S]
  ];
  const dipGeo = makeTaperedTube(dipPts, 0.012 * S, { tubularSeg: lodSeg(18, 12), radialSeg: 8, profile: 'round' });
  const dipMesh = markNamedPart(makeMesh('pump_dip_tube', dipGeo, matGlassInner, false));
  animGroup.add(dipMesh);
  dipGeo.dispose();

  const puntGeo = makeLatheProfile([
    [0, L.bottleBaseY + 0.004 * S],
    [L.rBottle * 0.86, L.bottleBaseY + 0.004 * S],
    [L.rBottle * 0.90, L.bottleBaseY + 0.038 * S],
    [L.rBottle * 0.78, L.bottleBaseY + 0.048 * S],
    [0, L.bottleBaseY + 0.042 * S]
  ], radialSeg);
  const puntMesh = makeMesh('bottle_glass_punt', puntGeo, matGlassInner, false);
  puntMesh.position.set(L.bottleX, 0, 0);
  animGroup.add(puntMesh);
  puntGeo.dispose();

  const glassGeo = makeLatheProfile([
    [0, L.bottleBaseY - 0.006 * S],
    [L.rBottle * 0.88, L.bottleBaseY - 0.006 * S],
    [L.rBottle * 0.98, L.bottleBaseY + 0.026 * S],
    [L.rBottle, L.bottleBaseY + 0.075 * S],
    [L.rBottle * 1.01, L.bottleBaseY + L.bottleH * 0.42],
    [L.rBottle * 0.99, L.shoulderY - 0.032 * S],
    [L.rBottle * 0.88, L.shoulderY + 0.036 * S],
    [L.rBottle * 0.62, L.shoulderY + 0.095 * S],
    [L.rNeck * 1.08, L.neckTopY - 0.065 * S],
    [L.rNeck, L.neckTopY - 0.045 * S],
    [L.rNeck, L.neckTopY + 0.012 * S],
    [0, L.neckTopY + 0.012 * S]
  ], radialSeg);
  const glassMesh = markNamedPart(makeMesh('bottle_glass_body', glassGeo, matGlass));
  glassMesh.position.set(L.bottleX, 0, 0);
  animGroup.add(glassMesh);
  glassGeo.dispose();

  const heelRingGeo = new THREE.TorusGeometry(L.rBottle * 0.99, 0.009 * S, 8, radialSeg);
  const heelRing = makeMesh('bottle_heel_ring', heelRingGeo, matGlassInner, false);
  heelRing.rotation.x = Math.PI / 2;
  heelRing.position.set(L.bottleX, L.bottleBaseY + 0.055 * S, 0);
  animGroup.add(heelRing);
  heelRingGeo.dispose();

  const shoulderRingGeo = new THREE.TorusGeometry(L.rBottle * 0.96, 0.008 * S, 8, radialSeg);
  const shoulderRing = makeMesh('bottle_shoulder_ring', shoulderRingGeo, matGlassInner, false);
  shoulderRing.rotation.x = Math.PI / 2;
  shoulderRing.position.set(L.bottleX, L.shoulderY - 0.012 * S, 0);
  animGroup.add(shoulderRing);
  shoulderRingGeo.dispose();

  const fluteHBot = L.bottleBaseY + 0.065 * S;
  const fluteHTop = L.bottleBaseY + L.bottleH * 0.24;
  for (let i = 0; i < 6; i++) {
    const ang = (i / 6) * Math.PI * 2 + Math.PI / 6;
    const fx = L.bottleX + Math.sin(ang) * (L.rBottle - 0.003 * S);
    const fz = Math.cos(ang) * (L.rBottle - 0.003 * S);
    const fluteGeo = makeTaperedTube(
      [[fx, fluteHBot, fz], [fx, (fluteHBot + fluteHTop) * 0.5, fz], [fx, fluteHTop, fz]],
      [0.007 * S, 0.012 * S, 0.006 * S],
      { tubularSeg: 8, radialSeg: 6, profile: 'round' }
    );
    const fluteMesh = makeMesh(`bottle_flute_${i + 1}`, fluteGeo, matGlassInner, false);
    animGroup.add(fluteMesh);
    fluteGeo.dispose();
  }

  const labelW = L.rBottle * 1.24;
  const labelH = L.bottleH * 0.34;
  const matFrontLabel = makeCanvasDecal('mat_bottle_front_label', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.labelBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.metal;
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(18, 18, w - 36, h - 36);
    ctx2d.strokeStyle = pal.labelInk;
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(32, 32, w - 64, h - 64);
    ctx2d.fillStyle = pal.metal;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.24, 24, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = pal.labelInk;
    ctx2d.font = 'bold 54px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText(pal.brand, w * 0.5, h * 0.48, w - 96);
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.fillText(pal.sub, w * 0.5, h * 0.67, w - 110);
    ctx2d.font = '24px sans-serif';
    ctx2d.fillText('500 ML  ·  16.9 FL OZ', w * 0.5, h * 0.82, w - 110);
  }, { width: 512, height: 384, roughness: 0.78, metalness: 0.02 });

  mountSurfaceDecal('bottle_front_label', glassMesh, matFrontLabel, [labelW, labelH], {
    face: '+z',
    offsetUV: [0, 0.025 * S],
    surfaceOffset: 0.005 * S,
    conformToSurface: true,
    parent: animGroup
  });

  const matBackLabel = makeCanvasDecal('mat_bottle_back_label', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.labelBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.metal;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(16, 16, w - 32, h - 32);
    ctx2d.fillStyle = pal.labelInk;
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('APOTHECARY CARE', w * 0.5, h * 0.24, w - 80);
    ctx2d.font = '22px sans-serif';
    ctx2d.fillText('PLANT DERIVED  ·  REFILLABLE', w * 0.5, h * 0.48, w - 80);
    ctx2d.fillText('BATCH NO. 04-2026', w * 0.5, h * 0.72, w - 80);
  }, { width: 384, height: 256, roughness: 0.78, metalness: 0.02 });

  mountSurfaceDecal('bottle_back_label', glassMesh, matBackLabel, [labelW * 0.76, labelH * 0.68], {
    face: '-z',
    offsetUV: [0, 0.020 * S],
    surfaceOffset: 0.005 * S,
    conformToSurface: true,
    parent: animGroup
  });

  const collarBotY = L.neckTopY - L.collarH * 0.38;
  const collarGeo = makeLatheProfile([
    [0, collarBotY],
    [L.rCollar * 0.96, collarBotY],
    [L.rCollar, collarBotY + 0.012 * S],
    [L.rCollar, L.collarTopY - 0.018 * S],
    [L.rCollar * 0.88, L.collarTopY],
    [0, L.collarTopY]
  ], radialSeg);
  const collarMesh = markNamedPart(makeMesh('pump_screw_collar', collarGeo, matMetal));
  collarMesh.position.set(L.bottleX, 0, 0);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const knurlGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, L.collarH * 0.62, 0.014 * S, 0.003 * S, 1, 2.4));
  for (let k = 0; k < 8; k++) {
    const ang = (k / 8) * Math.PI * 2;
    const knurl = makeMesh(`collar_grip_rib_${k + 1}`, knurlGeo, matTrim);
    knurl.position.set(
      L.bottleX + Math.sin(ang) * (L.rCollar + 0.001 * S),
      collarBotY + L.collarH * 0.44,
      Math.cos(ang) * (L.rCollar + 0.001 * S)
    );
    knurl.rotation.y = ang;
    animGroup.add(knurl);
  }
  knurlGeo.dispose();

  const lockRingGeo = makeLatheProfile([
    [0, L.collarTopY - 0.006 * S],
    [L.rCollar * 0.72, L.collarTopY - 0.006 * S],
    [L.rCollar * 0.66, L.collarTopY + 0.028 * S],
    [L.rStem * 1.45, L.collarTopY + 0.036 * S],
    [0, L.collarTopY + 0.036 * S]
  ], radialSeg);
  const lockRingMesh = markNamedPart(makeMesh('collar_lock_ring', lockRingGeo, matTrim));
  lockRingMesh.position.set(L.bottleX, 0, 0);
  animGroup.add(lockRingMesh);
  lockRingGeo.dispose();

  const ledRingGeo = new THREE.TorusGeometry(L.rCollar * 0.88, 0.0085 * S, 8, radialSeg);
  const ledRingMesh = markNamedPart(makeMesh('collar_sensor_led', ledRingGeo, matLed, false));
  ledRingMesh.rotation.x = Math.PI / 2;
  ledRingMesh.position.set(L.bottleX, L.collarTopY + 0.002 * S, 0);
  animGroup.add(ledRingMesh);
  ledRingGeo.dispose();

  const pumpHeadPivot = markNamedPart(mountPivotAtLocal('pump_head_pivot', animGroup, [L.bottleX, L.pumpPivotY, 0], {
    role: 'pump_plunger',
    kind: 'prismatic_slide',
    axes: ['y'],
    limitsMeters: { y: [-L.pumpStroke, 0] },
    defaultOpenRatio: pumpPress
  }));
  const pumpPressOffset = makeOffsetGroup(pumpHeadPivot, 'pump_press_offset', [0, 0, 0], [0, -pumpPress * L.pumpStroke, 0]);

  const stemGeo = makeLatheProfile([
    [0, -0.155 * S],
    [L.rStem, -0.155 * S],
    [L.rStem, 0.025 * S],
    [0, 0.025 * S]
  ], lodSeg(18, 12));
  const stemMesh = markNamedPart(makeMesh('pump_piston_stem', stemGeo, matMetal));
  pumpPressOffset.add(stemMesh);
  stemGeo.dispose();

  const crownGeo = makeLatheProfile([
    [0, 0],
    [L.rCrown * 0.82, 0],
    [L.rCrown, 0.016 * S],
    [L.rCrown, L.crownH - 0.016 * S],
    [L.rCrown * 0.88, L.crownH],
    [L.rCrown * 0.54, L.crownH - 0.008 * S],
    [0, L.crownH - 0.010 * S]
  ], radialSeg);
  const crownMesh = markNamedPart(makeMesh('pump_head_crown', crownGeo, matMetal));
  pumpPressOffset.add(crownMesh);
  crownGeo.dispose();

  const inlayGeo = makeLatheProfile([
    [0, L.crownH - 0.012 * S],
    [L.rCrown * 0.56, L.crownH - 0.012 * S],
    [L.rCrown * 0.56, L.crownH - 0.003 * S],
    [0, L.crownH - 0.005 * S]
  ], lodSeg(20, 14));
  const inlayMesh = makeMesh('pump_crown_inlay', inlayGeo, matTrim);
  pumpPressOffset.add(inlayMesh);
  inlayGeo.dispose();

  const knuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rCrown * 0.72, L.crownH * 0.62, L.rCrown * 0.92, 0.010 * S, 2, 2.5));
  const knuckleMesh = makeMesh('pump_neck_knuckle', knuckleGeo, matMetal);
  knuckleMesh.position.set(0, L.crownH * 0.48, L.rCrown * 0.78);
  pumpPressOffset.add(knuckleMesh);
  knuckleGeo.dispose();

  const spoutPts = [
    [0, L.crownH * 0.50, L.rCrown * 0.62],
    [0, L.crownH * 0.52, L.spoutLen * 0.45],
    [0, L.crownH * 0.44, L.spoutLen * 0.82],
    [0, L.crownH * 0.16, L.spoutLen]
  ];
  const spoutGeo = makeTaperedTube(spoutPts, [0.026 * S, 0.022 * S, 0.019 * S, 0.017 * S], {
    tubularSeg: lodSeg(18, 12),
    radialSeg: lodSeg(14, 10),
    profile: 'round'
  });
  const spoutMesh = markNamedPart(makeMesh('pump_spout_arm', spoutGeo, matMetal));
  pumpPressOffset.add(spoutMesh);
  spoutGeo.dispose();

  const nozzleGeo = makeLatheProfile([
    [0, -0.024 * S],
    [0.015 * S, -0.024 * S],
    [0.020 * S, -0.006 * S],
    [0.019 * S, 0.018 * S],
    [0, 0.018 * S]
  ], lodSeg(16, 10));
  const nozzleMesh = markNamedPart(makeMesh('pump_spout_nozzle', nozzleGeo, matTrim));
  nozzleMesh.position.set(0, L.crownH * 0.12, L.spoutLen);
  nozzleMesh.rotation.x = 0.22;
  pumpPressOffset.add(nozzleMesh);
  nozzleGeo.dispose();

  if (pumpPress > 0.15) {
    const dropGeo = makeLatheProfile([
      [0, -0.042 * S],
      [0.012 * S, -0.036 * S],
      [0.015 * S, -0.024 * S],
      [0.008 * S, -0.008 * S],
      [0, 0.006 * S]
    ], lodSeg(12, 8));
    const dropMesh = makeMesh('pump_soap_drop', dropGeo, matLiquid, false);
    dropMesh.position.set(0, L.crownH * 0.12 - 0.016 * S, L.spoutLen - 0.004 * S);
    pumpPressOffset.add(dropMesh);
    dropGeo.dispose();
  }

  addSocket('label_anchor', animGroup, [L.bottleX, L.pumpPivotY + L.crownH + 0.14 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addSocket('spout_fx', pumpPressOffset, [0, L.crownH * 0.12 - 0.026 * S, L.spoutLen], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addAutoCollider(animGroup, {
    name: 'col_dispenser_main',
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