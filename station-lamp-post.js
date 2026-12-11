// Asset: station_lamp_post | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Heritage railway platform lamp post with optional twin lanterns & hanging station signboard.

export const meta = {
  id: 'station_lamp_post',
  name: 'Station Lamp Post',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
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
  affordances: ['placeable_floor', 'light_source', 'environmental_signage', 'customizable_colorway'],
  sceneTags: ['station', 'railway', 'lamp', 'post', 'lantern', 'street', 'signage', 'lighting'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Crown finial apex for perched birds, snow caps, or status signifiers',
    slot_1: 'Mid-shaft bracket hook for hanging flower baskets, timetables, or banners',
    slot_2: 'Primary lantern luminaire anchor for warm glow or moth swarm VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'heritage_green',
      options: ['heritage_green', 'victorian_iron', 'brass_express']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    postHeight: {
      type: 'number',
      group: 'proportion',
      default: 3.2,
      min: 2.4,
      max: 4.0,
      step: 0.2
    },
    lanternCount: {
      type: 'select',
      group: 'structure',
      default: 'double',
      options: ['single', 'double']
    },
    hasPlatformSign: {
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
      label: 'Heritage Twin Station Lamp',
      values: { colorway: 'heritage_green', accentColor: '', postHeight: 3.2, lanternCount: 'double', hasPlatformSign: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Platform Single Lamp',
      values: { colorway: 'victorian_iron', accentColor: '', postHeight: 2.4, lanternCount: 'single', hasPlatformSign: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Express Concourse Lamp',
      values: { colorway: 'brass_express', accentColor: '', postHeight: 4.0, lanternCount: 'double', hasPlatformSign: true, nightMode: false, scale: 1.2 }
    },
    night_or_state: {
      label: 'Nightfall Glowing Station Lamp',
      values: { colorway: 'heritage_green', accentColor: '#FFB347', postHeight: 3.4, lanternCount: 'double', hasPlatformSign: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Single Lantern Signpost',
      values: { colorway: 'victorian_iron', accentColor: '#00E5FF', postHeight: 3.0, lanternCount: 'single', hasPlatformSign: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'railway_platform_bench',
    'station_departure_board',
    'vintage_wall_lantern',
    'cast_iron_ticket_kiosk'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['heritage_green', 'victorian_iron', 'brass_express'], 'heritage_green');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const postHeight = clamp(options.postHeight, 2.4, 4.0, 3.2);
  const lanternCount = pick(options.lanternCount, ['single', 'double'], 'double');
  const hasPlatformSign = options.hasPlatformSign !== undefined ? Boolean(options.hasPlatformSign) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, postHeight, lanternCount, hasPlatformSign, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: 'interactive_prop',
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    heritage_green: { post: '#2B4C3F', trim: '#232B2E', brass: '#D4A24C', stone: '#7C838C', signBg: '#F4EDE0', signAccent: '#1F4B3B', glow: '#FFAE42' },
    victorian_iron: { post: '#343B44', trim: '#22262C', brass: '#C89B4B', stone: '#6E7580', signBg: '#EFECE6', signAccent: '#2A3340', glow: '#FFB85C' },
    brass_express:  { post: '#2A3D52', trim: '#3D2B1F', brass: '#E2B14C', stone: '#8B8275', signBg: '#FFF6E5', signAccent: '#7A2828', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.heritage_green;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const totalH = postHeight * S;
  const plinthH = 0.16 * S;
  const rPlinth = 0.27 * S;
  const pedestalH = 0.62 * S;
  const pedestalTopY = plinthH + pedestalH;
  const rPedestalBot = 0.19 * S;
  const rPedestalTop = 0.105 * S;
  const capitalY = totalH - (lanternCount === 'double' ? 0.56 : 0.62) * S;
  const rShaftBot = 0.082 * S;
  const rShaftTop = 0.052 * S;
  const ladderBarY = capitalY - 0.24 * S;
  const ladderBarHalfW = 0.24 * S;
  const armSpanX = 0.44 * S;
  const lanternBaseY = lanternCount === 'double' ? capitalY + 0.10 * S : capitalY + 0.06 * S;
  const lanternScale = lanternCount === 'double' ? 0.92 * S : 1.08 * S;
  const signArmY = Math.min(capitalY - 0.52 * S, Math.max(pedestalTopY + 0.85 * S, totalH * 0.65));
  const signW = 0.56 * S;
  const signH = 0.22 * S;
  const signD = 0.036 * S;
  const signArmLen = 0.72 * S;
  const signCenterX = 0.40 * S;
  const signCenterY = signArmY - 0.21 * S;
  const hookY = pedestalTopY + (capitalY - pedestalTopY) * 0.48;

  const L = strictLayout({
    S, totalH, plinthH, rPlinth, pedestalH, pedestalTopY,
    rPedestalBot, rPedestalTop, capitalY, rShaftBot, rShaftTop,
    ladderBarY, ladderBarHalfW, armSpanX, lanternBaseY, lanternScale,
    signArmY, signW, signH, signD, signArmLen, signCenterX, signCenterY, hookY
  });

  const matStone = makeMat('mat_lamp_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
  });
  const matPost = makeMat('mat_lamp_post', 'primary_surface', {
    color: pal.post, roughness: 0.44, metalness: 0.36, hdrMetalness: 0.64,
    microTexture: true, microKind: 'metal', weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_lamp_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84,
    microTexture: true, microKind: 'metal'
  });
  const matBrass = makeMat('mat_lamp_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matGlass = makeMat('mat_lamp_glass', 'glass_clear', {
    color: '#D8F1FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.38, depthWrite: false, side: THREE.FrontSide,
    renderOrder: 6
  });
  const matCore = makeMat('mat_lamp_core', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.06,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.heritage_green;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_lamp_stone) matByName.mat_lamp_stone.color.set(p.stone);
    if (matByName.mat_lamp_post) matByName.mat_lamp_post.color.set(p.post);
    if (matByName.mat_lamp_trim) matByName.mat_lamp_trim.color.set(p.trim);
    if (matByName.mat_lamp_brass) matByName.mat_lamp_brass.color.set(p.brass);
    if (matByName.mat_lamp_core) {
      matByName.mat_lamp_core.color.set(gHex);
      setDayEmissive(matByName.mat_lamp_core, gHex, 0.16);
      setNightEmissive(matByName.mat_lamp_core, gHex, 1.65);
    }
  });

  // 1. Octagonal Stepped Stone Plinth & Anchor Bolts
  const plinthPts = [
    [0, 0],
    [L.rPlinth, 0],
    [L.rPlinth, L.plinthH * 0.58],
    [L.rPlinth * 0.88, L.plinthH * 0.80],
    [L.rPlinth * 0.82, L.plinthH],
    [0, L.plinthH]
  ];
  const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile(plinthPts, 8, null, 45));
  const plinthMesh = markNamedPart(makeMesh('lamp_stone_plinth', plinthGeo, matStone));
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const boltGeo = new THREE.SphereGeometry(0.017 * S, 8, 6);
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) / 2 + Math.PI / 4;
    const bolt = makeMesh(`plinth_anchor_bolt_${i + 1}`, boltGeo, matBrass);
    bolt.position.set(Math.cos(ang) * L.rPlinth * 0.78, L.plinthH + 0.008 * S, Math.sin(ang) * L.rPlinth * 0.78);
    bolt.scale.set(1, 0.65, 1);
    animGroup.add(bolt);
  }
  boltGeo.dispose();

  // 2. Sculpted Victorian Cast-Iron Pedestal & Rear Electrical Access Hatch
  const pedStart = L.plinthH - 0.015 * S;
  const pedPts = [
    [0, pedStart],
    [L.rPedestalBot * 1.08, pedStart],
    [L.rPedestalBot * 1.08, pedStart + 0.05 * S],
    [L.rPedestalBot * 0.94, pedStart + 0.11 * S],
    [L.rPedestalBot * 0.86, pedStart + L.pedestalH * 0.42],
    [L.rPedestalBot * 0.72, pedStart + L.pedestalH * 0.78],
    [L.rPedestalTop * 1.24, pedStart + L.pedestalH * 0.88],
    [L.rPedestalTop * 1.04, L.pedestalTopY],
    [0, L.pedestalTopY]
  ];
  const pedGeo = bakeConvexEdgeHighlight(makeLatheProfile(pedPts, lodSeg(12, 8), null, 38));
  const pedMesh = markNamedPart(makeMesh('lamp_iron_pedestal', pedGeo, matPost));
  animGroup.add(pedMesh);
  pedGeo.dispose();

  const collarGeo = new THREE.TorusGeometry(L.rPedestalTop * 1.12, 0.018 * S, 8, lodSeg(16, 10));
  const pedCollar = makeMesh('pedestal_brass_collar', collarGeo, matBrass);
  pedCollar.rotation.x = Math.PI / 2;
  pedCollar.position.set(0, L.pedestalTopY - 0.02 * S, 0);
  animGroup.add(pedCollar);
  collarGeo.dispose();

  // Rear (-Z) recessed service access hatch for 360-degree / back_34 detail
  const hatchGeo = makeRecessedPanel(0.11 * S, 0.24 * S, 0.042 * S, 0.018 * S, 0.014 * S, 0.006 * S, { upAxis: '-z' });
  const hatchMesh = markNamedPart(makeMesh('pedestal_service_hatch', hatchGeo, matTrim));
  hatchMesh.position.set(0, L.plinthH + L.pedestalH * 0.44, -(L.rPedestalBot * 0.80));
  animGroup.add(hatchMesh);
  hatchGeo.dispose();

  const latchGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
  const hatchLatch = makeMesh('pedestal_hatch_latch', latchGeo, matBrass);
  hatchLatch.position.set(0.025 * S, L.plinthH + L.pedestalH * 0.44, -(L.rPedestalBot * 0.80 + 0.024 * S));
  animGroup.add(hatchLatch);
  latchGeo.dispose();

  // 3. Tapered Main Column Shaft, Astragal Rings & Ladder Rest Crossbar
  const shaftStart = L.pedestalTopY - 0.02 * S;
  const shaftMidY = shaftStart + (L.capitalY - shaftStart) * 0.48;
  const shaftPts = [
    [0, shaftStart],
    [L.rShaftBot, shaftStart],
    [L.rShaftBot * 0.86, shaftMidY - 0.04 * S],
    [L.rShaftBot * 0.96, shaftMidY],
    [L.rShaftBot * 0.84, shaftMidY + 0.04 * S],
    [L.rShaftTop * 1.06, L.capitalY - 0.08 * S],
    [L.rShaftTop * 1.24, L.capitalY - 0.03 * S],
    [L.rShaftTop * 1.02, L.capitalY + 0.02 * S],
    [0, L.capitalY + 0.02 * S]
  ];
  const shaftGeo = makeLatheProfile(shaftPts, lodSeg(14, 10), null, 34);
  const shaftMesh = markNamedPart(makeMesh('lamp_main_shaft', shaftGeo, matPost));
  animGroup.add(shaftMesh);
  shaftGeo.dispose();

  const midRingGeo = new THREE.TorusGeometry(L.rShaftBot * 0.95, 0.014 * S, 8, lodSeg(14, 10));
  const midRing = makeMesh('shaft_astragal_ring', midRingGeo, matBrass);
  midRing.rotation.x = Math.PI / 2;
  midRing.position.set(0, shaftMidY, 0);
  animGroup.add(midRing);
  midRingGeo.dispose();

  // Front (+Z) circular platform number medallion on shaft
  const badgeRadius = 0.056 * S;
  const badgePts = [
    [0, -0.012 * S],
    [badgeRadius, -0.012 * S],
    [badgeRadius * 1.05, 0.0],
    [badgeRadius * 0.96, 0.014 * S],
    [0, 0.014 * S]
  ];
  const badgeGeo = bakeConvexEdgeHighlight(makeLatheProfile(badgePts, 14, null, 40));
  const badgeMesh = markNamedPart(makeMesh('station_number_badge', badgeGeo, matBrass));
  badgeMesh.rotation.x = Math.PI / 2;
  badgeMesh.position.set(0, L.pedestalTopY + 0.24 * S, L.rShaftBot * 0.92);
  animGroup.add(badgeMesh);
  badgeGeo.dispose();

  const matBadgeDecal = makeCanvasDecal('mat_station_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.signAccent;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = pal.signBg;
    ctx2d.font = 'bold 54px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('P1', w * 0.5, h * 0.52, w * 0.68);
  }, { width: 128, height: 128, clipCircle: true, roughness: 0.38, metalness: 0.12 });

  mountSurfaceDecal('station_badge_face', badgeMesh, matBadgeDecal, [badgeRadius * 1.65, badgeRadius * 1.65], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  // Classic railway ladder rest bar with brass end knobs
  const ladderGeo = makeTaperedTube(
    [[-L.ladderBarHalfW, L.ladderBarY, 0], [0, L.ladderBarY, 0], [L.ladderBarHalfW, L.ladderBarY, 0]],
    [0.016 * S, 0.022 * S, 0.016 * S],
    10, 8
  );
  const ladderBar = markNamedPart(makeMesh('lamp_ladder_bar', ladderGeo, matTrim));
  animGroup.add(ladderBar);
  ladderGeo.dispose();

  const knobGeo = new THREE.SphereGeometry(0.024 * S, 8, 6);
  for (const [kIdx, sx] of [[-1, -1], [1, 1]]) {
    const knob = makeMesh(`ladder_knob_${kIdx < 0 ? 'l' : 'r'}`, knobGeo, matBrass);
    knob.position.set(sx * L.ladderBarHalfW, L.ladderBarY, 0);
    animGroup.add(knob);
  }
  knobGeo.dispose();

  // Mid-shaft hook on -X side for slot_1
  const hookGeo = makeTaperedTube(
    [
      [-(L.rShaftBot * 0.6), L.hookY, 0],
      [-(L.rShaftBot + 0.08 * S), L.hookY + 0.02 * S, 0],
      [-(L.rShaftBot + 0.14 * S), L.hookY - 0.02 * S, 0],
      [-(L.rShaftBot + 0.11 * S), L.hookY - 0.06 * S, 0]
    ],
    [0.014 * S, 0.012 * S, 0.011 * S, 0.009 * S],
    10, 6
  );
  const hookMesh = markNamedPart(makeMesh('shaft_basket_hook', hookGeo, matTrim));
  animGroup.add(hookMesh);
  hookGeo.dispose();

  // 4. Flared Lotus Capital
  const capPts = [
    [0, L.capitalY - 0.02 * S],
    [L.rShaftTop * 1.15, L.capitalY - 0.02 * S],
    [L.rShaftTop * 1.85, L.capitalY + 0.05 * S],
    [L.rShaftTop * 2.05, L.capitalY + 0.11 * S],
    [L.rShaftTop * 1.35, L.capitalY + 0.15 * S],
    [0, L.capitalY + 0.15 * S]
  ];
  const capGeo = bakeConvexEdgeHighlight(makeLatheProfile(capPts, lodSeg(12, 8), null, 38));
  const capMesh = markNamedPart(makeMesh('lamp_post_capital', capGeo, matPost));
  animGroup.add(capMesh);
  capGeo.dispose();

  // Reusable multi-part hexagonal station lantern head builder
  const buildLanternHead = (prefix, lx, ly, lz, sc) => {
    const cupH = 0.09 * sc;
    const glassH = 0.25 * sc;
    const hoodH = 0.17 * sc;
    const rCupBot = 0.055 * sc;
    const rGlassBot = 0.095 * sc;
    const rGlassTop = 0.148 * sc;
    const rHoodEave = 0.185 * sc;

    const cupPts = [
      [0, 0],
      [rCupBot, 0],
      [rGlassBot * 0.96, cupH * 0.65],
      [rGlassBot * 1.06, cupH],
      [0, cupH]
    ];
    const cupGeo = bakeConvexEdgeHighlight(makeLatheProfile(cupPts, 6, null, 45));
    const cupMesh = markNamedPart(makeMesh(`${prefix}_cup`, cupGeo, matTrim));
    cupMesh.position.set(lx, ly, lz);
    animGroup.add(cupMesh);
    cupGeo.dispose();

    // Glowing inner mantle/bulb
    const bulbPts = [
      [0, cupH + 0.015 * sc],
      [0.026 * sc, cupH + 0.025 * sc],
      [0.052 * sc, cupH + glassH * 0.42],
      [0.044 * sc, cupH + glassH * 0.72],
      [0.018 * sc, cupH + glassH * 0.86],
      [0, cupH + glassH * 0.88]
    ];
    const bulbGeo = makeLatheProfile(bulbPts, 10, null, 28);
    const bulbMesh = markNamedPart(makeMesh(`${prefix}_core`, bulbGeo, matCore, false));
    bulbMesh.position.set(lx, ly, lz);
    animGroup.add(bulbMesh);
    bulbGeo.dispose();

    // Hexagonal clear glass shade
    const glassPts = [
      [rGlassBot * 0.92, cupH - 0.008 * sc],
      [rGlassTop * 0.94, cupH + glassH + 0.008 * sc]
    ];
    const glassGeo = makeLatheProfile(glassPts, 6, null, 55);
    const glassMesh = markNamedPart(makeMesh(`${prefix}_glass`, glassGeo, matGlass, false));
    glassMesh.position.set(lx, ly, lz);
    animGroup.add(glassMesh);
    glassGeo.dispose();

    // 6 exterior metal corner ribs framing the glass
    for (let ri = 0; ri < 6; ri++) {
      const ang = (ri * Math.PI) / 3;
      const pBot = [
        lx + Math.cos(ang) * rGlassBot * 1.02,
        ly + cupH - 0.005 * sc,
        lz + Math.sin(ang) * rGlassBot * 1.02
      ];
      const pTop = [
        lx + Math.cos(ang) * rGlassTop * 1.03,
        ly + cupH + glassH + 0.008 * sc,
        lz + Math.sin(ang) * rGlassTop * 1.03
      ];
      makeStrutBetween(`${prefix}_rib_${ri + 1}`, pBot, pTop, 0.009 * sc, matTrim, {
        embed: 0.012 * sc, radialSeg: 6, parent: animGroup
      });
    }

    // Stepped pagoda-bell hood & brass vent finial
    const hoodBaseY = cupH + glassH;
    const hoodPts = [
      [0, hoodBaseY - 0.005 * sc],
      [rHoodEave, hoodBaseY - 0.005 * sc],
      [rHoodEave * 0.94, hoodBaseY + hoodH * 0.16],
      [rGlassTop * 0.62, hoodBaseY + hoodH * 0.56],
      [0.044 * sc, hoodBaseY + hoodH * 0.78],
      [0.056 * sc, hoodBaseY + hoodH * 0.90],
      [0.022 * sc, hoodBaseY + hoodH],
      [0, hoodBaseY + hoodH]
    ];
    const hoodGeo = bakeConvexEdgeHighlight(makeLatheProfile(hoodPts, 6, null, 45));
    const hoodMesh = markNamedPart(makeMesh(`${prefix}_hood`, hoodGeo, matPost));
    hoodMesh.position.set(lx, ly, lz);
    animGroup.add(hoodMesh);
    hoodGeo.dispose();

    const finialPts = [
      [0, hoodBaseY + hoodH - 0.01 * sc],
      [0.026 * sc, hoodBaseY + hoodH],
      [0.014 * sc, hoodBaseY + hoodH + 0.03 * sc],
      [0.028 * sc, hoodBaseY + hoodH + 0.062 * sc],
      [0.010 * sc, hoodBaseY + hoodH + 0.095 * sc],
      [0, hoodBaseY + hoodH + 0.115 * sc]
    ];
    const finialGeo = makeLatheProfile(finialPts, 10, null, 34);
    const finialMesh = makeMesh(`${prefix}_finial`, finialGeo, matBrass);
    finialMesh.position.set(lx, ly, lz);
    animGroup.add(finialMesh);
    finialGeo.dispose();

    return {
      topY: ly + hoodBaseY + hoodH + 0.115 * sc,
      corePos: [lx, ly + cupH + glassH * 0.5, lz]
    };
  };

  let apexY = L.capitalY + 0.36 * S;
  let primaryCorePos = [0, L.lanternBaseY + 0.22 * S, 0];

  if (lanternCount === 'double') {
    // Central turned brass crown finial atop capital
    const crownPts = [
      [0, L.capitalY + 0.13 * S],
      [0.048 * S, L.capitalY + 0.14 * S],
      [0.024 * S, L.capitalY + 0.20 * S],
      [0.042 * S, L.capitalY + 0.27 * S],
      [0.014 * S, L.capitalY + 0.35 * S],
      [0, L.capitalY + 0.39 * S]
    ];
    const crownGeo = makeLatheProfile(crownPts, 10, null, 34);
    const crownMesh = markNamedPart(makeMesh('capital_crown_finial', crownGeo, matBrass));
    animGroup.add(crownMesh);
    crownGeo.dispose();

    for (const [sideTag, sx] of [['l', -1], ['r', 1]]) {
      const armPts = [
        [sx * 0.02 * S, L.capitalY + 0.06 * S, 0],
        [sx * L.armSpanX * 0.42, L.capitalY - 0.02 * S, 0],
        [sx * L.armSpanX * 0.84, L.capitalY + 0.01 * S, 0],
        [sx * L.armSpanX, L.lanternBaseY + 0.02 * S, 0]
      ];
      const armGeo = makeTaperedTube(armPts, [0.028 * S, 0.023 * S, 0.020 * S, 0.022 * S], 14, 8);
      const armMesh = markNamedPart(makeMesh(`lantern_arm_${sideTag}`, armGeo, matTrim));
      animGroup.add(armMesh);
      armGeo.dispose();

      const scrollPts = [
        [sx * L.rShaftTop * 0.7, L.capitalY - 0.18 * S, 0],
        [sx * L.armSpanX * 0.36, L.capitalY - 0.13 * S, 0],
        [sx * L.armSpanX * 0.56, L.capitalY - 0.01 * S, 0]
      ];
      const scrollGeo = makeTaperedTube(scrollPts, [0.015 * S, 0.012 * S, 0.011 * S], 10, 6);
      const scrollMesh = makeMesh(`lantern_scroll_${sideTag}`, scrollGeo, matBrass);
      animGroup.add(scrollMesh);
      scrollGeo.dispose();

      const res = buildLanternHead(`lantern_${sideTag}`, sx * L.armSpanX, L.lanternBaseY, 0, L.lanternScale);
      if (sideTag === 'l') {
        apexY = Math.max(apexY, res.topY);
        primaryCorePos = res.corePos;
      }
    }
  } else {
    // 4 decorative radial brackets supporting central hero lantern
    for (let bi = 0; bi < 4; bi++) {
      const ang = (bi * Math.PI) / 2;
      const bPts = [
        [Math.cos(ang) * L.rShaftTop * 0.75, L.capitalY - 0.14 * S, Math.sin(ang) * L.rShaftTop * 0.75],
        [Math.cos(ang) * 0.13 * S, L.capitalY - 0.04 * S, Math.sin(ang) * 0.13 * S],
        [Math.cos(ang) * 0.095 * S, L.lanternBaseY + 0.05 * S, Math.sin(ang) * 0.095 * S]
      ];
      const bGeo = makeTaperedTube(bPts, [0.014 * S, 0.012 * S, 0.011 * S], 8, 6);
      const bMesh = makeMesh(`capital_bracket_${bi + 1}`, bGeo, matBrass);
      animGroup.add(bMesh);
      bGeo.dispose();
    }
    const res = buildLanternHead('lantern_center', 0, L.lanternBaseY, 0, L.lanternScale);
    apexY = res.topY;
    primaryCorePos = res.corePos;
  }

  // 5. Optional Cantilevered Hanging Station Platform Signboard (+X side, asymmetric hero focal)
  let signBoardMesh = null;
  if (hasPlatformSign) {
    const signArmPts = [
      [0, L.signArmY, 0],
      [L.signArmLen * 0.5, L.signArmY, 0],
      [L.signArmLen, L.signArmY, 0],
      [L.signArmLen + 0.045 * S, L.signArmY + 0.032 * S, 0]
    ];
    const signArmGeo = makeTaperedTube(signArmPts, [0.022 * S, 0.018 * S, 0.016 * S, 0.011 * S], 12, 8);
    const signArm = markNamedPart(makeMesh('sign_bracket_arm', signArmGeo, matTrim));
    animGroup.add(signArm);
    signArmGeo.dispose();

    const signBracePts = [
      [0.01 * S, L.signArmY + 0.22 * S, 0],
      [L.signArmLen * 0.34, L.signArmY + 0.11 * S, 0],
      [L.signArmLen * 0.62, L.signArmY, 0]
    ];
    const signBraceGeo = makeTaperedTube(signBracePts, [0.014 * S, 0.012 * S, 0.011 * S], 10, 6);
    const signBrace = makeMesh('sign_bracket_brace', signBraceGeo, matBrass);
    animGroup.add(signBrace);
    signBraceGeo.dispose();

    // Twin vertical hanger rods bridging arm to signboard (zero floating!)
    const signTopY = L.signCenterY + L.signH * 0.5;
    for (const [cIdx, cx] of [[1, L.signCenterX - L.signW * 0.34], [2, L.signCenterX + L.signW * 0.34]]) {
      makeStrutBetween(`sign_hanger_${cIdx}`, [cx, L.signArmY, 0], [cx, signTopY, 0], 0.010 * S, matBrass, {
        embed: 0.014 * S, radialSeg: 6, parent: animGroup
      });
    }

    const boardGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.signW, L.signH, L.signD, 0.012 * S, 2, 2.3));
    signBoardMesh = markNamedPart(makeMesh('station_platform_sign', boardGeo, matTrim));
    signBoardMesh.position.set(L.signCenterX, L.signCenterY, 0);
    animGroup.add(signBoardMesh);
    boardGeo.dispose();

    const matSignDecal = makeCanvasDecal('mat_station_sign_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = pal.signBg;
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = pal.signAccent;
      ctx2d.lineWidth = 10;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = pal.signAccent;
      ctx2d.fillRect(20, 20, w - 40, 44);
      ctx2d.fillStyle = pal.signBg;
      ctx2d.font = 'bold 28px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('CENTRAL STATION', w * 0.5, 43, w - 64);
      ctx2d.fillStyle = pal.signAccent;
      ctx2d.font = 'bold 42px sans-serif';
      ctx2d.fillText('PLATFORM 1', w * 0.5, h * 0.72, w - 64);
    }, { width: 384, height: 160, roughness: 0.42, metalness: 0.06, transparent: false });

    mountSurfaceDecal('station_sign_front', signBoardMesh, matSignDecal, [L.signW * 0.90, L.signH * 0.84], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
    mountSurfaceDecal('station_sign_back', signBoardMesh, matSignDecal, [L.signW * 0.90, L.signH * 0.84], {
      face: '-z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }

  // 6. Standard Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0, apexY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [-(L.rShaftBot + 0.12 * S), L.hookY - 0.05 * S, 0], [0, -Math.PI / 2, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_2', animGroup, primaryCorePos, [0, 0, 0], {
    accepts: ['vfx_status']
  });

  addAutoCollider([plinthMesh, pedMesh, shaftMesh, capMesh], {
    name: 'col_lamp_post_shaft',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (signBoardMesh) {
    addAutoCollider(signBoardMesh, {
      name: 'col_station_sign',
      type: 'box',
      parentNode: animGroup,
      layer: 'prop'
    });
  }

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