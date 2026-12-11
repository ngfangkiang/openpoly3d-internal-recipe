// Asset: stone_grain_quern | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Rotary hand-turned stone grain quern on an artisan timber stand or hearth plinth with flour chute, catch bowl, grain sack & hearth lantern.

export const meta = {
  id: 'stone_grain_quern',
  name: 'Stone Grain Quern',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'rotary_mechanism',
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
  affordances: ['placeable_floor', 'crafting_station', 'rotary_mill', 'customizable_colorway'],
  sceneTags: ['crafting', 'quern', 'millstone', 'grain', 'flour', 'artisan', 'medieval', 'farm'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Hopper eye on top of the rotating runner stone for grain pouring or small props',
    slot_1: 'Front flour catch bowl station beneath the wooden spout',
    slot_2: 'Side staging spot for extra grain sacks or milling tools'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'granite_oak',
      options: ['granite_oak', 'sandstone_walnut', 'basalt_forge']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    stoneRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.30,
      min: 0.24,
      max: 0.38,
      step: 0.02
    },
    hasTimberStand: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasGrainProps: {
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
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Oak Table Grain Quern',
      values: { colorway: 'granite_oak', accentColor: '', stoneRadius: 0.30, hasTimberStand: true, hasGrainProps: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Hearth Quern',
      values: { colorway: 'sandstone_walnut', accentColor: '', stoneRadius: 0.24, hasTimberStand: false, hasGrainProps: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Millhouse Quern',
      values: { colorway: 'basalt_forge', accentColor: '', stoneRadius: 0.38, hasTimberStand: true, hasGrainProps: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Lantern-Lit Night Mill',
      values: { colorway: 'granite_oak', accentColor: '#FF9E2C', stoneRadius: 0.32, hasTimberStand: true, hasGrainProps: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Low Floor Mill with Grain',
      values: { colorway: 'sandstone_walnut', accentColor: '#E07A5F', stoneRadius: 0.34, hasTimberStand: false, hasGrainProps: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'burlap_wheat_sack',
    'wooden_flour_barrel',
    'artisan_bread_oven',
    'hand_carved_grain_scoop'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeSmoothBlob,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['granite_oak', 'sandstone_walnut', 'basalt_forge'], 'granite_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const stoneRadius = clamp(options.stoneRadius, 0.24, 0.38, 0.30);
  const hasTimberStand = options.hasTimberStand !== undefined ? Boolean(options.hasTimberStand) : true;
  const hasGrainProps = options.hasGrainProps !== undefined ? Boolean(options.hasGrainProps) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, stoneRadius, hasTimberStand, hasGrainProps, nightMode, scale: scaleVal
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
    granite_oak:      { stoneLow: '#7A828E', stoneTop: '#8C94A0', wood: '#9C6B3F', woodDark: '#6E4726', iron: '#3A414A', brass: '#D4A24C', burlap: '#C6A97B', grain: '#E2B44F', glow: '#FF9E2C' },
    sandstone_walnut: { stoneLow: '#B89B74', stoneTop: '#C9AE86', wood: '#7D5333', woodDark: '#52341D', iron: '#433D38', brass: '#CFA049', burlap: '#B89668', grain: '#E6BC5A', glow: '#FFB347' },
    basalt_forge:     { stoneLow: '#525964', stoneTop: '#646C78', wood: '#6E4C34', woodDark: '#472E1E', iron: '#2C313A', brass: '#C9953E', burlap: '#A88E68', grain: '#D9A744', glow: '#FF7B29' }
  };
  const pal = PALETTES[colorway] || PALETTES.granite_oak;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const rStone = stoneRadius * S;
  const bedH = 0.115 * S;
  const runnerH = 0.132 * S;
  const rEye = rStone * 0.25;
  const rCurb = rStone + 0.036 * S;
  const rSweep = rStone + 0.042 * S;
  const standH = hasTimberStand ? 0.52 * S : 0.095 * S;
  const topSlabH = hasTimberStand ? 0.060 * S : 0.036 * S;
  const tableW = hasTimberStand ? rStone * 2 + 0.36 * S : rStone * 2 + 0.24 * S;
  const tableD = hasTimberStand ? rStone * 2 + 0.32 * S : rStone * 2 + 0.24 * S;
  const bedBaseY = standH;
  const runnerBaseY = bedBaseY + bedH - 0.008 * S;
  const shelfY = 0.155 * S;
  const catchBowlZ = rStone + 0.145 * S;
  const catchBowlY = hasTimberStand ? shelfY + 0.024 * S : 0.0;
  const rBowl = 0.118 * S;
  const rSack = 0.155 * S;
  const sackX = -(tableW * 0.5 + rSack + 0.045 * S);
  const sackZ = -0.05 * S;
  const lanternX = -(rSweep + 0.088 * S);
  const lanternZ = -(rSweep + 0.055 * S);

  const L = strictLayout({
    S, rStone, bedH, runnerH, rEye, rCurb, rSweep,
    standH, topSlabH, tableW, tableD,
    bedBaseY, runnerBaseY, shelfY, catchBowlZ, catchBowlY,
    rBowl, rSack, sackX, sackZ, lanternX, lanternZ
  });

  const smooth = roleProfile.smoothness || 2.35;
  const weather = roleProfile.weatheringPreset || 'subtle';

  const matStoneLow = makeMat('mat_quern_stone_low', 'stone_mineral', {
    color: pal.stoneLow, roughness: 0.89, metalness: 0.02,
    microTexture: true, microKind: 'stone', weathering: weather
  });
  const matStoneTop = makeMat('mat_quern_stone_top', 'stone_mineral', {
    color: pal.stoneTop, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'stone', weathering: weather
  });
  const matWood = makeMat('mat_quern_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.03,
    microTexture: true, microKind: 'wood', weathering: weather
  });
  const matWoodDark = makeMat('mat_quern_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.76, metalness: 0.02,
    microTexture: true, microKind: 'wood', weathering: weather
  });
  const matIron = makeMat('mat_quern_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.32, metalness: 0.56, hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_quern_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matFlour = makeMat('mat_quern_flour', 'primary_surface', {
    color: '#F5EAD6', roughness: 0.92, metalness: 0.0
  });
  const matGrain = makeMat('mat_quern_grain', 'secondary_trim', {
    color: pal.grain, roughness: 0.62, metalness: 0.02
  });
  const matBurlap = makeMat('mat_quern_burlap', 'cloth_accent', {
    color: pal.burlap, roughness: 0.84, metalness: 0.0,
    microTexture: true, microKind: 'woven_basket'
  });
  const matGlass = makeMat('mat_quern_glass', 'glass_clear', {
    color: '#DDF0FA', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
  });
  const matLanternGlow = makeMat('mat_quern_lantern_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.granite_oak;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_quern_stone_low) matByName.mat_quern_stone_low.color.set(p.stoneLow);
    if (matByName.mat_quern_stone_top) matByName.mat_quern_stone_top.color.set(p.stoneTop);
    if (matByName.mat_quern_wood) matByName.mat_quern_wood.color.set(p.wood);
    if (matByName.mat_quern_wood_dark) matByName.mat_quern_wood_dark.color.set(p.woodDark);
    if (matByName.mat_quern_iron) matByName.mat_quern_iron.color.set(p.iron);
    if (matByName.mat_quern_brass) matByName.mat_quern_brass.color.set(p.brass);
    if (matByName.mat_quern_burlap) matByName.mat_quern_burlap.color.set(p.burlap);
    if (matByName.mat_quern_grain) matByName.mat_quern_grain.color.set(p.grain);
    if (matByName.mat_quern_lantern_glow) {
      matByName.mat_quern_lantern_glow.color.set(gHex);
      setDayEmissive(matByName.mat_quern_lantern_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_quern_lantern_glow, gHex, 1.45);
    }
  });

  const segRad = lodSeg(28, 16);
  const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);

  // ---- 1. Base Support: Artisan Timber Stand OR Low Hearth Plinth ----
  if (hasTimberStand) {
    const tabletopGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.tableW, L.topSlabH, L.tableD, 0.014 * S, 2, smooth));
    const tabletop = markNamedPart(makeMesh('quern_tabletop', tabletopGeo, matWood));
    tabletop.position.set(0, L.standH - L.topSlabH * 0.5, 0);
    animGroup.add(tabletop);
    tabletopGeo.dispose();

    const legH = L.standH - L.topSlabH + 0.014 * S;
    const legW = 0.072 * S;
    const legGeo = bakeConvexEdgeHighlight(makeRoundedBox(legW, legH, legW, 0.012 * S, 2, smooth, 0.90));
    const shoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(legW * 1.12, 0.032 * S, legW * 1.12, 0.008 * S, 1, 2.8));
    const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(legW * 1.16, 0.054 * S, legW * 1.16, 0.008 * S, 1, 2.8));
    const legOffX = L.tableW * 0.5 - legW * 0.85;
    const legOffZ = L.tableD * 0.5 - legW * 0.85;

    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
        const leg = makeMesh(`quern_leg_${tag}`, legGeo, matWoodDark);
        leg.position.set(sx * legOffX, legH * 0.5, sz * legOffZ);
        animGroup.add(leg);

        const shoe = makeMesh(`quern_leg_shoe_${tag}`, shoeGeo, matIron);
        shoe.position.set(sx * legOffX, 0.016 * S, sz * legOffZ);
        animGroup.add(shoe);

        const brk = makeMesh(`quern_corner_bracket_${tag}`, bracketGeo, matIron);
        brk.position.set(sx * legOffX, L.standH - L.topSlabH - 0.022 * S, sz * legOffZ);
        animGroup.add(brk);

        const rv = makeMesh(`quern_corner_rivet_${tag}`, rivetGeo, matBrass);
        rv.position.set(sx * (legOffX + legW * 0.58), L.standH - L.topSlabH - 0.022 * S, sz * legOffZ);
        animGroup.add(rv);
      }
    }
    legGeo.dispose(); shoeGeo.dispose(); bracketGeo.dispose();

    const apronH = 0.068 * S;
    const apronT = 0.032 * S;
    const apronFBGeo = bakeConvexEdgeHighlight(makeRoundedBox(legOffX * 2 - legW * 0.4, apronH, apronT, 0.008 * S, 1, 2.6));
    const apronLRGeo = bakeConvexEdgeHighlight(makeRoundedBox(apronT, apronH, legOffZ * 2 - legW * 0.4, 0.008 * S, 1, 2.6));
    for (const sz of [-1, 1]) {
      const ap = makeMesh(`quern_apron_${sz > 0 ? 'f' : 'b'}`, apronFBGeo, matWood);
      ap.position.set(0, L.standH - L.topSlabH - apronH * 0.46, sz * legOffZ);
      animGroup.add(ap);
    }
    for (const sx of [-1, 1]) {
      const ap = makeMesh(`quern_apron_${sx > 0 ? 'l' : 'r'}`, apronLRGeo, matWood);
      ap.position.set(sx * legOffX, L.standH - L.topSlabH - apronH * 0.46, 0);
      animGroup.add(ap);
    }
    apronFBGeo.dispose(); apronLRGeo.dispose();

    const stretcherLRGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.040 * S, legOffZ * 2, 0.007 * S, 1, 2.6));
    for (const sx of [-1, 1]) {
      const st = makeMesh(`quern_stretcher_${sx > 0 ? 'l' : 'r'}`, stretcherLRGeo, matWoodDark);
      st.position.set(sx * legOffX, L.shelfY, 0);
      animGroup.add(st);
    }
    stretcherLRGeo.dispose();

    const shelfW = legOffX * 2 - legW * 0.3;
    const shelfD = legOffZ * 2 + 0.08 * S;
    const shelfGeo = bakeConvexEdgeHighlight(makeRoundedBox(shelfW, 0.028 * S, shelfD, 0.008 * S, 1, 2.5));
    const shelf = markNamedPart(makeMesh('quern_lower_shelf', shelfGeo, matWood));
    shelf.position.set(0, L.shelfY + 0.012 * S, 0.04 * S);
    animGroup.add(shelf);
    shelfGeo.dispose();

    // Rear artisan detail: forged iron tie-rod + peg hooks on back apron
    const rearTie = makeStrutBetween(
      'quern_rear_tie_rod',
      [-legOffX, L.shelfY + 0.02 * S, -legOffZ],
      [legOffX, L.standH - L.topSlabH - 0.04 * S, -legOffZ],
      0.009 * S, matIron, { embed: 0.015 * S, parent: animGroup }
    );
    markNamedPart(rearTie);

    const pegGeo = new THREE.CylinderGeometry(0.010 * S, 0.008 * S, 0.042 * S, 8);
    pegGeo.rotateX(Math.PI / 2);
    for (const [pi, px] of [[1, -0.11 * S], [2, 0.11 * S]]) {
      const peg = makeMesh(`quern_rear_peg_${pi}`, pegGeo, matWoodDark);
      peg.position.set(px, L.standH - L.topSlabH - apronH * 0.48, -legOffZ - apronT * 0.5 - 0.012 * S);
      animGroup.add(peg);
    }
    pegGeo.dispose();
  } else {
    const rPlinth = L.rStone + 0.115 * S;
    const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [rPlinth, 0],
      [rPlinth, 0.028 * S],
      [rPlinth * 0.96, 0.050 * S],
      [rPlinth * 0.93, L.standH - 0.012 * S],
      [rPlinth * 0.90, L.standH],
      [0, L.standH]
    ], segRad));
    const plinth = markNamedPart(makeMesh('quern_hearth_plinth', plinthGeo, matStoneLow));
    animGroup.add(plinth);
    plinthGeo.dispose();

    const trayGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [rPlinth * 0.92, 0],
      [rPlinth * 0.94, L.topSlabH],
      [rPlinth * 0.87, L.topSlabH],
      [rPlinth * 0.85, 0.012 * S],
      [0, 0.012 * S]
    ], segRad));
    const tray = markNamedPart(makeMesh('quern_catch_tray', trayGeo, matWood));
    tray.position.set(0, L.standH - 0.006 * S, 0);
    animGroup.add(tray);
    trayGeo.dispose();
  }

  // ---- 2. Lower Bedstone, Wooden Meal Curb & Flour Chute (Stationary) ----
  const bedGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rStone * 0.98, 0],
    [L.rStone * 1.015, L.bedH * 0.35],
    [L.rStone * 1.01, L.bedH * 0.82],
    [L.rStone * 0.975, L.bedH],
    [0, L.bedH]
  ], segRad));
  const bedMesh = markNamedPart(makeMesh('quern_bedstone', bedGeo, matStoneLow));
  bedMesh.position.set(0, L.bedBaseY - 0.008 * S, 0);
  animGroup.add(bedMesh);
  bedGeo.dispose();

  // Wooden meal-collection collar ring around lower bedstone
  const curbGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rStone * 0.985, 0],
    [L.rCurb, 0],
    [L.rCurb + 0.006 * S, 0.048 * S],
    [L.rCurb - 0.004 * S, 0.056 * S],
    [L.rStone * 0.985, 0.052 * S],
    [L.rStone * 0.985, 0]
  ], segRad));
  const curbMesh = markNamedPart(makeMesh('quern_meal_curb', curbGeo, matWoodDark));
  curbMesh.position.set(0, L.bedBaseY - 0.006 * S, 0);
  animGroup.add(curbMesh);
  curbGeo.dispose();

  // Iron tension hoop on lower bedstone
  const lowerHoopGeo = new THREE.TorusGeometry(L.rStone * 1.012, 0.010 * S, 8, segRad);
  lowerHoopGeo.rotateX(Math.PI / 2);
  const lowerHoop = markNamedPart(makeMesh('quern_bed_hoop', lowerHoopGeo, matIron));
  lowerHoop.position.set(0, L.bedBaseY + L.bedH * 0.62, 0);
  animGroup.add(lowerHoop);
  lowerHoopGeo.dispose();

  for (let i = 0; i < 8; i++) {
    const ang = (i / 8) * Math.PI * 2 + Math.PI / 8;
    const rv = makeMesh(`quern_bed_rivet_${i + 1}`, rivetGeo, matBrass);
    rv.position.set(
      Math.cos(ang) * (L.rStone * 1.018),
      L.bedBaseY + L.bedH * 0.62,
      Math.sin(ang) * (L.rStone * 1.018)
    );
    animGroup.add(rv);
  }

  // Carved wooden flour spout projecting along +Z
  const spoutW = 0.088 * S;
  const spoutLen = 0.145 * S;
  const spoutBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(spoutW, 0.022 * S, spoutLen, 0.006 * S, 1, 2.5));
  const spoutSideGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.044 * S, spoutLen * 0.96, 0.005 * S, 1, 2.5));
  const spoutGroup = makeGroup('quern_flour_spout_grp');
  spoutGroup.position.set(0, L.bedBaseY + 0.022 * S, L.rStone + spoutLen * 0.34);
  spoutGroup.rotation.x = 0.16;
  const spoutFloor = markNamedPart(makeMesh('quern_flour_spout', spoutBaseGeo, matWood));
  spoutGroup.add(spoutFloor);
  for (const sx of [-1, 1]) {
    const side = makeMesh(`quern_spout_cheek_${sx > 0 ? 'l' : 'r'}`, spoutSideGeo, matWoodDark);
    side.position.set(sx * (spoutW * 0.5 - 0.008 * S), 0.016 * S, 0);
    spoutGroup.add(side);
  }
  const spoutFlourGeo = makeRoundedBox(spoutW * 0.62, 0.014 * S, spoutLen * 0.82, 0.006 * S, 1, 2.2);
  const spoutFlour = makeMesh('quern_spout_flour_bed', spoutFlourGeo, matFlour);
  spoutFlour.position.set(0, 0.014 * S, 0.006 * S);
  spoutGroup.add(spoutFlour);
  animGroup.add(spoutGroup);
  spoutBaseGeo.dispose(); spoutSideGeo.dispose(); spoutFlourGeo.dispose();

  // Central forged iron spindle axle bridging bedstone into runner eye
  const spindleH = L.bedH + L.runnerH * 0.72;
  const spindleGeo = new THREE.CylinderGeometry(0.020 * S, 0.024 * S, spindleH, 10);
  const spindle = markNamedPart(makeMesh('quern_iron_spindle', spindleGeo, matIron));
  spindle.position.set(0, L.bedBaseY + spindleH * 0.5 - 0.008 * S, 0);
  animGroup.add(spindle);
  spindleGeo.dispose();

  // ---- 3. Upper Rotating Runner Millstone (rotor_pivot -> rotor_offset) ----
  const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.runnerBaseY, 0], {
    role: 'millstone_rotor',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 18, spinAxis: 'y' }
  }));
  const rotorOffset = makeOffsetGroup(rotorPivot, 'rotor_offset', { rot: [0, 0, 0] });

  const runnerGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rStone * 0.97, 0],
    [L.rStone * 1.00, 0.018 * S],
    [L.rStone * 0.995, L.runnerH * 0.78],
    [L.rStone * 0.945, L.runnerH],
    [L.rStone * 0.44, L.runnerH * 0.98],
    [L.rEye, L.runnerH * 0.62],
    [0, L.runnerH * 0.58]
  ], segRad));
  const runnerMesh = markNamedPart(makeMesh('quern_runner_stone', runnerGeo, matStoneTop));
  rotorOffset.add(runnerMesh);
  runnerGeo.dispose();

  // Circular carved furrow & grain emblem decal on top face of runner stone
  const matFurrowDecal = makeCanvasDecal('mat_quern_furrow_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rMax = w * 0.48;
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = 'rgba(54, 58, 66, 0.55)';
    ctx2d.lineWidth = 5;
    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * Math.PI * 2;
      const rIn = rMax * 0.46;
      const rOut = rMax * 0.94;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * rIn, cy + Math.sin(a) * rIn);
      ctx2d.lineTo(cx + Math.cos(a + 0.24) * rOut, cy + Math.sin(a + 0.24) * rOut);
      ctx2d.stroke();
    }
    ctx2d.strokeStyle = 'rgba(245, 234, 214, 0.48)';
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rMax * 0.88, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rMax * 0.50, 0, Math.PI * 2);
    ctx2d.stroke();
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.88, metalness: 0.0 });
  const topCapDiam = L.rStone * 1.72;
  mountSurfaceDecal('quern_runner_furrows', runnerMesh, matFurrowDecal, [topCapDiam, topCapDiam], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.004 * S,
    parent: rotorOffset
  });

  // Golden grain pile inside the hopper funnel + forged iron cross-bar rynd
  const hopperGrainGeo = makeSmoothBlob(L.rEye * 0.92, {
    wSeg: 12, hSeg: 8, amp: 0.08, freq: 3.2, scaleX: 1.0, scaleY: 0.44, scaleZ: 1.0, seed: 19
  });
  const hopperGrain = markNamedPart(makeMesh('quern_hopper_grain', hopperGrainGeo, matGrain));
  hopperGrain.position.set(0, L.runnerH * 0.72, 0);
  rotorOffset.add(hopperGrain);
  hopperGrainGeo.dispose();

  const ryndGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rEye * 2.15, 0.018 * S, 0.032 * S, 0.005 * S, 1, 2.6));
  const rynd = markNamedPart(makeMesh('quern_iron_rynd', ryndGeo, matIron));
  rynd.position.set(0, L.runnerH * 0.82, 0);
  rotorOffset.add(rynd);
  ryndGeo.dispose();

  // Forged iron rim band + 8 brass rivets on upper runner stone
  const upperHoopGeo = new THREE.TorusGeometry(L.rStone * 1.004, 0.011 * S, 8, segRad);
  upperHoopGeo.rotateX(Math.PI / 2);
  const upperHoop = markNamedPart(makeMesh('quern_runner_hoop', upperHoopGeo, matIron));
  upperHoop.position.set(0, L.runnerH * 0.48, 0);
  rotorOffset.add(upperHoop);
  upperHoopGeo.dispose();

  for (let i = 0; i < 8; i++) {
    const ang = (i / 8) * Math.PI * 2;
    const rv = makeMesh(`quern_runner_rivet_${i + 1}`, rivetGeo, matBrass);
    rv.position.set(
      Math.cos(ang) * (L.rStone * 1.012),
      L.runnerH * 0.48,
      Math.sin(ang) * (L.rStone * 1.012)
    );
    rotorOffset.add(rv);
  }

  // Ergonomic lathe-turned wooden turning handle + brass socket collar on runner edge
  const handleX = L.rStone * 0.74;
  const handleCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.036 * S, 0],
    [0.034 * S, 0.022 * S],
    [0.026 * S, 0.032 * S],
    [0, 0.032 * S]
  ], 14));
  const handleCollar = markNamedPart(makeMesh('quern_handle_collar', handleCollarGeo, matBrass));
  handleCollar.position.set(handleX, L.runnerH - 0.010 * S, 0);
  rotorOffset.add(handleCollar);
  handleCollarGeo.dispose();

  const handleH = 0.215 * S;
  const handleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.020 * S, 0],
    [0.018 * S, handleH * 0.16],
    [0.025 * S, handleH * 0.46],
    [0.027 * S, handleH * 0.72],
    [0.022 * S, handleH * 0.90],
    [0.014 * S, handleH * 0.98],
    [0, handleH]
  ], 16));
  const handleMesh = markNamedPart(makeMesh('quern_turning_handle', handleGeo, matWood));
  handleMesh.position.set(handleX, L.runnerH + 0.012 * S, 0);
  rotorOffset.add(handleMesh);
  handleGeo.dispose();

  const pommelGeo = new THREE.SphereGeometry(0.018 * S, 10, 8);
  const pommel = makeMesh('quern_handle_pommel', pommelGeo, matBrass);
  pommel.position.set(handleX, L.runnerH + handleH + 0.008 * S, 0);
  rotorOffset.add(pommel);
  pommelGeo.dispose();

  // ---- 4. Optional Artisan Grain Props (Strictly Outside 360° Rotor Sweep) ----
  if (hasGrainProps) {
    // 4a. Flour catch bowl + soft milled flour mound beneath +Z spout
    const bowlH = 0.095 * S;
    const bowlGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [L.rBowl * 0.62, 0],
      [L.rBowl * 0.96, bowlH * 0.48],
      [L.rBowl, bowlH * 0.92],
      [L.rBowl * 0.92, bowlH],
      [L.rBowl * 0.84, bowlH * 0.94],
      [L.rBowl * 0.72, bowlH * 0.24],
      [0, bowlH * 0.18]
    ], lodSeg(22, 14)));
    const bowlMesh = markNamedPart(makeMesh('quern_flour_bowl', bowlGeo, matWoodDark));
    bowlMesh.position.set(0, L.catchBowlY, L.catchBowlZ);
    animGroup.add(bowlMesh);
    bowlGeo.dispose();

    const flourMoundGeo = makeSmoothBlob(L.rBowl * 0.74, {
      wSeg: 12, hSeg: 8, amp: 0.07, freq: 2.6, scaleX: 1.0, scaleY: 0.56, scaleZ: 1.0, seed: 31
    });
    const flourMound = markNamedPart(makeMesh('quern_flour_mound', flourMoundGeo, matFlour));
    flourMound.position.set(0, L.catchBowlY + bowlH * 0.74, L.catchBowlZ);
    animGroup.add(flourMound);
    flourMoundGeo.dispose();

    // 4b. Carved wooden grain scoop resting on front-right edge
    const scoopGrp = makeGroup('quern_grain_scoop_grp');
    const scoopBowlGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-0.032 * S, 0.048 * S], [0.032 * S, 0.048 * S], [0.026 * S, -0.042 * S], [0, -0.056 * S], [-0.026 * S, -0.042 * S]],
      0.024 * S, 0.005 * S, { axis: 'y', cornerRadius: 0.008 * S, bevelSegments: 1 }
    ));
    const scoopBowl = markNamedPart(makeMesh('quern_grain_scoop', scoopBowlGeo, matWood));
    scoopGrp.add(scoopBowl);
    scoopBowlGeo.dispose();

    const scoopHandleGeo = makeRoundedBox(0.018 * S, 0.016 * S, 0.078 * S, 0.005 * S, 1, 2.4);
    const scoopHandle = makeMesh('quern_scoop_handle', scoopHandleGeo, matWoodDark);
    scoopHandle.position.set(0, 0.004 * S, 0.074 * S);
    scoopGrp.add(scoopHandle);
    scoopHandleGeo.dispose();

    scoopGrp.position.set(
      L.rBowl + 0.085 * S,
      L.catchBowlY + 0.014 * S,
      L.catchBowlZ - 0.03 * S
    );
    scoopGrp.rotation.y = -0.45 + (rand() - 0.5) * 0.12;
    animGroup.add(scoopGrp);

    // 4c. Cinched burlap grain sack standing on floor to the left (outside table & rotor sweep)
    const sackH = 0.36 * S;
    const sackBodyGeo = makeSmoothBlob(L.rSack, {
      wSeg: 14, hSeg: 10, amp: 0.06, freq: 2.4, scaleX: 1.0, scaleY: 1.18, scaleZ: 0.94, seed: 42
    });
    const sackBody = markNamedPart(makeMesh('quern_grain_sack', sackBodyGeo, matBurlap));
    sackBody.position.set(L.sackX, sackH * 0.44, L.sackZ);
    animGroup.add(sackBody);
    sackBodyGeo.dispose();

    const sackRopeGeo = new THREE.TorusGeometry(L.rSack * 0.62, 0.014 * S, 8, 16);
    sackRopeGeo.rotateX(Math.PI / 2);
    const sackRope = makeMesh('quern_sack_cinch', sackRopeGeo, matWoodDark);
    sackRope.position.set(L.sackX, sackH * 0.84, L.sackZ);
    animGroup.add(sackRope);
    sackRopeGeo.dispose();

    const sackCollarGeo = makeLatheProfile([
      [0, 0],
      [L.rSack * 0.56, 0],
      [L.rSack * 0.72, 0.055 * S],
      [L.rSack * 0.60, 0.062 * S],
      [0, 0.020 * S]
    ], 16);
    const sackCollar = makeMesh('quern_sack_collar', sackCollarGeo, matBurlap);
    sackCollar.position.set(L.sackX, sackH * 0.84, L.sackZ);
    animGroup.add(sackCollar);
    sackCollarGeo.dispose();

    const sackGrainGeo = makeSmoothBlob(L.rSack * 0.46, {
      wSeg: 10, hSeg: 6, amp: 0.07, freq: 3.0, scaleX: 1.0, scaleY: 0.52, scaleZ: 1.0, seed: 51
    });
    const sackGrain = makeMesh('quern_sack_wheat', sackGrainGeo, matGrain);
    sackGrain.position.set(L.sackX, sackH * 0.94, L.sackZ);
    animGroup.add(sackGrain);
    sackGrainGeo.dispose();

    const matSackStencil = makeCanvasDecal('mat_quern_sack_stencil', (ctx2d, w, h) => {
      ctx2d.clearRect(0, 0, w, h);
      ctx2d.strokeStyle = '#5A3A22';
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = '#5A3A22';
      ctx2d.font = 'bold 34px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('WHEAT', w * 0.5, h * 0.52, w - 34);
    }, { width: 192, height: 96, roughness: 0.86, metalness: 0.0 });
    mountSurfaceDecal('quern_sack_label', sackBody, matSackStencil, [0.135 * S, 0.068 * S], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      conformToSurface: 'auto',
      parent: animGroup
    });

    // 4d. Artisan brass hearth lantern on rear-left corner (outside 360° rotor sweep)
    const lanternBaseY = hasTimberStand ? L.standH : 0.0;
    const lx = hasTimberStand ? Math.max(L.lanternX, -(L.tableW * 0.5 - 0.065 * S)) : -(L.rStone + 0.19 * S);
    const lz = hasTimberStand ? Math.max(L.lanternZ, -(L.tableD * 0.5 - 0.065 * S)) : -(L.rStone + 0.14 * S);
    const lanternH = 0.175 * S;
    const lanternGrp = makeGroup('quern_hearth_lantern_grp');
    lanternGrp.position.set(lx, lanternBaseY, lz);

    const lanBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [0.052 * S, 0],
      [0.048 * S, 0.024 * S],
      [0.038 * S, 0.036 * S],
      [0, 0.036 * S]
    ], 14));
    const lanBase = markNamedPart(makeMesh('quern_lantern_base', lanBaseGeo, matIron));
    lanternGrp.add(lanBase);
    lanBaseGeo.dispose();

    const lanGlassGeo = new THREE.CylinderGeometry(0.034 * S, 0.036 * S, 0.092 * S, 12);
    const lanGlass = makeMesh('quern_lantern_glass', lanGlassGeo, matGlass, false);
    lanGlass.position.set(0, 0.036 * S + 0.046 * S, 0);
    lanternGrp.add(lanGlass);
    lanGlassGeo.dispose();

    const lanCoreGeo = makeSmoothBlob(0.019 * S, {
      wSeg: 10, hSeg: 8, amp: 0.06, freq: 2.5, scaleX: 0.85, scaleY: 1.45, scaleZ: 0.85, seed: 63
    });
    const lanCore = markNamedPart(makeMesh('quern_lantern_flame', lanCoreGeo, matLanternGlow, false));
    lanCore.position.set(0, 0.036 * S + 0.042 * S, 0);
    lanternGrp.add(lanCore);
    lanCoreGeo.dispose();

    const lanCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [0.056 * S, 0],
      [0.044 * S, 0.026 * S],
      [0.020 * S, 0.046 * S],
      [0, 0.050 * S]
    ], 14));
    const lanCap = markNamedPart(makeMesh('quern_lantern_cap', lanCapGeo, matBrass));
    lanCap.position.set(0, 0.126 * S, 0);
    lanternGrp.add(lanCap);
    lanCapGeo.dispose();

    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * Math.PI * 2 + Math.PI / 4;
      const sx = Math.cos(a) * 0.041 * S;
      const sz = Math.sin(a) * 0.041 * S;
      makeStrutBetween(
        `quern_lantern_strut_${i + 1}`,
        [sx, 0.028 * S, sz],
        [sx, 0.132 * S, sz],
        0.0045 * S, matIron, { embed: 0.006 * S, parent: lanternGrp }
      );
    }

    const lanRingGeo = new THREE.TorusGeometry(0.018 * S, 0.004 * S, 6, 12);
    const lanRing = makeMesh('quern_lantern_ring', lanRingGeo, matBrass);
    lanRing.position.set(0, lanternH + 0.012 * S, 0);
    lanternGrp.add(lanRing);
    lanRingGeo.dispose();

    animGroup.add(lanternGrp);
  }

  rivetGeo.dispose();

  // ---- 5. Standard Sockets & Analytical Colliders ----
  addSocket('top_stack', rotorOffset, [0, L.runnerH, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_1', animGroup, [0, L.catchBowlY + 0.08 * S, L.catchBowlZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_2', animGroup, [L.tableW * 0.5 + 0.16 * S, 0, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_quern_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(rotorPivot, {
    name: 'col_quern_rotor',
    type: 'box',
    parentNode: rotorPivot,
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