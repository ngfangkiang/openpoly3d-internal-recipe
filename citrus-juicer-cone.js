// Asset: citrus_juicer_cone | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Commercial countertop citrus juicer cone assembly with rotating ribbed reamer, strainer tray, and optional collector carafe.
// Archetype: web3d_showcase | Rig: handheld_showcase | Pivot: bottom-center

export const meta = {
  id: 'citrus_juicer_cone',
  name: 'Citrus Juicer Cone',
  pack: 'ecommerce_product',
  archetype: 'web3d_showcase',
  rigClass: 'handheld_showcase',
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
  affordances: ['web3d_showcase', 'rotary_reamer', 'commercial_product', 'customizable_colorway'],
  sceneTags: ['kitchen', 'juicer', 'citrus', 'cone', 'appliance', 'product', 'ecommerce'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    label_anchor: 'Top callout anchor above the juicer cone apex for product specs or UI labels'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'citrus_amber',
      options: ['citrus_amber', 'mint_ceramic', 'stainless_pro']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    coneHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.36,
      min: 0.26,
      max: 0.48,
      step: 0.02
    },
    ribCount: {
      type: 'integer',
      group: 'structure',
      default: 8,
      min: 6,
      max: 12,
      step: 2
    },
    hasCollectorBowl: {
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
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Citrus Amber Juicer',
      values: { colorway: 'citrus_amber', accentColor: '', coneHeight: 0.36, ribCount: 8, hasCollectorBowl: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Lime Reamer',
      values: { colorway: 'mint_ceramic', accentColor: '', coneHeight: 0.26, ribCount: 6, hasCollectorBowl: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Pro Barista Juicer',
      values: { colorway: 'stainless_pro', accentColor: '', coneHeight: 0.48, ribCount: 12, hasCollectorBowl: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Night Countertop Glow',
      values: { colorway: 'stainless_pro', accentColor: '#00E5FF', coneHeight: 0.38, ribCount: 10, hasCollectorBowl: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Ceramic Table Reamer',
      values: { colorway: 'mint_ceramic', accentColor: '#FF9E2C', coneHeight: 0.42, ribCount: 8, hasCollectorBowl: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'espresso_portafilter_tamper',
    'glass_citrus_carafe',
    'countertop_blade_blender',
    'ceramic_pour_over_dripper'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeTaperedTube, makeBeveledExtrude, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['citrus_amber', 'mint_ceramic', 'stainless_pro'], 'citrus_amber');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const coneHeight = clamp(options.coneHeight, 0.26, 0.48, 0.36);
  const ribCount = clampInt(options.ribCount, 6, 12, 8);
  const hasCollectorBowl = options.hasCollectorBowl !== undefined ? Boolean(options.hasCollectorBowl) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, coneHeight, ribCount, hasCollectorBowl, nightMode, scale: scaleVal
  });

  const PALETTES = {
    citrus_amber: {
      body: '#FFF3E2',
      cone: '#FF962E',
      metal: '#C2CCD6',
      rubber: '#343A42',
      juice: '#FFA41B',
      glass: '#DDF2FA',
      glow: '#FF9E2C'
    },
    mint_ceramic: {
      body: '#DDF3EA',
      cone: '#56A846',
      metal: '#D4A24C',
      rubber: '#2F3B38',
      juice: '#B8DE4A',
      glass: '#E2F7F0',
      glow: '#3FB950'
    },
    stainless_pro: {
      body: '#2E343E',
      cone: '#DCE4EC',
      metal: '#B8C4D0',
      rubber: '#1E2229',
      juice: '#FF7B29',
      glass: '#CFE8F5',
      glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.citrus_amber;
  const glowHex = resolveHex(accentColor, pal.glow);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const S = scaleVal;
  const footH = 0.032 * S;
  const rBaseBot = 0.34 * S;
  const rBaseTop = 0.305 * S;
  const baseH = 0.24 * S;
  const baseTopY = footH + baseH;
  const bowlH = hasCollectorBowl ? 0.30 * S : 0;
  const bowlBotY = baseTopY - 0.016 * S;
  const bowlTopY = bowlBotY + bowlH;
  const rBowlBot = 0.295 * S;
  const rBowlMid = 0.345 * S;
  const rBowlTop = 0.355 * S;
  const strainerY = hasCollectorBowl ? (bowlTopY - 0.012 * S) : (baseTopY - 0.008 * S);
  const rStrainer = (hasCollectorBowl ? 0.365 : 0.322) * S;
  const coneBaseY = strainerY + 0.016 * S;
  const coneH = coneHeight * S;
  const rConeBase = 0.195 * S;
  const coneTopY = coneBaseY + coneH;

  const L = strictLayout({
    S, footH, rBaseBot, rBaseTop, baseH, baseTopY,
    bowlH, bowlBotY, bowlTopY, rBowlBot, rBowlMid, rBowlTop,
    strainerY, rStrainer, coneBaseY, coneH, rConeBase, coneTopY,
    ribCount, hasCollectorBowl: hasCollectorBowl ? 1 : 0
  });

  const matBody = makeMat('mat_juicer_body', 'primary_surface', {
    color: pal.body, roughness: 0.34, metalness: 0.06, hdrClearcoat: 0.65, hdrClearcoatRoughness: 0.14
  });
  const matCone = makeMat('mat_juicer_cone', 'primary_surface', {
    color: pal.cone, roughness: 0.38, metalness: 0.04, hdrClearcoat: 0.50, hdrClearcoatRoughness: 0.18, aoAxis: 'y'
  });
  const matMetal = makeMat('mat_juicer_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_juicer_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matJuice = makeMat('mat_juicer_juice', 'organic_skin', {
    color: pal.juice, roughness: 0.16, metalness: 0.04, aoMode: 'warm'
  });
  const matGlass = makeMat('mat_juicer_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_juicer_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.24,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.citrus_amber;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_juicer_body) matByName.mat_juicer_body.color.set(p.body);
    if (matByName.mat_juicer_cone) matByName.mat_juicer_cone.color.set(p.cone);
    if (matByName.mat_juicer_metal) matByName.mat_juicer_metal.color.set(p.metal);
    if (matByName.mat_juicer_rubber) matByName.mat_juicer_rubber.color.set(p.rubber);
    if (matByName.mat_juicer_juice) matByName.mat_juicer_juice.color.set(p.juice);
    if (matByName.mat_juicer_glass) matByName.mat_juicer_glass.color.set(p.glass);
    if (matByName.mat_juicer_glow) {
      matByName.mat_juicer_glow.color.set(gHex);
      setDayEmissive(matByName.mat_juicer_glow, gHex, 0.24);
      setNightEmissive(matByName.mat_juicer_glow, gHex, 1.45);
    }
  });

  const radSeg = lodSeg(24, 16);

  // 1. Weighted Base Plinth, Non-Slip Pad & 4 Rubber Feet
  const basePadGeo = makeLatheProfile([
    [0, 0],
    [L.rBaseBot * 0.96, 0],
    [L.rBaseBot * 0.98, 0.014 * S],
    [L.rBaseBot * 0.94, 0.024 * S],
    [0, 0.024 * S]
  ], radSeg);
  const basePad = makeMesh('juicer_base_pad', basePadGeo, matRubber);
  basePad.position.set(0, L.footH * 0.45, 0);
  animGroup.add(basePad);
  basePadGeo.dispose();

  const footGeo = makeRoundedBox(0.088 * S, L.footH, 0.088 * S, 0.016 * S, 2, roleProfile.smoothness);
  for (let i = 0; i < 4; i++) {
    const a = (i * 0.5 + 0.25) * Math.PI;
    const foot = makeMesh(`juicer_foot_${i + 1}`, footGeo, matRubber);
    foot.position.set(Math.cos(a) * L.rBaseBot * 0.72, L.footH * 0.5, Math.sin(a) * L.rBaseBot * 0.72);
    foot.rotation.y = -a;
    animGroup.add(foot);
  }
  footGeo.dispose();

  const baseHousingGeo = makeLatheProfile([
    [0, 0],
    [L.rBaseBot * 0.92, 0],
    [L.rBaseBot, 0.028 * S],
    [L.rBaseBot * 1.01, L.baseH * 0.42],
    [L.rBaseTop * 1.03, L.baseH * 0.84],
    [L.rBaseTop, L.baseH],
    [L.rBaseTop * 0.82, L.baseH],
    [0, L.baseH - 0.010 * S]
  ], radSeg);
  const baseHousing = markNamedPart(makeMesh('juicer_base_housing', baseHousingGeo, matBody));
  baseHousing.position.set(0, L.footH, 0);
  animGroup.add(baseHousing);
  baseHousingGeo.dispose();

  const waistBandGeo = makeLatheProfile([
    [L.rBaseTop * 0.98, -0.014 * S],
    [L.rBaseTop * 1.045, -0.010 * S],
    [L.rBaseTop * 1.055, 0],
    [L.rBaseTop * 1.045, 0.010 * S],
    [L.rBaseTop * 0.98, 0.014 * S]
  ], radSeg);
  const waistBand = makeMesh('juicer_waist_band', waistBandGeo, matMetal);
  waistBand.position.set(0, L.baseTopY - 0.026 * S, 0);
  animGroup.add(waistBand);
  waistBandGeo.dispose();

  // 2. Front Control Bezel, Branding Decal & Localized Power LED
  const bezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.21 * S, 0.105 * S, 0.044 * S, 0.014 * S, 2, roleProfile.smoothness));
  const controlBezel = markNamedPart(makeMesh('juicer_control_bezel', bezelGeo, matMetal));
  controlBezel.position.set(0, L.footH + L.baseH * 0.48, L.rBaseBot - 0.008 * S);
  animGroup.add(controlBezel);
  bezelGeo.dispose();

  const matBrandDecal = makeCanvasDecal('mat_juicer_brand_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#181D26';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 54px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CITRUS PRO', 36, h * 0.42, w - 140);
    ctx2d.fillStyle = glowHex;
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.fillText('PRESS & SPIN', 36, h * 0.74, w - 140);
  }, {
    width: 512, height: 192, roughness: 0.28, metalness: 0.15, transparent: false,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.14,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.75, nightUseAccent: true
  });
  mountSurfaceDecal('juicer_brand_plate', controlBezel, matBrandDecal, [0.168 * S, 0.068 * S], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const ledRingGeo = new THREE.TorusGeometry(0.018 * S, 0.0055 * S, 8, 16);
  const ledRing = makeMesh('juicer_power_led', ledRingGeo, matGlow, false);
  ledRing.position.set(0.068 * S, L.footH + L.baseH * 0.48, L.rBaseBot + 0.016 * S);
  animGroup.add(ledRing);
  ledRingGeo.dispose();

  const powerBtnGeo = new THREE.CylinderGeometry(0.013 * S, 0.014 * S, 0.012 * S, 12);
  const powerBtn = makeMesh('juicer_power_button', powerBtnGeo, matRubber);
  powerBtn.rotation.x = Math.PI * 0.5;
  powerBtn.position.set(0.068 * S, L.footH + L.baseH * 0.48, L.rBaseBot + 0.016 * S);
  animGroup.add(powerBtn);
  powerBtnGeo.dispose();

  // Rear Ventilation Panel & Cord-Wrap Cleat (Back 3/4 Detail)
  const rearVentGeo = makeRecessedPanel(0.18 * S, 0.088 * S, 0.036 * S, 0.018 * S, 0.018 * S, 0.006 * S);
  const rearVent = makeMesh('juicer_rear_vent', rearVentGeo, matRubber);
  rearVent.rotation.y = Math.PI;
  rearVent.position.set(0, L.footH + L.baseH * 0.56, -(L.rBaseBot - 0.010 * S));
  animGroup.add(rearVent);
  rearVentGeo.dispose();

  const cordGrommetGeo = makeRoundedBox(0.068 * S, 0.036 * S, 0.042 * S, 0.010 * S, 2, roleProfile.smoothness);
  const cordGrommet = makeMesh('juicer_cord_cleat', cordGrommetGeo, matMetal);
  cordGrommet.position.set(0, L.footH + 0.044 * S, -(L.rBaseBot - 0.002 * S));
  animGroup.add(cordGrommet);
  cordGrommetGeo.dispose();

  // 3. Optional Translucent Juice Collector Bowl, Inner Juice, Pouring Spout & Rear Handle
  if (hasCollectorBowl) {
    const bowlGeo = makeLatheProfile([
      [0, 0],
      [L.rBowlBot * 0.90, 0],
      [L.rBowlBot, 0.022 * S],
      [L.rBowlMid, L.bowlH * 0.52],
      [L.rBowlTop, L.bowlH * 0.92],
      [L.rBowlTop * 1.03, L.bowlH],
      [L.rBowlTop * 0.95, L.bowlH],
      [L.rBowlMid * 0.92, L.bowlH * 0.50],
      [L.rBowlBot * 0.88, 0.028 * S],
      [0, 0.022 * S]
    ], radSeg);
    const collectorBowl = markNamedPart(makeMesh('juicer_collector_bowl', bowlGeo, matGlass, false));
    collectorBowl.position.set(0, L.bowlBotY, 0);
    animGroup.add(collectorBowl);
    bowlGeo.dispose();

    const juiceH = L.bowlH * 0.62;
    const juiceGeo = makeLatheProfile([
      [0, 0],
      [L.rBowlBot * 0.84, 0],
      [L.rBowlMid * 0.87, juiceH * 0.55],
      [L.rBowlMid * 0.89, juiceH * 0.94],
      [L.rBowlMid * 0.86, juiceH],
      [0, juiceH - 0.008 * S]
    ], radSeg);
    const juicePool = markNamedPart(makeMesh('juicer_juice_pool', juiceGeo, matJuice));
    juicePool.position.set(0, L.bowlBotY + 0.026 * S, 0);
    animGroup.add(juicePool);
    juiceGeo.dispose();

    // Sculpted Front Pouring Spout (+Z)
    const spoutPts = [
      [0, -0.022 * S],
      [0.056 * S, 0.024 * S],
      [0.044 * S, 0.036 * S],
      [0, -0.004 * S],
      [-0.044 * S, 0.036 * S],
      [-0.056 * S, 0.024 * S]
    ];
    const spoutGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(spoutPts, 0.115 * S, 0.008 * S, {
      axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 2
    }));
    const spoutMesh = markNamedPart(makeMesh('juicer_pouring_spout', spoutGeo, matMetal));
    spoutMesh.position.set(0, L.bowlTopY - 0.030 * S, L.rBowlTop + 0.028 * S);
    spoutMesh.rotation.x = 0.20;
    animGroup.add(spoutMesh);
    spoutGeo.dispose();

    // Ergonomic Arched Rear Handle (-Z) with widthHint along X
    const handlePts = [
      [0, L.bowlTopY - 0.038 * S, -(L.rBowlTop - 0.018 * S)],
      [0, L.bowlTopY - 0.034 * S, -(L.rBowlTop + 0.095 * S)],
      [0, L.bowlBotY + L.bowlH * 0.64, -(L.rBowlMid + 0.145 * S)],
      [0, L.bowlBotY + L.bowlH * 0.32, -(L.rBowlMid + 0.135 * S)],
      [0, L.bowlBotY + 0.054 * S, -(L.rBowlBot + 0.078 * S)],
      [0, L.bowlBotY + 0.048 * S, -(L.rBowlBot - 0.018 * S)]
    ];
    const handleGeo = makeTaperedTube(handlePts, [0.022 * S, 0.026 * S, 0.028 * S, 0.028 * S, 0.024 * S, 0.020 * S], 18, 10, {
      profile: 'strap', aspect: 1.55, widthHint: [1, 0, 0], capEnds: true
    });
    const handleMesh = markNamedPart(makeMesh('juicer_rear_handle', handleGeo, matBody));
    animGroup.add(handleMesh);
    handleGeo.dispose();

    const ferruleGeo = makeRoundedBox(0.068 * S, 0.042 * S, 0.042 * S, 0.010 * S, 2, roleProfile.smoothness);
    const ferruleTop = makeMesh('juicer_handle_mount_top', ferruleGeo, matMetal);
    ferruleTop.position.set(0, L.bowlTopY - 0.038 * S, -(L.rBowlTop - 0.002 * S));
    const ferruleBot = makeMesh('juicer_handle_mount_bot', ferruleGeo, matMetal);
    ferruleBot.position.set(0, L.bowlBotY + 0.050 * S, -(L.rBowlBot - 0.002 * S));
    animGroup.add(ferruleTop, ferruleBot);
    ferruleGeo.dispose();
  }

  // 4. Perforated Pulp Strainer Tray & Radial Strainer Ribs
  const strainerGeo = makeLatheProfile([
    [0, -0.018 * S],
    [L.rConeBase * 0.62, -0.018 * S],
    [L.rStrainer * 0.86, -0.004 * S],
    [L.rStrainer * 0.96, 0.022 * S],
    [L.rStrainer * 1.02, 0.026 * S],
    [L.rStrainer * 1.02, 0.008 * S],
    [L.rStrainer * 0.93, -0.014 * S],
    [L.rConeBase * 0.56, -0.028 * S],
    [0, -0.028 * S]
  ], radSeg);
  const strainerTray = markNamedPart(makeMesh('juicer_strainer_tray', strainerGeo, matMetal));
  strainerTray.position.set(0, L.strainerY, 0);
  animGroup.add(strainerTray);
  strainerGeo.dispose();

  const slotRibGeo = makeRoundedBox(0.014 * S, 0.012 * S, (L.rStrainer - L.rConeBase) * 0.84, 0.004 * S, 1, 2.4);
  const slotMidR = (L.rConeBase + L.rStrainer * 0.92) * 0.5;
  for (let i = 0; i < 8; i++) {
    const ang = (i / 8) * Math.PI * 2;
    const slotRib = makeMesh(`juicer_strainer_rib_${i + 1}`, slotRibGeo, matBody);
    slotRib.position.set(Math.sin(ang) * slotMidR, L.strainerY + 0.006 * S, Math.cos(ang) * slotMidR);
    slotRib.rotation.y = ang;
    animGroup.add(slotRib);
  }
  slotRibGeo.dispose();

  // Central Drive Shaft (Bridges Base through Strainer into Cone)
  const shaftH = (L.coneBaseY + 0.04 * S) - (L.baseTopY - 0.04 * S);
  const shaftGeo = new THREE.CylinderGeometry(0.036 * S, 0.042 * S, shaftH, 12);
  const driveShaft = makeMesh('juicer_drive_shaft', shaftGeo, matMetal);
  driveShaft.position.set(0, (L.baseTopY - 0.04 * S) + shaftH * 0.5, 0);
  animGroup.add(driveShaft);
  shaftGeo.dispose();

  // 5. Rotating Ribbed Juicer Cone (Zeroed Rest Pose under cone_pivot)
  const conePivot = markNamedPart(mountPivotAtLocal('cone_pivot', animGroup, [0, L.coneBaseY, 0], {
    role: 'rotor_spin',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
  }));

  const evalConeR = (t) => L.rConeBase * Math.pow(Math.max(0, 1 - t), 0.58);

  const coneProfile = [
    [0, -0.010 * S],
    [L.rConeBase * 1.07, -0.010 * S],
    [L.rConeBase * 1.09, 0.010 * S],
    [L.rConeBase * 1.02, 0.024 * S]
  ];
  for (let s = 1; s <= 10; s++) {
    const t = s / 10;
    const r = s === 10 ? 0 : evalConeR(t);
    coneProfile.push([r, t * L.coneH]);
  }
  const coneCoreGeo = makeLatheProfile(coneProfile, radSeg);
  const coneCore = markNamedPart(makeMesh('juicer_cone_core', coneCoreGeo, matCone));
  conePivot.add(coneCore);
  coneCoreGeo.dispose();

  const coneSkirtGeo = new THREE.TorusGeometry(L.rConeBase * 1.04, 0.015 * S, 8, radSeg);
  const coneSkirt = makeMesh('juicer_cone_skirt', coneSkirtGeo, matMetal);
  coneSkirt.rotation.x = Math.PI * 0.5;
  coneSkirt.position.set(0, 0.002 * S, 0);
  conePivot.add(coneSkirt);
  coneSkirtGeo.dispose();

  // Radial Parabolic Reamer Flutes / Ribs
  const ribPts = [];
  const ribRadii = [];
  for (let k = 0; k <= 6; k++) {
    const t = 0.06 + (k / 6) * 0.88;
    const twist = t * 0.16;
    const rSurf = evalConeR(t) - 0.008 * S;
    ribPts.push([Math.cos(twist) * rSurf, t * L.coneH, Math.sin(twist) * rSurf]);
    const rThick = (0.010 + 0.018 * Math.sin(Math.pow(1 - t, 0.72) * Math.PI * 0.85)) * S;
    ribRadii.push(rThick);
  }
  const ribGeo = makeTaperedTube(ribPts, ribRadii, 14, 8, {
    profile: 'd_trim', aspect: 1.75, normalHint: [1, 0, 0], capEnds: true
  });
  for (let i = 0; i < L.ribCount; i++) {
    const ang = (i / L.ribCount) * Math.PI * 2;
    const rib = makeMesh(`juicer_cone_rib_${i + 1}`, ribGeo, matCone);
    rib.rotation.y = ang;
    conePivot.add(rib);
  }
  ribGeo.dispose();

  // Sculpted Apex Cap
  const apexGeo = makeLatheProfile([
    [0, -0.016 * S],
    [0.044 * S, -0.012 * S],
    [0.040 * S, 0.006 * S],
    [0.022 * S, 0.022 * S],
    [0, 0.028 * S]
  ], 16);
  const apexCap = markNamedPart(makeMesh('juicer_cone_apex', apexGeo, matMetal));
  apexCap.position.set(0, L.coneH - 0.010 * S, 0);
  conePivot.add(apexCap);
  apexGeo.dispose();

  // 6. Standard Socket & Analytical Collider
  addSocket('label_anchor', animGroup, [0, L.coneTopY + 0.14 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addAutoCollider(animGroup, {
    name: 'col_juicer_main',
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