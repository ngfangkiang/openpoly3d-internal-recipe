// Asset: beach_surfboard | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Sculpted vinyl-chibi beach surfboard planted in a sand & driftwood stand with configurable fins and beach kit.
export const meta = {
  id: 'beach_surfboard',
  name: 'Beach Surfboard',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.62,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'beach_landmark', 'night_lantern', 'customizable_colorway'],
  sceneTags: ['beach', 'surfboard', 'summer', 'outdoor', 'tropical', 'coastal', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Driftwood shelf beside surfboard base for small beach props or drinks',
    slot_1: 'Sand mound accessory anchor for extra shells, towels, or beach pickups'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'sunset_coral',
      options: ['sunset_coral', 'lagoon_teal', 'classic_wood']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boardHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.95,
      min: 1.55,
      max: 2.35,
      step: 0.10
    },
    finSetup: {
      type: 'select',
      group: 'structure',
      default: 'thruster',
      options: ['thruster', 'twin', 'single']
    },
    hasBeachKit: {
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
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Sunset Coral Thruster',
      values: { colorway: 'sunset_coral', accentColor: '', boardHeight: 1.95, finSetup: 'thruster', hasBeachKit: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Shortboard',
      values: { colorway: 'lagoon_teal', accentColor: '', boardHeight: 1.55, finSetup: 'twin', hasBeachKit: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Classic Longboard',
      values: { colorway: 'classic_wood', accentColor: '', boardHeight: 2.35, finSetup: 'single', hasBeachKit: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Moonlit Tiki Surfboard',
      values: { colorway: 'lagoon_teal', accentColor: '#00E5FF', boardHeight: 2.05, finSetup: 'thruster', hasBeachKit: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Woodgrain Twin-Fin',
      values: { colorway: 'classic_wood', accentColor: '#FF9E2C', boardHeight: 1.75, finSetup: 'twin', hasBeachKit: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'beach_umbrella',
    'wooden_beach_chair',
    'tropical_cooler_box',
    'lifeguard_buoy_ring'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeLoftSurface,
    makeTaperedTube, makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['sunset_coral', 'lagoon_teal', 'classic_wood'], 'sunset_coral');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boardHeight = clamp(options.boardHeight, 1.55, 2.35, 1.95);
  const finSetup = pick(options.finSetup, ['thruster', 'twin', 'single'], 'thruster');
  const hasBeachKit = options.hasBeachKit !== undefined ? Boolean(options.hasBeachKit) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, boardHeight, finSetup, hasBeachKit, nightMode, scale: scaleVal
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
    sunset_coral: {
      board: '#FF6B5B',
      stripe: '#FFF3D6',
      rail: '#2A3444',
      stringer: '#9C6B3F',
      fin: '#2F6FD6',
      pad: '#2F3640',
      leash: '#FF9E2C',
      glow: '#FF9E2C',
      starfish: '#E85D4A'
    },
    lagoon_teal: {
      board: '#26B5B0',
      stripe: '#FFF6E5',
      rail: '#1E3A5F',
      stringer: '#8B5A32',
      fin: '#FF6B5B',
      pad: '#262E38',
      leash: '#00E5FF',
      glow: '#00E5FF',
      starfish: '#FF8A65'
    },
    classic_wood: {
      board: '#C88D55',
      stripe: '#FFF6E5',
      rail: '#5E381C',
      stringer: '#5A361B',
      fin: '#3A414A',
      pad: '#3B322C',
      leash: '#C93B4B',
      glow: '#FF9E2C',
      starfish: '#D9534F'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.sunset_coral;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const boardH = boardHeight * S;
  const halfW = (0.255 + (boardHeight - 1.55) * 0.032) * S;
  const halfT = 0.034 * S;
  const moundRadius = 0.52 * S;
  const moundH = 0.14 * S;
  const stakeH = 0.44 * S;
  const rStake = 0.026 * S;
  const rLantern = 0.056 * S;
  const lanternPostH = 0.68 * S;
  const rWax = 0.044 * S;

  const L = strictLayout({
    S,
    boardH,
    halfW,
    halfT,
    moundRadius,
    moundH,
    stakeH,
    rStake,
    rLantern,
    lanternPostH,
    rWax
  });

  const matBoard = makeMat('mat_surf_board', 'primary_surface', {
    color: pal.board,
    roughness: 0.16,
    metalness: 0.05,
    clearcoat: 0.85,
    clearcoatRoughness: 0.12,
    aoMode: 'warm'
  });
  const matStripe = makeMat('mat_surf_stripe', 'secondary_trim', {
    color: pal.stripe,
    roughness: 0.22,
    metalness: 0.04,
    clearcoat: 0.70,
    clearcoatRoughness: 0.16
  });
  const matStringer = makeMat('mat_surf_stringer', 'wood_natural', {
    color: pal.stringer,
    roughness: 0.68,
    metalness: 0.02,
    microTexture: true,
    microKind: 'wood'
  });
  const matFin = makeMat('mat_surf_fin', 'secondary_trim', {
    color: pal.fin,
    roughness: 0.24,
    metalness: 0.08,
    clearcoat: 0.60,
    clearcoatRoughness: 0.18
  });
  const matPad = makeMat('mat_surf_pad', 'cloth_accent', {
    color: pal.pad,
    roughness: 0.84,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matLeash = makeMat('mat_surf_leash', 'cloth_accent', {
    color: pal.leash,
    roughness: 0.52,
    metalness: 0.04,
    microTexture: true,
    microKind: 'rubber'
  });
  const matSand = makeMat('mat_beach_sand', 'stone_mineral', {
    color: '#E2C285',
    roughness: 0.90,
    metalness: 0.0,
    aoMode: 'warm',
    weathering: roleProfile.weatheringPreset
  });
  const matDriftwood = makeMat('mat_beach_driftwood', 'wood_natural', {
    color: '#9C7853',
    roughness: 0.78,
    metalness: 0.02,
    microTexture: true,
    microKind: 'bark',
    weathering: 'subtle'
  });
  const matRope = makeMat('mat_beach_rope', 'cloth_accent', {
    color: '#D6BE96',
    roughness: 0.86,
    metalness: 0.0,
    microTexture: true,
    microKind: 'woven_basket'
  });
  const matHardware = makeMat('mat_surf_hardware', 'metal_hardware', {
    color: '#D4A24C',
    roughness: 0.28,
    metalness: 0.56,
    hdrMetalness: 0.88
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#D8F3FF',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.36,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matStarfish = makeMat('mat_beach_starfish', 'organic_skin', {
    color: pal.starfish,
    roughness: 0.64,
    metalness: 0.02,
    aoMode: 'warm'
  });
  const matPebble = makeMat('mat_beach_pebble', 'stone_mineral', {
    color: '#8D95A0',
    roughness: 0.82,
    metalness: 0.02
  });
  const matGlow = makeMat('mat_surf_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.55 : 0.16,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.sunset_coral;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_surf_board) matByName.mat_surf_board.color.set(p.board);
    if (matByName.mat_surf_stripe) matByName.mat_surf_stripe.color.set(p.stripe);
    if (matByName.mat_surf_stringer) matByName.mat_surf_stringer.color.set(p.stringer);
    if (matByName.mat_surf_fin) matByName.mat_surf_fin.color.set(p.fin);
    if (matByName.mat_surf_pad) matByName.mat_surf_pad.color.set(p.pad);
    if (matByName.mat_surf_leash) matByName.mat_surf_leash.color.set(p.leash);
    if (matByName.mat_beach_starfish) matByName.mat_beach_starfish.color.set(p.starfish);
    if (matByName.mat_surf_glow) {
      matByName.mat_surf_glow.color.set(gHex);
      setDayEmissive(matByName.mat_surf_glow, gHex, 0.16);
      setNightEmissive(matByName.mat_surf_glow, gHex, 1.55);
    }
  });

  const baseGroup = markNamedPart(makeGroup('beach_base_group'));
  animGroup.add(baseGroup);

  const sandGeo = makeLatheProfile([
    [0, 0],
    [L.moundRadius, 0],
    [L.moundRadius * 0.96, 0.028 * S],
    [L.moundRadius * 0.80, L.moundH * 0.56],
    [L.moundRadius * 0.54, L.moundH * 0.88],
    [L.moundRadius * 0.24, L.moundH * 0.98],
    [0, L.moundH]
  ], 22, [1.06, 1.0, 0.92]);
  const sandMesh = markNamedPart(makeMesh('sand_mound_base', sandGeo, matSand));
  baseGroup.add(sandMesh);
  sandGeo.dispose();

  const stakeGeo = makeTaperedTube(
    [[0, 0.02 * S, 0], [0.008 * S, L.stakeH * 0.5, -0.006 * S], [-0.006 * S, L.stakeH, 0.004 * S]],
    [L.rStake * 1.18, L.rStake, L.rStake * 0.86],
    10,
    10,
    { profile: 'round' }
  );
  for (const [idx, sx] of [-1, 1].entries()) {
    const stake = markNamedPart(makeMesh(`driftwood_stake_${idx === 0 ? 'r' : 'l'}`, stakeGeo, matDriftwood));
    stake.position.set(sx * (L.halfW * 0.78), 0.0, -0.095 * S);
    stake.rotation.set(0.16, sx * 0.12, -sx * 0.14);
    baseGroup.add(stake);

    const lashGeo = makeTaperedTube(
      [
        [-0.032 * S, 0, -0.032 * S],
        [0.032 * S, 0.008 * S, -0.032 * S],
        [0.032 * S, 0.016 * S, 0.032 * S],
        [-0.032 * S, 0.008 * S, 0.032 * S]
      ],
      0.009 * S,
      12,
      6,
      { closed: true, profile: 'round' }
    );
    const lash = makeMesh(`rope_lashing_${idx === 0 ? 'r' : 'l'}`, lashGeo, matRope);
    lash.position.set(sx * (L.halfW * 0.74), L.moundH + 0.16 * S, -0.068 * S);
    baseGroup.add(lash);
    lashGeo.dispose();
  }
  stakeGeo.dispose();

  const crossbarGeo = makeTaperedTube(
    [[-L.halfW * 0.96, 0, 0], [0, 0.012 * S, -0.008 * S], [L.halfW * 0.96, 0, 0]],
    [L.rStake * 0.85, L.rStake * 0.95, L.rStake * 0.85],
    12,
    8,
    { profile: 'round' }
  );
  const crossbar = markNamedPart(makeMesh('driftwood_crossbar', crossbarGeo, matDriftwood));
  crossbar.position.set(0, L.moundH + 0.16 * S, -0.072 * S);
  baseGroup.add(crossbar);
  crossbarGeo.dispose();

  const boardGroup = markNamedPart(makeGroup('surfboard_group'));
  boardGroup.position.set(0, L.moundH * 0.42, 0.015 * S);
  boardGroup.rotation.set(-0.075, 0.04, 0.035);
  animGroup.add(boardGroup);

  const railProfile = [];
  const profileSegs = 16;
  for (let i = 0; i < profileSegs; i++) {
    const a = (i / profileSegs) * Math.PI * 2;
    const u = Math.cos(a);
    const s = Math.sin(a);
    const v = s >= 0 ? s * 0.64 : s * 0.42;
    railProfile.push([u, v]);
  }

  const evalRockerZ = (t) => {
    const c = t - 0.48;
    const noseKick = t > 0.78 ? Math.pow((t - 0.78) / 0.22, 2) * 0.045 * S : 0;
    const tailKick = t < 0.18 ? Math.pow((0.18 - t) / 0.18, 2) * 0.018 * S : 0;
    return -0.016 * S + c * c * 0.048 * S + noseKick + tailKick;
  };

  const boardPath = [];
  for (let i = 0; i <= 10; i++) {
    const t = i / 10;
    boardPath.push([0, t * L.boardH, evalRockerZ(t)]);
  }

  const boardStations = [
    { t: 0.00, profile: railProfile, scaleX: L.halfW * 0.08, scaleY: L.halfT * 0.28 },
    { t: 0.05, profile: railProfile, scaleX: L.halfW * 0.56, scaleY: L.halfT * 0.68 },
    { t: 0.16, profile: railProfile, scaleX: L.halfW * 0.80, scaleY: L.halfT * 0.86 },
    { t: 0.36, profile: railProfile, scaleX: L.halfW * 0.97, scaleY: L.halfT * 1.00 },
    { t: 0.56, profile: railProfile, scaleX: L.halfW * 1.00, scaleY: L.halfT * 0.98 },
    { t: 0.76, profile: railProfile, scaleX: L.halfW * 0.88, scaleY: L.halfT * 0.86 },
    { t: 0.90, profile: railProfile, scaleX: L.halfW * 0.56, scaleY: L.halfT * 0.64 },
    { t: 0.97, profile: railProfile, scaleX: L.halfW * 0.24, scaleY: L.halfT * 0.40 },
    { t: 1.00, profile: railProfile, scaleX: L.halfW * 0.05, scaleY: L.halfT * 0.20 }
  ];

  const boardGeo = makeLoftSurface(boardPath, boardStations, {
    tubularSeg: 20,
    radialSeg: profileSegs,
    normalHint: [1, 0, 0],
    binormalHint: [0, 0, 1],
    smoothCapNormals: true
  });
  const boardMesh = markNamedPart(makeMesh('surfboard_hull', boardGeo, matBoard));
  boardGroup.add(boardMesh);
  boardGeo.dispose();

  const stringerPtsFront = [];
  const stringerPtsBack = [];
  for (let i = 0; i <= 10; i++) {
    const t = 0.04 + (i / 10) * 0.92;
    const zMid = evalRockerZ(t);
    const thickFrac = 0.55 + 0.45 * Math.sin(t * Math.PI);
    stringerPtsFront.push([0, t * L.boardH, zMid + L.halfT * 0.62 * thickFrac + 0.003 * S]);
    stringerPtsBack.push([0, t * L.boardH, zMid - L.halfT * 0.40 * thickFrac - 0.003 * S]);
  }
  const strFrontGeo = makeTaperedTube(stringerPtsFront, 0.0065 * S, 16, 6, { profile: 'strap', aspect: 0.45, normalHint: [0, 0, 1] });
  const strBackGeo = makeTaperedTube(stringerPtsBack, 0.0065 * S, 16, 6, { profile: 'strap', aspect: 0.45, normalHint: [0, 0, -1] });
  boardGroup.add(markNamedPart(makeMesh('surfboard_stringer_front', strFrontGeo, matStringer)));
  boardGroup.add(markNamedPart(makeMesh('surfboard_stringer_back', strBackGeo, matStringer)));
  strFrontGeo.dispose();
  strBackGeo.dispose();

  const noseCapGeo = makeRoundedBox(L.halfW * 0.34, 0.055 * S, L.halfT * 0.72, 0.014 * S, 2, 2.3);
  const noseCap = markNamedPart(makeMesh('surfboard_nose_cap', noseCapGeo, matStripe));
  noseCap.position.set(0, L.boardH - 0.022 * S, evalRockerZ(0.98));
  boardGroup.add(noseCap);
  noseCapGeo.dispose();

  const padPts = [
    [-L.halfW * 0.56, 0.0],
    [L.halfW * 0.56, 0.0],
    [L.halfW * 0.68, 0.24 * S],
    [L.halfW * 0.44, 0.34 * S],
    [-L.halfW * 0.44, 0.34 * S],
    [-L.halfW * 0.68, 0.24 * S]
  ];
  const padGeo = makeBeveledExtrude(padPts, 0.012 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.016 * S, bevelSegments: 1 });
  const padMesh = markNamedPart(makeMesh('surfboard_tail_pad_main', padGeo, matPad));
  padMesh.position.set(0, L.boardH * 0.09, evalRockerZ(0.16) + L.halfT * 0.56 + 0.004 * S);
  boardGroup.add(padMesh);
  padGeo.dispose();

  const kickGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.halfW * 0.92, 0.052 * S, 0.026 * S, 0.009 * S, 2, 2.4));
  const kickMesh = makeMesh('surfboard_tail_pad_kick', kickGeo, matPad);
  kickMesh.position.set(0, L.boardH * 0.095, evalRockerZ(0.10) + L.halfT * 0.58 + 0.012 * S);
  kickMesh.rotation.x = 0.32;
  boardGroup.add(kickMesh);
  kickGeo.dispose();

  const plugGeo = makeLatheProfile([
    [0, 0], [0.019 * S, 0], [0.019 * S, 0.012 * S], [0.014 * S, 0.015 * S], [0, 0.015 * S]
  ], 12);
  const plugMesh = markNamedPart(makeMesh('surfboard_leash_plug', plugGeo, matHardware));
  plugMesh.rotation.x = Math.PI * 0.5;
  plugMesh.position.set(0, L.boardH * 0.055, evalRockerZ(0.06) + L.halfT * 0.48);
  boardGroup.add(plugMesh);
  plugGeo.dispose();

  const beaconRingGeo = makeLatheProfile([
    [0, 0], [0.028 * S, 0], [0.028 * S, 0.010 * S], [0.022 * S, 0.014 * S], [0, 0.014 * S]
  ], 14);
  const beaconRing = makeMesh('surfboard_beacon_ring', beaconRingGeo, matHardware);
  beaconRing.rotation.x = Math.PI * 0.5;
  beaconRing.position.set(0, L.boardH * 0.84, evalRockerZ(0.84) + L.halfT * 0.52);
  boardGroup.add(beaconRing);
  beaconRingGeo.dispose();

  const beaconCoreGeo = makeSmoothBlob(0.018 * S, { wSeg: 10, hSeg: 8, amp: 0.0, scaleX: 1.0, scaleY: 1.0, scaleZ: 0.55 });
  const beaconCore = markNamedPart(makeMesh('surfboard_beacon_core', beaconCoreGeo, matGlow, false));
  beaconCore.position.set(0, L.boardH * 0.84, evalRockerZ(0.84) + L.halfT * 0.52 + 0.010 * S);
  boardGroup.add(beaconCore);
  beaconCoreGeo.dispose();

  const finPoints = [
    [0.0, 0.0],
    [0.145 * S, 0.0],
    [0.135 * S, 0.045 * S],
    [0.095 * S, 0.115 * S],
    [0.032 * S, 0.155 * S],
    [-0.018 * S, 0.148 * S],
    [-0.008 * S, 0.078 * S]
  ];
  const finGeoMain = makeBeveledExtrude(finPoints, 0.014 * S, 0.004 * S, {
    axis: 'x',
    cornerRadius: 0.010 * S,
    bevelSegments: 2
  });
  const finBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.15 * S, 0.016 * S, 0.005 * S, 1, 2.6));

  const finConfigs = finSetup === 'single'
    ? [{ name: 'center', x: 0, yFrac: 0.14, scale: 1.22, cantZ: 0 }]
    : finSetup === 'twin'
      ? [
        { name: 'l', x: L.halfW * 0.46, yFrac: 0.16, scale: 1.05, cantZ: 0.12 },
        { name: 'r', x: -L.halfW * 0.46, yFrac: 0.16, scale: 1.05, cantZ: -0.12 }
      ]
      : [
        { name: 'center', x: 0, yFrac: 0.12, scale: 1.0, cantZ: 0 },
        { name: 'l', x: L.halfW * 0.48, yFrac: 0.21, scale: 0.86, cantZ: 0.11 },
        { name: 'r', x: -L.halfW * 0.48, yFrac: 0.21, scale: 0.86, cantZ: -0.11 }
      ];

  for (const fc of finConfigs) {
    const zBack = evalRockerZ(fc.yFrac) - L.halfT * 0.36;
    const fBox = makeMesh(`surfboard_fin_box_${fc.name}`, finBoxGeo, matStripe);
    fBox.position.set(fc.x, L.boardH * fc.yFrac, zBack);
    boardGroup.add(fBox);

    const finMesh = markNamedPart(makeMesh(`surfboard_fin_${fc.name}`, finGeoMain, matFin));
    finMesh.position.set(fc.x, L.boardH * fc.yFrac - 0.06 * S * fc.scale, zBack + 0.006 * S);
    finMesh.rotation.set(Math.PI * 0.5, Math.PI, fc.cantZ);
    finMesh.scale.set(fc.scale, fc.scale, fc.scale);
    boardGroup.add(finMesh);
  }
  finGeoMain.dispose();
  finBoxGeo.dispose();

  const matDeckDecal = makeCanvasDecal('mat_surf_deck_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.fillRect(w * 0.12, h * 0.06, w * 0.76, h * 0.88);
    ctx2d.fillStyle = '#2F6FD6';
    ctx2d.fillRect(w * 0.12, h * 0.48, w * 0.76, h * 0.14);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.50, h * 0.36, w * 0.24, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#FF6B5B';
    ctx2d.fillRect(w * 0.12, h * 0.64, w * 0.76, h * 0.08);
    ctx2d.strokeStyle = '#1E3A5F';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(w * 0.14, h * 0.08, w * 0.72, h * 0.84);
    ctx2d.fillStyle = '#1E3A5F';
    ctx2d.font = 'bold 46px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SURF', w * 0.5, h * 0.82, w * 0.62);
  }, { width: 256, height: 512, roughness: 0.22, metalness: 0.04 });

  mountSurfaceDecal('surfboard_deck_decal', boardMesh, matDeckDecal, [L.halfW * 1.18, L.boardH * 0.34], {
    face: '+z',
    offsetUV: [0, L.boardH * 0.06],
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    parent: boardGroup
  });

  const leashPts = [];
  for (let i = 0; i <= 16; i++) {
    const t = i / 16;
    const ang = t * Math.PI * 3.5;
    const lx = 0.04 * S + t * 0.18 * S + Math.cos(ang) * 0.022 * S;
    const ly = L.moundH + 0.08 * S * (1 - t) + Math.abs(Math.sin(ang)) * 0.016 * S;
    const lz = 0.06 * S + t * 0.20 * S + Math.sin(ang) * 0.022 * S;
    leashPts.push([lx, ly, lz]);
  }
  const leashGeo = makeTaperedTube(leashPts, 0.0075 * S, 24, 6, { profile: 'round' });
  const leashMesh = markNamedPart(makeMesh('surfboard_leash_cord', leashGeo, matLeash));
  baseGroup.add(leashMesh);
  leashGeo.dispose();

  const cuffGeo = makeLatheProfile([
    [0.032 * S, 0],
    [0.052 * S, 0],
    [0.054 * S, 0.044 * S],
    [0.032 * S, 0.044 * S],
    [0.030 * S, 0.022 * S],
    [0.032 * S, 0]
  ], 16);
  const cuffMesh = markNamedPart(makeMesh('surfboard_ankle_cuff', cuffGeo, matPad));
  cuffMesh.position.set(0.24 * S, L.moundH * 0.70, 0.27 * S);
  cuffMesh.rotation.set(0.12, 0.4, 0.08);
  baseGroup.add(cuffMesh);
  cuffGeo.dispose();

  if (hasBeachKit) {
    const kitGroup = markNamedPart(makeGroup('beach_kit_group'));
    baseGroup.add(kitGroup);

    const postX = -L.halfW * 1.18 - 0.06 * S;
    const postZ = 0.04 * S;
    const lanternPostGeo = makeTaperedTube(
      [
        [postX, 0.02 * S, postZ],
        [postX - 0.012 * S, L.lanternPostH * 0.55, postZ + 0.008 * S],
        [postX + 0.015 * S, L.lanternPostH, postZ + 0.02 * S],
        [postX + 0.095 * S, L.lanternPostH - 0.015 * S, postZ + 0.04 * S]
      ],
      [0.022 * S, 0.019 * S, 0.016 * S, 0.013 * S],
      14,
      8,
      { profile: 'round' }
    );
    kitGroup.add(markNamedPart(makeMesh('tiki_lantern_post', lanternPostGeo, matDriftwood)));
    lanternPostGeo.dispose();

    const lanX = postX + 0.092 * S;
    const lanTopY = L.lanternPostH - 0.025 * S;
    const lanZ = postZ + 0.038 * S;

    const ringGeo = new THREE.TorusGeometry(0.014 * S, 0.004 * S, 6, 12);
    const lanRing = makeMesh('tiki_lantern_ring', ringGeo, matHardware);
    lanRing.position.set(lanX, lanTopY - 0.010 * S, lanZ);
    kitGroup.add(lanRing);
    ringGeo.dispose();

    const capGeo = makeLatheProfile([
      [0, 0],
      [L.rLantern * 1.25, 0],
      [L.rLantern * 0.92, 0.032 * S],
      [L.rLantern * 0.32, 0.052 * S],
      [0, 0.056 * S]
    ], 14);
    const lanCap = markNamedPart(makeMesh('tiki_lantern_cap', capGeo, matHardware));
    lanCap.position.set(lanX, lanTopY - 0.068 * S, lanZ);
    kitGroup.add(lanCap);
    capGeo.dispose();

    const lanGlassGeo = makeLatheProfile([
      [0, 0],
      [L.rLantern * 0.82, 0],
      [L.rLantern * 0.94, 0.055 * S],
      [L.rLantern * 0.86, 0.115 * S],
      [0, 0.115 * S]
    ], 14);
    const lanGlass = markNamedPart(makeMesh('tiki_lantern_glass', lanGlassGeo, matGlass, false));
    lanGlass.position.set(lanX, lanTopY - 0.180 * S, lanZ);
    kitGroup.add(lanGlass);
    lanGlassGeo.dispose();

    const lanCoreGeo = makeSmoothBlob(L.rLantern * 0.42, { wSeg: 10, hSeg: 8, amp: 0.04, scaleX: 0.85, scaleY: 1.45, scaleZ: 0.85 });
    const lanCore = markNamedPart(makeMesh('tiki_lantern_core', lanCoreGeo, matGlow, false));
    lanCore.position.set(lanX, lanTopY - 0.125 * S, lanZ);
    kitGroup.add(lanCore);
    lanCoreGeo.dispose();

    const lanBaseGeo = makeLatheProfile([
      [0, 0],
      [L.rLantern * 0.95, 0],
      [L.rLantern * 1.08, 0.022 * S],
      [0, 0.026 * S]
    ], 14);
    const lanBase = makeMesh('tiki_lantern_base', lanBaseGeo, matHardware);
    lanBase.position.set(lanX, lanTopY - 0.200 * S, lanZ);
    kitGroup.add(lanBase);
    lanBaseGeo.dispose();

    const plankGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.028 * S, 0.14 * S, 0.008 * S, 1, 2.6));
    const plank = markNamedPart(makeMesh('beach_wax_plank', plankGeo, matDriftwood));
    plank.position.set(-0.18 * S, L.moundH * 0.72, 0.25 * S);
    plank.rotation.set(0.06, 0.28, -0.05);
    kitGroup.add(plank);
    plankGeo.dispose();

    const waxGeo = makeLatheProfile([
      [0, 0], [L.rWax, 0], [L.rWax, 0.022 * S], [L.rWax * 0.86, 0.028 * S], [0, 0.028 * S]
    ], 14);
    const waxMesh = markNamedPart(makeMesh('surf_wax_puck', waxGeo, matStripe));
    waxMesh.position.set(-0.21 * S, L.moundH * 0.72 + 0.016 * S, 0.25 * S);
    kitGroup.add(waxMesh);
    waxGeo.dispose();

    const combGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.010 * S, 0.044 * S, 0.004 * S, 1, 2.5));
    const combMesh = makeMesh('surf_wax_comb', combGeo, matFin);
    combMesh.position.set(-0.12 * S, L.moundH * 0.72 + 0.016 * S, 0.24 * S);
    combMesh.rotation.y = -0.35;
    kitGroup.add(combMesh);
    combGeo.dispose();

    const starPts = [];
    for (let i = 0; i < 10; i++) {
      const a = (i / 10) * Math.PI * 2;
      const rad = i % 2 === 0 ? 0.078 * S : 0.032 * S;
      starPts.push([Math.cos(a) * rad, Math.sin(a) * rad]);
    }
    const starGeo = makeBeveledExtrude(starPts, 0.018 * S, 0.006 * S, { axis: 'y', cornerRadius: 0.008 * S, bevelSegments: 2 });
    const starMesh = markNamedPart(makeMesh('beach_starfish', starGeo, matStarfish));
    starMesh.position.set(0.32 * S, L.moundH * 0.44, 0.14 * S);
    starMesh.rotation.set(0.16, 0.65, -0.22);
    kitGroup.add(starMesh);
    starGeo.dispose();

    const pebbleGeo = makeSmoothBlob(0.046 * S, { wSeg: 10, hSeg: 8, amp: 0.10, freq: 2.2, scaleX: 1.25, scaleY: 0.56, scaleZ: 0.95, seed: 11 });
    for (const [pIdx, px, py, pz, ps] of [
      [1, -0.34, 0.36, -0.14, 1.0],
      [2, 0.26, 0.54, -0.22, 0.78]
    ]) {
      const peb = makeMesh(`beach_pebble_${pIdx}`, pebbleGeo, matPebble);
      peb.position.set(px * S, L.moundH * py, pz * S);
      peb.rotation.set(0.08 * pIdx, rand() * Math.PI, -0.06 * pIdx);
      peb.scale.setScalar(ps);
      kitGroup.add(peb);
    }
    pebbleGeo.dispose();
  }

  addSocket('top_stack', baseGroup, [-0.18 * S, L.moundH * 0.88, 0.25 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', baseGroup, [0.30 * S, L.moundH * 0.55, 0.16 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });

  addAutoCollider(boardGroup, {
    name: 'col_surfboard_body',
    type: 'box',
    parentNode: boardGroup,
    layer: 'prop'
  });
  addAutoCollider(baseGroup, {
    name: 'col_sand_stand',
    type: 'box',
    parentNode: baseGroup,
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