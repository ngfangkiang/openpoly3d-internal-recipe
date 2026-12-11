// Asset: iron_hanging_cage | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Rig: hinge_mechanism (cage_swing_pivot -> door_l_pivot) | Archetype: interactive_prop
// Style: vinyl_chibi forged iron gibbet cage with hollow bands, hinged door, spirit lantern & interior relic

export const meta = {
  id: 'iron_hanging_cage',
  name: 'Iron Hanging Cage',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.68,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'swinging_prop', 'light_source', 'customizable_colorway'],
  sceneTags: ['dungeon', 'cage', 'iron', 'gibbet', 'prison', 'hanging', 'prop', 'fantasy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of wooden cage floor for prisoner relics, loot, or status VFX',
    slot_1: 'Interior crown apex hook for hanging small charms or arcane wisps',
    top_stack: 'Top center of ceiling anchor plate for overhead beam attachment or stacking'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'forged_iron',
      options: ['forged_iron', 'rusted_crypt', 'gilded_inquisitor']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    cageHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.65,
      min: 1.35,
      max: 2.05,
      step: 0.05
    },
    barDensity: {
      type: 'number',
      group: 'structure',
      default: 4,
      min: 3,
      max: 5,
      step: 1
    },
    hasHangingLantern: {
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
      label: 'Forged Dungeon Cage',
      values: { colorway: 'forged_iron', accentColor: '', cageHeight: 1.65, barDensity: 4, hasHangingLantern: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Crypt Gibbet',
      values: { colorway: 'rusted_crypt', accentColor: '', cageHeight: 1.35, barDensity: 3, hasHangingLantern: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Inquisitor Cage',
      values: { colorway: 'gilded_inquisitor', accentColor: '#FF9E2C', cageHeight: 2.05, barDensity: 5, hasHangingLantern: true, openAmount: 0.5, nightMode: false }
    },
    night_or_state: {
      label: 'Haunted Spirit Cage',
      values: { colorway: 'forged_iron', accentColor: '#00E5FF', cageHeight: 1.75, barDensity: 4, hasHangingLantern: true, openAmount: 0.3, nightMode: true }
    },
    alt_silhouette: {
      label: 'Open Barren Cage',
      values: { colorway: 'rusted_crypt', accentColor: '#FF3B6B', cageHeight: 1.85, barDensity: 5, hasHangingLantern: false, openAmount: 0.8, nightMode: false }
    }
  },
  relatedAssets: [
    'wall_mounted_torch',
    'dungeon_iron_shackles',
    'ironbound_cell_door',
    'dungeon_warden_lantern'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['forged_iron', 'rusted_crypt', 'gilded_inquisitor'], 'forged_iron');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cageHeight = clamp(options.cageHeight, 1.35, 2.05, 1.65);
  const barDensity = clampInt(options.barDensity, 3, 5, 4);
  const hasHangingLantern = options.hasHangingLantern !== undefined ? Boolean(options.hasHangingLantern) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, cageHeight, barDensity, hasHangingLantern, openAmount, nightMode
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
    forged_iron:       { iron: '#383F49', trim: '#C99A49', wood: '#6B4A2E', cloth: '#8C765A', glow: '#FF9E2C' },
    rusted_crypt:      { iron: '#4A3A33', trim: '#8F6A4A', wood: '#523A28', cloth: '#756658', glow: '#00E5FF' },
    gilded_inquisitor: { iron: '#2C313A', trim: '#E0B24C', wood: '#7D4E2D', cloth: '#9E3D46', glow: '#FF3B6B' }
  };
  const pal = PALETTES[colorway] || PALETTES.forged_iron;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = cageHeight / 1.65;
  const cageW = 0.86 * (0.92 + 0.08 * S);
  const cageD = cageW;
  const halfW = cageW * 0.5;
  const halfD = cageD * 0.5;
  const footH = 0.048 * S;
  const floorH = 0.064 * S;
  const floorY = footH + floorH * 0.5;
  const floorTopY = footH + floorH;
  const cageH = cageHeight * 0.68;
  const cageBotY = floorTopY;
  const cageTopY = cageBotY + cageH;
  const bandH = 0.068 * S;
  const postW = 0.046 * S;
  const barThick = 0.026 * S;
  const crownH = cageHeight * 0.21;
  const crownApexY = cageTopY + crownH;
  const chainLinks = 5;
  const linkStep = 0.082 * S;
  const shackleY = crownApexY + 0.055 * S;
  const swingPivotY = shackleY + chainLinks * linkStep + 0.03 * S;
  const ceilingPlateH = 0.042 * S;
  const ceilingTopY = swingPivotY + 0.055 * S + ceilingPlateH;
  const doorHalfW = halfW - postW * 0.5 - 0.008 * S;
  const doorW = doorHalfW * 2;
  const doorBotY = cageBotY + bandH + 0.010 * S;
  const doorTopY = cageTopY - bandH - 0.010 * S;
  const doorH = doorTopY - doorBotY;
  const smooth = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    S, cageW, cageD, halfW, halfD, footH, floorH, floorY, floorTopY,
    cageH, cageBotY, cageTopY, bandH, postW, barThick,
    crownH, crownApexY, chainLinks, linkStep, shackleY, swingPivotY,
    ceilingPlateH, ceilingTopY, doorHalfW, doorW, doorBotY, doorTopY, doorH,
    barDensity, hasHangingLantern: hasHangingLantern ? 1 : 0, smooth
  });

  const matIron = makeMat('mat_cage_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.88,
    microTexture: true, microKind: 'metal', weathering: 'subtle'
  });
  const matTrim = makeMat('mat_cage_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matWood = makeMat('mat_cage_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.78, metalness: 0.02, weathering: 'subtle'
  });
  const matCloth = makeMat('mat_cage_cloth', 'cloth_accent', {
    color: pal.cloth, roughness: 0.88, metalness: 0.0,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matGlass = makeMat('mat_cage_glass', 'glass_clear', {
    color: '#9AD8F0', roughness: 0.12, metalness: 0.12,
    transparent: true, opacity: 0.38, depthWrite: false
  });
  const matEmissive = makeMat('mat_cage_emissive', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.forged_iron;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_cage_iron) matByName.mat_cage_iron.color.set(p.iron);
    if (matByName.mat_cage_trim) matByName.mat_cage_trim.color.set(p.trim);
    if (matByName.mat_cage_wood) matByName.mat_cage_wood.color.set(p.wood);
    if (matByName.mat_cage_cloth) matByName.mat_cage_cloth.color.set(p.cloth);
    if (matByName.mat_cage_emissive) {
      matByName.mat_cage_emissive.color.set(gHex);
      setDayEmissive(matByName.mat_cage_emissive, gHex, 0.22);
      setNightEmissive(matByName.mat_cage_emissive, gHex, 1.55);
    }
  });

  // 1. Fixed Overhead Ceiling Anchor (mounted on animGroup above swing pivot)
  const ceilingPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, L.ceilingPlateH, 0.24 * S, 0.012 * S, 2, L.smooth));
  const ceilingPlate = markNamedPart(makeMesh('ceiling_anchor_plate', ceilingPlateGeo, matIron));
  ceilingPlate.position.set(0, L.ceilingTopY - L.ceilingPlateH * 0.5, 0);
  animGroup.add(ceilingPlate);
  ceilingPlateGeo.dispose();

  const boltGeo = new THREE.SphereGeometry(0.015 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bolt = makeMesh(`ceiling_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matTrim);
      bolt.position.set(sx * 0.082 * S, L.ceilingTopY - L.ceilingPlateH - 0.004 * S, sz * 0.082 * S);
      animGroup.add(bolt);
    }
  }
  boltGeo.dispose();

  const anchorLoopGeo = new THREE.TorusGeometry(0.044 * S, 0.014 * S, 8, 16);
  const anchorLoop = markNamedPart(makeMesh('ceiling_anchor_ring', anchorLoopGeo, matIron));
  anchorLoop.position.set(0, L.swingPivotY + 0.032 * S, 0);
  animGroup.add(anchorLoop);
  anchorLoopGeo.dispose();

  // 2. Main Swinging Rig Pivot (Zeroed Rest Pose at Top Shackle)
  const swingPivot = markNamedPart(mountPivotAtLocal('cage_swing_pivot', animGroup, [0, L.swingPivotY, 0], {
    role: 'pendulum_swing',
    kind: 'rigid_pivot',
    order: 'YXZ',
    axes: ['x', 'z'],
    limitsDeg: { x: [-18, 18], z: [-18, 18] },
    idleMotion: { swayAmpDeg: 4.0, swayHz: 0.42 }
  }));

  const toLocalY = (worldY) => worldY - L.swingPivotY;

  // Forged suspension chain links from swingPivot down to crown shackle
  const chainLinkGeo = makeTaperedTube(
    [
      [0, 0.046 * S, 0],
      [0.024 * S, 0.022 * S, 0],
      [0.024 * S, -0.022 * S, 0],
      [0, -0.046 * S, 0],
      [-0.024 * S, -0.022 * S, 0],
      [-0.024 * S, 0.022 * S, 0]
    ],
    0.012 * S,
    18,
    8,
    { closed: true }
  );
  for (let i = 0; i < L.chainLinks; i++) {
    const linkMesh = makeMesh(`chain_link_${i + 1}`, chainLinkGeo, matIron);
    linkMesh.position.set(0, -0.018 * S - i * L.linkStep, 0);
    linkMesh.rotation.y = (i % 2) * (Math.PI * 0.5);
    swingPivot.add(linkMesh);
  }
  chainLinkGeo.dispose();

  // 3. Cage Floor Base, Corner Feet & Weathered Oak Planks
  const floorRimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cageW + 0.056 * S, L.floorH, L.cageD + 0.056 * S, 0.016 * S, 2, L.smooth, 1.04));
  const floorRim = markNamedPart(makeMesh('cage_floor_base', floorRimGeo, matIron));
  floorRim.position.set(0, toLocalY(L.floorY), 0);
  swingPivot.add(floorRim);
  floorRimGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.105 * S, L.footH + 0.012 * S, 0.105 * S, 0.014 * S, 2, L.smooth, 0.86));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`cage_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matIron);
      foot.position.set(sx * (L.halfW - 0.04 * S), toLocalY(L.footH * 0.5 + 0.004 * S), sz * (L.halfD - 0.04 * S));
      swingPivot.add(foot);
    }
  }
  footGeo.dispose();

  const underRing = makeMesh('cage_under_finial_ring', new THREE.TorusGeometry(0.052 * S, 0.013 * S, 8, 14), matTrim);
  underRing.rotation.x = Math.PI * 0.5;
  underRing.position.set(0, toLocalY(L.footH - 0.004 * S), 0);
  swingPivot.add(underRing);

  const plankCount = 5;
  const plankSpanW = L.cageW - 0.11 * S;
  const plankD = (L.cageD - 0.12 * S) / plankCount - 0.010 * S;
  const plankGeo = makeRoundedBox(plankSpanW, 0.024 * S, plankD, 0.005 * S, 1, 2.5);
  for (let p = 0; p < plankCount; p++) {
    const pz = -L.halfD + 0.06 * S + (p + 0.5) * ((L.cageD - 0.12 * S) / plankCount);
    const plank = makeMesh(`cage_floor_plank_${p + 1}`, plankGeo, matWood);
    plank.position.set(0, toLocalY(L.floorTopY + 0.006 * S), pz);
    plank.rotation.y = (rand() - 0.5) * 0.03;
    swingPivot.add(plank);
  }
  plankGeo.dispose();

  // 4. Hollow Perimeter Iron Hoops (Bottom & Top) + U-Shaped Mid Band
  const outerR = L.halfW + 0.028 * S;
  const innerR = L.halfW - 0.022 * S;
  const outerRect = [[-outerR, -outerR], [outerR, -outerR], [outerR, outerR], [-outerR, outerR]];
  const innerRect = [[-innerR, -innerR], [-innerR, innerR], [innerR, innerR], [innerR, -innerR]];
  const hoopGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(outerRect, L.bandH, 0.006 * S, {
    axis: 'y', cornerRadius: 0.014 * S, bevelSegments: 2, holes: [innerRect]
  }));

  const botHoop = markNamedPart(makeMesh('cage_band_bot', hoopGeo, matIron));
  botHoop.position.set(0, toLocalY(L.cageBotY + L.bandH * 0.5), 0);
  swingPivot.add(botHoop);

  const topHoop = markNamedPart(makeMesh('cage_band_top', hoopGeo, matIron));
  topHoop.position.set(0, toLocalY(L.cageTopY - L.bandH * 0.5), 0);
  swingPivot.add(topHoop);
  hoopGeo.dispose();

  // Mid band wraps left, back, and right only (keeps front door aperture completely open)
  const midY = toLocalY(L.cageBotY + L.cageH * 0.52);
  const sideBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, L.bandH * 0.86, L.cageD + 0.034 * S, 0.008 * S, 2, L.smooth));
  for (const sx of [-1, 1]) {
    const sBand = makeMesh(`cage_mid_band_${sx > 0 ? 'l' : 'r'}`, sideBandGeo, matIron);
    sBand.position.set(sx * (L.halfW + 0.004 * S), midY, 0);
    swingPivot.add(sBand);
  }
  sideBandGeo.dispose();

  const backBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cageW - 0.02 * S, L.bandH * 0.86, 0.044 * S, 0.008 * S, 2, L.smooth));
  const backBand = makeMesh('cage_mid_band_back', backBandGeo, matIron);
  backBand.position.set(0, midY, -(L.halfD + 0.006 * S));
  swingPivot.add(backBand);
  backBandGeo.dispose();

  // 5. Four Heavy Corner Posts + Rivets + Vertical Cage Bars (Left, Right, Back)
  const cornerPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, L.cageH + 0.03 * S, L.postW, 0.009 * S, 2, L.smooth));
  const rivetGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const post = makeMesh(`cage_corner_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerPostGeo, matIron);
      post.position.set(sx * L.halfW, toLocalY(L.cageBotY + L.cageH * 0.5), sz * L.halfD);
      swingPivot.add(post);

      for (const [ryIdx, ry] of [L.cageBotY + L.bandH * 0.5, L.cageTopY - L.bandH * 0.5].entries()) {
        const riv = makeMesh(`cage_corner_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}_${ryIdx + 1}`, rivetGeo, matTrim);
        riv.position.set(sx * (L.halfW + 0.026 * S), toLocalY(ry), sz * (L.halfD + 0.026 * S));
        swingPivot.add(riv);
      }
    }
  }
  cornerPostGeo.dispose();
  rivetGeo.dispose();

  const barGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.barThick, L.cageH - L.bandH * 0.6, L.barThick, 0.006 * S, 1, 2.2));
  const barCollarGeo = new THREE.CylinderGeometry(L.barThick * 0.78, L.barThick * 0.78, 0.024 * S, 8);
  const barSpan = L.cageW - L.postW * 2;
  for (let i = 1; i <= L.barDensity; i++) {
    const frac = i / (L.barDensity + 1);
    const offset = -barSpan * 0.5 + frac * barSpan;
    const barY = toLocalY(L.cageBotY + L.cageH * 0.5);

    // Back face bars
    const bBar = makeMesh(`cage_bar_back_${i}`, barGeo, matIron);
    bBar.position.set(offset, barY, -L.halfD);
    swingPivot.add(bBar);

    // Left (+X) and Right (-X) side bars
    for (const sx of [-1, 1]) {
      const sBar = makeMesh(`cage_bar_${sx > 0 ? 'l' : 'r'}_${i}`, barGeo, matIron);
      sBar.position.set(sx * L.halfW, barY, offset);
      swingPivot.add(sBar);
    }

    if (i === 1 || i === L.barDensity) {
      const collar = makeMesh(`cage_bar_collar_back_${i}`, barCollarGeo, matTrim);
      collar.position.set(offset, midY, -L.halfD);
      swingPivot.add(collar);
    }
  }
  barGeo.dispose();
  barCollarGeo.dispose();

  // Back-3/4 storytelling detail: forged diagonal cross-brace + hanging back manacle ring
  const backBraceY0 = toLocalY(L.cageBotY + L.bandH);
  const backBraceY1 = toLocalY(L.cageTopY - L.bandH);
  const backBraceZ = -(L.halfD + 0.018 * S);
  makeStrutBetween('cage_back_brace_1', [-L.halfW + 0.05 * S, backBraceY0, backBraceZ], [L.halfW - 0.05 * S, backBraceY1, backBraceZ], 0.014 * S, matIron, { embed: 0.015 * S, parent: swingPivot });
  makeStrutBetween('cage_back_brace_2', [L.halfW - 0.05 * S, backBraceY0, backBraceZ - 0.012 * S], [-L.halfW + 0.05 * S, backBraceY1, backBraceZ - 0.012 * S], 0.014 * S, matIron, { embed: 0.015 * S, parent: swingPivot });

  const backManacle = makeMesh('cage_back_manacle_ring', new THREE.TorusGeometry(0.056 * S, 0.012 * S, 8, 14), matTrim);
  backManacle.position.set(0.14 * S, midY - 0.068 * S, -(L.halfD + 0.032 * S));
  swingPivot.add(backManacle);

  // 6. Vaulted Crown Ribs, Forged Crown Cap & Crown Suspension Shackle
  const ribCorners = [
    [-L.halfW, -L.halfD],
    [L.halfW, -L.halfD],
    [L.halfW, L.halfD],
    [-L.halfW, L.halfD],
    [0, -L.halfD],
    [L.halfW, 0],
    [0, L.halfD],
    [-L.halfW, 0]
  ];
  for (let r = 0; r < ribCorners.length; r++) {
    const [rx, rz] = ribCorners[r];
    const isCorner = r < 4;
    const pts = [];
    const steps = 6;
    for (let s = 0; s <= steps; s++) {
      const t = s / steps;
      const easeR = Math.pow(1 - t, 1.25);
      const archY = L.cageTopY - 0.015 * S + Math.sin(t * Math.PI * 0.5) * (L.crownH + 0.015 * S);
      pts.push([rx * easeR, toLocalY(archY), rz * easeR]);
    }
    const ribGeo = makeTaperedTube(pts, isCorner ? [0.022 * S, 0.018 * S] : [0.015 * S, 0.012 * S], 12, 6, { capEnds: true });
    const ribMesh = makeMesh(`cage_crown_rib_${r + 1}`, ribGeo, matIron);
    swingPivot.add(ribMesh);
    ribGeo.dispose();
  }

  const crownCapGeo = makeLatheProfile([
    [0, -0.025 * S],
    [0.105 * S, -0.022 * S],
    [0.118 * S, 0.008 * S],
    [0.078 * S, 0.042 * S],
    [0.048 * S, 0.068 * S],
    [0, 0.072 * S]
  ], 16);
  const crownCap = markNamedPart(makeMesh('cage_crown_cap', crownCapGeo, matTrim));
  crownCap.position.set(0, toLocalY(L.crownApexY - 0.01 * S), 0);
  swingPivot.add(crownCap);
  crownCapGeo.dispose();

  const crownShackle = markNamedPart(makeMesh('cage_crown_shackle', new THREE.TorusGeometry(0.046 * S, 0.014 * S, 8, 16), matIron));
  crownShackle.rotation.y = Math.PI * 0.5;
  crownShackle.position.set(0, toLocalY(L.shackleY + 0.022 * S), 0);
  swingPivot.add(crownShackle);

  // 7. Front Cell Number Plaque Decal (mounted on upper front hoop transom)
  const plaqueBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.072 * S, 0.020 * S, 0.006 * S, 1, 2.5));
  const plaqueBase = markNamedPart(makeMesh('cage_cell_plaque', plaqueBaseGeo, matIron));
  plaqueBase.position.set(0, toLocalY(L.cageTopY - L.bandH * 0.5), L.halfD + 0.034 * S);
  swingPivot.add(plaqueBase);
  plaqueBaseGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_cage_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#262B33';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#C99A49';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E8D2A6';
    ctx2d.font = 'bold 46px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CELL 04', w * 0.5, h * 0.52, w - 40);
  }, { width: 256, height: 128, roughness: 0.42, metalness: 0.25 });
  mountSurfaceDecal('cage_cell_plaque_decal', plaqueBase, matPlaqueDecal, [0.21 * S, 0.058 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: swingPivot
  });

  // 8. Articulated Front Barred Door (door_l_pivot -> door_open_offset, swings outward -Y)
  const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', swingPivot, [-L.doorHalfW, toLocalY(L.doorBotY), L.halfD], {
    role: 'door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-110, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorOffset = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [0, -openAmount * 1.65, 0] });

  const stileGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, L.doorH, 0.032 * S, 0.006 * S, 1, 2.4));
  const doorStileL = makeMesh('door_stile_l', stileGeo, matIron);
  doorStileL.position.set(0.016 * S, L.doorH * 0.5, 0);
  doorOffset.add(doorStileL);

  const doorStileR = makeMesh('door_stile_r', stileGeo, matIron);
  doorStileR.position.set(L.doorW - 0.016 * S, L.doorH * 0.5, 0);
  doorOffset.add(doorStileR);
  stileGeo.dispose();

  const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.doorW, 0.036 * S, 0.034 * S, 0.006 * S, 1, 2.4));
  for (const [rIdx, ry] of [0.018 * S, L.doorH * 0.52, L.doorH - 0.018 * S].entries()) {
    const rail = makeMesh(`door_rail_${rIdx + 1}`, railGeo, matIron);
    rail.position.set(L.doorW * 0.5, ry, 0);
    doorOffset.add(rail);
  }
  railGeo.dispose();

  const doorBars = Math.max(2, L.barDensity - 1);
  const doorBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.barThick * 0.92, L.doorH - 0.03 * S, L.barThick * 0.92, 0.005 * S, 1, 2.2));
  for (let d = 1; d <= doorBars; d++) {
    const dx = (d / (doorBars + 1)) * L.doorW;
    const dBar = makeMesh(`door_bar_${d}`, doorBarGeo, matIron);
    dBar.position.set(dx, L.doorH * 0.5, 0);
    doorOffset.add(dBar);
  }
  doorBarGeo.dispose();

  // Forged strap hinges bridging left stile
  const hingeKnuckleGeo = new THREE.CylinderGeometry(0.016 * S, 0.016 * S, 0.052 * S, 8);
  const hingeStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.034 * S, 0.014 * S, 0.004 * S, 1, 2.4));
  for (const [hIdx, hy] of [L.doorH * 0.22, L.doorH * 0.78].entries()) {
    const knuckle = makeMesh(`door_hinge_knuckle_${hIdx + 1}`, hingeKnuckleGeo, matTrim);
    knuckle.position.set(0, hy, 0.012 * S);
    doorOffset.add(knuckle);

    const strap = makeMesh(`door_hinge_strap_${hIdx + 1}`, hingeStrapGeo, matTrim);
    strap.position.set(0.055 * S, hy, 0.019 * S);
    doorOffset.add(strap);
  }
  hingeKnuckleGeo.dispose();
  hingeStrapGeo.dispose();

  // Focal Affordance: Forged Brass Padlock + Glowing Arcane Seal Gem on Right Latch Stile
  const lockY = L.doorH * 0.52;
  const padlockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.088 * S, 0.034 * S, 0.010 * S, 2, 2.3));
  const padlock = markNamedPart(makeMesh('cage_padlock', padlockGeo, matTrim));
  padlock.position.set(L.doorW - 0.014 * S, lockY - 0.032 * S, 0.028 * S);
  doorOffset.add(padlock);
  padlockGeo.dispose();

  const padlockShackle = makeMesh('cage_padlock_shackle', new THREE.TorusGeometry(0.024 * S, 0.008 * S, 8, 14, Math.PI), matIron);
  padlockShackle.position.set(L.doorW - 0.014 * S, lockY + 0.010 * S, 0.028 * S);
  doorOffset.add(padlockShackle);

  const lockGem = markNamedPart(makeMesh('cage_lock_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.020 * S, 0))), matEmissive, false));
  lockGem.position.set(L.doorW - 0.014 * S, lockY - 0.032 * S, 0.048 * S);
  doorOffset.add(lockGem);

  // 9. Interior Storytelling Relic (Tattered Cloth Mat + Iron Shackle + Glowing Rune Stone)
  const matBlobGeo = makeSmoothBlob(0.18 * S, { wSeg: 12, hSeg: 8, amp: 0.08, freq: 2.8, scaleX: 1.25, scaleY: 0.16, scaleZ: 1.05, seed: 11 });
  const clothMat = markNamedPart(makeMesh('cage_interior_mat', matBlobGeo, matCloth));
  clothMat.position.set(-0.08 * S, toLocalY(L.floorTopY + 0.022 * S), -0.06 * S);
  swingPivot.add(clothMat);
  matBlobGeo.dispose();

  const cuffGeo = new THREE.TorusGeometry(0.048 * S, 0.014 * S, 8, 14);
  const ankleCuff = makeMesh('cage_interior_shackle', cuffGeo, matIron);
  ankleCuff.rotation.x = Math.PI * 0.5;
  ankleCuff.position.set(0.15 * S, toLocalY(L.floorTopY + 0.024 * S), 0.10 * S);
  swingPivot.add(ankleCuff);
  cuffGeo.dispose();

  const runeStone = makeMesh('cage_interior_rune_stone', bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(0.046 * S, 0))), matEmissive, false);
  runeStone.position.set(-0.09 * S, toLocalY(L.floorTopY + 0.064 * S), -0.07 * S);
  runeStone.rotation.set(0.25, 0.6, 0.15);
  swingPivot.add(runeStone);

  // 10. Optional Asymmetric Side Spirit Lantern (on +X, completely clear of door sweep)
  if (hasHangingLantern) {
    const bY = toLocalY(L.cageTopY - 0.12 * S);
    const armPts = [
      [L.halfW - 0.015 * S, bY - 0.04 * S, 0.04 * S],
      [L.halfW + 0.09 * S, bY + 0.05 * S, 0.04 * S],
      [L.halfW + 0.21 * S, bY + 0.04 * S, 0.04 * S],
      [L.halfW + 0.23 * S, bY - 0.02 * S, 0.04 * S]
    ];
    const armGeo = makeTaperedTube(armPts, [0.016 * S, 0.011 * S], 14, 8, { capEnds: true });
    const lanternArm = markNamedPart(makeMesh('cage_lantern_bracket', armGeo, matIron));
    swingPivot.add(lanternArm);
    armGeo.dispose();

    const lx = L.halfW + 0.23 * S;
    const lz = 0.04 * S;
    const lyTop = bY - 0.04 * S;
    const lBodyH = 0.16 * S;
    const rLantern = 0.072 * S;

    const lHook = makeMesh('cage_lantern_hook', new THREE.TorusGeometry(0.022 * S, 0.006 * S, 6, 12), matTrim);
    lHook.position.set(lx, lyTop, lz);
    swingPivot.add(lHook);

    const lCapGeo = makeLatheProfile([
      [0, 0],
      [rLantern * 1.18, 0.004 * S],
      [rLantern * 0.92, 0.036 * S],
      [rLantern * 0.36, 0.068 * S],
      [0, 0.072 * S]
    ], 12);
    const lCap = markNamedPart(makeMesh('cage_lantern_cap', lCapGeo, matIron));
    lCap.position.set(lx, lyTop - 0.082 * S, lz);
    swingPivot.add(lCap);
    lCapGeo.dispose();

    const lBaseGeo = makeLatheProfile([
      [0, -0.032 * S],
      [rLantern * 0.45, -0.018 * S],
      [rLantern * 1.05, 0.018 * S],
      [0, 0.022 * S]
    ], 12);
    const lBase = makeMesh('cage_lantern_base', lBaseGeo, matIron);
    lBase.position.set(lx, lyTop - 0.082 * S - lBodyH - 0.018 * S, lz);
    swingPivot.add(lBase);
    lBaseGeo.dispose();

    const lGlassGeo = makeRoundedBox(rLantern * 1.55, lBodyH, rLantern * 1.55, 0.014 * S, 1, 2.2);
    const lGlass = markNamedPart(makeMesh('cage_lantern_glass', lGlassGeo, matGlass, false));
    lGlass.position.set(lx, lyTop - 0.082 * S - lBodyH * 0.5, lz);
    swingPivot.add(lGlass);
    lGlassGeo.dispose();

    const lFlameGeo = makeSmoothBlob(0.036 * S, { wSeg: 10, hSeg: 8, amp: 0.14, freq: 3.2, scaleX: 0.85, scaleY: 1.45, scaleZ: 0.85, seed: 19 });
    const lFlame = markNamedPart(makeMesh('cage_lantern_core', lFlameGeo, matEmissive, false));
    lFlame.position.set(lx, lyTop - 0.082 * S - lBodyH * 0.52, lz);
    swingPivot.add(lFlame);
    lFlameGeo.dispose();

    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const px = lx + sx * rLantern * 0.84;
        const pz = lz + sz * rLantern * 0.84;
        makeStrutBetween(
          `cage_lantern_strut_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`,
          [px, lyTop - 0.078 * S, pz],
          [px, lyTop - 0.082 * S - lBodyH - 0.004 * S, pz],
          0.007 * S,
          matTrim,
          { embed: 0.008 * S, parent: swingPivot }
        );
      }
    }
  }

  // 11. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', swingPivot, [0, toLocalY(L.floorTopY + 0.025 * S), 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', swingPivot, [0, toLocalY(L.crownApexY - 0.11 * S), 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.ceilingTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(swingPivot, {
    name: 'col_cage_body',
    type: 'box',
    parentNode: swingPivot,
    layer: 'prop'
  });
  addAutoCollider(ceilingPlate, {
    name: 'col_ceiling_anchor',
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