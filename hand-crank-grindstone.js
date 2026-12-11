// Asset: hand_crank_grindstone | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Blueprint: Stylized blacksmith hand-crank grindstone with splayed A-frame trestle,
// hollow water trough, radial-AO sandstone wheel, crank lever, tool rest, and forge lantern.

export const meta = {
  id: 'hand_crank_grindstone',
  name: 'Hand Crank Grindstone',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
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
  affordances: ['placeable_floor', 'crafting_station', 'rotary_crank', 'customizable_colorway'],
  sceneTags: ['grindstone', 'blacksmith', 'workshop', 'crafting', 'sharpening', 'forge', 'medieval'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Front forged iron tool-rest bar for holding blades or tools against the wheel',
    top_stack: 'Left workshop side shelf or upper frame for oil cans, whetstones, or small props',
    interior_socket: 'Inside the wooden water trough cavity beneath the grinding wheel'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'blacksmith_oak',
      options: ['blacksmith_oak', 'ironworks_slate', 'guild_gilded']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    wheelRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.36,
      min: 0.28,
      max: 0.44,
      step: 0.02
    },
    hasSplashGuard: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasToolShelf: {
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
      max: 1.3,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Blacksmith Oak Grindstone',
      values: { colorway: 'blacksmith_oak', accentColor: '', wheelRadius: 0.36, hasSplashGuard: true, hasToolShelf: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Field Sharpening Wheel',
      values: { colorway: 'ironworks_slate', accentColor: '', wheelRadius: 0.28, hasSplashGuard: false, hasToolShelf: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Master Guild Heavy Grindstone',
      values: { colorway: 'guild_gilded', accentColor: '', wheelRadius: 0.44, hasSplashGuard: true, hasToolShelf: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Forge Lantern Active',
      values: { colorway: 'blacksmith_oak', accentColor: '#FF9E2C', wheelRadius: 0.38, hasSplashGuard: true, hasToolShelf: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open-Wheel Workshop Bench',
      values: { colorway: 'ironworks_slate', accentColor: '#00E5FF', wheelRadius: 0.34, hasSplashGuard: false, hasToolShelf: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'blacksmith_forging_anvil',
    'quench_water_barrel',
    'blacksmith_tool_rack',
    'coal_forge_bellows'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['blacksmith_oak', 'ironworks_slate', 'guild_gilded'], 'blacksmith_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const wheelRadius = clamp(options.wheelRadius, 0.28, 0.44, 0.36);
  const hasSplashGuard = options.hasSplashGuard !== undefined ? Boolean(options.hasSplashGuard) : true;
  const hasToolShelf = options.hasToolShelf !== undefined ? Boolean(options.hasToolShelf) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.3, 1.0);

  setAppliedOptions({
    colorway, accentColor, wheelRadius, hasSplashGuard, hasToolShelf, nightMode, scale: scaleVal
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
    blacksmith_oak:  { wood: '#9C6B3F', woodDark: '#6E4726', stone: '#9A968A', iron: '#3A414A', brass: '#D4A24C', water: '#2A6F7B', glow: '#FF9E2C' },
    ironworks_slate: { wood: '#6A5B4E', woodDark: '#473D35', stone: '#868E96', iron: '#2F3540', brass: '#B8C4D0', water: '#2B5B78', glow: '#00E5FF' },
    guild_gilded:    { wood: '#844F2A', woodDark: '#5A3319', stone: '#B0A694', iron: '#433A36', brass: '#E6B84C', water: '#2E7D6B', glow: '#FFAA33' }
  };
  const pal = PALETTES[colorway] || PALETTES.blacksmith_oak;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const rWheel = wheelRadius * S;
  const wheelThick = 0.15 * S;
  const frameInnerHalfW = wheelThick * 0.5 + 0.068 * S;
  const postW = 0.072 * S;
  const frameBeamX = frameInnerHalfW + postW * 0.5;
  const legSpreadX = frameBeamX + 0.075 * S;
  const legTopZ = 0.28 * S;
  const legBotZ = 0.44 * S;
  const footH = 0.042 * S;
  const troughBotY = 0.21 * S;
  const troughH = 0.23 * S;
  const troughTopY = troughBotY + troughH;
  const troughW = frameInnerHalfW * 2 - 0.014 * S;
  const troughD = Math.max(0.58 * S, rWheel * 1.92);
  const axleY = troughTopY + rWheel * 0.72;
  const topBeamY = axleY - 0.056 * S;
  const topBeamLen = Math.max(0.76 * S, troughD + 0.14 * S);
  const crankX = frameBeamX + 0.095 * S;
  const crankLen = Math.min(0.24 * S, rWheel * 0.68);
  const rFlange = Math.min(0.14 * S, rWheel * 0.42);
  const rGuard = rWheel + 0.042 * S;
  const shelfW = 0.24 * S;
  const shelfD = 0.42 * S;
  const shelfY = topBeamY - 0.025 * S;
  const lanternX = -frameBeamX - 0.045 * S;
  const lanternZ = -legTopZ - 0.025 * S;
  const lanternY = topBeamY + 0.25 * S;

  const L = strictLayout({
    S, rWheel, wheelThick, frameInnerHalfW, postW, frameBeamX, legSpreadX,
    legTopZ, legBotZ, footH, troughBotY, troughH, troughTopY, troughW, troughD,
    axleY, topBeamY, topBeamLen, crankX, crankLen, rFlange, rGuard,
    shelfW, shelfD, shelfY, lanternX, lanternZ, lanternY,
    smoothness: roleProfile.smoothness || 2.45
  });

  const matWood = makeMat('mat_grind_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, microKind: 'wood', weathering: 'subtle'
  });
  const matWoodDark = makeMat('mat_grind_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.78, metalness: 0.02, microKind: 'wood', weathering: 'subtle'
  });
  const matStone = makeMat('mat_grind_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone', aoAxis: 'radial_x', weathering: 'subtle'
  });
  const matIron = makeMat('mat_grind_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.36, metalness: 0.54, hdrMetalness: 0.86, microKind: 'metal', weathering: 'subtle'
  });
  const matIronSpin = makeMat('mat_grind_iron_spin', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, microKind: 'metal', aoAxis: 'radial_x'
  });
  const matBrass = makeMat('mat_grind_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, microKind: 'metal'
  });
  const matWater = makeMat('mat_grind_water', 'secondary_trim', {
    color: pal.water, roughness: 0.12, metalness: 0.14
  });
  const matGlass = makeMat('mat_grind_glass', 'glass_clear', {
    color: '#D8F1FF', roughness: 0.10, metalness: 0.10,
    transparent: true, opacity: 0.38, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_grind_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.28,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.blacksmith_oak;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_grind_wood) matByName.mat_grind_wood.color.set(p.wood);
    if (matByName.mat_grind_wood_dark) matByName.mat_grind_wood_dark.color.set(p.woodDark);
    if (matByName.mat_grind_stone) matByName.mat_grind_stone.color.set(p.stone);
    if (matByName.mat_grind_iron) matByName.mat_grind_iron.color.set(p.iron);
    if (matByName.mat_grind_iron_spin) matByName.mat_grind_iron_spin.color.set(p.iron);
    if (matByName.mat_grind_brass) matByName.mat_grind_brass.color.set(p.brass);
    if (matByName.mat_grind_water) matByName.mat_grind_water.color.set(p.water);
    if (matByName.mat_grind_glow) {
      matByName.mat_grind_glow.color.set(gHex);
      setDayEmissive(matByName.mat_grind_glow, gHex, 0.28);
      setNightEmissive(matByName.mat_grind_glow, gHex, 1.65);
    }
  });

  // 1. Splayed Timber A-Frame Trestle & Iron-Shod Feet
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, L.footH, 0.125 * S, 0.012 * S, 2, L.smoothness));
  const shoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.122 * S, 0.014 * S, 0.132 * S, 0.005 * S, 1, 2.8));
  const topBeamGeo = makeRoundedBox(L.postW, 0.072 * S, L.topBeamLen, 0.012 * S, 2, L.smoothness);
  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.044 * S, 0.088 * S, 0.008 * S, 1, 2.8));
  const boltGeo = new THREE.CylinderGeometry(0.010 * S, 0.010 * S, 0.014 * S, 6);

  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    const topBeam = markNamedPart(makeMesh(`trestle_top_beam_${sideTag}`, topBeamGeo, matWood));
    topBeam.position.set(sx * L.frameBeamX, L.topBeamY, 0);
    animGroup.add(topBeam);

    for (const sz of [-1, 1]) {
      const endTag = sz > 0 ? 'f' : 'b';
      const foot = makeMesh(`trestle_foot_${sideTag}_${endTag}`, footGeo, matWoodDark);
      foot.position.set(sx * L.legSpreadX, L.footH * 0.5, sz * L.legBotZ);
      animGroup.add(foot);

      const shoe = makeMesh(`trestle_foot_shoe_${sideTag}_${endTag}`, shoeGeo, matIron);
      shoe.position.set(sx * L.legSpreadX, 0.008 * S, sz * L.legBotZ);
      animGroup.add(shoe);

      makeStrutBetween(
        `trestle_leg_${sideTag}_${endTag}`,
        [sx * L.legSpreadX, L.footH * 0.72, sz * L.legBotZ],
        [sx * L.frameBeamX, L.topBeamY, sz * L.legTopZ],
        [0.036 * S, 0.032 * S],
        matWood,
        { embedA: 0.010 * S, embedB: 0.018 * S, radialSeg: 8, parent: animGroup }
      );

      const bracket = makeMesh(`trestle_joint_bracket_${sideTag}_${endTag}`, bracketGeo, matIron);
      bracket.position.set(sx * L.frameBeamX, L.topBeamY - 0.018 * S, sz * L.legTopZ);
      animGroup.add(bracket);
    }

    // Side longitudinal lower stretcher tying front & rear legs
    const lowerRailY = L.troughBotY + 0.03 * S;
    const tFrac = (lowerRailY - L.footH * 0.72) / (L.topBeamY - L.footH * 0.72);
    const railX = sx * (L.legSpreadX + (L.frameBeamX - L.legSpreadX) * tFrac);
    const railZ = L.legBotZ + (L.legTopZ - L.legBotZ) * tFrac;
    makeStrutBetween(
      `trestle_side_rail_${sideTag}`,
      [railX, lowerRailY, -railZ],
      [railX, lowerRailY, railZ],
      [0.026 * S, 0.026 * S],
      matWoodDark,
      { embed: 0.015 * S, radialSeg: 8, parent: animGroup }
    );
  }
  footGeo.dispose(); shoeGeo.dispose(); topBeamGeo.dispose(); bracketGeo.dispose();

  // Front & rear horizontal cross-tie beams supporting the trough
  const tieY = L.troughBotY - 0.016 * S;
  const tieFrac = (tieY - L.footH * 0.72) / (L.topBeamY - L.footH * 0.72);
  const tieHalfX = L.legSpreadX + (L.frameBeamX - L.legSpreadX) * tieFrac;
  const tieZ = L.legBotZ + (L.legTopZ - L.legBotZ) * tieFrac;
  const crossTieGeo = makeRoundedBox(tieHalfX * 2 + 0.09 * S, 0.048 * S, 0.056 * S, 0.010 * S, 2, L.smoothness);
  for (const sz of [-1, 1]) {
    const tie = makeMesh(`trestle_cross_tie_${sz > 0 ? 'f' : 'b'}`, crossTieGeo, matWoodDark);
    tie.position.set(0, tieY, sz * (tieZ * 0.88));
    animGroup.add(tie);
  }
  crossTieGeo.dispose();

  // 2. Hollow Water Trough, Iron Straps, Glossy Water & Rear Drain Spigot
  const troughGeo = makeRecessedPanel(L.troughW, L.troughH, L.troughD, 0.032 * S, L.troughH * 0.80, 0.012 * S, { upAxis: '+y' });
  const troughMesh = markNamedPart(makeMesh('grind_water_trough', troughGeo, matWoodDark));
  troughMesh.position.set(0, L.troughBotY + L.troughH * 0.5, 0);
  animGroup.add(troughMesh);
  troughGeo.dispose();

  const waterGeo = makeRoundedBox(L.troughW - 0.068 * S, 0.024 * S, L.troughD - 0.068 * S, 0.006 * S, 1, 2.4);
  const waterMesh = makeMesh('grind_trough_water', waterGeo, matWater, false);
  waterMesh.position.set(0, L.troughBotY + 0.068 * S, 0);
  animGroup.add(waterMesh);
  waterGeo.dispose();

  const hoopGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.troughW + 0.018 * S, 0.026 * S, L.troughD + 0.018 * S, 0.006 * S, 1, 2.8));
  for (const [hIdx, hy] of [[1, L.troughBotY + 0.055 * S], [2, L.troughTopY - 0.045 * S]]) {
    const hoop = makeMesh(`trough_iron_hoop_${hIdx}`, hoopGeo, matIron);
    hoop.position.set(0, hy, 0);
    animGroup.add(hoop);
  }
  hoopGeo.dispose();

  // Rear brass drain bung + pull ring (back_34 detail)
  const drainGeo = makeLatheProfile([
    [0, 0], [0.026 * S, 0], [0.026 * S, 0.016 * S], [0.018 * S, 0.020 * S],
    [0.018 * S, 0.046 * S], [0.022 * S, 0.052 * S], [0, 0.052 * S]
  ], 10);
  const drainBung = makeMesh('trough_drain_spigot', drainGeo, matBrass);
  drainBung.rotation.x = -Math.PI * 0.5;
  drainBung.position.set(0, L.troughBotY + 0.075 * S, -L.troughD * 0.5 + 0.008 * S);
  animGroup.add(drainBung);
  drainGeo.dispose();

  // Front stamped brass guild maker's plaque decal on trough (+Z)
  const matPlaque = makeCanvasDecal('mat_grind_plaque', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B241E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#E6B84C';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('FORGE GRIND', w * 0.5, h * 0.42, w - 44);
    ctx2d.font = 'bold 22px monospace';
    ctx2d.fillStyle = '#B8C4D0';
    ctx2d.fillText('NO. 04', w * 0.5, h * 0.74, w - 60);
  }, { width: 256, height: 128, roughness: 0.30, metalness: 0.45 });
  mountSurfaceDecal('trough_front_plaque', troughMesh, matPlaque, [0.16 * S, 0.078 * S], {
    face: '+z',
    offsetUV: [0, 0.005 * S],
    surfaceOffset: 0.012 * S,
    parent: animGroup
  });

  // 3. Cast-Iron Pillow-Block Axle Bearings & Brass Grease Cups
  const bearingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.078 * S, -0.025 * S], [0.078 * S, -0.025 * S], [0.062 * S, 0.032 * S], [0.038 * S, 0.056 * S], [-0.038 * S, 0.056 * S], [-0.062 * S, 0.032 * S]],
    0.058 * S, 0.008 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 1 }
  ));
  const cupGeo = makeLatheProfile([
    [0, 0], [0.011 * S, 0], [0.011 * S, 0.016 * S], [0.020 * S, 0.024 * S],
    [0.020 * S, 0.042 * S], [0.014 * S, 0.048 * S], [0, 0.048 * S]
  ], 10);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const bearing = markNamedPart(makeMesh(`axle_pillow_block_${tag}`, bearingGeo, matIron));
    bearing.position.set(sx * L.frameBeamX, L.axleY, 0);
    animGroup.add(bearing);

    const greaseCup = makeMesh(`bearing_grease_cup_${tag}`, cupGeo, matBrass);
    greaseCup.position.set(sx * L.frameBeamX, L.axleY + 0.050 * S, 0);
    animGroup.add(greaseCup);

    for (const sz of [-1, 1]) {
      const bBolt = makeMesh(`bearing_bolt_${tag}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matBrass);
      bBolt.position.set(sx * L.frameBeamX, L.axleY - 0.012 * S, sz * 0.060 * S);
      animGroup.add(bBolt);
    }
  }
  bearingGeo.dispose(); cupGeo.dispose();

  // 4. Sandstone Grinding Wheel & Clamping Flanges (rotor_pivot centered at [0, axleY, 0])
  const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.axleY, 0], {
    role: 'grindstone_wheel',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-360, 360] },
    idleMotion: { spinRpm: 24, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
  }));

  const hw = L.wheelThick * 0.5;
  const wheelGeo = makeLatheProfile([
    [0, -hw],
    [L.rWheel * 0.90, -hw],
    [L.rWheel * 0.985, -hw * 0.84],
    [L.rWheel, -hw * 0.45],
    [L.rWheel * 0.992, 0],
    [L.rWheel, hw * 0.45],
    [L.rWheel * 0.985, hw * 0.84],
    [L.rWheel * 0.90, hw],
    [0, hw]
  ], 28, null, 28);
  const wheelMesh = markNamedPart(makeMesh('grindstone_wheel', wheelGeo, matStone));
  wheelMesh.rotation.z = -Math.PI * 0.5;
  rotorPivot.add(wheelMesh);
  wheelGeo.dispose();

  // Iron clamping flanges + bolts on both faces of the stone
  const flangeGeo = makeLatheProfile([
    [0, 0], [L.rFlange, 0], [L.rFlange, 0.016 * S],
    [L.rFlange * 0.72, 0.024 * S], [L.rFlange * 0.46, 0.024 * S],
    [L.rFlange * 0.46, 0.036 * S], [0, 0.036 * S]
  ], 16);
  for (const sx of [-1, 1]) {
    const flange = makeMesh(`wheel_clamp_flange_${sx > 0 ? 'l' : 'r'}`, flangeGeo, matIronSpin);
    flange.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    flange.position.set(sx * (hw - 0.004 * S), 0, 0);
    rotorPivot.add(flange);

    for (let bi = 0; bi < 4; bi++) {
      const ang = (bi * Math.PI * 0.5) + Math.PI * 0.25;
      const fBolt = makeMesh(`wheel_flange_bolt_${sx > 0 ? 'l' : 'r'}_${bi + 1}`, boltGeo, matBrass);
      fBolt.rotation.z = Math.PI * 0.5;
      fBolt.position.set(sx * (hw + 0.018 * S), Math.sin(ang) * L.rFlange * 0.72, Math.cos(ang) * L.rFlange * 0.72);
      rotorPivot.add(fBolt);
    }
  }
  flangeGeo.dispose();

  // Central iron axle shaft spanning both bearings
  const axleLen = (L.frameBeamX + 0.088 * S) * 2;
  const axleGeo = makeLatheProfile([
    [0, -axleLen * 0.5], [0.022 * S, -axleLen * 0.5], [0.022 * S, axleLen * 0.5], [0, axleLen * 0.5]
  ], 12);
  const axleMesh = markNamedPart(makeMesh('grindstone_axle_shaft', axleGeo, matIronSpin));
  axleMesh.rotation.z = -Math.PI * 0.5;
  rotorPivot.add(axleMesh);
  axleGeo.dispose();

  // Left axle brass cap nut
  const capNutGeo = makeLatheProfile([[0, 0], [0.030 * S, 0], [0.028 * S, 0.024 * S], [0.016 * S, 0.034 * S], [0, 0.034 * S]], 8);
  const leftCapNut = makeMesh('axle_left_cap_nut', capNutGeo, matBrass);
  leftCapNut.rotation.z = Math.PI * 0.5;
  leftCapNut.position.set(-L.frameBeamX - 0.068 * S, 0, 0);
  rotorPivot.add(leftCapNut);
  capNutGeo.dispose();

  // 5. Hand Crank Assembly (lever_pivot at [+crankX, axleY, 0], Zeroed Rest Pose)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.crankX, L.axleY, 0], {
    role: 'crank_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-360, 360] },
    idleMotion: { spinRpm: 24, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
  }));
  const crankOffset = makeOffsetGroup(leverPivot, 'crank_rest_offset', { rot: [0.42, 0, 0] });

  const crankBossGeo = makeLatheProfile([[0, -0.024 * S], [0.036 * S, -0.024 * S], [0.036 * S, 0.024 * S], [0, 0.024 * S]], 12);
  const crankBoss = makeMesh('crank_axle_boss', crankBossGeo, matIron);
  crankBoss.rotation.z = -Math.PI * 0.5;
  crankOffset.add(crankBoss);
  crankBossGeo.dispose();

  const crankArmGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.026 * S, -0.018 * S], [0.026 * S, -0.018 * S], [0.018 * S, L.crankLen + 0.018 * S], [-0.018 * S, L.crankLen + 0.018 * S]],
    0.024 * S, 0.006 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 1 }
  ));
  const crankArm = markNamedPart(makeMesh('hand_crank_arm', crankArmGeo, matIron));
  crankArm.position.set(0.010 * S, 0, 0);
  crankOffset.add(crankArm);
  crankArmGeo.dispose();

  // Turned wooden crank handle grip + brass ferrules extending along +X
  const gripLen = 0.145 * S;
  const gripGeo = makeLatheProfile([
    [0, 0], [0.016 * S, 0], [0.022 * S, gripLen * 0.14],
    [0.027 * S, gripLen * 0.50], [0.023 * S, gripLen * 0.84],
    [0.017 * S, gripLen], [0, gripLen]
  ], 14);
  const crankGrip = markNamedPart(makeMesh('hand_crank_grip', gripGeo, matWood));
  crankGrip.rotation.z = -Math.PI * 0.5;
  crankGrip.position.set(0.020 * S, L.crankLen, 0);
  crankOffset.add(crankGrip);
  gripGeo.dispose();

  const ferruleGeo = makeLatheProfile([[0, 0], [0.021 * S, 0], [0.021 * S, 0.018 * S], [0.012 * S, 0.024 * S], [0, 0.024 * S]], 10);
  const crankFerrule = makeMesh('hand_crank_ferrule', ferruleGeo, matBrass);
  crankFerrule.rotation.z = -Math.PI * 0.5;
  crankFerrule.position.set(0.020 * S + gripLen - 0.004 * S, L.crankLen, 0);
  crankOffset.add(crankFerrule);
  ferruleGeo.dispose();

  // 6. Front Forged Iron Tool-Rest Bar (+Z face, clear of wheel)
  const restZ = L.rWheel + 0.048 * S;
  const restY = L.axleY + 0.015 * S;
  for (const sx of [-1, 1]) {
    makeStrutBetween(
      `tool_rest_arm_${sx > 0 ? 'l' : 'r'}`,
      [sx * L.frameBeamX, L.topBeamY + 0.010 * S, L.legTopZ * 0.72],
      [sx * (L.wheelThick * 0.65), restY - 0.010 * S, restZ],
      [0.014 * S, 0.012 * S],
      matIron,
      { embed: 0.014 * S, radialSeg: 8, parent: animGroup }
    );
  }
  const restBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wheelThick + 0.095 * S, 0.022 * S, 0.068 * S, 0.006 * S, 1, 2.8));
  const restBar = markNamedPart(makeMesh('grind_tool_rest', restBarGeo, matIron));
  restBar.position.set(0, restY, restZ);
  restBar.rotation.x = 0.16;
  animGroup.add(restBar);
  restBarGeo.dispose();

  // 7. Rear-Left Forged Iron Lantern Post & Warm Forge Work Lantern (Always present for nightMode)
  makeStrutBetween(
    'lantern_post_upright',
    [L.lanternX + 0.045 * S, L.topBeamY, L.lanternZ + 0.025 * S],
    [L.lanternX, L.lanternY + 0.08 * S, L.lanternZ],
    [0.014 * S, 0.011 * S],
    matIron,
    { embed: 0.014 * S, radialSeg: 8, parent: animGroup }
  );
  const lanternCapGeo = makeLatheProfile([
    [0, 0], [0.056 * S, 0], [0.042 * S, 0.024 * S], [0.022 * S, 0.036 * S], [0, 0.036 * S]
  ], 10);
  const lanternCap = markNamedPart(makeMesh('forge_lantern_cap', lanternCapGeo, matBrass));
  lanternCap.position.set(L.lanternX, L.lanternY + 0.042 * S, L.lanternZ);
  animGroup.add(lanternCap);
  lanternCapGeo.dispose();

  const lanternBaseGeo = makeLatheProfile([[0, 0], [0.044 * S, 0], [0.048 * S, 0.018 * S], [0, 0.018 * S]], 10);
  const lanternBase = makeMesh('forge_lantern_base', lanternBaseGeo, matIron);
  lanternBase.position.set(L.lanternX, L.lanternY - 0.052 * S, L.lanternZ);
  animGroup.add(lanternBase);
  lanternBaseGeo.dispose();

  const lanternGlassGeo = makeLatheProfile([
    [0, -0.042 * S], [0.036 * S, -0.042 * S], [0.042 * S, 0], [0.036 * S, 0.042 * S], [0, 0.042 * S]
  ], 12);
  const lanternGlass = makeMesh('forge_lantern_glass', lanternGlassGeo, matGlass, false);
  lanternGlass.position.set(L.lanternX, L.lanternY, L.lanternZ);
  animGroup.add(lanternGlass);
  lanternGlassGeo.dispose();

  const lanternCoreGeo = makeLatheProfile([
    [0, -0.022 * S], [0.016 * S, -0.012 * S], [0.018 * S, 0.008 * S], [0.006 * S, 0.026 * S], [0, 0.028 * S]
  ], 10);
  const lanternCore = markNamedPart(makeMesh('forge_lantern_core', lanternCoreGeo, matGlow, false));
  lanternCore.position.set(L.lanternX, L.lanternY - 0.002 * S, L.lanternZ);
  animGroup.add(lanternCore);
  lanternCoreGeo.dispose();

  // 8. Optional Structure 1: Curved Iron Splash Guard & Overhead Water-Drip Hopper
  if (hasSplashGuard) {
    const guardPts = [];
    const segs = 12;
    const startAng = 0.25;
    const endAng = 2.45;
    for (let i = 0; i <= segs; i++) {
      const a = startAng + (endAng - startAng) * (i / segs);
      guardPts.push([0, L.axleY + Math.sin(a) * L.rGuard, Math.cos(a) * L.rGuard]);
    }
    const guardGeo = makeTaperedTube(guardPts, (L.wheelThick + 0.052 * S) * 0.5, {
      tubularSeg: 18, radialSeg: 8, profile: 'strap', aspect: 0.16, normalHint: [1, 0, 0]
    });
    const guardMesh = markNamedPart(makeMesh('grind_splash_guard', guardGeo, matIron));
    animGroup.add(guardMesh);
    guardGeo.dispose();

    // Brass trim spine along the outer crest of the splash guard
    const trimPts = [];
    for (let i = 0; i <= segs; i++) {
      const a = startAng + (endAng - startAng) * (i / segs);
      trimPts.push([0, L.axleY + Math.sin(a) * (L.rGuard + 0.014 * S), Math.cos(a) * (L.rGuard + 0.014 * S)]);
    }
    const trimGeo = makeTaperedTube(trimPts, 0.014 * S, { tubularSeg: 16, radialSeg: 6, profile: 'round' });
    animGroup.add(makeMesh('splash_guard_brass_spine', trimGeo, matBrass));
    trimGeo.dispose();

    // Twin stays anchoring splash guard to rear top beams
    const stayAng = 2.25;
    for (const sx of [-1, 1]) {
      makeStrutBetween(
        `splash_guard_stay_${sx > 0 ? 'l' : 'r'}`,
        [sx * L.frameBeamX, L.topBeamY + 0.015 * S, -L.legTopZ * 0.72],
        [sx * (L.wheelThick * 0.55), L.axleY + Math.sin(stayAng) * L.rGuard, Math.cos(stayAng) * L.rGuard],
        [0.011 * S, 0.010 * S],
        matIron,
        { embed: 0.014 * S, radialSeg: 6, parent: animGroup }
      );
    }

    // Overhead brass-rimmed water-drip hopper perched at the apex of the splash guard
    const hopperY = L.axleY + L.rGuard + 0.014 * S;
    const hopperGeo = makeLatheProfile([
      [0, 0], [0.014 * S, 0], [0.014 * S, 0.022 * S],
      [0.052 * S, 0.048 * S], [0.062 * S, 0.115 * S], [0.068 * S, 0.122 * S], [0, 0.122 * S]
    ], 14);
    const hopper = markNamedPart(makeMesh('water_drip_hopper', hopperGeo, matBrass));
    hopper.position.set(0, hopperY, -0.02 * S);
    animGroup.add(hopper);
    hopperGeo.dispose();
  }

  // 9. Optional Structure 2: Left Workshop Side Tool Shelf, Oil Can & Whetstone
  if (hasToolShelf) {
    const shelfX = -L.frameBeamX - L.postW * 0.5 - L.shelfW * 0.5 + 0.012 * S;
    const shelfGeo = makeRecessedPanel(L.shelfW, 0.044 * S, L.shelfD, 0.020 * S, 0.018 * S, 0.008 * S, { upAxis: '+y' });
    const shelfMesh = markNamedPart(makeMesh('workshop_tool_shelf', shelfGeo, matWood));
    shelfMesh.position.set(shelfX, L.shelfY, 0.02 * S);
    animGroup.add(shelfMesh);
    shelfGeo.dispose();

    // Diagonal brace supporting the cantilevered side shelf
    makeStrutBetween(
      'tool_shelf_brace',
      [-L.frameBeamX - 0.01 * S, L.troughBotY + 0.06 * S, 0.02 * S],
      [shelfX - 0.02 * S, L.shelfY - 0.012 * S, 0.02 * S],
      [0.016 * S, 0.014 * S],
      matWoodDark,
      { embed: 0.014 * S, radialSeg: 8, parent: animGroup }
    );

    const shelfFloorY = L.shelfY + 0.004 * S;
    // Brass workshop oil can at front of shelf
    const oilCanGeo = makeLatheProfile([
      [0, 0], [0.042 * S, 0], [0.046 * S, 0.018 * S], [0.042 * S, 0.068 * S],
      [0.022 * S, 0.088 * S], [0.008 * S, 0.135 * S], [0, 0.135 * S]
    ], 12);
    const oilCan = markNamedPart(makeMesh('workshop_oil_can', oilCanGeo, matBrass));
    oilCan.position.set(shelfX + 0.01 * S, shelfFloorY, 0.13 * S);
    oilCan.rotation.y = (rand() - 0.5) * 0.4;
    animGroup.add(oilCan);
    oilCanGeo.dispose();

    // Fine sharpening whetstone resting at rear of shelf
    const whetGeo = makeRoundedBox(0.065 * S, 0.032 * S, 0.145 * S, 0.008 * S, 1, 2.5);
    const whetstone = makeMesh('spare_whetstone', whetGeo, matStone);
    whetstone.position.set(shelfX - 0.01 * S, shelfFloorY + 0.015 * S, -0.07 * S);
    whetstone.rotation.y = 0.14 + (rand() - 0.5) * 0.08;
    animGroup.add(whetstone);
    whetGeo.dispose();
  }

  boltGeo.dispose();

  // 10. Sockets & Analytical Colliders
  addSocket('slot_1', animGroup, [0, restY + 0.014 * S, restZ], [0, 0, 0], {
    accepts: ['weapon_melee', 'tool']
  });
  addSocket(
    'top_stack',
    animGroup,
    hasToolShelf ? [-L.frameBeamX - L.postW * 0.5 - L.shelfW * 0.5, L.shelfY + 0.022 * S, 0.02 * S] : [-L.frameBeamX, L.topBeamY + 0.036 * S, 0.18 * S],
    [0, 0, 0],
    { accepts: ['prop_small', 'pickup'] }
  );
  addSocket('interior_socket', animGroup, [0, L.troughBotY + 0.085 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_grindstone_main',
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