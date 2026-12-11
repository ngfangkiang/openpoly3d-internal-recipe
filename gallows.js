// Asset: gallows | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Stylized medieval wooden gallows with hollow under-deck bay, double hinged trapdoor,
// articulated release lever, asymmetric cantilevered timber beam, optional side stairs, and hanging lantern.

export const meta = {
  id: 'gallows',
  name: 'Wooden Gallows',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.65,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_mechanism', 'customizable_colorway'],
  sceneTags: ['dungeon', 'medieval', 'gallows', 'scaffold', 'trap', 'prop', 'wood'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Platform deck center above the trapdoor for characters or props',
    interior_socket: 'Open under-deck bay beneath the hinged trapdoor leaves',
    slot_1: 'Hanging bracket point on the front-left lantern post for small props or status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'weathered_oak',
      options: ['weathered_oak', 'dark_dungeon', 'frontier_pine']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    deckWidth: {
      type: 'number',
      group: 'proportion',
      default: 2.10,
      min: 1.80,
      max: 2.60,
      step: 0.10
    },
    hasSideStairs: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasLanternPost: {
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
      label: 'Weathered Oak Gallows',
      values: {
        colorway: 'weathered_oak',
        accentColor: '',
        deckWidth: 2.10,
        hasSideStairs: true,
        hasLanternPost: true,
        openAmount: 0.0,
        nightMode: false
      }
    },
    compact_min: {
      label: 'Compact Dungeon Scaffold',
      values: {
        colorway: 'dark_dungeon',
        accentColor: '',
        deckWidth: 1.80,
        hasSideStairs: false,
        hasLanternPost: false,
        openAmount: 0.0,
        nightMode: false
      }
    },
    grand_max: {
      label: 'Grand Frontier Gallows',
      values: {
        colorway: 'frontier_pine',
        accentColor: '',
        deckWidth: 2.60,
        hasSideStairs: true,
        hasLanternPost: true,
        openAmount: 0.5,
        nightMode: false
      }
    },
    night_or_state: {
      label: 'Lantern-Lit Night Scaffold',
      values: {
        colorway: 'dark_dungeon',
        accentColor: '#FF9E2C',
        deckWidth: 2.20,
        hasSideStairs: true,
        hasLanternPost: true,
        openAmount: 0.8,
        nightMode: true
      }
    },
    alt_silhouette: {
      label: 'Minimal Post & Lantern',
      values: {
        colorway: 'frontier_pine',
        accentColor: '#00E5FF',
        deckWidth: 2.00,
        hasSideStairs: false,
        hasLanternPost: true,
        openAmount: 0.3,
        nightMode: false
      }
    }
  },
  relatedAssets: [
    'wooden_pillory_stocks',
    'dungeon_iron_cage',
    'medieval_notice_board',
    'wrought_iron_lantern_post'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight, wrapRibbonOnSurface,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['weathered_oak', 'dark_dungeon', 'frontier_pine'], 'weathered_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const deckWidth = clamp(options.deckWidth, 1.80, 2.60, 2.10);
  const hasSideStairs = options.hasSideStairs !== undefined ? Boolean(options.hasSideStairs) : true;
  const hasLanternPost = options.hasLanternPost !== undefined ? Boolean(options.hasLanternPost) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, deckWidth, hasSideStairs, hasLanternPost, openAmount, nightMode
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
    weathered_oak: {
      wood: '#8F643E',
      darkWood: '#634328',
      stone: '#7A818C',
      iron: '#39404A',
      brass: '#C99848',
      rope: '#C9B182',
      grip: '#9E3434',
      flame: '#FF9E2C'
    },
    dark_dungeon: {
      wood: '#5E4634',
      darkWood: '#413025',
      stone: '#626873',
      iron: '#2D333C',
      brass: '#A88952',
      rope: '#B09C76',
      grip: '#7D2C3A',
      flame: '#FF8C24'
    },
    frontier_pine: {
      wood: '#AD7B4C',
      darkWood: '#7D5432',
      stone: '#8D877D',
      iron: '#42474F',
      brass: '#D9A74A',
      rope: '#D6C094',
      grip: '#B33B2E',
      flame: '#FFB347'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.weathered_oak;
  const flameHex = resolveHex(accentColor, pal.flame);
  const smooth = roleProfile.smoothness || 2.35;

  const deckW = deckWidth;
  const deckD = 1.66;
  const deckY = 0.88;
  const deckThick = 0.078;
  const plinthH = 0.12;
  const postW = 0.145;
  const mainPostW = 0.185;
  const mainPostH = 2.26;
  const trapW = 0.84;
  const trapD = 0.76;
  const trapZ = 0.08;
  const leafW = trapW * 0.5 - 0.008;
  const mainPostX = -deckW * 0.5 + 0.24;
  const beamY = deckY + mainPostH - 0.14;
  const beamEndX = 0.42;
  const leverX = deckW * 0.5 - 0.24;
  const leverZ = deckD * 0.5 - 0.24;
  const lanternX = -deckW * 0.5 + 0.16;
  const lanternZ = deckD * 0.5 - 0.16;
  const rRivet = 0.013;
  const rRope = 0.017;
  const rRing = 0.048;

  const L = strictLayout({
    deckW, deckD, deckY, deckThick, plinthH, postW, mainPostW, mainPostH,
    trapW, trapD, trapZ, leafW, mainPostX, beamY, beamEndX,
    leverX, leverZ, lanternX, lanternZ, rRivet, rRope, rRing,
    hasSideStairs, hasLanternPost
  });

  const matWood = makeMat('mat_gallows_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.02, weathering: 'subtle'
  });
  const matDarkWood = makeMat('mat_gallows_dark_wood', 'secondary_trim', {
    color: pal.darkWood, roughness: 0.72, metalness: 0.03, microKind: 'wood', weathering: 'subtle'
  });
  const matStone = makeMat('mat_gallows_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: 'subtle'
  });
  const matIron = makeMat('mat_gallows_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_gallows_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90
  });
  const matRope = makeMat('mat_gallows_rope', 'cloth_accent', {
    color: pal.rope, roughness: 0.84, metalness: 0.0, microKind: 'woven_basket'
  });
  const matGrip = makeMat('mat_gallows_grip', 'cloth_accent', {
    color: pal.grip, roughness: 0.64, metalness: 0.03, microKind: 'leather'
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#DDF0FA', roughness: 0.12, metalness: 0.12,
    transparent: true, opacity: 0.42, depthWrite: false
  });
  const matFlame = makeMat('mat_lantern_flame', 'emissive_core', {
    color: flameHex, roughness: 0.14, metalness: 0.10,
    emissive: flameHex, emissiveIntensity: nightMode ? 1.65 : 0.24,
    dayEmissive: flameHex, dayEmissiveIntensity: 0.24,
    nightEmissive: flameHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.weathered_oak;
    const fHex = rHex(applied.accentColor, p.flame);
    if (matByName.mat_gallows_wood) matByName.mat_gallows_wood.color.set(p.wood);
    if (matByName.mat_gallows_dark_wood) matByName.mat_gallows_dark_wood.color.set(p.darkWood);
    if (matByName.mat_gallows_stone) matByName.mat_gallows_stone.color.set(p.stone);
    if (matByName.mat_gallows_iron) matByName.mat_gallows_iron.color.set(p.iron);
    if (matByName.mat_gallows_brass) matByName.mat_gallows_brass.color.set(p.brass);
    if (matByName.mat_gallows_rope) matByName.mat_gallows_rope.color.set(p.rope);
    if (matByName.mat_gallows_grip) matByName.mat_gallows_grip.color.set(p.grip);
    if (matByName.mat_lantern_flame) {
      matByName.mat_lantern_flame.color.set(fHex);
      setDayEmissive(matByName.mat_lantern_flame, fHex, 0.24);
      setNightEmissive(matByName.mat_lantern_flame, fHex, 1.65);
    }
  });

  const baseGroup = makeGroup('scaffold_base_group');
  animGroup.add(baseGroup);

  const cornerX = L.deckW * 0.5 - 0.15;
  const cornerZ = L.deckD * 0.5 - 0.15;
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24, L.plinthH, 0.24, 0.018, 2, smooth, 0.90));
  const supportPostGeo = makeRoundedBox(L.postW, L.deckY - L.deckThick - L.plinthH + 0.06, L.postW, 0.016, 2, smooth);
  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.026, 0.055, L.postW + 0.026, 0.008, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const plinth = makeMesh(`footing_plinth_${tag}`, plinthGeo, matStone);
      plinth.position.set(sx * cornerX, L.plinthH * 0.5, sz * cornerZ);
      baseGroup.add(plinth);

      const post = makeMesh(`support_post_${tag}`, supportPostGeo, matDarkWood);
      post.position.set(sx * cornerX, L.plinthH + (L.deckY - L.deckThick - L.plinthH) * 0.5, sz * cornerZ);
      baseGroup.add(post);

      const collar = makeMesh(`post_collar_${tag}`, collarGeo, matIron);
      collar.position.set(sx * cornerX, L.plinthH + 0.03, sz * cornerZ);
      baseGroup.add(collar);
    }
  }
  plinthGeo.dispose(); supportPostGeo.dispose(); collarGeo.dispose();

  const joistH = 0.115;
  const joistThick = 0.105;
  const joistY = L.deckY - L.deckThick - joistH * 0.5 + 0.008;
  const fbJoistLen = Math.max(0.4, cornerX * 2 - L.postW + 0.02);
  const lrJoistLen = Math.max(0.4, cornerZ * 2 - L.postW + 0.02);

  const fbJoistGeo = makeRoundedBox(fbJoistLen, joistH, joistThick, 0.012, 2, smooth);
  const lrJoistGeo = makeRoundedBox(joistThick, joistH, lrJoistLen, 0.012, 2, smooth);

  for (const sz of [-1, 1]) {
    const j = makeMesh(`rim_joist_${sz > 0 ? 'front' : 'rear'}`, fbJoistGeo, matDarkWood);
    j.position.set(0, joistY, sz * cornerZ);
    baseGroup.add(j);
  }
  for (const sx of [-1, 1]) {
    const j = makeMesh(`rim_joist_${sx > 0 ? 'left' : 'right'}`, lrJoistGeo, matDarkWood);
    j.position.set(sx * cornerX, joistY, 0);
    baseGroup.add(j);
  }
  fbJoistGeo.dispose(); lrJoistGeo.dispose();

  makeStrutBetween('under_brace_rear_1', [-cornerX + 0.02, L.plinthH + 0.06, -cornerZ], [cornerX - 0.02, joistY - 0.02, -cornerZ], [0.042, 0.042], matDarkWood, { embed: 0.02, radialSeg: 8, parent: baseGroup });
  makeStrutBetween('under_brace_rear_2', [cornerX - 0.02, L.plinthH + 0.06, -cornerZ], [-cornerX + 0.02, joistY - 0.02, -cornerZ], [0.042, 0.042], matDarkWood, { embed: 0.02, radialSeg: 8, parent: baseGroup });
  makeStrutBetween('under_brace_side_r', [-cornerX, L.plinthH + 0.08, -cornerZ + 0.02], [-cornerX, joistY - 0.02, cornerZ - 0.02], [0.040, 0.040], matDarkWood, { embed: 0.02, radialSeg: 8, parent: baseGroup });
  makeStrutBetween('under_brace_side_l', [cornerX, L.plinthH + 0.08, cornerZ - 0.02], [cornerX, joistY - 0.02, -cornerZ + 0.02], [0.040, 0.040], matDarkWood, { embed: 0.02, radialSeg: 8, parent: baseGroup });

  const deckPlankY = L.deckY - L.deckThick * 0.5;
  const frontMinZ = L.trapZ + L.trapD * 0.5;
  const frontSpanZ = L.deckD * 0.5 - frontMinZ;
  const rearMaxZ = L.trapZ - L.trapD * 0.5;
  const rearSpanZ = rearMaxZ - (-L.deckD * 0.5);
  const sideSpanX = L.deckW * 0.5 - L.trapW * 0.5;

  const frontRows = 2;
  const frontPlankD = frontSpanZ / frontRows - 0.012;
  const frontPlankGeo = makeRoundedBox(L.deckW, L.deckThick, frontPlankD, 0.012, 2, smooth);
  for (let i = 0; i < frontRows; i++) {
    const pz = frontMinZ + (i + 0.5) * (frontSpanZ / frontRows);
    const p = makeMesh(`deck_plank_front_${i + 1}`, frontPlankGeo, i % 2 === 0 ? matWood : matDarkWood);
    p.position.set(0, deckPlankY, pz);
    p.rotation.z = (rand() - 0.5) * 0.012;
    baseGroup.add(p);
  }
  frontPlankGeo.dispose();

  const rearRows = 3;
  const rearPlankD = rearSpanZ / rearRows - 0.012;
  const rearPlankGeo = makeRoundedBox(L.deckW, L.deckThick, rearPlankD, 0.012, 2, smooth);
  for (let i = 0; i < rearRows; i++) {
    const pz = -L.deckD * 0.5 + (i + 0.5) * (rearSpanZ / rearRows);
    const p = makeMesh(`deck_plank_rear_${i + 1}`, rearPlankGeo, i % 2 === 0 ? matWood : matDarkWood);
    p.position.set(0, deckPlankY, pz);
    p.rotation.z = (rand() - 0.5) * 0.012;
    baseGroup.add(p);
  }
  rearPlankGeo.dispose();

  const sideRows = 4;
  const sidePlankD = L.trapD / sideRows - 0.010;
  const sidePlankGeo = makeRoundedBox(sideSpanX - 0.008, L.deckThick, sidePlankD, 0.012, 2, smooth);
  for (const sx of [-1, 1]) {
    const px = sx * (L.trapW * 0.5 + sideSpanX * 0.5 + 0.002);
    for (let i = 0; i < sideRows; i++) {
      const pz = rearMaxZ + (i + 0.5) * (L.trapD / sideRows);
      const p = makeMesh(`deck_plank_${sx > 0 ? 'l' : 'r'}_${i + 1}`, sidePlankGeo, i % 2 === 0 ? matWood : matDarkWood);
      p.position.set(px, deckPlankY, pz);
      p.rotation.x = (rand() - 0.5) * 0.012;
      baseGroup.add(p);
    }
  }
  sidePlankGeo.dispose();

  const wellTrimH = 0.024;
  const wellTrimY = L.deckY + wellTrimH * 0.5 - 0.006;
  const trimFBGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.trapW + 0.068, wellTrimH, 0.032, 0.006, 1, 2.8));
  const trimLRGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032, wellTrimH, L.trapD + 0.004, 0.006, 1, 2.8));
  for (const sz of [-1, 1]) {
    const t = makeMesh(`trap_frame_${sz > 0 ? 'f' : 'b'}`, trimFBGeo, matIron);
    t.position.set(0, wellTrimY, L.trapZ + sz * (L.trapD * 0.5 + 0.016));
    baseGroup.add(t);
  }
  for (const sx of [-1, 1]) {
    const t = makeMesh(`trap_frame_${sx > 0 ? 'l' : 'r'}`, trimLRGeo, matIron);
    t.position.set(sx * (L.trapW * 0.5 + 0.016), wellTrimY, L.trapZ);
    baseGroup.add(t);
  }
  trimFBGeo.dispose(); trimLRGeo.dispose();

  const leafGeo = makeRoundedBox(L.leafW, L.deckThick * 0.84, L.trapD - 0.016, 0.010, 2, smooth);
  const leafStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.leafW * 0.86, 0.016, 0.052, 0.004, 1, 2.8));
  const leafUnderBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.leafW * 0.78, 0.024, 0.044, 0.005, 1, 2.8));
  const trapSwingRad = openAmount * 1.48;

  const doorLPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [L.trapW * 0.5, deckPlankY, L.trapZ], {
    role: 'trapdoor_leaf_l',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [0, 95] },
    defaultOpenRatio: openAmount
  }));
  const doorLOffset = makeOffsetGroup(doorLPivot, 'door_l_offset', { rot: [0, 0, trapSwingRad] });
  const leafL = markNamedPart(makeMesh('trapdoor_leaf_l', leafGeo, matWood));
  leafL.position.set(-L.leafW * 0.5 - 0.002, 0, 0);
  doorLOffset.add(leafL);
  for (const [si, sz] of [[1, -0.22], [2, 0.22]]) {
    const strap = makeMesh(`trapdoor_strap_l_${si}`, leafStrapGeo, matIron);
    strap.position.set(-L.leafW * 0.46, L.deckThick * 0.44, sz);
    doorLOffset.add(strap);
    const rv = makeMesh(`trapdoor_rivet_l_${si}`, rivetGeo, matBrass);
    rv.position.set(-L.leafW * 0.78, L.deckThick * 0.54, sz);
    doorLOffset.add(rv);
  }
  const underBarL = makeMesh('trapdoor_underbar_l', leafUnderBarGeo, matIron);
  underBarL.position.set(-L.leafW * 0.5, -L.deckThick * 0.46, 0);
  doorLOffset.add(underBarL);

  const doorRPivot = markNamedPart(mountPivotAtLocal('door_r_pivot', animGroup, [-L.trapW * 0.5, deckPlankY, L.trapZ], {
    role: 'trapdoor_leaf_r',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorROffset = makeOffsetGroup(doorRPivot, 'door_r_offset', { rot: [0, 0, -trapSwingRad] });
  const leafR = markNamedPart(makeMesh('trapdoor_leaf_r', leafGeo, matWood));
  leafR.position.set(L.leafW * 0.5 + 0.002, 0, 0);
  doorROffset.add(leafR);
  for (const [si, sz] of [[1, -0.22], [2, 0.22]]) {
    const strap = makeMesh(`trapdoor_strap_r_${si}`, leafStrapGeo, matIron);
    strap.position.set(L.leafW * 0.46, L.deckThick * 0.44, sz);
    doorROffset.add(strap);
    const rv = makeMesh(`trapdoor_rivet_r_${si}`, rivetGeo, matBrass);
    rv.position.set(L.leafW * 0.78, L.deckThick * 0.54, sz);
    doorROffset.add(rv);
  }
  const underBarR = makeMesh('trapdoor_underbar_r', leafUnderBarGeo, matIron);
  underBarR.position.set(L.leafW * 0.5, -L.deckThick * 0.46, 0);
  doorROffset.add(underBarR);

  leafGeo.dispose(); leafStrapGeo.dispose(); leafUnderBarGeo.dispose();

  const leverBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14, 0.09, 0.26, 0.012, 2, 2.6));
  const leverBox = markNamedPart(makeMesh('lever_ratchet_housing', leverBoxGeo, matIron));
  leverBox.position.set(L.leverX, L.deckY + 0.036, L.leverZ);
  animGroup.add(leverBox);
  leverBoxGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.leverX, L.deckY + 0.06, L.leverZ], {
    role: 'release_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-40, 40] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_pull_offset', { rot: [(openAmount - 0.5) * 1.12, 0, 0] });

  const leverShaftGeo = makeTaperedTube([[0, 0, 0], [0, 0.46, 0], [0, 0.72, 0.04]], [0.022, 0.017, 0.015], 10, 10);
  const leverShaft = markNamedPart(makeMesh('lever_shaft', leverShaftGeo, matIron));
  leverOffset.add(leverShaft);
  leverShaftGeo.dispose();

  const gripGeo = makeLatheProfile(
    [[0, 0.0], [0.022, 0.01], [0.028, 0.04], [0.026, 0.14], [0.031, 0.175], [0.022, 0.195], [0, 0.205]],
    12
  );
  const leverGrip = markNamedPart(makeMesh('lever_handle_grip', gripGeo, matGrip));
  leverGrip.position.set(0, 0.68, 0.038);
  leverGrip.rotation.x = 0.14;
  leverOffset.add(leverGrip);
  gripGeo.dispose();

  const knobCap = makeMesh('lever_brass_cap', new THREE.SphereGeometry(0.025, 10, 8), matBrass);
  knobCap.position.set(0, 0.885, 0.066);
  leverOffset.add(knobCap);

  makeStrutBetween('lever_linkage_rod', [L.leverX, L.deckY - 0.03, L.leverZ], [L.trapW * 0.5 + 0.01, L.deckY - 0.06, L.trapZ + 0.14], [0.014, 0.014], matIron, { embed: 0.02, radialSeg: 8, parent: animGroup });

  const frameGroup = makeGroup('gallows_timber_frame');
  animGroup.add(frameGroup);

  const mainPostGeo = makeRoundedBox(L.mainPostW, L.mainPostH, L.mainPostW, 0.020, 2, smooth);
  const mainPost = markNamedPart(makeMesh('gallows_main_post', mainPostGeo, matWood));
  mainPost.position.set(L.mainPostX, L.deckY + L.mainPostH * 0.5 - 0.03, L.trapZ);
  frameGroup.add(mainPost);
  mainPostGeo.dispose();

  const postFootBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.mainPostW + 0.042, 0.14, L.mainPostW + 0.042, 0.012, 1, 2.8));
  const postFootBracket = makeMesh('main_post_base_bracket', postFootBracketGeo, matIron);
  postFootBracket.position.set(L.mainPostX, L.deckY + 0.06, L.trapZ);
  frameGroup.add(postFootBracket);
  postFootBracketGeo.dispose();

  const beamLen = L.beamEndX - (L.mainPostX - L.mainPostW * 0.5 - 0.16);
  const beamCenterX = (L.beamEndX + (L.mainPostX - L.mainPostW * 0.5 - 0.16)) * 0.5;
  const beamGeo = makeRoundedBox(beamLen, 0.175, 0.165, 0.020, 2, smooth);
  const topBeam = markNamedPart(makeMesh('gallows_crossbeam', beamGeo, matWood));
  topBeam.position.set(beamCenterX, L.beamY, L.trapZ);
  frameGroup.add(topBeam);
  beamGeo.dispose();

  const capPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24, 0.042, 0.21, 0.008, 1, 2.8));
  const capPlate = makeMesh('crossbeam_post_cap', capPlateGeo, matIron);
  capPlate.position.set(L.mainPostX, L.beamY + 0.095, L.trapZ);
  frameGroup.add(capPlate);
  capPlateGeo.dispose();

  const endCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046, 0.195, 0.185, 0.010, 1, 2.8));
  const endCap = makeMesh('crossbeam_tip_cap', endCapGeo, matIron);
  endCap.position.set(L.beamEndX - 0.012, L.beamY, L.trapZ);
  frameGroup.add(endCap);
  endCapGeo.dispose();

  makeStrutBetween(
    'gallows_knee_brace',
    [L.mainPostX + 0.04, L.beamY - 0.72, L.trapZ],
    [L.mainPostX + 0.72, L.beamY - 0.04, L.trapZ],
    [0.068, 0.068],
    matDarkWood,
    { embed: 0.05, radialSeg: 8, parent: frameGroup }
  );

  makeStrutBetween(
    'gallows_rear_buttress',
    [L.mainPostX, L.deckY + 0.02, -L.deckD * 0.5 + 0.16],
    [L.mainPostX, L.deckY + 0.96, L.trapZ - 0.04],
    [0.058, 0.058],
    matDarkWood,
    { embed: 0.04, radialSeg: 8, parent: frameGroup }
  );

  const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0], [0.24, 0], [0, -0.24]],
    0.022, 0.005, { axis: 'z', cornerRadius: 0.012, bevelSegments: 1 }
  ));
  for (const sz of [-1, 1]) {
    const g = makeMesh(`beam_gusset_${sz > 0 ? 'f' : 'b'}`, gussetGeo, matIron);
    g.position.set(L.mainPostX + L.mainPostW * 0.5 - 0.01, L.beamY - 0.065, L.trapZ + sz * (0.088));
    frameGroup.add(g);
    const rv = makeMesh(`gusset_rivet_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
    rv.position.set(L.mainPostX + L.mainPostW * 0.5 + 0.055, L.beamY - 0.12, L.trapZ + sz * (0.102));
    frameGroup.add(rv);
  }
  gussetGeo.dispose();

  const cleatGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.03, -0.09], [0.03, -0.09], [0.05, -0.03], [0.05, 0.03], [0.03, 0.09], [-0.03, 0.09], [-0.04, 0.03], [-0.04, -0.03]],
    0.042, 0.006, { axis: 'x', cornerRadius: 0.008, bevelSegments: 1 }
  ));
  const cleat = markNamedPart(makeMesh('rope_tie_cleat', cleatGeo, matIron));
  cleat.position.set(L.mainPostX - L.mainPostW * 0.5 - 0.022, L.deckY + 0.92, L.trapZ);
  frameGroup.add(cleat);
  cleatGeo.dispose();

  const ironRing = makeMesh('beam_hanging_ring', new THREE.TorusGeometry(L.rRing, 0.013, 8, 16), matIron);
  ironRing.position.set(0, L.beamY - 0.105, L.trapZ);
  frameGroup.add(ironRing);

  const wrapGeo = wrapRibbonOnSurface(0.102, -0.09, 0.09, {
    turns: 4, samples: 40, thickness: 0.018, width: 0.026, embed: 0.004, profile: 'round'
  });
  const ropeWrap = markNamedPart(makeMesh('beam_rope_wrap', wrapGeo, matRope));
  ropeWrap.rotation.z = Math.PI * 0.5;
  ropeWrap.position.set(0, L.beamY, L.trapZ);
  frameGroup.add(ropeWrap);
  wrapGeo.dispose();

  const anchorRopeGeo = makeTaperedTube(
    [
      [L.mainPostX - L.mainPostW * 0.5 - 0.02, L.deckY + 0.92, L.trapZ],
      [L.mainPostX - L.mainPostW * 0.5 - 0.02, L.beamY - 0.02, L.trapZ],
      [L.mainPostX + 0.04, L.beamY + 0.095, L.trapZ],
      [0, L.beamY + 0.095, L.trapZ]
    ],
    L.rRope, 18, 8
  );
  const anchorRope = makeMesh('beam_anchor_rope', anchorRopeGeo, matRope);
  frameGroup.add(anchorRope);
  anchorRopeGeo.dispose();

  const dropRopeGeo = makeTaperedTube(
    [
      [0, L.beamY - 0.08, L.trapZ],
      [0.012, L.beamY - 0.45, L.trapZ + 0.008],
      [-0.008, L.beamY - 0.78, L.trapZ - 0.005],
      [0, L.deckY + 1.24, L.trapZ]
    ],
    [L.rRope, L.rRope, L.rRope * 1.15, L.rRope * 1.35], 16, 8
  );
  const dropRope = markNamedPart(makeMesh('hanging_rope_line', dropRopeGeo, matRope));
  frameGroup.add(dropRope);
  dropRopeGeo.dispose();

  const knotCoilGeo = makeLatheProfile(
    [[0, 0], [0.032, 0.01], [0.038, 0.045], [0.036, 0.095], [0.030, 0.135], [0, 0.145]],
    10
  );
  const knotCoil = makeMesh('rope_knot_coil', knotCoilGeo, matRope);
  knotCoil.position.set(0, L.deckY + 1.12, L.trapZ);
  frameGroup.add(knotCoil);
  knotCoilGeo.dispose();

  const matEdictDecal = makeCanvasDecal('mat_edict_notice_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#E8D6B3';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#6B4E2E';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#3B2818';
    ctx2d.font = 'bold 28px serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('ROYAL EDICT', w * 0.5, 52, w - 36);
    ctx2d.fillStyle = '#523B26';
    for (let li = 0; li < 4; li++) {
      ctx2d.fillRect(32, 76 + li * 24, w - 64 - (li % 2) * 26, 8);
    }
    ctx2d.fillStyle = '#9E2A2B';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.72, h - 42, 22, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 4;
    ctx2d.stroke();
  }, { width: 256, height: 256, roughness: 0.78, metalness: 0.02 });

  const noticeBoardGeo = makeRoundedBox(0.16, 0.24, 0.022, 0.006, 1, 2.6);
  const noticeBoard = markNamedPart(makeMesh('edict_notice_board', noticeBoardGeo, matDarkWood));
  noticeBoard.position.set(L.mainPostX, L.deckY + 1.18, L.trapZ + L.mainPostW * 0.5 + 0.012);
  noticeBoard.rotation.z = -0.04;
  frameGroup.add(noticeBoard);
  noticeBoardGeo.dispose();

  mountSurfaceDecal('edict_parchment_decal', noticeBoard, matEdictDecal, [0.135, 0.205], {
    face: '+z',
    surfaceOffset: 0.0045,
    parent: frameGroup
  });

  const railGroup = makeGroup('rear_balustrade');
  animGroup.add(railGroup);
  const railZ = -L.deckD * 0.5 + 0.085;
  const railH = 0.78;
  const balPostGeo = makeRoundedBox(0.082, railH, 0.082, 0.012, 2, smooth);
  const balPostXs = [-L.deckW * 0.5 + 0.16, 0, L.deckW * 0.5 - 0.16];
  for (const [bi, bx] of balPostXs.entries()) {
    const bp = makeMesh(`rear_baluster_${bi + 1}`, balPostGeo, matDarkWood);
    bp.position.set(bx, L.deckY + railH * 0.5 - 0.02, railZ);
    railGroup.add(bp);
  }
  balPostGeo.dispose();

  const railSpanW = L.deckW - 0.24;
  const topRailGeo = makeRoundedBox(railSpanW, 0.068, 0.095, 0.014, 2, smooth);
  const midRailGeo = makeRoundedBox(railSpanW - 0.06, 0.052, 0.058, 0.010, 2, smooth);
  const topRail = makeMesh('rear_top_rail', topRailGeo, matWood);
  topRail.position.set(0, L.deckY + railH - 0.01, railZ);
  railGroup.add(topRail);
  const midRail = makeMesh('rear_mid_rail', midRailGeo, matWood);
  midRail.position.set(0, L.deckY + railH * 0.48, railZ);
  railGroup.add(midRail);
  topRailGeo.dispose(); midRailGeo.dispose();

  let stairsGroup = null;
  if (L.hasSideStairs) {
    stairsGroup = markNamedPart(makeGroup('side_stairs_group'));
    animGroup.add(stairsGroup);

    const stairZ = -0.06;
    const stairW = 0.72;
    const stairRun = 0.86;
    const stepCount = 4;
    const stairStartX = L.deckW * 0.5 - 0.02;
    const stairEndX = L.deckW * 0.5 + stairRun;

    for (const sz of [-1, 1]) {
      const stringerZ = stairZ + sz * (stairW * 0.5 - 0.045);
      makeStrutBetween(
        `stair_stringer_${sz > 0 ? 'f' : 'b'}`,
        [stairEndX, 0.04, stringerZ],
        [stairStartX, L.deckY - 0.05, stringerZ],
        [0.045, 0.045],
        matDarkWood,
        { embed: 0.02, radialSeg: 8, parent: stairsGroup }
      );
    }

    const treadGeo = makeRoundedBox(0.22, 0.056, stairW, 0.010, 2, smooth);
    for (let si = 0; si < stepCount; si++) {
      const frac = (si + 0.5) / stepCount;
      const sx = stairEndX - frac * stairRun;
      const sy = (si + 1) * (L.deckY / (stepCount + 0.25));
      const tread = makeMesh(`stair_step_${si + 1}`, treadGeo, si % 2 === 0 ? matWood : matDarkWood);
      tread.position.set(sx, sy, stairZ);
      tread.rotation.z = (rand() - 0.5) * 0.014;
      stairsGroup.add(tread);
    }
    treadGeo.dispose();

    const stairPostGeo = makeRoundedBox(0.072, 0.76, 0.072, 0.010, 2, smooth);
    const botPostZ = stairZ - stairW * 0.5 + 0.045;
    const botPost = makeMesh('stair_handrail_post_bot', stairPostGeo, matDarkWood);
    botPost.position.set(stairEndX - 0.04, 0.38, botPostZ);
    stairsGroup.add(botPost);
    const topPost = makeMesh('stair_handrail_post_top', stairPostGeo, matDarkWood);
    topPost.position.set(stairStartX + 0.04, L.deckY + 0.34, botPostZ);
    stairsGroup.add(topPost);
    stairPostGeo.dispose();

    makeStrutBetween(
      'stair_handrail_bar',
      [stairEndX - 0.04, 0.74, botPostZ],
      [stairStartX + 0.04, L.deckY + 0.70, botPostZ],
      [0.032, 0.032],
      matWood,
      { embed: 0.02, radialSeg: 8, parent: stairsGroup }
    );
  }

  let lanternGroup = null;
  if (L.hasLanternPost) {
    lanternGroup = markNamedPart(makeGroup('lantern_post_assembly'));
    animGroup.add(lanternGroup);

    const lPostH = 1.56;
    const lPostGeo = makeRoundedBox(0.095, lPostH, 0.095, 0.014, 2, smooth);
    const lPost = makeMesh('lantern_timber_post', lPostGeo, matDarkWood);
    lPost.position.set(L.lanternX, L.deckY + lPostH * 0.5 - 0.02, L.lanternZ);
    lanternGroup.add(lPost);
    lPostGeo.dispose();

    const lCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.12, 0.055, 0.12, 0.008, 1, 2.8));
    const lCollar = makeMesh('lantern_post_collar', lCollarGeo, matIron);
    lCollar.position.set(L.lanternX, L.deckY + 0.04, L.lanternZ);
    lanternGroup.add(lCollar);
    lCollarGeo.dispose();

    const armY = L.deckY + lPostH - 0.10;
    const lanternHangZ = L.lanternZ + 0.30;
    const armGeo = makeTaperedTube(
      [
        [L.lanternX, armY, L.lanternZ],
        [L.lanternX, armY + 0.04, L.lanternZ + 0.16],
        [L.lanternX, armY - 0.01, lanternHangZ]
      ],
      [0.020, 0.016, 0.014], 12, 8
    );
    const lArm = makeMesh('lantern_iron_arm', armGeo, matIron);
    lanternGroup.add(lArm);
    armGeo.dispose();

    makeStrutBetween(
      'lantern_arm_scroll',
      [L.lanternX, armY - 0.22, L.lanternZ + 0.03],
      [L.lanternX, armY + 0.01, L.lanternZ + 0.18],
      [0.012, 0.012],
      matIron,
      { embed: 0.015, radialSeg: 8, parent: lanternGroup }
    );

    const lanY = armY - 0.21;
    makeStrutBetween('lantern_chain', [L.lanternX, armY - 0.01, lanternHangZ], [L.lanternX, lanY + 0.11, lanternHangZ], [0.009, 0.009], matIron, { embed: 0.012, radialSeg: 6, parent: lanternGroup });

    const lanRoofGeo = makeLatheProfile([[0, 0.09], [0.035, 0.07], [0.105, 0.0], [0.095, -0.015], [0, -0.015]], 6);
    const lanRoof = makeMesh('lantern_hood', lanRoofGeo, matIron);
    lanRoof.position.set(L.lanternX, lanY + 0.075, lanternHangZ);
    lanternGroup.add(lanRoof);
    lanRoofGeo.dispose();

    const lanBaseGeo = makeLatheProfile([[0, -0.025], [0.088, -0.02], [0.098, 0.015], [0, 0.015]], 6);
    const lanBase = makeMesh('lantern_base', lanBaseGeo, matIron);
    lanBase.position.set(L.lanternX, lanY - 0.095, lanternHangZ);
    lanternGroup.add(lanBase);
    lanBaseGeo.dispose();

    const lanGlassGeo = makeLatheProfile([[0, -0.08], [0.074, -0.08], [0.082, 0.07], [0, 0.07]], 6);
    const lanGlass = makeMesh('lantern_glass_body', lanGlassGeo, matGlass, false);
    lanGlass.position.set(L.lanternX, lanY - 0.01, lanternHangZ);
    lanternGroup.add(lanGlass);
    lanGlassGeo.dispose();

    const flameGeo = makeFaceted(makeLatheProfile([[0, -0.04], [0.032, -0.02], [0.038, 0.01], [0.018, 0.048], [0, 0.068]], 6));
    const flame = markNamedPart(makeMesh('lantern_flame_core', flameGeo, matFlame, false));
    flame.position.set(L.lanternX, lanY - 0.015, lanternHangZ);
    lanternGroup.add(flame);
    flameGeo.dispose();

    addSocket('slot_1', animGroup, [L.lanternX, armY - 0.02, lanternHangZ], [0, 0, 0], {
      accepts: ['prop_small', 'vfx_status']
    });
  } else {
    addSocket('slot_1', animGroup, [L.lanternX, L.deckY + 0.02, L.lanternZ], [0, 0, 0], {
      accepts: ['prop_small', 'vfx_status']
    });
  }

  rivetGeo.dispose();

  addSocket('top_stack', animGroup, [0, L.deckY, L.trapZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'character_rider']
  });
  addSocket('interior_socket', animGroup, [0, L.deckY * 0.42, L.trapZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });

  addAutoCollider(baseGroup, {
    name: 'col_scaffold_deck',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(frameGroup, {
    name: 'col_gallows_frame',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (stairsGroup) {
    addAutoCollider(stairsGroup, {
      name: 'col_side_stairs',
      type: 'box',
      parentNode: animGroup,
      layer: 'prop'
    });
  }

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