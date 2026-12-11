// Asset: minefield_warning_sign | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop (luminaire_signage) | Rig: static_diorama
// Stylized industrial hazard minefield warning signpost with recessed decal frame, caged strobe beacon, and sandbag barrier kit.

export const meta = {
  id: 'minefield_warning_sign',
  name: 'Minefield Warning Sign',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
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
  affordances: ['placeable_floor', 'hazard_signifier', 'night_beacon', 'customizable_colorway'],
  sceneTags: ['signage', 'warning', 'minefield', 'hazard', 'military', 'industrial', 'beacon', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top crown of the warning signpost for attaching small status icons or antennas',
    front_entry: 'Ground approach anchor directly in front of the warning placard',
    slot_1: 'Base perimeter ground slot beside the concrete plinth for placing warning flares or cones'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'hazard_yellow',
      options: ['hazard_yellow', 'military_olive', 'arctic_red']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    signHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.4,
      min: 2.0,
      max: 3.0,
      step: 0.1
    },
    hasBarrierKit: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasBeaconLamp: {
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
      label: 'Hazard Yellow Checkpoint',
      values: { colorway: 'hazard_yellow', accentColor: '', signHeight: 2.4, hasBarrierKit: true, hasBeaconLamp: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Field Post',
      values: { colorway: 'military_olive', accentColor: '', signHeight: 2.0, hasBarrierKit: false, hasBeaconLamp: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Tall Fortified Warning Post',
      values: { colorway: 'arctic_red', accentColor: '', signHeight: 3.0, hasBarrierKit: true, hasBeaconLamp: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Perimeter Beacon',
      values: { colorway: 'hazard_yellow', accentColor: '#FF5A1F', signHeight: 2.5, hasBarrierKit: true, hasBeaconLamp: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Clean Beacon Signpost',
      values: { colorway: 'military_olive', accentColor: '#FF9E2C', signHeight: 2.3, hasBarrierKit: false, hasBeaconLamp: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'barbed_wire_barricade',
    'portable_hazard_beacon',
    'military_sandbag_wall',
    'anti_tank_czech_hedgehog'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['hazard_yellow', 'military_olive', 'arctic_red'], 'hazard_yellow');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const signHeight = clamp(options.signHeight, 2.0, 3.0, 2.4);
  const hasBarrierKit = options.hasBarrierKit !== undefined ? Boolean(options.hasBarrierKit) : true;
  const hasBeaconLamp = options.hasBeaconLamp !== undefined ? Boolean(options.hasBeaconLamp) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, signHeight, hasBarrierKit, hasBeaconLamp, nightMode, scale: scaleVal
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
    hazard_yellow:  { board: '#E6A817', steel: '#4D5560', iron: '#2F353D', concrete: '#7D838C', sandbag: '#B59E7A', brass: '#D4A24C', beacon: '#FF7B1A', glass: '#FFBA7A', signBg: '#F4C430', signTrim: '#1E2228', signRed: '#D62828' },
    military_olive: { board: '#586646', steel: '#464E46', iron: '#2B302C', concrete: '#727874', sandbag: '#9E8D6E', brass: '#C79B46', beacon: '#FF9E2C', glass: '#FFD08A', signBg: '#D9B64E', signTrim: '#232820', signRed: '#C93B3B' },
    arctic_red:     { board: '#C83737', steel: '#636D7A', iron: '#343B44', concrete: '#969EA8', sandbag: '#C8BEB0', brass: '#D4A858', beacon: '#FF3B3B', glass: '#FF9A9A', signBg: '#F2F4F7', signTrim: '#262C34', signRed: '#D62828' }
  };
  const pal = PALETTES[colorway] || PALETTES.hazard_yellow;
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const S = scaleVal;
  const postH = signHeight * S;
  const plinthW = 0.62 * S;
  const plinthH = 0.24 * S;
  const plinthD = 0.56 * S;
  const flangeH = 0.055 * S;
  const rPost = 0.052 * S;
  const boardW = 0.96 * S;
  const boardH = 0.72 * S;
  const boardD = 0.068 * S;
  const boardY = postH - 0.50 * S;
  const boardZ = rPost + 0.056 * S + boardD * 0.5;
  const subBarW = 0.78 * S;
  const subBarH = 0.16 * S;
  const subBarD = 0.044 * S;
  const subBarY = boardY - boardH * 0.5 - 0.135 * S;
  const rBeacon = 0.088 * S;
  const beaconBaseY = postH + 0.032 * S;

  const L = strictLayout({
    S, postH, plinthW, plinthH, plinthD, flangeH, rPost,
    boardW, boardH, boardD, boardY, boardZ,
    subBarW, subBarH, subBarD, subBarY,
    rBeacon, beaconBaseY,
    smoothness: roleProfile.smoothness || 2.45
  });

  const matConcrete = makeMat('mat_sign_concrete', 'stone_mineral', {
    color: pal.concrete, roughness: 0.90, metalness: 0.02, weathering: 'subtle'
  });
  const matSandbag = makeMat('mat_sign_sandbag', 'cloth_accent', {
    color: pal.sandbag, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matBoard = makeMat('mat_sign_board', 'primary_surface', {
    color: pal.board, roughness: 0.44, metalness: 0.12, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matSteel = makeMat('mat_sign_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.88, weathering: 'subtle'
  });
  const matIron = makeMat('mat_sign_iron', 'secondary_trim', {
    color: pal.iron, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84
  });
  const matBrass = makeMat('mat_sign_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matSolar = makeMat('mat_sign_solar', 'glass_clear', {
    color: '#1C3554', roughness: 0.16, metalness: 0.32, hdrMetalness: 0.65
  });
  const matBeaconGlass = makeMat('mat_beacon_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.10, metalness: 0.10,
    transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
  });
  const matBeaconCore = makeMat('mat_beacon_core', 'emissive_core', {
    color: beaconHex, roughness: 0.14, metalness: 0.10,
    emissive: beaconHex, emissiveIntensity: nightMode ? 1.85 : 0.25,
    dayEmissive: beaconHex, dayEmissiveIntensity: 0.25,
    nightEmissive: beaconHex, nightEmissiveIntensity: 1.85,
    nightUseAccent: true
  });
  const matStatusLed = makeMat('mat_status_led', 'emissive_core', {
    color: '#3FB950', roughness: 0.14, metalness: 0.08,
    emissive: '#3FB950', emissiveIntensity: nightMode ? 1.5 : 0.2,
    dayEmissive: '#3FB950', dayEmissiveIntensity: 0.2,
    nightEmissive: '#3FB950', nightEmissiveIntensity: 1.5
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.hazard_yellow;
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_sign_concrete) matByName.mat_sign_concrete.color.set(p.concrete);
    if (matByName.mat_sign_sandbag) matByName.mat_sign_sandbag.color.set(p.sandbag);
    if (matByName.mat_sign_board) matByName.mat_sign_board.color.set(p.board);
    if (matByName.mat_sign_steel) matByName.mat_sign_steel.color.set(p.steel);
    if (matByName.mat_sign_iron) matByName.mat_sign_iron.color.set(p.iron);
    if (matByName.mat_sign_brass) matByName.mat_sign_brass.color.set(p.brass);
    if (matByName.mat_beacon_glass) matByName.mat_beacon_glass.color.set(p.glass);
    if (matByName.mat_beacon_core) {
      matByName.mat_beacon_core.color.set(bHex);
      setDayEmissive(matByName.mat_beacon_core, bHex, 0.25);
      setNightEmissive(matByName.mat_beacon_core, bHex, 1.85);
    }
    if (matByName.mat_status_led) {
      setDayEmissive(matByName.mat_status_led, '#3FB950', 0.2);
      setNightEmissive(matByName.mat_status_led, '#3FB950', 1.5);
    }
  });

  // 1. Concrete Plinth, Steel Flange Collar & Anchor Bolts
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.032 * S, 2, L.smoothness, 0.88));
  const plinthMesh = markNamedPart(makeMesh('sign_plinth_base', plinthGeo, matConcrete));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const flangeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.30 * S, L.flangeH, 0.30 * S, 0.012 * S, 2, 2.5));
  const flangeMesh = markNamedPart(makeMesh('sign_flange_collar', flangeGeo, matIron));
  flangeMesh.position.set(0, L.plinthH + L.flangeH * 0.5 - 0.012 * S, 0);
  animGroup.add(flangeMesh);
  flangeGeo.dispose();

  const boltGeo = makeFaceted(new THREE.CylinderGeometry(0.018 * S, 0.018 * S, 0.026 * S, 6));
  for (const [bIdx, bx, bz] of [[1, -0.105, -0.105], [2, 0.105, -0.105], [3, -0.105, 0.105], [4, 0.105, 0.105]]) {
    const bolt = makeMesh(`sign_anchor_bolt_${bIdx}`, boltGeo, matBrass);
    bolt.position.set(bx * S, L.plinthH + L.flangeH - 0.004 * S, bz * S);
    animGroup.add(bolt);
  }
  boltGeo.dispose();

  // 2. Main Tubular Steel Post, Top Cap & Clamping Collars
  const postLathePts = [
    [0, 0],
    [L.rPost * 1.42, 0],
    [L.rPost * 1.38, 0.07 * S],
    [L.rPost * 1.05, 0.11 * S],
    [L.rPost, 0.14 * S],
    [L.rPost, L.postH - L.plinthH],
    [0, L.postH - L.plinthH]
  ];
  const postGeo = makeLatheProfile(postLathePts, 16);
  const postMesh = markNamedPart(makeMesh('sign_main_post', postGeo, matSteel));
  postMesh.position.set(0, L.plinthH, 0);
  animGroup.add(postMesh);
  postGeo.dispose();

  const capGeo = makeLatheProfile([
    [0, 0],
    [L.rPost * 1.32, 0],
    [L.rPost * 1.32, 0.022 * S],
    [L.rPost * 1.15, 0.042 * S],
    [0, 0.048 * S]
  ], 16);
  const capMesh = markNamedPart(makeMesh('sign_post_cap', capGeo, matIron));
  capMesh.position.set(0, L.postH - 0.008 * S, 0);
  animGroup.add(capMesh);
  capGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rPost * 2.55, 0.064 * S, L.rPost * 2.55, 0.012 * S, 1, 2.5));
  const standoffGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.056 * S, 0.072 * S, 0.008 * S, 1, 2.6));
  const upperClampY = L.boardY + L.boardH * 0.28;
  const lowerClampY = L.boardY - L.boardH * 0.28;

  for (const [cIdx, cy] of [[1, upperClampY], [2, lowerClampY]]) {
    const collar = makeMesh(`sign_post_collar_${cIdx}`, collarGeo, matIron);
    collar.position.set(0, cy, 0);
    animGroup.add(collar);

    const standoff = makeMesh(`sign_standoff_${cIdx}`, standoffGeo, matIron);
    standoff.position.set(0, cy, L.rPost + 0.032 * S);
    animGroup.add(standoff);
  }
  collarGeo.dispose();
  standoffGeo.dispose();

  // Diagonal Rear Brace Strut from Post to Plinth
  const gussetStrut = makeStrutBetween(
    'sign_rear_gusset_strut',
    [0, L.plinthH + 0.01 * S, -L.plinthD * 0.34],
    [0, L.plinthH + 0.42 * S, -L.rPost * 0.7],
    0.019 * S,
    matIron,
    { embed: 0.018 * S, radialSeg: 8, parent: animGroup }
  );
  markNamedPart(gussetStrut);

  // 3. Hero Recessed Warning Signboard + Rear Reinforcement Channels
  const boardGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
    L.boardW, L.boardH, L.boardD, 0.044 * S, 0.020 * S, 0.012 * S, { upAxis: '+z' }
  ));
  const boardMesh = markNamedPart(makeMesh('sign_board_frame', boardGeo, matBoard));
  boardMesh.position.set(0, L.boardY, L.boardZ);
  animGroup.add(boardMesh);
  boardGeo.dispose();

  // Rear structural reinforcement ribs & corner rivets (Back-3/4 visual polish)
  const rearRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boardW * 0.84, 0.048 * S, 0.024 * S, 0.006 * S, 1, 2.6));
  for (const [rIdx, ry] of [[1, upperClampY], [2, lowerClampY]]) {
    const rib = makeMesh(`sign_rear_rib_${rIdx}`, rearRibGeo, matIron);
    rib.position.set(0, ry, L.boardZ - L.boardD * 0.5 - 0.008 * S);
    animGroup.add(rib);
  }
  rearRibGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const fRivet = makeMesh(`sign_front_rivet_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, rivetGeo, matBrass);
      fRivet.position.set(sx * (L.boardW * 0.5 - 0.022 * S), L.boardY + sy * (L.boardH * 0.5 - 0.022 * S), L.boardZ + L.boardD * 0.5 + 0.004 * S);
      animGroup.add(fRivet);

      const bRivet = makeMesh(`sign_rear_rivet_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, rivetGeo, matSteel);
      bRivet.position.set(sx * (L.boardW * 0.36), L.boardY + sy * (L.boardH * 0.28), L.boardZ - L.boardD * 0.5 - 0.018 * S);
      animGroup.add(bRivet);
    }
  }
  rivetGeo.dispose();

  // Front 512px High-Contrast Minefield Warning Decal (inside recessed frame)
  const matFrontDecal = makeCanvasDecal('mat_sign_front_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.signBg;
    ctx2d.fillRect(0, 0, w, h);

    // Top & bottom hazard stripe bands
    const bandH = Math.round(h * 0.13);
    ctx2d.fillStyle = pal.signTrim;
    ctx2d.fillRect(0, 0, w, bandH);
    ctx2d.fillRect(0, h - bandH, w, bandH);
    ctx2d.fillStyle = pal.signBg;
    for (let sx = -bandH; sx < w + bandH; sx += 44) {
      ctx2d.beginPath();
      ctx2d.moveTo(sx, 0);
      ctx2d.lineTo(sx + 20, 0);
      ctx2d.lineTo(sx + 20 - bandH, bandH);
      ctx2d.lineTo(sx - bandH, bandH);
      ctx2d.closePath();
      ctx2d.fill();

      ctx2d.beginPath();
      ctx2d.moveTo(sx, h - bandH);
      ctx2d.lineTo(sx + 20, h - bandH);
      ctx2d.lineTo(sx + 20 - bandH, h);
      ctx2d.lineTo(sx - bandH, h);
      ctx2d.closePath();
      ctx2d.fill();
    }

    // Inner dark border
    ctx2d.strokeStyle = pal.signTrim;
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(14, bandH + 10, w - 28, h - bandH * 2 - 20);

    // Red DANGER header bar
    const headerY = bandH + 18;
    const headerH = Math.round(h * 0.16);
    ctx2d.fillStyle = pal.signRed;
    ctx2d.fillRect(24, headerY, w - 48, headerH);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 54px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('DANGER', w * 0.5, headerY + headerH * 0.52, w - 72);

    // Central warning triangle with stylized landmine blast emblem
    const triTopY = headerY + headerH + 16;
    const triBotY = h - bandH - 78;
    const triHalfW = Math.round(w * 0.22);
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, triTopY);
    ctx2d.lineTo(w * 0.5 + triHalfW, triBotY);
    ctx2d.lineTo(w * 0.5 - triHalfW, triBotY);
    ctx2d.closePath();
    ctx2d.fillStyle = pal.signBg;
    ctx2d.fill();
    ctx2d.lineWidth = 14;
    ctx2d.lineJoin = 'round';
    ctx2d.strokeStyle = pal.signRed;
    ctx2d.stroke();

    // Stylized landmine dome + blast rays inside triangle
    const mineY = triBotY - 22;
    ctx2d.fillStyle = pal.signTrim;
    ctx2d.beginPath();
    ctx2d.ellipse(w * 0.5, mineY, 34, 14, 0, Math.PI, 0);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillRect(w * 0.5 - 38, mineY, 76, 10);
    ctx2d.fillRect(w * 0.5 - 10, mineY - 22, 20, 10);

    ctx2d.strokeStyle = pal.signTrim;
    ctx2d.lineWidth = 7;
    for (const [dx1, dy1, dx2, dy2] of [
      [-18, -28, -32, -46], [0, -32, 0, -56], [18, -28, 32, -46],
      [-34, -14, -50, -24], [34, -14, 50, -24]
    ]) {
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.5 + dx1, mineY + dy1);
      ctx2d.lineTo(w * 0.5 + dx2, mineY + dy2);
      ctx2d.stroke();
    }

    // Bottom MINEFIELD text
    ctx2d.fillStyle = pal.signTrim;
    ctx2d.font = 'bold 52px sans-serif';
    ctx2d.fillText('MINEFIELD', w * 0.5, h - bandH - 42, w - 64);
  }, { width: 512, height: 384, roughness: 0.36, metalness: 0.06, transparent: false });

  mountSurfaceDecal('sign_front_graphic', boardMesh, matFrontDecal, [L.boardW - 0.092 * S, L.boardH - 0.092 * S], {
    face: '+z',
    insideRecess: true,
    recessDepth: 0.020 * S,
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  // Rear inspection stencil decal on back of board
  const matRearDecal = makeCanvasDecal('mat_sign_rear_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B3038';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E6E9EE';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SEC-04 // HAZARD', w * 0.5, h * 0.36, w - 32);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('DO NOT REMOVE', w * 0.5, h * 0.68, w - 32);
  }, { width: 256, height: 128, roughness: 0.48, metalness: 0.14, transparent: false });

  mountSurfaceDecal('sign_rear_stencil', boardMesh, matRearDecal, [0.32 * S, 0.15 * S], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 4. Suspended Lower Auxiliary Hazard Bar (Chain-Bridged)
  const subBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.subBarW, L.subBarH, L.subBarD, 0.010 * S, 2, 2.5));
  const subBarMesh = markNamedPart(makeMesh('sign_sub_bar', subBarGeo, matIron));
  subBarMesh.position.set(0, L.subBarY, L.boardZ);
  animGroup.add(subBarMesh);
  subBarGeo.dispose();

  for (const [lIdx, lx] of [[1, -L.subBarW * 0.34], [2, L.subBarW * 0.34]]) {
    makeStrutBetween(
      `sign_sub_link_${lIdx}`,
      [lx, L.boardY - L.boardH * 0.5 + 0.01 * S, L.boardZ],
      [lx, L.subBarY + L.subBarH * 0.5 - 0.01 * S, L.boardZ],
      0.012 * S,
      matSteel,
      { embed: 0.015 * S, radialSeg: 8, parent: animGroup }
    );
  }

  const matSubDecal = makeCanvasDecal('mat_sign_sub_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.signTrim;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = pal.signBg;
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('KEEP OUT - EXPLOSIVES', w * 0.5, h * 0.52, w - 28);
  }, { width: 384, height: 80, roughness: 0.40, metalness: 0.08, transparent: false });

  mountSurfaceDecal('sign_sub_graphic', subBarMesh, matSubDecal, [L.subBarW - 0.04 * S, L.subBarH - 0.032 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 5. Optional Top Caged Warning Beacon + Rear Solar Battery Box
  if (hasBeaconLamp) {
    const bBaseGeo = makeLatheProfile([
      [0, 0],
      [L.rBeacon * 1.18, 0],
      [L.rBeacon * 1.12, 0.042 * S],
      [L.rBeacon * 0.96, 0.068 * S],
      [0, 0.068 * S]
    ], 16);
    const bBaseMesh = markNamedPart(makeMesh('beacon_base', bBaseGeo, matIron));
    bBaseMesh.position.set(0, L.beaconBaseY, 0);
    animGroup.add(bBaseMesh);
    bBaseGeo.dispose();

    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rBeacon * 0.48, 1)));
    const coreMesh = markNamedPart(makeMesh('beacon_core', coreGeo, matBeaconCore, false));
    coreMesh.position.set(0, L.beaconBaseY + 0.135 * S, 0);
    animGroup.add(coreMesh);
    coreGeo.dispose();

    const domeGeo = makeLatheProfile([
      [0, 0],
      [L.rBeacon * 0.90, 0],
      [L.rBeacon * 0.92, 0.095 * S],
      [L.rBeacon * 0.72, 0.165 * S],
      [L.rBeacon * 0.36, 0.195 * S],
      [0, 0.205 * S]
    ], 16);
    const domeMesh = markNamedPart(makeMesh('beacon_glass_dome', domeGeo, matBeaconGlass, false));
    domeMesh.position.set(0, L.beaconBaseY + 0.058 * S, 0);
    animGroup.add(domeMesh);
    domeGeo.dispose();

    const crownCapGeo = makeLatheProfile([
      [0, 0],
      [L.rBeacon * 0.56, 0],
      [L.rBeacon * 0.42, 0.026 * S],
      [0, 0.034 * S]
    ], 12);
    const crownCap = makeMesh('beacon_cage_crown', crownCapGeo, matIron);
    crownCap.position.set(0, L.beaconBaseY + 0.258 * S, 0);
    animGroup.add(crownCap);
    crownCapGeo.dispose();

    for (let ci = 0; ci < 4; ci++) {
      const ang = (ci * Math.PI) * 0.5 + Math.PI * 0.25;
      const ca = Math.cos(ang);
      const sa = Math.sin(ang);
      const ribPts = [
        [ca * L.rBeacon * 1.04, L.beaconBaseY + 0.048 * S, sa * L.rBeacon * 1.04],
        [ca * L.rBeacon * 1.12, L.beaconBaseY + 0.145 * S, sa * L.rBeacon * 1.12],
        [ca * L.rBeacon * 0.88, L.beaconBaseY + 0.235 * S, sa * L.rBeacon * 0.88],
        [ca * L.rBeacon * 0.38, L.beaconBaseY + 0.272 * S, sa * L.rBeacon * 0.38]
      ];
      const ribGeo = makeTaperedTube(ribPts, 0.0085 * S, 10, 6);
      animGroup.add(makeMesh(`beacon_cage_rib_${ci + 1}`, ribGeo, matBrass));
      ribGeo.dispose();
    }

    // Rear Battery Junction Box, Solar Trickle Panel & Power Conduit
    const boxY = L.boardY - L.boardH * 0.62;
    const boxZ = -(L.rPost + 0.078 * S);
    const boxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.24 * S, 0.15 * S, 0.016 * S, 2, 2.5));
    const boxMesh = markNamedPart(makeMesh('sign_battery_box', boxGeo, matSteel));
    boxMesh.position.set(0, boxY, boxZ);
    animGroup.add(boxMesh);
    boxGeo.dispose();

    const ledGeo = new THREE.SphereGeometry(0.014 * S, 8, 6);
    const ledMesh = makeMesh('sign_battery_led', ledGeo, matStatusLed, false);
    ledMesh.position.set(0.065 * S, boxY + 0.065 * S, boxZ - 0.074 * S);
    animGroup.add(ledMesh);
    ledGeo.dispose();

    const solarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, 0.018 * S, 0.15 * S, 0.006 * S, 1, 2.6));
    const solarMesh = markNamedPart(makeMesh('sign_solar_panel', solarGeo, matSolar));
    solarMesh.position.set(0, boxY + 0.142 * S, boxZ - 0.012 * S);
    solarMesh.rotation.x = -0.32;
    animGroup.add(solarMesh);
    solarGeo.dispose();

    const conduitPts = [
      [0, boxY + 0.08 * S, boxZ + 0.04 * S],
      [0.055 * S, boxY + 0.28 * S, -(L.rPost + 0.028 * S)],
      [0.055 * S, L.postH - 0.12 * S, -(L.rPost + 0.024 * S)],
      [0.028 * S, L.beaconBaseY + 0.02 * S, -0.025 * S]
    ];
    const conduitGeo = makeTaperedTube(conduitPts, 0.013 * S, 14, 8);
    animGroup.add(makeMesh('sign_power_conduit', conduitGeo, matIron));
    conduitGeo.dispose();
  }

  // 6. Optional Base Tactical Sandbags & Coiled Barbed-Wire Stakes
  if (hasBarrierKit) {
    const bagSpecs = [
      { id: '1', x: -0.24 * S, y: 0.082 * S, z: 0.24 * S, ry: 0.34, rz: 0.04, sx: 1.48, sy: 0.56, sz: 0.86 },
      { id: '2', x: 0.23 * S,  y: 0.082 * S, z: 0.23 * S, ry: -0.42, rz: -0.03, sx: 1.42, sy: 0.56, sz: 0.84 },
      { id: '3', x: -0.02 * S, y: 0.195 * S, z: 0.23 * S, ry: 0.12, rz: 0.02, sx: 1.38, sy: 0.54, sz: 0.82 }
    ];
    for (const [bIdx, bag] of bagSpecs.entries()) {
      const bagGeo = makeSmoothBlob(0.145 * S, {
        wSeg: 12, hSeg: 8, amp: 0.06, freq: 2.6,
        scaleX: bag.sx, scaleY: bag.sy, scaleZ: bag.sz, seed: 19 + bIdx * 5
      });
      const bagMesh = markNamedPart(makeMesh(`sign_sandbag_${bag.id}`, bagGeo, matSandbag));
      bagMesh.position.set(bag.x, bag.y, bag.z);
      bagMesh.rotation.set(0, bag.ry, bag.rz);
      animGroup.add(bagMesh);
      bagGeo.dispose();
    }

    // Twin angled iron warning pickets flanking the concrete plinth
    const rStake = 0.018 * S;
    const stakeL = makeStrutBetween(
      'sign_wire_stake_l',
      [-0.46 * S, 0.0, 0.08 * S],
      [-0.54 * S, 0.58 * S, 0.06 * S],
      rStake,
      matIron,
      { embedA: 0.0, embedB: 0.0, radialSeg: 8, parent: animGroup }
    );
    const stakeR = makeStrutBetween(
      'sign_wire_stake_r',
      [0.46 * S, 0.0, 0.08 * S],
      [0.54 * S, 0.58 * S, 0.06 * S],
      rStake,
      matIron,
      { embedA: 0.0, embedB: 0.0, radialSeg: 8, parent: animGroup }
    );
    markNamedPart(stakeL);
    markNamedPart(stakeR);

    // Helical hazard wire coil bridging the twin pickets across the front base
    const wirePts = [];
    const wireSteps = 32;
    for (let wi = 0; wi <= wireSteps; wi++) {
      const t = wi / wireSteps;
      const theta = t * Math.PI * 8;
      const wx = (-0.52 + t * 1.04) * S;
      const wy = 0.34 * S + Math.sin(theta) * 0.095 * S + (rand() - 0.5) * 0.008 * S;
      const wz = 0.14 * S + Math.cos(theta) * 0.085 * S;
      wirePts.push([wx, wy, wz]);
    }
    const wireGeo = makeTaperedTube(wirePts, 0.0075 * S, 32, 6);
    animGroup.add(markNamedPart(makeMesh('sign_barbed_wire_coil', wireGeo, matSteel)));
    wireGeo.dispose();
  }

  // 7. Sockets & Analytical Physics Collider
  const topSocketY = hasBeaconLamp ? L.beaconBaseY + 0.295 * S : L.postH + 0.042 * S;
  addSocket('top_stack', animGroup, [0, topSocketY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('front_entry', animGroup, [0, 0, L.plinthD * 0.5 + 0.26 * S], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });
  addSocket('slot_1', animGroup, [0.46 * S, 0, 0.32 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_minefield_sign',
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