// Asset: moving_stone_platform | Pack: platformer | OpenPoly3D V1.0 Recipe
// Modular 2m stone lift platform with telescoping iron pistons, rune inlay, and prismatic slide rig.

export const meta = {
  id: 'moving_stone_platform',
  name: 'Moving Stone Platform',
  pack: 'platformer',
  archetype: 'modular_2m_kit',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 2.0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.0,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['modular_2m_snap', 'moving_platform', 'prismatic_elevator', 'customizable_colorway'],
  sceneTags: ['platformer', 'stone', 'platform', 'moving', 'modular', 'dungeon', 'trap', 'rune'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    snap_left: 'Left 2m modular grid snap point for chaining platform tracks',
    snap_right: 'Right 2m modular grid snap point for chaining platform tracks',
    top_stack: 'Top center of moving stone deck for pickups, chests, or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'ancient_granite',
      options: ['ancient_granite', 'mossy_temple', 'obsidian_crypt']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    deckDepth: {
      type: 'number',
      group: 'proportion',
      default: 1.40,
      min: 1.10,
      max: 1.70,
      step: 0.15
    },
    hasCornerBollards: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    slideAmount: {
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
      label: 'Ancient Granite Lift',
      values: { colorway: 'ancient_granite', accentColor: '', deckDepth: 1.40, hasCornerBollards: true, slideAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Bare Slab',
      values: { colorway: 'ancient_granite', accentColor: '', deckDepth: 1.10, hasCornerBollards: false, slideAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Raised Temple Platform',
      values: { colorway: 'mossy_temple', accentColor: '', deckDepth: 1.70, hasCornerBollards: true, slideAmount: 0.8, nightMode: false }
    },
    night_or_state: {
      label: 'Obsidian Arcane Lift',
      values: { colorway: 'obsidian_crypt', accentColor: '#00E5FF', deckDepth: 1.55, hasCornerBollards: true, slideAmount: 0.5, nightMode: true }
    },
    alt_silhouette: {
      label: 'Open Mossy Shuttle',
      values: { colorway: 'mossy_temple', accentColor: '#FF9E2C', deckDepth: 1.40, hasCornerBollards: false, slideAmount: 0.4, nightMode: false }
    }
  },
  relatedAssets: [
    'crumbling_stone_bridge',
    'wall_mounted_spike_trap',
    'ancient_floor_pressure_plate',
    'runic_jump_pad'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeCogPoints,
    makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['ancient_granite', 'mossy_temple', 'obsidian_crypt'], 'ancient_granite');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const deckDepth = clamp(options.deckDepth, 1.10, 1.70, 1.40);
  const hasCornerBollards = options.hasCornerBollards !== undefined ? Boolean(options.hasCornerBollards) : true;
  const slideAmount = clamp(options.slideAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({ colorway, accentColor, deckDepth, hasCornerBollards, slideAmount, nightMode });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    ancient_granite: { stone: '#7A828E', trim: '#525964', cap: '#8D95A2', iron: '#3A414A', brass: '#D4A24C', rune: '#00E5FF' },
    mossy_temple:    { stone: '#6E7A6D', trim: '#4A574B', cap: '#56A846', iron: '#363E42', brass: '#C99A44', rune: '#FF9E2C' },
    obsidian_crypt:  { stone: '#3E434F', trim: '#292D36', cap: '#525868', iron: '#2A3038', brass: '#B88D48', rune: '#FF3B6B' }
  };
  const pal = PALETTES[colorway] || PALETTES.ancient_granite;
  const runeHex = resolveHex(accentColor, pal.rune);

  const L = strictLayout({
    baseW: 2.0,
    baseD: deckDepth,
    plinthH: 0.22,
    wellH: 0.14,
    deckRestY: 0.36,
    deckW: 1.88,
    deckH: 0.24,
    deckD: deckDepth - 0.06,
    maxTravel: 0.30,
    pistonX: 0.72,
    pistonZ: (deckDepth - 0.06) * 0.34,
    rPiston: 0.036,
    rCollar: 0.056,
    pistonLen: 0.36,
    bollardH: 0.26,
    bollardW: 0.14,
    totalRefH: 0.92,
    smooth: clamp(roleProfile.smoothness, 2.2, 2.65, 2.45)
  });

  const matStone = makeMat('mat_plat_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, aoYRange: [0, L.totalRefH]
  });
  const matTrim = makeMat('mat_plat_trim', 'stone_mineral', {
    color: pal.trim, roughness: 0.84, metalness: 0.04, aoYRange: [0, L.totalRefH]
  });
  const matCap = makeMat('mat_plat_cap', 'secondary_trim', {
    color: pal.cap, roughness: 0.80, metalness: 0.02, microKind: 'stone', aoYRange: [0, L.totalRefH]
  });
  const matIron = makeMat('mat_plat_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_plat_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRune = makeMat('mat_plat_rune', 'emissive_core', {
    color: runeHex, roughness: 0.12, metalness: 0.14,
    emissive: runeHex, emissiveIntensity: nightMode ? 1.45 : 0.24,
    dayEmissive: runeHex, dayEmissiveIntensity: 0.24,
    nightEmissive: runeHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matRuneDecal = makeCanvasDecal('mat_plat_rune_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.44;
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = 'rgba(42, 48, 56, 0.72)';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.90, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.strokeStyle = '#E8F6FF';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.66, 0, Math.PI * 2);
    ctx2d.stroke();

    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * rad * 0.66, cy + Math.sin(a) * rad * 0.66);
      ctx2d.lineTo(cx + Math.cos(a) * rad * 0.88, cy + Math.sin(a) * rad * 0.88);
      ctx2d.stroke();
    }

    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    for (const sgn of [-1, 1]) {
      ctx2d.beginPath();
      ctx2d.moveTo(cx - rad * 0.22, cy + sgn * rad * 0.14);
      ctx2d.lineTo(cx, cy + sgn * rad * 0.42);
      ctx2d.lineTo(cx + rad * 0.22, cy + sgn * rad * 0.14);
      ctx2d.stroke();
    }

    ctx2d.fillStyle = '#00E5FF';
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy - rad * 0.18);
    ctx2d.lineTo(cx + rad * 0.18, cy);
    ctx2d.lineTo(cx, cy + rad * 0.18);
    ctx2d.lineTo(cx - rad * 0.18, cy);
    ctx2d.closePath();
    ctx2d.fill();
  }, {
    width: 256,
    height: 256,
    roughness: 0.36,
    metalness: 0.22,
    clipCircle: true,
    dayEmissive: runeHex,
    dayEmissiveIntensity: 0.12,
    nightEmissive: runeHex,
    nightEmissiveIntensity: 0.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.ancient_granite;
    const rCol = rHex(applied.accentColor, p.rune);
    if (matByName.mat_plat_stone) matByName.mat_plat_stone.color.set(p.stone);
    if (matByName.mat_plat_trim) matByName.mat_plat_trim.color.set(p.trim);
    if (matByName.mat_plat_cap) matByName.mat_plat_cap.color.set(p.cap);
    if (matByName.mat_plat_iron) matByName.mat_plat_iron.color.set(p.iron);
    if (matByName.mat_plat_brass) matByName.mat_plat_brass.color.set(p.brass);
    if (matByName.mat_plat_rune) {
      matByName.mat_plat_rune.color.set(rCol);
      setDayEmissive(matByName.mat_plat_rune, rCol, 0.24);
      setNightEmissive(matByName.mat_plat_rune, rCol, 1.45);
    }
    if (matByName.mat_plat_rune_decal) {
      setDayEmissive(matByName.mat_plat_rune_decal, rCol, 0.12);
      setNightEmissive(matByName.mat_plat_rune_decal, rCol, 0.65);
    }
  });

  // 1. Static 2.000m Grid-Locked Stone Base & Machinery Basin
  const plinthGeo = makeRoundedBox(L.baseW, L.plinthH, L.baseD, 0.014, {
    segments: 1, smoothness: L.smooth, flatAxes: ['x']
  });
  const basePlinth = markNamedPart(makeMesh('platform_base_plinth', plinthGeo, matStone));
  basePlinth.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(basePlinth);
  plinthGeo.dispose();

  const wellW = 1.78;
  const wellD = L.baseD - 0.14;
  const wellGeo = makeRecessedPanel(wellW, L.wellH, wellD, 0.11, 0.095, 0.012, { upAxis: '+y' });
  const trackWell = markNamedPart(makeMesh('platform_track_well', wellGeo, matTrim));
  trackWell.position.set(0, L.plinthH + L.wellH * 0.5, 0);
  animGroup.add(trackWell);
  wellGeo.dispose();

  const bumperGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.045, 0], [0.045, 0], [0.032, 0.13], [-0.032, 0.13]],
    wellD - 0.04, 0.008, { axis: 'z', cornerRadius: 0.008 }
  ));
  for (const sgn of [-1, 1]) {
    const bumper = makeMesh(`base_end_bumper_${sgn > 0 ? 'l' : 'r'}`, bumperGeo, matTrim);
    bumper.position.set(sgn * 0.945, L.plinthH, 0);
    animGroup.add(bumper);
  }
  bumperGeo.dispose();

  const ashlarGeo = makeRoundedBox(0.28, 0.11, 0.022, 0.008, 1, 2.5);
  const ashlarCoords = [
    [-0.58, 0.11, L.baseD * 0.5 + 0.006],
    [0.48, 0.12, L.baseD * 0.5 + 0.006],
    [-0.46, 0.11, -L.baseD * 0.5 - 0.006],
    [0.56, 0.12, -L.baseD * 0.5 - 0.006]
  ];
  for (let i = 0; i < ashlarCoords.length; i++) {
    const a = makeMesh(`base_ashlar_${i + 1}`, ashlarGeo, matTrim);
    a.position.set(ashlarCoords[i][0], ashlarCoords[i][1], ashlarCoords[i][2]);
    a.rotation.z = (rand() - 0.5) * 0.04;
    animGroup.add(a);
  }
  ashlarGeo.dispose();

  const gearPts = makeCogPoints(10, 0.145, 0.108, 0.44);
  const gearGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(gearPts, 0.044, 0.006, { axis: 'y', bevelSegments: 1 }));
  for (const sgn of [-1, 1]) {
    const gear = markNamedPart(makeMesh(`base_drive_gear_${sgn > 0 ? 'l' : 'r'}`, gearGeo, matBrass));
    gear.position.set(sgn * 0.34, L.plinthH + 0.068, 0);
    animGroup.add(gear);
  }
  gearGeo.dispose();

  const collarGeo = new THREE.CylinderGeometry(L.rCollar, L.rCollar * 1.12, 0.14, 12);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const collar = makeMesh(`base_piston_collar_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, collarGeo, matBrass);
      collar.position.set(sx * L.pistonX, L.plinthH + 0.075, sz * L.pistonZ);
      animGroup.add(collar);
    }
  }
  collarGeo.dispose();

  // 2. Central Arcane Levitation Energy Core (`core_pivot`)
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.plinthH + 0.085, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 18, spinAxis: 'y' }
  }));
  const coreCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.085, 0)));
  const coreCrystal = markNamedPart(makeMesh('core_crystal', coreCrystalGeo, matRune, false));
  coreCrystal.scale.set(1.0, 0.72, 1.0);
  corePivot.add(coreCrystal);
  coreCrystalGeo.dispose();

  const gimbalGeo = new THREE.TorusGeometry(0.115, 0.014, 8, 18);
  const gimbalRing = makeMesh('core_gimbal_ring', gimbalGeo, matBrass);
  gimbalRing.rotation.x = Math.PI * 0.5;
  corePivot.add(gimbalRing);
  gimbalGeo.dispose();

  // 3. Moving Stone Platform Deck (`platform_slide_pivot` -> `platform_slide_offset`)
  const platformPivot = markNamedPart(mountPivotAtLocal('platform_slide_pivot', animGroup, [0, L.deckRestY, 0], {
    role: 'platform_lift',
    kind: 'prismatic_slide',
    order: 'XYZ',
    axes: ['y'],
    limitsMeters: { y: [0, L.maxTravel] },
    slideAxis: [0, 1, 0],
    defaultOpenRatio: slideAmount
  }));
  const platformOffset = makeOffsetGroup(platformPivot, 'platform_slide_offset', {
    rot: [0, 0, 0],
    pos: [0, slideAmount * L.maxTravel, 0]
  });

  const deckGeo = makeRoundedBox(L.deckW, L.deckH, L.deckD, 0.024, {
    segments: 2, smoothness: L.smooth, taper: 1.04
  });
  const deckSlab = markNamedPart(makeMesh('platform_deck_slab', deckGeo, matStone));
  deckSlab.position.set(0, L.deckH * 0.5, 0);
  platformOffset.add(deckSlab);
  deckGeo.dispose();

  const inlayGeo = makeRecessedPanel(L.deckW - 0.18, 0.028, L.deckD - 0.18, 0.085, 0.014, 0.008, { upAxis: '+y' });
  const deckInlay = markNamedPart(makeMesh('platform_deck_inlay', inlayGeo, matCap));
  deckInlay.position.set(0, L.deckH + 0.004, 0);
  platformOffset.add(deckInlay);
  inlayGeo.dispose();

  const decalDiam = Math.min(L.deckW - 0.44, L.deckD - 0.40) * 0.88;
  mountSurfaceDecal('platform_top_rune_decal', deckInlay, matRuneDecal, [decalDiam, decalDiam], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045,
    insideRecess: true,
    recessDepth: 0.014,
    parent: platformOffset
  });

  const bandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.deckW - 0.10, 0.068, 0.028, 0.008, 1, 2.8));
  const runeStripGeo = makeRoundedBox(0.56, 0.024, 0.016, 0.005, 1, 2.6);
  for (const sz of [-1, 1]) {
    const tag = sz > 0 ? 'f' : 'b';
    const band = makeMesh(`deck_iron_band_${tag}`, bandGeo, matIron);
    band.position.set(0, L.deckH * 0.52, sz * (L.deckD * 0.5 + 0.008));
    platformOffset.add(band);

    const runeStrip = makeMesh(`deck_rune_strip_${tag}`, runeStripGeo, matRune, false);
    runeStrip.position.set(0, L.deckH * 0.52, sz * (L.deckD * 0.5 + 0.022));
    platformOffset.add(runeStrip);
  }
  bandGeo.dispose();
  runeStripGeo.dispose();

  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14, L.deckH + 0.018, 0.14, 0.014, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.014, 8, 6);
  const pistonGeo = new THREE.CylinderGeometry(L.rPiston, L.rPiston, L.pistonLen, 10);
  const flangeGeo = new THREE.CylinderGeometry(L.rPiston * 1.48, L.rPiston * 1.48, 0.036, 10);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const bracket = makeMesh(`deck_corner_bracket_${tag}`, bracketGeo, matIron);
      bracket.position.set(sx * (L.deckW * 0.5 - 0.048), L.deckH * 0.5, sz * (L.deckD * 0.5 - 0.048));
      platformOffset.add(bracket);

      const rivet = makeMesh(`deck_corner_rivet_${tag}`, rivetGeo, matBrass);
      rivet.position.set(sx * (L.deckW * 0.5 - 0.032), L.deckH * 0.52, sz * (L.deckD * 0.5 + 0.024));
      platformOffset.add(rivet);

      const piston = markNamedPart(makeMesh(`deck_lift_piston_${tag}`, pistonGeo, matIron));
      piston.position.set(sx * L.pistonX, -L.pistonLen * 0.5 + 0.02, sz * L.pistonZ);
      platformOffset.add(piston);

      const flange = makeMesh(`deck_piston_flange_${tag}`, flangeGeo, matBrass);
      flange.position.set(sx * L.pistonX, -0.008, sz * L.pistonZ);
      platformOffset.add(flange);
    }
  }
  bracketGeo.dispose();
  rivetGeo.dispose();
  pistonGeo.dispose();
  flangeGeo.dispose();

  // 4. Optional Corner Rune Bollards & Forged Side Chains (Structure Knob)
  if (hasCornerBollards) {
    const bollardGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bollardW, L.bollardH, L.bollardW, 0.016, {
      segments: 1, smoothness: L.smooth, taper: 0.84
    }));
    const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bollardW * 0.92, 0.042, L.bollardW * 0.92, 0.010, 1, 2.8));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.032, 0)));
    const bx = L.deckW * 0.5 - 0.11;
    const bz = L.deckD * 0.5 - 0.11;

    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
        const bollard = markNamedPart(makeMesh(`deck_bollard_${tag}`, bollardGeo, matTrim));
        bollard.position.set(sx * bx, L.deckH + L.bollardH * 0.5 - 0.016, sz * bz);
        platformOffset.add(bollard);

        const cap = makeMesh(`bollard_cap_${tag}`, capGeo, matBrass);
        cap.position.set(sx * bx, L.deckH + L.bollardH - 0.004, sz * bz);
        platformOffset.add(cap);

        const gem = makeMesh(`bollard_gem_${tag}`, gemGeo, matRune, false);
        gem.position.set(sx * bx, L.deckH + L.bollardH + 0.034, sz * bz);
        platformOffset.add(gem);
      }

      const chainY = L.deckH + L.bollardH * 0.62;
      const chainPts = [
        [sx * bx, chainY, -bz],
        [sx * bx, chainY - 0.055, -bz * 0.5],
        [sx * bx, chainY - 0.085, 0],
        [sx * bx, chainY - 0.055, bz * 0.5],
        [sx * bx, chainY, bz]
      ];
      const chainGeo = makeTaperedTube(chainPts, 0.018, 12, 6, { profile: 'round' });
      const chainMesh = markNamedPart(makeMesh(`bollard_chain_${sx > 0 ? 'l' : 'r'}`, chainGeo, matIron));
      platformOffset.add(chainMesh);
      chainGeo.dispose();
    }
    bollardGeo.dispose();
    capGeo.dispose();
    gemGeo.dispose();
  }

  // 5. Modular Snap & Ride-Along Sockets + Analytical Colliders
  addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
  addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
  addSocket('top_stack', platformOffset, [0, L.deckH + 0.018, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });

  addAutoCollider(basePlinth, {
    name: 'col_platform_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'architecture'
  });
  addAutoCollider(deckSlab, {
    name: 'col_platform_deck',
    type: 'box',
    parentNode: platformOffset,
    layer: 'mechanism'
  });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'locked',
    rigMetrics: {}
  });
}