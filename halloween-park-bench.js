// Asset: halloween_park_bench | Pack: holiday | OpenPoly3D V1.0 Recipe
// Sculpted gothic timber & wrought-iron Halloween bench with hinged trick-or-treat seat chest,
// optional shepherd's-hook lantern post, and carved jack-o'-lantern cluster.

export const meta = {
  id: 'halloween_park_bench',
  name: 'Halloween Park Bench',
  pack: 'holiday',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.05,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'seating_bench', 'holiday_luminaire', 'customizable_colorway'],
  sceneTags: ['holiday', 'halloween', 'bench', 'pumpkin', 'lantern', 'gothic', 'wood', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    seat_point_1: 'Left seating position on the hinged timber bench deck',
    seat_point_2: 'Right seating position on the hinged timber bench deck',
    interior_socket: 'Inside the hollow under-seat trick-or-treat storage chest',
    top_stack: 'Center of the bench seat deck for stacking pumpkins or props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'midnight_oak',
      options: ['midnight_oak', 'haunted_birch', 'witching_plum']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    benchWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.50,
      min: 1.20,
      max: 1.80,
      step: 0.10
    },
    hasLanternPost: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    pumpkinCount: {
      type: 'integer',
      group: 'structure',
      default: 2,
      min: 0,
      max: 3,
      step: 1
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
      label: 'Midnight Pumpkin Bench',
      values: { colorway: 'midnight_oak', accentColor: '', benchWidth: 1.50, hasLanternPost: true, pumpkinCount: 2, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Birch Bench',
      values: { colorway: 'haunted_birch', accentColor: '', benchWidth: 1.20, hasLanternPost: false, pumpkinCount: 0, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Witching Bench',
      values: { colorway: 'witching_plum', accentColor: '', benchWidth: 1.80, hasLanternPost: true, pumpkinCount: 3, openAmount: 0.6, nightMode: false }
    },
    night_or_state: {
      label: 'All Hallows Lantern Glow',
      values: { colorway: 'midnight_oak', accentColor: '#FF9E2C', benchWidth: 1.50, hasLanternPost: true, pumpkinCount: 3, openAmount: 0.4, nightMode: true }
    },
    alt_silhouette: {
      label: 'Eerie Emerald Bench',
      values: { colorway: 'haunted_birch', accentColor: '#39FF14', benchWidth: 1.60, hasLanternPost: false, pumpkinCount: 2, openAmount: 0.2, nightMode: false }
    }
  },
  relatedAssets: [
    'halloween_jack_o_lantern_cluster',
    'gothic_wrought_iron_lamp_post',
    'trick_or_treat_candy_cauldron',
    'spooky_wooden_signpost'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeSmoothBlob, makeFaceted, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['midnight_oak', 'haunted_birch', 'witching_plum'], 'midnight_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const benchWidth = clamp(options.benchWidth, 1.20, 1.80, 1.50);
  const hasLanternPost = options.hasLanternPost !== undefined ? Boolean(options.hasLanternPost) : true;
  const pumpkinCount = clampInt(options.pumpkinCount, 0, 3, 2);
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, benchWidth, hasLanternPost, pumpkinCount, openAmount, nightMode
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
    midnight_oak:  { wood: '#5A3D2B', woodDark: '#3E291D', iron: '#2A2F38', brass: '#D4A24C', pumpkin: '#E66C1E', stem: '#3D5C34', cushion: '#4B284D', glow: '#FF9E2C' },
    haunted_birch: { wood: '#9E8F7A', woodDark: '#6E6354', iron: '#343A44', brass: '#B8C4D0', pumpkin: '#DE7A22', stem: '#4B633A', cushion: '#2B423A', glow: '#76FF03' },
    witching_plum: { wood: '#4A3147', woodDark: '#301F2E', iron: '#262834', brass: '#E0AE48', pumpkin: '#EB6424', stem: '#3B5432', cushion: '#6D2345', glow: '#C74DFF' }
  };
  const pal = PALETTES[colorway] || PALETTES.midnight_oak;
  const glowHex = resolveHex(accentColor, pal.glow);

  const smooth = roleProfile.smoothness || 2.35;
  const seatH = 0.45;
  const legH = 0.14;
  const slatThick = 0.036;
  const chestH = seatH - legH - slatThick;
  const chestW = benchWidth - 0.14;
  const chestD = 0.44;
  const seatD = 0.50;
  const lidHingeY = legH + chestH;
  const lidHingeZ = -chestD * 0.5;
  const backTiltRad = -0.17;
  const backH = 0.54;
  const armH = 0.65;
  const postX = benchWidth * 0.5 + 0.045;
  const postZ = lidHingeZ - 0.035;

  const L = strictLayout({
    benchW: benchWidth,
    seatH,
    legH,
    slatThick,
    chestW,
    chestH,
    chestD,
    seatD,
    lidHingeY,
    lidHingeZ,
    backTiltRad,
    backH,
    armH,
    postX,
    postZ,
    hasLanternPost,
    pumpkinCount
  });

  const matWood = makeMat('mat_bench_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.02, weathering: 'subtle'
  });
  const matWoodDark = makeMat('mat_bench_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.80, metalness: 0.02, weathering: 'subtle'
  });
  const matIron = makeMat('mat_bench_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, weathering: 'subtle'
  });
  const matBrass = makeMat('mat_bench_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matPumpkin = makeMat('mat_halloween_pumpkin', 'organic_skin', {
    color: pal.pumpkin, roughness: 0.52, metalness: 0.02, aoMode: 'warm'
  });
  const matStem = makeMat('mat_pumpkin_stem', 'wood_natural', {
    color: pal.stem, roughness: 0.84, metalness: 0.02, microKind: 'bark'
  });
  const matLiner = makeMat('mat_chest_liner', 'cloth_accent', {
    color: pal.cushion, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#FFE5B4', roughness: 0.12, metalness: 0.10,
    transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_halloween_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.05,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.midnight_oak;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_bench_wood) matByName.mat_bench_wood.color.set(p.wood);
    if (matByName.mat_bench_wood_dark) matByName.mat_bench_wood_dark.color.set(p.woodDark);
    if (matByName.mat_bench_iron) matByName.mat_bench_iron.color.set(p.iron);
    if (matByName.mat_bench_brass) matByName.mat_bench_brass.color.set(p.brass);
    if (matByName.mat_halloween_pumpkin) matByName.mat_halloween_pumpkin.color.set(p.pumpkin);
    if (matByName.mat_pumpkin_stem) matByName.mat_pumpkin_stem.color.set(p.stem);
    if (matByName.mat_chest_liner) matByName.mat_chest_liner.color.set(p.cushion);
    if (matByName.mat_halloween_glow) {
      matByName.mat_halloween_glow.color.set(gHex);
      setDayEmissive(matByName.mat_halloween_glow, gHex, 0.35);
      setNightEmissive(matByName.mat_halloween_glow, gHex, 1.65);
    }
  });

  // 1. Hollow Under-Seat Storage Chest Base
  const chestGeo = makeRecessedPanel(L.chestW, L.chestH, L.chestD, 0.044, L.chestH * 0.74, 0.012, { upAxis: '+y' });
  const chestBase = markNamedPart(makeMesh('bench_storage_base', chestGeo, matWood));
  chestBase.position.set(0, L.legH + L.chestH * 0.5, 0);
  animGroup.add(chestBase);
  chestGeo.dispose();

  const linerMesh = makeMesh('bench_chest_liner', makeRoundedBox(L.chestW - 0.11, 0.022, L.chestD - 0.11, 0.006, 1, smooth), matLiner);
  linerMesh.position.set(0, L.legH + L.chestH * 0.30, 0);
  animGroup.add(linerMesh);

  // Trick-or-treat candy stash inside hollow seat cavity
  const treatMoundGeo = makeSmoothBlob(0.16, { wSeg: 10, hSeg: 8, amp: 0.09, freq: 3.2, scaleX: 1.5, scaleY: 0.42, scaleZ: 0.85, seed: 13 });
  const treatMound = makeMesh('bench_treat_stash', treatMoundGeo, matPumpkin);
  treatMound.position.set(-0.14, L.legH + L.chestH * 0.44, 0.01);
  animGroup.add(treatMound);
  treatMoundGeo.dispose();

  const candyGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036, 0)));
  for (const [ci, cx, cz] of [[1, 0.16, -0.04], [2, 0.25, 0.05], [3, -0.02, 0.06]]) {
    const candy = makeMesh(`bench_candy_treat_${ci}`, candyGemGeo, ci === 2 ? matGlow : matBrass, false);
    candy.position.set(cx, L.legH + L.chestH * 0.46, cz);
    candy.rotation.set(0.35 * ci, 0.8 * ci, 0.25 * ci);
    animGroup.add(candy);
  }
  candyGemGeo.dispose();

  // Front decorative Halloween crest plaque mounted cleanly proud of chest wall
  const plaqueFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.34, 0.125, 0.018, 0.007, 2, 2.5));
  const plaqueFrame = markNamedPart(makeMesh('bench_front_plaque', plaqueFrameGeo, matWoodDark));
  mountOnBounds(plaqueFrame, chestBase, '+z', 0.004, [0, 0.005, 0], animGroup);
  plaqueFrameGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_bench_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B1D1A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.18, h * 0.5, 18, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.beginPath();
    ctx2d.arc(w * 0.82, h * 0.5, 18, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#FFF0C2';
    ctx2d.font = 'bold 26px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ALL HALLOWS', w * 0.5, h * 0.52, w - 110);
  }, { width: 256, height: 96, roughness: 0.36, metalness: 0.22 });
  mountSurfaceDecal('bench_front_decal', plaqueFrame, matPlaqueDecal, [0.30, 0.095], {
    face: '+z', surfaceOffset: 0.0045, parent: animGroup
  });

  // 2. Turned Gothic Iron Legs, Corner Brackets & Bottom Stretcher Rails
  const legGeo = makeLatheProfile([
    [0, 0], [0.044, 0], [0.042, 0.025], [0.026, 0.065], [0.036, 0.105], [0.032, L.legH + 0.024], [0, L.legH + 0.024]
  ], 10);
  const cornerPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056, L.chestH + 0.016, 0.056, 0.010, 2, 2.5));
  const rivetGeo = new THREE.SphereGeometry(0.010, 6, 5);

  for (const sx of [-1, 1]) {
    const xSide = sx * (L.chestW * 0.5 - 0.028);
    for (const sz of [-1, 1]) {
      const zSide = sz * (L.chestD * 0.5 - 0.028);
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const leg = markNamedPart(makeMesh(`bench_leg_${tag}`, legGeo, matIron));
      leg.position.set(xSide, 0, zSide);
      animGroup.add(leg);

      const post = makeMesh(`bench_corner_post_${tag}`, cornerPostGeo, matIron);
      post.position.set(sx * (L.chestW * 0.5 - 0.010), L.legH + L.chestH * 0.5, sz * (L.chestD * 0.5 - 0.010));
      animGroup.add(post);

      const rivet = makeMesh(`bench_corner_rivet_${tag}`, rivetGeo, matBrass);
      rivet.position.set(sx * (L.chestW * 0.5 - 0.010), L.legH + L.chestH * 0.78, sz * (L.chestD * 0.5 + 0.016));
      animGroup.add(rivet);
    }
    makeStrutBetween(
      `bench_side_stretcher_${sx > 0 ? 'l' : 'r'}`,
      [xSide, 0.068, -L.chestD * 0.5 + 0.028],
      [xSide, 0.068, L.chestD * 0.5 - 0.028],
      0.015, matIron, { parent: animGroup, embed: 0.015 }
    );
  }
  makeStrutBetween(
    'bench_rear_stretcher',
    [-L.chestW * 0.5 + 0.028, 0.068, -L.chestD * 0.5 + 0.028],
    [L.chestW * 0.5 - 0.028, 0.068, -L.chestD * 0.5 + 0.028],
    0.014, matIron, { parent: animGroup, embed: 0.015 }
  );
  legGeo.dispose(); cornerPostGeo.dispose();

  // 3. Sculpted Gothic Wrought-Iron Armrests (Left & Right)
  const armBracketPts = [
    [-0.22, 0.0], [0.22, 0.0], [0.22, 0.16], [0.16, 0.24],
    [0.06, 0.18], [0.0, 0.24], [-0.06, 0.18], [-0.16, 0.24], [-0.22, 0.16]
  ];
  const armBracketGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(armBracketPts, 0.028, 0.006, { axis: 'x', cornerRadius: 0.010, bevelSegments: 1 }));
  const armRailGeo = makeTaperedTube([
    [0, 0, -0.23], [0, 0.022, -0.06], [0, 0.014, 0.16], [0, -0.018, 0.25]
  ], [0.022, 0.024, 0.022, 0.018], 14, 8, { profile: 'd_trim' });
  const finialGeo = makeLatheProfile([[0, 0], [0.020, 0.012], [0.024, 0.032], [0.014, 0.052], [0, 0.064]], 10);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const armX = sx * (L.chestW * 0.5 + 0.024);
    const armBracket = markNamedPart(makeMesh(`bench_arm_frame_${tag}`, armBracketGeo, matIron));
    armBracket.position.set(armX, L.seatH - 0.04, 0.01);
    animGroup.add(armBracket);

    const armRail = makeMesh(`bench_arm_rail_${tag}`, armRailGeo, matWoodDark);
    armRail.position.set(armX, L.armH, 0.01);
    animGroup.add(armRail);

    const finial = makeMesh(`bench_arm_finial_${tag}`, finialGeo, matBrass);
    finial.position.set(armX, L.armH + 0.012, 0.22);
    animGroup.add(finial);
  }
  armBracketGeo.dispose(); armRailGeo.dispose();

  // 4. Hinged Slatted Seat Deck (Zeroed Rest Pose + Preview Offset)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-72, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.22, 0, 0] });

  const slatW = L.chestW + 0.02;
  const slatD = (L.seatD - 0.036) / 3;
  const slatGeo = bakeConvexEdgeHighlight(makeRoundedBox(slatW, L.slatThick, slatD, 0.010, 2, smooth));
  for (let i = 0; i < 3; i++) {
    const sz = 0.02 + slatD * 0.5 + i * (slatD + 0.012);
    const slat = markNamedPart(makeMesh(`bench_seat_slat_${i + 1}`, slatGeo, i === 1 ? matWoodDark : matWood));
    slat.position.set(0, L.slatThick * 0.5, sz);
    lidOffset.add(slat);
  }
  slatGeo.dispose();

  const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052, 0.012, L.seatD - 0.04, 0.004, 1, 2.8));
  for (const [si, sx] of [[1, -L.chestW * 0.30], [2, L.chestW * 0.30]]) {
    const strap = makeMesh(`bench_lid_strap_${si}`, strapGeo, matIron);
    strap.position.set(sx, L.slatThick + 0.004, L.seatD * 0.5);
    lidOffset.add(strap);

    const hingeKnuckle = makeMesh(`bench_hinge_knuckle_${si}`, new THREE.CylinderGeometry(0.016, 0.016, 0.068, 8), matBrass);
    hingeKnuckle.rotation.z = Math.PI * 0.5;
    hingeKnuckle.position.set(sx, 0.006, 0.0);
    lidOffset.add(hingeKnuckle);

    for (const rz of [0.10, L.seatD - 0.09]) {
      const rvt = makeMesh(`bench_strap_rivet_${si}_${rz > 0.2 ? 'f' : 'b'}`, rivetGeo, matBrass);
      rvt.position.set(sx, L.slatThick + 0.010, rz);
      lidOffset.add(rvt);
    }
  }
  strapGeo.dispose();

  const claspMesh = makeMesh('bench_lid_clasp', bakeConvexEdgeHighlight(makeRoundedBox(0.072, 0.068, 0.020, 0.006, 1, 2.8)), matBrass);
  claspMesh.position.set(0, -0.012, L.seatD - 0.008);
  lidOffset.add(claspMesh);
  rivetGeo.dispose();

  // 5. Tilted Gothic Backrest with Carved Bat-Moon Crest & Rear Bracing
  const backGroup = makeGroup('bench_backrest_group');
  backGroup.position.set(0, L.lidHingeY - 0.01, L.lidHingeZ - 0.022);
  backGroup.rotation.x = L.backTiltRad;
  animGroup.add(backGroup);

  const stileGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058, L.backH + 0.06, 0.046, 0.010, 2, 2.5));
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const stile = markNamedPart(makeMesh(`bench_back_stile_${tag}`, stileGeo, matIron));
    stile.position.set(sx * (L.chestW * 0.5 - 0.02), L.backH * 0.5, 0);
    backGroup.add(stile);

    const topFinial = makeMesh(`bench_back_finial_${tag}`, finialGeo, matBrass);
    topFinial.position.set(sx * (L.chestW * 0.5 - 0.02), L.backH + 0.025, 0);
    backGroup.add(topFinial);
  }
  stileGeo.dispose(); finialGeo.dispose();

  const backRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.chestW - 0.04, 0.062, 0.036, 0.010, 2, smooth));
  const backLowRail = makeMesh('bench_back_rail_low', backRailGeo, matWood);
  backLowRail.position.set(0, 0.10, 0);
  const backTopRail = markNamedPart(makeMesh('bench_back_rail_top', backRailGeo, matWood));
  backTopRail.position.set(0, L.backH - 0.06, 0);
  backGroup.add(backLowRail, backTopRail);
  backRailGeo.dispose();

  // Central gothic bat-wing crown crest
  const batCrestPts = [
    [-0.24, 0.0], [-0.18, 0.11], [-0.08, 0.09], [0, 0.16],
    [0.08, 0.09], [0.18, 0.11], [0.24, 0.0], [0.14, -0.04],
    [0.06, -0.01], [0, -0.06], [-0.06, -0.01], [-0.14, -0.04]
  ];
  const batCrestGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(batCrestPts, 0.032, 0.007, { axis: 'z', cornerRadius: 0.008, bevelSegments: 1 }));
  const batCrest = markNamedPart(makeMesh('bench_bat_crest', batCrestGeo, matIron));
  batCrest.position.set(0, L.backH - 0.02, 0);
  backGroup.add(batCrest);
  batCrestGeo.dispose();

  const crestMoon = makeMesh('bench_crest_moon', makeLatheProfile([[0, 0], [0.046, 0], [0.046, 0.014], [0, 0.014]], 14), matGlow, false);
  crestMoon.rotation.x = Math.PI * 0.5;
  crestMoon.position.set(0, L.backH + 0.025, 0.014);
  backGroup.add(crestMoon);

  // Vertical wrought-iron picket bars & rear cross-braces for back_34 detail
  const picketCount = Math.max(4, Math.round(L.chestW / 0.24));
  const picketSpan = L.chestW - 0.22;
  for (let i = 0; i < picketCount; i++) {
    const u = picketCount === 1 ? 0 : (i / (picketCount - 1) - 0.5);
    const px = u * picketSpan;
    makeStrutBetween(`bench_back_picket_${i + 1}`, [px, 0.10, 0], [px, L.backH - 0.06, 0], 0.011, matIron, { parent: backGroup, embed: 0.015 });
  }
  makeStrutBetween('bench_rear_brace_l', [-L.chestW * 0.34, 0.10, -0.020], [0, L.backH - 0.08, -0.020], 0.010, matBrass, { parent: backGroup, embed: 0.012 });
  makeStrutBetween('bench_rear_brace_r', [L.chestW * 0.34, 0.10, -0.020], [0, L.backH - 0.08, -0.020], 0.010, matBrass, { parent: backGroup, embed: 0.012 });

  // 6. Asymmetric Shepherd's-Hook Lantern Post & Hanging Gothic Lantern (Structure Knob)
  if (L.hasLanternPost) {
    const postBaseGeo = makeLatheProfile([[0, 0], [0.072, 0], [0.066, 0.035], [0.042, 0.11], [0.028, 0.16], [0, 0.16]], 10);
    const postBase = markNamedPart(makeMesh('lantern_post_base', postBaseGeo, matIron));
    postBase.position.set(L.postX, 0, L.postZ);
    animGroup.add(postBase);
    postBaseGeo.dispose();

    const hookTipX = L.postX + 0.18;
    const hookTipY = 1.38;
    const hookTipZ = L.postZ + 0.18;
    const postCurvePts = [
      [L.postX, 0.12, L.postZ],
      [L.postX, 0.85, L.postZ],
      [L.postX + 0.01, 1.38, L.postZ + 0.02],
      [L.postX + 0.09, 1.54, L.postZ + 0.10],
      [hookTipX, 1.49, hookTipZ],
      [hookTipX, hookTipY, hookTipZ]
    ];
    const postShaft = markNamedPart(makeMesh('lantern_post_shaft', makeTaperedTube(postCurvePts, [0.024, 0.021, 0.018, 0.015, 0.013, 0.011], 24, 8), matIron));
    animGroup.add(postShaft);

    // Structural clamping collars bridging lantern post to left bench side
    makeStrutBetween('lantern_post_clamp_low', [L.chestW * 0.5 - 0.01, L.legH + L.chestH * 0.55, L.postZ], [L.postX, L.legH + L.chestH * 0.55, L.postZ], 0.014, matBrass, { parent: animGroup, embed: 0.014 });
    makeStrutBetween('lantern_post_clamp_hi', [L.chestW * 0.5 - 0.02, L.seatH + 0.24, L.lidHingeZ - 0.06], [L.postX, L.seatH + 0.24, L.postZ], 0.012, matBrass, { parent: animGroup, embed: 0.014 });

    // Hanging Gothic Lantern Assembly
    const lanTopY = hookTipY - 0.085;
    const lanMidY = lanTopY - 0.125;
    makeStrutBetween('lantern_chain_link', [hookTipX, hookTipY + 0.01, hookTipZ], [hookTipX, lanTopY + 0.03, hookTipZ], 0.007, matBrass, { parent: animGroup, embed: 0.010 });

    const lanCapGeo = makeLatheProfile([[0, 0.095], [0.026, 0.070], [0.095, 0.012], [0.095, 0], [0, 0]], 6);
    const lanCap = markNamedPart(makeMesh('lantern_roof_cap', lanCapGeo, matIron));
    lanCap.position.set(hookTipX, lanTopY - 0.01, hookTipZ);
    animGroup.add(lanCap);
    lanCapGeo.dispose();

    const lanBotGeo = makeLatheProfile([[0, 0], [0.042, 0.02], [0.078, 0.042], [0, 0.042]], 6);
    const lanBot = makeMesh('lantern_base_cup', lanBotGeo, matIron);
    lanBot.position.set(hookTipX, lanMidY - 0.11, hookTipZ);
    animGroup.add(lanBot);
    lanBotGeo.dispose();

    const lanGlassGeo = makeLatheProfile([[0.066, 0], [0.082, 0.165]], 6);
    const lanGlass = makeMesh('lantern_glass_body', lanGlassGeo, matGlass, false);
    lanGlass.position.set(hookTipX, lanMidY - 0.072, hookTipZ);
    animGroup.add(lanGlass);
    lanGlassGeo.dispose();

    const flameGeo = makeLatheProfile([[0, 0], [0.026, 0.018], [0.030, 0.048], [0.016, 0.082], [0, 0.105]], 8);
    const flameMesh = markNamedPart(makeMesh('lantern_flame_core', flameGeo, matGlow, false));
    flameMesh.position.set(hookTipX, lanMidY - 0.055, hookTipZ);
    animGroup.add(flameMesh);
    flameGeo.dispose();

    for (let ci = 0; ci < 4; ci++) {
      const ang = (ci / 4) * Math.PI * 2 + Math.PI * 0.25;
      const dx = Math.cos(ang);
      const dz = Math.sin(ang);
      makeStrutBetween(
        `lantern_cage_rib_${ci + 1}`,
        [hookTipX + dx * 0.068, lanMidY - 0.078, hookTipZ + dz * 0.068],
        [hookTipX + dx * 0.086, lanTopY - 0.005, hookTipZ + dz * 0.086],
        0.006, matIron, { parent: animGroup, embed: 0.008 }
      );
    }
  }

  // 7. Carved Jack-o'-Lantern Cluster (Structure Knob: 0..3, Sum-of-Radii Grounded)
  if (L.pumpkinCount > 0) {
    const pumpkinSpecs = [
      { idx: 1, x: -L.benchW * 0.5 - 0.25, z: 0.08, rPump: 0.155, yaw: 0.24 },
      { idx: 2, x: -L.benchW * 0.5 - 0.07, z: 0.39, rPump: 0.110, yaw: -0.18 },
      { idx: 3, x: L.benchW * 0.5 + 0.21, z: 0.17, rPump: 0.105, yaw: -0.32 }
    ];
    const eyeTriGeo = makeBeveledExtrude([[-0.024, -0.016], [0.024, -0.016], [0.0, 0.022]], 0.022, 0.003, { axis: 'z', bevelSegments: 1 });
    const grinGeo = makeBeveledExtrude([
      [-0.064, 0.012], [-0.036, -0.022], [-0.016, 0.002], [0.0, -0.024],
      [0.016, 0.002], [0.036, -0.022], [0.064, 0.012], [0.042, 0.026],
      [0.020, 0.012], [0.0, 0.024], [-0.020, 0.012], [-0.042, 0.026]
    ], 0.022, 0.003, { axis: 'z', bevelSegments: 1 });

    for (let pi = 0; pi < L.pumpkinCount; pi++) {
      const sp = pumpkinSpecs[pi];
      const rP = sp.rPump;
      const pH = rP * 1.48;
      const pGroup = makeGroup(`halloween_pumpkin_${sp.idx}`);
      pGroup.position.set(sp.x, 0, sp.z);
      pGroup.rotation.y = sp.yaw + (rand() - 0.5) * 0.08;
      animGroup.add(pGroup);

      const gourdGeo = makeLatheProfile([
        [0, 0], [rP * 0.58, 0], [rP * 0.96, pH * 0.26], [rP * 1.02, pH * 0.52],
        [rP * 0.90, pH * 0.80], [rP * 0.42, pH * 0.98], [0, pH * 0.90]
      ], 14);
      const gourd = markNamedPart(makeMesh(`pumpkin_body_${sp.idx}`, gourdGeo, matPumpkin));
      pGroup.add(gourd);
      gourdGeo.dispose();

      const stemPts = [[0, pH * 0.86, 0], [rP * 0.06, pH * 1.08, -rP * 0.04], [rP * 0.16, pH * 1.18, -rP * 0.12]];
      const stem = makeMesh(`pumpkin_stem_${sp.idx}`, makeTaperedTube(stemPts, [rP * 0.14, rP * 0.10, rP * 0.07], 8, 6), matStem);
      pGroup.add(stem);

      const faceScale = rP / 0.155;
      for (const es of [-1, 1]) {
        const eye = makeMesh(`pumpkin_eye_${sp.idx}_${es > 0 ? 'l' : 'r'}`, eyeTriGeo, matGlow, false);
        eye.scale.setScalar(faceScale);
        eye.position.set(es * 0.048 * faceScale, pH * 0.60, rP * 0.92);
        eye.rotation.y = es * 0.28;
        pGroup.add(eye);
      }
      const grin = makeMesh(`pumpkin_grin_${sp.idx}`, grinGeo, matGlow, false);
      grin.scale.setScalar(faceScale);
      grin.position.set(0, pH * 0.34, rP * 0.94);
      pGroup.add(grin);
    }
    eyeTriGeo.dispose(); grinGeo.dispose();
  }

  // 8. Standard Sockets & Analytical Colliders
  addSocket('seat_point_1', lidOffset, [-L.chestW * 0.24, L.slatThick, L.seatD * 0.52], [0, 0, 0], {
    accepts: ['character_rider', 'prop_small']
  });
  addSocket('seat_point_2', lidOffset, [L.chestW * 0.24, L.slatThick, L.seatD * 0.52], [0, 0, 0], {
    accepts: ['character_rider', 'prop_small']
  });
  addSocket('top_stack', lidOffset, [0, L.slatThick, L.seatD * 0.50], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [0, L.legH + L.chestH * 0.52, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });

  addAutoCollider(chestBase, { name: 'col_bench_base', type: 'box', parentNode: animGroup, layer: 'prop' });
  addCollider({
    name: 'col_bench_backrest',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.lidHingeY + L.backH * 0.48, L.lidHingeZ - 0.06],
    rot: [L.backTiltRad, 0, 0],
    halfExtents: [L.benchW * 0.5, L.backH * 0.52, 0.045],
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