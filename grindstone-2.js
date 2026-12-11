// Asset: grindstone | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Blueprint: Stylized vinyl_chibi blacksmith foot-pedal & hand-crank grindstone station with hollow water trough, rotary whetstone wheel, tool rack, and glowing forged ember bucket.

export const meta = {
  id: 'grindstone',
  name: 'Grindstone',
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
  affordances: ['placeable_floor', 'interactive_station', 'crafting_station', 'customizable_colorway'],
  sceneTags: ['grindstone', 'whetstone', 'blacksmith', 'forge', 'crafting', 'workshop', 'medieval', 'tool'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Water trough basin socket for cooling effects or small immersed items',
    top_stack: 'Top grinding contact point on the whetstone rim for sparks or weapon sharpening placement',
    slot_1: 'Front tool rest bar socket for resting a blade or dagger',
    slot_2: 'Side bucket/rack socket for tongs, hammers, or quenching pickups'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'forge_oak',
      options: ['forge_oak', 'dwarven_brass', 'arcane_obsidian']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    wheelDiameter: {
      type: 'number',
      group: 'proportion',
      default: 0.76,
      min: 0.62,
      max: 0.90,
      step: 0.04
    },
    hasWaterBucket: {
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
      max: 1.3,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Blacksmith Oak Grindstone',
      values: { colorway: 'forge_oak', accentColor: '', wheelDiameter: 0.76, hasWaterBucket: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Field Whetstone',
      values: { colorway: 'forge_oak', accentColor: '', wheelDiameter: 0.62, hasWaterBucket: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Dwarven Master Wheel',
      values: { colorway: 'dwarven_brass', accentColor: '', wheelDiameter: 0.90, hasWaterBucket: true, openAmount: 0.5, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Arcane Runed Forge Wheel',
      values: { colorway: 'arcane_obsidian', accentColor: '#FF9E2C', wheelDiameter: 0.78, hasWaterBucket: true, openAmount: 0.6, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Gilded Guild Sharpening Rig',
      values: { colorway: 'dwarven_brass', accentColor: '#00E5FF', wheelDiameter: 0.84, hasWaterBucket: false, openAmount: 0.3, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'blacksmith_iron_anvil',
    'forge_bellows_station',
    'quenching_water_barrel',
    'medieval_tool_rack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeLatheProfile, makeBeveledExtrude, makeTaperedTube, makeStrutBetween,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, inferSpatialPropRoleProfile,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['forge_oak', 'dwarven_brass', 'arcane_obsidian'], 'forge_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const wheelDiameter = clamp(options.wheelDiameter, 0.62, 0.90, 0.76);
  const hasWaterBucket = options.hasWaterBucket !== undefined ? Boolean(options.hasWaterBucket) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.8, 1.3, 1.0);

  setAppliedOptions({
    colorway, accentColor, wheelDiameter, hasWaterBucket, openAmount, nightMode, scale: scaleVal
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
    forge_oak: {
      wood: '#8C5B36',
      woodDark: '#5E3B22',
      stone: '#8B939E',
      stoneRim: '#A4AEBA',
      iron: '#3A414A',
      brass: '#D4A24C',
      leather: '#5A3A22',
      water: '#4EA8DE',
      glow: '#FF9E2C'
    },
    dwarven_brass: {
      wood: '#6E4726',
      woodDark: '#4A2E18',
      stone: '#7A828E',
      stoneRim: '#959FA8',
      iron: '#2E343D',
      brass: '#E6B44C',
      leather: '#6B3E26',
      water: '#56CFE1',
      glow: '#FFCA3A'
    },
    arcane_obsidian: {
      wood: '#453832',
      woodDark: '#2C2320',
      stone: '#525964',
      stoneRim: '#6C7582',
      iron: '#252930',
      brass: '#9EADC0',
      leather: '#3E2A35',
      water: '#00E5FF',
      glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.forge_oak;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const rWheel = (wheelDiameter * 0.5) * S;
  const wheelThick = 0.19 * S;
  const frameHalfX = wheelThick * 0.5 + 0.075 * S;
  const beamThick = 0.095 * S;
  const beamH = 0.105 * S;
  const frameLenZ = Math.max(0.98 * S, rWheel * 2.28);
  const legW = 0.092 * S;
  const legD = 0.098 * S;
  const legTopY = 0.68 * S;
  const legSpreadZ = frameLenZ * 0.42;
  const axleY = legTopY + 0.095 * S;
  const troughW = wheelThick + 0.09 * S;
  const troughH = 0.24 * S;
  const troughD = rWheel * 1.92;
  const troughY = axleY - rWheel * 0.62;
  const restBarZ = rWheel + 0.085 * S;
  const bucketX = -(frameHalfX + 0.26 * S);
  const bucketZ = 0.14 * S;
  const rBucket = 0.145 * S;
  const bucketH = 0.27 * S;

  const L = strictLayout({
    S,
    rWheel,
    wheelThick,
    frameHalfX,
    beamThick,
    beamH,
    frameLenZ,
    legW,
    legD,
    legTopY,
    legSpreadZ,
    axleY,
    troughW,
    troughH,
    troughD,
    troughY,
    restBarZ,
    bucketX,
    bucketZ,
    rBucket,
    bucketH,
    hasWaterBucket,
    openAmount,
    smoothness: roleProfile.smoothness
  });

  const matWood = makeMat('mat_grind_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.74,
    metalness: 0.03,
    weathering: 'subtle'
  });
  const matWoodDark = makeMat('mat_grind_wood_dark', 'wood_natural', {
    color: pal.woodDark,
    roughness: 0.78,
    metalness: 0.03
  });
  const matStone = makeMat('mat_grind_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.88,
    metalness: 0.04,
    aoAxis: 'radial_x',
    weathering: 'subtle'
  });
  const matStoneRim = makeMat('mat_grind_stone_rim', 'stone_mineral', {
    color: pal.stoneRim,
    roughness: 0.82,
    metalness: 0.05,
    aoAxis: 'radial_x'
  });
  const matIron = makeMat('mat_grind_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.36,
    metalness: 0.54,
    hdrMetalness: 0.86
  });
  const matIronSpin = makeMat('mat_grind_iron_spin', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.56,
    hdrMetalness: 0.88,
    aoAxis: 'radial_x'
  });
  const matBrass = makeMat('mat_grind_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matBrassSpin = makeMat('mat_grind_brass_spin', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92,
    aoAxis: 'radial_x'
  });
  const matLeather = makeMat('mat_grind_leather', 'cloth_accent', {
    color: pal.leather,
    roughness: 0.70,
    metalness: 0.04,
    microKind: 'leather'
  });
  const matWater = makeMat('mat_grind_water', 'glass_clear', {
    color: pal.water,
    roughness: 0.14,
    metalness: 0.12,
    surfaceFinish: 'glossy'
  });
  const matGlow = makeMat('mat_grind_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.24,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.forge_oak;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_grind_wood) matByName.mat_grind_wood.color.set(p.wood);
    if (matByName.mat_grind_wood_dark) matByName.mat_grind_wood_dark.color.set(p.woodDark);
    if (matByName.mat_grind_stone) matByName.mat_grind_stone.color.set(p.stone);
    if (matByName.mat_grind_stone_rim) matByName.mat_grind_stone_rim.color.set(p.stoneRim);
    if (matByName.mat_grind_iron) matByName.mat_grind_iron.color.set(p.iron);
    if (matByName.mat_grind_iron_spin) matByName.mat_grind_iron_spin.color.set(p.iron);
    if (matByName.mat_grind_brass) matByName.mat_grind_brass.color.set(p.brass);
    if (matByName.mat_grind_brass_spin) matByName.mat_grind_brass_spin.color.set(p.brass);
    if (matByName.mat_grind_leather) matByName.mat_grind_leather.color.set(p.leather);
    if (matByName.mat_grind_water) matByName.mat_grind_water.color.set(p.water);
    if (matByName.mat_grind_glow) {
      matByName.mat_grind_glow.color.set(gHex);
      setDayEmissive(matByName.mat_grind_glow, gHex, 0.24);
      setNightEmissive(matByName.mat_grind_glow, gHex, 1.45);
    }
  });

  // 1. Timber A-Frame Legs & Iron Foot Shoes (4 legs)
  const footShoeH = 0.048 * S;
  const footShoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.legW + 0.024 * S, footShoeH, L.legD + 0.028 * S, 0.012 * S, 2, 2.6));
  const sideBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.beamThick, L.beamH, L.frameLenZ, 0.020 * S, 2, 2.45));
  const pillowBlockGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.beamThick + 0.026 * S, 0.088 * S, 0.16 * S, 0.016 * S, 2, 2.55));
  const boltGeo = makeRoundedBox(0.028 * S, 0.028 * S, 0.028 * S, 0.006 * S, 1, 2.5);

  for (const [sIdx, sx] of [-1, 1].entries()) {
    const sideTag = sx > 0 ? 'l' : 'r';
    const xBeam = sx * L.frameHalfX;

    // Upper horizontal timber rail
    const beam = markNamedPart(makeMesh(`grind_side_beam_${sideTag}`, sideBeamGeo, matWood));
    beam.position.set(xBeam, L.legTopY, 0);
    animGroup.add(beam);

    // Iron axle pillow bearing block mounted atop side rail
    const bearing = makeMesh(`grind_bearing_block_${sideTag}`, pillowBlockGeo, matIron);
    bearing.position.set(xBeam, L.legTopY + L.beamH * 0.5 + 0.032 * S, 0);
    animGroup.add(bearing);

    // Brass oil cup on top of bearing cap
    const oilCup = makeMesh(`grind_bearing_cup_${sideTag}`, makeLatheProfile([
      [0, 0],
      [0.022 * S, 0],
      [0.026 * S, 0.028 * S],
      [0.018 * S, 0.038 * S],
      [0, 0.038 * S]
    ], 10), matBrass);
    oilCup.position.set(xBeam, L.legTopY + L.beamH * 0.5 + 0.070 * S, 0);
    animGroup.add(oilCup);

    for (const [zIdx, sz] of [-1, 1].entries()) {
      const zTag = sz > 0 ? 'f' : 'b';
      const footX = xBeam + sx * 0.032 * S;
      const footZ = sz * L.legSpreadZ;
      const topZ = sz * (L.legSpreadZ * 0.72);

      // Iron floor shoe planted flat at y = 0
      const shoe = makeMesh(`grind_foot_shoe_${sideTag}_${zTag}`, footShoeGeo, matIron);
      shoe.position.set(footX, footShoeH * 0.5, footZ);
      animGroup.add(shoe);

      // Sturdy splayed timber leg strut connecting shoe to side beam
      makeStrutBetween(
        `grind_leg_${sideTag}_${zTag}`,
        [footX, footShoeH * 0.75, footZ],
        [xBeam, L.legTopY, topZ],
        [L.legW * 0.52, L.legW * 0.48],
        matWoodDark,
        { embed: 0.022 * S, radialSeg: 8, parent: animGroup }
      );

      // Corner iron bracket bolts on side beam
      const bolt = makeMesh(`grind_beam_bolt_${sIdx}_${zIdx}`, boltGeo, matBrass);
      bolt.position.set(xBeam + sx * (L.beamThick * 0.5 + 0.008 * S), L.legTopY, topZ);
      animGroup.add(bolt);
    }
  }
  footShoeGeo.dispose();
  sideBeamGeo.dispose();
  pillowBlockGeo.dispose();
  boltGeo.dispose();

  // Front & rear cross-stretchers (stepped in Y/Z so zero coplanar faces with side beams)
  const crossSpanX = L.frameHalfX * 2 + L.beamThick * 0.6;
  const crossBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(crossSpanX, 0.078 * S, 0.088 * S, 0.016 * S, 2, 2.45));
  for (const [cIdx, sz] of [-1, 1].entries()) {
    const cross = makeMesh(`grind_cross_beam_${cIdx + 1}`, crossBeamGeo, matWoodDark);
    cross.position.set(0, L.legTopY - 0.018 * S, sz * (L.frameLenZ * 0.43));
    animGroup.add(cross);
  }
  crossBeamGeo.dispose();

  // Lower stretcher rails between front and rear legs
  const lowStretcherGeo = bakeConvexEdgeHighlight(makeRoundedBox(crossSpanX + 0.03 * S, 0.062 * S, 0.068 * S, 0.014 * S, 2, 2.45));
  for (const [lIdx, sz] of [-1, 1].entries()) {
    const lowBar = makeMesh(`grind_low_stretcher_${lIdx + 1}`, lowStretcherGeo, matWood);
    lowBar.position.set(0, 0.22 * S, sz * (L.legSpreadZ * 0.90));
    animGroup.add(lowBar);
  }
  lowStretcherGeo.dispose();

  // 2. Hollow Water Trough Basin under the Grindstone Wheel
  const troughGeo = makeRecessedPanel(
    L.troughW,
    L.troughH,
    L.troughD,
    0.034 * S,
    L.troughH * 0.72,
    0.014 * S,
    { upAxis: '+y' }
  );
  const troughMesh = markNamedPart(makeMesh('grind_water_trough', troughGeo, matWoodDark));
  troughMesh.position.set(0, L.troughY, 0);
  animGroup.add(troughMesh);
  troughGeo.dispose();

  // Cooling water surface inside trough cavity (stepped cleanly below rim)
  const waterGeo = makeRoundedBox(
    L.troughW - 0.076 * S,
    0.045 * S,
    L.troughD - 0.076 * S,
    0.008 * S,
    1,
    2.4
  );
  const waterMesh = makeMesh('grind_trough_water', waterGeo, matWater);
  waterMesh.position.set(0, L.troughY + L.troughH * 0.14, 0);
  animGroup.add(waterMesh);
  waterGeo.dispose();

  // Iron binding straps around the water trough
  const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.troughW + 0.018 * S,
    L.troughH + 0.014 * S,
    0.036 * S,
    0.008 * S,
    1,
    2.6
  ));
  for (const [stIdx, sz] of [-1, 1].entries()) {
    const strap = makeMesh(`grind_trough_strap_${stIdx + 1}`, strapGeo, matIron);
    strap.position.set(0, L.troughY - 0.004 * S, sz * (L.troughD * 0.34));
    animGroup.add(strap);
  }
  strapGeo.dispose();

  // Maker's guild nameplate decal on the right side timber beam (+x face)
  const matGuildPlate = makeCanvasDecal('mat_grind_guild_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2A1D15';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F2C14E';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('IRONFORGE CO.', w * 0.5, h * 0.5, w - 32);
  }, {
    width: 256,
    height: 96,
    roughness: 0.32,
    metalness: 0.35,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.08,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 0.65
  });
  const leftBeamNode = animGroup.getObjectByName('grind_side_beam_l');
  if (leftBeamNode) {
    mountSurfaceDecal('grind_guild_plate_decal', leftBeamNode, matGuildPlate, [0.26 * S, 0.068 * S], {
      face: '+x',
      offsetUV: [0, 0],
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }

  // 3. Front Tool-Rest Bar & Spark Guard (+Z Operator Side)
  const restSupportGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.052 * S, 0.16 * S, 0.010 * S, 1, 2.5));
  for (const [rIdx, sx] of [-1, 1].entries()) {
    const supp = makeMesh(`grind_rest_arm_${rIdx + 1}`, restSupportGeo, matIron);
    supp.position.set(sx * (L.frameHalfX - 0.012 * S), L.legTopY + 0.045 * S, L.restBarZ - 0.05 * S);
    animGroup.add(supp);
  }
  restSupportGeo.dispose();

  const toolRestBar = markNamedPart(makeMesh(
    'grind_tool_rest_bar',
    bakeConvexEdgeHighlight(makeRoundedBox(L.frameHalfX * 2 + 0.04 * S, 0.044 * S, 0.062 * S, 0.010 * S, 2, 2.6)),
    matBrass
  ));
  toolRestBar.position.set(0, L.legTopY + 0.072 * S, L.restBarZ);
  animGroup.add(toolRestBar);

  // glowing sharpening rune / ember strip embedded in the tool rest bar
  const runeStrip = makeMesh(
    'grind_tool_rest_ember',
    makeRoundedBox(L.wheelThick * 0.92, 0.018 * S, 0.024 * S, 0.005 * S, 1, 2.4),
    matGlow,
    false
  );
  runeStrip.position.set(0, L.legTopY + 0.096 * S, L.restBarZ);
  animGroup.add(runeStrip);

  // Leather tool loop & resting blacksmith hammer on the -X side beam (hero asymmetry)
  const holsterLoop = makeMesh(
    'grind_leather_holster',
    makeTaperedTube(
      [
        [-L.frameHalfX - 0.04 * S, L.legTopY - 0.02 * S, -0.22 * S],
        [-L.frameHalfX - 0.08 * S, L.legTopY - 0.02 * S, -0.14 * S],
        [-L.frameHalfX - 0.04 * S, L.legTopY - 0.02 * S, -0.06 * S]
      ],
      0.018 * S,
      10,
      8,
      { profile: 'strap', aspect: 2.2 }
    ),
    matLeather
  );
  animGroup.add(holsterLoop);

  const hammerShaft = makeMesh(
    'grind_side_hammer_shaft',
    makeLatheProfile([
      [0, -0.18 * S],
      [0.016 * S, -0.18 * S],
      [0.019 * S, -0.04 * S],
      [0.015 * S, 0.16 * S],
      [0, 0.16 * S]
    ], 10),
    matWood
  );
  hammerShaft.position.set(-L.frameHalfX - 0.062 * S, L.legTopY - 0.02 * S, -0.14 * S);
  hammerShaft.rotation.z = 0.08;
  animGroup.add(hammerShaft);

  const hammerHead = makeMesh(
    'grind_side_hammer_head',
    bakeConvexEdgeHighlight(makeRoundedBox(0.065 * S, 0.062 * S, 0.135 * S, 0.012 * S, 2, 2.6)),
    matIron
  );
  hammerHead.position.set(-L.frameHalfX - 0.075 * S, L.legTopY + 0.14 * S, -0.14 * S);
  hammerHead.rotation.y = 0.15;
  animGroup.add(hammerHead);

  // 4. Rotary Grindstone Assembly & Hand Crank (`lever_pivot`, Zeroed Rest Pose)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.axleY, 0], {
    role: 'crank_wheel',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-360, 360] },
    defaultOpenRatio: L.openAmount,
    idleMotion: { spinRpm: 20, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
  }));
  const wheelOffset = makeOffsetGroup(leverPivot, 'wheel_spin_offset', {
    rot: [-L.openAmount * Math.PI * 2, 0, 0]
  });

  // Heavy G2 chamfered sandstone grinding wheel (centered at [0,0,0] inside lever_pivot, axis along X)
  const halfT = L.wheelThick * 0.5;
  const bevelT = 0.022 * S;
  const wheelGeo = makeLatheProfile([
    [0, -halfT],
    [L.rWheel - bevelT, -halfT],
    [L.rWheel, -halfT + bevelT],
    [L.rWheel, halfT - bevelT],
    [L.rWheel - bevelT, halfT],
    [0, halfT]
  ], 28);
  wheelGeo.rotateZ(-Math.PI * 0.5);
  const wheelMesh = markNamedPart(makeMesh('grind_stone_wheel', bakeConvexEdgeHighlight(wheelGeo), matStone));
  wheelOffset.add(wheelMesh);

  // Raised outer sharpening band around the wheel perimeter for material contrast
  const rimBandGeo = makeLatheProfile([
    [L.rWheel - 0.018 * S, -halfT * 0.68],
    [L.rWheel + 0.007 * S, -halfT * 0.62],
    [L.rWheel + 0.007 * S, halfT * 0.62],
    [L.rWheel - 0.018 * S, halfT * 0.68]
  ], 28);
  rimBandGeo.rotateZ(-Math.PI * 0.5);
  const rimBandMesh = makeMesh('grind_wheel_rim_band', rimBandGeo, matStoneRim);
  wheelOffset.add(rimBandMesh);

  // Stepped decorative brass & iron side clamping flanges on both sides of the stone
  const flangeGeo = makeLatheProfile([
    [0, -halfT - 0.024 * S],
    [L.rWheel * 0.36, -halfT - 0.024 * S],
    [L.rWheel * 0.42, -halfT - 0.008 * S],
    [L.rWheel * 0.42, halfT + 0.008 * S],
    [L.rWheel * 0.36, halfT + 0.024 * S],
    [0, halfT + 0.024 * S]
  ], 18);
  flangeGeo.rotateZ(-Math.PI * 0.5);
  const flangeMesh = markNamedPart(makeMesh('grind_wheel_hub_flange', flangeGeo, matBrassSpin));
  wheelOffset.add(flangeMesh);

  // Circular artisan mason seal decal mounted on the right face (+x) of the stone wheel
  const matWheelSeal = makeCanvasDecal('mat_grind_wheel_seal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.strokeStyle = '#3A414A';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.41, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 6;
    for (let i = 0; i < 8; i++) {
      const ang = (i * Math.PI) / 4;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(ang) * (w * 0.24), cy + Math.sin(ang) * (h * 0.24));
      ctx2d.lineTo(cx + Math.cos(ang) * (w * 0.38), cy + Math.sin(ang) * (h * 0.38));
      ctx2d.stroke();
    }
  }, {
    width: 256,
    height: 256,
    clipCircle: true,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.20,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.25
  });
  const sealDiameter = L.rWheel * 0.36 * 2 * 0.86;
  mountSurfaceDecal('grind_wheel_seal_decal', flangeMesh, matWheelSeal, [sealDiameter, sealDiameter], {
    face: '+x',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: wheelOffset
  });

  // Main forged iron axle shaft spanning through the wheel & bearings
  const axleHalfLen = L.frameHalfX + 0.115 * S;
  const axleGeo = makeLatheProfile([
    [0, -axleHalfLen],
    [0.032 * S, -axleHalfLen],
    [0.036 * S, -L.frameHalfX],
    [0.036 * S, L.frameHalfX],
    [0.032 * S, axleHalfLen],
    [0, axleHalfLen]
  ], 14);
  axleGeo.rotateZ(-Math.PI * 0.5);
  const axleMesh = markNamedPart(makeMesh('grind_main_axle', axleGeo, matIronSpin));
  wheelOffset.add(axleMesh);

  // Hand crank arm & wooden grip handle on the +X side of the axle
  const crankX = L.frameHalfX + 0.095 * S;
  const crankThrow = 0.22 * S;
  const crankArmGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [
      [-0.038 * S, -0.042 * S],
      [0.038 * S, -0.042 * S],
      [0.028 * S, crankThrow + 0.032 * S],
      [-0.028 * S, crankThrow + 0.032 * S]
    ],
    0.028 * S,
    0.007 * S,
    { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }
  ));
  const crankArm = markNamedPart(makeMesh('grind_crank_arm', crankArmGeo, matIronSpin));
  crankArm.position.set(crankX, 0, 0);
  wheelOffset.add(crankArm);
  crankArmGeo.dispose();

  const handleLen = 0.145 * S;
  const crankHandleGeo = makeLatheProfile([
    [0, 0],
    [0.024 * S, 0],
    [0.034 * S, handleLen * 0.45],
    [0.028 * S, handleLen * 0.88],
    [0.018 * S, handleLen],
    [0, handleLen]
  ], 12);
  crankHandleGeo.rotateZ(-Math.PI * 0.5);
  const crankHandle = markNamedPart(makeMesh('grind_crank_handle', crankHandleGeo, matWood));
  crankHandle.position.set(crankX + 0.012 * S, crankThrow, 0);
  wheelOffset.add(crankHandle);

  const crankCap = makeMesh(
    'grind_crank_cap_nut',
    bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.042 * S, 0.042 * S, 0.008 * S, 1, 2.5)),
    matBrassSpin
  );
  crankCap.position.set(crankX + handleLen + 0.016 * S, crankThrow, 0);
  wheelOffset.add(crankCap);

  // 5. Articulated Foot Treadle Pedal (`pedal_pivot`) on the +Z Operator Side
  const pedalHingeZ = -0.22 * S;
  const pedalPivot = markNamedPart(mountPivotAtLocal('pedal_pivot', animGroup, [0, 0.11 * S, pedalHingeZ], {
    role: 'foot_pedal',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-18, 12] },
    defaultOpenRatio: L.openAmount
  }));
  const pedalTilt = -Math.sin(L.openAmount * Math.PI) * 0.18;
  const pedalOffset = makeOffsetGroup(pedalPivot, 'pedal_step_offset', {
    rot: [pedalTilt, 0, 0]
  });

  const pedalBoardLen = 0.52 * S;
  const pedalBoard = markNamedPart(makeMesh(
    'grind_foot_pedal_board',
    bakeConvexEdgeHighlight(makeRoundedBox(0.15 * S, 0.034 * S, pedalBoardLen, 0.010 * S, 2, 2.5)),
    matWood
  ));
  pedalBoard.position.set(0.06 * S, 0.02 * S, pedalBoardLen * 0.5);
  pedalOffset.add(pedalBoard);

  const pedalPad = makeMesh(
    'grind_foot_pedal_pad',
    bakeConvexEdgeHighlight(makeRoundedBox(0.13 * S, 0.018 * S, 0.18 * S, 0.006 * S, 1, 2.5)),
    matBrass
  );
  pedalPad.position.set(0.06 * S, 0.042 * S, pedalBoardLen - 0.11 * S);
  pedalOffset.add(pedalPad);

  // Iron pitman guide rod alongside the right frame connecting treadle zone to crank housing
  makeStrutBetween(
    'grind_pitman_guide_rod',
    [L.frameHalfX + 0.038 * S, 0.15 * S, pedalHingeZ + 0.18 * S],
    [L.frameHalfX + 0.038 * S, L.legTopY + 0.02 * S, -0.04 * S],
    0.014 * S,
    matIron,
    { embed: 0.018 * S, radialSeg: 8, parent: animGroup }
  );

  // 6. Optional Structure Knob: Quenching Bucket & Glowing Forged Ingots (`hasWaterBucket`)
  if (L.hasWaterBucket) {
    const bucketBodyGeo = makeLatheProfile([
      [0, 0],
      [L.rBucket * 0.84, 0],
      [L.rBucket, L.bucketH],
      [L.rBucket - 0.024 * S, L.bucketH],
      [L.rBucket * 0.84 - 0.022 * S, 0.032 * S],
      [0, 0.032 * S]
    ], 16);
    const bucketMesh = markNamedPart(makeMesh('grind_quench_bucket', bucketBodyGeo, matWoodDark));
    bucketMesh.position.set(L.bucketX, 0, L.bucketZ);
    animGroup.add(bucketMesh);

    // Two iron hoops on the bucket
    const hoopLowGeo = makeLatheProfile([
      [L.rBucket * 0.85, 0.05 * S],
      [L.rBucket * 0.92, 0.05 * S],
      [L.rBucket * 0.94, 0.085 * S],
      [L.rBucket * 0.86, 0.085 * S]
    ], 16);
    const hoopHighGeo = makeLatheProfile([
      [L.rBucket * 0.93, L.bucketH * 0.72],
      [L.rBucket * 1.03, L.bucketH * 0.72],
      [L.rBucket * 1.04, L.bucketH * 0.84],
      [L.rBucket * 0.94, L.bucketH * 0.84]
    ], 16);
    const hoopLow = makeMesh('grind_bucket_hoop_1', hoopLowGeo, matIron);
    const hoopHigh = makeMesh('grind_bucket_hoop_2', hoopHighGeo, matIron);
    hoopLow.position.set(L.bucketX, 0, L.bucketZ);
    hoopHigh.position.set(L.bucketX, 0, L.bucketZ);
    animGroup.add(hoopLow, hoopHigh);

    // Glossy water inside the quenching bucket
    const bucketWaterGeo = makeLatheProfile([
      [0, 0],
      [L.rBucket * 0.84, 0],
      [L.rBucket * 0.84, L.bucketH * 0.78],
      [0, L.bucketH * 0.78]
    ], 14);
    const bucketWater = makeMesh('grind_bucket_water', bucketWaterGeo, matWater);
    bucketWater.position.set(L.bucketX, 0.02 * S, L.bucketZ);
    animGroup.add(bucketWater);

    // Hot glowing forged blade tip / ember crystal emerging from bucket for strong night silhouette
    const emberShardGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.052 * S, {
      wSeg: 8, hSeg: 6, amp: 0.14, freq: 2.5, scaleX: 0.65, scaleY: 1.65, scaleZ: 0.65, seed: 19
    })));
    const emberShard = makeMesh('grind_hot_ingot_ember', emberShardGeo, matGlow, false);
    emberShard.position.set(L.bucketX, L.bucketH * 0.82, L.bucketZ);
    emberShard.rotation.set(0.18, 0.4, -0.14);
    animGroup.add(emberShard);
  }

  // 7. Sockets & Physics Colliders
  addSocket('interior_socket', animGroup, [0, L.troughY + 0.04 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.axleY + L.rWheel, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_impact']
  });
  addSocket('slot_1', animGroup, [0, L.legTopY + 0.105 * S, L.restBarZ], [0, 0, 0], {
    accepts: ['weapon_melee', 'tool', 'prop_small']
  });
  addSocket(
    'slot_2',
    animGroup,
    [L.hasWaterBucket ? L.bucketX : -L.frameHalfX - 0.08 * S, L.hasWaterBucket ? L.bucketH : L.legTopY, L.bucketZ],
    [0, 0, 0],
    { accepts: ['tool', 'pickup', 'prop_small'] }
  );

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