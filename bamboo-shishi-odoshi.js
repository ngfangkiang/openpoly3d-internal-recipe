// Asset: bamboo_shishi_odoshi | Pack: feudal_japan | OpenPoly3D V1.0 Recipe
// Traditional Japanese bamboo deer-scarer water fountain with articulated rocking culm,
// carved granite tsukubai basin, kakehi feeder spout, striking stone, and optional ishidoro lantern.

export const meta = {
  id: 'bamboo_shishi_odoshi',
  name: 'Bamboo Shishi-Odoshi',
  pack: 'feudal_japan',
  archetype: 'nature_structure',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['garden_feature', 'kinetic_rocker', 'night_lantern', 'customizable_colorway'],
  sceneTags: ['feudal_japan', 'zen', 'bamboo', 'shishi_odoshi', 'fountain', 'garden', 'vinyl_chibi'],
  region: ['jp'],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Front Zen garden viewing edge along +Z for stepping stones or garden props',
    tile_center: 'Center of the carved granite water basin for floating blossoms or splash VFX',
    water_splash_fx: 'Basin water surface impact anchor for ripple or splash VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'fresh_bamboo',
      options: ['fresh_bamboo', 'aged_kyoto', 'autumn_temple']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    basinWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.95,
      min: 0.75,
      max: 1.20,
      step: 0.05
    },
    hasStoneLantern: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    tipAmount: {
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
      min: 0.75,
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Fresh Kyoto Garden',
      values: { colorway: 'fresh_bamboo', accentColor: '', basinWidth: 0.95, hasStoneLantern: true, tipAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Minimal Bamboo Spout',
      values: { colorway: 'aged_kyoto', accentColor: '', basinWidth: 0.75, hasStoneLantern: false, tipAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Autumn Shrine',
      values: { colorway: 'autumn_temple', accentColor: '', basinWidth: 1.20, hasStoneLantern: true, tipAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Moonlit Lantern Garden',
      values: { colorway: 'aged_kyoto', accentColor: '#FF9E2C', basinWidth: 1.00, hasStoneLantern: true, tipAmount: 0.3, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Tipping Basin Pour',
      values: { colorway: 'autumn_temple', accentColor: '#00E5FF', basinWidth: 1.05, hasStoneLantern: false, tipAmount: 0.8, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'japanese_stone_lantern',
    'zen_koi_pond_bridge',
    'bamboo_garden_fence',
    'japanese_maple_tree'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferWorldTerrainRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeTaperedTube, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['fresh_bamboo', 'aged_kyoto', 'autumn_temple'], 'fresh_bamboo');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const basinWidth = clamp(options.basinWidth, 0.75, 1.20, 0.95);
  const hasStoneLantern = options.hasStoneLantern !== undefined ? Boolean(options.hasStoneLantern) : true;
  const tipAmount = clamp(options.tipAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, basinWidth, hasStoneLantern, tipAmount, nightMode, scale: scaleVal
  });

  const roleProfile = inferWorldTerrainRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    fresh_bamboo: {
      bamboo: '#6EA84F', bambooNode: '#96BE6B', bambooAged: '#B89B5E',
      stone: '#7A828C', stoneDark: '#555C66', gravel: '#CFC8BC',
      moss: '#4F8F3E', twine: '#342B24', water: '#62C8DF', glow: '#FF9E2C'
    },
    aged_kyoto: {
      bamboo: '#A99254', bambooNode: '#C5B072', bambooAged: '#8E7442',
      stone: '#70777F', stoneDark: '#4D535B', gravel: '#C4BEB2',
      moss: '#437A3A', twine: '#2B241E', water: '#58B6CC', glow: '#FFB140'
    },
    autumn_temple: {
      bamboo: '#9A7C46', bambooNode: '#C2A35E', bambooAged: '#7C5D34',
      stone: '#6D6B70', stoneDark: '#4B4950', gravel: '#C9BFA8',
      moss: '#6A8334', twine: '#2E231D', water: '#6AC6D8', glow: '#FF842C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.fresh_bamboo;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const plinthW = (basinWidth + 0.28) * S;
  const plinthH = 0.11 * S;
  const plinthD = 1.18 * S;
  const bedTopY = plinthH - 0.018 * S;
  const pivotY = bedTopY + 0.34 * S;
  const pivotZ = -0.04 * S;
  const rTube = 0.044 * S;
  const rPost = 0.032 * S;
  const postHalfX = 0.105 * S;
  const basinZ = 0.33 * S;
  const rBasin = Math.min(0.22 * S, plinthW * 0.24);
  const basinH = 0.175 * S;
  const basinTopY = bedTopY + basinH;
  const spoutZ = -0.42 * S;
  const spoutY = bedTopY + 0.60 * S;
  const strikeZ = -0.34 * S;
  const strikeH = 0.184 * S;
  const lanternX = Math.min(plinthW * 0.5 - 0.165 * S, 0.36 * S);
  const lanternZ = -0.22 * S;
  const tiltRad = -0.34 + tipAmount * 0.76;

  const L = strictLayout({
    S, plinthW, plinthH, plinthD, bedTopY,
    pivotY, pivotZ, rTube, rPost, postHalfX,
    basinZ, rBasin, basinH, basinTopY,
    spoutZ, spoutY, strikeZ, strikeH,
    lanternX, lanternZ, tiltRad,
    smoothness: roleProfile.smoothness || 2.4
  });

  const matStone = makeMat('mat_shishi_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: 'subtle'
  });
  const matStoneDark = makeMat('mat_shishi_stone_dark', 'stone_mineral', {
    color: pal.stoneDark, roughness: 0.86, metalness: 0.03, weathering: 'subtle'
  });
  const matGravel = makeMat('mat_shishi_gravel', 'stone_mineral', {
    color: pal.gravel, roughness: 0.90, metalness: 0.01
  });
  const matBamboo = makeMat('mat_shishi_bamboo', 'wood_natural', {
    color: pal.bamboo, roughness: 0.52, metalness: 0.04
  });
  const matBambooNode = makeMat('mat_shishi_bamboo_node', 'secondary_trim', {
    color: pal.bambooNode, roughness: 0.64, metalness: 0.03
  });
  const matBambooFence = makeMat('mat_shishi_bamboo_fence', 'wood_natural', {
    color: pal.bambooAged, roughness: 0.68, metalness: 0.02
  });
  const matMoss = makeMat('mat_shishi_moss', 'primary_surface', {
    color: pal.moss, roughness: 0.86, metalness: 0.02, aoBottom: 0.55
  });
  const matTwine = makeMat('mat_shishi_twine', 'cloth_accent', {
    color: pal.twine, roughness: 0.84, metalness: 0.02, microKind: 'woven_basket'
  });
  const matIron = makeMat('mat_shishi_iron', 'metal_hardware', {
    color: '#3A4048', roughness: 0.30, metalness: 0.54, hdrMetalness: 0.88
  });
  const matWater = makeMat('mat_shishi_water', 'glass_clear', {
    color: pal.water, roughness: 0.10, metalness: 0.14,
    transparent: true, opacity: 0.84, depthWrite: false,
    emissive: pal.water, emissiveIntensity: nightMode ? 0.24 : 0.04,
    dayEmissive: pal.water, dayEmissiveIntensity: 0.04,
    nightEmissive: pal.water, nightEmissiveIntensity: 0.24
  });
  const matLanternGlow = makeMat('mat_shishi_lantern_glow', 'emissive_core', {
    color: glowHex, roughness: 0.18, metalness: 0.04,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.20,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.fresh_bamboo;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_shishi_stone) matByName.mat_shishi_stone.color.set(p.stone);
    if (matByName.mat_shishi_stone_dark) matByName.mat_shishi_stone_dark.color.set(p.stoneDark);
    if (matByName.mat_shishi_gravel) matByName.mat_shishi_gravel.color.set(p.gravel);
    if (matByName.mat_shishi_bamboo) matByName.mat_shishi_bamboo.color.set(p.bamboo);
    if (matByName.mat_shishi_bamboo_node) matByName.mat_shishi_bamboo_node.color.set(p.bambooNode);
    if (matByName.mat_shishi_bamboo_fence) matByName.mat_shishi_bamboo_fence.color.set(p.bambooAged);
    if (matByName.mat_shishi_moss) matByName.mat_shishi_moss.color.set(p.moss);
    if (matByName.mat_shishi_twine) matByName.mat_shishi_twine.color.set(p.twine);
    if (matByName.mat_shishi_water) {
      matByName.mat_shishi_water.color.set(p.water);
      setDayEmissive(matByName.mat_shishi_water, p.water, 0.04);
      setNightEmissive(matByName.mat_shishi_water, p.water, 0.24);
    }
    if (matByName.mat_shishi_lantern_glow) {
      matByName.mat_shishi_lantern_glow.color.set(gHex);
      setDayEmissive(matByName.mat_shishi_lantern_glow, gHex, 0.20);
      setNightEmissive(matByName.mat_shishi_lantern_glow, gHex, 1.55);
    }
  });

  // 1. Stepped Zen Garden Stone Plinth & Recessed Gravel Bed
  const plinthGeo = makeRecessedPanel(
    L.plinthW, L.plinthH, L.plinthD,
    0.075 * S, 0.026 * S, 0.018 * S, { upAxis: '+y' }
  );
  const plinthMesh = markNamedPart(makeMesh('garden_stone_plinth', plinthGeo, matStone));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const gravelBedGeo = makeRoundedBox(
    L.plinthW - 0.16 * S, 0.024 * S, L.plinthD - 0.16 * S,
    0.008 * S, 1, 2.5
  );
  const gravelBed = markNamedPart(makeMesh('zen_gravel_bed', gravelBedGeo, matGravel));
  gravelBed.position.set(0, L.bedTopY - 0.008 * S, 0);
  animGroup.add(gravelBed);
  gravelBedGeo.dispose();

  // Front carved emblem plaque with 512px East Asian Wadang motif
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.078 * S, 0.026 * S, 0.006 * S, 1, 2.6));
  const plaqueMesh = markNamedPart(makeMesh('plinth_front_plaque', plaqueGeo, matStoneDark));
  plaqueMesh.position.set(-L.plinthW * 0.28, L.plinthH * 0.5, L.plinthD * 0.5 + 0.008 * S);
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const matWadang = makeCanvasDecal('mat_shishi_wadang_decal', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'east_asian_wadang', {
      bgColor: '#3E434A', primaryColor: '#D4A24C', accentColor: '#8FB96B'
    });
  }, { width: 512, height: 512, roughness: 0.42, metalness: 0.18, clipCircle: true });
  mountSurfaceDecal('plinth_wadang_emblem', plaqueMesh, matWadang, [0.064 * S, 0.064 * S], {
    face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // 2. Carved Granite Tsukubai Water Basin + Water Surface + Bamboo Ladle
  const basinProfile = [
    [0, 0],
    [L.rBasin * 0.68, 0],
    [L.rBasin * 0.88, L.basinH * 0.25],
    [L.rBasin * 1.02, L.basinH * 0.68],
    [L.rBasin * 0.96, L.basinH * 0.96],
    [L.rBasin * 0.82, L.basinH],
    [L.rBasin * 0.72, L.basinH * 0.94],
    [L.rBasin * 0.66, L.basinH * 0.42],
    [L.rBasin * 0.48, L.basinH * 0.28],
    [0, L.basinH * 0.26]
  ];
  const basinGeo = makeLatheProfile(basinProfile, 18, [1.06, 1.0, 0.94], 38);
  const basinMesh = markNamedPart(makeMesh('tsukubai_stone_basin', basinGeo, matStone));
  basinMesh.position.set(0, L.bedTopY - 0.012 * S, L.basinZ);
  animGroup.add(basinMesh);
  basinGeo.dispose();

  const waterSurfaceGeo = makeLatheProfile([
    [0, 0],
    [L.rBasin * 0.70, 0],
    [L.rBasin * 0.72, 0.012 * S],
    [0, 0.014 * S]
  ], 18, [1.04, 1.0, 0.92]);
  const waterSurface = markNamedPart(makeMesh('basin_water_surface', waterSurfaceGeo, matWater, false));
  waterSurface.position.set(0, L.bedTopY + L.basinH * 0.76, L.basinZ);
  animGroup.add(waterSurface);
  waterSurfaceGeo.dispose();

  const rippleRingGeo = new THREE.TorusGeometry(L.rBasin * 0.34, 0.0055 * S, 6, 18);
  const rippleRing = makeMesh('basin_water_ripple', rippleRingGeo, matWater, false);
  rippleRing.rotation.x = Math.PI * 0.5;
  rippleRing.position.set(0, L.bedTopY + L.basinH * 0.835, L.basinZ - 0.01 * S);
  animGroup.add(rippleRing);
  rippleRingGeo.dispose();

  // Bamboo Ladle (Hishaku) resting across the basin rim
  const ladleCupGeo = makeLatheProfile([
    [0, 0], [0.024 * S, 0], [0.028 * S, 0.052 * S], [0.024 * S, 0.054 * S],
    [0.021 * S, 0.010 * S], [0, 0.008 * S]
  ], 12);
  const ladleCup = markNamedPart(makeMesh('hishaku_ladle_cup', ladleCupGeo, matBambooFence));
  ladleCup.position.set(-L.rBasin * 0.54, L.basinTopY - 0.012 * S, L.basinZ + L.rBasin * 0.42);
  ladleCup.rotation.set(0.14, 0.35, -0.18);
  animGroup.add(ladleCup);
  ladleCupGeo.dispose();

  const ladleHandleGeo = makeTaperedTube(
    [
      [-L.rBasin * 0.52, L.basinTopY + 0.018 * S, L.basinZ + L.rBasin * 0.42],
      [-L.rBasin * 0.02, L.basinTopY + 0.016 * S, L.basinZ + L.rBasin * 0.62],
      [L.rBasin * 0.58, L.basinTopY + 0.010 * S, L.basinZ + L.rBasin * 0.82]
    ],
    [0.008 * S, 0.007 * S, 0.006 * S], 8, 8
  );
  const ladleHandle = makeMesh('hishaku_ladle_handle', ladleHandleGeo, matBambooFence);
  animGroup.add(ladleHandle);
  ladleHandleGeo.dispose();

  // 3. Striking Stone (Kaku-ishi) beneath rear butt of rocking bamboo
  const strikeRaw = makeSmoothBlob(0.095 * S, {
    wSeg: 10, hSeg: 8, amp: 0.10, freq: 2.6, scaleX: 1.25, scaleY: 0.96, scaleZ: 1.05, seed: 19
  });
  const strikeGeo = bakeConvexEdgeHighlight(makeFaceted(strikeRaw), 0.14);
  const strikeStone = markNamedPart(makeMesh('kakuishi_striking_stone', strikeGeo, matStoneDark));
  strikeStone.position.set(0, L.bedTopY + L.strikeH * 0.48, L.strikeZ);
  animGroup.add(strikeStone);
  strikeGeo.dispose();

  // 4. Twin Bamboo Support Posts + Twine Lashings + Horizontal Axle
  const postProfile = [
    [0, 0],
    [L.rPost * 1.12, 0],
    [L.rPost * 1.04, 0.09 * S],
    [L.rPost * 1.14, 0.11 * S],
    [L.rPost * 0.98, 0.13 * S],
    [L.rPost * 0.96, 0.25 * S],
    [L.rPost * 1.10, 0.27 * S],
    [L.rPost * 0.94, 0.29 * S],
    [L.rPost * 0.92, 0.42 * S],
    [0, 0.425 * S]
  ];
  const postGeo = makeLatheProfile(postProfile, 12);
  const collarGeo = new THREE.TorusGeometry(L.rPost * 1.06, 0.009 * S, 6, 12);

  for (const [idx, sgn] of [[-1, -1], [1, 1]]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const post = markNamedPart(makeMesh(`shishi_support_post_${tag}`, postGeo, matBamboo));
    post.position.set(sgn * L.postHalfX, L.bedTopY - 0.015 * S, L.pivotZ);
    post.rotation.z = sgn * 0.025;
    animGroup.add(post);

    const wrap = makeMesh(`shishi_post_twine_${tag}`, collarGeo, matTwine);
    wrap.rotation.x = Math.PI * 0.5;
    wrap.position.set(sgn * L.postHalfX, L.pivotY - 0.045 * S, L.pivotZ);
    animGroup.add(wrap);

    const cap = makeMesh(`shishi_axle_cap_${tag}`, new THREE.SphereGeometry(0.014 * S, 8, 6), matIron);
    cap.position.set(sgn * (L.postHalfX + L.rPost * 1.05), L.pivotY, L.pivotZ);
    animGroup.add(cap);
  }
  postGeo.dispose();
  collarGeo.dispose();

  const axleSpan = (L.postHalfX + L.rPost * 1.08) * 2;
  const axleGeo = makeLatheProfile([
    [0, -axleSpan * 0.5],
    [0.011 * S, -axleSpan * 0.5],
    [0.012 * S, 0],
    [0.011 * S, axleSpan * 0.5],
    [0, axleSpan * 0.5]
  ], 10);
  const axleMesh = markNamedPart(makeMesh('shishi_pivot_axle', axleGeo, matBambooNode));
  axleMesh.rotation.z = -Math.PI * 0.5;
  axleMesh.position.set(0, L.pivotY, L.pivotZ);
  animGroup.add(axleMesh);
  axleGeo.dispose();

  // 5. Articulated Rocking Bamboo Tube (Zeroed Rest Pose Pivot -> Preview Tilt Offset)
  const rockerPivot = markNamedPart(mountPivotAtLocal('rocker_pivot', animGroup, [0, L.pivotY, L.pivotZ], {
    role: 'rocker_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-26, 32] },
    defaultOpenRatio: tipAmount
  }));
  const rockerOffset = makeOffsetGroup(rockerPivot, 'rocker_tilt_offset', { rot: [L.tiltRad, 0, 0] });

  const rockerProfile = [
    [0, -0.34 * S],
    [L.rTube * 0.96, -0.34 * S],
    [L.rTube * 1.04, -0.31 * S],
    [L.rTube * 0.98, -0.14 * S],
    [L.rTube * 1.12, -0.12 * S],
    [L.rTube * 0.98, -0.10 * S],
    [L.rTube * 1.00, 0.10 * S],
    [L.rTube * 1.13, 0.12 * S],
    [L.rTube * 0.98, 0.14 * S],
    [L.rTube * 0.96, 0.34 * S],
    [L.rTube * 0.78, 0.36 * S],
    [L.rTube * 0.74, 0.18 * S],
    [0, 0.16 * S]
  ];
  const rockerGeo = makeLatheProfile(rockerProfile, 16);
  const rockerMesh = markNamedPart(makeMesh('shishi_bamboo_rocker', rockerGeo, matBamboo));
  rockerMesh.rotation.x = Math.PI * 0.5;
  rockerOffset.add(rockerMesh);
  rockerGeo.dispose();

  // Diagonal beveled pouring lip scoop at +Z end of rocker
  const scoopGeo = makeTaperedTube(
    [[0, -0.012 * S, 0.30 * S], [0, -0.020 * S, 0.39 * S]],
    [L.rTube * 0.84, L.rTube * 0.62], 6, 10,
    { profile: 'd_trim', dFlat: 0.35, normalHint: [0, 1, 0] }
  );
  const scoopMesh = makeMesh('shishi_rocker_lip', scoopGeo, matBambooNode);
  rockerOffset.add(scoopMesh);
  scoopGeo.dispose();

  // Center twine band & rear node ring accent on rocker
  const bandGeo = new THREE.TorusGeometry(L.rTube * 1.04, 0.0085 * S, 6, 14);
  for (const [bi, bz] of [[1, -0.032 * S], [2, 0.032 * S]]) {
    const band = makeMesh(`shishi_rocker_bind_${bi}`, bandGeo, matTwine);
    band.position.set(0, 0, bz);
    rockerOffset.add(band);
  }
  bandGeo.dispose();

  // 6. Vertical Supply Standpipe & Horizontal Kakehi Water Spout (-Z)
  const standH = L.spoutY - L.bedTopY + 0.09 * S;
  const standGeo = makeLatheProfile([
    [0, 0],
    [0.044 * S, 0],
    [0.040 * S, standH * 0.28],
    [0.046 * S, standH * 0.31],
    [0.039 * S, standH * 0.34],
    [0.038 * S, standH * 0.64],
    [0.045 * S, standH * 0.67],
    [0.038 * S, standH * 0.70],
    [0.038 * S, standH],
    [0, standH + 0.004 * S]
  ], 14);
  const standMesh = markNamedPart(makeMesh('kakehi_supply_pipe', standGeo, matBamboo));
  standMesh.position.set(0, L.bedTopY - 0.015 * S, L.spoutZ);
  animGroup.add(standMesh);
  standGeo.dispose();

  const spoutLen = 0.66 * S;
  const spoutGeo = makeLatheProfile([
    [0, -0.04 * S],
    [0.025 * S, -0.04 * S],
    [0.024 * S, spoutLen * 0.42],
    [0.029 * S, spoutLen * 0.45],
    [0.023 * S, spoutLen * 0.48],
    [0.022 * S, spoutLen],
    [0.016 * S, spoutLen + 0.015 * S],
    [0.014 * S, spoutLen - 0.06 * S],
    [0, spoutLen - 0.07 * S]
  ], 12);
  const spoutMesh = markNamedPart(makeMesh('kakehi_feeder_spout', spoutGeo, matBamboo));
  spoutMesh.rotation.x = Math.PI * 0.5;
  spoutMesh.position.set(0, L.spoutY, L.spoutZ);
  animGroup.add(spoutMesh);
  spoutGeo.dispose();

  // Twine joint lashing binding spout to standpipe
  const jointTieGeo = new THREE.TorusGeometry(0.044 * S, 0.009 * S, 6, 12);
  const jointTie = makeMesh('kakehi_joint_lashing', jointTieGeo, matTwine);
  jointTie.rotation.y = Math.PI * 0.5;
  jointTie.position.set(0, L.spoutY, L.spoutZ + 0.012 * S);
  animGroup.add(jointTie);
  jointTieGeo.dispose();

  // Curved falling water stream from kakehi spout tip toward rocker mouth
  const spoutTipZ = L.spoutZ + spoutLen + 0.005 * S;
  const streamEndY = tipAmount > 0.45 ? (L.bedTopY + L.basinH * 0.78) : (L.pivotY + 0.08 * S);
  const streamGeo = makeTaperedTube(
    [
      [0, L.spoutY - 0.006 * S, spoutTipZ],
      [0, L.spoutY - 0.05 * S, spoutTipZ + 0.042 * S],
      [0, (L.spoutY + streamEndY) * 0.5, spoutTipZ + 0.068 * S],
      [0, streamEndY, spoutTipZ + 0.082 * S]
    ],
    [0.011 * S, 0.009 * S, 0.0075 * S, 0.009 * S], 10, 8
  );
  const waterStream = markNamedPart(makeMesh('kakehi_water_stream', streamGeo, matWater, false));
  animGroup.add(waterStream);
  streamGeo.dispose();

  // 7. Rear Takegaki Bamboo Palisade Screen (Back-3/4 Polish)
  const fenceZ = -L.plinthD * 0.5 + 0.115 * S;
  const fenceHalfSpan = L.plinthW * 0.38;
  const stakeGeo = makeLatheProfile([
    [0, 0], [0.022 * S, 0], [0.020 * S, 0.22 * S], [0.024 * S, 0.24 * S],
    [0.019 * S, 0.26 * S], [0.019 * S, 0.44 * S], [0, 0.445 * S]
  ], 10);
  const stakeCount = 5;
  for (let i = 0; i < stakeCount; i++) {
    const t = i / (stakeCount - 1);
    const sx = -fenceHalfSpan + t * fenceHalfSpan * 2;
    const hScale = 0.86 + 0.18 * Math.sin(t * Math.PI) + (rand() - 0.5) * 0.06;
    const stake = makeMesh(`takegaki_stake_${i + 1}`, stakeGeo, matBambooFence);
    stake.position.set(sx, L.bedTopY - 0.012 * S, fenceZ);
    stake.scale.set(1, hScale, 1);
    stake.rotation.z = (rand() - 0.5) * 0.04;
    animGroup.add(stake);
  }
  stakeGeo.dispose();

  const railGeo = makeRoundedBox(fenceHalfSpan * 2 + 0.08 * S, 0.028 * S, 0.032 * S, 0.008 * S, 1, 2.5);
  for (const [ri, ry] of [[1, L.bedTopY + 0.14 * S], [2, L.bedTopY + 0.32 * S]]) {
    const rail = makeMesh(`takegaki_rail_${ri}`, railGeo, matBambooFence);
    rail.position.set(0, ry, fenceZ + 0.018 * S);
    animGroup.add(rail);
  }
  railGeo.dispose();

  // 8. Asymmetric Moss Cushions & Smooth River Stones (Clamped Inside Plinth)
  const mossSpecs = [
    [-L.plinthW * 0.30, 0.08 * S, 0.11 * S, 1.35, 0.52, 1.15, 11],
    [L.plinthW * 0.28, 0.22 * S, 0.095 * S, 1.25, 0.48, 1.10, 23],
    [-L.plinthW * 0.24, -0.34 * S, 0.105 * S, 1.30, 0.55, 1.05, 37]
  ];
  for (const [mi, [mx, mz, mr, sx, sy, sz, mSeed]] of mossSpecs.entries()) {
    const mGeo = makeSmoothBlob(mr, { wSeg: 10, hSeg: 7, amp: 0.12, freq: 3.1, scaleX: sx, scaleY: sy, scaleZ: sz, seed: mSeed });
    const moss = makeMesh(`garden_moss_mound_${mi + 1}`, mGeo, matMoss);
    moss.position.set(mx, L.bedTopY + mr * sy * 0.42, mz);
    animGroup.add(moss);
    mGeo.dispose();
  }

  const rockSpecs = [
    [-L.plinthW * 0.27, 0.28 * S, 0.068 * S, 1.35, 0.62, 1.12, 5],
    [L.plinthW * 0.27, 0.36 * S, 0.056 * S, 1.20, 0.56, 1.04, 13],
    [-L.plinthW * 0.16, -0.18 * S, 0.052 * S, 1.18, 0.58, 0.96, 29]
  ];
  for (const [ri, [rx, rz, rr, sx, sy, sz, rSeed]] of rockSpecs.entries()) {
    const rRaw = makeSmoothBlob(rr, { wSeg: 9, hSeg: 7, amp: 0.11, freq: 2.4, scaleX: sx, scaleY: sy, scaleZ: sz, seed: rSeed });
    const rGeo = bakeConvexEdgeHighlight(makeFaceted(rRaw), 0.10);
    const rock = makeMesh(`garden_river_rock_${ri + 1}`, rGeo, ri % 2 === 0 ? matStoneDark : matStone);
    rock.position.set(rx, L.bedTopY + rr * sy * 0.45, rz);
    rock.rotation.y = (rand() - 0.5) * 0.8;
    animGroup.add(rock);
    rGeo.dispose();
  }

  // 9. Optional Asymmetric Miniature Stone Lantern (Ishidoro)
  if (hasStoneLantern) {
    const lx = L.lanternX;
    const lz = L.lanternZ;
    const pedH = 0.28 * S;
    const pedGeo = makeLatheProfile([
      [0, 0],
      [0.095 * S, 0],
      [0.088 * S, 0.045 * S],
      [0.052 * S, 0.08 * S],
      [0.044 * S, 0.20 * S],
      [0.082 * S, 0.245 * S],
      [0.092 * S, pedH],
      [0, pedH]
    ], 8);
    const pedMesh = markNamedPart(makeMesh('ishidoro_pedestal', pedGeo, matStone));
    pedMesh.position.set(lx, L.bedTopY - 0.012 * S, lz);
    animGroup.add(pedMesh);
    pedGeo.dispose();

    const fireY = L.bedTopY - 0.012 * S + pedH;
    const fireH = 0.115 * S;
    const coreGeo = makeRoundedBox(0.084 * S, fireH * 0.86, 0.084 * S, 0.010 * S, 1, 2.5);
    const fireCore = markNamedPart(makeMesh('ishidoro_firebox_glow', coreGeo, matLanternGlow, false));
    fireCore.position.set(lx, fireY + fireH * 0.5, lz);
    animGroup.add(fireCore);
    coreGeo.dispose();

    const mullionGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, fireH + 0.01 * S, 0.022 * S, 0.005 * S, 1, 2.5));
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const pil = makeMesh(`ishidoro_pillar_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, mullionGeo, matStoneDark);
        pil.position.set(lx + sx * 0.052 * S, fireY + fireH * 0.5, lz + sz * 0.052 * S);
        animGroup.add(pil);
      }
    }
    mullionGeo.dispose();

    const roofY = fireY + fireH - 0.008 * S;
    const capGeo = makeLatheProfile([
      [0, 0],
      [0.145 * S, 0.004 * S],
      [0.132 * S, 0.026 * S],
      [0.072 * S, 0.068 * S],
      [0.032 * S, 0.095 * S],
      [0.024 * S, 0.118 * S],
      [0.032 * S, 0.134 * S],
      [0, 0.165 * S]
    ], 8);
    const capMesh = markNamedPart(makeMesh('ishidoro_pagoda_cap', capGeo, matStone));
    capMesh.position.set(lx, roofY, lz);
    animGroup.add(capMesh);
    capGeo.dispose();
  }

  // 10. Strongly-Bound Sockets & Analytical Colliders
  addSocket('front_entry', animGroup, [0, L.plinthH, L.plinthD * 0.5 + 0.14 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('tile_center', animGroup, [0, L.basinTopY, L.basinZ], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('water_splash_fx', animGroup, [0, L.bedTopY + L.basinH * 0.84, L.basinZ], [0, 0, 0], {
    accepts: ['vfx_impact', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_shishi_odoshi_body',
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