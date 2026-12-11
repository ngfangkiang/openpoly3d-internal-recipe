// Asset: tactical_firing_booth | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Tactical shooting range lane booth with ballistic glass partitions, hollow ammo vault, hinged lid, safety lever & optional canopy
// Rig: hinge_mechanism (lid_pivot, lever_pivot) | Align: bottom-only | Front: +Z (shooter bay)

export const meta = {
  id: 'tactical_firing_booth',
  name: 'Tactical Firing Booth',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.95,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_trigger', 'openable_container', 'customizable_colorway'],
  sceneTags: ['tactical', 'firing_range', 'shooting_booth', 'training', 'military', 'trigger', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Right shooting bench rest for firearms, scopes, or range gear',
    slot_2: 'Bench side tray for spare magazines or small tactical pickups',
    interior_socket: 'Inside recessed bench ammo vault for pickups or status relics',
    top_stack: 'Overhead canopy mount for range beacons, cameras, or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'tactical_olive',
      options: ['tactical_olive', 'urban_slate', 'desert_tan']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boothWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.28,
      min: 1.10,
      max: 1.55,
      step: 0.05
    },
    hasOverheadCanopy: {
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
      label: 'Tactical Olive Range Bay',
      values: { colorway: 'tactical_olive', accentColor: '', boothWidth: 1.28, hasOverheadCanopy: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Open-Top Compact Stall',
      values: { colorway: 'urban_slate', accentColor: '', boothWidth: 1.10, hasOverheadCanopy: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Wide Desert Heavy Lane',
      values: { colorway: 'desert_tan', accentColor: '', boothWidth: 1.50, hasOverheadCanopy: true, openAmount: 0.4, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Night Live-Fire Bay',
      values: { colorway: 'urban_slate', accentColor: '#00E5FF', boothWidth: 1.32, hasOverheadCanopy: true, openAmount: 0.7, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open-Top Desert Station',
      values: { colorway: 'desert_tan', accentColor: '#FF9E2C', boothWidth: 1.40, hasOverheadCanopy: false, openAmount: 0.5, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'tactical_target_carrier',
    'range_ammo_crate',
    'ballistic_sandbag_barricade',
    'electronic_shot_timer_stand'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeTaperedTube, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['tactical_olive', 'urban_slate', 'desert_tan'], 'tactical_olive');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boothWidth = clamp(options.boothWidth, 1.10, 1.55, 1.28);
  const hasOverheadCanopy = options.hasOverheadCanopy !== undefined ? Boolean(options.hasOverheadCanopy) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, boothWidth, hasOverheadCanopy, openAmount, nightMode, scale: scaleVal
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
    tactical_olive: { armor: '#4B5947', frame: '#2F353D', rubber: '#262A30', steel: '#A8B5C2', brass: '#D4A24C', safety: '#D6453A', emissive: '#FF9E2C' },
    urban_slate:    { armor: '#4A5564', frame: '#282E38', rubber: '#22262C', steel: '#B8C4D0', brass: '#C99E4E', safety: '#E04B40', emissive: '#00E5FF' },
    desert_tan:     { armor: '#9B8666', frame: '#3B3732', rubber: '#2B2825', steel: '#B2BAC2', brass: '#D9A74A', safety: '#D95338', emissive: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.tactical_olive;
  const glowHex = resolveHex(accentColor, pal.emissive);

  const S = scaleVal;
  const smooth = roleProfile.smoothness || 2.45;
  const boothW = boothWidth * S;
  const boothD = 1.06 * S;
  const wallH = 2.16 * S;
  const wallT = 0.072 * S;
  const baseH = 0.064 * S;
  const innerW = boothW - wallT * 2;
  const benchY = 0.96 * S;
  const benchT = 0.056 * S;
  const benchD = 0.52 * S;
  const apronT = 0.066 * S;
  const apronZ = -boothD * 0.5 + 0.068 * S;
  const benchCenterZ = apronZ + apronT * 0.5 + benchD * 0.5 - 0.014 * S;
  const lowerWallTopY = benchY + 0.16 * S;
  const postW = wallT + 0.016 * S;
  const postD = 0.092 * S;
  const canopyH = 0.145 * S;
  const vaultW = innerW * 0.46;
  const vaultD = benchD - 0.06 * S;
  const vaultH = 0.15 * S;
  const vaultX = -innerW * 0.5 + vaultW * 0.5 + 0.022 * S;
  const rightBenchW = innerW - vaultW - 0.052 * S;
  const rightBenchX = innerW * 0.5 - rightBenchW * 0.5 - 0.014 * S;
  const lidHingeY = benchY + 0.004 * S;
  const lidHingeZ = benchCenterZ - vaultD * 0.5;

  const L = strictLayout({
    S, smooth, boothW, boothD, wallH, wallT, baseH, innerW,
    benchY, benchT, benchD, apronT, apronZ, benchCenterZ,
    lowerWallTopY, postW, postD, canopyH,
    vaultW, vaultD, vaultH, vaultX, rightBenchW, rightBenchX,
    lidHingeY, lidHingeZ, hasOverheadCanopy
  });

  const matArmor = makeMat('mat_booth_armor', 'primary_surface', {
    color: pal.armor, roughness: 0.62, metalness: 0.14, hdrMetalness: 0.25,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matFrame = makeMat('mat_booth_frame', 'secondary_trim', {
    color: pal.frame, roughness: 0.44, metalness: 0.48, hdrMetalness: 0.82,
    microTexture: true, microKind: 'metal', weathering: 'subtle'
  });
  const matRubber = makeMat('mat_booth_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matSteel = makeMat('mat_booth_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_booth_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matSafety = makeMat('mat_booth_safety', 'cloth_accent', {
    color: pal.safety, roughness: 0.46, metalness: 0.04,
    microTexture: true, microKind: 'knurled_grip'
  });
  const matGlass = makeMat('mat_booth_glass', 'glass_clear', {
    color: '#8FD3F4', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
  });
  const matEmissive = makeMat('mat_booth_emissive', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.26,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.26,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.tactical_olive;
    const gHex = rHex(applied.accentColor, p.emissive);
    if (matByName.mat_booth_armor) matByName.mat_booth_armor.color.set(p.armor);
    if (matByName.mat_booth_frame) matByName.mat_booth_frame.color.set(p.frame);
    if (matByName.mat_booth_rubber) matByName.mat_booth_rubber.color.set(p.rubber);
    if (matByName.mat_booth_steel) matByName.mat_booth_steel.color.set(p.steel);
    if (matByName.mat_booth_brass) matByName.mat_booth_brass.color.set(p.brass);
    if (matByName.mat_booth_safety) matByName.mat_booth_safety.color.set(p.safety);
    if (matByName.mat_booth_emissive) {
      matByName.mat_booth_emissive.color.set(gHex);
      setDayEmissive(matByName.mat_booth_emissive, gHex, 0.26);
      setNightEmissive(matByName.mat_booth_emissive, gHex, 1.55);
    }
    if (matByName.mat_console_decal) {
      setDayEmissive(matByName.mat_console_decal, gHex, 0.14);
      setNightEmissive(matByName.mat_console_decal, gHex, 0.85);
    }
  });

  // 1. Floor Deck, Anti-Fatigue Mat & Firing Line Threshold
  const floorDeckGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boothW, L.baseH, L.boothD, 0.014 * S, 2, L.smooth));
  const floorDeck = markNamedPart(makeMesh('booth_floor_deck', floorDeckGeo, matFrame));
  floorDeck.position.set(0, L.baseH * 0.5, 0);
  animGroup.add(floorDeck);
  floorDeckGeo.dispose();

  const rubberMatGeo = makeRoundedBox(L.innerW - 0.05 * S, 0.014 * S, L.boothD - 0.14 * S, 0.005 * S, 1, 2.8);
  const rubberMat = makeMesh('booth_rubber_mat', rubberMatGeo, matRubber);
  rubberMat.position.set(0, L.baseH + 0.004 * S, 0.015 * S);
  animGroup.add(rubberMat);
  rubberMatGeo.dispose();

  const firingLineGeo = makeRoundedBox(L.innerW - 0.06 * S, 0.012 * S, 0.048 * S, 0.004 * S, 1, 2.8);
  const firingLine = makeMesh('booth_firing_line_strip', firingLineGeo, matBrass);
  firingLine.position.set(0, L.baseH + 0.005 * S, L.boothD * 0.5 - 0.042 * S);
  animGroup.add(firingLine);
  firingLineGeo.dispose();

  // 2. Left & Right Ballistic Partitions (Structural Posts + Lower Armor + Upper Blast Glass)
  const postH = L.wallH - L.baseH + 0.012 * S;
  const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, postH, L.postD, 0.012 * S, 2, L.smooth));
  const lowerWallH = L.lowerWallTopY - L.baseH + 0.012 * S;
  const midSpanD = L.boothD - L.postD * 2 + 0.024 * S;
  const lowerWallGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wallT, lowerWallH, midSpanD, 0.010 * S, 2, L.smooth));
  const sillGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wallT + 0.010 * S, 0.064 * S, midSpanD, 0.009 * S, 1, 2.6));
  const topRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wallT + 0.010 * S, 0.082 * S, midSpanD, 0.010 * S, 1, 2.6));
  const windowH = (L.wallH - 0.082 * S) - (L.lowerWallTopY + 0.032 * S) + 0.024 * S;
  const windowY = (L.lowerWallTopY + 0.032 * S + L.wallH - 0.082 * S) * 0.5;
  const glassGeo = makeRoundedBox(0.018 * S, windowH, midSpanD + 0.012 * S, 0.004 * S, 1, 3.0);
  const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);

  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const wallX = sx * (L.boothW * 0.5 - L.wallT * 0.5);
    const postZFront = L.boothD * 0.5 - L.postD * 0.5 - 0.008 * S;
    const postZRear = -L.boothD * 0.5 + L.postD * 0.5 + 0.008 * S;

    const postF = makeMesh(`booth_post_front_${sideTag}`, postGeo, matFrame);
    postF.position.set(wallX, L.baseH + postH * 0.5 - 0.008 * S, postZFront);
    animGroup.add(postF);

    const postB = makeMesh(`booth_post_rear_${sideTag}`, postGeo, matFrame);
    postB.position.set(wallX, L.baseH + postH * 0.5 - 0.008 * S, postZRear);
    animGroup.add(postB);

    const lowerWall = markNamedPart(makeMesh(`booth_wall_${sideTag}`, lowerWallGeo, matArmor));
    lowerWall.position.set(wallX, L.baseH + lowerWallH * 0.5 - 0.008 * S, 0);
    animGroup.add(lowerWall);

    const sill = makeMesh(`booth_window_sill_${sideTag}`, sillGeo, matFrame);
    sill.position.set(wallX, L.lowerWallTopY + 0.012 * S, 0);
    animGroup.add(sill);

    const topRail = makeMesh(`booth_top_rail_${sideTag}`, topRailGeo, matFrame);
    topRail.position.set(wallX, L.wallH - 0.041 * S, 0);
    animGroup.add(topRail);

    const glassPane = markNamedPart(makeMesh(`booth_blast_glass_${sideTag}`, glassGeo, matGlass, false));
    glassPane.position.set(wallX, windowY, 0);
    animGroup.add(glassPane);

    for (const [bIdx, by] of [[1, windowY - windowH * 0.22], [2, windowY + windowH * 0.22]]) {
      const bar = makeStrutBetween(
        `booth_guard_bar_${sideTag}_${bIdx}`,
        [wallX + sx * (L.wallT * 0.42), by, postZRear],
        [wallX + sx * (L.wallT * 0.42), by, postZFront],
        0.011 * S, matSteel, { embed: 0.018 * S, radialSeg: 8, parent: animGroup }
      );
      bar.castShadow = true;
    }

    for (const [rIdx, ry] of [[1, L.baseH + 0.28 * S], [2, L.benchY], [3, L.wallH - 0.22 * S]]) {
      const riv = makeMesh(`booth_post_rivet_${sideTag}_${rIdx}`, rivetGeo, matSteel);
      riv.position.set(wallX, ry, postZFront + L.postD * 0.5 + 0.004 * S);
      animGroup.add(riv);
    }
  }
  postGeo.dispose(); lowerWallGeo.dispose(); sillGeo.dispose(); topRailGeo.dispose(); glassGeo.dispose(); rivetGeo.dispose();

  // 3. Downrange Armored Knee Apron & Rear Exterior Details (Back 3/4 Polish)
  const apronH = L.benchY - L.benchT * 0.5 - L.baseH + 0.016 * S;
  const apronGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerW + 0.028 * S, apronH, L.apronT, 0.012 * S, 2, L.smooth));
  const apron = markNamedPart(makeMesh('booth_downrange_apron', apronGeo, matArmor));
  apron.position.set(0, L.baseH + apronH * 0.5 - 0.008 * S, L.apronZ);
  animGroup.add(apron);
  apronGeo.dispose();

  const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0], [0.095 * S, 0], [0.028 * S, apronH * 0.82], [0, apronH * 0.82]],
    0.028 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  for (const [gIdx, gx] of [[1, -L.innerW * 0.34], [2, 0], [3, L.innerW * 0.34]]) {
    const rib = makeMesh(`booth_rear_gusset_${gIdx}`, gussetGeo, matFrame);
    rib.rotation.y = Math.PI;
    rib.position.set(gx, L.baseH + 0.004 * S, L.apronZ - L.apronT * 0.5 + 0.012 * S);
    animGroup.add(rib);
  }
  gussetGeo.dispose();

  const rearJunctionGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.18 * S, 0.068 * S, 0.010 * S, 2, 2.6));
  const rearJunction = makeMesh('booth_rear_junction_box', rearJunctionGeo, matFrame);
  rearJunction.position.set(L.innerW * 0.24, L.baseH + 0.42 * S, L.apronZ - L.apronT * 0.5 - 0.024 * S);
  animGroup.add(rearJunction);
  rearJunctionGeo.dispose();

  const conduitPts = [
    [L.innerW * 0.24, L.baseH + 0.50 * S, L.apronZ - L.apronT * 0.5 - 0.020 * S],
    [L.innerW * 0.42, L.baseH + 0.62 * S, L.apronZ - L.apronT * 0.5 - 0.022 * S],
    [L.innerW * 0.45, L.wallH - 0.18 * S, L.apronZ - L.apronT * 0.5 - 0.012 * S]
  ];
  const conduitGeo = makeTaperedTube(conduitPts, 0.014 * S, 14, 8);
  const conduitMesh = makeMesh('booth_rear_conduit', conduitGeo, matSteel);
  animGroup.add(conduitMesh);
  conduitGeo.dispose();

  const matHazardDecal = makeCanvasDecal('mat_hazard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#242930';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#E6B23C';
    for (let x = -h; x < w + h; x += 44) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 0);
      ctx2d.lineTo(x + 22, 0);
      ctx2d.lineTo(x + 22 + h, h);
      ctx2d.lineTo(x + h, h);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#1E2329';
    ctx2d.fillRect(28, 30, w - 56, h - 60);
    ctx2d.strokeStyle = '#E6B23C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(28, 30, w - 56, h - 60);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('LIVE FIRE ZONE', w * 0.5, h * 0.5, w - 84);
  }, { width: 512, height: 160, roughness: 0.45, metalness: 0.12 });
  mountSurfaceDecal('booth_rear_hazard_sign', apron, matHazardDecal, [L.innerW * 0.54, 0.19 * S], {
    face: '-z',
    offsetUV: [-0.08 * S, 0.16 * S],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  // 4. Shooting Bench, Recessed Hollow Ammo Vault & Hinged Vault Lid (lid_pivot)
  const vaultGeo = makeRecessedPanel(L.vaultW, L.vaultH, L.vaultD, 0.036 * S, L.vaultH * 0.72, 0.011 * S, { upAxis: '+y' });
  const vaultMesh = markNamedPart(makeMesh('booth_ammo_vault', vaultGeo, matFrame));
  vaultMesh.position.set(L.vaultX, L.benchY - L.vaultH * 0.5, L.benchCenterZ);
  animGroup.add(vaultMesh);
  vaultGeo.dispose();

  // Vault interior contents (3 angled magazines + illuminated chronograph pad)
  const magGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.024 * S, 0.145 * S, 0.005 * S, 1, 2.8));
  for (const [mIdx, mx] of [[1, -0.095 * S], [2, -0.032 * S], [3, 0.031 * S]]) {
    const mag = makeMesh(`booth_vault_mag_${mIdx}`, magGeo, matSteel);
    mag.position.set(L.vaultX + mx, L.benchY - L.vaultH * 0.58, L.benchCenterZ + 0.02 * S);
    mag.rotation.y = 0.06 * (mIdx - 2);
    animGroup.add(mag);
  }
  magGeo.dispose();

  const chronoGeo = makeRoundedBox(0.082 * S, 0.022 * S, 0.11 * S, 0.006 * S, 1, 2.8);
  const chronoPad = makeMesh('booth_vault_chrono', chronoGeo, matEmissive, false);
  chronoPad.position.set(L.vaultX + L.vaultW * 0.25, L.benchY - L.vaultH * 0.58, L.benchCenterZ - 0.02 * S);
  animGroup.add(chronoPad);
  chronoGeo.dispose();

  // Hinged Vault Lid (Zeroed Rest Pose: lid_pivot at upper-rear rim Z < 0)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [L.vaultX, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.42, 0, 0] });

  const lidPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.vaultW + 0.014 * S, 0.032 * S, L.vaultD + 0.014 * S, 0.008 * S, 2, L.smooth));
  const lidPlate = markNamedPart(makeMesh('booth_vault_lid', lidPlateGeo, matArmor));
  lidPlate.position.set(0, 0.016 * S, L.vaultD * 0.5);
  lidOffset.add(lidPlate);
  lidPlateGeo.dispose();

  const lidGripGeo = makeRoundedBox(L.vaultW - 0.06 * S, 0.010 * S, L.vaultD - 0.08 * S, 0.004 * S, 1, 2.8);
  const lidGrip = makeMesh('booth_vault_lid_pad', lidGripGeo, matRubber);
  lidGrip.position.set(0, 0.034 * S, L.vaultD * 0.5);
  lidOffset.add(lidGrip);
  lidGripGeo.dispose();

  const hingePinGeo = new THREE.CylinderGeometry(0.012 * S, 0.012 * S, 0.058 * S, 8);
  hingePinGeo.rotateZ(Math.PI * 0.5);
  for (const [hIdx, hx] of [[1, -L.vaultW * 0.30], [2, L.vaultW * 0.30]]) {
    const hPin = makeMesh(`booth_lid_hinge_${hIdx}`, hingePinGeo, matSteel);
    hPin.position.set(hx, 0.010 * S, 0.004 * S);
    lidOffset.add(hPin);
  }
  hingePinGeo.dispose();

  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.078 * S, 0.022 * S, 0.028 * S, 0.006 * S, 1, 2.8));
  const latch = makeMesh('booth_lid_latch', latchGeo, matBrass);
  latch.position.set(0, 0.016 * S, L.vaultD + 0.016 * S);
  lidOffset.add(latch);
  latchGeo.dispose();

  // Right Shooting Rest Deck & Molded Rifle Bolster
  const rightBenchGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rightBenchW, L.benchT, L.benchD, 0.012 * S, 2, L.smooth));
  const rightBench = markNamedPart(makeMesh('booth_shooting_bench', rightBenchGeo, matArmor));
  rightBench.position.set(L.rightBenchX, L.benchY - L.benchT * 0.5 + 0.016 * S, L.benchCenterZ);
  animGroup.add(rightBench);
  rightBenchGeo.dispose();

  const benchPadGeo = makeRoundedBox(L.rightBenchW - 0.05 * S, 0.012 * S, L.benchD - 0.07 * S, 0.005 * S, 1, 2.8);
  const benchPad = makeMesh('booth_bench_rubber_pad', benchPadGeo, matRubber);
  benchPad.position.set(L.rightBenchX, L.benchY + 0.018 * S, L.benchCenterZ);
  animGroup.add(benchPad);
  benchPadGeo.dispose();

  const shellLipGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rightBenchW - 0.03 * S, 0.026 * S, 0.024 * S, 0.006 * S, 1, 2.8));
  const shellLip = makeMesh('booth_shell_catcher_lip', shellLipGeo, matBrass);
  shellLip.position.set(L.rightBenchX, L.benchY + 0.024 * S, L.benchCenterZ + L.benchD * 0.5 - 0.016 * S);
  animGroup.add(shellLip);
  shellLipGeo.dispose();

  // Molded rifle rest cradle on right bench
  const restBaseGeo = makeRoundedBox(0.16 * S, 0.048 * S, 0.14 * S, 0.014 * S, 2, 2.3);
  const restBase = markNamedPart(makeMesh('booth_rifle_rest_base', restBaseGeo, matRubber));
  restBase.position.set(L.rightBenchX + 0.02 * S, L.benchY + 0.042 * S, L.benchCenterZ - 0.06 * S);
  animGroup.add(restBase);
  restBaseGeo.dispose();

  const restEarGeo = makeRoundedBox(0.044 * S, 0.056 * S, 0.12 * S, 0.014 * S, 2, 2.3);
  for (const [eIdx, ex] of [[1, -0.052 * S], [2, 0.052 * S]]) {
    const ear = makeMesh(`booth_rifle_rest_ear_${eIdx}`, restEarGeo, matRubber);
    ear.position.set(L.rightBenchX + 0.02 * S + ex, L.benchY + 0.082 * S, L.benchCenterZ - 0.06 * S);
    animGroup.add(ear);
  }
  restEarGeo.dispose();

  // Under-bench steel support brackets
  const benchBracketGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0], [L.benchD * 0.82, 0], [0, -0.26 * S]],
    0.032 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  for (const [bTag, bx] of [['l', L.innerW * 0.5 - 0.032 * S], ['r', -L.innerW * 0.5 + 0.032 * S]]) {
    const br = makeMesh(`booth_bench_bracket_${bTag}`, benchBracketGeo, matFrame);
    br.position.set(bx, L.benchY - L.benchT * 0.4, L.apronZ + L.apronT * 0.4);
    animGroup.add(br);
  }
  benchBracketGeo.dispose();

  // 5. Hero Asymmetry A (Right Wall): Tactical Lane Control Console & Articulated Safety Lever
  const consoleX = -L.innerW * 0.5 + 0.052 * S;
  const consoleY = L.benchY + 0.34 * S;
  const consoleZ = L.benchCenterZ + 0.18 * S;
  const consoleGeo = bakeConvexEdgeHighlight(makeRecessedPanel(0.088 * S, 0.24 * S, 0.20 * S, 0.022 * S, 0.020 * S, 0.010 * S, { upAxis: '+x' }));
  const consoleMesh = markNamedPart(makeMesh('booth_control_console', consoleGeo, matFrame));
  consoleMesh.position.set(consoleX, consoleY, consoleZ);
  animGroup.add(consoleMesh);
  consoleGeo.dispose();

  const matConsoleDecal = makeCanvasDecal('mat_console_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0D171E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 34px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('LANE 04 · 25M', 26, 56, w - 52);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 46px monospace';
    ctx2d.fillText('READY 00:45', 26, 126, w - 52);
    ctx2d.strokeStyle = '#3FB950';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.arc(w - 68, h - 62, 34, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.beginPath();
    ctx2d.arc(w - 68, h - 62, 14, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#3FB950';
    ctx2d.fillRect(26, h - 54, 150, 18);
  }, {
    width: 384, height: 256, roughness: 0.16, metalness: 0.08, transparent: false,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.14,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.85,
    nightUseAccent: true
  });
  mountSurfaceDecal('booth_console_screen', consoleMesh, matConsoleDecal, [0.145 * S, 0.115 * S], {
    face: '+x',
    offsetUV: [0, 0.025 * S],
    surfaceOffset: 0.0045 * S,
    insideRecess: true,
    recessDepth: 0.018 * S,
    parent: animGroup
  });

  const statusLed = makeMesh('booth_console_led', makeRoundedBox(0.024 * S, 0.024 * S, 0.056 * S, 0.006 * S, 1, 2.8), matEmissive, false);
  statusLed.position.set(consoleX + 0.036 * S, consoleY - 0.072 * S, consoleZ - 0.042 * S);
  animGroup.add(statusLed);

  // Articulated Range Target-Retrieve Safety Lever (lever_pivot)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [consoleX + 0.034 * S, consoleY - 0.072 * S, consoleZ + 0.042 * S], {
    role: 'safety_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-55, 35] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_offset', { rot: [-openAmount * 0.78, 0, 0] });

  const leverArm = makeStrutBetween(
    'booth_lever_arm',
    [0, 0, 0],
    [0.058 * S, 0.068 * S, 0.052 * S],
    0.009 * S, matSteel, { embed: 0.008 * S, radialSeg: 8, parent: leverOffset }
  );
  leverArm.castShadow = true;

  const leverGripGeo = makeRoundedBox(0.046 * S, 0.028 * S, 0.028 * S, 0.009 * S, 2, 2.4);
  const leverGrip = markNamedPart(makeMesh('booth_lever_grip', leverGripGeo, matSafety));
  leverGrip.position.set(0.066 * S, 0.072 * S, 0.054 * S);
  leverOffset.add(leverGrip);
  leverGripGeo.dispose();

  // 6. Hero Asymmetry B (Left Wall): Steel Hook & Stylized Tactical Ear Defenders
  const hookBaseX = L.innerW * 0.5 - 0.008 * S;
  const hookY = L.benchY + 0.36 * S;
  const hookZ = L.benchCenterZ + 0.22 * S;
  const hookPts = [
    [hookBaseX + 0.015 * S, hookY, hookZ],
    [hookBaseX - 0.045 * S, hookY, hookZ],
    [hookBaseX - 0.062 * S, hookY + 0.024 * S, hookZ]
  ];
  const hookGeo = makeTaperedTube(hookPts, 0.010 * S, 10, 8);
  const hookMesh = makeMesh('booth_headset_hook', hookGeo, matSteel);
  animGroup.add(hookMesh);
  hookGeo.dispose();

  const bandPts = [
    [hookBaseX - 0.046 * S, hookY - 0.135 * S, hookZ - 0.058 * S],
    [hookBaseX - 0.046 * S, hookY - 0.032 * S, hookZ - 0.046 * S],
    [hookBaseX - 0.046 * S, hookY + 0.006 * S, hookZ],
    [hookBaseX - 0.046 * S, hookY - 0.032 * S, hookZ + 0.046 * S],
    [hookBaseX - 0.046 * S, hookY - 0.135 * S, hookZ + 0.058 * S]
  ];
  const bandGeo = makeTaperedTube(bandPts, 0.012 * S, 14, 8, { profile: 'strap', aspect: 0.65 });
  const headsetBand = markNamedPart(makeMesh('booth_ear_defenders_band', bandGeo, matRubber));
  animGroup.add(headsetBand);
  bandGeo.dispose();

  const earCupGeo = makeRoundedBox(0.048 * S, 0.088 * S, 0.056 * S, 0.016 * S, 2, 2.3);
  for (const [cIdx, cz] of [[1, -0.058 * S], [2, 0.058 * S]]) {
    const cup = makeMesh(`booth_ear_cup_${cIdx}`, earCupGeo, matSafety);
    cup.position.set(hookBaseX - 0.046 * S, hookY - 0.148 * S, hookZ + cz);
    animGroup.add(cup);
  }
  earCupGeo.dispose();

  // 7. Structure Knob: Overhead Acoustic Canopy, Lane Sign, Range Light, Target Rail & Live Beacon
  if (L.hasOverheadCanopy) {
    const canopyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boothW + 0.044 * S, L.canopyH, L.boothD + 0.036 * S, 0.016 * S, 2, L.smooth));
    const canopy = markNamedPart(makeMesh('booth_overhead_canopy', canopyGeo, matFrame));
    canopy.position.set(0, L.wallH + L.canopyH * 0.5 - 0.012 * S, 0);
    animGroup.add(canopy);
    canopyGeo.dispose();

    const baffleGeo = makeRoundedBox(L.innerW - 0.08 * S, 0.032 * S, 0.068 * S, 0.008 * S, 1, 2.6);
    for (const [bIdx, bz] of [[1, -0.32 * S], [2, -0.10 * S], [3, 0.12 * S], [4, 0.34 * S]]) {
      const baffle = makeMesh(`booth_acoustic_baffle_${bIdx}`, baffleGeo, matRubber);
      baffle.position.set(0, L.wallH - 0.018 * S, bz);
      animGroup.add(baffle);
    }
    baffleGeo.dispose();

    const lightBarGeo = makeRoundedBox(L.innerW * 0.68, 0.024 * S, 0.048 * S, 0.008 * S, 1, 2.6);
    const lightBar = markNamedPart(makeMesh('booth_range_light_bar', lightBarGeo, matEmissive, false));
    lightBar.position.set(0, L.wallH - 0.026 * S, L.boothD * 0.5 - 0.12 * S);
    animGroup.add(lightBar);
    lightBarGeo.dispose();

    // Overhead Target Retriever Rail & Pulley Trolley
    const rail = makeStrutBetween(
      'booth_target_rail',
      [0, L.wallH - 0.044 * S, L.boothD * 0.30],
      [0, L.wallH - 0.044 * S, -L.boothD * 0.5 - 0.24 * S],
      0.014 * S, matSteel, { embed: 0.010 * S, radialSeg: 8, parent: animGroup }
    );
    rail.castShadow = true;

    const trolleyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.056 * S, 0.088 * S, 0.008 * S, 1, 2.8));
    const trolley = makeMesh('booth_rail_trolley', trolleyGeo, matArmor);
    trolley.position.set(0, L.wallH - 0.062 * S, -L.boothD * 0.5 - 0.16 * S);
    animGroup.add(trolley);
    trolleyGeo.dispose();

    const rPulley = 0.026 * S;
    const pulleyGeo = new THREE.CylinderGeometry(rPulley, rPulley, 0.018 * S, 12);
    pulleyGeo.rotateZ(Math.PI * 0.5);
    const pulley = makeMesh('booth_rail_pulley', pulleyGeo, matBrass);
    pulley.position.set(0, L.wallH - 0.092 * S, -L.boothD * 0.5 - 0.16 * S);
    animGroup.add(pulley);
    pulleyGeo.dispose();

    // Lane Number Signboard on Canopy Front Fascia
    const signGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerW * 0.56, 0.125 * S, 0.036 * S, 0.008 * S, 1, 2.8));
    const signBoard = markNamedPart(makeMesh('booth_lane_sign', signGeo, matArmor));
    signBoard.position.set(0, L.wallH + L.canopyH * 0.5 - 0.012 * S, L.boothD * 0.5 + 0.026 * S);
    animGroup.add(signBoard);
    signGeo.dispose();

    const matLaneSignDecal = makeCanvasDecal('mat_lane_sign_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#1E242B';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#D4A24C';
      ctx2d.lineWidth = 8;
      ctx2d.strokeRect(8, 8, w - 16, h - 16);
      ctx2d.fillStyle = '#FF9E2C';
      ctx2d.fillRect(20, 20, 124, h - 40);
      ctx2d.fillStyle = '#1A1F24';
      ctx2d.font = 'bold 64px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('04', 82, h * 0.52, 108);
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.font = 'bold 46px sans-serif';
      ctx2d.textAlign = 'left';
      ctx2d.fillText('TACTICAL BAY', 166, h * 0.52, w - 190);
    }, { width: 512, height: 128, roughness: 0.34, metalness: 0.18 });
    mountSurfaceDecal('booth_lane_sign_decal', signBoard, matLaneSignDecal, [L.innerW * 0.50, 0.098 * S], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    // Top-Mounted Live-Fire Range Beacon (Top-Down & Night Focal Accent)
    const beaconX = L.boothW * 0.34;
    const beaconBaseY = L.wallH + L.canopyH - 0.016 * S;
    const beaconBaseGeo = new THREE.CylinderGeometry(0.048 * S, 0.056 * S, 0.036 * S, 12);
    const beaconBase = makeMesh('booth_beacon_base', beaconBaseGeo, matSteel);
    beaconBase.position.set(beaconX, beaconBaseY + 0.018 * S, L.boothD * 0.30);
    animGroup.add(beaconBase);
    beaconBaseGeo.dispose();

    const beaconCoreGeo = new THREE.CylinderGeometry(0.030 * S, 0.034 * S, 0.054 * S, 12);
    const beaconCore = markNamedPart(makeMesh('booth_beacon_core', beaconCoreGeo, matEmissive, false));
    beaconCore.position.set(beaconX, beaconBaseY + 0.056 * S, L.boothD * 0.30);
    animGroup.add(beaconCore);
    beaconCoreGeo.dispose();

    const beaconCapGeo = new THREE.SphereGeometry(0.030 * S, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.5);
    const beaconCap = makeMesh('booth_beacon_cap', beaconCapGeo, matEmissive, false);
    beaconCap.position.set(beaconX, beaconBaseY + 0.082 * S, L.boothD * 0.30);
    animGroup.add(beaconCap);
    beaconCapGeo.dispose();
  }

  // 8. Standard Sockets & Analytical Colliders
  addSocket('slot_1', animGroup, [L.rightBenchX, L.benchY + 0.025 * S, L.benchCenterZ], [0, 0, 0], {
    accepts: ['weapon_ranged', 'prop_small', 'pickup']
  });
  addSocket('slot_2', animGroup, [L.vaultX, L.benchY + 0.042 * S, L.benchCenterZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('interior_socket', animGroup, [L.vaultX, L.benchY - L.vaultH * 0.52, L.benchCenterZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.hasOverheadCanopy ? L.wallH + L.canopyH - 0.012 * S : L.wallH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  // Analytical 3-part U-shaped collision envelope so players can walk into the shooter bay
  addCollider({
    name: 'col_booth_wall_l',
    type: 'box',
    parentNode: animGroup,
    center: [L.boothW * 0.5 - L.wallT * 0.5, L.wallH * 0.5, 0],
    halfExtents: [L.postW * 0.5, L.wallH * 0.5, L.boothD * 0.5],
    layer: 'prop'
  });
  addCollider({
    name: 'col_booth_wall_r',
    type: 'box',
    parentNode: animGroup,
    center: [-(L.boothW * 0.5 - L.wallT * 0.5), L.wallH * 0.5, 0],
    halfExtents: [L.postW * 0.5, L.wallH * 0.5, L.boothD * 0.5],
    layer: 'prop'
  });
  addCollider({
    name: 'col_booth_bench_apron',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.benchY * 0.5, L.benchCenterZ],
    halfExtents: [L.innerW * 0.5, L.benchY * 0.5, L.benchD * 0.52],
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