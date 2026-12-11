// Asset: stylized_rain_boots | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Cozy vinyl-chibi pair of Wellington rain boots with lugged soles, hollow fleece-lined cuffs,
// optional buckle straps, and a ribbed rubber drip-tray mat with rain puddle sheen.

export const meta = {
  id: 'stylized_rain_boots',
  name: 'Stylized Rain Boots',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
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
  affordances: ['placeable_floor', 'outdoor_gear', 'customizable_colorway'],
  sceneTags: ['camping', 'outdoor', 'rain', 'boots', 'wellington', 'cozy', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Inside left boot cuff opening for tucked umbrella, socks, or small prop',
    slot_2: 'Inside right boot cuff opening for tucked umbrella, socks, or small prop'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'sunny_yellow',
      options: ['sunny_yellow', 'forest_green', 'berry_red']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    shaftHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.42,
      min: 0.30,
      max: 0.54,
      step: 0.04
    },
    hasBootMat: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasBuckleStrap: {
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
      label: 'Sunny Yellow Wellingtons',
      values: { colorway: 'sunny_yellow', accentColor: '', shaftHeight: 0.42, hasBootMat: true, hasBuckleStrap: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Short Berry Ankle Boots',
      values: { colorway: 'berry_red', accentColor: '', shaftHeight: 0.30, hasBootMat: false, hasBuckleStrap: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Tall Ranger Rain Boots',
      values: { colorway: 'forest_green', accentColor: '', shaftHeight: 0.54, hasBootMat: true, hasBuckleStrap: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Rainy Night Hi-Vis Pair',
      values: { colorway: 'sunny_yellow', accentColor: '#00E5FF', shaftHeight: 0.46, hasBootMat: true, hasBuckleStrap: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Mid-Calf Trail Boots',
      values: { colorway: 'forest_green', accentColor: '#FF9E2C', shaftHeight: 0.38, hasBootMat: false, hasBuckleStrap: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'folded_rain_umbrella',
    'camping_rain_poncho_rack',
    'wooden_porch_boot_bench',
    'cozy_camp_lantern'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, makeGroup,
    inferSpatialPropRoleProfile, makeMat, makeMesh,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeLoftSurface,
    makeSmoothBlob, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['sunny_yellow', 'forest_green', 'berry_red'], 'sunny_yellow');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const shaftHeight = clamp(options.shaftHeight, 0.30, 0.54, 0.42);
  const hasBootMat = options.hasBootMat !== undefined ? Boolean(options.hasBootMat) : true;
  const hasBuckleStrap = options.hasBuckleStrap !== undefined ? Boolean(options.hasBuckleStrap) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.80, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, shaftHeight, hasBootMat, hasBuckleStrap, nightMode, scale: scaleVal
  });

  const PALETTES = {
    sunny_yellow: { rubber: '#F2B83B', trim: '#FFF6E5', sole: '#2E333B', lining: '#3B4C5E', brass: '#D4A24C', glow: '#FF9E2C' },
    forest_green: { rubber: '#3B8C5A', trim: '#E8DEC8', sole: '#2B3036', lining: '#6E4726', brass: '#D4A24C', glow: '#00E5FF' },
    berry_red:    { rubber: '#C93B4B', trim: '#FFF2E2', sole: '#2D2B33', lining: '#45384A', brass: '#E2B45C', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.sunny_yellow;
  const glowHex = resolveHex(accentColor, pal.glow);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });

  const S = scaleVal;
  const matH = 0.028 * S;
  const matRecess = 0.014 * S;
  const L = strictLayout({
    S,
    matW: 0.66 * S,
    matH,
    matD: 0.48 * S,
    matRecess,
    bootBaseY: hasBootMat ? (matH - matRecess) : 0,
    soleH: 0.036 * S,
    heelZ: 0.092 * S,
    toeZ: 0.168 * S,
    foreHalfW: 0.064 * S,
    heelHalfW: 0.052 * S,
    shaftH: shaftHeight * S,
    rAnkle: 0.055 * S,
    rCalf: 0.068 * S,
    rTop: 0.075 * S,
    bootOffsetX: 0.140 * S,
    smoothness: roleProfile.smoothness || 2.35
  });

  const matRubber = makeMat('mat_boot_rubber', 'primary_surface', {
    color: pal.rubber, roughness: 0.36, metalness: 0.04,
    hdrClearcoat: 0.58, hdrClearcoatRoughness: 0.18,
    microKind: 'rubber', aoMode: 'warm'
  });
  const matTrim = makeMat('mat_boot_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.54, metalness: 0.02, microKind: 'rubber'
  });
  const matSole = makeMat('mat_boot_sole', 'secondary_trim', {
    color: pal.sole, roughness: 0.88, metalness: 0.03, microKind: 'rubber'
  });
  const matLining = makeMat('mat_boot_lining', 'cloth_accent', {
    color: pal.lining, roughness: 0.90, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matBrass = makeMat('mat_boot_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
  });
  const matPuddle = makeMat('mat_boot_puddle', 'glass_clear', {
    color: '#8FD3F4', roughness: 0.08, metalness: 0.12,
    transparent: true, opacity: 0.62, depthWrite: false, side: THREE.FrontSide
  });
  const matReflective = makeMat('mat_boot_reflective', 'emissive_core', {
    color: '#EEF5FB', roughness: 0.18, metalness: 0.25,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.12,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.sunny_yellow;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_boot_rubber) matByName.mat_boot_rubber.color.set(p.rubber);
    if (matByName.mat_boot_trim) matByName.mat_boot_trim.color.set(p.trim);
    if (matByName.mat_boot_sole) matByName.mat_boot_sole.color.set(p.sole);
    if (matByName.mat_boot_lining) matByName.mat_boot_lining.color.set(p.lining);
    if (matByName.mat_boot_brass) matByName.mat_boot_brass.color.set(p.brass);
    if (matByName.mat_boot_reflective) {
      setDayEmissive(matByName.mat_boot_reflective, gHex, 0.12);
      setNightEmissive(matByName.mat_boot_reflective, gHex, 1.45);
    }
  });

  if (hasBootMat) {
    const trayGeo = makeRecessedPanel(L.matW, L.matH, L.matD, 0.032 * S, L.matRecess, 0.008 * S, { upAxis: '+y' });
    const trayMesh = markNamedPart(makeMesh('boot_drip_tray', trayGeo, matSole));
    trayMesh.position.set(0, L.matH * 0.5, 0);
    animGroup.add(trayMesh);
    trayGeo.dispose();

    const ribGeo = makeRoundedBox(L.matW - 0.10 * S, 0.008 * S, 0.016 * S, 0.003 * S, 1, 2.5);
    for (let i = 0; i < 5; i++) {
      const rz = -0.15 * S + i * 0.075 * S;
      const rib = makeMesh(`boot_tray_rib_${i + 1}`, ribGeo, matSole);
      rib.position.set(0, L.matH - L.matRecess + 0.002 * S, rz);
      animGroup.add(rib);
    }
    ribGeo.dispose();

    const puddleGeo = makeSmoothBlob(0.11 * S, {
      wSeg: 14, hSeg: 8, amp: 0.12, freq: 2.6, scaleX: 1.15, scaleY: 0.04, scaleZ: 0.85, seed: 19
    });
    const puddleMesh = markNamedPart(makeMesh('boot_tray_puddle', puddleGeo, matPuddle, false));
    puddleMesh.position.set(0.01 * S, L.matH - L.matRecess + 0.007 * S, 0.05 * S);
    animGroup.add(puddleMesh);
    puddleGeo.dispose();
  }

  const matCrestDecal = makeCanvasDecal('mat_boot_crest_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252A34';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#FFF6E5';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.fillStyle = '#F2B83B';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.18);
    ctx2d.quadraticCurveTo(w * 0.68, h * 0.52, w * 0.5, h * 0.66);
    ctx2d.quadraticCurveTo(w * 0.32, h * 0.52, w * 0.5, h * 0.18);
    ctx2d.fill();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('RAIN', w * 0.5, h * 0.88, w - 48);
  }, { width: 256, height: 192, roughness: 0.36, metalness: 0.05, transparent: false });

  const soleGeo = makeLoftSurface(
    [
      [0, L.soleH * 0.5, -L.heelZ],
      [0, L.soleH * 0.5, -0.025 * S],
      [0, L.soleH * 0.5, 0.035 * S],
      [0, L.soleH * 0.5, 0.105 * S],
      [0, L.soleH * 0.5, L.toeZ]
    ],
    [
      { t: 0.0, profile: 'rect', scaleX: L.heelHalfW * 0.88, scaleY: L.soleH * 0.5 },
      { t: 0.28, profile: 'rect', scaleX: L.heelHalfW, scaleY: L.soleH * 0.5 },
      { t: 0.50, profile: 'rect', scaleX: L.heelHalfW * 0.90, scaleY: L.soleH * 0.48 },
      { t: 0.78, profile: 'rect', scaleX: L.foreHalfW, scaleY: L.soleH * 0.5 },
      { t: 1.0, profile: 'circle', scaleX: L.foreHalfW * 0.62, scaleY: L.soleH * 0.44 }
    ],
    { tubularSeg: 18, radialSeg: 14, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true }
  );

  const foxingH = 0.026 * S;
  const foxingY = L.soleH + foxingH * 0.38;
  const foxingGeo = makeLoftSurface(
    [
      [0, foxingY, -L.heelZ - 0.004 * S],
      [0, foxingY, -0.02 * S],
      [0, foxingY, 0.04 * S],
      [0, foxingY, 0.11 * S],
      [0, foxingY, L.toeZ + 0.004 * S]
    ],
    [
      { t: 0.0, profile: 'circle', scaleX: L.heelHalfW * 0.92, scaleY: foxingH * 0.52 },
      { t: 0.28, profile: 'circle', scaleX: L.heelHalfW * 1.04, scaleY: foxingH * 0.52 },
      { t: 0.52, profile: 'circle', scaleX: L.heelHalfW * 0.96, scaleY: foxingH * 0.52 },
      { t: 0.78, profile: 'circle', scaleX: L.foreHalfW * 1.04, scaleY: foxingH * 0.54 },
      { t: 1.0, profile: 'circle', scaleX: L.foreHalfW * 0.68, scaleY: foxingH * 0.48 }
    ],
    { tubularSeg: 18, radialSeg: 14, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true }
  );

  const vampGeo = makeLoftSurface(
    [
      [0, L.soleH + 0.068 * S, -0.015 * S],
      [0, L.soleH + 0.056 * S, 0.045 * S],
      [0, L.soleH + 0.044 * S, 0.105 * S],
      [0, L.soleH + 0.032 * S, L.toeZ - 0.004 * S]
    ],
    [
      { t: 0.0, profile: 'circle', scaleX: L.rAnkle * 0.96, scaleY: 0.052 * S },
      { t: 0.38, profile: 'circle', scaleX: L.foreHalfW * 0.92, scaleY: 0.046 * S },
      { t: 0.76, profile: 'circle', scaleX: L.foreHalfW * 0.96, scaleY: 0.038 * S },
      { t: 1.0, profile: 'circle', scaleX: L.foreHalfW * 0.56, scaleY: 0.024 * S }
    ],
    { tubularSeg: 14, radialSeg: 16, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true }
  );

  const shaftTopY = L.soleH + L.shaftH;
  const rInnerTop = L.rTop - 0.013 * S;
  const cavityBotY = Math.max(L.soleH + 0.08 * S, shaftTopY - 0.11 * S);
  const shaftGeo = makeLatheProfile([
    [0, L.soleH + 0.012 * S],
    [L.heelHalfW * 1.02, L.soleH + 0.016 * S],
    [L.rAnkle * 1.04, L.soleH + 0.055 * S],
    [L.rAnkle, L.soleH + L.shaftH * 0.24],
    [L.rCalf * 0.98, L.soleH + L.shaftH * 0.58],
    [L.rTop * 0.97, L.soleH + L.shaftH * 0.86],
    [L.rTop, shaftTopY - 0.010 * S],
    [L.rTop - 0.005 * S, shaftTopY],
    [rInnerTop + 0.003 * S, shaftTopY],
    [rInnerTop, shaftTopY - 0.012 * S],
    [rInnerTop * 0.94, cavityBotY],
    [0, cavityBotY]
  ], 24, [0.92, 1.0, 1.06]);

  const liningGeo = makeLatheProfile([
    [0, cavityBotY + 0.008 * S],
    [rInnerTop * 0.88, cavityBotY + 0.008 * S],
    [rInnerTop * 0.92, shaftTopY - 0.014 * S],
    [rInnerTop * 0.84, shaftTopY - 0.014 * S],
    [rInnerTop * 0.80, cavityBotY + 0.016 * S],
    [0, cavityBotY + 0.016 * S]
  ], 20, [0.92, 1.0, 1.06]);

  const collarGeo = new THREE.TorusGeometry(L.rTop * 0.97, 0.012 * S, 10, 24);
  const heelBlockGeo = makeRoundedBox(L.heelHalfW * 1.82, L.soleH * 0.92, 0.082 * S, 0.010 * S, 2, L.smoothness);
  const lugGeo = makeRoundedBox(L.foreHalfW * 1.98, 0.016 * S, 0.022 * S, 0.004 * S, 1, 2.5);
  const toeCapGeo = makeSmoothBlob(L.foreHalfW * 0.72, {
    wSeg: 12, hSeg: 8, amp: 0.02, freq: 2.0, scaleX: 1.18, scaleY: 0.56, scaleZ: 0.78, seed: 5
  });
  const kickSpurGeo = makeRoundedBox(0.028 * S, 0.026 * S, 0.028 * S, 0.006 * S, 2, 2.4);
  const backSeamGeo = makeRoundedBox(0.018 * S, L.shaftH * 0.84, 0.014 * S, 0.004 * S, 1, 2.4);
  const reflectiveGeo = makeRoundedBox(0.022 * S, 0.068 * S, 0.014 * S, 0.004 * S, 1, 2.4);
  const pullTabGeo = makeTaperedTube([
    [0, shaftTopY - 0.018 * S, -L.rTop * 1.02],
    [0, shaftTopY + 0.024 * S, -L.rTop * 1.12],
    [0, shaftTopY + 0.036 * S, -L.rTop * 1.02],
    [0, shaftTopY + 0.018 * S, -L.rTop * 0.92]
  ], 0.012 * S, 12, 8, { profile: 'strap', aspect: 0.36, widthHint: [1, 0, 0] });
  const crestBadgeGeo = makeRoundedBox(0.056 * S, 0.044 * S, 0.014 * S, 0.005 * S, 2, 2.4);

  const gussetGeo = makeRoundedBox(0.014 * S, L.shaftH * 0.34, 0.032 * S, 0.004 * S, 1, 2.4);
  const buckleFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.042 * S, 0.046 * S, 0.004 * S, 1, 2.8));
  const bucklePinGeo = makeRoundedBox(0.016 * S, 0.032 * S, 0.008 * S, 0.002 * S, 1, 2.6);
  const rivetGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);

  const bootConfigs = [
    { side: 'l', sgn: 1, x: L.bootOffsetX, z: 0.022 * S, rotY: 0.12, slotName: 'slot_1' },
    { side: 'r', sgn: -1, x: -L.bootOffsetX, z: -0.024 * S, rotY: -0.18, slotName: 'slot_2' }
  ];

  for (const cfg of bootConfigs) {
    const { side, sgn, x, z, rotY, slotName } = cfg;
    const bootGroup = markNamedPart(makeGroup(`rain_boot_${side}`));
    bootGroup.position.set(x, L.bootBaseY, z);
    bootGroup.rotation.y = rotY;
    animGroup.add(bootGroup);

    const soleMesh = makeMesh(`boot_sole_${side}`, soleGeo, matSole);
    bootGroup.add(soleMesh);

    const heelMesh = makeMesh(`boot_heel_${side}`, heelBlockGeo, matSole);
    heelMesh.position.set(0, L.soleH * 0.46, -L.heelZ * 0.56);
    bootGroup.add(heelMesh);

    for (const [li, lz] of [[1, 0.028 * S], [2, 0.072 * S], [3, 0.116 * S]]) {
      const lug = makeMesh(`boot_lug_${side}_${li}`, lugGeo, matSole);
      lug.position.set(0, 0.011 * S, lz);
      bootGroup.add(lug);
    }

    const foxingMesh = makeMesh(`boot_foxing_${side}`, foxingGeo, matTrim);
    bootGroup.add(foxingMesh);

    const vampMesh = makeMesh(`boot_vamp_${side}`, vampGeo, matRubber);
    bootGroup.add(vampMesh);

    const toeCap = makeMesh(`boot_toe_cap_${side}`, toeCapGeo, matTrim);
    toeCap.position.set(0, L.soleH + 0.026 * S, L.toeZ - 0.024 * S);
    bootGroup.add(toeCap);

    const shaftMesh = markNamedPart(makeMesh(`boot_shaft_${side}`, shaftGeo, matRubber));
    shaftMesh.position.set(0, 0, -0.012 * S);
    bootGroup.add(shaftMesh);

    const liningMesh = makeMesh(`boot_lining_${side}`, liningGeo, matLining);
    liningMesh.position.set(0, 0, -0.012 * S);
    bootGroup.add(liningMesh);

    const collarMesh = makeMesh(`boot_collar_${side}`, collarGeo, matTrim);
    collarMesh.rotation.x = Math.PI * 0.5;
    collarMesh.scale.set(0.92, 1.06, 1.0);
    collarMesh.position.set(0, shaftTopY - 0.004 * S, -0.012 * S);
    bootGroup.add(collarMesh);

    const kickSpur = makeMesh(`boot_kick_spur_${side}`, kickSpurGeo, matSole);
    kickSpur.position.set(0, L.soleH + 0.018 * S, -L.heelZ - 0.004 * S);
    bootGroup.add(kickSpur);

    const backSeam = makeMesh(`boot_back_seam_${side}`, backSeamGeo, matTrim);
    backSeam.position.set(0, L.soleH + L.shaftH * 0.48, -0.012 * S - L.rCalf * 1.03);
    bootGroup.add(backSeam);

    const reflectiveStrip = markNamedPart(makeMesh(`boot_reflective_${side}`, reflectiveGeo, matReflective, false));
    reflectiveStrip.position.set(0, L.soleH + 0.095 * S, -0.012 * S - L.rAnkle * 1.08);
    bootGroup.add(reflectiveStrip);

    const pullTab = makeMesh(`boot_pull_tab_${side}`, pullTabGeo, matLining);
    pullTab.position.set(0, 0, -0.012 * S);
    bootGroup.add(pullTab);

    const badgeY = L.soleH + L.shaftH * 0.78;
    const badgeZ = -0.012 * S + L.rTop * 1.02;
    const badgeMesh = makeMesh(`boot_crest_badge_${side}`, crestBadgeGeo, matSole);
    badgeMesh.position.set(0, badgeY, badgeZ);
    bootGroup.add(badgeMesh);

    mountSurfaceDecal(`boot_crest_decal_${side}`, badgeMesh, matCrestDecal, [0.044 * S, 0.034 * S], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: bootGroup
    });

    if (hasBuckleStrap) {
      const strapY = L.soleH + L.shaftH * 0.72;
      const lateralX = sgn * (L.rTop * 0.91);

      const gusset = makeMesh(`boot_gusset_${side}`, gussetGeo, matTrim);
      gusset.position.set(lateralX, L.soleH + L.shaftH * 0.78, -0.012 * S);
      bootGroup.add(gusset);

      const strapPts = [
        [sgn * L.rTop * 0.76, strapY, -0.012 * S + 0.048 * S],
        [sgn * (L.rTop * 0.94), strapY, -0.012 * S + 0.022 * S],
        [sgn * (L.rTop * 0.96), strapY, -0.012 * S],
        [sgn * (L.rTop * 0.94), strapY, -0.012 * S - 0.024 * S],
        [sgn * L.rTop * 0.76, strapY, -0.012 * S - 0.048 * S]
      ];
      const strapGeo = makeTaperedTube(strapPts, 0.014 * S, 12, 8, {
        profile: 'strap', aspect: 0.34, widthHint: [0, 1, 0]
      });
      const strapMesh = makeMesh(`boot_strap_${side}`, strapGeo, matRubber);
      bootGroup.add(strapMesh);
      strapGeo.dispose();

      const buckleFrame = markNamedPart(makeMesh(`boot_buckle_${side}`, buckleFrameGeo, matBrass));
      buckleFrame.position.set(sgn * (L.rTop * 0.96), strapY, -0.012 * S);
      bootGroup.add(buckleFrame);

      const bucklePin = makeMesh(`boot_buckle_pin_${side}`, bucklePinGeo, matBrass);
      bucklePin.position.set(sgn * (L.rTop * 0.985), strapY, -0.012 * S);
      bootGroup.add(bucklePin);

      for (const [ri, rz] of [[1, 0.032 * S], [2, -0.032 * S]]) {
        const rivet = makeMesh(`boot_rivet_${side}_${ri}`, rivetGeo, matBrass);
        rivet.position.set(sgn * (L.rTop * 0.92), strapY, -0.012 * S + rz);
        bootGroup.add(rivet);
      }
    }

    addSocket(slotName, bootGroup, [0, shaftTopY - 0.03 * S, -0.012 * S], [0, 0, 0], {
      accepts: ['prop_small', 'pickup']
    });
  }

  soleGeo.dispose();
  foxingGeo.dispose();
  vampGeo.dispose();
  shaftGeo.dispose();
  liningGeo.dispose();
  collarGeo.dispose();
  heelBlockGeo.dispose();
  lugGeo.dispose();
  toeCapGeo.dispose();
  kickSpurGeo.dispose();
  backSeamGeo.dispose();
  reflectiveGeo.dispose();
  pullTabGeo.dispose();
  crestBadgeGeo.dispose();
  gussetGeo.dispose();
  buckleFrameGeo.dispose();
  bucklePinGeo.dispose();
  rivetGeo.dispose();

  addAutoCollider(animGroup, {
    name: 'col_rain_boots_main',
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