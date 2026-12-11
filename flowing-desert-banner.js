// Asset: flowing_desert_banner | Pack: arid_desert | OpenPoly3D V1.0 Recipe
// Sculpted desert sandstone plinth, acacia mast, brass sun finial, skinned flowing cloth banner & ribbons, optional hanging lantern & cairn.
export const meta = {
  id: 'flowing_desert_banner',
  name: 'Flowing Desert Banner',
  pack: 'arid_desert',
  archetype: 'nature_structure',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.95,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'wind_animated_banner', 'night_beacon', 'customizable_colorway'],
  sceneTags: ['desert', 'arid', 'banner', 'flag', 'sandstone', 'nomad', 'outpost', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Sandstone apron in front of the banner plinth for small ground props or markers',
    roof_mount: 'Apex above the sun-crescent finial for status VFX, beacons, or bird perches',
    wall_mount: 'Secondary crossbar mount point for hanging charms or camp lanterns'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'sun_crimson',
      options: ['sun_crimson', 'oasis_turquoise', 'saffron_nomad']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    poleHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.8,
      min: 2.2,
      max: 3.6,
      step: 0.2
    },
    hasSideLanternAndCairn: {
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
      label: 'Sun Crimson Outpost Banner',
      values: { colorway: 'sun_crimson', accentColor: '', poleHeight: 2.8, hasSideLanternAndCairn: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Nomad Pennant',
      values: { colorway: 'saffron_nomad', accentColor: '', poleHeight: 2.2, hasSideLanternAndCairn: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Oasis Standard',
      values: { colorway: 'oasis_turquoise', accentColor: '', poleHeight: 3.6, hasSideLanternAndCairn: true, nightMode: false, scale: 1.2 }
    },
    night_or_state: {
      label: 'Lantern Lit Desert Beacon',
      values: { colorway: 'sun_crimson', accentColor: '#FF9E2C', poleHeight: 3.0, hasSideLanternAndCairn: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Tall Bare Oasis Banner',
      values: { colorway: 'oasis_turquoise', accentColor: '#00E5FF', poleHeight: 3.2, hasSideLanternAndCairn: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'sandstone_waystone_obelisk',
    'nomad_canvas_tent',
    'desert_oasis_palm',
    'brass_caravan_brazier'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferWorldTerrainRoleProfile, mountPivotAtLocal, registerJoint,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeBeveledExtrude,
    makeSubdividedSheet, makeTaperedTube, makeSmoothBlob, makeFaceted,
    makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    drawCivilizationMotif, bindAutoSkinByAxis, makeSkinnedTube,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['sun_crimson', 'oasis_turquoise', 'saffron_nomad'], 'sun_crimson');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const poleHeight = clamp(options.poleHeight, 2.2, 3.6, 2.8);
  const hasSideLanternAndCairn = options.hasSideLanternAndCairn !== undefined ? Boolean(options.hasSideLanternAndCairn) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, poleHeight, hasSideLanternAndCairn, nightMode, scale: scaleVal
  });

  inferWorldTerrainRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    sun_crimson: {
      cloth: '#C93B4B', trim: '#E8C170', sand: '#E2C285', stone: '#C99D6B',
      wood: '#7A4E2A', leather: '#5A3A22', brass: '#D4A24C', iron: '#3A414A', glow: '#FF9E2C'
    },
    oasis_turquoise: {
      cloth: '#1E8A8A', trim: '#F0CF82', sand: '#E6CA92', stone: '#C49A6C',
      wood: '#6E4726', leather: '#543520', brass: '#DCAD52', iron: '#363E47', glow: '#00E5FF'
    },
    saffron_nomad: {
      cloth: '#D9822B', trim: '#7E242E', sand: '#DFBC7E', stone: '#BF9160',
      wood: '#6B4223', leather: '#4E311C', brass: '#CFA048', iron: '#383E46', glow: '#FFAE34'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.sun_crimson;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const rPlinth = 0.64 * S;
  const plinthH = 0.14 * S;
  const pedW = 0.44 * S;
  const pedH = 0.34 * S;
  const pedD = 0.44 * S;
  const poleH = poleHeight * S;
  const rPoleBot = 0.054 * S;
  const rPoleTop = 0.036 * S;
  const crossbarY = poleH - 0.32 * S;
  const bannerW = 0.82 * S;
  const bannerH = clamp(poleHeight * 0.56, 1.15, 2.05, 1.56) * S;
  const crossbarHalfW = bannerW * 0.5 + 0.24 * S;
  const crossbarZ = rPoleTop + 0.055 * S;
  const finialBaseY = poleH;
  const L = strictLayout({
    S, rPlinth, plinthH, pedW, pedH, pedD, poleH, rPoleBot, rPoleTop,
    crossbarY, bannerW, bannerH, crossbarHalfW, crossbarZ, finialBaseY
  });

  const matSand = makeMat('mat_banner_sand', 'stone_mineral', { color: pal.sand, roughness: 0.90, metalness: 0.02 });
  const matStone = makeMat('mat_banner_stone', 'stone_mineral', { color: pal.stone, roughness: 0.86, metalness: 0.02 });
  const matWood = makeMat('mat_banner_wood', 'wood_natural', { color: pal.wood, roughness: 0.74, metalness: 0.03 });
  const matLeather = makeMat('mat_banner_leather', 'secondary_trim', { color: pal.leather, roughness: 0.70, metalness: 0.04, microKind: 'leather' });
  const matCloth = makeMat('mat_banner_cloth', 'cloth_accent', {
    color: pal.cloth, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold', side: THREE.DoubleSide
  });
  const matTrim = makeMat('mat_banner_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.76, metalness: 0.04, microKind: 'cloth_fold', side: THREE.DoubleSide
  });
  const matBrass = makeMat('mat_banner_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_banner_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matGlass = makeMat('mat_banner_glass', 'glass_clear', {
    color: '#F8E2B0', roughness: 0.12, metalness: 0.15,
    transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_banner_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.20,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.50,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.sun_crimson;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_banner_cloth) matByName.mat_banner_cloth.color.set(p.cloth);
    if (matByName.mat_banner_trim) matByName.mat_banner_trim.color.set(p.trim);
    if (matByName.mat_banner_sand) matByName.mat_banner_sand.color.set(p.sand);
    if (matByName.mat_banner_stone) matByName.mat_banner_stone.color.set(p.stone);
    if (matByName.mat_banner_brass) matByName.mat_banner_brass.color.set(p.brass);
    if (matByName.mat_banner_glow) {
      matByName.mat_banner_glow.color.set(gHex);
      setDayEmissive(matByName.mat_banner_glow, gHex, 0.20);
      setNightEmissive(matByName.mat_banner_glow, gHex, 1.50);
    }
  });

  // 1. Desert Sand Dune Plinth & Carved Sandstone Pedestal
  const plinthGeo = makeLatheProfile([
    [0, 0],
    [L.rPlinth * 0.96, 0],
    [L.rPlinth, L.plinthH * 0.32],
    [L.rPlinth * 0.92, L.plinthH * 0.78],
    [L.rPlinth * 0.68, L.plinthH],
    [0, L.plinthH * 1.04]
  ], 18);
  const plinthMesh = markNamedPart(makeMesh('banner_sand_plinth', plinthGeo, matSand));
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const pedBaseY = L.plinthH - 0.024 * S;
  const pedGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pedW, L.pedH, L.pedD, 0.036 * S, 2, 2.45, 0.84));
  const pedMesh = markNamedPart(makeMesh('banner_stone_pedestal', pedGeo, matStone));
  pedMesh.position.set(0, pedBaseY + L.pedH * 0.5, 0);
  animGroup.add(pedMesh);
  pedGeo.dispose();

  const pedCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pedW * 0.88, 0.064 * S, L.pedD * 0.88, 0.02 * S, 2, 2.5));
  const pedCap = makeMesh('banner_pedestal_cap', pedCapGeo, matStone);
  pedCap.position.set(0, pedBaseY + L.pedH + 0.022 * S, 0);
  animGroup.add(pedCap);
  pedCapGeo.dispose();

  const collarGeo = makeLatheProfile([
    [0, 0],
    [L.rPoleBot * 2.15, 0],
    [L.rPoleBot * 2.05, 0.045 * S],
    [L.rPoleBot * 1.48, 0.11 * S],
    [L.rPoleBot * 1.38, 0.17 * S],
    [0, 0.17 * S]
  ], 14);
  const collarMesh = markNamedPart(makeMesh('banner_brass_socket', collarGeo, matBrass));
  collarMesh.position.set(0, pedBaseY + L.pedH + 0.045 * S, 0);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const matPedPlaque = makeCanvasDecal('mat_banner_ped_plaque', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'arid_hieroglyph', {
      bgColor: '#7A5432', primaryColor: '#E8C170', accentColor: pal.cloth
    });
  }, { width: 512, height: 512, roughness: 0.48, metalness: 0.12 });
  mountSurfaceDecal('banner_pedestal_plaque', pedMesh, matPedPlaque, [0.22 * S, 0.22 * S], {
    face: '+z',
    surfaceOffset: 0.006 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // Grounding scatter rocks embedded on rear/side of sand plinth
  const rockBaseGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.11 * S, {
    wSeg: 8, hSeg: 6, amp: 0.16, freq: 2.6, scaleX: 1.25, scaleY: 0.72, scaleZ: 1.05, seed: 11
  })));
  for (const [ri, rx, rz, rs] of [[1, 0.34, -0.24, 1.05], [2, -0.30, -0.28, 0.85]]) {
    const rk = makeMesh(`banner_sand_rock_${ri}`, rockBaseGeo, matStone);
    rk.position.set(rx * S, L.plinthH * 0.72, rz * S);
    rk.scale.setScalar(rs);
    rk.rotation.set((rand() - 0.5) * 0.14, rand() * Math.PI, (rand() - 0.5) * 0.14);
    animGroup.add(rk);
  }
  rockBaseGeo.dispose();

  // 2. Sculpted Acacia Mast, Leather Wraps, Rear Brace & Sun-Crescent Finial
  const mastGeo = makeLatheProfile([
    [0, 0.08 * S],
    [L.rPoleBot, 0.08 * S],
    [L.rPoleBot * 0.94, L.poleH * 0.35],
    [L.rPoleBot * 0.82, L.poleH * 0.68],
    [L.rPoleTop, L.poleH],
    [0, L.poleH]
  ], 14);
  const mastMesh = markNamedPart(makeMesh('banner_main_mast', mastGeo, matWood));
  animGroup.add(mastMesh);
  mastGeo.dispose();

  // Rear structural timber brace (adds back_34 depth & silhouette)
  makeStrutBetween(
    'banner_rear_brace',
    [0, pedBaseY + L.pedH * 0.78, -L.pedD * 0.42],
    [0, pedBaseY + L.pedH + 0.56 * S, -L.rPoleBot * 0.5],
    [0.028 * S, 0.024 * S],
    matWood,
    { parent: animGroup, embed: 0.025 * S }
  );

  // Leather grip wraps & brass rings along mast
  const wrapGeo = makeLatheProfile([
    [0, 0],
    [L.rPoleBot * 1.16, 0],
    [L.rPoleBot * 1.22, 0.05 * S],
    [L.rPoleBot * 1.18, 0.12 * S],
    [L.rPoleBot * 1.12, 0.16 * S],
    [0, 0.16 * S]
  ], 12);
  for (const [wi, wy, sc] of [[1, pedBaseY + L.pedH + 0.34 * S, 1.0], [2, L.poleH * 0.58, 0.88]]) {
    const wrap = makeMesh(`banner_leather_wrap_${wi}`, wrapGeo, matLeather);
    wrap.position.set(0, wy, 0);
    wrap.scale.set(sc, 1, sc);
    animGroup.add(wrap);
  }
  wrapGeo.dispose();

  // Back-mounted coiled nomad rope on lower mast for back_34 storytelling
  const ropeCoil = makeMesh('banner_rear_rope_coil', new THREE.TorusGeometry(0.085 * S, 0.018 * S, 8, 16), matLeather);
  ropeCoil.position.set(0, pedBaseY + L.pedH + 0.44 * S, -(L.rPoleBot + 0.032 * S));
  ropeCoil.rotation.x = 0.18;
  animGroup.add(ropeCoil);

  // Apex Brass Sun-Crescent Finial
  const finialBaseGeo = makeLatheProfile([
    [0, 0],
    [L.rPoleTop * 1.42, 0],
    [L.rPoleTop * 1.65, 0.055 * S],
    [L.rPoleTop * 0.92, 0.11 * S],
    [L.rPoleTop * 1.15, 0.155 * S],
    [0, 0.175 * S]
  ], 14);
  const finialBase = markNamedPart(makeMesh('banner_finial_ferrule', finialBaseGeo, matBrass));
  finialBase.position.set(0, L.finialBaseY - 0.02 * S, 0);
  animGroup.add(finialBase);
  finialBaseGeo.dispose();

  const crescentPts = [
    [-0.12 * S, 0.16 * S], [-0.15 * S, 0.07 * S], [-0.10 * S, -0.02 * S],
    [0, -0.05 * S], [0.10 * S, -0.02 * S], [0.15 * S, 0.07 * S],
    [0.12 * S, 0.16 * S], [0.09 * S, 0.08 * S], [0.05 * S, 0.02 * S],
    [0, 0.005 * S], [-0.05 * S, 0.02 * S], [-0.09 * S, 0.08 * S]
  ];
  const crescentGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(crescentPts, 0.028 * S, 0.007 * S, {
    axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 2
  }));
  const crescentMesh = markNamedPart(makeMesh('banner_finial_crescent', crescentGeo, matBrass));
  crescentMesh.position.set(0, L.finialBaseY + 0.17 * S, 0);
  animGroup.add(crescentMesh);
  crescentGeo.dispose();

  const sunGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.052 * S, 0)));
  const sunGem = markNamedPart(makeMesh('banner_finial_sunstone', sunGemGeo, matGlow, false));
  sunGem.position.set(0, L.finialBaseY + 0.25 * S, 0);
  sunGem.scale.set(0.85, 1.18, 0.85);
  animGroup.add(sunGem);
  sunGemGeo.dispose();

  // 3. Crossbar, T-Bracket, End Finials & Top Header Medallion
  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.13 * S, L.rPoleTop * 2 + 0.12 * S, 0.018 * S, 2, 2.5));
  const bracketMesh = markNamedPart(makeMesh('banner_crossbar_bracket', bracketGeo, matIron));
  bracketMesh.position.set(0, L.crossbarY, L.crossbarZ * 0.45);
  animGroup.add(bracketMesh);
  bracketGeo.dispose();

  makeStrutBetween(
    'banner_crossbar_gusset',
    [0, L.crossbarY - 0.22 * S, L.rPoleTop * 0.6],
    [0, L.crossbarY - 0.01 * S, L.crossbarZ],
    0.018 * S,
    matIron,
    { parent: animGroup, embed: 0.02 * S }
  );

  const crossbarGeo = makeLatheProfile([
    [0, -L.crossbarHalfW],
    [0.026 * S, -L.crossbarHalfW],
    [0.032 * S, -L.crossbarHalfW * 0.35],
    [0.032 * S, L.crossbarHalfW * 0.35],
    [0.026 * S, L.crossbarHalfW],
    [0, L.crossbarHalfW]
  ], 12);
  const crossbarMesh = markNamedPart(makeMesh('banner_crossbar', crossbarGeo, matWood));
  crossbarMesh.rotation.z = -Math.PI * 0.5;
  crossbarMesh.position.set(0, L.crossbarY, L.crossbarZ);
  animGroup.add(crossbarMesh);
  crossbarGeo.dispose();

  const capFinialGeo = makeLatheProfile([
    [0, 0],
    [0.038 * S, 0],
    [0.044 * S, 0.035 * S],
    [0.024 * S, 0.075 * S],
    [0.034 * S, 0.10 * S],
    [0, 0.135 * S]
  ], 12);
  for (const sgn of [-1, 1]) {
    const endCap = makeMesh(`banner_crossbar_cap_${sgn > 0 ? 'l' : 'r'}`, capFinialGeo, matBrass);
    endCap.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    endCap.position.set(sgn * (L.crossbarHalfW - 0.01 * S), L.crossbarY, L.crossbarZ);
    animGroup.add(endCap);
  }
  capFinialGeo.dispose();

  // Brass suspension rings & rivets
  const ringGeo = new THREE.TorusGeometry(0.036 * S, 0.009 * S, 8, 12);
  const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
  for (const rx of [-L.bannerW * 0.42, -L.bannerW * 0.16, L.bannerW * 0.16, L.bannerW * 0.42]) {
    const ring = makeMesh(`banner_hang_ring_${rx > 0 ? 'l' : 'r'}_${Math.round(Math.abs(rx) * 100)}`, ringGeo, matBrass);
    ring.rotation.y = Math.PI * 0.5;
    ring.position.set(rx, L.crossbarY - 0.015 * S, L.crossbarZ);
    animGroup.add(ring);
  }
  for (const [rvIdx, rx, ry] of [[1, -0.042, 0.032], [2, 0.042, 0.032], [3, -0.042, -0.032], [4, 0.042, -0.032]]) {
    const rv = makeMesh(`banner_bracket_rivet_${rvIdx}`, rivetGeo, matBrass);
    rv.position.set(rx * S, L.crossbarY + ry * S, L.crossbarZ + 0.042 * S);
    animGroup.add(rv);
  }
  ringGeo.dispose();
  rivetGeo.dispose();

  // Rigid top header bar & circular gilded sun-crest medallion
  const headerBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bannerW + 0.04 * S, 0.068 * S, 0.032 * S, 0.01 * S, 1, 2.6));
  const headerBar = markNamedPart(makeMesh('banner_cloth_header', headerBarGeo, matTrim));
  headerBar.position.set(0, L.crossbarY - 0.052 * S, L.crossbarZ);
  animGroup.add(headerBar);
  headerBarGeo.dispose();

  const medallionGeo = makeLatheProfile([
    [0, -0.014 * S],
    [0.095 * S, -0.014 * S],
    [0.105 * S, 0],
    [0.092 * S, 0.016 * S],
    [0, 0.016 * S]
  ], 18);
  const medallionMesh = markNamedPart(makeMesh('banner_sun_medallion', medallionGeo, matBrass));
  medallionMesh.rotation.x = Math.PI * 0.5;
  medallionMesh.position.set(0, L.crossbarY - 0.052 * S, L.crossbarZ + 0.016 * S);
  animGroup.add(medallionMesh);
  medallionGeo.dispose();

  const matSunDecal = makeCanvasDecal('mat_banner_sun_decal', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'desert_sunburst', {
      bgColor: pal.cloth, primaryColor: '#F2CA6B', accentColor: pal.glow
    });
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.32, metalness: 0.25 });
  mountSurfaceDecal('banner_medallion_crest', medallionMesh, matSunDecal, [0.16 * S, 0.16 * S], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  // 4. Flowing Skinned Banner Cloth & Wind Streamers (flag_* hierarchy)
  const flagPivot = markNamedPart(mountPivotAtLocal('flag_pivot', animGroup, [0, L.crossbarY - 0.072 * S, L.crossbarZ], {
    role: 'cloth_root',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x', 'z'],
    limitsDeg: { x: [-16, 32], z: [-18, 18] },
    idleMotion: { swayAmpDeg: 7, swayHz: 0.65 }
  }));

  const clothGeo = makeSubdividedSheet(L.bannerW, L.bannerH, 0.016 * S, {
    segX: 10,
    segY: 16,
    topWidthRatio: 1.0,
    bottomWidthRatio: 0.76,
    curveZ: 0.20 * S,
    slopeZ: 0.14 * S,
    wrapCurvX: 0.38,
    pleatAmp: 0.024 * S,
    pleatCount: 3,
    centered: true
  });
  clothGeo.computeBoundingBox();
  clothGeo.translate(0, -clothGeo.boundingBox.max.y, 0);

  const flagRig = bindAutoSkinByAxis('banner_cloth_main', clothGeo, matCloth, {
    boneCount: 4,
    bonePrefix: 'flag',
    axis: 'y',
    invert: true,
    pinRoot: true,
    parent: flagPivot,
    shadow: true
  });
  flagRig.mesh.receiveShadow = false;
  clothGeo.dispose();

  for (let i = 1; i < flagRig.bones.length; i++) {
    registerJoint(flagRig.bones[i], {
      role: 'cloth_chain',
      kind: 'skinned_bone',
      order: 'XYZ',
      axes: ['x', 'z'],
      limitsDeg: { x: [-18, 28], z: [-16, 16] }
    });
  }

  // Sculpted brass-and-thread tassels attached to flagRig.tipBone
  const tasselGeo = makeLatheProfile([
    [0, -0.14 * S],
    [0.028 * S, -0.13 * S],
    [0.018 * S, -0.045 * S],
    [0.024 * S, -0.022 * S],
    [0.014 * S, 0.01 * S],
    [0, 0.01 * S]
  ], 10);
  const tipPos = flagRig.tipLocalPos || [0, -0.25 * S, 0];
  for (const [ti, tx, ty] of [[1, -L.bannerW * 0.30, 0.01 * S], [2, 0, -0.015 * S], [3, L.bannerW * 0.30, 0.01 * S]]) {
    const tassel = makeMesh(`banner_hem_tassel_${ti}`, tasselGeo, matTrim);
    tassel.position.set(tipPos[0] + tx, tipPos[1] + ty, tipPos[2]);
    flagRig.tipBone.add(tassel);
  }
  tasselGeo.dispose();

  // Flowing twin side wind-ribbons streaming off crossbar ends
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const rPts = [
      [sgn * (L.crossbarHalfW - 0.08 * S), 0.05 * S, 0],
      [sgn * (L.crossbarHalfW - 0.02 * S), -L.bannerH * 0.22, 0.09 * S],
      [sgn * (L.crossbarHalfW + 0.04 * S), -L.bannerH * 0.46, 0.18 * S],
      [sgn * (L.crossbarHalfW + 0.02 * S), -L.bannerH * 0.68, 0.28 * S]
    ];
    const ribRig = makeSkinnedTube(`banner_ribbon_${tag}`, rPts, [0.032 * S, 0.036 * S, 0.028 * S, 0.012 * S], matTrim, {
      boneCount: 3,
      bonePrefix: `flag_ribbon_${tag}`,
      parent: flagPivot,
      pinRoot: true,
      profile: 'ribbon',
      aspect: 0.26,
      normalHint: [0, 0, 1],
      tubularSeg: 14,
      radialSeg: 6
    });
    ribRig.mesh.receiveShadow = false;
  }

  // 5. Optional Hero Asymmetry: Hanging Desert Brass Lantern + Wayfinder Cairn & Guy-Rope Stake
  if (hasSideLanternAndCairn) {
    const lanX = L.crossbarHalfW - 0.04 * S;
    const lanTopY = L.crossbarY - 0.26 * S;
    const lanH = 0.26 * S;
    const rLantern = 0.088 * S;

    makeStrutBetween(
      'banner_lantern_chain',
      [lanX, L.crossbarY - 0.01 * S, L.crossbarZ],
      [lanX, lanTopY + 0.02 * S, L.crossbarZ],
      0.010 * S,
      matIron,
      { parent: animGroup, embed: 0.015 * S }
    );

    const lanCapGeo = makeLatheProfile([
      [0, 0],
      [rLantern * 1.18, 0],
      [rLantern * 0.92, 0.045 * S],
      [rLantern * 0.35, 0.095 * S],
      [0, 0.115 * S]
    ], 8);
    const lanCap = markNamedPart(makeMesh('banner_lantern_cap', lanCapGeo, matBrass));
    lanCap.position.set(lanX, lanTopY - 0.09 * S, L.crossbarZ);
    animGroup.add(lanCap);
    lanCapGeo.dispose();

    const lanBaseGeo = makeLatheProfile([
      [0, -0.055 * S],
      [rLantern * 0.36, -0.025 * S],
      [rLantern * 1.10, 0],
      [rLantern * 0.96, 0.036 * S],
      [0, 0.036 * S]
    ], 8);
    const lanBase = makeMesh('banner_lantern_base', lanBaseGeo, matBrass);
    lanBase.position.set(lanX, lanTopY - 0.09 * S - lanH, L.crossbarZ);
    animGroup.add(lanBase);
    lanBaseGeo.dispose();

    const lanGlassGeo = makeLatheProfile([
      [0, 0],
      [rLantern * 0.84, 0],
      [rLantern * 0.94, lanH * 0.55],
      [rLantern * 0.82, lanH],
      [0, lanH]
    ], 8);
    const lanGlass = makeMesh('banner_lantern_glass', lanGlassGeo, matGlass, false);
    lanGlass.position.set(lanX, lanTopY - 0.09 * S - lanH + 0.02 * S, L.crossbarZ);
    animGroup.add(lanGlass);
    lanGlassGeo.dispose();

    const lanFlameGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.042 * S, 0)));
    const lanFlame = markNamedPart(makeMesh('banner_lantern_flame', lanFlameGeo, matGlow, false));
    lanFlame.position.set(lanX, lanTopY - 0.09 * S - lanH * 0.48, L.crossbarZ);
    lanFlame.scale.set(0.78, 1.32, 0.78);
    animGroup.add(lanFlame);
    lanFlameGeo.dispose();

    for (let k = 0; k < 4; k++) {
      const a = (k / 4) * Math.PI * 2 + Math.PI * 0.25;
      const sx = lanX + Math.cos(a) * rLantern * 0.96;
      const sz = L.crossbarZ + Math.sin(a) * rLantern * 0.96;
      makeStrutBetween(
        `banner_lantern_bar_${k + 1}`,
        [sx, lanTopY - 0.09 * S - lanH + 0.02 * S, sz],
        [sx, lanTopY - 0.09 * S + 0.01 * S, sz],
        0.008 * S,
        matBrass,
        { parent: animGroup, embed: 0.012 * S }
      );
    }

    // Stacked 3-stone desert wayfinder cairn on -X side of plinth (strictly inside plinth radius)
    const cairnX = -0.34 * S;
    const cairnZ = 0.20 * S;
    for (const [ci, rad, cy, sx, sy, sz] of [
      [1, 0.13 * S, L.plinthH + 0.03 * S, 1.20, 0.68, 1.10],
      [2, 0.095 * S, L.plinthH + 0.13 * S, 1.12, 0.66, 1.04],
      [3, 0.065 * S, L.plinthH + 0.21 * S, 1.05, 0.72, 0.98]
    ]) {
      const cGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(rad, {
        wSeg: 8, hSeg: 6, amp: 0.14, freq: 2.8, scaleX: sx, scaleY: sy, scaleZ: sz, seed: 20 + ci
      })));
      const cMesh = makeMesh(`banner_cairn_stone_${ci}`, cGeo, matStone);
      cMesh.position.set(cairnX + (ci - 2) * 0.012 * S, cy, cairnZ);
      cMesh.rotation.set((rand() - 0.5) * 0.12, ci * 0.9, (rand() - 0.5) * 0.12);
      animGroup.add(cMesh);
      cGeo.dispose();
    }

    // Tilted wooden guy-stake & taut leather guy-rope on +X side of plinth
    const pegX = 0.42 * S;
    const pegZ = 0.14 * S;
    const pegGeo = makeLatheProfile([
      [0, 0],
      [0.022 * S, 0],
      [0.028 * S, 0.18 * S],
      [0.024 * S, 0.22 * S],
      [0, 0.23 * S]
    ], 8);
    const pegMesh = markNamedPart(makeMesh('banner_guy_stake', pegGeo, matWood));
    pegMesh.position.set(pegX, L.plinthH * 0.52, pegZ);
    pegMesh.rotation.z = -0.32;
    animGroup.add(pegMesh);
    pegGeo.dispose();

    makeStrutBetween(
      'banner_guy_rope',
      [pegX + 0.03 * S, L.plinthH * 0.52 + 0.15 * S, pegZ],
      [L.rPoleBot * 0.85, L.poleH * 0.58 + 0.08 * S, 0],
      0.008 * S,
      matLeather,
      { parent: animGroup, embed: 0.015 * S }
    );
  }

  // 6. Standard Sockets & Analytical Colliders
  addSocket('front_entry', animGroup, [0, L.plinthH, L.rPlinth * 0.68], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('roof_mount', animGroup, [0, L.finialBaseY + 0.34 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('wall_mount', animGroup, [-L.crossbarHalfW * 0.72, L.crossbarY - 0.04 * S, L.crossbarZ], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(plinthMesh, {
    name: 'col_banner_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'terrain'
  });
  addAutoCollider(mastMesh, {
    name: 'col_banner_mast',
    type: 'capsule',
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