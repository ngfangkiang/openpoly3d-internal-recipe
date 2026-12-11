// Asset: mine_ore_chute | Pack: cave_mining | OpenPoly3D V1.0 Recipe
// Modular 2m cave-mining ore hopper & sloped steel chute with hinged sector gate & lever.
// Rig: hinge_mechanism (gate_pivot, lever_pivot) | Grid-locked 2.000m width.

export const meta = {
  id: 'mine_ore_chute',
  name: 'Mine Ore Chute',
  pack: 'cave_mining',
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
  affordances: ['modular_2m_snap', 'interactive_lever', 'openable_chute', 'ore_dispenser'],
  sceneTags: ['mine', 'cave', 'ore', 'chute', 'industrial', 'modular', 'mining'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    snap_left: 'Left 2.0m modular snap face for adjoining mine tunnel walls',
    snap_right: 'Right 2.0m modular snap face for adjoining mine tunnel walls',
    interior_socket: 'Discharge lip zone for falling ore pickups or dust VFX',
    top_stack: 'Top timber header beam for mounting warning lamps or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'timber_iron',
      options: ['timber_iron', 'copper_shaft', 'slate_quarry']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    frameHeight: {
      type: 'number',
      group: 'proportion',
      default: 3.0,
      min: 2.6,
      max: 3.4,
      step: 0.2
    },
    hasOreLoad: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasMinerLantern: {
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
      step: 0.2
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Timber Iron Ore Chute',
      values: { colorway: 'timber_iron', accentColor: '', frameHeight: 3.0, hasOreLoad: true, hasMinerLantern: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Low Bare Shaft Chute',
      values: { colorway: 'slate_quarry', accentColor: '', frameHeight: 2.6, hasOreLoad: false, hasMinerLantern: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Tall Dumping Copper Chute',
      values: { colorway: 'copper_shaft', accentColor: '', frameHeight: 3.4, hasOreLoad: true, hasMinerLantern: true, openAmount: 0.8, nightMode: false }
    },
    night_or_state: {
      label: 'Lit Night Shift Chute',
      values: { colorway: 'timber_iron', accentColor: '#FF9E2C', frameHeight: 3.2, hasOreLoad: true, hasMinerLantern: true, openAmount: 0.4, nightMode: true }
    },
    alt_silhouette: {
      label: 'Empty Lantern Shaft',
      values: { colorway: 'copper_shaft', accentColor: '#00E5FF', frameHeight: 2.8, hasOreLoad: false, hasMinerLantern: true, openAmount: 0.6, nightMode: false }
    }
  },
  relatedAssets: [
    'wooden_mine_cart',
    'mine_timber_support_arch',
    'cave_ore_vein_wall',
    'mine_rail_straight_2m'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeSmoothBlob,
    makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['timber_iron', 'copper_shaft', 'slate_quarry'], 'timber_iron');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const frameHeight = clamp(options.frameHeight, 2.6, 3.4, 3.0);
  const hasOreLoad = options.hasOreLoad !== undefined ? Boolean(options.hasOreLoad) : true;
  const hasMinerLantern = options.hasMinerLantern !== undefined ? Boolean(options.hasMinerLantern) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, frameHeight, hasOreLoad, hasMinerLantern, openAmount, nightMode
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
    timber_iron: {
      rock: '#636A75', rockDark: '#474E58', timber: '#8D5E36', timberDark: '#5E3B20',
      iron: '#39404A', trim: '#C89646', grip: '#C93B4B', ore: '#4D5560', glow: '#FF9E2C', crystal: '#00E5FF'
    },
    copper_shaft: {
      rock: '#6D625A', rockDark: '#4E453F', timber: '#9B683B', timberDark: '#694324',
      iron: '#453F3D', trim: '#C97B4B', grip: '#D4A24C', ore: '#5A4A42', glow: '#FF9E2C', crystal: '#3FB950'
    },
    slate_quarry: {
      rock: '#57606D', rockDark: '#3D444E', timber: '#7A5638', timberDark: '#4F3520',
      iron: '#2F3640', trim: '#98A4B3', grip: '#E06D2B', ore: '#3E4652', glow: '#FF9E2C', crystal: '#FF3B6B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.timber_iron;
  const lanternHex = resolveHex(accentColor, pal.glow);
  const crystalHex = resolveHex(accentColor, pal.crystal);

  const L = strictLayout({
    wallW: 2.0,
    frameH: frameHeight,
    plinthH: 0.24,
    capH: 0.22,
    backWallD: 0.34,
    backWallZ: -0.22,
    postX: 0.72,
    frontPostZ: 0.26,
    postW: 0.16,
    chuteW: 0.96,
    chuteHalfW: 0.48,
    gatePivotY: 1.48,
    gatePivotZ: 0.50,
    leverPivotX: 0.84,
    leverPivotY: 1.38,
    leverPivotZ: 0.26,
    smooth: clamp(roleProfile.smoothness, 2.35, 2.65, 2.5)
  });

  const matRock = makeMat('mat_chute_rock', 'stone_mineral', {
    color: pal.rock, roughness: 0.88, metalness: 0.02, aoYRange: [0, L.frameH]
  });
  const matRockDark = makeMat('mat_chute_rock_dark', 'stone_mineral', {
    color: pal.rockDark, roughness: 0.90, metalness: 0.02, aoYRange: [0, L.frameH]
  });
  const matTimber = makeMat('mat_chute_timber', 'wood_natural', {
    color: pal.timber, roughness: 0.74, metalness: 0.02, aoYRange: [0, L.frameH]
  });
  const matTimberDark = makeMat('mat_chute_timber_dark', 'wood_natural', {
    color: pal.timberDark, roughness: 0.78, metalness: 0.03, aoYRange: [0, L.frameH]
  });
  const matIron = makeMat('mat_chute_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, weathering: 'subtle'
  });
  const matTrim = makeMat('mat_chute_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matGrip = makeMat('mat_chute_grip', 'secondary_trim', {
    color: pal.grip, roughness: 0.46, metalness: 0.04, microKind: 'rubber'
  });
  const matOre = makeMat('mat_chute_ore', 'stone_mineral', {
    color: pal.ore, roughness: 0.84, metalness: 0.14
  });
  const matGlass = makeMat('mat_chute_glass', 'glass_clear', {
    color: '#DDF2FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
  });
  const matLanternCore = makeMat('mat_chute_lantern_core', 'emissive_core', {
    color: lanternHex, roughness: 0.10, metalness: 0.05,
    emissive: lanternHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
    dayEmissive: lanternHex, dayEmissiveIntensity: 0.35,
    nightEmissive: lanternHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });
  const matCrystal = makeMat('mat_chute_crystal', 'emissive_core', {
    color: crystalHex, roughness: 0.14, metalness: 0.16,
    emissive: crystalHex, emissiveIntensity: nightMode ? 1.30 : 0.22,
    dayEmissive: crystalHex, dayEmissiveIntensity: 0.22,
    nightEmissive: crystalHex, nightEmissiveIntensity: 1.30,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.timber_iron;
    const lHex = rHex(applied.accentColor, p.glow);
    const cHex = rHex(applied.accentColor, p.crystal);
    if (matByName.mat_chute_rock) matByName.mat_chute_rock.color.set(p.rock);
    if (matByName.mat_chute_rock_dark) matByName.mat_chute_rock_dark.color.set(p.rockDark);
    if (matByName.mat_chute_timber) matByName.mat_chute_timber.color.set(p.timber);
    if (matByName.mat_chute_timber_dark) matByName.mat_chute_timber_dark.color.set(p.timberDark);
    if (matByName.mat_chute_iron) matByName.mat_chute_iron.color.set(p.iron);
    if (matByName.mat_chute_trim) matByName.mat_chute_trim.color.set(p.trim);
    if (matByName.mat_chute_grip) matByName.mat_chute_grip.color.set(p.grip);
    if (matByName.mat_chute_ore) matByName.mat_chute_ore.color.set(p.ore);
    if (matByName.mat_chute_lantern_core) {
      matByName.mat_chute_lantern_core.color.set(lHex);
      setDayEmissive(matByName.mat_chute_lantern_core, lHex, 0.35);
      setNightEmissive(matByName.mat_chute_lantern_core, lHex, 1.65);
    }
    if (matByName.mat_chute_crystal) {
      matByName.mat_chute_crystal.color.set(cHex);
      setDayEmissive(matByName.mat_chute_crystal, cHex, 0.22);
      setNightEmissive(matByName.mat_chute_crystal, cHex, 1.30);
    }
  });

  // 1. 2.000m Grid-Locked Modular Backing Bulkhead (flat X mating faces)
  const plinth = markNamedPart(makeMesh(
    'chute_base_plinth',
    makeRoundedBox(L.wallW, L.plinthH, 0.44, 0.014, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
    matRockDark
  ));
  plinth.position.set(0, L.plinthH * 0.5, -0.17);
  animGroup.add(plinth);

  const backWallH = L.frameH - L.plinthH - L.capH;
  const backWall = markNamedPart(makeMesh(
    'chute_back_wall',
    makeRoundedBox(L.wallW, backWallH, L.backWallD, 0.012, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
    matRock
  ));
  backWall.position.set(0, L.plinthH + backWallH * 0.5, L.backWallZ);
  animGroup.add(backWall);

  const topCap = markNamedPart(makeMesh(
    'chute_top_cap',
    makeRoundedBox(L.wallW, L.capH, 0.46, 0.014, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
    matTimberDark
  ));
  topCap.position.set(0, L.frameH - L.capH * 0.5, -0.16);
  animGroup.add(topCap);

  // Back-3/4 timber lagging planks & steel tie-backs (strictly inset within |x| <= 0.96)
  const plankGeo = makeRoundedBox(1.88, 0.18, 0.042, 0.008, 1, 2.5);
  for (let i = 0; i < 4; i++) {
    const py = L.plinthH + 0.34 + i * ((backWallH - 0.62) / 3);
    const plank = makeMesh(`back_lagging_plank_${i + 1}`, plankGeo, i % 2 === 0 ? matTimber : matTimberDark);
    plank.position.set(0, py, L.backWallZ - L.backWallD * 0.5 - 0.012);
    plank.rotation.z = (rand() - 0.5) * 0.018;
    animGroup.add(plank);
  }
  plankGeo.dispose();

  const backRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085, backWallH - 0.08, 0.068, 0.008, 1, 2.8));
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const rib = makeMesh(`back_steel_rib_${tag}`, backRibGeo, matIron);
    rib.position.set(sgn * 0.62, L.plinthH + backWallH * 0.5, L.backWallZ - L.backWallD * 0.5 - 0.022);
    animGroup.add(rib);
  }
  backRibGeo.dispose();

  const rockReliefGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32, 0.16, 0.036, 0.012, 1, 2.4));
  const reliefSpots = [[-0.64, 0.68, -0.04], [0.64, 1.05, -0.04], [-0.58, L.frameH - 0.56, -0.04]];
  for (let i = 0; i < reliefSpots.length; i++) {
    const [rx, ry, rz] = reliefSpots[i];
    const stone = makeMesh(`wall_ashlar_relief_${i + 1}`, rockReliefGeo, matRockDark);
    stone.position.set(rx, ry, rz);
    animGroup.add(stone);
  }
  rockReliefGeo.dispose();

  // 2. Heavy Timber Gantry Frame & Iron Base Shoes
  const postH = L.frameH - L.capH - 0.04;
  const frontPostGeo = makeRoundedBox(L.postW, postH, L.postW, 0.014, 2, 2.5);
  const shoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.06, 0.09, L.postW + 0.06, 0.010, 1, 2.8));
  const tieBeamGeo = makeRoundedBox(0.11, 0.13, 0.52, 0.010, 1, 2.5);
  const gussetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.19, 0.16, 0.19, 0.008, 1, 3.0));
  const rivetGeo = new THREE.SphereGeometry(0.013, 8, 6);

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const px = sgn * L.postX;

    const fPost = markNamedPart(makeMesh(`gantry_post_${tag}`, frontPostGeo, matTimber));
    fPost.position.set(px, 0.04 + postH * 0.5, L.frontPostZ);
    animGroup.add(fPost);

    const shoe = makeMesh(`gantry_shoe_${tag}`, shoeGeo, matIron);
    shoe.position.set(px, 0.045, L.frontPostZ);
    animGroup.add(shoe);

    const tieLow = makeMesh(`gantry_tie_low_${tag}`, tieBeamGeo, matTimberDark);
    tieLow.position.set(px, 0.88, 0.04);
    animGroup.add(tieLow);

    const tieTop = makeMesh(`gantry_tie_top_${tag}`, tieBeamGeo, matTimberDark);
    tieTop.position.set(px, L.frameH - L.capH - 0.10, 0.04);
    animGroup.add(tieTop);

    const gusset = makeMesh(`gantry_gusset_${tag}`, gussetGeo, matIron);
    gusset.position.set(px, L.frameH - L.capH - 0.10, L.frontPostZ);
    animGroup.add(gusset);

    const brace = makeStrutBetween(
      `gantry_knee_brace_${tag}`,
      [px, L.frameH - L.capH - 0.44, -0.05],
      [px, L.frameH - L.capH - 0.12, L.frontPostZ - 0.04],
      0.046, matTimberDark, { embed: 0.025, radialSeg: 8, parent: animGroup }
    );
    brace.castShadow = true;

    for (const ry of [0.06, L.frameH - L.capH - 0.14]) {
      const rv = makeMesh(`gantry_rivet_${tag}_${ry > 0.5 ? 'top' : 'bot'}`, rivetGeo, matTrim);
      rv.position.set(px, ry, L.frontPostZ + L.postW * 0.5 + 0.022);
      animGroup.add(rv);
    }
  }
  frontPostGeo.dispose(); shoeGeo.dispose(); tieBeamGeo.dispose(); gussetGeo.dispose();

  const headerBeam = markNamedPart(makeMesh(
    'gantry_front_header',
    makeRoundedBox(1.68, 0.18, 0.18, 0.014, 2, 2.5),
    matTimberDark
  ));
  headerBeam.position.set(0, L.frameH - L.capH - 0.09, L.frontPostZ);
  animGroup.add(headerBeam);

  // 3. Upper Hopper Bin & Sloped Steel-Lined Ore Chute Trough
  const hopperGroup = markNamedPart(new THREE.Group());
  hopperGroup.name = 'ore_hopper_assembly';
  animGroup.add(hopperGroup);

  const hopperTopY = Math.min(L.frameH - 0.42, 2.38);
  const hopperBotY = 1.56;
  const hopperH = hopperTopY - hopperBotY;

  const hopperBack = makeMesh(
    'hopper_back_plate',
    makeRoundedBox(L.chuteW + 0.12, hopperH, 0.075, 0.010, 1, 2.5),
    matTimber
  );
  hopperBack.position.set(0, hopperBotY + hopperH * 0.5, -0.06);
  hopperBack.userData.aoOccluder = false;
  hopperGroup.add(hopperBack);

  const hopperFrontBaffle = makeMesh(
    'hopper_front_baffle',
    makeRoundedBox(L.chuteW + 0.12, hopperH * 0.56, 0.075, 0.010, 1, 2.5),
    matTimber
  );
  hopperFrontBaffle.position.set(0, hopperTopY - hopperH * 0.28, 0.34);
  hopperFrontBaffle.userData.aoOccluder = false;
  hopperGroup.add(hopperFrontBaffle);

  const hopperSideGeo = makeRoundedBox(0.075, hopperH, 0.46, 0.010, 1, 2.5);
  for (const sgn of [-1, 1]) {
    const hSide = makeMesh(`hopper_side_${sgn > 0 ? 'l' : 'r'}`, hopperSideGeo, matTimber);
    hSide.position.set(sgn * (L.chuteHalfW + 0.03), hopperBotY + hopperH * 0.5, 0.14);
    hSide.userData.aoOccluder = false;
    hopperGroup.add(hSide);
  }
  hopperSideGeo.dispose();

  const hopperRim = makeMesh(
    'hopper_top_rim',
    bakeConvexEdgeHighlight(makeRoundedBox(L.chuteW + 0.18, 0.065, 0.50, 0.010, 1, 2.8)),
    matIron
  );
  hopperRim.position.set(0, hopperTopY + 0.02, 0.14);
  hopperGroup.add(hopperRim);

  // Sloped steel chute floor & flared cheek walls (cantilevered forward to +Z)
  const slideBed = markNamedPart(makeMesh(
    'chute_slide_bed',
    bakeConvexEdgeHighlight(makeRoundedBox(L.chuteW, 0.072, 0.96, 0.010, 2, 2.6)),
    matIron
  ));
  slideBed.position.set(0, 1.34, 0.32);
  slideBed.rotation.x = 0.48;
  slideBed.userData.aoOccluder = false;
  hopperGroup.add(slideBed);

  // Ribbed iron wear strips under the slide bed
  const wearStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.chuteW + 0.06, 0.042, 0.072, 0.006, 1, 2.8));
  for (const [si, sz, sy] of [[1, 0.14, 1.39], [2, 0.44, 1.24], [3, 0.68, 1.12]]) {
    const strap = makeMesh(`chute_under_strap_${si}`, wearStrapGeo, matTrim);
    strap.position.set(0, sy, sz);
    strap.rotation.x = 0.48;
    hopperGroup.add(strap);
  }
  wearStrapGeo.dispose();

  // Extruded iron chute cheek plates (axis: 'x' maps 2D (u,v) -> 3D (-w, v, u), so u -> +Z)
  const cheekPts = [
    [-0.08, 1.48],
    [0.74, 1.08],
    [0.74, 1.38],
    [0.36, 1.62],
    [-0.08, 1.76]
  ];
  const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, 0.056, 0.008, {
    axis: 'x', cornerRadius: 0.012, bevelSegments: 1
  }));
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const cheek = markNamedPart(makeMesh(`chute_cheek_${tag}`, cheekGeo, matIron));
    cheek.position.set(sgn * (L.chuteHalfW + 0.012), 0, 0);
    cheek.userData.aoOccluder = false;
    hopperGroup.add(cheek);

    // Heavy under-chute support strut anchoring nose to front gantry post
    makeStrutBetween(
      `chute_support_strut_${tag}`,
      [sgn * L.postX, 0.64, L.frontPostZ],
      [sgn * (L.chuteHalfW - 0.06), 1.14, 0.60],
      0.036, matIron, { embed: 0.025, radialSeg: 8, parent: animGroup }
    );
  }
  cheekGeo.dispose();

  // 4. Articulated Hinged Sector Gate (gate_pivot) & Side Counterweight Lever (lever_pivot)
  const gatePivot = markNamedPart(mountPivotAtLocal('gate_pivot', animGroup, [0, L.gatePivotY, L.gatePivotZ], {
    role: 'chute_gate_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-62, 0] },
    defaultOpenRatio: openAmount
  }));
  const gateOffset = makeOffsetGroup(gatePivot, 'gate_open_offset', { rot: [-openAmount * 0.96, 0, 0] });

  const gateAxle = makeMesh(
    'gate_pivot_axle',
    makeLatheProfile([[0, -0.54], [0.028, -0.54], [0.028, 0.54], [0, 0.54]], 10),
    matTrim
  );
  gateAxle.rotation.z = Math.PI * 0.5;
  gateOffset.add(gateAxle);

  const gateArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038, 0.34, 0.064, 0.008, 1, 2.8));
  for (const sgn of [-1, 1]) {
    const gArm = makeMesh(`gate_sector_arm_${sgn > 0 ? 'l' : 'r'}`, gateArmGeo, matIron);
    gArm.position.set(sgn * (L.chuteHalfW - 0.04), -0.15, 0.11);
    gArm.rotation.x = -0.42;
    gateOffset.add(gArm);
  }
  gateArmGeo.dispose();

  const gatePlate = markNamedPart(makeMesh(
    'chute_gate_plate',
    bakeConvexEdgeHighlight(makeRoundedBox(L.chuteW - 0.06, 0.32, 0.048, 0.010, 2, 2.6)),
    matIron
  ));
  gatePlate.position.set(0, -0.24, 0.21);
  gatePlate.rotation.x = -0.32;
  gateOffset.add(gatePlate);

  const gateLip = makeMesh(
    'chute_gate_lip',
    bakeConvexEdgeHighlight(makeRoundedBox(L.chuteW - 0.04, 0.056, 0.068, 0.008, 1, 2.8)),
    matTrim
  );
  gateLip.position.set(0, -0.37, 0.25);
  gateLip.rotation.x = -0.32;
  gateOffset.add(gateLip);

  for (const rx of [-0.32, 0, 0.32]) {
    const rv = makeMesh(`gate_rivet_${rx === 0 ? 'c' : rx > 0 ? 'l' : 'r'}`, rivetGeo, matTrim);
    rv.position.set(rx, -0.22, 0.24);
    gateOffset.add(rv);
  }
  rivetGeo.dispose();

  // Ratchet sector plate mounted on right gantry post
  const ratchetPlate = makeMesh(
    'lever_ratchet_plate',
    bakeConvexEdgeHighlight(makeRoundedBox(0.032, 0.26, 0.24, 0.008, 1, 2.8)),
    matIron
  );
  ratchetPlate.position.set(L.leverPivotX - 0.04, L.leverPivotY, L.leverPivotZ);
  animGroup.add(ratchetPlate);

  // Articulated Side Lever (strictly inside |x| <= 0.92)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.leverPivotX, L.leverPivotY, L.leverPivotZ], {
    role: 'lever_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-55, 15] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_open_offset', { rot: [-openAmount * 0.85, 0, 0] });

  const leverHub = makeMesh(
    'lever_hub',
    makeLatheProfile([[0, -0.05], [0.045, -0.05], [0.045, 0.05], [0, 0.05]], 10),
    matTrim
  );
  leverHub.rotation.z = Math.PI * 0.5;
  leverOffset.add(leverHub);

  const leverRod = markNamedPart(makeMesh(
    'lever_arm_rod',
    bakeConvexEdgeHighlight(makeRoundedBox(0.036, 0.66, 0.042, 0.008, 1, 2.8)),
    matIron
  ));
  leverRod.position.set(0.02, 0.14, 0);
  leverOffset.add(leverRod);

  const leverGrip = makeMesh(
    'lever_handle_grip',
    makeLatheProfile([[0, 0], [0.026, 0.01], [0.032, 0.09], [0.032, 0.20], [0.024, 0.22], [0, 0.22]], 10),
    matGrip
  );
  leverGrip.position.set(0.02, 0.44, 0);
  leverOffset.add(leverGrip);

  const rBall = 0.072;
  const counterweight = makeMesh(
    'lever_counterweight',
    bakeConvexEdgeHighlight(makeSmoothBlob(rBall, { wSeg: 10, hSeg: 8, amp: 0.02, freq: 2.0, seed: 11 })),
    matIron
  );
  counterweight.position.set(0.02, -0.21, 0);
  leverOffset.add(counterweight);

  // Horizontal linkage shaft bridging right gantry post into chute cheek
  makeStrutBetween(
    'lever_linkage_shaft',
    [L.chuteHalfW, L.leverPivotY, L.leverPivotZ],
    [L.leverPivotX, L.leverPivotY, L.leverPivotZ],
    0.024, matTrim, { embed: 0.02, radialSeg: 8, parent: animGroup }
  );

  // 5. Industrial Stencil Warning Decal on Front Header
  const matSignDecal = makeCanvasDecal('mat_chute_sign_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B3038';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#E6A82E';
    for (let x = -h; x < w + h; x += 28) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 0);
      ctx2d.lineTo(x + 14, 0);
      ctx2d.lineTo(x - 6, 22);
      ctx2d.lineTo(x - 20, 22);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.strokeStyle = '#E6A82E';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#FFF4D4';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ORE CHUTE 04', w * 0.5, h * 0.62, w - 28);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.15 });

  mountSurfaceDecal('chute_header_sign', headerBeam, matSignDecal, [0.52, 0.14], {
    face: '+z',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045,
    parent: animGroup
  });

  // 6. Optional Structure 1: Faceted Ore Load & Glowing Mineral Crystals
  if (hasOreLoad) {
    const oreSpecs = [
      { pos: [-0.22, hopperTopY - 0.06, 0.12], rOre: 0.21, seed: 3, sx: 1.2, sy: 0.78, sz: 0.95 },
      { pos: [0.18, hopperTopY - 0.02, 0.10], rOre: 0.23, seed: 7, sx: 1.15, sy: 0.85, sz: 1.05 },
      { pos: [-0.02, hopperTopY + 0.08, 0.16], rOre: 0.19, seed: 13, sx: 1.1, sy: 0.82, sz: 0.9 },
      { pos: [-0.14, 1.48, 0.34], rOre: 0.15, seed: 19, sx: 1.05, sy: 0.76, sz: 1.0 },
      { pos: [0.16, 1.44, 0.38], rOre: 0.14, seed: 23, sx: 1.0, sy: 0.78, sz: 1.1 }
    ];
    for (let i = 0; i < oreSpecs.length; i++) {
      const sp = oreSpecs[i];
      const oGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(sp.rOre, {
        wSeg: 8, hSeg: 6, amp: 0.18, freq: 2.6, scaleX: sp.sx, scaleY: sp.sy, scaleZ: sp.sz, seed: sp.seed
      })));
      const boulder = markNamedPart(makeMesh(`ore_boulder_${i + 1}`, oGeo, matOre));
      boulder.position.set(sp.pos[0], sp.pos[1], sp.pos[2]);
      boulder.rotation.set(0.2 * i, 0.9 * i, 0.15 * i);
      hopperGroup.add(boulder);
      oGeo.dispose();
    }

    const crysGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.068, 0)));
    const crysSpots = [
      [-0.24, hopperTopY + 0.06, 0.18, 0.3, 0.4, -0.25],
      [0.14, hopperTopY + 0.12, 0.14, -0.2, 0.8, 0.3],
      [0.02, 1.56, 0.36, 0.35, 0.2, -0.15]
    ];
    for (let i = 0; i < crysSpots.length; i++) {
      const [cx, cy, cz, rx, ry, rz] = crysSpots[i];
      const cr = makeMesh(`ore_crystal_${i + 1}`, crysGeo, matCrystal, false);
      cr.position.set(cx, cy, cz);
      cr.rotation.set(rx, ry, rz);
      cr.scale.set(0.75, 1.45, 0.75);
      hopperGroup.add(cr);
    }
    crysGeo.dispose();

    // Two spilled ore chunks resting cleanly on top of the floor plinth
    const spillGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.085, {
      wSeg: 7, hSeg: 5, amp: 0.16, freq: 2.8, scaleX: 1.1, scaleY: 0.72, scaleZ: 1.0, seed: 31
    })));
    for (const [si, sx, sz] of [[1, -0.34, 0.14], [2, 0.28, 0.18]]) {
      const chunk = makeMesh(`ore_spill_chunk_${si}`, spillGeo, matOre);
      chunk.position.set(sx, 0.055, sz);
      chunk.rotation.y = si * 1.1;
      animGroup.add(chunk);
    }
    spillGeo.dispose();
  }

  // 7. Optional Structure 2: Asymmetric Hanging Brass Miner's Lantern (left post, |x| <= 0.95)
  if (hasMinerLantern) {
    const lX = -0.84;
    const lTopY = L.frameH - L.capH - 0.34;

    makeStrutBetween(
      'lantern_jib_arm',
      [-L.postX, lTopY + 0.02, L.frontPostZ],
      [lX, lTopY + 0.02, L.frontPostZ + 0.06],
      0.018, matIron, { embed: 0.02, radialSeg: 8, parent: animGroup }
    );
    makeStrutBetween(
      'lantern_jib_brace',
      [-L.postX, lTopY - 0.18, L.frontPostZ],
      [lX + 0.04, lTopY + 0.01, L.frontPostZ + 0.04],
      0.014, matIron, { embed: 0.02, radialSeg: 8, parent: animGroup }
    );

    const lanternBody = markNamedPart(new THREE.Group());
    lanternBody.name = 'miner_lantern';
    lanternBody.position.set(lX, lTopY - 0.16, L.frontPostZ + 0.06);
    animGroup.add(lanternBody);

    const rLantern = 0.082;
    const capGeo = makeLatheProfile([
      [0, 0.16], [0.022, 0.16], [0.036, 0.12], [rLantern + 0.012, 0.08], [rLantern, 0.06], [0, 0.06]
    ], 10);
    const lCap = makeMesh('lantern_brass_cap', capGeo, matTrim);
    lanternBody.add(lCap);
    capGeo.dispose();

    const baseGeo = makeLatheProfile([
      [0, -0.13], [rLantern + 0.008, -0.13], [rLantern + 0.012, -0.09], [rLantern - 0.006, -0.07], [0, -0.07]
    ], 10);
    const lBase = makeMesh('lantern_brass_base', baseGeo, matTrim);
    lanternBody.add(lBase);
    baseGeo.dispose();

    const glassGeo = makeLatheProfile([
      [rLantern - 0.014, -0.072], [rLantern - 0.008, 0.0], [rLantern - 0.014, 0.062]
    ], 12);
    const lGlass = makeMesh('lantern_glass_globe', glassGeo, matGlass, false);
    lanternBody.add(lGlass);
    glassGeo.dispose();

    const coreGeo = makeFaceted(new THREE.OctahedronGeometry(0.034, 0));
    const lCore = makeMesh('lantern_emissive_core', coreGeo, matLanternCore, false);
    lCore.position.set(0, -0.005, 0);
    lCore.scale.set(0.85, 1.35, 0.85);
    lanternBody.add(lCore);
    coreGeo.dispose();

    for (let i = 0; i < 3; i++) {
      const ang = (i * Math.PI * 2) / 3;
      const gx = Math.cos(ang) * (rLantern - 0.002);
      const gz = Math.sin(ang) * (rLantern - 0.002);
      makeStrutBetween(
        `lantern_guard_${i + 1}`,
        [gx, -0.09, gz],
        [gx, 0.075, gz],
        0.007, matTrim, { embed: 0.01, radialSeg: 6, parent: lanternBody }
      );
    }
  }

  // 8. Standard Modular & Interactive Sockets + Analytical Colliders
  addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], {
    accepts: ['modular_wall']
  });
  addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['modular_wall']
  });
  addSocket('interior_socket', animGroup, [0, 1.06, 0.68], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_impact']
  });
  addSocket('top_stack', animGroup, [0, L.frameH, -0.16], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([plinth, backWall, topCap, headerBeam], {
    name: 'col_chute_frame',
    type: 'box',
    parentNode: animGroup,
    layer: 'architecture'
  });
  addAutoCollider(hopperGroup, {
    name: 'col_chute_hopper',
    type: 'box',
    parentNode: animGroup,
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