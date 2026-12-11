// Asset: bottled_fairy_lantern | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'bottled_fairy_lantern',
  name: 'Bottled Fairy Lantern',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.32,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'placeable_table', 'openable_container', 'light_source', 'customizable_colorway'],
  sceneTags: ['lantern', 'fairy', 'bottle', 'magic', 'lamp', 'lighting', 'fantasy', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside the glass bottle chamber for the glowing fairy core or small magical pickups',
    top_stack: 'Top apex of the hinged brass lantern cap for hanging hooks or status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'meadow_brass',
      options: ['meadow_brass', 'moonlit_silver', 'autumn_copper']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bottleHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.44,
      min: 0.36,
      max: 0.56,
      step: 0.02
    },
    cageRibCount: {
      type: 'integer',
      group: 'structure',
      default: 4,
      min: 0,
      max: 6,
      step: 2
    },
    hasMossTerrarium: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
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
    }
  },
  presets: {
    default_hero: {
      label: 'Meadow Brass Lantern',
      values: { colorway: 'meadow_brass', accentColor: '', bottleHeight: 0.44, cageRibCount: 4, hasMossTerrarium: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Simple Apothecary Jar',
      values: { colorway: 'autumn_copper', accentColor: '', bottleHeight: 0.36, cageRibCount: 0, hasMossTerrarium: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Caged Fairy Vessel',
      values: { colorway: 'meadow_brass', accentColor: '#FF9E2C', bottleHeight: 0.56, cageRibCount: 6, hasMossTerrarium: true, openAmount: 0.4, nightMode: false }
    },
    night_or_state: {
      label: 'Moonlit Fairy Glow',
      values: { colorway: 'moonlit_silver', accentColor: '#00E5FF', bottleHeight: 0.46, cageRibCount: 4, hasMossTerrarium: true, openAmount: 0.5, nightMode: true }
    },
    alt_silhouette: {
      label: 'Open Ruby Moth Flask',
      values: { colorway: 'autumn_copper', accentColor: '#FF3B6B', bottleHeight: 0.40, cageRibCount: 2, hasMossTerrarium: false, openAmount: 0.8, nightMode: false }
    }
  },
  relatedAssets: [
    'enchanted_hanging_hook',
    'glowing_mushroom_cluster',
    'alchemist_potion_rack',
    'woodland_waystone_lamp'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeBeveledExtrude,
    makeTaperedTube, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, inferSpatialPropRoleProfile,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['meadow_brass', 'moonlit_silver', 'autumn_copper'], 'meadow_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bottleHeight = clamp(options.bottleHeight, 0.36, 0.56, 0.44);
  const cageRibCount = clampInt(options.cageRibCount, 0, 6, 4);
  const hasMossTerrarium = options.hasMossTerrarium !== undefined ? Boolean(options.hasMossTerrarium) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, bottleHeight, cageRibCount, hasMossTerrarium, openAmount, nightMode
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
    meadow_brass:   { wood: '#7D512D', metal: '#D4A24C', iron: '#3A414A', glass: '#AEE8F8', cork: '#B8895A', moss: '#4C8E42', capShroom: '#E55B4E', fairy: '#FFE47A', wing: '#FFF6C8', tag: '#E8D5B5' },
    moonlit_silver: { wood: '#485060', metal: '#B8C4D0', iron: '#2B313C', glass: '#9AD4F5', cork: '#9E8168', moss: '#36756A', capShroom: '#56B4E9', fairy: '#7AF2FF', wing: '#D4FAFF', tag: '#DCE4EE' },
    autumn_copper:  { wood: '#663A22', metal: '#C87846', iron: '#3C322E', glass: '#B8DFD8', cork: '#A67449', moss: '#5E8A38', capShroom: '#F29339', fairy: '#FF9E2C', wing: '#FFE1B0', tag: '#E5CAA3' }
  };
  const pal = PALETTES[colorway] || PALETTES.meadow_brass;
  const fairyHex = resolveHex(accentColor, pal.fairy);

  const footH = 0.028;
  const plinthH = 0.068;
  const rBase = 0.168;
  const rGallery = 0.154;
  const bottleBotY = footH + plinthH - 0.012;
  const bottleH = bottleHeight;
  const bottleTopY = bottleBotY + bottleH;
  const rBelly = 0.148;
  const rShoulder = 0.118;
  const rNeck = 0.066;
  const rNeckCollar = 0.082;
  const neckBotY = bottleBotY + bottleH * 0.78;
  const lidHingeY = bottleTopY + 0.010;
  const lidHingeZ = -rNeckCollar;
  const capH = 0.095;
  const rCap = 0.092;
  const rCorkTop = 0.058;
  const rCorkBot = 0.048;
  const corkH = 0.064;
  const fairyY = bottleBotY + bottleH * 0.44;
  const rFairy = 0.036;

  const L = strictLayout({
    footH, plinthH, rBase, rGallery, bottleBotY, bottleH, bottleTopY,
    rBelly, rShoulder, rNeck, rNeckCollar, neckBotY, lidHingeY, lidHingeZ,
    capH, rCap, rCorkTop, rCorkBot, corkH, fairyY, rFairy,
    cageRibCount, hasMossTerrarium
  });

  const matWood = makeMat('mat_lantern_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, weathering: roleProfile.weatheringPreset
  });
  const matMetal = makeMat('mat_lantern_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_lantern_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matCork = makeMat('mat_lantern_cork', 'wood_natural', {
    color: pal.cork, roughness: 0.86, metalness: 0.0, microTexture: true, microKind: 'cork'
  });
  const matMoss = makeMat('mat_lantern_moss', 'organic_skin', {
    color: pal.moss, roughness: 0.88, metalness: 0.0, microTexture: true, microKind: 'cloth_fold'
  });
  const matShroom = makeMat('mat_lantern_shroom', 'cloth_accent', {
    color: pal.capShroom, roughness: 0.46, metalness: 0.02
  });
  const matTag = makeMat('mat_lantern_tag', 'cloth_accent', {
    color: pal.tag, roughness: 0.76, metalness: 0.02, microTexture: true, microKind: 'leather'
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: pal.glass,
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.26,
    depthWrite: false,
    side: THREE.FrontSide,
    transparentLayer: 'outer',
    renderOrder: 6
  });
  const matFairyCore = makeMat('mat_fairy_core', 'emissive_core', {
    color: fairyHex,
    roughness: 0.14,
    metalness: 0.08,
    emissive: fairyHex,
    emissiveIntensity: nightMode ? 1.85 : 0.65,
    dayEmissive: fairyHex,
    dayEmissiveIntensity: 0.65,
    nightEmissive: fairyHex,
    nightEmissiveIntensity: 1.85,
    nightUseAccent: true
  });
  const matFairyWing = makeMat('mat_fairy_wing', 'emissive_core', {
    color: pal.wing,
    roughness: 0.16,
    metalness: 0.10,
    transparent: true,
    opacity: 0.72,
    depthWrite: false,
    side: THREE.DoubleSide,
    transparentLayer: 'inner',
    renderOrder: 4,
    emissive: fairyHex,
    emissiveIntensity: nightMode ? 1.25 : 0.35,
    dayEmissive: fairyHex,
    dayEmissiveIntensity: 0.35,
    nightEmissive: fairyHex,
    nightEmissiveIntensity: 1.25,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.meadow_brass;
    const fHex = rHex(applied.accentColor, p.fairy);
    if (matByName.mat_lantern_wood) matByName.mat_lantern_wood.color.set(p.wood);
    if (matByName.mat_lantern_metal) matByName.mat_lantern_metal.color.set(p.metal);
    if (matByName.mat_lantern_iron) matByName.mat_lantern_iron.color.set(p.iron);
    if (matByName.mat_lantern_glass) matByName.mat_lantern_glass.color.set(p.glass);
    if (matByName.mat_lantern_cork) matByName.mat_lantern_cork.color.set(p.cork);
    if (matByName.mat_lantern_moss) matByName.mat_lantern_moss.color.set(p.moss);
    if (matByName.mat_lantern_shroom) matByName.mat_lantern_shroom.color.set(p.capShroom);
    if (matByName.mat_lantern_tag) matByName.mat_lantern_tag.color.set(p.tag);
    if (matByName.mat_fairy_core) {
      matByName.mat_fairy_core.color.set(fHex);
      setDayEmissive(matByName.mat_fairy_core, fHex, 0.65);
      setNightEmissive(matByName.mat_fairy_core, fHex, 1.85);
    }
    if (matByName.mat_fairy_wing) {
      matByName.mat_fairy_wing.color.set(p.wing);
      setDayEmissive(matByName.mat_fairy_wing, fHex, 0.35);
      setNightEmissive(matByName.mat_fairy_wing, fHex, 1.25);
    }
  });

  // 1. Base Plinth, Splayed Feet & Gallery Rim
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056, L.footH + 0.008, 0.068, 0.012, 2, roleProfile.smoothness));
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
    const foot = makeMesh(`lantern_foot_${i + 1}`, footGeo, matIron);
    foot.position.set(Math.sin(ang) * (L.rBase * 0.80), (L.footH + 0.008) * 0.5, Math.cos(ang) * (L.rBase * 0.80));
    foot.rotation.y = ang;
    animGroup.add(foot);
  }
  footGeo.dispose();

  const plinthGeo = makeLatheProfile([
    [0, 0],
    [L.rBase * 0.96, 0],
    [L.rBase, 0.014],
    [L.rBase * 0.94, 0.036],
    [L.rGallery * 1.03, 0.054],
    [L.rGallery * 0.96, L.plinthH],
    [0, L.plinthH]
  ], 24);
  const plinthMesh = markNamedPart(makeMesh('lantern_base_plinth', plinthGeo, matWood));
  plinthMesh.position.set(0, L.footH - 0.006, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const galleryGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rGallery * 1.04, 0],
    [L.rGallery * 1.07, 0.012],
    [L.rGallery * 1.04, 0.030],
    [L.rGallery * 0.95, 0.036],
    [L.rGallery * 0.88, 0.022],
    [0, 0.022]
  ], 24));
  const galleryMesh = markNamedPart(makeMesh('lantern_base_gallery', galleryGeo, matMetal));
  galleryMesh.position.set(0, L.bottleBotY - 0.004, 0);
  animGroup.add(galleryMesh);
  galleryGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.0085, 8, 6);
  for (let i = 0; i < 8; i++) {
    const ang = (i / 8) * Math.PI * 2;
    const riv = makeMesh(`lantern_base_rivet_${i + 1}`, rivetGeo, matMetal);
    riv.position.set(Math.sin(ang) * (L.rGallery * 1.06), L.bottleBotY + 0.014, Math.cos(ang) * (L.rGallery * 1.06));
    animGroup.add(riv);
  }

  // Front Brass Medallion & Circular Rune Crest Decal
  const badgeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.036, 0],
    [0.039, 0.006],
    [0.035, 0.014],
    [0, 0.014]
  ], 18));
  const badgeMesh = markNamedPart(makeMesh('lantern_front_medallion', badgeGeo, matMetal));
  badgeMesh.rotation.x = Math.PI * 0.5;
  badgeMesh.position.set(0, L.footH + L.plinthH * 0.48, L.rBase * 0.96);
  animGroup.add(badgeMesh);
  badgeGeo.dispose();

  const matMedallionDecal = makeCanvasDecal('mat_lantern_medallion_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#382414';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#F2C15A';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFE47A';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.18);
    ctx2d.lineTo(w * 0.59, h * 0.42);
    ctx2d.lineTo(w * 0.82, h * 0.5);
    ctx2d.lineTo(w * 0.59, h * 0.58);
    ctx2d.lineTo(w * 0.5, h * 0.82);
    ctx2d.lineTo(w * 0.41, h * 0.58);
    ctx2d.lineTo(w * 0.18, h * 0.5);
    ctx2d.lineTo(w * 0.41, h * 0.42);
    ctx2d.closePath();
    ctx2d.fill();
  }, { size: 256, clipCircle: true, roughness: 0.30, metalness: 0.25 });
  mountSurfaceDecal('lantern_medallion_crest', badgeMesh, matMedallionDecal, [0.060, 0.060], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045,
    parent: animGroup
  });

  // 2. Interior Moss Terrarium & Glowing Toadstools (Optional Structure)
  if (L.hasMossTerrarium) {
    const mossGeo = makeSmoothBlob(L.rBelly * 0.72, {
      wSeg: 14, hSeg: 10, amp: 0.09, freq: 2.8, scaleX: 1.0, scaleY: 0.34, scaleZ: 1.0, seed: 11
    });
    const mossMesh = markNamedPart(makeMesh('lantern_moss_bed', mossGeo, matMoss));
    mossMesh.position.set(0, L.bottleBotY + 0.032, 0);
    animGroup.add(mossMesh);
    mossGeo.dispose();

    const shroomPositions = [
      [-0.048, 0.042, 0.038, 1.0],
      [0.052, 0.040, -0.026, 0.82],
      [-0.015, 0.046, -0.054, 0.72]
    ];
    for (let sIdx = 0; sIdx < shroomPositions.length; sIdx++) {
      const [sx, sy, sz, sc] = shroomPositions[sIdx];
      const stemGeo = makeLatheProfile([
        [0, 0], [0.008 * sc, 0], [0.006 * sc, 0.022 * sc], [0.005 * sc, 0.036 * sc], [0, 0.036 * sc]
      ], 10);
      const stem = makeMesh(`lantern_shroom_stem_${sIdx + 1}`, stemGeo, matTag);
      stem.position.set(sx, L.bottleBotY + sy, sz);
      stem.rotation.set((rand() - 0.5) * 0.14, rand() * Math.PI, (rand() - 0.5) * 0.14);
      animGroup.add(stem);
      stemGeo.dispose();

      const capGeo = makeLatheProfile([
        [0, 0], [0.024 * sc, 0], [0.026 * sc, 0.008 * sc], [0.017 * sc, 0.020 * sc], [0, 0.024 * sc]
      ], 12);
      const cap = makeMesh(`lantern_shroom_cap_${sIdx + 1}`, capGeo, matShroom);
      cap.position.set(sx, L.bottleBotY + sy + 0.030 * sc, sz);
      cap.rotation.set((rand() - 0.5) * 0.18, rand() * Math.PI, (rand() - 0.5) * 0.18);
      animGroup.add(cap);
      capGeo.dispose();
    }

    const pebbleGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.018, { wSeg: 6, hSeg: 5, amp: 0.14, scaleX: 1.2, scaleY: 0.65, scaleZ: 0.9, seed: 23 })));
    for (const [pIdx, px, pz] of [[1, 0.038, 0.046], [2, -0.056, -0.018]]) {
      const peb = makeMesh(`lantern_pebble_${pIdx}`, pebbleGeo, matIron);
      peb.position.set(px, L.bottleBotY + 0.044, pz);
      peb.rotation.set(0.12 * pIdx, 1.1 * pIdx, -0.08 * pIdx);
      animGroup.add(peb);
    }
    pebbleGeo.dispose();
  }

  // 3. Bottled Fairy Core, Sculpted Wings & Levitating Dust Motes (under core_pivot)
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.fairyY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 8, spinAxis: 'y', bobAmpMeters: 0.016, bobHz: 1.05 }
  }));

  const fairyBodyGeo = makeSmoothBlob(L.rFairy, {
    wSeg: 16, hSeg: 12, amp: 0.04, freq: 2.0, scaleX: 0.92, scaleY: 1.06, scaleZ: 0.92, seed: 5
  });
  const fairyBody = markNamedPart(makeMesh('fairy_core_body', fairyBodyGeo, matFairyCore, false));
  fairyBody.userData.allowFloat = true;
  corePivot.add(fairyBody);
  fairyBodyGeo.dispose();

  const upperWingPts = [
    [0, 0],
    [0.022, 0.034],
    [0.068, 0.064],
    [0.084, 0.044],
    [0.072, 0.012],
    [0.034, -0.008]
  ];
  const lowerWingPts = [
    [0, 0],
    [0.028, -0.006],
    [0.056, -0.026],
    [0.048, -0.052],
    [0.018, -0.042]
  ];
  const upperWingGeo = makeBeveledExtrude(upperWingPts, 0.005, 0.0018, { axis: 'z', cornerRadius: 0.008, bevelSegments: 1 });
  const lowerWingGeo = makeBeveledExtrude(lowerWingPts, 0.004, 0.0015, { axis: 'z', cornerRadius: 0.006, bevelSegments: 1 });

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const uWing = markNamedPart(makeMesh(`fairy_wing_upper_${tag}`, upperWingGeo, matFairyWing, false));
    uWing.position.set(sgn * 0.016, 0.006, -0.012);
    uWing.rotation.set(0.18, sgn > 0 ? -0.48 : Math.PI + 0.48, 0);
    uWing.userData.allowFloat = true;
    corePivot.add(uWing);

    const lWing = makeMesh(`fairy_wing_lower_${tag}`, lowerWingGeo, matFairyWing, false);
    lWing.position.set(sgn * 0.014, -0.006, -0.014);
    lWing.rotation.set(-0.12, sgn > 0 ? -0.42 : Math.PI + 0.42, 0);
    lWing.userData.allowFloat = true;
    corePivot.add(lWing);
  }
  upperWingGeo.dispose();
  lowerWingGeo.dispose();

  const moteGeo = makeFaceted(new THREE.OctahedronGeometry(0.0085, 0));
  const moteCoords = [
    [-0.062, 0.058, 0.034],
    [0.068, 0.036, 0.028],
    [-0.046, -0.048, -0.044],
    [0.052, -0.032, -0.048],
    [0.012, 0.078, -0.024]
  ];
  for (let mIdx = 0; mIdx < moteCoords.length; mIdx++) {
    const [mx, my, mz] = moteCoords[mIdx];
    const mote = makeMesh(`fairy_dust_mote_${mIdx + 1}`, moteGeo, matFairyCore, false);
    mote.position.set(mx, my, mz);
    mote.rotation.set(mIdx * 0.5, mIdx * 0.8, 0.3);
    mote.userData.allowFloat = true;
    corePivot.add(mote);
  }
  moteGeo.dispose();

  // 4. Sculpted Apothecary Glass Bottle & Upper Brass Neck Collar
  const bottleGeo = makeLatheProfile([
    [0, 0],
    [L.rGallery * 0.86, 0],
    [L.rBelly * 0.94, L.bottleH * 0.12],
    [L.rBelly, L.bottleH * 0.34],
    [L.rBelly * 0.96, L.bottleH * 0.54],
    [L.rShoulder, L.bottleH * 0.70],
    [L.rNeck * 1.08, L.bottleH * 0.80],
    [L.rNeck, L.bottleH * 0.90],
    [L.rNeck * 1.12, L.bottleH * 0.96],
    [L.rNeck * 1.06, L.bottleH],
    [0, L.bottleH]
  ], 28);
  const bottleMesh = markNamedPart(makeMesh('lantern_glass_bottle', bottleGeo, matGlass, false));
  bottleMesh.position.set(0, L.bottleBotY, 0);
  animGroup.add(bottleMesh);
  bottleGeo.dispose();

  const neckCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rNeck * 1.16, 0],
    [L.rNeckCollar, 0.010],
    [L.rNeckCollar * 1.02, 0.026],
    [L.rNeckCollar * 0.96, 0.036],
    [L.rNeck * 0.94, 0.036],
    [0, 0.036]
  ], 24));
  const neckCollar = markNamedPart(makeMesh('lantern_neck_collar', neckCollarGeo, matMetal));
  neckCollar.position.set(0, L.bottleTopY - 0.024, 0);
  animGroup.add(neckCollar);
  neckCollarGeo.dispose();

  const hingeKnuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044, 0.024, 0.026, 0.007, 2, 2.4));
  const hingeKnuckle = makeMesh('lantern_hinge_knuckle', hingeKnuckleGeo, matIron);
  hingeKnuckle.position.set(0, L.lidHingeY - 0.004, L.lidHingeZ - 0.004);
  animGroup.add(hingeKnuckle);
  hingeKnuckleGeo.dispose();

  // Front Clasp Catch
  const claspCatchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032, 0.028, 0.020, 0.006, 2, 2.4));
  const claspCatch = makeMesh('lantern_front_clasp', claspCatchGeo, matMetal);
  claspCatch.position.set(0, L.bottleTopY - 0.008, L.rNeckCollar + 0.004);
  animGroup.add(claspCatch);
  claspCatchGeo.dispose();

  // 5. Optional Protective Brass Cage Ribs & Waist Band
  if (L.cageRibCount > 0) {
    const waistBandGeo = new THREE.TorusGeometry(L.rBelly + 0.008, 0.0075, 10, 28);
    const waistBand = markNamedPart(makeMesh('lantern_waist_band', waistBandGeo, matMetal));
    waistBand.rotation.x = Math.PI * 0.5;
    waistBand.position.set(0, L.bottleBotY + L.bottleH * 0.36, 0);
    animGroup.add(waistBand);
    waistBandGeo.dispose();

    for (let rIdx = 0; rIdx < L.cageRibCount; rIdx++) {
      const ang = (rIdx / L.cageRibCount) * Math.PI * 2 + Math.PI / L.cageRibCount;
      const sx = Math.sin(ang);
      const cz = Math.cos(ang);
      const ribPts = [
        [sx * (L.rGallery * 0.96), L.bottleBotY + 0.010, cz * (L.rGallery * 0.96)],
        [sx * (L.rBelly + 0.011), L.bottleBotY + L.bottleH * 0.34, cz * (L.rBelly + 0.011)],
        [sx * (L.rBelly * 0.97 + 0.010), L.bottleBotY + L.bottleH * 0.56, cz * (L.rBelly * 0.97 + 0.010)],
        [sx * (L.rShoulder + 0.012), L.bottleBotY + L.bottleH * 0.72, cz * (L.rShoulder + 0.012)],
        [sx * (L.rNeckCollar * 0.94), L.bottleTopY - 0.008, cz * (L.rNeckCollar * 0.94)]
      ];
      const ribGeo = makeTaperedTube(ribPts, 0.0075, 14, 8, { profile: 'strap', aspect: 1.5 });
      const rib = makeMesh(`lantern_cage_rib_${rIdx + 1}`, ribGeo, matMetal);
      animGroup.add(rib);
      ribGeo.dispose();

      const ribRiv = makeMesh(`lantern_rib_rivet_${rIdx + 1}`, rivetGeo, matIron);
      ribRiv.position.set(sx * (L.rBelly + 0.014), L.bottleBotY + L.bottleH * 0.36, cz * (L.rBelly + 0.014));
      animGroup.add(ribRiv);
    }
  }
  rivetGeo.dispose();

  // Asymmetric Hanging Charm Tag on Front-Left Neck Collar
  const charmCordPts = [
    [L.rNeckCollar * 0.78, L.bottleTopY - 0.012, L.rNeckCollar * 0.52],
    [L.rNeckCollar * 1.10, L.bottleTopY - 0.048, L.rNeckCollar * 0.78],
    [L.rNeckCollar * 1.24, L.bottleTopY - 0.095, L.rNeckCollar * 0.92]
  ];
  const cordGeo = makeTaperedTube(charmCordPts, 0.004, 10, 6, { profile: 'round' });
  const cordMesh = makeMesh('lantern_charm_cord', cordGeo, matIron);
  animGroup.add(cordMesh);
  cordGeo.dispose();

  const tagGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052, 0.072, 0.010, 0.004, 2, 2.4));
  const tagMesh = markNamedPart(makeMesh('lantern_rune_tag', tagGeo, matTag));
  tagMesh.position.set(L.rNeckCollar * 1.26, L.bottleTopY - 0.125, L.rNeckCollar * 0.94);
  tagMesh.rotation.set(0.14, 0.65, 0.12);
  animGroup.add(tagMesh);
  tagGeo.dispose();

  const matTagDecal = makeCanvasDecal('mat_lantern_tag_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#E8D5B5';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#7D512D';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#5A3A22';
    ctx2d.font = 'bold 28px serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('FAY', w * 0.5, h * 0.44, w - 36);
    ctx2d.strokeStyle = '#C87846';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.68, 22, 0, Math.PI * 2);
    ctx2d.stroke();
  }, { width: 128, height: 176, roughness: 0.72, metalness: 0.05 });
  mountSurfaceDecal('lantern_tag_glyph', tagMesh, matTagDecal, [0.042, 0.058], {
    face: '+z',
    surfaceOffset: 0.0045,
    parent: tagMesh
  });

  // 6. Hinged Brass Lantern Cap, Cork Stopper & Bail Handle (lid_pivot)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.45, 0, 0] });
  const lidCenterZ = -L.lidHingeZ;

  const corkGeo = makeLatheProfile([
    [0, -L.corkH * 0.65],
    [L.rCorkBot, -L.corkH * 0.65],
    [L.rCorkTop, L.corkH * 0.35],
    [0, L.corkH * 0.35]
  ], 18);
  const corkMesh = markNamedPart(makeMesh('lantern_cork_stopper', corkGeo, matCork));
  corkMesh.position.set(0, 0, lidCenterZ);
  lidOffset.add(corkMesh);
  corkGeo.dispose();

  const capGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rCap, 0],
    [L.rCap * 1.04, 0.012],
    [L.rCap * 0.88, 0.028],
    [L.rCap * 0.76, 0.056],
    [L.rCap * 0.44, 0.080],
    [L.rCap * 0.24, L.capH],
    [0, L.capH]
  ], 24));
  const capMesh = markNamedPart(makeMesh('lantern_brass_cap', capGeo, matMetal));
  capMesh.position.set(0, 0.002, lidCenterZ);
  lidOffset.add(capMesh);
  capGeo.dispose();

  const ventFinGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012, 0.042, 0.020, 0.004, 1, 2.4));
  for (let vIdx = 0; vIdx < 6; vIdx++) {
    const ang = (vIdx / 6) * Math.PI * 2;
    const fin = makeMesh(`lantern_cap_fin_${vIdx + 1}`, ventFinGeo, matIron);
    fin.position.set(Math.sin(ang) * (L.rCap * 0.72), 0.044, lidCenterZ + Math.cos(ang) * (L.rCap * 0.72));
    fin.rotation.y = ang;
    lidOffset.add(fin);
  }
  ventFinGeo.dispose();

  const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.022, 0],
    [0.014, 0.014],
    [0.024, 0.028],
    [0.012, 0.044],
    [0, 0.048]
  ], 16));
  const finialMesh = markNamedPart(makeMesh('lantern_cap_finial', finialGeo, matMetal));
  finialMesh.position.set(0, L.capH - 0.006, lidCenterZ);
  lidOffset.add(finialMesh);
  finialGeo.dispose();

  const topRingGeo = new THREE.TorusGeometry(0.028, 0.0065, 10, 18);
  const topRing = markNamedPart(makeMesh('lantern_top_ring', topRingGeo, matMetal));
  topRing.position.set(0, L.capH + 0.056, lidCenterZ);
  lidOffset.add(topRing);
  topRingGeo.dispose();

  const bailPts = [
    [-L.rCap * 0.88, 0.016, lidCenterZ],
    [-L.rCap * 1.18, 0.095, lidCenterZ],
    [-L.rCap * 0.68, 0.168, lidCenterZ],
    [0, 0.186, lidCenterZ],
    [L.rCap * 0.68, 0.168, lidCenterZ],
    [L.rCap * 1.18, 0.095, lidCenterZ],
    [L.rCap * 0.88, 0.016, lidCenterZ]
  ];
  const bailGeo = makeTaperedTube(bailPts, 0.0085, 22, 10, { profile: 'round' });
  const bailMesh = markNamedPart(makeMesh('lantern_bail_handle', bailGeo, matIron));
  lidOffset.add(bailMesh);
  bailGeo.dispose();

  const bailLugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022, 0.024, 0.024, 0.006, 1, 2.4));
  for (const sgn of [-1, 1]) {
    const lug = makeMesh(`lantern_bail_lug_${sgn > 0 ? 'l' : 'r'}`, bailLugGeo, matMetal);
    lug.position.set(sgn * (L.rCap * 0.90), 0.018, lidCenterZ);
    lidOffset.add(lug);
  }
  bailLugGeo.dispose();

  // 7. Standard Sockets & Physics Collider
  addSocket('interior_socket', animGroup, [0, L.fairyY, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.capH + 0.084, lidCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_lantern_body',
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