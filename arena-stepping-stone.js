// Asset: arena_stepping_stone | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Sculpted octagonal arena stepping stone with recessed rune medallion, perimeter curbs, forged iron clamps, and corner pylons.
// Rig: static_diorama | Pivot: bottom-center | Align: auto-bottom

export const meta = {
  id: 'arena_stepping_stone',
  name: 'Arena Stepping Stone',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.95,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'steppable_platform', 'gameplay_trigger', 'customizable_colorway'],
  sceneTags: ['arena', 'stepping_stone', 'platform', 'trigger', 'stone', 'dungeon', 'minigame'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of stepping stone for character footing, pickups, or stacked arena props',
    slot_1: 'Front-left perimeter mount for small arena torches or boundary markers',
    slot_2: 'Front-right perimeter mount for small arena torches or boundary markers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'colosseum_travertine',
      options: ['colosseum_travertine', 'obsidian_rune', 'mossy_ruin']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    stoneWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.36,
      min: 0.96,
      max: 1.80,
      step: 0.04
    },
    clampCount: {
      type: 'number',
      group: 'structure',
      default: 4,
      min: 0,
      max: 8,
      step: 4
    },
    hasRunePylons: {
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Colosseum Stepping Stone',
      values: { colorway: 'colosseum_travertine', accentColor: '', stoneWidth: 1.36, clampCount: 4, hasRunePylons: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Ruin Pad',
      values: { colorway: 'mossy_ruin', accentColor: '', stoneWidth: 0.96, clampCount: 0, hasRunePylons: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Champion Dais',
      values: { colorway: 'colosseum_travertine', accentColor: '#FF9E2C', stoneWidth: 1.80, clampCount: 8, hasRunePylons: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Arcane Night Trigger',
      values: { colorway: 'obsidian_rune', accentColor: '#00E5FF', stoneWidth: 1.44, clampCount: 4, hasRunePylons: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Ironbound Slab',
      values: { colorway: 'mossy_ruin', accentColor: '#3FB950', stoneWidth: 1.60, clampCount: 8, hasRunePylons: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'arena_spike_trap',
    'arena_brazier_pillar',
    'arena_pressure_plate',
    'arena_boundary_barrier'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
    makeLatheProfile, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['colosseum_travertine', 'obsidian_rune', 'mossy_ruin'], 'colosseum_travertine');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const stoneWidth = clamp(options.stoneWidth, 0.96, 1.80, 1.36);
  const clampCountRaw = clampInt(options.clampCount, 0, 8, 4);
  const clampCount = clampCountRaw >= 6 ? 8 : (clampCountRaw >= 2 ? 4 : 0);
  const hasRunePylons = options.hasRunePylons !== undefined ? Boolean(options.hasRunePylons) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, stoneWidth, clampCount, hasRunePylons, nightMode, scale: scaleVal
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
    colosseum_travertine: {
      stoneMain: '#B9AE9A',
      stoneTrim: '#CFC4B0',
      stoneDark: '#7C7468',
      iron: '#3A414A',
      brass: '#D4A24C',
      organic: '#C99B63',
      rune: '#FF9E2C'
    },
    obsidian_rune: {
      stoneMain: '#474E5B',
      stoneTrim: '#636D7D',
      stoneDark: '#2E333B',
      iron: '#2A3038',
      brass: '#B8C4D0',
      organic: '#3B4252',
      rune: '#00E5FF'
    },
    mossy_ruin: {
      stoneMain: '#7E868C',
      stoneTrim: '#98A1A6',
      stoneDark: '#525964',
      iron: '#434A52',
      brass: '#C79B50',
      organic: '#56A846',
      rune: '#3FB950'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.colosseum_travertine;
  const runeHex = resolveHex(accentColor, pal.rune);

  const S = scaleVal;
  const rDeck = stoneWidth * 0.5 * S;
  const rPlinth = rDeck * 1.08;
  const rDrum = rDeck * 0.93;
  const plinthH = 0.095 * S;
  const drumH = 0.145 * S;
  const deckH = 0.105 * S;
  const deckTopY = plinthH + drumH + deckH - 0.024 * S;
  const wellSize = rDeck * 0.84;
  const wellH = 0.056 * S;
  const rBezel = wellSize * 0.36;
  const rDisc = rBezel * 0.88;
  const discH = 0.022 * S;
  const slotOffset = rDeck * 0.56;

  const L = strictLayout({
    S,
    rDeck,
    rPlinth,
    rDrum,
    plinthH,
    drumH,
    deckH,
    deckTopY,
    wellSize,
    wellH,
    rBezel,
    rDisc,
    discH,
    slotOffset
  });

  const matStoneMain = makeMat('mat_stone_main', 'stone_mineral', {
    color: pal.stoneMain,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matStoneTrim = makeMat('mat_stone_trim', 'secondary_trim', {
    color: pal.stoneTrim,
    roughness: 0.82,
    metalness: 0.03,
    microTexture: true,
    microKind: 'stone',
    weathering: 'subtle'
  });
  const matStoneDark = makeMat('mat_stone_dark', 'stone_mineral', {
    color: pal.stoneDark,
    roughness: 0.91,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone',
    weathering: 'subtle'
  });
  const matIron = makeMat('mat_iron_hardware', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.32,
    metalness: 0.55,
    hdrMetalness: 0.88,
    microTexture: true,
    microKind: 'metal'
  });
  const matBrass = makeMat('mat_brass_trim', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matOrganic = makeMat('mat_moss_sand', 'primary_surface', {
    color: pal.organic,
    roughness: 0.86,
    metalness: 0.0,
    microTexture: true,
    microKind: 'stone'
  });
  const matRuneCore = makeMat('mat_rune_core', 'emissive_core', {
    color: runeHex,
    roughness: 0.14,
    metalness: 0.15,
    emissive: runeHex,
    emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: runeHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: runeHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.colosseum_travertine;
    const rColor = rHex(applied.accentColor, p.rune);
    if (matByName.mat_stone_main) matByName.mat_stone_main.color.set(p.stoneMain);
    if (matByName.mat_stone_trim) matByName.mat_stone_trim.color.set(p.stoneTrim);
    if (matByName.mat_stone_dark) matByName.mat_stone_dark.color.set(p.stoneDark);
    if (matByName.mat_iron_hardware) matByName.mat_iron_hardware.color.set(p.iron);
    if (matByName.mat_brass_trim) matByName.mat_brass_trim.color.set(p.brass);
    if (matByName.mat_moss_sand) matByName.mat_moss_sand.color.set(p.organic);
    if (matByName.mat_rune_core) {
      matByName.mat_rune_core.color.set(rColor);
      setDayEmissive(matByName.mat_rune_core, rColor, 0.22);
      setNightEmissive(matByName.mat_rune_core, rColor, 1.45);
    }
    if (matByName.mat_arena_rune_decal) {
      setDayEmissive(matByName.mat_arena_rune_decal, rColor, 0.16);
      setNightEmissive(matByName.mat_arena_rune_decal, rColor, 1.10);
    }
  });

  const makeOctagonPts = (rad) => {
    const pts = [];
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
      pts.push([Math.cos(a) * rad, Math.sin(a) * rad]);
    }
    return pts;
  };

  // Primary massing: stepped octagonal plinth -> recessed drum -> beveled deck cap
  const plinthGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeOctagonPts(L.rPlinth),
    L.plinthH,
    0.016 * S,
    { axis: 'y', cornerRadius: 0.045 * S, bevelSegments: 2 }
  ));
  const plinthMesh = markNamedPart(makeMesh('stone_plinth_base', plinthGeo, matStoneDark));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const drumGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeOctagonPts(L.rDrum),
    L.drumH,
    0.014 * S,
    { axis: 'y', cornerRadius: 0.038 * S, bevelSegments: 2 }
  ));
  const drumMesh = markNamedPart(makeMesh('stone_drum_core', drumGeo, matStoneTrim));
  drumMesh.position.set(0, L.plinthH + L.drumH * 0.5 - 0.012 * S, 0);
  animGroup.add(drumMesh);
  drumGeo.dispose();

  const deckGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeOctagonPts(L.rDeck),
    L.deckH,
    0.018 * S,
    { axis: 'y', cornerRadius: 0.042 * S, bevelSegments: 2 }
  ));
  const deckMesh = markNamedPart(makeMesh('stone_deck_cap', deckGeo, matStoneMain));
  deckMesh.position.set(0, L.plinthH + L.drumH + L.deckH * 0.5 - 0.024 * S, 0);
  animGroup.add(deckMesh);
  deckGeo.dispose();

  // Secondary: upward-opening central recessed rune basin
  const wellGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
    L.wellSize, L.wellH, L.wellSize,
    0.055 * S, L.wellH * 0.58, 0.012 * S,
    { upAxis: '+y' }
  ));
  const wellMesh = markNamedPart(makeMesh('stone_recess_well', wellGeo, matStoneTrim));
  wellMesh.position.set(0, L.deckTopY + L.wellH * 0.34, 0);
  wellMesh.rotation.y = Math.PI / 4;
  animGroup.add(wellMesh);
  wellGeo.dispose();

  // Secondary: turned brass bezel ring + closed medallion disc + central rune crystal
  const bezelGeo = new THREE.TorusGeometry(L.rBezel, 0.018 * S, 10, 24);
  const bezelMesh = markNamedPart(makeMesh('rune_bezel_ring', bezelGeo, matBrass));
  bezelMesh.rotation.x = Math.PI / 2;
  bezelMesh.position.set(0, L.deckTopY + L.wellH * 0.32, 0);
  animGroup.add(bezelMesh);
  bezelGeo.dispose();

  const discGeo = makeLatheProfile([
    [0, 0],
    [L.rDisc, 0],
    [L.rDisc, L.discH * 0.72],
    [L.rDisc * 0.94, L.discH],
    [0, L.discH]
  ], 24);
  const discMesh = markNamedPart(makeMesh('rune_center_disc', discGeo, matStoneDark));
  discMesh.position.set(0, L.deckTopY + L.wellH * 0.16, 0);
  animGroup.add(discMesh);
  discGeo.dispose();

  const matRuneDecal = makeCanvasDecal('mat_arena_rune_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#252B33';
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.43, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.strokeStyle = runeHex;
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.33, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.lineWidth = 6;
    for (let i = 0; i < 8; i++) {
      const ang = (i / 8) * Math.PI * 2;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(ang) * w * 0.21, cy + Math.sin(ang) * w * 0.21);
      ctx2d.lineTo(cx + Math.cos(ang) * w * 0.39, cy + Math.sin(ang) * w * 0.39);
      ctx2d.stroke();
    }

    ctx2d.fillStyle = '#E6D6B8';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ARENA', cx, cy + w * 0.26, w * 0.52);
  }, {
    width: 256,
    height: 256,
    roughness: 0.42,
    metalness: 0.18,
    clipCircle: true,
    dayEmissive: runeHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: runeHex,
    nightEmissiveIntensity: 1.10,
    nightUseAccent: true
  });

  const decalDiameter = L.rDisc * 2 * 0.88;
  mountSurfaceDecal('arena_rune_decal', discMesh, matRuneDecal, [decalDiameter, decalDiameter], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const coreGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.052 * S, 0)));
  const coreGem = markNamedPart(makeMesh('rune_core_gem', coreGemGeo, matRuneCore, false));
  coreGem.scale.set(1.0, 0.58, 1.0);
  coreGem.position.set(0, L.deckTopY + L.wellH * 0.16 + L.discH + 0.014 * S, 0);
  animGroup.add(coreGem);
  coreGemGeo.dispose();

  // Secondary: 4 cardinal glowing rune inlay channels
  const chanLen = Math.max(0.14 * S, L.rDeck * 0.32);
  const chanGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.018 * S, chanLen, 0.006 * S, 1, 2.4));
  const chanMidR = L.wellSize * 0.52 + chanLen * 0.36;
  for (let i = 0; i < 4; i++) {
    const ang = i * (Math.PI / 2);
    const chan = makeMesh(`rune_channel_${i + 1}`, chanGeo, matRuneCore, false);
    chan.position.set(Math.sin(ang) * chanMidR, L.deckTopY + 0.008 * S, Math.cos(ang) * chanMidR);
    chan.rotation.y = ang;
    animGroup.add(chan);
  }
  chanGeo.dispose();

  // Secondary: 8 sculpted perimeter stone curbs with organic micro-tilts
  const curbW = L.rDeck * 0.52;
  const curbH = 0.044 * S;
  const curbD = 0.105 * S;
  const curbGeo = bakeConvexEdgeHighlight(makeRoundedBox(curbW, curbH, curbD, 0.012 * S, 2, 2.4, 0.92));
  const curbR = L.rDeck * 0.83;
  for (let i = 0; i < 8; i++) {
    const ang = (i / 8) * Math.PI * 2;
    const curb = makeMesh(`stone_curb_${i + 1}`, curbGeo, i % 2 === 0 ? matStoneTrim : matStoneMain);
    const microTiltX = (rand() - 0.5) * 0.045;
    const microTiltZ = (rand() - 0.5) * 0.045;
    const microH = (rand() - 0.5) * 0.006 * S;
    curb.position.set(Math.sin(ang) * curbR, L.deckTopY + curbH * 0.34 + microH, Math.cos(ang) * curbR);
    curb.rotation.set(microTiltX, ang, microTiltZ);
    animGroup.add(curb);
  }
  curbGeo.dispose();

  // Secondary: 4 diagonal stone buttresses anchoring the drum to the plinth
  const buttressH = L.drumH + 0.035 * S;
  const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, buttressH, 0.15 * S, 0.016 * S, 2, 2.35, 0.80));
  const buttressR = L.rDrum * 0.96;
  for (let i = 0; i < 4; i++) {
    const ang = i * (Math.PI / 2) + Math.PI / 4;
    const buttress = makeMesh(`stone_buttress_${i + 1}`, buttressGeo, matStoneTrim);
    buttress.position.set(Math.sin(ang) * buttressR, L.plinthH + buttressH * 0.46 - 0.016 * S, Math.cos(ang) * buttressR);
    buttress.rotation.y = ang;
    animGroup.add(buttress);
  }
  buttressGeo.dispose();

  // Secondary: Front (+Z) & Rear (-Z) forged iron arena tie-down rings for directional + back-3/4 polish
  const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.085 * S, 0.032 * S, 0.008 * S, 1, 2.5));
  const ringGeo = new THREE.TorusGeometry(0.046 * S, 0.012 * S, 8, 16);
  for (const [tag, sz] of [['front', 1], ['back', -1]]) {
    const plate = makeMesh(`arena_ring_plate_${tag}`, plateGeo, matIron);
    plate.position.set(0, L.plinthH + L.drumH * 0.48, sz * (L.rDrum * 0.92 + 0.008 * S));
    animGroup.add(plate);

    const ring = makeMesh(`arena_anchor_ring_${tag}`, ringGeo, matBrass);
    ring.position.set(0, L.plinthH + L.drumH * 0.42, sz * (L.rDrum * 0.92 + 0.034 * S));
    ring.rotation.x = sz * 0.35;
    animGroup.add(ring);
  }
  plateGeo.dispose();
  ringGeo.dispose();

  // Tertiary: Asymmetric organic moss / weathered sand clusters on plinth corners
  const mossGeoA = makeSmoothBlob(0.11 * S, {
    wSeg: 10, hSeg: 8, amp: 0.14, freq: 2.8, scaleX: 1.45, scaleY: 0.48, scaleZ: 1.05, seed: 11
  });
  const mossA = makeMesh('plinth_accent_cluster_1', mossGeoA, matOrganic);
  mossA.position.set(-L.rPlinth * 0.72, L.plinthH * 0.68, -L.rPlinth * 0.56);
  mossA.rotation.y = 0.65;
  animGroup.add(mossA);
  mossGeoA.dispose();

  const mossGeoB = makeSmoothBlob(0.085 * S, {
    wSeg: 10, hSeg: 8, amp: 0.12, freq: 3.1, scaleX: 1.25, scaleY: 0.44, scaleZ: 0.95, seed: 29
  });
  const mossB = makeMesh('plinth_accent_cluster_2', mossGeoB, matOrganic);
  mossB.position.set(L.rPlinth * 0.68, L.plinthH * 0.62, L.rPlinth * 0.48);
  mossB.rotation.y = -0.42;
  animGroup.add(mossB);
  mossGeoB.dispose();

  // Structure Knob 1: Forged iron edge clamps + 1.5x domed brass rivets
  if (clampCount > 0) {
    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, L.deckH + 0.034 * S, 0.088 * S, 0.010 * S, 1, 2.5));
    const rRivet = 0.017 * S;
    const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);
    const clampR = L.rDeck * 0.94;
    for (let i = 0; i < clampCount; i++) {
      const ang = (i / clampCount) * Math.PI * 2 + (clampCount === 4 ? 0 : Math.PI / 8);
      const clampMesh = makeMesh(`iron_clamp_${i + 1}`, clampGeo, matIron);
      clampMesh.position.set(Math.sin(ang) * clampR, L.plinthH + L.drumH + L.deckH * 0.52 - 0.024 * S, Math.cos(ang) * clampR);
      clampMesh.rotation.y = ang;
      animGroup.add(clampMesh);

      const rivet = makeMesh(`clamp_rivet_${i + 1}`, rivetGeo, matBrass);
      rivet.position.set(Math.sin(ang) * (clampR - 0.012 * S), L.deckTopY + 0.026 * S, Math.cos(ang) * (clampR - 0.012 * S));
      animGroup.add(rivet);
    }
    clampGeo.dispose();
    rivetGeo.dispose();
  }

  // Structure Knob 2: 4 low-profile diagonal corner rune pylons with crystal tips
  if (hasRunePylons) {
    const pylonH = 0.145 * S;
    const pylonBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.135 * S, pylonH, 0.135 * S, 0.014 * S, 2, 2.4, 0.78));
    const pylonCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.118 * S, 0.028 * S, 0.118 * S, 0.008 * S, 1, 2.5));
    const pylonGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0)));
    const pylonR = L.rDeck * 0.78;
    for (let i = 0; i < 4; i++) {
      const ang = i * (Math.PI / 2) + Math.PI / 4;
      const px = Math.sin(ang) * pylonR;
      const pz = Math.cos(ang) * pylonR;

      const pBase = markNamedPart(makeMesh(`rune_pylon_base_${i + 1}`, pylonBaseGeo, matStoneTrim));
      pBase.position.set(px, L.deckTopY + pylonH * 0.42, pz);
      pBase.rotation.y = ang;
      animGroup.add(pBase);

      const pCap = makeMesh(`rune_pylon_cap_${i + 1}`, pylonCapGeo, matIron);
      pCap.position.set(px, L.deckTopY + pylonH * 0.90, pz);
      pCap.rotation.y = ang;
      animGroup.add(pCap);

      const pGem = makeMesh(`rune_pylon_crystal_${i + 1}`, pylonGemGeo, matRuneCore, false);
      pGem.scale.set(0.88, 1.35, 0.88);
      pGem.position.set(px, L.deckTopY + pylonH * 0.90 + 0.036 * S, pz);
      pGem.rotation.y = ang + Math.PI / 4;
      animGroup.add(pGem);
    }
    pylonBaseGeo.dispose();
    pylonCapGeo.dispose();
    pylonGemGeo.dispose();
  }

  // Standard sockets & analytical collider
  addSocket('top_stack', animGroup, [0, L.deckTopY + L.wellH * 0.34, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [-L.slotOffset, L.deckTopY + 0.02 * S, L.slotOffset], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_2', animGroup, [L.slotOffset, L.deckTopY + 0.02 * S, L.slotOffset], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_stepping_stone',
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