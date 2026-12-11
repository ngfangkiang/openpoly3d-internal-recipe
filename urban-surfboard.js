// Asset: urban_surfboard | Pack: casual_minigame_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Sculpted lofted surfboard with rocker, stringer, EVA tail pad, modular fin setups,
// street-art deck decal, neon rail piping, and toggleable industrial A-frame display rack.

export const meta = {
  id: 'urban_surfboard',
  name: 'Urban Surfboard',
  pack: 'casual_minigame_pack',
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
  affordances: ['placeable_floor', 'street_prop', 'customizable_colorway', 'modular_fins'],
  sceneTags: ['urban', 'surfboard', 'street', 'sport', 'summer', 'prop', 'neon'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Corner of concrete plinth for placing surf wax, spray cans, or small gear',
    slot_2: 'Upper deck anchor for stickers, action cams, or status badges',
    top_stack: 'Top nose tip anchor for hanging tags or floating quest signifiers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'metro_neon',
      options: ['metro_neon', 'sunset_skate', 'stealth_carbon']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boardHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.88,
      min: 1.55,
      max: 2.20,
      step: 0.05
    },
    finSetup: {
      type: 'select',
      group: 'structure',
      default: 'thruster',
      options: ['thruster', 'twin', 'quad']
    },
    hasDisplayRack: {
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
      label: 'Metro Neon Thruster',
      values: { colorway: 'metro_neon', accentColor: '', boardHeight: 1.88, finSetup: 'thruster', hasDisplayRack: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Street Twin-Fin',
      values: { colorway: 'sunset_skate', accentColor: '', boardHeight: 1.55, finSetup: 'twin', hasDisplayRack: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Pro Longboard Quad Rack',
      values: { colorway: 'sunset_skate', accentColor: '', boardHeight: 2.20, finSetup: 'quad', hasDisplayRack: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Runner Carbon',
      values: { colorway: 'stealth_carbon', accentColor: '#00E5FF', boardHeight: 1.95, finSetup: 'thruster', hasDisplayRack: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Stealth Quad Boot Stand',
      values: { colorway: 'stealth_carbon', accentColor: '#FF9E2C', boardHeight: 1.75, finSetup: 'quad', hasDisplayRack: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'street_surf_wax_kit',
    'beach_locker_booth',
    'skate_rail_barrier',
    'neon_board_rack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, bakeConvexEdgeHighlight,
    makeTaperedTube, makeLoftSurface,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['metro_neon', 'sunset_skate', 'stealth_carbon'], 'metro_neon');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boardHeight = clamp(options.boardHeight, 1.55, 2.20, 1.88);
  const finSetup = pick(options.finSetup, ['thruster', 'twin', 'quad'], 'thruster');
  const hasDisplayRack = options.hasDisplayRack !== undefined ? Boolean(options.hasDisplayRack) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, boardHeight, finSetup, hasDisplayRack, nightMode, scale: scaleVal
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
    metro_neon: {
      deck: '#EBF2F7',
      stripe: '#232A34',
      pad: '#2B313B',
      rack: '#9AA6B4',
      darkMetal: '#353C46',
      plinth: '#6E7682',
      wood: '#A97447',
      fin: '#2F6FD6',
      neon: '#00E5FF',
      graphicBg: '#1D2430',
      graphicMain: '#00E5FF',
      graphicAlt: '#FF3B6B'
    },
    sunset_skate: {
      deck: '#FFF3DF',
      stripe: '#E05A47',
      pad: '#332C2A',
      rack: '#C8A15A',
      darkMetal: '#3E3634',
      plinth: '#7C7A76',
      wood: '#9C6B3F',
      fin: '#E05A47',
      neon: '#FF9E2C',
      graphicBg: '#2C1F2D',
      graphicMain: '#FF9E2C',
      graphicAlt: '#FF3B6B'
    },
    stealth_carbon: {
      deck: '#3A424E',
      stripe: '#232830',
      pad: '#22262D',
      rack: '#687382',
      darkMetal: '#292F38',
      plinth: '#58606B',
      wood: '#7A5434',
      fin: '#FF3B6B',
      neon: '#FF3B6B',
      graphicBg: '#181C24',
      graphicMain: '#FF3B6B',
      graphicAlt: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.metro_neon;
  const neonHex = resolveHex(accentColor, pal.neon);

  const S = scaleVal;
  const boardH = boardHeight * S;
  const boardHalfW = 0.255 * S;
  const boardHalfT = 0.034 * S;
  const footH = 0.022 * S;
  const plinthW = 0.78 * S;
  const plinthH = 0.072 * S;
  const plinthD = 0.56 * S;
  const plinthTopY = footH + plinthH;
  const cradleY = plinthTopY + 0.026 * S;
  const boardBaseZ = 0.055 * S;
  const tiltRad = 0.165;
  const rTube = 0.017 * S;
  const rBolt = 0.009 * S;
  const rPlug = 0.020 * S;
  const rWax = 0.044 * S;
  const L = strictLayout({
    S, boardH, boardHalfW, boardHalfT,
    footH, plinthW, plinthH, plinthD, plinthTopY,
    cradleY, boardBaseZ, tiltRad,
    rTube, rBolt, rPlug, rWax,
    hasDisplayRack: hasDisplayRack ? 1 : 0
  });

  const matDeck = makeMat('mat_board_deck', 'primary_surface', {
    color: pal.deck,
    roughness: 0.42,
    metalness: 0.05,
    hdrClearcoat: 0.65,
    hdrClearcoatRoughness: 0.14,
    microTexture: true,
    microKind: colorway === 'stealth_carbon' ? 'carbon_weave' : 'panel_lines'
  });
  const matPad = makeMat('mat_eva_pad', 'secondary_trim', {
    color: pal.pad,
    roughness: 0.85,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matStringer = makeMat('mat_board_stringer', 'wood_natural', {
    color: pal.wood,
    roughness: 0.72,
    metalness: 0.02
  });
  const matRackSteel = makeMat('mat_rack_steel', 'metal_hardware', {
    color: pal.rack,
    roughness: 0.28,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matDarkMetal = makeMat('mat_dark_metal', 'metal_hardware', {
    color: pal.darkMetal,
    roughness: 0.34,
    metalness: 0.52,
    hdrMetalness: 0.84
  });
  const matPlinth = makeMat('mat_curb_plinth', 'stone_mineral', {
    color: pal.plinth,
    roughness: 0.88,
    metalness: 0.02,
    weathering: roleProfile.weatheringPreset || 'subtle',
    microTexture: true,
    microKind: 'stone'
  });
  const matFin = makeMat('mat_surf_fin', 'cloth_accent', {
    color: pal.fin,
    roughness: 0.36,
    metalness: 0.10,
    hdrClearcoat: 0.45
  });
  const matNeon = makeMat('mat_neon_accent', 'emissive_core', {
    color: neonHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: neonHex,
    emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: neonHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: neonHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.metro_neon;
    const nHex = rHex(applied.accentColor, p.neon);
    if (matByName.mat_board_deck) matByName.mat_board_deck.color.set(p.deck);
    if (matByName.mat_eva_pad) matByName.mat_eva_pad.color.set(p.pad);
    if (matByName.mat_board_stringer) matByName.mat_board_stringer.color.set(p.wood);
    if (matByName.mat_rack_steel) matByName.mat_rack_steel.color.set(p.rack);
    if (matByName.mat_dark_metal) matByName.mat_dark_metal.color.set(p.darkMetal);
    if (matByName.mat_curb_plinth) matByName.mat_curb_plinth.color.set(p.plinth);
    if (matByName.mat_surf_fin) matByName.mat_surf_fin.color.set(p.fin);
    if (matByName.mat_neon_accent) {
      matByName.mat_neon_accent.color.set(nHex);
      setDayEmissive(matByName.mat_neon_accent, nHex, 0.16);
      setNightEmissive(matByName.mat_neon_accent, nHex, 1.45);
    }
  });

  // Analytical surfboard outline, thickness foil, and rocker curve evaluators
  const evalHalfW = (u) => {
    const t = Math.max(0, Math.min(1, u));
    if (t <= 0.02) return L.boardHalfW * (0.30 + (t / 0.02) * 0.28);
    if (t < 0.56) {
      const k = (t - 0.02) / 0.54;
      return L.boardHalfW * (0.58 + 0.42 * Math.sin(k * Math.PI * 0.5));
    }
    const k = (t - 0.56) / 0.44;
    return L.boardHalfW * Math.pow(Math.cos(k * Math.PI * 0.5), 0.72);
  };
  const evalHalfT = (u) => {
    const t = Math.max(0, Math.min(1, u));
    return L.boardHalfT * (0.42 + 0.58 * Math.sin(Math.pow(t, 0.85) * Math.PI));
  };
  const evalRockerZ = (u) => {
    const t = Math.max(0, Math.min(1, u));
    const noseKick = Math.pow(Math.max(0, (t - 0.58) / 0.42), 2.1) * 0.088 * S;
    const tailKick = Math.pow(Math.max(0, (0.28 - t) / 0.28), 2.0) * 0.032 * S;
    return noseKick + tailKick;
  };
  const boardToWorld = (lx, ly, lz) => {
    const c = Math.cos(L.tiltRad);
    const s = Math.sin(L.tiltRad);
    return [
      lx,
      L.cradleY + ly * c + lz * s,
      L.boardBaseZ - ly * s + lz * c
    ];
  };

  // Cross-section profile: domed deck (+Z via +Y in 2D), G2 rolled rails (±X), subtly convex hull (-Z)
  const boardProfile = [];
  const pSeg = 16;
  for (let i = 0; i < pSeg; i++) {
    const a = (i / pSeg) * Math.PI * 2;
    const cx = Math.cos(a);
    const sy = Math.sin(a);
    const dome = sy >= 0 ? Math.pow(sy, 0.82) * 1.06 : -Math.pow(-sy, 0.96) * 0.78;
    boardProfile.push([cx, dome]);
  }

  // ---- 1. Grounded Street Concrete Plinth & Tail Cradle ----
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.014 * S, 2, 2.5));
  const plinthMesh = markNamedPart(makeMesh('curb_plinth', plinthGeo, matPlinth));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const footGeo = makeRoundedBox(0.085 * S, L.footH + 0.008 * S, 0.085 * S, 0.008 * S, 1, 2.4);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matPad);
      foot.position.set(sx * (L.plinthW * 0.5 - 0.075 * S), L.footH * 0.5, sz * (L.plinthD * 0.5 - 0.075 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const stripeGeo = makeRoundedBox(L.plinthW - 0.04 * S, 0.020 * S, 0.014 * S, 0.004 * S, 1, 2.4);
  const frontStripe = makeMesh('plinth_front_stripe', stripeGeo, matNeon, false);
  frontStripe.position.set(0, L.footH + L.plinthH * 0.5, L.plinthD * 0.5 + 0.002 * S);
  animGroup.add(frontStripe);
  stripeGeo.dispose();

  const cradleBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.052 * S, 0.16 * S, 0.010 * S, 1, 2.6));
  const cradleBase = markNamedPart(makeMesh('tail_cradle_base', cradleBaseGeo, matDarkMetal));
  cradleBase.position.set(0, L.plinthTopY + 0.018 * S, L.boardBaseZ + 0.012 * S);
  animGroup.add(cradleBase);
  cradleBaseGeo.dispose();

  const cradlePadGeo = makeRoundedBox(0.32 * S, 0.032 * S, 0.13 * S, 0.008 * S, 1, 2.3);
  const cradlePad = makeMesh('tail_cradle_pad', cradlePadGeo, matPad);
  cradlePad.position.set(0, L.plinthTopY + 0.036 * S, L.boardBaseZ + 0.012 * S);
  animGroup.add(cradlePad);
  cradlePadGeo.dispose();

  // ---- 2. Surfboard Assembly (Built Upright for Exact Decal Raycasting, Then Tilted) ----
  const boardTiltGroup = markNamedPart(makeGroup('surfboard_assembly'));
  boardTiltGroup.position.set(0, L.cradleY, L.boardBaseZ);
  animGroup.add(boardTiltGroup);

  const uList = [0.0, 0.015, 0.05, 0.14, 0.28, 0.44, 0.60, 0.74, 0.86, 0.94, 0.985, 1.0];
  const boardPath = [];
  const boardStations = [];
  for (const u of uList) {
    boardPath.push([0, u * L.boardH, evalRockerZ(u)]);
    const isCap = u === 0.0 || u === 1.0;
    boardStations.push({
      t: u,
      profile: boardProfile,
      scaleX: isCap ? 0.010 * S : evalHalfW(u),
      scaleY: isCap ? 0.008 * S : evalHalfT(u)
    });
  }
  const boardGeo = makeLoftSurface(boardPath, boardStations, {
    tubularSeg: 26,
    radialSeg: pSeg,
    normalHint: [1, 0, 0],
    binormalHint: [0, 0, 1],
    smoothStep: true,
    smoothCapNormals: true
  });
  const boardMesh = markNamedPart(makeMesh('surfboard_body', boardGeo, matDeck));
  boardTiltGroup.add(boardMesh);
  boardGeo.dispose();

  // Center timber stringer along deck (+Z) and hull (-Z)
  const strDeckPts = [];
  const strHullPts = [];
  for (let i = 0; i <= 12; i++) {
    const u = 0.03 + (i / 12) * 0.93;
    const rz = evalRockerZ(u);
    const ht = evalHalfT(u);
    strDeckPts.push([0, u * L.boardH, rz + ht * 0.94]);
    strHullPts.push([0, u * L.boardH, rz - ht * 0.68]);
  }
  const strDeckGeo = makeTaperedTube(strDeckPts, 0.0085 * S, 20, 6, { profile: 'strap', aspect: 0.45, normalHint: [0, 0, 1] });
  const strDeck = markNamedPart(makeMesh('board_stringer_deck', strDeckGeo, matStringer));
  boardTiltGroup.add(strDeck);
  strDeckGeo.dispose();

  const strHullGeo = makeTaperedTube(strHullPts, 0.0085 * S, 20, 6, { profile: 'strap', aspect: 0.45, normalHint: [0, 0, -1] });
  const strHull = makeMesh('board_stringer_hull', strHullGeo, matStringer);
  boardTiltGroup.add(strHull);
  strHullGeo.dispose();

  // Urban TPU Rail Guards & Localized Glowing Neon Rail Piping
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const guardPts = [];
    const neonPts = [];
    for (let i = 0; i <= 12; i++) {
      const u = 0.14 + (i / 12) * 0.78;
      guardPts.push([sx * (evalHalfW(u) - 0.003 * S), u * L.boardH, evalRockerZ(u)]);
    }
    for (let i = 0; i <= 10; i++) {
      const u = 0.24 + (i / 10) * 0.56;
      neonPts.push([sx * (evalHalfW(u) + 0.004 * S), u * L.boardH, evalRockerZ(u) + 0.006 * S]);
    }
    const guardGeo = makeTaperedTube(guardPts, 0.011 * S, 20, 8, { profile: 'd_trim', normalHint: [sx, 0, 0] });
    const guardMesh = makeMesh(`rail_guard_${tag}`, guardGeo, matPad);
    boardTiltGroup.add(guardMesh);
    guardGeo.dispose();

    const neonGeo = makeTaperedTube(neonPts, 0.0055 * S, 18, 6, { profile: 'round' });
    const neonMesh = makeMesh(`neon_rail_strip_${tag}`, neonGeo, matNeon, false);
    boardTiltGroup.add(neonMesh);
    neonGeo.dispose();
  }

  // Sculpted Nose Bumper Guard
  const noseGeo = makeRoundedBox(0.088 * S, 0.075 * S, 0.044 * S, 0.018 * S, 2, 2.2, 0.55);
  const noseBumper = markNamedPart(makeMesh('nose_bumper_cap', noseGeo, matPad));
  noseBumper.position.set(0, L.boardH * 0.985, evalRockerZ(0.985));
  boardTiltGroup.add(noseBumper);
  noseGeo.dispose();

  // Multi-Piece EVA Tail Traction Pad (+Z Deck)
  const padU = 0.17;
  const padY = L.boardH * padU;
  const padZ = evalRockerZ(padU) + evalHalfT(padU) * 0.96;
  const padMainGeo = makeBeveledExtrude(
    [
      [-0.105 * S, -0.14 * S], [0.105 * S, -0.14 * S],
      [0.142 * S, 0.14 * S], [0.065 * S, 0.175 * S],
      [-0.065 * S, 0.175 * S], [-0.142 * S, 0.14 * S]
    ],
    0.014 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.016 * S, bevelSegments: 1 }
  );
  const padMain = markNamedPart(makeMesh('eva_traction_pad', padMainGeo, matPad));
  padMain.position.set(0, padY, padZ);
  boardTiltGroup.add(padMain);
  padMainGeo.dispose();

  const archGeo = makeRoundedBox(0.036 * S, 0.21 * S, 0.018 * S, 0.008 * S, 1, 2.3);
  const archBar = makeMesh('traction_arch_bar', archGeo, matFin);
  archBar.position.set(0, padY + 0.01 * S, padZ + 0.010 * S);
  boardTiltGroup.add(archBar);
  archGeo.dispose();

  const kickGeo = makeRoundedBox(0.19 * S, 0.046 * S, 0.028 * S, 0.008 * S, 1, 2.3);
  const tailKick = makeMesh('traction_tail_kick', kickGeo, matPad);
  tailKick.position.set(0, padY - 0.135 * S, padZ + 0.014 * S);
  tailKick.rotation.x = -0.35;
  boardTiltGroup.add(tailKick);
  kickGeo.dispose();

  // Recessed Leash Plug & Asymmetric Coiled Ankle Leash Stub
  const plugU = 0.048;
  const plugGeo = makeLatheProfile([
    [0, -0.010 * S], [L.rPlug, -0.010 * S], [L.rPlug, 0.006 * S],
    [L.rPlug * 0.72, 0.006 * S], [L.rPlug * 0.72, 0.002 * S], [0, 0.002 * S]
  ], 12);
  const leashPlug = markNamedPart(makeMesh('tail_leash_plug', plugGeo, matDarkMetal));
  leashPlug.rotation.x = Math.PI * 0.5;
  leashPlug.position.set(0, L.boardH * plugU, evalRockerZ(plugU) + evalHalfT(plugU) * 0.92);
  boardTiltGroup.add(leashPlug);
  plugGeo.dispose();

  const cordPts = [
    [0, L.boardH * plugU, evalRockerZ(plugU) + evalHalfT(plugU) + 0.006 * S],
    [0.065 * S, L.boardH * 0.075, evalRockerZ(0.075) + evalHalfT(0.075) + 0.026 * S],
    [0.145 * S, L.boardH * 0.115, evalRockerZ(0.115) + 0.028 * S],
    [0.195 * S, L.boardH * 0.095, evalRockerZ(0.095) - 0.015 * S]
  ];
  const cordGeo = makeTaperedTube(cordPts, 0.007 * S, 16, 6, { profile: 'round' });
  const leashCord = makeMesh('ankle_leash_cord', cordGeo, matNeon, false);
  boardTiltGroup.add(leashCord);
  cordGeo.dispose();

  const cuffGeo = makeRoundedBox(0.056 * S, 0.068 * S, 0.046 * S, 0.014 * S, 1, 2.2);
  const ankleCuff = makeMesh('ankle_leash_cuff', cuffGeo, matPad);
  ankleCuff.position.set(0.195 * S, L.boardH * 0.092, evalRockerZ(0.095) - 0.015 * S);
  ankleCuff.rotation.set(0.22, -0.35, 0.18);
  boardTiltGroup.add(ankleCuff);
  cuffGeo.dispose();

  // ---- 3. 512px Street-Art Deck Decal & Hull Spec Stencil ----
  const matDeckDecal = makeCanvasDecal('mat_surf_deck_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = pal.graphicBg;
    ctx2d.beginPath();
    ctx2d.roundRect(18, 18, w - 36, h - 36, 26);
    ctx2d.fill();
    ctx2d.strokeStyle = pal.graphicMain;
    ctx2d.lineWidth = 8;
    ctx2d.stroke();

    // Diagonal street-art speed stripes
    ctx2d.fillStyle = pal.graphicAlt;
    for (let i = 0; i < 3; i++) {
      const y0 = 64 + i * 38;
      ctx2d.beginPath();
      ctx2d.moveTo(32, y0 + 24);
      ctx2d.lineTo(w - 32, y0 - 18);
      ctx2d.lineTo(w - 32, y0);
      ctx2d.lineTo(32, y0 + 42);
      ctx2d.closePath();
      ctx2d.fill();
    }

    // Center urban wave-bolt emblem
    ctx2d.fillStyle = pal.graphicMain;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.50, 56, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = pal.graphicBg;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5 + 14, h * 0.50 - 38);
    ctx2d.lineTo(w * 0.5 - 24, h * 0.50 + 4);
    ctx2d.lineTo(w * 0.5 + 2, h * 0.50 + 4);
    ctx2d.lineTo(w * 0.5 - 14, h * 0.50 + 38);
    ctx2d.lineTo(w * 0.5 + 26, h * 0.50 - 6);
    ctx2d.lineTo(w * 0.5, h * 0.50 - 6);
    ctx2d.closePath();
    ctx2d.fill();

    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('METRO SURF', w * 0.5, h - 98, w - 68);
    ctx2d.fillStyle = pal.graphicMain;
    ctx2d.font = 'bold 28px monospace';
    ctx2d.fillText('DIV-08 // URBAN', w * 0.5, h - 54, w - 68);
  }, { width: 320, height: 512, roughness: 0.36, metalness: 0.08 });

  mountSurfaceDecal('deck_graffiti_decal', boardMesh, matDeckDecal, [0.31 * S, 0.54 * S], {
    face: '+z',
    offsetUV: [0, 0.14 * S],
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    parent: boardTiltGroup
  });

  const matHullDecal = makeCanvasDecal('mat_surf_hull_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = pal.graphicBg;
    ctx2d.fillRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = pal.graphicMain;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 34px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('OP3D-SHAPER', w * 0.5, 62, w - 44);
    ctx2d.fillStyle = pal.graphicAlt;
    ctx2d.font = 'bold 26px monospace';
    ctx2d.fillText(`${boardHeight.toFixed(2)}M  ${finSetup.toUpperCase()}`, w * 0.5, 104, w - 44);
  }, { width: 256, height: 128, roughness: 0.38, metalness: 0.10 });

  mountSurfaceDecal('hull_spec_decal', boardMesh, matHullDecal, [0.24 * S, 0.11 * S], {
    face: '-z',
    offsetUV: [0, 0.18 * S],
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    parent: boardTiltGroup
  });

  // ---- 4. Modular Sculpted Airfoil Fins on Hull (-Z Back View) ----
  const finPts = [
    [0.0, 0.068 * S],
    [-0.020 * S, 0.025 * S],
    [-0.095 * S, -0.025 * S],
    [-0.125 * S, -0.082 * S],
    [-0.088 * S, -0.092 * S],
    [-0.030 * S, -0.065 * S],
    [0.0, -0.056 * S]
  ];
  const finGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(finPts, 0.011 * S, 0.0035 * S, {
    axis: 'x',
    cornerRadius: 0.010 * S,
    bevelSegments: 1
  }));
  const finBoxGeo = makeRoundedBox(0.028 * S, 0.135 * S, 0.018 * S, 0.004 * S, 1, 2.4);

  const finSpecs = finSetup === 'twin'
    ? [
        { tag: 'twin_l', x: 0.115 * S, u: 0.16, scale: 1.18, cant: 0.12 },
        { tag: 'twin_r', x: -0.115 * S, u: 0.16, scale: 1.18, cant: -0.12 }
      ]
    : finSetup === 'quad'
      ? [
          { tag: 'front_l', x: 0.130 * S, u: 0.21, scale: 1.0, cant: 0.12 },
          { tag: 'front_r', x: -0.130 * S, u: 0.21, scale: 1.0, cant: -0.12 },
          { tag: 'rear_l', x: 0.082 * S, u: 0.11, scale: 0.82, cant: 0.08 },
          { tag: 'rear_r', x: -0.082 * S, u: 0.11, scale: 0.82, cant: -0.08 }
        ]
      : [
          { tag: 'center', x: 0, u: 0.11, scale: 1.05, cant: 0 },
          { tag: 'side_l', x: 0.120 * S, u: 0.19, scale: 0.96, cant: 0.11 },
          { tag: 'side_r', x: -0.120 * S, u: 0.19, scale: 0.96, cant: -0.11 }
        ];

  for (const fs of finSpecs) {
    const fY = L.boardH * fs.u;
    const fZ = evalRockerZ(fs.u) - evalHalfT(fs.u) * 0.72;
    const box = makeMesh(`fin_box_${fs.tag}`, finBoxGeo, matDarkMetal);
    box.position.set(fs.x, fY, fZ);
    boardTiltGroup.add(box);

    const fin = makeMesh(`surf_fin_${fs.tag}`, finGeo, matFin);
    fin.position.set(fs.x, fY, fZ + 0.008 * S);
    fin.scale.set(1, fs.scale, fs.scale);
    fin.rotation.y = fs.cant;
    boardTiltGroup.add(fin);
  }
  finGeo.dispose();
  finBoxGeo.dispose();

  // Apply stylish backward lean AFTER decals & fins are mounted cleanly in local frame
  boardTiltGroup.rotation.x = -L.tiltRad;

  // ---- 5. Structural Support: Full Industrial A-Frame Rack vs Compact Street Boot ----
  if (hasDisplayRack) {
    const clampU = 0.44;
    const railX = evalHalfW(clampU);
    const clampYLocal = L.boardH * clampU;
    const clampZLocal = evalRockerZ(clampU);

    const flangeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.022 * S, 0.36 * S, 0.006 * S, 1, 2.6));
    const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.016 * S, 6);
    const clampBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.088 * S, 0.115 * S, 0.010 * S, 1, 2.5));
    const clampPadGeo = makeRoundedBox(0.028 * S, 0.072 * S, 0.095 * S, 0.006 * S, 1, 2.2);

    let rearAnchorL = [0, 0, 0];
    let rearAnchorR = [0, 0, 0];

    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const clampWorld = boardToWorld(sx * (railX + 0.018 * S), clampYLocal, clampZLocal);
      const flangeX = sx * (L.plinthW * 0.5 - 0.095 * S);
      const flangeY = L.plinthTopY + 0.008 * S;

      const flange = makeMesh(`rack_flange_${tag}`, flangeGeo, matDarkMetal);
      flange.position.set(flangeX, flangeY, -0.02 * S);
      animGroup.add(flange);

      for (const [bIdx, bz] of [[1, 0.12 * S], [2, -0.16 * S]]) {
        const bolt = makeMesh(`rack_bolt_${tag}_${bIdx}`, boltGeo, matRackSteel);
        bolt.position.set(flangeX, flangeY + 0.012 * S, bz);
        animGroup.add(bolt);
      }

      const frontFootPos = [flangeX, flangeY + 0.004 * S, 0.10 * S];
      const rearFootPos = [flangeX, flangeY + 0.004 * S, -0.15 * S];
      makeStrutBetween(`rack_strut_front_${tag}`, frontFootPos, clampWorld, L.rTube, matRackSteel, { embed: 0.014 * S, radialSeg: 10, parent: animGroup });
      makeStrutBetween(`rack_strut_rear_${tag}`, rearFootPos, clampWorld, L.rTube, matRackSteel, { embed: 0.014 * S, radialSeg: 10, parent: animGroup });

      const midRear = [
        rearFootPos[0] * 0.55 + clampWorld[0] * 0.45,
        rearFootPos[1] * 0.55 + clampWorld[1] * 0.45,
        rearFootPos[2] * 0.55 + clampWorld[2] * 0.45
      ];
      if (sx > 0) rearAnchorL = midRear;
      else rearAnchorR = midRear;

      const clamp = markNamedPart(makeMesh(`rack_clamp_${tag}`, clampBodyGeo, matDarkMetal));
      clamp.position.set(clampWorld[0], clampWorld[1], clampWorld[2]);
      clamp.rotation.x = -L.tiltRad;
      animGroup.add(clamp);

      const pad = makeMesh(`rack_clamp_pad_${tag}`, clampPadGeo, matPad);
      pad.position.set(clampWorld[0] - sx * 0.018 * S, clampWorld[1], clampWorld[2]);
      pad.rotation.x = -L.tiltRad;
      animGroup.add(pad);
    }

    makeStrutBetween('rack_rear_crossbar', rearAnchorL, rearAnchorR, L.rTube * 0.88, matRackSteel, { embed: 0.012 * S, radialSeg: 10, parent: animGroup });

    // Asymmetric focal detail: Side gear hook on left rack + surf wax tin on plinth corner
    const hookPts = [
      [rearAnchorL[0] + 0.010 * S, rearAnchorL[1] + 0.08 * S, rearAnchorL[2]],
      [rearAnchorL[0] + 0.075 * S, rearAnchorL[1] + 0.08 * S, rearAnchorL[2] + 0.01 * S],
      [rearAnchorL[0] + 0.088 * S, rearAnchorL[1] + 0.125 * S, rearAnchorL[2] + 0.015 * S]
    ];
    const hookGeo = makeTaperedTube(hookPts, 0.008 * S, 10, 6, { profile: 'round' });
    const sideHook = markNamedPart(makeMesh('rack_side_hook', hookGeo, matDarkMetal));
    animGroup.add(sideHook);
    hookGeo.dispose();

    const waxTinGeo = makeLatheProfile([
      [0, 0], [L.rWax, 0], [L.rWax, 0.032 * S], [L.rWax * 0.94, 0.036 * S], [0, 0.036 * S]
    ], 14);
    const waxTin = markNamedPart(makeMesh('plinth_wax_tin', waxTinGeo, matFin));
    waxTin.position.set(-L.plinthW * 0.31, L.plinthTopY - 0.002 * S, L.plinthD * 0.28);
    animGroup.add(waxTin);
    waxTinGeo.dispose();

    const waxLidGeo = makeLatheProfile([
      [0, 0], [L.rWax * 1.04, 0], [L.rWax * 1.04, 0.012 * S], [L.rWax * 0.92, 0.015 * S], [0, 0.015 * S]
    ], 14);
    const waxLid = makeMesh('plinth_wax_lid', waxLidGeo, matRackSteel);
    waxLid.position.set(-L.plinthW * 0.31, L.plinthTopY + 0.030 * S, L.plinthD * 0.28);
    animGroup.add(waxLid);
    waxLidGeo.dispose();

    flangeGeo.dispose();
    boltGeo.dispose();
    clampBodyGeo.dispose();
    clampPadGeo.dispose();
  } else {
    // Compact forged steel tail-boot side cheeks gripping lower rails
    const cheekU = 0.12;
    const cheekHalfW = evalHalfW(cheekU);
    const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.18 * S, 0.11 * S, 0.008 * S, 1, 2.5));
    const cheekPadGeo = makeRoundedBox(0.022 * S, 0.15 * S, 0.092 * S, 0.005 * S, 1, 2.2);
    const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.022 * S, 6);

    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const cPos = boardToWorld(sx * (cheekHalfW + 0.014 * S), L.boardH * cheekU * 0.55, evalRockerZ(cheekU));
      const cheek = markNamedPart(makeMesh(`boot_cheek_${tag}`, cheekGeo, matDarkMetal));
      cheek.position.set(cPos[0], L.plinthTopY + 0.088 * S, cPos[2]);
      cheek.rotation.x = -L.tiltRad;
      animGroup.add(cheek);

      const pad = makeMesh(`boot_cheek_pad_${tag}`, cheekPadGeo, matPad);
      pad.position.set(cPos[0] - sx * 0.014 * S, L.plinthTopY + 0.088 * S, cPos[2]);
      pad.rotation.x = -L.tiltRad;
      animGroup.add(pad);

      const bolt = makeMesh(`boot_bolt_${tag}`, boltGeo, matRackSteel);
      bolt.rotation.z = Math.PI * 0.5;
      bolt.position.set(cPos[0] + sx * 0.016 * S, L.plinthTopY + 0.095 * S, cPos[2]);
      animGroup.add(bolt);
    }
    cheekGeo.dispose();
    cheekPadGeo.dispose();
    boltGeo.dispose();
  }

  // ---- 6. Standard Sockets & Analytical Colliders ----
  addSocket('slot_1', animGroup, [L.plinthW * 0.28, L.plinthTopY, L.plinthD * 0.26], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_2', boardTiltGroup, [0, L.boardH * 0.72, evalRockerZ(0.72) + evalHalfT(0.72) + 0.008 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  const noseWorld = boardToWorld(0, L.boardH + 0.02 * S, evalRockerZ(1.0));
  addSocket('top_stack', animGroup, noseWorld, [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });

  addAutoCollider(plinthMesh, {
    name: 'col_surfboard_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(boardMesh, {
    name: 'col_surfboard_body',
    type: 'box',
    parentNode: boardTiltGroup,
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