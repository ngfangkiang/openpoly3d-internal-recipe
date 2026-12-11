// Asset: grindstone_pedal_wheel | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Treadle-driven blacksmith grindstone with spinning sandstone wheel, water trough, hinged foot pedal, and optional drip bucket.
// Rig: hinge_mechanism (lever_pivot pedal + autonomous rotor_pivot wheel) | Align: bottom-only | Front: +Z

export const meta = {
  id: 'grindstone_pedal_wheel',
  name: 'Grindstone Pedal Wheel',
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
  affordances: ['placeable_floor', 'crafting_station', 'rotary_wheel', 'pedal_mechanism', 'customizable_colorway'],
  sceneTags: ['grindstone', 'blacksmith', 'forge', 'crafting', 'workshop', 'pedal', 'wheel', 'medieval'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside the water quenching trough beneath the spinning sandstone wheel',
    top_stack: 'Rear wooden tool shelf for stacking whetstones, oil cans, or small workshop tools',
    slot_1: 'Front iron sharpening tool rest for positioning blades or axes against the wheel'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'forge_oak',
      options: ['forge_oak', 'dwarf_granite', 'artisan_walnut']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    wheelRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.34,
      min: 0.26,
      max: 0.42,
      step: 0.02
    },
    hasDripBucket: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    pedalPress: {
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
      label: 'Forge Oak Treadle Grindstone',
      values: { colorway: 'forge_oak', accentColor: '', wheelRadius: 0.34, hasDripBucket: true, pedalPress: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Bench Grindstone',
      values: { colorway: 'artisan_walnut', accentColor: '', wheelRadius: 0.26, hasDripBucket: false, pedalPress: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Heavy Dwarven Sharpening Wheel',
      values: { colorway: 'dwarf_granite', accentColor: '', wheelRadius: 0.42, hasDripBucket: true, pedalPress: 0.5, nightMode: false, scale: 1.2 }
    },
    night_or_state: {
      label: 'Night Forge Lantern Station',
      values: { colorway: 'dwarf_granite', accentColor: '#FF9E2C', wheelRadius: 0.36, hasDripBucket: true, pedalPress: 0.3, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Frame Workshop Wheel',
      values: { colorway: 'artisan_walnut', accentColor: '#00E5FF', wheelRadius: 0.38, hasDripBucket: false, pedalPress: 0.7, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'blacksmith_quenching_barrel',
    'forged_iron_anvil_block',
    'wooden_weapon_rack',
    'coal_bellows_hearth'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    makeBeveledExtrude, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    inferSpatialPropRoleProfile,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['forge_oak', 'dwarf_granite', 'artisan_walnut'], 'forge_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const wheelRadius = clamp(options.wheelRadius, 0.26, 0.42, 0.34);
  const hasDripBucket = options.hasDripBucket !== undefined ? Boolean(options.hasDripBucket) : true;
  const pedalPress = clamp(options.pedalPress, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, wheelRadius, hasDripBucket, pedalPress, nightMode, scale: scaleVal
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
    forge_oak:      { wood: '#9C6B3F', woodDark: '#6E4726', stone: '#9EA4AE', iron: '#3A414A', brass: '#D4A24C', water: '#4CA8C8', cloth: '#B84A39', glow: '#FF9E2C' },
    dwarf_granite:  { wood: '#6F543E', woodDark: '#4A3628', stone: '#7C8591', iron: '#2F3640', brass: '#E2B454', water: '#3C94B8', cloth: '#2F6FD6', glow: '#FF9E2C' },
    artisan_walnut: { wood: '#7E4E2D', woodDark: '#52301A', stone: '#B6AA96', iron: '#434B56', brass: '#D9A74A', water: '#58B6C6', cloth: '#3B8C5A', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.forge_oak;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const rWheel = wheelRadius * S;
  const wheelW = 0.155 * S;
  const axleY = rWheel + 0.40 * S;
  const axleZ = 0.02 * S;
  const troughTopY = 0.51 * S;
  const troughH = 0.20 * S;
  const troughW = wheelW + 0.15 * S;
  const troughD = rWheel * 1.92 + 0.14 * S;
  const topFrameHalfX = troughW * 0.5 + 0.055 * S;
  const botFrameHalfX = topFrameHalfX + 0.105 * S;
  const topFrameHalfZ = troughD * 0.5 + 0.06 * S;
  const botFrameHalfZ = topFrameHalfZ + 0.095 * S;
  const railY = axleY - 0.055 * S;
  const pedalHingeY = 0.145 * S;
  const pedalHingeZ = -botFrameHalfZ * 0.72;
  const pedalLen = botFrameHalfZ * 1.52;
  const crankX = -(topFrameHalfX + 0.115 * S);
  const crankThrow = 0.095 * S;
  const sm = clamp(roleProfile.smoothness, 2.2, 2.6, 2.45);

  const L = strictLayout({
    S, rWheel, wheelW, axleY, axleZ,
    troughTopY, troughH, troughW, troughD,
    topFrameHalfX, botFrameHalfX, topFrameHalfZ, botFrameHalfZ,
    railY, pedalHingeY, pedalHingeZ, pedalLen,
    crankX, crankThrow, sm
  });

  const matWood = makeMat('mat_grind_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.03, microKind: 'wood', weathering: 'subtle'
  });
  const matWoodDark = makeMat('mat_grind_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.78, metalness: 0.03, microKind: 'wood', weathering: 'subtle'
  });
  const matStone = makeMat('mat_grind_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, aoAxis: 'radial_x', microKind: 'stone', weathering: 'subtle'
  });
  const matIron = makeMat('mat_grind_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.36, metalness: 0.54, hdrMetalness: 0.86
  });
  const matHubIron = makeMat('mat_grind_hub_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.32, metalness: 0.56, hdrMetalness: 0.88, aoAxis: 'radial_x'
  });
  const matBrass = makeMat('mat_grind_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matWater = makeMat('mat_grind_water', 'glass_clear', {
    color: pal.water, roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.78, depthWrite: false
  });
  const matCloth = makeMat('mat_grind_cloth', 'cloth_accent', {
    color: pal.cloth, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matGlow = makeMat('mat_grind_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.forge_oak;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_grind_wood) matByName.mat_grind_wood.color.set(p.wood);
    if (matByName.mat_grind_wood_dark) matByName.mat_grind_wood_dark.color.set(p.woodDark);
    if (matByName.mat_grind_stone) matByName.mat_grind_stone.color.set(p.stone);
    if (matByName.mat_grind_iron) matByName.mat_grind_iron.color.set(p.iron);
    if (matByName.mat_grind_hub_iron) matByName.mat_grind_hub_iron.color.set(p.iron);
    if (matByName.mat_grind_brass) matByName.mat_grind_brass.color.set(p.brass);
    if (matByName.mat_grind_water) matByName.mat_grind_water.color.set(p.water);
    if (matByName.mat_grind_cloth) matByName.mat_grind_cloth.color.set(p.cloth);
    if (matByName.mat_grind_glow) {
      matByName.mat_grind_glow.color.set(gHex);
      setDayEmissive(matByName.mat_grind_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_grind_glow, gHex, 1.45);
    }
  });

  const frameGroup = animGroup;

  // 1. Primary Timber A-Frame Trestle (4 splayed legs + iron shoes + rails + stretchers)
  const footShoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.048 * S, 0.088 * S, 0.010 * S, 1, 2.5));
  const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.042 * S, 0.082 * S, 0.008 * S, 1, 2.5));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const pBot = [sx * L.botFrameHalfX, 0.024 * S, sz * L.botFrameHalfZ];
      const pTop = [sx * L.topFrameHalfX, L.railY + 0.015 * S, sz * L.topFrameHalfZ];
      const leg = makeStrutBetween(`grind_leg_${tag}`, pBot, pTop, [0.036 * S, 0.032 * S], matWood, {
        embedA: 0.010 * S, embedB: 0.014 * S, radialSeg: 8, parent: frameGroup
      });
      if (sx === 1 && sz === 1) markNamedPart(leg);

      const shoe = makeMesh(`grind_foot_shoe_${tag}`, footShoeGeo, matIron);
      shoe.position.set(sx * L.botFrameHalfX, 0.024 * S, sz * L.botFrameHalfZ);
      frameGroup.add(shoe);

      const strap = makeMesh(`grind_top_strap_${tag}`, strapGeo, matIron);
      strap.position.set(sx * L.topFrameHalfX, L.railY - 0.018 * S, sz * L.topFrameHalfZ);
      frameGroup.add(strap);
    }

    const sideTag = sx > 0 ? 'l' : 'r';
    const topRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.076 * S, L.topFrameHalfZ * 2.18, 0.012 * S, 2, L.sm));
    const topRail = markNamedPart(makeMesh(`grind_top_rail_${sideTag}`, topRailGeo, matWood));
    topRail.position.set(sx * L.topFrameHalfX, L.railY, 0);
    frameGroup.add(topRail);
    topRailGeo.dispose();

    const lowY = 0.19 * S;
    const lowFrac = lowY / L.railY;
    const lowX = sx * (L.botFrameHalfX + (L.topFrameHalfX - L.botFrameHalfX) * lowFrac);
    const lowHalfZ = L.botFrameHalfZ + (L.topFrameHalfZ - L.botFrameHalfZ) * lowFrac;
    const stretcherGeo = makeRoundedBox(0.054 * S, 0.058 * S, lowHalfZ * 2.04, 0.009 * S, 1, L.sm);
    const stretcher = makeMesh(`grind_side_stretcher_${sideTag}`, stretcherGeo, matWoodDark);
    stretcher.position.set(lowX, lowY, 0);
    frameGroup.add(stretcher);
    stretcherGeo.dispose();

    makeStrutBetween(
      `grind_diag_brace_${sideTag}`,
      [lowX, lowY + 0.01 * S, -lowHalfZ * 0.72],
      [sx * L.topFrameHalfX, L.railY - 0.01 * S, 0.02 * S],
      0.022 * S, matWoodDark, { embed: 0.016 * S, radialSeg: 6, parent: frameGroup }
    );
  }
  footShoeGeo.dispose();
  strapGeo.dispose();

  for (const sz of [-1, 1]) {
    const tag = sz > 0 ? 'f' : 'b';
    const crossGeo = makeRoundedBox(L.topFrameHalfX * 2.12, 0.064 * S, 0.062 * S, 0.010 * S, 1, L.sm);
    const crossTop = makeMesh(`grind_cross_top_${tag}`, crossGeo, matWoodDark);
    crossTop.position.set(0, L.railY - 0.010 * S, sz * (L.topFrameHalfZ - 0.02 * S));
    frameGroup.add(crossTop);
    crossGeo.dispose();
  }

  const rearLowFrac = L.pedalHingeY / L.railY;
  const rearLowHalfX = L.botFrameHalfX + (L.topFrameHalfX - L.botFrameHalfX) * rearLowFrac;
  const rearBarGeo = makeRoundedBox(rearLowHalfX * 2.02, 0.056 * S, 0.056 * S, 0.009 * S, 1, L.sm);
  const rearLowBar = makeMesh('grind_rear_pedal_bar', rearBarGeo, matWoodDark);
  rearLowBar.position.set(0, L.pedalHingeY, L.pedalHingeZ);
  frameGroup.add(rearLowBar);
  rearBarGeo.dispose();

  // 2. Recessed Wooden Water Trough + Quenching Water + Maker's Plaque Decal
  const troughGeo = makeRecessedPanel(L.troughW, L.troughH, L.troughD, 0.034 * S, 0.15 * S, 0.012 * S, { upAxis: '+y' });
  const troughMesh = markNamedPart(makeMesh('grind_water_trough', troughGeo, matWoodDark));
  troughMesh.position.set(0, L.troughTopY - L.troughH * 0.5, L.axleZ);
  frameGroup.add(troughMesh);
  troughGeo.dispose();

  const waterGeo = makeRoundedBox(L.troughW - 0.074 * S, 0.018 * S, L.troughD - 0.074 * S, 0.004 * S, 1, 2.5);
  const waterMesh = makeMesh('grind_trough_water', waterGeo, matWater, false);
  waterMesh.position.set(0, 0.445 * S, L.axleZ);
  frameGroup.add(waterMesh);
  waterGeo.dispose();

  const hangerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, L.railY - L.troughTopY + 0.09 * S, 0.036 * S, 0.006 * S, 1, 2.5));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const hanger = makeMesh(`grind_trough_hanger_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, hangerGeo, matIron);
      hanger.position.set(sx * (L.troughW * 0.5 + 0.008 * S), (L.railY + L.troughTopY) * 0.5 - 0.02 * S, L.axleZ + sz * (L.troughD * 0.34));
      frameGroup.add(hanger);
    }
  }
  hangerGeo.dispose();

  const matPlaque = makeCanvasDecal('mat_grind_plaque', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2816';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F5DFB0';
    ctx2d.font = 'bold 28px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('IRONWORKS', w * 0.5, h * 0.38, w - 36);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('NO. 4 GRIT', w * 0.5, h * 0.70, w - 36);
  }, { width: 256, height: 128, roughness: 0.38, metalness: 0.25 });
  mountSurfaceDecal('grind_front_plaque', troughMesh, matPlaque, [L.troughW * 0.68, L.troughH * 0.56], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: frameGroup
  });

  // 3. Pillow-Block Axle Bearings on Top Side Rails
  const bearBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.036 * S, 0.16 * S, 0.008 * S, 1, 2.5));
  const bearArchGeo = makeLatheProfile([
    [0, -0.042 * S], [0.052 * S, -0.042 * S], [0.052 * S, 0.042 * S], [0, 0.042 * S]
  ], 14);
  bearArchGeo.rotateZ(Math.PI * 0.5);
  const boltGeo = makeRoundedBox(0.022 * S, 0.022 * S, 0.022 * S, 0.004 * S, 1, 2.5);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const bBase = makeMesh(`grind_bearing_base_${tag}`, bearBaseGeo, matIron);
    bBase.position.set(sx * L.topFrameHalfX, L.railY + 0.044 * S, L.axleZ);
    frameGroup.add(bBase);

    const bArch = makeMesh(`grind_bearing_cap_${tag}`, bearArchGeo, matIron);
    bArch.position.set(sx * L.topFrameHalfX, L.axleY, L.axleZ);
    frameGroup.add(bArch);

    for (const sz of [-1, 1]) {
      const bolt = makeMesh(`grind_bearing_bolt_${tag}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matBrass);
      bolt.position.set(sx * L.topFrameHalfX, L.railY + 0.066 * S, L.axleZ + sz * 0.056 * S);
      frameGroup.add(bolt);
    }
  }
  bearBaseGeo.dispose();
  bearArchGeo.dispose();
  boltGeo.dispose();

  // 4. Spinning Grindstone Wheel Assembly (Autonomous rotor_pivot, X-axis spin, radial_x AO)
  const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', frameGroup, [0, L.axleY, L.axleZ], {
    role: 'vfx_spinner',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-360, 360] },
    idleMotion: { spinRpm: 28, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
  }));
  const crankPreviewAng = pedalPress * 0.65;
  const rotorOffset = makeOffsetGroup(rotorPivot, 'rotor_preview_offset', { rot: [crankPreviewAng, 0, 0] });

  const halfW = L.wheelW * 0.5;
  const wheelProfile = [
    [0, -halfW],
    [L.rWheel * 0.36, -halfW],
    [L.rWheel * 0.42, -halfW * 0.94],
    [L.rWheel * 0.88, -halfW * 0.94],
    [L.rWheel * 0.96, -halfW],
    [L.rWheel, -halfW * 0.84],
    [L.rWheel * 1.005, -halfW * 0.32],
    [L.rWheel * 0.992, 0],
    [L.rWheel * 1.005, halfW * 0.32],
    [L.rWheel, halfW * 0.84],
    [L.rWheel * 0.96, halfW],
    [L.rWheel * 0.88, halfW * 0.94],
    [L.rWheel * 0.42, halfW * 0.94],
    [L.rWheel * 0.36, halfW],
    [0, halfW]
  ];
  const stoneWheelGeo = bakeConvexEdgeHighlight(makeLatheProfile(wheelProfile, 28));
  stoneWheelGeo.rotateZ(Math.PI * 0.5);
  const stoneWheelMesh = markNamedPart(makeMesh('grind_sandstone_wheel', stoneWheelGeo, matStone));
  rotorOffset.add(stoneWheelMesh);
  stoneWheelGeo.dispose();

  const flangeHalfX = halfW + 0.022 * S;
  const flangeGeo = makeLatheProfile([
    [0, 0], [L.rWheel * 0.38, 0], [L.rWheel * 0.38, 0.016 * S],
    [L.rWheel * 0.24, 0.026 * S], [0, 0.026 * S]
  ], 16);
  flangeGeo.rotateZ(-Math.PI * 0.5);
  for (const sx of [-1, 1]) {
    const fl = makeMesh(`grind_hub_flange_${sx > 0 ? 'l' : 'r'}`, flangeGeo, matHubIron);
    fl.position.set(sx * (halfW - 0.004 * S), 0, 0);
    if (sx < 0) fl.rotation.y = Math.PI;
    rotorOffset.add(fl);
  }
  flangeGeo.dispose();

  const axleSpan = L.topFrameHalfX * 2.0 + 0.24 * S;
  const axleGeo = makeLatheProfile([
    [0, -axleSpan * 0.52], [0.026 * S, -axleSpan * 0.52],
    [0.026 * S, axleSpan * 0.48], [0, axleSpan * 0.48]
  ], 12);
  axleGeo.rotateZ(Math.PI * 0.5);
  const axleMesh = markNamedPart(makeMesh('grind_axle_shaft', axleGeo, matHubIron));
  axleMesh.position.set(-0.02 * S, 0, 0);
  rotorOffset.add(axleMesh);
  axleGeo.dispose();

  const nutGeo = makeLatheProfile([[0, -0.016 * S], [0.042 * S, -0.016 * S], [0.042 * S, 0.016 * S], [0, 0.016 * S]], 6);
  nutGeo.rotateZ(Math.PI * 0.5);
  const leftCapNut = makeMesh('grind_axle_nut_l', nutGeo, matBrass);
  leftCapNut.position.set(L.topFrameHalfX + 0.068 * S, 0, 0);
  rotorOffset.add(leftCapNut);
  nutGeo.dispose();

  const crankArmGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.028 * S, 0.032 * S], [0.028 * S, 0.032 * S],
    [0.022 * S, -(L.crankThrow + 0.024 * S)], [-0.022 * S, -(L.crankThrow + 0.024 * S)]
  ], 0.024 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 1 }));
  const crankArm = markNamedPart(makeMesh('grind_crank_arm', crankArmGeo, matHubIron));
  crankArm.position.set(L.crankX, 0, 0);
  rotorOffset.add(crankArm);
  crankArmGeo.dispose();

  const crankPinGeo = makeLatheProfile([[0, -0.032 * S], [0.018 * S, -0.032 * S], [0.018 * S, 0.032 * S], [0, 0.032 * S]], 10);
  crankPinGeo.rotateZ(Math.PI * 0.5);
  const crankPin = makeMesh('grind_crank_pin', crankPinGeo, matBrass);
  crankPin.position.set(L.crankX - 0.022 * S, -L.crankThrow, 0);
  rotorOffset.add(crankPin);
  crankPinGeo.dispose();

  // 5. Hinged Foot Pedal Treadle (Primary hinge_mechanism lever_pivot + Pitman Connecting Rod)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', frameGroup, [0, L.pedalHingeY, L.pedalHingeZ], {
    role: 'pedal_treadle',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-12, 16] },
    defaultOpenRatio: pedalPress
  }));
  const pedalAngle = pedalPress * 0.14;
  const pedalOffset = makeOffsetGroup(leverPivot, 'pedal_press_offset', { rot: [pedalAngle, 0, 0] });

  const pedalBoardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.032 * S, L.pedalLen, 0.008 * S, 2, L.sm));
  const pedalBoard = markNamedPart(makeMesh('grind_pedal_board', pedalBoardGeo, matWood));
  pedalBoard.position.set(0, 0, L.pedalLen * 0.5);
  pedalOffset.add(pedalBoard);
  pedalBoardGeo.dispose();

  const cleatGeo = makeRoundedBox(0.21 * S, 0.014 * S, 0.028 * S, 0.004 * S, 1, 2.5);
  for (let c = 0; c < 3; c++) {
    const cleat = makeMesh(`grind_pedal_cleat_${c + 1}`, cleatGeo, matWoodDark);
    cleat.position.set(0, 0.020 * S, L.pedalLen * (0.68 + c * 0.11));
    pedalOffset.add(cleat);
  }
  cleatGeo.dispose();

  const hingeBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.044 * S, 0.088 * S, 0.006 * S, 1, 2.5));
  for (const sx of [-1, 1]) {
    const hb = makeMesh(`grind_pedal_hinge_${sx > 0 ? 'l' : 'r'}`, hingeBracketGeo, matIron);
    hb.position.set(sx * 0.082 * S, 0.008 * S, 0.024 * S);
    pedalOffset.add(hb);
  }
  hingeBracketGeo.dispose();

  const clevisLocalZ = L.pedalLen * 0.56;
  const clevisLug = makeMesh('grind_pedal_clevis', makeRoundedBox(0.068 * S, 0.038 * S, 0.056 * S, 0.008 * S, 1, 2.5), matIron);
  clevisLug.position.set(-0.135 * S, 0.016 * S, clevisLocalZ);
  pedalOffset.add(clevisLug);

  const pPedalWorld = [
    -0.145 * S,
    L.pedalHingeY + 0.016 * S * Math.cos(pedalAngle) - clevisLocalZ * Math.sin(pedalAngle),
    L.pedalHingeZ + 0.016 * S * Math.sin(pedalAngle) + clevisLocalZ * Math.cos(pedalAngle)
  ];
  const pCrankWorld = [
    L.crankX - 0.022 * S,
    L.axleY - L.crankThrow * Math.cos(crankPreviewAng),
    L.axleZ - L.crankThrow * Math.sin(crankPreviewAng)
  ];
  const pitmanRod = markNamedPart(makeStrutBetween('grind_pitman_rod', pPedalWorld, pCrankWorld, [0.017 * S, 0.015 * S], matWoodDark, {
    embed: 0.014 * S, radialSeg: 8, parent: frameGroup
  }));
  const pitmanCollar = makeMesh('grind_pitman_collar', makeLatheProfile([[0, -0.024 * S], [0.028 * S, -0.024 * S], [0.028 * S, 0.024 * S], [0, 0.024 * S]], 10), matIron);
  pitmanCollar.rotation.z = Math.PI * 0.5;
  pitmanCollar.position.set(pCrankWorld[0], pCrankWorld[1], pCrankWorld[2]);
  frameGroup.add(pitmanCollar);

  // 6. Front Adjustable Iron Tool Rest (Hero Crafting Affordance at +Z)
  const restZ = L.axleZ + L.rWheel + 0.048 * S;
  const restY = L.axleY + 0.035 * S;
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    makeStrutBetween(
      `grind_rest_arm_${tag}`,
      [sx * L.topFrameHalfX, L.railY + 0.012 * S, L.topFrameHalfZ * 0.72],
      [sx * (L.wheelW * 0.62), restY, restZ],
      0.015 * S, matIron, { embed: 0.014 * S, radialSeg: 8, parent: frameGroup }
    );
    const thumbGeo = makeLatheProfile([[0, -0.018 * S], [0.024 * S, -0.018 * S], [0.024 * S, 0.018 * S], [0, 0.018 * S]], 8);
    const thumb = makeMesh(`grind_rest_thumb_${tag}`, thumbGeo, matBrass);
    thumb.rotation.z = Math.PI * 0.5;
    thumb.position.set(sx * (L.topFrameHalfX + 0.036 * S), L.railY + 0.012 * S, L.topFrameHalfZ * 0.72);
    frameGroup.add(thumb);
    thumbGeo.dispose();
  }
  const restBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wheelW * 1.48, 0.022 * S, 0.072 * S, 0.005 * S, 1, 2.5));
  const restBar = markNamedPart(makeMesh('grind_tool_rest_bar', restBarGeo, matIron));
  restBar.position.set(0, restY, restZ);
  restBar.rotation.x = -0.22;
  frameGroup.add(restBar);
  restBarGeo.dispose();

  // 7. Rear Workshop Tool Shelf (Back-3/4 & Top-Down Detail: Whetstone, Hammer, Brass Oil Can)
  const shelfZ = -L.topFrameHalfZ - 0.095 * S;
  const shelfY = L.railY + 0.008 * S;
  const shelfW = L.topFrameHalfX * 2.08;
  const shelfGeo = makeRoundedBox(shelfW, 0.032 * S, 0.19 * S, 0.008 * S, 1, L.sm);
  const shelfMesh = markNamedPart(makeMesh('grind_rear_tool_shelf', shelfGeo, matWood));
  shelfMesh.position.set(0, shelfY, shelfZ);
  frameGroup.add(shelfMesh);
  shelfGeo.dispose();

  for (const sx of [-1, 1]) {
    makeStrutBetween(
      `grind_shelf_bracket_${sx > 0 ? 'l' : 'r'}`,
      [sx * L.topFrameHalfX, L.railY - 0.14 * S, -L.topFrameHalfZ + 0.01 * S],
      [sx * (L.topFrameHalfX * 0.88), shelfY - 0.012 * S, shelfZ - 0.06 * S],
      0.016 * S, matIron, { embed: 0.014 * S, radialSeg: 6, parent: frameGroup }
    );
  }

  const shelfTopY = shelfY + 0.016 * S;
  const whetstoneGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.034 * S, 0.064 * S, 0.006 * S, 1, 2.6));
  const whetstone = makeMesh('grind_whetstone', whetstoneGeo, matStone);
  whetstone.position.set(-shelfW * 0.28, shelfTopY + 0.015 * S, shelfZ + 0.01 * S);
  whetstone.rotation.y = (rand() - 0.5) * 0.18 + 0.14;
  frameGroup.add(whetstone);
  whetstoneGeo.dispose();

  const oilCanGeo = makeLatheProfile([
    [0, 0], [0.038 * S, 0], [0.042 * S, 0.014 * S], [0.036 * S, 0.068 * S],
    [0.016 * S, 0.088 * S], [0.007 * S, 0.138 * S], [0, 0.138 * S]
  ], 12);
  const oilCan = makeMesh('grind_brass_oil_can', oilCanGeo, matBrass);
  oilCan.position.set(shelfW * 0.30, shelfTopY - 0.002 * S, shelfZ - 0.01 * S);
  frameGroup.add(oilCan);
  oilCanGeo.dispose();

  const hammerHandle = makeMesh('grind_dressing_hammer_handle', makeRoundedBox(0.16 * S, 0.018 * S, 0.022 * S, 0.005 * S, 1, 2.5), matWoodDark);
  hammerHandle.position.set(0.02 * S, shelfTopY + 0.009 * S, shelfZ + 0.02 * S);
  hammerHandle.rotation.y = -0.24;
  frameGroup.add(hammerHandle);
  const hammerHead = makeMesh('grind_dressing_hammer_head', bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.032 * S, 0.078 * S, 0.006 * S, 1, 2.6)), matIron);
  hammerHead.position.set(0.085 * S, shelfTopY + 0.015 * S, shelfZ + 0.004 * S);
  hammerHead.rotation.y = -0.24;
  frameGroup.add(hammerHead);

  // 8. Optional Overhead Water-Drip Bucket, Gallows Arm & Forge Work Lantern (hasDripBucket structure knob)
  if (hasDripBucket) {
    const postX = L.topFrameHalfX;
    const postZ = -0.14 * S;
    const armTopY = L.axleY + L.rWheel + 0.30 * S;
    const postH = armTopY - L.railY + 0.04 * S;

    const postGeo = makeRoundedBox(0.056 * S, postH, 0.056 * S, 0.010 * S, 1, L.sm);
    const gallowsPost = markNamedPart(makeMesh('grind_drip_post', postGeo, matWood));
    gallowsPost.position.set(postX, L.railY + postH * 0.5 - 0.02 * S, postZ);
    frameGroup.add(gallowsPost);
    postGeo.dispose();

    const armPoints = [
      [postX, armTopY - 0.02 * S, postZ],
      [postX * 0.52, armTopY + 0.04 * S, postZ * 0.55],
      [0, armTopY + 0.02 * S, L.axleZ]
    ];
    const armGeo = makeTaperedTube(armPoints, [0.028 * S, 0.024 * S, 0.020 * S], 12, 8, { profile: 'rect', squareness: 0.72 });
    const gallowsArm = makeMesh('grind_drip_arm', armGeo, matWoodDark);
    frameGroup.add(gallowsArm);
    armGeo.dispose();

    makeStrutBetween(
      'grind_drip_brace',
      [postX - 0.01 * S, armTopY - 0.18 * S, postZ],
      [postX * 0.42, armTopY + 0.025 * S, postZ * 0.48],
      0.016 * S, matIron, { embed: 0.014 * S, radialSeg: 6, parent: frameGroup }
    );

    const bucketTopY = armTopY - 0.07 * S;
    const bucketH = 0.175 * S;
    const bucketBotY = bucketTopY - bucketH;
    const bucketGeo = makeLatheProfile([
      [0, 0], [0.076 * S, 0], [0.096 * S, bucketH],
      [0.082 * S, bucketH], [0.064 * S, 0.022 * S], [0, 0.022 * S]
    ], 16);
    const bucketMesh = markNamedPart(makeMesh('grind_drip_bucket', bucketGeo, matWood));
    bucketMesh.position.set(0, bucketBotY, L.axleZ);
    frameGroup.add(bucketMesh);
    bucketGeo.dispose();

    for (const [hi, hy, hr] of [[1, 0.042 * S, 0.082 * S], [2, 0.135 * S, 0.093 * S]]) {
      const hoop = makeMesh(`grind_bucket_hoop_${hi}`, new THREE.TorusGeometry(hr, 0.008 * S, 6, 16), matBrass);
      hoop.rotation.x = Math.PI * 0.5;
      hoop.position.set(0, bucketBotY + hy, L.axleZ);
      frameGroup.add(hoop);
    }

    const bWater = makeMesh('grind_bucket_water', makeLatheProfile([[0, 0], [0.082 * S, 0], [0.082 * S, 0.012 * S], [0, 0.012 * S]], 14), matWater, false);
    bWater.position.set(0, bucketTopY - 0.035 * S, L.axleZ);
    frameGroup.add(bWater);

    const bailGeo = makeTaperedTube([
      [-0.095 * S, bucketTopY - 0.01 * S, L.axleZ],
      [-0.075 * S, armTopY + 0.005 * S, L.axleZ],
      [0, armTopY + 0.025 * S, L.axleZ],
      [0.075 * S, armTopY + 0.005 * S, L.axleZ],
      [0.095 * S, bucketTopY - 0.01 * S, L.axleZ]
    ], 0.007 * S, 12, 6);
    frameGroup.add(makeMesh('grind_bucket_bail', bailGeo, matIron));
    bailGeo.dispose();

    const spigotGeo = makeLatheProfile([[0, 0], [0.014 * S, 0], [0.011 * S, 0.036 * S], [0.006 * S, 0.044 * S], [0, 0.044 * S]], 8);
    const spigot = makeMesh('grind_drip_spigot', spigotGeo, matBrass);
    spigot.rotation.x = Math.PI;
    spigot.position.set(0, bucketBotY + 0.006 * S, L.axleZ);
    frameGroup.add(spigot);
    spigotGeo.dispose();

    const ragGeo = makeTaperedTube([
      [postX + 0.025 * S, L.railY + 0.16 * S, postZ + 0.01 * S],
      [postX + 0.052 * S, L.railY + 0.08 * S, postZ + 0.018 * S],
      [postX + 0.044 * S, L.railY - 0.06 * S, postZ + 0.010 * S]
    ], [0.024 * S, 0.032 * S, 0.028 * S], 8, 6, { profile: 'ribbon', aspect: 0.35, normalHint: [1, 0, 0] });
    frameGroup.add(makeMesh('grind_hanging_rag', ragGeo, matCloth));
    ragGeo.dispose();

    // Localized Forge Work Lantern mounted on gallows post (emissive <= 10% accent)
    const lanX = postX + 0.12 * S;
    const lanY = armTopY - 0.14 * S;
    makeStrutBetween('grind_lantern_hook', [postX, armTopY - 0.06 * S, postZ], [lanX, lanY + 0.075 * S, postZ], 0.010 * S, matIron, {
      embed: 0.012 * S, radialSeg: 6, parent: frameGroup
    });
    const lanCap = makeMesh('grind_lantern_cap', makeLatheProfile([[0, 0], [0.058 * S, 0], [0.034 * S, 0.034 * S], [0, 0.044 * S]], 10), matIron);
    lanCap.position.set(lanX, lanY + 0.042 * S, postZ);
    const lanBase = makeMesh('grind_lantern_base', makeLatheProfile([[0, 0], [0.048 * S, 0], [0.052 * S, 0.022 * S], [0, 0.022 * S]], 10), matIron);
    lanBase.position.set(lanX, lanY - 0.068 * S, postZ);
    const lanCore = makeMesh('grind_lantern_core', makeLatheProfile([[0, 0], [0.034 * S, 0.012 * S], [0.036 * S, 0.058 * S], [0.020 * S, 0.088 * S], [0, 0.092 * S]], 10), matGlow, false);
    lanCore.position.set(lanX, lanY - 0.048 * S, postZ);
    frameGroup.add(lanCap, lanBase, lanCore);
  } else {
    // Compact glowing forge-ember sharpening indicator crystal on left rail when drip bucket is omitted
    const gemMount = makeMesh('grind_ember_mount', makeLatheProfile([[0, 0], [0.038 * S, 0], [0.032 * S, 0.028 * S], [0, 0.028 * S]], 8), matBrass);
    gemMount.position.set(L.topFrameHalfX, L.railY + 0.036 * S, -0.16 * S);
    const gemCore = makeMesh('grind_ember_core', new THREE.OctahedronGeometry(0.028 * S, 0), matGlow, false);
    gemCore.position.set(L.topFrameHalfX, L.railY + 0.072 * S, -0.16 * S);
    frameGroup.add(gemMount, gemCore);
  }

  // 9. Sockets & Analytical Colliders
  addSocket('interior_socket', frameGroup, [0, 0.45 * S, L.axleZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', frameGroup, [0, shelfTopY, shelfZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'tool']
  });
  addSocket('slot_1', frameGroup, [0, restY + 0.018 * S, restZ], [0, 0, 0], {
    accepts: ['weapon_melee', 'tool', 'prop_small']
  });

  addAutoCollider(frameGroup, { name: 'col_grindstone_frame', type: 'box', parentNode: frameGroup, layer: 'prop' });
  addAutoCollider(rotorPivot, { name: 'col_grindstone_wheel', type: 'box', parentNode: rotorPivot, layer: 'mechanism' });
  addAutoCollider(leverPivot, { name: 'col_grindstone_pedal', type: 'box', parentNode: leverPivot, layer: 'mechanism' });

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