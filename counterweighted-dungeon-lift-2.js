// Asset: counterweighted_dungeon_lift | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Counterweighted medieval dungeon lift with recessed stone pit, twin timber gantry,
// spoked overhead pulley, coupled prismatic lift deck & stone counterweight, and brake lever.

export const meta = {
  id: 'counterweighted_dungeon_lift',
  name: 'Counterweighted Dungeon Lift',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.35,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'vertical_lift', 'interactive_lever', 'customizable_colorway'],
  sceneTags: ['dungeon', 'lift', 'elevator', 'counterweight', 'pulley', 'mechanism', 'medieval', 'fantasy', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the timber lift deck for standing characters, supply crates, or ore carts',
    slot_1: 'Front-left deck corner anchor for small props, lanterns, or kegs',
    top_stack: 'Top center of the overhead timber hoist beam for banners or arcane beacons'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'iron_dungeon',
      options: ['iron_dungeon', 'gilded_mine', 'crypt_obsidian']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    frameHeight: {
      type: 'number',
      group: 'proportion',
      default: 3.1,
      min: 2.6,
      max: 3.8,
      step: 0.2
    },
    hasSafetyCage: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    liftHeight: {
      type: 'number',
      group: 'state',
      default: 0.25,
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
      label: 'Iron Dungeon Hoist',
      values: { colorway: 'iron_dungeon', accentColor: '', frameHeight: 3.1, hasSafetyCage: true, liftHeight: 0.25, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Open Platform',
      values: { colorway: 'crypt_obsidian', accentColor: '', frameHeight: 2.6, hasSafetyCage: false, liftHeight: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Gilded Mine Lift',
      values: { colorway: 'gilded_mine', accentColor: '', frameHeight: 3.8, hasSafetyCage: true, liftHeight: 0.7, nightMode: false, scale: 1.2 }
    },
    night_or_state: {
      label: 'Night Torchlit Shaft',
      values: { colorway: 'iron_dungeon', accentColor: '#FF9E2C', frameHeight: 3.3, hasSafetyCage: true, liftHeight: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Cargo Hoist',
      values: { colorway: 'gilded_mine', accentColor: '#00E5FF', frameHeight: 3.2, hasSafetyCage: false, liftHeight: 0.4, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'dungeon_winch_console',
    'iron_ore_minecart',
    'stone_pulley_archway',
    'hanging_brazier_cage'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['iron_dungeon', 'gilded_mine', 'crypt_obsidian'], 'iron_dungeon');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const frameHeight = clamp(options.frameHeight, 2.6, 3.8, 3.1);
  const hasSafetyCage = options.hasSafetyCage !== undefined ? Boolean(options.hasSafetyCage) : true;
  const liftHeight = clamp(options.liftHeight, 0.0, 1.0, 0.25);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, frameHeight, hasSafetyCage, liftHeight, nightMode, scale: scaleVal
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
    iron_dungeon: {
      stone: '#6F7782',
      stoneDark: '#4D545E',
      wood: '#855834',
      woodDark: '#5B3A20',
      iron: '#39404A',
      brass: '#C99846',
      glow: '#FF9E2C'
    },
    gilded_mine: {
      stone: '#7D756A',
      stoneDark: '#575047',
      wood: '#9A683B',
      woodDark: '#6A4423',
      iron: '#424750',
      brass: '#E0AE4C',
      glow: '#FFCA3A'
    },
    crypt_obsidian: {
      stone: '#58606E',
      stoneDark: '#3A404B',
      wood: '#634736',
      woodDark: '#432F23',
      iron: '#2E343D',
      brass: '#9AA6B4',
      glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.iron_dungeon;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const plinthW = 1.92 * S;
  const plinthH = 0.20 * S;
  const plinthD = 1.78 * S;
  const frameH = frameHeight * S;
  const postX = 0.78 * S;
  const postW = 0.16 * S;
  const postZ = 0.14 * S;
  const deckW = 1.26 * S;
  const deckH = 0.10 * S;
  const deckD = 1.04 * S;
  const deckZ = 0.14 * S;
  const deckRestY = plinthH + 0.05 * S;
  const yokeH = 1.28 * S;
  const cwZ = -0.58 * S;
  const cwPostX = 0.35 * S;
  const cwW = 0.52 * S;
  const cwH = 0.52 * S;
  const cwD = 0.34 * S;
  const rPulley = 0.30 * S;
  const rRearPulley = 0.16 * S;
  const pulleyY = frameH - 0.36 * S;
  const pulleyZ = -0.02 * S;
  const travelH = Math.max(0.45 * S, pulleyY - (deckRestY + yokeH + 0.24 * S));
  const cwLowCenterY = plinthH + 0.08 * S + cwH * 0.5;
  const cwTopCenterY = cwLowCenterY + travelH;
  const leverX = -postX - 0.22 * S;
  const leverZ = 0.44 * S;
  const leverPivotY = plinthH + 0.62 * S;

  const L = strictLayout({
    S, plinthW, plinthH, plinthD, frameH, postX, postW, postZ,
    deckW, deckH, deckD, deckZ, deckRestY, yokeH,
    cwZ, cwPostX, cwW, cwH, cwD, rPulley, rRearPulley,
    pulleyY, pulleyZ, travelH, cwLowCenterY, cwTopCenterY,
    leverX, leverZ, leverPivotY, hasSafetyCage
  });

  const smoothVal = roleProfile ? clamp(roleProfile.smoothness, 2.2, 2.65, 2.45) : 2.45;

  const matStone = makeMat('mat_lift_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.03, weathering: 'subtle'
  });
  const matStoneDark = makeMat('mat_lift_stone_cw', 'stone_mineral', {
    color: pal.stoneDark, roughness: 0.86, metalness: 0.04, weathering: 'subtle'
  });
  const matWood = makeMat('mat_lift_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.03, weathering: 'subtle'
  });
  const matWoodDark = makeMat('mat_lift_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.76, metalness: 0.03, weathering: 'subtle'
  });
  const matIron = makeMat('mat_lift_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.36, metalness: 0.54, hdrMetalness: 0.86, microKind: 'metal'
  });
  const matPulleyWheel = makeMat('mat_lift_pulley_wheel', 'metal_hardware', {
    color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_x'
  });
  const matBrass = makeMat('mat_lift_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matGlass = makeMat('mat_lift_glass', 'glass_clear', {
    color: '#D8F1FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.38, depthWrite: false
  });
  const matGlow = makeMat('mat_lift_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.24,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.50,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.iron_dungeon;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_lift_stone) matByName.mat_lift_stone.color.set(p.stone);
    if (matByName.mat_lift_stone_cw) matByName.mat_lift_stone_cw.color.set(p.stoneDark);
    if (matByName.mat_lift_wood) matByName.mat_lift_wood.color.set(p.wood);
    if (matByName.mat_lift_wood_dark) matByName.mat_lift_wood_dark.color.set(p.woodDark);
    if (matByName.mat_lift_iron) matByName.mat_lift_iron.color.set(p.iron);
    if (matByName.mat_lift_pulley_wheel) matByName.mat_lift_pulley_wheel.color.set(p.iron);
    if (matByName.mat_lift_brass) matByName.mat_lift_brass.color.set(p.brass);
    if (matByName.mat_lift_glow) {
      matByName.mat_lift_glow.color.set(gHex);
      setDayEmissive(matByName.mat_lift_glow, gHex, 0.24);
      setNightEmissive(matByName.mat_lift_glow, gHex, 1.50);
    }
  });

  // 1. Stone Foundation Plinth with Recessed Lift Pit
  const plinthGeo = makeRecessedPanel(L.plinthW, L.plinthH, L.plinthD, 0.24 * S, 0.08 * S, 0.022 * S, { upAxis: '+y' });
  const plinthMesh = markNamedPart(makeMesh('lift_stone_plinth', plinthGeo, matStone));
  plinthMesh.position.set(0, L.plinthH * 0.5, -0.06 * S);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const rampGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.64 * S, 0], [0.64 * S, 0], [0.58 * S, L.plinthH * 0.88], [-0.58 * S, L.plinthH * 0.88]],
    0.26 * S, 0.014 * S, { axis: 'z', cornerRadius: 0.015 * S, bevelSegments: 1 }
  ));
  const rampMesh = markNamedPart(makeMesh('lift_entry_threshold', rampGeo, matStoneDark));
  rampMesh.position.set(0, 0.004 * S, L.plinthD * 0.5 + 0.03 * S);
  animGroup.add(rampMesh);
  rampGeo.dispose();

  // 2. Main Timber Gantry Posts, Shoes, Collars & Top Beam
  const mainPostH = L.frameH - L.plinthH;
  const postGeo = makeRoundedBox(L.postW, mainPostH, L.postW, 0.018 * S, 2, smoothVal);
  const shoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.06 * S, 0.16 * S, L.postW + 0.06 * S, 0.016 * S, 1, 2.5));
  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.032 * S, 0.075 * S, L.postW + 0.032 * S, 0.010 * S, 1, 2.6));
  const rivetGeo = new THREE.SphereGeometry(0.014 * S, 8, 6);

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const px = sgn * L.postX;

    const post = markNamedPart(makeMesh(`lift_gantry_post_${tag}`, postGeo, matWood));
    post.position.set(px, L.plinthH + mainPostH * 0.5, L.postZ);
    animGroup.add(post);

    const shoe = makeMesh(`lift_post_shoe_${tag}`, shoeGeo, matIron);
    shoe.position.set(px, L.plinthH + 0.07 * S, L.postZ);
    animGroup.add(shoe);

    for (const [ci, cy] of [[1, L.plinthH + mainPostH * 0.34], [2, L.plinthH + mainPostH * 0.72]]) {
      const collar = makeMesh(`lift_post_collar_${tag}_${ci}`, collarGeo, matIron);
      collar.position.set(px, cy, L.postZ);
      animGroup.add(collar);

      const rv = makeMesh(`lift_post_rivet_${tag}_${ci}`, rivetGeo, matBrass);
      rv.position.set(px, cy, L.postZ + L.postW * 0.5 + 0.020 * S);
      animGroup.add(rv);
    }

    // Diagonal top knee braces
    makeStrutBetween(
      `lift_top_brace_${tag}`,
      [px - sgn * 0.04 * S, L.frameH - 0.56 * S, L.postZ],
      [px - sgn * 0.42 * S, L.frameH - 0.16 * S, L.postZ],
      [0.042 * S, 0.042 * S], matWoodDark, { embed: 0.03 * S, parent: animGroup }
    );

    // Rear diagonal support struts tying gantry to rear counterweight shaft
    makeStrutBetween(
      `lift_rear_strut_${tag}`,
      [px, L.plinthH + 0.24 * S, L.postZ],
      [sgn * L.cwPostX, L.plinthH + 0.74 * S, L.cwZ],
      [0.036 * S, 0.036 * S], matWoodDark, { embed: 0.03 * S, parent: animGroup }
    );

    // Upper gantry post lanterns (focal night glow)
    const bracketY = L.frameH - 0.64 * S;
    makeStrutBetween(
      `lift_lantern_arm_${tag}`,
      [px, bracketY, L.postZ + 0.06 * S],
      [px, bracketY + 0.04 * S, L.postZ + 0.26 * S],
      [0.018 * S, 0.016 * S], matIron, { embed: 0.02 * S, parent: animGroup }
    );
    const lCap = makeMesh(`lift_lantern_cap_${tag}`, makeLatheProfile([
      [0, 0], [0.08 * S, 0], [0.06 * S, 0.04 * S], [0.02 * S, 0.06 * S], [0, 0.06 * S]
    ], 8), matIron);
    lCap.position.set(px, bracketY - 0.03 * S, L.postZ + 0.26 * S);
    animGroup.add(lCap);

    const lGlass = makeMesh(`lift_lantern_glass_${tag}`, makeRoundedBox(0.11 * S, 0.14 * S, 0.11 * S, 0.018 * S, 1, 2.5), matGlass, false);
    lGlass.position.set(px, bracketY - 0.10 * S, L.postZ + 0.26 * S);
    animGroup.add(lGlass);

    const lCore = makeMesh(`lift_lantern_ember_${tag}`, bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.038 * S, 0))), matGlow, false);
    lCore.position.set(px, bracketY - 0.10 * S, L.postZ + 0.26 * S);
    animGroup.add(lCore);

    const lBase = makeMesh(`lift_lantern_base_${tag}`, makeRoundedBox(0.12 * S, 0.03 * S, 0.12 * S, 0.008 * S, 1, 2.5), matIron);
    lBase.position.set(px, bracketY - 0.18 * S, L.postZ + 0.26 * S);
    animGroup.add(lBase);
  }
  postGeo.dispose(); shoeGeo.dispose(); collarGeo.dispose(); rivetGeo.dispose();

  // Rear counterweight guide rails & rear posts
  const railGeo = makeRoundedBox(0.065 * S, mainPostH, 0.065 * S, 0.010 * S, 1, 2.6);
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const rPost = markNamedPart(makeMesh(`lift_cw_rail_${tag}`, railGeo, matIron));
    rPost.position.set(sgn * L.cwPostX, L.plinthH + mainPostH * 0.5, L.cwZ);
    animGroup.add(rPost);
  }
  railGeo.dispose();

  // Overhead Crossbeam & Twin Longitudinal Hoist Beams
  const headerGeo = makeRoundedBox(L.postX * 2 + 0.42 * S, 0.20 * S, 0.24 * S, 0.020 * S, 2, smoothVal);
  const headerBeam = markNamedPart(makeMesh('lift_header_beam', headerGeo, matWoodDark));
  headerBeam.position.set(0, L.frameH - 0.10 * S, L.postZ);
  animGroup.add(headerBeam);
  headerGeo.dispose();

  const hoistRailGeo = makeRoundedBox(0.11 * S, 0.15 * S, 1.06 * S, 0.014 * S, 2, 2.5);
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const hBeam = makeMesh(`lift_hoist_rail_${tag}`, hoistRailGeo, matWood);
    hBeam.position.set(sgn * 0.20 * S, L.frameH - 0.18 * S, -0.22 * S);
    animGroup.add(hBeam);
  }
  hoistRailGeo.dispose();

  const rearCapGeo = makeRoundedBox(L.cwPostX * 2 + 0.24 * S, 0.14 * S, 0.16 * S, 0.014 * S, 1, 2.5);
  const rearCap = makeMesh('lift_rear_cap_beam', rearCapGeo, matWoodDark);
  rearCap.position.set(0, L.frameH - 0.14 * S, L.cwZ);
  animGroup.add(rearCap);
  rearCapGeo.dispose();

  const capPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.04 * S, 0.48 * S, 0.010 * S, 1, 2.6));
  const capPlate = makeMesh('lift_crown_iron_cap', capPlateGeo, matIron);
  capPlate.position.set(0, L.frameH + 0.018 * S, L.postZ);
  animGroup.add(capPlate);
  capPlateGeo.dispose();

  // 3. Overhead Spoked Pulley Wheel (pulley_wheel_pivot) & Rear Guide Sheave
  const pulleyPivot = markNamedPart(mountPivotAtLocal('pulley_wheel_pivot', animGroup, [0, L.pulleyY, L.pulleyZ], {
    role: 'pulley_wheel',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-360, 360] },
    defaultOpenRatio: liftHeight
  }));
  const pulleyOffset = makeOffsetGroup(pulleyPivot, 'pulley_spin_offset', { rot: [liftHeight * Math.PI * 2.2, 0, 0] });

  const sheaveGeo = makeLatheProfile([
    [0.09 * S, -0.065 * S], [L.rPulley, -0.065 * S], [L.rPulley, -0.036 * S],
    [L.rPulley * 0.86, 0], [L.rPulley, 0.036 * S], [L.rPulley, 0.065 * S],
    [0.09 * S, 0.065 * S]
  ], 20);
  sheaveGeo.rotateZ(-Math.PI * 0.5);
  pulleyOffset.add(markNamedPart(makeMesh('lift_main_pulley', sheaveGeo, matPulleyWheel)));
  sheaveGeo.dispose();

  const hubGeo = makeLatheProfile([[0, -0.10 * S], [0.095 * S, -0.10 * S], [0.095 * S, 0.10 * S], [0, 0.10 * S]], 12);
  hubGeo.rotateZ(-Math.PI * 0.5);
  pulleyOffset.add(makeMesh('lift_pulley_hub', hubGeo, matBrass));
  hubGeo.dispose();

  const spokeGeo = makeRoundedBox(0.036 * S, L.rPulley * 1.66, 0.038 * S, 0.008 * S, 1, 2.5);
  for (let i = 0; i < 3; i++) {
    const sp = makeMesh(`lift_pulley_spoke_${i + 1}`, spokeGeo, matPulleyWheel);
    sp.rotation.x = (i * Math.PI) / 3;
    pulleyOffset.add(sp);
  }
  spokeGeo.dispose();

  // Static axle shaft holding main pulley between hoist rails
  makeStrutBetween('lift_pulley_axle', [-0.26 * S, L.pulleyY, L.pulleyZ], [0.26 * S, L.pulleyY, L.pulleyZ], [0.034 * S, 0.034 * S], matIron, { embed: 0.01 * S, parent: animGroup });

  // Rear guide sheave
  const rearSheaveY = L.pulleyY - 0.04 * S;
  const rearSheaveGeo = makeLatheProfile([
    [0, -0.05 * S], [L.rRearPulley, -0.05 * S], [L.rRearPulley * 0.84, 0], [L.rRearPulley, 0.05 * S], [0, 0.05 * S]
  ], 16);
  rearSheaveGeo.rotateZ(-Math.PI * 0.5);
  const rearSheave = markNamedPart(makeMesh('lift_rear_sheave', rearSheaveGeo, matIron));
  rearSheave.position.set(0, rearSheaveY, L.cwZ);
  animGroup.add(rearSheave);
  rearSheaveGeo.dispose();
  makeStrutBetween('lift_rear_axle', [-0.26 * S, rearSheaveY, L.cwZ], [0.26 * S, rearSheaveY, L.cwZ], [0.026 * S, 0.026 * S], matBrass, { embed: 0.01 * S, parent: animGroup });

  // Top horizontal hoist cable spanning main pulley to rear sheave
  makeStrutBetween(
    'lift_cable_top_span',
    [0, L.pulleyY + L.rPulley * 0.88, L.pulleyZ],
    [0, rearSheaveY + L.rRearPulley * 0.88, L.cwZ],
    [0.018 * S, 0.018 * S], matIron, { embed: 0.02 * S, parent: animGroup }
  );

  // 4. Prismatic Lift Platform Assembly (lift_platform_pivot)
  const liftPlatformPivot = markNamedPart(mountPivotAtLocal('lift_platform_pivot', animGroup, [0, L.deckRestY, L.deckZ], {
    role: 'lift_platform',
    kind: 'prismatic_slide',
    order: 'XYZ',
    axes: ['y'],
    limitsMeters: { y: [0, L.travelH] },
    defaultOpenRatio: liftHeight
  }));
  const liftOffset = makeOffsetGroup(liftPlatformPivot, 'lift_platform_offset', { pos: [0, liftHeight * L.travelH, 0] });

  const deckGeo = makeRoundedBox(L.deckW, L.deckH, L.deckD, 0.016 * S, 2, smoothVal);
  const liftDeck = markNamedPart(makeMesh('lift_platform_deck', deckGeo, matWood));
  liftOffset.add(liftDeck);
  deckGeo.dispose();

  // Iron perimeter frame rails around deck (protruding cleanly to avoid Z-fighting)
  const frameXGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.deckW + 0.036 * S, L.deckH * 0.72, 0.038 * S, 0.008 * S, 1, 2.6));
  for (const sz of [-1, 1]) {
    const fRail = makeMesh(`lift_deck_trim_${sz > 0 ? 'f' : 'b'}`, frameXGeo, matIron);
    fRail.position.set(0, 0, sz * (L.deckD * 0.5 + 0.010 * S));
    liftOffset.add(fRail);
  }
  frameXGeo.dispose();

  const frameZGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, L.deckH * 0.72, L.deckD + 0.020 * S, 0.008 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    const sRail = makeMesh(`lift_deck_trim_${sx > 0 ? 'l' : 'r'}`, frameZGeo, matIron);
    sRail.position.set(sx * (L.deckW * 0.5 + 0.010 * S), 0, 0);
    liftOffset.add(sRail);
  }
  frameZGeo.dispose();

  // Forged iron hoist arch yoke rising above deck
  const archPts = [
    [-L.deckW * 0.48, 0.02 * S, 0],
    [-L.deckW * 0.48, L.yokeH * 0.72, 0],
    [-L.deckW * 0.28, L.yokeH * 0.96, 0],
    [0, L.yokeH, 0],
    [L.deckW * 0.28, L.yokeH * 0.96, 0],
    [L.deckW * 0.48, L.yokeH * 0.72, 0],
    [L.deckW * 0.48, 0.02 * S, 0]
  ];
  const yokeGeo = makeTaperedTube(archPts, 0.034 * S, 18, 8, { profile: 'rect', aspect: 1.25 });
  liftOffset.add(markNamedPart(makeMesh('lift_hoist_yoke', yokeGeo, matIron)));
  yokeGeo.dispose();

  const clevisGeo = new THREE.TorusGeometry(0.065 * S, 0.018 * S, 8, 14);
  const clevis = makeMesh('lift_yoke_clevis', clevisGeo, matBrass);
  clevis.position.set(0, L.yokeH + 0.055 * S, 0);
  liftOffset.add(clevis);
  clevisGeo.dispose();

  // Optional Safety Cage Railings (structure knob)
  if (L.hasSafetyCage) {
    const railH = 0.78 * S;
    const postCageGeo = makeRoundedBox(0.038 * S, railH, 0.038 * S, 0.008 * S, 1, 2.5);
    const cornerCoords = [
      ['fl', L.deckW * 0.46, L.deckD * 0.44],
      ['fr', -L.deckW * 0.46, L.deckD * 0.44],
      ['bl', L.deckW * 0.46, -L.deckD * 0.44],
      ['br', -L.deckW * 0.46, -L.deckD * 0.44]
    ];
    for (const [cTag, cx, cz] of cornerCoords) {
      const cp = makeMesh(`lift_cage_post_${cTag}`, postCageGeo, matIron);
      cp.position.set(cx, L.deckH * 0.5 + railH * 0.5 - 0.01 * S, cz);
      liftOffset.add(cp);
    }
    postCageGeo.dispose();

    const sideBarGeo = makeRoundedBox(0.026 * S, 0.034 * S, L.deckD * 0.88, 0.006 * S, 1, 2.5);
    const rearBarGeo = makeRoundedBox(L.deckW * 0.92, 0.034 * S, 0.026 * S, 0.006 * S, 1, 2.5);
    for (const [ri, ry] of [[1, 0.42 * S], [2, railH - 0.02 * S]]) {
      for (const sx of [-1, 1]) {
        const sb = makeMesh(`lift_cage_side_${sx > 0 ? 'l' : 'r'}_${ri}`, sideBarGeo, matBrass);
        sb.position.set(sx * L.deckW * 0.46, L.deckH * 0.5 + ry, 0);
        liftOffset.add(sb);
      }
      const rb = makeMesh(`lift_cage_rear_${ri}`, rearBarGeo, matBrass);
      rb.position.set(0, L.deckH * 0.5 + ry, -L.deckD * 0.44);
      liftOffset.add(rb);
    }
    sideBarGeo.dispose();
    rearBarGeo.dispose();
  }

  // Deck Stencil Decal (top-down readability)
  const matDeckDecal = makeCanvasDecal('mat_lift_deck_stencil', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2818';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#F2D08A';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('MAX 400 KG', w * 0.5, h * 0.5, w - 36);
  }, { width: 256, height: 96, roughness: 0.55, metalness: 0.10 });
  mountSurfaceDecal('lift_deck_weight_plate', liftDeck, matDeckDecal, [0.42 * S, 0.16 * S], {
    face: '+y',
    offsetUV: [0, -0.26 * S],
    surfaceOffset: 0.0045 * S,
    parent: liftOffset
  });

  // Dynamic Front Hoist Chain connecting main pulley down to lift clevis
  const currentDeckY = L.deckRestY + liftHeight * L.travelH;
  const frontCableTopY = L.pulleyY;
  const frontCableBotY = currentDeckY + L.yokeH + 0.06 * S;
  makeStrutBetween(
    'lift_cable_front_drop',
    [0, frontCableTopY, L.deckZ],
    [0, frontCableBotY, L.deckZ],
    [0.018 * S, 0.018 * S], matIron, { embed: 0.02 * S, parent: animGroup }
  );

  // 5. Coupled Prismatic Stone Counterweight (counterweight_pivot)
  const counterweightPivot = markNamedPart(mountPivotAtLocal('counterweight_pivot', animGroup, [0, L.cwTopCenterY, L.cwZ], {
    role: 'counterweight_slide',
    kind: 'prismatic_slide',
    order: 'XYZ',
    axes: ['y'],
    limitsMeters: { y: [-L.travelH, 0] },
    defaultOpenRatio: liftHeight
  }));
  const cwOffset = makeOffsetGroup(counterweightPivot, 'counterweight_offset', { pos: [0, -liftHeight * L.travelH, 0] });

  const cwGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cwW, L.cwH, L.cwD, 0.026 * S, 2, 2.35));
  const cwBlock = markNamedPart(makeMesh('lift_counterweight_block', cwGeo, matStoneDark));
  cwOffset.add(cwBlock);
  cwGeo.dispose();

  const cwStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cwW + 0.032 * S, 0.06 * S, L.cwD + 0.032 * S, 0.010 * S, 1, 2.6));
  for (const [si, sy] of [[1, -L.cwH * 0.28], [2, L.cwH * 0.28]]) {
    const strap = makeMesh(`lift_cw_strap_${si}`, cwStrapGeo, matIron);
    strap.position.set(0, sy, 0);
    cwOffset.add(strap);
  }
  cwStrapGeo.dispose();

  const cwShoeGeo = makeRoundedBox(0.08 * S, 0.14 * S, 0.11 * S, 0.012 * S, 1, 2.5);
  for (const sx of [-1, 1]) {
    const shoe = makeMesh(`lift_cw_guide_${sx > 0 ? 'l' : 'r'}`, cwShoeGeo, matBrass);
    shoe.position.set(sx * (L.cwPostX - 0.03 * S), 0, 0);
    cwOffset.add(shoe);
  }
  cwShoeGeo.dispose();

  const cwRing = makeMesh('lift_cw_lifting_ring', new THREE.TorusGeometry(0.06 * S, 0.016 * S, 8, 14), matBrass);
  cwRing.position.set(0, L.cwH * 0.5 + 0.045 * S, 0);
  cwOffset.add(cwRing);

  // Back-3/4 Counterweight Rune Plaque
  const matCwDecal = makeCanvasDecal('mat_lift_cw_plaque', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#262B34';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#C99846';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E8EDF5';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('WEIGHT IV', w * 0.5, h * 0.5, w - 32);
  }, { width: 256, height: 112, roughness: 0.42, metalness: 0.22 });
  mountSurfaceDecal('lift_cw_rear_plaque', cwBlock, matCwDecal, [0.34 * S, 0.15 * S], {
    face: '-z',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    parent: cwOffset
  });

  // Dynamic Rear Hoist Chain connecting rear sheave down to counterweight ring
  const currentCwCenterY = L.cwTopCenterY - liftHeight * L.travelH;
  const rearCableBotY = currentCwCenterY + L.cwH * 0.5 + 0.05 * S;
  makeStrutBetween(
    'lift_cable_rear_drop',
    [0, rearSheaveY, L.cwZ],
    [0, rearCableBotY, L.cwZ],
    [0.018 * S, 0.018 * S], matIron, { embed: 0.02 * S, parent: animGroup }
  );

  // 6. Asymmetric Brake Lever Control Pedestal (lever_pivot — hinge_mechanism baseline lock)
  const pedGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.26 * S, 0.60 * S, 0.30 * S, 0.020 * S, 2, 2.5));
  const leverPedestal = markNamedPart(makeMesh('lift_lever_pedestal', pedGeo, matIron));
  leverPedestal.position.set(L.leverX, L.plinthH + 0.29 * S, L.leverZ);
  animGroup.add(leverPedestal);
  pedGeo.dispose();

  const pedPlinth = makeMesh('lift_lever_plinth', makeRoundedBox(0.34 * S, L.plinthH, 0.38 * S, 0.020 * S, 1, 2.5), matStone);
  pedPlinth.position.set(L.leverX, L.plinthH * 0.5, L.leverZ);
  animGroup.add(pedPlinth);

  makeStrutBetween(
    'lift_pedestal_conduit',
    [L.leverX + 0.10 * S, L.plinthH + 0.36 * S, L.leverZ - 0.06 * S],
    [-L.postX, L.plinthH + 0.36 * S, L.postZ],
    [0.026 * S, 0.026 * S], matBrass, { embed: 0.02 * S, parent: animGroup }
  );

  const matLeverSign = makeCanvasDecal('mat_lift_lever_sign', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E232B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('HOIST', w * 0.5, h * 0.5, w - 32);
  }, {
    width: 192, height: 96, roughness: 0.34, metalness: 0.15,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.10
  });
  mountSurfaceDecal('lift_lever_placard', leverPedestal, matLeverSign, [0.18 * S, 0.09 * S], {
    face: '+z',
    offsetUV: [0, 0.08 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.leverX, L.leverPivotY, L.leverZ], {
    role: 'brake_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-40, 40] },
    defaultOpenRatio: liftHeight
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_handle_offset', { rot: [(liftHeight - 0.5) * 1.15, 0, 0] });

  const leverArmGeo = makeLatheProfile([
    [0, -0.02 * S], [0.026 * S, -0.02 * S], [0.020 * S, 0.36 * S], [0.032 * S, 0.38 * S], [0, 0.38 * S]
  ], 10);
  leverOffset.add(markNamedPart(makeMesh('lift_lever_arm', leverArmGeo, matBrass)));
  leverArmGeo.dispose();

  const leverKnob = makeMesh('lift_lever_rune_orb', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.056 * S, 0))), matGlow, false);
  leverKnob.position.set(0, 0.42 * S, 0);
  leverOffset.add(leverKnob);

  // 7. Sockets & Analytical Colliders
  addSocket('interior_socket', liftOffset, [0, L.deckH * 0.5 + 0.01 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', liftOffset, [L.deckW * 0.32, L.deckH * 0.5 + 0.01 * S, L.deckD * 0.30], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('top_stack', animGroup, [0, L.frameH + 0.04 * S, L.postZ], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(plinthMesh, { name: 'col_lift_plinth', type: 'box', parentNode: animGroup, layer: 'prop' });
  addAutoCollider(liftDeck, { name: 'col_lift_deck', type: 'box', parentNode: liftOffset, layer: 'prop' });
  addAutoCollider(cwBlock, { name: 'col_counterweight', type: 'box', parentNode: cwOffset, layer: 'prop' });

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