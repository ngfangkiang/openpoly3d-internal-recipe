// Asset: toothbrush_cup | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi bathroom organizer set (canted plinth tray, hollow ceramic cup with ear handle, twin toothbrushes with toothpaste dollop, squeeze tube & UV night sanitizer ring)

export const meta = {
  id: 'toothbrush_cup',
  name: 'Toothbrush Cup Organizer Set',
  pack: 'ecommerce_product',
  archetype: 'web3d_showcase',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.42,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['web3d_showcase', 'placeable_floor', 'customizable_colorway', 'night_uv_sanitizer'],
  sceneTags: ['bathroom', 'toothbrush', 'cup', 'hygiene', 'ecommerce', 'daily_care', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    label_anchor: 'Floating UI callout or price tag anchor above the toothbrush cup',
    slot_1: 'Primary interior cup slot for toothbrush or grooming tool',
    slot_2: 'Secondary interior cup slot for electric toothbrush or razor',
    cup_slot: 'Accessory tray rest for toothpaste tube or soap bar'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'mint_ceramic',
      options: ['mint_ceramic', 'coral_blush', 'nordic_slate']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    cupHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.44,
      min: 0.36,
      max: 0.54,
      step: 0.02
    },
    brushCount: {
      type: 'number',
      group: 'structure',
      default: 2,
      min: 1,
      max: 2,
      step: 1
    },
    hasToothpasteTube: {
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
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Mint Ceramic Duo Set',
      values: { colorway: 'mint_ceramic', accentColor: '', cupHeight: 0.44, brushCount: 2, hasToothpasteTube: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Solo Tumbler',
      values: { colorway: 'coral_blush', accentColor: '', cupHeight: 0.36, brushCount: 1, hasToothpasteTube: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Deluxe Family Vanity Caddy',
      values: { colorway: 'nordic_slate', accentColor: '', cupHeight: 0.54, brushCount: 2, hasToothpasteTube: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'UV Sanitizer Night Glow',
      values: { colorway: 'mint_ceramic', accentColor: '#00E5FF', cupHeight: 0.46, brushCount: 2, hasToothpasteTube: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Tall Coral Twin Tumbler',
      values: { colorway: 'coral_blush', accentColor: '#FF9E2C', cupHeight: 0.52, brushCount: 2, hasToothpasteTube: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'foaming_hand_soap_dispenser',
    'electric_sonic_toothbrush',
    'ceramic_vanity_mirror_tray',
    'bamboo_cotton_swab_jar'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile, makeOffsetGroup, mountPivotAtLocal, mountOnBounds,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeTaperedTube, makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['mint_ceramic', 'coral_blush', 'nordic_slate'], 'mint_ceramic');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cupHeight = clamp(options.cupHeight, 0.36, 0.54, 0.44);
  const brushCount = clampInt(options.brushCount, 1, 2, 2);
  const hasToothpasteTube = options.hasToothpasteTube !== undefined ? Boolean(options.hasToothpasteTube) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, cupHeight, brushCount, hasToothpasteTube, nightMode, scale: S
  });

  const PALETTES = {
    mint_ceramic: {
      cup: '#E6F7F2',
      cupRim: '#3B8C5A',
      tray: '#9C6B3F',
      metal: '#B8C4D0',
      brushA: '#2F6FD6',
      brushB: '#FF8A80',
      rubber: '#263038',
      bristle: '#FFF6E5',
      paste: '#00E5FF',
      tubeBody: '#EEF5FB'
    },
    coral_blush: {
      cup: '#FFF0EC',
      cupRim: '#C93B4B',
      tray: '#E2C285',
      metal: '#D4A24C',
      brushA: '#C93B4B',
      brushB: '#2F6FD6',
      rubber: '#3A414A',
      bristle: '#FFF6E5',
      paste: '#FF3B6B',
      tubeBody: '#FFF6E5'
    },
    nordic_slate: {
      cup: '#DCE4EC',
      cupRim: '#2F6FD6',
      tray: '#525964',
      metal: '#D4A24C',
      brushA: '#3B8C5A',
      brushB: '#D4A24C',
      rubber: '#252A34',
      bristle: '#EEF5FB',
      paste: '#00E5FF',
      tubeBody: '#E2E8F0'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.mint_ceramic;
  const glowHex = resolveHex(accentColor, pal.paste);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const footH = 0.024 * S;
  const trayW = 0.64 * S;
  const trayH = 0.068 * S;
  const trayD = 0.46 * S;
  const trayTopY = footH + trayH;
  const cupX = hasToothpasteTube ? -0.095 * S : 0;
  const cupZ = 0;
  const rCupBot = 0.125 * S;
  const rCupTop = 0.158 * S;
  const rCupInner = 0.126 * S;
  const cupH = cupHeight * S;
  const cupInnerFloorY = trayTopY + 0.036 * S;
  const brushLen = cupH * 1.34;
  const sideX = 0.175 * S;

  const L = strictLayout({
    S,
    footH,
    trayW,
    trayH,
    trayD,
    trayTopY,
    cupX,
    cupZ,
    rCupBot,
    rCupTop,
    rCupInner,
    cupH,
    cupInnerFloorY,
    brushLen,
    sideX,
    brushCount,
    hasToothpasteTube
  });

  const matCeramic = makeMat('mat_cup_ceramic', 'primary_surface', {
    color: pal.cup,
    roughness: 0.34,
    metalness: 0.04,
    hdrClearcoat: 0.72,
    hdrClearcoatRoughness: 0.14
  });
  const matRim = makeMat('mat_cup_rim', 'secondary_trim', {
    color: pal.cupRim,
    roughness: 0.42,
    metalness: 0.06
  });
  const matTray = makeMat('mat_vanity_tray', 'wood_natural', {
    color: pal.tray,
    roughness: 0.74,
    metalness: 0.02,
    microKind: 'wood'
  });
  const matMetal = makeMat('mat_vanity_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_grip_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.86,
    metalness: 0.02,
    microKind: 'rubber'
  });
  const matBrushA = makeMat('mat_brush_primary', 'organic_skin', {
    color: pal.brushA,
    roughness: 0.40,
    metalness: 0.04
  });
  const matBrushB = makeMat('mat_brush_secondary', 'organic_skin', {
    color: pal.brushB,
    roughness: 0.42,
    metalness: 0.04
  });
  const matBristle = makeMat('mat_brush_bristle', 'cloth_accent', {
    color: pal.bristle,
    roughness: 0.82,
    metalness: 0.0,
    microKind: 'cloth_fold'
  });
  const matTubeBody = makeMat('mat_paste_tube', 'primary_surface', {
    color: pal.tubeBody,
    roughness: 0.38,
    metalness: 0.05
  });
  const matWater = makeMat('mat_rinse_water', 'glass_clear', {
    color: '#8FD3F4',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.48,
    side: THREE.FrontSide,
    depthWrite: false
  });
  const matPasteGlow = makeMat('mat_paste_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.08,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.28,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.mint_ceramic;
    const g = rHex(applied.accentColor, p.paste);
    if (matByName.mat_cup_ceramic) matByName.mat_cup_ceramic.color.set(p.cup);
    if (matByName.mat_cup_rim) matByName.mat_cup_rim.color.set(p.cupRim);
    if (matByName.mat_vanity_tray) matByName.mat_vanity_tray.color.set(p.tray);
    if (matByName.mat_vanity_metal) matByName.mat_vanity_metal.color.set(p.metal);
    if (matByName.mat_grip_rubber) matByName.mat_grip_rubber.color.set(p.rubber);
    if (matByName.mat_brush_primary) matByName.mat_brush_primary.color.set(p.brushA);
    if (matByName.mat_brush_secondary) matByName.mat_brush_secondary.color.set(p.brushB);
    if (matByName.mat_brush_bristle) matByName.mat_brush_bristle.color.set(p.bristle);
    if (matByName.mat_paste_tube) matByName.mat_paste_tube.color.set(p.tubeBody);
    if (matByName.mat_paste_glow) {
      matByName.mat_paste_glow.color.set(g);
      setDayEmissive(matByName.mat_paste_glow, g, 0.28);
      setNightEmissive(matByName.mat_paste_glow, g, 1.45);
    }
  });

  // 1. Vanity Plinth Tray & Anti-Slip Rubber Feet
  const trayGeo = makeRoundedBox(L.trayW, L.trayH, L.trayD, 0.026 * S, 3, roleProfile.smoothness);
  const trayMesh = markNamedPart(makeMesh('vanity_tray_base', trayGeo, matTray));
  trayMesh.position.set(0, L.footH + L.trayH * 0.5, 0);
  animGroup.add(trayMesh);
  trayGeo.dispose();

  const footGeo = makeRoundedBox(0.088 * S, L.footH + 0.010 * S, 0.088 * S, 0.010 * S, 2, 2.4);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`tray_rubber_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.trayW * 0.38), (L.footH + 0.010 * S) * 0.5, sz * (L.trayD * 0.35));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  // Rear drain grille recess on tray back for 4-view (back_34) detail
  const rearDrainGeo = makeRecessedPanel(L.trayW * 0.46, L.trayH * 0.54, 0.026 * S, 0.012 * S, 0.014 * S, 0.004 * S);
  const rearDrain = makeMesh('tray_rear_drain_vent', rearDrainGeo, matMetal);
  rearDrain.rotation.y = Math.PI;
  rearDrain.position.set(0, L.footH + L.trayH * 0.5, -L.trayD * 0.5 + 0.008 * S);
  animGroup.add(rearDrain);
  rearDrainGeo.dispose();

  // Front spec/hygiene plaque mounted cleanly via mountOnBounds + mountSurfaceDecal
  const plaqueBezel = markNamedPart(makeMesh('tray_spec_bezel', makeRoundedBox(0.24 * S, 0.048 * S, 0.028 * S, 0.008 * S, 2, 2.5), matMetal));
  mountOnBounds(plaqueBezel, trayMesh, '+z', 0.010 * S, [0, 0, 0], animGroup);

  const matBadgeDecal = makeCanvasDecal('mat_cup_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#18222C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('PURE CARE', w * 0.5, h * 0.5, w - 48);
  }, {
    width: 512,
    height: 128,
    roughness: 0.26,
    metalness: 0.18,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.25,
    nightUseAccent: true
  });
  mountSurfaceDecal('tray_front_plaque', plaqueBezel, matBadgeDecal, [0.20 * S, 0.032 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 2. Sculpted Hollow Ceramic Toothbrush Cup & Coaster Ring
  const cupGroup = markNamedPart(mountPivotAtLocal('cup_body_pivot', animGroup, [L.cupX, L.trayTopY - 0.010 * S, L.cupZ], {
    role: 'container_base',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-25, 25] }
  }));

  const coasterGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rCupBot * 1.14, 0],
    [L.rCupBot * 1.18, 0.018 * S],
    [L.rCupBot * 1.02, 0.026 * S],
    [0, 0.016 * S]
  ], 20));
  const coasterMesh = makeMesh('cup_coaster_ring', coasterGeo, matRubber);
  cupGroup.add(coasterMesh);
  coasterGeo.dispose();

  // Closed watertight hollow cup profile with interior bottom cavity
  const cupProfile = [
    [0, 0.010 * S],
    [L.rCupBot * 0.94, 0.010 * S],
    [L.rCupBot * 1.02, L.cupH * 0.14],
    [L.rCupTop * 0.96, L.cupH * 0.82],
    [L.rCupTop, L.cupH * 0.96],
    [L.rCupTop * 0.98, L.cupH],
    [L.rCupInner * 1.02, L.cupH],
    [L.rCupInner, L.cupH * 0.92],
    [L.rCupBot * 0.78, 0.048 * S],
    [0, 0.046 * S]
  ];
  const cupGeo = makeLatheProfile(cupProfile, 24);
  const cupMesh = markNamedPart(makeMesh('toothbrush_cup_body', cupGeo, matCeramic));
  cupGroup.add(cupMesh);
  cupGeo.dispose();

  // Contrasting decorative mid-belly band & upper lip collar (stepped radially >= 0.008*S to prevent coplanar Z-fighting)
  const rMidBand = L.rCupBot * 0.42 + L.rCupTop * 0.58;
  const midBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [rMidBand * 0.86, L.cupH * 0.44],
    [rMidBand + 0.010 * S, L.cupH * 0.45],
    [rMidBand + 0.012 * S, L.cupH * 0.58],
    [rMidBand * 0.86, L.cupH * 0.59]
  ], 24));
  const midBandMesh = makeMesh('cup_accent_band', midBandGeo, matRim);
  cupGroup.add(midBandMesh);
  midBandGeo.dispose();

  const rimBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rCupInner * 0.98, L.cupH - 0.022 * S],
    [L.rCupTop + 0.009 * S, L.cupH - 0.020 * S],
    [L.rCupTop + 0.009 * S, L.cupH + 0.006 * S],
    [L.rCupInner * 0.98, L.cupH + 0.006 * S]
  ], 24));
  const rimBandMesh = makeMesh('cup_lip_collar', rimBandGeo, matMetal);
  cupGroup.add(rimBandMesh);
  rimBandGeo.dispose();

  // Front circular emblem decal on cup belly
  const matCupEmblem = makeCanvasDecal('mat_cup_emblem_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.cupRim;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#FFFFFF';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.36, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.46, w * 0.14, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.30, metalness: 0.10 });
  mountSurfaceDecal('cup_front_medallion', cupMesh, matCupEmblem, [0.11 * S, 0.11 * S], {
    face: '+z',
    shape: 'circle',
    offsetUV: [0, 0.02 * S],
    surfaceOffset: 0.005 * S,
    conformToSurface: true,
    parent: cupGroup
  });

  // Chunky ergonomic ear handle on the outer left (-X) side of the cup with widthHint
  const handleX0 = -(L.rCupBot * 0.35 + L.rCupTop * 0.65) + 0.012 * S;
  const handlePts = [
    [handleX0, L.cupH * 0.74, 0],
    [handleX0 - 0.075 * S, L.cupH * 0.72, 0],
    [handleX0 - 0.088 * S, L.cupH * 0.50, 0],
    [handleX0 - 0.068 * S, L.cupH * 0.28, 0],
    [-(L.rCupBot * 0.95) + 0.014 * S, L.cupH * 0.26, 0]
  ];
  const handleGeo = makeTaperedTube(handlePts, [0.020 * S, 0.024 * S, 0.024 * S, 0.022 * S, 0.020 * S], 14, 8, {
    profile: 'strap',
    aspect: 1.45,
    widthHint: [0, 0, 1]
  });
  const handleMesh = markNamedPart(makeMesh('cup_ear_handle', handleGeo, matRim));
  cupGroup.add(handleMesh);
  handleGeo.dispose();

  // Translucent water meniscus disc inside the cup bottom for top-down visual polish
  const waterDiscGeo = makeLatheProfile([
    [0, 0.052 * S],
    [L.rCupBot * 0.74, 0.052 * S],
    [L.rCupBot * 0.76, 0.068 * S],
    [0, 0.066 * S]
  ], 18);
  const waterDisc = makeMesh('cup_interior_water_pool', waterDiscGeo, matWater, false);
  cupGroup.add(waterDisc);
  waterDiscGeo.dispose();

  // Floating UV Sanitizer Halo Ring around cup neck (core_pivot)
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', cupGroup, [0, L.cupH * 0.72, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.008 * S, bobHz: 0.85 }
  }));
  const uvRingGeo = new THREE.TorusGeometry(L.rCupTop + 0.034 * S, 0.009 * S, 8, 24);
  const uvRingMesh = makeMesh('cup_uv_sanitizer_ring', uvRingGeo, matPasteGlow, false);
  uvRingMesh.rotation.x = Math.PI * 0.5;
  corePivot.add(uvRingMesh);
  uvRingGeo.dispose();

  // 3. Sculpted Toothbrushes resting inside the cup cavity
  const buildToothbrush = (idx, brushMat, restPos, restRot) => {
    const pName = `brush_${idx}_pivot`;
    const bPivot = markNamedPart(mountPivotAtLocal(pName, cupGroup, restPos, {
      role: 'stored_tool',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x', 'z'],
      limitsDeg: { x: [-18, 18], z: [-18, 18] }
    }));
    const bHost = makeOffsetGroup(bPivot, `brush_${idx}_offset`, { rot: restRot });

    const hLen = L.brushLen;
    const shaftCurve = [
      [0, 0, 0],
      [0, hLen * 0.28, 0.008 * S],
      [0, hLen * 0.56, -0.006 * S],
      [0, hLen * 0.78, 0.010 * S],
      [0, hLen * 0.94, 0.014 * S]
    ];
    const shaftRadii = [0.016 * S, 0.022 * S, 0.017 * S, 0.012 * S, 0.014 * S];
    const shaftGeo = makeTaperedTube(shaftCurve, shaftRadii, 14, 8, {
      profile: 'round',
      capEnds: true
    });
    const shaftMesh = markNamedPart(makeMesh(`toothbrush_${idx}_handle`, shaftGeo, brushMat));
    bHost.add(shaftMesh);
    shaftGeo.dispose();

    // Ergonomic thumb grip sleeve in the middle of the handle
    const gripSleeveGeo = makeRoundedBox(0.038 * S, hLen * 0.26, 0.036 * S, 0.012 * S, 2, 2.5);
    const gripSleeve = makeMesh(`toothbrush_${idx}_grip_pad`, gripSleeveGeo, matRubber);
    gripSleeve.position.set(0, hLen * 0.36, 0.004 * S);
    bHost.add(gripSleeve);
    gripSleeveGeo.dispose();

    // Metallic neck ring collar
    const neckRingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.022 * S, 0.028 * S, 0.008 * S, 2, 2.4));
    const neckRing = makeMesh(`toothbrush_${idx}_neck_collar`, neckRingGeo, matMetal);
    neckRing.position.set(0, hLen * 0.68, 0.002 * S);
    bHost.add(neckRing);
    neckRingGeo.dispose();

    // Head base plate
    const headBaseGeo = makeRoundedBox(0.036 * S, hLen * 0.20, 0.024 * S, 0.009 * S, 2, 2.5);
    const headBase = makeMesh(`toothbrush_${idx}_head_plate`, headBaseGeo, brushMat);
    headBase.position.set(0, hLen * 0.88, 0.014 * S);
    bHost.add(headBase);
    headBaseGeo.dispose();

    // Multi-row contoured bristle block
    const bristleGeo = makeRoundedBox(0.030 * S, hLen * 0.17, 0.030 * S, 0.007 * S, 2, 2.3);
    const bristleMesh = markNamedPart(makeMesh(`toothbrush_${idx}_bristles`, bristleGeo, matBristle));
    bristleMesh.position.set(0, hLen * 0.88, 0.034 * S);
    bHost.add(bristleMesh);
    bristleGeo.dispose();

    // Swirled toothpaste dollop on the primary toothbrush
    if (idx === 1) {
      const dollopGeo = makeSmoothBlob(0.021 * S, {
        wSeg: 10,
        hSeg: 8,
        amp: 0.08,
        freq: 2.5,
        scaleX: 0.82,
        scaleY: 1.35,
        scaleZ: 0.95,
        seed: 19
      });
      const dollopMesh = markNamedPart(makeMesh('toothbrush_1_paste_dollop', dollopGeo, matPasteGlow, false));
      dollopMesh.position.set(0, hLen * 0.89, 0.052 * S);
      bHost.add(dollopMesh);
      dollopGeo.dispose();
    }
  };

  buildToothbrush(
    1,
    matBrushA,
    [-0.036 * S, 0.048 * S, 0.012 * S],
    [0.12, 0.35, 0.22]
  );

  if (L.brushCount >= 2) {
    buildToothbrush(
      2,
      matBrushB,
      [0.038 * S, 0.048 * S, -0.014 * S],
      [-0.10, -2.45, -0.20]
    );
  }

  // 4. Optional Standing Squeeze Toothpaste Tube on Right Side of Vanity Tray
  if (L.hasToothpasteTube) {
    const tubePivot = markNamedPart(mountPivotAtLocal('tube_pivot', animGroup, [L.sideX, L.trayTopY - 0.008 * S, 0.015 * S], {
      role: 'accessory_prop',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [-30, 30] }
    }));
    const tubeHost = makeOffsetGroup(tubePivot, 'tube_offset', { rot: [0.04, -0.22, -0.05] });

    // Flip-top cap base on bottom (standing upside-down tube)
    const capH = 0.048 * S;
    const capGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [0.044 * S, 0],
      [0.048 * S, capH * 0.82],
      [0.036 * S, capH],
      [0, capH]
    ], 16));
    const capMesh = markNamedPart(makeMesh('toothpaste_flip_cap', capGeo, matRim));
    tubeHost.add(capMesh);
    capGeo.dispose();

    // Threaded nozzle collar
    const nozzleGeo = makeLatheProfile([
      [0, capH - 0.006 * S],
      [0.030 * S, capH - 0.006 * S],
      [0.038 * S, capH + 0.022 * S],
      [0, capH + 0.022 * S]
    ], 14);
    const nozzleMesh = makeMesh('toothpaste_nozzle_collar', nozzleGeo, matMetal);
    tubeHost.add(nozzleMesh);
    nozzleGeo.dispose();

    // Tapered squeeze tube body (round shoulder transitioning to flattened crimp top)
    const tubeH = 0.26 * S;
    const tubePts = [
      [0, capH + 0.012 * S, 0],
      [0, capH + tubeH * 0.35, 0],
      [0, capH + tubeH * 0.72, 0],
      [0, capH + tubeH, 0]
    ];
    const tubeRadii = [0.044 * S, 0.058 * S, 0.064 * S, 0.068 * S];
    const tubeGeo = makeTaperedTube(tubePts, tubeRadii, 12, 12, {
      profile: 'strap',
      aspect: 1.65,
      widthHint: [1, 0, 0],
      capEnds: true
    });
    const tubeBodyMesh = markNamedPart(makeMesh('toothpaste_tube_body', tubeGeo, matTubeBody));
    tubeHost.add(tubeBodyMesh);
    tubeGeo.dispose();

    // Top crimped seal bar
    const crimpGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.145 * S, 0.028 * S, 0.022 * S, 0.005 * S, 2, 2.5));
    const crimpMesh = makeMesh('toothpaste_top_crimp', crimpGeo, matMetal);
    crimpMesh.position.set(0, capH + tubeH + 0.008 * S, 0);
    tubeHost.add(crimpMesh);
    crimpGeo.dispose();

    // Front graphic stripe decal on the toothpaste tube
    const matTubeDecal = makeCanvasDecal('mat_tube_label_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.fillStyle = pal.cupRim;
      ctx2d.fillRect(16, 20, w - 32, h * 0.36);
      ctx2d.fillStyle = glowHex;
      ctx2d.fillRect(16, h * 0.62, w - 32, h * 0.18);
      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.font = 'bold 34px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('MINT+', w * 0.5, h * 0.38, w - 48);
    }, { width: 256, height: 256, roughness: 0.28, metalness: 0.08 });
    mountSurfaceDecal('toothpaste_front_label', tubeBodyMesh, matTubeDecal, [0.068 * S, 0.12 * S], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      conformToSurface: true,
      parent: tubeHost
    });
  }

  // 5. Standard Sockets & Analytical Colliders
  addSocket('label_anchor', animGroup, [0, L.trayTopY + L.cupH + 0.18 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addSocket('slot_1', cupGroup, [-0.036 * S, L.cupH * 0.65, 0.012 * S], [0, 0, 0], {
    accepts: ['tool', 'prop_small', 'pickup']
  });
  addSocket('slot_2', cupGroup, [0.038 * S, L.cupH * 0.65, -0.014 * S], [0, 0, 0], {
    accepts: ['tool', 'prop_small', 'pickup']
  });
  addSocket('cup_slot', animGroup, [L.sideX, L.trayTopY + 0.01 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(trayMesh, {
    name: 'col_vanity_tray',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(cupGroup, {
    name: 'col_toothbrush_cup',
    type: 'capsule',
    axis: 'y',
    parentNode: cupGroup,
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