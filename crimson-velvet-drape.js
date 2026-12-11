// Asset: crimson_velvet_drape | Pack: interior | OpenPoly3D V1.0 Recipe
// Grand theatrical & manor velvet drapery with sliding curtains, ornate pelmet cornice, swag festoons, tieback tassels & brass sconces.
export const meta = {
  id: 'crimson_velvet_drape',
  name: 'Crimson Velvet Drape',
  pack: 'interior',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.05,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_drape', 'customizable_colorway', 'wall_backdrop'],
  sceneTags: ['curtain', 'drape', 'velvet', 'crimson', 'interior', 'theater', 'manor', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 34, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Center floor threshold in front of the parted crimson velvet drapes',
    wall_mount: 'Rear center mounting anchor on the architectural frame backplate'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'crimson_royal',
      options: ['crimson_royal', 'emerald_manor', 'midnight_opera']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    drapeWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.80,
      min: 1.30,
      max: 2.30,
      step: 0.10
    },
    hasOrnateValance: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.30,
      min: 0.0,
      max: 1.0,
      step: 0.10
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
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Royal Crimson Drape',
      values: { colorway: 'crimson_royal', accentColor: '', drapeWidth: 1.80, hasOrnateValance: true, openAmount: 0.30, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Closed Alcove',
      values: { colorway: 'crimson_royal', accentColor: '', drapeWidth: 1.30, hasOrnateValance: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Midnight Opera',
      values: { colorway: 'midnight_opera', accentColor: '', drapeWidth: 2.30, hasOrnateValance: true, openAmount: 0.80, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Candlelit Theater Night',
      values: { colorway: 'crimson_royal', accentColor: '#FF9E2C', drapeWidth: 1.90, hasOrnateValance: true, openAmount: 0.50, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Minimalist Emerald Rod',
      values: { colorway: 'emerald_manor', accentColor: '#F5C451', drapeWidth: 2.00, hasOrnateValance: false, openAmount: 0.60, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'velvet_opera_armchair',
    'brass_wall_sconce',
    'ornate_gilded_mirror',
    'mahogany_stage_podium'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeSubdividedSheet,
    makeTaperedTube, makeLoftSurface, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['crimson_royal', 'emerald_manor', 'midnight_opera'], 'crimson_royal');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const drapeWidth = clamp(options.drapeWidth, 1.30, 2.30, 1.80);
  const hasOrnateValance = options.hasOrnateValance !== undefined ? Boolean(options.hasOrnateValance) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.30);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.75, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, drapeWidth, hasOrnateValance, openAmount, nightMode, scale: S
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: 'ergonomic_furniture', sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    crimson_royal:  { velvet: '#9E1B2B', lining: '#68101C', wood: '#5E3622', brass: '#D4A24C', goldSilk: '#E8BC52', iron: '#353B45', glow: '#FF9E2C' },
    emerald_manor:  { velvet: '#1D5E46', lining: '#123D2D', wood: '#6B4226', brass: '#D6AA54', goldSilk: '#EBD078', iron: '#323840', glow: '#FFD26A' },
    midnight_opera: { velvet: '#233262', lining: '#161F40', wood: '#4A3128', brass: '#C9A45A', goldSilk: '#E2C476', iron: '#2B303A', glow: '#FFB14A' }
  };
  const pal = PALETTES[colorway] || PALETTES.crimson_royal;
  const glowHex = resolveHex(accentColor, pal.glow);

  const drapeW = drapeWidth * S;
  const drapeH = 2.26 * S;
  const pilasterW = 0.115 * S;
  const pilasterD = 0.095 * S;
  const pilasterX = drapeW * 0.5 - pilasterW * 0.5;
  const plinthH = 0.14 * S;
  const frameZ = -0.085 * S;
  const rodY = drapeH - 0.14 * S;
  const rodZ = 0.055 * S;
  const rRod = 0.020 * S;
  const rodHalfW = drapeW * 0.5 + 0.16 * S;
  const panelW = drapeW * 0.38;
  const panelH = rodY - 0.042 * S;
  const panelRestX = drapeW * 0.205;
  const slideStroke = drapeW * 0.16;
  const corniceH = 0.18 * S;
  const corniceD = 0.21 * S;
  const corniceY = drapeH - 0.03 * S;
  const corniceZ = 0.025 * S;
  const sconceY = 1.44 * S;
  const smooth = roleProfile.smoothness || 2.4;

  const L = strictLayout({
    S, drapeW, drapeH, pilasterW, pilasterD, pilasterX, plinthH, frameZ,
    rodY, rodZ, rRod, rodHalfW, panelW, panelH, panelRestX, slideStroke,
    corniceH, corniceD, corniceY, corniceZ, sconceY, smooth
  });

  const matVelvet = makeMat('mat_drape_velvet', 'cloth_accent', {
    color: pal.velvet, roughness: 0.88, metalness: 0.02,
    microKind: 'cloth_fold', aoMode: 'warm', aoBottom: 0.66, aoTop: 1.03
  });
  const matLining = makeMat('mat_drape_lining', 'cloth_accent', {
    color: pal.lining, roughness: 0.86, metalness: 0.02,
    microKind: 'cloth_fold', aoMode: 'warm'
  });
  const matWood = makeMat('mat_drape_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.03, weathering: 'subtle'
  });
  const matBrass = makeMat('mat_drape_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matGoldSilk = makeMat('mat_drape_gold_silk', 'secondary_trim', {
    color: pal.goldSilk, roughness: 0.56, metalness: 0.18, microKind: 'cloth'
  });
  const matIron = makeMat('mat_drape_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84
  });
  const matGlass = makeMat('mat_drape_glass', 'glass_clear', {
    color: '#FFF6E5', roughness: 0.12, metalness: 0.08,
    transparent: true, opacity: 0.52, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_drape_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.05,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.crimson_royal;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_drape_velvet) matByName.mat_drape_velvet.color.set(p.velvet);
    if (matByName.mat_drape_lining) matByName.mat_drape_lining.color.set(p.lining);
    if (matByName.mat_drape_wood) matByName.mat_drape_wood.color.set(p.wood);
    if (matByName.mat_drape_brass) matByName.mat_drape_brass.color.set(p.brass);
    if (matByName.mat_drape_gold_silk) matByName.mat_drape_gold_silk.color.set(p.goldSilk);
    if (matByName.mat_drape_glow) {
      matByName.mat_drape_glow.color.set(gHex);
      setDayEmissive(matByName.mat_drape_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_drape_glow, gHex, 1.45);
    }
  });

  // ---- 1. Grounded Architectural Frame (Pilasters, Plinths, Header, Rear Mounts) ----
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pilasterW + 0.032 * S, L.plinthH, L.pilasterD + 0.032 * S, 0.012 * S, 2, L.smooth));
  const pilasterH = L.drapeH - L.plinthH - 0.12 * S;
  const pilasterGeo = makeRecessedPanel(L.pilasterW, pilasterH, L.pilasterD, 0.024 * S, 0.016 * S, 0.008 * S, { upAxis: '+z' });
  const capitalGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pilasterW + 0.028 * S, 0.08 * S, L.pilasterD + 0.028 * S, 0.010 * S, 2, L.smooth));
  const rearTrimGeo = makeRoundedBox(L.pilasterW - 0.024 * S, pilasterH - 0.08 * S, 0.014 * S, 0.004 * S, 1, 2.6);

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const px = sgn * L.pilasterX;

    const plinth = markNamedPart(makeMesh(`drape_plinth_${tag}`, plinthGeo, matWood));
    plinth.position.set(px, L.plinthH * 0.5, L.frameZ);
    const pilaster = markNamedPart(makeMesh(`drape_pilaster_${tag}`, pilasterGeo, matWood));
    pilaster.position.set(px, L.plinthH + pilasterH * 0.5 - 0.008 * S, L.frameZ);
    const capital = makeMesh(`drape_capital_${tag}`, capitalGeo, matWood);
    capital.position.set(px, L.drapeH - 0.095 * S, L.frameZ);
    const rearTrim = makeMesh(`drape_pilaster_back_${tag}`, rearTrimGeo, matBrass);
    rearTrim.position.set(px, L.plinthH + pilasterH * 0.5, L.frameZ - L.pilasterD * 0.5 - 0.006 * S);

    animGroup.add(plinth, pilaster, capital, rearTrim);
  }
  plinthGeo.dispose(); pilasterGeo.dispose(); capitalGeo.dispose(); rearTrimGeo.dispose();

  const headerSpan = L.drapeW - L.pilasterW * 1.4;
  const headerBeam = markNamedPart(makeMesh('drape_header_beam', makeRoundedBox(headerSpan, 0.11 * S, L.pilasterD - 0.016 * S, 0.010 * S, 2, L.smooth), matWood));
  headerBeam.position.set(0, L.drapeH - 0.10 * S, L.frameZ);
  const floorRail = makeMesh('drape_threshold_rail', makeRoundedBox(headerSpan + 0.02 * S, 0.036 * S, L.pilasterD - 0.022 * S, 0.008 * S, 1, 2.5), matWood);
  floorRail.position.set(0, 0.018 * S, L.frameZ);
  animGroup.add(headerBeam, floorRail);

  const cleatGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.055 * S, 0.018 * S, 0.005 * S, 1, 2.8));
  for (const [ci, cx] of [[1, -L.drapeW * 0.28], [2, L.drapeW * 0.28]]) {
    const cleat = makeMesh(`drape_rear_cleat_${ci}`, cleatGeo, matIron);
    cleat.position.set(cx, L.drapeH - 0.10 * S, L.frameZ - L.pilasterD * 0.5 + 0.002 * S);
    animGroup.add(cleat);
  }
  cleatGeo.dispose();

  // ---- 2. Turned Brass Curtain Rod, Ornate Finials & Support Brackets ----
  const rodGeo = makeLatheProfile([
    [0, -L.rodHalfW], [L.rRod, -L.rodHalfW], [L.rRod, L.rodHalfW], [0, L.rodHalfW]
  ], 14);
  const rodMesh = markNamedPart(makeMesh('drape_brass_rod', rodGeo, matBrass));
  rodMesh.rotation.z = -Math.PI * 0.5;
  rodMesh.position.set(0, L.rodY, L.rodZ);
  animGroup.add(rodMesh);
  rodGeo.dispose();

  const finialGeo = makeLatheProfile([
    [0, 0], [0.028 * S, 0], [0.034 * S, 0.018 * S], [0.020 * S, 0.032 * S],
    [0.044 * S, 0.068 * S], [0.046 * S, 0.095 * S], [0.026 * S, 0.125 * S],
    [0.016 * S, 0.145 * S], [0.005 * S, 0.175 * S], [0, 0.185 * S]
  ], 14);
  for (const sgn of [-1, 1]) {
    const fin = markNamedPart(makeMesh(`drape_finial_${sgn > 0 ? 'l' : 'r'}`, finialGeo, matBrass));
    fin.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    fin.position.set(sgn * (L.rodHalfW - 0.008 * S), L.rodY, L.rodZ);
    animGroup.add(fin);
  }
  finialGeo.dispose();

  const bracketPlateGeo = makeLatheProfile([
    [0, 0], [0.036 * S, 0], [0.034 * S, 0.012 * S], [0.018 * S, 0.018 * S], [0, 0.018 * S]
  ], 12);
  const cradleGeo = new THREE.TorusGeometry(L.rRod + 0.008 * S, 0.008 * S, 8, 12);
  for (const [bi, bx] of [[1, -L.pilasterX], [2, 0], [3, L.pilasterX]]) {
    const plate = makeMesh(`drape_rod_plate_${bi}`, bracketPlateGeo, matBrass);
    plate.rotation.x = Math.PI * 0.5;
    plate.position.set(bx, L.rodY, L.frameZ + L.pilasterD * 0.5 - 0.008 * S);
    makeStrutBetween(
      `drape_rod_arm_${bi}`,
      [bx, L.rodY, L.frameZ + L.pilasterD * 0.5 - 0.012 * S],
      [bx, L.rodY, L.rodZ],
      0.010 * S, matBrass, { parent: animGroup, embed: 0.008 * S }
    );
    const cradle = makeMesh(`drape_rod_cradle_${bi}`, cradleGeo, matBrass);
    cradle.rotation.y = Math.PI * 0.5;
    cradle.position.set(bx, L.rodY, L.rodZ);
    animGroup.add(plate, cradle);
  }
  bracketPlateGeo.dispose(); cradleGeo.dispose();

  // ---- 3. Twin Sliding Pleated Velvet Drapes + Brass Rings + Tieback Tassels ----
  const ringGeo = new THREE.TorusGeometry(L.rRod + 0.014 * S, 0.0065 * S, 8, 14);
  const eyeletGeo = new THREE.SphereGeometry(0.008 * S, 8, 6);
  const tasselGeo = makeLatheProfile([
    [0, 0], [0.032 * S, 0.008 * S], [0.026 * S, 0.075 * S], [0.015 * S, 0.115 * S],
    [0.024 * S, 0.135 * S], [0.022 * S, 0.155 * S], [0.010 * S, 0.172 * S], [0, 0.178 * S]
  ], 12);

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const pivotName = `curtain_${tag}_pivot`;
    const limitsX = sgn > 0 ? [0, L.slideStroke] : [-L.slideStroke, 0];

    const cPivot = markNamedPart(mountPivotAtLocal(pivotName, animGroup, [sgn * L.panelRestX, L.rodY - 0.034 * S, L.rodZ], {
      role: 'curtain_slide',
      kind: 'prismatic_slide',
      axes: ['x'],
      limitsMeters: { x: limitsX },
      defaultOpenRatio: openAmount
    }));
    const cOffset = makeOffsetGroup(cPivot, `curtain_${tag}_slide_offset`, {
      pos: [sgn * openAmount * L.slideStroke, 0, 0]
    });

    const panelGeo = makeSubdividedSheet(L.panelW, L.panelH, 0.032 * S, {
      segX: 16, segY: 14,
      topWidthRatio: 0.94, bottomWidthRatio: 1.08,
      curveZ: 0.032 * S, slopeZ: 0.022 * S,
      pleatAmp: 0.036 * S, pleatCount: 5,
      centered: false
    });
    const panelMesh = markNamedPart(makeMesh(`drape_velvet_panel_${tag}`, panelGeo, matVelvet));
    cOffset.add(panelMesh);
    panelGeo.dispose();

    // Vertical gilded bullion trim along the inner leading edge
    const innerXTop = -sgn * (L.panelW * 0.47);
    const innerXBot = -sgn * (L.panelW * 0.54);
    const edgePts = [];
    for (let i = 0; i <= 8; i++) {
      const t = i / 8;
      const ex = innerXTop + (innerXBot - innerXTop) * t;
      const ey = -L.panelH * t;
      const ez = 0.022 * S * t + Math.sin(t * Math.PI) * 0.032 * S + 0.018 * S;
      edgePts.push([ex, ey, ez]);
    }
    const edgeTrimGeo = makeTaperedTube(edgePts, 0.011 * S, 14, 8, { profile: 'd_trim', aspect: 1.15 });
    const edgeTrim = makeMesh(`drape_inner_trim_${tag}`, edgeTrimGeo, matGoldSilk);
    cOffset.add(edgeTrim);
    edgeTrimGeo.dispose();

    // Wavy gilded bottom hem bullion fringe
    const hemPts = [];
    const hemHalfW = L.panelW * 0.54;
    for (let i = 0; i <= 12; i++) {
      const u = i / 12;
      const hx = -hemHalfW + u * hemHalfW * 2;
      const hz = 0.022 * S + Math.sin(u * 5 * Math.PI * 2) * 0.034 * S + 0.012 * S;
      hemPts.push([hx, -L.panelH + 0.014 * S, hz]);
    }
    const hemGeo = makeTaperedTube(hemPts, 0.014 * S, 16, 8, { profile: 'ribbon', aspect: 1.35, normalHint: [0, 1, 0] });
    const hemTrim = makeMesh(`drape_hem_fringe_${tag}`, hemGeo, matGoldSilk);
    cOffset.add(hemTrim);
    hemGeo.dispose();

    // 5 brass curtain rings + eyelets riding on the rod
    for (let ri = 0; ri < 5; ri++) {
      const rx = (-0.42 + (ri / 4) * 0.84) * L.panelW;
      const ring = makeMesh(`drape_ring_${tag}_${ri + 1}`, ringGeo, matBrass);
      ring.rotation.y = Math.PI * 0.5;
      ring.position.set(rx, 0.034 * S, 0);
      const eye = makeMesh(`drape_eyelet_${tag}_${ri + 1}`, eyeletGeo, matBrass);
      eye.position.set(rx, 0.002 * S, 0);
      cOffset.add(ring, eye);
    }

    // Braided gold tieback sash & dual-tier silk tassel at waist height
    const tieY = -L.panelH * 0.55;
    const tieZ = 0.012 * S + 0.032 * S;
    const tiePts = [
      [sgn * L.panelW * 0.48, tieY + 0.06 * S, -0.028 * S],
      [sgn * L.panelW * 0.36, tieY + 0.02 * S, tieZ + 0.048 * S],
      [0, tieY - 0.025 * S, tieZ + 0.058 * S],
      [-sgn * L.panelW * 0.38, tieY - 0.055 * S, tieZ + 0.045 * S],
      [-sgn * L.panelW * 0.48, tieY - 0.02 * S, -0.022 * S]
    ];
    const tieCordGeo = makeTaperedTube(tiePts, 0.015 * S, 16, 8, { profile: 'round' });
    const tieCord = markNamedPart(makeMesh(`drape_tieback_cord_${tag}`, tieCordGeo, matGoldSilk));
    cOffset.add(tieCord);
    tieCordGeo.dispose();

    const tassel = markNamedPart(makeMesh(`drape_tieback_tassel_${tag}`, tasselGeo, matGoldSilk));
    tassel.position.set(-sgn * L.panelW * 0.36, tieY - 0.22 * S, tieZ + 0.048 * S);
    const tasselBand = makeMesh(`drape_tassel_band_${tag}`, new THREE.TorusGeometry(0.020 * S, 0.006 * S, 8, 12), matBrass);
    tasselBand.rotation.x = Math.PI * 0.5;
    tasselBand.position.set(-sgn * L.panelW * 0.36, tieY - 0.08 * S, tieZ + 0.048 * S);
    cOffset.add(tassel, tasselBand);
  }
  ringGeo.dispose(); eyeletGeo.dispose();

  // ---- 4. Ornate Carved Pelmet Cornice, Crest Decal & Velvet Swag Festoons ----
  if (hasOrnateValance) {
    const pelmetW = L.drapeW + 0.14 * S;
    const pelmetFrieze = markNamedPart(makeMesh(
      'drape_cornice_frieze',
      makeRecessedPanel(pelmetW, L.corniceH, 0.048 * S, 0.032 * S, 0.018 * S, 0.008 * S, { upAxis: '+z' }),
      matWood
    ));
    pelmetFrieze.position.set(0, L.corniceY, L.corniceZ + L.corniceD * 0.5);

    const crownCap = markNamedPart(makeMesh(
      'drape_cornice_crown',
      bakeConvexEdgeHighlight(makeRoundedBox(pelmetW + 0.08 * S, 0.056 * S, L.corniceD + 0.05 * S, 0.014 * S, 2, L.smooth)),
      matWood
    ));
    crownCap.position.set(0, L.corniceY + L.corniceH * 0.5 + 0.024 * S, L.corniceZ);

    const goldMolding = makeMesh(
      'drape_cornice_molding',
      bakeConvexEdgeHighlight(makeRoundedBox(pelmetW + 0.03 * S, 0.026 * S, 0.032 * S, 0.008 * S, 1, 2.6)),
      matBrass
    );
    goldMolding.position.set(0, L.corniceY - L.corniceH * 0.5 + 0.010 * S, L.corniceZ + L.corniceD * 0.5 + 0.012 * S);
    animGroup.add(pelmetFrieze, crownCap, goldMolding);

    const sideCheekGeo = makeRoundedBox(0.038 * S, L.corniceH, L.corniceD, 0.008 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
      const cheek = makeMesh(`drape_cornice_cheek_${sgn > 0 ? 'l' : 'r'}`, sideCheekGeo, matWood);
      cheek.position.set(sgn * (pelmetW * 0.5 - 0.022 * S), L.corniceY, L.corniceZ);
      animGroup.add(cheek);
    }
    sideCheekGeo.dispose();

    // Gilded royal crest medallion on pelmet front
    const matCrest = makeCanvasDecal('mat_drape_crest_decal', (ctx2d, w, h) => {
      ctx2d.clearRect(0, 0, w, h);
      ctx2d.fillStyle = '#4B2418';
      ctx2d.beginPath();
      ctx2d.ellipse(w * 0.5, h * 0.5, w * 0.44, h * 0.40, 0, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.strokeStyle = '#E8BC52';
      ctx2d.lineWidth = 6;
      ctx2d.stroke();
      ctx2d.fillStyle = '#F5CF6A';
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.34, h * 0.62);
      ctx2d.lineTo(w * 0.38, h * 0.36);
      ctx2d.lineTo(w * 0.45, h * 0.48);
      ctx2d.lineTo(w * 0.50, h * 0.28);
      ctx2d.lineTo(w * 0.55, h * 0.48);
      ctx2d.lineTo(w * 0.62, h * 0.36);
      ctx2d.lineTo(w * 0.66, h * 0.62);
      ctx2d.closePath();
      ctx2d.fill();
    }, { width: 256, height: 128, roughness: 0.32, metalness: 0.35 });
    mountSurfaceDecal('drape_cornice_crest', pelmetFrieze, matCrest, [0.24 * S, 0.11 * S], {
      face: '+z',
      surfaceOffset: 0.005 * S,
      parent: animGroup
    });

    // 3 draped velvet swag festoons + 4 gilded rosettes & tassels
    const swagCount = 3;
    const swagSpan = (L.drapeW - 0.06 * S) / swagCount;
    const swagY = L.corniceY - L.corniceH * 0.5 - 0.005 * S;
    const swagZ = L.corniceZ + L.corniceD * 0.5 - 0.012 * S;
    const rosetteGeo = makeLatheProfile([
      [0, 0], [0.038 * S, 0], [0.036 * S, 0.014 * S], [0.022 * S, 0.026 * S], [0, 0.030 * S]
    ], 12);

    for (let si = 0; si < swagCount; si++) {
      const x0 = -L.drapeW * 0.5 + 0.03 * S + si * swagSpan;
      const x1 = x0 + swagSpan;
      const sag = 0.21 * S;
      const pts = [];
      for (let k = 0; k <= 8; k++) {
        const u = k / 8;
        const sx = x0 + (x1 - x0) * u;
        const sy = swagY - Math.sin(u * Math.PI) * sag;
        const sz = swagZ + Math.sin(u * Math.PI) * 0.036 * S;
        pts.push([sx, sy, sz]);
      }
      const swagGeo = makeLoftSurface(pts, [
        { t: 0.0, profile: 'd_trim', scaleX: 0.038 * S, scaleY: 0.032 * S },
        { t: 0.5, profile: 'd_trim', scaleX: 0.105 * S, scaleY: 0.056 * S },
        { t: 1.0, profile: 'd_trim', scaleX: 0.038 * S, scaleY: 0.032 * S }
      ], { tubularSeg: 14, radialSeg: 10, normalHint: [0, 1, 0], binormalHint: [0, 0, 1] });
      const swagMesh = markNamedPart(makeMesh(`drape_swag_${si + 1}`, swagGeo, matLining));
      animGroup.add(swagMesh);
      swagGeo.dispose();

      const fringeGeo = makeTaperedTube(
        pts.map(([px, py, pz]) => [px, py - 0.052 * S * Math.sin(((px - x0) / swagSpan) * Math.PI) - 0.018 * S, pz + 0.014 * S]),
        0.010 * S, 12, 6, { profile: 'round' }
      );
      const fringe = makeMesh(`drape_swag_fringe_${si + 1}`, fringeGeo, matGoldSilk);
      animGroup.add(fringe);
      fringeGeo.dispose();
    }

    for (let ri = 0; ri <= swagCount; ri++) {
      const rx = -L.drapeW * 0.5 + 0.03 * S + ri * swagSpan;
      const ros = makeMesh(`drape_rosette_${ri + 1}`, rosetteGeo, matBrass);
      ros.rotation.x = Math.PI * 0.5;
      ros.position.set(rx, swagY + 0.01 * S, swagZ + 0.022 * S);
      const valTassel = makeMesh(`drape_valance_tassel_${ri + 1}`, tasselGeo, matGoldSilk);
      valTassel.scale.set(0.75, 0.78, 0.75);
      valTassel.position.set(rx, swagY - 0.16 * S, swagZ + 0.018 * S);
      animGroup.add(ros, valTassel);
    }
    rosetteGeo.dispose();
  }
  tasselGeo.dispose();

  // ---- 5. Twin Brass Pilaster Wall Sconces (Localized Day/Night Warm Glow) ----
  const sconceBackGeo = makeLatheProfile([
    [0, 0], [0.042 * S, 0], [0.038 * S, 0.014 * S], [0.024 * S, 0.022 * S], [0, 0.024 * S]
  ], 12);
  const cupGeo = makeLatheProfile([
    [0, 0], [0.018 * S, 0], [0.036 * S, 0.022 * S], [0.032 * S, 0.032 * S], [0, 0.032 * S]
  ], 12);
  const shadeGeo = makeLatheProfile([
    [0.026 * S, 0], [0.042 * S, 0.045 * S], [0.038 * S, 0.115 * S], [0.044 * S, 0.135 * S],
    [0.039 * S, 0.135 * S], [0.033 * S, 0.115 * S], [0.037 * S, 0.045 * S], [0.022 * S, 0]
  ], 14);
  const flameGeo = makeLatheProfile([
    [0, 0], [0.014 * S, 0.018 * S], [0.012 * S, 0.042 * S], [0.005 * S, 0.064 * S], [0, 0.072 * S]
  ], 10);

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const sx = sgn * L.pilasterX;
    const szBack = L.frameZ + L.pilasterD * 0.5 - 0.006 * S;
    const szLamp = szBack + 0.095 * S;

    const sPlate = makeMesh(`drape_sconce_plate_${tag}`, sconceBackGeo, matBrass);
    sPlate.rotation.x = Math.PI * 0.5;
    sPlate.position.set(sx, L.sconceY, szBack);

    const armGeo = makeTaperedTube([
      [sx, L.sconceY, szBack + 0.008 * S],
      [sx, L.sconceY - 0.042 * S, szBack + 0.048 * S],
      [sx, L.sconceY - 0.012 * S, szLamp],
      [sx, L.sconceY + 0.025 * S, szLamp]
    ], 0.008 * S, 12, 8, { profile: 'round' });
    const sArm = makeMesh(`drape_sconce_arm_${tag}`, armGeo, matBrass);
    armGeo.dispose();

    const sCup = makeMesh(`drape_sconce_cup_${tag}`, cupGeo, matBrass);
    sCup.position.set(sx, L.sconceY + 0.020 * S, szLamp);

    const sFlame = markNamedPart(makeMesh(`drape_sconce_flame_${tag}`, flameGeo, matGlow, false));
    sFlame.position.set(sx, L.sconceY + 0.048 * S, szLamp);

    const sShade = makeMesh(`drape_sconce_shade_${tag}`, shadeGeo, matGlass, false);
    sShade.position.set(sx, L.sconceY + 0.036 * S, szLamp);

    animGroup.add(sPlate, sArm, sCup, sFlame, sShade);
  }
  sconceBackGeo.dispose(); cupGeo.dispose(); shadeGeo.dispose(); flameGeo.dispose();

  // ---- 6. Sockets & Physics Collider ----
  addSocket('front_entry', animGroup, [0, 0, 0.14 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('wall_mount', animGroup, [0, L.drapeH * 0.5, L.frameZ - L.pilasterD * 0.5], [0, Math.PI, 0], {
    accepts: ['prop_small']
  });
  addAutoCollider(animGroup, {
    name: 'col_drape_main',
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