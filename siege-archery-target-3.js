// Asset: siege_archery_target | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Blueprint: Heavy timber siege archery butt on sled skids with rear ballast, iron mantlet brow,
// side signal lantern, quiver rack, and trunnion-hinged straw target boss with recoil tilt & impaled bolts.

export const meta = {
  id: 'siege_archery_target',
  name: 'Siege Archery Target',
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
  affordances: ['placeable_floor', 'kinetic_target', 'combat_trigger', 'customizable_colorway'],
  sceneTags: ['siege', 'archery', 'target', 'medieval', 'training', 'trigger', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center bullseye impact point on the swinging target face for VFX or lodged projectiles',
    slot_1: 'Right timber post quiver bracket for mounting ammo quivers or spare ranged gear',
    top_stack: 'Top center of the overhead siege mantlet beam for banners, trophies, or score plates'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'royal_siege',
      options: ['royal_siege', 'iron_vanguard', 'elven_ranger']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    targetDiameter: {
      type: 'number',
      group: 'proportion',
      default: 1.04,
      min: 0.78,
      max: 1.32,
      step: 0.06
    },
    hasImpaledBolts: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    recoilTilt: {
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Royal Siege Target',
      values: { colorway: 'royal_siege', accentColor: '', targetDiameter: 1.04, hasImpaledBolts: true, recoilTilt: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Fresh Practice Butt',
      values: { colorway: 'elven_ranger', accentColor: '', targetDiameter: 0.78, hasImpaledBolts: false, recoilTilt: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Heavy Ballista Target',
      values: { colorway: 'iron_vanguard', accentColor: '', targetDiameter: 1.30, hasImpaledBolts: true, recoilTilt: 0.5, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Watch Range',
      values: { colorway: 'iron_vanguard', accentColor: '#FF9E2C', targetDiameter: 1.08, hasImpaledBolts: true, recoilTilt: 0.7, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Unstruck Target',
      values: { colorway: 'royal_siege', accentColor: '#00E5FF', targetDiameter: 1.18, hasImpaledBolts: false, recoilTilt: 0.3, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'wooden_arrow_quiver',
    'medieval_weapon_rack',
    'siege_mantlet_barricade',
    'archery_range_banner'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeBeveledExtrude, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['royal_siege', 'iron_vanguard', 'elven_ranger'], 'royal_siege');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const targetDiameter = clamp(options.targetDiameter, 0.78, 1.32, 1.04);
  const hasImpaledBolts = options.hasImpaledBolts !== undefined ? Boolean(options.hasImpaledBolts) : true;
  const recoilTilt = clamp(options.recoilTilt, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, targetDiameter, hasImpaledBolts, recoilTilt, nightMode, scale: scaleVal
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
    royal_siege: {
      wood: '#8E5E35',
      darkWood: '#5E3B1E',
      straw: '#D9B675',
      leather: '#5A3A22',
      iron: '#3B424D',
      brass: '#D4A24C',
      fletch: '#C93B4B',
      ringOuter: '#2F6FD6',
      ringBull: '#C93B4B',
      glow: '#FF9E2C'
    },
    iron_vanguard: {
      wood: '#6B4E37',
      darkWood: '#463223',
      straw: '#CBB07A',
      leather: '#433126',
      iron: '#2F3540',
      brass: '#B8C4D0',
      fletch: '#FF9E2C',
      ringOuter: '#3A414A',
      ringBull: '#D94B3D',
      glow: '#FF9E2C'
    },
    elven_ranger: {
      wood: '#9E7348',
      darkWood: '#6E4B2B',
      straw: '#E2C88B',
      leather: '#4B5B3B',
      iron: '#45515C',
      brass: '#DFB658',
      fletch: '#3B8C5A',
      ringOuter: '#3B8C5A',
      ringBull: '#C93B4B',
      glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.royal_siege;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.65, 2.35);
  const rBoss = targetDiameter * 0.5 * S;
  const bossThick = 0.24 * S;
  const skidH = 0.095 * S;
  const skidW = 0.115 * S;
  const skidL = 1.12 * S;
  const postW = 0.105 * S;
  const postX = rBoss + postW * 0.5 + 0.09 * S;
  const axleY = skidH + rBoss + 0.25 * S;
  const postH = axleY + rBoss + 0.26 * S;
  const lintelW = postX * 2 + postW + 0.18 * S;
  const lintelH = 0.105 * S;
  const lintelD = 0.135 * S;
  const rAxle = 0.024 * S;
  const rLantern = 0.068 * S;
  const rBolt = 0.011 * S;

  const L = strictLayout({
    S, smooth, rBoss, bossThick, skidH, skidW, skidL,
    postW, postX, axleY, postH, lintelW, lintelH, lintelD,
    rAxle, rLantern, rBolt
  });

  const matWood = makeMat('mat_frame_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, microKind: 'wood', weathering: 'subtle'
  });
  const matDarkWood = makeMat('mat_dark_wood', 'wood_natural', {
    color: pal.darkWood, roughness: 0.78, metalness: 0.02, microKind: 'wood', weathering: 'subtle'
  });
  const matStraw = makeMat('mat_target_straw', 'cloth_accent', {
    color: pal.straw, roughness: 0.88, metalness: 0.0, microKind: 'woven_basket'
  });
  const matLeather = makeMat('mat_leather_strap', 'secondary_trim', {
    color: pal.leather, roughness: 0.68, metalness: 0.04, microKind: 'leather'
  });
  const matIron = makeMat('mat_forged_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, microKind: 'metal'
  });
  const matBrass = makeMat('mat_brass_trim', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, microKind: 'metal'
  });
  const matFletch = makeMat('mat_fletching_cloth', 'cloth_accent', {
    color: pal.fletch, roughness: 0.82, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#D8EEF8', roughness: 0.10, metalness: 0.10, transparent: true, opacity: 0.38, depthWrite: false
  });
  const matGlow = makeMat('mat_signal_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.royal_siege;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_frame_wood) matByName.mat_frame_wood.color.set(p.wood);
    if (matByName.mat_dark_wood) matByName.mat_dark_wood.color.set(p.darkWood);
    if (matByName.mat_target_straw) matByName.mat_target_straw.color.set(p.straw);
    if (matByName.mat_leather_strap) matByName.mat_leather_strap.color.set(p.leather);
    if (matByName.mat_forged_iron) matByName.mat_forged_iron.color.set(p.iron);
    if (matByName.mat_brass_trim) matByName.mat_brass_trim.color.set(p.brass);
    if (matByName.mat_fletching_cloth) matByName.mat_fletching_cloth.color.set(p.fletch);
    if (matByName.mat_signal_glow) {
      matByName.mat_signal_glow.color.set(gHex);
      setDayEmissive(matByName.mat_signal_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_signal_glow, gHex, 1.45);
    }
  });

  // ---- Primary Base: Heavy Timber Sled Skids, Cross-Ties & Rear Ballast ----
  const skidGeo = makeRoundedBox(L.skidW, L.skidH, L.skidL, 0.016 * S, 2, L.smooth);
  const ironShoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.skidW + 0.016 * S, L.skidH * 0.56, 0.075 * S, 0.010 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const skid = markNamedPart(makeMesh(`base_skid_${tag}`, skidGeo, matDarkWood));
    skid.position.set(sx * L.postX, L.skidH * 0.5, -0.06 * S);
    animGroup.add(skid);

    for (const [endTag, ez] of [['f', L.skidL * 0.45 - 0.06 * S], ['b', -L.skidL * 0.45 - 0.06 * S]]) {
      const shoe = makeMesh(`skid_shoe_${tag}_${endTag}`, ironShoeGeo, matIron);
      shoe.position.set(sx * L.postX, L.skidH * 0.34, ez);
      animGroup.add(shoe);
    }
  }
  skidGeo.dispose();
  ironShoeGeo.dispose();

  const tieBeamGeo = makeRoundedBox(L.postX * 2 - L.skidW * 0.6, L.skidH * 0.78, 0.10 * S, 0.014 * S, 2, L.smooth);
  for (const [tzTag, tz] of [['front', 0.24 * S], ['rear', -0.38 * S]]) {
    const tie = makeMesh(`base_tie_${tzTag}`, tieBeamGeo, matWood);
    tie.position.set(0, L.skidH * 0.48, tz);
    animGroup.add(tie);
  }
  tieBeamGeo.dispose();

  const ballastBoxGeo = makeRoundedBox(L.postX * 1.15, 0.165 * S, 0.22 * S, 0.022 * S, 2, 2.25);
  const ballastBox = markNamedPart(makeMesh('rear_ballast_chest', ballastBoxGeo, matLeather));
  ballastBox.position.set(0, L.skidH * 0.85 + 0.08 * S, -0.38 * S);
  animGroup.add(ballastBox);
  ballastBoxGeo.dispose();

  const ballastBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.18 * S, 0.236 * S, 0.008 * S, 1, 2.8));
  for (const bx of [-L.postX * 0.34, L.postX * 0.34]) {
    const band = makeMesh(`ballast_band_${bx > 0 ? 'l' : 'r'}`, ballastBandGeo, matIron);
    band.position.set(bx, L.skidH * 0.85 + 0.08 * S, -0.38 * S);
    animGroup.add(band);
  }
  ballastBandGeo.dispose();

  // ---- Upright Timber Posts, Diagonal Siege Braces & Mantlet Lintel ----
  const postGeo = makeRoundedBox(L.postW, L.postH - L.skidH * 0.65, L.postW, 0.015 * S, 2, L.smooth);
  const baseCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.028 * S, 0.085 * S, L.postW + 0.028 * S, 0.010 * S, 1, 2.8));
  const bearingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.095 * S, 0.095 * S, 0.012 * S, 1, 2.8));

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const post = markNamedPart(makeMesh(`frame_post_${tag}`, postGeo, matWood));
    post.position.set(sx * L.postX, L.skidH * 0.65 + (L.postH - L.skidH * 0.65) * 0.5, 0);
    animGroup.add(post);

    const collar = makeMesh(`post_base_collar_${tag}`, baseCollarGeo, matIron);
    collar.position.set(sx * L.postX, L.skidH + 0.04 * S, 0);
    animGroup.add(collar);

    const bearing = makeMesh(`trunnion_bearing_${tag}`, bearingGeo, matBrass);
    bearing.position.set(sx * (L.postX - L.postW * 0.5 - 0.014 * S), L.axleY, 0);
    animGroup.add(bearing);

    // Rear diagonal raking brace & front knee brace (strictly outside target swing width)
    makeStrutBetween(
      `rear_brace_${tag}`,
      [sx * L.postX, L.axleY + L.rBoss * 0.42, -0.02 * S],
      [sx * L.postX, L.skidH * 0.72, -L.skidL * 0.44],
      [0.034 * S, 0.038 * S],
      matDarkWood,
      { embed: 0.025 * S, radialSeg: 8, parent: animGroup }
    );
    makeStrutBetween(
      `front_knee_brace_${tag}`,
      [sx * L.postX, L.skidH + 0.34 * S, 0.02 * S],
      [sx * L.postX, L.skidH * 0.72, L.skidL * 0.34],
      [0.028 * S, 0.032 * S],
      matDarkWood,
      { embed: 0.022 * S, radialSeg: 8, parent: animGroup }
    );
  }
  postGeo.dispose();
  baseCollarGeo.dispose();
  bearingGeo.dispose();

  const lintelGeo = makeRoundedBox(L.lintelW, L.lintelH, L.lintelD, 0.016 * S, 2, L.smooth);
  const lintel = markNamedPart(makeMesh('frame_top_lintel', lintelGeo, matDarkWood));
  lintel.position.set(0, L.postH - L.lintelH * 0.35, 0);
  animGroup.add(lintel);
  lintelGeo.dispose();

  // Pitched iron-bound siege mantlet brow atop the lintel
  const browGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.lintelW + 0.06 * S, 0.042 * S, 0.32 * S, 0.010 * S, 2, 2.5));
  const brow = markNamedPart(makeMesh('siege_mantlet_brow', browGeo, matWood));
  brow.position.set(0, L.postH + 0.048 * S, 0.035 * S);
  brow.rotation.x = 0.24;
  animGroup.add(brow);
  browGeo.dispose();

  const browTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.lintelW + 0.075 * S, 0.026 * S, 0.042 * S, 0.008 * S, 1, 2.8));
  const browTrim = makeMesh('mantlet_iron_edge', browTrimGeo, matIron);
  browTrim.position.set(0, L.postH + 0.018 * S, 0.185 * S);
  browTrim.rotation.x = 0.24;
  animGroup.add(browTrim);
  browTrimGeo.dispose();

  const cornerBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, 0.135 * S, L.lintelD + 0.024 * S, 0.010 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const bracket = makeMesh(`top_bracket_${tag}`, cornerBracketGeo, matIron);
    bracket.position.set(sx * L.postX, L.postH - L.lintelH * 0.42, 0);
    animGroup.add(bracket);

    const rivet = makeMesh(`top_rivet_${tag}`, rivetGeo, matBrass);
    rivet.position.set(sx * L.postX, L.postH - L.lintelH * 0.42, L.lintelD * 0.5 + 0.016 * S);
    animGroup.add(rivet);
  }
  cornerBracketGeo.dispose();

  // ---- Asymmetric Focal Accents: Left Signal Lantern & Right Quiver Rack ----
  const lanternArmX = L.postX + L.postW * 0.5;
  const lanternY = L.postH - 0.14 * S;
  const lanternHangX = lanternArmX + 0.18 * S;
  makeStrutBetween(
    'lantern_gibbet_arm',
    [L.postX, lanternY, 0],
    [lanternHangX + 0.03 * S, lanternY, 0],
    [0.014 * S, 0.012 * S],
    matIron,
    { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
  );
  makeStrutBetween(
    'lantern_gibbet_strut',
    [L.postX, lanternY - 0.14 * S, 0],
    [lanternHangX - 0.04 * S, lanternY, 0],
    [0.011 * S, 0.011 * S],
    matIron,
    { embed: 0.018 * S, radialSeg: 8, parent: animGroup }
  );
  makeStrutBetween(
    'lantern_chain_link',
    [lanternHangX, lanternY, 0],
    [lanternHangX, lanternY - 0.085 * S, 0],
    [0.008 * S, 0.008 * S],
    matIron,
    { embed: 0.012 * S, radialSeg: 6, parent: animGroup }
  );

  const lanternCapGeo = makeLatheProfile([
    [0, 0.075 * S], [L.rLantern * 0.35, 0.068 * S], [L.rLantern * 1.18, 0.018 * S],
    [L.rLantern * 1.18, 0], [0, 0]
  ], 12);
  const lanternCap = markNamedPart(makeMesh('signal_lantern_cap', lanternCapGeo, matBrass));
  lanternCap.position.set(lanternHangX, lanternY - 0.125 * S, 0);
  animGroup.add(lanternCap);
  lanternCapGeo.dispose();

  const lanternGlassGeo = new THREE.CylinderGeometry(L.rLantern * 0.86, L.rLantern * 0.78, 0.135 * S, 10);
  const lanternGlass = makeMesh('signal_lantern_glass', lanternGlassGeo, matGlass, false);
  lanternGlass.position.set(lanternHangX, lanternY - 0.192 * S, 0);
  animGroup.add(lanternGlass);
  lanternGlassGeo.dispose();

  const lanternCoreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rLantern * 0.46, 0)));
  const lanternCore = markNamedPart(makeMesh('signal_lantern_core', lanternCoreGeo, matGlow, false));
  lanternCore.position.set(lanternHangX, lanternY - 0.192 * S, 0);
  animGroup.add(lanternCore);
  lanternCoreGeo.dispose();

  const lanternBaseGeo = makeLatheProfile([
    [0, 0.025 * S], [L.rLantern * 0.96, 0.025 * S], [L.rLantern * 0.72, -0.02 * S], [0, -0.028 * S]
  ], 12);
  const lanternBase = makeMesh('signal_lantern_base', lanternBaseGeo, matIron);
  lanternBase.position.set(lanternHangX, lanternY - 0.275 * S, 0);
  animGroup.add(lanternBase);
  lanternBaseGeo.dispose();

  // Right post quiver rack bracket
  const rackX = -(L.postX + L.postW * 0.5 + 0.055 * S);
  const rackY = L.axleY - 0.10 * S;
  const quiverTubeGeo = makeLatheProfile([
    [0, -0.17 * S], [0.055 * S, -0.16 * S], [0.068 * S, 0.17 * S],
    [0.056 * S, 0.17 * S], [0.046 * S, -0.13 * S], [0, -0.13 * S]
  ], 12);
  const quiverMesh = markNamedPart(makeMesh('side_quiver_holder', quiverTubeGeo, matLeather));
  quiverMesh.position.set(rackX, rackY, 0.02 * S);
  quiverMesh.rotation.z = 0.12;
  animGroup.add(quiverMesh);
  quiverTubeGeo.dispose();

  const rackStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.036 * S, 0.048 * S, 0.008 * S, 1, 2.8));
  const rackStrap = makeMesh('quiver_iron_clamp', rackStrapGeo, matIron);
  rackStrap.position.set(-(L.postX + L.postW * 0.35), rackY + 0.04 * S, 0.02 * S);
  animGroup.add(rackStrap);
  rackStrapGeo.dispose();

  // ---- Hinged Kinetic Target Assembly (`lever_pivot` -> `target_tilt_offset`) ----
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.axleY, 0], {
    role: 'target_recoil_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-42, 6] },
    defaultOpenRatio: recoilTilt
  }));
  const targetTiltOffset = makeOffsetGroup(leverPivot, 'target_tilt_offset', {
    rot: [-recoilTilt * 0.62, 0, 0]
  });

  // Trunnion iron axle rod spanning between upright bearings
  const axleGeo = new THREE.CylinderGeometry(L.rAxle, L.rAxle, L.postX * 2 - L.postW * 0.5, 10);
  const axleMesh = markNamedPart(makeMesh('target_trunnion_axle', axleGeo, matIron));
  axleMesh.rotation.z = Math.PI * 0.5;
  targetTiltOffset.add(axleMesh);
  axleGeo.dispose();

  // Thick coiled-straw target boss (watertight lathe revolved around Y, rotated +90 deg X so flat face is +Z)
  const hThick = L.bossThick * 0.5;
  const bossProfile = [
    [0, -hThick],
    [L.rBoss * 0.88, -hThick],
    [L.rBoss * 0.98, -hThick * 0.72],
    [L.rBoss * 1.01, -hThick * 0.32],
    [L.rBoss * 0.985, 0],
    [L.rBoss * 1.01, hThick * 0.32],
    [L.rBoss * 0.98, hThick * 0.72],
    [L.rBoss * 0.91, hThick],
    [0, hThick]
  ];
  const bossGeo = makeLatheProfile(bossProfile, 28, null, 38);
  const bossMesh = markNamedPart(makeMesh('target_straw_boss', bossGeo, matStraw));
  bossMesh.rotation.x = Math.PI * 0.5;
  targetTiltOffset.add(bossMesh);
  bossGeo.dispose();

  // Forged iron perimeter binding hoop + 8 brass rivets
  const hoopGeo = new THREE.TorusGeometry(L.rBoss * 1.005, 0.026 * S, 8, 28);
  const hoopMesh = markNamedPart(makeMesh('target_iron_hoop', hoopGeo, matIron));
  targetTiltOffset.add(hoopMesh);
  hoopGeo.dispose();

  for (let i = 0; i < 8; i++) {
    const ang = (i / 8) * Math.PI * 2 + Math.PI / 8;
    const rv = makeMesh(`hoop_rivet_${i + 1}`, rivetGeo, matBrass);
    rv.position.set(Math.cos(ang) * (L.rBoss * 1.022), Math.sin(ang) * (L.rBoss * 1.022), 0.012 * S);
    targetTiltOffset.add(rv);
  }
  rivetGeo.dispose();

  // Back-3/4 Polish: Oak backing planks, iron cross straps & trunnion clamp hub on -Z face
  const backPlankGeo = makeRoundedBox(L.rBoss * 0.44, L.rBoss * 1.56, 0.036 * S, 0.008 * S, 1, 2.5);
  for (const [pIdx, px] of [[1, -L.rBoss * 0.46], [2, 0], [3, L.rBoss * 0.46]]) {
    const plank = makeMesh(`back_oak_plank_${pIdx}`, backPlankGeo, matDarkWood);
    plank.position.set(px, 0, -hThick - 0.012 * S);
    targetTiltOffset.add(plank);
  }
  backPlankGeo.dispose();

  const backStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rBoss * 1.62, 0.062 * S, 0.022 * S, 0.006 * S, 1, 2.8));
  for (const [sIdx, sy] of [[1, L.rBoss * 0.36], [2, -L.rBoss * 0.36]]) {
    const strap = makeMesh(`back_iron_strap_${sIdx}`, backStrapGeo, matIron);
    strap.position.set(0, sy, -hThick - 0.034 * S);
    targetTiltOffset.add(strap);
  }
  backStrapGeo.dispose();

  const backHubGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.16 * S, 0.056 * S, 0.012 * S, 1, 2.8));
  const backHub = makeMesh('back_trunnion_hub', backHubGeo, matBrass);
  backHub.position.set(0, 0, -hThick - 0.032 * S);
  targetTiltOffset.add(backHub);
  backHubGeo.dispose();

  // High-contrast 512x512 painted circular bullseye decal mounted flush on +Z flat cap
  const matBullseyeDecal = makeCanvasDecal('mat_bullseye_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const maxR = w * 0.48;

    ctx2d.fillStyle = '#EFE3C6';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, maxR, 0, Math.PI * 2);
    ctx2d.fill();

    // Subtle woven linen concentric rings
    ctx2d.strokeStyle = 'rgba(110, 75, 40, 0.22)';
    ctx2d.lineWidth = 4;
    for (let r = maxR * 0.18; r < maxR; r += 18) {
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
      ctx2d.stroke();
    }

    const bands = [
      { r: maxR * 0.94, color: '#3A2E24' },
      { r: maxR * 0.88, color: '#EFE3C6' },
      { r: maxR * 0.72, color: pal.ringOuter },
      { r: maxR * 0.54, color: '#F5EBD4' },
      { r: maxR * 0.36, color: '#D9A23B' },
      { r: maxR * 0.19, color: pal.ringBull }
    ];
    for (const b of bands) {
      ctx2d.fillStyle = b.color;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, b.r, 0, Math.PI * 2);
      ctx2d.fill();
    }

    // Center gold dot
    ctx2d.fillStyle = '#FFF3C4';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, maxR * 0.055, 0, Math.PI * 2);
    ctx2d.fill();

    // Score numerals with strict maxWidth
    ctx2d.fillStyle = '#2B2118';
    ctx2d.font = 'bold 34px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('V', cx, cy - maxR * 0.63, 60);
    ctx2d.fillText('X', cx, cy - maxR * 0.28, 60);
  }, { width: 512, height: 512, roughness: 0.76, metalness: 0.04, clipCircle: true });

  const decalDiam = L.rBoss * 1.62;
  mountSurfaceDecal('target_bullseye_face', bossMesh, matBullseyeDecal, [decalDiam, decalDiam], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.005 * S,
    parent: targetTiltOffset
  });

  // ---- Conditional Structure: Impaled Siege Arrows / Crossbow Bolts ----
  if (hasImpaledBolts) {
    const shaftLen = 0.52 * S;
    const shaftGeo = new THREE.CylinderGeometry(L.rBolt * 0.82, L.rBolt, shaftLen, 7);
    const ferruleGeo = new THREE.CylinderGeometry(L.rBolt * 1.25, L.rBolt * 1.15, 0.036 * S, 7);
    const vaneGeo = makeBeveledExtrude(
      [[0, 0], [0.042 * S, 0.022 * S], [0.038 * S, 0.115 * S], [0, 0.095 * S]],
      0.005 * S, 0.002 * S, { axis: 'z', bevelSegments: 1 }
    );

    const boltSpecs = [
      { id: 1, x: 0.025 * S, y: 0.018 * S, rx: 0.06, ry: -0.05 },
      { id: 2, x: -L.rBoss * 0.28, y: L.rBoss * 0.22, rx: -0.09, ry: 0.11 },
      { id: 3, x: L.rBoss * 0.34, y: -L.rBoss * 0.18, rx: 0.08, ry: -0.14 },
      { id: 4, x: -L.rBoss * 0.42, y: -L.rBoss * 0.32, rx: 0.12, ry: 0.09 }
    ];

    for (const b of boltSpecs) {
      const boltGroup = new THREE.Group();
      boltGroup.name = `impaled_bolt_${b.id}`;
      // Embed tip 0.07*S deep into the straw boss
      boltGroup.position.set(b.x, b.y, hThick - 0.07 * S);
      boltGroup.rotation.set(b.rx + (rand() - 0.5) * 0.04, b.ry + (rand() - 0.5) * 0.04, 0);

      const shaft = makeMesh(`bolt_shaft_${b.id}`, shaftGeo, matWood);
      shaft.rotation.x = Math.PI * 0.5;
      shaft.position.z = shaftLen * 0.5;
      boltGroup.add(shaft);

      const ferrule = makeMesh(`bolt_ferrule_${b.id}`, ferruleGeo, matIron);
      ferrule.rotation.x = Math.PI * 0.5;
      ferrule.position.z = 0.075 * S;
      boltGroup.add(ferrule);

      for (let v = 0; v < 3; v++) {
        const vane = makeMesh(`bolt_vane_${b.id}_${v + 1}`, vaneGeo, matFletch);
        vane.position.z = shaftLen - 0.125 * S;
        vane.rotation.x = Math.PI * 0.5;
        vane.rotation.y = (v / 3) * Math.PI * 2;
        boltGroup.add(vane);
      }

      targetTiltOffset.add(boltGroup);
    }

    // 2 spare bolts sticking out of the side quiver
    for (let q = 0; q < 2; q++) {
      const qShaft = makeMesh(`quiver_spare_bolt_${q + 1}`, shaftGeo, matWood);
      qShaft.position.set(rackX + (q - 0.5) * 0.032 * S, rackY + 0.16 * S, 0.02 * S + (q - 0.5) * 0.02 * S);
      qShaft.rotation.z = 0.12 + (q - 0.5) * 0.08;
      animGroup.add(qShaft);
    }

    shaftGeo.dispose();
    ferruleGeo.dispose();
    vaneGeo.dispose();
  }

  // ---- Sockets & Analytical Colliders ----
  addSocket('interior_socket', targetTiltOffset, [0, 0, hThick + 0.01 * S], [0, 0, 0], {
    accepts: ['projectile', 'vfx_impact', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [rackX, rackY + 0.18 * S, 0.02 * S], [0, 0, 0], {
    accepts: ['ammo_quiver', 'pickup', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0, L.postH + 0.095 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_target_frame',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(targetTiltOffset, {
    name: 'col_target_board',
    type: 'box',
    parentNode: targetTiltOffset,
    layer: 'mechanism'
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