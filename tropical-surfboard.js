// Asset: tropical_surfboard | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Sculpted fiberglass surfboard on a driftwood A-frame beach stand with selectable fin setup,
// EVA traction pad, deck/hull shaper decals, coiled leash, surf wax tin, and night beach lantern.

export const meta = {
  id: 'tropical_surfboard',
  name: 'Tropical Surfboard',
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
  affordances: ['placeable_floor', 'beach_gear', 'illuminated_night', 'customizable_colorway'],
  sceneTags: ['surfboard', 'beach', 'outdoor', 'tropical', 'camping', 'summer', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Right beach-stand shelf for surf wax, sunscreen, or small camp gear',
    top_stack: 'Center deck mount for stickers, small props, or status signifiers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'tropical_coral',
      options: ['tropical_coral', 'ocean_teal', 'retro_sunset']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boardLength: {
      type: 'number',
      group: 'proportion',
      default: 1.85,
      min: 1.50,
      max: 2.25,
      step: 0.05
    },
    finSetup: {
      type: 'select',
      group: 'structure',
      default: 'thruster',
      options: ['thruster', 'twin', 'single']
    },
    hasBeachGear: {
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
      min: 0.70,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Coral Thruster Board',
      values: { colorway: 'tropical_coral', accentColor: '', boardLength: 1.85, finSetup: 'thruster', hasBeachGear: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Shortboard Twin Fish',
      values: { colorway: 'ocean_teal', accentColor: '', boardLength: 1.55, finSetup: 'twin', hasBeachGear: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Classic Single Longboard',
      values: { colorway: 'retro_sunset', accentColor: '', boardLength: 2.20, finSetup: 'single', hasBeachGear: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Bioluminescent Night Surf',
      values: { colorway: 'ocean_teal', accentColor: '#00E5FF', boardLength: 1.90, finSetup: 'thruster', hasBeachGear: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Sunset Twin Cruiser',
      values: { colorway: 'retro_sunset', accentColor: '#FF9E2C', boardLength: 2.05, finSetup: 'twin', hasBeachGear: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'beach_umbrella_lounger',
    'wooden_surf_shack_sign',
    'insulated_beach_cooler',
    'tiki_bamboo_torch'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeLoftSurface, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['tropical_coral', 'ocean_teal', 'retro_sunset'], 'tropical_coral');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boardLength = clamp(options.boardLength, 1.50, 2.25, 1.85);
  const finSetup = pick(options.finSetup, ['thruster', 'twin', 'single'], 'thruster');
  const hasBeachGear = options.hasBeachGear !== undefined ? Boolean(options.hasBeachGear) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.70, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, boardLength, finSetup, hasBeachGear, nightMode, scale: scaleVal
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
    tropical_coral: {
      deck: '#FFF6E5',
      stripe: '#FF5E5B',
      fin: '#22303C',
      pad: '#2D343D',
      wood: '#9C6B3F',
      stringer: '#6E4726',
      brass: '#D4A24C',
      cuff: '#2F6FD6',
      glow: '#FF9E2C'
    },
    ocean_teal: {
      deck: '#EBF8FA',
      stripe: '#1E96A8',
      fin: '#1B2A38',
      pad: '#25313C',
      wood: '#8A623C',
      stringer: '#5A3A22',
      brass: '#C9A258',
      cuff: '#FF6B5A',
      glow: '#00E5FF'
    },
    retro_sunset: {
      deck: '#FFF0D6',
      stripe: '#E87A24',
      fin: '#5A2C1E',
      pad: '#3B2C26',
      wood: '#8E5830',
      stringer: '#523018',
      brass: '#D9A74A',
      cuff: '#3B8C5A',
      glow: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.tropical_coral;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const boardLen = boardLength * S;
  const halfW = (0.255 + (boardLength - 1.50) * 0.04) * S;
  const boardThick = 0.068 * S;
  const boardBaseY = 0.095 * S;
  const boardPitchRad = -0.105;
  const railH = 0.052 * S;
  const railW = 0.056 * S;
  const standHalfW = halfW + 0.065 * S;
  const standDepth = 0.56 * S;
  const shelfW = 0.28 * S;
  const shelfD = 0.36 * S;
  const shelfX = -standHalfW - shelfW * 0.5 + 0.015 * S;
  const rLantern = 0.064 * S;
  const lanternH = 0.195 * S;
  const rWax = 0.042 * S;
  const waxH = 0.026 * S;
  const rRivet = 0.008 * S;

  const L = strictLayout({
    S, boardLen, halfW, boardThick, boardBaseY, boardPitchRad,
    railH, railW, standHalfW, standDepth, shelfW, shelfD, shelfX,
    rLantern, lanternH, rWax, waxH, rRivet
  });

  const matBoardDeck = makeMat('mat_board_deck', 'primary_surface', {
    color: pal.deck, roughness: 0.16, metalness: 0.04,
    clearcoat: 0.85, clearcoatRoughness: 0.12,
    aoMode: 'warm', weathering: roleProfile.weatheringPreset
  });
  const matBoardStripe = makeMat('mat_board_stripe', 'secondary_trim', {
    color: pal.stripe, roughness: 0.18, metalness: 0.05,
    clearcoat: 0.82, clearcoatRoughness: 0.14
  });
  const matFin = makeMat('mat_board_fin', 'secondary_trim', {
    color: pal.fin, roughness: 0.26, metalness: 0.12,
    clearcoat: 0.45, clearcoatRoughness: 0.22
  });
  const matPad = makeMat('mat_traction_pad', 'secondary_trim', {
    color: pal.pad, roughness: 0.86, metalness: 0.0,
    microTexture: true, microKind: 'rubber', normalScale: 0.55
  });
  const matWood = makeMat('mat_stand_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02,
    microTexture: true, microKind: 'wood'
  });
  const matStringer = makeMat('mat_board_stringer', 'wood_natural', {
    color: pal.stringer, roughness: 0.48, metalness: 0.02
  });
  const matBrass = makeMat('mat_hardware_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matClothCuff = makeMat('mat_leash_cuff', 'cloth_accent', {
    color: pal.cuff, roughness: 0.82, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#D8F1FA', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.46, depthWrite: false
  });
  const matGlow = makeMat('mat_accent_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.14,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.14,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.tropical_coral;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_board_deck) matByName.mat_board_deck.color.set(p.deck);
    if (matByName.mat_board_stripe) matByName.mat_board_stripe.color.set(p.stripe);
    if (matByName.mat_board_fin) matByName.mat_board_fin.color.set(p.fin);
    if (matByName.mat_traction_pad) matByName.mat_traction_pad.color.set(p.pad);
    if (matByName.mat_stand_wood) matByName.mat_stand_wood.color.set(p.wood);
    if (matByName.mat_board_stringer) matByName.mat_board_stringer.color.set(p.stringer);
    if (matByName.mat_hardware_brass) matByName.mat_hardware_brass.color.set(p.brass);
    if (matByName.mat_leash_cuff) matByName.mat_leash_cuff.color.set(p.cuff);
    if (matByName.mat_accent_glow) {
      matByName.mat_accent_glow.color.set(gHex);
      setDayEmissive(matByName.mat_accent_glow, gHex, 0.14);
      setNightEmissive(matByName.mat_accent_glow, gHex, 1.45);
    }
  });

  // ---- Analytical Surfboard Rocker & Planform Evaluators ----
  const evalRockerZ = (u) => {
    const tailKick = Math.pow(Math.max(0, 0.28 - u) / 0.28, 2.0) * 0.024 * S;
    const noseKick = Math.pow(Math.max(0, u - 0.56) / 0.44, 2.2) * 0.072 * S;
    return tailKick + noseKick - 0.005 * S;
  };
  const evalWidthFrac = (u) => {
    if (u <= 0.0) return 0.08;
    if (u >= 1.0) return 0.04;
    if (u < 0.52) {
      const k = u / 0.52;
      return 0.42 + 0.58 * Math.pow(Math.sin(k * Math.PI * 0.5), 0.72);
    }
    const k = (1.0 - u) / 0.48;
    return 0.04 + 0.96 * Math.pow(Math.sin(k * Math.PI * 0.5), 0.76);
  };
  const evalThickFrac = (u) => {
    const s = Math.sin(clamp(u, 0, 1, 0.5) * Math.PI);
    return 0.18 + 0.82 * Math.pow(s, 0.55);
  };
  const boardToWorld = (lx, ly, lz) => {
    const cp = Math.cos(L.boardPitchRad);
    const sp = Math.sin(L.boardPitchRad);
    return [
      lx,
      L.boardBaseY + ly * cp - lz * sp,
      ly * sp + lz * cp
    ];
  };

  // ---- 1. Sculpted Surfboard Assembly ----
  const boardGroup = markNamedPart(makeGroup('surfboard_group'));
  boardGroup.position.set(0, L.boardBaseY, 0);
  boardGroup.rotation.x = L.boardPitchRad;
  animGroup.add(boardGroup);

  const railProfile = [];
  const railPts = 16;
  for (let i = 0; i < railPts; i++) {
    const a = (i / railPts) * Math.PI * 2;
    const ca = Math.cos(a);
    const sa = Math.sin(a);
    const px = Math.sign(ca) * Math.pow(Math.abs(ca), 0.84);
    const py = sa >= 0 ? Math.pow(sa, 0.86) * 0.54 : -Math.pow(-sa, 0.78) * 0.46;
    railProfile.push([px, py]);
  }

  const stationTs = [0.0, 0.03, 0.08, 0.18, 0.34, 0.52, 0.70, 0.84, 0.93, 0.98, 1.0];
  const boardPath = stationTs.map((t) => [0, t * L.boardLen, evalRockerZ(t)]);
  const boardStations = stationTs.map((t) => ({
    t,
    profile: railProfile,
    scaleX: evalWidthFrac(t) * L.halfW,
    scaleY: evalThickFrac(t) * L.boardThick
  }));

  const hullGeo = makeLoftSurface(boardPath, boardStations, {
    tubularSeg: 32,
    radialSeg: railPts,
    normalHint: [1, 0, 0],
    binormalHint: [0, 0, 1],
    smoothCapNormals: true
  });
  const boardMesh = markNamedPart(makeMesh('surfboard_hull', hullGeo, matBoardDeck));
  boardGroup.add(boardMesh);
  hullGeo.dispose();

  // Center wood stringer visible on both deck (+Z) and hull (-Z)
  const stringerPts = [];
  const stringerRadii = [];
  for (let i = 0; i <= 14; i++) {
    const u = 0.025 + (i / 14) * 0.95;
    stringerPts.push([0, u * L.boardLen, evalRockerZ(u)]);
    stringerRadii.push(evalThickFrac(u) * L.boardThick * 0.52 + 0.003 * S);
  }
  const stringerGeo = makeTaperedTube(stringerPts, stringerRadii, 20, 6, {
    profile: 'rect', aspect: 0.14, normalHint: [1, 0, 0], capEnds: true
  });
  const stringerMesh = markNamedPart(makeMesh('surfboard_stringer', stringerGeo, matStringer));
  boardGroup.add(stringerMesh);
  stringerGeo.dispose();

  // Twin resin deck racing stripes + nose chevron band
  for (const sx of [-1, 1]) {
    const stripePts = [];
    const stripeRadii = [];
    for (let i = 0; i <= 12; i++) {
      const u = 0.30 + (i / 12) * 0.56;
      const xOff = sx * evalWidthFrac(u) * L.halfW * 0.30;
      const deckZ = evalRockerZ(u) + evalThickFrac(u) * L.boardThick * 0.50;
      stripePts.push([xOff, u * L.boardLen, deckZ - 0.002 * S]);
      stripeRadii.push(0.014 * S * (0.65 + 0.35 * evalWidthFrac(u)));
    }
    const stripeGeo = makeTaperedTube(stripePts, stripeRadii, 16, 6, {
      profile: 'strap', aspect: 0.22, normalHint: [0, 0, 1], capEnds: true
    });
    const stripeMesh = makeMesh(`surfboard_stripe_${sx > 0 ? 'l' : 'r'}`, stripeGeo, matBoardStripe);
    boardGroup.add(stripeMesh);
    stripeGeo.dispose();

    // Subtle bioluminescent / LED rail accent strips for nightMode
    const glowPts = [];
    const glowRadii = [];
    for (let i = 0; i <= 10; i++) {
      const u = 0.24 + (i / 10) * 0.44;
      const xRail = sx * (evalWidthFrac(u) * L.halfW - 0.002 * S);
      glowPts.push([xRail, u * L.boardLen, evalRockerZ(u) + 0.004 * S]);
      glowRadii.push(0.0055 * S);
    }
    const glowGeo = makeTaperedTube(glowPts, glowRadii, 14, 6, { capEnds: true });
    const glowMesh = makeMesh(`surfboard_rail_glow_${sx > 0 ? 'l' : 'r'}`, glowGeo, matGlow, false);
    boardGroup.add(glowMesh);
    glowGeo.dispose();
  }

  // EVA Foam Tail Traction Pad (3-piece: main pad, raised arch bar, kick tail)
  const padU = 0.16;
  const padW = evalWidthFrac(padU) * L.halfW * 1.48;
  const padH = 0.28 * S;
  const padZ = evalRockerZ(padU) + evalThickFrac(padU) * L.boardThick * 0.50;
  const padGeo = makeRoundedBox(padW, padH, 0.014 * S, 0.005 * S, 2, 2.4, 1.18);
  const padMesh = markNamedPart(makeMesh('surfboard_traction_pad', padGeo, matPad));
  padMesh.position.set(0, padU * L.boardLen, padZ);
  boardGroup.add(padMesh);
  padGeo.dispose();

  const archGeo = makeRoundedBox(0.036 * S, padH * 0.82, 0.016 * S, 0.006 * S, 2, 2.3);
  const archMesh = makeMesh('surfboard_traction_arch', archGeo, matPad);
  archMesh.position.set(0, padU * L.boardLen + 0.01 * S, padZ + 0.006 * S);
  boardGroup.add(archMesh);
  archGeo.dispose();

  const kickGeo = makeRoundedBox(padW * 0.86, 0.048 * S, 0.026 * S, 0.008 * S, 2, 2.3);
  const kickMesh = makeMesh('surfboard_traction_kick', kickGeo, matPad);
  kickMesh.position.set(0, padU * L.boardLen - padH * 0.44, padZ + 0.009 * S);
  kickMesh.rotation.x = 0.35;
  boardGroup.add(kickMesh);
  kickGeo.dispose();

  // Recessed Brass Leash Plug Cup near tail
  const plugU = 0.048;
  const plugZ = evalRockerZ(plugU) + evalThickFrac(plugU) * L.boardThick * 0.48;
  const plugCupGeo = new THREE.CylinderGeometry(0.016 * S, 0.016 * S, 0.014 * S, 12);
  const plugCup = markNamedPart(makeMesh('surfboard_leash_plug', plugCupGeo, matBrass));
  plugCup.rotation.x = Math.PI * 0.5;
  plugCup.position.set(0, plugU * L.boardLen, plugZ - 0.002 * S);
  boardGroup.add(plugCup);
  plugCupGeo.dispose();

  // ---- Deck Emblem & Back-Hull Shaper Decals ----
  const matDeckDecal = makeCanvasDecal('mat_surf_deck_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.44;
    ctx2d.fillStyle = '#1E3A5F';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#FFD166';
    ctx2d.lineWidth = 10;
    ctx2d.stroke();
    // Stylized sunset + ocean wave motif
    ctx2d.fillStyle = '#FF6B5A';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy - r * 0.14, r * 0.46, Math.PI, 0);
    ctx2d.fill();
    ctx2d.fillStyle = '#00B4D8';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy + r * 0.06, r * 0.72, 0.12 * Math.PI, 0.88 * Math.PI);
    ctx2d.fill();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ALOHA', cx, cy + r * 0.34, r * 1.35);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.20, metalness: 0.04 });

  mountSurfaceDecal('surfboard_deck_emblem', boardMesh, matDeckDecal, [L.halfW * 1.05, L.halfW * 1.05], {
    face: '+z',
    shape: 'circle',
    offsetUV: [0, L.boardLen * 0.14],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: boardGroup
  });

  const matHullDecal = makeCanvasDecal('mat_surf_hull_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.42;
    ctx2d.fillStyle = '#2B3A4A';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#FFF6E5';
    ctx2d.lineWidth = 8;
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFD166';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CUSTOM', cx, cy - 16, r * 1.45);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('SHAPER', cx, cy + 22, r * 1.45);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.22, metalness: 0.06 });

  mountSurfaceDecal('surfboard_hull_badge', boardMesh, matHullDecal, [L.halfW * 0.72, L.halfW * 0.72], {
    face: '-z',
    shape: 'circle',
    offsetUV: [0, L.boardLen * 0.08],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: boardGroup
  });

  // ---- 2. Hydrodynamic Bottom Fins (Structure Knob: finSetup) ----
  const buildFinGeo = (baseChord, depthZ, sweepY, thickX) => makeBeveledExtrude([
    [0, 0],
    [baseChord, 0],
    [baseChord * 0.72, -depthZ * 0.52],
    [baseChord * 0.12 - sweepY, -depthZ],
    [-sweepY * 0.65, -depthZ * 0.78],
    [-sweepY * 0.15, -depthZ * 0.28]
  ], thickX, 0.003 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 });

  const finBoxGeo = makeRoundedBox(0.022 * S, 0.12 * S, 0.014 * S, 0.004 * S, 1, 2.5);

  if (finSetup === 'single' || finSetup === 'thruster') {
    const isSingle = finSetup === 'single';
    const cFinU = isSingle ? 0.11 : 0.095;
    const cHullZ = evalRockerZ(cFinU) - evalThickFrac(cFinU) * L.boardThick * 0.44;
    const cFinGeo = bakeConvexEdgeHighlight(buildFinGeo(
      (isSingle ? 0.15 : 0.11) * S,
      (isSingle ? 0.18 : 0.125) * S,
      (isSingle ? 0.06 : 0.042) * S,
      0.011 * S
    ));
    const cFin = markNamedPart(makeMesh('surfboard_fin_center', cFinGeo, matFin));
    // axis:'x' maps 2D (u,v) -> (-w, v, u), so rotate X = -PI/2 maps u(chord) -> +Y and v(-depth) -> -Z
    cFin.rotation.x = -Math.PI * 0.5;
    cFin.position.set(0, cFinU * L.boardLen - (isSingle ? 0.05 : 0.035) * S, cHullZ + 0.012 * S);
    boardGroup.add(cFin);
    cFinGeo.dispose();

    const cBox = makeMesh('surfboard_finbox_center', finBoxGeo, matBrass);
    cBox.position.set(0, cFinU * L.boardLen + 0.015 * S, cHullZ + 0.002 * S);
    boardGroup.add(cBox);
  }

  if (finSetup === 'thruster' || finSetup === 'twin') {
    const isTwin = finSetup === 'twin';
    const sFinU = isTwin ? 0.13 : 0.155;
    const sHullZ = evalRockerZ(sFinU) - evalThickFrac(sFinU) * L.boardThick * 0.42;
    const sFinGeo = bakeConvexEdgeHighlight(buildFinGeo(
      (isTwin ? 0.14 : 0.105) * S,
      (isTwin ? 0.145 : 0.115) * S,
      (isTwin ? 0.055 : 0.04) * S,
      0.010 * S
    ));
    for (const sx of [-1, 1]) {
      const fx = sx * evalWidthFrac(sFinU) * L.halfW * 0.62;
      const sFin = markNamedPart(makeMesh(`surfboard_fin_${sx > 0 ? 'l' : 'r'}`, sFinGeo, matFin));
      sFin.rotation.set(-Math.PI * 0.5, 0, sx * 0.16);
      sFin.position.set(fx, sFinU * L.boardLen - 0.03 * S, sHullZ + 0.012 * S);
      boardGroup.add(sFin);

      const sBox = makeMesh(`surfboard_finbox_${sx > 0 ? 'l' : 'r'}`, finBoxGeo, matBrass);
      sBox.position.set(fx, sFinU * L.boardLen + 0.015 * S, sHullZ + 0.002 * S);
      boardGroup.add(sBox);
    }
    sFinGeo.dispose();
  }
  finBoxGeo.dispose();

  // ---- 3. Sculpted Driftwood A-Frame Beach Stand (Grounded y = 0) ----
  const railGeo = makeRoundedBox(L.railW, L.railH, L.standDepth, 0.010 * S, 2, 2.35);
  for (const sx of [-1, 1]) {
    const rail = markNamedPart(makeMesh(`stand_rail_${sx > 0 ? 'l' : 'r'}`, railGeo, matWood));
    rail.position.set(sx * L.standHalfW, L.railH * 0.5, 0);
    animGroup.add(rail);
  }
  railGeo.dispose();

  const crossGeo = makeRoundedBox(L.standHalfW * 2 + L.railW * 0.6, L.railH * 0.86, 0.052 * S, 0.009 * S, 2, 2.35);
  for (const [tag, cz] of [['front', L.standDepth * 0.34], ['rear', -L.standDepth * 0.34]]) {
    const cross = makeMesh(`stand_cross_${tag}`, crossGeo, matWood);
    cross.position.set(0, L.railH * 0.52, cz);
    animGroup.add(cross);
  }
  crossGeo.dispose();

  // Tail rest cradle block directly supporting the board tail at boardBaseY
  const tailRestGeo = makeRoundedBox(L.halfW * 1.15, L.boardBaseY - 0.006 * S, 0.11 * S, 0.012 * S, 2, 2.3);
  const tailRest = markNamedPart(makeMesh('stand_tail_cradle', tailRestGeo, matWood));
  tailRest.position.set(0, (L.boardBaseY - 0.006 * S) * 0.5 + 0.004 * S, 0.02 * S);
  animGroup.add(tailRest);
  tailRestGeo.dispose();

  const tailPadGeo = makeRoundedBox(L.halfW * 1.02, 0.022 * S, 0.095 * S, 0.006 * S, 2, 2.3);
  const tailPad = makeMesh('stand_tail_pad', tailPadGeo, matPad);
  tailPad.position.set(0, L.boardBaseY - 0.002 * S, 0.02 * S);
  animGroup.add(tailPad);
  tailPadGeo.dispose();

  // A-frame upright cradle struts gripping the board edges cleanly
  const cradleU = 0.24;
  const cradleHalfW = evalWidthFrac(cradleU) * L.halfW;
  const cradleBoardPt = boardToWorld(0, cradleU * L.boardLen, evalRockerZ(cradleU));
  const bumperGeo = makeRoundedBox(0.036 * S, 0.095 * S, 0.115 * S, 0.012 * S, 2, 2.3);
  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.038 * S, 0.068 * S, 0.006 * S, 1, 3.0));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

  for (const sx of [-1, 1]) {
    const gripPt = [sx * (cradleHalfW + 0.012 * S), cradleBoardPt[1], cradleBoardPt[2]];
    const frontFoot = [sx * L.standHalfW, L.railH * 0.65, L.standDepth * 0.34];
    const rearFoot = [sx * L.standHalfW, L.railH * 0.65, -L.standDepth * 0.34];

    const strutF = makeStrutBetween(`stand_strut_${sx > 0 ? 'l' : 'r'}_front`, frontFoot, gripPt, [0.022 * S, 0.019 * S], matWood, { embed: 0.016 * S, radialSeg: 8 });
    const strutR = makeStrutBetween(`stand_strut_${sx > 0 ? 'l' : 'r'}_rear`, rearFoot, gripPt, [0.022 * S, 0.019 * S], matWood, { embed: 0.016 * S, radialSeg: 8 });
    animGroup.add(strutF, strutR);

    const bumper = markNamedPart(makeMesh(`stand_bumper_${sx > 0 ? 'l' : 'r'}`, bumperGeo, matPad));
    bumper.position.set(sx * (cradleHalfW + 0.008 * S), cradleBoardPt[1], cradleBoardPt[2]);
    bumper.rotation.x = L.boardPitchRad;
    animGroup.add(bumper);

    for (const sz of [-1, 1]) {
      const brk = makeMesh(`stand_bracket_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bracketGeo, matBrass);
      brk.position.set(sx * L.standHalfW, L.railH * 0.56, sz * L.standDepth * 0.34);
      animGroup.add(brk);

      const rv = makeMesh(`stand_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      rv.position.set(sx * (L.standHalfW + 0.032 * S), L.railH * 0.58, sz * L.standDepth * 0.34);
      animGroup.add(rv);
    }
  }
  bumperGeo.dispose();
  bracketGeo.dispose();
  rivetGeo.dispose();

  // Rear stabilizer bar connecting the two A-frame cradles behind the board
  const rearBarA = [-(cradleHalfW + 0.01 * S), cradleBoardPt[1] - 0.04 * S, cradleBoardPt[2] - 0.068 * S];
  const rearBarB = [cradleHalfW + 0.01 * S, cradleBoardPt[1] - 0.04 * S, cradleBoardPt[2] - 0.068 * S];
  const rearBar = makeStrutBetween('stand_rear_stabilizer', rearBarA, rearBarB, 0.016 * S, matWood, { embed: 0.018 * S, radialSeg: 8 });
  animGroup.add(rearBar);

  // Asymmetric right-side wooden gear shelf
  const shelfGeo = makeRoundedBox(L.shelfW, L.railH * 0.92, L.shelfD, 0.010 * S, 2, 2.35);
  const shelfMesh = markNamedPart(makeMesh('stand_gear_shelf', shelfGeo, matWood));
  shelfMesh.position.set(L.shelfX, L.railH * 0.46, 0.02 * S);
  animGroup.add(shelfMesh);
  shelfGeo.dispose();

  // ---- 4. Optional Beach Gear (Structure Knob: hasBeachGear) ----
  if (hasBeachGear) {
    // A. Coiled Surf Leash + Velcro Ankle Cuff on left rail (+X)
    const coilPts = [];
    const coilCenterX = L.standHalfW + 0.012 * S;
    const coilCenterZ = 0.04 * S;
    const coilTurns = 3.5;
    const coilSteps = 32;
    for (let i = 0; i <= coilSteps; i++) {
      const t = i / coilSteps;
      const ang = t * Math.PI * 2 * coilTurns;
      const rLoop = (0.048 + 0.008 * Math.sin(t * Math.PI)) * S;
      coilPts.push([
        coilCenterX + Math.cos(ang) * rLoop,
        L.railH + 0.012 * S + t * 0.048 * S,
        coilCenterZ + Math.sin(ang) * rLoop
      ]);
    }
    const coilGeo = makeTaperedTube(coilPts, 0.0065 * S, 36, 6, { capEnds: true });
    const coilMesh = markNamedPart(makeMesh('gear_surf_leash', coilGeo, matPad));
    animGroup.add(coilMesh);
    coilGeo.dispose();

    const cuffGeo = new THREE.TorusGeometry(0.038 * S, 0.015 * S, 10, 18);
    const cuffMesh = markNamedPart(makeMesh('gear_ankle_cuff', cuffGeo, matClothCuff));
    cuffMesh.rotation.x = Math.PI * 0.5;
    cuffMesh.position.set(coilCenterX + 0.018 * S, L.railH + 0.072 * S, coilCenterZ - 0.01 * S);
    animGroup.add(cuffMesh);
    cuffGeo.dispose();

    const swivelGeo = new THREE.CylinderGeometry(0.008 * S, 0.008 * S, 0.024 * S, 8);
    const swivelMesh = makeMesh('gear_leash_swivel', swivelGeo, matBrass);
    swivelMesh.position.set(coilCenterX - 0.022 * S, L.railH + 0.068 * S, coilCenterZ + 0.015 * S);
    swivelMesh.rotation.z = 0.5;
    animGroup.add(swivelMesh);
    swivelGeo.dispose();

    // B. Brass Beach Lantern on right shelf (-X, rear)
    const lx = L.shelfX - 0.012 * S;
    const lz = -0.055 * S;
    const ly = L.railH * 0.90;

    const lanternBaseGeo = makeLatheProfile([
      [0, 0],
      [L.rLantern, 0],
      [L.rLantern * 0.96, 0.032 * S],
      [L.rLantern * 0.72, 0.048 * S],
      [0, 0.048 * S]
    ], 16);
    const lanternBase = markNamedPart(makeMesh('gear_lantern_base', lanternBaseGeo, matBrass));
    lanternBase.position.set(lx, ly, lz);
    animGroup.add(lanternBase);
    lanternBaseGeo.dispose();

    const globeGeo = makeLatheProfile([
      [0, 0],
      [L.rLantern * 0.62, 0],
      [L.rLantern * 0.78, 0.052 * S],
      [L.rLantern * 0.60, 0.104 * S],
      [0, 0.104 * S]
    ], 16);
    const globeMesh = makeMesh('gear_lantern_glass', globeGeo, matGlass, false);
    globeMesh.position.set(lx, ly + 0.044 * S, lz);
    animGroup.add(globeMesh);
    globeGeo.dispose();

    const coreGeo = new THREE.OctahedronGeometry(0.022 * S, 1);
    const coreMesh = markNamedPart(makeMesh('gear_lantern_core', coreGeo, matGlow, false));
    coreMesh.position.set(lx, ly + 0.095 * S, lz);
    animGroup.add(coreMesh);
    coreGeo.dispose();

    const capGeo = makeLatheProfile([
      [0, 0],
      [L.rLantern * 0.92, 0],
      [L.rLantern * 0.58, 0.032 * S],
      [L.rLantern * 0.24, 0.048 * S],
      [0, 0.052 * S]
    ], 16);
    const capMesh = makeMesh('gear_lantern_cap', capGeo, matBrass);
    capMesh.position.set(lx, ly + 0.144 * S, lz);
    animGroup.add(capMesh);
    capGeo.dispose();

    const bailGeo = new THREE.TorusGeometry(0.032 * S, 0.0045 * S, 6, 14);
    const bailMesh = makeMesh('gear_lantern_bail', bailGeo, matBrass);
    bailMesh.position.set(lx, ly + L.lanternH + 0.012 * S, lz);
    animGroup.add(bailMesh);
    bailGeo.dispose();

    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
      const cr = L.rLantern * 0.84;
      const pBot = [lx + Math.cos(a) * cr, ly + 0.038 * S, lz + Math.sin(a) * cr];
      const pTop = [lx + Math.cos(a) * cr * 0.96, ly + 0.150 * S, lz + Math.sin(a) * cr * 0.96];
      animGroup.add(makeStrutBetween(`gear_lantern_guard_${i + 1}`, pBot, pTop, 0.004 * S, matBrass, { embed: 0.008 * S, radialSeg: 6 }));
    }

    // C. Round Surf Wax Tin on right shelf (-X, front — sum-of-radii clear of lantern)
    const wx = L.shelfX + 0.028 * S;
    const wz = 0.105 * S;
    const waxGeo = makeLatheProfile([
      [0, 0],
      [L.rWax, 0],
      [L.rWax, L.waxH],
      [L.rWax * 0.92, L.waxH + 0.003 * S],
      [0, L.waxH + 0.003 * S]
    ], 16);
    const waxMesh = markNamedPart(makeMesh('gear_wax_tin', waxGeo, matBoardStripe));
    waxMesh.position.set(wx, ly, wz);
    animGroup.add(waxMesh);
    waxGeo.dispose();

    const matWaxDecal = makeCanvasDecal('mat_wax_tin_decal', (ctx2d, w, h) => {
      ctx2d.clearRect(0, 0, w, h);
      const cx = w * 0.5;
      const cy = h * 0.5;
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, w * 0.46, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.strokeStyle = '#FF5E5B';
      ctx2d.lineWidth = 8;
      ctx2d.stroke();
      ctx2d.fillStyle = '#1E3A5F';
      ctx2d.font = 'bold 34px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('WAX', cx, cy, w * 0.72);
    }, { width: 128, height: 128, clipCircle: true, roughness: 0.36, metalness: 0.04 });

    mountSurfaceDecal('gear_wax_label', waxMesh, matWaxDecal, [L.rWax * 1.65, L.rWax * 1.65], {
      face: '+y',
      shape: 'circle',
      surfaceOffset: 0.0035 * S,
      parent: animGroup
    });
  }

  // ---- 5. Standard Sockets & Analytical Colliders ----
  addSocket('slot_1', animGroup, [L.shelfX, L.railH * 0.92, 0.02 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  const deckMidWorld = boardToWorld(0, L.boardLen * 0.55, evalRockerZ(0.55) + L.boardThick * 0.52);
  addSocket('top_stack', animGroup, deckMidWorld, [L.boardPitchRad, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(boardGroup, {
    name: 'col_surfboard_hull',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([tailRest, shelfMesh], {
    name: 'col_surfboard_stand',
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