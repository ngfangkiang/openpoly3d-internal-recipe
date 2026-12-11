// Asset: dungeon_wall_chains | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Wall-mounted gothic iron chains & shackles with articulated release lever and arcane rune lock.
// Pivot: wall-back (+Z outward) | Rig: hinge_mechanism (lever_pivot, chain_l_pivot, chain_r_pivot)

export const meta = {
  id: 'dungeon_wall_chains',
  name: 'Dungeon Wall Chains',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.62,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_wall', 'interactive_mechanism', 'dungeon_restraint', 'customizable_colorway'],
  sceneTags: ['dungeon', 'chains', 'shackles', 'wall', 'medieval', 'trap', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Front central lockbox rune mount for keys or status VFX',
    top_stack: 'Top center of stone mounting lintel for candles or small dungeon props',
    slot_1: 'Bottom of left hanging chain or shackle for hanging props or VFX',
    slot_2: 'Bottom of right hanging chain or shackle for hanging props or VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'crypt_iron',
      options: ['crypt_iron', 'rusted_gaol', 'arcane_vault']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    chainSpan: {
      type: 'number',
      group: 'proportion',
      default: 0.78,
      min: 0.56,
      max: 1.10,
      step: 0.06
    },
    linkCount: {
      type: 'integer',
      group: 'structure',
      default: 5,
      min: 3,
      max: 7,
      step: 1
    },
    hasShackles: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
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
      label: 'Crypt Wall Shackles',
      values: { colorway: 'crypt_iron', accentColor: '', chainSpan: 0.78, linkCount: 5, hasShackles: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Short Restraint Chains',
      values: { colorway: 'rusted_gaol', accentColor: '', chainSpan: 0.56, linkCount: 3, hasShackles: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Dungeon Manacles',
      values: { colorway: 'crypt_iron', accentColor: '', chainSpan: 1.10, linkCount: 7, hasShackles: true, openAmount: 0.7, nightMode: false }
    },
    night_or_state: {
      label: 'Arcane Sealed Chains',
      values: { colorway: 'arcane_vault', accentColor: '#00E5FF', chainSpan: 0.84, linkCount: 6, hasShackles: true, openAmount: 0.5, nightMode: true }
    },
    alt_silhouette: {
      label: 'Wide Hanging Chains',
      values: { colorway: 'rusted_gaol', accentColor: '#FF9E2C', chainSpan: 1.04, linkCount: 5, hasShackles: false, openAmount: 0.3, nightMode: false }
    }
  },
  relatedAssets: [
    'dungeon_wall_torch',
    'iron_cell_door',
    'dungeon_wooden_stocks',
    'stylized_treasure_chest'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeTaperedTube, makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['crypt_iron', 'rusted_gaol', 'arcane_vault'], 'crypt_iron');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const chainSpan = clamp(options.chainSpan, 0.56, 1.10, 0.78);
  const linkCount = clampInt(options.linkCount, 3, 7, 5);
  const hasShackles = options.hasShackles !== undefined ? Boolean(options.hasShackles) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, chainSpan, linkCount, hasShackles, openAmount, nightMode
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
    crypt_iron:   { stone: '#68707C', trimStone: '#525964', iron: '#3A414C', darkIron: '#272C35', brass: '#CFA04A', grip: '#8B3636', gem: '#FF9E2C' },
    rusted_gaol:  { stone: '#756C63', trimStone: '#59524B', iron: '#4F423B', darkIron: '#362D28', brass: '#B88342', grip: '#5A3A22', gem: '#FF6B35' },
    arcane_vault: { stone: '#545E70', trimStone: '#3E4656', iron: '#343D4D', darkIron: '#212733', brass: '#D6B15E', grip: '#3A4F7A', gem: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.crypt_iron;
  const gemHex = resolveHex(accentColor, pal.gem);

  const S = 1.0;
  const chainHalfSpan = chainSpan * 0.5;
  const backW = chainSpan + 0.34 * S;
  const backH = 0.44 * S;
  const backD = 0.075 * S;
  const backCenterY = 0.88 * S;
  const lintelH = 0.068 * S;
  const corbelH = 0.056 * S;
  const plateW = 0.165 * S;
  const plateH = 0.255 * S;
  const plateD = 0.028 * S;
  const plateFrontZ = backD + plateD;
  const anchorY = backCenterY - 0.015 * S;
  const anchorZ = plateFrontZ + 0.026 * S;
  const lockBoxW = 0.19 * S;
  const lockBoxH = 0.21 * S;
  const lockBoxD = 0.052 * S;
  const lockBoxY = backCenterY - 0.055 * S;
  const linkHalfH = 0.044 * S;
  const linkHalfW = 0.023 * S;
  const rWire = 0.0115 * S;
  const linkPitch = 2 * linkHalfH - 2 * rWire + 0.004 * S;
  const rRing = 0.036 * S;
  const rRingTube = 0.012 * S;
  const rRivet = 0.012 * S;
  const rCuff = 0.054 * S;
  const rGrip = 0.019 * S;
  const smooth = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    S, chainSpan, chainHalfSpan, backW, backH, backD, backCenterY,
    lintelH, corbelH, plateW, plateH, plateD, plateFrontZ,
    anchorY, anchorZ, lockBoxW, lockBoxH, lockBoxD, lockBoxY,
    linkHalfH, linkHalfW, rWire, linkPitch, rRing, rRingTube, rRivet, rCuff, rGrip,
    linkCount, hasShackles, openAmount, smooth
  });

  const matStone = makeMat('mat_chain_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: 'subtle'
  });
  const matTrimStone = makeMat('mat_chain_stone_trim', 'stone_mineral', {
    color: pal.trimStone, roughness: 0.86, metalness: 0.03, weathering: 'subtle'
  });
  const matIron = makeMat('mat_chain_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, weathering: 'subtle'
  });
  const matDarkIron = makeMat('mat_chain_dark_iron', 'metal_hardware', {
    color: pal.darkIron, roughness: 0.38, metalness: 0.52, hdrMetalness: 0.82, weathering: 'subtle'
  });
  const matBrass = makeMat('mat_chain_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.25, metalness: 0.58, hdrMetalness: 0.92
  });
  const matGrip = makeMat('mat_chain_grip', 'cloth_accent', {
    color: pal.grip, roughness: 0.72, metalness: 0.04, microKind: 'leather'
  });
  const matGem = makeMat('mat_chain_rune_gem', 'emissive_core', {
    color: gemHex, roughness: 0.12, metalness: 0.15,
    emissive: gemHex, emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.16,
    nightEmissive: gemHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.crypt_iron;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_chain_stone) matByName.mat_chain_stone.color.set(p.stone);
    if (matByName.mat_chain_stone_trim) matByName.mat_chain_stone_trim.color.set(p.trimStone);
    if (matByName.mat_chain_iron) matByName.mat_chain_iron.color.set(p.iron);
    if (matByName.mat_chain_dark_iron) matByName.mat_chain_dark_iron.color.set(p.darkIron);
    if (matByName.mat_chain_brass) matByName.mat_chain_brass.color.set(p.brass);
    if (matByName.mat_chain_grip) matByName.mat_chain_grip.color.set(p.grip);
    if (matByName.mat_chain_rune_gem) {
      matByName.mat_chain_rune_gem.color.set(gHex);
      setDayEmissive(matByName.mat_chain_rune_gem, gHex, 0.16);
      setNightEmissive(matByName.mat_chain_rune_gem, gHex, 1.45);
    }
  });

  // 1. Primary Massing: Stepped Stone Masonry Wall Backplate & Corbels (back flush at z = 0)
  const stoneBackGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.backW, L.backH, L.backD, 0.016 * S, { segments: 2, smoothness: L.smooth, flatAxes: ['z'] })
  );
  const stoneBackMesh = markNamedPart(makeMesh('wall_stone_backplate', stoneBackGeo, matStone));
  stoneBackMesh.position.set(0, L.backCenterY, L.backD * 0.5);
  animGroup.add(stoneBackMesh);
  stoneBackGeo.dispose();

  const lintelGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.backW + 0.055 * S, L.lintelH, L.backD + 0.032 * S, 0.014 * S, { segments: 2, smoothness: 2.5, taper: 0.94 })
  );
  const lintelMesh = markNamedPart(makeMesh('wall_stone_lintel', lintelGeo, matTrimStone));
  lintelMesh.position.set(0, L.backCenterY + L.backH * 0.5 + L.lintelH * 0.38, (L.backD + 0.032 * S) * 0.5);
  animGroup.add(lintelMesh);
  lintelGeo.dispose();

  const corbelGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.backW - 0.04 * S, L.corbelH, L.backD + 0.018 * S, 0.012 * S, { segments: 2, smoothness: 2.5, taper: 1.08 })
  );
  const corbelMesh = markNamedPart(makeMesh('wall_stone_corbel', corbelGeo, matTrimStone));
  corbelMesh.position.set(0, L.backCenterY - L.backH * 0.5 - L.corbelH * 0.36, (L.backD + 0.018 * S) * 0.5);
  animGroup.add(corbelMesh);
  corbelGeo.dispose();

  // Rear masonry cleats on -Z back face (inset slightly inside z = 0 perimeter for back-3/4 richness)
  const rearCleatGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.backW - 0.14 * S, 0.042 * S, 0.016 * S, 0.005 * S, 1, 2.8));
  for (const [ci, cy] of [[1, L.backCenterY + L.backH * 0.28], [2, L.backCenterY - L.backH * 0.28]]) {
    const cleat = makeMesh(`rear_wall_cleat_${ci}`, rearCleatGeo, matDarkIron);
    cleat.position.set(0, cy, 0.010 * S);
    animGroup.add(cleat);
  }
  rearCleatGeo.dispose();

  // Stone masonry iron corner clamps
  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.056 * S, 0.024 * S, 0.008 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`;
      const clampMesh = makeMesh(`stone_corner_clamp_${tag}`, clampGeo, matDarkIron);
      clampMesh.position.set(
        sx * (L.backW * 0.5 - 0.048 * S),
        L.backCenterY + sy * (L.backH * 0.5 - 0.048 * S),
        L.backD + 0.006 * S
      );
      animGroup.add(clampMesh);

      const cornerRivet = makeMesh(`stone_corner_rivet_${tag}`, rivetGeo, matBrass);
      cornerRivet.position.set(
        sx * (L.backW * 0.5 - 0.048 * S),
        L.backCenterY + sy * (L.backH * 0.5 - 0.048 * S),
        L.backD + 0.019 * S
      );
      animGroup.add(cornerRivet);
    }
  }
  clampGeo.dispose();

  // Horizontal forged iron tie-bar linking left and right escutcheons
  const tieBar = markNamedPart(makeStrutBetween(
    'iron_tie_bar',
    [-L.chainHalfSpan, L.anchorY, L.backD + 0.010 * S],
    [L.chainHalfSpan, L.anchorY, L.backD + 0.010 * S],
    0.016 * S,
    matDarkIron,
    { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
  ));
  tieBar.scale.set(1, 1.35, 0.72);

  // 2. Central Lockbox Housing, Arcane Rune Gem, Plaque Decal & Release Lever
  const lockBoxGeo = makeRecessedPanel(L.lockBoxW, L.lockBoxH, L.lockBoxD, 0.028 * S, 0.024 * S, 0.009 * S, { upAxis: '+z' });
  const lockBoxMesh = markNamedPart(makeMesh('central_lockbox_body', lockBoxGeo, matDarkIron));
  lockBoxMesh.position.set(0, L.lockBoxY, L.backD + L.lockBoxD * 0.5 - 0.008 * S);
  animGroup.add(lockBoxMesh);
  lockBoxGeo.dispose();

  const lockFrameGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [
      [-0.048 * S, 0.036 * S], [0.048 * S, 0.036 * S],
      [0.056 * S, 0], [0.048 * S, -0.036 * S],
      [-0.048 * S, -0.036 * S], [-0.056 * S, 0]
    ],
    0.018 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  const lockFrame = markNamedPart(makeMesh('lockbox_brass_bezel', lockFrameGeo, matBrass));
  lockFrame.position.set(0, L.lockBoxY - 0.038 * S, L.backD + L.lockBoxD - 0.026 * S);
  animGroup.add(lockFrame);
  lockFrameGeo.dispose();

  const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0)));
  const lockGem = markNamedPart(makeMesh('lock_rune_gem', gemGeo, matGem, false));
  lockGem.position.set(0, L.lockBoxY - 0.038 * S, L.backD + L.lockBoxD - 0.006 * S);
  lockGem.scale.set(1.15, 0.88, 0.78);
  animGroup.add(lockGem);
  gemGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_cell_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#262B34';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#CFA04A';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.strokeStyle = '#68707C';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(18, 18, w - 36, h - 36);
    ctx2d.fillStyle = '#E8D5A8';
    ctx2d.font = 'bold 46px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CELL IV', w * 0.5, h * 0.52, w - 56);
  }, { width: 256, height: 96, roughness: 0.36, metalness: 0.28, transparent: false });

  mountSurfaceDecal('dungeon_cell_plaque', stoneBackMesh, matPlaqueDecal, [0.22 * S, 0.082 * S], {
    face: '+z',
    offsetUV: [0, 0.135 * S],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  // Articulated Release Lever (hinge_mechanism mandatory baseline pivot)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.lockBoxY + 0.042 * S, L.backD + L.lockBoxD - 0.012 * S], {
    role: 'release_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-55, 55] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_open_offset', {
    rot: [-0.55 + openAmount * 1.10, 0, 0]
  });

  const fulcrumGeo = new THREE.CylinderGeometry(0.022 * S, 0.022 * S, 0.056 * S, 12);
  fulcrumGeo.rotateZ(Math.PI / 2);
  const fulcrumMesh = makeMesh('lever_fulcrum_hub', fulcrumGeo, matBrass);
  leverOffset.add(fulcrumMesh);
  fulcrumGeo.dispose();

  makeStrutBetween('lever_arm_shaft', [0, 0, 0], [0, 0.135 * S, 0.055 * S], [0.012 * S, 0.010 * S], matIron, {
    embedA: 0.010 * S, embedB: 0.012 * S, radialSeg: 8, parent: leverOffset
  });

  const gripGeo = makeLatheProfile([
    [0, 0], [0.013 * S, 0.002 * S], [L.rGrip, 0.018 * S],
    [L.rGrip * 1.08, 0.046 * S], [L.rGrip * 0.92, 0.072 * S], [0, 0.078 * S]
  ], 12);
  const gripMesh = markNamedPart(makeMesh('lever_handle_grip', gripGeo, matGrip));
  gripMesh.position.set(0, 0.135 * S, 0.055 * S);
  gripMesh.rotation.x = 0.38;
  leverOffset.add(gripMesh);
  gripGeo.dispose();

  const pommelGeo = new THREE.SphereGeometry(0.015 * S, 10, 8);
  const pommelMesh = makeMesh('lever_pommel_cap', pommelGeo, matGem, false);
  pommelMesh.position.set(0, 0.208 * S, 0.084 * S);
  leverOffset.add(pommelMesh);
  pommelGeo.dispose();

  // 3. Reusable Forged Chain Link Geometry (Stadium Loop via makeTaperedTube)
  const linkPts = [];
  const segArc = 6;
  for (let i = 0; i <= segArc; i++) {
    const a = (i / segArc) * Math.PI;
    linkPts.push([Math.cos(a) * L.linkHalfW, (L.linkHalfH - L.linkHalfW) + Math.sin(a) * L.linkHalfW, 0]);
  }
  for (let i = 0; i <= segArc; i++) {
    const a = Math.PI + (i / segArc) * Math.PI;
    linkPts.push([Math.cos(a) * L.linkHalfW, -(L.linkHalfH - L.linkHalfW) + Math.sin(a) * L.linkHalfW, 0]);
  }
  const chainLinkGeo = makeTaperedTube(linkPts, L.rWire, 14, 6, { closed: true, profile: 'round' });

  // Reusable Shackle Cuff Half-Arc Geometry
  const buildHalfCuffGeo = (startAng, endAng) => {
    const pts = [];
    const steps = 10;
    for (let i = 0; i <= steps; i++) {
      const a = startAng + (endAng - startAng) * (i / steps);
      pts.push([Math.cos(a) * L.rCuff, Math.sin(a) * L.rCuff, 0]);
    }
    return makeTaperedTube(pts, 0.014 * S, 12, 6, { profile: 'strap', aspect: 1.85, normalHint: [0, 0, 1] });
  };
  const cuffTopGeo = buildHalfCuffGeo(0.12, Math.PI - 0.12);
  const cuffBotGeo = buildHalfCuffGeo(Math.PI + 0.12, Math.PI * 2 - 0.12);

  const escutcheonGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [
      [-L.plateW * 0.44, L.plateH * 0.34], [0, L.plateH * 0.50], [L.plateW * 0.44, L.plateH * 0.34],
      [L.plateW * 0.50, -L.plateH * 0.28], [0, -L.plateH * 0.50], [-L.plateW * 0.50, -L.plateH * 0.28]
    ],
    L.plateD, 0.007 * S, { axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 1 }
  ));
  const anchorRingGeo = new THREE.TorusGeometry(L.rRing, L.rRingTube, 8, 16);
  const stapleBridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.068 * S, 0.036 * S, 0.009 * S, 1, 2.6));
  const cuffLugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.030 * S, 0.022 * S, 0.034 * S, 0.005 * S, 1, 2.6));
  const cuffSwivelGeo = new THREE.TorusGeometry(0.020 * S, 0.008 * S, 6, 12);

  // 4. Left & Right Iron Escutcheons, Anchor Rings, Articulated Chains & Optional Shackles
  for (const [side, sgn] of [['l', 1], ['r', -1]]) {
    const px = sgn * L.chainHalfSpan;

    const plateMesh = markNamedPart(makeMesh(`iron_escutcheon_${side}`, escutcheonGeo, matIron));
    plateMesh.position.set(px, L.anchorY, L.backD + L.plateD * 0.5 - 0.004 * S);
    animGroup.add(plateMesh);

    for (const [ri, rx, ry] of [
      [1, -0.044 * S, 0.068 * S], [2, 0.044 * S, 0.068 * S],
      [3, -0.046 * S, -0.068 * S], [4, 0.046 * S, -0.068 * S]
    ]) {
      const rv = makeMesh(`escutcheon_rivet_${side}_${ri}`, rivetGeo, matBrass);
      rv.position.set(px + rx, L.anchorY + ry, L.plateFrontZ + 0.003 * S);
      animGroup.add(rv);
    }

    const stapleMesh = makeMesh(`anchor_staple_${side}`, stapleBridgeGeo, matDarkIron);
    stapleMesh.position.set(px, L.anchorY, L.plateFrontZ + 0.008 * S);
    animGroup.add(stapleMesh);

    const ringMesh = markNamedPart(makeMesh(`anchor_ring_${side}`, anchorRingGeo, matBrass));
    ringMesh.position.set(px, L.anchorY, L.anchorZ);
    ringMesh.rotation.x = 0.25;
    animGroup.add(ringMesh);

    const chainPivot = markNamedPart(mountPivotAtLocal(`chain_${side}_pivot`, animGroup, [px, L.anchorY - L.rRing * 0.82, L.anchorZ + 0.008 * S], {
      role: 'hanging_chain',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x', 'z'],
      limitsDeg: { x: [-35, 35], z: [-25, 25] },
      idleMotion: { swayAmpDeg: 3.5, swayHz: 0.45 }
    }));
    const swayOffsetX = -0.08 - openAmount * 0.26;
    const swayOffsetZ = sgn * (0.04 + openAmount * 0.10);
    const chainOffset = makeOffsetGroup(chainPivot, `chain_${side}_offset`, {
      rot: [swayOffsetX, 0, swayOffsetZ]
    });

    let lastLinkBottomY = 0;
    for (let li = 0; li < L.linkCount; li++) {
      const ly = -L.linkHalfH * 0.65 - li * L.linkPitch;
      const linkMesh = makeMesh(`chain_link_${side}_${li + 1}`, chainLinkGeo, li % 2 === 0 ? matIron : matDarkIron);
      linkMesh.position.set(0, ly, 0);
      const twist = (li % 2 === 0 ? 0 : Math.PI * 0.5) + (rand() - 0.5) * 0.14;
      linkMesh.rotation.set((rand() - 0.5) * 0.06, twist, (rand() - 0.5) * 0.06);
      chainOffset.add(linkMesh);
      lastLinkBottomY = ly - L.linkHalfH;
    }

    let socketBottomY = lastLinkBottomY;
    if (L.hasShackles) {
      const swivelY = lastLinkBottomY + 0.006 * S;
      const swivelMesh = makeMesh(`shackle_swivel_${side}`, cuffSwivelGeo, matBrass);
      swivelMesh.position.set(0, swivelY, 0);
      swivelMesh.rotation.y = Math.PI * 0.5;
      chainOffset.add(swivelMesh);

      const cuffCenterY = swivelY - L.rCuff - 0.012 * S;
      const cuffTop = markNamedPart(makeMesh(`shackle_cuff_top_${side}`, cuffTopGeo, matIron));
      cuffTop.position.set(0, cuffCenterY, 0);
      chainOffset.add(cuffTop);

      const cuffBot = makeMesh(`shackle_cuff_bot_${side}`, cuffBotGeo, matDarkIron);
      cuffBot.position.set(0, cuffCenterY, 0);
      cuffBot.rotation.z = openAmount * 0.28 * sgn;
      chainOffset.add(cuffBot);

      for (const lsx of [-1, 1]) {
        const lug = makeMesh(`shackle_lug_${side}_${lsx > 0 ? 'l' : 'r'}`, cuffLugGeo, matBrass);
        lug.position.set(lsx * (L.rCuff + 0.014 * S), cuffCenterY, 0);
        chainOffset.add(lug);
      }

      const boltPin = makeStrutBetween(
        `shackle_pin_${side}`,
        [sgn * (L.rCuff + 0.016 * S), cuffCenterY + 0.018 * S, 0],
        [sgn * (L.rCuff + 0.016 * S), cuffCenterY - 0.018 * S, 0],
        0.0075 * S,
        matBrass,
        { embed: 0.006 * S, radialSeg: 6, parent: chainOffset }
      );
      boltPin.castShadow = true;
      socketBottomY = cuffCenterY - L.rCuff - 0.014 * S;
    }

    addSocket(side === 'l' ? 'slot_1' : 'slot_2', chainOffset, [0, socketBottomY, 0], [0, 0, 0], {
      accepts: ['pickup', 'prop_small', 'vfx_status']
    });
    addAutoCollider(chainOffset, {
      name: `col_chain_${side}`,
      type: 'capsule',
      parentNode: chainOffset,
      layer: 'prop'
    });
  }

  rivetGeo.dispose();
  chainLinkGeo.dispose();
  cuffTopGeo.dispose();
  cuffBotGeo.dispose();
  escutcheonGeo.dispose();
  anchorRingGeo.dispose();
  stapleBridgeGeo.dispose();
  cuffLugGeo.dispose();
  cuffSwivelGeo.dispose();

  // 5. Remaining Standard Sockets & Primary Wall Backplate Collider
  addSocket('interior_socket', animGroup, [0, L.lockBoxY - 0.038 * S, L.backD + L.lockBoxD + 0.010 * S], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.backCenterY + L.backH * 0.5 + L.lintelH * 0.88, L.backD * 0.55], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider([stoneBackMesh, lintelMesh, corbelMesh, lockBoxMesh], {
    name: 'col_wall_backplate',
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
    alignMode: 'wall-back',
    rigMetrics: {}
  });
}